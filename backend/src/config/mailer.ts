import nodemailer, { type Transporter } from "nodemailer";
// Reads SMTP credentials from environment variables (see .env.example).
// Works with Gmail (use an App Password, not your regular password) or
// any other SMTP provider — just change SMTP_HOST/SMTP_PORT accordingly.
const transporter: Transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false, // true for port 465, false for 587/25
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface ContactEmailPayload {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  const { name, email, phone, message } = payload;

  const receiver = process.env.CONTACT_RECEIVER_EMAIL;
  if (!receiver) {
    throw new Error("CONTACT_RECEIVER_EMAIL is not set in .env");
  }

  await transporter.sendMail({
    from: `"Navjeevan Dairy Website" <${process.env.SMTP_USER}>`,
    to: receiver,
    replyTo: email,
    subject: `New enquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\n\nMessage:\n${message}`,
    html: `
      <h2>New enquiry from Navjeevan Dairy website</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || "—"}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br/>")}</p>
    `,
  });
}

export default transporter;