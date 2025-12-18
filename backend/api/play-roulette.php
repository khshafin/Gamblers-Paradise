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
        echo json_encode(["ok" => false, "message" => "No auth token found"]);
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
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Balance not found"]);
        exit;
    }
    
    $currentBalance = (int)$balanceData['balance'];
    
    // Get bet data
    $input = file_get_contents('php://input');
    $data = InputValidator::validateJSON($input);
    
    if ($data === null) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid JSON"]);
        exit;
    }
    
    $bets = $data['bets'] ?? [];
    
    if (empty($bets) || !is_array($bets)) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "No bets placed"]);
        exit;
    }
    
    // Validate all bets
    $validatedBets = [];
    $totalBet = 0;
    
    foreach ($bets as $bet) {
        if (!is_array($bet)) continue;
        
        $type = InputValidator::sanitizeString($bet['type'] ?? '', 20);
        $value = InputValidator::sanitizeString($bet['value'] ?? '', 20);
        $amount = InputValidator::validateBetAmount($bet['amount'] ?? 0);
        
        if ($amount === null) continue;
        
        // Validate bet type
        if (!in_array($type, ['number', 'color', 'parity', 'range'], true)) continue;
        
        // Validate bet value based on type
        if ($type === 'number') {
            $numValue = InputValidator::validateRouletteNumber($value);
            if ($numValue === null) continue;
            $value = (string)$numValue;
        } elseif ($type === 'color' && !in_array($value, ['red', 'black'], true)) {
            continue;
        } elseif ($type === 'parity' && !in_array($value, ['even', 'odd'], true)) {
            continue;
        } elseif ($type === 'range' && !in_array($value, ['low', 'high'], true)) {
            continue;
        }
        
        $validatedBets[] = [
            'type' => $type,
            'value' => $value,
            'amount' => $amount
        ];
        $totalBet += $amount;
    }
    
    if (empty($validatedBets)) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "No valid bets"]);
        exit;
    }
    
    // Check balance
    if ($totalBet > $currentBalance) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Insufficient balance"]);
        exit;
    }
    
    // Roulette numbers
    $RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    $BLACK_NUMBERS = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];
    
    // Spin wheel
    $winningNumber = rand(0, 36);
    
    // Calculate winnings
    $totalWin = 0;
    foreach ($validatedBets as $bet) {
        $type = $bet['type'];
        $value = $bet['value'];
        $amount = $bet['amount'];
        
        $won = false;
        $payout = 0;
        
        if ($type === 'number' && (int)$value === $winningNumber) {
            $won = true;
            $payout = $amount * 36;
        } elseif ($type === 'color') {
            if ($value === 'red' && in_array($winningNumber, $RED_NUMBERS)) {
                $won = true;
                $payout = $amount * 2;
            } elseif ($value === 'black' && in_array($winningNumber, $BLACK_NUMBERS)) {
                $won = true;
                $payout = $amount * 2;
            }
        } elseif ($type === 'parity') {
            if ($value === 'even' && $winningNumber > 0 && $winningNumber % 2 === 0) {
                $won = true;
                $payout = $amount * 2;
            } elseif ($value === 'odd' && $winningNumber % 2 === 1) {
                $won = true;
                $payout = $amount * 2;
            }
        } elseif ($type === 'range') {
            if ($value === 'low' && $winningNumber >= 1 && $winningNumber <= 18) {
                $won = true;
                $payout = $amount * 2;
            } elseif ($value === 'high' && $winningNumber >= 19 && $winningNumber <= 36) {
                $won = true;
                $payout = $amount * 2;
            }
        }
        
        $totalWin += $payout;
    }
    
    // Update balance - SQL INJECTION SAFE
    $newBalance = $currentBalance - $totalBet + $totalWin;
    $updateBalanceQuery = "UPDATE balance SET balance = :balance WHERE username = :username";
    $db->update($updateBalanceQuery, [
        'balance' => $newBalance,
        'username' => $username
    ]);
    
    // Update stats_table - SQL INJECTION SAFE
    $statsQuery = "SELECT lifeWin, lifeLost, RoulettePlayed, biggestWin, biggestLoss FROM stats_table WHERE username = :username LIMIT 1";
    $stats = $db->selectOne($statsQuery, ['username' => $username]);
    
    $payout = $totalWin - $totalBet;
    
    if ($stats) {
        $lifeWin = (int)$stats['lifeWin'];
        $lifeLost = (int)$stats['lifeLost'];
        $RoulettePlayed = (int)$stats['RoulettePlayed'];
        $biggestWin = (int)$stats['biggestWin'];
        $biggestLoss = (int)$stats['biggestLoss'];
        
        $RoulettePlayed++;
        if ($payout > 0) {
            $lifeWin += $payout;
            if ($payout > $biggestWin) $biggestWin = $payout;
        } else {
            $lifeLost += abs($payout);
            if (abs($payout) > $biggestLoss) $biggestLoss = abs($payout);
        }
        
        $updateStatsQuery = "UPDATE stats_table 
                            SET lifeWin = :lifeWin, lifeLost = :lifeLost, RoulettePlayed = :roulettePlayed, 
                                biggestWin = :biggestWin, biggestLoss = :biggestLoss 
                            WHERE username = :username";
        $db->update($updateStatsQuery, [
            'lifeWin' => $lifeWin,
            'lifeLost' => $lifeLost,
            'roulettePlayed' => $RoulettePlayed,
            'biggestWin' => $biggestWin,
            'biggestLoss' => $biggestLoss,
            'username' => $username
        ]);
    } else {
        $lifeWin = $payout > 0 ? $payout : 0;
        $lifeLost = $payout < 0 ? abs($payout) : 0;
        $biggestWin = $payout > 0 ? $payout : 0;
        $biggestLoss = $payout < 0 ? abs($payout) : 0;
        
        $insertStatsQuery = "INSERT INTO stats_table (username, lifeWin, lifeLost, RoulettePlayed, biggestWin, biggestLoss)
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
        "winningNumber" => $winningNumber,
        "totalWin" => $totalWin,
        "totalBet" => $totalBet,
        "newBalance" => $newBalance
    ]);
    
} catch (Exception $e) {
    error_log("Roulette error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["ok" => false, "message" => "Server error"]);
}