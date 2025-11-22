package com.waterball.academy.service;

import com.waterball.academy.domain.User;
import com.waterball.academy.dto.AuthResponse;
import com.waterball.academy.dto.LoginRequest;
import com.waterball.academy.dto.RegisterRequest;
import com.waterball.academy.repository.UserRepository;
import com.waterball.academy.util.TokenUtil;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPasswordHash(request.getPassword()); // TODO: Use real hashing in production
        user.setNickname(request.getNickname());
        user.setLevel(1);
        user.setExp(0);

        user = userRepository.save(user);
        return mapToResponse(user);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPasswordHash().equals(request.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return mapToResponse(user);
    }

    @SuppressWarnings("null")
    public User getUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private AuthResponse mapToResponse(User user) {
        AuthResponse response = new AuthResponse();
        response.setToken(TokenUtil.generateToken(user.getId()));
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setNickname(user.getNickname());
        response.setLevel(user.getLevel());
        response.setExp(user.getExp());
        return response;
    }
}
