import express from "express";

import {
  registerUser,
  loginUser,
  createAdmin,
  changePassword,
  updateStudentName,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/setup-admin", createAdmin);
router.patch("/change-password", protect, changePassword);
router.patch("/update-name", protect, updateStudentName);

export default router;