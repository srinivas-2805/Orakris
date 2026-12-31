package com.orakris.erp.controller;

import com.orakris.erp.dto.UserRegistrationDto;
import com.orakris.erp.entity.Role;
import com.orakris.erp.entity.User;
import com.orakris.erp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/system")
@CrossOrigin(origins = "*", maxAge = 3600)
public class SystemController {

    @Autowired
    private UserService userService;

    @PostMapping("/create-admin")
    public ResponseEntity<Map<String, String>> createAdmin(@RequestBody UserRegistrationDto adminDto) {
        Map<String, String> response = new HashMap<>();

        try {
            // Force set role to ADMIN
            adminDto.setRole(Role.ADMIN);

            User admin = userService.registerUser(adminDto);
            response.put("status", "success");
            response.put("message", "Admin user created successfully");
            response.put("employeeId", admin.getEmployeeId());
            response.put("username", admin.getUsername());
            response.put("role", admin.getRole().toString());

        } catch (RuntimeException e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    @PostMapping("/promote-to-admin/{userId}")
    public ResponseEntity<Map<String, String>> promoteToAdmin(@PathVariable Long userId) {
        Map<String, String> response = new HashMap<>();

        try {
            User user = userService.getUserById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            // Create a DTO to update the user
            UserRegistrationDto userDto = convertToDto(user);
            userDto.setRole(Role.ADMIN);

            userService.updateUser(userId, userDto);

            response.put("status", "success");
            response.put("message", "User promoted to admin successfully");
            response.put("username", user.getUsername());
            response.put("newRole", "ADMIN");

        } catch (RuntimeException e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    @GetMapping("/admin-count")
    public ResponseEntity<Map<String, Object>> getAdminCount() {
        Map<String, Object> response = new HashMap<>();

        try {
            long totalUsers = userService.getAllUsers().size();
            long adminCount = userService.getAllUsers().stream()
                    .mapToLong(user -> user.getRole() == Role.ADMIN ? 1 : 0)
                    .sum();

            response.put("status", "success");
            response.put("totalUsers", totalUsers);
            response.put("adminCount", adminCount);
            response.put("userCount", totalUsers - adminCount);

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    @GetMapping("/list-admins")
    public ResponseEntity<Map<String, Object>> listAdminUsers() {
        Map<String, Object> response = new HashMap<>();

        try {
            var adminUsers = userService.getAllUsers().stream()
                    .filter(user -> user.getRole() == Role.ADMIN)
                    .map(user -> {
                        Map<String, Object> adminInfo = new HashMap<>();
                        adminInfo.put("id", user.getId());
                        adminInfo.put("username", user.getUsername());
                        adminInfo.put("email", user.getEmail());
                        adminInfo.put("employeeId", user.getEmployeeId());
                        adminInfo.put("firstName", user.getFirstName());
                        adminInfo.put("lastName", user.getLastName());
                        adminInfo.put("isActive", user.getIsActive());
                        return adminInfo;
                    })
                    .toList();

            response.put("status", "success");
            response.put("adminUsers", adminUsers);
            response.put("count", adminUsers.size());

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    private UserRegistrationDto convertToDto(User user) {
        UserRegistrationDto dto = new UserRegistrationDto();
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        dto.setEmployeeId(user.getEmployeeId());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setMiddleName(user.getMiddleName());
        dto.setDateOfBirth(user.getDateOfBirth());
        dto.setPhoneNumber(user.getPhoneNumber());
        dto.setAlternatePhone(user.getAlternatePhone());
        dto.setAddressLine1(user.getAddressLine1());
        dto.setAddressLine2(user.getAddressLine2());
        dto.setCity(user.getCity());
        dto.setState(user.getState());
        dto.setPostalCode(user.getPostalCode());
        dto.setCountry(user.getCountry());
        dto.setHireDate(user.getHireDate());
        dto.setJobTitle(user.getJobTitle());
        dto.setDepartment(user.getDepartment());
        dto.setManagerId(user.getManagerId());
        dto.setWorkLocation(user.getWorkLocation());
        dto.setSalary(user.getSalary());
        dto.setBankAccountNumber(user.getBankAccountNumber());
        dto.setBankName(user.getBankName());
        dto.setIfscCode(user.getIfscCode());
        dto.setEmergencyContactName(user.getEmergencyContactName());
        dto.setEmergencyContactPhone(user.getEmergencyContactPhone());
        dto.setEmergencyContactRelationship(user.getEmergencyContactRelationship());
        return dto;
    }
}