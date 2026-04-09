import { supabase } from "../supabase";

export default function Login({
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  setCurrentUser,
  setPage,
  goToSignup,
}) {
  const containerStyle = {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e3a8a 45%, #38bdf8 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    padding: "24px",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "460px",
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    padding: "36px",
  };

  const titleStyle = {
    textAlign: "center",
    color: "#0f172a",
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "8px",
  };

  const subtitleStyle = {
    textAlign: "center",
    color: "#475569",
    fontSize: "16px",
    marginBottom: "28px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    color: "#334155",
    marginBottom: "8px",
    fontWeight: "600",
  };

  const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  marginBottom: "18px",
  borderRadius: "14px",
  border: "1px solid #cbd5e1",
  fontSize: "15px",
  outline: "none",
  boxSizing: "border-box",
  backgroundColor: "#f8fafc",
  color: "#0f172a",            
};

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "6px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 10px 20px rgba(37,99,235,0.25)",
  };

  const footerText = {
    marginTop: "22px",
    textAlign: "center",
    color: "#475569",
    fontSize: "14px",
  };

  const linkButtonStyle = {
    border: "none",
    background: "none",
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "14px",
  };

  const topBadgeStyle = {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: "999px",
    backgroundColor: "#dbeafe",
    color: "#1d4ed8",
    fontSize: "12px",
    fontWeight: "700",
    marginBottom: "16px",
  };
  async function login() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Login successful");

      setCurrentUser({
        email: data.user.email,
        name: data.user.user_metadata?.name || data.user.email,
        role: data.user.user_metadata?.role || "student",
        interest: data.user.user_metadata?.interest || "",
        completedCourses: [],
        notes: "",
        score: 0,
        selectedCourse: "",
        progress: {},
      });

      setPage("dashboard");
    }
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: "center" }}>
          <div style={topBadgeStyle}>Smart Learning Portal</div>
        </div>

        <h1 style={titleStyle}>Welcome Back 👋</h1>
        <p style={subtitleStyle}>
          Login to continue your AI learning journey
        </p>

        <label style={labelStyle}>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={loginEmail}
          onChange={(e) => setLoginEmail(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={loginPassword}
          onChange={(e) => setLoginPassword(e.target.value)}
          style={inputStyle}
        />

        <button onClick={login} style={buttonStyle}>
          Login
        </button>

        <p style={footerText}>
          Don’t have an account?{" "}
          <button onClick={goToSignup} style={linkButtonStyle}>
            Create one
          </button>
        </p>
      </div>
    </div>
  );
}