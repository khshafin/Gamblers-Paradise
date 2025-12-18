<?php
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

// Get auth token from cookie
$auth = $_COOKIE['auth_token'] ?? '';
if (!$auth) {
    http_response_code(401);
    echo json_encode(["ok"=>false,"message"=>"No auth token found — please login."]);
    exit;
}

$servername = "localhost";
$dbusername = "localuser";
$dbpassword = "LocalPass123!";
$dbname = "gamblers_paradise_local_db";

$mysqli = new mysqli($servername, $dbusername, $dbpassword, $dbname);

if ($mysqli->connect_error) {
    http_response_code(500);
    echo json_encode(["message" => "Database connection failed"]);
    exit();
}

try {
    // Get username from auth token
    $stmt = $mysqli->prepare("SELECT username FROM users WHERE auth_token = ?");
    if (!$stmt) {
        http_response_code(500);
        echo json_encode(["ok" => false, "message" => "Database error"]);
        exit;
    }
    $stmt->bind_param("s", $auth);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();
    $stmt->close();
    
    if (!$user) {
        http_response_code(401);
        echo json_encode(["ok" => false, "message" => "Invalid session"]);
        exit;
    }
    
    $username = $user['username'];

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Get current avatar and purchased items
        $shopData = null;
        $stmt = $mysqli->prepare("SELECT item1, item2, item3 FROM shop_data WHERE username = ?");
        if ($stmt) {
            $stmt->bind_param("s", $username);
            $stmt->execute();
            $result = $stmt->get_result();
            $shopData = $result->fetch_assoc();
            $stmt->close();
        }
        
        // Get selected avatar from users table - handle if column doesn't exist
        $selectedAvatar = 1;
        $stmt = $mysqli->prepare("SELECT * FROM users WHERE username = ?");
        if ($stmt) {
            $stmt->bind_param("s", $username);
            $stmt->execute();
            $result = $stmt->get_result();
            $userData = $result->fetch_assoc();
            $stmt->close();
            
            // Check if selected_avatar column exists, fallback to pfp
            if (isset($userData['selected_avatar']) && $userData['selected_avatar'] !== null) {
                $selectedAvatar = (int)$userData['selected_avatar'];
            } elseif (isset($userData['pfp']) && $userData['pfp'] !== null) {
                $selectedAvatar = (int)$userData['pfp'];
            }
        }
        
        // Check purchased status - if shop_data exists, check actual values
        if ($shopData) {
            $purchasedAvatars = [
                "1" => true, // Default avatar always available
                "2" => (int)$shopData['item1'] === 1,
                "3" => (int)$shopData['item2'] === 1,
                "4" => (int)$shopData['item3'] === 1
            ];
        } else {
            // No shop data means nothing purchased yet
            $purchasedAvatars = [
                "1" => true,
                "2" => false,
                "3" => false,
                "4" => false
            ];
        }
        
        echo json_encode([
            "ok" => true,
            "selectedAvatar" => $selectedAvatar,
            "purchasedAvatars" => $purchasedAvatars
        ]);
        
    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Update selected avatar
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);
        
        if (!$data || !isset($data['avatarId'])) {
            http_response_code(400);
            echo json_encode(["ok" => false, "message" => "Invalid request"]);
            exit();
        }
        
        $avatarId = (int)$data['avatarId'];
        
        // Validate avatar ID
        if ($avatarId < 1 || $avatarId > 4) {
            http_response_code(400);
            echo json_encode(["ok" => false, "message" => "Invalid avatar ID"]);
            exit();
        }
        
        // Check if user owns this avatar
        if ($avatarId > 1) {
            $stmt = $mysqli->prepare("SELECT item1, item2, item3 FROM shop_data WHERE username = ?");
            if ($stmt) {
                $stmt->bind_param("s", $username);
                $stmt->execute();
                $result = $stmt->get_result();
                $shopData = $result->fetch_assoc();
                $stmt->close();
                
                if (!$shopData) {
                    http_response_code(403);
                    echo json_encode(["ok" => false, "message" => "You don't own this avatar"]);
                    exit();
                }
                
                $itemKey = "item" . ($avatarId - 1);
                if ((int)$shopData[$itemKey] !== 1) {
                    http_response_code(403);
                    echo json_encode(["ok" => false, "message" => "You don't own this avatar"]);
                    exit();
                }
            }
        }
        
        // Check if selected_avatar column exists, if not create it
        $checkColumn = $mysqli->query("SHOW COLUMNS FROM users LIKE 'selected_avatar'");
        if ($checkColumn->num_rows === 0) {
            // Column doesn't exist, create it
            $mysqli->query("ALTER TABLE users ADD COLUMN selected_avatar INT DEFAULT 1");
        }
        
        // Update selected avatar
        $stmt = $mysqli->prepare("UPDATE users SET selected_avatar = ? WHERE username = ?");
        if (!$stmt) {
            http_response_code(500);
            echo json_encode(["ok" => false, "message" => "Database error"]);
            exit();
        }
        
        $stmt->bind_param("is", $avatarId, $username);
        if ($stmt->execute()) {
            echo json_encode(["ok" => true, "message" => "Avatar updated successfully"]);
        } else {
            http_response_code(500);
            echo json_encode(["ok" => false, "message" => "Failed to update avatar"]);
        }
        $stmt->close();
    } else {
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
    }

    $mysqli->close();
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error: " . $e->getMessage()]);
    exit();
}
?>
