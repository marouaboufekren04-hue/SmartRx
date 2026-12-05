"use strict";
/* خدمة رموز التحقق (OTP): 6 أرقام، عشوائية آمنة، تُخزَّن مُجزّأة، محاولات محدودة، ومعدل إرسال محدود */
const crypto = require("crypto");

const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");

function createOtpService(options = {}) {
  const cfg = Object.assign({
    ttlMs: 5 * 60 * 1000,
    maxAttempts: 5,
    resendCooldownMs: 30 * 1000,
    sendWindowMs: 10 * 60 * 1000,
    maxSendsPerEmail: 5,
    maxSendsPerIp: 20,
    now: () => Date.now()
  }, options);

  const records = new Map();   // email -> { salt, hash, expiresAt, attempts, lastSentAt }
  const sendLog = new Map();   // "email:x" | "ip:y" -> [timestamps]

  function underLimit(key, max) {
    const t = cfg.now();
    const arr = (sendLog.get(key) || []).filter(ts => t - ts < cfg.sendWindowMs);
    sendLog.set(key, arr);
    return arr.length < max;
  }
  function logSend(key) {
    const arr = sendLog.get(key) || [];
    arr.push(cfg.now());
    sendLog.set(key, arr);
  }

  function issue(email, ip) {
    const t = cfg.now();
    const existing = records.get(email);
    if (existing && t - existing.lastSentAt < cfg.resendCooldownMs) {
      const wait = Math.ceil((cfg.resendCooldownMs - (t - existing.lastSentAt)) / 1000);
      return { ok: false, status: 429, error: `انتظر ${wait} ثانية قبل طلب رمز جديد.` };
    }
    if (!underLimit("email:" + email, cfg.maxSendsPerEmail) || !underLimit("ip:" + ip, cfg.maxSendsPerIp)) {
      return { ok: false, status: 429, error: "تم تجاوز عدد المحاولات المسموح بها. حاول لاحقاً." };
    }
    logSend("email:" + email);
    logSend("ip:" + ip);

    const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
    const salt = crypto.randomBytes(8).toString("hex");
    records.set(email, { salt, hash: sha(salt + code), expiresAt: t + cfg.ttlMs, attempts: 0, lastSentAt: t });
    return { ok: true, code };
  }

  function revoke(email) { records.delete(email); }

  function verify(email, code) {
    const rec = records.get(email);
    if (!rec) return { ok: false, status: 400, error: "لم يتم إرسال رمز لهذا البريد أو انتهت صلاحيته." };
    if (cfg.now() > rec.expiresAt) {
      records.delete(email);
      return { ok: false, status: 400, error: "انتهت صلاحية رمز التحقق، اطلب رمزاً جديداً." };
    }
    const clean = String(code || "").trim();
    if (!/^\d{6}$/.test(clean)) return { ok: false, status: 400, error: "رمز التحقق يتكوّن من 6 أرقام." };

    rec.attempts += 1;
    const given = Buffer.from(sha(rec.salt + clean), "hex");
    const real = Buffer.from(rec.hash, "hex");
    if (!crypto.timingSafeEqual(given, real)) {
      if (rec.attempts >= cfg.maxAttempts) {
        records.delete(email);
        return { ok: false, status: 429, error: "تم استنفاد المحاولات. اطلب رمزاً جديداً." };
      }
      return { ok: false, status: 400, error: `رمز التحقق غير صحيح. المحاولات المتبقية: ${cfg.maxAttempts - rec.attempts}.` };
    }
    records.delete(email);
    return { ok: true };
  }

  function sweep() {
    const t = cfg.now();
    for (const [k, r] of records) if (t > r.expiresAt) records.delete(k);
    for (const [k, arr] of sendLog) {
      const f = arr.filter(ts => t - ts < cfg.sendWindowMs);
      if (f.length) sendLog.set(k, f); else sendLog.delete(k);
    }
  }

  return { issue, verify, revoke, sweep };
}

module.exports = { createOtpService };