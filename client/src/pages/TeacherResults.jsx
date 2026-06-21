import { useEffect, useState } from "react";
import axios from "axios";

function TeacherResults() {
  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState("");

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/quizzes", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setQuizzes(res.data);
    };

    fetchQuizzes();
  }, []);

  const loadResults = async (quizId) => {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `http://localhost:5000/api/results/quiz/${quizId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setResults(res.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Quiz Results (Teacher)</h1>

      <select
        value={selectedQuiz}
        onChange={(e) => {
          setSelectedQuiz(e.target.value);
          loadResults(e.target.value);
        }}
      >
        <option value="">Select Quiz</option>
        {quizzes.map((q) => (
          <option key={q._id} value={q._id}>
            {q.title}
          </option>
        ))}
      </select>

      {results.length > 0 && (
        <table border="1" cellPadding="10" style={{ marginTop: 20 }}>
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r._id}>
                <td>{r.student.name}</td>
                <td>{r.student.email}</td>
                <td>
                  {r.score} / {r.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TeacherResults;
