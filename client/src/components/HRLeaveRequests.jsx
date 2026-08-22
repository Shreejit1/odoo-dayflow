import { useEffect, useState } from "react";
import api from "../services/api";

function HRLeaveRequests() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLeaves = async () => {
    try {
      setLoading(true);

      const response = await api.get("/leaves/all");

      setLeaves(response.data);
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

  const updateStatus = async (id, status) => {
    try {
      await api.put(
        `/leaves/${id}/status`,
        { status }
      );

      await loadLeaves();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to update leave status"
      );
    }
  };

  if (loading) {
    return <p>Loading leave requests...</p>;
  }

  return (
    <section className="hr-leave-section">
      <h2>Leave Requests</h2>

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {leaves.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Leave Type</th>
              <th>Start</th>
              <th>End</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map((leave) => (
              <tr key={leave._id}>
                <td>
                  {leave.employee?.name || "Unknown"}
                </td>

                <td>
                  {leave.employee?.department ||
                    "Not assigned"}
                </td>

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

                <td>
                  {leave.status === "Pending" && (
                    <>
                      <button
                        onClick={() =>
                          updateStatus(
                            leave._id,
                            "Approved"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            leave._id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {leave.status !== "Pending" && (
                    <span>
                      {leave.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default HRLeaveRequests;