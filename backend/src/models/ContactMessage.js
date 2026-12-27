import mongoose from "mongoose";
import { baseFields, baseOptions } from "./Donation.js";

const contactSchema = new mongoose.Schema(
  {
    ...baseFields,
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
  },
  baseOptions
);

export default mongoose.model("ContactMessage", contactSchema);
