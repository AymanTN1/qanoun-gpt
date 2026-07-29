package ma.qanoun.api.adapter.in.web.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @NotBlank(message = "Le nom est obligatoire.")
        String fullName,

        @NotBlank(message = "L'email est obligatoire.")
        @Email(message = "Format d'email invalide.")
        String email,

        @NotBlank(message = "Le sujet est obligatoire.")
        @Size(max = 200, message = "Le sujet ne doit pas dépasser 200 caractères.")
        String subject,

        @NotBlank(message = "Le message est obligatoire.")
        @Size(min = 10, max = 5000, message = "Le message doit contenir entre 10 et 5000 caractères.")
        String message
) {}
