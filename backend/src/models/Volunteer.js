import mongoose from "mongoose";
import { baseFields, baseOptions } from "./Donation.js";

const volunteerSchema = new mongoose.Schema(
  {
    ...baseFields,
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: null },
    interest: { type: String, default: "general" },
    message: { type: String, default: null },
  },
  baseOptions
);

export default mongoose.model("Volunteer", volunteerSchema);
