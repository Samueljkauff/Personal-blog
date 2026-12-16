package com.example.blog_backend.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import com.example.blog_backend.dto.LoginResult;
import com.example.blog_backend.dto.request.AuthRequest;
import com.example.blog_backend.dto.response.AuthResponse;
import com.example.blog_backend.model.User;
import com.example.blog_backend.repository.UserRepository;
import com.example.blog_backend.security.JwtService;

@Service
public class AuthService {

    private final BCryptPasswordEncoder pwEncoder = new BCryptPasswordEncoder();
    private final UserRepository userRepository;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, JwtService jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public LoginResult login(AuthRequest request) {
        User found = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED, "Invalid email or password"
            ));

        if (!pwEncoder.matches(request.password(), found.getPasswordHash())) {
            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED, "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(found);

        return new LoginResult("Login successful", token);
    }
}
