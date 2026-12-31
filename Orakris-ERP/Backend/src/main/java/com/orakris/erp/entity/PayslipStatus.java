package com.orakris.erp.entity;

public enum PayslipStatus {
    GENERATED("Generated"),
    SENT("Sent to Employee"),
    ACKNOWLEDGED("Acknowledged by Employee"),
    DISPUTED("Disputed"),
    FINALIZED("Finalized");

    private final String displayName;

    PayslipStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}