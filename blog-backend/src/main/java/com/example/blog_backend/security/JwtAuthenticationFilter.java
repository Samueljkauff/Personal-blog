package com.example.blog_backend.security;

import java.io.IOException;
import java.util.Arrays;
import java.util.Collections;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain filterChain
) throws ServletException, IOException {

    Cookie[] cookies = request.getCookies();

    if (cookies == null) {
        filterChain.doFilter(request, response);
        return;
    }

    String token = Arrays.stream(cookies)
            .filter(cookie -> cookie.getName().equals("access_token"))
            .map(Cookie::getValue)
            .findFirst()
            .orElse(null);

    if (token == null) {
        filterChain.doFilter(request, response);
        return;
    }

    try {
        Claims claims = jwtService.extractAllClaims(token);

        String email = claims.getSubject();

        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        email,
                        null,
                        Collections.emptyList()
                );

    if (SecurityContextHolder.getContext().getAuthentication() == null) {
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);
    }

    } catch (JwtException | IllegalArgumentException e) {
        SecurityContextHolder.clearContext();
    }

        filterChain.doFilter(request, response);
    }
}