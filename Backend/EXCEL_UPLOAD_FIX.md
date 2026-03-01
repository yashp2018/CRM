# Excel Upload Module - Fixed

## Changes Made

### 1. **Fixed Upload Controller** (`uploadController.js`)
- Auto-assigns staff based on city_code matching
- Properly inserts customers with all required fields
- Returns detailed upload summary

### 2. **Added city_code Column to Users**
- Migration file: `add_city_code_migration.sql`
- Allows staff assignment by city

### 3. **Excel Format**
Expected columns (case-insensitive):
```
Name        | Mobile      | CityCode
------------|-------------|----------
John Doe    | 9876543210  | MUM
Jane Smith  | 9876543211  | DEL
```

## Setup Steps

### Step 1: Add city_code Column
```bash
cd Backend
node add-city-codes.js
```

This will:
- Add `city_code` column to users table
- Set `staff@crm.com` city_code to 'MUM'

### Step 2: Upload Excel
1. Login as admin/manager
2. Go to Excel Upload page
3. Select loan type
4. Upload Excel file with columns: Name, Mobile, CityCode
5. System will auto-assign to staff with matching city_code

## How It Works

### Upload Flow:
1. **Parse Excel** → Extract Name, Mobile, CityCode
2. **Find Staff** → Query: `SELECT id FROM users WHERE role='staff' AND city_code=? AND status='active'`
3. **Insert Customer** → With assigned_to, stage='PENDING', attempt_count=0
4. **Return Summary** → totalRows, insertedRows, assignedRows, unassignedRows

### Assignment Logic:
- If city_code matches staff → Auto-assign
- If no match → assigned_to = NULL (unassigned)

## API Response

```json
{
  "message": "Excel uploaded successfully",
  "totalRows": 100,
  "insertedRows": 98,
  "assignedRows": 85,
  "unassignedRows": 13,
  "failedRows": 2
}
```

## Visibility

### Customers Appear In:
1. **GET /api/customers** - All uploaded customers visible
2. **GET /api/staff/leads/next** - Assigned leads appear for staff
3. **Staff Dashboard** - Stats update automatically

## Testing

### Test Data:
Create Excel with:
```
Name          | Mobile      | CityCode
--------------|-------------|----------
Test User 1   | 9876543210  | MUM
Test User 2   | 9876543211  | MUM
Test User 3   | 9876543212  | DEL
```

### Expected Result:
- Users 1 & 2 → Assigned to staff@crm.com (city_code=MUM)
- User 3 → Unassigned (no staff with DEL)

## City Codes

Add more staff with different city codes:
```sql
UPDATE users SET city_code = 'DEL' WHERE email = 'staff2@crm.com';
UPDATE users SET city_code = 'BLR' WHERE email = 'staff3@crm.com';
```

## Troubleshooting

### Issue: Leads not appearing
**Solution:** Check if customers table has `stage` and `attempt_count` columns
```sql
ALTER TABLE customers ADD COLUMN IF NOT EXISTS stage VARCHAR(20) DEFAULT 'PENDING';
ALTER TABLE customers ADD COLUMN IF NOT EXISTS attempt_count INT DEFAULT 0;
```

### Issue: Staff not getting assigned
**Solution:** Verify staff has city_code set
```sql
SELECT id, name, email, city_code FROM users WHERE role='staff';
```

### Issue: Upload fails
**Solution:** Check backend logs for specific error
```bash
npm run dev
# Watch console for errors
```

## Files Modified

1. `controllers/uploadController.js` - Fixed upload logic
2. `models/Customer.js` - Formatted query
3. `config/add_city_code_migration.sql` - New migration
4. `add-city-codes.js` - Setup script

## Next Steps

1. Run `node add-city-codes.js`
2. Test Excel upload with sample data
3. Verify customers appear in Customers page
4. Login as staff and check dashboard
5. Verify leads appear in calling interface
