<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: *"); 
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    // Get and validate auth token
    if (!isset($_COOKIE['auth_token'])) {
        http_response_code(401);
        echo json_encode(["message" => "No auth_token cookie found"]);
        exit();
    }
    
    $token = $_COOKIE['auth_token'];
    $validatedToken = InputValidator::validateAuthToken($token);
    
    if ($validatedToken === null) {
        http_response_code(401);
        echo json_encode(["message" => "Invalid auth_token"]);
        exit();
    }
    
    // Read input JSON
    $raw = file_get_contents("php://input");
    $data = InputValidator::validateJSON($raw);
    
    if ($data === null) {
        http_response_code(400);
        echo json_encode(["message" => "Invalid JSON"]);
        exit();
    }
    
    $username = $data['username'] ?? '';
    $email = $data['email'] ?? '';
    
    // Validate new username
    $validatedUsername = InputValidator::validateUsername($username);
    if ($validatedUsername === null) {
        http_response_code(400);
        echo json_encode(["message" => "Invalid username format"]);
        exit();
    }
    
    // Validate new email
    $validatedEmail = InputValidator::validateBuffaloEmail($email);
    if ($validatedEmail === null) {
        http_response_code(400);
        echo json_encode(["message" => "Invalid email. Must be @buffalo.edu"]);
        exit();
    }
    
    $db = SecureDB::getInstance();
    
    // Verify auth token exists - SQL INJECTION SAFE
    $verifyQuery = "SELECT username FROM users WHERE auth_token = :token LIMIT 1";
    $currentUser = $db->selectOne($verifyQuery, ['token' => $validatedToken]);
    
    if ($currentUser === null) {
        http_response_code(401);
        echo json_encode(["message" => "Invalid session"]);
        exit();
    }
    
    // Check if new username/email already taken by someone else - SQL INJECTION SAFE
    $checkQuery = "SELECT username FROM users WHERE (username = :username OR email = :email) AND auth_token != :token LIMIT 1";
    $existing = $db->selectOne($checkQuery, [
        'username' => $validatedUsername,
        'email' => $validatedEmail,
        'token' => $validatedToken
    ]);
    
    if ($existing !== null) {
        http_response_code(400);
        echo json_encode(["message" => "Username or email already taken"]);
        exit();
    }
    
    // Update user info - SQL INJECTION SAFE
    $updateQuery = "UPDATE users SET username = :username, email = :email WHERE auth_token = :token";
    $db->update($updateQuery, [
        'username' => $validatedUsername,
        'email' => $validatedEmail,
        'token' => $validatedToken
    ]);
    
    echo json_encode(["message" => "Profile updated successfully"]);
    
} catch (Exception $e) {
    error_log("Update profile error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["message" => "Failed to update profile"]);
}