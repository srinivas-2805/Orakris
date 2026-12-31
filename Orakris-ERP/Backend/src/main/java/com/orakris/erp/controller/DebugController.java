package com.orakris.erp.controller;

import com.orakris.erp.entity.User;
import com.orakris.erp.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/debug")
@CrossOrigin(origins = "*", maxAge = 3600)
public class DebugController {

    @Autowired
    private UserService userService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/test-auth")
    public ResponseEntity<Map<String, Object>> testAuthentication(
            @RequestParam String username,
            @RequestParam String password) {

        Map<String, Object> response = new HashMap<>();

        try {
            System.out.println("Testing authentication for: " + username);

            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password)
            );

            System.out.println("Authentication successful!");
            response.put("status", "success");
            response.put("authenticated", true);
            response.put("principal", authentication.getPrincipal().getClass().getSimpleName());
            response.put("authorities", authentication.getAuthorities());

        } catch (Exception e) {
            System.out.println("Authentication failed: " + e.getMessage());
            e.printStackTrace();
            response.put("status", "error");
            response.put("authenticated", false);
            response.put("error", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    @GetMapping("/current-user")
    public ResponseEntity<Map<String, Object>> getCurrentUser(Authentication authentication) {
        Map<String, Object> response = new HashMap<>();

        if (authentication == null) {
            response.put("authenticated", false);
            response.put("message", "No authentication found");
            return ResponseEntity.ok(response);
        }

        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            response.put("authenticated", true);
            response.put("username", userDetails.getUsername());
            response.put("authorities", userDetails.getAuthorities());
            response.put("roles", userDetails.getAuthorities().stream()
                    .map(auth -> auth.getAuthority())
                    .collect(java.util.stream.Collectors.toList()));
        } catch (Exception e) {
            response.put("error", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    /**
     * Test endpoint to debug URL path mapping
     */
    @PostMapping("/test-leave")
    public ResponseEntity<Map<String, Object>> testLeaveEndpoint(Authentication authentication) {
        Map<String, Object> response = new HashMap<>();

        if (authentication != null && authentication.isAuthenticated()) {
            response.put("status", "success");
            response.put("message", "Debug endpoint reached successfully");
            response.put("username", authentication.getName());
            response.put("authorities", authentication.getAuthorities());
            response.put("endpoint", "/debug/test-leave");
        } else {
            response.put("status", "error");
            response.put("message", "Authentication required");
        }

        return ResponseEntity.ok(response);
    }

    /**
     * Test ALL authentication scenarios
     */
    @PostMapping("/test-all-auth")
    public ResponseEntity<Map<String, Object>> testAllAuth(HttpServletRequest request, Authentication authentication) {
        Map<String, Object> response = new HashMap<>();

        // Check request headers
        response.put("authorizationHeader", request.getHeader("Authorization"));
        response.put("allHeaders", java.util.Collections.list(request.getHeaderNames()));

        // Check authentication
        if (authentication != null) {
            response.put("authenticationExists", true);
            response.put("isAuthenticated", authentication.isAuthenticated());
            response.put("principal", authentication.getPrincipal().toString());
            response.put("authorities", authentication.getAuthorities().toString());
            response.put("username", authentication.getName());
        } else {
            response.put("authenticationExists", false);
            response.put("securityContext", SecurityContextHolder.getContext().getAuthentication());
        }

        response.put("timestamp", java.time.LocalDateTime.now());
        response.put("requestURI", request.getRequestURI());
        response.put("method", request.getMethod());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        // Remove passwords for security
        users.forEach(user -> user.setPassword("***HIDDEN***"));
        return ResponseEntity.ok(users);
    }

    @PostMapping("/check-password")
    public ResponseEntity<Map<String, Object>> checkPassword(
            @RequestParam String username,
            @RequestParam String password) {

        Map<String, Object> response = new HashMap<>();

        try {
            User user = userService.findByUsername(username).orElse(null);
            if (user == null) {
                response.put("status", "error");
                response.put("message", "User not found");
                return ResponseEntity.ok(response);
            }

            boolean matches = passwordEncoder.matches(password, user.getPassword());
            response.put("status", "success");
            response.put("username", username);
            response.put("passwordMatches", matches);
            response.put("encodedPassword", user.getPassword().substring(0, 10) + "...");

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(
            @RequestParam String username,
            @RequestParam String newPassword) {

        Map<String, String> response = new HashMap<>();

        try {
            User user = userService.findByUsername(username).orElse(null);
            if (user == null) {
                response.put("status", "error");
                response.put("message", "User not found");
                return ResponseEntity.ok(response);
            }

            user.setPassword(passwordEncoder.encode(newPassword));
            userService.updateUser(user.getId(), convertToDto(user));

            response.put("status", "success");
            response.put("message", "Password updated successfully");

        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }

        return ResponseEntity.ok(response);
    }

    private com.orakris.erp.dto.UserRegistrationDto convertToDto(User user) {
        com.orakris.erp.dto.UserRegistrationDto dto = new com.orakris.erp.dto.UserRegistrationDto();
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setEmployeeId(user.getEmployeeId());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setPhoneNumber(user.getPhoneNumber());
        return dto;
    }
}