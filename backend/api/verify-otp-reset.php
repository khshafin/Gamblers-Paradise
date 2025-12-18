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
    $otp = $body['otp'] ?? '';
    $newPassword = $body['password'] ?? '';
    $confirmPassword = $body['confirmPassword'] ?? '';
    
    // Validate email
    $validatedEmail = InputValidator::validateBuffaloEmail($email);
    if ($validatedEmail === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Valid email is required.']);
        exit;
    }
    
    // Validate OTP
    $validatedOTP = InputValidator::validateOTP($otp);
    if ($validatedOTP === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'OTP must be a 6-digit number.']);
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
    
    // Find valid OTP - SQL INJECTION SAFE
    $otpQuery = "SELECT email, expires_at FROM test_password_resets WHERE email = :email AND token = :otp LIMIT 1";
    $resetData = $db->selectOne($otpQuery, [
        'email' => $validatedEmail,
        'otp' => $validatedOTP
    ]);
    
    if ($resetData === null) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'Invalid OTP. Please check and try again.']);
        exit;
    }
    
    // Check if OTP is expired
    $expiresAt = strtotime($resetData['expires_at']);
    if ($expiresAt < time()) {
        // Delete expired OTP - SQL INJECTION SAFE
        $deleteQuery = "DELETE FROM test_password_resets WHERE email = :email AND token = :otp";
        $db->delete($deleteQuery, [
            'email' => $validatedEmail,
            'otp' => $validatedOTP
        ]);
        
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'OTP has expired. Please request a new one.']);
        exit;
    }
    
    // Hash the new password
    $passwordHash = password_hash($newPassword, PASSWORD_DEFAULT);
    
    // Update user password in users table - SQL INJECTION SAFE
    $updateQuery = "UPDATE users SET password = :password WHERE email = :email";
    $rowsAffected = $db->update($updateQuery, [
        'password' => $passwordHash,
        'email' => $validatedEmail
    ]);
    
    if ($rowsAffected === 0) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'message' => 'User not found.']);
        exit;
    }
    
    // Delete the used OTP and any other OTPs for this email - SQL INJECTION SAFE
    $deleteAllQuery = "DELETE FROM test_password_resets WHERE email = :email";
    $db->delete($deleteAllQuery, ['email' => $validatedEmail]);
    
    echo json_encode([
        'ok' => true,
        'message' => 'Password has been reset successfully. You can now log in with your new password.'
    ]);
    
} catch (Exception $e) {
    error_log("Verify OTP reset error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Server error']);
}