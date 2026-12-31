package com.orakris.erp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.OnboardingDto;
import com.orakris.erp.entity.Onboarding;
import com.orakris.erp.entity.OnboardingStatus;
import com.orakris.erp.repository.OnboardingRepository;

@Service
public class OnboardingService {

    @Autowired
    private OnboardingRepository repository;

    private OnboardingDto map(Onboarding o){

        OnboardingDto dto=new OnboardingDto();

        dto.setId(o.getId());
        dto.setApplicantId(o.getApplicant().getId());
         dto.setApplicantName(
            o.getApplicant().getFirstName() + " " +
            o.getApplicant().getLastName()
    );
        dto.setOfferId(o.getOffer().getId());
        dto.setDepartment(o.getDepartment());
        dto.setDesignation(o.getDesignation());
        dto.setJoiningDate(o.getJoiningDate());
        dto.setDocumentsVerified(o.getDocumentsVerified());
        dto.setOrientationCompleted(o.getOrientationCompleted());
        dto.setAssetsIssued(o.getAssetsIssued());
        dto.setStatus(o.getStatus());

        return dto;

    }

    public List<OnboardingDto> getAll(){

        return repository.findByDeletedFalse()
                .stream()
                .map(this::map)
                .toList();

    }

    public OnboardingDto get(Long id){

        return map(repository.findByIdAndDeletedFalse(id)
                .orElseThrow(()->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Onboarding Not Found")));

    }

    public OnboardingDto update(OnboardingDto dto){

        Onboarding onboarding=repository
                .findByIdAndDeletedFalse(dto.getId())
                .orElseThrow(()->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Onboarding Not Found"));

        onboarding.setDepartment(dto.getDepartment());
        onboarding.setDesignation(dto.getDesignation());
        onboarding.setJoiningDate(dto.getJoiningDate());

        onboarding.setDocumentsVerified(dto.getDocumentsVerified());
        onboarding.setOrientationCompleted(dto.getOrientationCompleted());
        onboarding.setAssetsIssued(dto.getAssetsIssued());

        if(Boolean.TRUE.equals(dto.getDocumentsVerified())
                && Boolean.TRUE.equals(dto.getOrientationCompleted())
                && Boolean.TRUE.equals(dto.getAssetsIssued())){

            onboarding.setOnboardingCompleted(true);
            onboarding.setStatus(OnboardingStatus.COMPLETED);

        }else{

            onboarding.setStatus(OnboardingStatus.PENDING);

        }

        repository.save(onboarding);

        return map(onboarding);

    }

}