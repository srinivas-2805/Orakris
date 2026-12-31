# ERP System - Testing Guide & API Documentation

## 🚀 System Status: **RUNNING SUCCESSFULLY**

**Base URL**: `http://localhost:8082/api`

## 📋 Quick Test Guide

### 1. Authentication Tests

#### Login as Super Admin
```bash
POST http://localhost:8082/api/auth/signin
Content-Type: application/json

{
    "username": "superadmin",
    "password": "password"
}
```

**Expected Response**:
```json
{
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "type": "Bearer",
    "username": "superadmin",
    "roles": ["ROLE_SUPERADMIN"]
}
```

#### Create New User (Admin/SuperAdmin Only)
```bash
POST http://localhost:8082/api/auth/signup
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
    "username": "john.doe",
    "password": "password123",
    "email": "john.doe@company.com",
    "role": "USER",
    "employeeId": "EMP001",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "1234567890",
    "jobTitle": "Software Developer",
    "department": "IT",
    "hireDate": "2024-01-15"
}
```

### 2. Leave Management Tests

#### Apply for Leave
```bash
POST http://localhost:8082/api/leave/apply
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
    "leaveType": "ANNUAL",
    "startDate": "2024-12-25",
    "endDate": "2024-12-27",
    "reason": "Christmas vacation"
}
```

#### Get My Leaves
```bash
GET http://localhost:8082/api/leave/my-leaves
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Pending Leaves (Admin Only)
```bash
GET http://localhost:8082/api/leave/pending
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Approve/Reject Leave (Admin Only)
```bash
PUT http://localhost:8082/api/leave/approve
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "leaveId": 1,
    "status": "APPROVED",
    "remarks": "Approved for Christmas vacation"
}
```

### 3. User Management Tests (Admin Only)

#### Get All Users
```bash
GET http://localhost:8082/api/admin/users
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get User by ID
```bash
GET http://localhost:8082/api/admin/users/1
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Update User
```bash
PUT http://localhost:8082/api/admin/users/1
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "firstName": "John Updated",
    "lastName": "Doe",
    "email": "john.updated@company.com",
    "phoneNumber": "9876543210",
    "jobTitle": "Senior Software Developer"
}
```

### 4. Certificate Management Tests

#### Add Certificate (Admin/SuperAdmin Only)
```bash
POST http://localhost:8082/api/certificate/add
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
Content-Type: application/json

{
    "employeeId": "EMP001",
    "certificateName": "10th Standard Certificate",
    "certificateType": "TENTH_CERTIFICATE",
    "issuingAuthority": "State Board of Education",
    "issueDate": "2010-05-15",
    "remarks": "Secondary School Certificate"
}
```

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

#### Get Certificate Summary
```bash
GET http://localhost:8082/api/certificate/my-summary
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get All Certificates (Admin Only)
```bash
GET http://localhost:8082/api/certificate/all
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Certificates by Employee ID (Admin Only)
```bash
GET http://localhost:8082/api/certificate/employee/EMP001
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Certificates by Type (Admin Only)
```bash
GET http://localhost:8082/api/certificate/type/TENTH_CERTIFICATE
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

#### Get Expired Certificates (Admin Only)
```bash
GET http://localhost:8082/api/certificate/expired
Authorization: Bearer YOUR_ADMIN_JWT_TOKEN
```

### 5. System Debug Tests

#### Check System Status
```bash
GET http://localhost:8082/api/debug/status
```

#### Get Current User Info
```bash
GET http://localhost:8082/api/debug/current-user
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🔐 Authentication Flow

1. **Login** with username/password to get JWT token
2. **Include token** in Authorization header for all subsequent requests
3. **Token format**: `Authorization: Bearer YOUR_JWT_TOKEN`

## 👥 Default Users

| Username | Password | Role | Access Level |
|----------|----------|------|--------------|
| superadmin | password | SUPERADMIN | Full system access |

## 📊 Available Modules

### ✅ Implemented & Ready
1. **User Management** - Complete CRUD operations
2. **Leave Management** - Apply, approve, track leaves
3. **Authentication & Authorization** - JWT with role-based access

### 🏗️ Database Ready (Entities Created)
1. **Payroll Management** - Payslip entities and repositories
2. **Project Management** - Project tracking entities
3. **Certificate Management** - Employee certificate tracking
4. **Ticketing System** - Support ticket management

## 🗄️ Database Tables

The following tables are automatically created:
- `users` - Employee/user data
- `employee_leaves` - Leave management
- `employee_payslips` - Payroll data
- `projects` - Project management
- `employee_certificates` - Certificate tracking
- `support_tickets` - Support tickets

## 🛠️ Next Implementation Steps

### Phase 1: Services & Controllers
Create services and controllers for:
1. Payslip Management
2. Project Management
3. Certificate Management
4. Ticket Management

### Phase 2: Advanced Features
1. Email notifications
2. File upload for certificates
3. Dashboard with analytics
4. Advanced reporting

### Phase 3: UI Integration
1. Frontend application
2. API documentation (Swagger)
3. Mobile app support

## 🐛 Troubleshooting

### Common Issues:

1. **Port 8082 already in use**:
   ```bash
   netstat -ano | findstr :8082
   taskkill /F /PID <process_id>
   ```

2. **Database connection issues**:
   - Check PostgreSQL is running
   - Verify connection details in `application.properties`

3. **JWT token expired**:
   - Login again to get new token
   - Check token expiration time

### Database Constraints Setup:
```sql
-- Update users table to allow SUPERADMIN
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check
    CHECK (role IN ('USER', 'ADMIN', 'SUPERADMIN'));
```

## 📈 System Metrics

- **Total Entities**: 11 main entities
- **Total Repositories**: 6 repository interfaces
- **Total Controllers**: 4 controllers (Auth, Admin, Leave, Debug)
- **Total Services**: 3 services (User, Leave, CustomUserDetails)
- **Security**: JWT + Role-based access control
- **Database**: PostgreSQL with Hibernate ORM

## 🎉 Success Indicators

✅ Application starts on port 8082
✅ Database connection established
✅ JWT authentication working
✅ Role-based access control active
✅ Leave management functional
✅ User management operational
✅ SUPERADMIN role implemented
✅ All entities and repositories created

**Your ERP system is ready for use and further development!**