import { useEffect, useState } from "react";
import {
  checkIn,
  checkOut,
  getMyAttendance,
} from "../services/attendanceService";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadAttendance = async () => {
    try {
      const data = await getMyAttendance();

      // Backend returns the attendance array directly
      setAttendance(data || []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load attendance");
    }
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  const handleCheckIn = async () => {
    try {
      setLoading(true);

      const data = await checkIn();

      setMessage(data.message || "Checked in successfully");

      await loadAttendance();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Check-in failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    try {
      setLoading(true);

      const data = await checkOut();

      setMessage(data.message || "Checked out successfully");

      await loadAttendance();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Check-out failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>My Attendance</h1>

      <div style={{ margin: "30px" }}>
        <button
          onClick={handleCheckIn}
          disabled={loading}
          style={{ marginRight: "10px" }}
        >
          Check In
        </button>

        <button
          onClick={handleCheckOut}
          disabled={loading}
        >
          Check Out
        </button>
      </div>

      {message && <p>{message}</p>}

      <h2>Attendance History</h2>

      {attendance.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <div>
          {attendance.map((record) => (
            <div key={record._id}>
              <p>
                Date:{" "}
                {new Date(record.date).toLocaleDateString()}
              </p>

              <p>Status: {record.status}</p>

              <p>
                Check In:{" "}
                {record.checkIn
                  ? new Date(record.checkIn).toLocaleTimeString()
                  : "Not checked in"}
              </p>

              <p>
                Check Out:{" "}
                {record.checkOut
                  ? new Date(record.checkOut).toLocaleTimeString()
                  : "Not checked out"}
              </p>

              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Attendance;