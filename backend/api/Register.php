<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = ['http://localhost:5173', 'https://cattle.cse.buffalo.edu'];
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
}
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    $input = file_get_contents("php://input");
    $data = InputValidator::validateJSON($input);
    
    if ($data === null) {
        http_response_code(400);
        echo json_encode(["message" => "Invalid JSON input"]);
        exit();
    }

    $email = $data['email'] ?? '';
    $username = $data['username'] ?? '';
    $password = $data['password'] ?? '';
    
    // Validate email (must be @buffalo.edu)
    $validatedEmail = InputValidator::validateBuffaloEmail($email);
    if ($validatedEmail === null) {
        http_response_code(400);
        echo json_encode(["message" => "Valid @buffalo.edu email required"]);
        exit();
    }
    
    // Validate username
    $validatedUsername = InputValidator::validateUsername($username);
    if ($validatedUsername === null) {
        http_response_code(400);
        echo json_encode(["message" => "Invalid username. Use 3-50 alphanumeric characters, hyphens, or underscores"]);
        exit();
    }
    
    // Validate password
    $passwordValidation = InputValidator::validatePassword($password);
    if (!$passwordValidation['valid']) {
        http_response_code(400);
        echo json_encode(["message" => $passwordValidation['error']]);
        exit();
    }
    
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    $auth_token = 'x'; // Initial token
    
    $db = SecureDB::getInstance();
    
    // Check if username or email already exists
    $checkQuery = "SELECT username FROM users WHERE username = :username OR email = :email LIMIT 1";
    $existing = $db->selectOne($checkQuery, [
        'username' => $validatedUsername,
        'email' => $validatedEmail
    ]);
    
    if ($existing !== null) {
        http_response_code(400);
        echo json_encode(["message" => "Username or email already exists"]);
        exit();
    }
    
    // Begin transaction
    $db->beginTransaction();
    
    try {
        // Insert into users table
        $userQuery = "INSERT INTO users (email, username, password) VALUES (:email, :username, :password)";
        $db->insert($userQuery, [
            'email' => $validatedEmail,
            'username' => $validatedUsername,
            'password' => $hashedPassword
        ]);
        
        // Insert into auth table
        $authQuery = "INSERT INTO auth (email, username, auth_token) VALUES (:email, :username, :token)";
        $db->insert($authQuery, [
            'email' => $validatedEmail,
            'username' => $validatedUsername,
            'token' => $auth_token
        ]);
        
        // Insert into balance table
        $balQuery = "INSERT INTO balance (username, email, balance) VALUES (:username, :email, 100)";
        $db->insert($balQuery, [
            'username' => $validatedUsername,
            'email' => $validatedEmail
        ]);
        
        // Insert into stats_table
        $statsQuery = "INSERT INTO stats_table (username, lifeWin, lifeLost, BlackJPlayed, DicePlayed, SlotsPlayed, PokerPlayed, RoulettePlayed, biggestWin, biggestLoss)
                       VALUES (:username, 0, 0, 0, 0, 0, 0, 0, 0, 0)";
        $db->insert($statsQuery, ['username' => $validatedUsername]);
        
        // Commit transaction
        $db->commit();
        
        http_response_code(200);
        echo json_encode(["message" => "User registered successfully"]);
        
    } catch (Exception $e) {
        $db->rollback();
        throw $e;
    }
    
} catch (Exception $e) {
    error_log("Registration error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["message" => "Failed to register user. Please try again."]);
}