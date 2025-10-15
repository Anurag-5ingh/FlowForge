package com.workflow.auth.controller;

import com.workflow.auth.entity.User;
import com.workflow.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {
    
    private final UserRepository userRepository;
    
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> loginRequest) {
        String username = loginRequest.get("username");
        String password = loginRequest.get("password");
        
        log.debug("Login attempt for username: {}", username);
        
        Optional<User> userOpt = userRepository.findByUsername(username);
        
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            User user = userOpt.get();
            log.info("Successful login for user: {}", username);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Login successful",
                "token", "jwt-token-" + user.getId() + "-" + System.currentTimeMillis(),
                "user", Map.of(
                    "id", user.getId(),
                    "username", user.getUsername(),
                    "email", user.getEmail(),
                    "role", user.getRole()
                )
            ));
        } else {
            log.warn("Failed login attempt for username: {}", username);
            return ResponseEntity.ok(Map.of(
                "success", false,
                "message", "Invalid username or password"
            ));
        }
    }
    
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, String> registerRequest) {
        String username = registerRequest.get("username");
        String email = registerRequest.get("email");
        String password = registerRequest.get("password");
        
        log.debug("Registration attempt for username: {}, email: {}", username, email);
        
        // Validate input
        if (username == null || username.trim().isEmpty()) {
            return ResponseEntity.ok(Map.of(
                "success", false,
                "message", "Username is required"
            ));
        }
        
        if (email == null || email.trim().isEmpty()) {
            return ResponseEntity.ok(Map.of(
                "success", false,
                "message", "Email is required"
            ));
        }
        
        if (password == null || password.length() < 6) {
            return ResponseEntity.ok(Map.of(
                "success", false,
                "message", "Password must be at least 6 characters long"
            ));
        }
        
        // Check if user already exists
        if (userRepository.existsByUsernameOrEmail(username, email)) {
            log.warn("Registration failed - user exists: username={}, email={}", username, email);
            return ResponseEntity.ok(Map.of(
                "success", false,
                "message", "User with this username or email already exists"
            ));
        }
        
        try {
            // Create new user
            User newUser = new User(username, email, password, "USER");
            User savedUser = userRepository.save(newUser);
            
            log.info("User registered successfully: {}", username);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "User registered successfully",
                "user", Map.of(
                    "id", savedUser.getId(),
                    "username", savedUser.getUsername(),
                    "email", savedUser.getEmail(),
                    "role", savedUser.getRole()
                )
            ));
        } catch (Exception e) {
            log.error("Error during user registration: ", e);
            return ResponseEntity.ok(Map.of(
                "success", false,
                "message", "Registration failed due to server error"
            ));
        }
    }
    
    @GetMapping("/users")
    public ResponseEntity<Map<String, Object>> getAllUsers() {
        try {
            List<User> users = userRepository.findAll();
            
            List<Map<String, Object>> userDtos = users.stream()
                .map(user -> {
                    Map<String, Object> userMap = new HashMap<>();
                    userMap.put("id", user.getId());
                    userMap.put("username", user.getUsername());
                    userMap.put("email", user.getEmail());
                    userMap.put("role", user.getRole());
                    userMap.put("createdAt", user.getCreatedAt().toString());
                    return userMap;
                })
                .collect(Collectors.toList());
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "count", users.size(),
                "users", userDtos
            ));
        } catch (Exception e) {
            log.error("Error fetching users: ", e);
            return ResponseEntity.ok(Map.of(
                "success", false,
                "message", "Failed to fetch users"
            ));
        }
    }
}
