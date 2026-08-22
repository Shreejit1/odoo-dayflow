import { useState } from "react";

function LeaveManagement() {
  const [leaveType, setLeaveType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("Not Submitted");

  const applyLeave = (e) => {
    e.preventDefault();

    if (!leaveType || !fromDate || !toDate || !reason) {
      alert("Please fill all fields");
      return;
    }

    setStatus("Pending");
  };

  const approveLeave = () => {
    setStatus("Approved");
  };

  const rejectLeave = () => {
    setStatus("Rejected");
  };

  return (
    <div>
      <h2>Leave Management</h2>

      <h3>Employee - Apply for Leave</h3>

      <form onSubmit={applyLeave}>
        <label>Leave Type</label>

        <select
          value={leaveType}
          onChange={(e) => setLeaveType(e.target.value)}
        >
          <option value="">Select Leave Type</option>
          <option value="Casual Leave">Casual Leave</option>
          <option value="Sick Leave">Sick Leave</option>
          <option value="Earned Leave">Earned Leave</option>
        </select>

        <br />
        <br />

        <label>From Date</label>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        <br />
        <br />

        <label>To Date</label>

        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

        <br />
        <br />

        <label>Reason</label>

        <br />

        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Enter reason for leave"
        />

        <br />
        <br />

        <button type="submit">Apply for Leave</button>
      </form>

      <h3>Leave Status: {status}</h3>

      {status === "Pending" && (
        <div>
          <h3>HR Approval</h3>

          <button onClick={approveLeave}>Approve</button>

          <button onClick={rejectLeave}>Reject</button>
        </div>
      )}
    </div>
  );
}

export default LeaveManagement;