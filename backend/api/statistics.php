<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = ['http://localhost:5173', 'https://aptitude.cse.buffalo.edu'];
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
}
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { 
    http_response_code(200); 
    exit();
}

// Default values
$defaults = [
    "ok" => false,
    "username" => "Guest",
    "lifeWin" => 0,
    "lifeLoss" => 0,
    "gamesPlayed" => 0,
    "Favourite Game" => "None",
    "biggestWin" => 0,
    "biggestLoss" => 0
];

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
    
    // Fetch user stats - SQL INJECTION SAFE
    $statsQuery = "SELECT username, lifeWin, lifeLost, BlackJPlayed, DicePlayed, SlotsPlayed, PokerPlayed, RoulettePlayed, biggestWin, biggestLoss
                   FROM stats_table WHERE username = :username LIMIT 1";
    $stats = $db->selectOne($statsQuery, ['username' => $username]);
    
    if ($stats === null) {
        echo json_encode($defaults);
        exit();
    }
    
    $games = [
        "Blackjack" => (int)($stats['BlackJPlayed'] ?? 0),
        "Dice" => (int)($stats['DicePlayed'] ?? 0),
        "Slots" => (int)($stats['SlotsPlayed'] ?? 0),
        "Poker" => (int)($stats['PokerPlayed'] ?? 0),
        "Roulette" => (int)($stats['RoulettePlayed'] ?? 0),
    ];
    
    $maxPlays = max($games);
    $favoriteGame = $maxPlays > 0 ? array_keys($games, $maxPlays)[0] : "None";
    
    echo json_encode([
        "ok" => true,
        "username" => InputValidator::sanitizeString($stats['username'], 50),
        "lifeWin" => (int)($stats['lifeWin'] ?? 0),
        "lifeLoss" => (int)($stats['lifeLost'] ?? 0),
        "gamesPlayed" => array_sum($games),
        "Favourite Game" => $favoriteGame,
        "biggestWin" => (int)($stats['biggestWin'] ?? 0),
        "biggestLoss" => (int)($stats['biggestLoss'] ?? 0),  
    ]);
    
} catch (Exception $e) {
    error_log("Statistics error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode($defaults);
}