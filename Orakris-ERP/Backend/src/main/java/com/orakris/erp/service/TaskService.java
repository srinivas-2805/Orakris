package com.orakris.erp.service;

import com.orakris.erp.repository.CommentRepository;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import org.springframework.stereotype.Service;

import com.orakris.erp.dto.CommentDto;
import com.orakris.erp.dto.SubTaskDto;
import com.orakris.erp.dto.TaskCreationDto;
import com.orakris.erp.dto.TaskResponseDto;
import com.orakris.erp.entity.Project;
import com.orakris.erp.entity.Task;
import com.orakris.erp.entity.User;
import com.orakris.erp.entity.Comments;
import com.orakris.erp.repository.ProjectRepository;
import com.orakris.erp.repository.TaskRepository;
import com.orakris.erp.repository.UserRepository;

import jakarta.validation.constraints.NotNull;

@Service
public class TaskService {

    @Autowired
    private CommentRepository commentRepository;
    @Autowired
    private TaskRepository repo;
    @Autowired
    private ProjectRepository projectRepository;
    @Autowired
    private UserRepository userRepository;

    // ── Helper: map Task → TaskResponseDto safely ──────────────────────────
    private TaskResponseDto toDto(Task task) {
        TaskResponseDto dto = new TaskResponseDto();
        dto.setTaskId(task.getTaskId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setTaskStatus(task.getTaskStatus());
        dto.setDeadLine(task.getDeadLine());
        dto.setProjectId(task.getProject() != null ? task.getProject().getId() : null);
        dto.setUsername(task.getUser() != null ? task.getUser().getUsername() : null);
        return dto;
    }

    // ── Create / Update Task ────────────────────────────────────────────────
    public TaskResponseDto createTask(@NotNull TaskCreationDto dto) {
        Task task;
        if (dto.getTaskId() != null) {
            task = repo.findById(dto.getTaskId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        } else {
            task = new Task();
        }

        Project project = projectRepository
                .findById(dto.getProjectId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        User user = userRepository
                .findByUsername(dto.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setTaskStatus(dto.getTaskStatus());
        task.setDeadLine(dto.getDeadLine());
        task.setProject(project);
        task.setUser(user);

        return toDto(repo.save(task));
    }

    // ── Get My Tasks (for logged-in user) ───────────────────────────────────
    public List<TaskResponseDto> getMyTasks(String username) {
        return repo.findByUserUsernameAndParentTaskIdIsNull(username)
                .stream()
                .filter(task -> task.getProject() != null && task.getUser() != null)
                .map(this::toDto)
                .toList();
    }

    // ── Get Tasks by Project (admin sees all) ───────────────────────────────
    public List<TaskResponseDto> getTasksByProject(Long projectId) {
        return repo.findTopLevelTasksByProjectId(projectId)
                .stream()
                .filter(task -> task.getProject() != null && task.getUser() != null)
                .map(this::toDto)
                .toList();
    }                                                        // ← this brace was missing

    // ── Assign Task ─────────────────────────────────────────────────────────
    public TaskResponseDto assignTaskToEmployee(com.orakris.erp.dto.TaskAssignDto dto) {
        Task task = repo.findById(dto.getTaskId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));

        User user = userRepository.findByUsername(dto.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        task.setUser(user);
        return toDto(repo.save(task));
    }

    // ── Create SubTask ──────────────────────────────────────────────────────
    public SubTaskDto createSubTask(SubTaskDto dto, String callerUsername, boolean isAdmin) {
        Task task;
        if (dto.getTaskId() != null) {
            task = repo.findById(dto.getTaskId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "SubTask not found"));
        } else {
            task = new Task();
        }

        if (dto.getParentTaskId() != null) {
            Task parentTask = repo
                    .findById(dto.getParentTaskId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Parent task not found"));

            if (!isAdmin && !parentTask.getUser().getUsername().equals(callerUsername)) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                        "Not authorized to create a subtask for this task");
            }

            task.setParentTaskId(parentTask.getTaskId());
        } else {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Parent task ID is required for a subtask");
        }

        Project project = projectRepository
                .findById(dto.getProjectId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        User user = userRepository
                .findByUsername(dto.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setTaskStatus(dto.getTaskStatus());
        task.setDeadLine(dto.getDeadLine());
        task.setProject(project);
        task.setUser(user);

        return new SubTaskDto(repo.save(task));
    }

    // ── Get SubTasks ────────────────────────────────────────────────────────
    public List<SubTaskDto> getSubTasks(Long taskId, String username, boolean isAdmin) {
        String taskUsername = repo.findUsernameByTaskId(taskId);
        if (!isAdmin && (taskUsername == null || !taskUsername.equals(username))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Not authorized to access subtasks for this task");
        }

        return repo.findByParentTaskId(taskId).stream()
                .map(SubTaskDto::new)
                .toList();
    }

    // ── Comments ────────────────────────────────────────────────────────────
    public CommentDto NewComment(CommentDto dto, boolean isAdmin) {
        String taskUsername = repo.findUsernameByTaskId(dto.getTaskId());
        if (!isAdmin && (taskUsername == null || !taskUsername.equals(dto.getUsername()))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Not authorized to comment on this task");
        }

        Comments comment;
        if (dto.getId() != null) {
            comment = commentRepository.findById(dto.getId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Comment not found"));
            if (!isAdmin && !comment.getUser().getUsername().equals(dto.getUsername())) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Not authorized to edit this comment");
            }
        } else {
            comment = new Comments();
            User user = userRepository
                    .findByUsername(dto.getUsername())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
            Task task = repo
                    .findById(dto.getTaskId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
            comment.setUser(user);
            comment.setTask(task);
        }

        comment.setDescription(dto.getDescription());
        return new CommentDto(commentRepository.save(comment));
    }

    public List<CommentDto> getComments(Long taskId, String username, boolean isAdmin) {
        String taskUsername = repo.findUsernameByTaskId(taskId);
        if (!isAdmin && (taskUsername == null || !taskUsername.equals(username))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Not authorized to access comments for this task");
        }
        return commentRepository.findAllByTaskTaskId(taskId).stream()
                .map(CommentDto::new)
                .toList();
    }

    // ── Delete ──────────────────────────────────────────────────────────────
    public void deleteTask(Long taskId) {
        Task task = repo.findById(taskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));

        if (!repo.findByParentTaskId(taskId).isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Cannot delete task with existing subtasks");
        }

        repo.delete(task);
    }

    public void deleteSubTask(Long subTaskId) {
        Task task = repo.findById(subTaskId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "SubTask not found"));

        if (task.getParentTaskId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Task is not a subtask");
        }

        repo.delete(task);
    }

    public void deleteComment(Long commentId, String username, boolean isAdmin) {
        Comments comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Comment not found"));

        if (!isAdmin && !comment.getUser().getUsername().equals(username)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Not authorized to delete this comment");
        }

        commentRepository.delete(comment);
    }
}