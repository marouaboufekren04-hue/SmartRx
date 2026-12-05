const SMART_RX_CATALOG = {
  version: "2026.12-1",
  medications: [
    // مضادات حيوية (Antibiotics)
    { name: "Amoxicillin 250mg", ingredients: ["Amoxicillin", "Penicillin"], maxDailyMg: 3000, classType: "PENICILLIN" },
    { name: "Amoxicillin 500mg", ingredients: ["Amoxicillin", "Penicillin"], maxDailyMg: 3000, classType: "PENICILLIN" },
    { name: "Amoxicillin 1000mg", ingredients: ["Amoxicillin", "Penicillin"], maxDailyMg: 3000, classType: "PENICILLIN" },
    { name: "Clamoxyl 500mg", ingredients: ["Amoxicillin", "Penicillin"], maxDailyMg: 3000, classType: "PENICILLIN" },
    { name: "Clamoxyl 1g", ingredients: ["Amoxicillin", "Penicillin"], maxDailyMg: 3000, classType: "PENICILLIN" },
    { name: "Augmentin 500mg/62.5mg", ingredients: ["Amoxicillin", "Clavulanic Acid", "Penicillin"], maxDailyMg: 1500, classType: "PENICILLIN" },
    { name: "Augmentin 875mg/125mg", ingredients: ["Amoxicillin", "Clavulanic Acid", "Penicillin"], maxDailyMg: 2625, classType: "PENICILLIN" },
    { name: "Augmentin 1g/125mg", ingredients: ["Amoxicillin", "Clavulanic Acid", "Penicillin"], maxDailyMg: 3000, classType: "PENICILLIN" },
    { name: "Ampicillin 500mg", ingredients: ["Ampicillin", "Penicillin"], maxDailyMg: 4000, classType: "PENICILLIN" },
    { name: "Phenoxymethylpenicillin 500mg", ingredients: ["Phenoxymethylpenicillin", "Penicillin"], maxDailyMg: 3000, classType: "PENICILLIN" },
    { name: "Azithromycin 250mg", ingredients: ["Azithromycin"], maxDailyMg: 500, classType: "MACROLIDE" },
    { name: "Azithromycin 500mg", ingredients: ["Azithromycin"], maxDailyMg: 500, classType: "MACROLIDE" },
    { name: "Clarithromycin 250mg", ingredients: ["Clarithromycin"], maxDailyMg: 1000, classType: "MACROLIDE" },
    { name: "Clarithromycin 500mg", ingredients: ["Clarithromycin"], maxDailyMg: 1000, classType: "MACROLIDE" },
    { name: "Erythromycin 250mg", ingredients: ["Erythromycin"], maxDailyMg: 2000, classType: "MACROLIDE" },
    { name: "Erythromycin 500mg", ingredients: ["Erythromycin"], maxDailyMg: 2000, classType: "MACROLIDE" },
    { name: "Spiramycin 1.5M IU", ingredients: ["Spiramycin"], maxDailyMg: 3000, classType: "MACROLIDE" },
    { name: "Spiramycin 3M IU", ingredients: ["Spiramycin"], maxDailyMg: 3000, classType: "MACROLIDE" },
    { name: "Ciprofloxacin 250mg", ingredients: ["Ciprofloxacin"], maxDailyMg: 1500, classType: "FLUOROQUINOLONE" },
    { name: "Ciprofloxacin 500mg", ingredients: ["Ciprofloxacin"], maxDailyMg: 1500, classType: "FLUOROQUINOLONE" },
    { name: "Ciprofloxacin 750mg", ingredients: ["Ciprofloxacin"], maxDailyMg: 1500, classType: "FLUOROQUINOLONE" },
    { name: "Levofloxacin 250mg", ingredients: ["Levofloxacin"], maxDailyMg: 750, classType: "FLUOROQUINOLONE" },
    { name: "Levofloxacin 500mg", ingredients: ["Levofloxacin"], maxDailyMg: 750, classType: "FLUOROQUINOLONE" },
    { name: "Levofloxacin 750mg", ingredients: ["Levofloxacin"], maxDailyMg: 750, classType: "FLUOROQUINOLONE" },
    { name: "Ofloxacin 200mg", ingredients: ["Ofloxacin"], maxDailyMg: 800, classType: "FLUOROQUINOLONE" },
    { name: "Moxifloxacin 400mg", ingredients: ["Moxifloxacin"], maxDailyMg: 400, classType: "FLUOROQUINOLONE" },
    { name: "Cefixime 200mg", ingredients: ["Cefixime"], maxDailyMg: 400, classType: "CEPHALOSPORIN" },
    { name: "Cefixime 400mg", ingredients: ["Cefixime"], maxDailyMg: 400, classType: "CEPHALOSPORIN" },
    { name: "Cefuroxime 250mg", ingredients: ["Cefuroxime"], maxDailyMg: 1000, classType: "CEPHALOSPORIN" },
    { name: "Cefuroxime 500mg", ingredients: ["Cefuroxime"], maxDailyMg: 1000, classType: "CEPHALOSPORIN" },
    { name: "Cefalexin 500mg", ingredients: ["Cefalexin"], maxDailyMg: 4000, classType: "CEPHALOSPORIN" },
    { name: "Ceftriaxone 500mg", ingredients: ["Ceftriaxone"], maxDailyMg: 4000, classType: "CEPHALOSPORIN" },
    { name: "Ceftriaxone 1g", ingredients: ["Ceftriaxone"], maxDailyMg: 4000, classType: "CEPHALOSPORIN" },
    { name: "Metronidazole 250mg", ingredients: ["Metronidazole"], maxDailyMg: 1500, classType: "NITROIMIDAZOLE" },
    { name: "Metronidazole 500mg", ingredients: ["Metronidazole"], maxDailyMg: 1500, classType: "NITROIMIDAZOLE" },
    { name: "Doxycycline 100mg", ingredients: ["Doxycycline"], maxDailyMg: 200, classType: "TETRACYCLINE" },
    { name: "Trimethoprim + Sulfamethoxazole 400mg/80mg", ingredients: ["Sulfamethoxazole", "Trimethoprim"], maxDailyMg: 1600, classType: "SULFONAMIDE" },
    { name: "Trimethoprim + Sulfamethoxazole 800mg/160mg", ingredients: ["Sulfamethoxazole", "Trimethoprim"], maxDailyMg: 1600, classType: "SULFONAMIDE" },
    { name: "Nitrofurantoin 100mg", ingredients: ["Nitrofurantoin"], maxDailyMg: 400, classType: "NITROFURAN" },

    // مسكنات وخافضات حرارة (Analgesics / Antipyretics)
    { name: "Paracetamol 500mg", ingredients: ["Paracetamol"], maxDailyMg: 4000, classType: "ANALGESIC" },
    { name: "Paracetamol 1000mg", ingredients: ["Paracetamol"], maxDailyMg: 4000, classType: "ANALGESIC" },
    { name: "Doliprane 500mg", ingredients: ["Paracetamol"], maxDailyMg: 4000, classType: "ANALGESIC" },
    { name: "Doliprane 1000mg", ingredients: ["Paracetamol"], maxDailyMg: 4000, classType: "ANALGESIC" },
    { name: "Efferalgan 500mg", ingredients: ["Paracetamol"], maxDailyMg: 4000, classType: "ANALGESIC" },
    { name: "Panadol Extra 500mg/65mg", ingredients: ["Paracetamol", "Caffeine"], maxDailyMg: 4000, classType: "ANALGESIC" },
    { name: "Tramadol 50mg", ingredients: ["Tramadol"], maxDailyMg: 400, classType: "OPIOID_ANALGESIC" },
    { name: "Tramadol 100mg", ingredients: ["Tramadol"], maxDailyMg: 400, classType: "OPIOID_ANALGESIC" },
    { name: "Codeine + Paracetamol 500mg/30mg", ingredients: ["Paracetamol", "Codeine"], maxDailyMg: 4000, classType: "OPIOID_ANALGESIC" },

    // مضادات الالتهاب غير الستيرويدية (NSAIDs)
    { name: "Ibuprofen 200mg", ingredients: ["Ibuprofen"], maxDailyMg: 1200, classType: "NSAID" },
    { name: "Ibuprofen 400mg", ingredients: ["Ibuprofen"], maxDailyMg: 1200, classType: "NSAID" },
    { name: "Brufen 400mg", ingredients: ["Ibuprofen"], maxDailyMg: 1200, classType: "NSAID" },
    { name: "Brufen 600mg", ingredients: ["Ibuprofen"], maxDailyMg: 2400, classType: "NSAID" },
    { name: "Diclofenac 25mg", ingredients: ["Diclofenac"], maxDailyMg: 150, classType: "NSAID" },
    { name: "Diclofenac 50mg", ingredients: ["Diclofenac"], maxDailyMg: 150, classType: "NSAID" },
    { name: "Diclofenac 100mg", ingredients: ["Diclofenac"], maxDailyMg: 150, classType: "NSAID" },
    { name: "Voltarene 50mg", ingredients: ["Diclofenac"], maxDailyMg: 150, classType: "NSAID" },
    { name: "Voltarene 75mg", ingredients: ["Diclofenac"], maxDailyMg: 150, classType: "NSAID" },
    { name: "Ketoprofen 50mg", ingredients: ["Ketoprofen"], maxDailyMg: 200, classType: "NSAID" },
    { name: "Ketoprofen 100mg", ingredients: ["Ketoprofen"], maxDailyMg: 200, classType: "NSAID" },
    { name: "Meloxicam 7.5mg", ingredients: ["Meloxicam"], maxDailyMg: 15, classType: "NSAID" },
    { name: "Meloxicam 15mg", ingredients: ["Meloxicam"], maxDailyMg: 15, classType: "NSAID" },
    { name: "Celecoxib 100mg", ingredients: ["Celecoxib"], maxDailyMg: 400, classType: "NSAID" },
    { name: "Celecoxib 200mg", ingredients: ["Celecoxib"], maxDailyMg: 400, classType: "NSAID" },
    { name: "Naproxen 250mg", ingredients: ["Naproxen"], maxDailyMg: 1000, classType: "NSAID" },
    { name: "Naproxen 500mg", ingredients: ["Naproxen"], maxDailyMg: 1000, classType: "NSAID" },
    { name: "Piroxicam 20mg", ingredients: ["Piroxicam"], maxDailyMg: 20, classType: "NSAID" },
    { name: "Aspirin Cardio 75mg", ingredients: ["Acetylsalicylic Acid", "Aspirin"], maxDailyMg: 300, classType: "ANTIPLATELET_NSAID" },
    { name: "Aspirin Cardio 100mg", ingredients: ["Acetylsalicylic Acid", "Aspirin"], maxDailyMg: 300, classType: "ANTIPLATELET_NSAID" },
    { name: "Aspirin 500mg", ingredients: ["Acetylsalicylic Acid", "Aspirin"], maxDailyMg: 4000, classType: "NSAID" },

    // مضادات التخثر والصفيحات (Anticoagulants & Antiplatelets)
    { name: "Warfarin 1mg", ingredients: ["Warfarin"], maxDailyMg: 10, classType: "ANTICOAGULANT" },
    { name: "Warfarin 5mg", ingredients: ["Warfarin"], maxDailyMg: 10, classType: "ANTICOAGULANT" },
    { name: "Sintrom 4mg", ingredients: ["Acenocoumarol"], maxDailyMg: 8, classType: "ANTICOAGULANT" },
    { name: "Rivaroxaban 10mg", ingredients: ["Rivaroxaban"], maxDailyMg: 20, classType: "ANTICOAGULANT" },
    { name: "Rivaroxaban 15mg", ingredients: ["Rivaroxaban"], maxDailyMg: 30, classType: "ANTICOAGULANT" },
    { name: "Rivaroxaban 20mg", ingredients: ["Rivaroxaban"], maxDailyMg: 20, classType: "ANTICOAGULANT" },
    { name: "Apixaban 2.5mg", ingredients: ["Apixaban"], maxDailyMg: 10, classType: "ANTICOAGULANT" },
    { name: "Apixaban 5mg", ingredients: ["Apixaban"], maxDailyMg: 10, classType: "ANTICOAGULANT" },
    { name: "Dabigatran 110mg", ingredients: ["Dabigatran"], maxDailyMg: 300, classType: "ANTICOAGULANT" },
    { name: "Dabigatran 150mg", ingredients: ["Dabigatran"], maxDailyMg: 300, classType: "ANTICOAGULANT" },
    { name: "Clopidogrel 75mg", ingredients: ["Clopidogrel"], maxDailyMg: 75, classType: "ANTIPLATELET" },
    { name: "Ticagrelor 90mg", ingredients: ["Ticagrelor"], maxDailyMg: 180, classType: "ANTIPLATELET" },

    // القلب والضغط والدهون والمدرات (Cardiovascular, Lipid & Diuretics)
    { name: "Amlodipine 5mg", ingredients: ["Amlodipine"], maxDailyMg: 10, classType: "CCB" },
    { name: "Amlodipine 10mg", ingredients: ["Amlodipine"], maxDailyMg: 10, classType: "CCB" },
    { name: "Nifedipine 20mg", ingredients: ["Nifedipine"], maxDailyMg: 60, classType: "CCB" },
    { name: "Valsartan 80mg", ingredients: ["Valsartan"], maxDailyMg: 320, classType: "ARB" },
    { name: "Valsartan 160mg", ingredients: ["Valsartan"], maxDailyMg: 320, classType: "ARB" },
    { name: "Losartan 50mg", ingredients: ["Losartan"], maxDailyMg: 100, classType: "ARB" },
    { name: "Losartan 100mg", ingredients: ["Losartan"], maxDailyMg: 100, classType: "ARB" },
    { name: "Irbesartan 150mg", ingredients: ["Irbesartan"], maxDailyMg: 300, classType: "ARB" },
    { name: "Irbesartan 300mg", ingredients: ["Irbesartan"], maxDailyMg: 300, classType: "ARB" },
    { name: "Telmisartan 40mg", ingredients: ["Telmisartan"], maxDailyMg: 80, classType: "ARB" },
    { name: "Telmisartan 80mg", ingredients: ["Telmisartan"], maxDailyMg: 80, classType: "ARB" },
    { name: "Perindopril 5mg", ingredients: ["Perindopril"], maxDailyMg: 10, classType: "ACEI" },
    { name: "Perindopril 10mg", ingredients: ["Perindopril"], maxDailyMg: 10, classType: "ACEI" },
    { name: "Ramipril 2.5mg", ingredients: ["Ramipril"], maxDailyMg: 10, classType: "ACEI" },
    { name: "Ramipril 5mg", ingredients: ["Ramipril"], maxDailyMg: 10, classType: "ACEI" },
    { name: "Ramipril 10mg", ingredients: ["Ramipril"], maxDailyMg: 10, classType: "ACEI" },
    { name: "Lisinopril 10mg", ingredients: ["Lisinopril"], maxDailyMg: 40, classType: "ACEI" },
    { name: "Lisinopril 20mg", ingredients: ["Lisinopril"], maxDailyMg: 40, classType: "ACEI" },
    { name: "Bisoprolol 2.5mg", ingredients: ["Bisoprolol"], maxDailyMg: 10, classType: "BETA_BLOCKER" },
    { name: "Bisoprolol 5mg", ingredients: ["Bisoprolol"], maxDailyMg: 10, classType: "BETA_BLOCKER" },
    { name: "Bisoprolol 10mg", ingredients: ["Bisoprolol"], maxDailyMg: 10, classType: "BETA_BLOCKER" },
    { name: "Metoprolol 50mg", ingredients: ["Metoprolol"], maxDailyMg: 200, classType: "BETA_BLOCKER" },
    { name: "Metoprolol 100mg", ingredients: ["Metoprolol"], maxDailyMg: 200, classType: "BETA_BLOCKER" },
    { name: "Atenolol 50mg", ingredients: ["Atenolol"], maxDailyMg: 100, classType: "BETA_BLOCKER" },
    { name: "Carvedilol 12.5mg", ingredients: ["Carvedilol"], maxDailyMg: 50, classType: "BETA_BLOCKER" },
    { name: "Atorvastatin 10mg", ingredients: ["Atorvastatin"], maxDailyMg: 80, classType: "STATIN" },
    { name: "Atorvastatin 20mg", ingredients: ["Atorvastatin"], maxDailyMg: 80, classType: "STATIN" },
    { name: "Atorvastatin 40mg", ingredients: ["Atorvastatin"], maxDailyMg: 80, classType: "STATIN" },
    { name: "Atorvastatin 80mg", ingredients: ["Atorvastatin"], maxDailyMg: 80, classType: "STATIN" },
    { name: "Simvastatin 20mg", ingredients: ["Simvastatin"], maxDailyMg: 40, classType: "STATIN" },
    { name: "Simvastatin 40mg", ingredients: ["Simvastatin"], maxDailyMg: 40, classType: "STATIN" },
    { name: "Rosuvastatin 10mg", ingredients: ["Rosuvastatin"], maxDailyMg: 40, classType: "STATIN" },
    { name: "Rosuvastatin 20mg", ingredients: ["Rosuvastatin"], maxDailyMg: 40, classType: "STATIN" },
    { name: "Furosemide 40mg", ingredients: ["Furosemide"], maxDailyMg: 600, classType: "DIURETIC" },
    { name: "Hydrochlorothiazide 25mg", ingredients: ["Hydrochlorothiazide"], maxDailyMg: 50, classType: "DIURETIC" },
    { name: "Indapamide 1.5mg", ingredients: ["Indapamide"], maxDailyMg: 2.5, classType: "DIURETIC" },
    { name: "Spironolactone 25mg", ingredients: ["Spironolactone"], maxDailyMg: 200, classType: "K_SPARING_DIURETIC" },
    { name: "Spironolactone 50mg", ingredients: ["Spironolactone"], maxDailyMg: 200, classType: "K_SPARING_DIURETIC" },

    // السكري (Antidiabetics)
    { name: "Metformin 500mg", ingredients: ["Metformin"], maxDailyMg: 2550, classType: "BIGUANIDE" },
    { name: "Metformin 850mg", ingredients: ["Metformin"], maxDailyMg: 2550, classType: "BIGUANIDE" },
    { name: "Metformin 1000mg", ingredients: ["Metformin"], maxDailyMg: 2550, classType: "BIGUANIDE" },
    { name: "Glimepiride 1mg", ingredients: ["Glimepiride"], maxDailyMg: 6, classType: "SULFONYLUREA" },
    { name: "Glimepiride 2mg", ingredients: ["Glimepiride"], maxDailyMg: 6, classType: "SULFONYLUREA" },
    { name: "Glimepiride 4mg", ingredients: ["Glimepiride"], maxDailyMg: 6, classType: "SULFONYLUREA" },
    { name: "Gliclazide 30mg", ingredients: ["Gliclazide"], maxDailyMg: 120, classType: "SULFONYLUREA" },
    { name: "Gliclazide 60mg", ingredients: ["Gliclazide"], maxDailyMg: 120, classType: "SULFONYLUREA" },
    { name: "Sitagliptin 50mg", ingredients: ["Sitagliptin"], maxDailyMg: 100, classType: "DPP4_INHIBITOR" },
    { name: "Sitagliptin 100mg", ingredients: ["Sitagliptin"], maxDailyMg: 100, classType: "DPP4_INHIBITOR" },
    { name: "Vildagliptin 50mg", ingredients: ["Vildagliptin"], maxDailyMg: 100, classType: "DPP4_INHIBITOR" },
    { name: "Empagliflozin 10mg", ingredients: ["Empagliflozin"], maxDailyMg: 25, classType: "SGLT2_INHIBITOR" },
    { name: "Empagliflozin 25mg", ingredients: ["Empagliflozin"], maxDailyMg: 25, classType: "SGLT2_INHIBITOR" },
    { name: "Dapagliflozin 10mg", ingredients: ["Dapagliflozin"], maxDailyMg: 10, classType: "SGLT2_INHIBITOR" },

    // المعدة والجهاز الهضمي (Gastrointestinal)
    { name: "Omeprazole 20mg", ingredients: ["Omeprazole"], maxDailyMg: 40, classType: "PPI" },
    { name: "Omeprazole 40mg", ingredients: ["Omeprazole"], maxDailyMg: 40, classType: "PPI" },
    { name: "Esomeprazole 20mg", ingredients: ["Esomeprazole"], maxDailyMg: 40, classType: "PPI" },
    { name: "Esomeprazole 40mg", ingredients: ["Esomeprazole"], maxDailyMg: 40, classType: "PPI" },
    { name: "Pantoprazole 20mg", ingredients: ["Pantoprazole"], maxDailyMg: 80, classType: "PPI" },
    { name: "Pantoprazole 40mg", ingredients: ["Pantoprazole"], maxDailyMg: 80, classType: "PPI" },
    { name: "Rabeprazole 20mg", ingredients: ["Rabeprazole"], maxDailyMg: 20, classType: "PPI" },
    { name: "Lansoprazole 30mg", ingredients: ["Lansoprazole"], maxDailyMg: 30, classType: "PPI" },
    { name: "Domperidone 10mg", ingredients: ["Domperidone"], maxDailyMg: 30, classType: "PROKINETIC" },
    { name: "Metoclopramide 10mg", ingredients: ["Metoclopramide"], maxDailyMg: 30, classType: "PROKINETIC" },
    { name: "Spasfon 80mg", ingredients: ["Phloroglucinol"], maxDailyMg: 480, classType: "ANTISPASMODIC" },
    { name: "Mebeverine 135mg", ingredients: ["Mebeverine"], maxDailyMg: 405, classType: "ANTISPASMODIC" },

    // الحساسية والتنفس (Antihistamines & Respiratory)
    { name: "Cetirizine 10mg", ingredients: ["Cetirizine"], maxDailyMg: 10, classType: "ANTIHISTAMINE" },
    { name: "Loratadine 10mg", ingredients: ["Loratadine"], maxDailyMg: 10, classType: "ANTIHISTAMINE" },
    { name: "Desloratadine 5mg", ingredients: ["Desloratadine"], maxDailyMg: 5, classType: "ANTIHISTAMINE" },
    { name: "Fexofenadine 120mg", ingredients: ["Fexofenadine"], maxDailyMg: 180, classType: "ANTIHISTAMINE" },
    { name: "Fexofenadine 180mg", ingredients: ["Fexofenadine"], maxDailyMg: 180, classType: "ANTIHISTAMINE" },
    { name: "Levocetirizine 5mg", ingredients: ["Levocetirizine"], maxDailyMg: 5, classType: "ANTIHISTAMINE" },
    { name: "Montelukast 10mg", ingredients: ["Montelukast"], maxDailyMg: 10, classType: "LEUKOTRIENE_ANTAGONIST" },
    { name: "Salbutamol 2mg", ingredients: ["Salbutamol"], maxDailyMg: 16, classType: "BRONCHODILATOR" },

    // الأعصاب والمزاج (CNS)
    { name: "Sertraline 50mg", ingredients: ["Sertraline"], maxDailyMg: 200, classType: "SSRI" },
    { name: "Sertraline 100mg", ingredients: ["Sertraline"], maxDailyMg: 200, classType: "SSRI" },
    { name: "Escitalopram 10mg", ingredients: ["Escitalopram"], maxDailyMg: 20, classType: "SSRI" },
    { name: "Escitalopram 20mg", ingredients: ["Escitalopram"], maxDailyMg: 20, classType: "SSRI" },
    { name: "Fluoxetine 20mg", ingredients: ["Fluoxetine"], maxDailyMg: 80, classType: "SSRI" },
    { name: "Paroxetine 20mg", ingredients: ["Paroxetine"], maxDailyMg: 60, classType: "SSRI" },
    { name: "Citalopram 20mg", ingredients: ["Citalopram"], maxDailyMg: 40, classType: "SSRI" },
    { name: "Pregabalin 75mg", ingredients: ["Pregabalin"], maxDailyMg: 600, classType: "GABAPENTINOID" },
    { name: "Pregabalin 150mg", ingredients: ["Pregabalin"], maxDailyMg: 600, classType: "GABAPENTINOID" },
    { name: "Gabapentin 300mg", ingredients: ["Gabapentin"], maxDailyMg: 3600, classType: "GABAPENTINOID" },
    { name: "Alprazolam 0.25mg", ingredients: ["Alprazolam"], maxDailyMg: 4, classType: "BENZODIAZEPINE" },
    { name: "Alprazolam 0.5mg", ingredients: ["Alprazolam"], maxDailyMg: 4, classType: "BENZODIAZEPINE" },
    { name: "Bromazepam 6mg", ingredients: ["Bromazepam"], maxDailyMg: 18, classType: "BENZODIAZEPINE" },

    // الغدة الدرقية والفيتامينات والمعادن وأخرى
    { name: "Levothyroxine 25mcg", ingredients: ["Levothyroxine"], maxDailyMg: 0.3, classType: "THYROID_HORMONE" },
    { name: "Levothyroxine 50mcg", ingredients: ["Levothyroxine"], maxDailyMg: 0.3, classType: "THYROID_HORMONE" },
    { name: "Levothyroxine 100mcg", ingredients: ["Levothyroxine"], maxDailyMg: 0.3, classType: "THYROID_HORMONE" },
    { name: "Allopurinol 100mg", ingredients: ["Allopurinol"], maxDailyMg: 800, classType: "XANTHINE_OXIDASE_INHIBITOR" },
    { name: "Allopurinol 300mg", ingredients: ["Allopurinol"], maxDailyMg: 800, classType: "XANTHINE_OXIDASE_INHIBITOR" },
    { name: "Colchicine 1mg", ingredients: ["Colchicine"], maxDailyMg: 2, classType: "ANTIGOUT" },
    { name: "Prednisolone 5mg", ingredients: ["Prednisolone"], maxDailyMg: 60, classType: "CORTICOSTEROID" },
    { name: "Prednisolone 20mg", ingredients: ["Prednisolone"], maxDailyMg: 60, classType: "CORTICOSTEROID" },
    { name: "Dexamethasone 0.5mg", ingredients: ["Dexamethasone"], maxDailyMg: 10, classType: "CORTICOSTEROID" },
    { name: "Ferrous Sulfate 80mg", ingredients: ["Iron", "Ferrous Sulfate"], maxDailyMg: 200, classType: "IRON_SUPPLEMENT" },
    { name: "Folic Acid 5mg", ingredients: ["Folic Acid"], maxDailyMg: 15, classType: "VITAMIN" },
    { name: "Colecalciferol 1000 IU", ingredients: ["Vitamin D3"], maxDailyMg: 0.1, classType: "VITAMIN" },
    { name: "Calcium Carbonate 500mg", ingredients: ["Calcium"], maxDailyMg: 2500, classType: "MINERAL_SUPPLEMENT" },
    { name: "Magnesium 300mg", ingredients: ["Magnesium"], maxDailyMg: 350, classType: "MINERAL_SUPPLEMENT" }
  ],

  interactions: [
    { ing1: "Warfarin", ing2: "Ibuprofen", severity: "HIGH", reason: "زيادة خطيرة في خطر النزيف الهضمي مع مضادات الالتهاب" },
    { ing1: "Warfarin", ing2: "Diclofenac", severity: "HIGH", reason: "ارتفاع خطر النزيف مع مضادات الالتهاب غير الستيرويدية" },
    { ing1: "Warfarin", ing2: "Aspirin", severity: "HIGH", reason: "تضاعف خطر النزيف عند الجمع بين مضاد التخثر والأسبرين" },
    { ing1: "Warfarin", ing2: "Metronidazole", severity: "HIGH", reason: "تثبيط استقلاب Warfarin ورفع خطر النزيف" },
    { ing1: "Warfarin", ing2: "Sulfamethoxazole", severity: "HIGH", reason: "تعزيز تأثير مضاد التخثر وزيادة خطر النزيف" },
    { ing1: "Acenocoumarol", ing2: "Ibuprofen", severity: "HIGH", reason: "زيادة خطر النزيف مع مضادات الالتهاب" },
    { ing1: "Acenocoumarol", ing2: "Aspirin", severity: "HIGH", reason: "ارتفاع خطر النزيف مع الأسبرين" },
    { ing1: "Rivaroxaban", ing2: "Ibuprofen", severity: "HIGH", reason: "ارتفاع احتمالية النزيف عند مشاركة مضاد التخثر مع NSAID" },
    { ing1: "Apixaban", ing2: "Ibuprofen", severity: "HIGH", reason: "زيادة خطر النزيف مع مضادات الالتهاب" },
    { ing1: "Clopidogrel", ing2: "Omeprazole", severity: "MEDIUM", reason: "قد يقلل Omeprazole من تنشيط Clopidogrel" },
    { ing1: "Clopidogrel", ing2: "Esomeprazole", severity: "MEDIUM", reason: "قد يضعف تأثير Clopidogrel المضاد للصفيحات" },
    { ing1: "Clarithromycin", ing2: "Atorvastatin", severity: "HIGH", reason: "زيادة تركيز Atorvastatin ورفع خطر اعتلال العضلات" },
    { ing1: "Clarithromycin", ing2: "Simvastatin", severity: "HIGH", reason: "تعارض قوي يرفع خطر تلف العضلات" },
    { ing1: "Erythromycin", ing2: "Atorvastatin", severity: "HIGH", reason: "زيادة احتمال اعتلال العضلات وانحلال الربيدات" },
    { ing1: "Tramadol", ing2: "Sertraline", severity: "HIGH", reason: "خطر متلازمة السيروتونين وزيادة خطر النوبات" },
    { ing1: "Tramadol", ing2: "Escitalopram", severity: "HIGH", reason: "خطر متلازمة السيروتونين" },
    { ing1: "Tramadol", ing2: "Fluoxetine", severity: "HIGH", reason: "خطر متلازمة السيروتونين وتثبيط إنزيم CYP2D6" },
    { ing1: "Spironolactone", ing2: "Losartan", severity: "MEDIUM", reason: "زيادة خطر ارتفاع البوتاسيوم في الدم" },
    { ing1: "Spironolactone", ing2: "Ramipril", severity: "MEDIUM", reason: "احتمال ارتفاع مستوى البوتاسيوم وتأثر وظائف الكلى" },
    { ing1: "Spironolactone", ing2: "Valsartan", severity: "MEDIUM", reason: "خطر فرط بوتاسيوم الدم" },
    { ing1: "Iron", ing2: "Levothyroxine", severity: "MEDIUM", reason: "الحديد يقلل امتصاص Levothyroxine ويجب الفصل بينهما بساعات" },
    { ing1: "Calcium", ing2: "Levothyroxine", severity: "MEDIUM", reason: "الكالسيوم يقلل امتصاص هرمون الغدة الدرقية" }
  ],

  classInteractions: [
    { class1: "NSAID", class2: "NSAID", severity: "HIGH", reason: "الجمع بين مضادي التهاب غير ستيرويديين يرفع خطر القرحة والنزيف الهضمي والكلوي" },
    { class1: "ANTICOAGULANT", class2: "NSAID", severity: "HIGH", reason: "الجمع بين مضاد تخثر ومضاد التهاب يرفع خطر النزيف" },
    { class1: "ANTICOAGULANT", class2: "ANTIPLATELET_NSAID", severity: "HIGH", reason: "الجمع بين مضاد تخثر والأسبرين يزيد خطر النزيف" },
    { class1: "SSRI", class2: "OPIOID_ANALGESIC", severity: "HIGH", reason: "خطر متلازمة السيروتونين عند الجمع بين SSRI ومسكن أفيوني" },
    { class1: "SSRI", class2: "NSAID", severity: "MEDIUM", reason: "الجمع بين مضاد اكتئاب SSRI ومضاد التهاب يرفع خطر النزيف الهضمي" },
    { class1: "ANTIPLATELET_NSAID", class2: "NSAID", severity: "MEDIUM", reason: "مضاد الالتهاب قد يُضعف الحماية القلبية للأسبرين ويرفع خطر النزيف الهضمي" }
  ]
};


