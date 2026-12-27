import { Router } from "express";
import Donation from "../models/Donation.js";
import Volunteer from "../models/Volunteer.js";

const router = Router();

router.get("/community", async (req, res, next) => {
  try {
    const agg = await Donation.aggregate([
      { $match: { status: "verified" } },
      { $group: { _id: null, supporters: { $sum: 1 }, total: { $sum: "$amount" } } },
    ]);
    const summary = agg[0] || { supporters: 0, total: 0 };
    const volunteers = await Volunteer.countDocuments({});
    res.json({
      supporters: summary.supporters,
      pledged_total: Math.round((summary.total || 0) * 100) / 100,
      volunteers,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
