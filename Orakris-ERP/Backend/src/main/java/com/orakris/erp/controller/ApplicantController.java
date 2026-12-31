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

import com.orakris.erp.dto.ApplicantDto;
import com.orakris.erp.entity.ApplicantStatus;
import com.orakris.erp.service.ApplicantService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/applicant")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ApplicantController {

    @Autowired
    private ApplicantService applicantService;

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleExceptions(Exception ex) {

        if (ex instanceof ResponseStatusException) {
            ResponseStatusException rse = (ResponseStatusException) ex;
            return ResponseEntity.status(rse.getStatusCode()).body(rse.getReason());
        }

        if (ex instanceof MethodArgumentNotValidException
                || ex instanceof HttpMessageNotReadableException) {

            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Invalid Request Payload");
        }

        if (ex instanceof org.springframework.security.access.AccessDeniedException
                || ex instanceof org.springframework.security.core.AuthenticationException) {

            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body("Access Denied");
        }

        ex.printStackTrace();

        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Internal Server Error");
    }

    @PostMapping("/create")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<ApplicantDto> createApplicant(
            @Valid @RequestBody ApplicantDto dto) {

        if (dto.getId() == null) {
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(applicantService.saveApplicant(dto));
        }

        return ResponseEntity.ok(applicantService.saveApplicant(dto));
    }

    @GetMapping("/getAll")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<ApplicantDto>> getAllApplicants() {

        return ResponseEntity.ok(applicantService.getAllApplicants());

    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<ApplicantDto> getApplicant(
            @PathVariable Long id) {

        return ResponseEntity.ok(applicantService.getApplicant(id));

    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<Void> deleteApplicant(
            @PathVariable Long id) {

        applicantService.deleteApplicant(id);

        return ResponseEntity.ok().build();

    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<ApplicantDto> updateStatus(
            @PathVariable Long id,
            @RequestParam ApplicantStatus status) {

        return ResponseEntity.ok(
                applicantService.updateStatus(id, status));

    }

    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<ApplicantDto>> getApplicantsByStatus(
            @PathVariable ApplicantStatus status) {

        return ResponseEntity.ok(
                applicantService.getApplicantsByStatus(status));

    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<ApplicantDto>> getApplicantsByJob(
            @PathVariable Long jobId) {

        return ResponseEntity.ok(
                applicantService.getApplicantsByJobPosting(jobId));

    }

}