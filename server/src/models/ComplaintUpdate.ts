
import mongoose, { Document, Schema } from "mongoose";

export interface IComplaintUpdate extends Document {
  complaint: mongoose.Types.ObjectId;
  updatedBy: mongoose.Types.ObjectId;
  action: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  comment?: string;
  createdAt: Date;
}

const complaintUpdateSchema = new Schema<IComplaintUpdate>(
  {
    complaint: {
      type: Schema.Types.ObjectId,
      ref: "Complaint",
      required: true
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    action: {
      type: String,
      required: true,
      trim: true
    },
    field: {
      type: String,
      trim: true
    },
    oldValue: {
      type: String,
      trim: true
    },
    newValue: {
      type: String,
      trim: true
    },
    comment: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

const ComplaintUpdate = mongoose.model<IComplaintUpdate>(
  "ComplaintUpdate",
  complaintUpdateSchema
);

export default ComplaintUpdate;
