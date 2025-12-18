<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: http://localhost:5173, https://aptitude.cse.buffalo.edu");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(["ok" => false, "message" => "Method not allowed"]);
    exit;
}

try {
    $db = SecureDB::getInstance();
    
    // Get leaderboard type from query parameter
    $type = $_GET['type'] ?? 'balance';
    
    // Validate type parameter to prevent SQL injection
    $validTypes = ['balance', 'wins', 'games', 'bigwin'];
    if (!in_array($type, $validTypes, true)) {
        http_response_code(400);
        echo json_encode(["ok" => false, "message" => "Invalid leaderboard type"]);
        exit;
    }
    
    $leaderboard = [];
    
    switch ($type) {
        case 'balance':
            // Top 10 by balance
            $query = "SELECT username, balance FROM balance ORDER BY balance DESC LIMIT 10";
            $results = $db->select($query);
            
            $rank = 1;
            foreach ($results as $row) {
                $leaderboard[] = [
                    'rank' => $rank++,
                    'username' => InputValidator::sanitizeString($row['username'], 50),
                    'balance' => (int)$row['balance']
                ];
            }
            break;
            
        case 'wins':
            // Top 10 by lifetime winnings
            $query = "SELECT username, lifeWin FROM stats_table ORDER BY lifeWin DESC LIMIT 10";
            $results = $db->select($query);
            
            $rank = 1;
            foreach ($results as $row) {
                $leaderboard[] = [
                    'rank' => $rank++,
                    'username' => InputValidator::sanitizeString($row['username'], 50),
                    'lifeWin' => (int)$row['lifeWin']
                ];
            }
            break;
            
        case 'games':
            // Top 10 by total games played
            $query = "SELECT username, 
                      (BlackJPlayed + DicePlayed + SlotsPlayed + PokerPlayed + RoulettePlayed) as totalGames 
                      FROM stats_table 
                      ORDER BY totalGames DESC 
                      LIMIT 10";
            $results = $db->select($query);
            
            $rank = 1;
            foreach ($results as $row) {
                $leaderboard[] = [
                    'rank' => $rank++,
                    'username' => InputValidator::sanitizeString($row['username'], 50),
                    'totalGames' => (int)$row['totalGames']
                ];
            }
            break;
            
        case 'bigwin':
            // Top 10 by biggest single win
            $query = "SELECT username, biggestWin FROM stats_table ORDER BY biggestWin DESC LIMIT 10";
            $results = $db->select($query);
            
            $rank = 1;
            foreach ($results as $row) {
                $leaderboard[] = [
                    'rank' => $rank++,
                    'username' => InputValidator::sanitizeString($row['username'], 50),
                    'biggestWin' => (int)$row['biggestWin']
                ];
            }
            break;
    }
    
    echo json_encode([
        "ok" => true,
        "leaderboard" => $leaderboard,
        "type" => $type
    ]);
    
} catch (Exception $e) {
    error_log("Leaderboard error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["ok" => false, "message" => "Server error, something went wrong"]);
}