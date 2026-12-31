package com.orakris.erp.repository;

import org.springframework.stereotype.Repository;
import com.orakris.erp.entity.Task;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import io.micrometer.common.lang.NonNull;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByUserUsernameAndParentTaskIdIsNull(String username);

    List<Task> findByParentTaskId(Long id);

    List<Task> findByUserUsername(String username);

    @Query("SELECT t.user.username FROM Task t WHERE t.taskId = :taskId")
    String findUsernameByTaskId(Long taskId);

    // Explicit JPQL — replaces the unreliable derived method name
    @Query("SELECT t FROM Task t WHERE t.project.id = :projectId AND t.parentTaskId IS NULL")
    List<Task> findTopLevelTasksByProjectId(@Param("projectId") Long projectId);
}