const db = require('../config/database');

exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.role === 'staff' ? req.user.id : null;

    const [totalCustomers] = await db.query(
      userId 
        ? 'SELECT COUNT(*) as count FROM customers WHERE assigned_to = $1'
        : 'SELECT COUNT(*) as count FROM customers',
      userId ? [userId] : []
    );

    const [statusCounts] = await db.query(
      userId
        ? 'SELECT status, COUNT(*) as count FROM customers WHERE assigned_to = $1 GROUP BY status'
        : 'SELECT status, COUNT(*) as count FROM customers GROUP BY status',
      userId ? [userId] : []
    );

    const [loanTypeCounts] = await db.query(
      'SELECT lt.name, COUNT(c.id) as count FROM customers c LEFT JOIN loan_types lt ON c.loan_type_id = lt.id GROUP BY lt.name'
    );

    const [recentCustomers] = await db.query(
      userId
        ? 'SELECT * FROM customers WHERE assigned_to = $1 ORDER BY created_at DESC LIMIT 10'
        : 'SELECT * FROM customers ORDER BY created_at DESC LIMIT 10',
      userId ? [userId] : []
    );

    const [followUps] = await db.query(
      userId
        ? 'SELECT * FROM customers WHERE assigned_to = $1 AND follow_up_date >= CURRENT_DATE ORDER BY follow_up_date ASC'
        : 'SELECT * FROM customers WHERE follow_up_date >= CURRENT_DATE ORDER BY follow_up_date ASC',
      userId ? [userId] : []
    );

    const [totalUsers] = await db.query('SELECT COUNT(*) as count FROM users');
    const [totalLoanTypes] = await db.query('SELECT COUNT(*) as count FROM loan_types');
    const [conversionRate] = await db.query(
      userId
        ? "SELECT ROUND(COUNT(CASE WHEN status = 'converted' THEN 1 END)::numeric / NULLIF(COUNT(*), 0) * 100, 2) as rate FROM customers WHERE assigned_to = $1"
        : "SELECT ROUND(COUNT(CASE WHEN status = 'converted' THEN 1 END)::numeric / NULLIF(COUNT(*), 0) * 100, 2) as rate FROM customers",
      userId ? [userId] : []
    );

    res.json({
      totalCustomers: parseInt(totalCustomers[0].count),
      totalUsers: parseInt(totalUsers[0].count),
      totalLoanTypes: parseInt(totalLoanTypes[0].count),
      conversionRate: parseFloat(conversionRate[0].rate) || 0,
      statusCounts,
      loanTypeCounts,
      recentCustomers,
      followUps
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
