<?php
// Public entry point of the enquiry form. All logic and configuration live outside the web root.
declare(strict_types=1);
date_default_timezone_set('Europe/Vilnius');
$handler = dirname(__DIR__, 2) . '/private/inquiry/handler.php';
if (!is_file($handler)) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo '{"ok":false,"error":"server"}';
    exit;
}
require $handler;
stonava_inquiry_main();
