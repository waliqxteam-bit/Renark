# RENARK v9
- Five procedural scenes, 19-part brain, pregnancy and chair topics. Headless tests only.

# RENARK v8
- Single-piece models divided (approximate borders), 57 preview pictures, cache limited to 4 models. Three.js stays r128.

# RENARK v7
- Model cache, smaller textures (1024 px), smoother drawn models with borders, zoom to named part in lessons.
- Tested in a headless browser only. Medical content needs teacher review.

---
# RENARK, Phase 6 (folder version)
- Fixed: HD blood circuit, dialysate circuit and unit room showed "Part group N" instead of real names.
- Added TO_CHECK_for_teacher.txt. No new topics. No files removed.
- Tested in a headless browser, internet off. No real phone or laptop; narration not heard.
- Teacher must review medical content. CC BY-NC models: do not sell. Pyelonephritis stays hidden (licence unconfirmed).

---
# NEPHROTIC after Phase 4 (for review)

## Install
Copy NEPHROTIC.html, the Excel sheet and the ten files in models/ (p4_*.js) into your NEPHROTIC_app folder. Keep your old model files.

## Latest round: realistic Phase 4 models
- AVF needle, IV cannula, suture kit, dressing tray and CRRT: built from your five Blender scripts, run with Blender 5.0 here. Changes: open trays and bowls, CRRT bags moved in front, three blood/effluent lines added.
- Room, glomerulus (4 views), horseshoe, duplex and renal TB: modelled from your reference pictures. Not to scale.
- Reference pictures are not inside the app.
- Source: blender/build_models.py (needs your MeasurmentAnddetails folder beside it). The earlier simple-shape scripts are removed.
- Procedures are still animated diagrams, not realistic hands or equipment.

## Phase 3 fixes
- Long press on Procedures opens the four items, including the existing CAPD exchange.
- Procedure diagram: closed clamps are listed under the diagram; label overlap checked on every step at 390 px.
- Saline T wording changed (TO CHECK). External iliac definitions corrected in app and Excel (TO CHECK).
- Excel rows 43, 46, 49 notes and row 126 column E updated.

## Phase 4
- Notes, steps and three quiz questions for the existing Module 5 to 7 topics.
- Built-in schematic models: CRRT machine, unit room, glomerulus (normal and three diseased), horseshoe, duplex, renal TB, IV cannula, AVF needle, suture kit, dressing tray.
- Tables: CRRT modes, cleaning and maintenance.
- Procedures: IV cannulation, AVF cannulation, dressing and exit site care, suturing and suture removal.
- ALL new medical content is TO CHECK. Procedure steps were written by the developer, not taken from your unit.

## Added after the first Phase 4 build
- HD machine electronics (schematic), Hepatitis B and C table, pause resumes at the current sentence, new schematic parts added to the Excel sheet.
- 10 starter models built in your Blender: folder NEPHROTIC_phase4_models in your Windows user folder (GLB files and a .blend copy). The app still draws its own built-in versions. Upload that folder to have the Blender ones put in. One name clash: the dressing tray's "Tray" is exported as "Tray.001".

## Not done
- Effect videos, texture baking, realistic procedure animation.
- Unknown tubing in the old machine model is still named by position.
- Design documents' effects not checked item by item.

## Licences
- Pyelonephritis is HIDDEN until you confirm its licence (one marked line at the end of NEPHROTIC.html).
- bacteria_bacilli.glb is not used.

## Testing
Headless browser at 390x844 and 1280x800. HIV and heart monitor opened without errors. No real phone or laptop; narration not heard.
