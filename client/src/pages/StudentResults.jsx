import { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Box,
  CircularProgress,
  AppBar,
  Toolbar,
  Button,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function StudentResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/results/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setResults(res.data);
      } catch (err) {
        console.error("Failed to fetch results", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  return (
    <>
      {/* Top Navbar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🎯 My Quiz Results
          </Typography>
          <Button color="inherit" onClick={() => navigate("/student")}>
            Dashboard
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4 }}>
        {loading ? (
          <Box sx={{ textAlign: "center", mt: 6 }}>
            <CircularProgress />
            <Typography mt={2}>Loading Results...</Typography>
          </Box>
        ) : results.length === 0 ? (
          <Typography variant="h6" align="center">
            No quiz attempts yet 📭
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {results.map((result) => {
              const percentage = Math.round(
                (result.score / result.total) * 100
              );

              return (
                <Grid item xs={12} md={6} lg={4} key={result._id}>
                  <Card elevation={4}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        {result.quizId?.title || result.quiz?.title || "Quiz"}
                      </Typography>

                      <Typography>
                        Score: <b>{result.score}</b> / {result.total}
                      </Typography>

                      <Box sx={{ mt: 1 }}>
                        <Chip
                          label={`${percentage}%`}
                          color={
                            percentage >= 70
                              ? "success"
                              : percentage >= 40
                              ? "warning"
                              : "error"
                          }
                        />
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{ mt: 2, color: "gray" }}
                      >
                        Attempted on:
                        <br />
                        {new Date(result.createdAt).toLocaleString()}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Box>
    </>
  );
}
