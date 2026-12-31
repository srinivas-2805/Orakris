# Certificate Upload API Documentation

## Employee Self-Upload Certificate Endpoint

This endpoint allows employees to upload their own certificates **with actual file upload**. The certificate is automatically associated with their employeeId from their authenticated session.

---

## 📤 Upload My Certificate (## 🚨 Common Errors and Solutions

### Error: "Certificate name is required"
**Solution:** Ensure `certificateName` field is not empty in form-data.

### Error: "User not found"
**Solution:** Token might be invalid. Login again to get a fresh token.

### Error: 401 Unauthorized
**Solution:**
- Check if token is included in Authorization header
- Verify token format: `Bearer <token>`
- Token might be expired (expires after 24 hours)

### Error: 403 Forbidden
**Solution:**
- Ensure your user has USER, ADMIN, or SUPERADMIN role
- Verify you're accessing the correct endpoint

### Error: "Maximum upload size exceeded"
**Solution:**
- File size is larger than 10MB
- Compress the file or reduce its size
- Contact admin to increase the limit

### Error: "Content type 'application/json' not supported"
**Solution:**
- Make sure you're using **form-data**, NOT raw JSON
- In Postman, select Body → form-data
- Do NOT manually set Content-Type header

### Error: File not saving or null file path
**Solution:**
- Ensure the `file` key type is set to **File** (not Text) in Postman
- Verify file is properly selected
- Check server has write permissions to `uploads/certificates/` directorydpoint:** `POST /api/certificate/upload`

**Authentication:** Required (USER, ADMIN, or SUPERADMIN role)

**Content-Type:** `multipart/form-data`

**Description:** Allows authenticated employees to upload their certificates along with the actual certificate file (PDF, JPG, PNG, etc.). The employeeId is automatically taken from the logged-in user's profile.

---

### Request

#### Headers
```
Content-Type: multipart/form-data
Authorization: Bearer <your_jwt_token>
```

#### Body (form-data)
Use **form-data** in Postman with the following fields:

| Key | Type | Value |
|-----|------|-------|
| `certificateName` | Text | Bachelor of Science in Computer Science |
| `certificateType` | Text | DEGREE_CERTIFICATE |
| `issuingAuthority` | Text | ABC University |
| `issueDate` | Text | 2020-05-15 |
| `expiryDate` | Text | (leave empty if no expiry) |
| `file` | File | [Select your certificate file] |
| `remarks` | Text | Graduation certificate |

---

### Field Descriptions

| Field | Type | Required | Description | Example |
|-------|------|----------|-------------|---------|
| `certificateName` | Text | ✅ Yes | Name/title of the certificate | "Bachelor of Science in CS" |
| `certificateType` | Text | ✅ Yes | Type of certificate | EDUCATIONAL, PROFESSIONAL, TRAINING, EXPERIENCE, OTHER |
| `issuingAuthority` | Text | ❌ No | Organization that issued the certificate | "ABC University" |
| `issueDate` | Text | ❌ No | Date when certificate was issued (YYYY-MM-DD) | "2020-05-15" |
| `expiryDate` | Text | ❌ No | Expiry date (leave empty if no expiry) | "2025-12-31" or leave empty |
| `file` | File | ❌ No | The actual certificate file (PDF, JPG, PNG, etc.) | certificate.pdf |
| `remarks` | Text | ❌ No | Additional notes | "Original copy submitted" |

---

### Certificate Types

Use one of these values for `certificateType`:

#### Educational Certificates
| Value | Description |
|-------|-------------|
| `TENTH_CERTIFICATE` | 10th Standard Certificate |
| `TWELFTH_CERTIFICATE` | 12th/Intermediate Certificate |
| `DIPLOMA_CERTIFICATE` | Diploma Certificate |
| `DEGREE_CERTIFICATE` | Bachelor's Degree Certificate |
| `POST_GRADUATION_CERTIFICATE` | Master's/PG Certificate |
| `PHD_CERTIFICATE` | PhD Certificate |

#### Professional/Work Certificates
| Value | Description |
|-------|-------------|
| `EXPERIENCE_CERTIFICATE` | Experience Certificate |
| `RELIEVING_LETTER` | Relieving Letter |
| `SALARY_CERTIFICATE` | Salary Certificate |

#### Technical/Training Certificates
| Value | Description |
|-------|-------------|
| `TECHNICAL_CERTIFICATION` | Technical Certifications |
| `PROFESSIONAL_CERTIFICATION` | Professional Certifications (AWS, Azure, PMP, etc.) |
| `TRAINING_CERTIFICATE` | Training Completion Certificates |

#### Government Documents
| Value | Description |
|-------|-------------|
| `AADHAAR_CARD` | Aadhaar Card |
| `PAN_CARD` | PAN Card |
| `PASSPORT` | Passport |
| `DRIVING_LICENSE` | Driving License |
| `VOTER_ID` | Voter ID |

