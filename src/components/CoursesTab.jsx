export default function CoursesTab({
  allCourses,
  currentUser,
  toggleCourse,
}) {
  return (
    <div>
      <h2 style={{ marginTop: 0, marginBottom: "18px", color: "#0f172a", fontSize: "26px" }}>
        Courses
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
        }}
      >
        {allCourses.map((course) => {
          const completed = currentUser?.completedCourses.includes(course.name);

          return (
            <div
              key={course.name}
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "20px",
                padding: "20px",
                boxShadow: "0 10px 20px rgba(15,23,42,0.05)",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "6px 10px",
                  borderRadius: "999px",
                  backgroundColor: "#dbeafe",
                  color: "#1d4ed8",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                {course.tag.toUpperCase()}
              </div>

              <h3 style={{ marginTop: 0, color: "#0f172a" }}>{course.name}</h3>
              <p style={{ color: "#475569", lineHeight: 1.6 }}>
                Build your skills step by step and mark this course complete
                when you finish it.
              </p>

              <button
                onClick={() => toggleCourse(course.name)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  background: completed
                    ? "linear-gradient(135deg, #16a34a, #15803d)"
                    : "linear-gradient(135deg, #2563eb, #1d4ed8)",
                  color: "white",
                  fontWeight: "700",
                  boxShadow: completed
                    ? "0 10px 20px rgba(22,163,74,0.2)"
                    : "0 10px 20px rgba(37,99,235,0.2)",
                }}
              >
                {completed ? "Completed" : "Mark Complete"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}