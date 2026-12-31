package com.orakris.erp.repository;

import com.orakris.erp.entity.Project;
import com.orakris.erp.entity.ProjectStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

       // Override standard methods to explicitly filter soft-deleted
       @Query("SELECT p FROM Project p WHERE p.deleted = false")
       List<Project> findAll();

       @Query("SELECT p FROM Project p WHERE p.id = :id AND p.deleted = false")
       Optional<Project> findById(@Param("id") Long id);

       // Find project by project code
       Optional<Project> findByProjectCodeAndDeletedFalse(String projectCode);

       // Check if project code exists
       boolean existsByProjectCodeAndDeletedFalse(String projectCode);

       // Find projects by status
       List<Project> findByStatusAndDeletedFalseOrderByCreatedDateDesc(ProjectStatus status);

       // Find projects by project manager
       List<Project> findByProjectManagerIdAndDeletedFalseOrderByCreatedDateDesc(String projectManagerId);

       // Find projects by client name
       List<Project> findByClientNameContainingIgnoreCaseAndDeletedFalseOrderByCreatedDateDesc(String clientName);

       // Find active projects
       @Query("SELECT p FROM Project p WHERE p.status IN ('PLANNING', 'ACTIVE') AND p.deleted = false ORDER BY p.createdDate DESC")
       List<Project> findActiveProjects();

       // Find projects ending within a date range (for alerts)
       @Query("SELECT p FROM Project p WHERE p.endDate BETWEEN :startDate AND :endDate " +
                     "AND p.status IN ('PLANNING', 'ACTIVE') AND p.deleted = false ORDER BY p.endDate ASC")
       List<Project> findProjectsEndingBetween(@Param("startDate") LocalDate startDate,
                     @Param("endDate") LocalDate endDate);

       // Find overdue projects
       @Query("SELECT p FROM Project p WHERE p.endDate < :currentDate " +
                     "AND p.status IN ('PLANNING', 'ACTIVE') AND p.deleted = false ORDER BY p.endDate ASC")
       List<Project> findOverdueProjects(@Param("currentDate") LocalDate currentDate);

       // Find projects by name (partial match)
       List<Project> findByProjectNameContainingIgnoreCaseAndDeletedFalseOrderByCreatedDateDesc(String projectName);

       // Count projects by status
       long countByStatusAndDeletedFalse(ProjectStatus status);

       // Find projects created by a user
       List<Project> findByCreatedByAndDeletedFalseOrderByCreatedDateDesc(String createdBy);

       @Query("""
                     SELECT DISTINCT p FROM Project p
                     LEFT JOIN ProjectEmployee pe ON pe.project.id = p.id
                     WHERE (pe.user.username = :username OR p.projectManagerId = :username OR p.createdBy = :username)
                     AND p.deleted = false
                       """)
       List<Project> getUserALLProjects(@Param("username") String username);

       List<Project> findByProductId(Long productId);
}