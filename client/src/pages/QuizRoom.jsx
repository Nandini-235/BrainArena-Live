import {
  Box,
  Card,
  CardContent,
  Button,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const QuizRoom = () => {
  const [liveQuizzes, setLiveQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLiveQuizzes = async () => {
      const res = await axios.get(
        "http://localhost:5000/api/quizzes/live",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setLiveQuizzes(res.data);
    };

    fetchLiveQuizzes();
  }, []);

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Live Quiz Room
      </Typography>

      {liveQuizzes.length === 0 && (
        <Typography>No live quizzes right now</Typography>
      )}

      {liveQuizzes.map((quiz) => (
        <Card key={quiz.quizId} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{quiz.title}</Typography>
            <Typography>
              Duration: {quiz.duration / 60} minutes
            </Typography>

            <Button
              variant="contained"
              sx={{ mt: 1 }}
              onClick={() =>
                navigate(`/student/quiz/${quiz.quizId}`, {
                  state: { timed: true, duration: quiz.duration },
                })
              }
            >
              Attempt Quiz
            </Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default QuizRoom;
