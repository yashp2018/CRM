const db = require('../config/database');

class CallLog {
  static async create(callLogData) {
    const { customer_id, user_id, call_status, notes, follow_up_date } = callLogData;
    const [result] = await db.query(
      'INSERT INTO call_logs (customer_id, user_id, call_status, notes, follow_up_date) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [customer_id, user_id, call_status, notes, follow_up_date]
    );
    return result[0].id;
  }

  static async findByCustomer(customerId) {
    const [rows] = await db.query('SELECT cl.*, u.name as user_name FROM call_logs cl LEFT JOIN users u ON cl.user_id = u.id WHERE cl.customer_id = $1 ORDER BY cl.created_at DESC', [customerId]);
    return rows;
  }

  static async findAll(filters = {}) {
    let query = 'SELECT cl.*, c.full_name as customer_name, c.mobile_number as customer_phone, u.name as user_name FROM call_logs cl LEFT JOIN customers c ON cl.customer_id = c.id LEFT JOIN users u ON cl.user_id = u.id WHERE 1=1';
    const params = [];
    let paramCount = 1;

    if (filters.user_id) {
      query += ` AND cl.user_id = $${paramCount++}`;
      params.push(filters.user_id);
    }
    if (filters.customer_id) {
      query += ` AND cl.customer_id = $${paramCount++}`;
      params.push(filters.customer_id);
    }

    query += ' ORDER BY cl.created_at DESC';
    const [rows] = await db.query(query, params);
    return rows;
  }
}

module.exports = CallLog;
