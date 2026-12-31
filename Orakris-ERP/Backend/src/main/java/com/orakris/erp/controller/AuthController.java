package com.orakris.erp.controller;

import com.orakris.erp.config.JwtUtil;
import com.orakris.erp.dto.JwtResponse;
import com.orakris.erp.dto.LoginRequest;
import com.orakris.erp.dto.UserRegistrationDto;
import com.orakris.erp.entity.User;
import com.orakris.erp.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getUsername(),
                            loginRequest.getPassword())
            );

            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String jwt = jwtUtil.generateToken(userDetails);

            // Update last login
            userService.updateLastLogin(userDetails.getUsername());

            // Get user role
            User user = userService.findByUsername(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            return ResponseEntity.ok(new JwtResponse(jwt, userDetails.getUsername(), user.getRole().toString()));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error: Invalid username or password!");
        }
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody UserRegistrationDto signUpRequest, Authentication authentication) {
        // Only ADMIN or SUPERADMIN can add users
        if (authentication == null || authentication.getAuthorities().stream().noneMatch(
                auth -> auth.getAuthority().equals("ROLE_ADMIN") || auth.getAuthority().equals("ROLE_SUPERADMIN"))) {
            return ResponseEntity.status(403).body("Only ADMIN or SUPERADMIN can add users.");
        }
        try {
            User result = userService.registerUser(signUpRequest);
            return ResponseEntity.ok("User registered successfully with Employee ID: " + result.getEmployeeId());
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body("Error: " + e.getMessage());
        }
    }
}