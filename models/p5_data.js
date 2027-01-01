/* NEPHROTIC Phase 5 data: Module 8 drug and fluid cards.
   Every "rows" and "q" fact is taken from content already in the app.
   "ask" lists what the teacher must supply. Nothing in "ask" has a value here: do not fill it from memory. */
window.P5={cards:[
{id:"rx_heparin",t:"Heparin",ex:"Heparin prevents clotting in the circuit and is given only as prescribed.",
rows:[["What it does","Gives anticoagulation: it helps stop blood clotting in the circuit."],["Equipment","Heparin pump."],["Where it enters","The teaching model shows it entering after the blood pump."],["Priming","If using a heparin pump, prime the heparin line as prescribed, then clamp."],["During HD","Give heparin as prescribed."],["Watch for","Clotting: dark blood and rising pressure. Check the circuit and heparin."]],
ask:["Loading dose","Hourly dose and pump rate","When to stop before the end of the session","When heparin must not be given","Side effects to report","Antidote","Clotting test used in our unit"],
q:[["Heparin is used during HD to:","Prevent clotting","Raise blood pressure","Make red cells"],["Which equipment gives heparin during HD?","Heparin pump","Blood pump","Dialysate heater"],["Dark blood and rising pressure suggest:","Clotting","Air in the water plant","A full drain bag"]]},
{id:"rx_epo",t:"Erythropoietin",ex:"The kidney makes erythropoietin for red cell production; dialysis does not replace it.",
rows:[["What it is","A hormone the kidney makes for red cell production."],["In kidney failure","Dialysis does not make erythropoietin."],["Result","Anaemia still needs treatment on dialysis."]],
ask:["Which product our unit uses","Dose","Route","How often","Storage temperature","Side effects to report","Target haemoglobin","Iron treatment given with it"],
q:[["Erythropoietin is needed for:","Red cell production","Water removal","Urea removal"],["Does dialysis make erythropoietin?","No","Yes, during every session","Only in PD"],["Which problem still needs treatment on dialysis?","Anaemia","A full dialysate can","Air in the line"]]},
{id:"rx_conc",t:"Concentrates and dialysate",ex:"Dialysate is made from treated water and concentrates, then warmed and checked.",
rows:[["Acid concentrate","One of the two concentrates mixed with water to make dialysate."],["Bicarbonate concentrate","The buffer concentrate mixed into dialysate."],["Mixing","Water and concentrates are proportioned in the mixing chamber."],["Checks","Conductivity shows whether the mix is correct. Temperature is also monitored."],["If unsafe","The bypass valve sends unsafe dialysate to drain, away from the dialyzer."]],
ask:["Electrolyte content of our concentrates","Conductivity range","Temperature range","Mixing ratio","How containers are labelled and matched to the machine","Shelf life after opening"],
q:[["Which concentrate is the buffer?","Bicarbonate","Acid","Saline"],["Unsafe dialysate is sent:","To drain","To the patient","To the heparin pump"],["The mix of dialysate is checked by:","Conductivity","Air detector","Venous clamp"]]},
{id:"rx_pd",t:"PD fluids",ex:"Higher glucose strength removes more water.",
rows:[["Glucose 1.5%","Least water removal of the three."],["Glucose 2.5%","More water removal."],["Glucose 4.25%","Most water removal."],["Icodextrin","Large glucose polymer, used for long dwells."],["Label names","Bags may state glucose or dextrose strength (1.36% glucose equals 1.5% dextrose)."],["Before use","Check strength, volume, expiry, clear fluid, no leaks and seals intact."],["Warming","Dry heat to about body temperature. Never a microwave or hot water."],["Report at once","Cloudy drained fluid, abdominal pain or fever."]],
ask:["Fill volume","Dwell times","Number of exchanges","Limits on icodextrin use","Medicines added to bags","Storage conditions"],
q:[["Before use, a PD bag is checked for:","Strength, volume, expiry and clarity","Colour of the box only","Conductivity"],["PD fluid is warmed with:","Dry heat","A microwave","Boiling water"],["Cloudy drained PD fluid is:","Reported at once","Normal","Reused"]]},
{id:"rx_saline",t:"Normal saline in HD",ex:"Never give recirculated saline to the patient, and never use air to return blood.",
rows:[["Priming","Fill the arterial line with saline, then clear air from the circuit."],["Rinse volume","About 1 L for a new dialyzer, 2 L for a reused one."],["Before connecting","Replace recirculated saline with fresh saline."],["Ending HD","Saline is used to return the blood to the patient."],["Low blood pressure","Saline is given as ordered."]],
ask:["Rinse volumes approved by our unit","Saline bolus volume for low blood pressure","Who may give a bolus"],
q:[["Recirculated saline is:","Replaced with fresh saline","Given to the patient","Stored for later"],["Blood is returned at the end of HD using:","Saline","Air","Dialysate"]]},
{id:"rx_water",t:"Treated water and disinfectant",ex:"A reused dialyzer must contain disinfectant in storage and be free of it before use.",
rows:[["Softener","Removes calcium and magnesium."],["Carbon filter","Removes chlorine and chloramine."],["Reverse osmosis","A membrane that removes dissolved substances."],["Storing a reused dialyzer","Fill both sides with disinfectant, check its strength and cap with clean caps."],["Before next use","Two people check identity, confirm disinfectant is present, rinse, then confirm it is gone."],["If the test is positive","Do not continue."]],
ask:["Disinfectant used in our unit","Strength","Contact time","Test strips used","Water quality limits","How often water is tested"],
q:[["Chlorine and chloramine are removed by the:","Carbon filter","Softener","Blood pump"],["Before a reused dialyzer is used, disinfectant must be:","Confirmed present, then rinsed out and confirmed gone","Left inside","Ignored"]]}
]};
