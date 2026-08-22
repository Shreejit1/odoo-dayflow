import { useEffect, useState } from "react";
import {
  checkIn,
  checkOut,
  getMyAttendance,
} from "../services/attendanceService";

function AttendanceSummary() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAttendance = async () => {
    try {
      setLoading(true);

      const data = await getMyAttendance();

      setAttendance(data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load attendance"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  const handleCheckIn = async () => {
    try {
      setActionLoading(true);
      setMessage("");
      setError("");

      const data = await checkIn();

      setMessage(data.message);

      await loadAttendance();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Check-in failed"
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    try {
      setActionLoading(true);
      setMessage("");
      setError("");

      const data = await checkOut();

      setMessage(data.message);

      await loadAttendance();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Check-out failed"
      );
    } finally {
      setActionLoading(false);
    }
  };

  const today = attendance[0];

  return (
    <div className="attendance-summary">
      <h2>Attendance</h2>

      {message && (
        <p className="success-message">
          {message}
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {loading ? (
        <p>Loading attendance...</p>
      ) : (
        <>
          <div className="attendance-actions">
            <button
              onClick={handleCheckIn}
              disabled={
                actionLoading || !!today?.checkIn
              }
            >
              {today?.checkIn
                ? "Checked In"
                : "Check In"}
            </button>

            <button
              onClick={handleCheckOut}
              disabled={
                actionLoading ||
                !today?.checkIn ||
                !!today?.checkOut
              }
            >
              {today?.checkOut
                ? "Checked Out"
                : "Check Out"}
            </button>
          </div>

          <div className="today-attendance">
            <h3>Today's Attendance</h3>

            <p>
              <strong>Status:</strong>{" "}
              {today?.status || "Not marked"}
            </p>

            <p>
              <strong>Check In:</strong>{" "}
              {today?.checkIn
                ? new Date(
                    today.checkIn
                  ).toLocaleTimeString()
                : "--"}
            </p>

            <p>
              <strong>Check Out:</strong>{" "}
              {today?.checkOut
                ? new Date(
                    today.checkOut
                  ).toLocaleTimeString()
                : "--"}
            </p>
          </div>

          <h3>Attendance History</h3>

          {attendance.length === 0 ? (
            <p>No attendance records found.</p>
          ) : (
            <div className="attendance-table">
              <table>
                <thead>
                  <tr>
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
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AttendanceSummary;