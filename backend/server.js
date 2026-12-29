import { fileURLToPath } from "node:url";
import express from "express";
import { appendFile } from "node:fs/promises";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware

app.use(express.json({ limit: "40kb" }));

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

setInterval(() => {
  for (const [ip, entry] of rateLimit) {
    if (Date.now() - entry.firstRequest >= RATE_LIMIT_WINDOW) rateLimit.delete(ip);
  }
}, RATE_LIMIT_WINDOW).unref();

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

  const fields = ["name", "email", "message"].map(key => {
    const value = req.body?.[key];
    return typeof value === "string" ? value.trim() : "";
  });
  const [name, email, message] = fields;
  if (/[\r\n]/.test(name + email) || /[,;<>]/.test(email)) {
    return res.status(400).json({ success: false, message: "Invalid contact details." });
  }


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
    const record = { name, email, message, receivedAt: new Date().toISOString() };
    await appendFile(new URL("./inbox.jsonl", import.meta.url), JSON.stringify(record) + "\n");
    res.json({ success: true, message: "Message saved locally." });
  } catch (error) {
    console.error("Local inbox write error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to save message. Please try again later.",
    });
  }
});

export default app;
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORT, "127.0.0.1", () => console.log("Local API on port", PORT));
}
