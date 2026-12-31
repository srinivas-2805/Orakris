package com.orakris.erp.entity;

public enum CertificateStatus {
    ACTIVE("Active"),
    EXPIRED("Expired"),
    REVOKED("Revoked"),
    PENDING_VERIFICATION("Pending Verification"),
    VERIFIED("Verified");

    private final String displayName;

    CertificateStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}