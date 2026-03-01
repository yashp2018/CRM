const Customer = require('../models/Customer');
const CallLog = require('../models/CallLog');

exports.getAllCustomers = async (req, res) => {
  try {
    const filters = {};
    if (req.user.role === 'staff') {
      filters.assigned_to = req.user.id;
    }
    if (req.query.status) filters.status = req.query.status;
    if (req.query.loan_type_id) filters.loan_type_id = req.query.loan_type_id;

    const customers = await Customer.findAll(filters);
    
    if (req.user.role === 'staff') {
      customers.forEach(c => {
        if (c.mobile_number) {
          c.mobile_number_masked = Customer.getMaskedMobile(c.mobile_number);
        }
      });
    }
    
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    
    if (req.user.role === 'staff' && customer.status === 'pending') {
      customer.mobile_number_masked = Customer.getMaskedMobile(customer.mobile_number);
      delete customer.mobile_number;
    }
    
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.createCustomer = async (req, res) => {
  try {
    const customerData = { ...req.body, uploaded_by: req.user.id };
    const customerId = await Customer.create(customerData);
    const customer = await Customer.findById(customerId);
    res.status(201).json({ message: 'Customer created successfully', customer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateCustomerDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const { location, loan_amount, emi_amount, tentative_value, profile, call_status, notes } = req.body;

    if (!location || !loan_amount || !emi_amount || !tentative_value || !profile) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    await Customer.updateDetails(id, { location, loan_amount, emi_amount, tentative_value, profile });

    await CallLog.create({
      customer_id: id,
      user_id: req.user.id,
      call_status: call_status || 'answered',
      notes: notes || 'Customer details collected and updated'
    });

    const customer = await Customer.findById(id);
    res.json({ message: 'Customer details updated successfully', customer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateCustomerStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await Customer.updateStatus(id, status);
    const customer = await Customer.findById(id);
    res.json({ message: 'Customer status updated successfully', customer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    await Customer.delete(req.params.id);
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
