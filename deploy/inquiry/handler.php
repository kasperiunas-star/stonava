<?php
/**
 * STONAVA enquiry handler (deployed to domains/stonava.lt/private/inquiry/, never public).
 * Public entry: public_html/api/inquiry.php → require this file → stonava_inquiry_main().
 *
 * - JSON POST only, same-origin check, payload size limit
 * - server-side validation (mirrors src/sections/Contact.tsx), service whitelist, length limits
 * - spam: honeypot field, minimum fill time, rate limit per hashed IP (5/h, 20/day)
 * - duplicate protection: client idempotency key remembered 15 min
 * - delivery: authenticated SMTP (implicit TLS) to the company mailbox; Reply-To = customer e-mail if given
 * - logs: month file with time, result, language, hashed-IP prefix — no names, contacts or messages
 * Config (0600, written by deploy/inquiry/setup-mail.sh, never in Git): config.php returning
 *   ['smtp_host','smtp_port','smtp_user','smtp_pass','from','to','salt'] — 'to' = one address or a list of addresses
 */
declare(strict_types=1);

const INQ_DIR = __DIR__;
const INQ_SERVICES = ['', 'statyba', 'remontas', 'apdaila', 'kita'];
const INQ_LANGS = ['lt', 'en', 'ru'];
const INQ_ORIGINS = ['https://www.stonava.lt', 'https://stonava.lt'];

function inq_respond(int $status, array $body): void
{
    $GLOBALS['inq_status'] = $status;
    if (PHP_SAPI !== 'cli') {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
    }
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
}

function inq_log(string $result, string $lang = '-', string $ipHash = '-'): void
{
    $dir = INQ_DIR . '/logs';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    $line = sprintf("%s\t%s\t%s\t%s\n", gmdate('c'), $result, $lang, substr($ipHash, 0, 10));
    @file_put_contents($dir . '/' . gmdate('Y-m') . '.log', $line, FILE_APPEND | LOCK_EX);
    // retention: monthly files older than 6 months are deleted
    $cutoff = gmdate('Y-m', strtotime('-6 months'));
    foreach (glob($dir . '/*.log') ?: [] as $f) if (basename($f, '.log') < $cutoff) @unlink($f);
}

/** JSON state file helper with an exclusive lock; $fn receives and returns the decoded array. */
function inq_state(string $name, callable $fn)
{
    $dir = INQ_DIR . '/state';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    $fh = fopen("$dir/$name.json", 'c+');
    if (!$fh) return $fn([])[1] ?? null;
    flock($fh, LOCK_EX);
    $raw = stream_get_contents($fh);
    $data = $raw ? (json_decode($raw, true) ?: []) : [];
    [$data, $result] = $fn($data);
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($data));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    @chmod("$dir/$name.json", 0600);
    return $result;
}

/** The e-mail domain must be able to receive mail (MX, or A as the SMTP fallback). DNS unavailable → do not block. */
function inq_mail_domain_ok(string $email): bool
{
    if (getenv('INQ_SKIP_DNS') === '1' || !function_exists('checkdnsrr')) return true;
    $domain = substr(strrchr($email, '@') ?: '', 1);
    if ($domain === '') return false;
    $ascii = function_exists('idn_to_ascii') ? (idn_to_ascii($domain) ?: $domain) : $domain;
    return checkdnsrr($ascii . '.', 'MX') || checkdnsrr($ascii . '.', 'A');
}

/** @return array<string,string> field => error code */
function inq_validate(array $in): array
{
    $e = [];
    $name = trim((string)($in['name'] ?? ''));
    $phone = trim((string)($in['phone'] ?? ''));
    $email = trim((string)($in['email'] ?? ''));
    $message = trim((string)($in['message'] ?? ''));
    if (mb_strlen($name) < 2 || mb_strlen($name) > 100) $e['name'] = 'name';
    // Lithuania: +370 and exactly 8 digits; other countries: + country code, 8–15 digits (E.164)
    $p = preg_replace('/[\s()\-]/', '', $phone);
    if (!preg_match('/^\+370\d{8}$/', $p) && !(preg_match('/^\+[1-9]\d{7,14}$/', $p) && strncmp($p, '+370', 4) !== 0)) $e['phone'] = 'phone';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254 || !inq_mail_domain_ok($email)) $e['email'] = 'email';
    if (mb_strlen($message) < 10 || mb_strlen($message) > 4000) $e['message'] = 'message';
    if (!in_array((string)($in['service'] ?? ''), INQ_SERVICES, true)) $e['service'] = 'service';
    return $e;
}

