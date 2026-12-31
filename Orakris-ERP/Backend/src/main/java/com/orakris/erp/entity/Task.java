package com.orakris.erp.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name="Tasks")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long taskId;

    @NotBlank(message = "Task title is required")
    @Column(name = "title")
    private String title;

    @Column(columnDefinition = "TEXT",name="description")
    private String description;


    @Enumerated(EnumType.STRING)
    @Column(name="TaskStatus")
    public TaskStatus taskStatus;

    @Column(name="parentTaskId")
    private Long parentTaskId;

    @Column(name="deadLine")
    private LocalDate deadLine;

    public Long getTaskId() {
        return taskId;
    }


    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }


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


    public Project getProject() {
        return project;
    }


    public void setProject(Project project) {
        this.project = project;
    }


    public User getUser() {
        return user;
    }


    public void setUser(User user) {
        this.user = user;
    }


    @ManyToOne
    @JoinColumn(name="project_id")
    private Project project;

    @ManyToOne
    @JoinColumn(name="user_username")
    private User user;


    public enum TaskStatus {
    CREATED,
    NOT_STARTED,
    IN_PROGRESS,
    COMPLETED,
    OVERDUE
    }


    public Long getParentTaskId() {
        return parentTaskId;
    }


    public void setParentTaskId(Long parentTaskId) {
        this.parentTaskId = parentTaskId;
    }

}
