package com.example.blog_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.blog_backend.dto.request.BlogRequestDTO;
import com.example.blog_backend.model.Blog;
import com.example.blog_backend.model.User;
import com.example.blog_backend.repository.BlogRepository;
import com.example.blog_backend.repository.UserRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class BlogService {
    
private final BlogRepository blogRepository;
private final UserRepository userRepository;

    public BlogService(BlogRepository blogRepository, UserRepository userRepository) {
        this.blogRepository = blogRepository;
        this.userRepository = userRepository;
    }

    public Blog createBlog(BlogRequestDTO request, String email) {
        User user = userRepository.findByEmail(email)
    .orElseThrow(EntityNotFoundException::new);

        Blog post = new Blog();
        post.setTitle(request.title());
        post.setDescription(request.title());
        post.setCategory(request.category());
        post.setImages(request.images());
        post.setUser(user);

        return blogRepository.save(post);
    }
    
    public List<Blog> getBlogs() {
        return blogRepository.findAll();
    }

    public Blog getBlog(int id) {
        return blogRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Post does not exist"));
    }
}
