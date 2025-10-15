package com.workflow.project.controller;

import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    
    // Mock projects database
    private static final List<Map<String, Object>> MOCK_PROJECTS = Arrays.asList(
        Map.of(
            "id", 1,
            "name", "E-Commerce Website",
            "description", "Build a modern e-commerce platform with React and Spring Boot",
            "status", "IN_PROGRESS",
            "owner", "john",
            "createdAt", "2024-01-15T10:00:00",
            "dueDate", "2024-06-30T23:59:59"
        ),
        Map.of(
            "id", 2,
            "name", "Mobile App Development",
            "description", "Create a cross-platform mobile app for task management",
            "status", "PLANNING",
            "owner", "jane",
            "createdAt", "2024-02-01T09:00:00",
            "dueDate", "2024-08-15T23:59:59"
        ),
        Map.of(
            "id", 3,
            "name", "API Refactoring",
            "description", "Refactor legacy API to microservices architecture",
            "status", "COMPLETED",
            "owner", "admin",
            "createdAt", "2023-11-01T14:00:00",
            "dueDate", "2024-01-31T23:59:59"
        )
    );
    
    // Mock tasks database
    private static final List<Map<String, Object>> MOCK_TASKS = Arrays.asList(
        Map.of(
            "id", 1, "projectId", 1, "title", "Setup React Project", 
            "description", "Initialize React app with TypeScript", "status", "COMPLETED", 
            "assignee", "john", "priority", "HIGH", "createdAt", "2024-01-16T10:00:00"
        ),
        Map.of(
            "id", 2, "projectId", 1, "title", "Design Database Schema", 
            "description", "Create database tables for products and users", "status", "COMPLETED", 
            "assignee", "jane", "priority", "HIGH", "createdAt", "2024-01-17T10:00:00"
        ),
        Map.of(
            "id", 3, "projectId", 1, "title", "Implement User Authentication", 
            "description", "Add JWT-based authentication system", "status", "IN_PROGRESS", 
            "assignee", "john", "priority", "MEDIUM", "createdAt", "2024-01-20T10:00:00"
        ),
        Map.of(
            "id", 4, "projectId", 1, "title", "Product Catalog UI", 
            "description", "Build responsive product listing page", "status", "TODO", 
            "assignee", "jane", "priority", "MEDIUM", "createdAt", "2024-01-25T10:00:00"
        ),
        Map.of(
            "id", 5, "projectId", 2, "title", "Research Mobile Frameworks", 
            "description", "Compare React Native vs Flutter", "status", "COMPLETED", 
            "assignee", "jane", "priority", "LOW", "createdAt", "2024-02-02T10:00:00"
        ),
        Map.of(
            "id", 6, "projectId", 2, "title", "Create Wireframes", 
            "description", "Design app wireframes and user flow", "status", "IN_PROGRESS", 
            "assignee", "jane", "priority", "HIGH", "createdAt", "2024-02-05T10:00:00"
        )
    );
    
    @GetMapping
    public Map<String, Object> getAllProjects() {
        return Map.of(
            "success", true,
            "count", MOCK_PROJECTS.size(),
            "projects", MOCK_PROJECTS
        );
    }
    
    @GetMapping("/{id}")
    public Map<String, Object> getProject(@PathVariable int id) {
        Optional<Map<String, Object>> project = MOCK_PROJECTS.stream()
            .filter(p -> p.get("id").equals(id))
            .findFirst();
            
        if (project.isPresent()) {
            // Get tasks for this project
            List<Map<String, Object>> tasks = MOCK_TASKS.stream()
                .filter(t -> t.get("projectId").equals(id))
                .toList();
                
            Map<String, Object> projectWithTasks = new HashMap<>(project.get());
            projectWithTasks.put("tasks", tasks);
            projectWithTasks.put("taskCount", tasks.size());
            
            return Map.of(
                "success", true,
                "project", projectWithTasks
            );
        } else {
            return Map.of(
                "success", false,
                "message", "Project not found"
            );
        }
    }
    
    @PostMapping
    public Map<String, Object> createProject(@RequestBody Map<String, String> projectRequest) {
        return Map.of(
            "success", true,
            "message", "Project created successfully",
            "project", Map.of(
                "id", MOCK_PROJECTS.size() + 1,
                "name", projectRequest.get("name"),
                "description", projectRequest.get("description"),
                "status", "PLANNING",
                "owner", projectRequest.getOrDefault("owner", "admin"),
                "createdAt", LocalDateTime.now().toString()
            )
        );
    }
    
    @GetMapping("/{id}/tasks")
    public Map<String, Object> getProjectTasks(@PathVariable int id) {
        List<Map<String, Object>> tasks = MOCK_TASKS.stream()
            .filter(t -> t.get("projectId").equals(id))
            .toList();
            
        return Map.of(
            "success", true,
            "projectId", id,
            "count", tasks.size(),
            "tasks", tasks
        );
    }
    
    @PostMapping("/{id}/tasks")
    public Map<String, Object> createTask(@PathVariable int id, @RequestBody Map<String, String> taskRequest) {
        return Map.of(
            "success", true,
            "message", "Task created successfully",
            "task", Map.of(
                "id", MOCK_TASKS.size() + 1,
                "projectId", id,
                "title", taskRequest.get("title"),
                "description", taskRequest.get("description"),
                "status", "TODO",
                "assignee", taskRequest.getOrDefault("assignee", "unassigned"),
                "priority", taskRequest.getOrDefault("priority", "MEDIUM"),
                "createdAt", LocalDateTime.now().toString()
            )
        );
    }
    
    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {
        // Calculate project statistics
        long totalProjects = MOCK_PROJECTS.size();
        long completedProjects = MOCK_PROJECTS.stream()
            .filter(p -> "COMPLETED".equals(p.get("status")))
            .count();
        long inProgressProjects = MOCK_PROJECTS.stream()
            .filter(p -> "IN_PROGRESS".equals(p.get("status")))
            .count();
            
        // Calculate task statistics
        long totalTasks = MOCK_TASKS.size();
        long completedTasks = MOCK_TASKS.stream()
            .filter(t -> "COMPLETED".equals(t.get("status")))
            .count();
        long inProgressTasks = MOCK_TASKS.stream()
            .filter(t -> "IN_PROGRESS".equals(t.get("status")))
            .count();
        long todoTasks = MOCK_TASKS.stream()
            .filter(t -> "TODO".equals(t.get("status")))
            .count();
            
        return Map.of(
            "success", true,
            "dashboard", Map.of(
                "projects", Map.of(
                    "total", totalProjects,
                    "completed", completedProjects,
                    "inProgress", inProgressProjects,
                    "planning", totalProjects - completedProjects - inProgressProjects
                ),
                "tasks", Map.of(
                    "total", totalTasks,
                    "completed", completedTasks,
                    "inProgress", inProgressTasks,
                    "todo", todoTasks
                ),
                "recentProjects", MOCK_PROJECTS.stream().limit(3).toList(),
                "recentTasks", MOCK_TASKS.stream().limit(5).toList()
            )
        );
    }
}