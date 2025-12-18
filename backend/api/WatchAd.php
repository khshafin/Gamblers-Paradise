<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

// CORS
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

try {
    // Validate auth token
    $auth = $_COOKIE['auth_token'] ?? '';
    $validatedToken = InputValidator::validateAuthToken($auth);

    if ($validatedToken === null) {
        http_response_code(401);
        exit;
    }

    $db = SecureDB::getInstance();

    // Get username securely
    $userQuery = "SELECT username FROM users WHERE auth_token = :token LIMIT 1";
    $user = $db->selectOne($userQuery, ['token' => $validatedToken]);

    if ($user === null) {
        http_response_code(401);
        exit;
    }

    $username = $user['username'];

    // Read POST values safely
    $duration = $_POST['duration'] ?? null;
    $reward = $_POST['reward'] ?? null;

    // Validate reward inputs
    if (!in_array($duration, ['10', '30', '60'], true)) {
        http_response_code(400);
        exit;
    }

    if (!in_array($reward, ['10', '50', '100'], true)) {
        http_response_code(400);
        exit;
    }

    $duration = (int)$duration;
    $reward = (int)$reward;

    // Fetch existing balance
    $balanceQuery = "SELECT balance FROM balance WHERE username = :username LIMIT 1";
    $balanceData = $db->selectOne($balanceQuery, ['username' => $username]);

    if ($balanceData === null) {
        http_response_code(500);
        exit;
    }

    $currentBalance = (int)$balanceData['balance'];
    $newBalance = $currentBalance + $reward;

    // Update balance safely
    $updateQuery = "
        UPDATE balance
        SET balance = :balance
        WHERE username = :username
        LIMIT 1
    ";

    $db->update($updateQuery, [
        'balance' => $newBalance,
        'username' => $username
    ]);

    // SUCCESS — return nothing (your requirement)
    http_response_code(200);
    exit;

} catch (Exception $e) {
    error_log("WatchAd error: " . $e->getMessage());
    http_response_code(500);
    exit;
}
