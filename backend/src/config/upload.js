import multer from "multer";

/** PDF uploads are stored on disk (local folder, or /tmp on serverless platforms). */
export function getUploadDir() {
  return process.env.UPLOAD_DIR || path.resolve(process.cwd(), "uploads");
}

import path from "node:path";
import fs from "node:fs";
import { randomUUID } from "node:crypto";

const uploadDir = getUploadDir();
fs.mkdirSync(uploadDir, { recursive: true });

export const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, `${randomUUID()}.pdf`),
  }),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const name = file.originalname || "report.pdf";
    const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
    if (ext !== "pdf") return cb(new Error("Only PDF files are allowed"));
    cb(null, true);
  },
});
