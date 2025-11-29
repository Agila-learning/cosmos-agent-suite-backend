import { Schema, model, Document, Types } from "mongoose";

export type PayoutStatus = "pending" | "paid";

export interface ICommission extends Document {
  deal: Types.ObjectId;
  agent: Types.ObjectId; // AgentProfile
  amount: number;
  payoutStatus: PayoutStatus;
  payoutDate?: Date;
}

const commissionSchema = new Schema<ICommission>(
  {
    deal: { type: Schema.Types.ObjectId, ref: "Deal", required: true },
    agent: { type: Schema.Types.ObjectId, ref: "AgentProfile", required: true },
    amount: { type: Number, required: true },
    payoutStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
    payoutDate: { type: Date },
  },
  { timestamps: true }
);

export const Commission = model<ICommission>("Commission", commissionSchema);