/* =====================================================================
   محرك فحص أمان الوصفات (SmartRx Safety Engine)
   - مطابقة دقيقة (ليست substring) للحساسية والمواد الفعالة
   - شدة التنبيه (HIGH / MEDIUM) تحدد مستوى الخطورة فعلياً
   - أي تنبيه HIGH ⇒ مستوى الخطر "مرتفع" تلقائياً (blocking = true)
   - تُقارن الأدوية الجديدة مع بعضها ومع العلاجات النشطة (غير المنتهية)
   - المادة العائلية "Penicillin" تُستعمل للحساسية فقط وليس للتكرار
   ===================================================================*/
const SX_FAMILY_MARKERS = new Set(["penicillin"]);

const SX_ALLERGY_ALIASES = {
  "بنسلين": "penicillin", "بنيسيلين": "penicillin", "البنسلين": "penicillin",
  "اموكسيسيلين": "amoxicillin", "أموكسيسيلين": "amoxicillin",
  "اسبرين": "aspirin", "أسبرين": "aspirin", "الأسبرين": "aspirin",
  "ايبوبروفين": "ibuprofen", "إيبوبروفين": "ibuprofen",
  "باراسيتامول": "paracetamol", "وارفارين": "warfarin",
  "ديكلوفيناك": "diclofenac", "nsaids": "nsaid", "penicillins": "penicillin"
};

