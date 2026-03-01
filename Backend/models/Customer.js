const db = require('../config/database');

class Customer {
  static async create(customerData) {
    const { full_name, mobile_number, city_code, loan_type_id, assigned_to, uploaded_by } = customerData;
    const [result] = await db.query(
      'INSERT INTO customers (full_name, mobile_number, city_code, loan_type_id, assigned_to, uploaded_by, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
      [full_name, mobile_number, city_code, loan_type_id, assigned_to, uploaded_by, 'pending']
    );
    return result[0].id;
  }

  static async bulkCreate(customers) {
    const values = customers.map((c, i) => `($${i*6+1}, $${i*6+2}, $${i*6+3}, $${i*6+4}, $${i*6+5}, $${i*6+6})`).join(',');
    const params = customers.flatMap(c => [c.full_name, c.mobile_number, c.city_code, c.loan_type_id, c.assigned_to, c.uploaded_by]);
    await db.query(`INSERT INTO customers (full_name, mobile_number, city_code, loan_type_id, assigned_to, uploaded_by) VALUES ${values}`, params);
  }

  static async findAll(filters = {}) {
    let query = `SELECT c.*, lt.name as loan_type_name, u.name as assigned_to_name 
                 FROM customers c 
                 LEFT JOIN loan_types lt ON c.loan_type_id = lt.id 
                 LEFT JOIN users u ON c.assigned_to = u.id 
                 WHERE 1=1`;
    const params = [];
    let paramCount = 1;

    if (filters.assigned_to) {
      query += ` AND c.assigned_to = $${paramCount++}`;
      params.push(filters.assigned_to);
    }
    if (filters.status) {
      query += ` AND c.status = $${paramCount++}`;
      params.push(filters.status);
    }
    if (filters.loan_type_id) {
      query += ` AND c.loan_type_id = $${paramCount++}`;
      params.push(filters.loan_type_id);
    }

    query += ' ORDER BY c.created_at DESC';
    const [rows] = await db.query(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT c.*, lt.name as loan_type_name, u.name as assigned_to_name FROM customers c LEFT JOIN loan_types lt ON c.loan_type_id = lt.id LEFT JOIN users u ON c.assigned_to = u.id WHERE c.id = $1', [id]);
    return rows[0];
  }

  static async updateDetails(id, customerData) {
    const { location, loan_amount, emi_amount, tentative_value, profile } = customerData;
    await db.query(
      'UPDATE customers SET location = $1, loan_amount = $2, emi_amount = $3, tentative_value = $4, profile = $5, status = $6, updated_at = CURRENT_TIMESTAMP WHERE id = $7',
      [location, loan_amount, emi_amount, tentative_value, profile, 'completed', id]
    );
  }

  static async updateStatus(id, status) {
    await db.query('UPDATE customers SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [status, id]);
  }

  static async delete(id) {
    await db.query('DELETE FROM customers WHERE id = $1', [id]);
  }

  static getMaskedMobile(mobile) {
    if (!mobile || mobile.length < 4) return mobile;
    return mobile.slice(0, 2) + 'X'.repeat(mobile.length - 4) + mobile.slice(-2);
  }
}

module.exports = Customer;
