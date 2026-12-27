import { Router } from "express";
import Volunteer from "../models/Volunteer.js";
import { validateVolunteer } from "../utils/validators.js";

const router = Router();

router.post("/volunteers", async (req, res, next) => {
  try {
    const b = req.body || {};
    const error = validateVolunteer(b);
    if (error) return res.status(400).json({ detail: error });

    const volunteer = await Volunteer.create({
      name: b.name.trim(),
      email: b.email.trim(),
      phone: b.phone ? b.phone.trim() : null,
      interest: (b.interest || "general").trim(),
      message: b.message ? b.message : null,
    });
    res.status(201).json(volunteer.toJSON());
  } catch (err) {
    next(err);
  }
});

export default router;
