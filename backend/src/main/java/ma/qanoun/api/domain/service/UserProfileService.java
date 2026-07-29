package ma.qanoun.api.domain.service;

import ma.qanoun.api.domain.model.User;
import ma.qanoun.api.domain.port.in.UserProfileUseCase;
import ma.qanoun.api.domain.port.out.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Domain service for user profile management.
 */
@Service
public class UserProfileService implements UserProfileUseCase {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserProfileService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public User getUserById(UUID userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur non trouvé."));
    }

    @Override
    public User updateProfile(UUID userId, String fullName, String email) {
        User user = getUserById(userId);

        if (!user.getEmail().equals(email.toLowerCase().trim())
                && userRepository.existsByEmail(email.toLowerCase().trim())) {
            throw new IllegalArgumentException("Cet email est déjà utilisé.");
        }

        user.setFullName(fullName);
        user.setEmail(email.toLowerCase().trim());
        user.setUpdatedAt(LocalDateTime.now());

        return userRepository.save(user);
    }

    @Override
    public void changePassword(UUID userId, String currentPassword, String newPassword) {
        User user = getUserById(userId);

        if (!passwordEncoder.matches(currentPassword, user.getPasswordHash())) {
            throw new IllegalArgumentException("Mot de passe actuel incorrect.");
        }

        user.setPasswordHash(passwordEncoder.encode(newPassword));
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);
    }
}
