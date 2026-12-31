package com.orakris.erp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TaskAssignDto {

    @NotNull(message = "Task ID is required")
    private Long taskId;

    @NotBlank(message = "Username is required")
    private String username;

    public TaskAssignDto() {
    }

    public TaskAssignDto(Long taskId, String username) {
        this.taskId = taskId;
        this.username = username;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
