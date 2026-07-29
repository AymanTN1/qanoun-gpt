package ma.qanoun.api.adapter.out.persistence.repository;

import ma.qanoun.api.adapter.out.persistence.entity.ConsultationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface JpaConsultationRepository extends JpaRepository<ConsultationEntity, UUID> {

    List<ConsultationEntity> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
