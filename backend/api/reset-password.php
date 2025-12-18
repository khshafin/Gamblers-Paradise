<?php
declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

require_once __DIR__ . '/db-secure.php';
require_once __DIR__ . '/input-validator.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: https://aptitude.cse.buffalo.edu');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');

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
    
    $token = $body['token'] ?? '';
    $newPassword = $body['password'] ?? '';
    $confirmPassword = $body['confirmPassword'] ?? '';
    
    // Validate token
    $validatedToken = InputValidator::sanitizeString($token, 255);
    if (strlen($validatedToken) < 10) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Reset token is required.']);
        exit;
    }
    
    // Validate password
    $passwordValidation = InputValidator::validatePassword($newPassword);
    if (!$passwordValidation['valid']) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => $passwordValidation['error']]);
        exit;
    }
    
    if ($newPassword !== $confirmPassword) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Passwords do not match.']);
        exit;
    }
    
    $db = SecureDB::getInstance();
    
    // Find valid token - SQL INJECTION SAFE
    $tokenQuery = "SELECT email, expires_at FROM test_password_resets WHERE token = :token LIMIT 1";
    $resetData = $db->selectOne($tokenQuery, ['token' => $validatedToken]);
    
    if ($resetData === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Invalid or expired reset token.']);
        exit;
    }
    
    // Check if token is expired
    $expiresAt = strtotime($resetData['expires_at']);
    if ($expiresAt < time()) {
        // Delete expired token - SQL INJECTION SAFE
        $deleteQuery = "DELETE FROM test_password_resets WHERE token = :token";
        $db->delete($deleteQuery, ['token' => $validatedToken]);
        
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Reset token has expired. Please request a new one.']);
        exit;
    }
    
    $email = $resetData['email'];
    
    // Hash the new password
    $passwordHash = password_hash($newPassword, PASSWORD_DEFAULT);
    
    // Update user password - SQL INJECTION SAFE
    $updateQuery = "UPDATE test_users SET password_hash = :password_hash, updated_at = NOW() WHERE email = :email";
    $db->update($updateQuery, [
        'password_hash' => $passwordHash,
        'email' => $email
    ]);
    
    // Delete the used token - SQL INJECTION SAFE
    $deleteTokenQuery = "DELETE FROM test_password_resets WHERE token = :token";
    $db->delete($deleteTokenQuery, ['token' => $validatedToken]);
    
    // Clean up any other expired tokens for this email - SQL INJECTION SAFE
    $deleteEmailQuery = "DELETE FROM test_password_resets WHERE email = :email";
    $db->delete($deleteEmailQuery, ['email' => $email]);
    
    echo json_encode([
        'ok' => true,
        'message' => 'Password has been reset successfully. You can now log in with your new password.'
    ]);
    
} catch (Exception $e) {
    error_log("Reset password error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Server error']);
}