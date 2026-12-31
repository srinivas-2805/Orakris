package com.orakris.erp.dto;

import com.orakris.erp.entity.Comments;

import jakarta.validation.constraints.NotNull;



public class CommentDto {

    private Long id;

    private String description;


    @NotNull
    private String username;
    private Long taskId;

    // Constructors

    public CommentDto() {
    }

    // Entity -> DTO constructor
    public CommentDto(Comments comment) {

        this.id = comment.getId();

        this.description =
                comment.getDescription();

        this.username =
                comment.getUser() != null
                ? comment.getUser().getUsername()
                : null;
        this.taskId=comment.getTask().getTaskId();
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(
            String description
    ) {
        this.description = description;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(
            String username
    ) {
        this.username = username;
    }
      public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

}