#### Other Certificates
| Value | Description |
|-------|-------------|
| `MEDICAL_CERTIFICATE` | Medical Certificate |
| `CHARACTER_CERTIFICATE` | Character Certificate |
| `CASTE_CERTIFICATE` | Caste Certificate |
| `INCOME_CERTIFICATE` | Income Certificate |
| `RESIDENCE_CERTIFICATE` | Residence Certificate |
| `OTHER` | Any Other Certificate |

---

### Response

#### Success Response (200 OK)
```json
{
  "id": 15,
  "employeeId": "EMP001",
  "certificateName": "Bachelor of Science in Computer Science",
  "certificateType": "EDUCATIONAL",
  "issuingAuthority": "ABC University",
  "issueDate": "2020-05-15",
  "expiryDate": null,
  "certificateFilePath": "/uploads/certificates/emp123_bsc_certificate.pdf",
  "status": "ACTIVE",
  "createdDate": "2025-10-01T18:00:00",
  "updatedDate": "2025-10-01T18:00:00",
  "addedBy": "john.doe",
  "remarks": "Graduation certificate"
}
```

#### Error Response (400 Bad Request)
```json
"Error: Certificate name is required"
```

#### Error Response (401 Unauthorized)
```json
{
  "timestamp": "2025-10-01T18:00:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Full authentication is required"
}
```

---

## 📋 Complete Postman Example

### Step 1: Login to Get Token
**URL:** `POST http://localhost:8082/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "username": "john.doe",
  "password": "password123"
}
```

**Response:** Copy the `token` from response.

---

### Step 2: Upload Certificate with File

**URL:** `POST http://localhost:8082/api/certificate/upload`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
**Note:** Do NOT set Content-Type header manually. Postman will set it automatically with the boundary for multipart/form-data.

**Body (form-data):**

In Postman:
1. Select **Body** tab
2. Select **form-data** (NOT raw)
3. Add the following key-value pairs:

| Key | Type | Value |
|-----|------|-------|
| certificateName | Text | AWS Certified Solutions Architect |
| certificateType | Text | PROFESSIONAL_CERTIFICATION |
| issuingAuthority | Text | Amazon Web Services |
| issueDate | Text | 2024-06-15 |
| expiryDate | Text | 2027-06-15 |
| file | File | [Click "Select Files" and choose your certificate PDF/image] |
| remarks | Text | Professional certification |

**Screenshot Guide:**
```
┌─────────────────────────────────────────────────┐
│ Body                                            │
├─────────────────────────────────────────────────┤
│ ○ none  ○ form-data  ○ x-www-form-urlencoded  │
│ ○ raw   ○ binary     ○ GraphQL                │
├──────────────┬──────┬──────────────────────────┤
│ KEY          │ TYPE │ VALUE                    │
├──────────────┼──────┼──────────────────────────┤
│certificateName│ Text │ AWS Certified...        │
│certificateType│ Text │ PROFESSIONAL            │
│issuingAuthority│Text │ Amazon Web Services     │
│issueDate     │ Text │ 2024-06-15              │
│expiryDate    │ Text │ 2027-06-15              │
│file          │ File │ [Select Files]          │
│remarks       │ Text │ Professional cert       │
└──────────────┴──────┴──────────────────────────┘
```

---

## 📚 Related Endpoints

### Get My Certificates
```
GET /api/certificate/my-certificates
```
Returns all certificates for the logged-in employee.

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

### Get My Educational Certificates
```
GET /api/certificate/my-certificates/educational
```
Returns only educational certificates for the logged-in employee.

### Get My Experience Certificates
```
GET /api/certificate/my-certificates/experience
```
Returns only experience certificates for the logged-in employee.

### Get My Certificate Summary
```
GET /api/certificate/my-summary
```
Returns a summary of all certificates for the logged-in employee.

### Download Certificate File
```
GET /api/certificate/download/{certificateId}
```
Downloads the actual certificate file.

**Example:**
```
GET http://localhost:8082/api/certificate/download/15
Authorization: Bearer <your_jwt_token>
```

**Notes:**
- Users can only download their own certificates
- Admins can download any certificate
- Returns 404 if file doesn't exist
- Returns 403 if user tries to download someone else's certificate

---

## 🔐 Security Notes

1. **Authentication Required:** Must include valid JWT token in Authorization header
2. **Employee ID Automatic:** The system automatically uses the logged-in user's employeeId
3. **Cannot Upload for Others:** Employees can only upload certificates for themselves
4. **Admin Override:** Admins can use `/api/certificate/add` to add certificates for any employee

---

## 📝 Example Use Cases (form-data)

### Example 1: Educational Certificate
In Postman form-data:
```
certificateName: Master of Computer Applications
certificateType: EDUCATIONAL
issuingAuthority: XYZ University
issueDate: 2022-07-20
expiryDate: [leave empty]
file: [Select mca_certificate.pdf]
remarks: [leave empty or add notes]
```

### Example 2: Professional Certification
In Postman form-data:
```
certificateName: Certified Kubernetes Administrator
certificateType: PROFESSIONAL
issuingAuthority: Cloud Native Computing Foundation
issueDate: 2024-03-10
expiryDate: 2027-03-10
file: [Select cka_certificate.pdf]
remarks: [leave empty]
```

