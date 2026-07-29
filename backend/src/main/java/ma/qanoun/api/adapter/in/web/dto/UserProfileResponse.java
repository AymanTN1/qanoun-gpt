package ma.qanoun.api.adapter.in.web.dto;

import java.time.LocalDateTime;

public record UserProfileResponse(
        String id,
        String fullName,
        String email,
        String role,
        LocalDateTime createdAt
) {}
