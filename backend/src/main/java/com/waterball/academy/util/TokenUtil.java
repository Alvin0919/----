package com.waterball.academy.util;

public class TokenUtil {
    
    /**
     * Generate a simple token for MVP
     * Format: "user-{userId}"
     */
    public static String generateToken(Long userId) {
        return "user-" + userId;
    }
    
    /**
     * Parse userId from token
     * Return null if invalid format
     */
    public static Long parseUserId(String token) {
        if (token == null || !token.startsWith("user-")) {
            return null;
        }
        
        try {
            String userIdStr = token.substring(5); // Remove "user-" prefix
            return Long.parseLong(userIdStr);
        } catch (NumberFormatException e) {
            return null;
        }
    }
    
    /**
     * Extract token from Authorization header
     * Expected format: "Bearer {token}"
     */
    public static String extractToken(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return null;
        }
        
        return authHeader.substring(7); // Remove "Bearer " prefix
    }
}
