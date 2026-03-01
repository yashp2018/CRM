const CallLog = require('../models/CallLog');
const Customer = require('../models/Customer');

exports.createCallLog = async (req, res) => {
  try {
    const { customer_id, call_status, notes, follow_up_date } = req.body;
    const user_id = req.user.id;

    const callLogId = await CallLog.create({
      customer_id,
      user_id,
      call_status,
      notes,
      follow_up_date
    });

    if (follow_up_date) {
      await Customer.updateStatus(customer_id, 'follow_up', follow_up_date);
    }

    res.status(201).json({ message: 'Call log created successfully', id: callLogId });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getCallLogs = async (req, res) => {
  try {
    const filters = {};
    if (req.user.role === 'staff') {
      filters.user_id = req.user.id;
    }
    if (req.query.customer_id) {
      filters.customer_id = req.query.customer_id;
    }

    const callLogs = await CallLog.findAll(filters);
    res.json(callLogs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getCallLogsByCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;
    const callLogs = await CallLog.findByCustomer(customerId);
    res.json(callLogs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
