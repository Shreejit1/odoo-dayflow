# Dayflow — Human Resource Management System

Dayflow is a full-stack Human Resource Management System (HRMS) designed to simplify employee management, attendance tracking, leave management, and HR operations.

The application provides separate functionality for employees and HR/Admin users with role-based access control.

---

## 🚀 Features

### 👨‍💼 Employee Features

- Employee registration and login
- JWT-based authentication
- Protected employee dashboard
- Employee profile
- Edit employee profile
- Employee attendance
  - Check-in
  - Check-out
  - Attendance history
- Leave management
  - Apply for leave
  - View leave history
  - Track leave status
- Role-based access control

### 👩‍💼 HR/Admin Features

- HR dashboard
- HR dashboard statistics
- View all employees
- Search employees
- Filter employees by department and role
- View employee details
- View employee attendance
- Search/filter attendance
- View employee leave requests
- Approve leave requests
- Reject leave requests
- Role-protected HR APIs

### 🔐 Security

- JWT authentication
- Protected routes
- Role-based authorization
- Password authentication
- Environment variables for sensitive configuration
- HR/Admin-only backend APIs

---

## 🛠️ Technology Stack

### Frontend

- React
- React Router
- Axios
- Vite
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Nodemon

### Database

- MongoDB Atlas

---

## 📁 Project Structure

```text
odoo-dayflow/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AttendanceSummary.jsx
│   │   │   ├── EmployeeDetails.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── EmployeeProfile.jsx
│   │   │   ├── HRAttendance.jsx
│   │   │   ├── HRLeaveRequests.jsx
│   │   │   ├── HRStats.jsx
│   │   │   ├── LeaveRequests.jsx
│   │   │   ├── ProfileCard.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── RoleRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── EmployeeDashboard.jsx
│   │   │   ├── EmployeeProfile.jsx
│   │   │   ├── HRDashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── NotFound.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── attendanceService.js
│   │   │   ├── authService.js
│   │   │   ├── dashboardService.js
│   │   │   └── leaveService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── attendanceController.js
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   ├── employeeController.js
│   │   └── leaveController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── models/
│   │   ├── Attendance.js
│   │   ├── Leave.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── attendanceRoutes.js
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── employeeRoutes.js
│   │   └── leaveRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
