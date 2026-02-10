import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting (simple in-memory, per IP)
const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 3;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now - entry.firstRequest > RATE_LIMIT_WINDOW) {
    rateLimit.set(ip, { firstRequest: now, count: 1 });
    return true;
  }

  if (entry.count >= MAX_REQUESTS) {
    return false;
  }

  entry.count++;
  return true;
}

// Create reusable transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter on startup
transporter.verify((error) => {
  if (error) {
    console.error("❌ Email transporter verification failed:", error.message);
    console.error("   Make sure you set EMAIL_PASS to a valid Gmail App Password in .env");
  } else {
    console.log("✅ Email transporter is ready to send messages");
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
  const clientIp = req.ip || req.connection.remoteAddress;

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please try again in a minute.",
    });
  }

  const { name, email, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required.",
    });
  }

  if (name.length > 100 || email.length > 100 || message.length > 5000) {
    return res.status(400).json({
      success: false,
      message: "Input too long.",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email address.",
    });
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: "sarukeshray2912@gmail.com",
      replyTo: email,
      subject: `📬 New Contact from Portfolio: ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #6366f1, #a855f7); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">New Contact Message</h1>
            <p style="color: #e0e7ff; margin-top: 8px;">Someone reached out through your portfolio!</p>
          </div>
          <div style="background: #1e1b2e; padding: 30px; border-radius: 0 0 12px 12px; color: #e2e8f0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #334155; color: #94a3b8; width: 80px; vertical-align: top;">Name</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #334155; color: #f1f5f9; font-weight: 600;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #334155; color: #94a3b8; vertical-align: top;">Email</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #334155;">
                  <a href="mailto:${escapeHtml(email)}" style="color: #818cf8; text-decoration: none;">${escapeHtml(email)}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #94a3b8; vertical-align: top;">Message</td>
                <td style="padding: 12px 0; color: #f1f5f9; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; text-align: center;">
              <a href="mailto:${escapeHtml(email)}" style="display: inline-block; background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">
                Reply to ${escapeHtml(name)}
              </a>
            </div>
          </div>
          <p style="text-align: center; color: #64748b; font-size: 12px; margin-top: 16px;">
            Sent from your portfolio contact form
          </p>
        </div>
      `,
    });

    res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Email send error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again later.",
    });
  }
});

// HTML escape utility
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return String(text).replace(/[&<>"']/g, (m) => map[m]);
}

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
