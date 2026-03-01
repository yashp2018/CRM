const db = require('../config/database');
const RetryService = require('./retryService');

class StaffService {
  static async getNextLead(staffId) {
    const [leads] = await db.query(`
      SELECT 
        c.id, c.full_name, c.city_code, c.loan_type_id,
        c.status, c.stage, c.attempt_count, c.next_follow_up,
        lt.name as loan_type_name,
        SUBSTRING(c.mobile_number, 1, 2) || REPEAT('X', LENGTH(c.mobile_number) - 4) || SUBSTRING(c.mobile_number, LENGTH(c.mobile_number) - 1, 2) as mobile_number_masked
      FROM customers c
      LEFT JOIN loan_types lt ON c.loan_type_id = lt.id
      WHERE c.assigned_to = $1 
        AND c.stage IN ('PENDING', 'FOLLOW_UP')
        AND (c.next_follow_up IS NULL OR c.next_follow_up <= NOW())
      ORDER BY 
        CASE WHEN c.stage = 'FOLLOW_UP' THEN 0 ELSE 1 END,
        c.next_follow_up ASC NULLS LAST,
        c.created_at ASC
      LIMIT 1
    `, [staffId]);

    return leads[0] || null;
  }

  static async startCall(leadId, staffId) {
    const [leads] = await db.query(
      'SELECT id, mobile_number, stage, assigned_to FROM customers WHERE id = $1',
      [leadId]
    );

    const lead = leads[0];
    if (!lead) throw new Error('Lead not found');
    if (lead.assigned_to !== staffId) throw new Error('Access denied');
    if (lead.stage === 'IN_PROGRESS') throw new Error('Call already in progress');

    await db.query(
      'UPDATE customers SET stage = $1, updated_at = NOW() WHERE id = $2',
      ['IN_PROGRESS', leadId]
    );

    const fullNumber = lead.mobile_number;
    const maskedNumber = fullNumber.substring(0, 2) + 'X'.repeat(fullNumber.length - 4) + fullNumber.substring(fullNumber.length - 2);
    const telLink = `tel:+91${fullNumber}`;

    return { maskedNumber, fullNumber, telLink };
  }

  static async completeCall(leadId, staffId, callData) {
    const { call_status, notes, result } = callData;

    const [leads] = await db.query(
      'SELECT id, attempt_count, assigned_to FROM customers WHERE id = $1',
      [leadId]
    );

    const lead = leads[0];
    if (!lead) throw new Error('Lead not found');
    if (lead.assigned_to !== staffId) throw new Error('Access denied');

    const retryData = RetryService.handleRetry(lead, result);
    await RetryService.updateLead(leadId, retryData);

    await db.query(`
      INSERT INTO call_logs (customer_id, user_id, call_status, notes, follow_up_date)
      VALUES ($1, $2, $3, $4, $5)
    `, [leadId, staffId, call_status, notes, retryData.nextFollowUp]);

    return retryData;
  }

  static async getDashboard(staffId) {
    const [totalAssigned] = await db.query(
      'SELECT COUNT(*) as count FROM customers WHERE assigned_to = $1',
      [staffId]
    );

    const [callsToday] = await db.query(
      'SELECT COUNT(*) as count FROM call_logs WHERE user_id = $1 AND DATE(created_at) = CURRENT_DATE',
      [staffId]
    );

    const [connected] = await db.query(
      'SELECT COUNT(*) as count FROM customers WHERE assigned_to = $1 AND status = $2',
      [staffId, 'CONNECTED']
    );

    const [notConnected] = await db.query(
      'SELECT COUNT(*) as count FROM customers WHERE assigned_to = $1 AND status = $2',
      [staffId, 'NOT_CONNECTED']
    );

    const [followUpPending] = await db.query(
      'SELECT COUNT(*) as count FROM customers WHERE assigned_to = $1 AND stage = $2 AND (next_follow_up IS NULL OR next_follow_up <= NOW())',
      [staffId, 'FOLLOW_UP']
    );

    return {
      totalAssigned: parseInt(totalAssigned[0].count),
      callsToday: parseInt(callsToday[0].count),
      connected: parseInt(connected[0].count),
      notConnected: parseInt(notConnected[0].count),
      followUpPending: parseInt(followUpPending[0].count)
    };
  }
}

module.exports = StaffService;
