import { useEffect, useState } from "react";
import api from "../services/api";

function HRAttendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAttendance = async () => {
      try {
        const response = await api.get(
          "/attendance/all"
        );

        setAttendance(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load attendance"
        );
      } finally {
        setLoading(false);
      }
    };

    loadAttendance();
  }, []);

  if (loading) {
    return <p>Loading attendance...</p>;
  }

  if (error) {
    return (
      <p className="error-message">
        {error}
      </p>
    );
  }

  return (
    <section className="hr-attendance-section">
      <h2>Employee Attendance</h2>

      {attendance.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((record) => (
              <tr key={record._id}>
                <td>
                  {record.employee?.name ||
                    "Unknown"}
                </td>

                <td>
                  {record.employee?.department ||
                    "Not assigned"}
                </td>

                <td>
                  {new Date(
                    record.date
                  ).toLocaleDateString()}
                </td>

                <td>
                  {record.checkIn
                    ? new Date(
                        record.checkIn
                      ).toLocaleTimeString()
                    : "--"}
                </td>

                <td>
                  {record.checkOut
                    ? new Date(
                        record.checkOut
                      ).toLocaleTimeString()
                    : "--"}
                </td>

                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default HRAttendance;