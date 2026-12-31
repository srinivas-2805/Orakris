package com.orakris.erp.entity;

public enum TicketCategory {
    IT_SUPPORT("IT Support"),
    HR_QUERY("HR Query"),
    FACILITY("Facility"),
    PAYROLL("Payroll"),
    LEAVE("Leave"),
    ADMINISTRATIVE("Administrative"),
    TECHNICAL("Technical"),
    GENERAL("General"),
    COMPLAINT("Complaint"),
    REQUEST("Request");

    private final String displayName;

    TicketCategory(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}