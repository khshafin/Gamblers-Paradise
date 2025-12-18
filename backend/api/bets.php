<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

try {
    // mock data for now
    $bets = [
        ['id' => 1, 'user' => 'alice', 'game' => 'Dice', 'amount' => 25, 'created_at' => date('c')],
        ['id' => 2, 'user' => 'bob', 'game' => 'Roulette', 'amount' => 15, 'created_at' => date('c')]
    ];
    
    echo json_encode($bets);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error']);
}
