import path from "path";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import contactRoutes from "./routes/contactRoutes";
import authRoutes from "./routes/authRoutes";
import adminRoutes from "./routes/adminRoutes";
import publicRoutes from "./routes/publicRoutes";
import userRoutes from "./routes/userRoutes";
import { connectDB } from "./config/db";
import { uploadDir } from "./middleware/upload";

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is not set in .env");
  process.exit(1);
}

const app = express();
app.set("trust proxy", 1); // correct client IPs behind Render/Hostinger (for rate limiting)
const PORT = process.env.PORT || 5000;

// CLIENT_URL can be a comma-separated list, e.g. https://yoursite.com,http://localhost:5173
const origins = process.env.CLIENT_URL?.split(",").map((s) => s.trim());
app.use(cors(origins ? { origin: origins } : undefined));
app.use(express.json());

app.use("/uploads", express.static(uploadDir));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Navjeevan Dairy backend is running" });
});

app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/user", userRoutes);

// Serve the React build
const frontendDist = path.join(__dirname, "../../frontend/dist");
app.use(express.static(frontendDist));
app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.method !== "GET" || req.path.startsWith("/api") || req.path.startsWith("/uploads")) {
    return next();
  }
  res.sendFile(path.join(frontendDist, "index.html"));
});

// Central error handler (also catches multer upload errors)
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(400).json({ success: false, error: err.message || "Something went wrong" });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to start:", err);
    process.exit(1);
  });