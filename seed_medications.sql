-- يُولَّد تلقائياً من public/medications_catalog.js (نسخة الكتالوج: 2026.12-1)
-- شغّله بعد schema.sql
USE smart_prescription_db;
SET NAMES utf8mb4;

INSERT INTO active_ingredients (name, is_family_marker) VALUES
('Amoxicillin', 0),
('Penicillin', 1),
('Clavulanic Acid', 0),
('Ampicillin', 0),
('Phenoxymethylpenicillin', 0),
('Azithromycin', 0),
('Clarithromycin', 0),
('Erythromycin', 0),
('Spiramycin', 0),
('Ciprofloxacin', 0),
('Levofloxacin', 0),
('Ofloxacin', 0),
('Moxifloxacin', 0),
('Cefixime', 0),
('Cefuroxime', 0),
('Cefalexin', 0),
('Ceftriaxone', 0),
('Metronidazole', 0),
('Doxycycline', 0),
('Sulfamethoxazole', 0),
('Trimethoprim', 0),
('Nitrofurantoin', 0),
('Paracetamol', 0),
('Caffeine', 0),
('Tramadol', 0),
('Codeine', 0),
('Ibuprofen', 0),
('Diclofenac', 0),
('Ketoprofen', 0),
('Meloxicam', 0),
('Celecoxib', 0),
('Naproxen', 0),
('Piroxicam', 0),
('Acetylsalicylic Acid', 0),
('Aspirin', 0),
('Warfarin', 0),
('Acenocoumarol', 0),
('Rivaroxaban', 0),
('Apixaban', 0),
('Dabigatran', 0),
('Clopidogrel', 0),
('Ticagrelor', 0),
('Amlodipine', 0),
('Nifedipine', 0),
('Valsartan', 0),
('Losartan', 0),
('Irbesartan', 0),
('Telmisartan', 0),
('Perindopril', 0),
('Ramipril', 0),
('Lisinopril', 0),
('Bisoprolol', 0),
('Metoprolol', 0),
('Atenolol', 0),
('Carvedilol', 0),
('Atorvastatin', 0),
('Simvastatin', 0),
('Rosuvastatin', 0),
('Furosemide', 0),
('Hydrochlorothiazide', 0),
('Indapamide', 0),
('Spironolactone', 0),
('Metformin', 0),
('Glimepiride', 0),
('Gliclazide', 0),
('Sitagliptin', 0),
('Vildagliptin', 0),
('Empagliflozin', 0),
('Dapagliflozin', 0),
('Omeprazole', 0),
('Esomeprazole', 0),
('Pantoprazole', 0),
('Rabeprazole', 0),
('Lansoprazole', 0),
('Domperidone', 0),
('Metoclopramide', 0),
('Phloroglucinol', 0),
('Mebeverine', 0),
('Cetirizine', 0),
('Loratadine', 0),
('Desloratadine', 0),
('Fexofenadine', 0),
('Levocetirizine', 0),
('Montelukast', 0),
('Salbutamol', 0),
('Sertraline', 0),
('Escitalopram', 0),
('Fluoxetine', 0),
('Paroxetine', 0),
('Citalopram', 0),
('Pregabalin', 0),
('Gabapentin', 0),
('Alprazolam', 0),
('Bromazepam', 0),
('Levothyroxine', 0),
('Allopurinol', 0),
('Colchicine', 0),
('Prednisolone', 0),
('Dexamethasone', 0),
('Iron', 0),
('Ferrous Sulfate', 0),
('Folic Acid', 0),
('Vitamin D3', 0),
('Calcium', 0),
('Magnesium', 0);

