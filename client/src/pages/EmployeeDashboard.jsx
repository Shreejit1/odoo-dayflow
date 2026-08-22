import ProfileCard from "../components/ProfileCard";
import AttendanceSummary from "../components/AttendanceSummary";
import LeaveSummary from "../components/LeaveSummary";

function EmployeeDashboard() {
  return (
    <div>
      <h1>Employee Dashboard</h1>

      <ProfileCard />

      <div>
        <AttendanceSummary />
        <LeaveSummary />
      </div>
    </div>
  );
}

export default EmployeeDashboard;