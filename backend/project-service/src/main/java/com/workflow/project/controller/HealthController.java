package com.workflow.project.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/")
public class HealthController {
    
    @GetMapping
    public Map<String, String> health() {
        return Map.of("service", "project", "status", "up", "port", "9002");
    }
    
    @GetMapping("/health")
    public Map<String, String> healthCheck() {
        return Map.of("service", "project-service", "status", "running");
    }
}