package com.workflow.auth.config;

import com.workflow.auth.entity.User;
import com.workflow.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataLoader implements CommandLineRunner {
    
    private final UserRepository userRepository;
    
    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            log.info("Loading initial demo users...");
            
            // Create demo users
            User admin = new User("admin", "admin@example.com", "admin123", "ADMIN");
            User john = new User("john", "john@example.com", "john123", "USER");
            User jane = new User("jane", "jane@example.com", "jane123", "USER");
            
            userRepository.save(admin);
            userRepository.save(john);
            userRepository.save(jane);
            
            log.info("Created {} demo users", userRepository.count());
        } else {
            log.info("Found {} existing users in database", userRepository.count());
        }
    }
}