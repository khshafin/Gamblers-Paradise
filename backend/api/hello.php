<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '1');

header('Content-Type: application/json; charset=utf-8');

echo json_encode([
  'message' => 'Hello from PHP',
  'time' => date('c')
]);
