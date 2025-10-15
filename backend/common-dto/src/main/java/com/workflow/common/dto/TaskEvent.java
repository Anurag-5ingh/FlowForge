package com.workflow.common.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TaskEvent {
    public enum EventType {
        TASK_CREATED,
        TASK_UPDATED,
        TASK_DELETED,
        TASK_STATUS_UPDATED
    }

    private EventType eventType;
    private Long taskId;
    private Long projectId;
    private String title;
    private TaskStatus newStatus;
    private String updatedBy;
    private Instant timestamp;

    public static TaskEvent createTaskStatusUpdateEvent(
            Long taskId, Long projectId, String title, 
            TaskStatus newStatus, String updatedBy) {
        return TaskEvent.builder()
                .eventType(EventType.TASK_STATUS_UPDATED)
                .taskId(taskId)
                .projectId(projectId)
                .title(title)
                .newStatus(newStatus)
                .updatedBy(updatedBy)
                .timestamp(Instant.now())
                .build();
    }
}
