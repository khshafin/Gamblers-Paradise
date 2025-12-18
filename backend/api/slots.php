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
    
    // Get and validate bet
    $bet = $_POST['bet'] ?? null;
    $validatedBet = InputValidator::validateBetAmount($bet);
    
    if ($validatedBet === null) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid bet"]);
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
    $balanceQuery = "SELECT balance FROM balance WHERE username = :username LIMIT 1";
    $balanceData = $db->selectOne($balanceQuery, ['username' => $username]);
    
    if ($balanceData === null) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "Balance not found"]);
        exit;
    }
    
    $currentBalance = (int)$balanceData['balance'];
    
    // Check if user has enough balance
    if ($validatedBet > $currentBalance) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Insufficient balance"]);
        exit;
    }
    
    // Generate slot results (0-7 for 8 symbols)
    $indexes = [
        rand(0, 7),
        rand(0, 7),
        rand(0, 7)
    ];
    
    // Check win/loss
    $win = ($indexes[0] === $indexes[1] && $indexes[1] === $indexes[2]);
    $win2 = ($indexes[0] === $indexes[1] || $indexes[1] === $indexes[2] || $indexes[0] === $indexes[2]);
    
    if ($win) {
        $winnings = $validatedBet * 10;
    } elseif ($win2) {
        $winnings = $validatedBet * 2;
    } else {
        $winnings = 0;
    }
    
    // Update balance - SQL INJECTION SAFE
    $newBalance = $currentBalance - $validatedBet + $winnings;
    $updateBalanceQuery = "UPDATE balance SET balance = :balance WHERE username = :username";
    $db->update($updateBalanceQuery, [
        'balance' => $newBalance,
        'username' => $username
    ]);
    
    // Update stats_table - SQL INJECTION SAFE
    $statsQuery = "SELECT lifeWin, lifeLost, SlotsPlayed, biggestWin, biggestLoss FROM stats_table WHERE username = :username LIMIT 1";
    $stats = $db->selectOne($statsQuery, ['username' => $username]);
    
    if ($stats) {
        $lifeWin = (int)$stats['lifeWin'];
        $lifeLost = (int)$stats['lifeLost'];
        $slotsPlayed = (int)$stats['SlotsPlayed'];
        $biggestWin = (int)$stats['biggestWin'];
        $biggestLoss = (int)$stats['biggestLoss'];
        
        $slotsPlayed++;
        
        if ($winnings > 0) {
            $lifeWin += $winnings;
            if ($winnings > $biggestWin) {
                $biggestWin = $winnings;
            }
        } else {
            $lifeLost += $validatedBet;
            if ($validatedBet > $biggestLoss) {
                $biggestLoss = $validatedBet;
            }
        }
        
        $updateStatsQuery = "UPDATE stats_table 
                            SET lifeWin = :lifeWin, lifeLost = :lifeLost, SlotsPlayed = :slotsPlayed, 
                                biggestWin = :biggestWin, biggestLoss = :biggestLoss 
                            WHERE username = :username";
        $db->update($updateStatsQuery, [
            'lifeWin' => $lifeWin,
            'lifeLost' => $lifeLost,
            'slotsPlayed' => $slotsPlayed,
            'biggestWin' => $biggestWin,
            'biggestLoss' => $biggestLoss,
            'username' => $username
        ]);
    } else {
        $lifeWin = $winnings > 0 ? $winnings : 0;
        $lifeLost = $winnings === 0 ? $validatedBet : 0;
        $biggestWin = $winnings;
        $biggestLoss = $winnings === 0 ? $validatedBet : 0;
        
        $insertStatsQuery = "INSERT INTO stats_table (username, lifeWin, lifeLost, SlotsPlayed, biggestWin, biggestLoss)
                            VALUES (:username, :lifeWin, :lifeLost, 1, :biggestWin, :biggestLoss)";
        $db->insert($insertStatsQuery, [
            'username' => $username,
            'lifeWin' => $lifeWin,
            'lifeLost' => $lifeLost,
            'biggestWin' => $biggestWin,
            'biggestLoss' => $biggestLoss
        ]);
    }
    
    echo json_encode([
        "ok" => true,
        "indexes" => $indexes,
        "win" => $win || $win2,
        "winnings" => $winnings
    ]);
    
} catch (Exception $e) {
    error_log("Slots error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["ok" => false, "message" => "Server error"]);
}