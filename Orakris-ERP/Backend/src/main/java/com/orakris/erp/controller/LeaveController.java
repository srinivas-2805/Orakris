package com.orakris.erp.controller;

import com.orakris.erp.dto.LeaveApprovalDto;
import com.orakris.erp.dto.LeaveRequestDto;
import com.orakris.erp.entity.Leave;
import com.orakris.erp.entity.LeaveStatus;
import com.orakris.erp.entity.LeaveType;
import com.orakris.erp.service.LeaveService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import com.orakris.erp.service.UserService;
import com.orakris.erp.entity.User;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/leave")
@CrossOrigin(origins = "*", maxAge = 3600)
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @Autowired
    private UserService userService;

    /**
     * Apply for leave - Any authenticated user can apply
     */
    @PostMapping("/apply")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<?> applyLeave(@Valid @RequestBody LeaveRequestDto leaveRequestDto,
                                       Authentication authentication) {
        try {
            // Get the current user's username
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String username = userDetails.getUsername();
            // Fetch user from DB
            User user = userService.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
            leaveRequestDto.setEmployeeId(user.getEmployeeId());

            Leave leave = leaveService.applyLeave(leaveRequestDto);

            // Build response with leave, employeeId, and name
            java.util.Map<String, Object> response = new java.util.HashMap<>();
            response.put("leave", leave);
            response.put("employeeId", user.getEmployeeId());
            response.put("employeeName", user.getFirstName() + " " + user.getLastName());
            response.put("username", user.getUsername());
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * Get my leaves - Any authenticated user can view their leaves
     */
    @GetMapping("/my-leaves")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Leave>> getMyLeaves(Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String username = userDetails.getUsername();
        User user = userService.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
        List<Leave> leaves = leaveService.getLeavesByEmployeeId(user.getEmployeeId());
        return ResponseEntity.ok(leaves);
    }

    /**
     * Cancel my leave - Any authenticated user can cancel their own leave
     */
    @PutMapping("/cancel/{leaveId}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<?> cancelLeave(@PathVariable Long leaveId, Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String username = userDetails.getUsername();
            User user = userService.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
            String employeeId = user.getEmployeeId();
            Leave leave = leaveService.cancelLeave(leaveId, employeeId);
            return ResponseEntity.ok(leave);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * Get my leave balance
     */
    @GetMapping("/balance/{year}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Integer> getLeaveBalance(@PathVariable int year, Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String username = userDetails.getUsername();
        User user = userService.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
        String employeeId = user.getEmployeeId();
        int balance = leaveService.getLeaveBalance(employeeId, year);
        return ResponseEntity.ok(balance);
    }

    // ============= ADMIN/SUPERADMIN ONLY ENDPOINTS =============

    /**
     * Get all pending leaves for approval - Admin/SuperAdmin only
     */
    @GetMapping("/pending")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Leave>> getPendingLeaves() {
        List<Leave> leaves = leaveService.getPendingLeaves();
        return ResponseEntity.ok(leaves);
    }

    /**
     * Approve or reject leave - Admin/SuperAdmin only
     */
    @PutMapping("/approve")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<?> approveRejectLeave(@Valid @RequestBody LeaveApprovalDto approvalDto,
                                               Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            approvalDto.setApprovedBy(userDetails.getUsername());

            Leave leave = leaveService.approveRejectLeave(approvalDto);
            return ResponseEntity.ok(leave);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * Get all leaves - Admin/SuperAdmin only
     */
    @GetMapping("/all")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Leave>> getAllLeaves() {
        List<Leave> leaves = leaveService.getAllLeaves();
        return ResponseEntity.ok(leaves);
    }

    /**
     * Get leaves by employee ID - Admin/SuperAdmin only
     */
    @GetMapping("/employee/{employeeId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Leave>> getLeavesByEmployeeId(@PathVariable String employeeId) {
        List<Leave> leaves = leaveService.getLeavesByEmployeeId(employeeId);
        return ResponseEntity.ok(leaves);
    }

    /**
     * Get leaves by status - Admin/SuperAdmin only
     */
    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Leave>> getLeavesByStatus(@PathVariable LeaveStatus status) {
        List<Leave> leaves = leaveService.getLeavesByStatus(status);
        return ResponseEntity.ok(leaves);
    }

    /**
     * Get leaves by type - Admin/SuperAdmin only
     */
    @GetMapping("/type/{leaveType}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Leave>> getLeavesByType(@PathVariable LeaveType leaveType) {
        List<Leave> leaves = leaveService.getLeavesByType(leaveType);
        return ResponseEntity.ok(leaves);
    }

    /**
     * Get leave by ID - Admin/SuperAdmin only
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Leave> getLeaveById(@PathVariable Long id) {
        return leaveService.getLeaveById(id)
                .map(leave -> ResponseEntity.ok().body(leave))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Get leave balance for any employee - Admin/SuperAdmin only
     */
    @GetMapping("/balance/{employeeId}/{year}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Integer> getEmployeeLeaveBalance(@PathVariable String employeeId,
                                                         @PathVariable int year) {
        int balance = leaveService.getLeaveBalance(employeeId, year);
        return ResponseEntity.ok(balance);
    }

    /**
     * Get leaves by employee and date range - Admin/SuperAdmin only
     */
    @GetMapping("/employee/{employeeId}/range")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Leave>> getLeavesByEmployeeAndDateRange(
            @PathVariable String employeeId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {
        List<Leave> leaves = leaveService.getLeavesByEmployeeAndDateRange(employeeId, startDate, endDate);
        return ResponseEntity.ok(leaves);
    }
}