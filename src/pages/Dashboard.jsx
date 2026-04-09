import { useMemo, useState } from "react";
import OverviewTab from "../components/OverviewTab";
import CoursesTab from "../components/CoursesTab";
import NotesTab from "../components/NotesTab";
import AdminTab from "../components/AdminTab";

const allCourses = [
  { name: "Python Basics", tag: "python" },
  { name: "Web Development", tag: "web" },
  { name: "Machine Learning", tag: "ai" },
  { name: "Data Structures", tag: "coding" },
  { name: "UI/UX Design", tag: "design" },
];

const courseQuizzes = {
  "Python Basics": {
    easy: [
      { question: "Python is a?", options: ["Programming language", "Browser", "Database", "Game"], correct: "Programming language" },
      { question: "Which symbol is used for comments in Python?", options: ["//", "#", "/*", "<!--"], correct: "#" },
      { question: "Which keyword prints output in Python?", options: ["echo", "console.log", "print", "write"], correct: "print" },
      { question: "What is the correct file extension for Python?", options: [".js", ".py", ".java", ".txt"], correct: ".py" },
      { question: "Which of these is a valid Python variable name?", options: ["2var", "my-var", "my_var", "var!"], correct: "my_var" },
    ],
    medium: [
      { question: "Which keyword defines a function in Python?", options: ["func", "define", "def", "function"], correct: "def" },
      { question: "Which data type stores text in Python?", options: ["int", "str", "bool", "list"], correct: "str" },
      { question: "What does len() do in Python?", options: ["Converts to lowercase", "Returns length", "Loops over items", "Sorts a list"], correct: "Returns length" },
      { question: "Which loop is used when the number of iterations is unknown?", options: ["for", "while", "do-while", "foreach"], correct: "while" },
      { question: "What does the 'append' method do to a list?", options: ["Removes last item", "Adds item to end", "Sorts the list", "Reverses the list"], correct: "Adds item to end" },
    ],
    hard: [
      { question: "Which Python feature lets you create a list in one line?", options: ["Loop block", "List comprehension", "Tuple mapping", "Inline array"], correct: "List comprehension" },
      { question: "What is a Python decorator used for?", options: ["Styling output", "Modifying function behavior", "Creating classes", "Handling errors"], correct: "Modifying function behavior" },
      { question: "What does *args do in a function definition?", options: ["Passes keyword args", "Passes variable positional args", "Multiplies arguments", "Creates a generator"], correct: "Passes variable positional args" },
      { question: "Which method is used to handle exceptions in Python?", options: ["catch", "try-except", "handle", "rescue"], correct: "try-except" },
      { question: "What is the difference between a list and a tuple?", options: ["Tuples use square brackets", "Lists are immutable", "Tuples are immutable", "No difference"], correct: "Tuples are immutable" },
    ],
  },

  "Web Development": {
    easy: [
      { question: "HTML is used for?", options: ["Structure", "Styling", "Database", "Hosting"], correct: "Structure" },
      { question: "CSS is used for?", options: ["Styling", "Login", "Backend", "Testing"], correct: "Styling" },
      { question: "Which tag creates a hyperlink in HTML?", options: ["<link>", "<a>", "<href>", "<nav>"], correct: "<a>" },
      { question: "Which attribute sets the link destination?", options: ["src", "href", "url", "link"], correct: "href" },
      { question: "Which tag is used for the largest heading in HTML?", options: ["<h6>", "<heading>", "<h1>", "<title>"], correct: "<h1>" },
    ],
    medium: [
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Transfer Machine Language", "Hyper Tool Multi Language", "Home Tool Markup Language"], correct: "Hyper Text Markup Language" },
      { question: "Which language adds interactivity to websites?", options: ["HTML", "CSS", "JavaScript", "SQL"], correct: "JavaScript" },
      { question: "What does 'responsive design' mean?", options: ["Fast loading pages", "Works on any screen size", "Uses animations", "Has a dark mode"], correct: "Works on any screen size" },
      { question: "Which CSS property changes text color?", options: ["font-color", "text-color", "color", "foreground"], correct: "color" },
      { question: "What is the box model in CSS?", options: ["A 3D layout system", "Content, padding, border, margin", "Grid-based layout", "Flexbox container"], correct: "Content, padding, border, margin" },
    ],
    hard: [
      { question: "Which CSS layout system is one-dimensional?", options: ["Grid", "Flexbox", "Table", "Float only"], correct: "Flexbox" },
      { question: "What does the 'async' attribute do on a script tag?", options: ["Runs script after page loads", "Loads script asynchronously", "Defers execution", "Disables caching"], correct: "Loads script asynchronously" },
      { question: "What is the purpose of semantic HTML?", options: ["Faster rendering", "Meaningful structure for accessibility/SEO", "Prettier code", "Smaller file sizes"], correct: "Meaningful structure for accessibility/SEO" },
      { question: "What is CSS specificity?", options: ["Animation speed", "Rule priority when styles conflict", "Font scaling system", "Grid column count"], correct: "Rule priority when styles conflict" },
      { question: "Which HTTP method is used to update a resource?", options: ["GET", "POST", "PUT", "DELETE"], correct: "PUT" },
    ],
  },

  "Machine Learning": {
    easy: [
      { question: "Machine learning works mainly with?", options: ["Data", "Paint", "Hardware", "Keyboard"], correct: "Data" },
      { question: "A model learns from?", options: ["Dataset", "Speaker", "Mouse", "Folder name"], correct: "Dataset" },
      { question: "Which is a popular ML library in Python?", options: ["React", "Scikit-learn", "Django", "jQuery"], correct: "Scikit-learn" },
      { question: "What does 'label' mean in supervised learning?", options: ["Feature name", "Expected output", "Training set size", "Column header"], correct: "Expected output" },
      { question: "Which type of ML uses labeled data?", options: ["Unsupervised", "Reinforcement", "Supervised", "Generative"], correct: "Supervised" },
    ],
    medium: [
      { question: "Machine learning is mainly used to?", options: ["Learn patterns from data", "Build only hardware", "Draw manually", "Type faster"], correct: "Learn patterns from data" },
      { question: "What does model training mean?", options: ["Teaching a system using data", "Cleaning a keyboard", "Installing Windows", "Changing font size"], correct: "Teaching a system using data" },
      { question: "What is a feature in ML?", options: ["A bug in the model", "An input variable used for prediction", "The output result", "A model parameter"], correct: "An input variable used for prediction" },
      { question: "What is the train-test split used for?", options: ["Cleaning data", "Evaluating model performance", "Visualizing data", "Selecting features"], correct: "Evaluating model performance" },
      { question: "What does accuracy measure in classification?", options: ["Speed of training", "Proportion of correct predictions", "Data quality", "Model size"], correct: "Proportion of correct predictions" },
    ],
    hard: [
      { question: "Which issue happens when a model memorizes training data too much?", options: ["Overfitting", "Styling", "Compiling", "Normalization only"], correct: "Overfitting" },
      { question: "What does gradient descent do?", options: ["Classifies data", "Minimizes the loss function", "Splits the dataset", "Encodes labels"], correct: "Minimizes the loss function" },
      { question: "What is a confusion matrix used for?", options: ["Visualizing neural networks", "Evaluating classification results", "Selecting hyperparameters", "Feature scaling"], correct: "Evaluating classification results" },
      { question: "Which technique reduces overfitting by randomly dropping neurons?", options: ["Batch normalization", "Dropout", "Pooling", "Convolution"], correct: "Dropout" },
      { question: "What does the 'learning rate' control in training?", options: ["Dataset size", "Size of weight update steps", "Number of layers", "Training duration"], correct: "Size of weight update steps" },
    ],
  },

  "Data Structures": {
    easy: [
      { question: "A stack follows?", options: ["LIFO", "FIFO", "Random", "Sorted order only"], correct: "LIFO" },
      { question: "A queue follows?", options: ["FIFO", "LIFO", "Binary", "Recursive"], correct: "FIFO" },
      { question: "Which structure stores elements in contiguous memory?", options: ["Linked list", "Tree", "Array", "Graph"], correct: "Array" },
      { question: "What is the index of the first element in an array?", options: ["1", "-1", "0", "Depends on language"], correct: "0" },
      { question: "Which structure uses nodes and pointers?", options: ["Array", "Linked list", "Stack", "Queue"], correct: "Linked list" },
    ],
    medium: [
      { question: "Which data structure follows FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], correct: "Queue" },
      { question: "Which data structure follows LIFO?", options: ["Queue", "Array", "Stack", "Linked list"], correct: "Stack" },
      { question: "What is the time complexity of binary search?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], correct: "O(log n)" },
      { question: "What is a hash table used for?", options: ["Sorting elements", "Fast key-value lookups", "Tree traversal", "Graph search"], correct: "Fast key-value lookups" },
      { question: "Which traversal visits root first in a binary tree?", options: ["In-order", "Post-order", "Pre-order", "Level-order"], correct: "Pre-order" },
    ],
    hard: [
      { question: "Which structure is commonly used for hierarchical data?", options: ["Tree", "Queue", "Stack", "Array only"], correct: "Tree" },
      { question: "What is the worst-case complexity of quicksort?", options: ["O(log n)", "O(n log n)", "O(n²)", "O(n)"], correct: "O(n²)" },
      { question: "What is a balanced BST used for?", options: ["Faster hashing", "Guaranteed O(log n) search", "Storing graphs", "Circular queues"], correct: "Guaranteed O(log n) search" },
      { question: "What problem does dynamic programming solve?", options: ["Parallel processing", "Overlapping subproblems efficiently", "Memory deallocation", "Thread safety"], correct: "Overlapping subproblems efficiently" },
      { question: "Which algorithm finds the shortest path in a weighted graph?", options: ["BFS", "DFS", "Dijkstra's", "Prim's"], correct: "Dijkstra's" },
    ],
  },

  "UI/UX Design": {
    easy: [
      { question: "UI stands for?", options: ["User Interface", "User Internet", "Universal Input", "User Index"], correct: "User Interface" },
      { question: "UX stands for?", options: ["User Experience", "User Extension", "Universal Experience", "Usage XML"], correct: "User Experience" },
      { question: "What is a mockup?", options: ["A live website", "A static visual design of a product", "A backend API", "A database schema"], correct: "A static visual design of a product" },
      { question: "Which tool is commonly used for UI design?", options: ["MySQL", "Figma", "Docker", "Redis"], correct: "Figma" },
      { question: "What does 'accessibility' mean in design?", options: ["Faster load time", "Usable by people with disabilities", "Mobile-only design", "Minimal animations"], correct: "Usable by people with disabilities" },
    ],
    medium: [
      { question: "A wireframe is used for?", options: ["Planning layout", "Deleting database", "Running backend", "Compiling code"], correct: "Planning layout" },
      { question: "UX mainly focuses on?", options: ["User experience", "Only colors", "Only coding", "Computer speed"], correct: "User experience" },
      { question: "What is a prototype in UX?", options: ["Final product", "Interactive simulation of a design", "Backend model", "Color palette"], correct: "Interactive simulation of a design" },
      { question: "What does 'user flow' mean?", options: ["Page load speed", "Steps a user takes to complete a task", "Color scheme", "Navigation bar design"], correct: "Steps a user takes to complete a task" },
      { question: "What is contrast ratio used for in design?", options: ["Animation speed", "Readability and accessibility", "Padding calculation", "Font selection"], correct: "Readability and accessibility" },
    ],
    hard: [
      { question: "Which design principle helps users understand clickable items quickly?", options: ["Visual hierarchy", "Compilation", "Encryption", "Recursion"], correct: "Visual hierarchy" },
      { question: "What is Fitts's Law in UX?", options: ["Color matching rule", "Time to reach a target depends on size and distance", "Font sizing rule", "Grid alignment rule"], correct: "Time to reach a target depends on size and distance" },
      { question: "What is cognitive load in UX?", options: ["Page memory usage", "Mental effort required to use an interface", "Number of components", "Server response time"], correct: "Mental effort required to use an interface" },
      { question: "What is the purpose of A/B testing in UX?", options: ["Bug fixing", "Comparing two designs to see which performs better", "Accessibility audit", "Responsive testing"], correct: "Comparing two designs to see which performs better" },
      { question: "What does 'progressive disclosure' mean in UI design?", options: ["Loading animations", "Showing only necessary info at each step", "Gradient color schemes", "Multi-page forms"], correct: "Showing only necessary info at each step" },
    ],
  },
};

function getAdaptiveDifficulty(currentUser, courseName) {
  const progress = currentUser?.progress?.[courseName];
  if (!progress) return "easy";
  const { score, total } = progress;
  const pct = total > 0 ? score / total : 0;
  if (pct >= 0.8) return "hard";
  if (pct >= 0.5) return "medium";
  return "easy";
}

const DIFFICULTY_COLORS = {
  easy: { bg: "#d1fae5", text: "#065f46", label: "Beginner" },
  medium: { bg: "#fef3c7", text: "#92400e", label: "Intermediate" },
  hard: { bg: "#fee2e2", text: "#991b1b", label: "Advanced" },
};

export default function Dashboard({
  currentUser,
  users,
  dashboardTab,
  setDashboardTab,
  logout,
  updateCurrentUser,
}) {
  const [quizAnswers, setQuizAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(
    currentUser?.selectedCourse || ""
  );
  const [manualDifficulty, setManualDifficulty] = useState(null);

  // FIXED: freeze submitted quiz and difficulty
  const [submittedQuiz, setSubmittedQuiz] = useState([]);
  const [submittedDifficulty, setSubmittedDifficulty] = useState(null);

  const adaptiveDifficulty = selectedCourse
    ? getAdaptiveDifficulty(currentUser, selectedCourse)
    : "easy";

  const difficulty = manualDifficulty || adaptiveDifficulty;

  const currentQuiz = selectedCourse
    ? courseQuizzes[selectedCourse]?.[difficulty] || []
    : [];

  const answeredCount = Object.keys(quizAnswers).length;
  const progressPct =
    currentQuiz.length > 0
      ? Math.round((answeredCount / currentQuiz.length) * 100)
      : 0;

  const progressPercent = useMemo(() => {
    if (!currentUser) return 0;
    return Math.round(
      (currentUser.completedCourses.length / allCourses.length) * 100
    );
  }, [currentUser]);

  const recommendedCourses = useMemo(() => {
    if (!currentUser) return [];
    const interest = (currentUser.interest || "").toLowerCase();
    let recommended = allCourses.filter((course) =>
      interest.includes(course.tag)
    );
    if (recommended.length === 0) recommended = allCourses.slice(0, 3);
    return recommended;
  }, [currentUser]);

  function toggleCourse(courseName) {
    if (!currentUser) return;
    const updatedCourses = currentUser.completedCourses.includes(courseName)
      ? currentUser.completedCourses.filter((item) => item !== courseName)
      : [...currentUser.completedCourses, courseName];
    updateCurrentUser({ completedCourses: updatedCourses });
  }

  function handleCourseChange(val) {
    setSelectedCourse(val);
    setQuizAnswers({});
    setSubmitted(false);
    setManualDifficulty(null);
    setSubmittedQuiz([]);
    setSubmittedDifficulty(null);
    updateCurrentUser({ selectedCourse: val });
  }

  function handleDifficultyChange(d) {
    setManualDifficulty(d);
    setQuizAnswers({});
    setSubmitted(false);
    setSubmittedQuiz([]);
    setSubmittedDifficulty(null);
  }

  function submitQuiz() {
    if (!selectedCourse) {
      alert("Please select a course first");
      return;
    }

    if (answeredCount < currentQuiz.length) {
      alert(`Please answer all ${currentQuiz.length} questions before submitting.`);
      return;
    }

    let marks = 0;
    currentQuiz.forEach((item, index) => {
      if (quizAnswers[index] === item.correct) marks++;
    });

    // FIXED: save exact quiz user submitted
    setSubmittedQuiz(currentQuiz);
    setSubmittedDifficulty(difficulty);

    updateCurrentUser({
      score: marks,
      selectedCourse,
      progress: {
        ...(currentUser?.progress || {}),
        [selectedCourse]: {
          score: marks,
          total: currentQuiz.length,
          completed: true,
          difficulty,
        },
      },
    });

    setSubmitted(true);
  }

  function retakeQuiz() {
    setQuizAnswers({});
    setSubmitted(false);
    setSubmittedQuiz([]);
    setSubmittedDifficulty(null);
  }

  const s = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #020617 0%, #0f172a 40%, #1d4ed8 100%)",
      fontFamily: "Arial, sans-serif",
      padding: "24px",
    },
    card: {
      width: "100%",
      maxWidth: "1100px",
      margin: "0 auto",
      background: "rgba(255,255,255,0.97)",
      borderRadius: "30px",
      boxShadow: "0 30px 70px rgba(0,0,0,0.28)",
      padding: "32px",
      boxSizing: "border-box",
    },
    topHeader: {
      display: "flex",
      justifyContent: "space-between",
      gap: "16px",
      flexWrap: "wrap",
      alignItems: "center",
      marginBottom: "24px",
    },
    badge: {
      display: "inline-block",
      padding: "6px 12px",
      borderRadius: "999px",
      backgroundColor: "#dbeafe",
      color: "#1d4ed8",
      fontSize: "12px",
      fontWeight: "700",
      marginBottom: "10px",
    },
    tabRow: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      marginBottom: "26px",
      padding: "12px",
      background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
      borderRadius: "20px",
      border: "1px solid #e2e8f0",
    },
    contentCard: {
      background: "linear-gradient(135deg, #ffffff, #f8fafc)",
      borderRadius: "24px",
      padding: "28px",
      border: "1px solid #e2e8f0",
      boxShadow: "0 12px 30px rgba(15,23,42,0.06)",
    },
  };

  const tabBtn = (active) => ({
    padding: "12px 18px",
    borderRadius: "14px",
    border: "none",
    cursor: "pointer",
    background: active ? "linear-gradient(135deg, #2563eb, #1d4ed8)" : "#ffffff",
    color: active ? "white" : "#0f172a",
    fontWeight: "700",
    fontSize: "14px",
    boxShadow: active
      ? "0 10px 20px rgba(37,99,235,0.22)"
      : "0 4px 10px rgba(15,23,42,0.04)",
  });

  const prevScore = currentUser?.progress?.[selectedCourse];
  const dc = difficulty ? DIFFICULTY_COLORS[difficulty] : null;

  return (
    <div style={s.container}>
      <div style={s.card}>
        <div style={s.topHeader}>
          <div>
            <div style={s.badge}>AI Learning Dashboard</div>
            <h1 style={{ color: "#0f172a", fontSize: "34px", fontWeight: "700", margin: 0 }}>
              Welcome back, {currentUser?.name} 👋
            </h1>
            <div style={{ color: "#475569", marginTop: "8px", fontSize: "15px" }}>
              <strong>Role:</strong> {currentUser?.role} &nbsp;|&nbsp;
              <strong>Interest:</strong> {currentUser?.interest}
            </div>
          </div>
          <button
            onClick={logout}
            style={{
              padding: "12px 18px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(135deg, #ef4444, #dc2626)",
              color: "white",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        <div style={s.tabRow}>
          {["overview", "courses", "quiz", "notes"].map((tab) => (
            <button
              key={tab}
              style={tabBtn(dashboardTab === tab)}
              onClick={() => setDashboardTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
          {currentUser?.role === "admin" && (
            <button
              style={tabBtn(dashboardTab === "admin")}
              onClick={() => setDashboardTab("admin")}
            >
              Admin Panel
            </button>
          )}
        </div>

        <div style={s.contentCard}>
          {dashboardTab === "overview" && (
            <OverviewTab
              currentUser={currentUser}
              progressPercent={progressPercent}
              recommendedCourses={recommendedCourses}
            />
          )}

          {dashboardTab === "courses" && (
            <CoursesTab
              allCourses={allCourses}
              currentUser={currentUser}
              toggleCourse={toggleCourse}
            />
          )}

          {dashboardTab === "quiz" && (
            <div>
              <h2 style={{ marginTop: 0, marginBottom: "6px", color: "#0f172a", fontSize: "28px", fontWeight: "700" }}>
                Course Quiz
              </h2>
              <p style={{ color: "#475569", marginBottom: "24px", marginTop: 0 }}>
                Questions adapt to your skill level automatically. You can also choose difficulty manually.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "18px", padding: "20px" }}>
                  <label style={{ display: "block", marginBottom: "10px", color: "#334155", fontWeight: "700", fontSize: "14px" }}>
                    📚 Select Course
                  </label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => handleCourseChange(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "12px",
                      border: "1px solid #cbd5e1",
                      color: "#0f172a",
                      backgroundColor: "#fff",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  >
                    <option value="">-- Choose a course --</option>
                    {allCourses.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>

                  {selectedCourse && prevScore && (
                    <div style={{ marginTop: "10px", fontSize: "12px", color: "#475569", background: "#eff6ff", borderRadius: "8px", padding: "8px 12px" }}>
                      Last score: <strong>{prevScore.score}/{prevScore.total}</strong> on <strong>{prevScore.difficulty}</strong> — auto-selected: <strong>{adaptiveDifficulty}</strong>
                    </div>
                  )}

                  {selectedCourse && !prevScore && (
                    <div style={{ marginTop: "10px", fontSize: "12px", color: "#475569", background: "#eff6ff", borderRadius: "8px", padding: "8px 12px" }}>
                      No previous score — starting at <strong>Beginner</strong> level.
                    </div>
                  )}
                </div>

                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "18px", padding: "20px" }}>
                  <label style={{ display: "block", marginBottom: "10px", color: "#334155", fontWeight: "700", fontSize: "14px" }}>
                    🎯 Difficulty
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {["easy", "medium", "hard"].map((d) => {
                      const col = DIFFICULTY_COLORS[d];
                      const isSelected = difficulty === d;

                      return (
                        <button
                          key={d}
                          onClick={() => handleDifficultyChange(d)}
                          style={{
                            padding: "10px 14px",
                            borderRadius: "10px",
                            border: isSelected ? `2px solid ${col.text}` : "1px solid #e2e8f0",
                            background: isSelected ? col.bg : "#fff",
                            color: isSelected ? col.text : "#475569",
                            fontWeight: isSelected ? "700" : "500",
                            cursor: "pointer",
                            fontSize: "13px",
                            textAlign: "left",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <span>{col.label}</span>
                          {d === adaptiveDifficulty && !manualDifficulty && (
                            <span style={{ fontSize: "11px", background: "#dbeafe", color: "#1d4ed8", padding: "2px 8px", borderRadius: "999px", fontWeight: "700" }}>
                              Recommended
                            </span>
                          )}
                          {d === adaptiveDifficulty && manualDifficulty && (
                            <span style={{ fontSize: "11px", color: "#94a3b8" }}>AI pick</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {!selectedCourse && (
                <div style={{ padding: "40px 20px", borderRadius: "18px", backgroundColor: "#f8fafc", border: "1px dashed #cbd5e1", color: "#64748b", textAlign: "center" }}>
                  <div style={{ fontSize: "40px", marginBottom: "12px" }}>📖</div>
                  <div style={{ fontWeight: "700", fontSize: "16px", marginBottom: "6px" }}>
                    Select a course to begin
                  </div>
                  <div style={{ fontSize: "14px" }}>
                    Questions will adapt to your skill level automatically.
                  </div>
                </div>
              )}

              {selectedCourse && currentQuiz.length > 0 && !submitted && (
                <div>
                  <div style={{ marginBottom: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span style={{ fontSize: "13px", color: "#475569", fontWeight: "600" }}>
                        Progress: {answeredCount} / {currentQuiz.length} answered
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: dc?.text, background: dc?.bg, padding: "2px 10px", borderRadius: "999px" }}>
                        {dc?.label}
                      </span>
                    </div>
                    <div style={{ height: "8px", background: "#e2e8f0", borderRadius: "999px", overflow: "hidden" }}>
                      <div
                        style={{
                          height: "100%",
                          width: `${progressPct}%`,
                          background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                          borderRadius: "999px",
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                  </div>

                  {currentQuiz.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        background: "#fff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "18px",
                        padding: "22px",
                        marginBottom: "16px",
                        boxShadow: "0 4px 12px rgba(15,23,42,0.04)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                        <span style={{ background: "#dbeafe", color: "#1d4ed8", fontSize: "12px", fontWeight: "700", padding: "4px 12px", borderRadius: "999px" }}>
                          Q{index + 1}
                        </span>
                        {quizAnswers[index] && (
                          <span style={{ background: "#d1fae5", color: "#065f46", fontSize: "12px", fontWeight: "700", padding: "4px 10px", borderRadius: "999px" }}>
                            ✓ Answered
                          </span>
                        )}
                      </div>

                      <p style={{ fontWeight: "700", color: "#0f172a", fontSize: "17px", marginTop: 0, marginBottom: "16px" }}>
                        {item.question}
                      </p>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                        {item.options.map((option) => {
                          const selected = quizAnswers[index] === option;

                          return (
                            <label
                              key={option}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                padding: "12px 16px",
                                borderRadius: "12px",
                                border: selected ? "2px solid #2563eb" : "1px solid #e2e8f0",
                                backgroundColor: selected ? "#eff6ff" : "#f8fafc",
                                color: selected ? "#1d4ed8" : "#334155",
                                cursor: "pointer",
                                fontWeight: selected ? "700" : "500",
                                fontSize: "14px",
                                transition: "all 0.15s",
                              }}
                            >
                              <input
                                type="radio"
                                name={`question-${index}`}
                                value={option}
                                checked={selected}
                                onChange={(e) =>
                                  setQuizAnswers({
                                    ...quizAnswers,
                                    [index]: e.target.value,
                                  })
                                }
                                style={{ accentColor: "#2563eb" }}
                              />
                              {option}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={submitQuiz}
                    style={{
                      width: "100%",
                      padding: "16px",
                      borderRadius: "16px",
                      border: "none",
                      background:
                        answeredCount < currentQuiz.length
                          ? "#94a3b8"
                          : "linear-gradient(135deg, #2563eb, #7c3aed)",
                      color: "white",
                      fontSize: "16px",
                      fontWeight: "700",
                      cursor: answeredCount < currentQuiz.length ? "not-allowed" : "pointer",
                      boxShadow: answeredCount < currentQuiz.length ? "none" : "0 10px 24px rgba(37,99,235,0.3)",
                      transition: "all 0.2s",
                    }}
                  >
                    {answeredCount < currentQuiz.length
                      ? `Answer all questions to submit (${currentQuiz.length - answeredCount} remaining)`
                      : "Submit Quiz →"}
                  </button>
                </div>
              )}

              {submitted && selectedCourse && submittedQuiz.length > 0 && (() => {
                let correct = 0;
                submittedQuiz.forEach((item, i) => {
                  if (quizAnswers[i] === item.correct) correct++;
                });

                const pct = Math.round((correct / submittedQuiz.length) * 100);
                const passed = pct >= 50;

                return (
                  <div>
                    <div
                      style={{
                        background: passed
                          ? "linear-gradient(135deg, #d1fae5, #a7f3d0)"
                          : "linear-gradient(135deg, #fee2e2, #fecaca)",
                        border: `1px solid ${passed ? "#6ee7b7" : "#fca5a5"}`,
                        borderRadius: "20px",
                        padding: "28px",
                        textAlign: "center",
                        marginBottom: "24px",
                      }}
                    >
                      <div style={{ fontSize: "48px", marginBottom: "8px" }}>
                        {pct >= 80 ? "🏆" : pct >= 50 ? "🎯" : "💪"}
                      </div>

                      <div
                        style={{
                          fontSize: "42px",
                          fontWeight: "700",
                          color: passed ? "#065f46" : "#991b1b",
                          marginBottom: "4px",
                        }}
                      >
                        {correct} / {submittedQuiz.length}
                      </div>

                      <div
                        style={{
                          fontSize: "18px",
                          color: passed ? "#065f46" : "#991b1b",
                          fontWeight: "600",
                          marginBottom: "8px",
                        }}
                      >
                        {pct}% — {pct >= 80 ? "Excellent! 🚀" : pct >= 50 ? "Good job, keep going!" : "Keep practicing, you'll improve!"}
                      </div>

                      <div style={{ fontSize: "13px", color: passed ? "#047857" : "#b91c1c" }}>
                        Difficulty: <strong>{DIFFICULTY_COLORS[submittedDifficulty]?.label}</strong>
                        {pct >= 80 && submittedDifficulty !== "hard" && " · Try a harder level next!"}
                        {pct < 50 && submittedDifficulty !== "easy" && " · Try an easier level first."}
                      </div>
                    </div>

                    <h3 style={{ color: "#0f172a", fontSize: "18px", fontWeight: "700", marginBottom: "14px" }}>
                      Answer Review
                    </h3>

                    {submittedQuiz.map((item, i) => {
                      const userAns = quizAnswers[i];
                      const isCorrect = userAns === item.correct;

                      return (
                        <div
                          key={i}
                          style={{
                            background: isCorrect ? "#f0fdf4" : "#fff7f7",
                            border: `1px solid ${isCorrect ? "#bbf7d0" : "#fecaca"}`,
                            borderRadius: "14px",
                            padding: "16px 20px",
                            marginBottom: "12px",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                            <p style={{ margin: 0, fontWeight: "700", color: "#0f172a", fontSize: "15px", flex: 1 }}>
                              <span style={{ color: "#94a3b8", fontWeight: "600", marginRight: "8px" }}>
                                Q{i + 1}.
                              </span>
                              {item.question}
                            </p>

                            <span
                              style={{
                                flexShrink: 0,
                                padding: "4px 12px",
                                borderRadius: "999px",
                                fontSize: "12px",
                                fontWeight: "700",
                                background: isCorrect ? "#d1fae5" : "#fee2e2",
                                color: isCorrect ? "#065f46" : "#991b1b",
                              }}
                            >
                              {isCorrect ? "✓ Correct" : "✗ Wrong"}
                            </span>
                          </div>

                          {!isCorrect && (
                            <div style={{ marginTop: "10px", fontSize: "13px" }}>
                              <span style={{ color: "#991b1b" }}>Your answer: </span>
                              <span style={{ fontWeight: "600", color: "#dc2626" }}>{userAns}</span>
                              <span style={{ color: "#64748b", margin: "0 8px" }}>·</span>
                              <span style={{ color: "#065f46" }}>Correct: </span>
                              <span style={{ fontWeight: "600", color: "#059669" }}>{item.correct}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
                      <button
                        onClick={retakeQuiz}
                        style={{
                          flex: 1,
                          padding: "14px",
                          borderRadius: "14px",
                          border: "none",
                          background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                          color: "white",
                          fontWeight: "700",
                          cursor: "pointer",
                          fontSize: "15px",
                        }}
                      >
                        Retake Quiz
                      </button>

                      <button
                        onClick={() => {
                          handleDifficultyChange(
                            pct >= 80 && submittedDifficulty !== "hard"
                              ? submittedDifficulty === "easy"
                                ? "medium"
                                : "hard"
                              : submittedDifficulty === "hard"
                              ? "medium"
                              : "easy"
                          );
                        }}
                        style={{
                          flex: 1,
                          padding: "14px",
                          borderRadius: "14px",
                          border: "1px solid #e2e8f0",
                          background: "#f8fafc",
                          color: "#334155",
                          fontWeight: "700",
                          cursor: "pointer",
                          fontSize: "15px",
                        }}
                      >
                        {pct >= 80 && submittedDifficulty !== "hard"
                          ? "Try Harder Level ↑"
                          : "Try Different Level"}
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {dashboardTab === "notes" && (
            <NotesTab currentUser={currentUser} updateCurrentUser={updateCurrentUser} />
          )}

          {dashboardTab === "admin" && currentUser?.role === "admin" && (
            <AdminTab users={users} />
          )}
        </div>
      </div>
    </div>
  );
}