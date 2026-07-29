package ma.qanoun.api.domain.port.in;

import ma.qanoun.api.domain.model.User;

/**
 * Input port for authentication use cases.
 * Defines the contract for registration and login operations.
 */
public interface AuthUseCase {

    /**
     * Register a new user.
     *
     * @param fullName the user's full name
     * @param email    the user's email address
     * @param password the raw password (will be hashed)
     * @return the created user
     * @throws IllegalArgumentException if email is already taken
     */
    User register(String fullName, String email, String password);

    /**
     * Authenticate a user and return a JWT token.
     *
     * @param email    the user's email
     * @param password the raw password
     * @return JWT token string
     * @throws IllegalArgumentException if credentials are invalid
     */
    String login(String email, String password);
}
