package com.orakris.erp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.orakris.erp.entity.ProjectEmployee;

import java.util.List;

@Repository
public interface ProjectEmployeeRepository
        extends JpaRepository<ProjectEmployee, Long> {

    List<ProjectEmployee> findByUserUsername(String username);
    List<ProjectEmployee> findByProject_Id(Long projectId);
}
