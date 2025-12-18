<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header("Content-Type: application/json; charset=utf-8");
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = ['http://localhost:5173', 'https://aptitude.cse.buffalo.edu'];
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
}
header("Access-Control-Allow-Methods: GET, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    // Get auth token from cookie
    $auth = $_COOKIE['auth_token'] ?? '';
    $validatedToken = InputValidator::validateAuthToken($auth);
    
    if ($validatedToken === null) {
        http_response_code(401);
        echo json_encode(["error" => "Invalid auth_token"]);
        exit();
    }
    
    $db = SecureDB::getInstance();
    $pdo = $db->getConnection();

    // Get username from auth_token
    // $stmtUser = $pdo->prepare("SELECT username, email, pfp FROM users WHERE auth_token = ? LIMIT 1");
    // $stmtUser->execute([$validatedToken]);
    // $row = $stmtUser->fetch();

    // if (!$row) {
    //     http_response_code(401);
    //     echo json_encode(["ok" => false, "message" => "User not found"]);
    //     exit;
    // }

    // $username = $row['username'];

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $pdo->prepare("SELECT username, email, selected_avatar FROM users WHERE auth_token = ?");
        $stmt->execute([$validatedToken]);

        if ($row = $stmt->fetch()) {
            echo json_encode($row);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "No data found for user"]);
        }
    } elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
        // Handle PUT request to update values
        $json = file_get_contents('php://input'); //get new values
        $data = json_decode($json, true);
        
        if (!$data) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid JSON data"]);
            exit();
        }

        //check for username, email, AND, php
		$userinfo = $data['username'] ?? null;
		if ($userinfo === null) {
            http_response_code(400);
			echo json_encode(["error" => "Missing required fields"]);
            exit();
        }

        // Get current user info
        $stmtUser = $pdo->prepare("SELECT username, email FROM users WHERE auth_token = ? LIMIT 1");
        $stmtUser->execute([$validatedToken]);
        $userRow = $stmtUser->fetch();

        if (!$userRow) {
            http_response_code(401);
            echo json_encode(["error" => "User not found"]);
            exit();
        }

        $currentUsername = $userRow['username'];
        $currentEmail = $userRow['email'];

        $newUsername = $data['username'] ?? $currentUsername;
        $newEmail = $data['email'] ?? $currentEmail;
        $newPfp = $data['selected_avatar'] ?? null;

        // Check for duplicate username
        if ($newUsername !== $currentUsername) {
            $stmt = $pdo->prepare("SELECT 1 FROM users WHERE username = ? AND auth_token != ? LIMIT 1");
            $stmt->execute([$newUsername, $validatedToken]);
            if ($stmt->fetch()) {
                http_response_code(409);
                echo json_encode(["error" => "Username already taken"]);
                exit();
            }
        }

        // Check for duplicate email
        if ($newEmail !== $currentEmail) {
            $stmt = $pdo->prepare("SELECT 1 FROM users WHERE email = ? AND auth_token != ? LIMIT 1");
            $stmt->execute([$newEmail, $validatedToken]);
            if ($stmt->fetch()) {
                http_response_code(409);
                echo json_encode(["error" => "Email already in use"]);
                exit();
            }
        }
        
        //update values
        $stmt = $pdo->prepare("UPDATE users SET username = ?, email = ?, selected_avatar = ? WHERE auth_token = ?");
        $stmt->execute([$newUsername, $newEmail, $newPfp, $validatedToken]);

        //update balance, blackjack_data, shop_data, stats_data
        $stmt = $pdo->prepare("UPDATE balance SET username = ? WHERE username = ?");
        $stmt->execute([$newUsername, $currentUsername]);

        $stmt = $pdo->prepare("UPDATE stats_table SET username = ? WHERE username = ?");
        $stmt->execute([$newUsername, $currentUsername]);

        $stmt = $pdo->prepare("UPDATE shop_data SET username = ? WHERE username = ?");
        $stmt->execute([$newUsername, $currentUsername]);

        $stmt = $pdo->prepare("UPDATE blackjack_data SET username = ? WHERE username = ?");
        $stmt->execute([$newUsername, $currentUsername]);
        
        echo json_encode(["ok" => true, "message" => "Profile updated successfully"]);
    } else {
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
    }
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error: " . $e->getMessage()]);
    exit();
}?>

