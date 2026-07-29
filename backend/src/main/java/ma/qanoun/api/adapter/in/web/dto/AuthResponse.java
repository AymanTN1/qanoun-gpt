package ma.qanoun.api.adapter.in.web.dto;

public record AuthResponse(
        String token,
        String fullName,
        String email,
        String role
) {}
