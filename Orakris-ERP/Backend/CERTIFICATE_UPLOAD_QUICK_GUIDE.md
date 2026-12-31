# Certificate Upload - Quick Reference Guide

## 🚀 Quick Start in Postman

### Step 1: Login
```
POST http://localhost:8082/api/auth/login
Content-Type: application/json

{
  "username": "your_username",
  "password": "your_password"
}
```
→ Copy the `token` from response

---

### Step 2: Upload Certificate with File

```
POST http://localhost:8082/api/certificate/upload
Authorization: Bearer <paste_token_here>
```

**Body:** Select `form-data` and add:

| Key | Type | Value |
|-----|------|-------|
| certificateName | Text | Your certificate name |
| certificateType | Text | EDUCATIONAL / PROFESSIONAL / TRAINING / EXPERIENCE / OTHER |
| issuingAuthority | Text | Organization name (optional) |
| issueDate | Text | YYYY-MM-DD format (optional) |
| expiryDate | Text | YYYY-MM-DD format (optional) |
| file | **File** | Click "Select Files" → Choose your PDF/image |
| remarks | Text | Any notes (optional) |

**✅ Required fields:** Only `certificateName` and `certificateType`

---

## 📋 Certificate Types

| Type | Use For |
|------|---------|
| `EDUCATIONAL` | Degrees, diplomas, school certificates |
| `PROFESSIONAL` | AWS, Azure, PMP, CKA, etc. |
| `TRAINING` | Training completion certificates |
| `EXPERIENCE` | Experience letters, relieving letters |
| `OTHER` | Any other certificates |

---

## 🔍 View Your Certificates

```
GET http://localhost:8082/api/certificate/my-certificates
Authorization: Bearer <your_token>
```

---

## 💾 Download Certificate

```
GET http://localhost:8082/api/certificate/download/{certificate_id}
Authorization: Bearer <your_token>
```

---

## ⚠️ Common Mistakes

❌ **Using raw JSON instead of form-data**
- Solution: Select Body → form-data (NOT raw)

❌ **Setting file field as Text instead of File**
- Solution: Change dropdown from Text to File for the `file` key

❌ **Manually setting Content-Type header**
- Solution: Let Postman auto-set it for multipart/form-data

❌ **Wrong date format**
- Solution: Use YYYY-MM-DD (e.g., 2024-10-01)

❌ **Forgetting Authorization header**
- Solution: Add `Authorization: Bearer <token>`

---

## 📝 Example Values

### For Educational Certificate:
```
certificateName: Bachelor of Technology
certificateType: EDUCATIONAL
issuingAuthority: XYZ University
issueDate: 2020-06-15
file: [Select degree_certificate.pdf]
```

### For Professional Certification:
```
certificateName: AWS Solutions Architect Associate
certificateType: PROFESSIONAL
issuingAuthority: Amazon Web Services
issueDate: 2024-03-20
expiryDate: 2027-03-20
file: [Select aws_certificate.pdf]
```

### For Experience Letter:
```
certificateName: Experience Letter - Software Engineer
certificateType: EXPERIENCE
issuingAuthority: Previous Company Pvt Ltd
issueDate: 2023-12-31
file: [Select experience_letter.pdf]
remarks: 2 years experience
```

---

## 🎯 Key Points

✅ Employee ID is **automatically** taken from your login
✅ File size limit: **10MB**
✅ Supported formats: PDF, JPG, PNG, etc.
✅ Files are stored securely on the server
✅ You can upload multiple certificates (call the API multiple times)
✅ You can only view/download **your own** certificates
✅ Admins can view/download **all** certificates

---

## 🔧 Troubleshooting

**Problem:** Getting 403 Forbidden
- **Check:** Are you logged in with correct user credentials?
- **Check:** Does your user have USER/ADMIN/SUPERADMIN role?

**Problem:** File not uploading
- **Check:** Is the field type set to "File" (not "Text")?
- **Check:** Is file size under 10MB?

**Problem:** "Content type not supported"
- **Check:** Are you using form-data (not raw JSON)?
- **Check:** Did you remove manual Content-Type header?

**Problem:** Certificate list is empty
- **Check:** Did the upload succeed (200 OK)?
- **Check:** Are you using correct GET endpoint?

---

## 📞 Need Help?

Contact system administrator or check the full documentation in `CERTIFICATE_UPLOAD_API.md`
