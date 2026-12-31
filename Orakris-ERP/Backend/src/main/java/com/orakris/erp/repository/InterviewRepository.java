package com.orakris.erp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.orakris.erp.entity.Interview;
import com.orakris.erp.entity.InterviewResult;

public interface InterviewRepository extends JpaRepository<Interview,Long>{

    List<Interview> findByDeletedFalse();

    Optional<Interview> findByIdAndDeletedFalse(Long id);

    List<Interview> findByApplicant_IdAndDeletedFalse(Long applicantId);

    List<Interview> findByInterviewer_IdAndDeletedFalse(Long interviewerId);

    List<Interview> findByResultAndDeletedFalse(InterviewResult result);

    long countByDeletedFalse();

long countByResultAndDeletedFalse(InterviewResult result);
}