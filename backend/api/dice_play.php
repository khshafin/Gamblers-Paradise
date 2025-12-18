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
        echo json_encode(["ok" => false, "message" => "No auth token found."]);
        exit;
    }
    
    // Get and validate bet type
    $bet = $_POST['bet'] ?? null;
    if (!in_array($bet, ['higher', 'lower', 'seven'], true)) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid bet type."]);
        exit;
    }
    
    // Get and validate wager
    $wager = $_POST['wager'] ?? null;
    $validatedWager = InputValidator::validateBetAmount($wager);
    
    if ($validatedWager === null) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid wager."]);
        exit;
    }
    
    $db = SecureDB::getInstance();
    
    // Get username and user_id - SQL INJECTION SAFE
    $userQuery = "SELECT username FROM users WHERE auth_token = :token LIMIT 1";
    $user = $db->selectOne($userQuery, ['token' => $validatedToken]);
    
    if ($user === null) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "Invalid user."]);
        exit;
    }
    
    $username = $user['username'];
    
    // Get current balance - SQL INJECTION SAFE
    $balanceQuery = "SELECT balance FROM balance WHERE username = :username LIMIT 1";
    $balanceData = $db->selectOne($balanceQuery, ['username' => $username]);
    
    if ($balanceData === null) {
        http_response_code(404);
        echo json_encode(["ok" => false, "message" => "Balance not found."]);
        exit;
    }
    
    $currentBalance = (int)$balanceData['balance'];
    
    // Check sufficient balance
    if ($validatedWager > $currentBalance) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Insufficient balance."]);
        exit;
    }
    
    // Roll dice
    $d1 = rand(1, 6);
    $d2 = rand(1, 6);
    $sum = $d1 + $d2;
    
    $outcome = "lose";
    $payout = -$validatedWager;
    $message = "You lost (sum $sum).";
    
    if ($bet === "higher" && $sum >= 8) {
        $payout = $validatedWager * 2; // 2x payout for higher
        $outcome = "win";
        $message = "You won $" . $payout . " (sum $sum)!";
    } elseif ($bet === "lower" && $sum <= 6) {
        $payout = $validatedWager * 2; // 2x payout for lower
        $outcome = "win";
        $message = "You won $" . $payout . " (sum $sum)!";
    } elseif ($bet === "seven" && $sum === 7) {
        $payout = $validatedWager * 5; // 5x payout for seven
        $outcome = "win";
        $message = "JACKPOT! You won $" . $payout . " (sum $sum)!";
    } else {
        $payout = -$validatedWager;
        $outcome = "lose";
        $message = "You lost $" . abs($payout) . " (sum $sum)";
    }
    
    // Update balance - SQL INJECTION SAFE
    $newBalance = $currentBalance + $payout;
    $updateBalanceQuery = "UPDATE balance SET balance = :balance WHERE username = :username";
    $db->update($updateBalanceQuery, [
        'balance' => $newBalance,
        'username' => $username
    ]);
    
    // Update stats_table - SQL INJECTION SAFE
    $statsQuery = "SELECT lifeWin, lifeLost, DicePlayed, biggestWin, biggestLoss FROM stats_table WHERE username = :username LIMIT 1";
    $stats = $db->selectOne($statsQuery, ['username' => $username]);
    
    if ($stats) {
        $lifeWin = (int)$stats['lifeWin'];
        $lifeLost = (int)$stats['lifeLost'];
        $DicePlayed = (int)$stats['DicePlayed'];
        $biggestWin = (int)$stats['biggestWin'];
        $biggestLoss = (int)$stats['biggestLoss'];
        
        $DicePlayed++;
        if ($payout > 0) {
            $lifeWin += $payout;
            if ($payout > $biggestWin) $biggestWin = $payout;
        } else {
            $lifeLost += abs($payout);
            if (abs($payout) > $biggestLoss) $biggestLoss = abs($payout);
        }
        
        $updateStatsQuery = "UPDATE stats_table 
                            SET lifeWin = :lifeWin, lifeLost = :lifeLost, DicePlayed = :dicePlayed, 
                                biggestWin = :biggestWin, biggestLoss = :biggestLoss 
                            WHERE username = :username";
        $db->update($updateStatsQuery, [
            'lifeWin' => $lifeWin,
            'lifeLost' => $lifeLost,
            'dicePlayed' => $DicePlayed,
            'biggestWin' => $biggestWin,
            'biggestLoss' => $biggestLoss,
            'username' => $username
        ]);
    } else {
        $lifeWin = $payout > 0 ? $payout : 0;
        $lifeLost = $payout < 0 ? abs($payout) : 0;
        $biggestWin = $payout > 0 ? $payout : 0;
        $biggestLoss = $payout < 0 ? abs($payout) : 0;
        
        $insertStatsQuery = "INSERT INTO stats_table (username, lifeWin, lifeLost, DicePlayed, biggestWin, biggestLoss)
                            VALUES (:username, :lifeWin, :lifeLost, 1, :biggestWin, :biggestLoss)";
        $db->insert($insertStatsQuery, [
            'username' => $username,
            'lifeWin' => $lifeWin,
            'lifeLost' => $lifeLost,
            'biggestWin' => $biggestWin,
            'biggestLoss' => $biggestLoss
        ]);
    }
    
    $response = [
        "ok" => true,
        "d1" => $d1,
        "d2" => $d2,
        "sum" => $sum,
        "outcome" => $outcome,
        "payout" => $payout,
        "message" => $message
    ];
    
    echo json_encode($response);
    
} catch (Exception $e) {
    error_log("Dice error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["ok" => false, "message" => "Server error"]);
}