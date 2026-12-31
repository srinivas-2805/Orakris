package com.orakris.erp.dto;

import com.orakris.erp.entity.CertificateType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class CertificateDto {

    @NotBlank(message = "Employee ID is required")
    private String employeeId;

    @NotBlank(message = "Certificate name is required")
    private String certificateName;

    @NotNull(message = "Certificate type is required")
    private CertificateType certificateType;

    private String issuingAuthority;
    private LocalDate issueDate;
    private LocalDate expiryDate;
    private String certificateFilePath;
    private String remarks;

    // Constructors
    public CertificateDto() {}

    public CertificateDto(String employeeId, String certificateName, CertificateType certificateType, String issuingAuthority) {
        this.employeeId = employeeId;
        this.certificateName = certificateName;
        this.certificateType = certificateType;
        this.issuingAuthority = issuingAuthority;
    }

    // Getters and Setters
    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public String getCertificateName() { return certificateName; }
    public void setCertificateName(String certificateName) { this.certificateName = certificateName; }

    public CertificateType getCertificateType() { return certificateType; }
    public void setCertificateType(CertificateType certificateType) { this.certificateType = certificateType; }

    public String getIssuingAuthority() { return issuingAuthority; }
    public void setIssuingAuthority(String issuingAuthority) { this.issuingAuthority = issuingAuthority; }

    public LocalDate getIssueDate() { return issueDate; }
    public void setIssueDate(LocalDate issueDate) { this.issueDate = issueDate; }

    public LocalDate getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }

    public String getCertificateFilePath() { return certificateFilePath; }
    public void setCertificateFilePath(String certificateFilePath) { this.certificateFilePath = certificateFilePath; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
}