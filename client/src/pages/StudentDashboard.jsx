import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Box,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import socket from "../socket"; // 👈 add this


export default function StudentDashboard() {
  const [quizzes, setQuizzes] = useState([]);
const [liveQuiz, setLiveQuiz] = useState(null);
const [openSnack, setOpenSnack] = useState(false);

  const navigate = useNavigate("/student");
  const token = localStorage.getItem("token");

  useEffect(() => {
    let isMounted = true; // 🔐 safety guard

    const fetchQuizzes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/quizzes", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (isMounted) {
          setQuizzes(res.data);
        }
      } catch (error) {
        console.error("Failed to load quizzes:", error);
      }
    };

    fetchQuizzes();

    return () => {
      isMounted = false;
    };
  }, [token]);
useEffect(() => {
  socket.on("quizStarted", (data) => {
    setLiveQuiz(data);
    setOpenSnack(true);
  });

  return () => {
    socket.off("quizStarted");
  };
}, []);

  const handleLogout = () => {
    localStorage.clear();
sessionStorage.clear();
console.log("All Stoarage clear");
window.location.reload();
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🎓 Student Dashboard
          </Typography>
<Button
  color="inherit"
  onClick={() => navigate("/student/quiz-room")}
>
  Quiz Room
</Button>

          <Button color="inherit" onClick={() => navigate("/student/results")}>
            My Results
          </Button>

          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Box p={4}>
        {liveQuiz && (
  <Card sx={{ mb: 3, borderLeft: "6px solid green" }}>
    <CardContent>
      <Typography variant="h6">
        🔴 Live Quiz Started
      </Typography>

      <Typography>
        A teacher has started a quiz.
      </Typography>

      <Button
        sx={{ mt: 2 }}
        variant="contained"
        onClick={() => navigate("/student/quiz-room")}
      >
        Go to Quiz Room
      </Button>
    </CardContent>
  </Card>
)}

        <Typography variant="h5" gutterBottom>
          Available Quizzes
        </Typography>

        <Grid container spacing={3}>
          {quizzes.length === 0 && (
            <Typography>No quizzes available</Typography>
          )}

          {quizzes.map((quiz) => (
            <Grid item xs={12} md={4} key={quiz._id}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">
                    {quiz.title}
                  </Typography>

                  <Typography color="text.secondary">
                    Questions: {quiz.questions.length}
                  </Typography>

                  <Box mt={2}>
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={() =>
                        navigate(`/student/quiz/${quiz._id}`)
                      }
                    >
                      Attempt Quiz
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
      <Snackbar
  open={openSnack}
  autoHideDuration={6000}
  onClose={() => setOpenSnack(false)}
>
  <Alert severity="success" sx={{ width: "100%" }}>
    📢 A teacher has started a quiz! Open Quiz Room to attempt.
  </Alert>
</Snackbar>

    </>
  );
}
