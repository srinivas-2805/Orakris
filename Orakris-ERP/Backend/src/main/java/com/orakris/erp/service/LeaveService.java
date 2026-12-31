package com.orakris.erp.service;

import com.orakris.erp.dto.LeaveApprovalDto;
import com.orakris.erp.dto.LeaveRequestDto;
import com.orakris.erp.entity.Leave;
import com.orakris.erp.entity.LeaveStatus;
import com.orakris.erp.entity.LeaveType;
import com.orakris.erp.repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    /**
     * Apply for leave
     */
    public Leave applyLeave(LeaveRequestDto leaveRequestDto) {
        // Validate leave dates
        if (leaveRequestDto.getStartDate().isAfter(leaveRequestDto.getEndDate())) {
            throw new RuntimeException("Start date cannot be after end date");
        }

        if (leaveRequestDto.getStartDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Cannot apply for leave in the past");
        }

        // Check for overlapping leaves
        List<Leave> overlappingLeaves = leaveRepository.findOverlappingLeaves(
            leaveRequestDto.getEmployeeId(),
            leaveRequestDto.getStartDate(),
            leaveRequestDto.getEndDate()
        );

        if (!overlappingLeaves.isEmpty()) {
            throw new RuntimeException("Leave dates overlap with existing leave application");
        }

        // Create new leave application
        Leave leave = new Leave();
        leave.setEmployeeId(leaveRequestDto.getEmployeeId());
        leave.setLeaveType(leaveRequestDto.getLeaveType());
        leave.setStartDate(leaveRequestDto.getStartDate());
        leave.setEndDate(leaveRequestDto.getEndDate());
        leave.setReason(leaveRequestDto.getReason());
        leave.setStatus(LeaveStatus.PENDING);

        return leaveRepository.save(leave);
    }

    /**
     * Approve or reject leave
     */
    public Leave approveRejectLeave(LeaveApprovalDto approvalDto) {
        Optional<Leave> leaveOptional = leaveRepository.findById(approvalDto.getLeaveId());

        if (leaveOptional.isEmpty()) {
            throw new RuntimeException("Leave application not found");
        }

        Leave leave = leaveOptional.get();

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new RuntimeException("Leave has already been processed");
        }

        leave.setStatus(approvalDto.getStatus());
        leave.setApprovedBy(approvalDto.getApprovedBy());
        leave.setApprovedDate(LocalDateTime.now());
        leave.setRemarks(approvalDto.getRemarks());

        return leaveRepository.save(leave);
    }

    /**
     * Get all leaves for an employee
     */
    public List<Leave> getLeavesByEmployeeId(String employeeId) {
        return leaveRepository.findByEmployeeIdOrderByAppliedDateDesc(employeeId);
    }

    /**
     * Get all pending leaves for approval
     */
    public List<Leave> getPendingLeaves() {
        return leaveRepository.findByStatusOrderByAppliedDateAsc(LeaveStatus.PENDING);
    }

    /**
     * Get all leaves by status
     */
    public List<Leave> getLeavesByStatus(LeaveStatus status) {
        return leaveRepository.findByStatusOrderByAppliedDateDesc(status);
    }

    /**
     * Get leave by ID
     */
    public Optional<Leave> getLeaveById(Long id) {
        return leaveRepository.findById(id);
    }

    /**
     * Get all leaves
     */
    public List<Leave> getAllLeaves() {
        return leaveRepository.findAll();
    }

    /**
     * Cancel leave (only by employee who applied)
     */
    public Leave cancelLeave(Long leaveId, String employeeId) {
        Optional<Leave> leaveOptional = leaveRepository.findById(leaveId);

        if (leaveOptional.isEmpty()) {
            throw new RuntimeException("Leave application not found");
        }

        Leave leave = leaveOptional.get();

        if (!leave.getEmployeeId().equals(employeeId)) {
            throw new RuntimeException("You can only cancel your own leave applications");
        }

        if (leave.getStatus() != LeaveStatus.PENDING && leave.getStatus() != LeaveStatus.APPROVED) {
            throw new RuntimeException("Leave cannot be cancelled in current status: " + leave.getStatus());
        }

        leave.setStatus(LeaveStatus.CANCELLED);
        return leaveRepository.save(leave);
    }

    /**
     * Get leave balance for an employee in a year
     */
    public int getLeaveBalance(String employeeId, int year) {
        Integer usedDays = leaveRepository.getTotalLeaveDaysByEmployeeIdAndYear(employeeId, year);
        int totalAllowedDays = 30; // This should come from employee policy/configuration

        return totalAllowedDays - (usedDays != null ? usedDays : 0);
    }

    /**
     * Get leaves by employee and date range
     */
    public List<Leave> getLeavesByEmployeeAndDateRange(String employeeId, LocalDate startDate, LocalDate endDate) {
        return leaveRepository.findByEmployeeIdAndDateRange(employeeId, startDate, endDate);
    }

    /**
     * Get leaves by type
     */
    public List<Leave> getLeavesByType(LeaveType leaveType) {
        return leaveRepository.findByLeaveTypeOrderByAppliedDateDesc(leaveType);
    }
}