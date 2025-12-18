<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

try {
    // Get and validate auth token
    $auth = $_COOKIE['auth_token'] ?? '';
    $validatedToken = InputValidator::validateAuthToken($auth);
    
    if ($validatedToken === null) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "No auth token found — please login."]);
        exit;
    }
    
    $db = SecureDB::getInstance();
    
    // Get username from auth_token - SQL INJECTION SAFE
    $userQuery = "SELECT username FROM users WHERE auth_token = :token LIMIT 1";
    $user = $db->selectOne($userQuery, ['token' => $validatedToken]);
    
    if ($user === null) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "User not found"]);
        exit;
    }
    
    $username = $user['username'];
    
    // Get current balance - SQL INJECTION SAFE
    $balanceQuery = "SELECT balance, username FROM balance WHERE username = :username LIMIT 1";
    $balanceData = $db->selectOne($balanceQuery, ['username' => $username]);
    
    if ($balanceData === null) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "Balance not found"]);
        exit;
    }
    
    $currentBalance = (int)$balanceData['balance'];
    $username = InputValidator::sanitizeString($balanceData['username'], 50);
    
    echo json_encode([
        "ok" => true,
        "balance" => $currentBalance,
        "username" => $username
    ]);
    
} catch (Exception $e) {
    error_log("User profile error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["ok" => false, "message" => "Server error"]);
}