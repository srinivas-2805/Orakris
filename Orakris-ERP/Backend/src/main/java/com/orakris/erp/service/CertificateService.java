package com.orakris.erp.service;

import com.orakris.erp.entity.Certificate;
import com.orakris.erp.entity.CertificateStatus;
import com.orakris.erp.entity.CertificateType;
import com.orakris.erp.repository.CertificateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class CertificateService {

    @Autowired
    private CertificateRepository certificateRepository;

    /**
     * Add a new certificate for an employee
     */
    public Certificate addCertificate(Certificate certificate) {
        // Set default status if not provided
        if (certificate.getStatus() == null) {
            certificate.setStatus(CertificateStatus.ACTIVE);
        }

        return certificateRepository.save(certificate);
    }

    /**
     * Get all certificates for an employee
     */
    public List<Certificate> getCertificatesByEmployeeId(String employeeId) {
        return certificateRepository.findByEmployeeIdOrderByCreatedDateDesc(employeeId);
    }

    /**
     * Get certificates by type for an employee
     */
    public List<Certificate> getCertificatesByEmployeeIdAndType(String employeeId, CertificateType certificateType) {
        return certificateRepository.findByEmployeeIdAndCertificateTypeOrderByCreatedDateDesc(employeeId, certificateType);
    }

    /**
     * Get educational certificates for an employee
     */
    public List<Certificate> getEducationalCertificates(String employeeId) {
        return certificateRepository.findEducationalCertificatesByEmployeeId(employeeId);
    }

    /**
     * Get experience certificates for an employee
     */
    public List<Certificate> getExperienceCertificates(String employeeId) {
        return certificateRepository.findExperienceCertificatesByEmployeeId(employeeId);
    }

    /**
     * Check if employee has a specific certificate type
     */
    public boolean hasEmployeeCertificateType(String employeeId, CertificateType certificateType) {
        return certificateRepository.existsByEmployeeIdAndCertificateType(employeeId, certificateType);
    }

    /**
     * Get certificate by ID
     */
    public Optional<Certificate> getCertificateById(Long id) {
        return certificateRepository.findById(id);
    }

    /**
     * Update certificate
     */
    public Certificate updateCertificate(Long id, Certificate updatedCertificate) {
        Optional<Certificate> existingCertificate = certificateRepository.findById(id);

        if (existingCertificate.isEmpty()) {
            throw new RuntimeException("Certificate not found");
        }

        Certificate certificate = existingCertificate.get();
        certificate.setCertificateName(updatedCertificate.getCertificateName());
        certificate.setCertificateType(updatedCertificate.getCertificateType());
        certificate.setIssuingAuthority(updatedCertificate.getIssuingAuthority());
        certificate.setIssueDate(updatedCertificate.getIssueDate());
        certificate.setExpiryDate(updatedCertificate.getExpiryDate());
        if (updatedCertificate.getCertificateFilePath() != null
                && !updatedCertificate.getCertificateFilePath().isBlank()) {
            certificate.setCertificateFilePath(updatedCertificate.getCertificateFilePath());
        }
        certificate.setRemarks(updatedCertificate.getRemarks());

        return certificateRepository.save(certificate);
    }

    /**
     * Delete/Deactivate certificate
     */
    public void deleteCertificate(Long id) {
        Optional<Certificate> certificate = certificateRepository.findById(id);

        if (certificate.isEmpty()) {
            throw new RuntimeException("Certificate not found");
        }

        Certificate cert = certificate.get();
        cert.setStatus(CertificateStatus.REVOKED);
        certificateRepository.save(cert);
    }

    /**
     * Get all certificates by type
     */
    public List<Certificate> getCertificatesByType(CertificateType certificateType) {
        return certificateRepository.findByCertificateTypeOrderByCreatedDateDesc(certificateType);
    }

    /**
     * Get expired certificates
     */
    public List<Certificate> getExpiredCertificates() {
        return certificateRepository.findExpiredCertificates(LocalDate.now());
    }

    /**
     * Get certificates expiring soon (within 30 days)
     */
    public List<Certificate> getCertificatesExpiringSoon() {
        LocalDate currentDate = LocalDate.now();
        LocalDate expiryDate = currentDate.plusDays(30);
        return certificateRepository.findCertificatesExpiringSoon(currentDate, expiryDate);
    }

    /**
     * Get all certificates
     */
    public List<Certificate> getAllCertificates() {
        return certificateRepository.findAll();
    }

    /**
     * Get certificates by status
     */
    public List<Certificate> getCertificatesByStatus(CertificateStatus status) {
        return certificateRepository.findByStatusOrderByCreatedDateDesc(status);
    }

    /**
     * Check if employee has mandatory educational certificates
     */
    public boolean hasBasicEducationalCertificates(String employeeId) {
        // Check for 10th certificate
        boolean hasTenth = hasEmployeeCertificateType(employeeId, CertificateType.TENTH_CERTIFICATE);

        // Check for either 12th/Inter or Diploma
        boolean hasHigherSecondary = hasEmployeeCertificateType(employeeId, CertificateType.TWELFTH_CERTIFICATE) ||
                                    hasEmployeeCertificateType(employeeId, CertificateType.DIPLOMA_CERTIFICATE);

        return hasTenth && hasHigherSecondary;
    }

    /**
     * Get certificate summary for an employee
     */
    public String getCertificateSummary(String employeeId) {
        StringBuilder summary = new StringBuilder();

        // Educational certificates
        List<Certificate> educational = getEducationalCertificates(employeeId);
        summary.append("Educational Certificates: ").append(educational.size()).append("\n");

        // Experience certificates
        List<Certificate> experience = getExperienceCertificates(employeeId);
        summary.append("Experience Certificates: ").append(experience.size()).append("\n");

        // Total certificates
        List<Certificate> all = getCertificatesByEmployeeId(employeeId);
        summary.append("Total Certificates: ").append(all.size());

        return summary.toString();
    }
}