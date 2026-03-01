const SessionService = require('../services/sessionService');

exports.startSession = async (req, res) => {
  try {
    const session = await SessionService.startSession(req.user.id);
    res.json({ message: 'Session started', session });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.endSession = async (req, res) => {
  try {
    const session = await SessionService.endSession(req.user.id);
    res.json({ message: 'Session ended', session });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.startBreak = async (req, res) => {
  try {
    const breakLog = await SessionService.startBreak(req.user.id);
    res.json({ message: 'Break started', breakLog });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.endBreak = async (req, res) => {
  try {
    const breakLog = await SessionService.endBreak(req.user.id);
    res.json({ message: 'Break ended', breakLog });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
