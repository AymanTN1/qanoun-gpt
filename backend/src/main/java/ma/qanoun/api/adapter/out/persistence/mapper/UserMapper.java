package ma.qanoun.api.adapter.out.persistence.mapper;

import ma.qanoun.api.adapter.out.persistence.entity.UserEntity;
import ma.qanoun.api.domain.model.User;
import org.springframework.stereotype.Component;

/**
 * Maps between User domain model and UserEntity JPA entity.
 */
@Component
public class UserMapper {

    public User toDomain(UserEntity entity) {
        if (entity == null) return null;

        return new User(
                entity.getId(),
                entity.getFullName(),
                entity.getEmail(),
                entity.getPasswordHash(),
                User.Role.valueOf(entity.getRole().name()),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }

    public UserEntity toEntity(User domain) {
        if (domain == null) return null;

        UserEntity entity = new UserEntity();
        entity.setId(domain.getId());
        entity.setFullName(domain.getFullName());
        entity.setEmail(domain.getEmail());
        entity.setPasswordHash(domain.getPasswordHash());
        entity.setRole(UserEntity.Role.valueOf(domain.getRole().name()));
        entity.setCreatedAt(domain.getCreatedAt());
        entity.setUpdatedAt(domain.getUpdatedAt());
        return entity;
    }
}
