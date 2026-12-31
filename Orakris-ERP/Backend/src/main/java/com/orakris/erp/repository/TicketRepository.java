package com.orakris.erp.repository;

import com.orakris.erp.entity.Ticket;
import com.orakris.erp.entity.TicketCategory;
import com.orakris.erp.entity.TicketPriority;
import com.orakris.erp.entity.TicketStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {

    // Find ticket by ticket number
    Optional<Ticket> findByTicketNumber(String ticketNumber);

    // Check if ticket number exists
    boolean existsByTicketNumber(String ticketNumber);

    // Find tickets raised by an employee
    List<Ticket> findByRaisedByOrderByCreatedDateDesc(String raisedBy);

    // Find tickets assigned to an employee
    List<Ticket> findByAssignedToOrderByCreatedDateDesc(String assignedTo);

    // Find tickets by status
    List<Ticket> findByStatusOrderByCreatedDateDesc(TicketStatus status);

    // Find tickets by category
    List<Ticket> findByCategoryOrderByCreatedDateDesc(TicketCategory category);

    // Find tickets by priority
    List<Ticket> findByPriorityOrderByCreatedDateDesc(TicketPriority priority);

    // Find open tickets (Open, In Progress)
    @Query("SELECT t FROM Ticket t WHERE t.status IN ('OPEN', 'IN_PROGRESS') ORDER BY t.priority DESC, t.createdDate ASC")
    List<Ticket> findOpenTickets();

    // Find unassigned tickets
    @Query("SELECT t FROM Ticket t WHERE t.assignedTo IS NULL AND t.status = 'OPEN' ORDER BY t.priority DESC, t.createdDate ASC")
    List<Ticket> findUnassignedTickets();

    // Find tickets by status and assigned to
    List<Ticket> findByStatusAndAssignedToOrderByCreatedDateDesc(TicketStatus status, String assignedTo);

    // Find tickets by priority and status
    List<Ticket> findByPriorityAndStatusOrderByCreatedDateDesc(TicketPriority priority, TicketStatus status);

    // Find tickets created within a date range
    @Query("SELECT t FROM Ticket t WHERE t.createdDate BETWEEN :startDate AND :endDate ORDER BY t.createdDate DESC")
    List<Ticket> findTicketsCreatedBetween(@Param("startDate") LocalDateTime startDate,
                                          @Param("endDate") LocalDateTime endDate);

    // Find tickets by subject (partial match)
    List<Ticket> findBySubjectContainingIgnoreCaseOrderByCreatedDateDesc(String subject);

    // Count tickets by status
    long countByStatus(TicketStatus status);

    // Count tickets by priority
    long countByPriority(TicketPriority priority);

    // Count tickets by category
    long countByCategory(TicketCategory category);

    // Count tickets raised by an employee
    long countByRaisedBy(String raisedBy);

    // Count tickets assigned to an employee
    long countByAssignedTo(String assignedTo);

    // Find high priority open tickets
    @Query("SELECT t FROM Ticket t WHERE t.priority IN ('HIGH', 'CRITICAL', 'URGENT') " +
           "AND t.status IN ('OPEN', 'IN_PROGRESS') ORDER BY t.priority DESC, t.createdDate ASC")
    List<Ticket> findHighPriorityOpenTickets();
}