
import { Request, Response } from "express";

import {
  createComplaintService,
  getMyComplaintsService,
  getComplaintByIdService,
  getAllComplaintsService,
  updateComplaintService,
  getComplaintHistoryService,
  ComplaintServiceError,
} from "../services/complaintService.js";

// Helper for handling complaint errors
const handleComplaintError = (
  error: unknown,
  res: Response,
  operation: string
) => {
  console.error(`Error ${operation}:`, error);

  if (error instanceof ComplaintServiceError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: `An error occurred while ${operation}`,
  });
};

// 1. CREATE COMPLAINT
export const createComplaint = async (
  req: Request,
  res: Response
) => {
  try {
    const { title, description, category } = req.body;

    const complaint = await createComplaintService(
      {
        title,
        description,
        category,
      },
      req.user!.userId
    );

    return res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      complaint,
    });
  } catch (error) {
    return handleComplaintError(error, res, "submitting complaint");
  }
};

// 2. GET STUDENT'S COMPLAINTS
export const getMyComplaints = async (
  req: Request,
  res: Response
) => {
  try {
    const complaints = await getMyComplaintsService(
      req.user!.userId
    );

    return res.status(200).json({
      success: true,
      complaints,
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "fetching your complaints"
    );
  }
};

// 3. GET SINGLE COMPLAINT
export const getComplaintById = async (
  req: Request,
  res: Response
) => {
  try {
    const complaint = await getComplaintByIdService(
      String(req.params.id),
      req.user!.userId,
      req.user!.role
    );

    return res.status(200).json({
      success: true,
      complaint,
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "fetching complaint"
    );
  }
};

// Helper to safely read query string values
const getQueryString = (value: unknown): string | undefined => {
  return typeof value === "string" ? value : undefined;
};

// 4. GET ALL COMPLAINTS (ADMIN)
export const getAllComplaints = async (
  req: Request,
  res: Response
) => {
  try {
    const complaints = await getAllComplaintsService({
      search: getQueryString(req.query.search),
      assignedDepartment: getQueryString(
        req.query.assignedDepartment
      ),
      category: getQueryString(req.query.category),
      status: getQueryString(req.query.status),
      priority: getQueryString(req.query.priority),
      from: getQueryString(req.query.from),
      to: getQueryString(req.query.to),
      sort: getQueryString(req.query.sort),
    });

    return res.status(200).json({
      success: true,
      complaints,
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "fetching complaints"
    );
  }
};

// 5. UPDATE COMPLAINT (ADMIN)
export const updateComplaint = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      status,
      priority,
      assignedDepartment,
      rejectionReason,
    } = req.body;

    const complaint = await updateComplaintService(
      String(req.params.id),
      req.user!.userId,
      {
        status,
        priority,
        assignedDepartment,
        rejectionReason,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      complaint,
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "updating complaint"
    );
  }
};

// 6. GET COMPLAINT HISTORY
export const getComplaintHistory = async (
  req: Request,
  res: Response
) => {
  try {
    const history = await getComplaintHistoryService(
      String(req.params.id),
      req.user!.userId,
      req.user!.role
    );

    return res.status(200).json({
      success: true,
      history,
    });
  } catch (error) {
    return handleComplaintError(
      error,
      res,
      "fetching complaint history"
    );
  }
};
