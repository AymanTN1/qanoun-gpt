package ma.qanoun.api.adapter.in.web;

import jakarta.validation.Valid;
import ma.qanoun.api.adapter.in.web.dto.AuthResponse;
import ma.qanoun.api.adapter.in.web.dto.LoginRequest;
import ma.qanoun.api.adapter.in.web.dto.RegisterRequest;
import ma.qanoun.api.domain.model.User;
import ma.qanoun.api.domain.port.in.AuthUseCase;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthUseCase authUseCase;

    public AuthController(AuthUseCase authUseCase) {
        this.authUseCase = authUseCase;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        User user = authUseCase.register(request.fullName(), request.email(), request.password());
        String token = authUseCase.login(request.email(), request.password());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(token, user.getFullName(), user.getEmail(), user.getRole().name()));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        String token = authUseCase.login(request.email(), request.password());

        // We need to fetch user info for the response — login returns only the token.
        // This is acceptable since login is not a high-frequency operation.
        return ResponseEntity.ok(new AuthResponse(token, null, request.email(), null));
    }
}
