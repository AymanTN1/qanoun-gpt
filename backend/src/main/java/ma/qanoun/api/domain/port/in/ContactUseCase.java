package ma.qanoun.api.domain.port.in;

import ma.qanoun.api.domain.model.ContactMessage;

/**
 * Input port for contact form use cases.
 */
public interface ContactUseCase {

    /**
     * Submit a contact message.
     */
    ContactMessage submitMessage(String fullName, String email, String subject, String message);
}
