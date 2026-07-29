package ma.qanoun.api.adapter.in.web;

import ma.qanoun.api.adapter.in.web.dto.UserProfileResponse;
import ma.qanoun.api.domain.model.User;
import ma.qanoun.api.domain.port.in.UserProfileUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserProfileUseCase userProfileUseCase;

    public UserController(UserProfileUseCase userProfileUseCase) {
        this.userProfileUseCase = userProfileUseCase;
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userProfileUseCase.getUserById(UUID.fromString(userDetails.getUsername()));

        return ResponseEntity.ok(new UserProfileResponse(
                user.getId().toString(),
                user.getFullName(),
                user.getEmail(),
                user.getRole().name(),
                user.getCreatedAt()
        ));
    }

    @PutMapping("/me")
    public ResponseEntity<UserProfileResponse> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody UpdateProfileRequest request) {

        User user = userProfileUseCase.updateProfile(
                UUID.fromString(userDetails.getUsername()),
                request.fullName(),
                request.email()
        );

        return ResponseEntity.ok(new UserProfileResponse(
                user.getId().toString(),
                user.getFullName(),
                user.getEmail(),
                user.getRole().name(),
                user.getCreatedAt()
        ));
    }

    public record UpdateProfileRequest(String fullName, String email) {}
}
