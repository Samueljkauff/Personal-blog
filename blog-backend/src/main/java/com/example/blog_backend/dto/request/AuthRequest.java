package com.example.blog_backend.dto.request;

public record AuthRequest (
    String email,
    String password
) {}
