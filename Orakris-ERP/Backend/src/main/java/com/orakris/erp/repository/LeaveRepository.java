package com.orakris.erp.repository;

import com.orakris.erp.entity.Leave;
import com.orakris.erp.entity.LeaveStatus;
import com.orakris.erp.entity.LeaveType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, Long> {

    // Find leaves by employee ID
    List<Leave> findByEmployeeIdOrderByAppliedDateDesc(String employeeId);

    // Find leaves by status
    List<Leave> findByStatusOrderByAppliedDateDesc(LeaveStatus status);

    // Find leaves by employee ID and status
    List<Leave> findByEmployeeIdAndStatusOrderByAppliedDateDesc(String employeeId, LeaveStatus status);

    // Find leaves by employee ID and date range
    @Query("SELECT l FROM Leave l WHERE l.employeeId = :employeeId AND " +
           "((l.startDate BETWEEN :startDate AND :endDate) OR " +
           "(l.endDate BETWEEN :startDate AND :endDate) OR " +
           "(l.startDate <= :startDate AND l.endDate >= :endDate))")
    List<Leave> findByEmployeeIdAndDateRange(@Param("employeeId") String employeeId,
                                           @Param("startDate") LocalDate startDate,
                                           @Param("endDate") LocalDate endDate);

    // Find leaves by leave type
    List<Leave> findByLeaveTypeOrderByAppliedDateDesc(LeaveType leaveType);

    // Find leaves pending approval
    List<Leave> findByStatusOrderByAppliedDateAsc(LeaveStatus status);

    // Count leaves by employee ID and year
    @Query("SELECT COUNT(l) FROM Leave l WHERE l.employeeId = :employeeId AND " +
           "YEAR(l.startDate) = :year AND l.status = 'APPROVED'")
    Long countApprovedLeavesByEmployeeIdAndYear(@Param("employeeId") String employeeId,
                                              @Param("year") int year);

    // Calculate total leave days by employee ID and year
    @Query("SELECT SUM(l.daysCount) FROM Leave l WHERE l.employeeId = :employeeId AND " +
           "YEAR(l.startDate) = :year AND l.status = 'APPROVED'")
    Integer getTotalLeaveDaysByEmployeeIdAndYear(@Param("employeeId") String employeeId,
                                               @Param("year") int year);

    // Find overlapping leaves for an employee
    @Query("SELECT l FROM Leave l WHERE l.employeeId = :employeeId AND l.status IN ('PENDING', 'APPROVED') AND " +
           "((l.startDate BETWEEN :startDate AND :endDate) OR " +
           "(l.endDate BETWEEN :startDate AND :endDate) OR " +
           "(l.startDate <= :startDate AND l.endDate >= :endDate))")
    List<Leave> findOverlappingLeaves(@Param("employeeId") String employeeId,
                                    @Param("startDate") LocalDate startDate,
                                    @Param("endDate") LocalDate endDate);


}