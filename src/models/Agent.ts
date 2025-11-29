import { Schema, model, Types } from "mongoose";

export interface IAgent {
  user: Types.ObjectId; // reference to User
  level: "diamond" | "gold" | "silver";
  phone?: string;
  location?: string;
  businessBackground?: string;
  parent?: Types.ObjectId | null;
  kycStatus?: "pending" | "approved" | "rejected";
  stats?: {
    directAgentsCount: number;
    totalRevenue: number;
  };
}

const AgentSchema = new Schema<IAgent>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    level: {
      type: String,
      enum: ["diamond", "gold", "silver"],
      default: "silver",
    },

    phone: { type: String },
    location: { type: String },
    businessBackground: { type: String },

    parent: {
      type: Schema.Types.ObjectId,
      ref: "Agent",
      default: null,
    },

    kycStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    stats: {
      directAgentsCount: { type: Number, default: 0 },
      totalRevenue: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default model<IAgent>("Agent", AgentSchema);
