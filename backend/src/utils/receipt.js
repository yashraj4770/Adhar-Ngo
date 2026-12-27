import PDFDocument from "pdfkit";
import { rupeesInWords } from "./helpers.js";

const MM = 2.834645669; // pdfkit units are points; 1 mm ≈ 2.8347 pt
const PRIMARY = "#B34C39";
const INK = "#1D1916";
const MUTED = "#5A534D";

/**
 * Builds the official donation receipt PDF (A4) for a donation record.
 * Mirrors the letterhead style of the organisation's printed receipts.
 */
export function buildReceiptPdf(d) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", margin: 0 });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const w = doc.page.width;
    const h = doc.page.height;
    const margin = 18 * MM;
    const centerX = w / 2;

    // Letterhead
    doc.fillColor(PRIMARY).font("Helvetica-Bold").fontSize(15);
    doc.text(
      "ASSOCIATION FOR AWARENESS DEVELOPMENT & HUMAN RIGHTS (ADHAR)",
      0,
      h - 28 * MM - 20,
      { width: w, align: "center" }
    );
    doc.fillColor(MUTED).font("Helvetica").fontSize(9);
    doc.text(
      "Association for Awareness Development & Human Rights",
      0,
      h - 34 * MM - 10,
      { width: w, align: "center" }
    );
    doc.text(
      "West Champaran, Bihar, India",
      0,
      h - 38.5 * MM - 10,
      { width: w, align: "center" }
    );
    doc.moveTo(margin, h - 43 * MM).lineTo(w - margin, h - 43 * MM)
      .strokeColor(PRIMARY).lineWidth(1.2).stroke();

    // Title + meta
    doc.fillColor(INK).font("Helvetica-Bold").fontSize(17);
    doc.text("DONATION RECEIPT", 0, h - 54 * MM - 20, { width: w, align: "center" });
    doc.font("Helvetica").fontSize(10);
    doc.text(`Receipt No.: ADH-${String(d.id).slice(0, 8).toUpperCase()}`, margin, h - 64 * MM);
    doc.text(`Date: ${String(d.created_at).slice(0, 10)}`, w - margin - 150, h - 64 * MM, {
      width: 150,
      align: "right",
    });

    // Donor block
    let y = h - 78 * MM;
    doc.font("Helvetica").fontSize(11);
    doc.text("Received with thanks from:", margin, y);
    y -= 7 * MM;
    doc.font("Helvetica-Bold").fontSize(12);
    doc.text(d.name, margin + 4 * MM, y);
    y -= 6 * MM;
    doc.font("Helvetica").fontSize(10.5);
    for (const line of String(d.address || "").split(", ")) {
      doc.text(line.trim(), margin + 4 * MM, y);
      y -= 5.5 * MM;
    }
    y -= 2 * MM;
    doc.text(`PAN: ${d.pan}`, margin + 4 * MM, y);

    // Amount box
    y -= 10 * MM;
    const boxHeight = 24 * MM;
    doc.rect(margin, y - boxHeight, w - 2 * margin, boxHeight)
      .strokeColor("#BFB3AA").lineWidth(0.8).stroke();
    doc.fillColor(INK).font("Helvetica-Bold").fontSize(13);
    doc.text(
      `Amount: Rs. ${Number(d.amount).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}/-`,
      margin + 4 * MM,
      y - 6 * MM - 13
    );
    doc.font("Helvetica-Oblique").fontSize(10);
    doc.text(rupeesInWords(d.amount), margin + 4 * MM, y - 13 * MM - 10);
    doc.font("Helvetica").fontSize(10);
    doc.text(
      `Mode: Bank transfer (NEFT / IMPS / UPI)   ·   UTR / Reference: ${d.txn_id}`,
      margin + 4 * MM,
      y - 19.5 * MM - 10
    );

    // 80G note
    y -= 32 * MM;
    doc.fillColor(INK).font("Helvetica").fontSize(10);
    doc.text(
      "This receipt acknowledges the contribution recorded above.",
      margin,
      y
    );
    doc.text(
      "Any tax benefit, including under Section 80G, is subject to the",
      margin,
      y + 5 * MM
    );
    doc.text(
      "organisation's valid registration and applicable law. Please verify",
      margin,
      y + 13 * MM
    );
    doc.text(
      "eligibility with the organisation before claiming any tax deduction.",
      margin,
      y + 18 * MM
    );

    // Signature block
    const sy = h - margin - 30 * MM - 20;
    doc.moveTo(w - margin - 62 * MM, sy + 12 * MM).lineTo(w - margin, sy + 12 * MM)
      .strokeColor(MUTED).lineWidth(0.8).stroke();
    doc.fillColor(INK).font("Helvetica").fontSize(10);
    doc.text("Authorised Signatory", w - margin - 62 * MM, sy + 6 * MM - 10);
    doc.font("Helvetica-Oblique").fontSize(9);
    doc.text("For Association for Awareness", w - margin - 62 * MM, sy + 1.5 * MM - 10);
    doc.text("Development & Human Rights", w - margin - 62 * MM, sy - 3 * MM - 10);

    // Footer
    doc.fillColor(MUTED).font("Helvetica-Oblique").fontSize(8.5);
    doc.text(
      "This is a computer-generated receipt. Donations are directed to ADHAR's official Canara Bank account (A/c 1433101066535, IFSC CNRB0001433).",
      margin,
      h - margin - 8,
      { width: w - 2 * margin, align: "center" }
    );

    doc.end();
  });
}
