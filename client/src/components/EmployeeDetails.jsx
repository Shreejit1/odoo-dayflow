function EmployeeDetails({ employee, onClose }) {
  if (!employee) {
    return null;
  }

  return (
    <div className="employee-details-card">
      <button onClick={onClose}>
        ← Back to Employees
      </button>

      <div className="profile-avatar">
        {employee.name?.charAt(0).toUpperCase()}
      </div>

      <h2>{employee.name}</h2>

      <p>{employee.email}</p>

      <div className="profile-details">
        <div>
          <strong>Employee ID</strong>
          <span>
            {employee.employeeId || "Not assigned"}
          </span>
        </div>

        <div>
          <strong>Department</strong>
          <span>
            {employee.department || "Not assigned"}
          </span>
        </div>

        <div>
          <strong>Designation</strong>
          <span>
            {employee.designation || "Not assigned"}
          </span>
        </div>

        <div>
          <strong>Phone</strong>
          <span>
            {employee.phone || "Not provided"}
          </span>
        </div>

        <div>
          <strong>Role</strong>
          <span>{employee.role}</span>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;