package com.orakris.erp.service;

import com.orakris.erp.dto.UserRegistrationDto;
import com.orakris.erp.entity.User;
import com.orakris.erp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User registerUser(UserRegistrationDto registrationDto) {
        // Check if username already exists
        if (userRepository.existsByUsername(registrationDto.getUsername())) {
            throw new RuntimeException("Username is already taken!");
        }

        // Check if email already exists
        if (userRepository.existsByEmail(registrationDto.getEmail())) {
            throw new RuntimeException("Email is already in use!");
        }

        // Check if employee ID already exists
        if (userRepository.existsByEmployeeId(registrationDto.getEmployeeId())) {
            throw new RuntimeException("Employee ID is already taken!");
        }

        // Create new user
        User user = new User();
        user.setUsername(registrationDto.getUsername());
        user.setPassword(passwordEncoder.encode(registrationDto.getPassword()));
        user.setEmail(registrationDto.getEmail());
        user.setRole(registrationDto.getRole());

        // Set employee details
        user.setEmployeeId(registrationDto.getEmployeeId());
        user.setFirstName(registrationDto.getFirstName());
        user.setLastName(registrationDto.getLastName());
        user.setMiddleName(registrationDto.getMiddleName());
        user.setDateOfBirth(registrationDto.getDateOfBirth());

        if (registrationDto.getGender() != null) {
            try {
                user.setGender(com.orakris.erp.entity.Gender.valueOf(registrationDto.getGender().toUpperCase()));
            } catch (IllegalArgumentException e) {
                // Handle invalid gender value
                user.setGender(null);
            }
        }

        user.setPhoneNumber(registrationDto.getPhoneNumber());
        user.setAlternatePhone(registrationDto.getAlternatePhone());

        // Set address details
        user.setAddressLine1(registrationDto.getAddressLine1());
        user.setAddressLine2(registrationDto.getAddressLine2());
        user.setCity(registrationDto.getCity());
        user.setState(registrationDto.getState());
        user.setPostalCode(registrationDto.getPostalCode());
        user.setCountry(registrationDto.getCountry());

        // Set employment details
        user.setHireDate(registrationDto.getHireDate());
        user.setJobTitle(registrationDto.getJobTitle());
        user.setDepartment(registrationDto.getDepartment());
        user.setManagerId(registrationDto.getManagerId());

        if (registrationDto.getEmploymentType() != null) {
            try {
                user.setEmploymentType(com.orakris.erp.entity.EmploymentType.valueOf(registrationDto.getEmploymentType().toUpperCase()));
            } catch (IllegalArgumentException e) {
                // Handle invalid employment type
                user.setEmploymentType(null);
            }
        }

        user.setWorkLocation(registrationDto.getWorkLocation());
        user.setSalary(registrationDto.getSalary());

        // Set banking details
        user.setBankAccountNumber(registrationDto.getBankAccountNumber());
        user.setBankName(registrationDto.getBankName());
        user.setIfscCode(registrationDto.getIfscCode());

        // Set emergency contact
        user.setEmergencyContactName(registrationDto.getEmergencyContactName());
        user.setEmergencyContactPhone(registrationDto.getEmergencyContactPhone());
        user.setEmergencyContactRelationship(registrationDto.getEmergencyContactRelationship());

        return userRepository.save(user);
    }

    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<User> getActiveUsers() {
        return userRepository.findByIsActive(true);
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public User updateUser(Long id, UserRegistrationDto userDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        // Update user details (excluding username and password)
        user.setEmail(userDto.getEmail());
        user.setFirstName(userDto.getFirstName());
        user.setLastName(userDto.getLastName());
        user.setMiddleName(userDto.getMiddleName());
        user.setDateOfBirth(userDto.getDateOfBirth());
        user.setPhoneNumber(userDto.getPhoneNumber());
        user.setAlternatePhone(userDto.getAlternatePhone());
        user.setAddressLine1(userDto.getAddressLine1());
        user.setAddressLine2(userDto.getAddressLine2());
        user.setCity(userDto.getCity());
        user.setState(userDto.getState());
        user.setPostalCode(userDto.getPostalCode());
        user.setCountry(userDto.getCountry());
        user.setJobTitle(userDto.getJobTitle());
        user.setDepartment(userDto.getDepartment());
        user.setWorkLocation(userDto.getWorkLocation());
        user.setBankAccountNumber(userDto.getBankAccountNumber());
        user.setBankName(userDto.getBankName());
        user.setIfscCode(userDto.getIfscCode());
        user.setEmergencyContactName(userDto.getEmergencyContactName());
        user.setEmergencyContactPhone(userDto.getEmergencyContactPhone());
        user.setEmergencyContactRelationship(userDto.getEmergencyContactRelationship());

        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        user.setIsActive(false);
        userRepository.save(user);
    }

    public void updateLastLogin(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);
    }

        public User save(User user) {
        return userRepository.save(user);
    }

    public List<User> findAll() {
    return userRepository.findAll();
}


}