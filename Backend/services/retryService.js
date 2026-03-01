const db = require('../config/database');

class RetryService {
  static handleRetry(lead, result) {
    const attemptCount = (lead.attempt_count || 0) + 1;
    let stage, nextFollowUp = null, status = result;

    if (result === 'CONNECTED') {
      stage = 'COMPLETED';
      status = 'COMPLETED';
    } else if (result === 'NOT_CONNECTED') {
      if (attemptCount === 1) {
        stage = 'FOLLOW_UP';
        nextFollowUp = new Date(Date.now() + 30 * 60 * 1000);
      } else if (attemptCount === 2) {
        stage = 'FOLLOW_UP';
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(10, 0, 0, 0);
        nextFollowUp = tomorrow;
      } else {
        stage = 'COMPLETED';
        status = 'CLOSED';
      }
    } else {
      stage = 'COMPLETED';
    }

    return { stage, status, attemptCount, nextFollowUp };
  }

  static async updateLead(leadId, retryData) {
    const { stage, status, attemptCount, nextFollowUp } = retryData;
    
    await db.query(`
      UPDATE customers 
      SET stage = $1, status = $2, attempt_count = $3, 
          next_follow_up = $4, updated_at = NOW()
      WHERE id = $5
    `, [stage, status, attemptCount, nextFollowUp, leadId]);

    return retryData;
  }
}

module.exports = RetryService;
