
import { Request, Response } from "express";

import {
  createComplaintService,
  getMyComplaintsService,
  getComplaintByIdService,
  getAllComplaintsService,
  updateComplaintService,
  getComplaintHistoryService,
  ComplaintServiceError
} from "../services/complaintService.js";

// Helper for handling complaint errors
const handleComplaintError = (
  error: unknown,
  res: Response,
  operation: string,
  serverMessage: string
) => {
  if (error instanceof ComplaintServiceError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message
    });
  }

  console.error(`${operation} error:`, error);

  return res.status(500).json({
    success: false,
    message: serverMessage
  });
};

// 1. SUBMIT COMPLAINT
// POST /api/complaints
export const createComplaint = async (req: Request, res: Response) => {
  try {
    const { title, description, category, department } = req.body;

    const complaint = await createComplaintService(
      { title, description, category, department },
      req.user!.userId
    );

    return res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      complaint
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "Complaint submission",
      "Server error while submitting complaint"
    );
  }
};

// 2. GET STUDENT'S COMPLAINTS
// GET /api/complaints/my-complaints
export const getMyComplaints = async (req: Request, res: Response) => {
  try {
    const complaints = await getMyComplaintsService(req.user!.userId);

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "Fetching complaints",
      "Server error while fetching complaints"
    );
  }
};

// 3. GET SINGLE COMPLAINT
// GET /api/complaints/:id
export const getComplaintById = async (req: Request, res: Response) => {
  try {
    const complaint = await getComplaintByIdService(
       String(req.params.id),
      req.user!.userId,
      req.user!.role
    );

    return res.status(200).json({
      success: true,
      complaint
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "Fetching complaint",
      "Server error while fetching complaint"
    );
  }
};

// 4. GET ALL COMPLAINTS
// GET /api/complaints
export const getAllComplaints = async (req: Request, res: Response) => {
  try {
    const {
      search,
      department,
      category,
      status,
      priority,
      from,
      to,
      sort
    } = req.query;

    const complaints = await getAllComplaintsService({
      search: search as string | undefined,
      department: department as string | undefined,
      category: category as string | undefined,
      status: status as string | undefined,
      priority: priority as string | undefined,
      from: from as string | undefined,
      to: to as string | undefined,
      sort: sort as string | undefined
    });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "Fetching filtered complaints",
      "Server error while fetching complaints"
    );
  }
};

// 5. UPDATE COMPLAINT
// PATCH /api/complaints/:id
export const updateComplaint = async (req: Request, res: Response) => {
  try {
    const { status, priority, department, rejectionReason } = req.body;

    const complaint = await updateComplaintService(
       String(req.params.id),
      req.user!.userId,
      { status, priority, department, rejectionReason }
    );

    return res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      complaint
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "Updating complaint",
      "Server error while updating complaint"
    );
  }
};

// 6. GET COMPLAINT HISTORY
// GET /api/complaints/:id/history
export const getComplaintHistory = async (req: Request, res: Response) => {
  try {
    const history = await getComplaintHistoryService(
       String(req.params.id),
      req.user!.userId,
      req.user!.role
    );

    return res.status(200).json({
      success: true,
      count: history.length,
      history
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "Fetching complaint history",
      "Server error while fetching complaint history"
    );
  }
};
