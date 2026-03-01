# Smart Loan CRM Backend

Production-ready backend API for Smart Loan CRM System.

## Tech Stack

- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcrypt (Password Hashing)
- MVC Architecture

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=production

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smart_loan_crm

JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
```

### 3. Setup Database

Run the SQL schema to create database and tables:

```bash
mysql -u root -p < config/schema.sql
```

Or manually execute the SQL file in MySQL Workbench/phpMyAdmin.

### 4. Start Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile (Protected)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/staff` - Get staff users

### Loan Types
- `GET /api/loan-types` - Get all loan types
- `POST /api/loan-types` - Create loan type (Admin)
- `PUT /api/loan-types/:id` - Update loan type (Admin)
- `DELETE /api/loan-types/:id` - Delete loan type (Admin)

### Customers
- `GET /api/customers` - Get customers (filtered by role)
- `GET /api/customers/:id` - Get customer by ID
- `POST /api/customers` - Create customer (Admin/Manager)
- `PUT /api/customers/:id` - Update customer
- `PATCH /api/customers/:id/status` - Update customer status
- `DELETE /api/customers/:id` - Delete customer (Admin/Manager)

### Call Logs
- `POST /api/call-logs` - Create call log
- `GET /api/call-logs` - Get call logs (filtered by role)
- `GET /api/call-logs/customer/:customerId` - Get logs by customer

### Upload (Admin/Manager)
- `POST /api/upload/excel` - Upload Excel file
- `GET /api/upload/history` - Get upload history

### Reports
- `GET /api/reports/dashboard` - Get dashboard statistics

## Default Admin Credentials

```
Email: admin@crm.com
Password: admin123
```

**Important:** Change the default admin password after first login.

## Excel Upload Format

Excel file should contain the following columns:
- name (required)
- phone (required)
- email (optional)
- address (optional)
- loan_amount (optional)

## Security Features

- JWT token-based authentication
- bcrypt password hashing
- Role-based access control
- Input validation
- Error handling middleware
- CORS enabled

## Project Structure

```
backend/
├── config/
│   ├── database.js
│   └── schema.sql
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── loanTypeController.js
│   ├── customerController.js
│   ├── callLogController.js
│   ├── uploadController.js
│   └── reportController.js
├── models/
│   ├── User.js
│   ├── LoanType.js
│   ├── Customer.js
│   ├── CallLog.js
│   └── ExcelUpload.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── loanTypeRoutes.js
│   ├── customerRoutes.js
│   ├── callLogRoutes.js
│   ├── uploadRoutes.js
│   └── reportRoutes.js
├── middleware/
│   ├── auth.js
│   ├── validator.js
│   └── errorHandler.js
├── uploads/
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Role Permissions

### Admin
- Full access to all features
- Manage users
- Create loan types
- Upload Excel
- View all reports

### Manager
- Upload Excel (loan type required)
- View all customers
- View reports

### Staff
- View assigned customers only
- Update call status
- Add notes
- Set follow-up dates
