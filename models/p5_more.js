/* Phase 5 update. All new facts are TO CHECK until a teacher approves them. */
(function(){
"use strict";
if(!window.P5)return;
const REF="General reference. The prescription and unit protocol decide. TO CHECK.";
const ADD={
rx_heparin:[["Loading dose (adult)","1000–2000 IU"],["Infusion","500–1500 IU per hour"],["When to stop","About 30 minutes before the end (some units 30–60)"],["Do not give / caution","Active or recent bleeding, low platelets, heparin allergy, heparin-induced thrombocytopenia (HIT)"],["Report","Bleeding, long bleeding from needle sites, falling platelets"],["Antidote","Protamine sulfate"],["Clotting tests","ACT or aPTT"],["How it works","Boosts antithrombin, which blocks thrombin and factor Xa"],["Source","UK Kidney Association haemodialysis guideline; Shen and Winkelmayer, AJKD 2012"]],
rx_epo:[["Products","Epoetin alfa or beta, darbepoetin alfa, methoxy polyethylene glycol-epoetin beta"],["Route","IV or under the skin"],["How often","Epoetin 1–3 times a week; darbepoetin every 1–2 weeks; the long-acting form about monthly"],["When considered in dialysis","Haemoglobin about 9–10 g/dL or lower"],["Upper limit","Keep haemoglobin below 11.5 g/dL"],["Iron","Check ferritin and TSAT. IV iron is preferred in HD"],["Report","High blood pressure, clotted access, signs of stroke"],["Storage","2–8 °C, do not freeze"],["Source","KDIGO Anemia Guideline 2026; product labels"]],
rx_conc:[["Sodium","135–145 mmol/L"],["Potassium","0–4 mmol/L"],["Calcium","1.25–1.75 mmol/L"],["Bicarbonate","30–40 mmol/L"],["Temperature","About 35.5–37 °C"],["Conductivity","About 13.5–14.5 mS/cm"],["Source","Standard textbook ranges"]],
rx_pd:[["Adult fill volume","Usually 2–2.5 L"],["CAPD","Usually 4 exchanges a day, dwell 4–6 hours, longer overnight"],["Icodextrin","Only one exchange in 24 hours. Some glucose meters read falsely high"],["Storage","Room temperature, as on the bag label"],["Source","ISPD teaching and product labels"]],
rx_saline:[["Fluid","0.9% sodium chloride"],["Bolus for low blood pressure","Often 100–250 mL, only as ordered"],["Source","Standard textbook practice"]],
rx_water:[["Total chlorine","Below 0.1 mg/L"],["Dialysis water","Bacteria below 100 CFU/mL, endotoxin below 0.25 EU/mL"],["Standard dialysis fluid","Bacteria below 100 CFU/mL, endotoxin below 0.5 EU/mL"],["Ultrapure fluid","Bacteria below 0.1 CFU/mL, endotoxin below 0.03 EU/mL"],["Reuse disinfectants","Peracetic acid or formaldehyde; strength and contact time as the maker states"],["Source","ISO 23500-3 and 23500-5"]]};
P5.cards.forEach(c=>{const T=TOP[c.id];if(!T)return;const a=ADD[c.id]||[];c.rows.push(...a);c.ask=[];
 T.tbl=`<p class="cap">${REF}</p><table><tr><th>${esc(c.t)}</th><th>Details</th></tr>${c.rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("")}</table>`;
 T.steps=["Read the card.","Play the 3D explanation.","Try the quiz."];T.notes.pts=[...c.rows.slice(0,4).map(r=>r[0]+": "+r[1]),...a.slice(0,-1).map(r=>r[0]+": "+r[1]),REF]});

/* 3D explanations: nodes [label,x,y,colour]; steps [caption,from,to,colour] */
const R=0xe5484d,B=0x3b82f6,G=0x30a46c,Y=0xf5a524,P=0x8e6cef;
const SC={
rx_heparin:{n:[["Heparin pump",-3,1.5,Y],["Blood line",-1,0,R],["Antithrombin",1,1.5,P],["Thrombin, Xa",1,-1.5,R],["Dialyzer",3,0,B]],s:[["Heparin enters the blood line after the blood pump.",0,1,Y],["Heparin binds antithrombin and makes it much stronger.",1,2,Y],["Antithrombin blocks thrombin and factor Xa, so clots do not form.",2,3,P],["Blood flows through the dialyzer without clotting.",1,4,R]]},
rx_epo:{n:[["Kidney",-3,0,P],["Blood",-1,1.5,R],["Bone marrow",1,0,Y],["Red cells",3,1.5,R],["ESA injection",-1,-1.5,G]],s:[["A healthy kidney senses low oxygen and releases erythropoietin.",0,1,P],["Erythropoietin travels to the bone marrow.",1,2,P],["The marrow makes red cells, using iron.",2,3,R],["In kidney failure too little is made, so an ESA injection replaces it.",4,2,G]]},
rx_conc:{n:[["Treated water",-3,1.5,B],["Concentrates",-3,-1.5,Y],["Mixing",-1,0,P],["Dialyzer",1,0,G],["Blood",3,1.5,R],["Drain",3,-1.5,P]],s:[["Treated water goes to the mixing chamber.",0,2,B],["Acid and bicarbonate concentrates are added.",1,2,Y],["Checked, warmed dialysate flows to the dialyzer.",2,3,G],["Urea and potassium diffuse from blood into dialysate.",4,3,Y],["Used dialysate leaves to the drain.",3,5,Y]]},
rx_pd:{n:[["PD bag",-3,1.5,B],["Abdomen",0,0,Y],["Blood vessels",3,1.5,R],["Drain bag",-3,-1.5,P]],s:[["Fluid fills the peritoneal cavity.",0,1,B],["Wastes diffuse across the peritoneum into the fluid.",2,1,Y],["Glucose draws extra water out of the blood by osmosis.",2,1,B],["The fluid with wastes is drained.",1,3,Y]]},
rx_saline:{n:[["Saline bag",-3,1,B],["Circuit",0,0,R],["Patient",3,0,G]],s:[["Saline primes the circuit and pushes out air.",0,1,B],["If ordered, a bolus supports low blood pressure.",1,2,B],["At the end, saline returns the blood to the patient.",1,2,R]]},
rx_water:{n:[["Tap water",-3,1,B],["Softener",-1.5,-1,Y],["Carbon",0,1,P],["Reverse osmosis",1.5,-1,G],["Machine",3,1,B]],s:[["The softener removes calcium and magnesium.",0,1,B],["Carbon removes chlorine and chloramine.",1,2,B],["Reverse osmosis removes dissolved substances, bacteria and endotoxin.",2,3,B],["Treated water reaches the dialysis machine.",3,4,G]]}};
const css=document.createElement("style");css.textContent='#hw{position:fixed;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:40}#hwBox{position:fixed;inset:0;z-index:99;background:var(--bg-0);display:flex;flex-direction:column;gap:8px;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px))}#hwStage{flex:1;min-height:0}#hwStage canvas{width:100%;height:100%;display:block;touch-action:none}#xplay::before{content:"▶ "}#xplay[data-on]::before{content:"■ "}';document.head.append(css);
const el=(t,p,h)=>{const e=document.createElement(t);Object.assign(e,p);if(h)h.append(e);return e};
function sprite(t){const c=el("canvas",{width:512,height:96}),x=c.getContext("2d");x.fillStyle="#111827";x.fillRect(0,0,512,96);x.fillStyle="#fff";x.font="bold 46px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(t,256,48,500);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(1.5,.28,1);return s}
function play3d(id){const D=SC[id],box=el("div",{id:"hwBox",role:"dialog"},document.body);
 const close=el("button",{className:"ghost glass",textContent:"Close"},box),stage=el("div",{id:"hwStage"},box),cap=el("p",{role:"status"},box),row=el("div",{className:"x-row"},box);
 const prev=el("button",{className:"ghost",textContent:"⏮ Back"},row),pp=el("button",{className:"btn"},row),next=el("button",{className:"ghost",textContent:"Next ⏭"},row);
 let r;try{r=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){cap.textContent=D.s.map(s=>s[0]).join(" ");pp.hidden=prev.hidden=next.hidden=true;close.onclick=()=>box.remove();return}
 stage.append(r.domElement);const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);
 sc.add(new THREE.HemisphereLight(0xffffff,0x444466,1.1));
 const V=D.n.map(([l,x,y,c])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.45,24,16),new THREE.MeshStandardMaterial({color:c}));m.position.set(x,y,0);const s=sprite(l);s.position.set(x,y-.7,.3);sc.add(m,s);return m.position});
 D.n.length&&D.s.forEach(([,a,b])=>sc.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V[a],V[b]]),new THREE.LineBasicMaterial({color:0x888899}))));
 const dots=Array.from({length:7},()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),new THREE.MeshBasicMaterial());sc.add(m);return m});
 const ctl=new THREE.OrbitControls(cam,r.domElement);ctl.enablePan=false;
 let i=0,on=true,t=0,last=0,raf;
 const show=()=>{cap.textContent=`${i+1} of ${D.s.length}: ${D.s[i][0]}`;dots.forEach(d=>d.material.color.set(D.s[i][3]))},label=()=>pp.textContent=on?"⏸ Pause":"▶ Play";
 const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,0,Math.max(7,4.2/(Math.tan(.349)*cam.aspect)));cam.updateProjectionMatrix()};
 const loop=now=>{raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000||0);last=now;if(on){t+=dt;if(t>6&&i<D.s.length-1){i++;t=0;show()}else if(t>6){on=false;label()}}
  const[,a,b]=D.s[i];dots.forEach((d,k)=>d.position.lerpVectors(V[a],V[b],(t*.35+k/7)%1));r.render(sc,cam)};
 const go=n=>{i=Math.max(0,Math.min(D.s.length-1,n));t=0;show()};
 prev.onclick=()=>go(i-1);next.onclick=()=>go(i+1);pp.onclick=()=>{on=!on;if(on&&t>6)go(0);label()};
 addEventListener("resize",fit);
 close.onclick=()=>{cancelAnimationFrame(raf);removeEventListener("resize",fit);ctl.dispose();r.dispose();r.forceContextLoss();box.remove()};
 fit();show();label();raf=requestAnimationFrame(loop)}
