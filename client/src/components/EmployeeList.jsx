import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeDetails from "./EmployeeDetails";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const response = await api.get("/employees/all");

        setEmployees(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load employees"
        );
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, []);

  if (loading) {
    return <p>Loading employees...</p>;
  }

  if (error) {
    return (
      <p className="error-message">
        {error}
      </p>
    );
  }

  if (selectedEmployee) {
    return (
      <EmployeeDetails
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    );
  }

  return (
    <section className="employee-list-section">
      <h2>Employees</h2>

      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee._id}>
                <td>{employee.name}</td>

                <td>{employee.email}</td>

                <td>
                  {employee.department ||
                    "Not assigned"}
                </td>

                <td>
                  {employee.designation ||
                    "Not assigned"}
                </td>

                <td>{employee.role}</td>

                <td>
                  <button
                    onClick={() =>
                      setSelectedEmployee(employee)
                    }
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default EmployeeList;