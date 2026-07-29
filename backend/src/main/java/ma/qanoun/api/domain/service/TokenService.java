package ma.qanoun.api.domain.service;

import ma.qanoun.api.domain.model.User;

/**
 * Abstraction for JWT token operations.
 * Keeps the domain service independent of JWT implementation details.
 */
public interface TokenService {

    /**
     * Generate a JWT token for the given user.
     */
    String generateToken(User user);

    /**
     * Extract user email from a JWT token.
     */
    String extractEmail(String token);

    /**
     * Validate a JWT token.
     */
    boolean isTokenValid(String token);
}
