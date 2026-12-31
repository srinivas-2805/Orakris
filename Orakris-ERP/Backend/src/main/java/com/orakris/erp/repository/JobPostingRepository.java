package com.orakris.erp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.orakris.erp.entity.JobPosting;
import com.orakris.erp.entity.JobStatus;

public interface JobPostingRepository extends JpaRepository<JobPosting, Long>{

    List<JobPosting> findByDeletedFalse();

    Optional<JobPosting> findByIdAndDeletedFalse(Long id);

    Optional<JobPosting> findByJobCodeAndDeletedFalse(String jobCode);

    boolean existsByJobCodeAndDeletedFalse(String jobCode);

    List<JobPosting> findByDepartmentAndDeletedFalse(String department);

    List<JobPosting> findByStatusAndDeletedFalse(JobStatus status);

    List<JobPosting> findByTitleContainingIgnoreCaseAndDeletedFalse(String title);
    long countByStatusAndDeletedFalse(JobStatus status);

}