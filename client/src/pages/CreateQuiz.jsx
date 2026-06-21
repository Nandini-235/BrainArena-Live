import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Divider,
} from "@mui/material";
import axios from "axios";

const CreateQuiz = () => {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleCorrectAnswer = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = value;
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", options: ["", "", "", ""], correctAnswer: "" },
    ]);
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/quizzes",
        { title, questions },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Quiz created successfully!");
      setTitle("");
      setQuestions([{ question: "", options: ["", "", "", ""], correctAnswer: "" }]);
    } catch (err) {
      alert("Quiz creation failed",err);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Create Quiz
      </Typography>

      <TextField
        fullWidth
        label="Quiz Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        sx={{ mb: 3 }}
      />

      {questions.map((q, qIndex) => (
        <Card key={qIndex} sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6">Question {qIndex + 1}</Typography>

            <TextField
              fullWidth
              label="Question"
              value={q.question}
              onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
              sx={{ mt: 2 }}
            />

            <RadioGroup
              value={q.correctAnswer}
              onChange={(e) => handleCorrectAnswer(qIndex, e.target.value)}
            >
              {q.options.map((opt, oIndex) => (
                <FormControlLabel
                  key={oIndex}
                  value={opt}
                  control={<Radio />}
                  label={
                    <TextField
                      label={`Option ${oIndex + 1}`}
                      value={opt}
                      onChange={(e) =>
                        handleOptionChange(qIndex, oIndex, e.target.value)
                      }
                      sx={{ mt: 2 }}
                    />
                  }
                />
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
      ))}

      <Button variant="outlined" onClick={addQuestion} sx={{ mr: 2 }}>
        Add Question
      </Button>

      <Button variant="contained" color="primary" onClick={handleSubmit}>
        Submit Quiz
      </Button>
    </Container>
  );
};

export default CreateQuiz;
