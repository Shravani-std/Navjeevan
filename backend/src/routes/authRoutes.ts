import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import Admin from "../models/Admin";
import { requireAdmin, signToken } from "../middleware/auth";

const router = Router();

// ADMIN login. There is no admin signup: admins are created by the seed script
// or by an existing admin from the "Admins" page of the admin panel.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, error: "Too many login attempts. Try again in 15 minutes." },
});

router.post("/login", loginLimiter, async (req: Request, res: Response) => {
  const { username, password } = req.body as { username?: unknown; password?: unknown };

  if (typeof username !== "string" || typeof password !== "string" || !username || !password) {
    return res.status(400).json({ success: false, error: "Username and password are required" });
  }

  const admin = await Admin.findOne({ username: username.trim().toLowerCase() });
  const ok = admin ? await bcrypt.compare(password, admin.passwordHash) : false;

  if (!admin || !ok) {
    return res.status(401).json({ success: false, error: "Invalid username or password" });
  }

  res.json({ success: true, token: signToken(admin._id.toString(), "admin"), username: admin.username });
});

router.get("/me", requireAdmin, (_req: Request, res: Response) => {
  res.json({ success: true });
});

export default router;
