import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  AppBar,
  Toolbar,
  LinearProgress,
} from "@mui/material";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function AttemptQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [loading, setLoading] = useState(true);

  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  const token = localStorage.getItem("token");

  // ---------------- FETCH QUIZ ----------------
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/quizzes/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setQuiz(res.data);
      } catch (err) {
        alert("Quiz not found or already attempted",err);
        navigate("/student");
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [id, navigate, token]);

  // ---------------- START QUIZ ----------------
  const startQuiz = () => {
    setStarted(true);
    startTimeRef.current = Date.now();

    // ⏱ fixed timer (example: 5 min)
    const duration = quiz.duration || 300;
    setTimeLeft(duration);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // ---------------- SUBMIT QUIZ ----------------
  const handleSubmit = async (autoSubmit = false) => {
    if (timerRef.current) clearInterval(timerRef.current);

    const timeTaken = Math.floor(
      (Date.now() - startTimeRef.current) / 1000
    );

    try {
      await axios.post(
        "http://localhost:5000/api/results/submit",
        {
          quizId: id,
          answers,
          timeTaken,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        autoSubmit
          ? "⏱ Time up! Quiz auto-submitted."
          : "✅ Quiz submitted successfully"
      );

      navigate("/student");
    } catch (err) {
      alert(err.response?.data?.message || "Submission failed");
      navigate("/student");
    }
  };

  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  if (loading) return <p>Loading quiz...</p>;
  if (!quiz) return null;

  return (
    <>
      {started && (
        <AppBar position="sticky">
          <Toolbar sx={{ justifyContent: "space-between" }}>
            <Typography>{quiz.title}</Typography>
            <Typography>⏱ {formatTime(timeLeft)}</Typography>
          </Toolbar>
          <LinearProgress
            variant="determinate"
            value={(timeLeft / (quiz.duration || 300)) * 100}
          />
        </AppBar>
      )}

      <Box sx={{ maxWidth: 900, mx: "auto", mt: 4 }}>
        {!started ? (
          <Box textAlign="center" mt={6}>
            <Typography variant="h4">{quiz.title}</Typography>
            <Typography sx={{ mt: 2 }}>
              Duration: {(quiz.duration || 300) / 60} minutes
            </Typography>

            <Button
              variant="contained"
              size="large"
              sx={{ mt: 4 }}
              onClick={startQuiz}
            >
              Start Quiz
            </Button>
          </Box>
        ) : (
          <>
            {quiz.questions.map((q, qi) => (
              <Card key={qi} sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6">
                    Q{qi + 1}. {q.question}
                  </Typography>

                  <RadioGroup
                    value={answers[qi] || ""}
                    onChange={(e) =>
                      setAnswers({ ...answers, [qi]: e.target.value })
                    }
                  >
                    {q.options.map((opt, i) => (
                      <FormControlLabel
                        key={i}
                        value={opt}
                        control={<Radio />}
                        label={opt}
                      />
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            ))}

            <Box textAlign="right">
              <Button
                variant="contained"
                size="large"
                onClick={() => handleSubmit(false)}
              >
                Submit Quiz
              </Button>
            </Box>
          </>
        )}
      </Box>
    </>
  );
}
