package com.orakris.erp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.InterviewDto;
import com.orakris.erp.service.InterviewService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins="*", maxAge=3600)
public class InterviewController {

    @Autowired
    private InterviewService service;

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleException(Exception ex){

        if(ex instanceof ResponseStatusException rse){
            return ResponseEntity.status(rse.getStatusCode()).body(rse.getReason());
        }

        if(ex instanceof MethodArgumentNotValidException
                || ex instanceof HttpMessageNotReadableException){

            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Invalid Request");
        }

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Internal Server Error");

    }

    @PostMapping("/create")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<InterviewDto> create(
            @Valid @RequestBody InterviewDto dto){

        if(dto.getId()==null){

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(service.saveInterview(dto));

        }

        return ResponseEntity.ok(service.saveInterview(dto));

    }

    @GetMapping("/getAll")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<InterviewDto>> getAll(){

        return ResponseEntity.ok(service.getAll());

    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<InterviewDto> getOne(
            @PathVariable Long id){

        return ResponseEntity.ok(service.getById(id));

    }

    @GetMapping("/applicant/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<InterviewDto>> getApplicantInterviews(
            @PathVariable Long id){

        return ResponseEntity.ok(service.getByApplicant(id));

    }

    @GetMapping("/interviewer/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<InterviewDto>> getInterviewerInterviews(
            @PathVariable Long id){

        return ResponseEntity.ok(service.getByInterviewer(id));

    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<Void> delete(
            @PathVariable Long id){

        service.delete(id);

        return ResponseEntity.ok().build();

    }

}