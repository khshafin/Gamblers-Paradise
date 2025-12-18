<?php
header("Content-Type: application/json; charset=utf-8");
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = ['http://localhost:5173', 'https://aptitude.cse.buffalo.edu'];
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
}
header("Access-Control-Allow-Methods: GET, POST, PATCH, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type");

ini_set('log_errors', '1');
ini_set('error_log', '/CSE442/2025-Fall/cse-442l/blackjack/blackjack.log');
error_log('message');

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

// Get username from auth_token
$stmt3 = $mysqli->prepare("SELECT username FROM users WHERE auth_token = ?");
$stmt3->bind_param("s", $auth);
$stmt3->execute();
$result3 = $stmt3->get_result();
$row = $result3->fetch_assoc();
$stmt3->close();

if (!$row) {
    http_response_code(401);
    echo json_encode(["ok" => false, "message" => "User not found"]);
    exit;
}

try {
    // Get auth token from cookie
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
    $stmt4 = $pdo->prepare("SELECT 1 FROM blackjack_data WHERE username = ? LIMIT 1");
    $stmt4->execute([$username]);
    if (!$stmt4->fetch()) {
        $insertStmt = $pdo->prepare("INSERT INTO blackjack_data (username, bet, dealer_faceup, dealer_facedown, player_cards, dealer_extra_cards, result_message) VALUES (?, 0, 0, 0, '', '', '')");
        $insertStmt->execute([$username]);
    }

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Look up user game data by username in blackjack_data table
        $stmt = $pdo->prepare("SELECT bet, dealer_faceup, dealer_facedown, player_cards, dealer_extra_cards, result_message FROM blackjack_data WHERE username = ? LIMIT 1");
        $stmt->execute([$username]);

        $row = $stmt->fetch();
        if ($row) {
            echo json_encode($row);
        } else {
            // If still not found, insert and fetch again
            $insertStmt = $pdo->prepare("INSERT INTO blackjack_data (username, bet, dealer_faceup, dealer_facedown, player_cards, dealer_extra_cards, result_message) VALUES (?, 0, 0, 0, '', '', '')");
            $insertStmt->execute([$username]);
            
            $stmt2 = $pdo->prepare("SELECT bet, dealer_faceup, dealer_facedown, player_cards, dealer_extra_cards, result_message FROM blackjack_data WHERE username = ? LIMIT 1");
            $stmt2->execute([$username]);
            $row2 = $stmt2->fetch();
            
            if ($row2) {
                echo json_encode($row2);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Failed to initialize game data"]);
            }
        }
    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Handle POST request to update cards
        $json = file_get_contents('php://input'); //get bet
        $data = json_decode($json, true);
        
        if (!$data) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid JSON data"]);
            exit();
        }

		$bet = $data['bet'] ?? null;
		if ($bet === null) {
            http_response_code(400);
			echo json_encode(["error" => "Missing required fields"]);
            exit();
        }

        if ($bet == 0) {
            $dealer_faceup = 0;
            $dealer_facedown = 0;
            $player_cards = "";
            $dealer_extra_cards = "";
            $result_message = "";
            $stmt = $pdo->prepare("UPDATE blackjack_data SET bet = ?, dealer_faceup = ?, dealer_facedown = ?, player_cards = ?, dealer_extra_cards = ?, result_message = ? WHERE username = ?");
            $stmt->execute([$bet, $dealer_faceup, $dealer_facedown, $player_cards, $dealer_extra_cards, $result_message, $username]);
            echo json_encode(["message" => "Reset successfully"]);
        } else {
            $dealer_faceup = randomCard();
            $dealer_facedown = randomCard();
            $player_card_1 = randomCard();
            $player_card_2 = randomCard();

            $dealer_extra_cards = getDealerHits($dealer_faceup, $dealer_facedown);
            $player_extra_cards = getPlayerHits($player_card_1, $player_card_2);

            $player_cards = $player_card_1 . "," . $player_card_2 . "," . $player_extra_cards;
            $stmt = $pdo->prepare("UPDATE blackjack_data SET bet = ?, dealer_faceup = ?, dealer_facedown = ?, player_cards = ?, dealer_extra_cards = ? WHERE username = ?");
            $stmt->execute([$bet, $dealer_faceup, $dealer_facedown, $player_cards, $dealer_extra_cards, $username]);
            echo json_encode(["message" => "Updated successfully"]);
        }
    } elseif ($_SERVER['REQUEST_METHOD'] === 'PATCH') {
        $json = file_get_contents('php://input'); //get hits
        $data = json_decode($json, true);
        if (!$data) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid JSON data"]);
            exit();
        }
		$hits = $data['hits'] ?? null;
		if ($hits === null) {
            http_response_code(400);
			echo json_encode(["error" => "Missing required fields"]);
            exit();
        }

		$stmt = $pdo->prepare("SELECT bet, dealer_faceup, dealer_facedown, player_cards, dealer_extra_cards FROM blackjack_data WHERE username = ?");
        $stmt->execute([$username]);
        $row = $stmt->fetch();
        if (!$row) {
            http_response_code(400);
            echo json_encode(["ok" => false, "message" => "Data not found"]);
            exit;
        }
        $bet = $row['bet'];
        $dealer_faceup = $row['dealer_faceup'];
        $dealer_facedown = $row['dealer_facedown'];
        $player_cards = $row['player_cards'];
        $dealer_extra_cards = $row['dealer_extra_cards'];

        // get current balance
        $stmt = $pdo->prepare("SELECT balance FROM balance WHERE username = ?");
        $stmt->execute([$username]);
        $balanceData = $stmt->fetch();
        if (!$balanceData) {
            http_response_code(400);
            echo json_encode(["ok" => false, "message" => "Balance not found"]);
            exit;
        }
        $currentBalance = (int)$balanceData['balance'];
        $newBalance = $currentBalance;

        $dealerTotal = getDealerTotal($dealer_faceup, $dealer_facedown, $dealer_extra_cards);
        $playerTotal = getPlayerTotal($player_cards, $hits);

        //win/lose conditions:
        //1: player > dealer -> player wins -> balance + bet
        //2: dealer > player -> player loses -> balance - bet
        //3: player == dealer -> tie -> no change to balance
        //4: player bust -> player loses -> balance - bet
        //5: dealer bust -> player wins -> balance + bet
        //6: player has blackjack -> balance + bet*1.5
        //7: dealer has blackjack -> balance - bet / tie

		$faceup_value = intdiv(((int)$dealer_faceup - 1), 4) + 1;
		$facedown_value = intdiv(((int)$dealer_facedown - 1), 4) + 1;
        if ($faceup_value > 10) {
            $faceup_value = 10;
        }
        if ($facedown_value > 10) {
            $facedown_value = 10;
        }
        $pcards = explode(',', $player_cards);

        $resultMessage = "";

        //if dealer has blackjack
        $dealer_BJ = 0;
        if (($faceup_value == 10 && $facedown_value == 1) || ($faceup_value == 1 && $facedown_value == 10)) {
            $dealer_BJ = 1;
        }
        //if player has blackjack
        $player_BJ = 0;
        $pcardvalue1 = intdiv(((int)$pcards[0] - 1), 4) + 1;
        $pcardvalue2 = intdiv(((int)$pcards[1] - 1), 4) + 1;
        // Normalize face cards (J, Q, K) to 10
        if ($pcardvalue1 > 10) {
            $pcardvalue1 = 10;
        }
        if ($pcardvalue2 > 10) {
            $pcardvalue2 = 10;
        }
        // Blackjack only possible with initial 2 cards (no hits)
		if (($hits == 0) && (($pcardvalue1 == 10 && $pcardvalue2 == 1) || ($pcardvalue1 == 1 && $pcardvalue2 == 10))) {
            $player_BJ = 1;
        }

        $amountChanged = 0;
        if (($dealer_BJ == 1) && ($player_BJ == 1)) { //tie | 7.5
            $newBalance = $currentBalance;
            $resultMessage = "Tie :o";
        } else if ($dealer_BJ == 1) { //7
            $newBalance = $currentBalance - $bet;
            $amountChanged = $bet;
            $resultMessage = "Dealer BLACKJACK: You lost :(";
        } else if ($player_BJ == 1) {
            $newBalance = $currentBalance + ($bet * 1.5); //6
            $amountChanged = $bet * 1.5;
            $resultMessage = "BLACKJACK: You won! :)";
		} else {
			if ($playerTotal > 21) {
                $newBalance = $currentBalance - $bet; //4
                $amountChanged = $bet;
                $resultMessage = "BUST: You lost :(";
			} else if ($dealerTotal > 21) {
                $newBalance = $currentBalance + $bet; //5
                $amountChanged = $bet;
                $resultMessage = "Dealer BUST: You won! :)";
			} else if ($playerTotal > $dealerTotal) {
                $newBalance = $currentBalance + $bet; //1
                $amountChanged = $bet;
                $resultMessage = "You won! :)";
			} else if ($dealerTotal > $playerTotal) {
                $newBalance = $currentBalance - $bet; //2
                $amountChanged = $bet;
                $resultMessage = "You lost :(";
			} else if ($dealerTotal == $playerTotal) {
                $newBalance = $currentBalance; //3
                $resultMessage = "Tie :o";
            }
        }

        //patch new balance to balance database
        if ($newBalance !== null) {
            $stmt2 = $pdo->prepare("UPDATE balance SET balance = ? WHERE username = ?");
            $stmt2->execute([$newBalance, $username]);
        }

        // get current stats data
        $stmt = $pdo->prepare("SELECT lifeWin, lifeLost, BlackJPlayed, biggestWin, biggestLoss FROM stats_table WHERE username = ?");
        $stmt->execute([$username]);
        $statsData = $stmt->fetch();
        if (!$statsData) {
            http_response_code(400);
            echo json_encode(["ok" => false, "message" => "Balance not found"]);
            exit;
        }
        $currentLifeWin = (int)$statsData['lifeWin'];
        $currentLifeLost = (int)$statsData['lifeLost'];
        $currentBlackJPlayed = (int)$statsData['BlackJPlayed'];
        $currentBiggestWin = (int)$statsData['biggestWin'];
        $currentBiggestLoss = (int)$statsData['biggestLoss'];

        //update stats table for number of blackjack games played
        $newBlackJPlayed = $currentBlackJPlayed + 1;
        $stmt1 = $pdo->prepare("UPDATE stats_table SET BlackJPlayed = ? WHERE username = ?");
        $stmt1->execute([$newBlackJPlayed, $username]);

        //update stats table life earnings/losses & biggest win/loss
        if ($newBalance > $currentBalance) { //on a win -> update lifeWin, biggestWin
            $newLifeWin = $currentLifeWin + $bet;
            
            //update biggest win
            if ($amountChanged > $currentBiggestWin) {
                $stmt2 = $pdo->prepare("UPDATE stats_table SET biggestWin = ? WHERE username = ?");
                $stmt2->execute([$amountChanged, $username]);
            }
            
            //update life winnings
            $stmt2 = $pdo->prepare("UPDATE stats_table SET lifeWin = ? WHERE username = ?");
            $stmt2->execute([$newLifeWin, $username]);
        } else if ($newBalance < $currentBalance) { //on a loss
            $newLifeLost = $currentLifeLost + $bet;
            
            //update biggest loss
            if ($amountChanged > $currentBiggestLoss) {
                $stmt2 = $pdo->prepare("UPDATE stats_table SET biggestLoss = ? WHERE username = ?");
                $stmt2->execute([$amountChanged, $username]);
            }
            
            //update life losses
            $stmt2 = $pdo->prepare("UPDATE stats_table SET lifeLost = ? WHERE username = ?");
            $stmt2->execute([$newLifeLost, $username]);
        }

        //update result message in blackjack database
        if ($resultMessage !== null) {
            $stmt3 = $pdo->prepare("UPDATE blackjack_data SET result_message = ? WHERE username = ?");
            $stmt3->execute([$resultMessage, $username]);
        }
    } else {
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
    }
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error: " . $e->getMessage()]);
    exit();
}

