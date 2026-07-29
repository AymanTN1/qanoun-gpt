package ma.qanoun.api.domain.service;

import ma.qanoun.api.domain.model.Consultation;
import ma.qanoun.api.domain.port.in.ConsultationUseCase;
import ma.qanoun.api.domain.port.out.ConsultationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

/**
 * Domain service for consultation history management.
 */
@Service
public class ConsultationService implements ConsultationUseCase {

    private final ConsultationRepository consultationRepository;

    public ConsultationService(ConsultationRepository consultationRepository) {
        this.consultationRepository = consultationRepository;
    }

    @Override
    public List<Consultation> getUserConsultations(UUID userId) {
        return consultationRepository.findByUserId(userId);
    }

    @Override
    public Consultation getConsultationById(UUID consultationId, UUID userId) {
        Consultation consultation = consultationRepository.findById(consultationId)
                .orElseThrow(() -> new IllegalArgumentException("Consultation non trouvée."));

        if (!consultation.getUserId().equals(userId)) {
            throw new IllegalArgumentException("Accès non autorisé à cette consultation.");
        }

        return consultation;
    }
}
