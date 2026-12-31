package com.orakris.erp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.orakris.erp.entity.Onboarding;
import com.orakris.erp.entity.OnboardingStatus;

public interface OnboardingRepository
        extends JpaRepository<Onboarding,Long>{

    List<Onboarding> findByDeletedFalse();

    Optional<Onboarding> findByIdAndDeletedFalse(Long id);

    Optional<Onboarding> findByApplicant_IdAndDeletedFalse(Long applicantId);

    List<Onboarding> findByStatusAndDeletedFalse(
            OnboardingStatus status);

    long countByStatusAndDeletedFalse(OnboardingStatus status);
}