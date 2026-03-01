const db = require('../config/database');

class SessionService {
  static async startSession(userId) {
    const [active] = await db.query(
      'SELECT id FROM staff_sessions WHERE user_id = $1 AND end_time IS NULL',
      [userId]
    );

    if (active[0]) throw new Error('Session already active');

    const [result] = await db.query(
      'INSERT INTO staff_sessions (user_id, start_time) VALUES ($1, NOW()) RETURNING id, start_time',
      [userId]
    );

    return result[0];
  }

  static async endSession(userId) {
    const [sessions] = await db.query(
      'SELECT id, start_time FROM staff_sessions WHERE user_id = $1 AND end_time IS NULL',
      [userId]
    );

    const session = sessions[0];
    if (!session) throw new Error('No active session');

    const [breaks] = await db.query(
      'SELECT COALESCE(SUM(break_minutes), 0) as total_break FROM break_logs WHERE session_id = $1',
      [session.id]
    );

    const totalBreak = parseInt(breaks[0].total_break) || 0;

    await db.query(
      'UPDATE staff_sessions SET end_time = NOW(), total_work_minutes = EXTRACT(EPOCH FROM (NOW() - start_time))/60 - $1 WHERE id = $2',
      [totalBreak, session.id]
    );

    const [updated] = await db.query(
      'SELECT id, start_time, end_time, total_work_minutes FROM staff_sessions WHERE id = $1',
      [session.id]
    );

    return updated[0];
  }

  static async startBreak(userId) {
    const [sessions] = await db.query(
      'SELECT id FROM staff_sessions WHERE user_id = $1 AND end_time IS NULL',
      [userId]
    );

    const session = sessions[0];
    if (!session) throw new Error('No active session');

    const [activeBreak] = await db.query(
      'SELECT id FROM break_logs WHERE session_id = $1 AND end_time IS NULL',
      [session.id]
    );

    if (activeBreak[0]) throw new Error('Break already active');

    const [result] = await db.query(
      'INSERT INTO break_logs (session_id, start_time) VALUES ($1, NOW()) RETURNING id, start_time',
      [session.id]
    );

    return result[0];
  }

  static async endBreak(userId) {
    const [sessions] = await db.query(
      'SELECT id FROM staff_sessions WHERE user_id = $1 AND end_time IS NULL',
      [userId]
    );

    const session = sessions[0];
    if (!session) throw new Error('No active session');

    const [breaks] = await db.query(
      'SELECT id, start_time FROM break_logs WHERE session_id = $1 AND end_time IS NULL',
      [session.id]
    );

    const breakLog = breaks[0];
    if (!breakLog) throw new Error('No active break');

    await db.query(
      'UPDATE break_logs SET end_time = NOW(), break_minutes = EXTRACT(EPOCH FROM (NOW() - start_time))/60 WHERE id = $1',
      [breakLog.id]
    );

    const [updated] = await db.query(
      'SELECT id, start_time, end_time, break_minutes FROM break_logs WHERE id = $1',
      [breakLog.id]
    );

    return updated[0];
  }
}

module.exports = SessionService;
