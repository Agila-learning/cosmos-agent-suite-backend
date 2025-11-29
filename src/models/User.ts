import mongoose, { Schema, Document } from "mongoose";

export type UserRole = "super_admin" | "admin" | "agent" | "sub_agent" | "viewer";

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  status: "active" | "inactive" | "blocked";
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["super_admin", "admin", "agent", "sub_agent", "viewer"],
      default: "agent",
    },
    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    }
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", userSchema);
