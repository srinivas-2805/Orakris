package com.orakris.erp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.orakris.erp.entity.Applicant;
import com.orakris.erp.entity.ApplicantStatus;

public interface ApplicantRepository extends JpaRepository<Applicant,Long>{

    List<Applicant> findByDeletedFalse();

    Optional<Applicant> findByIdAndDeletedFalse(Long id);

    Optional<Applicant> findByApplicationNumberAndDeletedFalse(String applicationNumber);

    boolean existsByEmailAndDeletedFalse(String email);

    List<Applicant> findByStatusAndDeletedFalse(ApplicantStatus status);

    List<Applicant> findByJobPosting_IdAndDeletedFalse(Long jobId);

    List<Applicant> findByFirstNameContainingIgnoreCaseAndDeletedFalse(String firstName);

    long countByDeletedFalse();

long countByStatusAndDeletedFalse(ApplicantStatus status);

}