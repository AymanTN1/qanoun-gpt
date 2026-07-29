package ma.qanoun.api.domain.service;

import ma.qanoun.api.domain.model.ContactMessage;
import ma.qanoun.api.domain.port.in.ContactUseCase;
import ma.qanoun.api.domain.port.out.ContactMessageRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Domain service for contact form message handling.
 */
@Service
public class ContactService implements ContactUseCase {

    private final ContactMessageRepository contactMessageRepository;

    public ContactService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Override
    public ContactMessage submitMessage(String fullName, String email, String subject, String message) {
        ContactMessage contactMessage = new ContactMessage();
        contactMessage.setId(UUID.randomUUID());
        contactMessage.setFullName(fullName);
        contactMessage.setEmail(email.toLowerCase().trim());
        contactMessage.setSubject(subject);
        contactMessage.setMessage(message);
        contactMessage.setRead(false);
        contactMessage.setCreatedAt(LocalDateTime.now());

        return contactMessageRepository.save(contactMessage);
    }
}
