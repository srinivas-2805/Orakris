package com.orakris.erp.dto;

import java.time.LocalDate;

import com.orakris.erp.entity.Task.TaskStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TaskResponseDto {

    @NotBlank(message = "Task title is required")
    private String title;
    private Long TaskId;

    private String description;


    private TaskStatus taskStatus;


    private LocalDate deadLine;

    @NotNull(message = "Project ID is required")
    private Long projectId;


    private String username;

    // Constructors
    public TaskResponseDto() {
    }

    public TaskResponseDto(
            String title,
            String description,
            TaskStatus taskStatus,
            LocalDate deadLine,
            Long projectId,
            String username
    ) {
        this.title = title;
        this.description = description;
        this.taskStatus = taskStatus;
        this.deadLine = deadLine;
        this.projectId = projectId;
        this.username = username;
    }

    // Getters and Setters

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public TaskStatus getTaskStatus() {
        return taskStatus;
    }

    public void setTaskStatus(TaskStatus taskStatus) {
        this.taskStatus = taskStatus;
    }

    public LocalDate getDeadLine() {
        return deadLine;
    }

    public void setDeadLine(LocalDate deadLine) {
        this.deadLine = deadLine;
    }

    public Long getProjectId() {
        return projectId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return TaskId;
    }

    public void setTaskId(Long taskId) {
        TaskId = taskId;
    }

}
