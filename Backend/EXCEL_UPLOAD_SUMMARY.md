# Excel Upload Fix - Quick Summary

## ✅ FIXED: uploadController.js

### Column Mapping (Case-Insensitive):
```javascript
REG → city_code
NAME → full_name
MOBILE → mobile_number
ADDRESS → location
SALE AMOUNT → loan_amount
MAKE → car_make (parsed but not stored)
MODEL VARIANT → car_model (parsed but not stored)
```

### Validation:
- **Skip row if MOBILE is empty** → Count as skippedRows
- NAME can be empty (inserts as null)

### Auto-Assignment:
```sql
SELECT id FROM users
WHERE role = 'staff'
AND city_code = REG
AND status = 'active'
LIMIT 1;
```

### Insert Query:
```sql
INSERT INTO customers (
  full_name, mobile_number, city_code, location, loan_amount,
  loan_type_id, assigned_to, uploaded_by,
  stage, attempt_count, status, created_at
) VALUES (
  NAME, MOBILE, REG, ADDRESS, SALE_AMOUNT,
  loan_type_id, staff_id, req.user.id,
  'PENDING', 0, 'pending', NOW()
);
```

### Response:
```json
{
  "message": "Excel uploaded successfully",
  "totalRows": 100,
  "insertedRows": 98,
  "assignedRows": 85,
  "skippedRows": 2
}
```

## Database Requirements

### Ensure city_code exists:
```sql
ALTER TABLE users ADD COLUMN IF NOT EXISTS city_code VARCHAR(10);
```

### Assign city codes to staff:
```sql
UPDATE users SET city_code = 'MH12' WHERE email = 'staff1@crm.com';
UPDATE users SET city_code = 'DL01' WHERE email = 'staff2@crm.com';
```

## Visibility

### GET /api/customers
✅ All uploaded customers appear here

### GET /api/staff/leads/next
✅ Staff can see assigned leads with stage='PENDING'

## Test Excel Format

| REG  | NAME        | MOBILE     | ADDRESS | SALE AMOUNT | MAKE   | MODEL VARIANT |
|------|-------------|------------|---------|-------------|--------|---------------|
| MH12 | John Doe    | 9876543210 | Pune    | 500000      | Honda  | City VX       |
| MH12 | Jane Smith  | 9876543211 | Mumbai  | 750000      | Maruti | Swift VXI     |

## No Database Changes Required
✅ Works with existing customers table structure
✅ Only uploadController.js was modified
