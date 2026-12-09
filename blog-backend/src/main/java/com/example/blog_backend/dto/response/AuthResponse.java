package com.example.blog_backend.dto.response;

public record AuthResponse (
    int id,
    String email,
    String firstName,
    String lastName
) {}
