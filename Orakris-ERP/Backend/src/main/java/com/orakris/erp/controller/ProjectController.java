package com.orakris.erp.controller;

import com.orakris.erp.repository.CommentRepository;
import com.orakris.erp.service.TaskService;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;

import com.orakris.erp.dto.CommentDto;
import com.orakris.erp.dto.ProjectAssignDto;
import com.orakris.erp.dto.ProjectDto;
import com.orakris.erp.dto.SubTaskDto;
import com.orakris.erp.dto.TaskCreationDto;
import com.orakris.erp.dto.TaskResponseDto;
import com.orakris.erp.entity.Project;
import com.orakris.erp.entity.ProjectEmployee;
import com.orakris.erp.entity.Task;

import com.orakris.erp.service.ProjectService;
import com.orakris.erp.service.UserService;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/project")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ProjectController {
    private final CommentRepository commentRepository;
    @Autowired
    private TaskService taskService;
    @Autowired
    private ProjectService projectService;

    @Autowired
    ProjectController(TaskService taskService, CommentRepository commentRepository) {
        this.taskService = taskService;
        this.commentRepository = commentRepository;
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleExceptions(Exception ex) {
        if (ex instanceof ResponseStatusException) {
            ResponseStatusException rse = (ResponseStatusException) ex;
            return ResponseEntity.status(rse.getStatusCode()).body(rse.getReason());
        }
        if (ex instanceof org.springframework.web.bind.MethodArgumentNotValidException ||
                ex instanceof org.springframework.http.converter.HttpMessageNotReadableException) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid request payload");
        }
        if (ex instanceof org.springframework.security.access.AccessDeniedException ||
                ex instanceof org.springframework.security.core.AuthenticationException) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied");
        }
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Internal Server Error");
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    @PostMapping("/create")
    public ResponseEntity<ProjectDto> createProject(@Valid @RequestBody ProjectDto projectDto) {
        return ResponseEntity.ok(projectService.createProject(projectDto));
    }

    @PreAuthorize("hasAnyRole('USER','ADMIN', 'SUPERADMIN')")
    @GetMapping("/getAllProjects")
    public ResponseEntity<List<ProjectDto>> getAllProjects(Authentication authentication) {
        try {
            boolean isPrivileged = authentication.getAuthorities().stream()
                    .anyMatch(a -> {
                        String auth = a.getAuthority();
                        return auth.equals("ROLE_ADMIN") || auth.equals("ROLE_SUPERADMIN");
                    });
            if (isPrivileged) {
                System.out.println("admin");
                return ResponseEntity.ok(projectService.getAllProjects());
            }
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            return ResponseEntity.ok(projectService.getAllProjectsByEmpId(userDetails.getUsername()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/assign")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<ProjectEmployee> assignUserToProject(@Valid @RequestBody ProjectAssignDto pa) {
        return ResponseEntity.ok(projectService.assignEmployeeToProject(pa));
    }

    @DeleteMapping("/{projectId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Void> deleteProject(@PathVariable Long projectId) {
        projectService.deleteProject(projectId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{projectId}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<ProjectDto> getProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(projectService.getProjectById(projectId));
    }

    @GetMapping("/{projectId}/users")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<com.orakris.erp.dto.UserResponseDto>> getProjectUsers(
            @PathVariable Long projectId) {
        return ResponseEntity.ok(projectService.getUsersByProjectId(projectId));
    }

    // ── NEW: Get all top-level tasks for a project (admin sees all users) ──
    @GetMapping("/tasks/byproject/{projectId}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<TaskResponseDto>> getTasksByProject(
            @PathVariable Long projectId,
            Authentication authentication) {
        try {
            boolean isAdmin = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN")
                            || a.getAuthority().equals("ROLE_SUPERADMIN"));

            List<TaskResponseDto> tasks = taskService.getTasksByProject(projectId);

            if (!isAdmin) {
                // Regular users only see their own tasks
                UserDetails userDetails = (UserDetails) authentication.getPrincipal();
                String username = userDetails.getUsername();
                tasks = tasks.stream()
                        .filter(t -> username.equals(t.getUsername()))
                        .toList();
            }

            return ResponseEntity.ok(tasks);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    // tasks
    @PostMapping("/task/assign")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<TaskResponseDto> assignTaskToEmployee(
            @Valid @RequestBody com.orakris.erp.dto.TaskAssignDto dto) {
        return ResponseEntity.ok(taskService.assignTaskToEmployee(dto));
    }

    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    @PostMapping("/task/create")
    public ResponseEntity<TaskResponseDto> createTask(@Valid @RequestBody TaskCreationDto task) {
        if (task.getTaskId() == null) {
            return ResponseEntity.status(HttpStatus.CREATED).body(taskService.createTask(task));
        }
        return ResponseEntity.ok(taskService.createTask(task));
    }

    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    @GetMapping("/task/getMyTasks")
    public ResponseEntity<List<TaskResponseDto>> getMyTasks(Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            return ResponseEntity.ok(taskService.getMyTasks(userDetails.getUsername()));
        } catch (Exception ex) {
            ex.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }

    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    @PostMapping("/task/subtask/create")
    public ResponseEntity<SubTaskDto> createSubTask(@Valid @RequestBody SubTaskDto subtask,
            Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_SUPERADMIN"));
        if (subtask.getTaskId() == null) {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(taskService.createSubTask(subtask, userDetails.getUsername(), isAdmin));
        }
        return ResponseEntity.ok(taskService.createSubTask(subtask, userDetails.getUsername(), isAdmin));
    }

    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    @GetMapping("/task/subtask/{taskId}")
    public ResponseEntity<List<SubTaskDto>> getSubTasks(@PathVariable Long taskId, Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_SUPERADMIN"));
        return ResponseEntity.ok(taskService.getSubTasks(taskId, userDetails.getUsername(), isAdmin));
    }

    // comments
    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    @PostMapping("/task/comment/newcomment")
    public ResponseEntity<CommentDto> addComment(@Valid @RequestBody CommentDto entity, Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        entity.setUsername(userDetails.getUsername());
        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_SUPERADMIN"));
        if (entity.getId() == null) {
            return ResponseEntity.status(HttpStatus.CREATED).body(taskService.NewComment(entity, isAdmin));
        }
        return ResponseEntity.ok(taskService.NewComment(entity, isAdmin));
    }

    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    @GetMapping("/task/comment/getComments")
    public ResponseEntity<List<CommentDto>> getComments(@RequestParam Long taskId, Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_SUPERADMIN"));
        return ResponseEntity.ok(taskService.getComments(taskId, userDetails.getUsername(), isAdmin));
    }

    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    @DeleteMapping("/task/{taskId}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long taskId) {
        taskService.deleteTask(taskId);
        return ResponseEntity.ok().build();
    }

    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    @DeleteMapping("/task/subtask/{taskId}")
    public ResponseEntity<Void> deleteSubTask(@PathVariable Long taskId) {
        taskService.deleteSubTask(taskId);
        return ResponseEntity.ok().build();
    }

    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    @DeleteMapping("/task/comment/{commentId}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long commentId, Authentication authentication) {
        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_SUPERADMIN"));
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        taskService.deleteComment(commentId, userDetails.getUsername(), isAdmin);
        return ResponseEntity.ok().build();
    }
}