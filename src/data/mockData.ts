import type { Customer, CallLog, LoanType, User, ExcelUpload, DashboardStats } from '@/types';

export const mockLoanTypes: LoanType[] = [
  { id: 1, loan_name: 'Car Loan', description: 'Vehicle financing options', created_at: '2024-01-01' },
  { id: 2, loan_name: 'Personal Loan', description: 'Unsecured personal loans', created_at: '2024-01-02' },
  { id: 3, loan_name: 'Home Loan', description: 'Mortgage and home equity loans', created_at: '2024-01-03' },
  { id: 4, loan_name: 'Business Loan', description: 'SME and startup funding solutions', created_at: '2024-01-04' },
  { id: 5, loan_name: 'Gold Loan', description: 'Loan against gold jewelry', created_at: '2024-01-05' },
  { id: 6, loan_name: 'Loan Against Property', description: 'Secured loan against property', created_at: '2024-01-06' },
  { id: 7, loan_name: 'Education Loan', description: 'Student and education financing', created_at: '2024-01-07' },
  { id: 8, loan_name: 'Agriculture Loan', description: 'Farming and agriculture financing', created_at: '2024-01-08' },
  { id: 9, loan_name: 'Two Wheeler Loan', description: 'Bike and scooter financing', created_at: '2024-01-09' },
  { id: 10, loan_name: 'Commercial Vehicle Loan', description: 'Commercial vehicle financing', created_at: '2024-01-10' },
];

export const mockUsers: User[] = [
  { id: 1, name: 'Admin User', email: 'admin@smartloan.com', role: 'admin', created_at: '2024-01-01' },
  { id: 2, name: 'Sarah Manager', email: 'sarah@smartloan.com', role: 'manager', created_at: '2024-01-15' },
  { id: 3, name: 'John Caller', email: 'john@smartloan.com', role: 'staff', created_at: '2024-02-01' },
  { id: 4, name: 'Emily Davis', email: 'emily@smartloan.com', role: 'staff', created_at: '2024-02-10' },
  { id: 5, name: 'Mark Wilson', email: 'mark@smartloan.com', role: 'staff', created_at: '2024-03-01' },
  { id: 6, name: 'Lisa Chen', email: 'lisa@smartloan.com', role: 'manager', created_at: '2024-03-15' },
];

export const mockCustomers: Customer[] = [
  { id: 1, full_name: 'Rajesh Kumar', mobile_number: '9876543210', email: 'rajesh@email.com', address: '123 MG Road, Mumbai', loan_type_id: 1, loan_type_name: 'Personal Loan', assigned_to: 3, assigned_to_name: 'John Caller', uploaded_by: 2, created_at: '2024-03-01' },
  { id: 2, full_name: 'Priya Sharma', mobile_number: '8765432109', email: 'priya@email.com', address: '456 Brigade Road, Bangalore', loan_type_id: 2, loan_type_name: 'Home Loan', assigned_to: 4, assigned_to_name: 'Emily Davis', uploaded_by: 2, created_at: '2024-03-02' },
  { id: 3, full_name: 'Amit Patel', mobile_number: '7654321098', email: 'amit@email.com', address: '789 SG Highway, Ahmedabad', loan_type_id: 3, loan_type_name: 'Business Loan', assigned_to: 3, assigned_to_name: 'John Caller', uploaded_by: 1, created_at: '2024-03-03' },
  { id: 4, full_name: 'Sneha Reddy', mobile_number: '6543210987', email: 'sneha@email.com', address: '321 Jubilee Hills, Hyderabad', loan_type_id: 1, loan_type_name: 'Personal Loan', assigned_to: 5, assigned_to_name: 'Mark Wilson', uploaded_by: 2, created_at: '2024-03-04' },
  { id: 5, full_name: 'Vikram Singh', mobile_number: '5432109876', email: 'vikram@email.com', address: '654 Connaught Place, Delhi', loan_type_id: 4, loan_type_name: 'Auto Loan', assigned_to: 4, assigned_to_name: 'Emily Davis', uploaded_by: 1, created_at: '2024-03-05' },
  { id: 6, full_name: 'Ananya Gupta', mobile_number: '4321098765', email: 'ananya@email.com', address: '987 Park Street, Kolkata', loan_type_id: 5, loan_type_name: 'Education Loan', assigned_to: 3, assigned_to_name: 'John Caller', uploaded_by: 6, created_at: '2024-03-06' },
  { id: 7, full_name: 'Karthik Nair', mobile_number: '3210987654', email: 'karthik@email.com', address: '147 Marine Drive, Kochi', loan_type_id: 2, loan_type_name: 'Home Loan', assigned_to: 5, assigned_to_name: 'Mark Wilson', uploaded_by: 2, created_at: '2024-03-07' },
  { id: 8, full_name: 'Meera Joshi', mobile_number: '2109876543', email: 'meera@email.com', address: '258 FC Road, Pune', loan_type_id: 1, loan_type_name: 'Personal Loan', assigned_to: 4, assigned_to_name: 'Emily Davis', uploaded_by: 1, created_at: '2024-03-08' },
];