function randomCard() {
    $cardnum = rand(1, 52);
    return $cardnum;
}

function getDealerTotal($dealer_faceup, $dealer_facedown, $dealer_extra_cards) {
    $total = 0;
    $numAces = 0;
    $cards = explode(',', $dealer_extra_cards);

    $faceup_value = intdiv((((int)$dealer_faceup) - 1), 4) + 1;
    $facedown_value = intdiv((((int)$dealer_facedown) - 1), 4) + 1;

    //set J, Q, K value to 10
    if ($faceup_value > 10) {
        $faceup_value = 10;
    }
    if ($facedown_value > 10) {
        $facedown_value = 10;
    }

    //add faceup value
    if ($faceup_value == 1) {
        $numAces = $numAces + 1;
    } else {
        $total = $total + $faceup_value;
    }

    //add facedown value
    if ($facedown_value == 1) {
        $numAces = $numAces + 1;
    } else {
        $total = $total + $facedown_value;
    }

    
    foreach ($cards as $e) {
        if (!((int)$e == 0)) {
            $e = intdiv(((int)$e - 1), 4) + 1;
            if ($e > 10) {
                $e = 10;
            }
            if ($e == 1) {
                $numAces = $numAces + 1; // add aces last
            } else {
                $total = $total + $e;
            }
        }
    }
    

    while ($numAces != 0) {
        if (($total + 11) > (21 - ($numAces-1))) { //if adding 11 would bust, add 1 instead
            $total = $total + 1;
        } else {
            $total = $total + 11;
        }
        $numAces = $numAces - 1;
    }

    return $total;
}

