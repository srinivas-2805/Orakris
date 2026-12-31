package com.orakris.erp.entity;

public enum CertificateType {
    // Educational Certificates
    TENTH_CERTIFICATE("10th Certificate"),
    TWELFTH_CERTIFICATE("12th/Intermediate Certificate"),
    DIPLOMA_CERTIFICATE("Diploma Certificate"),
    DEGREE_CERTIFICATE("Degree Certificate"),
    POST_GRADUATION_CERTIFICATE("Post Graduation Certificate"),
    PHD_CERTIFICATE("PhD Certificate"),

    // Professional Certificates
    EXPERIENCE_CERTIFICATE("Experience Certificate"),
    RELIEVING_LETTER("Relieving Letter"),
    SALARY_CERTIFICATE("Salary Certificate"),

    // Technical Certificates
    TECHNICAL_CERTIFICATION("Technical Certification"),
    PROFESSIONAL_CERTIFICATION("Professional Certification"),
    TRAINING_CERTIFICATE("Training Certificate"),

    // Government Certificates
    AADHAAR_CARD("Aadhaar Card"),
    PAN_CARD("PAN Card"),
    PASSPORT("Passport"),
    DRIVING_LICENSE("Driving License"),
    VOTER_ID("Voter ID"),

    // Other Documents
    MEDICAL_CERTIFICATE("Medical Certificate"),
    CHARACTER_CERTIFICATE("Character Certificate"),
    CASTE_CERTIFICATE("Caste Certificate"),
    INCOME_CERTIFICATE("Income Certificate"),
    RESIDENCE_CERTIFICATE("Residence Certificate"),
    OTHER("Other");

    private final String displayName;

    CertificateType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}