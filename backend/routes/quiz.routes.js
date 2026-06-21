import express from "express";
import { getAllQuizzes, getQuizById, createQuiz } from "../controllers/quiz.controller.js";
import {protect} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getAllQuizzes);
router.post("/", protect, createQuiz);
router.get("/:id", protect, getQuizById);
router.get("/ping", (req, res) => {
  res.send("quiz route working");
});


export default router;
