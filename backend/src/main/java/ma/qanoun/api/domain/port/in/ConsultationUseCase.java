package ma.qanoun.api.domain.port.in;

import ma.qanoun.api.domain.model.Consultation;

import java.util.List;
import java.util.UUID;

/**
 * Input port for consultation use cases.
 * Currently provides history access; will be extended with RAG/LLM integration.
 */
public interface ConsultationUseCase {

    /**
     * Get all consultations for a user.
     */
    List<Consultation> getUserConsultations(UUID userId);

    /**
     * Get a specific consultation by ID.
     */
    Consultation getConsultationById(UUID consultationId, UUID userId);
}
