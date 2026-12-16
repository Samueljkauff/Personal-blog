package com.example.blog_backend.dto.request;

public record BlogRequestDTO(
    Integer userId, 
    String title, 
    String category,
    String description, 
    String images) {}
