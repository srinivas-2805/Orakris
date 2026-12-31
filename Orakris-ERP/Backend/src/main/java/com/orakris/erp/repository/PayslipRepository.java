package com.orakris.erp.repository;

import com.orakris.erp.entity.Payslip;
import com.orakris.erp.entity.PayslipStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface PayslipRepository extends JpaRepository<Payslip, Long> {

    // Find payslips by employee ID
    List<Payslip> findByEmployeeIdOrderByPayPeriodStartDesc(String employeeId);

    // Find payslips by status
    List<Payslip> findByStatusOrderByGeneratedDateDesc(PayslipStatus status);

    // Find payslip by employee ID and pay period
    Optional<Payslip> findByEmployeeIdAndPayPeriodStartAndPayPeriodEnd(
        String employeeId, LocalDate payPeriodStart, LocalDate payPeriodEnd);

    // Find payslips for a specific year
    @Query("SELECT p FROM Payslip p WHERE p.employeeId = :employeeId AND " +
           "YEAR(p.payPeriodStart) = :year ORDER BY p.payPeriodStart DESC")
    List<Payslip> findByEmployeeIdAndYear(@Param("employeeId") String employeeId,
                                         @Param("year") int year);

    // Find all payslips for a specific month and year
    @Query("SELECT p FROM Payslip p WHERE " +
           "YEAR(p.payPeriodStart) = :year AND MONTH(p.payPeriodStart) = :month " +
           "ORDER BY p.employeeId")
    List<Payslip> findByMonthAndYear(@Param("month") int month, @Param("year") int year);

    // Check if payslip exists for employee and period
    boolean existsByEmployeeIdAndPayPeriodStartAndPayPeriodEnd(
        String employeeId, LocalDate payPeriodStart, LocalDate payPeriodEnd);

    // Get total salary paid to an employee in a year
    @Query("SELECT SUM(p.netSalary) FROM Payslip p WHERE p.employeeId = :employeeId AND " +
           "YEAR(p.payPeriodStart) = :year AND p.status = 'FINALIZED'")
    Double getTotalSalaryByEmployeeIdAndYear(@Param("employeeId") String employeeId,
                                           @Param("year") int year);
}