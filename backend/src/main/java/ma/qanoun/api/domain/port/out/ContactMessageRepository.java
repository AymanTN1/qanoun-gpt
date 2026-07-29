package ma.qanoun.api.domain.port.out;

import ma.qanoun.api.domain.model.ContactMessage;

/**
 * Output port for contact message persistence.
 */
public interface ContactMessageRepository {

    ContactMessage save(ContactMessage message);
}