INSERT INTO medications (commercial_name, class_type, max_daily_mg) VALUES
('Amoxicillin 250mg', 'PENICILLIN', 3000),
('Amoxicillin 500mg', 'PENICILLIN', 3000),
('Amoxicillin 1000mg', 'PENICILLIN', 3000),
('Clamoxyl 500mg', 'PENICILLIN', 3000),
('Clamoxyl 1g', 'PENICILLIN', 3000),
('Augmentin 500mg/62.5mg', 'PENICILLIN', 1500),
('Augmentin 875mg/125mg', 'PENICILLIN', 2625),
('Augmentin 1g/125mg', 'PENICILLIN', 3000),
('Ampicillin 500mg', 'PENICILLIN', 4000),
('Phenoxymethylpenicillin 500mg', 'PENICILLIN', 3000),
('Azithromycin 250mg', 'MACROLIDE', 500),
('Azithromycin 500mg', 'MACROLIDE', 500),
('Clarithromycin 250mg', 'MACROLIDE', 1000),
('Clarithromycin 500mg', 'MACROLIDE', 1000),
('Erythromycin 250mg', 'MACROLIDE', 2000),
('Erythromycin 500mg', 'MACROLIDE', 2000),
('Spiramycin 1.5M IU', 'MACROLIDE', 3000),
('Spiramycin 3M IU', 'MACROLIDE', 3000),
('Ciprofloxacin 250mg', 'FLUOROQUINOLONE', 1500),
('Ciprofloxacin 500mg', 'FLUOROQUINOLONE', 1500),
('Ciprofloxacin 750mg', 'FLUOROQUINOLONE', 1500),
('Levofloxacin 250mg', 'FLUOROQUINOLONE', 750),
('Levofloxacin 500mg', 'FLUOROQUINOLONE', 750),
('Levofloxacin 750mg', 'FLUOROQUINOLONE', 750),
('Ofloxacin 200mg', 'FLUOROQUINOLONE', 800),
('Moxifloxacin 400mg', 'FLUOROQUINOLONE', 400),
('Cefixime 200mg', 'CEPHALOSPORIN', 400),
('Cefixime 400mg', 'CEPHALOSPORIN', 400),
('Cefuroxime 250mg', 'CEPHALOSPORIN', 1000),
('Cefuroxime 500mg', 'CEPHALOSPORIN', 1000),
('Cefalexin 500mg', 'CEPHALOSPORIN', 4000),
('Ceftriaxone 500mg', 'CEPHALOSPORIN', 4000),
('Ceftriaxone 1g', 'CEPHALOSPORIN', 4000),
('Metronidazole 250mg', 'NITROIMIDAZOLE', 1500),
('Metronidazole 500mg', 'NITROIMIDAZOLE', 1500),
('Doxycycline 100mg', 'TETRACYCLINE', 200),
('Trimethoprim + Sulfamethoxazole 400mg/80mg', 'SULFONAMIDE', 1600),
('Trimethoprim + Sulfamethoxazole 800mg/160mg', 'SULFONAMIDE', 1600),
('Nitrofurantoin 100mg', 'NITROFURAN', 400),
('Paracetamol 500mg', 'ANALGESIC', 4000),
('Paracetamol 1000mg', 'ANALGESIC', 4000),
('Doliprane 500mg', 'ANALGESIC', 4000),
('Doliprane 1000mg', 'ANALGESIC', 4000),
('Efferalgan 500mg', 'ANALGESIC', 4000),
('Panadol Extra 500mg/65mg', 'ANALGESIC', 4000),
('Tramadol 50mg', 'OPIOID_ANALGESIC', 400),
('Tramadol 100mg', 'OPIOID_ANALGESIC', 400),
('Codeine + Paracetamol 500mg/30mg', 'OPIOID_ANALGESIC', 4000),
('Ibuprofen 200mg', 'NSAID', 1200),
('Ibuprofen 400mg', 'NSAID', 1200),
('Brufen 400mg', 'NSAID', 1200),
('Brufen 600mg', 'NSAID', 2400),
('Diclofenac 25mg', 'NSAID', 150),
('Diclofenac 50mg', 'NSAID', 150),
('Diclofenac 100mg', 'NSAID', 150),
('Voltarene 50mg', 'NSAID', 150),
('Voltarene 75mg', 'NSAID', 150),
('Ketoprofen 50mg', 'NSAID', 200),
('Ketoprofen 100mg', 'NSAID', 200),
('Meloxicam 7.5mg', 'NSAID', 15),
('Meloxicam 15mg', 'NSAID', 15),
('Celecoxib 100mg', 'NSAID', 400),
('Celecoxib 200mg', 'NSAID', 400),
('Naproxen 250mg', 'NSAID', 1000),
('Naproxen 500mg', 'NSAID', 1000),
('Piroxicam 20mg', 'NSAID', 20),
('Aspirin Cardio 75mg', 'ANTIPLATELET_NSAID', 300),
('Aspirin Cardio 100mg', 'ANTIPLATELET_NSAID', 300),
('Aspirin 500mg', 'NSAID', 4000),
('Warfarin 1mg', 'ANTICOAGULANT', 10),
('Warfarin 5mg', 'ANTICOAGULANT', 10),
('Sintrom 4mg', 'ANTICOAGULANT', 8),
('Rivaroxaban 10mg', 'ANTICOAGULANT', 20),
('Rivaroxaban 15mg', 'ANTICOAGULANT', 30),
('Rivaroxaban 20mg', 'ANTICOAGULANT', 20),
('Apixaban 2.5mg', 'ANTICOAGULANT', 10),
('Apixaban 5mg', 'ANTICOAGULANT', 10),
('Dabigatran 110mg', 'ANTICOAGULANT', 300),
('Dabigatran 150mg', 'ANTICOAGULANT', 300),
('Clopidogrel 75mg', 'ANTIPLATELET', 75),
('Ticagrelor 90mg', 'ANTIPLATELET', 180),
('Amlodipine 5mg', 'CCB', 10),
('Amlodipine 10mg', 'CCB', 10),
('Nifedipine 20mg', 'CCB', 60),
('Valsartan 80mg', 'ARB', 320),
('Valsartan 160mg', 'ARB', 320),
('Losartan 50mg', 'ARB', 100),
('Losartan 100mg', 'ARB', 100),
('Irbesartan 150mg', 'ARB', 300),
('Irbesartan 300mg', 'ARB', 300),
('Telmisartan 40mg', 'ARB', 80),
('Telmisartan 80mg', 'ARB', 80),
('Perindopril 5mg', 'ACEI', 10),
('Perindopril 10mg', 'ACEI', 10),
('Ramipril 2.5mg', 'ACEI', 10),
('Ramipril 5mg', 'ACEI', 10),
('Ramipril 10mg', 'ACEI', 10),
('Lisinopril 10mg', 'ACEI', 40),
('Lisinopril 20mg', 'ACEI', 40),
('Bisoprolol 2.5mg', 'BETA_BLOCKER', 10),
('Bisoprolol 5mg', 'BETA_BLOCKER', 10),
('Bisoprolol 10mg', 'BETA_BLOCKER', 10),
('Metoprolol 50mg', 'BETA_BLOCKER', 200),
('Metoprolol 100mg', 'BETA_BLOCKER', 200),
('Atenolol 50mg', 'BETA_BLOCKER', 100),
('Carvedilol 12.5mg', 'BETA_BLOCKER', 50),
('Atorvastatin 10mg', 'STATIN', 80),
('Atorvastatin 20mg', 'STATIN', 80),
('Atorvastatin 40mg', 'STATIN', 80),
('Atorvastatin 80mg', 'STATIN', 80),
('Simvastatin 20mg', 'STATIN', 40),
('Simvastatin 40mg', 'STATIN', 40),
('Rosuvastatin 10mg', 'STATIN', 40),
('Rosuvastatin 20mg', 'STATIN', 40),
('Furosemide 40mg', 'DIURETIC', 600),
('Hydrochlorothiazide 25mg', 'DIURETIC', 50),
('Indapamide 1.5mg', 'DIURETIC', 2.5),
('Spironolactone 25mg', 'K_SPARING_DIURETIC', 200),
('Spironolactone 50mg', 'K_SPARING_DIURETIC', 200),
('Metformin 500mg', 'BIGUANIDE', 2550),
('Metformin 850mg', 'BIGUANIDE', 2550),
('Metformin 1000mg', 'BIGUANIDE', 2550),
('Glimepiride 1mg', 'SULFONYLUREA', 6),
('Glimepiride 2mg', 'SULFONYLUREA', 6),
('Glimepiride 4mg', 'SULFONYLUREA', 6),
('Gliclazide 30mg', 'SULFONYLUREA', 120),
('Gliclazide 60mg', 'SULFONYLUREA', 120),
('Sitagliptin 50mg', 'DPP4_INHIBITOR', 100),
('Sitagliptin 100mg', 'DPP4_INHIBITOR', 100),
('Vildagliptin 50mg', 'DPP4_INHIBITOR', 100),
('Empagliflozin 10mg', 'SGLT2_INHIBITOR', 25),
('Empagliflozin 25mg', 'SGLT2_INHIBITOR', 25),
('Dapagliflozin 10mg', 'SGLT2_INHIBITOR', 10),
('Omeprazole 20mg', 'PPI', 40),
('Omeprazole 40mg', 'PPI', 40),
('Esomeprazole 20mg', 'PPI', 40),
('Esomeprazole 40mg', 'PPI', 40),
('Pantoprazole 20mg', 'PPI', 80),
('Pantoprazole 40mg', 'PPI', 80),
('Rabeprazole 20mg', 'PPI', 20),
('Lansoprazole 30mg', 'PPI', 30),
('Domperidone 10mg', 'PROKINETIC', 30),
('Metoclopramide 10mg', 'PROKINETIC', 30),
('Spasfon 80mg', 'ANTISPASMODIC', 480),
('Mebeverine 135mg', 'ANTISPASMODIC', 405),
('Cetirizine 10mg', 'ANTIHISTAMINE', 10),
('Loratadine 10mg', 'ANTIHISTAMINE', 10),
('Desloratadine 5mg', 'ANTIHISTAMINE', 5),
('Fexofenadine 120mg', 'ANTIHISTAMINE', 180),
('Fexofenadine 180mg', 'ANTIHISTAMINE', 180),
('Levocetirizine 5mg', 'ANTIHISTAMINE', 5),
('Montelukast 10mg', 'LEUKOTRIENE_ANTAGONIST', 10),
('Salbutamol 2mg', 'BRONCHODILATOR', 16),
('Sertraline 50mg', 'SSRI', 200),
('Sertraline 100mg', 'SSRI', 200),
('Escitalopram 10mg', 'SSRI', 20),
('Escitalopram 20mg', 'SSRI', 20),
('Fluoxetine 20mg', 'SSRI', 80),
('Paroxetine 20mg', 'SSRI', 60),
('Citalopram 20mg', 'SSRI', 40),
('Pregabalin 75mg', 'GABAPENTINOID', 600),
('Pregabalin 150mg', 'GABAPENTINOID', 600),
('Gabapentin 300mg', 'GABAPENTINOID', 3600),
('Alprazolam 0.25mg', 'BENZODIAZEPINE', 4),
('Alprazolam 0.5mg', 'BENZODIAZEPINE', 4),
('Bromazepam 6mg', 'BENZODIAZEPINE', 18),
('Levothyroxine 25mcg', 'THYROID_HORMONE', 0.3),
('Levothyroxine 50mcg', 'THYROID_HORMONE', 0.3),
('Levothyroxine 100mcg', 'THYROID_HORMONE', 0.3),
('Allopurinol 100mg', 'XANTHINE_OXIDASE_INHIBITOR', 800),
('Allopurinol 300mg', 'XANTHINE_OXIDASE_INHIBITOR', 800),
('Colchicine 1mg', 'ANTIGOUT', 2),
('Prednisolone 5mg', 'CORTICOSTEROID', 60),
('Prednisolone 20mg', 'CORTICOSTEROID', 60),
('Dexamethasone 0.5mg', 'CORTICOSTEROID', 10),
('Ferrous Sulfate 80mg', 'IRON_SUPPLEMENT', 200),
('Folic Acid 5mg', 'VITAMIN', 15),
('Colecalciferol 1000 IU', 'VITAMIN', 0.1),
('Calcium Carbonate 500mg', 'MINERAL_SUPPLEMENT', 2500),
('Magnesium 300mg', 'MINERAL_SUPPLEMENT', 350);