function inq_header_value(string $s): string
{
    $s = preg_replace('/[\r\n]+/', ' ', $s);
    return preg_match('/[^\x20-\x7e]/', $s) ? '=?UTF-8?B?' . base64_encode($s) . '?=' : $s;
}

/** Minimal SMTP client (implicit TLS, AUTH LOGIN). Throws RuntimeException on failure. */
/**
 * Company-facing e-mail for one enquiry: plain text + business HTML (inline styles, tables, no external images,
 * graphite/bronze like the website). Every value is HTML-escaped; the customer can be answered or called in one tap.
 * @return array{text:string,html:string}
 */
function inq_message(array $d): array
{
    $h = fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $tel = preg_replace('/[^\d+]/', '', $d['phone']);
    $re = 'mailto:' . rawurlencode($d['email']) . '?subject=' . rawurlencode('Dėl Jūsų užklausos — UAB STONAVA');
    $text = ($d['test'] ? "[TEST]\n" : '') . "NAUJA UŽKLAUSA IŠ WWW.STONAVA.LT\n" . str_repeat('=', 34) . "\n\n"
        . "Vardas:        {$d['name']}\n"
        . "Telefonas:     {$d['phone']}\n"
        . "El. paštas:    {$d['email']}\n"
        . "Darbų sritis:  {$d['service']}\n"
        . "Kalba:         {$d['lang']}\n"
        . "Gauta:         {$d['received']}\n\n"
        . "Žinutė:\n{$d['message']}\n\n"
        . "—\nAtsakykite klientui: mygtukas „Atsakyti“ siunčia tiesiai {$d['email']}.\n"
        . "Laiškas sugeneruotas www.stonava.lt užklausų formos; svetainės serveryje jo turinys nesaugomas.\n";
    $row = fn(string $k, string $v): string => '<tr><td style="padding:10px 0;border-bottom:1px solid #e7e2da;color:#7a7268;font-size:13px;width:130px;vertical-align:top">' . $k
        . '</td><td style="padding:10px 0;border-bottom:1px solid #e7e2da;color:#1b1d20;font-size:15px;font-weight:600;vertical-align:top">' . $v . '</td></tr>';
    $link = 'color:#8a6a3f;text-decoration:none';
    $btn = fn(string $href, string $label, bool $primary): string => '<a href="' . $h($href) . '" style="display:inline-block;padding:12px 22px;margin:0 8px 8px 0;border-radius:4px;font-size:14px;font-weight:600;text-decoration:none;'
        . ($primary ? 'background:#a9834f;color:#ffffff' : 'background:#ffffff;color:#1b1d20;border:1px solid #cfc7bb') . '">' . $label . '</a>';
    $html = '<!doctype html><html lang="lt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . $h('Nauja užklausa') . '</title></head>'
        . '<body style="margin:0;padding:0;background:#f2efea;font-family:Segoe UI,Helvetica,Arial,sans-serif">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2efea;padding:24px 12px"><tr><td align="center">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:6px;overflow:hidden;border:1px solid #e2dcd2">'
        . '<tr><td style="background:#16191c;padding:22px 28px;border-bottom:3px solid #a9834f">'
        . '<div style="color:#c9a878;font-size:11px;letter-spacing:2px;text-transform:uppercase">' . ($d['test'] ? 'TEST · ' : '') . 'www.stonava.lt · užklausų forma</div>'
        . '<div style="color:#ffffff;font-size:22px;font-weight:600;margin-top:6px">Nauja užklausa</div>'
        . '<div style="color:#b9b2a8;font-size:14px;margin-top:4px">' . $h($d['service']) . ' · ' . $h($d['received']) . '</div></td></tr>'
        . '<tr><td style="padding:24px 28px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">'
        . $row('Vardas', $h($d['name']))
        . $row('Telefonas', '<a href="tel:' . $h($tel) . '" style="' . $link . '">' . $h($d['phone']) . '</a>')
        . $row('El. paštas', '<a href="mailto:' . $h($d['email']) . '" style="' . $link . '">' . $h($d['email']) . '</a>')
        . $row('Darbų sritis', $h($d['service']))
        . $row('Svetainės kalba', $h($d['lang']))
        . '</table></td></tr>'
        . '<tr><td style="padding:16px 28px 4px"><div style="color:#7a7268;font-size:13px;margin-bottom:8px">Žinutė</div>'
        . '<div style="background:#f7f5f1;border-left:3px solid #a9834f;padding:14px 16px;color:#1b1d20;font-size:15px;line-height:1.55">' . nl2br($h($d['message'])) . '</div></td></tr>'
        . '<tr><td style="padding:20px 28px 8px">' . $btn($re, 'Atsakyti el. paštu', true) . $btn('tel:' . $tel, 'Skambinti ' . $h($d['phone']), false) . '</td></tr>'
        . '<tr><td style="padding:12px 28px 22px;color:#9a9288;font-size:12px;line-height:1.5;border-top:1px solid #eee9e1">'
        . 'UAB STONAVA · statyba, remontas, apdaila · <a href="https://www.stonava.lt" style="' . $link . '">www.stonava.lt</a><br>'
        . 'Laiškas sugeneruotas svetainės užklausų formos. Mygtukas „Atsakyti“ atsako tiesiai klientui; svetainės serveryje turinys nesaugomas.</td></tr>'
        . '</table></td></tr></table></body></html>';
    return ['text' => $text, 'html' => $html];
}

