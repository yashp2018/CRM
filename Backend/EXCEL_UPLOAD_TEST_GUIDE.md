# Excel Upload Testing Guide

## Prerequisites

### 1. Ensure city_code column exists in users table
```sql
ALTER TABLE users ADD COLUMN IF NOT EXISTS city_code VARCHAR(10);
```

### 2. Assign city codes to staff
```sql
-- Example: Assign city codes to existing staff
UPDATE users SET city_code = 'MH12' WHERE email = 'staff@crm.com' AND role = 'staff';
UPDATE users SET city_code = 'DL01' WHERE email = 'staff2@crm.com' AND role = 'staff';
UPDATE users SET city_code = 'KA03' WHERE email = 'staff3@crm.com' AND role = 'staff';
```

### 3. Verify staff setup
```sql
SELECT id, name, email, role, city_code, status 
FROM users 
WHERE role = 'staff';
```

## Test Excel File

### Create Excel with these exact columns:

| REG  | NAME                              | MOBILE     | ADDRESS    | SALE AMOUNT | MAKE    | MODEL VARIANT |
|------|-----------------------------------|------------|------------|-------------|---------|---------------|
| MH12 | SUPRIYO SAMBIT BIBHUPADA GARNAIK | 9876543210 | Pune       | 999000      | Honda   | City VX       |
| MH12 | Rajesh Kumar                      | 9876543211 | Mumbai     | 750000      | Maruti  | Swift VXI     |
| DL01 | Amit Sharma                       | 9876543212 | Delhi      | 1200000     | Hyundai | Creta SX      |
| KA03 | Priya Singh                       | 9876543213 | Bangalore  | 850000      | Toyota  | Innova        |
|      | No City Code                      | 9876543214 | Noida      | 600000      | Tata    | Nexon XZ      |
| XX99 | Invalid City                      | 9876543215 | Jaipur     | 700000      | Mahindra| XUV700        |
| MH12 | Empty Mobile                      |            | Pune       | 500000      | Honda   | Amaze         |

### Save as: `test_car_loans.xlsx`

## Testing Steps

### Step 1: Login as Admin/Manager
```
POST /api/auth/login
{
  "email": "admin@crm.com",
  "password": "admin123"
}
```

### Step 2: Get Loan Types
```
GET /api/loan-types
```
Note the `id` of a loan type (e.g., id=1 for "Car Loan")

### Step 3: Upload Excel
```
POST /api/upload/excel
Headers:
  Authorization: Bearer <token>
Body (form-data):
  file: test_car_loans.xlsx
  loan_type_id: 1
```

### Expected Response:
```json
{
  "message": "Excel uploaded successfully",
  "totalRows": 7,
  "insertedRows": 6,
  "assignedRows": 4,
  "skippedRows": 1
}
```

### Breakdown:
- **totalRows: 7** - Total rows in Excel
- **insertedRows: 6** - All rows except row 7 (empty MOBILE)
- **assignedRows: 4** - Rows 1,2 (MH12), Row 3 (DL01), Row 4 (KA03)
- **skippedRows: 1** - Row 7 (empty MOBILE)

### Unassigned (but inserted):
- Row 5: No city_code → assigned_to = NULL
- Row 6: Invalid city_code (XX99) → assigned_to = NULL

## Verification

### Step 4: Check All Customers
```
GET /api/customers
```

Should return 6 new customers with:
- full_name
- mobile_number
- city_code
- location (ADDRESS)
- loan_amount (SALE AMOUNT)
- assigned_to (staff_id or NULL)
- stage = 'NEW'
- attempt_count = 0
- status = 'Pending'

### Step 5: Check Staff Leads (Login as Staff)
```
POST /api/auth/login
{
  "email": "staff@crm.com",
  "password": "staff123"
}

GET /api/staff/leads/next
```

Should return the first lead assigned to this staff member (city_code = MH12):
- SUPRIYO SAMBIT BIBHUPADA GARNAIK or Rajesh Kumar

### Step 6: Verify Upload History
```
GET /api/upload/history
```

Should show the upload record with:
- filename: test_car_loans.xlsx
- total_records: 7
- successful_records: 6
- failed_records: 1

## Expected Database State

### customers table (6 new rows):
```sql
SELECT 
  id, full_name, mobile_number, city_code, location, 
  loan_amount, assigned_to, stage, attempt_count, status
FROM customers
ORDER BY created_at DESC
LIMIT 6;
```

| full_name                         | mobile_number | city_code | location  | loan_amount | assigned_to | stage   |
|-----------------------------------|---------------|-----------|-----------|-------------|-------------|---------|
| SUPRIYO SAMBIT BIBHUPADA GARNAIK | 9876543210    | MH12      | Pune      | 999000      | 1           | NEW   |
| Rajesh Kumar                      | 9876543211    | MH12      | Mumbai    | 750000      | 1           | NEW   |
| Amit Sharma                       | 9876543212    | DL01      | Delhi     | 1200000     | 2           | NEW   |
| Priya Singh                       | 9876543213    | KA03      | Bangalore | 850000      | 3           | NEW   |
| No City Code                      | 9876543214    | NULL      | Noida     | 600000      | NULL        | NEW   |
| Invalid City                      | 9876543215    | XX99      | Jaipur    | 700000      | NULL        | NEW   |

## Troubleshooting

### Issue: All customers unassigned
**Cause:** Staff don't have city_code set
**Fix:**
```sql
UPDATE users SET city_code = 'MH12' WHERE email = 'staff@crm.com';
```

### Issue: Upload fails with "column does not exist"
**Cause:** Missing columns in customers table
**Fix:**
```sql
ALTER TABLE customers ADD COLUMN IF NOT EXISTS stage VARCHAR(20) DEFAULT 'NEW';
ALTER TABLE customers ADD COLUMN IF NOT EXISTS attempt_count INT DEFAULT 0;
```

### Issue: Staff can't see leads
**Cause:** Stage or attempt_count not set correctly
**Fix:** Check the insert query includes stage='NEW' and attempt_count=0

### Issue: Excel columns not recognized
**Cause:** Column names don't match
**Fix:** Ensure Excel has exact columns: REG, NAME, MOBILE, ADDRESS, SALE AMOUNT, MAKE, MODEL VARIANT

## Success Criteria

✅ Upload returns correct totalRows, insertedRows, assignedRows, skippedRows
✅ All customers (except empty MOBILE) appear in GET /api/customers
✅ Customers with matching city_code are assigned to staff
✅ Staff can see their assigned leads in GET /api/staff/leads/next
✅ Upload history is recorded in excel_uploads table
✅ Customers have stage='NEW' and attempt_count=0

## Next Steps

1. Test with real Excel file from production
2. Verify staff can make calls to assigned leads
3. Check call logs are created properly
4. Verify lead progression (NEW → IN_PROGRESS → COMPLETED)
