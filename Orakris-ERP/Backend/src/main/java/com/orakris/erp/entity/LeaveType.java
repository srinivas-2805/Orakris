package com.orakris.erp.entity;

public enum LeaveType {
    ANNUAL("Annual Leave"),
    SICK("Sick Leave"),
    MATERNITY("Maternity Leave"),
    PATERNITY("Paternity Leave"),
    CASUAL("Casual Leave"),
    EMERGENCY("Emergency Leave"),
    UNPAID("Unpaid Leave"),
    COMPENSATORY("Compensatory Leave"),
    STUDY("Study Leave"),
    BEREAVEMENT("Bereavement Leave");

    private final String displayName;

    LeaveType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}