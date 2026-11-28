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

/** @return array<string,string> field => error code */
function inq_validate(array $in): array
{
    $e = [];
    $name = trim((string)($in['name'] ?? ''));
    $contact = trim((string)($in['contact'] ?? ''));
    $message = trim((string)($in['message'] ?? ''));
    if ($name === '' || mb_strlen($name) > 100) $e['name'] = 'name';
    $isEmail = (bool)filter_var($contact, FILTER_VALIDATE_EMAIL);
    $isPhone = (bool)preg_match('/^\+?[\d\s()\-]{7,25}$/', $contact) && strlen(preg_replace('/\D/', '', $contact)) >= 7;
    if (!$isEmail && !$isPhone) $e['contact'] = 'contact';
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
function inq_smtp_send(array $cfg, $to, string $subject, string $body, ?string $replyTo): void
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
        'From: ' . inq_header_value('STONAVA svetainė') . " <{$cfg['from']}>",
        'To: ' . implode(', ', array_map(fn($r) => "<$r>", $rcpts)),
        'Subject: ' . inq_header_value($subject),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@stonava.lt>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'X-Mailer: stonava-inquiry',
    ];
    if ($replyTo) $headers[] = "Reply-To: <$replyTo>";
    $data = implode("\r\n", $headers) . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body), 76, "\r\n")) . "\r\n.";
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
    $contact = trim((string)$in['contact']);
    $service = (string)($in['service'] ?? '');
    $message = trim((string)$in['message']);
    $labels = ['' => 'nenurodyta', 'statyba' => 'Statyba', 'remontas' => 'Remontas', 'apdaila' => 'Apdaila', 'kita' => 'Kita'];
    $test = !empty($in['test']);
    $subject = ($test ? '[TEST] ' : '') . 'Užklausa iš stonava.lt — ' . $labels[$service] . ' — ' . $name;
    $body = "Nauja užklausa iš www.stonava.lt\n\n"
        . "Vardas: $name\n"
        . "Telefonas / el. paštas: $contact\n"
        . "Darbų sritis: {$labels[$service]}\n"
        . "Svetainės kalba: " . strtoupper($lang) . "\n"
        . "Gauta: " . date('Y-m-d H:i') . " (" . date_default_timezone_get() . ")\n\n"
        . "Žinutė:\n$message\n\n— \nAtsakykite tiesiogiai klientui. Šis laiškas nėra saugomas svetainės serveryje.\n";
    $replyTo = filter_var($contact, FILTER_VALIDATE_EMAIL) ? $contact : null;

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
            inq_smtp_send($cfg, $cfg['to'], '[TEST] stonava.lt užklausų forma', "Tai bandomasis laiškas iš stonava.lt užklausų sistemos.\nAtsakyti nereikia.\n", null);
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
