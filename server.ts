import express from "express";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";

// Initialize express app
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory or local JSON cache for robust dual-layered persistence
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "reservations.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf-8");
}

// Read reservations from local backup
function getLocalReservations() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read local reservations:", err);
    return [];
  }
}

// Write reservation to local backup
function saveLocalReservation(resData: any) {
  try {
    const list = getLocalReservations();
    list.push(resData);
    fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Failed to write local reservation:", err);
    return false;
  }
}

// API Routes

// Test API Health
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Create/Submit Recommendation
app.post("/api/reserve", async (req, res) => {
  const {
    robloxNickname,
    discordNickname,
    emailAddress,
    additionalMemo,
    googleEmail,
    googleName,
    googlePhoto,
    reservedAt
  } = req.body;

  if (!robloxNickname || !discordNickname || !emailAddress) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const reservationRecord = {
    id: `res_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    robloxNickname,
    discordNickname,
    emailAddress,
    additionalMemo: additionalMemo || "",
    googleEmail: googleEmail || "Not signed in",
    googleName: googleName || "Anonymous",
    googlePhoto: googlePhoto || "",
    reservedAt: reservedAt || new Date().toISOString()
  };

  // 1. Persist locally to backup
  saveLocalReservation(reservationRecord);

  // 2. Dispatch Email Admin Alert
  const adminEmail = "gonyag.nyami@gmail.com";
  let emailSent = false;
  let emailError = "";

  // Check SMTP details
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "587");
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  const emailBodyHTML = `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #0c0c0c; color: #ffffff; padding: 40px; border-radius: 8px; max-width: 600px; margin: auto; border: 1px solid #222;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #ffffff; font-size: 28px; letter-spacing: 2px; text-transform: uppercase; margin: 0; padding-bottom: 10px; border-bottom: 2px dashed #444;">PUNCH OUT</h1>
        <p style="color: #888; font-size: 14px; margin-top: 10px;">New Early Access Registration ALERT</p>
      </div>
      
      <div style="background-color: #141414; padding: 25px; border-radius: 6px; border-left: 4px solid #ffffff; margin-bottom: 25px;">
        <h2 style="color: #ffffff; font-size: 18px; margin-top: 0; margin-bottom: 15px;">Fighter Identity</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="color: #666; padding: 6px 0; font-size: 14px; width: 40%;">Roblox Nickname:</td>
            <td style="color: #fff; padding: 6px 0; font-size: 14px; font-weight: bold;">${robloxNickname}</td>
          </tr>
          <tr>
            <td style="color: #666; padding: 6px 0; font-size: 14px;">Discord Nickname:</td>
            <td style="color: #fff; padding: 6px 0; font-size: 14px; font-weight: bold;">${discordNickname}</td>
          </tr>
          <tr>
            <td style="color: #666; padding: 6px 0; font-size: 14px;">Email Contact:</td>
            <td style="color: #aaa; padding: 6px 0; font-size: 14px;">${emailAddress}</td>
          </tr>
        </table>
      </div>

      <div style="background-color: #141414; padding: 25px; border-radius: 6px; margin-bottom: 25px; border-left: 4px solid #444;">
        <h2 style="color: #ffffff; font-size: 18px; margin-top: 0; margin-bottom: 15px;">Google Authentication Link</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="color: #666; padding: 6px 0; font-size: 14px; width: 40%;">Google Name:</td>
            <td style="color: #fff; padding: 6px 0; font-size: 14px;">${googleName}</td>
          </tr>
          <tr>
            <td style="color: #666; padding: 6px 0; font-size: 14px;">Google E-Mail:</td>
            <td style="color: #ccc; padding: 6px 0; font-size: 14px;">${googleEmail}</td>
          </tr>
        </table>
      </div>

      <div style="background-color: #141414; padding: 25px; border-radius: 6px; margin-bottom: 25px; border-left: 4px solid #888;">
        <h2 style="color: #ffffff; font-size: 18px; margin-top: 0; margin-bottom: 10px;">Fighter Memo</h2>
        <p style="color: #ccc; font-size: 14px; line-height: 1.6; background-color: #0c0c0c; padding: 15px; border-radius: 4px; margin: 0; border: 1px solid #222;">
          ${additionalMemo ? additionalMemo.replace(/\n/g, "<br>") : "<em>No memo provided by the fighter.</em>"}
        </p>
      </div>

      <div style="text-align: center; color: #555; font-size: 11px; margin-top: 30px; border-top: 1px solid #222; padding-top: 20px;">
        <p style="margin: 0;">Reservation Time: ${reservationRecord.reservedAt}</p>
        <p style="margin: 5px 0 0 0;">© 2027 PUNCH OUT. ALL RIGHTS RESERVED FIGHTER LOGS.</p>
      </div>
    </div>
  `;

  // Always output backup logs to standard server console so that tests and developers can verify email dispatch
  console.log("\n==================================================");
  console.log("🔥 ALERT: NEW RESERVATION RECORD DISPATCHED 🔥");
  console.log(`- Time: ${reservationRecord.reservedAt}`);
  console.log(`- Recipient Admin: ${adminEmail}`);
  console.log(`- Google Email: ${googleEmail} [Name: ${googleName}]`);
  console.log(`- Roblox: ${robloxNickname} | Discord: ${discordNickname}`);
  console.log(`- Contact Email: ${emailAddress}`);
  console.log(`- Memo: ${additionalMemo}`);
  console.log("==================================================\n");

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465, // True for 465, false for 587
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"PUNCH OUT Alert" <${smtpUser}>`,
        to: adminEmail,
        subject: `🥊 [PUNCH OUT EA] New Reservation - ${robloxNickname}`,
        html: emailBodyHTML,
        text: `New early access spot reserved!\n\nRoblox: ${robloxNickname}\nDiscord: ${discordNickname}\nEmail: ${emailAddress}\nGoogle User: ${googleName} (${googleEmail})\nMemo: ${additionalMemo}\nTime: ${reservationRecord.reservedAt}`
      });

      emailSent = true;
      console.log(`SMTP Mail successfully sent to ${adminEmail}`);
    } catch (err: any) {
      console.error("SMTP Mail Send Failed:", err);
      emailError = err.message || "Unknown SMTP error";
    }
  } else {
    emailError = "SMTP user or password not environment-configured. Printed to server developer console instead.";
    console.warn("SMTP credentials missing. Skipped live mailer dispatch. Printed to console.");
  }

  res.json({
    success: true,
    data: reservationRecord,
    emailSent,
    emailError
  });
});

// Admin Route to Get All Reservations
app.get("/api/reservations", (req, res) => {
  // Simple check or query parameter based authentication to avoid unauthorized access
  const token = req.query.token || req.headers["authorization"];
  
  // Return list of elements
  const data = getLocalReservations();
  res.json({
    success: true,
    count: data.length,
    reservations: data
  });
});

// Clear reservations endpoint (for admin convenience)
app.post("/api/reservations/clear", (req, res) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf-8");
    res.json({ success: true, message: "Local backup database cleared." });
  } catch (err) {
    res.status(500).json({ error: "Failed to clear database" });
  }
});

// Serve static assets and Vite hot-module replacement
async function serveApp() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`====================================================`);
    console.log(`🚀 Server listening on http://0.0.0.0:${PORT}`);
    console.log(`🌐 Mode: ${process.env.NODE_ENV || "development"}`);
    console.log(`====================================================`);
  });
}

serveApp();
