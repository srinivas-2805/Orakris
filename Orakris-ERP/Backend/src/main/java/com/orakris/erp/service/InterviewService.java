package com.orakris.erp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.orakris.erp.dto.InterviewDto;
import com.orakris.erp.entity.Applicant;
import com.orakris.erp.entity.ApplicantStatus;
import com.orakris.erp.entity.Interview;
import com.orakris.erp.entity.InterviewResult;
import com.orakris.erp.entity.User;
import com.orakris.erp.repository.ApplicantRepository;
import com.orakris.erp.repository.InterviewRepository;
import com.orakris.erp.repository.UserRepository;

@Service
public class InterviewService {

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private ApplicantRepository applicantRepository;

    @Autowired
    private UserRepository userRepository;

    private InterviewDto mapToDto(Interview interview){

        InterviewDto dto = new InterviewDto();

        dto.setId(interview.getId());

        dto.setApplicantId(interview.getApplicant().getId());

        if(interview.getInterviewer()!=null){
            dto.setInterviewerId(interview.getInterviewer().getId());
        }

        dto.setRound(interview.getRound());
        dto.setMode(interview.getMode());
        dto.setInterviewDate(interview.getInterviewDate());
        dto.setLocation(interview.getLocation());
        dto.setFeedback(interview.getFeedback());
        dto.setRating(interview.getRating());
        dto.setResult(interview.getResult());

        return dto;
    }

    public InterviewDto saveInterview(InterviewDto dto){

        Interview interview;

        if(dto.getId()!=null){

            interview = interviewRepository
                    .findByIdAndDeletedFalse(dto.getId())
                    .orElseThrow(() ->
                            new ResponseStatusException(
                                    HttpStatus.NOT_FOUND,
                                    "Interview Not Found"));

        }else{

            interview = new Interview();

        }

        Applicant applicant = applicantRepository
                .findByIdAndDeletedFalse(dto.getApplicantId())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Applicant Not Found"));

        User interviewer = userRepository
                .findById(dto.getInterviewerId())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Interviewer Not Found"));

        interview.setApplicant(applicant);
        interview.setInterviewer(interviewer);
        interview.setRound(dto.getRound());
        interview.setMode(dto.getMode());
        interview.setInterviewDate(dto.getInterviewDate());
        interview.setLocation(dto.getLocation());
        interview.setFeedback(dto.getFeedback());
        interview.setRating(dto.getRating());

        if(dto.getResult()!=null){
            interview.setResult(dto.getResult());

            if(dto.getResult()==InterviewResult.PASSED){

                applicant.setStatus(ApplicantStatus.SELECTED);

            }
            else if(dto.getResult()==InterviewResult.FAILED){

                applicant.setStatus(ApplicantStatus.REJECTED);

            }

            applicantRepository.save(applicant);

        }

        interviewRepository.save(interview);

        return mapToDto(interview);

    }

    public List<InterviewDto> getAll(){

        return interviewRepository
                .findByDeletedFalse()
                .stream()
                .map(this::mapToDto)
                .toList();

    }

    public InterviewDto getById(Long id){

        Interview interview = interviewRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Interview Not Found"));

        return mapToDto(interview);

    }

    public List<InterviewDto> getByApplicant(Long applicantId){

        return interviewRepository
                .findByApplicant_IdAndDeletedFalse(applicantId)
                .stream()
                .map(this::mapToDto)
                .toList();

    }

    public List<InterviewDto> getByInterviewer(Long interviewerId){

        return interviewRepository
                .findByInterviewer_IdAndDeletedFalse(interviewerId)
                .stream()
                .map(this::mapToDto)
                .toList();

    }

    public void delete(Long id){

        Interview interview = interviewRepository
                .findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Interview Not Found"));

        interview.setDeleted(true);

        interviewRepository.save(interview);

    }

}