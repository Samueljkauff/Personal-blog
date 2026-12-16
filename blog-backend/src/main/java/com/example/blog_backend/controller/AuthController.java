package com.example.blog_backend.controller;

import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.blog_backend.dto.LoginResult;
import com.example.blog_backend.dto.request.AuthRequest;
import com.example.blog_backend.dto.response.AuthResponse;
import com.example.blog_backend.service.AuthService;
import org.springframework.http.HttpHeaders;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/auth/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {

        LoginResult result = authService.login(request);

        ResponseCookie cookie = ResponseCookie.from("access_token", result.token())
            .httpOnly(true)
            .secure(false) // Local HTTP development only
            .path("/")
            .maxAge(45 * 60)
            .sameSite("Lax")
            .build();

        return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(new AuthResponse(result.message()));
    }

    @GetMapping("/auth/csrf")
    public ResponseEntity<Void> getCsrfToken(CsrfToken csrfToken) {
        csrfToken.getToken();

        return ResponseEntity.noContent().build();
    }
}
