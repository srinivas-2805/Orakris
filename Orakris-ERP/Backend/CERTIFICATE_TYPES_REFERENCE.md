# Certificate Types - Quick Reference

## ✅ Valid Certificate Type Values

When uploading a certificate, use **EXACTLY** one of these values for the `certificateType` field:

---

## 📚 Educational Certificates

```
TENTH_CERTIFICATE
TWELFTH_CERTIFICATE
DIPLOMA_CERTIFICATE
DEGREE_CERTIFICATE
POST_GRADUATION_CERTIFICATE
PHD_CERTIFICATE
```

**Examples:**
- 10th Standard → `TENTH_CERTIFICATE`
- 12th/Intermediate → `TWELFTH_CERTIFICATE`
- Bachelor's Degree → `DEGREE_CERTIFICATE`
- Master's Degree → `POST_GRADUATION_CERTIFICATE`

---

## 💼 Professional/Work Certificates

```
EXPERIENCE_CERTIFICATE
RELIEVING_LETTER
SALARY_CERTIFICATE
```

**Examples:**
- Experience Letter → `EXPERIENCE_CERTIFICATE`
- Relieving Letter → `RELIEVING_LETTER`
- Salary Slip → `SALARY_CERTIFICATE`

---

## 🎓 Technical/Training Certificates

```
TECHNICAL_CERTIFICATION
PROFESSIONAL_CERTIFICATION
TRAINING_CERTIFICATE
```

**Examples:**
- AWS Certified → `PROFESSIONAL_CERTIFICATION`
- Azure Certified → `PROFESSIONAL_CERTIFICATION`
- Java Training → `TRAINING_CERTIFICATE`
- Coding Bootcamp → `TECHNICAL_CERTIFICATION`

---

## 🪪 Government Documents

```
AADHAAR_CARD
PAN_CARD
PASSPORT
DRIVING_LICENSE
VOTER_ID
```

**Examples:**
- Aadhaar → `AADHAAR_CARD`
- PAN → `PAN_CARD`
- Passport → `PASSPORT`

---

## 📋 Other Certificates

```
MEDICAL_CERTIFICATE
CHARACTER_CERTIFICATE
CASTE_CERTIFICATE
INCOME_CERTIFICATE
RESIDENCE_CERTIFICATE
OTHER
```

**Examples:**
- Medical Fitness → `MEDICAL_CERTIFICATE`
- Character Reference → `CHARACTER_CERTIFICATE`
- Any Other → `OTHER`

---

## 📝 Postman Examples

### Example 1: Bachelor's Degree
```
certificateName: Bachelor of Technology in Computer Science
certificateType: DEGREE_CERTIFICATE
issuingAuthority: XYZ University
issueDate: 2020-06-15
```

### Example 2: AWS Certification
```
certificateName: AWS Solutions Architect Associate
certificateType: PROFESSIONAL_CERTIFICATION
issuingAuthority: Amazon Web Services
issueDate: 2024-03-20
expiryDate: 2027-03-20
```

### Example 3: Experience Letter
```
certificateName: Experience Letter - Software Engineer
certificateType: EXPERIENCE_CERTIFICATE
issuingAuthority: Previous Company Pvt Ltd
issueDate: 2023-12-31
```

### Example 4: 10th Certificate
```
certificateName: 10th Standard Certificate
certificateType: TENTH_CERTIFICATE
issuingAuthority: State Board
issueDate: 2015-05-20
```

### Example 5: PAN Card
```
certificateName: Permanent Account Number
certificateType: PAN_CARD
issuingAuthority: Income Tax Department
issueDate: 2018-01-15
```

### Example 6: Training Certificate
```
certificateName: Spring Boot Masterclass
certificateType: TRAINING_CERTIFICATE
issuingAuthority: Udemy
issueDate: 2024-09-05
```

---

## ⚠️ Common Mistakes

❌ **WRONG**: `EDUCATIONAL` (doesn't exist)
✅ **CORRECT**: `DEGREE_CERTIFICATE` or `TENTH_CERTIFICATE`

❌ **WRONG**: `PROFESSIONAL` (doesn't exist)
✅ **CORRECT**: `PROFESSIONAL_CERTIFICATION`

❌ **WRONG**: `TRAINING` (doesn't exist)
✅ **CORRECT**: `TRAINING_CERTIFICATE`

❌ **WRONG**: `EXPERIENCE` (doesn't exist)
✅ **CORRECT**: `EXPERIENCE_CERTIFICATE`

❌ **WRONG**: `degree_certificate` (lowercase, but now works!)
✅ **CORRECT**: `DEGREE_CERTIFICATE` or `degree_certificate` (case-insensitive)

---

## 💡 Tips

1. **Case-Insensitive**: You can use `DEGREE_CERTIFICATE`, `degree_certificate`, or `Degree_Certificate`
2. **Spaces Handled**: `DEGREE CERTIFICATE` will be converted to `DEGREE_CERTIFICATE`
3. **Underscores Required**: Use underscores, not spaces or hyphens

---

## 🎯 Quick Selection Guide

**If you're uploading:**
- School certificate → `TENTH_CERTIFICATE` or `TWELFTH_CERTIFICATE`
- College degree → `DEGREE_CERTIFICATE` or `DIPLOMA_CERTIFICATE`
- Master's degree → `POST_GRADUATION_CERTIFICATE`
- PhD → `PHD_CERTIFICATE`
- Work experience → `EXPERIENCE_CERTIFICATE` or `RELIEVING_LETTER`
- AWS/Azure cert → `PROFESSIONAL_CERTIFICATION`
- Training course → `TRAINING_CERTIFICATE`
- Government ID → `AADHAAR_CARD`, `PAN_CARD`, `PASSPORT`, etc.
- Other documents → `OTHER`

---

## 📞 Need Help?

If your certificate doesn't fit any category, use `OTHER` and describe it in the `certificateName` field.

For detailed API documentation, see `CERTIFICATE_UPLOAD_API.md`
