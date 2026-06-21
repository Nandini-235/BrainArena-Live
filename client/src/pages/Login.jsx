import { useState } from "react";
import { Container, TextField, Button, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const handleLogin = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email: email.trim(),
        password,
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    console.log("LOGIN RESPONSE:", response.data);

    const { token, role } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        window.location.href = `/${role}`; // 🔥 IMPORTANT


    if (role === "student") navigate("/student");
    else if (role === "teacher") navigate("/teacher");
    else if (role === "admin") navigate("/admin");
  } catch (error) {
    console.error("LOGIN ERROR:", error.response?.data || error.message);
    alert(error.response?.data?.message || "Login failed");
  }
};


  return (
    <Container maxWidth="sm">
      <Typography variant="h4" align="center" mt={6}>
        BrainArena Live Login
      </Typography>

      <TextField
        fullWidth
        label="Email"
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 2 }}
        onClick={handleLogin}
      >
        Login
      </Button>
      {/* ✅ REGISTER LINK */}
      <p style={{ marginTop: "12px", textAlign: "center" }}>
        Don’t have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </Container>
  );
}
