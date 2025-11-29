import mongoose, { Schema, Document, Types } from "mongoose";

export type LeadStatus = "new" | "in_progress" | "converted" | "lost";

export interface ILead extends Document {
  createdByAgent: Types.ObjectId;
  candidateName: string;
  candidatePhone: string;
  candidateEmail?: string;
  leadSource: string;
  status: LeadStatus;
  potentialRevenue?: number;
}

const leadSchema = new Schema<ILead>(
  {
    createdByAgent: {
      type: Schema.Types.ObjectId,
      ref: "AgentProfile",
      required: true,
    },
    candidateName: { type: String, required: true },
    candidatePhone: { type: String, required: true },
    candidateEmail: String,
    leadSource: { type: String, default: "Agent" },
    status: {
      type: String,
      enum: ["new", "in_progress", "converted", "lost"],
      default: "new",
    },
    potentialRevenue: Number
  },
  { timestamps: true }
);

export const Lead = mongoose.model<ILead>("Lead", leadSchema);
