
import express from "express";

import authRoutes from "./authRoutes.js";
import complaintRoutes from "./complaintRoutes.js";

const router = express.Router();

// Authentication routes
router.use("/auth", authRoutes);

// Complaint routes
router.use("/complaints", complaintRoutes);

export default router;
