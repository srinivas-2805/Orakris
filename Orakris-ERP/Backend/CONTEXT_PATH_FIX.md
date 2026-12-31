# 🎯 FIXED: 403 Error Solution - Context Path Issue

## 🚨 **ROOT CAUSE IDENTIFIED**

The application has `server.servlet.context-path=/api` configured, which means all endpoints are prefixed with `/api`.

## ✅ **CORRECT URLs to Use:**

| Endpoint Purpose | ❌ Wrong URL | ✅ Correct URL |
|------------------|--------------|----------------|
| Login | `/auth/signin` | `/api/auth/signin` |
| Apply Leave | `/api/leave/apply` | `/api/api/leave/apply` |
| Debug Users | `/debug/users` | `/api/debug/users` |
| Debug Auth Test | `/debug/test-all-auth` | `/api/debug/test-all-auth` |

## 🧪 **Working Test Commands:**

### 1. Login (Get JWT Token)
```bash
POST http://localhost:8082/api/auth/signin
Content-Type: application/json

{
    "username": "superadmin",
    "password": "password"
}
```

### 2. Test Authentication
```bash
POST http://localhost:8082/api/debug/test-all-auth
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

### 3. Apply for Leave (FINAL SOLUTION)
```bash
POST http://localhost:8082/api/api/leave/apply
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
    "leaveType": "ANNUAL",
    "startDate": "2025-12-25",
    "endDate": "2025-12-27",
    "reason": "Christmas vacation"
}
```

## 🔍 **Why This Happened:**

1. **Context Path**: `server.servlet.context-path=/api` in application.properties
2. **Controller Mapping**: `@RequestMapping("/api/leave")` in LeaveController
3. **Final URL**: `/api` (context) + `/api/leave` (controller) = `/api/api/leave`

## 🚀 **Quick Test (Copy-Paste Ready):**

### PowerShell Commands:
```powershell
# 1. Test debug endpoint (should work)
Invoke-WebRequest -Uri "http://localhost:8082/api/debug/users" -Method GET

# 2. Login (adjust credentials if needed)
Invoke-WebRequest -Uri "http://localhost:8082/api/auth/signin" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"username": "superadmin", "password": "password"}'

# 3. Apply leave (replace YOUR_TOKEN)
Invoke-WebRequest -Uri "http://localhost:8082/api/api/leave/apply" -Method POST -Headers @{"Authorization"="Bearer YOUR_TOKEN"; "Content-Type"="application/json"} -Body '{"leaveType": "ANNUAL", "startDate": "2025-12-25", "endDate": "2025-12-27", "reason": "Test leave"}'
```

## 📋 **Alternative: Remove Context Path (Optional)**

If you want simpler URLs, you can remove the context path by commenting out this line in `application.properties`:

```properties
# server.servlet.context-path=/api
```

Then restart the application and use:
- Login: `POST /auth/signin`
- Apply Leave: `POST /api/leave/apply`

## 🎉 **Expected Result:**

With the correct URL `/api/api/leave/apply`, your leave application should work without 403 errors!

**The 403 error was caused by using the wrong URL!** 🎯