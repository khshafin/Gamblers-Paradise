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
    
    // Check if user exists - SQL INJECTION SAFE
    $userQuery = "SELECT id, display_name FROM test_users WHERE email = :email LIMIT 1";
    $userData = $db->selectOne($userQuery, ['email' => $validatedEmail]);
    
    if ($userData) {
        // Generate secure random token
        $token = bin2hex(random_bytes(32));
        $expiresAt = date('Y-m-d H:i:s', time() + 3600); // 1 hour
        
        // Delete any existing tokens for this email - SQL INJECTION SAFE
        $deleteQuery = "DELETE FROM test_password_resets WHERE email = :email";
        $db->delete($deleteQuery, ['email' => $validatedEmail]);
        
        // Insert new token - SQL INJECTION SAFE
        $insertQuery = "INSERT INTO test_password_resets (email, token, expires_at) VALUES (:email, :token, :expires_at)";
        $db->insert($insertQuery, [
            'email' => $validatedEmail,
            'token' => $token,
            'expires_at' => $expiresAt
        ]);
        
        // Clean up expired tokens - SQL INJECTION SAFE
        $cleanupQuery = "DELETE FROM test_password_resets WHERE expires_at < NOW()";
        $db->delete($cleanupQuery, []);
        
        // Send email
        $displayName = InputValidator::sanitizeString($userData['display_name'] ?? 'there', 100);
        $resetLink = "https://aptitude.cse.buffalo.edu/CSE442/2025-Fall/cse-442l/Shafin3/reset-password?token=" . $token;
        
        $subject = 'Reset Your Password - Gamblers Paradise';
        
        // HTML email body
        $htmlMessage = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
</head>
<body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>
    <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
        <h2 style='color: #573ff5;'>Reset Your Password</h2>
        <p>Hello " . htmlspecialchars($displayName, ENT_QUOTES, 'UTF-8') . ",</p>
        <p>We received a request to reset your password for your Gamblers Paradise account.</p>
        <p>Click the button below to reset your password:</p>
        <div style='text-align: center; margin: 30px 0;'>
            <a href='{$resetLink}' style='background-color: #573ff5; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;'>Reset Password</a>
        </div>
        <p>Or copy and paste this link into your browser:</p>
        <p style='word-break: break-all; color: #2db9ff;'>{$resetLink}</p>
        <p><strong>This link will expire in 1 hour.</strong></p>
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
                'message' => 'Password reset link has been sent to your email.',
                'debug' => [
                    'email_sent' => true,
                    'sent_to' => $validatedEmail
                ]
            ]);
        } else {
            throw new Exception("Failed to send email");
        }
        
    } else {
        // User doesn't exist, but show same message for security
        echo json_encode([
            'ok' => true,
            'message' => 'If an account exists with this email, a password reset link has been sent.'
        ]);
    }
    
} catch (Exception $e) {
    error_log("Forgot password error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Server error']);
}