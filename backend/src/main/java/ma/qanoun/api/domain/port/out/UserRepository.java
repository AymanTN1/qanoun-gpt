package ma.qanoun.api.domain.port.out;

import ma.qanoun.api.domain.model.User;

import java.util.Optional;
import java.util.UUID;

/**
 * Output port for user persistence.
 * Implemented by the persistence adapter.
 */
public interface UserRepository {

    Optional<User> findById(UUID id);

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    User save(User user);
}
