import User from "../models/User.js";
import Quiz from "../models/Quiz.js";
import Result from "../models/Result.js";

export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const getAllQuizzes = async (req, res) => {
  const quizzes = await Quiz.find();
  res.json(quizzes);
};

export const getSystemStats = async (req, res) => {
  const users = await User.countDocuments();
  const quizzes = await Quiz.countDocuments();
  const attempts = await Result.countDocuments();

  res.json({
    totalUsers: users,
    totalQuizzes: quizzes,
    totalAttempts: attempts,
  });
};
