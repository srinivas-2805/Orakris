package com.orakris.erp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.JobPostingDto;
import com.orakris.erp.entity.JobPosting;
import com.orakris.erp.entity.JobStatus;
import com.orakris.erp.repository.JobPostingRepository;

@Service
public class JobPostingService {

    @Autowired
    private JobPostingRepository repository;

    private JobPostingDto mapToDto(JobPosting job){

        JobPostingDto dto=new JobPostingDto();

        dto.setId(job.getId());
        dto.setJobCode(job.getJobCode());
        dto.setTitle(job.getTitle());
        dto.setDepartment(job.getDepartment());
        dto.setLocation(job.getLocation());
        dto.setEmploymentType(job.getEmploymentType());
        dto.setExperience(job.getExperience());
        dto.setMinimumSalary(job.getMinimumSalary());
        dto.setMaximumSalary(job.getMaximumSalary());
        dto.setVacancies(job.getVacancies());
        dto.setDescription(job.getDescription());
        dto.setStatus(job.getStatus());
        dto.setApplicationDeadline(job.getApplicationDeadline());

        return dto;
    }

    public JobPostingDto save(JobPostingDto dto){

        JobPosting job;

        if(dto.getId()!=null){

            job=repository.findByIdAndDeletedFalse(dto.getId())
                    .orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Job Posting Not Found"));

        }else{

            if(repository.existsByJobCodeAndDeletedFalse(dto.getJobCode())){

                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Job Code Already Exists");

            }

            job=new JobPosting();

        }

        job.setJobCode(dto.getJobCode());
        job.setTitle(dto.getTitle());
        job.setDepartment(dto.getDepartment());
        job.setLocation(dto.getLocation());
        job.setEmploymentType(dto.getEmploymentType());
        job.setExperience(dto.getExperience());
        job.setMinimumSalary(dto.getMinimumSalary());
        job.setMaximumSalary(dto.getMaximumSalary());
        job.setVacancies(dto.getVacancies());
        job.setDescription(dto.getDescription());
        job.setApplicationDeadline(dto.getApplicationDeadline());

        if(dto.getStatus()!=null){
            job.setStatus(dto.getStatus());
        }

        return mapToDto(repository.save(job));

    }

    public List<JobPostingDto> getAll(){

        return repository.findByDeletedFalse()
                .stream()
                .map(this::mapToDto)
                .toList();

    }

    public JobPostingDto getById(Long id){

        return mapToDto(

                repository.findByIdAndDeletedFalse(id)
                        .orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Job Posting Not Found"))

        );

    }

    public void delete(Long id){

        JobPosting job=repository.findByIdAndDeletedFalse(id)
                .orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Job Posting Not Found"));

        job.setDeleted(true);

        repository.save(job);

    }

    public JobPostingDto updateStatus(Long id,JobStatus status){

        JobPosting job=repository.findByIdAndDeletedFalse(id)
                .orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Job Posting Not Found"));

        job.setStatus(status);

        repository.save(job);

        return mapToDto(job);

    }

}