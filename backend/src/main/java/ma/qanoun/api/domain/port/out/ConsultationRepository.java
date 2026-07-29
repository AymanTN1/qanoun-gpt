package ma.qanoun.api.domain.port.out;

import ma.qanoun.api.domain.model.Consultation;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Output port for consultation persistence.
 */
public interface ConsultationRepository {

    List<Consultation> findByUserId(UUID userId);

    Optional<Consultation> findById(UUID id);

    Consultation save(Consultation consultation);
}
