package ma.qanoun.api.domain.port.out;

/**
 * Output port for LLM/RAG service integration.
 * This is a placeholder for the future RAG multi-agent system.
 *
 * The implementation will be provided as an adapter when the
 * vector database and LLM integration are set up (Étape 2).
 */
public interface LlmService {

    /**
     * Process a legal question and return an AI-generated answer
     * sourced from Moroccan law documents.
     *
     * @param question the user's legal question (can be in French, Arabic, or Darija)
     * @param userId   the user ID for context tracking
     * @return the AI-generated legal response with references
     */
    String processLegalQuestion(String question, String userId);
}
