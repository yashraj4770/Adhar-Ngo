import mongoose from "mongoose";

let cachedConnection = null;

/** Reuse one MongoDB connection across local requests and serverless invocations. */
export async function connectDB() {
  if (cachedConnection) return cachedConnection;

  const uri = process.env.MONGO_URL;
  if (!uri) {
    throw new Error("MONGO_URL is not set. Copy backend/.env.example to backend/.env and configure it.");
  }

  cachedConnection = mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10,
  });

  try {
    await cachedConnection;
    console.log("MongoDB connected");
    return cachedConnection;
  } catch (error) {
    // Allow a later request to retry after a transient initial connection failure.
    cachedConnection = null;
    throw error;
  }
}
