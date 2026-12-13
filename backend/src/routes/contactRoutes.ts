import { Router, Request, Response } from "express";
import { sendContactEmail } from "../config/mailer";
import Enquiry from "../models/Enquiry";
import { optionalUser } from "../middleware/auth";

interface ContactFormPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
}

const router = Router();

router.post("/", optionalUser, async (req: Request, res: Response) => {
  const { name, email, phone, message } = req.body as ContactFormPayload;

  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  const trimmedPhone = typeof phone === "string" ? phone.trim() : "";
  const trimmedMessage = typeof message === "string" ? message.trim() : "";

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return res.status(400).json({ success: false, error: "name, email, and message are required" });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return res.status(400).json({ success: false, error: "please provide a valid email address" });
  }

  try {
    // Save first, so the enquiry always reaches the admin panel.
    // If a user is logged in, it is linked to their account (shows in "My Enquiries").
    await Enquiry.create({
      user: res.locals.userId,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      message: trimmedMessage,
    });
  } catch (err) {
    console.error("Failed to save enquiry:", err);
    return res.status(500).json({ success: false, error: "Failed to send message. Please try again later." });
  }

  // The email is a bonus: if it fails, the enquiry is still saved, so don't scare the visitor.
  try {
    await sendContactEmail({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone || undefined,
      message: trimmedMessage,
    });
  } catch (err) {
    console.error("Enquiry saved, but the notification email failed:", err);
  }

  res.status(201).json({ success: true, message: "Your enquiry has been sent successfully." });
});

export default router;
