package ma.qanoun.api.adapter.in.web;

import jakarta.validation.Valid;
import ma.qanoun.api.adapter.in.web.dto.ContactRequest;
import ma.qanoun.api.domain.port.in.ContactUseCase;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/contact")
public class ContactController {

    private final ContactUseCase contactUseCase;

    public ContactController(ContactUseCase contactUseCase) {
        this.contactUseCase = contactUseCase;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> submitContact(@Valid @RequestBody ContactRequest request) {
        contactUseCase.submitMessage(
                request.fullName(),
                request.email(),
                request.subject(),
                request.message()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais."));
    }
}
