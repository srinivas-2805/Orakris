package com.orakris.erp.dto;

import java.time.LocalDateTime;

import com.orakris.erp.entity.InterviewMode;
import com.orakris.erp.entity.InterviewResult;
import com.orakris.erp.entity.InterviewRound;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class InterviewDto {

    private Long id;

    @NotNull(message = "Applicant is required")
    private Long applicantId;

    @NotNull(message = "Interviewer is required")
    private Long interviewerId;

    @NotNull(message = "Interview round is required")
    private InterviewRound round;

    @NotNull(message = "Interview mode is required")
    private InterviewMode mode;

    @NotNull(message = "Interview date is required")
    private LocalDateTime interviewDate;

    private String location;

    private String feedback;

    @Min(1)
    @Max(10)
    private Integer rating;

    private InterviewResult result;

    public InterviewDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id=id;
    }

    public Long getApplicantId() {
        return applicantId;
    }

    public void setApplicantId(Long applicantId) {
        this.applicantId=applicantId;
    }

    public Long getInterviewerId() {
        return interviewerId;
    }

    public void setInterviewerId(Long interviewerId) {
        this.interviewerId=interviewerId;
    }

    public InterviewRound getRound() {
        return round;
    }

    public void setRound(InterviewRound round) {
        this.round=round;
    }

    public InterviewMode getMode() {
        return mode;
    }

    public void setMode(InterviewMode mode) {
        this.mode=mode;
    }

    public LocalDateTime getInterviewDate() {
        return interviewDate;
    }

    public void setInterviewDate(LocalDateTime interviewDate) {
        this.interviewDate=interviewDate;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location=location;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback=feedback;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating=rating;
    }

    public InterviewResult getResult() {
        return result;
    }

    public void setResult(InterviewResult result) {
        this.result=result;
    }

}