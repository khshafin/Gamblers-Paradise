<?php
declare(strict_types=1);

class InputValidator {
    
    public static function validateEmail(string $email): ?string {
        $email = trim($email);
        if (strlen($email) > 255) return null;
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) return null;
        return strtolower($email);
    }
    
    public static function validateBuffaloEmail(string $email): ?string {
        $email = self::validateEmail($email);
        if ($email === null) return null;
        if (!str_ends_with($email, '@buffalo.edu')) return null;
        return $email;
    }
    
    public static function validateUsername(string $username, int $minLength = 3, int $maxLength = 50): ?string {
        $username = trim($username);
        if (strlen($username) < $minLength || strlen($username) > $maxLength) return null;
        if (!preg_match('/^[a-zA-Z0-9_-]+$/', $username)) return null;
        return $username;
    }
    
    public static function validatePassword(string $password): array {
        if (strlen($password) < 6) {
            return ['valid' => false, 'error' => 'Password must be at least 6 characters'];
        }
        if (strlen($password) > 128) {
            return ['valid' => false, 'error' => 'Password is too long'];
        }
        if (!preg_match('/[A-Z]/', $password)) {
            return ['valid' => false, 'error' => 'Must contain uppercase letter'];
        }
        if (!preg_match('/[a-z]/', $password)) {
            return ['valid' => false, 'error' => 'Must contain lowercase letter'];
        }
        if (!preg_match('/[0-9]/', $password)) {
            return ['valid' => false, 'error' => 'Must contain number'];
        }
        if (!preg_match('/[!@#$%^&*()\-_=+\[\]{};:\'",.<>?\/\\|`~]/', $password)) {
            return ['valid' => false, 'error' => 'Must contain special character'];
        }
        return ['valid' => true, 'error' => null];
    }
    
    public static function validateInt($value, ?int $min = null, ?int $max = null): ?int {
        if (!is_numeric($value)) return null;
        $intValue = (int)$value;
        if ($min !== null && $intValue < $min) return null;
        if ($max !== null && $intValue > $max) return null;
        return $intValue;
    }
    
    public static function validatePositiveInt($value, ?int $max = null): ?int {
        return self::validateInt($value, 1, $max);
    }
    
    public static function validateAuthToken(string $token): ?string {
        $token = trim($token);
        if (strlen($token) < 10 || strlen($token) > 255) return null;
        if (!preg_match('/^[a-zA-Z0-9]+$/', $token)) return null;
        return $token;
    }
    
    public static function validateOTP(string $otp): ?string {
        $otp = trim($otp);
        if (!preg_match('/^\d{6}$/', $otp)) return null;
        return $otp;
    }
    
    public static function validateBetAmount($amount): ?int {
        $validated = self::validatePositiveInt($amount, 1000000);
        if ($validated === null) return null;
        if ($validated < 1) return null;
        return $validated;
    }
    
    public static function validateRouletteNumber($number): ?int {
        return self::validateInt($number, 0, 36);
    }
    
    public static function sanitizeString(string $string, int $maxLength = 1000): string {
        $string = trim($string);
        if (strlen($string) > $maxLength) {
            $string = substr($string, 0, $maxLength);
        }
        $string = str_replace("\0", "", $string);
        return $string;
    }
    
    public static function validateJSON(string $json): ?array {
        if (empty($json)) return null;
        $data = json_decode($json, true);
        if (json_last_error() !== JSON_ERROR_NONE) return null;
        if (!is_array($data)) return null;
        return $data;
    }
    
    public static function generateSecureToken(int $length = 32): string {
        return bin2hex(random_bytes($length));
    }
}