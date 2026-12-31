package com.orakris.erp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.orakris.erp.dto.HiringDashboardDto;
import com.orakris.erp.service.HiringDashboardService;

@RestController
@RequestMapping("/api/hiring/dashboard")
@CrossOrigin(origins = "*", maxAge = 3600)
public class HiringDashboardController {

    @Autowired
    private HiringDashboardService service;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','SUPERADMIN')")
    public ResponseEntity<HiringDashboardDto> dashboard() {

        return ResponseEntity.ok(service.getDashboard());

    }

}