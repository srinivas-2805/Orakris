# 📋 Certificate Management - Complete Testing Guide

## 🎯 Overview
The Certificate Management module has been successfully implemented with comprehensive support for Indian educational and professional certificates.

## 📊 Certificate Types Available

### 🎓 Educational Certificates
- **TENTH_CERTIFICATE** - 10th Standard Certificate
- **TWELFTH_CERTIFICATE** - 12th/Intermediate Certificate
- **DIPLOMA_CERTIFICATE** - Diploma Certificate
- **DEGREE_CERTIFICATE** - Degree Certificate (Bachelor's)
- **POST_GRADUATION_CERTIFICATE** - Master's/Post Graduation
- **PHD_CERTIFICATE** - PhD Certificate

### 💼 Professional Certificates
- **EXPERIENCE_CERTIFICATE** - Experience Certificate
- **RELIEVING_LETTER** - Relieving Letter
- **SALARY_CERTIFICATE** - Salary Certificate
- **TECHNICAL_CERTIFICATION** - Technical Certifications
- **PROFESSIONAL_CERTIFICATION** - Professional Certifications
- **TRAINING_CERTIFICATE** - Training Certificates

### 🆔 Government Documents
- **AADHAAR_CARD** - Aadhaar Card
- **PAN_CARD** - PAN Card
- **PASSPORT** - Passport
- **DRIVING_LICENSE** - Driving License
- **VOTER_ID** - Voter ID Card

### 📄 Other Documents
- **MEDICAL_CERTIFICATE** - Medical Certificate
- **CHARACTER_CERTIFICATE** - Character Certificate
- **CASTE_CERTIFICATE** - Caste Certificate
- **INCOME_CERTIFICATE** - Income Certificate
- **RESIDENCE_CERTIFICATE** - Residence Certificate
- **OTHER** - Other certificates

## 🔐 API Endpoints & Testing

### 1. Employee Self-Service (All Users)

#### Get My Certificates
```bash
GET http://localhost:8082/api/certificate/my-certificates
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get My Educational Certificates
```bash
GET http://localhost:8082/api/certificate/my-certificates/educational
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get My Experience Certificates
```bash
GET http://localhost:8082/api/certificate/my-certificates/experience
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get My Certificate Summary
```bash
GET http://localhost:8082/api/certificate/my-summary
Authorization: Bearer YOUR_JWT_TOKEN
```

### 2. Administrative Functions (Admin/SuperAdmin)

#### Add 10th Certificate
```bash
POST http://localhost:8082/api/certificate/add
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "employeeId": "superadmin",
    "certificateName": "Secondary School Certificate",
    "certificateType": "TENTH_CERTIFICATE",
    "issuingAuthority": "Board of Secondary Education",
    "issueDate": "2010-05-15",
    "remarks": "10th Standard - First Class"
}
```

#### Add 12th/Inter Certificate
```bash
POST http://localhost:8082/api/certificate/add
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "employeeId": "superadmin",
    "certificateName": "Intermediate Certificate",
    "certificateType": "TWELFTH_CERTIFICATE",
    "issuingAuthority": "Board of Intermediate Education",
    "issueDate": "2012-05-15",
    "remarks": "12th Standard - Science Stream"
}
```

#### Add Degree Certificate
```bash
POST http://localhost:8082/api/certificate/add
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "employeeId": "superadmin",
    "certificateName": "Bachelor of Technology",
    "certificateType": "DEGREE_CERTIFICATE",
    "issuingAuthority": "ABC University",
    "issueDate": "2016-06-30",
    "remarks": "B.Tech in Computer Science Engineering"
}
```

#### Add Experience Certificate
```bash
POST http://localhost:8082/api/certificate/add
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "employeeId": "superadmin",
    "certificateName": "Software Developer Experience",
    "certificateType": "EXPERIENCE_CERTIFICATE",
    "issuingAuthority": "XYZ Technologies Pvt Ltd",
    "issueDate": "2020-12-31",
    "remarks": "3 years experience as Software Developer"
}
```

#### Add PAN Card
```bash
POST http://localhost:8082/api/certificate/add
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "employeeId": "superadmin",
    "certificateName": "Permanent Account Number",
    "certificateType": "PAN_CARD",
    "issuingAuthority": "Income Tax Department",
    "issueDate": "2018-01-15",
    "remarks": "PAN verification completed"
}
```

#### Add Aadhaar Card
```bash
POST http://localhost:8082/api/certificate/add
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "employeeId": "superadmin",
    "certificateName": "Aadhaar Card",
    "certificateType": "AADHAAR_CARD",
    "issuingAuthority": "Unique Identification Authority of India",
    "issueDate": "2017-03-20",
    "remarks": "Aadhaar verification completed"
}
```

### 3. Management & Reporting (Admin/SuperAdmin)

#### Get All Certificates
```bash
GET http://localhost:8082/api/certificate/all
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Certificates by Employee
```bash
GET http://localhost:8082/api/certificate/employee/superadmin
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Educational Certificates by Employee
```bash
GET http://localhost:8082/api/certificate/employee/superadmin/educational
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Experience Certificates by Employee
```bash
GET http://localhost:8082/api/certificate/employee/superadmin/experience
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Certificates by Type
```bash
GET http://localhost:8082/api/certificate/type/TENTH_CERTIFICATE
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Certificates by Status
```bash
GET http://localhost:8082/api/certificate/status/ACTIVE
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Expired Certificates
```bash
GET http://localhost:8082/api/certificate/expired
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Certificates Expiring Soon
```bash
GET http://localhost:8082/api/certificate/expiring-soon
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Check Basic Educational Requirements
```bash
GET http://localhost:8082/api/certificate/employee/superadmin/has-basic-education
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Certificate Summary for Employee
```bash
GET http://localhost:8082/api/certificate/employee/superadmin/summary
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

### 4. Certificate Management

#### Update Certificate
```bash
PUT http://localhost:8082/api/certificate/1
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "certificateName": "Updated Certificate Name",
    "certificateType": "TENTH_CERTIFICATE",
    "issuingAuthority": "Updated Authority",
    "issueDate": "2010-05-15",
    "remarks": "Updated remarks"
}
```

#### Delete/Revoke Certificate
```bash
DELETE http://localhost:8082/api/certificate/1
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

