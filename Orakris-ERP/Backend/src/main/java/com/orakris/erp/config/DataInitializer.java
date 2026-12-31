package com.orakris.erp.config;

import com.orakris.erp.entity.Role;
import com.orakris.erp.entity.User;
import com.orakris.erp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        createDefaultAdminUser();
    }

    private void createDefaultAdminUser() {
        // Check if admin already exists
        if (userRepository.findByUsername("superadmin").isPresent()) {
            System.out.println("Super admin already exists, skipping creation.");
            return;
        }

        // Create default super admin
        User admin = new User();
        admin.setUsername("superadmin");
        admin.setPassword(passwordEncoder.encode("SuperAdmin@123"));
        admin.setEmail("superadmin@orakris.com");
        admin.setRole(Role.ADMIN);
        admin.setEmployeeId("SUPER001");
        admin.setFirstName("Super");
        admin.setLastName("Administrator");
        admin.setPhoneNumber("0000000000");
        admin.setJobTitle("Super Administrator");
        admin.setDepartment("IT");
        admin.setHireDate(LocalDate.now());
        admin.setIsActive(true);

        userRepository.save(admin);
        System.out.println("Default super admin created successfully!");
        System.out.println("Username: superadmin");
        System.out.println("Password: SuperAdmin@123");
    }
}