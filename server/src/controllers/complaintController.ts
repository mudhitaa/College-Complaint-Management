
import mongoose from "mongoose";
import { Request, Response } from "express";
import Complaint from "../models/Complaint.js";

//   Submit a new complaint
//    POST /api/complaints
//   Private (Student)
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


//   Get complaints submitted by logged-in student
//    GET /api/complaints/my-complaints
//   Private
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


// Get a single complaint by ID
// GET /api/complaints/:id
// Private
export const getComplaintById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Check whether the ID is valid
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint ID"
      });
    }

    // Find the complaint
    const complaint = await Complaint.findById(id)
      .populate("submittedBy", "name email");

    // Check whether the complaint exists
    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    // Only the owner or an admin can view it
    const isOwner =
      complaint.submittedBy._id.toString() === req.user!.userId;

    const isAdmin = req.user!.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this complaint"
      });
    }

    return res.status(200).json({
      success: true,
      complaint
    });

  } catch (error) {
    console.error("Fetching complaint error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching complaint"
    });
  }
};


// Get all complaints
// GET /api/complaints
// Private (Admin only)
export const getAllComplaints = async (req: Request, res: Response) => {
  try {
    const complaints = await Complaint.find()
      .populate("submittedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });

  } catch (error) {
    console.error("Fetching all complaints error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching complaints"
    });
  }
};

