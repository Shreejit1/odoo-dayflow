import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeDetails from "./EmployeeDetails";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [role, setRole] = useState("All");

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

  const departments = [
    "All",
    ...new Set(
      employees
        .map((employee) => employee.department)
        .filter(Boolean)
    ),
  ];

  const roles = [
    "All",
    ...new Set(
      employees
        .map((employee) => employee.role)
        .filter(Boolean)
    ),
  ];

  const filteredEmployees = employees.filter(
    (employee) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        employee.name
          ?.toLowerCase()
          .includes(searchText) ||
        employee.email
          ?.toLowerCase()
          .includes(searchText) ||
        employee.employeeId
          ?.toLowerCase()
          .includes(searchText);

      const matchesDepartment =
        department === "All" ||
        employee.department === department;

      const matchesRole =
        role === "All" ||
        employee.role === role;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesRole
      );
    }
  );

  return (
    <section className="employee-list-section">
      <h2>Employees</h2>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search employee..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />

        <select
          value={department}
          onChange={(event) =>
            setDepartment(event.target.value)
          }
        >
          {departments.map((item) => (
            <option key={item} value={item}>
              {item === "All"
                ? "All Departments"
                : item}
            </option>
          ))}
        </select>

        <select
          value={role}
          onChange={(event) =>
            setRole(event.target.value)
          }
        >
          {roles.map((item) => (
            <option key={item} value={item}>
              {item === "All"
                ? "All Roles"
                : item}
            </option>
          ))}
        </select>
      </div>

      {filteredEmployees.length === 0 ? (
        <p>No matching employees found.</p>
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
            {filteredEmployees.map((employee) => (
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