import { useEffect, useState } from "react";
import {
  applyLeave,
  getMyLeaves,
} from "../services/leaveService";

function LeaveRequests() {
  const [leaves, setLeaves] = useState([]);

  const [formData, setFormData] = useState({
    leaveType: "Casual Leave",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadLeaves = async () => {
    try {
      setLoading(true);

      const data = await getMyLeaves();

      setLeaves(data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load leave requests"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaves();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      setSubmitting(true);

      const data = await applyLeave(formData);

      setMessage(data.message);

      setFormData({
        leaveType: "Casual Leave",
        startDate: "",
        endDate: "",
        reason: "",
      });

      await loadLeaves();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to submit leave request"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="leave-section">
      <h2>Leave Management</h2>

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

      <div className="leave-form-card">
        <h3>Apply for Leave</h3>

        <form onSubmit={handleSubmit}>
          <label>
            Leave Type
          </label>

          <select
            name="leaveType"
            value={formData.leaveType}
            onChange={handleChange}
          >
            <option value="Casual Leave">
              Casual Leave
            </option>

            <option value="Sick Leave">
              Sick Leave
            </option>

            <option value="Paid Leave">
              Paid Leave
            </option>

            <option value="Unpaid Leave">
              Unpaid Leave
            </option>
          </select>

          <label>
            Start Date
          </label>

          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
          />

          <label>
            End Date
          </label>

          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            required
          />

          <label>
            Reason
          </label>

          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Enter reason for leave"
            rows="4"
            required
          />

          <button
            type="submit"
            disabled={submitting}
          >
            {submitting
              ? "Submitting..."
              : "Submit Leave Request"}
          </button>
        </form>
      </div>

      <div className="leave-history">
        <h3>My Leave Requests</h3>

        {loading ? (
          <p>Loading leave requests...</p>
        ) : leaves.length === 0 ? (
          <p>No leave requests found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Start</th>
                <th>End</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {leaves.map((leave) => (
                <tr key={leave._id}>
                  <td>{leave.leaveType}</td>

                  <td>
                    {new Date(
                      leave.startDate
                    ).toLocaleDateString()}
                  </td>

                  <td>
                    {new Date(
                      leave.endDate
                    ).toLocaleDateString()}
                  </td>

                  <td>{leave.reason}</td>

                  <td>{leave.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default LeaveRequests;