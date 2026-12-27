import "dotenv/config";
import { connectDB } from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    import("./src/app.js").then(({ default: app }) => {
      app.listen(PORT, () => {
        console.log(`ADHAR API listening on http://localhost:${PORT}`);
      });
    });
  })
  .catch((err) => {
    console.error("Failed to start — could not connect to MongoDB:", err.message);
    process.exit(1);
  });
