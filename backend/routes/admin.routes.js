import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";
import {
  getAllUsers,
  getAllQuizzes,
  getSystemStats,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/users", protect, adminOnly, getAllUsers);
router.get("/quizzes", protect, adminOnly, getAllQuizzes);
router.get("/stats", protect, adminOnly, getSystemStats);

export default router;