/** @param string|array{text:string,html:string} $body plain text, or both parts for multipart/alternative */
function inq_smtp_send(array $cfg, $to, string $subject, $body, ?string $replyTo): void
{
    $rcpts = array_values(array_filter(array_map('trim', (array)$to), fn($a) => (bool)filter_var($a, FILTER_VALIDATE_EMAIL)));
    if (!$rcpts) throw new RuntimeException('no recipient');
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $s = @stream_socket_client("ssl://{$cfg['smtp_host']}:{$cfg['smtp_port']}", $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) throw new RuntimeException("connect: $errstr");
    stream_set_timeout($s, 20);
    $read = function () use ($s): string {
        $out = '';
        while (($line = fgets($s, 1024)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return $out;
    };
    $cmd = function (?string $c, array $ok) use ($s, $read): string {
        if ($c !== null) fwrite($s, $c . "\r\n");
        $r = $read();
        if (!in_array((int)substr($r, 0, 3), $ok, true)) throw new RuntimeException('smtp: ' . substr(trim($r), 0, 60));
        return $r;
    };
    $cmd(null, [220]);
    $cmd('EHLO www.stonava.lt', [250]);
    $cmd('AUTH LOGIN', [334]);
    $cmd(base64_encode($cfg['smtp_user']), [334]);
    $cmd(base64_encode($cfg['smtp_pass']), [235]);
    $cmd("MAIL FROM:<{$cfg['from']}>", [250]);
    foreach ($rcpts as $r) $cmd("RCPT TO:<$r>", [250, 251]);
    $cmd('DATA', [354]);
    $headers = [
        'Date: ' . date('r'),
        'From: ' . inq_header_value('UAB STONAVA – užklausų forma') . " <{$cfg['from']}>",
        'To: ' . implode(', ', array_map(fn($r) => "<$r>", $rcpts)),
        'Subject: ' . inq_header_value($subject),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@stonava.lt>',
        'MIME-Version: 1.0',
        'X-Mailer: stonava-inquiry',
        'Auto-Submitted: auto-generated',
        'Content-Language: lt',
    ];
    if ($replyTo) $headers[] = "Reply-To: <$replyTo>";
    $b64 = fn(string $s): string => rtrim(chunk_split(base64_encode($s), 76, "\r\n"));
    if (is_array($body)) {
        $bd = 'b' . bin2hex(random_bytes(12));
        $headers[] = "Content-Type: multipart/alternative; boundary=\"$bd\"";
        $payload = "--$bd\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $b64($body['text'])
            . "\r\n--$bd\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $b64($body['html'])
            . "\r\n--$bd--";
    } else {
        $headers[] = 'Content-Type: text/plain; charset=UTF-8';
        $headers[] = 'Content-Transfer-Encoding: base64';
        $payload = $b64($body);
    }
    $data = implode("\r\n", $headers) . "\r\n\r\n" . $payload . "\r\n.";
    $cmd($data, [250]);
    @fwrite($s, "QUIT\r\n");
    fclose($s);
}

/** @param ?string $raw request body (null = php://input); @param ?array $srv $_SERVER-like values (CLI tests) */
function stonava_inquiry_main(?string $raw = null, ?array $srv = null): void
{
    $srv = $srv ?? $_SERVER;
    if (($srv['REQUEST_METHOD'] ?? '') !== 'POST') { if (PHP_SAPI !== 'cli') header('Allow: POST'); inq_respond(405, ['ok' => false, 'error' => 'method']); return; }
    $origin = $srv['HTTP_ORIGIN'] ?? '';
    if (!in_array($origin, INQ_ORIGINS, true)) { inq_log('origin'); inq_respond(403, ['ok' => false, 'error' => 'origin']); return; }
    if (stripos($srv['CONTENT_TYPE'] ?? '', 'application/json') !== 0) { inq_respond(415, ['ok' => false, 'error' => 'type']); return; }
    $raw = $raw ?? file_get_contents('php://input', false, null, 0, 20001);
    if ($raw === false || strlen($raw) > 20000) { inq_respond(413, ['ok' => false, 'error' => 'size']); return; }
    $in = json_decode($raw, true);
    if (!is_array($in)) { inq_respond(400, ['ok' => false, 'error' => 'json']); return; }

    $cfgFile = INQ_DIR . '/config.php';
    if (!is_file($cfgFile)) { inq_log('noconfig'); inq_respond(503, ['ok' => false, 'error' => 'server']); return; }
    $cfg = require $cfgFile;
    $lang = in_array($in['lang'] ?? '', INQ_LANGS, true) ? $in['lang'] : 'lt';
    $ipHash = hash('sha256', ($cfg['salt'] ?? '') . ($srv['REMOTE_ADDR'] ?? ''));

    // spam: honeypot or implausibly fast submission → pretend success, send nothing
    $elapsed = (int)($in['elapsed'] ?? 0);
    if (($in['website'] ?? '') !== '' || $elapsed < 3000) { inq_log('spam', $lang, $ipHash); inq_respond(200, ['ok' => true]); return; }

    $errors = inq_validate($in);
    if ($errors) { inq_log('invalid', $lang, $ipHash); inq_respond(422, ['ok' => false, 'error' => 'validation', 'fields' => $errors]); return; }

    // duplicate protection: same idempotency key within 15 minutes → already handled
    $key = preg_replace('/[^a-f0-9-]/i', '', (string)($in['key'] ?? ''));
    $now = time();
    if ($key !== '') {
        $dup = inq_state('keys', function (array $d) use ($key, $now) {
            $d = array_filter($d, fn($t) => $t > $now - 900);
            $seen = isset($d[$key]);
            return [$d, $seen];
        });
        if ($dup) { inq_log('duplicate', $lang, $ipHash); inq_respond(200, ['ok' => true, 'duplicate' => true]); return; }
    }

    // rate limit per hashed IP: 5 per hour, 20 per day
    $limited = inq_state('rate', function (array $d) use ($ipHash, $now) {
        foreach ($d as $h => $ts) { $d[$h] = array_values(array_filter($ts, fn($t) => $t > $now - 86400)); if (!$d[$h]) unset($d[$h]); }
        $mine = $d[$ipHash] ?? [];
        $hour = count(array_filter($mine, fn($t) => $t > $now - 3600));
        if ($hour >= 5 || count($mine) >= 20) return [$d, true];
        $d[$ipHash] = array_merge($mine, [$now]);
        return [$d, false];
    });
    if ($limited) { inq_log('ratelimit', $lang, $ipHash); inq_respond(429, ['ok' => false, 'error' => 'rate']); return; }

    $name = trim((string)$in['name']);
    $phone = trim((string)$in['phone']);
    $email = trim((string)$in['email']);
    $service = (string)($in['service'] ?? '');
    $message = trim((string)$in['message']);
    $labels = ['' => 'Nenurodyta', 'statyba' => 'Statyba', 'remontas' => 'Remontas', 'apdaila' => 'Apdaila', 'kita' => 'Kita'];
    $test = !empty($in['test']);
    $subject = ($test ? '[TEST] ' : '') . 'Nauja užklausa: ' . $labels[$service] . ' — ' . $name;
    $body = inq_message([
        'name' => $name, 'phone' => $phone, 'email' => $email, 'service' => $labels[$service],
        'lang' => strtoupper($lang), 'received' => date('Y-m-d H:i'), 'message' => $message, 'test' => $test,
    ]);
    $replyTo = $email;

    try {
        inq_smtp_send($cfg, $cfg['to'], $subject, $body, $replyTo);
    } catch (Throwable $e) {
        inq_log('smtp-fail:' . preg_replace('/[^a-z0-9:_ -]/i', '', substr($e->getMessage(), 0, 40)), $lang, $ipHash);
        inq_respond(502, ['ok' => false, 'error' => 'server']);
        return;
    }
    if ($key !== '') inq_state('keys', function (array $d) use ($key, $now) { $d[$key] = $now; return [$d, null]; });
    inq_log($test ? 'sent-test' : 'sent', $lang, $ipHash);
    inq_respond(200, ['ok' => true]);
}

/** CLI (server only): php handler.php check | test  — check = SMTP login only, test = one [TEST] e-mail */
if (PHP_SAPI === 'cli' && realpath($argv[0] ?? '') === __FILE__) {
    date_default_timezone_set('Europe/Vilnius');
    $cfg = require INQ_DIR . '/config.php';
    $mode = $argv[1] ?? 'check';
    try {
        if ($mode === 'test') {
            inq_smtp_send($cfg, $cfg['to'], '[TEST] Nauja užklausa: Remontas — Bandomasis klientas', inq_message([
                'name' => 'Bandomasis klientas', 'phone' => '+370 600 00000', 'email' => $cfg['from'], 'service' => 'Remontas',
                'lang' => 'LT', 'received' => date('Y-m-d H:i'), 'message' => "Tai bandomasis laiškas iš stonava.lt užklausų sistemos.\nAtsakyti nereikia.", 'test' => true,
            ]), null);
            inq_log('sent-test-cli');
            echo "TEST e-mail accepted by {$cfg['smtp_host']} for " . implode(', ', (array)$cfg['to']) . "\n";
        } else {
            $s = @stream_socket_client("ssl://{$cfg['smtp_host']}:{$cfg['smtp_port']}", $no, $err, 15);
            if (!$s) throw new RuntimeException("connect: $err");
            $r = fn() => fgets($s, 1024);
            $r(); fwrite($s, "EHLO www.stonava.lt\r\n"); while (($l = $r()) && $l[3] === '-');
            fwrite($s, "AUTH LOGIN\r\n"); $r();
            fwrite($s, base64_encode($cfg['smtp_user']) . "\r\n"); $r();
            fwrite($s, base64_encode($cfg['smtp_pass']) . "\r\n"); $res = trim((string)$r());
            fwrite($s, "QUIT\r\n"); fclose($s);
            if (strncmp($res, '235', 3) !== 0) throw new RuntimeException('login rejected: ' . substr($res, 0, 40));
            echo "SMTP login OK ({$cfg['smtp_host']}:{$cfg['smtp_port']} as {$cfg['smtp_user']})\n";
        }
    } catch (Throwable $e) {
        fwrite(STDERR, 'FAILED: ' . $e->getMessage() . "\n");
        exit(1);
    }
}
