import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AttemptQuiz from "./pages/AttemptQuiz";
import StudentResults from "./pages/StudentResults";
import TeacherResults from "./pages/TeacherResults";
import CreateQuiz from "./pages/CreateQuiz";
import QuizRoom from "./pages/QuizRoom";
import Register from "./pages/Register";

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [role, setRole] = useState(() => localStorage.getItem("role"));

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
  };

  if (!token) {
    return (
      <Routes>
        <Route
          path="*"
          element={<Login setToken={setToken} setRole={setRole} />}
        />
        <Route path="/register" element={<Register />} />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* Default redirect */}
      <Route path="/" element={<Navigate to={`/${role}`} />} />

      {/* Student */}
    
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/student/quiz/:id" element={<AttemptQuiz />} />
      <Route path="/student/results" element={<StudentResults />} />
      <Route path="/student/quiz-room" element={<QuizRoom />} />

      {/* Teacher */}
      <Route
        path="/teacher"
        element={<TeacherDashboard onLogout={handleLogout} />}
      />
      <Route path="/teacher/create-quiz" element={<CreateQuiz />} />
      <Route path="/teacher/results/:id" element={<TeacherResults />} />

      {/* Admin */}
      <Route
        path="/admin"
        element={
          role === "admin" ? (
            <AdminDashboard onLogout={handleLogout} />
          ) : (
            <Navigate to="/" />
          )
        }
      />
    </Routes>
  );
}

export default App;
