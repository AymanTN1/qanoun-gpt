package ma.qanoun.api.adapter.out.persistence.adapter;

import ma.qanoun.api.adapter.out.persistence.mapper.ConsultationMapper;
import ma.qanoun.api.adapter.out.persistence.repository.JpaConsultationRepository;
import ma.qanoun.api.domain.model.Consultation;
import ma.qanoun.api.domain.port.out.ConsultationRepository;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Persistence adapter for ConsultationRepository output port.
 */
@Component
public class ConsultationRepositoryAdapter implements ConsultationRepository {

    private final JpaConsultationRepository jpaConsultationRepository;
    private final ConsultationMapper consultationMapper;

    public ConsultationRepositoryAdapter(JpaConsultationRepository jpaConsultationRepository,
                                         ConsultationMapper consultationMapper) {
        this.jpaConsultationRepository = jpaConsultationRepository;
        this.consultationMapper = consultationMapper;
    }

    @Override
    public List<Consultation> findByUserId(UUID userId) {
        return jpaConsultationRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(consultationMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<Consultation> findById(UUID id) {
        return jpaConsultationRepository.findById(id).map(consultationMapper::toDomain);
    }

    @Override
    public Consultation save(Consultation consultation) {
        var entity = consultationMapper.toEntity(consultation);
        var saved = jpaConsultationRepository.save(entity);
        return consultationMapper.toDomain(saved);
    }
}
