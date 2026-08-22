import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import AttendanceSummary from "../components/AttendanceSummary";
import ProfileCard from "../components/ProfileCard";
import LeaveRequests from "../components/LeaveRequests";

function EmployeeDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return <p>Loading employee data...</p>;
  }

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>Dayflow</h1>
          <p>Employee Dashboard</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main>

        <section className="welcome-section">
          <h2>Welcome, {user.name}</h2>

          <p>
            Here is your employee overview.
          </p>
        </section>

        <section className="dashboard-grid">

          <ProfileCard
            user={user}
            onViewProfile={() => navigate("/profile")}
          />

        </section>

        <AttendanceSummary />

        <LeaveRequests />

      </main>
    </div>
  );
}

export default EmployeeDashboard;