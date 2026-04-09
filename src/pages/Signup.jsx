import { supabase } from "../supabase";

export default function Signup({
  signupName,
  setSignupName,
  signupEmail,
  setSignupEmail,
  signupPassword,
  setSignupPassword,
  signupInterest,
  setSignupInterest,
  signupRole,
  setSignupRole,
  setPage,
  goToLogin,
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
    maxWidth: "500px",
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

  async function signup() {
    if (
      !signupName ||
      !signupEmail ||
      !signupPassword ||
      !signupInterest
    ) {
      alert("Please fill all signup fields");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: signupEmail,
      password: signupPassword,
      options: {
        data: {
          name: signupName,
          interest: signupInterest,
          role: signupRole,
        },
      },
    });

    if (error) {
      alert(error.message);
      return;
    }

    if (data?.user) {
      alert("Signup successful! Please login.");
      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
      setSignupInterest("");
      setSignupRole("student");
      setPage("login");
    }
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: "center" }}>
          <div style={topBadgeStyle}>Create New Account</div>
        </div>

        <h1 style={titleStyle}>Join the Platform 🚀</h1>
        <p style={subtitleStyle}>
          Create your account and start learning with AI guidance
        </p>

        <label style={labelStyle}>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={signupName}
          onChange={(e) => setSignupName(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={signupEmail}
          onChange={(e) => setSignupEmail(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Password</label>
        <input
          type="password"
          placeholder="Create a password"
          value={signupPassword}
          onChange={(e) => setSignupPassword(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Learning Interest</label>
        <input
          type="text"
          placeholder="python, web, ai, coding, design"
          value={signupInterest}
          onChange={(e) => setSignupInterest(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Role</label>
        <select
          value={signupRole}
          onChange={(e) => setSignupRole(e.target.value)}
          style={inputStyle}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={signup} style={buttonStyle}>
          Create Account
        </button>

        <p style={footerText}>
          Already have an account?{" "}
          <button onClick={goToLogin} style={linkButtonStyle}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
}