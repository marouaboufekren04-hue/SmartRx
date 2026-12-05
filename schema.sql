-- =====================================================================
-- SmartRx Clinic — مخطط قاعدة البيانات (MySQL 8.0.16+ لتفعيل قيود CHECK)
-- ترتيب التشغيل:  schema.sql  ثم  seed_medications.sql  ثم  seed_demo.sql
-- ملاحظة: الواجهة الحالية تخزّن بياناتها في المتصفح (localStorage). هذا المخطط
-- هو الهدف عند الانتقال إلى خادم حقيقي، وهو متوافق مع نموذج بيانات التطبيق.
-- =====================================================================
CREATE DATABASE IF NOT EXISTS smart_prescription_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smart_prescription_db;

-- 1. المستخدمون والأدوار ------------------------------------------------
CREATE TABLE users (
  user_id       VARCHAR(40)  PRIMARY KEY,                -- مثل D201 / PAT-XXXX
  full_name     VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_salt VARCHAR(64)  NOT NULL,
  password_hash CHAR(64)     NOT NULL,                   -- SHA-256(salt||password) للتجربة؛ للإنتاج استعمل bcrypt/argon2
  role          ENUM('PATIENT','DOCTOR','PHARMACIST','ADMINISTRATOR') NOT NULL,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- مريض قد يكون بلا حساب (يُنشأ من الطبيب أو الصيدلي)، لذلك user_id اختياري
CREATE TABLE patients (
  patient_id    VARCHAR(40)  PRIMARY KEY,
  user_id       VARCHAR(40)  NULL UNIQUE,
  full_name     VARCHAR(100) NOT NULL,
  date_of_birth DATE         NULL,                       -- NULL = غير مسجل (لا قيمة افتراضية وهمية)
  gender        ENUM('ذكر','أنثى') NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

CREATE TABLE doctors (
  doctor_id      VARCHAR(40)  PRIMARY KEY,
  specialization VARCHAR(100) NOT NULL DEFAULT 'طب عام',
  license_number VARCHAR(50)  NOT NULL UNIQUE,
  FOREIGN KEY (doctor_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE pharmacists (
  pharmacist_id  VARCHAR(40) PRIMARY KEY,
  license_number VARCHAR(50) NOT NULL UNIQUE,
  FOREIGN KEY (pharmacist_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 2. الحساسية ------------------------------------------------------------
CREATE TABLE allergies (
  allergy_id     INT AUTO_INCREMENT PRIMARY KEY,
  patient_id     VARCHAR(40)  NOT NULL,
  substance_name VARCHAR(60)  NOT NULL,
  reaction       VARCHAR(120),
  severity       ENUM('HIGH','MEDIUM') NOT NULL,
  UNIQUE KEY uq_patient_substance (patient_id, substance_name),
  CHECK (CHAR_LENGTH(substance_name) >= 3),
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE
);

-- 3. الأدوية والمواد الفعالة والتفاعلات ------------------------------------
CREATE TABLE medications (
  medication_id   INT AUTO_INCREMENT PRIMARY KEY,
  commercial_name VARCHAR(150) NOT NULL UNIQUE,
  class_type      VARCHAR(50)  NOT NULL,                 -- مثل NSAID / PENICILLIN (تُستعمل في تفاعلات العائلات)
  max_daily_mg    DECIMAL(10,3) NOT NULL,                -- الحد اليومي المرجعي بالملغ (الميكروغرام مُحوَّل: 100mcg = 0.1mg)
  form            VARCHAR(50),
  strength        VARCHAR(50),
  CHECK (max_daily_mg > 0)
);

CREATE TABLE active_ingredients (
  ingredient_id    INT AUTO_INCREMENT PRIMARY KEY,
  name             VARCHAR(150) NOT NULL UNIQUE,
  is_family_marker BOOLEAN NOT NULL DEFAULT FALSE,       -- مثل Penicillin: تُستعمل للحساسية فقط وليس لفحص التكرار
  description      TEXT
);

CREATE TABLE medication_ingredients (
  medication_id INT NOT NULL,
  ingredient_id INT NOT NULL,
  PRIMARY KEY (medication_id, ingredient_id),
  FOREIGN KEY (medication_id) REFERENCES medications(medication_id) ON DELETE CASCADE,
  FOREIGN KEY (ingredient_id) REFERENCES active_ingredients(ingredient_id) ON DELETE CASCADE
);

-- الزوج يُخزَّن مرة واحدة بترتيب ثابت (id1 < id2) فلا تتكرر التفاعلات
CREATE TABLE drug_interactions (
  interaction_id  INT AUTO_INCREMENT PRIMARY KEY,
  ingredient_id_1 INT NOT NULL,
  ingredient_id_2 INT NOT NULL,
  severity        ENUM('HIGH','MEDIUM') NOT NULL,
  description     TEXT,
  evidence_source VARCHAR(200),
  UNIQUE KEY uq_pair (ingredient_id_1, ingredient_id_2),
  CHECK (ingredient_id_1 < ingredient_id_2),
  FOREIGN KEY (ingredient_id_1) REFERENCES active_ingredients(ingredient_id),
  FOREIGN KEY (ingredient_id_2) REFERENCES active_ingredients(ingredient_id)
);

CREATE TABLE class_interactions (
  class_interaction_id INT AUTO_INCREMENT PRIMARY KEY,
  class_1     VARCHAR(50) NOT NULL,
  class_2     VARCHAR(50) NOT NULL,
  severity    ENUM('HIGH','MEDIUM') NOT NULL,
  description TEXT,
  UNIQUE KEY uq_class_pair (class_1, class_2),
  CHECK (class_1 <= class_2)
);

-- 4. الوصفات وعناصرها والعلاجات -------------------------------------------
CREATE TABLE prescriptions (
  prescription_id        VARCHAR(40) PRIMARY KEY,        -- مثل RX-301 / RX-MXA9ZA2A-GQEE
  patient_id             VARCHAR(40) NOT NULL,
  doctor_id              VARCHAR(40) NULL,               -- NULL عند إنشاء الوصفة من الصيدلية
  created_by_pharmacist  VARCHAR(40) NULL,
  prescription_date      DATE NOT NULL,
  status                 ENUM('SUBMITTED','ANALYZED','DISPENSED','CANCELLED') NOT NULL DEFAULT 'SUBMITTED',
  risk_score             TINYINT UNSIGNED NULL,
  risk_level             VARCHAR(40) NULL,
  dispensed_by           VARCHAR(40) NULL,
  dispensed_at           DATE NULL,
  dispense_override      BOOLEAN NOT NULL DEFAULT FALSE, -- صرف رغم تحذير مرتفع
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id),
  FOREIGN KEY (created_by_pharmacist) REFERENCES pharmacists(pharmacist_id),
  FOREIGN KEY (dispensed_by) REFERENCES pharmacists(pharmacist_id),
  CHECK (doctor_id IS NOT NULL OR created_by_pharmacist IS NOT NULL),
  INDEX idx_rx_patient (patient_id),
  INDEX idx_rx_doctor (doctor_id)
);

CREATE TABLE prescription_items (
  item_id         INT AUTO_INCREMENT PRIMARY KEY,
  prescription_id VARCHAR(40) NOT NULL,
  medication_id   INT NOT NULL,
  daily_dose_mg   DECIMAL(10,3) NOT NULL,                -- الجرعة اليومية الإجمالية بالملغ
  frequency       VARCHAR(60) NOT NULL,
  duration_days   SMALLINT NOT NULL,
  substituted_from_medication_id INT NULL,
  instructions    TEXT,
  CHECK (daily_dose_mg > 0),
  CHECK (duration_days BETWEEN 1 AND 365),
  FOREIGN KEY (prescription_id) REFERENCES prescriptions(prescription_id) ON DELETE CASCADE,
  FOREIGN KEY (medication_id) REFERENCES medications(medication_id),
  FOREIGN KEY (substituted_from_medication_id) REFERENCES medications(medication_id)
);

-- العلاجات الحالية للمريض (بدل treatment_history/treatments القديمة)
-- النشط = status ACTIVE و (end_date فارغ أو >= اليوم)
CREATE TABLE treatments (
  treatment_id    INT AUTO_INCREMENT PRIMARY KEY,
  patient_id      VARCHAR(40)  NOT NULL,
  drug_name       VARCHAR(100) NOT NULL,                 -- قد يكون نصاً حراً أدخله الصيدلي
  prescription_id VARCHAR(40)  NULL,                     -- NULL = دواء خارجي سجّله الصيدلي
  start_date      DATE NOT NULL,
  end_date        DATE NULL,
  status          ENUM('ACTIVE','STOPPED') NOT NULL DEFAULT 'ACTIVE',
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE,
  FOREIGN KEY (prescription_id) REFERENCES prescriptions(prescription_id) ON DELETE CASCADE,
  INDEX idx_treat_active (patient_id, status, end_date)
);

-- 5. التحليل والمخاطر والتنبيهات والتقارير ---------------------------------
CREATE TABLE analyses (
  analysis_id     INT AUTO_INCREMENT PRIMARY KEY,
  prescription_id VARCHAR(40) NOT NULL,                  -- كان مفقوداً: أي وصفة تم تحليلها
  patient_id      VARCHAR(40) NOT NULL,
  pharmacist_id   VARCHAR(40) NULL,
  analysis_date   DATETIME DEFAULT CURRENT_TIMESTAMP,
  overall_result  VARCHAR(50),
  FOREIGN KEY (prescription_id) REFERENCES prescriptions(prescription_id) ON DELETE CASCADE,
  FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
  FOREIGN KEY (pharmacist_id) REFERENCES pharmacists(pharmacist_id)
);

CREATE TABLE risk_assessments (
  risk_id     INT AUTO_INCREMENT PRIMARY KEY,
  analysis_id INT NOT NULL UNIQUE,
  risk_level  ENUM('LOW','MEDIUM','HIGH') NOT NULL,
  risk_score  TINYINT UNSIGNED NOT NULL,
  explanation TEXT,
  FOREIGN KEY (analysis_id) REFERENCES analyses(analysis_id) ON DELETE CASCADE
);

CREATE TABLE alerts (
  alert_id    INT AUTO_INCREMENT PRIMARY KEY,
  analysis_id INT NOT NULL,
  alert_type  VARCHAR(50),                               -- ALLERGY / INTERACTION / DOSE / DUPLICATE
  severity    ENUM('HIGH','MEDIUM') NOT NULL,
  message     TEXT,
  status      ENUM('NEW','REVIEWED') NOT NULL DEFAULT 'NEW',
  FOREIGN KEY (analysis_id) REFERENCES analyses(analysis_id) ON DELETE CASCADE
);

CREATE TABLE analysis_reports (
  report_id      INT AUTO_INCREMENT PRIMARY KEY,
  analysis_id    INT NOT NULL,
  creation_date  DATETIME DEFAULT CURRENT_TIMESTAMP,
  report_content TEXT,
  FOREIGN KEY (analysis_id) REFERENCES analyses(analysis_id) ON DELETE CASCADE
);