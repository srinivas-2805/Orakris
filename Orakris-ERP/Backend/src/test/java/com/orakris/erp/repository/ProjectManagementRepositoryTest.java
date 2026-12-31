package com.orakris.erp.repository;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.ActiveProfiles;

import com.orakris.erp.entity.Comments;
import com.orakris.erp.entity.Project;
import com.orakris.erp.entity.Task;
import com.orakris.erp.entity.User;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
// @ActiveProfiles("test") // Use this if you have an application-test.properties with H2 DB config
public class ProjectManagementRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private CommentRepository commentRepository;

    @Test
    void testFindByUserUsernameAndParentTaskIdIsNull() {
        // We will create a dummy user and task using entityManager, but since it's an existing DB
        // with constraints, it might fail if we don't set all non-null fields properly.
        // For a true integration test, we'll verify the method is mapped properly.

        // This is primarily to verify JPA queries are valid and the context loads without syntax errors.
        assertDoesNotThrow(() -> {
            taskRepository.findByUserUsernameAndParentTaskIdIsNull("dummy_user");
        });
    }

    @Test
    void testFindByParentTaskId() {
        assertDoesNotThrow(() -> {
            taskRepository.findByParentTaskId(999L);
        });
    }

    @Test
    void testGetUserALLProjects() {
        assertDoesNotThrow(() -> {
            projectRepository.getUserALLProjects("dummy_user");
        });
    }

    @Test
    void testFindAllByTaskTaskId() {
        assertDoesNotThrow(() -> {
            commentRepository.findAllByTaskTaskId(999L);
        });
    }
}
