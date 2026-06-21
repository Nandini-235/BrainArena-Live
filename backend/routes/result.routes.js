import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  submitQuiz,
  getMyResults,
  getResultsByQuiz,
} from "../controllers/result.controller.js";

const router = express.Router();

// Student submits quiz
router.post("/submit", protect, submitQuiz);


// Student fetches own results ✅ FIXED PATH
router.get("/my", protect, getMyResults);

// Teacher fetches results of a quiz
router.get("/quiz/:quizId", protect, getResultsByQuiz);

export default router;

 