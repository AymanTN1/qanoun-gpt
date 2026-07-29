package ma.qanoun.api.adapter.in.web;

import ma.qanoun.api.domain.model.Consultation;
import ma.qanoun.api.domain.port.in.ConsultationUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/consultations")
public class ConsultationController {

    private final ConsultationUseCase consultationUseCase;

    public ConsultationController(ConsultationUseCase consultationUseCase) {
        this.consultationUseCase = consultationUseCase;
    }

    @GetMapping
    public ResponseEntity<List<Consultation>> getUserConsultations(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<Consultation> consultations = consultationUseCase.getUserConsultations(
                UUID.fromString(userDetails.getUsername()));
        return ResponseEntity.ok(consultations);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Consultation> getConsultation(
            @PathVariable UUID id,
            @AuthenticationPrincipal UserDetails userDetails) {
        Consultation consultation = consultationUseCase.getConsultationById(
                id, UUID.fromString(userDetails.getUsername()));
        return ResponseEntity.ok(consultation);
    }
}
