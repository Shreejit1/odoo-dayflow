function ProfileCard({ user, onViewProfile }) {
  if (!user) {
    return null;
  }

  return (
    <div className="profile-card">
      <div className="profile-avatar">
        {user.name?.charAt(0).toUpperCase()}
      </div>

      <div>
        <h3>{user.name}</h3>

        <p>
          {user.designation || "Employee"}
        </p>

        <p>
          {user.department || "Department not assigned"}
        </p>
      </div>

      <button onClick={onViewProfile}>
        View Profile
      </button>
    </div>
  );
}

export default ProfileCard;