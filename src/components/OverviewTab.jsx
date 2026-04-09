export default function OverviewTab({
  currentUser,
  progressPercent,
  recommendedCourses,
}) {
  const statCard = (gradient) => ({
    background: gradient,
    borderRadius: "22px",
    padding: "22px",
    border: "1px solid rgba(255,255,255,0.7)",
    boxShadow: "0 14px 30px rgba(15,23,42,0.08)",
  });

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

  const cardStyle = {
    background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
    border: "1px solid #e2e8f0",
    borderRadius: "22px",
    padding: "22px",
    boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
    marginBottom: "22px",
  };

  const progressBarOuter = {
    width: "100%",
    backgroundColor: "#e2e8f0",
    borderRadius: "999px",
    height: "14px",
    overflow: "hidden",
    marginTop: "12px",
  };

  const progressBarInner = {
    width: `${progressPercent}%`,
    background: "linear-gradient(90deg, #2563eb, #7c3aed)",
    height: "100%",
    borderRadius: "999px",
    transition: "0.3s ease",
  };

  return (
    <div>
      <h2 style={sectionTitle}>Overview</h2>
      <p style={sectionText}>
        Track your learning progress, performance, and AI-based recommendations.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div style={statCard("linear-gradient(135deg, #dbeafe, #eff6ff)")}>
          <div style={{ fontSize: "13px", color: "#1e3a8a", fontWeight: "700" }}>
            Courses Completed
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: "800",
              color: "#0f172a",
              marginTop: "10px",
            }}
          >
            {currentUser?.completedCourses?.length || 0}
          </div>
        </div>

        <div style={statCard("linear-gradient(135deg, #cffafe, #ecfeff)")}>
          <div style={{ fontSize: "13px", color: "#0f766e", fontWeight: "700" }}>
            Latest Quiz Score
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: "800",
              color: "#0f172a",
              marginTop: "10px",
            }}
          >
            {currentUser?.score || 0}
          </div>
        </div>

        <div style={statCard("linear-gradient(135deg, #dcfce7, #f0fdf4)")}>
          <div style={{ fontSize: "13px", color: "#166534", fontWeight: "700" }}>
            Progress
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: "800",
              color: "#0f172a",
              marginTop: "10px",
            }}
          >
            {progressPercent}%
          </div>
        </div>
      </div>

      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <div>
            <h3 style={{ margin: 0, color: "#0f172a", fontSize: "20px", fontWeight: "800" }}>
              Learning Progress
            </h3>
            <p style={{ margin: "8px 0 0 0", color: "#64748b", fontSize: "14px" }}>
              See how much of your learning journey you have completed.
            </p>
          </div>
          <div
            style={{
              padding: "6px 12px",
              borderRadius: "999px",
              background: "#eff6ff",
              color: "#1d4ed8",
              fontSize: "13px",
              fontWeight: "800",
            }}
          >
            {progressPercent}% Complete
          </div>
        </div>

        <div style={progressBarOuter}>
          <div style={progressBarInner}></div>
        </div>
      </div>

      <div style={cardStyle}>
        <h3 style={{ marginTop: 0, marginBottom: "14px", color: "#0f172a", fontWeight: "800" }}>
          AI Recommended Courses
        </h3>

        {recommendedCourses?.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "14px",
            }}
          >
            {recommendedCourses.map((course) => (
              <div
                key={course.name}
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "18px",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    padding: "5px 10px",
                    borderRadius: "999px",
                    background: "#dbeafe",
                    color: "#1d4ed8",
                    fontSize: "12px",
                    fontWeight: "700",
                    marginBottom: "10px",
                  }}
                >
                  {course.tag.toUpperCase()}
                </div>
                <div style={{ fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
                  {course.name}
                </div>
                <div style={{ color: "#64748b", fontSize: "14px", lineHeight: 1.5 }}>
                  Recommended based on your interest in{" "}
                  <strong>{currentUser?.interest || "learning"}</strong>.
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#64748b", marginBottom: 0 }}>No recommendations yet.</p>
        )}
      </div>

      <div style={cardStyle}>
        <h3 style={{ marginTop: 0, marginBottom: "14px", color: "#0f172a", fontWeight: "800" }}>
          Course Progress Record
        </h3>

        {currentUser?.progress && Object.keys(currentUser.progress).length > 0 ? (
          <div style={{ display: "grid", gap: "12px" }}>
            {Object.entries(currentUser.progress).map(([courseName, data]) => (
              <div
                key={courseName}
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "8px",
                  }}
                >
                  <h4 style={{ margin: 0, color: "#0f172a", fontSize: "16px" }}>
                    {courseName}
                  </h4>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: "800",
                      background: data.completed ? "#dcfce7" : "#fef3c7",
                      color: data.completed ? "#166534" : "#92400e",
                    }}
                  >
                    {data.completed ? "Completed" : "In Progress"}
                  </span>
                </div>

                <p style={{ margin: "0 0 6px 0", color: "#475569" }}>
                  Score: <strong>{data.score}</strong> / {data.total}
                </p>
                <p style={{ margin: 0, color: "#475569" }}>
                  Difficulty: <strong>{data.difficulty || "Not set"}</strong>
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#64748b", marginBottom: 0 }}>No course progress yet.</p>
        )}
      </div>
    </div>
  );
}