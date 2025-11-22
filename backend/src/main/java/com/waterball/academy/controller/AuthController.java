package com.waterball.academy.controller;

import com.waterball.academy.domain.User;
import com.waterball.academy.dto.AuthResponse;
import com.waterball.academy.dto.LoginRequest;
import com.waterball.academy.dto.RegisterRequest;
import com.waterball.academy.service.AuthService;
import com.waterball.academy.util.TokenUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/me")
    public ResponseEntity<AuthResponse> getMe(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader == null) {
            return ResponseEntity.status(401).build();
        }

        String token = TokenUtil.extractToken(authHeader);
        if (token == null) {
            return ResponseEntity.status(401).build();
        }

        Long userId = TokenUtil.parseUserId(token);
        if (userId == null) {
            return ResponseEntity.status(401).build();
        }

        User user = authService.getUserById(userId);

        AuthResponse response = new AuthResponse();
        response.setToken(token);
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setNickname(user.getNickname());
        response.setLevel(user.getLevel());
        response.setExp(user.getExp());

        return ResponseEntity.ok(response);
    }
}
