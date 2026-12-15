
import { Request, Response } from "express";
import Complaint from "../models/Complaint.js";

// @desc    Submit a new complaint
// @route   POST /api/complaints
// @access  Private (Student)
export const createComplaint = async (req: Request, res: Response) => {
  try {
    const { title, description, category, department } = req.body;

    // Validate required fields
    if (!title || !description || !category || !department) {
      return res.status(400).json({
        success: false,
        message: "Please provide title, description, category and department"
      });
    }

    // Create complaint
    const complaint = await Complaint.create({
      title,
      description,
      category,
      department,

      // Get student ID from authenticated JWT
      submittedBy: req.user!.userId
    });

    return res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      complaint
    });

  } catch (error) {
    console.error("Complaint submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while submitting complaint"
    });
  }
};


// @desc    Get complaints submitted by logged-in student
// @route   GET /api/complaints/my-complaints
// @access  Private
export const getMyComplaints = async (req: Request, res: Response) => {
  try {
    const complaints = await Complaint.find({
      submittedBy: req.user!.userId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });

  } catch (error) {
    console.error("Fetching complaints error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching complaints"
    });
  }
};