export const mockCallLogs: CallLog[] = [
  { id: 1, customer_id: 1, customer_name: 'Rajesh Kumar', staff_id: 3, call_status: 'Interested', notes: 'Customer wants to proceed with the loan application', follow_up_date: '2024-03-15', call_time: '2024-03-10 10:30:00' },
  { id: 2, customer_id: 2, customer_name: 'Priya Sharma', staff_id: 4, call_status: 'Call Back', notes: 'Customer busy, requested callback after 5 PM', follow_up_date: '2024-03-12', call_time: '2024-03-10 11:00:00' },
  { id: 3, customer_id: 3, customer_name: 'Amit Patel', staff_id: 3, call_status: 'Not Interested', notes: 'Already got a loan from another bank', follow_up_date: null, call_time: '2024-03-10 11:30:00' },
  { id: 4, customer_id: 4, customer_name: 'Sneha Reddy', staff_id: 5, call_status: 'No Answer', notes: 'No response after 3 attempts', follow_up_date: '2024-03-13', call_time: '2024-03-10 14:00:00' },
  { id: 5, customer_id: 5, customer_name: 'Vikram Singh', staff_id: 4, call_status: 'Interested', notes: 'Needs documentation details for auto loan', follow_up_date: '2024-03-14', call_time: '2024-03-11 09:15:00' },
  { id: 6, customer_id: 6, customer_name: 'Ananya Gupta', staff_id: 3, call_status: 'Call Back', notes: 'Exam season, will be available next week', follow_up_date: '2024-03-18', call_time: '2024-03-11 10:45:00' },
];

export const mockExcelUploads: ExcelUpload[] = [
  { id: 1, file_name: 'personal_loans_march.xlsx', loan_type_id: 1, loan_type_name: 'Personal Loan', uploaded_by: 2, uploaded_by_name: 'Sarah Manager', upload_time: '2024-03-01 09:00:00' },
  { id: 2, file_name: 'home_loans_q1.xlsx', loan_type_id: 2, loan_type_name: 'Home Loan', uploaded_by: 1, uploaded_by_name: 'Admin User', upload_time: '2024-03-02 10:30:00' },
  { id: 3, file_name: 'business_leads.xlsx', loan_type_id: 3, loan_type_name: 'Business Loan', uploaded_by: 6, uploaded_by_name: 'Lisa Chen', upload_time: '2024-03-05 14:00:00' },
];

export const mockDashboardStats: DashboardStats = {
  totalCustomers: 8,
  totalCalls: 6,
  interestedCount: 2,
  pendingFollowUps: 4,
  staffCount: 3,
  loanTypesCount: 5,
};
