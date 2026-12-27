import { Router } from "express";
import Donation from "../models/Donation.js";
import { validateDonation } from "../utils/validators.js";

const router = Router();

router.post("/donations", async (req, res, next) => {
  try {
    const b = req.body || {};
    const error = validateDonation(b);
    if (error) return res.status(400).json({ detail: error });

    const transactionReference = b.txn_id.trim().toUpperCase();
    const duplicate = await Donation.exists({ txn_id: transactionReference });
    if (duplicate) {
      return res.status(409).json({ detail: "This transaction reference has already been submitted." });
    }

    const donation = await Donation.create({
      name: b.name.trim(),
      email: b.email.trim(),
      phone: b.phone.trim(),
      address: b.address.trim(),
      pan: b.pan.trim().toUpperCase(),
      amount: Number(b.amount),
      txn_id: transactionReference,
      fund: (b.fund || "general").trim(),
      message: b.message ? b.message.trim() : null,
      // A submitted UTR is a claim, not proof that funds reached the bank.
      status: "pending_verification",
    });

    // Never return PAN, full address, phone, or transaction reference to the browser.
    res.status(201).json({
      id: donation.id,
      name: donation.name,
      email: donation.email,
      amount: donation.amount,
      status: donation.status,
      created_at: donation.created_at,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
