package ma.qanoun.api.adapter.out.persistence.mapper;

import ma.qanoun.api.adapter.out.persistence.entity.ConsultationEntity;
import ma.qanoun.api.domain.model.Consultation;
import org.springframework.stereotype.Component;

/**
 * Maps between Consultation domain model and ConsultationEntity JPA entity.
 */
@Component
public class ConsultationMapper {

    public Consultation toDomain(ConsultationEntity entity) {
        if (entity == null) return null;

        return new Consultation(
                entity.getId(),
                entity.getUserId(),
                entity.getQuestion(),
                entity.getAnswer(),
                entity.getLegalReferences(),
                Consultation.Status.valueOf(entity.getStatus().name()),
                entity.getCreatedAt()
        );
    }

    public ConsultationEntity toEntity(Consultation domain) {
        if (domain == null) return null;

        ConsultationEntity entity = new ConsultationEntity();
        entity.setId(domain.getId());
        entity.setUserId(domain.getUserId());
        entity.setQuestion(domain.getQuestion());
        entity.setAnswer(domain.getAnswer());
        entity.setLegalReferences(domain.getLegalReferences());
        entity.setStatus(ConsultationEntity.Status.valueOf(domain.getStatus().name()));
        entity.setCreatedAt(domain.getCreatedAt());
        return entity;
    }
}
