
import express from "express";
import {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaint,
  getComplaintHistory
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
router.patch("/:id", protect, adminOnly, updateComplaint);
router.get("/:id/history", protect, getComplaintHistory);

export default router;
