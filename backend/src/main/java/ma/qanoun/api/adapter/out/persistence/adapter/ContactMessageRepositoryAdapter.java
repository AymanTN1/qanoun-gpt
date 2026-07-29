package ma.qanoun.api.adapter.out.persistence.adapter;

import ma.qanoun.api.adapter.out.persistence.entity.ContactMessageEntity;
import ma.qanoun.api.adapter.out.persistence.repository.JpaContactMessageRepository;
import ma.qanoun.api.domain.model.ContactMessage;
import ma.qanoun.api.domain.port.out.ContactMessageRepository;
import org.springframework.stereotype.Component;

/**
 * Persistence adapter for ContactMessageRepository output port.
 */
@Component
public class ContactMessageRepositoryAdapter implements ContactMessageRepository {

    private final JpaContactMessageRepository jpaContactMessageRepository;

    public ContactMessageRepositoryAdapter(JpaContactMessageRepository jpaContactMessageRepository) {
        this.jpaContactMessageRepository = jpaContactMessageRepository;
    }

    @Override
    public ContactMessage save(ContactMessage message) {
        ContactMessageEntity entity = new ContactMessageEntity();
        entity.setId(message.getId());
        entity.setFullName(message.getFullName());
        entity.setEmail(message.getEmail());
        entity.setSubject(message.getSubject());
        entity.setMessage(message.getMessage());
        entity.setRead(message.isRead());
        entity.setCreatedAt(message.getCreatedAt());

        ContactMessageEntity saved = jpaContactMessageRepository.save(entity);

        ContactMessage result = new ContactMessage();
        result.setId(saved.getId());
        result.setFullName(saved.getFullName());
        result.setEmail(saved.getEmail());
        result.setSubject(saved.getSubject());
        result.setMessage(saved.getMessage());
        result.setRead(saved.isRead());
        result.setCreatedAt(saved.getCreatedAt());
        return result;
    }
}
