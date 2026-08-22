import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import HRLeaveRequests from "../components/HRLeaveRequests";
import EmployeeList from "../components/EmployeeList";
import HRAttendance from "../components/HRAttendance";

function HRDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>Dayflow</h1>
          <p>HR Management Dashboard</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main>

        <section className="welcome-section">
          <h2>
            Welcome, {user.name}
          </h2>

          <p>
            Manage employees, attendance and leave requests.
          </p>
        </section>

        <section className="dashboard-grid">

          <div className="dashboard-card">
            <h3>Employees</h3>
            <p>View all employees.</p>
          </div>

          <div className="dashboard-card">
            <h3>Attendance</h3>
            <p>
              Monitor employee attendance.
            </p>
          </div>

          <div className="dashboard-card">
            <h3>Leave Management</h3>
            <p>
              Review employee leave requests.
            </p>
          </div>

        </section>

        <EmployeeList />

        <HRAttendance />

        <HRLeaveRequests />

      </main>
    </div>
  );
}

export default HRDashboard;