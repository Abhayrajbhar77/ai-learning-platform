import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { useEffect, useMemo, useState } from "react";

export default function App() {
  const [page, setPage] = useState("login");
  const [dashboardTab, setDashboardTab] = useState("overview");
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupInterest, setSignupInterest] = useState("");
  const [signupRole, setSignupRole] = useState("student");

  const [quizAnswer, setQuizAnswer] = useState("");

  const allCourses = [
    { name: "Python Basics", tag: "python" },
    { name: "Web Development", tag: "web" },
    { name: "Machine Learning", tag: "ai" },
    { name: "Data Structures", tag: "coding" },
    { name: "UI/UX Design", tag: "design" },
  ];

  useEffect(() => {
    const savedUsers = localStorage.getItem("users_data");
    const savedCurrentUser = localStorage.getItem("logged_in_user");

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }

    if (savedCurrentUser) {
      const parsedUser = JSON.parse(savedCurrentUser);
      setCurrentUser(parsedUser);
      setPage("dashboard");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("users_data", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("logged_in_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("logged_in_user");
    }
  }, [currentUser]);

  const progressPercent = useMemo(() => {
    if (!currentUser) return 0;
    return Math.round(
      (currentUser.completedCourses.length / allCourses.length) * 100
    );
  }, [currentUser, allCourses.length]);

  const recommendedCourses = useMemo(() => {
    if (!currentUser) return [];
    const interest = (currentUser.interest || "").toLowerCase();
    let recommended = allCourses.filter((course) =>
      interest.includes(course.tag)
    );

    if (recommended.length === 0) {
      recommended = allCourses.slice(0, 3);
    }

    return recommended;
  }, [currentUser]);

  function signup() {
    if (
      signupName === "" ||
      signupEmail === "" ||
      signupPassword === "" ||
      signupInterest === ""
    ) {
      alert("Please fill all signup fields");
      return;
    }

    const alreadyExists = users.find((u) => u.email === signupEmail);
    if (alreadyExists) {
      alert("User already exists");
      return;
    }

    const newUser = {
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      interest: signupInterest,
      role: signupRole,
      score: 0,
      notes: "",
      completedCourses: [],
      selectedCourse: "",
      progress: {},
    };

    setUsers([...users, newUser]);
    alert("Signup successful! Now login.");
    setSignupName("");
    setSignupEmail("");
    setSignupPassword("");
    setSignupInterest("");
    setSignupRole("student");
    setPage("login");
  }

  function logout() {
    setCurrentUser(null);
    setLoginEmail("");
    setLoginPassword("");
    setQuizAnswer("");
    setPage("login");
  }

  function updateCurrentUser(updatedFields) {
    if (!currentUser) return;

    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);

    const updatedUsers = users.map((u) =>
      u.email === currentUser.email ? updatedUser : u
    );
    setUsers(updatedUsers);
  }

  if (page === "login") {
  return (
    <Login
      loginEmail={loginEmail}
      setLoginEmail={setLoginEmail}
      loginPassword={loginPassword}
      setLoginPassword={setLoginPassword}
      setCurrentUser={setCurrentUser}
      setPage={setPage}
      goToSignup={() => setPage("signup")}
    />
  );
}

if (page === "signup") {
  return (
    <Signup
      signupName={signupName}
      setSignupName={setSignupName}
      signupEmail={signupEmail}
      setSignupEmail={setSignupEmail}
      signupPassword={signupPassword}
      setSignupPassword={setSignupPassword}
      signupInterest={signupInterest}
      setSignupInterest={setSignupInterest}
      signupRole={signupRole}
      setSignupRole={setSignupRole}
      setPage={setPage}
      goToLogin={() => setPage("login")}
    />
  );
}

  return (
    <Dashboard
      currentUser={currentUser}
      users={users}
      dashboardTab={dashboardTab}
      setDashboardTab={setDashboardTab}
      logout={logout}
      updateCurrentUser={updateCurrentUser}
    />
  );
}