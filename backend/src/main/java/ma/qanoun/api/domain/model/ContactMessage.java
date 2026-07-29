package ma.qanoun.api.domain.model;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Domain model for contact form submissions.
 */
public class ContactMessage {

    private UUID id;
    private String fullName;
    private String email;
    private String subject;
    private String message;
    private boolean read;
    private LocalDateTime createdAt;

    public ContactMessage() {
    }

    public ContactMessage(UUID id, String fullName, String email, String subject,
                          String message, boolean read, LocalDateTime createdAt) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.subject = subject;
        this.message = message;
        this.read = read;
        this.createdAt = createdAt;
    }

    // === Getters ===

    public UUID getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getSubject() { return subject; }
    public String getMessage() { return message; }
    public boolean isRead() { return read; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // === Setters ===

    public void setId(UUID id) { this.id = id; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public void setEmail(String email) { this.email = email; }
    public void setSubject(String subject) { this.subject = subject; }
    public void setMessage(String message) { this.message = message; }
    public void setRead(boolean read) { this.read = read; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
