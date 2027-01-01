/* Model answer points for repeated past-paper topics. TO CHECK by a teacher. */
(function(){
const A=[
["adequacy of (h|d)","Kt/V urea and urea reduction ratio (URR)|Usual HD targets: single-pool Kt/V at least 1.2, URR at least 65%|Depends on blood flow, dialysate flow, dialyzer and time|Also check weight, blood pressure, nutrition and symptoms"],
["composition of (the )?(standard )?(hemo|haemo)?dialys(ate|is solution)","Sodium 135–145, potassium 0–4, calcium 1.25–1.75, bicarbonate 30–40 mmol/L|Magnesium, chloride, glucose|Made from treated water with acid and bicarbonate concentrates"],
["disequilibrium","Fast urea removal leaves the brain relatively concentrated, so water moves into it|Headache, nausea, restlessness, seizures|Prevent: short gentle first sessions, low blood flow|Treat: slow or stop dialysis, support, inform the doctor"],
["hypotension","Causes: fast or large ultrafiltration, low dry weight, antihypertensives, eating, heart disease, sepsis|Manage: head down, stop UF, lower blood flow, saline as ordered, oxygen|Prevent: correct dry weight, limit weight gain, cooler dialysate"],
["cramps","Causes: rapid fluid removal, below dry weight, low sodium|Reduce UF, stretch the muscle, saline or glucose as ordered|Prevent by limiting weight gain"],
["peritonitis","Signs: cloudy fluid, abdominal pain, fever|Diagnosis: fluid white cells above 100 per microlitre with over 50% neutrophils, Gram stain and culture|Treatment: intraperitoneal antibiotics as prescribed|Prevent: hand hygiene, aseptic exchange, exit site care"],
["exit.site","Redness, pain, swelling, pus at the catheter exit|Swab for culture; antibiotics as prescribed|Daily cleaning, keep catheter anchored and dry"],
["recirculation","Dialysed blood returns into the arterial needle|Causes: stenosis, needles too close or reversed|Test: urea or saline dilution method|Manage: correct needle position, check the access"],
["cannulation","Rope ladder: rotate sites along the vein|Buttonhole: same track and angle|Area: avoid repeated punctures in one patch|Aseptic technique; check thrill and bruit first"],
["vascular access","AV fistula (preferred), AV graft, central venous catheter|Complications: thrombosis, stenosis, infection, steal, aneurysm, bleeding"],
["reus|reprocess","Rinse, clean, test fibre bundle volume (at least 80% of original), test leaks, fill with disinfectant, label, store|Before use: check identity, disinfectant present, rinse, confirm absent|Disadvantages: infection, reactions, lower performance"],
["water (treatment|purif)|reverse osmosis","Pre-filter, softener (calcium, magnesium), carbon (chlorine, chloramine), reverse osmosis, ultrafilter|Test chlorine before each shift, hardness, bacteria and endotoxin"],
["anticoagula","Unfractionated heparin: loading dose then infusion|Low molecular weight heparin|Heparin-free with saline flushes; regional citrate|Watch for clotting and bleeding"],
["clotting","Factors: low blood flow, high UF, access problems, blood transfusion in the line, too little anticoagulant|Signs: dark blood, shadows or streaks in dialyzer, foam in drip chamber, rising venous pressure"],
["erythropoie|\\bESA","Hormone made mainly by the kidney; drives red cell production in marrow|In CKD: epoetin or darbepoetin, IV or under the skin, with iron|Keep Hb below 11.5 g/dL on treatment|Risks: hypertension, thrombosis, stroke"],
["an(a)?emia","Causes: low erythropoietin, iron deficiency, blood loss, inflammation, short red cell life|Check Hb, ferritin, TSAT|Treat: iron (IV in HD), ESA, correct other causes; transfuse only if needed"],
["\\biron\\b","IV iron sucrose, ferric carboxymaltose, iron dextran, ferric gluconate|Oral iron salts|Adverse: reactions including anaphylaxis, hypotension, overload, infection risk"],
["hyperkal","High blood potassium: missed dialysis, diet, drugs, acidosis, kidney failure|ECG: tall peaked T, wide QRS|Calcium gluconate protects the heart; insulin with glucose, salbutamol shift potassium; binders; dialysis"],
["nephrotic","Protein above 3.5 g a day, low albumin, oedema, high lipids|Causes: minimal change, FSGS, membranous, diabetes, lupus|Treat: cause, ACE inhibitor or ARB, diuretics, salt limit, statin, clot and infection care"],
["nephritic","Haematuria, red cell casts, hypertension, oliguria, mild oedema, some proteinuria|Causes: post-streptococcal, IgA, lupus|Treat blood pressure, fluid and cause"],
["acute (kidney|renal) (injury|failure)","Sudden fall in kidney function over hours to days (creatinine rise, low urine)|Pre-renal, intrinsic, post-renal|KDIGO stages 1–3|Manage cause, fluids, potassium, acid; dialysis if refractory"],
["chronic kidney disease.*(stage|defin|classif)|stages of (chronic|ckd)","Kidney damage or GFR below 60 for over 3 months|G1 90 or more, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 below 15"],
["glomerular filtration|GFR","Volume filtered by glomeruli each minute; about 90–120 mL/min/1.73 m2|Estimate: CKD-EPI, MDRD; Cockcroft-Gault gives creatinine clearance"],
["urinary tract infection","Common organisms: E. coli, Klebsiella, Proteus, Enterococcus|Risk: female, obstruction, catheter, diabetes, pregnancy|Midstream urine culture|Fluids and antibiotics by culture"],
["nephron","Glomerulus and Bowman capsule, proximal tubule, loop of Henle, distal tubule, collecting duct|Draw and label each part|Filtration, reabsorption, secretion"],
["calculi|calculus|lithiasis|stones?\\b","Calcium oxalate or phosphate, uric acid, struvite, cystine|Pain, haematuria, infection|Fluids, diet by stone type, pain relief, urology removal"],
["hepatitis b","Spread by blood and body fluids|Vaccinate, check antibody level|Dedicated machine and area for HBsAg positive patients, standard precautions"],
["universal precaution|hand (hygiene|wash)","Treat all blood as infectious|Hand hygiene at the five moments|Gloves, mask, eye and apron protection|Safe sharps and waste disposal"],
["(biomedical|hospital) waste","Segregate at source (India colour code): yellow infectious and anatomical, red contaminated plastics, white sharps, blue glass and implants|Label, transport, treat and record"],
["diuretic","Loop (furosemide), thiazide, potassium sparing (spironolactone), osmotic|Adverse: low or high potassium, low sodium, dehydration, gout|Furosemide can harm hearing at high dose"],
["CRRT|continuous (renal|hemo|haemo)","Slow continuous therapy for unstable ICU patients|SCUF, CVVH, CVVHD, CVVHDF|Indications: AKI with instability, fluid overload|Needs anticoagulation and close monitoring"],
["plasmapheresis","Removes plasma with harmful antibodies and replaces it with albumin or plasma|Uses: Guillain-Barré, myasthenia, TTP, anti-GBM disease|Risks: low calcium, hypotension, bleeding, reactions"],
["dry weight","Lowest weight tolerated after dialysis without symptoms of fluid excess or lack|Assess: blood pressure, oedema, breathing, cramps; bioimpedance"],
["protamine","Antidote to heparin|Slow IV|Adverse: hypotension, slow pulse, allergy; fish allergy caution"],
["diabetic nephropathy","Albuminuria, hypertension, falling GFR|Stages: hyperfiltration, silent, microalbuminuria, overt, kidney failure|Control sugar and blood pressure; ACE inhibitor or ARB; SGLT2 inhibitor"]];
let n=0,all=0;
Object.values(window.PAPERS||{}).forEach(L=>L.forEach(q=>{all++;const h=A.filter(a=>new RegExp(a[0],"i").test(q[1])).slice(0,2);if(h.length){q[3]=h.flatMap(a=>a[1].split("|"));n++}}));
window.PANS={answered:n,total:all};
})();
