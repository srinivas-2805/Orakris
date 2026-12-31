package com.orakris.erp.dto;

import java.time.LocalDate;

import com.orakris.erp.entity.OfferStatus;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class OfferDto {

    private Long id;

    @NotNull
    private Long applicantId;

    @Min(0)
    private Double offeredSalary;
    private String applicantName;

    private String designation;

    private String department;

    private LocalDate joiningDate;

    private LocalDate offerExpiryDate;

    private String offerNotes;

    private OfferStatus status;

    public OfferDto(){}

    public Long getId(){return id;}
    public void setId(Long id){this.id=id;}

    public Long getApplicantId(){return applicantId;}
    public void setApplicantId(Long applicantId){this.applicantId=applicantId;}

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

}