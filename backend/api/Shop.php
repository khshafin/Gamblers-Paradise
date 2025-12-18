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
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    $auth = $_COOKIE['auth_token'] ?? '';
    $validatedToken = InputValidator::validateAuthToken($auth);
    
    if ($validatedToken === null) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "No auth token found — please login."]);
        exit;
    }

    $db = SecureDB::getInstance();
    $pdo = $db->getConnection();

    // Get username from auth_token
    $stmtUser = $pdo->prepare("SELECT username FROM users WHERE auth_token = ? LIMIT 1");
    $stmtUser->execute([$validatedToken]);
    $row = $stmtUser->fetch();

    if (!$row) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "User not found"]);
        exit;
    }

    $username = $row['username'];

    //insert new row if username not found
    $stmt4 = $pdo->prepare("SELECT 1 FROM shop_data WHERE username = ? LIMIT 1");
    $stmt4->execute([$username]);
    if (!$stmt4->fetch()) {
        $insertStmt = $pdo->prepare("INSERT INTO shop_data (username, item1, item2, item3) VALUES (?, 0, 0, 0)");
        $insertStmt->execute([$username]);
    }

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Look up user game data by username in blackjack_data table
        $stmt = $pdo->prepare("SELECT item1, item2, item3 FROM shop_data WHERE username = ?");
        $stmt->execute([$username]);
        if ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            echo json_encode($row);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "No data found for username"]);
        }
        $stmt = null;
    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Handle POST request to update cards
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);
        
        if (!$data) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid JSON data"]);
            exit();
        }

        $itemID = $data['itemID'] ?? null;
        
        if ($itemID === null) {
            http_response_code(400);
            echo json_encode(["error" => "Missing required fields"]);
            exit();
        }

        // get current balance
        $stmt = $pdo->prepare("SELECT balance FROM balance WHERE username = ?");
        $stmt->execute([$username]);
        $balanceData = $stmt->fetch(PDO::FETCH_ASSOC);
        $stmt = null;
        if (!$balanceData) {
            http_response_code(400);
            echo json_encode(["ok" => false, "message" => "Balance not found"]);
            exit;
        }
        $currentBalance = (int)$balanceData['balance'];
        
        // get item & item cost
        $column = in_array($itemID, [1, 2, 3], true) ? "item{$itemID}" : null;
        if ($column === null) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid itemID"]);
            exit();
        }
        
        $itemprice = 100; //all items currently cost 100

        if ($currentBalance >= $itemprice) {
            $sql = "UPDATE shop_data SET $column = 1 WHERE username = ?";
            $stmt = $pdo->prepare($sql);
            if ($stmt->execute([$username])) {
                $newBalance = $currentBalance - $itemprice;

                $stmt2 = $pdo->prepare("UPDATE balance SET balance = ? WHERE username = ?");
                if (!$stmt2->execute([$newBalance, $username])) {
                    http_response_code(500);
                    echo json_encode(["error" => "Failed to update balance"]);
                    $stmt2 = null;
                    $stmt = null;
                    exit();
                }
                $stmt2 = null;
                $stmt = null;
                echo json_encode(["message" => "Item bought updated successfully"]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Failed to update shop"]);
                $stmt = null;
            }
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Insufficient balance"]);
        }
    } else {
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
    }

    $pdo = null;
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error: " . $e->getMessage()]);
    exit();
}
?>
