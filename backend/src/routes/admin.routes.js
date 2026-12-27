import { Router } from "express";
import { open, unlink } from "node:fs/promises";
import Donation from "../models/Donation.js";
import Volunteer from "../models/Volunteer.js";
import ContactMessage from "../models/ContactMessage.js";
import Report from "../models/Report.js";
import { requireAdmin } from "../middleware/adminAuth.js";
import { upload } from "../config/upload.js";
import { toCsv } from "../utils/helpers.js";
import { buildReceiptPdf } from "../utils/receipt.js";

const router = Router();

router.get("/admin/overview", requireAdmin, async (req, res, next) => {
  try {
    const dons = await Donation.find().sort({ created_at: -1 }).limit(500).lean();
    const vols = await Volunteer.find().sort({ created_at: -1 }).limit(500).lean();
    const msgs = await ContactMessage.find().sort({ created_at: -1 }).limit(500).lean();

    const pick = (d, keys) => {
      const { _id, ...rest } = d;
      const out = { id: _id };
      for (const k of keys) out[k] = rest[k] ?? null;
      return out;
    };

    const donations = dons.map((d) =>
      pick(d, ["name", "email", "phone", "address", "pan", "amount", "txn_id", "message", "status", "created_at"])
    );
    const volunteers = vols.map((v) =>
      pick(v, ["name", "email", "phone", "interest", "message", "created_at"])
    );
    const messages = msgs.map((m) => pick(m, ["name", "email", "message", "created_at"]));
    const total = donations.reduce((sum, d) => sum + (d.amount || 0), 0);

    res.json({
      summary: {
        supporters: donations.length,
        pledged_total: Math.round(total * 100) / 100,
        volunteers: volunteers.length,
        messages: messages.length,
      },
      donations,
      volunteers,
      messages,
    });
  } catch (err) {
    next(err);
  }
});


router.patch("/admin/donations/:id/verify", requireAdmin, async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { $set: { status: "verified", verified_at: new Date().toISOString() } },
      { new: true, runValidators: true }
    ).select("_id status verified_at");
    if (!donation) return res.status(404).json({ detail: "Donation not found." });
    res.json({ id: donation.id, status: donation.status, verified_at: donation.verified_at });
  } catch (err) {
    next(err);
  }
});

router.get("/admin/donations/:id/receipt", requireAdmin, async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id).lean();
    if (!donation) return res.status(404).json({ detail: "Donation not found." });
    if (donation.status !== "verified") {
      return res.status(409).json({ detail: "Verify the bank transaction before issuing a receipt." });
    }
    const pdf = await buildReceiptPdf({ ...donation, id: donation._id });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="ADH-Receipt-${String(donation._id).slice(0, 8).toUpperCase()}.pdf"`
    );
    res.setHeader("Cache-Control", "private, no-store");
    res.send(pdf);
  } catch (err) {
    next(err);
  }
});

router.get("/admin/export", requireAdmin, async (req, res, next) => {
  try {
    const type = req.query.type || "donations";
    const config = {
      donations: {
        model: Donation,
        fields: ["created_at", "name", "email", "phone", "address", "pan", "amount", "txn_id", "fund", "message", "status"],
      },
      volunteers: {
        model: Volunteer,
        fields: ["created_at", "name", "email", "phone", "interest", "message"],
      },
      messages: {
        model: ContactMessage,
        fields: ["created_at", "name", "email", "message"],
      },
    };
    if (!config[type]) return res.status(400).json({ detail: "Unknown export type" });

    const { model, fields } = config[type];
    const docs = await model.find().sort({ created_at: -1 }).limit(5000).lean();
    const csv = toCsv(fields, docs);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename="adhar-${type}.csv"`);
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

router.post("/admin/reports", requireAdmin, upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ detail: "No PDF file received." });

    // Do not trust the filename or browser-provided MIME type; verify the PDF signature.
    const handle = await open(req.file.path, "r");
    let signature;
    try {
      const header = Buffer.alloc(5);
      const { bytesRead } = await handle.read(header, 0, 5, 0);
      signature = header.subarray(0, bytesRead).toString("ascii");
    } finally {
      await handle.close();
    }
    if (signature !== "%PDF-") {
      await unlink(req.file.path).catch(() => {});
      return res.status(400).json({ detail: "The uploaded file is not a valid PDF." });
    }

    const name = req.file.originalname || "report.pdf";
    const title = ((req.body?.title || "").trim() || name.replace(/\.[^.]+$/, "")).slice(0, 120) || "Untitled report";

    const report = await Report.create({
      title,
      storage_path: req.file.path,
      original_filename: name,
      content_type: "application/pdf",
      size: req.file.size,
      is_deleted: false,
    });
    res.status(201).json({
      id: report._id,
      title: report.title,
      size: report.size,
      created_at: report.created_at,
    });
  } catch (err) {
    next(err);
  }
});

router.delete("/admin/reports/:id", requireAdmin, async (req, res, next) => {
  try {
    await Report.updateOne({ _id: req.params.id }, { $set: { is_deleted: true } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
