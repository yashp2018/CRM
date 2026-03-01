# Role-Based Access Control (RBAC)

## Role Hierarchy

### ADMIN
- Full system access
- User management (create, update, delete)
- Loan type management
- Excel upload & lead assignment
- View all reports and analytics
- Access all customer data

### MANAGER
- User viewing (cannot create/delete users)
- Loan type management
- Excel upload & lead assignment
- View all reports and analytics
- Access all customer data
- Manage staff assignments

### STAFF
- View assigned leads only
- Call management (start/complete)
- Session tracking (work time & breaks)
- View own call logs
- View own dashboard stats
- **CANNOT:**
  - Access user management
  - Upload Excel files
  - Assign leads
  - View other staff data
  - Manage loan types

---

## Route Access Matrix

| Route | Admin | Manager | Staff |
|-------|-------|---------|-------|
| **Auth Routes** |
| POST /api/auth/login | ✅ | ✅ | ✅ |
| POST /api/auth/register | ✅ | ✅ | ✅ |
| GET /api/auth/profile | ✅ | ✅ | ✅ |
| **User Routes** |
| GET /api/users | ✅ | ✅ | ❌ |
| POST /api/users | ✅ | ❌ | ❌ |
| PUT /api/users/:id | ✅ | ❌ | ❌ |
| DELETE /api/users/:id | ✅ | ❌ | ❌ |
| GET /api/users/staff | ✅ | ✅ | ❌ |
| **Loan Type Routes** |
| GET /api/loan-types | ✅ | ✅ | ✅ |
| POST /api/loan-types | ✅ | ✅ | ❌ |
| PUT /api/loan-types/:id | ✅ | ✅ | ❌ |
| DELETE /api/loan-types/:id | ✅ | ✅ | ❌ |
| **Customer Routes** |
| GET /api/customers | ✅ | ✅ | ✅* |
| GET /api/customers/:id | ✅ | ✅ | ✅* |
| POST /api/customers | ✅ | ✅ | ❌ |
| PUT /api/customers/:id/details | ✅ | ✅ | ✅* |
| PATCH /api/customers/:id/status | ✅ | ✅ | ✅* |
| DELETE /api/customers/:id | ✅ | ✅ | ❌ |
| **Upload Routes** |
| POST /api/upload/excel | ✅ | ✅ | ❌ |
| GET /api/upload/history | ✅ | ✅ | ❌ |
| **Call Log Routes** |
| POST /api/call-logs | ✅ | ✅ | ✅ |
| GET /api/call-logs | ✅ | ✅ | ✅* |
| GET /api/call-logs/customer/:id | ✅ | ✅ | ✅* |
| **Report Routes** |
| GET /api/reports/dashboard | ✅ | ✅ | ✅* |
| **Staff Routes** |
| GET /api/staff/leads/next | ❌ | ❌ | ✅ |
| POST /api/staff/call/start | ❌ | ❌ | ✅ |
| POST /api/staff/call/complete | ❌ | ❌ | ✅ |
| POST /api/staff/session/start | ❌ | ❌ | ✅ |
| POST /api/staff/session/end | ❌ | ❌ | ✅ |
| POST /api/staff/break/start | ❌ | ❌ | ✅ |
| POST /api/staff/break/end | ❌ | ❌ | ✅ |

**Note:** ✅* = Staff can only access their assigned data

---

## Implementation

### Middleware Usage

```javascript
// Public route (no auth)
router.post('/login', login);

// Authenticated route (any role)
router.get('/profile', auth, getProfile);

// Single role
router.post('/users', auth, authorize('admin'), createUser);

// Multiple roles
router.post('/excel', auth, authorize('admin', 'manager'), uploadExcel);

// Staff only
router.get('/leads/next', auth, authorize('staff'), getNextLead);
```

### Data Filtering

Staff users automatically see filtered data:
- Customers: Only assigned leads
- Call logs: Only their own calls
- Dashboard: Only their stats

This is enforced at the service/controller level:
```javascript
if (req.user.role === 'staff') {
  filters.assigned_to = req.user.id;
}
```

---

## Security Best Practices

1. ✅ All routes require authentication (except login/register)
2. ✅ Role-based authorization on sensitive operations
3. ✅ Data filtering at query level for staff
4. ✅ Ownership verification before operations
5. ✅ Mobile number masking for staff
6. ✅ No direct database access for staff

---

## Testing RBAC

```bash
# Login as different roles
POST /api/auth/login
{ "email": "admin@crm.com", "password": "..." }
{ "email": "manager@crm.com", "password": "..." }
{ "email": "staff@crm.com", "password": "..." }

# Test unauthorized access
# Staff trying to upload Excel (should fail with 403)
POST /api/upload/excel
Headers: { Authorization: "Bearer <staff_token>" }
# Expected: 403 Forbidden

# Staff trying to create user (should fail with 403)
POST /api/users
Headers: { Authorization: "Bearer <staff_token>" }
# Expected: 403 Forbidden
```
