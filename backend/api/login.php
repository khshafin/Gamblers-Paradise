<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = [
    'http://localhost:5173', // local dev
    'https://cattle.cse.buffalo.edu' // production
];

if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["ok" => false, "message" => "Method not allowed"]);
    exit();
}

try {
    $input = file_get_contents("php://input");
    $data = InputValidator::validateJSON($input);
    
    if ($data === null) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid JSON"]);
        exit();
    }
    
    $username = $data['user'] ?? '';
    $password = $data['pass'] ?? '';
    $authToken = $data['auth_token'] ?? '';
    
    // Validate username
    $validatedUsername = InputValidator::validateUsername($username);
    if ($validatedUsername === null) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid username"]);
        exit();
    }
    
    // Validate password (just check it's not empty and reasonable length)
    if (empty($password) || strlen($password) > 128) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid password"]);
        exit();
    }
    
    // Validate auth token
    $validatedToken = InputValidator::validateAuthToken($authToken);
    if ($validatedToken === null) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid token"]);
        exit();
    }
    
    $db = SecureDB::getInstance();
    
    // SQL INJECTION SAFE: Using prepared statement
    $query = "SELECT username, password FROM users WHERE username = :username LIMIT 1";
    $user = $db->selectOne($query, ['username' => $validatedUsername]);
    
    if ($user === null || !password_verify($password, $user['password'])) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "Invalid credentials"]);
        exit();
    }
    
    // SQL INJECTION SAFE: Using prepared statement
    $updateQuery = "UPDATE users SET auth_token = :token WHERE username = :username";
    $db->update($updateQuery, [
        'token' => $validatedToken,
        'username' => $validatedUsername
    ]);
    
    // Set secure cookie
    setcookie('auth_token', $validatedToken, [
        'expires' => time() + (86400 * 7), // 7 days
        'path' => '/',
        'secure' => true,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    
    echo json_encode(["ok" => true, "message" => "Login successful"]);
    
} catch (Exception $e) {
    error_log("Login error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["ok" => false, "message" => "Server error"]);
}