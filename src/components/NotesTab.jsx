export default function NotesTab({ currentUser, updateCurrentUser }) {
  const sectionTitle = {
    marginTop: 0,
    marginBottom: "18px",
    color: "#0f172a",
    fontSize: "24px",
  };

  const cardStyle = {
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "20px",
    padding: "22px",
    boxShadow: "0 10px 20px rgba(15,23,42,0.05)",
  };

  const helperStyle = {
    marginTop: 0,
    marginBottom: "16px",
    color: "#475569",
    fontSize: "14px",
    lineHeight: 1.6,
  };

  const textareaStyle = {
    width: "100%",
    minHeight: "220px",
    padding: "16px",
    borderRadius: "16px",
    border: "1px solid #cbd5e1",
    boxSizing: "border-box",
    fontSize: "15px",
    backgroundColor: "#ffffff",
    color: "#0f172a",
    outline: "none",
    resize: "vertical",
    lineHeight: 1.6,
  };

  const badgeStyle = {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: "999px",
    backgroundColor: "#dbeafe",
    color: "#1d4ed8",
    fontSize: "12px",
    fontWeight: "700",
    marginBottom: "12px",
  };

  return (
    <div>
      <h2 style={sectionTitle}>Notes</h2>

      <div style={cardStyle}>
        <div style={badgeStyle}>Personal Learning Notes</div>

        <p style={helperStyle}>
          Write key points, revision notes, and reminders here. Your notes are
          saved for your account in this browser.
        </p>

        <textarea
          placeholder="Write your notes here..."
          rows="6"
          value={currentUser?.notes || ""}
          onChange={(e) => updateCurrentUser({ notes: e.target.value })}
          style={textareaStyle}
        ></textarea>
      </div>
    </div>
  );
}