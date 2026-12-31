package com.orakris.erp.dto;

import jakarta.validation.constraints.NotNull;

public class ProjectAssignDto {
    @NotNull(message = "Username is required")
    private String username;
    @NotNull(message = "Project ID is required")
    private Long ProjectId;
    public String getUsername() {
        return username;
    }
    public void setUsername(String username) {
        this.username = username;
    }
    public Long getProjectId() {
        return ProjectId;
    }
    public void setProjectId(Long projectId) {
        ProjectId = projectId;
    }

}
