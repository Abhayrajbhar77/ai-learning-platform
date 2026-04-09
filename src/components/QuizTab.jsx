export default function QuizTab({
  question,
  quizAnswer,
  setQuizAnswer,
  submitQuiz,
  currentUser,
}) {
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

  const questionStyle = {
    fontSize: "18px",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "18px",
  };

  const optionBox = (selected) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "14px 16px",
    borderRadius: "14px",
    border: selected ? "2px solid #2563eb" : "1px solid #cbd5e1",
    backgroundColor: selected ? "#eff6ff" : "#ffffff",
    marginBottom: "12px",
    cursor: "pointer",
    transition: "0.2s",
  });

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "18px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 10px 20px rgba(37,99,235,0.2)",
  };

  const resultCard = {
    marginTop: "20px",
    padding: "18px",
    borderRadius: "16px",
    background:
      currentUser?.score > 0
        ? "linear-gradient(135deg, #dcfce7, #f0fdf4)"
        : "linear-gradient(135deg, #fee2e2, #fff1f2)",
    border: "1px solid #e2e8f0",
  };

  return (
    <div>
      <h2 style={sectionTitle}>Quiz</h2>

      <div style={cardStyle}>
        <p style={questionStyle}>{question.question}</p>

        {question.options.map((option) => {
          const selected = quizAnswer === option;

          return (
            <label key={option} style={optionBox(selected)}>
              <input
                type="radio"
                name="quiz"
                value={option}
                checked={selected}
                onChange={(e) => setQuizAnswer(e.target.value)}
              />
              <span style={{ color: "#0f172a", fontWeight: "600" }}>
                {option}
              </span>
            </label>
          );
        })}

        <button onClick={submitQuiz} style={buttonStyle}>
          Submit Quiz
        </button>

        <div style={resultCard}>
          <p
            style={{
              margin: 0,
              fontWeight: "700",
              color: "#0f172a",
              fontSize: "16px",
            }}
          >
            Result: {currentUser?.score}
          </p>
          <p style={{ margin: "8px 0 0 0", color: "#475569" }}>
            {currentUser?.score > 0
              ? "Great job! You selected the correct answer."
              : "Try again and improve your score."}
          </p>
        </div>
      </div>
    </div>
  );
}