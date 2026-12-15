
import mongoose, { Document, Schema } from "mongoose";

export interface IComplaint extends Document {
  title: string;
  description: string;
  category: string;
  department: string;
  submittedBy: mongoose.Types.ObjectId;
  status: "submitted" | "in-progress" | "resolved" | "closed" | "rejected";
  priority: "low" | "medium" | "high";
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const complaintSchema = new Schema<IComplaint>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    department: {
      type: String,
      required: true,
      trim: true
    },

    submittedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["submitted", "in-progress", "resolved", "closed", "rejected"],
      default: "submitted"
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium"
    },

    rejectionReason: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Complaint = mongoose.model<IComplaint>(
  "Complaint",
  complaintSchema
);

export default Complaint;
