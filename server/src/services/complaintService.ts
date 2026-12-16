
import mongoose from "mongoose";
import Complaint from "../models/Complaint.js";
import ComplaintUpdate from "../models/ComplaintUpdate.js";

// Custom error for complaint-related operations
export class ComplaintServiceError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ComplaintServiceError";
  }
}

const validStatuses = [
  "submitted",
  "in-progress",
  "resolved",
  "closed",
  "rejected"
];

const validPriorities = ["low", "medium", "high"];

// 1. SUBMIT COMPLAINT
export const createComplaintService = async (
  data: {
    title: string;
    description: string;
    category: string;
    department: string;
  },
  userId: string
) => {
  const { title, description, category, department } = data;

  if (!title || !description || !category || !department) {
    throw new ComplaintServiceError(
      "Please provide title, description, category and department",
      400
    );
  }

  const complaint = await Complaint.create({
    title,
    description,
    category,
    department,
    submittedBy: userId
  });

  await ComplaintUpdate.create({
    complaint: complaint._id,
    updatedBy: userId,
    action: "complaint_submitted",
    field: "status",
    newValue: "submitted",
    comment: "Complaint submitted by student"
  });

  return complaint;
};

// 2. GET STUDENT'S COMPLAINTS
export const getMyComplaintsService = async (userId: string) => {
  return Complaint.find({
    submittedBy: userId
  }).sort({ createdAt: -1 });
};

// 3. GET SINGLE COMPLAINT
export const getComplaintByIdService = async (
  id: string,
  userId: string,
  role: string
) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new ComplaintServiceError("Invalid complaint ID", 400);
  }

  const complaint = await Complaint.findById(id)
    .populate("submittedBy", "name email");

  if (!complaint) {
    throw new ComplaintServiceError("Complaint not found", 404);
  }

  const submittedBy = complaint.submittedBy as unknown as {
    _id: mongoose.Types.ObjectId;
    name: string;
    email: string;
  };

  const isOwner = submittedBy._id.toString() === userId;
  const isAdmin = role === "admin";

  if (!isOwner && !isAdmin) {
    throw new ComplaintServiceError(
      "You are not authorized to view this complaint",
      403
    );
  }

  return complaint;
};

// 4. GET ALL COMPLAINTS WITH FILTERS
export const getAllComplaintsService = async (filters: {
  search?: string;
  department?: string;
  category?: string;
  status?: string;
  priority?: string;
  from?: string;
  to?: string;
  sort?: string;
}) => {
  const {
    search,
    department,
    category,
    status,
    priority,
    from,
    to,
    sort
  } = filters;

  const filter: Record<string, any> = {};

  // Search title and description
  if (search) {
    const searchText = search.trim();

    const escapedSearch = searchText.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filter.$or = [
      { title: { $regex: escapedSearch, $options: "i" } },
      { description: { $regex: escapedSearch, $options: "i" } }
    ];
  }

  // Filter by department
  if (department) {
    const escapedDepartment = department.trim().replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filter.department = {
      $regex: `^${escapedDepartment}$`,
      $options: "i"
    };
  }

  // Filter by category
  if (category) {
    const escapedCategory = category.trim().replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filter.category = {
      $regex: `^${escapedCategory}$`,
      $options: "i"
    };
  }

  // Filter by status
  const validStatuses = [
    "submitted",
    "in-progress",
    "resolved",
    "closed",
    "rejected"
  ];

  if (status) {
    if (!validStatuses.includes(status)) {
      throw new ComplaintServiceError("Invalid complaint status", 400);
    }

    filter.status = status;
  }

  // Filter by priority
  const validPriorities = ["low", "medium", "high"];

  if (priority) {
    if (!validPriorities.includes(priority)) {
      throw new ComplaintServiceError("Invalid complaint priority", 400);
    }

    filter.priority = priority;
  }

  // Filter by date range
  if (from || to) {
    filter.createdAt = {};

    if (from) {
      const startDate = new Date(from);

      if (isNaN(startDate.getTime())) {
        throw new ComplaintServiceError("Invalid starting date", 400);
      }

      filter.createdAt.$gte = startDate;
    }

    if (to) {
      const endDate = new Date(`${to}T23:59:59.999Z`);

      if (isNaN(endDate.getTime())) {
        throw new ComplaintServiceError("Invalid ending date", 400);
      }

      filter.createdAt.$lte = endDate;
    }
  }

  // Fetch matching complaints
  let query = Complaint.find(filter)
    .populate("submittedBy", "name email");

  if (sort === "oldest") {
    query = query.sort({ createdAt: 1 });
  } else {
    query = query.sort({ createdAt: -1 });
  }

  const complaints = await query;

  // Sort by priority when requested
  if (sort === "priority") {
    const priorityOrder: Record<string, number> = {
      high: 3,
      medium: 2,
      low: 1
    };

    complaints.sort((a, b) => {
      return (
        priorityOrder[b.priority] - priorityOrder[a.priority] ||
        b.createdAt.getTime() - a.createdAt.getTime()
      );
    });
  }

  return complaints;
};

