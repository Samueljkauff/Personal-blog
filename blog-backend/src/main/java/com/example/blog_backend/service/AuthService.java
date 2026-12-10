package com.example.blog_backend.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import com.example.blog_backend.dto.request.AuthRequest;
import com.example.blog_backend.dto.response.AuthResponse;
import com.example.blog_backend.model.User;
import com.example.blog_backend.repository.UserRepository;

@Service
public class AuthService {

    private final BCryptPasswordEncoder pwEncoder = new BCryptPasswordEncoder();
    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public AuthResponse login(AuthRequest request) {
        User found = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED, "Invalid email or password"
        ));
        System.out.println(pwEncoder.matches("***REMOVED***", found.getPasswordHash()));
        if (!pwEncoder.matches(request.password(), found.getPasswordHash())) {
            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED, "Invalid email or password"
            );
        }

        return new AuthResponse(
            found.getUserId(),
            found.getEmail(),
            found.getFirstName(),
            found.getLastName()
        );
    }
}
