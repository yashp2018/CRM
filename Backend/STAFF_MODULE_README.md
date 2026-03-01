# Staff Module - Auto Caller CRM

## Overview
Complete staff module implementation with service-based architecture for auto caller CRM system.

## Features
- ✅ Staff can only access assigned leads
- ✅ Priority-based lead fetching (follow-ups first)
- ✅ Masked mobile numbers for security
- ✅ Call lifecycle management
- ✅ Automatic retry logic with smart scheduling
- ✅ Clean service layer architecture

## Database Changes

Run the migration:
```sql
-- Execute: Backend/config/staff_module_migration.sql
```

New columns added to `customers` table:
- `stage`: PENDING | IN_PROGRESS | FOLLOW_UP | COMPLETED
- `attempt_count`: Number of call attempts
- `next_follow_up`: Timestamp for next follow-up

## API Endpoints

### 1. GET /api/staff/leads/next
**Description:** Fetch next lead for staff member

**Authorization:** Staff role only

**Response:**
```json
{
  "id": 123,
  "full_name": "John Doe",
  "mobile_number_masked": "98XXXXXX90",
  "city_code": "NYC",
  "loan_type_id": 1,
  "loan_type_name": "Home Loan",
  "status": "pending",
  "stage": "FOLLOW_UP",
  "attempt_count": 1,
  "next_follow_up": "2024-01-15T10:00:00Z"
}
```

**Priority Logic:**
1. Follow-up leads first
2. Leads with past/current follow-up time
3. Oldest leads first

---

### 2. POST /api/staff/call/start
**Description:** Start a call and get full mobile number

**Authorization:** Staff role only

**Request:**
```json
{
  "leadId": 123
}
```

**Response:**
```json
{
  "message": "Call started",
  "mobile_number": "9876543210"
}
```

**Validations:**
- Lead must exist
- Staff must own the lead
- Lead cannot be already IN_PROGRESS

**Side Effects:**
- Updates lead stage to IN_PROGRESS

---

### 3. POST /api/staff/call/complete
**Description:** Complete call and apply retry logic

**Authorization:** Staff role only

**Request:**
```json
{
  "leadId": 123,
  "call_status": "answered",
  "notes": "Customer interested in home loan",
  "result": "CONVERTED"
}
```

**Call Status Options:**
- `answered`
- `not_answered`
- `busy`
- `switched_off`

**Result Options:**
- `CONVERTED` - Lead converted to customer
- `NOT_INTERESTED` - Lead not interested
- `PENDING` - Need follow-up (default)

**Response:**
```json
{
  "message": "Call completed",
  "stage": "FOLLOW_UP",
  "attemptCount": 1,
  "nextFollowUp": "2024-01-15T14:30:00Z"
}
```

**Retry Logic:**

| Attempt | Action | Next Follow-up |
|---------|--------|----------------|
| 1 | Continue | +30 minutes |
| 2 | Continue | Next day 10 AM |
| 3 | Close | Lead marked COMPLETED |

**Special Cases:**
- `CONVERTED` or `NOT_INTERESTED` → Immediate COMPLETED stage
- Auto-increments `attempt_count`
- Creates call log entry

---

## Architecture

### Service Layer (`services/staffService.js`)
- **getNextLead(staffId)** - Fetch next lead with priority
- **startCall(leadId, staffId)** - Verify and start call
- **completeCall(leadId, staffId, callData)** - Complete call with retry logic

### Controller Layer (`controllers/staffController.js`)
- Handles HTTP requests/responses
- Input validation
- Error handling

### Route Layer (`routes/staffRoutes.js`)
- Route definitions
- Authentication middleware
- Authorization (staff role only)

---

## Security Features

1. **Access Control:**
   - Staff can only access assigned leads
   - Ownership verification on every operation

2. **Data Masking:**
   - Mobile numbers masked in list view
   - Full number only revealed on call start

3. **Role-Based Authorization:**
   - All endpoints restricted to staff role
   - JWT authentication required

---

## Usage Example

```javascript
// 1. Get next lead
GET /api/staff/leads/next
Headers: { Authorization: "Bearer <token>" }

// 2. Start call
POST /api/staff/call/start
Headers: { Authorization: "Bearer <token>" }
Body: { "leadId": 123 }

// 3. Complete call
POST /api/staff/call/complete
Headers: { Authorization: "Bearer <token>" }
Body: {
  "leadId": 123,
  "call_status": "answered",
  "notes": "Customer wants more info",
  "result": "PENDING"
}
```

---

## Testing

```bash
# Start server
npm run dev

# Test endpoints (use Postman/curl)
# 1. Login as staff user
# 2. Use token for staff endpoints
# 3. Verify lead assignment and retry logic
```

---

## Files Created

1. `services/staffService.js` - Business logic
2. `controllers/staffController.js` - Request handlers
3. `routes/staffRoutes.js` - Route definitions
4. `config/staff_module_migration.sql` - Database migration

## Files Modified

1. `server.js` - Added staff routes

---

## Next Steps

1. Run database migration
2. Restart server
3. Test with staff user credentials
4. Monitor call logs and retry logic
