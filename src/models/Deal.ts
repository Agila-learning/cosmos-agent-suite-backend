import { Schema, model, Document, Types } from "mongoose";

export type DealStatus = "open" | "won" | "lost";

export interface IDeal extends Document {
  lead: Types.ObjectId;
  agent: Types.ObjectId; // closing agent (AgentProfile)
  amount: number;
  status: DealStatus;
  closedAt?: Date;
  notes?: string;
}

const dealSchema = new Schema<IDeal>(
  {
    lead: { type: Schema.Types.ObjectId, ref: "Lead", required: true },
    agent: { type: Schema.Types.ObjectId, ref: "AgentProfile", required: true },
    amount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["open", "won", "lost"],
      default: "open",
    },
    closedAt: { type: Date },
    notes: String,
  },
  { timestamps: true }
);

export const Deal = model<IDeal>("Deal", dealSchema);
