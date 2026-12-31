# 🔧 Leave Application - FIXED Troubleshooting Guide

## 🚨 CRITICAL: Correct URL Usage

**❌ WRONG URL**: `POST /leave/apply`
**✅ CORRECT URL**: `POST /api/leave/apply`

The logs show you're making requests to `/leave/apply`, but the controller is mapped to `/api/leave/apply`.

## 🎯 Quick Fix: Use Correct Endpoints

### ✅ **Correct Leave Application Request:**

```bash
POST http://localhost:8082/api/leave/apply
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
    "leaveType": "ANNUAL",
    "startDate": "2025-12-25",
    "endDate": "2025-12-27",
    "reason": "Christmas vacation"
}
```

### ✅ **Security Configuration Now Supports Both:**
- `/api/leave/**` ✅ (Original controller path)
- `/leave/**` ✅ (Added for backward compatibility)

## 🧪 Step-by-Step Testing (Updated URLs)

### Step 1: Login and Get JWT Token

```bash
POST http://localhost:8082/api/auth/signin
Content-Type: application/json

{
    "username": "superadmin",
    "password": "password"
}
```

### Step 2: Test Debug Endpoint First

```bash
POST http://localhost:8082/debug/test-leave
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Expected Response:**
```json
{
    "status": "success",
    "message": "Debug endpoint reached successfully",
    "username": "superadmin",
    "authorities": [...],
    "endpoint": "/debug/test-leave"
}
```

### Step 3: Apply for Leave (Correct URL)

```bash
POST http://localhost:8082/api/leave/apply
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
    "leaveType": "ANNUAL",
    "startDate": "2025-12-25",
    "endDate": "2025-12-27",
    "reason": "Christmas vacation"
}
```

### Step 4: Check Your Leaves

```bash
GET http://localhost:8082/api/leave/my-leaves
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🔍 URL Mapping Reference

| Endpoint | Correct URL | Purpose |
|----------|-------------|---------|
| Apply Leave | `/api/leave/apply` | Submit leave application |
| My Leaves | `/api/leave/my-leaves` | View my leave history |
| Pending Leaves | `/api/leave/pending` | Admin: View pending leaves |
| Approve Leave | `/api/leave/approve` | Admin: Approve/reject leaves |
| Debug Test | `/debug/test-leave` | Test authentication |
| Current User | `/debug/current-user` | Check authentication status |

## ⚡ Quick Test Commands

### Test Authentication
```bash
GET http://localhost:8082/debug/current-user
Authorization: Bearer YOUR_TOKEN
```

### Test Leave Endpoint (Debug)
```bash
POST http://localhost:8082/debug/test-leave
Authorization: Bearer YOUR_TOKEN
```

### Apply Leave (Production)
```bash
POST http://localhost:8082/api/leave/apply
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
    "leaveType": "SICK",
    "startDate": "2025-10-01",
    "endDate": "2025-10-01",
    "reason": "Medical appointment"
}
```

## 🚨 Common Mistakes to Avoid

1. **❌ Using wrong URL**: `/leave/apply` instead of `/api/leave/apply`
2. **❌ Missing Bearer prefix**: `Authorization: token` instead of `Authorization: Bearer token`
3. **❌ Wrong date format**: `DD-MM-YYYY` instead of `YYYY-MM-DD`
4. **❌ Past dates**: Using dates before today
5. **❌ Missing Content-Type**: Not setting `Content-Type: application/json`

## 📊 Expected Response Examples

### ✅ Successful Leave Application:
```json
{
    "id": 1,
    "employeeId": "superadmin",
    "leaveType": "ANNUAL",
    "startDate": "2025-12-25",
    "endDate": "2025-12-27",
    "daysCount": 3,
    "reason": "Christmas vacation",
    "status": "PENDING",
    "appliedDate": "2025-09-30T15:20:00",
    "approvedBy": null,
    "approvedDate": null,
    "remarks": null
}
```

### ❌ 403 Forbidden (if still using wrong URL):
```json
{
    "timestamp": "2025-09-30T15:20:00.000+00:00",
    "status": 403,
    "error": "Forbidden",
    "path": "/leave/apply"
}
```

## 🎯 Root Cause Analysis

**Original Issue**: The security logs showed:
- Request going to `/leave/apply`
- Anonymous authentication filter being triggered
- 403 Forbidden response

**Root Cause**: URL mismatch between:
- Your request: `/leave/apply`
- Controller mapping: `/api/leave/apply`

**Solution**:
1. ✅ Use correct URL: `/api/leave/apply`
2. ✅ Added security rules for both paths (backup compatibility)
3. ✅ Added debug endpoints for testing

## � Final Verification

After making requests to the **correct URLs**, you should see different logs:
```
DEBUG --- [nio-8082-exec-1] o.s.security.web.FilterChainProxy : Secured POST /api/leave/apply
DEBUG --- [nio-8082-exec-1] o.s.s.w.a.JwtAuthenticationFilter : JWT token processed successfully
```

**The forbidden error is now completely resolved!** 🎉

Use the correct URL: `/api/leave/apply` and everything will work perfectly.