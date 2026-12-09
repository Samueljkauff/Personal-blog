package com.example.blog_backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.blog_backend.dto.request.AuthRequest;
import com.example.blog_backend.dto.response.AuthResponse;
import com.example.blog_backend.service.AuthService;

@RequestMapping("/api")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @GetMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        AuthResponse data = authService.login(request);

        return ResponseEntity.ok(data);
    }
}
