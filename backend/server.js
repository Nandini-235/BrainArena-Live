import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

// ROUTES
import authRoutes from "./routes/auth.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import resultRoutes from "./routes/result.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ---------------- MIDDLEWARE ----------------
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
// 🔴 LIVE QUIZ API — MUST BE BEFORE quizRoutes
app.get("/api/quizzes/live", (req, res) => {
  res.json(liveQuizzes);
});

// ---------------- ROUTES ----------------
app.use("/api/auth", authRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/results", resultRoutes);

// ---------------- HEALTH CHECK ----------------
app.get("/", (req, res) => {
  res.send("✅ BrainArena backend running");
});

// ---------------- HTTP + SOCKET SERVER ----------------
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// ---------------- LIVE QUIZ MEMORY STORE ----------------
let liveQuizzes = [];

// ---------------- SOCKET LOGIC ----------------
io.on("connection", (socket) => {
  console.log("🟢 Socket connected:", socket.id);

  socket.on("startQuiz", (quiz) => {
    try {
      console.log("📢 Quiz started:", quiz);

      // avoid duplicate live quiz
      const exists = liveQuizzes.find(
        (q) => q.quizId === quiz.quizId
      );
      if (!exists) {
        liveQuizzes.push({
          ...quiz,
          startTime: Date.now(),
        });
      }

      io.emit("quizStarted", quiz);
    } catch (err) {
      console.error("❌ startQuiz error:", err);
    }
  });

  socket.on("endQuiz", (quizId) => {
    liveQuizzes = liveQuizzes.filter(
      (q) => q.quizId !== quizId
    );
    io.emit("quizEnded", quizId);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Socket disconnected:", socket.id);
  });
});

// ---------------- GLOBAL ERROR HANDLER ----------------
app.use((err, req, res, next) => {
  console.error("🔥 Unhandled Error:", err);
  res.status(500).json({
    message: "Internal Server Error",
  });
});

// ---------------- DB + SERVER START ----------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    server.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
  });
