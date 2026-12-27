import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import communityRoutes from "./routes/community.routes.js";
import donationRoutes from "./routes/donations.routes.js";
import volunteerRoutes from "./routes/volunteers.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import reportRoutes from "./routes/reports.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.use(
  cors({
    origin: process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(",").map((s) => s.trim())
      : "*",
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("tiny"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "ADHAR API" });
});

// Ensures the DB connection exists in both `node server.js` and serverless mode.
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.get("/api", (req, res) => res.json({ message: "ADHAR API" }));
app.use("/api", communityRoutes);
app.use("/api", donationRoutes);
app.use("/api", volunteerRoutes);
app.use("/api", contactRoutes);
app.use("/api", reportRoutes);
app.use("/api", adminRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
