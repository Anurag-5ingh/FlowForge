package com.workflow.notification.controller;

import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    
    // Mock notifications database
    private static final List<Map<String, Object>> MOCK_NOTIFICATIONS = Arrays.asList(
        Map.of(
            "id", 1,
            "userId", "john",
            "title", "New Task Assigned",
            "message", "You have been assigned to 'Implement User Authentication' in E-Commerce Website project",
            "type", "TASK_ASSIGNMENT",
            "isRead", false,
            "priority", "MEDIUM",
            "createdAt", "2024-01-20T14:30:00"
        ),
        Map.of(
            "id", 2,
            "userId", "jane",
            "title", "Task Completed",
            "message", "John completed 'Setup React Project' task",
            "type", "TASK_UPDATE",
            "isRead", true,
            "priority", "LOW",
            "createdAt", "2024-01-18T16:45:00"
        ),
        Map.of(
            "id", 3,
            "userId", "admin",
            "title", "Project Deadline Approaching",
            "message", "E-Commerce Website project is due in 30 days",
            "type", "DEADLINE_REMINDER",
            "isRead", false,
            "priority", "HIGH",
            "createdAt", "2024-01-25T09:00:00"
        ),
        Map.of(
            "id", 4,
            "userId", "jane",
            "title", "New Comment",
            "message", "John commented on 'Design Database Schema' task",
            "type", "COMMENT",
            "isRead", false,
            "priority", "LOW",
            "createdAt", "2024-01-26T11:20:00"
        ),
        Map.of(
            "id", 5,
            "userId", "john",
            "title", "Project Created",
            "message", "Mobile App Development project has been created",
            "type", "PROJECT_UPDATE",
            "isRead", true,
            "priority", "MEDIUM",
            "createdAt", "2024-02-01T10:15:00"
        )
    );
    
    // Mock user preferences
    private static final Map<String, Map<String, Object>> MOCK_PREFERENCES = Map.of(
        "john", Map.of(
            "emailNotifications", true,
            "pushNotifications", true,
            "taskAssignments", true,
            "taskUpdates", true,
            "deadlineReminders", true,
            "comments", false
        ),
        "jane", Map.of(
            "emailNotifications", false,
            "pushNotifications", true,
            "taskAssignments", true,
            "taskUpdates", false,
            "deadlineReminders", true,
            "comments", true
        ),
        "admin", Map.of(
            "emailNotifications", true,
            "pushNotifications", true,
            "taskAssignments", true,
            "taskUpdates", true,
            "deadlineReminders", true,
            "comments", true
        )
    );
    
    @GetMapping
    public Map<String, Object> getAllNotifications(@RequestParam(defaultValue = "john") String userId) {
        List<Map<String, Object>> userNotifications = MOCK_NOTIFICATIONS.stream()
            .filter(n -> n.get("userId").equals(userId))
            .sorted((n1, n2) -> ((String)n2.get("createdAt")).compareTo((String)n1.get("createdAt")))
            .toList();
            
        long unreadCount = userNotifications.stream()
            .filter(n -> !(Boolean)n.get("isRead"))
            .count();
            
        return Map.of(
            "success", true,
            "count", userNotifications.size(),
            "unreadCount", unreadCount,
            "notifications", userNotifications
        );
    }
    
    @GetMapping("/{id}")
    public Map<String, Object> getNotification(@PathVariable int id) {
        Optional<Map<String, Object>> notification = MOCK_NOTIFICATIONS.stream()
            .filter(n -> n.get("id").equals(id))
            .findFirst();
            
        if (notification.isPresent()) {
            return Map.of(
                "success", true,
                "notification", notification.get()
            );
        } else {
            return Map.of(
                "success", false,
                "message", "Notification not found"
            );
        }
    }
    
    @PatchMapping("/{id}/read")
    public Map<String, Object> markAsRead(@PathVariable int id) {
        return Map.of(
            "success", true,
            "message", "Notification marked as read",
            "notificationId", id
        );
    }
    
    @PostMapping
    public Map<String, Object> createNotification(@RequestBody Map<String, String> notificationRequest) {
        return Map.of(
            "success", true,
            "message", "Notification created successfully",
            "notification", Map.of(
                "id", MOCK_NOTIFICATIONS.size() + 1,
                "userId", notificationRequest.get("userId"),
                "title", notificationRequest.get("title"),
                "message", notificationRequest.get("message"),
                "type", notificationRequest.getOrDefault("type", "GENERAL"),
                "isRead", false,
                "priority", notificationRequest.getOrDefault("priority", "MEDIUM"),
                "createdAt", LocalDateTime.now().toString()
            )
        );
    }
    
    @GetMapping("/preferences")
    public Map<String, Object> getPreferences(@RequestParam(defaultValue = "john") String userId) {
        Map<String, Object> preferences = MOCK_PREFERENCES.getOrDefault(userId, 
            Map.of(
                "emailNotifications", true,
                "pushNotifications", true,
                "taskAssignments", true,
                "taskUpdates", true,
                "deadlineReminders", true,
                "comments", true
            )
        );
        
        return Map.of(
            "success", true,
            "userId", userId,
            "preferences", preferences
        );
    }
    
    @PutMapping("/preferences")
    public Map<String, Object> updatePreferences(@RequestBody Map<String, Object> preferencesRequest) {
        String userId = (String) preferencesRequest.get("userId");
        Map<String, Object> preferences = (Map<String, Object>) preferencesRequest.get("preferences");
        
        return Map.of(
            "success", true,
            "message", "Notification preferences updated successfully",
            "userId", userId,
            "preferences", preferences
        );
    }
    
    @GetMapping("/stats")
    public Map<String, Object> getNotificationStats(@RequestParam(defaultValue = "john") String userId) {
        List<Map<String, Object>> userNotifications = MOCK_NOTIFICATIONS.stream()
            .filter(n -> n.get("userId").equals(userId))
            .toList();
            
        long totalNotifications = userNotifications.size();
        long unreadNotifications = userNotifications.stream()
            .filter(n -> !(Boolean)n.get("isRead"))
            .count();
        long highPriorityNotifications = userNotifications.stream()
            .filter(n -> "HIGH".equals(n.get("priority")))
            .count();
            
        // Count by type
        Map<String, Long> notificationsByType = new HashMap<>();
        userNotifications.forEach(n -> {
            String type = (String) n.get("type");
            notificationsByType.put(type, notificationsByType.getOrDefault(type, 0L) + 1);
        });
        
        return Map.of(
            "success", true,
            "userId", userId,
            "stats", Map.of(
                "total", totalNotifications,
                "unread", unreadNotifications,
                "read", totalNotifications - unreadNotifications,
                "highPriority", highPriorityNotifications,
                "byType", notificationsByType
            )
        );
    }
}