import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Bounded in-memory inquiry ring buffer (prevents unbounded heap growth)
const MAX_INQUIRIES_LOG = 200;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 20;

interface InquirySubmission {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  eventDate: string;
  service: string;
  eventDetails: string;
  planner?: string;
  whatYouLike?: string;
  instagram?: string;
  referralSource?: string;
  createdAt: string;
  ip?: string;
}

const inquiriesLog: InquirySubmission[] = [];
const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function clampStr(val: unknown, maxLen: number): string {
  return String(val ?? "").trim().slice(0, maxLen);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    if (ipBuckets.size > 5000) ipBuckets.clear();
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Body parsing middleware (tightened from 1mb to 64kb for form JSON payloads)
  app.use(express.json({ limit: "64kb" }));
  app.use(express.urlencoded({ extended: true, limit: "64kb" }));

  // Health check API
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      studio: "Starline Cinema & Photography",
      timestamp: new Date().toISOString()
    });
  });

  // Contact Inquiries API
  app.post("/api/inquiries", async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        success: false,
        error: "Too many inquiry requests. Please wait a few minutes before trying again."
      });
    }

    try {
      const {
        name,
        email,
        contactNumber,
        eventDate,
        service,
        eventDetails,
        planner,
        whatYouLike,
        instagram,
        referralSource
      } = req.body;

      // Basic field validation
      if (!name || !email || !contactNumber || !eventDate || !eventDetails) {
        return res.status(400).json({
          success: false,
          error:
            "Required fields missing. Please provide name, email, contact number, event date, and celebration details."
        });
      }

      const inquiryId = `str_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const newInquiry: InquirySubmission = {
        id: inquiryId,
        name: clampStr(name, 160),
        email: clampStr(email, 200).toLowerCase(),
        contactNumber: clampStr(contactNumber, 40),
        eventDate: clampStr(eventDate, 80),
        service: clampStr(service || "Dual Atelier (Photography + Cinematography)", 160),
        eventDetails: clampStr(eventDetails, 4000),
        planner: planner ? clampStr(planner, 160) : undefined,
        whatYouLike: whatYouLike ? clampStr(whatYouLike, 1000) : undefined,
        instagram: instagram ? clampStr(instagram, 100) : undefined,
        referralSource: referralSource ? clampStr(referralSource, 160) : undefined,
        createdAt: new Date().toISOString(),
        ip: clientIp
      };

      inquiriesLog.push(newInquiry);
      if (inquiriesLog.length > MAX_INQUIRIES_LOG) {
        inquiriesLog.shift();
      }
      console.log(
        `[INQUIRY RECEIVED] [${newInquiry.id}] From: ${newInquiry.name} <${newInquiry.email}> for ${newInquiry.eventDate}`
      );

      // Optional webhook forwarding if configured in environment
      const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
      if (webhookUrl) {
        try {
          await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newInquiry)
          });
        } catch (webhookErr) {
          console.warn(
            "[WEBHOOK WARNING] Failed to forward inquiry to external webhook:",
            webhookErr
          );
        }
      }

      return res.status(201).json({
        success: true,
        message: "Inquiry received with gratitude. The directors will respond within 24-48 hours.",
        inquiryId
      });
    } catch (error) {
      console.error("[INQUIRY ERROR]", error);
      return res.status(500).json({
        success: false,
        error:
          "Internal server error while recording inquiry. Please contact hello@starline.studio directly."
      });
    }
  });

  // Newsletter Subscriptions API
  app.post("/api/newsletter", (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        success: false,
        error: "Too many requests. Please try again later."
      });
    }

    const email = clampStr(req.body?.email, 200);
    const firstName = clampStr(req.body?.firstName, 100);
    const lastName = clampStr(req.body?.lastName, 100);
    if (!email || !email.includes("@")) {
      return res.status(400).json({ success: false, error: "Valid email address required." });
    }

    console.log(`[NEWSLETTER SIGNUP] ${firstName} ${lastName} <${email}>`);
    return res.status(200).json({
      success: true,
      message: "Subscribed to Starline Journal dispatch."
    });
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
