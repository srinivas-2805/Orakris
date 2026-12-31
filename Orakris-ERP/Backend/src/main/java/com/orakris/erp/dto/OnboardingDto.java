package com.orakris.erp.dto;

import java.time.LocalDate;

import com.orakris.erp.entity.OnboardingStatus;

public class OnboardingDto {

    private Long id;

    private Long applicantId;
    private String applicantName;

    private Long offerId;

    private String department;

    private String designation;

    private LocalDate joiningDate;

    private Boolean documentsVerified;

    private Boolean orientationCompleted;

    private Boolean assetsIssued;

    private OnboardingStatus status;

    public OnboardingDto(){}

    public Long getId(){ return id; }
    public void setId(Long id){ this.id=id; }

    public Long getApplicantId(){ return applicantId; }
    public void setApplicantId(Long applicantId){ this.applicantId=applicantId; }

    public Long getOfferId(){ return offerId; }
    public void setOfferId(Long offerId){ this.offerId=offerId; }

    public String getDepartment(){ return department; }
    public void setDepartment(String department){ this.department=department; }

    public String getDesignation(){ return designation; }
    public void setDesignation(String designation){ this.designation=designation; }

    public LocalDate getJoiningDate(){ return joiningDate; }
    public void setJoiningDate(LocalDate joiningDate){ this.joiningDate=joiningDate; }

    public Boolean getDocumentsVerified(){ return documentsVerified; }
    public void setDocumentsVerified(Boolean documentsVerified){
        this.documentsVerified=documentsVerified;
    }

    public Boolean getOrientationCompleted(){ return orientationCompleted; }
    public void setOrientationCompleted(Boolean orientationCompleted){
        this.orientationCompleted=orientationCompleted;
    }

    public Boolean getAssetsIssued(){ return assetsIssued; }
    public void setAssetsIssued(Boolean assetsIssued){
        this.assetsIssued=assetsIssued;
    }

    public OnboardingStatus getStatus(){ return status; }
    public void setStatus(OnboardingStatus status){
        this.status=status;
    }
    public String getApplicantName() {
        return applicantName;
    }
    public void setApplicantName(String applicantName) {
        this.applicantName = applicantName;
    }

}