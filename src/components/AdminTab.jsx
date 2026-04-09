export default function AdminTab({ users }) {
  const sectionTitle = {
    marginTop: 0,
    marginBottom: "8px",
    color: "#0f172a",
    fontSize: "30px",
    fontWeight: "800",
  };

  const sectionText = {
    marginTop: 0,
    marginBottom: "22px",
    color: "#64748b",
    fontSize: "15px",
  };

  const topCardStyle = {
    background: "linear-gradient(135deg, #dbeafe, #eff6ff)",
    border: "1px solid #bfdbfe",
    borderRadius: "22px",
    padding: "22px",
    marginBottom: "22px",
    boxShadow: "0 14px 28px rgba(37,99,235,0.10)",
  };

  const usersGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "18px",
  };

  const userCardStyle = {
    background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
    border: "1px solid #e2e8f0",
    borderRadius: "22px",
    padding: "20px",
    boxShadow: "0 12px 30px rgba(15,23,42,0.05)",
  };

  const labelStyle = {
    color: "#64748b",
    fontSize: "12px",
    fontWeight: "800",
    marginBottom: "4px",
    textTransform: "uppercase",
    letterSpacing: "0.4px",
  };

  const valueStyle = {
    color: "#0f172a",
    fontSize: "15px",
    marginBottom: "12px",
    fontWeight: "600",
  };

  const roleBadge = (role) => ({
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: "999px",
    backgroundColor: role === "admin" ? "#fee2e2" : "#dcfce7",
    color: role === "admin" ? "#b91c1c" : "#15803d",
    fontSize: "12px",
    fontWeight: "800",
    marginBottom: "14px",
  });

  return (
    <div>
      <h2 style={sectionTitle}>Admin Panel</h2>
      <p style={sectionText}>
        View platform users, course completion stats, and learning progress.
      </p>

      <div style={topCardStyle}>
        <h3 style={{ margin: "0 0 10px 0", color: "#1e3a8a", fontWeight: "800" }}>
          Platform Overview
        </h3>
        <p style={{ margin: 0, color: "#334155", fontSize: "15px" }}>
          Total registered users: <strong>{users.length}</strong>
        </p>
      </div>

      <div style={usersGridStyle}>
        {users.map((user) => (
          <div key={user.email} style={userCardStyle}>
            <div style={roleBadge(user.role)}>{user.role?.toUpperCase()}</div>

            <div style={labelStyle}>Name</div>
            <div style={valueStyle}>{user.name}</div>

            <div style={labelStyle}>Email</div>
            <div style={valueStyle}>{user.email}</div>

            <div style={labelStyle}>Interest</div>
            <div style={valueStyle}>{user.interest || "Not set"}</div>

            <div style={labelStyle}>Completed Courses</div>
            <div style={valueStyle}>{user.completedCourses?.length || 0}</div>

            <div style={labelStyle}>Quiz Score</div>
            <div style={valueStyle}>{user.score || 0}</div>

            <div style={labelStyle}>Selected Course</div>
            <div style={valueStyle}>{user.selectedCourse || "Not selected"}</div>

            <div style={labelStyle}>Course Progress</div>
            <div style={{ ...valueStyle, marginBottom: 0 }}>
              {user.progress && Object.keys(user.progress).length > 0 ? (
                Object.entries(user.progress).map(([courseName, data]) => (
                  <div
                    key={courseName}
                    style={{
                      marginBottom: "10px",
                      padding: "10px 12px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: "14px",
                    }}
                  >
                    <div style={{ fontWeight: "700", color: "#0f172a", marginBottom: "4px" }}>
                      {courseName}
                    </div>
                    <div style={{ color: "#475569", fontSize: "14px" }}>
                      {data.score}/{data.total} · {data.completed ? "Completed" : "In Progress"}
                    </div>
                  </div>
                ))
              ) : (
                "No progress yet"
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}