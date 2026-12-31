package com.orakris.erp.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.CommentDto;
import com.orakris.erp.dto.SubTaskDto;
import com.orakris.erp.dto.TaskCreationDto;
import com.orakris.erp.dto.TaskResponseDto;
import com.orakris.erp.entity.Comments;
import com.orakris.erp.entity.Project;
import com.orakris.erp.entity.Task;
import com.orakris.erp.entity.User;
import com.orakris.erp.repository.CommentRepository;
import com.orakris.erp.repository.ProjectRepository;
import com.orakris.erp.repository.TaskRepository;
import com.orakris.erp.repository.UserRepository;

@ExtendWith(MockitoExtension.class)
public class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @Mock
    private ProjectRepository projectRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private CommentRepository commentRepository;

    @InjectMocks
    private TaskService taskService;

    private Task testTask;
    private Project testProject;
    private User testUser;
    private Comments testComment;

    @BeforeEach
    void setUp() {
        testProject = new Project();
        testProject.setId(1L);
        testProject.setProjectName("Project Alpha");

        testUser = new User();
        testUser.setId(1L);
        testUser.setUsername("user1");

        testTask = new Task();
        testTask.setTaskId(100L);
        testTask.setTitle("Test Task");
        testTask.setProject(testProject);
        testTask.setUser(testUser);

        testComment = new Comments();
        testComment.setId(10L);
        testComment.setTask(testTask);
        testComment.setUser(testUser);
        testComment.setDescription("Test comment");
    }

    @Test
    void createTask_ShouldCreateNewTask_WhenTaskIdIsNull() {
        TaskCreationDto dto = new TaskCreationDto();
        dto.setProjectId(1L);
        dto.setUsername("user1");
        dto.setTitle("New Task");

        when(projectRepository.findById(1L)).thenReturn(Optional.of(testProject));
        when(userRepository.findByUsername("user1")).thenReturn(Optional.of(testUser));
        when(taskRepository.save(any(Task.class))).thenAnswer(i -> i.getArguments()[0]);

        TaskResponseDto result = taskService.createTask(dto);

        assertNotNull(result);
        assertEquals("New Task", result.getTitle());
        assertEquals(testProject.getId(), result.getProjectId());
        assertEquals(testUser.getUsername(), result.getUsername());
        verify(taskRepository, times(1)).save(any(Task.class));
    }

    @Test
    void createTask_ShouldUpdateExistingTask_WhenTaskIdIsProvided() {
        TaskCreationDto dto = new TaskCreationDto();
        dto.setTaskId(100L);
        dto.setProjectId(1L);
        dto.setUsername("user1");
        dto.setTitle("Updated Task");

        when(taskRepository.findById(100L)).thenReturn(Optional.of(testTask));
        when(projectRepository.findById(1L)).thenReturn(Optional.of(testProject));
        when(userRepository.findByUsername("user1")).thenReturn(Optional.of(testUser));
        when(taskRepository.save(any(Task.class))).thenAnswer(i -> i.getArguments()[0]);

        TaskResponseDto result = taskService.createTask(dto);

        assertEquals("Updated Task", result.getTitle());
        verify(taskRepository, times(1)).findById(100L);
    }

    @Test
    void createTask_ShouldThrowException_WhenProjectNotFound() {
        TaskCreationDto dto = new TaskCreationDto();
        dto.setProjectId(99L);
        dto.setUsername("user1");

        when(projectRepository.findById(99L)).thenReturn(Optional.empty());

        ResponseStatusException ex = assertThrows(ResponseStatusException.class, () -> taskService.createTask(dto));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
        assertEquals("Project not found", ex.getReason());
    }

    @Test
    void getMyTasks_ShouldReturnMappedDtos() {
        when(taskRepository.findByUserUsernameAndParentTaskIdIsNull("user1"))
                .thenReturn(Arrays.asList(testTask));

        List<TaskResponseDto> result = taskService.getMyTasks("user1");

        assertEquals(1, result.size());
        assertEquals(100L, result.get(0).getTaskId());
        assertEquals("user1", result.get(0).getUsername());
        assertEquals(1L, result.get(0).getProjectId());
    }

    @Test
    void createSubTask_ShouldCreateNewSubTask() {
        SubTaskDto dto = new SubTaskDto();
        dto.setParentTaskId(100L);
        dto.setProjectId(1L);
        dto.setUsername("user1");
        dto.setTitle("Subtask 1");

        when(projectRepository.findById(1L)).thenReturn(Optional.of(testProject));
        when(userRepository.findByUsername("user1")).thenReturn(Optional.of(testUser));
        when(taskRepository.findById(100L)).thenReturn(Optional.of(testTask));
        when(taskRepository.save(any(Task.class))).thenAnswer(i -> {
            Task t = (Task) i.getArguments()[0];
            t.setTaskId(101L);
            return t;
        });

        SubTaskDto result = taskService.createSubTask(dto, "user1", false);

        assertNotNull(result);
        assertEquals(101L, result.getTaskId());
        assertEquals(100L, result.getParentTaskId());
    }

    @Test
    void getSubTasks_ShouldReturnListOfSubTaskDtos() {
        Task subTask = new Task();
        subTask.setTaskId(101L);
        subTask.setParentTaskId(100L);
        subTask.setProject(testProject);
        subTask.setUser(testUser);

        when(taskRepository.findUsernameByTaskId(100L)).thenReturn("user1");
        when(taskRepository.findByParentTaskId(100L)).thenReturn(Arrays.asList(subTask));

        List<SubTaskDto> result = taskService.getSubTasks(100L, "user1", false);

        assertEquals(1, result.size());
        assertEquals(101L, result.get(0).getTaskId());
    }

    @Test
    void newComment_ShouldCreateNewComment() {
        CommentDto dto = new CommentDto();
        dto.setTaskId(100L);
        dto.setUsername("user1");
        dto.setDescription("New Comm");

        when(taskRepository.findUsernameByTaskId(100L)).thenReturn("user1");
        when(userRepository.findByUsername("user1")).thenReturn(Optional.of(testUser));
        when(taskRepository.findById(100L)).thenReturn(Optional.of(testTask));
        when(commentRepository.save(any(Comments.class))).thenAnswer(i -> {
            Comments c = (Comments) i.getArguments()[0];
            c.setId(11L);
            return c;
        });

        CommentDto result = taskService.NewComment(dto, false);

        assertNotNull(result);
        assertEquals(11L, result.getId());
        assertEquals("New Comm", result.getDescription());
    }

    @Test
    void newComment_ShouldUpdateExistingComment_IfAuthorized() {
        CommentDto dto = new CommentDto();
        dto.setId(10L);
        dto.setTaskId(100L);
        dto.setUsername("user1");
        dto.setDescription("Updated Comm");

        when(taskRepository.findUsernameByTaskId(100L)).thenReturn("user1");
        when(commentRepository.findById(10L)).thenReturn(Optional.of(testComment));
        when(commentRepository.save(any(Comments.class))).thenAnswer(i -> i.getArguments()[0]);

        CommentDto result = taskService.NewComment(dto, false);

        assertEquals("Updated Comm", result.getDescription());
    }

    @Test
    void newComment_ShouldThrowForbidden_IfUnauthorizedToTask() {
        CommentDto dto = new CommentDto();
        dto.setId(10L);
        dto.setTaskId(100L);
        dto.setUsername("hacker");

        when(taskRepository.findUsernameByTaskId(100L)).thenReturn("user1");

        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> taskService.NewComment(dto, false));
        assertEquals(HttpStatus.FORBIDDEN, ex.getStatusCode());
    }

    @Test
    void getComments_ShouldReturnCommentsForTask() {
        when(taskRepository.findUsernameByTaskId(100L)).thenReturn("user1");
        when(commentRepository.findAllByTaskTaskId(100L)).thenReturn(Arrays.asList(testComment));

        List<CommentDto> result = taskService.getComments(100L, "user1", false);

        assertEquals(1, result.size());
        assertEquals(10L, result.get(0).getId());
    }

    @Test
    void deleteTask_ShouldDeleteTask_WhenNoSubtasksExist() {
        when(taskRepository.findById(100L)).thenReturn(Optional.of(testTask));
        when(taskRepository.findByParentTaskId(100L)).thenReturn(Collections.emptyList());

        taskService.deleteTask(100L);

        verify(taskRepository, times(1)).delete(testTask);
    }

    @Test
    void deleteTask_ShouldThrowException_WhenSubtasksExist() {
        when(taskRepository.findById(100L)).thenReturn(Optional.of(testTask));
        when(taskRepository.findByParentTaskId(100L)).thenReturn(Arrays.asList(new Task()));

        ResponseStatusException ex = assertThrows(ResponseStatusException.class, () -> taskService.deleteTask(100L));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatusCode());
        verify(taskRepository, never()).delete(any());
    }

    @Test
    void deleteSubTask_ShouldDelete_WhenItIsSubTask() {
        testTask.setParentTaskId(50L);
        when(taskRepository.findById(100L)).thenReturn(Optional.of(testTask));

        taskService.deleteSubTask(100L);

        verify(taskRepository, times(1)).delete(testTask);
    }

    @Test
    void deleteSubTask_ShouldThrowException_WhenNotSubTask() {
        testTask.setParentTaskId(null);
        when(taskRepository.findById(100L)).thenReturn(Optional.of(testTask));

        ResponseStatusException ex = assertThrows(ResponseStatusException.class, () -> taskService.deleteSubTask(100L));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatusCode());
    }

    @Test
    void deleteComment_ShouldDelete_WhenOwner() {
        when(commentRepository.findById(10L)).thenReturn(Optional.of(testComment));

        taskService.deleteComment(10L, "user1", false);

        verify(commentRepository, times(1)).delete(testComment);
    }

    @Test
    void deleteComment_ShouldDelete_WhenAdmin() {
        when(commentRepository.findById(10L)).thenReturn(Optional.of(testComment));

        taskService.deleteComment(10L, "otheruser", true);

        verify(commentRepository, times(1)).delete(testComment);
    }

    @Test
    void deleteComment_ShouldThrowForbidden_WhenNotOwnerOrAdmin() {
        when(commentRepository.findById(10L)).thenReturn(Optional.of(testComment));

        ResponseStatusException ex = assertThrows(ResponseStatusException.class,
                () -> taskService.deleteComment(10L, "hacker", false));
        assertEquals(HttpStatus.FORBIDDEN, ex.getStatusCode());
        verify(commentRepository, never()).delete(any());
    }
}
