const LoanType = require('../models/LoanType');

exports.getAllLoanTypes = async (req, res) => {
  try {
    const loanTypes = await LoanType.findAll();
    res.json(loanTypes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.createLoanType = async (req, res) => {
  try {
    const { name, description, interest_rate } = req.body;
    const loanTypeId = await LoanType.create({ name, description, interest_rate, created_by: req.user.id });
    const loanType = await LoanType.findById(loanTypeId);
    res.status(201).json({ message: 'Loan type created successfully', loanType });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateLoanType = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, interest_rate } = req.body;
    await LoanType.update(id, { name, description, interest_rate });
    const loanType = await LoanType.findById(id);
    res.json({ message: 'Loan type updated successfully', loanType });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteLoanType = async (req, res) => {
  try {
    await LoanType.delete(req.params.id);
    res.json({ message: 'Loan type deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