## 🎯 Test Scenarios

### Scenario 1: New Employee Onboarding
1. **Add Basic Educational Certificates**:
   - 10th Certificate
   - 12th/Inter Certificate
   - Degree Certificate

2. **Add Government Documents**:
   - PAN Card
   - Aadhaar Card

3. **Add Experience Certificates** (if applicable):
   - Previous company experience certificates

4. **Verify Basic Education Requirements**:
   - Check if employee has mandatory certificates

### Scenario 2: Employee Self-Service
1. **Employee Login** and view own certificates
2. **Check Educational Certificates** only
3. **Check Experience Certificates** only
4. **Get Certificate Summary**

### Scenario 3: HR Management
1. **View All Certificates** in the system
2. **Filter by Certificate Type** (e.g., all 10th certificates)
3. **Check Expiring Certificates** for renewal alerts
4. **Generate Employee Reports** with certificate summary

### Scenario 4: Certificate Lifecycle
1. **Add Certificate** with expiry date
2. **Update Certificate** information
3. **Monitor Expiry** through alerts
4. **Revoke Certificate** when needed

## ✅ Expected Responses

### Successful Certificate Addition
```json
{
    "id": 1,
    "employeeId": "superadmin",
    "certificateName": "Secondary School Certificate",
    "certificateType": "TENTH_CERTIFICATE",
    "issuingAuthority": "Board of Secondary Education",
    "issueDate": "2010-05-15",
    "expiryDate": null,
    "status": "ACTIVE",
    "createdDate": "2024-01-15T10:30:00",
    "addedBy": "superadmin",
    "remarks": "10th Standard - First Class"
}
```

### Certificate Summary Response
```text
Educational Certificates: 3
Experience Certificates: 1
Total Certificates: 6
```

### Basic Education Check Response
```json
true
```

## 🔍 Key Features Implemented

### ✅ **Comprehensive Certificate Types**
- Indian education system support (10th, 12th, Diploma, Degree)
- Professional certificates and experience letters
- Government document management

### ✅ **Smart Categorization**
- Automatic grouping of educational vs experience certificates
- Easy filtering and searching capabilities

### ✅ **Expiry Management**
- Track certificate expiry dates
- Get alerts for expiring certificates
- Automatic expired certificate identification

### ✅ **Role-Based Access**
- Employees can view their own certificates
- Admin/SuperAdmin can manage all certificates
- Secure certificate operations

### ✅ **Validation & Business Logic**
- Check basic educational requirements
- Certificate summary generation
- Data integrity validation

## 🚀 Next Steps

1. **File Upload Integration**: Add actual document file storage
2. **Email Alerts**: Automated expiry notifications
3. **Bulk Upload**: CSV/Excel import for multiple certificates
4. **Certificate Templates**: Standardized certificate formats
5. **Digital Verification**: QR codes or digital signatures

## 📊 System Impact

- **New Tables**: employee_certificates
- **New Entities**: Certificate, CertificateType, CertificateStatus
- **New Repository**: CertificateRepository with advanced queries
- **New Service**: CertificateService with business logic
- **New Controller**: CertificateController with REST APIs
- **New DTO**: CertificateDto for data transfer

**The certificate management module is fully operational and ready for production use!**