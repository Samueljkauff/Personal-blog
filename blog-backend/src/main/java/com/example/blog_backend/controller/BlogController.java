package com.example.blog_backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.blog_backend.dto.request.BlogRequestDTO;
import com.example.blog_backend.model.Blog;
import com.example.blog_backend.service.BlogService;

@RestController
@RequestMapping("/api/content")
public class BlogController {
    private final BlogService blogService;

    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }   

    @GetMapping("/create")
    public ResponseEntity<Blog> createBlog(@RequestBody BlogRequestDTO request) {
        Blog blog = blogService.createBlog(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(blog);
    }
}
