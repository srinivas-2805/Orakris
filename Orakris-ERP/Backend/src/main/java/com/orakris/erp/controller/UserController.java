package com.orakris.erp.controller;

import com.orakris.erp.entity.User;
import com.orakris.erp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.orakris.erp.dto.UserUpdateDto;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "*", maxAge = 3600)
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<User> getCurrentUserProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        return userService.findByUsername(username)
                .map(user -> {
                    user.setPassword(null);
                    return ResponseEntity.ok().body(user);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/dashboard")
    public ResponseEntity<String> getUserDashboard() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        return ResponseEntity.ok("Welcome to your dashboard, " + username + "!");
    }

    @GetMapping("/getAll")
public ResponseEntity<?> getAllUsers() {
    return ResponseEntity.ok(userService.findAll());
}

    /**
     * Update current user's details (except employeeId)
     */
    @PutMapping("/update")
    public ResponseEntity<?> updateCurrentUser(@RequestBody UserUpdateDto updateDto, Authentication authentication) {
        String username = authentication.getName();
        User user = userService.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Update only non-null fields except employeeId
        if (updateDto.getUsername() != null)
            user.setUsername(updateDto.getUsername());
        if (updateDto.getPassword() != null)
            user.setPassword(updateDto.getPassword());
        if (updateDto.getEmail() != null)
            user.setEmail(updateDto.getEmail());
        if (updateDto.getFirstName() != null)
            user.setFirstName(updateDto.getFirstName());
        if (updateDto.getLastName() != null)
            user.setLastName(updateDto.getLastName());
        if (updateDto.getMiddleName() != null)
            user.setMiddleName(updateDto.getMiddleName());
        if (updateDto.getDateOfBirth() != null)
            user.setDateOfBirth(updateDto.getDateOfBirth());
        if (updateDto.getGender() != null)
            user.setGender(updateDto.getGender());
        if (updateDto.getPhoneNumber() != null)
            user.setPhoneNumber(updateDto.getPhoneNumber());
        if (updateDto.getAlternatePhone() != null)
            user.setAlternatePhone(updateDto.getAlternatePhone());
        if (updateDto.getAddressLine1() != null)
            user.setAddressLine1(updateDto.getAddressLine1());
        if (updateDto.getAddressLine2() != null)
            user.setAddressLine2(updateDto.getAddressLine2());
        if (updateDto.getCity() != null)
            user.setCity(updateDto.getCity());
        if (updateDto.getState() != null)
            user.setState(updateDto.getState());
        if (updateDto.getPostalCode() != null)
            user.setPostalCode(updateDto.getPostalCode());
        if (updateDto.getCountry() != null)
            user.setCountry(updateDto.getCountry());
        if (updateDto.getHireDate() != null)
            user.setHireDate(updateDto.getHireDate());
        if (updateDto.getJobTitle() != null)
            user.setJobTitle(updateDto.getJobTitle());
        if (updateDto.getDepartment() != null)
            user.setDepartment(updateDto.getDepartment());
        if (updateDto.getManagerId() != null)
            user.setManagerId(updateDto.getManagerId());
        if (updateDto.getEmploymentType() != null)
            user.setEmploymentType(updateDto.getEmploymentType());
        if (updateDto.getWorkLocation() != null)
            user.setWorkLocation(updateDto.getWorkLocation());
        if (updateDto.getSalary() != null)
            user.setSalary(updateDto.getSalary());
        if (updateDto.getBankAccountNumber() != null)
            user.setBankAccountNumber(updateDto.getBankAccountNumber());
        if (updateDto.getBankName() != null)
            user.setBankName(updateDto.getBankName());
        if (updateDto.getIfscCode() != null)
            user.setIfscCode(updateDto.getIfscCode());
        if (updateDto.getEmergencyContactName() != null)
            user.setEmergencyContactName(updateDto.getEmergencyContactName());
        if (updateDto.getEmergencyContactPhone() != null)
            user.setEmergencyContactPhone(updateDto.getEmergencyContactPhone());
        if (updateDto.getEmergencyContactRelationship() != null)
            user.setEmergencyContactRelationship(updateDto.getEmergencyContactRelationship());
        if (updateDto.getIsActive() != null)
            user.setIsActive(updateDto.getIsActive());

        userService.save(user);
        return ResponseEntity.ok("User details updated successfully");
    }
}