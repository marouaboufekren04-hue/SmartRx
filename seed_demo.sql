-- بيانات تجريبية مطابقة لحسابات الواجهة (كلمة المرور لكلها: 123 — للتجربة فقط!)
-- شغّل بعد schema.sql و seed_medications.sql
USE smart_prescription_db;

INSERT INTO users (user_id, full_name, email, password_salt, password_hash, role) VALUES
('D201', 'د. أمينة بن سعيد', 'doctor1@smartrx.dz',     'demo-d201', SHA2(CONCAT('demo-d201','123'),256), 'DOCTOR'),
('P101', 'ياسين بن علي',     'patient1@smartrx.dz',    'demo-p101', SHA2(CONCAT('demo-p101','123'),256), 'PATIENT'),
('P102', 'سارة منصوري',      'patient2@smartrx.dz',    'demo-p102', SHA2(CONCAT('demo-p102','123'),256), 'PATIENT'),
('PH1',  'ص. كريم بوعلام',   'pharmacist1@smartrx.dz', 'demo-ph1',  SHA2(CONCAT('demo-ph1','123'),256),  'PHARMACIST'),
('ADM1', 'مدير النظام',      'admin@smartrx.dz',       'demo-adm1', SHA2(CONCAT('demo-adm1','123'),256), 'ADMINISTRATOR');

INSERT INTO patients (patient_id, user_id, full_name, date_of_birth, gender) VALUES
('P101', 'P101', 'ياسين بن علي', '1992-05-14', 'ذكر'),
('P102', 'P102', 'سارة منصوري',  '1988-11-02', 'أنثى');

INSERT INTO doctors (doctor_id, specialization, license_number) VALUES ('D201', 'طب عام', 'DOC-1001');
INSERT INTO pharmacists (pharmacist_id, license_number) VALUES ('PH1', 'PH-2001');

INSERT INTO allergies (patient_id, substance_name, reaction, severity) VALUES
('P101', 'Penicillin', 'طفح جلدي', 'HIGH'),
('P102', 'Ibuprofen',  'تهيج معدي', 'MEDIUM');

INSERT INTO prescriptions (prescription_id, patient_id, doctor_id, prescription_date, status)
VALUES ('RX-301', 'P101', 'D201', CURDATE() - INTERVAL 5 DAY, 'SUBMITTED');

INSERT INTO prescription_items (prescription_id, medication_id, daily_dose_mg, frequency, duration_days)
SELECT 'RX-301', medication_id, 5, 'مرة يومياً', 30 FROM medications WHERE commercial_name = 'Warfarin 5mg';

INSERT INTO treatments (patient_id, drug_name, prescription_id, start_date, end_date, status)
VALUES ('P101', 'Warfarin 5mg', 'RX-301', CURDATE() - INTERVAL 5 DAY, CURDATE() + INTERVAL 25 DAY, 'ACTIVE');