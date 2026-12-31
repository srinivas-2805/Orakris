package com.orakris.erp.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import java.util.Arrays;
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

import com.orakris.erp.dto.ProjectAssignDto;
import com.orakris.erp.dto.ProjectDto;
import com.orakris.erp.entity.Product;
import com.orakris.erp.entity.Project;
import com.orakris.erp.entity.ProjectEmployee;
import com.orakris.erp.entity.User;
import com.orakris.erp.repository.ProductRepository;
import com.orakris.erp.repository.ProjectEmployeeRepository;
import com.orakris.erp.repository.ProjectRepository;
import com.orakris.erp.repository.UserRepository;

@ExtendWith(MockitoExtension.class)
public class ProjectServiceTest {

    @Mock
    private ProjectRepository projectRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private ProjectEmployeeRepository projectEmployeeRepository;

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ProjectService projectService;

    private Project testProject;
    private User testUser;
    private ProjectEmployee testProjectEmployee;

    @BeforeEach
    void setUp() {
        testProject = new Project();
        testProject.setId(1L);
        testProject.setProjectName("Test Project");
        testProject.setDeleted(false);

        testUser = new User();
        testUser.setId(1L);
        testUser.setUsername("testuser");

        testProjectEmployee = new ProjectEmployee();
        testProjectEmployee.setId(1L);
        testProjectEmployee.setProject(testProject);
        testProjectEmployee.setUser(testUser);
    }

    @Test
    void createProject_ShouldReturnSavedProject() {
        ProjectDto projectDto = new ProjectDto();
        projectDto.setProjectName("Test Project");
        projectDto.setProjectCode("PRJ-001");
        projectDto.setProductId(1L);

        Product testProduct = new Product();
        testProduct.setId(1L);
        when(productRepository.findById(1L)).thenReturn(Optional.of(testProduct));
        when(projectRepository.save(any(Project.class))).thenReturn(testProject);

        ProjectDto savedProject = projectService.createProject(projectDto);

        assertNotNull(savedProject);
        assertEquals("Test Project", savedProject.getProjectName());
        verify(projectRepository, times(1)).save(any(Project.class));
    }

    @Test
    void getAllProjectsByEmpId_ShouldReturnProjects() {
        when(projectRepository.getUserALLProjects("testuser")).thenReturn(Arrays.asList(testProject));

        List<ProjectDto> projects = projectService.getAllProjectsByEmpId("testuser");

        assertFalse(projects.isEmpty());
        assertEquals(1, projects.size());
        assertEquals("Test Project", projects.get(0).getProjectName());
        verify(projectRepository, times(1)).getUserALLProjects("testuser");
    }

    @Test
    void assignEmployeeToProject_ShouldReturnProjectEmployee_WhenValid() {
        ProjectAssignDto dto = new ProjectAssignDto();
        dto.setProjectId(1L);
        dto.setUsername("testuser");

        when(projectRepository.findById(1L)).thenReturn(Optional.of(testProject));
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(projectEmployeeRepository.save(any(ProjectEmployee.class))).thenReturn(testProjectEmployee);

        ProjectEmployee result = projectService.assignEmployeeToProject(dto);

        assertNotNull(result);
        assertEquals(testProject.getId(), result.getProject().getId());
        assertEquals(testUser.getUsername(), result.getUser().getUsername());
        verify(projectEmployeeRepository, times(1)).save(any(ProjectEmployee.class));
    }

    @Test
    void assignEmployeeToProject_ShouldThrowException_WhenProjectNotFound() {
        ProjectAssignDto dto = new ProjectAssignDto();
        dto.setProjectId(99L);
        dto.setUsername("testuser");

        when(projectRepository.findById(99L)).thenReturn(Optional.empty());

        ResponseStatusException ex = assertThrows(ResponseStatusException.class, () -> projectService.assignEmployeeToProject(dto));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
        verify(projectEmployeeRepository, never()).save(any());
    }

    @Test
    void assignEmployeeToProject_ShouldThrowException_WhenUserNotFound() {
        ProjectAssignDto dto = new ProjectAssignDto();
        dto.setProjectId(1L);
        dto.setUsername("unknown");

        when(projectRepository.findById(1L)).thenReturn(Optional.of(testProject));
        when(userRepository.findByUsername("unknown")).thenReturn(Optional.empty());

        ResponseStatusException ex = assertThrows(ResponseStatusException.class, () -> projectService.assignEmployeeToProject(dto));
        assertEquals(HttpStatus.NOT_FOUND, ex.getStatusCode());
        verify(projectEmployeeRepository, never()).save(any());
    }

    @Test
    void getAllProjects_ShouldReturnAllProjects() {
        when(projectRepository.findAll()).thenReturn(Arrays.asList(testProject));

        List<ProjectDto> projects = projectService.getAllProjects();

        assertEquals(1, projects.size());
        verify(projectRepository, times(1)).findAll();
    }

    @Test
    void deleteProject_ShouldSoftDeleteProject_WhenFound() {
        when(projectRepository.findById(1L)).thenReturn(Optional.of(testProject));
        when(projectRepository.save(any(Project.class))).thenReturn(testProject);

        projectService.deleteProject(1L);

        assertTrue(testProject.isDeleted());
        verify(projectRepository, times(1)).findById(1L);
        verify(projectRepository, times(1)).save(testProject);
    }

    @Test
    void deleteProject_ShouldThrowException_WhenNotFound() {
        when(projectRepository.findById(99L)).thenReturn(Optional.empty());

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> projectService.deleteProject(99L));
        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
        assertEquals("Project not found", exception.getReason());
        verify(projectRepository, never()).save(any());
    }
}
