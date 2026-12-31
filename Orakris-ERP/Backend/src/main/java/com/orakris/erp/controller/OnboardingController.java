package com.orakris.erp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.orakris.erp.dto.OnboardingDto;
import com.orakris.erp.service.OnboardingService;

@RestController
@RequestMapping("/api/onboarding")
@CrossOrigin(origins="*",maxAge=3600)
public class OnboardingController {

    @Autowired
    private OnboardingService service;

    @GetMapping("/getAll")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<List<OnboardingDto>> getAll(){

        return ResponseEntity.ok(service.getAll());

    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<OnboardingDto> get(@PathVariable Long id){

        return ResponseEntity.ok(service.get(id));

    }

    @PostMapping("/update")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<OnboardingDto> update(
            @RequestBody OnboardingDto dto){

        return ResponseEntity.ok(service.update(dto));

    }

}