
import express from "express";
import {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  getAllComplaints
} from "../controllers/complaintController.js";

import {
  protect,
  adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createComplaint);
router.get("/", protect, adminOnly, getAllComplaints);
router.get("/my-complaints", protect, getMyComplaints);
router.get("/:id", protect, getComplaintById);

export default router;