function sxNorm(s) {
  return String(s == null ? "" : s).normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
}

function sxResolveDrug(db, rawName) {
  const nameN = sxNorm(rawName);
  let med = (db.medications || []).find(m => sxNorm(m.name) === nameN);
  if (!med) med = (db.medications || []).find(m => (m.ingredients || []).some(i => sxNorm(i) === nameN));
  const ings = new Set(med ? med.ingredients.map(sxNorm) : [SX_ALLERGY_ALIASES[nameN] || nameN]);
  return {
    name: String(rawName || ""),
    nameN,
    med: med || null,
    known: !!med,
    ings,
    clsN: med ? sxNorm(med.classType) : "",
    maxMg: med ? Number(med.maxDailyMg) : null
  };
}

function sxRealIngredients(drug) {
  return [...drug.ings].filter(i => !SX_FAMILY_MARKERS.has(i));
}

function sxAllergyMatches(allergyRaw, drug) {
  let a = sxNorm(allergyRaw);
  a = SX_ALLERGY_ALIASES[a] || a;
  if (a.length < 3) return false;
  if (drug.ings.has(a)) return true;
  if (drug.nameN === a || drug.nameN.startsWith(a + " ")) return true;
  if (drug.clsN) {
    if (drug.clsN === a || drug.clsN.replace(/_/g, " ") === a) return true;
    if (drug.clsN.split("_").includes(a)) return true;
  }
  return false;
}

