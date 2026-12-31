package com.orakris.erp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.orakris.erp.entity.Offer;
import com.orakris.erp.entity.OfferStatus;

public interface OfferRepository extends JpaRepository<Offer,Long>{

    List<Offer> findByDeletedFalse();

    Optional<Offer> findByIdAndDeletedFalse(Long id);

    Optional<Offer> findByApplicant_IdAndDeletedFalse(Long applicantId);

    List<Offer> findByStatusAndDeletedFalse(OfferStatus status);

    long countByStatusAndDeletedFalse(OfferStatus status);
}