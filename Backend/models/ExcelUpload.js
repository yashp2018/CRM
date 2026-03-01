const db = require('../config/database');

class ExcelUpload {
  static async create(uploadData) {
    const { filename, total_records, successful_records, failed_records, loan_type_id, uploaded_by } = uploadData;
    const [result] = await db.query(
      'INSERT INTO excel_uploads (filename, total_records, successful_records, failed_records, loan_type_id, uploaded_by) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [filename, total_records, successful_records, failed_records, loan_type_id, uploaded_by]
    );
    return result[0].id;
  }

  static async findAll() {
    const [rows] = await db.query('SELECT eu.*, lt.name as loan_type_name, u.name as uploaded_by_name FROM excel_uploads eu LEFT JOIN loan_types lt ON eu.loan_type_id = lt.id LEFT JOIN users u ON eu.uploaded_by = u.id ORDER BY eu.created_at DESC');
    return rows;
  }
}

module.exports = ExcelUpload;
