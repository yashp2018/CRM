const StaffService = require('../services/staffService');

exports.getNextLead = async (req, res) => {
  try {
    const lead = await StaffService.getNextLead(req.user.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'No leads available' });
    }

    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.startCall = async (req, res) => {
  try {
    const { leadId } = req.body;

    if (!leadId) {
      return res.status(400).json({ message: 'Lead ID is required' });
    }

    const result = await StaffService.startCall(leadId, req.user.id);
    res.json({ message: 'Call started', ...result });
  } catch (error) {
    const status = error.message === 'Access denied' ? 403 : 400;
    res.status(status).json({ message: error.message });
  }
};

exports.completeCall = async (req, res) => {
  try {
    const { leadId, call_status, notes, result } = req.body;

    if (!leadId || !call_status || !result) {
      return res.status(400).json({ message: 'Lead ID, call status, and result are required' });
    }

    const callResult = await StaffService.completeCall(leadId, req.user.id, {
      call_status,
      notes,
      result
    });

    res.json({ message: 'Call completed', ...callResult });
  } catch (error) {
    const status = error.message === 'Access denied' ? 403 : 400;
    res.status(status).json({ message: error.message });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const stats = await StaffService.getDashboard(req.user.id);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
