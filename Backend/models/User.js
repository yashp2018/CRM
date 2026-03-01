const db = require('../config/database');
const bcrypt = require('bcrypt');

class User {
  static async create(userData) {
    const { name, email, password, role } = userData;
    const hashedPassword = await bcrypt.hash(password, 12);
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      [name, email, hashedPassword, role]
    );
    return result[0].id;
  }

  static async findByEmail(email) {
    const [rows] = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT id, name, email, role, status, created_at FROM users WHERE id = $1', [id]);
    return rows[0];
  }

  static async findAll() {
    const [rows] = await db.query('SELECT id, name, email, role, status, created_at FROM users ORDER BY created_at DESC');
    return rows;
  }

  static async update(id, userData) {
    const { name, email, role, status } = userData;
    await db.query('UPDATE users SET name = $1, email = $2, role = $3, status = $4 WHERE id = $5', [name, email, role, status, id]);
  }

  static async delete(id) {
    await db.query('DELETE FROM users WHERE id = $1', [id]);
  }

  static async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async getStaffUsers() {
    const [rows] = await db.query('SELECT id, name, email FROM users WHERE role = $1 AND status = $2', ['staff', 'active']);
    return rows;
  }
}

module.exports = User;
