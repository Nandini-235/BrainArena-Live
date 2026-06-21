import Result from "../models/Result.js";
import Quiz from "../models/Quiz.js";
import mongoose from "mongoose";
/**
 * STUDENT: Get my quiz results
 */
export const getMyResults = async (req, res) => {
  try {
    // ✅ Step 1: confirm user exists
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    console.log("Student ID from token:", req.user.id);

    // ✅ Step 2: convert string → ObjectId
    const studentObjectId = new mongoose.Types.ObjectId(req.user.id);

    // ✅ Step 3: query DB
    const results = await Result.find({
      student: studentObjectId,
    }).populate("quiz");

    console.log("Results found:", results.length);

    return res.status(200).json(results);
  } catch (error) {
    console.error("❌ getMyResults ERROR:", error.message);
    console.error(error.stack);
    return res.status(500).json({ message: "Failed to fetch results" });
  }
};

/**
 * STUDENT: Submit quiz
 */
export const submitQuiz = async (req, res) => {
  try {
    const { quizId, answers, timeTaken } = req.body;

    if (!quizId) return res.status(400).json({ message: "quizId is required" });

    // Load quiz to compute correct answers
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    // Compute total and score
    const total = quiz.questions.length;
    let score = 0;

    if (answers && typeof answers === "object") {
      quiz.questions.forEach((q, idx) => {
        const given = answers[idx];
        if (given !== undefined && String(given) === String(q.correctAnswer)) score += 1;
      });
    }

    // Create result
    const result = await Result.create({
      student: req.user.id,
      quiz: quizId,
      score,
      total,
      timestamp: new Date(),
    });

    res.status(201).json(result);
  } catch (error) {
    console.error("submitQuiz error:", error);
    // Handle duplicate attempt (unique index)
    if (error?.code === 11000) {
      return res.status(409).json({ message: "Quiz already attempted by this student" });
    }
    res.status(500).json({ message: "Quiz submission failed" });
  }
};

/**
 * TEACHER: Get results by quiz
 */
export const getResultsByQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;

    const results = await Result.find({ quiz: quizId })
      .populate("student", "name email")
      .populate("quiz", "title");

    res.status(200).json(results);
  } catch (error) {
    console.error("getResultsByQuiz error:", error);
    res.status(500).json({ message: "Failed to fetch quiz results" });
  }
};

