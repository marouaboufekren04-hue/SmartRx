"use strict";
/* SmartRx Clinic server — بدون أي مكتبات إلزامية (Node >= 16).
   - يخدّم مجلد public/ فقط (لا يكشف server.js ولا schema.sql)
   - POST /api/send-otp   : يرسل رمز 6 أرقام (SMTP حقيقي إن توفّر، وإلا وضع التجربة)
   - POST /api/verify-otp : يتحقق من الرمز (5 محاولات كحد أقصى)
   لإرسال بريد حقيقي: npm install ثم عيّن SMTP_USER و SMTP_PASS (انظر README). */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { createOtpService } = require("./otp");

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, "public");
const IS_PROD = process.env.NODE_ENV === "production";

let nodemailer = null;
try { nodemailer = require("nodemailer"); } catch (e) { /* اختياري */ }
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const SMTP_READY = !!(nodemailer && SMTP_USER && SMTP_PASS);
if ((SMTP_USER || SMTP_PASS) && !nodemailer) {
  console.warn("[SmartRx] تم ضبط SMTP لكن حزمة nodemailer غير مثبتة. نفّذ: npm install");
}

const transporter = SMTP_READY ? nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  requireTLS: true,
  auth: { user: SMTP_USER, pass: SMTP_PASS }
}) : null;

const otp = createOtpService();
setInterval(() => otp.sweep(), 60 * 1000).unref();

const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".csv": "text/csv; charset=utf-8"
};
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function readJson(req, limit = 10 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on("data", c => {
      size += c.length;
      if (size > limit) { reject(new Error("too_large")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}")); }
      catch (e) { reject(new Error("bad_json")); }
    });
    req.on("error", reject);
  });
}

async function handleSendOtp(req, res) {
  let body;
  try { body = await readJson(req); } catch (e) { return sendJson(res, 400, { ok: false, error: "طلب غير صالح." }); }
  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return sendJson(res, 400, { ok: false, error: "بريد إلكتروني غير صالح." });

  const issued = otp.issue(email, req.socket.remoteAddress || "unknown");
  if (!issued.ok) return sendJson(res, issued.status, { ok: false, error: issued.error });

  if (!SMTP_READY) {
    console.log(`\n[SmartRx • وضع التجربة] رمز التحقق لـ ${email}:  ${issued.code}\n`);
    const payload = { ok: true, dev: true, message: "وضع التجربة: لم يتم ضبط SMTP." };
    if (!IS_PROD) payload.devCode = issued.code;
    return sendJson(res, 200, payload);
  }

  try {
    await transporter.sendMail({
      from: `"SmartRx Clinic" <${SMTP_USER}>`,
      to: email,
      subject: "رمز التحقق لإنشاء الحساب - SmartRx Clinic",
      text: `رمز التحقق الخاص بك هو: ${issued.code} (صالح لمدة 5 دقائق).`,
      html: `<div dir="rtl" style="font-family:Arial,sans-serif;padding:16px;">
        <h2>تأكيد إنشاء الحساب - SmartRx Clinic</h2>
        <p>رمز التحقق المكوّن من 6 أرقام:</p>
        <div style="font-size:28px;font-weight:bold;letter-spacing:6px;padding:10px 18px;background:#f1f5f9;display:inline-block;border-radius:8px;">${issued.code}</div>
        <p style="color:#64748b;font-size:13px;margin-top:12px;">صالح لمدة 5 دقائق فقط. إن لم تطلبه فتجاهل هذه الرسالة.</p></div>`
    });
    return sendJson(res, 200, { ok: true, message: "تم إرسال رمز التحقق إلى بريدك الإلكتروني." });
  } catch (err) {
    otp.revoke(email);
    console.error("[SmartRx] فشل إرسال البريد:", err.message);
    return sendJson(res, 502, { ok: false, error: "تعذر إرسال البريد، تحقق من إعدادات SMTP في الخادم." });
  }
}

async function handleVerifyOtp(req, res) {
  let body;
  try { body = await readJson(req); } catch (e) { return sendJson(res, 400, { ok: false, error: "طلب غير صالح." }); }
  const email = String(body.email || "").trim().toLowerCase();
  if (!email || !body.code) return sendJson(res, 400, { ok: false, error: "يرجى إدخال البريد والرمز." });
  const r = otp.verify(email, body.code);
  if (!r.ok) return sendJson(res, r.status, { ok: false, error: r.error });
  return sendJson(res, 200, { ok: true, verified: true });
}

function serveStatic(req, res) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://x").pathname); }
  catch (e) { res.writeHead(400); return res.end("Bad request"); }

  if (pathname === "/") { res.writeHead(302, { Location: "/login.html" }); return res.end(); }

  const filePath = path.normalize(path.join(PUBLIC_DIR, pathname));
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }

  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("غير موجود"); }
    const type = MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");

  const url = (req.url || "").split("?")[0];
  if (req.method === "POST" && url === "/api/send-otp") return handleSendOtp(req, res);
  if (req.method === "POST" && url === "/api/verify-otp") return handleVerifyOtp(req, res);
  if (url.startsWith("/api/")) return sendJson(res, 404, { ok: false, error: "غير موجود." });
  if (req.method === "GET" || req.method === "HEAD") return serveStatic(req, res);
  res.writeHead(405); res.end("Method not allowed");
});

server.listen(PORT, () => {
  console.log(`SmartRx Server running on http://localhost:${PORT}  (افتح /login.html)`);
  console.log(SMTP_READY ? "البريد: SMTP حقيقي مفعّل." : "البريد: وضع التجربة — رموز التحقق ستظهر هنا في الطرفية.");
});

module.exports = server;