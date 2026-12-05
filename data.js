/* =====================================================================
   SmartRx data layer (localStorage) + helpers
   - كلمات المرور مُجزّأة (SHA-256 + salt)، لا تُخزَّن كنص صريح
   - جلسات بصلاحية 8 ساعات + حماية الصفحات حسب الدور
   - esc() لمنع XSS في كل ما يُعرض عبر innerHTML
   ملاحظة: هذه طبقة تجريبية تعمل في المتصفح. للإنتاج يجب نقل المستخدمين
   والمصادقة إلى الخادم/قاعدة البيانات (انظر README).
   ===================================================================*/
const SX_DB_KEY = "smartrx_db_v4";
const SX_OLD_DB_KEY = "smartrx_db_v3";
const SX_SESSION_KEY = "smartrx_session";
const SX_SESSION_TTL_MS = 8 * 60 * 60 * 1000;

const SX_CATALOG = (typeof SMART_RX_CATALOG !== "undefined")
  ? SMART_RX_CATALOG
  : { version: "0", medications: [], interactions: [], classInteractions: [] };

/* ---------- أدوات عامة ---------- */
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function sxToday() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function sxAddDays(isoDate, days) {
  const [y, m, d] = String(isoDate).split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  dt.setUTCDate(dt.getUTCDate() + Number(days || 0));
  return dt.toISOString().slice(0, 10);
}

function sxIsTreatmentActive(tr, today) {
  const t = today || sxToday();
  return !!tr && tr.status === "ACTIVE" && (!tr.endDate || tr.endDate >= t);
}