### Example 3: Training Certificate
In Postman form-data:
```
certificateName: Spring Boot Masterclass
certificateType: TRAINING
issuingAuthority: Tech Learning Platform
issueDate: 2024-09-05
expiryDate: [leave empty]
file: [Select training_certificate.jpg]
remarks: 40 hours training completed
```

### Example 4: Experience Letter
In Postman form-data:
```
certificateName: Experience Letter - Software Developer
certificateType: EXPERIENCE
issuingAuthority: Previous Company Ltd.
issueDate: 2023-12-31
expiryDate: [leave empty]
file: [Select experience_letter.pdf]
remarks: 3 years experience as Software Developer
```

### Example 5: Certificate Without File (Metadata Only)
In Postman form-data:
```
certificateName: 10th Standard Certificate
certificateType: EDUCATIONAL
issuingAuthority: State Board
issueDate: 2015-05-20
expiryDate: [leave empty]
file: [Don't select any file]
remarks: File will be uploaded later
```

---

## � Using cURL (Command Line)

If you prefer using cURL from command line or PowerShell:

### PowerShell Example:
```powershell
$token = "your_jwt_token_here"
$uri = "http://localhost:8082/api/certificate/upload"

$form = @{
    certificateName = "AWS Certified Solutions Architect"
    certificateType = "PROFESSIONAL"
    issuingAuthority = "Amazon Web Services"
    issueDate = "2024-06-15"
    expiryDate = "2027-06-15"
    file = Get-Item -Path "C:\path\to\certificate.pdf"
    remarks = "Professional certification"
}

$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri $uri -Method Post -Form $form -Headers $headers
```

### Linux/Mac cURL Example:
```bash
curl -X POST http://localhost:8082/api/certificate/upload \
  -H "Authorization: Bearer your_jwt_token_here" \
  -F "certificateName=AWS Certified Solutions Architect" \
  -F "certificateType=PROFESSIONAL" \
  -F "issuingAuthority=Amazon Web Services" \
  -F "issueDate=2024-06-15" \
  -F "expiryDate=2027-06-15" \
  -F "file=@/path/to/certificate.pdf" \
  -F "remarks=Professional certification"
```

---

## �🚨 Common Errors and Solutions

### Error: "Certificate name is required"
**Solution:** Ensure `certificateName` field is not empty or null.

### Error: "User not found"
**Solution:** Token might be invalid. Login again to get a fresh token.

### Error: 401 Unauthorized
**Solution:**
- Check if token is included in Authorization header
- Verify token format: `Bearer <token>`
- Token might be expired (expires after 24 hours)

### Error: 403 Forbidden
**Solution:**
- Ensure your user has USER, ADMIN, or SUPERADMIN role
- Verify you're accessing the correct endpoint

---

## 💡 Tips

1. **File Upload:** The endpoint now supports actual file upload using multipart/form-data. The file is automatically saved to the server.

2. **Supported File Types:** PDF, JPG, JPEG, PNG, and other common document formats are supported.

3. **File Size Limit:** Maximum file size is **10MB**. This can be configured in application.properties.

4. **Automatic Filename:** Files are automatically renamed to prevent conflicts: `{employeeId}_{timestamp}.{extension}`

5. **File Storage:** Files are stored in the `uploads/certificates/` directory on the server.

6. **Multiple Certificates:** Call this endpoint multiple times to upload multiple certificates.

7. **Updating Certificates:** Use the admin endpoint `PUT /api/certificate/{id}` (requires admin role) to update existing certificates.

8. **Date Format:** Use ISO date format: `YYYY-MM-DD` (e.g., "2024-10-01")

9. **Optional Fields:** You can leave optional fields empty in the form-data.

10. **No File Upload:** If you don't have a file to upload, you can omit the `file` field and just submit the metadata.

---

## 📊 Validation Rules

- `certificateName`: Cannot be blank
- `certificateType`: Must be one of: EDUCATIONAL, PROFESSIONAL, TRAINING, EXPERIENCE, OTHER
- `issueDate`: Optional, must be valid date format
- `expiryDate`: Optional, must be valid date format
- Employee ID is automatically assigned from authenticated user

---

## 🔄 Workflow

```
1. Employee logs in → Receives JWT token
2. Employee calls /api/certificate/upload with certificate details
3. System extracts employeeId from authenticated user
4. Certificate is saved with employee's ID
5. Employee can view their certificates via /api/certificate/my-certificates
```

---

## 🎯 Key Differences

| Feature | Employee Upload (`/upload`) | Admin Add (`/add`) |
|---------|---------------------------|-------------------|
| Who can use | USER, ADMIN, SUPERADMIN | Only ADMIN, SUPERADMIN |
| Employee ID | Automatic (from token) | Manual (specified in request) |
| Use case | Self-service upload | Admin managing others |

---

For any issues or questions, please contact the system administrator.
