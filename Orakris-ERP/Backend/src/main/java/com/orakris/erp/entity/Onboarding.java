package com.orakris.erp.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name="onboarding")
public class Onboarding {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="offer_id")
    private Offer offer;

    @OneToOne(fetch=FetchType.LAZY)
    @JoinColumn(name="applicant_id")
    private Applicant applicant;

    private String employeeId;

    private String department;

    private String designation;

    private LocalDate joiningDate;

    private Boolean orientationCompleted = false;

    private Boolean assetsIssued = false;

    private Boolean documentsVerified=false;
    private Boolean onboardingCompleted=false;

    private Boolean accountCreated=false;

    @Enumerated(EnumType.STRING)
    private OnboardingStatus status=OnboardingStatus.PENDING;

    private LocalDateTime createdDate;

    private LocalDateTime updatedDate;

    private boolean deleted=false;

    @PrePersist
    public void prePersist(){

        createdDate=LocalDateTime.now();
        updatedDate=LocalDateTime.now();

    }

    @PreUpdate
    public void preUpdate(){

        updatedDate=LocalDateTime.now();

    }

    public Onboarding(){}

    public Long getId(){ return id; }
    public void setId(Long id){ this.id=id; }

    public Offer getOffer(){ return offer; }
    public void setOffer(Offer offer){ this.offer=offer; }

    public Applicant getApplicant(){ return applicant; }
    public void setApplicant(Applicant applicant){ this.applicant=applicant; }

    public String getEmployeeId(){ return employeeId; }
    public void setEmployeeId(String employeeId){ this.employeeId=employeeId; }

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

    public Boolean getAccountCreated(){ return accountCreated; }
    public void setAccountCreated(Boolean accountCreated){
        this.accountCreated=accountCreated;
    }

    public OnboardingStatus getStatus(){ return status; }
    public void setStatus(OnboardingStatus status){
        this.status=status;
    }

    public LocalDateTime getCreatedDate(){ return createdDate; }

    public LocalDateTime getUpdatedDate(){ return updatedDate; }

    public boolean isDeleted(){ return deleted; }
    public void setDeleted(boolean deleted){ this.deleted=deleted; }

    public Boolean getOrientationCompleted() {
    return orientationCompleted;
}

public void setOrientationCompleted(Boolean orientationCompleted) {
    this.orientationCompleted = orientationCompleted;
}

public Boolean getAssetsIssued() {
    return assetsIssued;
}

public void setAssetsIssued(Boolean assetsIssued) {
    this.assetsIssued = assetsIssued;
}

public Boolean getOnboardingCompleted() {
    return onboardingCompleted;
}

public void setOnboardingCompleted(Boolean onboardingCompleted) {
    this.onboardingCompleted = onboardingCompleted;
}

}