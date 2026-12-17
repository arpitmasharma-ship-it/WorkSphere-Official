
import express from "express";
import { loginUser, registerUser } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Authenticated successfully",
    user: req.user, // current user ki login information send kr raha hai . 
  });
});

export default router;
