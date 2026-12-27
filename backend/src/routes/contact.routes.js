import { Router } from "express";
import ContactMessage from "../models/ContactMessage.js";
import { validateContact } from "../utils/validators.js";

const router = Router();

router.post("/contact", async (req, res, next) => {
  try {
    const b = req.body || {};
    const error = validateContact(b);
    if (error) return res.status(400).json({ detail: error });

    const message = await ContactMessage.create({
      name: b.name.trim(),
      email: b.email.trim(),
      message: b.message.trim(),
    });
    res.status(201).json(message.toJSON());
  } catch (err) {
    next(err);
  }
});

export default router;