function generateUniqueId(prefix) {
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rnd}`;
}

/* ---------- SHA-256 متزامن (يعمل حتى على file:// ) ---------- */
function sha256Hex(message) {
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const bytes = Array.from(new TextEncoder().encode(String(message)));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
  [hi, lo].forEach(w => { for (let s = 24; s >= 0; s -= 8) bytes.push((w >>> s) & 0xff); });

  let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  for (let off = 0; off < bytes.length; off += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) {
      w[i] = ((bytes[off + 4*i] << 24) | (bytes[off + 4*i + 1] << 16) | (bytes[off + 4*i + 2] << 8) | bytes[off + 4*i + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15], 7) ^ rotr(w[i-15], 18) ^ (w[i-15] >>> 3);
      const s1 = rotr(w[i-2], 17) ^ rotr(w[i-2], 19) ^ (w[i-2] >>> 10);
      w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H = [a, b, c, d, e, f, g, h].map((v, i) => (H[i] + v) >>> 0);
  }
  return H.map(v => v.toString(16).padStart(8, "0")).join("");
}

function sxMakeSalt() {
  const arr = new Uint8Array(12);
  (self.crypto || window.crypto).getRandomValues(arr);
  return Array.from(arr, b => b.toString(16).padStart(2, "0")).join("");
}

function sxHashPassword(salt, password) {
  return sha256Hex(salt + password);
}

/* ---------- البيانات الافتراضية (تواريخ نسبية لليوم الحالي) ---------- */
function sxDemoUser(base, password) {
  const salt = "demo-" + base.id.toLowerCase();
  return Object.assign({}, base, { salt, passwordHash: sxHashPassword(salt, password) });
}

function buildDefaultData() {
  const today = sxToday();
  const rxDate = sxAddDays(today, -5);
  return {
    schemaVersion: 4,
    catalogVersion: SX_CATALOG.version,
    users: [
      sxDemoUser({ id: "D201", fullName: "د. أمينة بن سعيد", email: "doctor1@smartrx.dz", role: "DOCTOR", specialization: "طب عام", licenseNumber: "DOC-1001" }, "123"),
      sxDemoUser({ id: "P101", fullName: "ياسين بن علي", email: "patient1@smartrx.dz", role: "PATIENT", dateOfBirth: "1992-05-14", gender: "ذكر" }, "123"),
      sxDemoUser({ id: "P102", fullName: "سارة منصوري", email: "patient2@smartrx.dz", role: "PATIENT", dateOfBirth: "1988-11-02", gender: "أنثى" }, "123"),
      sxDemoUser({ id: "PH1", fullName: "ص. كريم بوعلام", email: "pharmacist1@smartrx.dz", role: "PHARMACIST", licenseNumber: "PH-2001" }, "123"),
      sxDemoUser({ id: "ADM1", fullName: "مدير النظام", email: "admin@smartrx.dz", role: "ADMINISTRATOR" }, "123")
    ],
    doctors: {
      D201: { id: "D201", name: "د. أمينة بن سعيد", specialization: "طب عام", licenseNumber: "DOC-1001" }
    },
    patients: {
      P101: {
        id: "P101", name: "ياسين بن علي", dateOfBirth: "1992-05-14", gender: "ذكر",
        allergies: [{ substance: "Penicillin", reaction: "طفح جلدي", severity: "HIGH" }],
        treatments: [{ drug: "Warfarin 5mg", startDate: rxDate, endDate: sxAddDays(rxDate, 30), status: "ACTIVE", rxId: "RX-301" }]
      },
      P102: {
        id: "P102", name: "سارة منصوري", dateOfBirth: "1988-11-02", gender: "أنثى",
        allergies: [{ substance: "Ibuprofen", reaction: "تهيج معدي", severity: "MEDIUM" }],
        treatments: []
      }
    },
    medications: JSON.parse(JSON.stringify(SX_CATALOG.medications)),
    interactions: JSON.parse(JSON.stringify(SX_CATALOG.interactions)),
    classInteractions: JSON.parse(JSON.stringify(SX_CATALOG.classInteractions || [])),
    prescriptions: [
      {
        id: "RX-301", doctorId: "D201", patientId: "P101", date: rxDate, status: "SUBMITTED",
        items: [{ name: "Warfarin 5mg", dosageMg: 5, frequency: "مرة يومياً", durationDays: 30 }]
      }
    ]
  };
}

/* ---------- الترحيل (migration) ---------- */
function sxPairKey(a, b) {
  return [String(a).toLowerCase(), String(b).toLowerCase()].sort().join("|");
}

function migrateSmartRxData(db) {
  db.users = db.users || [];
  db.doctors = db.doctors || {};
  db.patients = db.patients || {};
  db.prescriptions = db.prescriptions || [];
  db.medications = db.medications || [];
  db.interactions = db.interactions || [];
  db.classInteractions = db.classInteractions || [];

  db.users.forEach(u => {
    if (u.password !== undefined) {
      u.salt = sxMakeSalt();
      u.passwordHash = sxHashPassword(u.salt, u.password);
      delete u.password;
    }
  });
  Object.values(db.patients).forEach(p => { p.allergies = p.allergies || []; p.treatments = p.treatments || []; });

  if (db.catalogVersion !== SX_CATALOG.version) {
    const medNames = new Set(db.medications.map(m => String(m.name).toLowerCase()));
    SX_CATALOG.medications.forEach(m => { if (!medNames.has(m.name.toLowerCase())) db.medications.push(JSON.parse(JSON.stringify(m))); });
    const ik = new Set(db.interactions.map(i => sxPairKey(i.ing1, i.ing2)));
    SX_CATALOG.interactions.forEach(i => { if (!ik.has(sxPairKey(i.ing1, i.ing2))) db.interactions.push(Object.assign({}, i)); });
    const ck = new Set(db.classInteractions.map(i => sxPairKey(i.class1, i.class2)));
    (SX_CATALOG.classInteractions || []).forEach(i => { if (!ck.has(sxPairKey(i.class1, i.class2))) db.classInteractions.push(Object.assign({}, i)); });
    db.catalogVersion = SX_CATALOG.version;
  }
  db.schemaVersion = 4;
  return db;
}

function loadSmartRxData() {
  try {
    const saved = localStorage.getItem(SX_DB_KEY);
    if (saved) return migrateSmartRxData(JSON.parse(saved));
    const old = localStorage.getItem(SX_OLD_DB_KEY);
    if (old) {
      const migrated = migrateSmartRxData(JSON.parse(old));
      localStorage.setItem(SX_DB_KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch (err) {
    console.error("SmartRx: بيانات محفوظة تالفة، سيتم استعمال البيانات الافتراضية.", err);
  }
  const fresh = buildDefaultData();
  localStorage.setItem(SX_DB_KEY, JSON.stringify(fresh));
  return fresh;
}

function saveSmartRxData(data) {
  localStorage.setItem(SX_DB_KEY, JSON.stringify(data));
}

function resetSmartRxDemoData() {
  localStorage.removeItem(SX_DB_KEY);
  localStorage.removeItem(SX_OLD_DB_KEY);
  localStorage.removeItem(SX_SESSION_KEY);
}

/* ---------- الجلسة وحماية الصفحات ---------- */
function setSmartRxSession(user) {
  localStorage.setItem(SX_SESSION_KEY, JSON.stringify({
    role: user.role, entityId: user.id, fullName: user.fullName, email: user.email,
    loginAt: Date.now(), expiresAt: Date.now() + SX_SESSION_TTL_MS
  }));
}

function getSmartRxSession() {
  try {
    const s = JSON.parse(localStorage.getItem(SX_SESSION_KEY) || "null");
    if (!s || !s.expiresAt || Date.now() > s.expiresAt) return null;
    return s;
  } catch (e) { return null; }
}

function requireRole(role) {
  const s = getSmartRxSession();
  const db = loadSmartRxData();
  const user = s && db.users.find(u => u.id === s.entityId && u.role === s.role);
  if (!s || s.role !== role || !user) {
    localStorage.removeItem(SX_SESSION_KEY);
    location.replace("login.html");
    throw new Error("SMARTRX_REDIRECT");
  }
  return s;
}

/* ---------- التسجيل والمصادقة ---------- */
function registerSmartRxUser(payload) {
  const db = loadSmartRxData();
  const allowedRoles = ["DOCTOR", "PHARMACIST", "PATIENT"];
  const fullName = String(payload.fullName || "").trim();
  const email = String(payload.email || "").trim().toLowerCase();
  const password = String(payload.password || "");

  if (!allowedRoles.includes(payload.role)) return { ok: false, error: "نوع الحساب غير مسموح به." };
  if (fullName.length < 3) return { ok: false, error: "الاسم الكامل قصير جداً." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "البريد الإلكتروني غير صالح." };
  if (password.length < 6) return { ok: false, error: "كلمة المرور يجب ألا تقل عن 6 أحرف." };
  if ((payload.role === "DOCTOR" || payload.role === "PHARMACIST") && !String(payload.licenseNumber || "").trim()) {
    return { ok: false, error: "رقم الترخيص المهني مطلوب للأطباء والصيادلة." };
  }
  if (payload.role === "PATIENT" && !payload.dateOfBirth) return { ok: false, error: "تاريخ الميلاد مطلوب للمريض." };
  if (payload.role === "PATIENT" && payload.dateOfBirth > sxToday()) return { ok: false, error: "تاريخ الميلاد لا يمكن أن يكون في المستقبل." };
  if (db.users.some(u => u.email.toLowerCase() === email)) return { ok: false, error: "هذا البريد الإلكتروني مسجل مسبقاً." };

  const prefixMap = { DOCTOR: "DOC", PHARMACIST: "PHM", PATIENT: "PAT" };
  const id = generateUniqueId(prefixMap[payload.role]);
  const salt = sxMakeSalt();
  const newUser = {
    id, fullName, email, salt, passwordHash: sxHashPassword(salt, password), role: payload.role,
    specialization: payload.role === "DOCTOR" ? String(payload.specialization || "").trim() : "",
    licenseNumber: payload.role === "PATIENT" ? "" : String(payload.licenseNumber || "").trim(),
    dateOfBirth: payload.role === "PATIENT" ? payload.dateOfBirth : "",
    gender: payload.role === "PATIENT" ? (payload.gender === "أنثى" ? "أنثى" : "ذكر") : ""
  };
  db.users.push(newUser);

  if (payload.role === "DOCTOR") {
    db.doctors[id] = { id, name: fullName, specialization: newUser.specialization || "طب عام", licenseNumber: newUser.licenseNumber };
  } else if (payload.role === "PATIENT") {
    db.patients[id] = { id, name: fullName, dateOfBirth: newUser.dateOfBirth, gender: newUser.gender, allergies: [], treatments: [] };
  }
  saveSmartRxData(db);
  return { ok: true, user: newUser };
}

function authenticateSmartRxUser(email, password) {
  const db = loadSmartRxData();
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const found = db.users.find(u => u.email.toLowerCase() === normalizedEmail);
  if (!found || !found.salt || found.passwordHash !== sxHashPassword(found.salt, String(password || ""))) return null;
  const { salt, passwordHash, ...safe } = found;
  return safe;
}

/* ---------- مزامنة علاجات المريض مع وصفة ---------- */
function syncTreatmentsForRx(db, rx) {
  const p = db.patients[rx.patientId];
  if (!p) return;
  p.treatments = (p.treatments || []).filter(t => t.rxId !== rx.id);
  if (rx.status === "CANCELLED") return;
  rx.items.forEach(item => {
    p.treatments.push({
      drug: item.name,
      startDate: rx.date,
      endDate: sxAddDays(rx.date, Number(item.durationDays) || 0),
      status: "ACTIVE",
      rxId: rx.id
    });
  });
}