package ma.qanoun.api.domain.port.in;

import ma.qanoun.api.domain.model.User;

import java.util.UUID;

/**
 * Input port for user profile management use cases.
 */
public interface UserProfileUseCase {

    /**
     * Get user profile by ID.
     */
    User getUserById(UUID userId);

    /**
     * Update user profile information.
     */
    User updateProfile(UUID userId, String fullName, String email);

    /**
     * Change user password.
     */
    void changePassword(UUID userId, String currentPassword, String newPassword);
}