function getDealerHits($dealer_faceup, $dealer_facedown) {
    $extra_cards = "0";

    $faceup_value = intdiv(((int)$dealer_faceup - 1), 4) + 1;
    $facedown_value = intdiv(((int)$dealer_facedown - 1), 4) + 1;
    if ($faceup_value > 10) {
        $faceup_value = 10;
    }
    if ($facedown_value > 10) {
        $facedown_value = 10;
    }
    if (($faceup_value == 10 && $facedown_value == 1) || ($faceup_value == 1 && $facedown_value == 10)) {
        return "";
    }

    $total = getDealerTotal($dealer_faceup, $dealer_facedown, "0,0");

    while ($total < 17) {
        $new_card = randomCard();
        $extra_cards = $extra_cards . "," . $new_card;
        $total = getDealerTotal($dealer_faceup, $dealer_facedown, $extra_cards);
    }
    
    $prefix = "0,";
    if (substr($extra_cards, 0, strlen($prefix)) == $prefix) {
        $extra_cards = substr($extra_cards, strlen($prefix));
    } 
    return $extra_cards;
}
    

function getPlayerHits($card1, $card2) {
    $extra_cards = "0";

    // Calculate initial player total correctly
    $card1_value = intdiv(((int)$card1 - 1), 4) + 1;
    $card2_value = intdiv(((int)$card2 - 1), 4) + 1;
    if ($card1_value > 10) $card1_value = 10;
    if ($card2_value > 10) $card2_value = 10;
    
    // Check for blackjack first
    if (($card1_value == 10 && $card2_value == 1) || ($card1_value == 1 && $card2_value == 10)) {
        return "";
    }
    
    // Calculate total using getPlayerTotal for consistency
    $player_cards = $card1 . "," . $card2;
    $total = getPlayerTotal($player_cards, 0);

    while ($total <= 21) {
        $new_card = randomCard();
        $extra_cards = $extra_cards . "," . $new_card;
        // Recalculate with new cards
        $temp_cards = $player_cards . "," . $extra_cards;
        $total = getPlayerTotal($temp_cards, count(explode(',', $extra_cards)) - 1);
    }
    
    $prefix = "0,";
    if (substr($extra_cards, 0, strlen($prefix)) == $prefix) {
        $extra_cards = substr($extra_cards, strlen($prefix));
    } 
    return $extra_cards;
}

function getPlayerTotal($player_cards, $hits) {
    $total = 0;
    $numAces = 0;
    $cards = explode(',', $player_cards);

    // Calculate total for initial 2 cards + hits
    $cardsToCount = min($hits + 2, count($cards));
    
    for ($x = 0; $x < $cardsToCount; $x++) {
        if (!isset($cards[$x]) || trim($cards[$x]) === '' || $cards[$x] === '0') {
            continue;
        }
        $cardnum = (int)$cards[$x];
        if ($cardnum <= 0 || $cardnum > 52) {
            continue; // Skip invalid card numbers
        }
        $cardvalue = intdiv(($cardnum - 1), 4) + 1;
        if ($cardvalue > 10) {
            $cardvalue = 10;
        }
        if ($cardvalue == 1) {
            $numAces = $numAces + 1;
        } else {
            $total = $total + $cardvalue;
        }
    }

    while ($numAces != 0) {
        if (($total + 11) > (21 - ($numAces-1))) { //if adding 11 would bust, add 1 instead
            $total = $total + 1;
        } else {
            $total = $total + 11;
        }
        $numAces = $numAces - 1;
    }

    return $total;
}

?>
