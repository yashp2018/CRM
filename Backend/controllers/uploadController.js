const xlsx = require('xlsx');
const db = require('../config/database');

exports.uploadExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { loan_type_id } = req.body;

    if (!loan_type_id) {
      return res.status(400).json({ message: 'Loan type is required' });
    }

    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(sheet);

    let insertedRows = 0;
    let assignedRows = 0;
    let unassignedRows = 0;
    let failedRows = 0;

    for (const row of data) {
      try {
        const cityCode = row.REG || row.reg;
        const name = row.NAME || row.name;
        const mobile = row.MOBILE || row.mobile;
        const address = row.ADDRESS || row.address;
        const loanAmount = row['SALE AMOUNT'] || row.sale_amount || row.loan_amount;
        const carMake = row.MAKE || row.make;
        const carModel = row['MODEL VARIANT'] || row.model_variant || row.car_model;

        if (!mobile) {
          failedRows++;
          continue;
        }

        // Find staff by city_code
        let assignedTo = null;
        if (cityCode) {
          const [staffResult] = await db.query(
            `SELECT id FROM users 
             WHERE role = $1 AND city_code = $2 AND status = $3 
             LIMIT 1`,
            ['staff', cityCode, 'active']
          );
          
          if (staffResult[0]) {
            assignedTo = staffResult[0].id;
            assignedRows++;
          } else {
            unassignedRows++;
          }
        } else {
          unassignedRows++;
        }

        // Insert customer
        await db.query(
          `INSERT INTO customers 
           (full_name, mobile_number, city_code, location, loan_amount, loan_type_id, assigned_to, uploaded_by, stage, attempt_count, status, created_at) 
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW())`,
          [name, mobile, cityCode, address, loanAmount, loan_type_id, assignedTo, req.user.id, 'NEW', 0, 'Pending']
        );

        insertedRows++;
      } catch (error) {
        console.error('Row insert error:', error);
        failedRows++;
      }
    }

    // Log upload history
    await db.query(
      `INSERT INTO excel_uploads 
       (filename, total_records, successful_records, failed_records, loan_type_id, uploaded_by) 
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [req.file.originalname, data.length, insertedRows, failedRows, loan_type_id, req.user.id]
    );

    res.json({
      message: 'Excel uploaded successfully',
      totalRows: data.length,
      insertedRows,
      assignedRows,
      skippedRows: failedRows
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getUploadHistory = async (req, res) => {
  try {
    const [uploads] = await db.query(
      `SELECT eu.*, lt.name as loan_type_name, u.name as uploaded_by_name 
       FROM excel_uploads eu 
       LEFT JOIN loan_types lt ON eu.loan_type_id = lt.id 
       LEFT JOIN users u ON eu.uploaded_by = u.id 
       ORDER BY eu.created_at DESC`
    );
    res.json(uploads);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
