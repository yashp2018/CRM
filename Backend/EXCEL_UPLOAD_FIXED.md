# Excel Upload Module - FIXED for Car Loan CRM

## Excel Column Mapping

### Real Excel Structure:
```
REG → city_code
NAME → full_name
MOBILE → mobile_number
ADDRESS → location
SALE AMOUNT → loan_amount
MAKE → car_make (stored but not in DB)
MODEL VARIANT → car_model (stored but not in DB)
```

### Example Row:
```
REG: MH12
NAME: SUPRIYO SAMBIT BIBHUPADA GARNAIK
MOBILE: 9876543210
ADDRESS: Pune
SALE AMOUNT: 999000
MAKE: Honda
MODEL VARIANT: City VX
```

## Upload Logic

### 1. Parse Excel
- Reads Excel file using `xlsx` library
- Extracts columns: REG, NAME, MOBILE, ADDRESS, SALE AMOUNT, MAKE, MODEL VARIANT

### 2. Validation
- **Skip row if MOBILE is empty** → Count as `skippedRows`
- NAME can be empty (will insert as null)

### 3. Auto-Assign Staff
```sql
SELECT id FROM users
WHERE role = 'staff'
AND city_code = row['REG']
AND status = 'active'
LIMIT 1;
```

### 4. Insert Customer
```sql
INSERT INTO customers (
  full_name,
  mobile_number,
  city_code,
  location,
  loan_amount,
  loan_type_id,
  assigned_to,
  uploaded_by,
  stage,
  attempt_count,
  status,
  created_at
) VALUES (
  row['NAME'],
  row['MOBILE'],
  row['REG'],
  row['ADDRESS'],
  row['SALE AMOUNT'],
  loan_type_id,
  staff_id,
  req.user.id,
  'PENDING',
  0,
  'pending',
  NOW()
);
```

## API Response

```json
{
  "message": "Excel uploaded successfully",
  "totalRows": 100,
  "insertedRows": 98,
  "assignedRows": 85,
  "skippedRows": 2
}
```

### Response Fields:
- **totalRows**: Total rows in Excel
- **insertedRows**: Successfully inserted customers
- **assignedRows**: Customers assigned to staff (city_code matched)
- **skippedRows**: Rows with empty MOBILE (invalid)

## Customer Visibility

### 1. GET /api/customers
All uploaded customers appear here with:
- full_name
- mobile_number
- city_code
- location
- loan_amount
- assigned_to
- stage = 'PENDING'
- attempt_count = 0

### 2. GET /api/staff/leads/next
Staff can see their assigned leads:
```sql
SELECT * FROM customers
WHERE assigned_to = staff_id
AND stage = 'PENDING'
ORDER BY created_at ASC
LIMIT 1;
```

## Setup Staff City Codes

### Add city_code to users table:
```sql
ALTER TABLE users ADD COLUMN IF NOT EXISTS city_code VARCHAR(10);
```

### Assign city codes to staff:
```sql
UPDATE users SET city_code = 'MH12' WHERE email = 'staff1@crm.com';
UPDATE users SET city_code = 'DL01' WHERE email = 'staff2@crm.com';
UPDATE users SET city_code = 'KA03' WHERE email = 'staff3@crm.com';
```

## Testing

### 1. Create Test Excel:
| REG  | NAME        | MOBILE     | ADDRESS | SALE AMOUNT | MAKE   | MODEL VARIANT |
|------|-------------|------------|---------|-------------|--------|---------------|
| MH12 | Test User 1 | 9876543210 | Pune    | 500000      | Honda  | City VX       |
| MH12 | Test User 2 | 9876543211 | Mumbai  | 750000      | Maruti | Swift VXI     |
| DL01 | Test User 3 | 9876543212 | Delhi   | 1000000     | Hyundai| Creta SX      |
|      | Test User 4 | 9876543213 | Noida   | 600000      | Tata   | Nexon XZ      |
| KA03 | Test User 5 |            | Bangalore| 800000     | Toyota | Innova        |

### 2. Expected Results:
- Row 1: Inserted, Assigned to staff with city_code='MH12'
- Row 2: Inserted, Assigned to staff with city_code='MH12'
- Row 3: Inserted, Assigned to staff with city_code='DL01'
- Row 4: Inserted, Unassigned (no city_code)
- Row 5: Skipped (empty MOBILE)

### 3. Response:
```json
{
  "totalRows": 5,
  "insertedRows": 4,
  "assignedRows": 3,
  "skippedRows": 1
}
```

## Files Modified

1. **controllers/uploadController.js**
   - Fixed column mapping: REG, NAME, MOBILE, ADDRESS, SALE AMOUNT
   - Skip rows with empty MOBILE
   - Insert location and loan_amount
   - Auto-assign based on city_code

## Database Fields Used

### customers table:
- `full_name` ← NAME
- `mobile_number` ← MOBILE
- `city_code` ← REG
- `location` ← ADDRESS
- `loan_amount` ← SALE AMOUNT
- `loan_type_id` ← From upload form
- `assigned_to` ← Auto-assigned staff
- `stage` ← 'PENDING'
- `attempt_count` ← 0
- `status` ← 'pending'

### users table:
- `city_code` ← For staff assignment

## Next Steps

1. Ensure `city_code` column exists in users table
2. Assign city codes to staff members
3. Upload Excel with correct columns
4. Verify customers appear in GET /api/customers
5. Verify staff can see leads in GET /api/staff/leads/next
