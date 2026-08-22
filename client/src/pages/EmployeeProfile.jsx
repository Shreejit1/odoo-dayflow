import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { updateProfile } from "../services/authService";

function EmployeeProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    department: user?.department || "",
    designation: user?.designation || "",
  });

  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!user) {
    return <p>Loading profile...</p>;
  }

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSave = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      const data = await updateProfile(formData);

      localStorage.setItem(
        "dayflow_user",
        JSON.stringify(data.user)
      );

      setMessage("Profile updated successfully");
      setEditing(false);

      window.location.reload();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to update profile"
      );
    }
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <button onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>

        <h1>My Profile</h1>
      </header>

      <main className="profile-container">
        <div className="profile-card">
          <div className="profile-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <h2>{user.name}</h2>
          <p>{user.role}</p>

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

          {!editing ? (
            <>
              <div className="profile-details">
                <div>
                  <strong>Employee ID</strong>
                  <span>
                    {user.employeeId || "Not assigned"}
                  </span>
                </div>

                <div>
                  <strong>Email</strong>
                  <span>{user.email}</span>
                </div>

                <div>
                  <strong>Department</strong>
                  <span>
                    {user.department || "Not assigned"}
                  </span>
                </div>

                <div>
                  <strong>Designation</strong>
                  <span>
                    {user.designation || "Not assigned"}
                  </span>
                </div>

                <div>
                  <strong>Phone</strong>
                  <span>
                    {user.phone || "Not provided"}
                  </span>
                </div>

                <div>
                  <strong>Role</strong>
                  <span>{user.role}</span>
                </div>
              </div>

              <button onClick={() => setEditing(true)}>
                Edit Profile
              </button>
            </>
          ) : (
            <form onSubmit={handleSave}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
              />

              <input
                type="text"
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
              />

              <input
                type="text"
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
              />

              <button type="submit">
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default EmployeeProfile;