package com.orakris.erp.dto;

import com.orakris.erp.entity.LeaveStatus;

public class LeaveApprovalDto {

    private Long leaveId;
    private LeaveStatus status;
    private String remarks;
    private String approvedBy;

    // Constructors
    public LeaveApprovalDto() {}

    public LeaveApprovalDto(Long leaveId, LeaveStatus status, String remarks, String approvedBy) {
        this.leaveId = leaveId;
        this.status = status;
        this.remarks = remarks;
        this.approvedBy = approvedBy;
    }

    // Getters and Setters
    public Long getLeaveId() { return leaveId; }
    public void setLeaveId(Long leaveId) { this.leaveId = leaveId; }

    public LeaveStatus getStatus() { return status; }
    public void setStatus(LeaveStatus status) { this.status = status; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }

    public String getApprovedBy() { return approvedBy; }
    public void setApprovedBy(String approvedBy) { this.approvedBy = approvedBy; }
}