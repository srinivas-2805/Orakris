package com.orakris.erp.dto;

public class HiringDashboardDto {

    private long openJobs;
    private long closedJobs;

    private long totalApplicants;
    private long shortlistedApplicants;
    private long selectedApplicants;
    private long rejectedApplicants;

    private long scheduledInterviews;
    private long completedInterviews;

    private long pendingOffers;
    private long acceptedOffers;

    private long pendingOnboarding;
    private long completedOnboarding;

    public HiringDashboardDto() {
    }

    public long getOpenJobs() {
        return openJobs;
    }

    public void setOpenJobs(long openJobs) {
        this.openJobs = openJobs;
    }

    public long getClosedJobs() {
        return closedJobs;
    }

    public void setClosedJobs(long closedJobs) {
        this.closedJobs = closedJobs;
    }

    public long getTotalApplicants() {
        return totalApplicants;
    }

    public void setTotalApplicants(long totalApplicants) {
        this.totalApplicants = totalApplicants;
    }

    public long getShortlistedApplicants() {
        return shortlistedApplicants;
    }

    public void setShortlistedApplicants(long shortlistedApplicants) {
        this.shortlistedApplicants = shortlistedApplicants;
    }

    public long getSelectedApplicants() {
        return selectedApplicants;
    }

    public void setSelectedApplicants(long selectedApplicants) {
        this.selectedApplicants = selectedApplicants;
    }

    public long getRejectedApplicants() {
        return rejectedApplicants;
    }

    public void setRejectedApplicants(long rejectedApplicants) {
        this.rejectedApplicants = rejectedApplicants;
    }

    public long getScheduledInterviews() {
        return scheduledInterviews;
    }

    public void setScheduledInterviews(long scheduledInterviews) {
        this.scheduledInterviews = scheduledInterviews;
    }

    public long getCompletedInterviews() {
        return completedInterviews;
    }

    public void setCompletedInterviews(long completedInterviews) {
        this.completedInterviews = completedInterviews;
    }

    public long getPendingOffers() {
        return pendingOffers;
    }

    public void setPendingOffers(long pendingOffers) {
        this.pendingOffers = pendingOffers;
    }

    public long getAcceptedOffers() {
        return acceptedOffers;
    }

    public void setAcceptedOffers(long acceptedOffers) {
        this.acceptedOffers = acceptedOffers;
    }

    public long getPendingOnboarding() {
        return pendingOnboarding;
    }

    public void setPendingOnboarding(long pendingOnboarding) {
        this.pendingOnboarding = pendingOnboarding;
    }

    public long getCompletedOnboarding() {
        return completedOnboarding;
    }

    public void setCompletedOnboarding(long completedOnboarding) {
        this.completedOnboarding = completedOnboarding;
    }

}