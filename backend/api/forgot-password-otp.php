<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: https://cattle.cse.buffalo.edu');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
}

try {
    $raw = file_get_contents('php://input') ?: '';
    $body = InputValidator::validateJSON($raw);
    
    if ($body === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Invalid JSON']);
        exit;
    }
    
    $email = $body['email'] ?? '';
    
    // Validate email (must be @buffalo.edu)
    $validatedEmail = InputValidator::validateBuffaloEmail($email);
    if ($validatedEmail === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Only @buffalo.edu email addresses are supported.']);
        exit;
    }
    
    $db = SecureDB::getInstance();
    
    // Check if user exists in users table - SQL INJECTION SAFE
    $userQuery = "SELECT username FROM users WHERE email = :email LIMIT 1";
    $userData = $db->selectOne($userQuery, ['email' => $validatedEmail]);
    
    if ($userData) {
        // Generate 6-digit OTP using cryptographically secure random_int()
        $otp = sprintf("%06d", random_int(0, 999999));
        $expiresAt = date('Y-m-d H:i:s', time() + 600); // 10 minutes
        
        // Delete any existing OTPs for this email - SQL INJECTION SAFE
        $deleteQuery = "DELETE FROM test_password_resets WHERE email = :email";
        $db->delete($deleteQuery, ['email' => $validatedEmail]);
        
        // Insert new OTP - SQL INJECTION SAFE
        $insertQuery = "INSERT INTO test_password_resets (email, token, expires_at) VALUES (:email, :token, :expires_at)";
        $db->insert($insertQuery, [
            'email' => $validatedEmail,
            'token' => $otp,
            'expires_at' => $expiresAt
        ]);
        
        // Clean up expired OTPs - SQL INJECTION SAFE
        $cleanupQuery = "DELETE FROM test_password_resets WHERE expires_at < NOW()";
        $db->delete($cleanupQuery, []);
        
        // Send email
        $username = InputValidator::sanitizeString($userData['username'], 50);
        $subject = 'Password Reset OTP - Gamblers Paradise';
        
        // HTML email body
        $htmlMessage = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
</head>
<body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
    <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
        <h2 style='color: #573ff5;'>Password Reset Request</h2>
        <p>Hello " . htmlspecialchars($username, ENT_QUOTES, 'UTF-8') . ",</p>
        <p>We received a request to reset your password for your Gamblers Paradise account.</p>
        <p>Your One-Time Password (OTP) is:</p>
        <div style='text-align: center; margin: 30px 0;'>
            <div style='background-color: #f0f0f0; padding: 20px; border-radius: 8px; display: inline-block;'>
                <span style='font-size: 32px; font-weight: bold; color: #573ff5; letter-spacing: 5px;'>{$otp}</span>
            </div>
        </div>
        <p><strong>This OTP will expire in 10 minutes.</strong></p>
        <p>Enter this OTP on the password reset page to continue.</p>
        <p>If you didn't request this password reset, please ignore this email. Your password will remain unchanged.</p>
        <hr style='margin: 30px 0; border: none; border-top: 1px solid #ddd;'>
        <p style='font-size: 12px; color: #666;'>Gamblers Paradise - Team L - CSE442</p>
    </div>
</body>
</html>";
        
        // Email headers for HTML email
        $headers = "MIME-Version: 1.0\r\n";
        $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
        $headers .= "From: Gamblers Paradise <noreply@buffalo.edu>\r\n";
        
        // Send email using built-in mail() function
        $mailSent = mail($validatedEmail, $subject, $htmlMessage, $headers);
        
        if ($mailSent) {
            echo json_encode([
                'ok' => true,
                'message' => 'A 6-digit OTP has been sent to your email. It will expire in 10 minutes.'
            ]);
        } else {
            throw new Exception("Failed to send email");
        }
        
    } else {
        // User doesn't exist, but show same message for security
        echo json_encode([
            'ok' => true,
            'message' => 'If an account exists with this email, an OTP has been sent.'
        ]);
    }
    
} catch (Exception $e) {
    error_log("Forgot password OTP error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Server error']);
}