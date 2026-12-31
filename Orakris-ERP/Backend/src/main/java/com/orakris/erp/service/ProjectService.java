package com.orakris.erp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.constraints.NotNull;
@Service
public class ProjectService {
    @Autowired
    private ProjectRepository repo;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ProjectEmployeeRepository projectEmployeeRepository;
    @Autowired
    private ProductRepository productRepository;

    private ProjectDto mapToDto(Project project) {
        ProjectDto dto = new ProjectDto();
        dto.setId(project.getId());
        dto.setProjectCode(project.getProjectCode());
        dto.setProjectName(project.getProjectName());
        dto.setDescription(project.getDescription());
        dto.setClientName(project.getClientName());
        dto.setProjectManagerId(project.getProjectManagerId());
        dto.setStartDate(project.getStartDate());
        dto.setEndDate(project.getEndDate());
        dto.setStatus(project.getStatus());
        dto.setBudget(project.getBudget());
        if (project.getProduct() != null) {
            dto.setProductId(project.getProduct().getId());
        }
        return dto;
    }

    public ProjectDto createProject(ProjectDto projectDto) {
        Project project = new Project();
        if (projectDto.getId() != null) {
            project = repo.findById(projectDto.getId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));
        }

        project.setProjectCode(projectDto.getProjectCode());
        project.setProjectName(projectDto.getProjectName());
        project.setDescription(projectDto.getDescription());
        project.setClientName(projectDto.getClientName());
        project.setProjectManagerId(projectDto.getProjectManagerId());
        project.setStartDate(projectDto.getStartDate());
        project.setEndDate(projectDto.getEndDate());
        if (projectDto.getStatus() != null) {
            project.setStatus(projectDto.getStatus());
        }
        project.setBudget(projectDto.getBudget());

        if (projectDto.getProductId() != null) {
            Product product = productRepository.findById(projectDto.getProductId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));
            project.setProduct(product);
        } else {
            project.setProduct(null);
        }

        Project saved = repo.save(project);
        return mapToDto(saved);
    }

    public List<ProjectDto> getAllProjectsByEmpId(String username) {
        return repo.getUserALLProjects(username).stream().map(this::mapToDto).toList();
    }

    public ProjectEmployee assignEmployeeToProject(ProjectAssignDto pa) {
        Long projectId = pa.getProjectId();
        String username = pa.getUsername();
        Project project = repo
                .findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        ProjectEmployee pe = new ProjectEmployee();
        pe.setProject(project);
        pe.setUser(user);
        return projectEmployeeRepository.save(pe);
    }

    public List<ProjectDto> getAllProjects() {
        return repo.findAll().stream().map(this::mapToDto).toList();
    }

    public void deleteProject(Long projectId) {
        Project project = repo.findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        project.setDeleted(true);
        repo.save(project);
    }

    public List<ProjectDto> getProjectsByProductId(Long productId) {
        return repo.findByProductId(productId).stream().map(this::mapToDto).toList();
    }

    public ProjectDto getProjectById(Long projectId) {
        Project project = repo.findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));
        return mapToDto(project);
    }

    public List<com.orakris.erp.dto.UserResponseDto> getUsersByProjectId(Long projectId) {
        return projectEmployeeRepository.findByProject_Id(projectId)
                .stream()
                .map(pe -> new com.orakris.erp.dto.UserResponseDto(pe.getUser()))
                .toList();
    }

    public List<com.orakris.erp.dto.UserResponseDto> getUsersByProductId(Long productId) {
        List<Project> projects = repo.findByProductId(productId);
        return projects.stream()
                .flatMap(project -> projectEmployeeRepository.findByProject_Id(project.getId()).stream())
                .map(ProjectEmployee::getUser)
                .distinct()
                .map(user -> new com.orakris.erp.dto.UserResponseDto(user))
                .toList();
    }
}