INSERT INTO medication_ingredients (medication_id, ingredient_id)
SELECT m.medication_id, i.ingredient_id FROM medications m JOIN active_ingredients i ON (
 (m.commercial_name = 'Amoxicillin 250mg' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Amoxicillin 250mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Amoxicillin 500mg' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Amoxicillin 500mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Amoxicillin 1000mg' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Amoxicillin 1000mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Clamoxyl 500mg' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Clamoxyl 500mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Clamoxyl 1g' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Clamoxyl 1g' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Augmentin 500mg/62.5mg' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Augmentin 500mg/62.5mg' AND i.name = 'Clavulanic Acid')
 OR (m.commercial_name = 'Augmentin 500mg/62.5mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Augmentin 875mg/125mg' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Augmentin 875mg/125mg' AND i.name = 'Clavulanic Acid')
 OR (m.commercial_name = 'Augmentin 875mg/125mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Augmentin 1g/125mg' AND i.name = 'Amoxicillin')
 OR (m.commercial_name = 'Augmentin 1g/125mg' AND i.name = 'Clavulanic Acid')
 OR (m.commercial_name = 'Augmentin 1g/125mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Ampicillin 500mg' AND i.name = 'Ampicillin')
 OR (m.commercial_name = 'Ampicillin 500mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Phenoxymethylpenicillin 500mg' AND i.name = 'Phenoxymethylpenicillin')
 OR (m.commercial_name = 'Phenoxymethylpenicillin 500mg' AND i.name = 'Penicillin')
 OR (m.commercial_name = 'Azithromycin 250mg' AND i.name = 'Azithromycin')
 OR (m.commercial_name = 'Azithromycin 500mg' AND i.name = 'Azithromycin')
 OR (m.commercial_name = 'Clarithromycin 250mg' AND i.name = 'Clarithromycin')
 OR (m.commercial_name = 'Clarithromycin 500mg' AND i.name = 'Clarithromycin')
 OR (m.commercial_name = 'Erythromycin 250mg' AND i.name = 'Erythromycin')
 OR (m.commercial_name = 'Erythromycin 500mg' AND i.name = 'Erythromycin')
 OR (m.commercial_name = 'Spiramycin 1.5M IU' AND i.name = 'Spiramycin')
 OR (m.commercial_name = 'Spiramycin 3M IU' AND i.name = 'Spiramycin')
 OR (m.commercial_name = 'Ciprofloxacin 250mg' AND i.name = 'Ciprofloxacin')
 OR (m.commercial_name = 'Ciprofloxacin 500mg' AND i.name = 'Ciprofloxacin')
 OR (m.commercial_name = 'Ciprofloxacin 750mg' AND i.name = 'Ciprofloxacin')
 OR (m.commercial_name = 'Levofloxacin 250mg' AND i.name = 'Levofloxacin')
 OR (m.commercial_name = 'Levofloxacin 500mg' AND i.name = 'Levofloxacin')
 OR (m.commercial_name = 'Levofloxacin 750mg' AND i.name = 'Levofloxacin')
 OR (m.commercial_name = 'Ofloxacin 200mg' AND i.name = 'Ofloxacin')
 OR (m.commercial_name = 'Moxifloxacin 400mg' AND i.name = 'Moxifloxacin')
 OR (m.commercial_name = 'Cefixime 200mg' AND i.name = 'Cefixime')
 OR (m.commercial_name = 'Cefixime 400mg' AND i.name = 'Cefixime')
 OR (m.commercial_name = 'Cefuroxime 250mg' AND i.name = 'Cefuroxime')
 OR (m.commercial_name = 'Cefuroxime 500mg' AND i.name = 'Cefuroxime')
 OR (m.commercial_name = 'Cefalexin 500mg' AND i.name = 'Cefalexin')
 OR (m.commercial_name = 'Ceftriaxone 500mg' AND i.name = 'Ceftriaxone')
 OR (m.commercial_name = 'Ceftriaxone 1g' AND i.name = 'Ceftriaxone')
 OR (m.commercial_name = 'Metronidazole 250mg' AND i.name = 'Metronidazole')
 OR (m.commercial_name = 'Metronidazole 500mg' AND i.name = 'Metronidazole')
 OR (m.commercial_name = 'Doxycycline 100mg' AND i.name = 'Doxycycline')
 OR (m.commercial_name = 'Trimethoprim + Sulfamethoxazole 400mg/80mg' AND i.name = 'Sulfamethoxazole')
 OR (m.commercial_name = 'Trimethoprim + Sulfamethoxazole 400mg/80mg' AND i.name = 'Trimethoprim')
 OR (m.commercial_name = 'Trimethoprim + Sulfamethoxazole 800mg/160mg' AND i.name = 'Sulfamethoxazole')
 OR (m.commercial_name = 'Trimethoprim + Sulfamethoxazole 800mg/160mg' AND i.name = 'Trimethoprim')
 OR (m.commercial_name = 'Nitrofurantoin 100mg' AND i.name = 'Nitrofurantoin')
 OR (m.commercial_name = 'Paracetamol 500mg' AND i.name = 'Paracetamol')
 OR (m.commercial_name = 'Paracetamol 1000mg' AND i.name = 'Paracetamol')
 OR (m.commercial_name = 'Doliprane 500mg' AND i.name = 'Paracetamol')
 OR (m.commercial_name = 'Doliprane 1000mg' AND i.name = 'Paracetamol')
 OR (m.commercial_name = 'Efferalgan 500mg' AND i.name = 'Paracetamol')
 OR (m.commercial_name = 'Panadol Extra 500mg/65mg' AND i.name = 'Paracetamol')
 OR (m.commercial_name = 'Panadol Extra 500mg/65mg' AND i.name = 'Caffeine')
 OR (m.commercial_name = 'Tramadol 50mg' AND i.name = 'Tramadol')
 OR (m.commercial_name = 'Tramadol 100mg' AND i.name = 'Tramadol')
 OR (m.commercial_name = 'Codeine + Paracetamol 500mg/30mg' AND i.name = 'Paracetamol')
 OR (m.commercial_name = 'Codeine + Paracetamol 500mg/30mg' AND i.name = 'Codeine')
 OR (m.commercial_name = 'Ibuprofen 200mg' AND i.name = 'Ibuprofen')
 OR (m.commercial_name = 'Ibuprofen 400mg' AND i.name = 'Ibuprofen')
 OR (m.commercial_name = 'Brufen 400mg' AND i.name = 'Ibuprofen')
 OR (m.commercial_name = 'Brufen 600mg' AND i.name = 'Ibuprofen')
 OR (m.commercial_name = 'Diclofenac 25mg' AND i.name = 'Diclofenac')
 OR (m.commercial_name = 'Diclofenac 50mg' AND i.name = 'Diclofenac')
 OR (m.commercial_name = 'Diclofenac 100mg' AND i.name = 'Diclofenac')
 OR (m.commercial_name = 'Voltarene 50mg' AND i.name = 'Diclofenac')
 OR (m.commercial_name = 'Voltarene 75mg' AND i.name = 'Diclofenac')
 OR (m.commercial_name = 'Ketoprofen 50mg' AND i.name = 'Ketoprofen')
 OR (m.commercial_name = 'Ketoprofen 100mg' AND i.name = 'Ketoprofen')
 OR (m.commercial_name = 'Meloxicam 7.5mg' AND i.name = 'Meloxicam')
 OR (m.commercial_name = 'Meloxicam 15mg' AND i.name = 'Meloxicam')
 OR (m.commercial_name = 'Celecoxib 100mg' AND i.name = 'Celecoxib')
 OR (m.commercial_name = 'Celecoxib 200mg' AND i.name = 'Celecoxib')
 OR (m.commercial_name = 'Naproxen 250mg' AND i.name = 'Naproxen')
 OR (m.commercial_name = 'Naproxen 500mg' AND i.name = 'Naproxen')
 OR (m.commercial_name = 'Piroxicam 20mg' AND i.name = 'Piroxicam')
 OR (m.commercial_name = 'Aspirin Cardio 75mg' AND i.name = 'Acetylsalicylic Acid')
 OR (m.commercial_name = 'Aspirin Cardio 75mg' AND i.name = 'Aspirin')
 OR (m.commercial_name = 'Aspirin Cardio 100mg' AND i.name = 'Acetylsalicylic Acid')
 OR (m.commercial_name = 'Aspirin Cardio 100mg' AND i.name = 'Aspirin')
 OR (m.commercial_name = 'Aspirin 500mg' AND i.name = 'Acetylsalicylic Acid')
 OR (m.commercial_name = 'Aspirin 500mg' AND i.name = 'Aspirin')
 OR (m.commercial_name = 'Warfarin 1mg' AND i.name = 'Warfarin')
 OR (m.commercial_name = 'Warfarin 5mg' AND i.name = 'Warfarin')
 OR (m.commercial_name = 'Sintrom 4mg' AND i.name = 'Acenocoumarol')
 OR (m.commercial_name = 'Rivaroxaban 10mg' AND i.name = 'Rivaroxaban')
 OR (m.commercial_name = 'Rivaroxaban 15mg' AND i.name = 'Rivaroxaban')
 OR (m.commercial_name = 'Rivaroxaban 20mg' AND i.name = 'Rivaroxaban')
 OR (m.commercial_name = 'Apixaban 2.5mg' AND i.name = 'Apixaban')
 OR (m.commercial_name = 'Apixaban 5mg' AND i.name = 'Apixaban')
 OR (m.commercial_name = 'Dabigatran 110mg' AND i.name = 'Dabigatran')
 OR (m.commercial_name = 'Dabigatran 150mg' AND i.name = 'Dabigatran')
 OR (m.commercial_name = 'Clopidogrel 75mg' AND i.name = 'Clopidogrel')
 OR (m.commercial_name = 'Ticagrelor 90mg' AND i.name = 'Ticagrelor')
 OR (m.commercial_name = 'Amlodipine 5mg' AND i.name = 'Amlodipine')
 OR (m.commercial_name = 'Amlodipine 10mg' AND i.name = 'Amlodipine')
 OR (m.commercial_name = 'Nifedipine 20mg' AND i.name = 'Nifedipine')
 OR (m.commercial_name = 'Valsartan 80mg' AND i.name = 'Valsartan')
 OR (m.commercial_name = 'Valsartan 160mg' AND i.name = 'Valsartan')
 OR (m.commercial_name = 'Losartan 50mg' AND i.name = 'Losartan')
 OR (m.commercial_name = 'Losartan 100mg' AND i.name = 'Losartan')
 OR (m.commercial_name = 'Irbesartan 150mg' AND i.name = 'Irbesartan')
 OR (m.commercial_name = 'Irbesartan 300mg' AND i.name = 'Irbesartan')
 OR (m.commercial_name = 'Telmisartan 40mg' AND i.name = 'Telmisartan')
 OR (m.commercial_name = 'Telmisartan 80mg' AND i.name = 'Telmisartan')
 OR (m.commercial_name = 'Perindopril 5mg' AND i.name = 'Perindopril')
 OR (m.commercial_name = 'Perindopril 10mg' AND i.name = 'Perindopril')
 OR (m.commercial_name = 'Ramipril 2.5mg' AND i.name = 'Ramipril')
 OR (m.commercial_name = 'Ramipril 5mg' AND i.name = 'Ramipril')
 OR (m.commercial_name = 'Ramipril 10mg' AND i.name = 'Ramipril')
 OR (m.commercial_name = 'Lisinopril 10mg' AND i.name = 'Lisinopril')
 OR (m.commercial_name = 'Lisinopril 20mg' AND i.name = 'Lisinopril')
 OR (m.commercial_name = 'Bisoprolol 2.5mg' AND i.name = 'Bisoprolol')
 OR (m.commercial_name = 'Bisoprolol 5mg' AND i.name = 'Bisoprolol')
 OR (m.commercial_name = 'Bisoprolol 10mg' AND i.name = 'Bisoprolol')
 OR (m.commercial_name = 'Metoprolol 50mg' AND i.name = 'Metoprolol')
 OR (m.commercial_name = 'Metoprolol 100mg' AND i.name = 'Metoprolol')
 OR (m.commercial_name = 'Atenolol 50mg' AND i.name = 'Atenolol')
 OR (m.commercial_name = 'Carvedilol 12.5mg' AND i.name = 'Carvedilol')
 OR (m.commercial_name = 'Atorvastatin 10mg' AND i.name = 'Atorvastatin')
 OR (m.commercial_name = 'Atorvastatin 20mg' AND i.name = 'Atorvastatin')
 OR (m.commercial_name = 'Atorvastatin 40mg' AND i.name = 'Atorvastatin')
 OR (m.commercial_name = 'Atorvastatin 80mg' AND i.name = 'Atorvastatin')
 OR (m.commercial_name = 'Simvastatin 20mg' AND i.name = 'Simvastatin')
 OR (m.commercial_name = 'Simvastatin 40mg' AND i.name = 'Simvastatin')
 OR (m.commercial_name = 'Rosuvastatin 10mg' AND i.name = 'Rosuvastatin')
 OR (m.commercial_name = 'Rosuvastatin 20mg' AND i.name = 'Rosuvastatin')
 OR (m.commercial_name = 'Furosemide 40mg' AND i.name = 'Furosemide')
 OR (m.commercial_name = 'Hydrochlorothiazide 25mg' AND i.name = 'Hydrochlorothiazide')
 OR (m.commercial_name = 'Indapamide 1.5mg' AND i.name = 'Indapamide')
 OR (m.commercial_name = 'Spironolactone 25mg' AND i.name = 'Spironolactone')
 OR (m.commercial_name = 'Spironolactone 50mg' AND i.name = 'Spironolactone')
 OR (m.commercial_name = 'Metformin 500mg' AND i.name = 'Metformin')
 OR (m.commercial_name = 'Metformin 850mg' AND i.name = 'Metformin')
 OR (m.commercial_name = 'Metformin 1000mg' AND i.name = 'Metformin')
 OR (m.commercial_name = 'Glimepiride 1mg' AND i.name = 'Glimepiride')
 OR (m.commercial_name = 'Glimepiride 2mg' AND i.name = 'Glimepiride')
 OR (m.commercial_name = 'Glimepiride 4mg' AND i.name = 'Glimepiride')
 OR (m.commercial_name = 'Gliclazide 30mg' AND i.name = 'Gliclazide')
 OR (m.commercial_name = 'Gliclazide 60mg' AND i.name = 'Gliclazide')
 OR (m.commercial_name = 'Sitagliptin 50mg' AND i.name = 'Sitagliptin')
 OR (m.commercial_name = 'Sitagliptin 100mg' AND i.name = 'Sitagliptin')
 OR (m.commercial_name = 'Vildagliptin 50mg' AND i.name = 'Vildagliptin')
 OR (m.commercial_name = 'Empagliflozin 10mg' AND i.name = 'Empagliflozin')
 OR (m.commercial_name = 'Empagliflozin 25mg' AND i.name = 'Empagliflozin')
 OR (m.commercial_name = 'Dapagliflozin 10mg' AND i.name = 'Dapagliflozin')
 OR (m.commercial_name = 'Omeprazole 20mg' AND i.name = 'Omeprazole')
 OR (m.commercial_name = 'Omeprazole 40mg' AND i.name = 'Omeprazole')
 OR (m.commercial_name = 'Esomeprazole 20mg' AND i.name = 'Esomeprazole')
 OR (m.commercial_name = 'Esomeprazole 40mg' AND i.name = 'Esomeprazole')
 OR (m.commercial_name = 'Pantoprazole 20mg' AND i.name = 'Pantoprazole')
 OR (m.commercial_name = 'Pantoprazole 40mg' AND i.name = 'Pantoprazole')
 OR (m.commercial_name = 'Rabeprazole 20mg' AND i.name = 'Rabeprazole')
 OR (m.commercial_name = 'Lansoprazole 30mg' AND i.name = 'Lansoprazole')
 OR (m.commercial_name = 'Domperidone 10mg' AND i.name = 'Domperidone')
 OR (m.commercial_name = 'Metoclopramide 10mg' AND i.name = 'Metoclopramide')
 OR (m.commercial_name = 'Spasfon 80mg' AND i.name = 'Phloroglucinol')
 OR (m.commercial_name = 'Mebeverine 135mg' AND i.name = 'Mebeverine')
 OR (m.commercial_name = 'Cetirizine 10mg' AND i.name = 'Cetirizine')
 OR (m.commercial_name = 'Loratadine 10mg' AND i.name = 'Loratadine')
 OR (m.commercial_name = 'Desloratadine 5mg' AND i.name = 'Desloratadine')
 OR (m.commercial_name = 'Fexofenadine 120mg' AND i.name = 'Fexofenadine')
 OR (m.commercial_name = 'Fexofenadine 180mg' AND i.name = 'Fexofenadine')
 OR (m.commercial_name = 'Levocetirizine 5mg' AND i.name = 'Levocetirizine')
 OR (m.commercial_name = 'Montelukast 10mg' AND i.name = 'Montelukast')
 OR (m.commercial_name = 'Salbutamol 2mg' AND i.name = 'Salbutamol')
 OR (m.commercial_name = 'Sertraline 50mg' AND i.name = 'Sertraline')
 OR (m.commercial_name = 'Sertraline 100mg' AND i.name = 'Sertraline')
 OR (m.commercial_name = 'Escitalopram 10mg' AND i.name = 'Escitalopram')
 OR (m.commercial_name = 'Escitalopram 20mg' AND i.name = 'Escitalopram')
 OR (m.commercial_name = 'Fluoxetine 20mg' AND i.name = 'Fluoxetine')
 OR (m.commercial_name = 'Paroxetine 20mg' AND i.name = 'Paroxetine')
 OR (m.commercial_name = 'Citalopram 20mg' AND i.name = 'Citalopram')
 OR (m.commercial_name = 'Pregabalin 75mg' AND i.name = 'Pregabalin')
 OR (m.commercial_name = 'Pregabalin 150mg' AND i.name = 'Pregabalin')
 OR (m.commercial_name = 'Gabapentin 300mg' AND i.name = 'Gabapentin')
 OR (m.commercial_name = 'Alprazolam 0.25mg' AND i.name = 'Alprazolam')
 OR (m.commercial_name = 'Alprazolam 0.5mg' AND i.name = 'Alprazolam')
 OR (m.commercial_name = 'Bromazepam 6mg' AND i.name = 'Bromazepam')
 OR (m.commercial_name = 'Levothyroxine 25mcg' AND i.name = 'Levothyroxine')
 OR (m.commercial_name = 'Levothyroxine 50mcg' AND i.name = 'Levothyroxine')
 OR (m.commercial_name = 'Levothyroxine 100mcg' AND i.name = 'Levothyroxine')
 OR (m.commercial_name = 'Allopurinol 100mg' AND i.name = 'Allopurinol')
 OR (m.commercial_name = 'Allopurinol 300mg' AND i.name = 'Allopurinol')
 OR (m.commercial_name = 'Colchicine 1mg' AND i.name = 'Colchicine')
 OR (m.commercial_name = 'Prednisolone 5mg' AND i.name = 'Prednisolone')
 OR (m.commercial_name = 'Prednisolone 20mg' AND i.name = 'Prednisolone')
 OR (m.commercial_name = 'Dexamethasone 0.5mg' AND i.name = 'Dexamethasone')
 OR (m.commercial_name = 'Ferrous Sulfate 80mg' AND i.name = 'Iron')
 OR (m.commercial_name = 'Ferrous Sulfate 80mg' AND i.name = 'Ferrous Sulfate')
 OR (m.commercial_name = 'Folic Acid 5mg' AND i.name = 'Folic Acid')
 OR (m.commercial_name = 'Colecalciferol 1000 IU' AND i.name = 'Vitamin D3')
 OR (m.commercial_name = 'Calcium Carbonate 500mg' AND i.name = 'Calcium')
 OR (m.commercial_name = 'Magnesium 300mg' AND i.name = 'Magnesium'));

INSERT INTO drug_interactions (ingredient_id_1, ingredient_id_2, severity, description, evidence_source)
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'زيادة خطيرة في خطر النزيف الهضمي مع مضادات الالتهاب', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Warfarin' AND b.name='Ibuprofen'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'ارتفاع خطر النزيف مع مضادات الالتهاب غير الستيرويدية', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Warfarin' AND b.name='Diclofenac'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'تضاعف خطر النزيف عند الجمع بين مضاد التخثر والأسبرين', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Warfarin' AND b.name='Aspirin'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'تثبيط استقلاب Warfarin ورفع خطر النزيف', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Warfarin' AND b.name='Metronidazole'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'تعزيز تأثير مضاد التخثر وزيادة خطر النزيف', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Warfarin' AND b.name='Sulfamethoxazole'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'زيادة خطر النزيف مع مضادات الالتهاب', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Acenocoumarol' AND b.name='Ibuprofen'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'ارتفاع خطر النزيف مع الأسبرين', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Acenocoumarol' AND b.name='Aspirin'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'ارتفاع احتمالية النزيف عند مشاركة مضاد التخثر مع NSAID', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Rivaroxaban' AND b.name='Ibuprofen'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'زيادة خطر النزيف مع مضادات الالتهاب', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Apixaban' AND b.name='Ibuprofen'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'MEDIUM', 'قد يقلل Omeprazole من تنشيط Clopidogrel', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Clopidogrel' AND b.name='Omeprazole'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'MEDIUM', 'قد يضعف تأثير Clopidogrel المضاد للصفيحات', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Clopidogrel' AND b.name='Esomeprazole'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'زيادة تركيز Atorvastatin ورفع خطر اعتلال العضلات', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Clarithromycin' AND b.name='Atorvastatin'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'تعارض قوي يرفع خطر تلف العضلات', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Clarithromycin' AND b.name='Simvastatin'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'زيادة احتمال اعتلال العضلات وانحلال الربيدات', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Erythromycin' AND b.name='Atorvastatin'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'خطر متلازمة السيروتونين وزيادة خطر النوبات', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Tramadol' AND b.name='Sertraline'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'خطر متلازمة السيروتونين', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Tramadol' AND b.name='Escitalopram'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'HIGH', 'خطر متلازمة السيروتونين وتثبيط إنزيم CYP2D6', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Tramadol' AND b.name='Fluoxetine'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'MEDIUM', 'زيادة خطر ارتفاع البوتاسيوم في الدم', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Spironolactone' AND b.name='Losartan'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'MEDIUM', 'احتمال ارتفاع مستوى البوتاسيوم وتأثر وظائف الكلى', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Spironolactone' AND b.name='Ramipril'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'MEDIUM', 'خطر فرط بوتاسيوم الدم', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Spironolactone' AND b.name='Valsartan'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'MEDIUM', 'الحديد يقلل امتصاص Levothyroxine ويجب الفصل بينهما بساعات', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Iron' AND b.name='Levothyroxine'
UNION ALL
SELECT LEAST(a.ingredient_id,b.ingredient_id), GREATEST(a.ingredient_id,b.ingredient_id), 'MEDIUM', 'الكالسيوم يقلل امتصاص هرمون الغدة الدرقية', 'SmartRx catalog' FROM active_ingredients a JOIN active_ingredients b ON a.name='Calcium' AND b.name='Levothyroxine';

INSERT INTO class_interactions (class_1, class_2, severity, description) VALUES
('NSAID', 'NSAID', 'HIGH', 'الجمع بين مضادي التهاب غير ستيرويديين يرفع خطر القرحة والنزيف الهضمي والكلوي'),
('ANTICOAGULANT', 'NSAID', 'HIGH', 'الجمع بين مضاد تخثر ومضاد التهاب يرفع خطر النزيف'),
('ANTICOAGULANT', 'ANTIPLATELET_NSAID', 'HIGH', 'الجمع بين مضاد تخثر والأسبرين يزيد خطر النزيف'),
('OPIOID_ANALGESIC', 'SSRI', 'HIGH', 'خطر متلازمة السيروتونين عند الجمع بين SSRI ومسكن أفيوني'),
('NSAID', 'SSRI', 'MEDIUM', 'الجمع بين مضاد اكتئاب SSRI ومضاد التهاب يرفع خطر النزيف الهضمي'),
('ANTIPLATELET_NSAID', 'NSAID', 'MEDIUM', 'مضاد الالتهاب قد يُضعف الحماية القلبية للأسبرين ويرفع خطر النزيف الهضمي');