import mongoose from "mongoose";
import { baseFields, baseOptions } from "./Donation.js";

const reportSchema = new mongoose.Schema(
  {
    ...baseFields,
    title: { type: String, required: true },
    storage_path: { type: String, required: true },
    original_filename: { type: String, required: true },
    content_type: { type: String, default: "application/pdf" },
    size: { type: Number, default: 0 },
    is_deleted: { type: Boolean, default: false },
  },
  baseOptions
);

export default mongoose.model("Report", reportSchema);
