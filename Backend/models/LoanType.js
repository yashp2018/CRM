const db = require('../config/database');

class LoanType {
  static async create(loanTypeData) {
    const { name, description, interest_rate, created_by } = loanTypeData;
    const [result] = await db.query(
      'INSERT INTO loan_types (name, description, interest_rate, created_by) VALUES ($1, $2, $3, $4) RETURNING id',
      [name, description, interest_rate, created_by]
    );
    return result[0].id;
  }

  static async findAll() {
    const [rows] = await db.query('SELECT * FROM loan_types ORDER BY created_at DESC');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM loan_types WHERE id = $1', [id]);
    return rows[0];
  }

  static async update(id, loanTypeData) {
    const { name, description, interest_rate } = loanTypeData;
    await db.query('UPDATE loan_types SET name = $1, description = $2, interest_rate = $3 WHERE id = $4', [name, description, interest_rate, id]);
  }

  static async delete(id) {
    await db.query('DELETE FROM loan_types WHERE id = $1', [id]);
  }
}

module.exports = LoanType;
