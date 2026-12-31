package com.orakris.erp.repository;

import com.orakris.erp.entity.Certificate;
import com.orakris.erp.entity.CertificateStatus;
import com.orakris.erp.entity.CertificateType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface CertificateRepository extends JpaRepository<Certificate, Long> {

    // Find certificates by employee ID
    List<Certificate> findByEmployeeIdOrderByCreatedDateDesc(String employeeId);

    // Find certificates by status
    List<Certificate> findByStatusOrderByCreatedDateDesc(CertificateStatus status);

    // Find certificates by employee ID and status
    List<Certificate> findByEmployeeIdAndStatusOrderByCreatedDateDesc(String employeeId, CertificateStatus status);

    // Find certificates by type
    List<Certificate> findByCertificateTypeOrderByCreatedDateDesc(CertificateType certificateType);

    // Find certificates by employee ID and type
    List<Certificate> findByEmployeeIdAndCertificateTypeOrderByCreatedDateDesc(String employeeId, CertificateType certificateType);

    // Find educational certificates for an employee
    @Query("SELECT c FROM Certificate c WHERE c.employeeId = :employeeId AND " +
           "c.certificateType IN ('TENTH_CERTIFICATE', 'TWELFTH_CERTIFICATE', 'DIPLOMA_CERTIFICATE', 'DEGREE_CERTIFICATE', 'POST_GRADUATION_CERTIFICATE', 'PHD_CERTIFICATE') " +
           "ORDER BY c.createdDate DESC")
    List<Certificate> findEducationalCertificatesByEmployeeId(@Param("employeeId") String employeeId);

    // Find experience certificates for an employee
    @Query("SELECT c FROM Certificate c WHERE c.employeeId = :employeeId AND " +
           "c.certificateType IN ('EXPERIENCE_CERTIFICATE', 'RELIEVING_LETTER', 'SALARY_CERTIFICATE') " +
           "ORDER BY c.createdDate DESC")
    List<Certificate> findExperienceCertificatesByEmployeeId(@Param("employeeId") String employeeId);

    // Check if employee has specific certificate type
    boolean existsByEmployeeIdAndCertificateType(String employeeId, CertificateType certificateType);

    // Count certificates by type for an employee
    long countByEmployeeIdAndCertificateType(String employeeId, CertificateType certificateType);

    // Find expired certificates
    @Query("SELECT c FROM Certificate c WHERE c.expiryDate < :currentDate AND c.status = 'ACTIVE'")
    List<Certificate> findExpiredCertificates(@Param("currentDate") LocalDate currentDate);

    // Find certificates expiring soon (within specified days)
    @Query("SELECT c FROM Certificate c WHERE c.expiryDate BETWEEN :currentDate AND :expiryDate " +
           "AND c.status = 'ACTIVE' ORDER BY c.expiryDate ASC")
    List<Certificate> findCertificatesExpiringSoon(@Param("currentDate") LocalDate currentDate,
                                                  @Param("expiryDate") LocalDate expiryDate);

    // Find certificates by name (partial match)
    List<Certificate> findByCertificateNameContainingIgnoreCaseOrderByCreatedDateDesc(String certificateName);

    // Find certificates by issuing authority
    List<Certificate> findByIssuingAuthorityContainingIgnoreCaseOrderByCreatedDateDesc(String issuingAuthority);

    // Count active certificates for an employee
    long countByEmployeeIdAndStatus(String employeeId, CertificateStatus status);

    // Find certificates added by a specific user
    List<Certificate> findByAddedByOrderByCreatedDateDesc(String addedBy);
}