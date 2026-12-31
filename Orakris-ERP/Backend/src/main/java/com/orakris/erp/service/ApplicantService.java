package com.orakris.erp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.ApplicantDto;
import com.orakris.erp.entity.Applicant;
import com.orakris.erp.entity.ApplicantStatus;
import com.orakris.erp.entity.JobPosting;
import com.orakris.erp.repository.ApplicantRepository;
import com.orakris.erp.repository.JobPostingRepository;

@Service
public class ApplicantService {

    @Autowired
    private ApplicantRepository applicantRepository;

    @Autowired
    private JobPostingRepository jobPostingRepository;

    private ApplicantDto mapToDto(Applicant applicant){

        ApplicantDto dto = new ApplicantDto();

        dto.setId(applicant.getId());
        dto.setApplicationNumber(applicant.getApplicationNumber());

        if(applicant.getJobPosting()!=null){
            dto.setJobPostingId(applicant.getJobPosting().getId());
        }

        dto.setFirstName(applicant.getFirstName());
        dto.setLastName(applicant.getLastName());
        dto.setEmail(applicant.getEmail());
        dto.setPhone(applicant.getPhone());
        dto.setDateOfBirth(applicant.getDateOfBirth());
        dto.setGender(applicant.getGender());
        dto.setHighestQualification(applicant.getHighestQualification());
        dto.setExperienceYears(applicant.getExperienceYears());
        dto.setCurrentCompany(applicant.getCurrentCompany());
        dto.setCurrentSalary(applicant.getCurrentSalary());
        dto.setExpectedSalary(applicant.getExpectedSalary());
        dto.setSkills(applicant.getSkills());
        dto.setResumePath(applicant.getResumePath());
        dto.setStatus(applicant.getStatus());
        dto.setRemarks(applicant.getRemarks());

        return dto;
    }

    public ApplicantDto saveApplicant(ApplicantDto dto){

        Applicant applicant;

        if(dto.getId()!=null){

            applicant = applicantRepository
                    .findByIdAndDeletedFalse(dto.getId())
                    .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Applicant Not Found"));

        }else{

            if(applicantRepository.existsByEmailAndDeletedFalse(dto.getEmail())){

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Email already exists");

            }

            applicant = new Applicant();

            applicant.setApplicationNumber(
                    "APP-" + System.currentTimeMillis());

        }

        JobPosting jobPosting = jobPostingRepository
                .findByIdAndDeletedFalse(dto.getJobPostingId())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Job Posting Not Found"));

        applicant.setJobPosting(jobPosting);

        applicant.setFirstName(dto.getFirstName());
        applicant.setLastName(dto.getLastName());
        applicant.setEmail(dto.getEmail());
        applicant.setPhone(dto.getPhone());
        applicant.setDateOfBirth(dto.getDateOfBirth());
        applicant.setGender(dto.getGender());
        applicant.setHighestQualification(dto.getHighestQualification());
        applicant.setExperienceYears(dto.getExperienceYears());
        applicant.setCurrentCompany(dto.getCurrentCompany());
        applicant.setCurrentSalary(dto.getCurrentSalary());
        applicant.setExpectedSalary(dto.getExpectedSalary());
        applicant.setSkills(dto.getSkills());
        applicant.setResumePath(dto.getResumePath());
        applicant.setRemarks(dto.getRemarks());

        if(dto.getStatus()!=null){
            applicant.setStatus(dto.getStatus());
        }

        return mapToDto(
                applicantRepository.save(applicant)
        );

    }

    public List<ApplicantDto> getAllApplicants(){

        return applicantRepository
                .findByDeletedFalse()
                .stream()
                .map(this::mapToDto)
                .toList();

    }

    public ApplicantDto getApplicant(Long id){

        Applicant applicant = applicantRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Applicant Not Found"));

        return mapToDto(applicant);

    }

    public void deleteApplicant(Long id){

        Applicant applicant = applicantRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Applicant Not Found"));

        applicant.setDeleted(true);

        applicantRepository.save(applicant);

    }

    public ApplicantDto updateStatus(Long id,
                                     ApplicantStatus status){

        Applicant applicant = applicantRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Applicant Not Found"));

        applicant.setStatus(status);

        applicantRepository.save(applicant);

        return mapToDto(applicant);

    }

    public List<ApplicantDto> getApplicantsByStatus(
            ApplicantStatus status){

        return applicantRepository
                .findByStatusAndDeletedFalse(status)
                .stream()
                .map(this::mapToDto)
                .toList();

    }

    public List<ApplicantDto> getApplicantsByJobPosting(
            Long jobPostingId){

        return applicantRepository
                .findByJobPosting_IdAndDeletedFalse(jobPostingId)
                .stream()
                .map(this::mapToDto)
                .toList();

    }

}