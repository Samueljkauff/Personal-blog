package com.example.blog_backend.passwordhasher;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordHasher {
    
    public static void main(String args[]) {
        BCryptPasswordEncoder pwEncoder = new BCryptPasswordEncoder();

        String passwordHash = pwEncoder.encode("INSERT YOUR PASSWORD HERE");

        System.out.println(passwordHash);
    }
}
