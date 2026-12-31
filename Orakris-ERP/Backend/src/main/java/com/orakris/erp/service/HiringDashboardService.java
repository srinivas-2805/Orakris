package com.orakris.erp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.orakris.erp.dto.HiringDashboardDto;
import com.orakris.erp.entity.*;
import com.orakris.erp.repository.*;

@Service
public class HiringDashboardService {

    @Autowired
    private JobPostingRepository jobRepository;

    @Autowired
    private ApplicantRepository applicantRepository;

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private OfferRepository offerRepository;

    @Autowired
    private OnboardingRepository onboardingRepository;

    public HiringDashboardDto getDashboard() {

        HiringDashboardDto dto = new HiringDashboardDto();

        dto.setOpenJobs(
                jobRepository.countByStatusAndDeletedFalse(JobStatus.OPEN));

        dto.setClosedJobs(
                jobRepository.countByStatusAndDeletedFalse(JobStatus.CLOSED));

        dto.setTotalApplicants(
                applicantRepository.countByDeletedFalse());

        dto.setShortlistedApplicants(
                applicantRepository.countByStatusAndDeletedFalse(
                        ApplicantStatus.SHORTLISTED));

        dto.setSelectedApplicants(
                applicantRepository.countByStatusAndDeletedFalse(
                        ApplicantStatus.SELECTED));

        dto.setRejectedApplicants(
                applicantRepository.countByStatusAndDeletedFalse(
                        ApplicantStatus.REJECTED));

        dto.setScheduledInterviews(
                interviewRepository.countByResultAndDeletedFalse(
                        InterviewResult.PENDING));

        dto.setCompletedInterviews(
                interviewRepository.countByDeletedFalse());

        dto.setPendingOffers(
                offerRepository.countByStatusAndDeletedFalse(
                        OfferStatus.PENDING));

        dto.setAcceptedOffers(
                offerRepository.countByStatusAndDeletedFalse(
                        OfferStatus.ACCEPTED));

        dto.setPendingOnboarding(
                onboardingRepository.countByStatusAndDeletedFalse(
                        OnboardingStatus.PENDING));

        dto.setCompletedOnboarding(
                onboardingRepository.countByStatusAndDeletedFalse(
                        OnboardingStatus.COMPLETED));

        return dto;

    }

}