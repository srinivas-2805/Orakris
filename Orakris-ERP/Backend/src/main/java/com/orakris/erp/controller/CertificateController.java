package com.orakris.erp.controller;

import com.orakris.erp.dto.CertificateDto;
import com.orakris.erp.entity.Certificate;
import com.orakris.erp.entity.CertificateStatus;
import com.orakris.erp.entity.CertificateType;
import com.orakris.erp.entity.User;
import com.orakris.erp.service.CertificateService;
import com.orakris.erp.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Value;
import java.util.List;

@RestController
@RequestMapping("/api/certificate")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CertificateController {

    @Autowired
    private CertificateService certificateService;
@Value("${app.upload.dir:uploads/certificates}")
private String uploadDir;

    @Autowired
    private UserService userService;

    /**
     * Upload certificate by employee - Any authenticated user can upload their own certificates
     * Supports file upload using MultipartFile
     */
    @PostMapping(value = "/upload", consumes = {"multipart/form-data"})
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<?> uploadMyCertificate(
            @RequestParam("certificateName") String certificateName,
            @RequestParam("certificateType") String certificateTypeStr,
            @RequestParam(value = "issuingAuthority", required = false) String issuingAuthority,
            @RequestParam(value = "issueDate", required = false) String issueDate,
            @RequestParam(value = "expiryDate", required = false) String expiryDate,
            @RequestParam(value = "file", required = false) org.springframework.web.multipart.MultipartFile file,
            @RequestParam(value = "remarks", required = false) String remarks,
            Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String username = userDetails.getUsername();

            // Get the current user's employee ID
            User currentUser = userService.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            // Validate and convert certificate type string to enum
            if (certificateTypeStr == null || certificateTypeStr.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                    .body("Error: Certificate type is required. Valid types include: TENTH_CERTIFICATE, TWELFTH_CERTIFICATE, DIPLOMA_CERTIFICATE, " +
                          "DEGREE_CERTIFICATE, POST_GRADUATION_CERTIFICATE, PHD_CERTIFICATE, EXPERIENCE_CERTIFICATE, RELIEVING_LETTER, " +
                          "SALARY_CERTIFICATE, TECHNICAL_CERTIFICATION, PROFESSIONAL_CERTIFICATION, TRAINING_CERTIFICATE, " +
                          "AADHAAR_CARD, PAN_CARD, PASSPORT, DRIVING_LICENSE, VOTER_ID, MEDICAL_CERTIFICATE, CHARACTER_CERTIFICATE, " +
                          "CASTE_CERTIFICATE, INCOME_CERTIFICATE, RESIDENCE_CERTIFICATE, OTHER");
            }

            CertificateType certificateType;
            try {
                // Trim whitespace and convert to uppercase, replace spaces with underscores
                String normalizedType = certificateTypeStr.trim().toUpperCase().replace(" ", "_");
                certificateType = CertificateType.valueOf(normalizedType);
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest()
                    .body("Error: Invalid certificate type '" + certificateTypeStr + "'. Valid types include: " +
                          "TENTH_CERTIFICATE, TWELFTH_CERTIFICATE, DIPLOMA_CERTIFICATE, DEGREE_CERTIFICATE, POST_GRADUATION_CERTIFICATE, " +
                          "PHD_CERTIFICATE, EXPERIENCE_CERTIFICATE, RELIEVING_LETTER, SALARY_CERTIFICATE, TECHNICAL_CERTIFICATION, " +
                          "PROFESSIONAL_CERTIFICATION, TRAINING_CERTIFICATE, AADHAAR_CARD, PAN_CARD, PASSPORT, DRIVING_LICENSE, " +
                          "VOTER_ID, MEDICAL_CERTIFICATE, CHARACTER_CERTIFICATE, CASTE_CERTIFICATE, INCOME_CERTIFICATE, " +
                          "RESIDENCE_CERTIFICATE, OTHER");
            }

            // Handle file upload
            String filePath = null;

            if (file != null && !file.isEmpty()) {
                java.nio.file.Path directory = java.nio.file.Paths
                        .get(uploadDir)
                        .toAbsolutePath()
                        .normalize();

                java.nio.file.Files.createDirectories(directory);

                String originalFilename = file.getOriginalFilename();
                String fileExtension = originalFilename != null && originalFilename.contains(".")
                        ? originalFilename.substring(originalFilename.lastIndexOf("."))
                        : "";

                String uniqueFilename = currentUser.getEmployeeId() + "_"
                        + System.currentTimeMillis() + fileExtension;

                java.nio.file.Path path = directory.resolve(uniqueFilename).normalize();

                if (!path.startsWith(directory)) {
                    throw new IllegalArgumentException("Invalid file path");
                }

                java.nio.file.Files.write(path, file.getBytes());
                filePath = uniqueFilename;
            }

            // Create Certificate entity
            Certificate certificate = new Certificate();
            certificate.setEmployeeId(currentUser.getEmployeeId());
            certificate.setCertificateName(certificateName);
            certificate.setCertificateType(certificateType);
            certificate.setIssuingAuthority(issuingAuthority);

            // Parse dates
            if (issueDate != null && !issueDate.isEmpty()) {
                certificate.setIssueDate(java.time.LocalDate.parse(issueDate));
            }
            if (expiryDate != null && !expiryDate.isEmpty()) {
                certificate.setExpiryDate(java.time.LocalDate.parse(expiryDate));
            }

            certificate.setCertificateFilePath(filePath);
            certificate.setRemarks(remarks);
            certificate.setAddedBy(username);

            Certificate savedCertificate = certificateService.addCertificate(certificate);
            return ResponseEntity.ok(savedCertificate);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * Add a new certificate - Admin/SuperAdmin only
     */
    @PostMapping("/add")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<?> addCertificate(@Valid @RequestBody CertificateDto certificateDto,
                                           Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();

            // Create Certificate entity from DTO
            Certificate certificate = new Certificate();
            certificate.setEmployeeId(certificateDto.getEmployeeId());
            certificate.setCertificateName(certificateDto.getCertificateName());
            certificate.setCertificateType(certificateDto.getCertificateType());
            certificate.setIssuingAuthority(certificateDto.getIssuingAuthority());
            certificate.setIssueDate(certificateDto.getIssueDate());
            certificate.setExpiryDate(certificateDto.getExpiryDate());
            certificate.setCertificateFilePath(certificateDto.getCertificateFilePath());
            certificate.setRemarks(certificateDto.getRemarks());
            certificate.setAddedBy(userDetails.getUsername());

            Certificate savedCertificate = certificateService.addCertificate(certificate);
            return ResponseEntity.ok(savedCertificate);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * Get my certificates - Any authenticated user can view their certificates
     */
    @GetMapping("/my-certificates")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getMyCertificates(Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User currentUser = userService.findByUsername(userDetails.getUsername()).orElseThrow(() -> new RuntimeException("User not found"));
        String employeeId = currentUser.getEmployeeId();
        List<Certificate> certificates = certificateService.getCertificatesByEmployeeId(employeeId);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get my educational certificates
     */
    @GetMapping("/my-certificates/educational")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getMyEducationalCertificates(Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User currentUser = userService.findByUsername(userDetails.getUsername()).orElseThrow(() -> new RuntimeException("User not found"));
        String employeeId = currentUser.getEmployeeId();
        List<Certificate> certificates = certificateService.getEducationalCertificates(employeeId);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get my experience certificates
     */
    @GetMapping("/my-certificates/experience")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getMyExperienceCertificates(Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User currentUser = userService.findByUsername(userDetails.getUsername()).orElseThrow(() -> new RuntimeException("User not found"));
        String employeeId = currentUser.getEmployeeId();
        List<Certificate> certificates = certificateService.getExperienceCertificates(employeeId);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get certificate summary for current user
     */
    @GetMapping("/my-summary")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<String> getMyCertificateSummary(Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User currentUser = userService.findByUsername(userDetails.getUsername()).orElseThrow(() -> new RuntimeException("User not found"));
        String employeeId = currentUser.getEmployeeId();
        String summary = certificateService.getCertificateSummary(employeeId);
        return ResponseEntity.ok(summary);
    }

    // ============= ADMIN/SUPERADMIN ONLY ENDPOINTS =============

    /**
     * Get all certificates - Admin/SuperAdmin only
     */
    @GetMapping("/all")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getAllCertificates() {
        List<Certificate> certificates = certificateService.getAllCertificates();
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get certificates by employee ID - Admin/SuperAdmin only
     */
    @GetMapping("/employee/{employeeId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getCertificatesByEmployeeId(@PathVariable String employeeId) {
        List<Certificate> certificates = certificateService.getCertificatesByEmployeeId(employeeId);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get educational certificates by employee ID - Admin/SuperAdmin only
     */
    @GetMapping("/employee/{employeeId}/educational")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getEducationalCertificatesByEmployeeId(@PathVariable String employeeId) {
        List<Certificate> certificates = certificateService.getEducationalCertificates(employeeId);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get experience certificates by employee ID - Admin/SuperAdmin only
     */
    @GetMapping("/employee/{employeeId}/experience")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getExperienceCertificatesByEmployeeId(@PathVariable String employeeId) {
        List<Certificate> certificates = certificateService.getExperienceCertificates(employeeId);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get certificates by type - Admin/SuperAdmin only
     */
    @GetMapping("/type/{certificateType}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getCertificatesByType(@PathVariable CertificateType certificateType) {
        List<Certificate> certificates = certificateService.getCertificatesByType(certificateType);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get certificates by status - Admin/SuperAdmin only
     */
    @GetMapping("/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getCertificatesByStatus(@PathVariable CertificateStatus status) {
        List<Certificate> certificates = certificateService.getCertificatesByStatus(status);
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get expired certificates - Admin/SuperAdmin only
     */
    @GetMapping("/expired")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getExpiredCertificates() {
        List<Certificate> certificates = certificateService.getExpiredCertificates();
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get certificates expiring soon - Admin/SuperAdmin only
     */
    @GetMapping("/expiring-soon")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Certificate>> getCertificatesExpiringSoon() {
        List<Certificate> certificates = certificateService.getCertificatesExpiringSoon();
        return ResponseEntity.ok(certificates);
    }

    /**
     * Get certificate by ID - Admin/SuperAdmin only
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Certificate> getCertificateById(@PathVariable Long id) {
        return certificateService.getCertificateById(id)
                .map(certificate -> ResponseEntity.ok().body(certificate))
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Update certificate - Admin/SuperAdmin only
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<?> updateCertificate(@PathVariable Long id,
                                              @Valid @RequestBody CertificateDto certificateDto) {
        try {
            // Create Certificate entity from DTO
            Certificate updatedCertificate = new Certificate();
            updatedCertificate.setCertificateName(certificateDto.getCertificateName());
            updatedCertificate.setCertificateType(certificateDto.getCertificateType());
            updatedCertificate.setIssuingAuthority(certificateDto.getIssuingAuthority());
            updatedCertificate.setIssueDate(certificateDto.getIssueDate());
            updatedCertificate.setExpiryDate(certificateDto.getExpiryDate());
            updatedCertificate.setCertificateFilePath(certificateDto.getCertificateFilePath());
            updatedCertificate.setRemarks(certificateDto.getRemarks());

            Certificate certificate = certificateService.updateCertificate(id, updatedCertificate);
            return ResponseEntity.ok(certificate);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * Delete certificate - Admin/SuperAdmin only
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<?> deleteCertificate(@PathVariable Long id) {
        try {
            certificateService.deleteCertificate(id);
            return ResponseEntity.ok("Certificate deactivated successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    /**
     * Check if employee has basic educational certificates - Admin/SuperAdmin only
     */
    @GetMapping("/employee/{employeeId}/has-basic-education")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Boolean> hasBasicEducationalCertificates(@PathVariable String employeeId) {
        boolean hasBasic = certificateService.hasBasicEducationalCertificates(employeeId);
        return ResponseEntity.ok(hasBasic);
    }

    /**
     * Get certificate summary for an employee - Admin/SuperAdmin only
     */
    @GetMapping("/employee/{employeeId}/summary")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<String> getCertificateSummary(@PathVariable String employeeId) {
        String summary = certificateService.getCertificateSummary(employeeId);
        return ResponseEntity.ok(summary);
    }

    /**
     * Download certificate file
     */
    @GetMapping("/download/{certificateId}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<org.springframework.core.io.Resource> downloadCertificate(
            @PathVariable Long certificateId,
            Authentication authentication) {
        try {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String username = userDetails.getUsername();

            // Get certificate
            Certificate certificate = certificateService.getCertificateById(certificateId)
                    .orElseThrow(() -> new RuntimeException("Certificate not found"));

            // Check authorization - users can only download their own certificates
            User currentUser = userService.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            boolean isAdmin = userDetails.getAuthorities().stream()
                    .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN") ||
                                    auth.getAuthority().equals("ROLE_SUPERADMIN"));

            if (!isAdmin && !certificate.getEmployeeId().equals(currentUser.getEmployeeId())) {
                return ResponseEntity.status(403).build();
            }

            // Load file
            String filePath = certificate.getCertificateFilePath();
            if (filePath == null || filePath.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            // Resolve the stored filename inside the configured upload directory
            java.nio.file.Path directory = java.nio.file.Paths
                    .get(uploadDir)
                    .toAbsolutePath()
                    .normalize();

            java.nio.file.Path storedPath = java.nio.file.Paths.get(filePath);
            String filename = storedPath.getFileName().toString();

            java.nio.file.Path path = directory.resolve(filename).normalize();

            if (!path.startsWith(directory)) {
                return ResponseEntity.badRequest().build();
            }

            org.springframework.core.io.Resource resource =
                    new org.springframework.core.io.UrlResource(path.toUri());

            if (!resource.exists() || !resource.isReadable()) {
                return ResponseEntity.notFound().build();
            }

            // Determine content type
            String contentType = java.nio.file.Files.probeContentType(path);
            if (contentType == null) {
                contentType = "application/octet-stream";
            }

            return ResponseEntity.ok()
                    .contentType(org.springframework.http.MediaType.parseMediaType(contentType))
                    .header(org.springframework.http.HttpHeaders.CONTENT_DISPOSITION,
                           "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
