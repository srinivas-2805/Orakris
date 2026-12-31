package com.orakris.erp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.JobPostingDto;
import com.orakris.erp.entity.JobStatus;
import com.orakris.erp.service.JobPostingService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/job")
@CrossOrigin(origins = "*", maxAge = 3600)
public class JobPostingController {

    @Autowired
    private JobPostingService service;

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
    public ResponseEntity<JobPostingDto> createJob(
            @Valid @RequestBody JobPostingDto dto) {

        if (dto.getId() == null) {
            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(service.save(dto));
        }

        return ResponseEntity.ok(service.save(dto));
    }

    @GetMapping("/getAll")
    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    public ResponseEntity<List<JobPostingDto>> getAllJobs() {

        return ResponseEntity.ok(service.getAll());

    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER','ADMIN','SUPERADMIN')")
    public ResponseEntity<JobPostingDto> getJob(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getById(id));

    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<Void> deleteJob(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok().build();

    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<JobPostingDto> changeStatus(

            @PathVariable Long id,

            @RequestParam JobStatus status) {

        return ResponseEntity.ok(

                service.updateStatus(id, status)

        );

    }

}