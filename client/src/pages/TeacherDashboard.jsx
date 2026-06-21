import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import socket from "../socket";

function TeacherDashboard() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // 🔹 Fetch teacher quizzes
  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/quizzes", {
  headers: { Authorization: `Bearer ${token}` },
});
        setQuizzes(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load quizzes");
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, [token]);

  // 🔹 Start Live Quiz
  const startQuiz = async (quizId, duration = 300) => {
    try {
      const startTime = Date.now();

      socket.emit("startQuiz", {
        quizId,
        duration,
        startTime,
      });

      alert("Quiz started successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to start quiz");
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>👩‍🏫 Teacher Dashboard</h1>

      <button
        style={styles.createBtn}
        onClick={() => navigate("/teacher/create-quiz")}
      >
        ➕ Create New Quiz
      </button>

      {quizzes.length === 0 ? (
        <p style={{ textAlign: "center" }}>No quizzes created yet.</p>
      ) : (
        <div style={styles.grid}>
          {quizzes.map((quiz) => (
            <div key={quiz._id} style={styles.card}>
              <h3>{quiz.title}</h3>
              <p>Total Questions: {quiz.questions.length}</p>

              <div style={styles.btnGroup}>
                <button
                  style={styles.primaryBtn}
                  onClick={() => startQuiz(quiz._id)}
                >
                  ▶ Start Quiz
                </button>

                <button
                  style={styles.secondaryBtn}
                  onClick={() =>
                    navigate(`/teacher/results/${quiz._id}`)
                  }
                >
                  📊 View Results
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TeacherDashboard;

const styles = {
  container: {
    padding: "30px",
    maxWidth: "1100px",
    margin: "auto",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  createBtn: {
    display: "block",
    margin: "0 auto 30px",
    padding: "12px 20px",
    fontSize: "16px",
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  btnGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
  },
  primaryBtn: {
    padding: "8px 12px",
    backgroundColor: "#2e7d32",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "8px 12px",
    backgroundColor: "#ed6c02",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
