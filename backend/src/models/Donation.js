import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

const nowIso = () => new Date().toISOString();

export const baseOptions = {
  versionKey: false,
  toJSON: {
    transform: (doc, ret) => {
      ret.id = ret._id;
      delete ret._id;
      return ret;
    },
  },
};

export const baseFields = {
  _id: { type: String, default: () => randomUUID() },
  created_at: { type: String, default: nowIso },
};

const donationSchema = new mongoose.Schema(
  {
    ...baseFields,
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    pan: { type: String, required: true },
    amount: { type: Number, required: true },
    txn_id: { type: String, required: true },
    fund: { type: String, default: "general" },
    message: { type: String, default: null },
    status: { type: String, enum: ["pending_verification", "verified", "rejected"], default: "pending_verification" },
    verified_at: { type: String, default: null },
  },
  baseOptions
);

export default mongoose.model("Donation", donationSchema);