const hw=el("button",{id:"hw",className:"btn",textContent:"▶ How it works (3D)",hidden:true},document.body);
const ot=openTopic;openTopic=function(k,...a){const v=ot(k,...a);hw.hidden=!SC[k];hw.onclick=()=>play3d(k);return v};
const sh=show;show=function(id,...a){hw.hidden=true;return sh(id,...a)};

/* written exam: [marks,question,marking points] */
const W=[
[2,"What is heparin used for in haemodialysis?",["Anticoagulant","Prevents clotting in the extracorporeal circuit"]],
[2,"Why do dialysis patients develop anaemia?",["Kidney makes too little erythropoietin","Also iron deficiency and blood loss"]],
[2,"What does the carbon filter remove, and why does it matter?",["Chlorine and chloramine","They cause haemolysis"]],
[2,"What does conductivity show?",["Total electrolyte concentration of dialysate","Whether water and concentrates are mixed correctly"]],
[2,"Name two signs of peritonitis in PD.",["Cloudy drained fluid","Abdominal pain or fever"]],
[5,"Explain how heparin is given during haemodialysis and what to watch for.",["Action through antithrombin","Loading dose then infusion, as prescribed","Stop before the end","Watch for clotting and bleeding","Contraindications and protamine"]],
[5,"Describe the water treatment system for haemodialysis.",["Pre-filtration","Softener: calcium and magnesium","Carbon: chlorine and chloramine","Reverse osmosis: dissolved substances and microbes","Regular chlorine and microbial testing"]],
[5,"How is dialysate prepared and made safe?",["Treated water plus acid and bicarbonate concentrates","Proportioning and mixing","Conductivity check","Temperature check","Bypass to drain if unsafe"]],
[5,"Explain the management of anaemia in a dialysis patient.",["Cause: low erythropoietin","Check haemoglobin, ferritin and TSAT","Iron, IV preferred in HD","ESA therapy","Haemoglobin below 11.5 g/dL; watch blood pressure, access and stroke signs"]],
[10,"Describe peritoneal dialysis: principle, fluids, exchange procedure and complications.",["Peritoneum as membrane","Diffusion of wastes","Osmosis with glucose or icodextrin","Strengths 1.5%, 2.5%, 4.25%","Check bag: strength, volume, expiry, clarity, seals","Aseptic connection","Drain, fill, dwell","Warm with dry heat","Peritonitis and exit site infection","Record drain volume and report problems"]]];
function written(m){const b=$("#xBody");b.onclick=null;const L=W.filter(q=>q[0]===m);
 b.innerHTML=`<div class="chips">${[2,5,10].map(n=>`<button class="chip" data-m="${n}" aria-pressed="${n===m}">${n} marks</button>`).join("")}</div><p class="cap">Practice questions written for this app, not past papers. Mark values are for practice. TO CHECK.</p>${L.map((q,i)=>`<details class="x-card glass" style="display:block;text-align:left;min-height:0"><summary><b>${i+1}. ${q[1]}</b> (${q[0]} marks)</summary><p class="cap">Marking points</p><ol>${q[2].map(p=>`<li>${p}</li>`).join("")}</ol></details>`).join("")}<button class="ghost" data-home>Back to Exam zone</button>`;
 b.querySelectorAll("[data-m]").forEach(c=>c.onclick=()=>written(+c.dataset.m));b.querySelector("[data-home]").onclick=openExam}
const tile=()=>{const g=$("#xBody .x-grid");if(!g||g.querySelector("#wr"))return;const t=el("button",{id:"wr",className:"x-tile glass",innerHTML:"<b>Written exam</b><small>2, 5 and 10 mark questions with marking points</small>"},g);t.onclick=e=>{e.stopPropagation();written(2)}};
new MutationObserver(tile).observe($("#xBody"),{childList:true});
const x=$("#xplay");if(x)new MutationObserver(()=>x.toggleAttribute("data-on",x.textContent!=="Play lesson")).observe(x,{childList:true});
})();
