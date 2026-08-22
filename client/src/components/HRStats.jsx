import { useEffect, useState } from "react";
import { getHRStats } from "../services/dashboardService";

function HRStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getHRStats();

        setStats(data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load dashboard statistics"
        );
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return <p>Loading dashboard statistics...</p>;
  }

  if (error) {
    return (
      <p className="error-message">
        {error}
      </p>
    );
  }

  return (
    <section className="hr-stats">
      <div className="stat-card">
        <h3>Total Employees</h3>
        <strong>{stats.totalEmployees}</strong>
      </div>

      <div className="stat-card">
        <h3>Present Today</h3>
        <strong>{stats.presentToday}</strong>
      </div>

      <div className="stat-card">
        <h3>Absent Today</h3>
        <strong>{stats.absentToday}</strong>
      </div>

      <div className="stat-card">
        <h3>Pending Leaves</h3>
        <strong>{stats.pendingLeaves}</strong>
      </div>

      <div className="stat-card">
        <h3>Approved Leaves</h3>
        <strong>{stats.approvedLeaves}</strong>
      </div>

      <div className="stat-card">
        <h3>Rejected Leaves</h3>
        <strong>{stats.rejectedLeaves}</strong>
      </div>
    </section>
  );
}

export default HRStats;