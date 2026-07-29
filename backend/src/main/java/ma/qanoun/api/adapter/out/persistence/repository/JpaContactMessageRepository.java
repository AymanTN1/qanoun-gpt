package ma.qanoun.api.adapter.out.persistence.repository;

import ma.qanoun.api.adapter.out.persistence.entity.ContactMessageEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface JpaContactMessageRepository extends JpaRepository<ContactMessageEntity, UUID> {
}
