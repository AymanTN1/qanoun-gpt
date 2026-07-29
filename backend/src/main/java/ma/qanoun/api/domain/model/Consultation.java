package ma.qanoun.api.domain.model;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Domain model representing a legal consultation session.
 * Will later be enriched with RAG/LLM response data.
 */
public class Consultation {

    private UUID id;
    private UUID userId;
    private String question;
    private String answer;
    private String legalReferences;
    private Status status;
    private LocalDateTime createdAt;

    public enum Status {
        PENDING, COMPLETED, FAILED
    }

    public Consultation() {
    }

    public Consultation(UUID id, UUID userId, String question, String answer,
                        String legalReferences, Status status, LocalDateTime createdAt) {
        this.id = id;
        this.userId = userId;
        this.question = question;
        this.answer = answer;
        this.legalReferences = legalReferences;
        this.status = status;
        this.createdAt = createdAt;
    }

    // === Getters ===

    public UUID getId() { return id; }
    public UUID getUserId() { return userId; }
    public String getQuestion() { return question; }
    public String getAnswer() { return answer; }
    public String getLegalReferences() { return legalReferences; }
    public Status getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // === Setters ===

    public void setId(UUID id) { this.id = id; }
    public void setUserId(UUID userId) { this.userId = userId; }
    public void setQuestion(String question) { this.question = question; }
    public void setAnswer(String answer) { this.answer = answer; }
    public void setLegalReferences(String legalReferences) { this.legalReferences = legalReferences; }
    public void setStatus(Status status) { this.status = status; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
