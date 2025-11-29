import mongoose, { Schema, Document, Types } from "mongoose";

export type AgentLevel = "Silver" | "Gold" | "Diamond";

export interface IAgentProfile extends Document {
  user: Types.ObjectId;
  agentCode: string;
  level: AgentLevel;
  parentAgent?: Types.ObjectId | null;
  phone?: string;
  region?: string;
  notes?: string;
}

const agentProfileSchema = new Schema<IAgentProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    agentCode: { type: String, required: true, unique: true },
    level: {
      type: String,
      enum: ["Silver", "Gold", "Diamond"],
      default: "Silver",
    },
    parentAgent: { type: Schema.Types.ObjectId, ref: "AgentProfile", default: null },
    phone: String,
    region: String,
    notes: String
  },
  { timestamps: true }
);

export const AgentProfile = mongoose.model<IAgentProfile>(
  "AgentProfile",
  agentProfileSchema
);
