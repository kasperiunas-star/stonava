<?php
// Server-side CLI tests for handler.php (run in an isolated copy with a fake SMTP config; sends nothing).
//   php test.php   → prints PASS/FAIL per case
declare(strict_types=1);
require __DIR__ . '/handler.php';
date_default_timezone_set('Europe/Vilnius');
$srv = ['REQUEST_METHOD' => 'POST', 'HTTP_ORIGIN' => 'https://www.stonava.lt', 'CONTENT_TYPE' => 'application/json', 'REMOTE_ADDR' => '198.51.100.7'];
$ok = ['name' => 'Jonas', 'phone' => '+370 600 00000', 'email' => 'jonas@example.com', 'message' => 'Vonios remontas, apie 6 m2.', 'service' => 'remontas', 'elapsed' => 5000, 'lang' => 'en'];
$run = function (string $label, array $body, array $over, int $expect, ?string $err = null) use ($srv) {
    $GLOBALS['inq_status'] = 0;
    ob_start(); stonava_inquiry_main(json_encode($body), array_merge($srv, $over)); $out = json_decode((string)ob_get_clean(), true);
    $pass = $GLOBALS['inq_status'] === $expect && ($err === null || ($out['error'] ?? null) === $err);
    printf("%s  %-30s %d %s\n", $pass ? 'PASS' : 'FAIL', $label, $GLOBALS['inq_status'], json_encode($out));
};
$run('GET rejected', $ok, ['REQUEST_METHOD' => 'GET'], 405, 'method');
$run('foreign origin rejected', $ok, ['HTTP_ORIGIN' => 'https://evil.example'], 403, 'origin');
$run('wrong content type', $ok, ['CONTENT_TYPE' => 'text/plain'], 415, 'type');
$run('invalid fields', ['name' => '', 'phone' => '12', 'email' => 'abc', 'message' => 'short', 'service' => 'x', 'elapsed' => 5000], [], 422, 'validation');
$run('honeypot → silent ok', $ok + ['website' => 'x'], [], 200);
$run('too fast → silent ok', array_merge($ok, ['elapsed' => 500]), [], 200);
$run('valid, SMTP down → 502', $ok + ['key' => 'k-1'], [], 502, 'server');
for ($i = 2; $i <= 5; $i++) { ob_start(); stonava_inquiry_main(json_encode($ok + ['key' => "k-$i"]), $srv); ob_end_clean(); }
$run('6th in an hour → 429', $ok + ['key' => 'k-6'], [], 429, 'rate');
$run('other IP not limited', $ok + ['key' => 'k-7'], ['REMOTE_ADDR' => '203.0.113.9'], 502, 'server');
$run('oversize body', ['message' => str_repeat('a', 25000)], [], 413, 'size');
echo "--- log lines (must contain no names/contacts/messages):\n";
foreach (glob(__DIR__ . '/logs/*.log') as $f) echo file_get_contents($f);
// phone / e-mail rules (DNS lookups are real here: example.com has no MX but an A record → accepted)
foreach ([['+370 612 34567', true], ['+37061234567', true], ['+370 612 3456', false], ['861234567', false], ['+44 20 7946 0958', true], ['+370612345678', false], ['abc', false]] as [$ph, $want]) {
    $e = inq_validate(['name' => 'Jonas', 'phone' => $ph, 'email' => 'info@stonava.lt', 'message' => 'Vonios remontas 6 m2.', 'service' => '']);
    printf("%s  phone %-20s %s\n", (!isset($e['phone'])) === $want ? 'PASS' : 'FAIL', $ph, $want ? 'valid' : 'invalid');
}
foreach ([['info@stonava.lt', true], ['vardas@gmail.com', true], ['a@b', false], ['jonas@nera-tokio-domeno-zz9q.lt', false], ['jonas..x@gmail.com', false]] as [$em, $want]) {
    $e = inq_validate(['name' => 'Jonas', 'phone' => '+370 612 34567', 'email' => $em, 'message' => 'Vonios remontas 6 m2.', 'service' => '']);
    printf("%s  email %-34s %s\n", (!isset($e['email'])) === $want ? 'PASS' : 'FAIL', $em, $want ? 'valid' : 'invalid');
}
