import { Router } from "express";
import path from "node:path";
import fs from "node:fs";
import Report from "../models/Report.js";

const router = Router();

router.get("/reports", async (req, res, next) => {
  try {
    const docs = await Report.find({ is_deleted: false })
      .sort({ created_at: -1 })
      .limit(500)
      .lean();
    res.json(
      docs.map((d) => ({
        id: d._id,
        title: d.title || "Untitled report",
        size: d.size || 0,
        created_at: d.created_at,
      }))
    );
  } catch (err) {
    next(err);
  }
});

router.get("/reports/:id/download", async (req, res, next) => {
  try {
    const record = await Report.findOne({ _id: req.params.id, is_deleted: false }).lean();
    if (!record) return res.status(404).json({ detail: "Report not found" });
    if (!record.storage_path || !fs.existsSync(record.storage_path)) {
      return res.status(404).json({ detail: "Report file not found on disk" });
    }
    const safeName = String(record.original_filename || "report.pdf").replace(/"/g, "");
    res.setHeader("Content-Type", record.content_type || "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename="${safeName}"`);
    fs.createReadStream(record.storage_path).pipe(res);
  } catch (err) {
    next(err);
  }
});

export default router;
