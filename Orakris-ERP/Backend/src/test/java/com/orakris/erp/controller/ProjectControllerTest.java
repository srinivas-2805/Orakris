package com.orakris.erp.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.Arrays;
import java.util.Collections;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;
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
import com.orakris.erp.service.TaskService;
import com.orakris.erp.service.UserService;
import com.orakris.erp.repository.CommentRepository;
import com.orakris.erp.config.JwtUtil;

import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@WebMvcTest(ProjectController.class)
@EnableMethodSecurity
public class ProjectControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ProjectService projectService;

    @MockBean
    private TaskService taskService;

    @MockBean
    private UserService userService;

    @MockBean
    private CommentRepository commentRepository;

    @MockBean
    private JwtUtil jwtUtil; // Usually needed if JwtAuthenticationFilter is in context

    @Autowired
    private ObjectMapper objectMapper;

    private ProjectDto testProjectDto;
    private Task testTask;

    @BeforeEach
    void setUp() {
        testProjectDto = new ProjectDto();
        testProjectDto.setId(1L);
        testProjectDto.setProjectName("Test Project");
        testProjectDto.setProjectCode("PRJ-001");

        testTask = new Task();
        testTask.setTaskId(100L);
        testTask.setTitle("Test Task");
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createProject_ShouldReturnProject_WhenAdmin() throws Exception {
        when(projectService.createProject(any(ProjectDto.class))).thenReturn(testProjectDto);

        mockMvc.perform(post("/api/project/create")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testProjectDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.projectName").value("Test Project"));
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void createProject_ShouldReturnForbidden_WhenUser() throws Exception {
        mockMvc.perform(post("/api/project/create")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testProjectDto)))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getAllProjects_ShouldReturnAllProjects_WhenAdmin() throws Exception {
        when(projectService.getAllProjects()).thenReturn(Arrays.asList(testProjectDto));

        mockMvc.perform(get("/api/project/getAllProjects")
                .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1));

        verify(projectService, times(1)).getAllProjects();
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void getAllProjects_ShouldReturnUserProjects_WhenUser() throws Exception {
        when(projectService.getAllProjectsByEmpId("user")).thenReturn(Arrays.asList(testProjectDto));

        mockMvc.perform(get("/api/project/getAllProjects")
                .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1));

        verify(projectService, times(1)).getAllProjectsByEmpId("user");
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void assignUserToProject_ShouldReturnProjectEmployee() throws Exception {
        ProjectAssignDto dto = new ProjectAssignDto();
        dto.setProjectId(1L);
        dto.setUsername("user1");

        ProjectEmployee pe = new ProjectEmployee();
        pe.setId(10L);

        when(projectService.assignEmployeeToProject(any(ProjectAssignDto.class))).thenReturn(pe);

        mockMvc.perform(post("/api/project/assign")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(10));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void deleteProject_ShouldReturnOk() throws Exception {
        doNothing().when(projectService).deleteProject(1L);

        mockMvc.perform(delete("/api/project/1")
                .with(csrf()))
                .andExpect(status().isOk());

        verify(projectService, times(1)).deleteProject(1L);
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createTask_ShouldReturnCreated_WhenNewTask() throws Exception {
        TaskCreationDto dto = new TaskCreationDto();
        dto.setTitle("New Task");
        dto.setProjectId(1L);

        TaskResponseDto responseDto = new TaskResponseDto();
        responseDto.setTaskId(100L);

        when(taskService.createTask(any(TaskCreationDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/project/task/create")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.taskId").value(100));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createTask_ShouldReturnOk_WhenUpdatingTask() throws Exception {
        TaskCreationDto dto = new TaskCreationDto();
        dto.setTaskId(100L);
        dto.setTitle("Update Task");
        dto.setProjectId(1L);

        TaskResponseDto responseDto = new TaskResponseDto();
        responseDto.setTaskId(100L);

        when(taskService.createTask(any(TaskCreationDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/project/task/create")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void getMyTasks_ShouldReturnTasks() throws Exception {
        TaskResponseDto dto = new TaskResponseDto();
        dto.setTaskId(100L);
        when(taskService.getMyTasks("user")).thenReturn(Arrays.asList(dto));

        mockMvc.perform(get("/api/project/task/getMyTasks")
                .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].taskId").value(100));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createSubTask_ShouldReturnCreated_WhenNew() throws Exception {
        SubTaskDto dto = new SubTaskDto();
        dto.setTitle("Sub task");
        dto.setParentTaskId(100L);
        dto.setProjectId(1L);

        SubTaskDto responseDto = new SubTaskDto();
        responseDto.setTaskId(101L);

        when(taskService.createSubTask(any(SubTaskDto.class), eq("admin"), eq(true))).thenReturn(responseDto);

        mockMvc.perform(post("/api/project/task/subtask/create")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.taskId").value(101));
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void getSubTasks_ShouldReturnList() throws Exception {
        when(taskService.getSubTasks(eq(100L), eq("user"), eq(false))).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/project/task/subtask/100")
                .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void addComment_ShouldReturnCreated() throws Exception {
        CommentDto dto = new CommentDto();
        dto.setDescription("comment");
        dto.setUsername("user");

        CommentDto resp = new CommentDto();
        resp.setId(10L);

        when(taskService.NewComment(any(CommentDto.class), eq(false))).thenReturn(resp);

        mockMvc.perform(post("/api/project/task/comment/newcomment")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(10));
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void getComments_ShouldReturnList() throws Exception {
        when(taskService.getComments(eq(100L), eq("user"), eq(false))).thenReturn(Collections.emptyList());

        mockMvc.perform(get("/api/project/task/comment/getComments?taskId=100")
                .with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void deleteTask_ShouldReturnOk() throws Exception {
        doNothing().when(taskService).deleteTask(100L);

        mockMvc.perform(delete("/api/project/task/100")
                .with(csrf()))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void deleteSubTask_ShouldReturnOk() throws Exception {
        doNothing().when(taskService).deleteSubTask(101L);

        mockMvc.perform(delete("/api/project/task/subtask/101")
                .with(csrf()))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void deleteComment_ShouldReturnOk() throws Exception {
        doNothing().when(taskService).deleteComment(10L, "user", false);

        mockMvc.perform(delete("/api/project/task/comment/10")
                .with(csrf()))
                .andExpect(status().isOk());
    }
}
