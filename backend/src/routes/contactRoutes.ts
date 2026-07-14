import { Router, Request, Response } from "express";
import { sendContactEmail } from "../config/mailer";

interface ContactFormPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
}

const router = Router();

router.post("/", async (req: Request, res: Response) => {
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
    await sendContactEmail({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone || undefined,
      message: trimmedMessage,
    });

    res.status(201).json({ success: true, message: "Your enquiry has been sent successfully." });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    res.status(500).json({ success: false, error: "Failed to send message. Please try again later." });
  }
});

export default router;