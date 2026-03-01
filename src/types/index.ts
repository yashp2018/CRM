export type UserRole = 'admin' | 'manager' | 'staff';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface LoanType {
  id: number;
  loan_name: string;
  description: string;
  created_at: string;
}

export interface Customer {
  id: number;
  full_name: string;
  mobile_number: string;
  email: string;
  address: string;
  loan_type_id: number;
  loan_type_name?: string;
  assigned_to: number;
  assigned_to_name?: string;
  uploaded_by: number;
  created_at: string;
}

export interface CallLog {
  id: number;
  customer_id: number;
  customer_name?: string;
  staff_id: number;
  call_status: 'Interested' | 'Not Interested' | 'No Answer' | 'Call Back';
  notes: string;
  follow_up_date: string | null;
  call_time: string;
}

export interface ExcelUpload {
  id: number;
  file_name: string;
  loan_type_id: number;
  loan_type_name?: string;
  uploaded_by: number;
  uploaded_by_name?: string;
  upload_time: string;
}

export interface DashboardStats {
  totalCustomers: number;
  totalCalls: number;
  interestedCount: number;
  pendingFollowUps: number;
  staffCount: number;
  loanTypesCount: number;
}