// 5. UPDATE COMPLAINT
export const updateComplaintService = async (
  id: string,
  userId: string,
  data: {
    status?: string;
    priority?: string;
    department?: string;
    rejectionReason?: string;
  }
) => {
  const { status, priority, department, rejectionReason } = data;

  if (!mongoose.isValidObjectId(id)) {
    throw new ComplaintServiceError("Invalid complaint ID", 400);
  }

  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new ComplaintServiceError("Complaint not found", 404);
  }

  // Store original values
  const oldValues = {
    status: complaint.status,
    priority: complaint.priority,
    department: complaint.department,
    rejectionReason: complaint.rejectionReason
  };

  // Validate status
  if (status !== undefined) {
    if (!validStatuses.includes(status)) {
      throw new ComplaintServiceError("Invalid complaint status", 400);
    }

    complaint.status = status as typeof complaint.status;
  }

  // Validate priority
  if (priority !== undefined) {
    if (!validPriorities.includes(priority)) {
      throw new ComplaintServiceError("Invalid complaint priority", 400);
    }

    complaint.priority = priority as typeof complaint.priority;
  }

  // Update department
  if (department !== undefined) {
    if (typeof department !== "string" || !department.trim()) {
      throw new ComplaintServiceError("Invalid department", 400);
    }

    complaint.department = department.trim();
  }

  // Handle rejection reason
  if (status === "rejected") {
    if (
      typeof rejectionReason !== "string" ||
      !rejectionReason.trim()
    ) {
      throw new ComplaintServiceError(
        "A rejection reason is required",
        400
      );
    }

    complaint.rejectionReason = rejectionReason.trim();
  } else if (status && status !== "rejected") {
    complaint.rejectionReason = undefined;
  }

  // Prepare history entries
  const historyEntries = [];

  if (status !== undefined && status !== oldValues.status) {
    historyEntries.push({
      complaint: complaint._id,
      updatedBy: userId,
      action: "status_changed",
      field: "status",
      oldValue: oldValues.status,
      newValue: complaint.status
    });
  }

  if (priority !== undefined && priority !== oldValues.priority) {
    historyEntries.push({
      complaint: complaint._id,
      updatedBy: userId,
      action: "priority_changed",
      field: "priority",
      oldValue: oldValues.priority,
      newValue: complaint.priority
    });
  }

  if (department !== undefined && department !== oldValues.department) {
    historyEntries.push({
      complaint: complaint._id,
      updatedBy: userId,
      action: "department_changed",
      field: "department",
      oldValue: oldValues.department,
      newValue: complaint.department
    });
  }

  if (
    status === "rejected" &&
    rejectionReason!.trim() !== oldValues.rejectionReason
  ) {
    historyEntries.push({
      complaint: complaint._id,
      updatedBy: userId,
      action: "complaint_rejected",
      field: "rejectionReason",
      oldValue: oldValues.rejectionReason,
      newValue: complaint.rejectionReason
    });
  }

  // Save complaint and history
  await complaint.save();

  if (historyEntries.length > 0) {
    await ComplaintUpdate.insertMany(historyEntries);
  }

  return complaint;
};

// 6. GET COMPLAINT HISTORY
export const getComplaintHistoryService = async (
  id: string,
  userId: string,
  role: string
) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new ComplaintServiceError("Invalid complaint ID", 400);
  }

  const complaint = await Complaint.findById(id);

  if (!complaint) {
    throw new ComplaintServiceError("Complaint not found", 404);
  }

  if (
    complaint.submittedBy.toString() !== userId &&
    role !== "admin"
  ) {
    throw new ComplaintServiceError(
      "You are not allowed to view this complaint history",
      403
    );
  }

  const history = await ComplaintUpdate.find({
    complaint: id
  })
    .populate("updatedBy", "name email role")
    .sort({ createdAt: 1 });

  return history;
};