function sxPairFindings(db, a, b) {
  const found = [];
  (db.interactions || []).forEach(inter => {
    const i1 = sxNorm(inter.ing1), i2 = sxNorm(inter.ing2);
    if ((a.ings.has(i1) && b.ings.has(i2)) || (a.ings.has(i2) && b.ings.has(i1))) {
      found.push({ sev: inter.severity === "HIGH" ? "HIGH" : "MEDIUM", reason: inter.reason });
    }
  });
  (db.classInteractions || []).forEach(ci => {
    const c1 = sxNorm(ci.class1), c2 = sxNorm(ci.class2);
    if (a.clsN && b.clsN && ((a.clsN === c1 && b.clsN === c2) || (a.clsN === c2 && b.clsN === c1))) {
      found.push({ sev: ci.severity === "HIGH" ? "HIGH" : "MEDIUM", reason: ci.reason });
    }
  });
  return found;
}

function evaluatePrescriptionSafety(db, patient, items, opts) {
  opts = opts || {};
  const today = opts.today || sxToday();
  const alerts = [];
  let points = 5;
  let floor = 0;

  const push = (type, sev, text, pts) => {
    alerts.push({ type, severity: sev, text });
    points += pts;
    floor = Math.max(floor, sev === "HIGH" ? 70 : 40);
  };

  if (!patient) {
    push("warn", "MEDIUM", "لم يتم العثور على ملف المريض، تعذّر التحقق من الحساسية والعلاجات الحالية.", 0);
  }

  const drugs = (items || []).map(it => Object.assign(sxResolveDrug(db, it.name), { dailyMg: Number(it.dosageMg) || 0 }));
  const active = patient
    ? (patient.treatments || [])
        .filter(tr => sxIsTreatmentActive(tr, today) && !(opts.excludeRxId && tr.rxId === opts.excludeRxId))
        .map(tr => Object.assign(sxResolveDrug(db, tr.drug), { endDate: tr.endDate || "" }))
    : [];

  // 1) الحساسية
  drugs.forEach(d => {
    const seen = new Set();
    ((patient && patient.allergies) || []).forEach(al => {
      if (!sxAllergyMatches(al.substance, d)) return;
      const key = sxNorm(al.substance);
      if (seen.has(key)) return;
      seen.add(key);
      if (al.severity === "HIGH") {
        push("danger", "HIGH", `تعارض حساسية (خطورة عالية): المريض ${patient.name} لديه حساسية تجاه (${al.substance}) والدواء (${d.name}) يحتوي عليها أو ينتمي لنفس العائلة.`, 60);
      } else {
        push("warn", "MEDIUM", `تعارض حساسية (خطورة متوسطة): المريض ${patient.name} لديه حساسية تجاه (${al.substance}) والدواء (${d.name}) مرتبط بها.`, 35);
      }
    });
  });

  // 2) الجرعات وصلاحية الدواء
  drugs.forEach(d => {
    if (!d.known) {
      push("warn", "MEDIUM", `الدواء (${d.name}) غير موجود في الكتالوج، تعذّر فحص تفاعلاته وجرعته.`, 20);
      return;
    }
    if (!(d.dailyMg > 0)) {
      push("warn", "MEDIUM", `الجرعة اليومية للدواء (${d.name}) غير محددة أو غير صالحة.`, 20);
    } else if (d.maxMg && d.dailyMg > 2 * d.maxMg) {
      push("danger", "HIGH", `جرعة زائدة خطيرة: ${d.dailyMg}mg/يوم تتجاوز ضعف الحد المرجعي (${d.maxMg}mg/يوم) للدواء ${d.name}.`, 50);
    } else if (d.maxMg && d.dailyMg > d.maxMg) {
      push("warn", "MEDIUM", `تنبيه جرعة: ${d.dailyMg}mg/يوم تتجاوز الحد المرجعي (${d.maxMg}mg/يوم) للدواء ${d.name}.`, 25);
    }
  });

  // 3) تكرار المادة الفعالة داخل الوصفة + الجرعة التراكمية
  const byIng = {};
  drugs.forEach((d, idx) => sxRealIngredients(d).forEach(ing => { (byIng[ing] = byIng[ing] || []).push(idx); }));
  const dupPairsReported = new Set();
  Object.entries(byIng).forEach(([ing, idxs]) => {
    if (idxs.length < 2) return;
    const key = idxs.join("-");
    if (!dupPairsReported.has(key)) {
      dupPairsReported.add(key);
      push("warn", "MEDIUM", `مادة فعالة مكررة: (${ing}) موجودة في ${idxs.length} أدوية ضمن الوصفة (${idxs.map(i => drugs[i].name).join(" + ")}).`, 20);
    }
    const total = idxs.reduce((s, i) => s + drugs[i].dailyMg, 0);
    const limits = idxs.map(i => drugs[i].maxMg).filter(Boolean);
    const limit = limits.length ? Math.min(...limits) : null;
    if (limit && total > limit) {
      push("warn", "MEDIUM", `تجاوز الجرعة التراكمية للمادة (${ing}): المجموع ${total}mg/يوم يتجاوز الحد المرجعي (${limit}mg/يوم).`, 25);
    }
  });

  // 4) تكرار مادة فعالة مع علاج نشط
  drugs.forEach(d => {
    active.forEach(t => {
      const shared = sxRealIngredients(d).filter(i => t.ings.has(i));
      if (shared.length) {
        push("warn", "MEDIUM", `ازدواجية علاجية: المريض يتناول حالياً (${t.name}) ${t.endDate ? "حتى " + t.endDate : "بشكل مستمر"} وهو يحتوي على نفس المادة (${shared.join("، ")}) الموجودة في (${d.name}).`, 20);
      }
    });
  });

  // 5) التفاعلات (مادة فعالة + عائلة) داخل الوصفة ومع العلاجات النشطة، تنبيه واحد لكل زوج
  const reportPair = (a, b, label) => {
    const f = sxPairFindings(db, a, b);
    if (!f.length) return;
    const sev = f.some(x => x.sev === "HIGH") ? "HIGH" : "MEDIUM";
    const reasons = [...new Set(f.map(x => x.reason))].join(" • ");
    push(sev === "HIGH" ? "danger" : "warn", sev, `${label}: (${a.name}) و (${b.name}) — ${reasons}`, sev === "HIGH" ? 50 : 25);
  };
  for (let i = 0; i < drugs.length; i++) {
    for (let j = i + 1; j < drugs.length; j++) reportPair(drugs[i], drugs[j], "تفاعل دوائي داخل الوصفة");
    active.forEach(t => reportPair(drugs[i], t, "تفاعل مع علاج نشط"));
  }

  const score = Math.min(100, Math.max(points, floor));
  let level = "منخفض (Low Risk)", cls = "risk-low";
  if (score >= 70) { level = "مرتفع (High Risk)"; cls = "risk-high"; }
  else if (score >= 40) { level = "متوسط (Medium Risk)"; cls = "risk-medium"; }

  alerts.sort((x, y) => (y.severity === "HIGH") - (x.severity === "HIGH"));

  if (!alerts.length) {
    alerts.push({ type: "ok", severity: "LOW", text: `لا توجد تعارضات دوائية أو حساسية أو تجاوز جرعات مكتشفة للمريض ${patient.name}.` });
  }

  return { score, level, cls, alerts, blocking: floor >= 70 };
}

function sxDoseHint(med) {
  const n = String((med && med.name) || "");
  if (/mcg/i.test(n)) return "الجرعة بالملغ: 100mcg = 0.1mg";
  if (/\bIU\b/i.test(n)) return "الجرعة بالملغ: 1000 IU من فيتامين D ≈ 0.025mg";
  return "";
}