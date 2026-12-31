package com.orakris.erp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.OfferDto;
import com.orakris.erp.entity.Applicant;
import com.orakris.erp.entity.ApplicantStatus;
import com.orakris.erp.entity.Offer;
import com.orakris.erp.entity.OfferStatus;
import com.orakris.erp.entity.Onboarding;
import com.orakris.erp.entity.OnboardingStatus;
import com.orakris.erp.repository.ApplicantRepository;
import com.orakris.erp.repository.OfferRepository;
import com.orakris.erp.repository.OnboardingRepository;

@Service
public class OfferService {

    @Autowired
    private OfferRepository offerRepository;

    @Autowired
    private ApplicantRepository applicantRepository;

    @Autowired
    private OnboardingRepository onboardingRepository;

    private OfferDto mapToDto(Offer offer){

        OfferDto dto = new OfferDto();

        dto.setId(offer.getId());
        dto.setApplicantId(offer.getApplicant().getId());
        dto.setOfferedSalary(offer.getOfferedSalary());
        dto.setDesignation(offer.getDesignation());
        dto.setDepartment(offer.getDepartment());
        dto.setJoiningDate(offer.getJoiningDate());
        dto.setOfferExpiryDate(offer.getOfferExpiryDate());
        dto.setOfferNotes(offer.getOfferNotes());
        dto.setStatus(offer.getStatus());

        return dto;
    }

    public OfferDto saveOffer(OfferDto dto){

        Offer offer;

        if(dto.getId()!=null){

            offer=offerRepository.findByIdAndDeletedFalse(dto.getId())
                    .orElseThrow(()->new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Offer Not Found"));

        }else{

            offer=new Offer();

        }

        Applicant applicant=applicantRepository
                .findByIdAndDeletedFalse(dto.getApplicantId())
                .orElseThrow(()->new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Applicant Not Found"));

        offer.setApplicant(applicant);
        offer.setOfferedSalary(dto.getOfferedSalary());
        offer.setDesignation(dto.getDesignation());
        offer.setDepartment(dto.getDepartment());
        offer.setJoiningDate(dto.getJoiningDate());
        offer.setOfferExpiryDate(dto.getOfferExpiryDate());
        offer.setOfferNotes(dto.getOfferNotes());

        if(dto.getStatus()!=null){

            offer.setStatus(dto.getStatus());

            switch(dto.getStatus()){

                case ACCEPTED:

                    applicant.setStatus(ApplicantStatus.OFFER_ACCEPTED);

                    createOnboarding(offer,applicant);

                    break;

                case REJECTED:

                    applicant.setStatus(ApplicantStatus.OFFER_REJECTED);

                    break;

                default:
                    break;
            }

            applicantRepository.save(applicant);

        }

        offerRepository.save(offer);

        return mapToDto(offer);

    }

    private void createOnboarding(
            Offer offer,
            Applicant applicant){

        if(onboardingRepository
                .findByApplicant_IdAndDeletedFalse(applicant.getId())
                .isPresent()){

            return;

        }

        Onboarding onboarding=new Onboarding();

        onboarding.setApplicant(applicant);
        onboarding.setOffer(offer);
        onboarding.setDepartment(offer.getDepartment());
        onboarding.setDesignation(offer.getDesignation());
        onboarding.setJoiningDate(offer.getJoiningDate());
        onboarding.setStatus(OnboardingStatus.PENDING);

        onboardingRepository.save(onboarding);

    }

    public List<OfferDto> getAll(){

        return offerRepository.findByDeletedFalse()
                .stream()
                .map(this::mapToDto)
                .toList();

    }

    public OfferDto getById(Long id){

        return mapToDto(

                offerRepository.findByIdAndDeletedFalse(id)
                        .orElseThrow(()->new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Offer Not Found"))

        );

    }

    public void delete(Long id){

        Offer offer=offerRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(()->new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Offer Not Found"));

        offer.setDeleted(true);

        offerRepository.save(offer);

    }

}