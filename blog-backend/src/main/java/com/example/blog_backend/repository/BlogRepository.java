package com.example.blog_backend.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.blog_backend.model.Blog;

public interface BlogRepository extends JpaRepository<Blog, Integer> {

}
