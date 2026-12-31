package com.orakris.erp.dto;

public class HrDashboardDto {

    private long totalEmployees;
    private long activeUsers;
    private long pendingLeaves;
    private long pendingExpenses;
    private long lateArrivals;
    private long newHires;

    private long openJobs;
    private long totalApplicants;
    private long scheduledInterviews;
    private long completedOnboarding;

    public HrDashboardDto() {
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getActiveUsers() {
        return activeUsers;
    }

    public void setActiveUsers(long activeUsers) {
        this.activeUsers = activeUsers;
    }

    public long getPendingLeaves() {
        return pendingLeaves;
    }

    public void setPendingLeaves(long pendingLeaves) {
        this.pendingLeaves = pendingLeaves;
    }

    public long getPendingExpenses() {
        return pendingExpenses;
    }

    public void setPendingExpenses(long pendingExpenses) {
        this.pendingExpenses = pendingExpenses;
    }

    public long getLateArrivals() {
        return lateArrivals;
    }

    public void setLateArrivals(long lateArrivals) {
        this.lateArrivals = lateArrivals;
    }

    public long getNewHires() {
        return newHires;
    }

    public void setNewHires(long newHires) {
        this.newHires = newHires;
    }

    public long getOpenJobs() {
        return openJobs;
    }

    public void setOpenJobs(long openJobs) {
        this.openJobs = openJobs;
    }

    public long getTotalApplicants() {
        return totalApplicants;
    }

    public void setTotalApplicants(long totalApplicants) {
        this.totalApplicants = totalApplicants;
    }

    public long getScheduledInterviews() {
        return scheduledInterviews;
    }

    public void setScheduledInterviews(long scheduledInterviews) {
        this.scheduledInterviews = scheduledInterviews;
    }

    public long getCompletedOnboarding() {
        return completedOnboarding;
    }

    public void setCompletedOnboarding(long completedOnboarding) {
        this.completedOnboarding = completedOnboarding;
    }
}