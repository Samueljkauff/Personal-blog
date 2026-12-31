package com.example.blog_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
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

    @PostMapping("/create")
    public ResponseEntity<Blog> createBlog(@RequestBody BlogRequestDTO request, Authentication authentication) {
        Blog blog = blogService.createBlog(request, authentication.getName());

        return ResponseEntity.status(HttpStatus.CREATED).body(blog);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Blog>> getPosts() {
        List<Blog> blogs = blogService.getBlogs();
        return ResponseEntity.ok(blogs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Blog> getPost(@PathVariable int id) {
        Blog post = blogService.getBlog(id);
        return ResponseEntity.ok(post);
    }
}
