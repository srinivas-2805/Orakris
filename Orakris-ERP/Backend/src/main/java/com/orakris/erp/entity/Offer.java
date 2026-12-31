package com.orakris.erp.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "offers")
public class Offer {

    @Id
    @GeneratedValue(strategy =GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="applicant_id",nullable=false)
    private Applicant applicant;

    @Min(0)
    private Double offeredSalary;

    private String designation;

    private String department;

    private LocalDate joiningDate;

    private LocalDate offerExpiryDate;

    @Column(columnDefinition="TEXT")
    private String offerNotes;

    @Enumerated(EnumType.STRING)
    private OfferStatus status=OfferStatus.PENDING;

    private LocalDateTime createdDate;

    private LocalDateTime updatedDate;

    private boolean deleted=false;

    @PrePersist
    public void prePersist(){

        createdDate=LocalDateTime.now();
        updatedDate=LocalDateTime.now();

        if(status==null){
            status=OfferStatus.PENDING;
        }

    }

    @PreUpdate
    public void preUpdate(){

        updatedDate=LocalDateTime.now();

    }

    public Offer(){}

    public Long getId(){return id;}
    public void setId(Long id){this.id=id;}

    public Applicant getApplicant(){return applicant;}
    public void setApplicant(Applicant applicant){this.applicant=applicant;}

    public Double getOfferedSalary(){return offeredSalary;}
    public void setOfferedSalary(Double offeredSalary){this.offeredSalary=offeredSalary;}

    public String getDesignation(){return designation;}
    public void setDesignation(String designation){this.designation=designation;}

    public String getDepartment(){return department;}
    public void setDepartment(String department){this.department=department;}

    public LocalDate getJoiningDate(){return joiningDate;}
    public void setJoiningDate(LocalDate joiningDate){this.joiningDate=joiningDate;}

    public LocalDate getOfferExpiryDate(){return offerExpiryDate;}
    public void setOfferExpiryDate(LocalDate offerExpiryDate){this.offerExpiryDate=offerExpiryDate;}

    public String getOfferNotes(){return offerNotes;}
    public void setOfferNotes(String offerNotes){this.offerNotes=offerNotes;}

    public OfferStatus getStatus(){return status;}
    public void setStatus(OfferStatus status){this.status=status;}

    public LocalDateTime getCreatedDate(){return createdDate;}
    public LocalDateTime getUpdatedDate(){return updatedDate;}

    public boolean isDeleted(){return deleted;}
    public void setDeleted(boolean deleted){this.deleted=deleted;}

}