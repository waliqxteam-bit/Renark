/* Drugs and fluids: blue hologram body, route journeys, floating inside view. Teaching schematic, not to scale. TO CHECK with your teacher. */
(function(){
const ARM=[1.19,0,0],HEART=[.1,1.55,.1],MAC=[2.1,-.2,0],HIP=[.42,-.8,-.1],BELLY=[0,0,.1],BAG=[-1.9,1.2,0],PEN=[2,1.5,.2];
/* [narration, from, to, inside scene] */
const R={
rx_heparin:[
["Route: heparin is not swallowed. The heparin pump puts it into the blood line, after the blood pump.",PEN,MAC,"inject"],
["Without it, blood touching the tubing and dialyzer starts the clotting cascade. Thrombin turns fibrinogen into fibrin, and a clot traps red cells.",ARM,MAC,"clot"],
["Heparin binds antithrombin and makes it work much faster. The pair block thrombin and factor X a.",MAC,MAC,"block"],
["Blood stays fluid through the dialyzer and returns to the arm. Heparin does not dissolve a clot already formed. Watch for bleeding.",MAC,ARM,"flow"],
["The body then clears heparin, mainly by binding to cells lining the vessels and through the kidneys.",ARM,HEART,"flow"]],
rx_epo:[
["Route: erythropoietin is injected under the skin, or into the venous line. It is not swallowed, because digestion would destroy this protein.",PEN,ARM,"skin"],
["From under the skin it is absorbed slowly into the circulation and carried through the heart.",ARM,HEART,"flow"],
["In the red bone marrow, such as the pelvis, it binds receptors on young red cell precursors and keeps them alive to mature.",HEART,HIP,"marrow"],
["Reticulocytes rise within days and haemoglobin rises over weeks. Iron is needed, and blood pressure is monitored.",HIP,HEART,"release"]],
rx_conc:[
["Route: concentrates are not given to the patient directly. The machine mixes them with treated water to make dialysate.",BAG,MAC,"mix"],
["Blood leaves the arm and flows inside the dialyzer fibres. Dialysate flows outside them, in the opposite direction.",ARM,MAC,"mem"],
["By diffusion, urea, creatinine and potassium cross into the dialysate, while bicarbonate moves into the blood. Blood cells and albumin stay.",ARM,MAC,"mem"],
["Cleaned blood returns to the body. Used dialysate goes to drain.",MAC,ARM,"flow"]],
rx_pd:[
["Route: peritoneal dialysis fluid runs from the bag through a catheter into the abdomen.",BAG,BELLY,"fill"],
["The peritoneum, with its small blood vessels, acts as the membrane. Urea and other wastes diffuse into the fluid.",HEART,BELLY,"pd"],
["Glucose draws water out of the blood by osmosis. Some glucose is absorbed, so the pull weakens during the dwell.",HEART,BELLY,"pd"],
["After the dwell, the used fluid with wastes and extra water is drained out.",BELLY,BAG,"drain"]],
rx_saline:[
["Route: normal saline goes through the blood line. It primes and rinses the circuit before connection.",PEN,MAC,"prime"],
["If blood pressure falls, saline is given as ordered and enters the vein.",MAC,ARM,"flow"],
["It adds volume to the circulation and helps blood return to the heart.",ARM,HEART,"volume"],
["Saline does not stay only in the vessels. Much of it moves into the tissue spaces, so it counts towards fluid gain.",HEART,BELLY,"shift"]],
rx_water:[
["Route: water passes through a softener, a carbon filter and reverse osmosis. It is never injected.",BAG,MAC,"filter"],
["The treated water becomes dialysate, and meets the blood only across the dialyzer membrane.",BAG,MAC,"mem"],
["Disinfectant cleans the equipment. It must be rinsed out and tested as gone. It must never reach the patient.",MAC,MAC,"filter"]]};
const load=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
/* vessel paths, measured to stay inside the body surface */
const VARM=[[1.3,-.5,.17],ARM,[1.08,.7,-.1],[.95,1.5,-.05],[.55,1.9,0],HEART];
const CAVA=[HEART,[.13,.9,-.05],[.13,0,-.12],[.13,-.7,-.12]],AORTA=[HEART,[-.02,1.9,-.05],[-.1,1.4,-.2],[-.08,0,-.2],[-.08,-.7,-.16]];
function route(a,b){const R=x=>[...x].reverse();
 if(a===b)return[a,[a[0]+.02,a[1]+.25,a[2]],b];
 if(a===ARM&&b===HEART)return VARM.slice(1);if(a===HEART&&b===ARM)return R(VARM.slice(1));
 if(a===HEART&&b===HIP)return[...AORTA,HIP];if(a===HIP&&b===HEART)return[HIP,...R(CAVA)];
 if(a===HEART&&b===BELLY)return[...AORTA.slice(0,4),BELLY];
 return[a,[(a[0]+b[0])/2,(a[1]+b[1])/2,.5],b]}
window.openBody=key=>{
const D=R[key];if(!D)return;
const T=THREE,syn=window.speechSynthesis;
const ui=document.createElement("div");ui.style.cssText="position:fixed;inset:0;z-index:100;background:radial-gradient(#0a1c3d,#01040c);color:#dff4ff;font:15px/1.45 sans-serif;user-select:none;-webkit-user-select:none";
ui.innerHTML=`<style>#hb button{background:#0b2a55;color:#dff4ff;border:1px solid #38bdf8;border-radius:999px;padding:8px 12px;margin:2px}</style><div id="hb" style="position:absolute;inset:0;overflow:hidden"><div id="hs" style="position:absolute;inset:0;touch-action:none"></div><div style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 4px);left:4px;right:4px;text-align:right"><button data-a="reset">Reset</button><button data-a="turn">Move body</button><button data-a="view">Inside view</button><button data-a="x">Close</button></div><div id="win" style="position:absolute;width:min(92%,520px);touch-action:none;border:1px solid #38bdf8;border-radius:14px;overflow:hidden;background:#021026ee;box-shadow:0 0 24px #0ea5e988;z-index:2;cursor:move"><canvas width="600" height="380" style="display:block;width:100%"></canvas></div><div style="position:absolute;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);background:#04122aee;border:1px solid #38bdf8;border-radius:16px;padding:10px;z-index:3"><div id="hi" style="max-height:22vh;overflow:auto"></div><button data-a="prev">Back</button><button data-a="play">Play</button><button data-a="next">Next</button></div></div>`;
document.body.append(ui);
const q=s=>ui.querySelector(s),stage=q("#hs"),info=q("#hi"),win=q("#win"),cv=win.firstChild,g=cv.getContext("2d");
let r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){}
/* narration: one queue, one token; a short pause after cancel() because some browsers drop an immediate speak() */
let run=0,cur=0,playing=false,keep=null;
const wait=ms=>new Promise(o=>setTimeout(o,ms));
const stop=()=>{run++;playing=false;syn&&syn.cancel();q("[data-a=play]").textContent="Play"};
const sentence=(t,me)=>new Promise(done=>{let over=false,quiet=0;const end=()=>{if(!over){over=true;clearInterval(iv);done()}};
 const t0=Date.now(),est=1200+t.split(" ").length*430;
 const iv=setInterval(()=>{if(me!==run)return end();if(!syn){if(Date.now()-t0>est)end();return}quiet=syn.speaking||syn.pending?0:quiet+1;if(quiet>6&&Date.now()-t0>est||Date.now()-t0>est*3)end()},250);
 if(syn){const u=keep=new SpeechSynthesisUtterance(t),vs=syn.getVoices(),v=vs.find(v=>/en[-_]IN/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;u.lang=v?v.lang:"en-IN";u.rate=.92;u.onend=()=>setTimeout(end,250);u.onerror=()=>{};syn.resume();syn.speak(u)}});
let fly=null,curve,cam,ctl,scene,draw;
const WHAT={rx_heparin:"heparin",rx_epo:"erythropoietin (EPO)",rx_conc:"dialysate and blood",rx_pd:"PD fluid and wastes",rx_saline:"saline"}[key]||"the drug or fluid";
const place_=p=>p===ARM?"Arm (fistula)":p===HEART?"Heart":p===HIP?"Bone marrow (hip)":p===BELLY?"Abdomen":p===MAC?"Dialysis machine":p===PEN?({rx_epo:"Injection",rx_saline:"Saline bag"}[key]||"Heparin pump"):key==="rx_pd"?"PD bag":"Water and concentrate";
const V=a=>new T.Vector3(...a);
const show=n=>{cur=n;const[t,a,b,s]=D[n];scene=s;info.style.whiteSpace="pre-line";info.textContent=(a===b?"No travel in this step. It happens at the "+place_(a).toLowerCase()+".":"Yellow line: path of "+WHAT+". "+place_(a)+" → "+place_(b)+".")+"\n"+(n+1)+" of "+D.length+". "+t;info.scrollTop=0;
 if(r){curve=new T.CatmullRomCurve3(route(a,b).map(V),false,"centripetal");const c=new T.Vector3((a[0]+b[0])/2,-.3,0),d=Math.max(15,(Math.abs(a[0]-b[0])+1.6)/(.69*cam.aspect),(Math.abs(a[1]-b[1])+4)/.69);fly={c,p:new T.Vector3(c.x,c.y,d)};draw(a,b)}};
const play=async from=>{stop();const me=run;playing=true;q("[data-a=play]").textContent="Pause";show(from);await wait(150);
 for(let n=from;n<D.length&&me===run;n++){show(n);for(const s of D[n][0].match(/[^.!?]+[.!?]*/g)){if(me!==run)return;await sentence(s.trim(),me)}}
 if(me===run)stop()};
/* floating screen: one finger drags it anywhere, two fingers resize */
let x=8,y=56,k=1;const P=new Map;
const place=()=>{const W=ui.clientWidth,H=ui.clientHeight,w=win.offsetWidth*k,h=win.offsetHeight*k;x=Math.min(W-60,Math.max(60-w,x));y=Math.min(H-60,Math.max(0,y));win.style.left="0";win.style.top="0";win.style.transformOrigin="0 0";win.style.transform=`translate(${x}px,${y}px) scale(${k})`};
win.onpointerdown=e=>{win.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY])};
win.onpointermove=e=>{if(!P.has(e.pointerId))return;const mid=()=>{const a=[...P.values()];return[a.reduce((s,p)=>s+p[0],0)/a.length,a.reduce((s,p)=>s+p[1],0)/a.length,a.length>1?Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]):0]};
 const o=mid();P.set(e.pointerId,[e.clientX,e.clientY]);const n=mid(),z=o[2]?Math.min(4,Math.max(.4,k*n[2]/o[2]))/k:1;x=n[0]-(o[0]-x)*z;y=n[1]-(o[1]-y)*z;k*=z;place()};
win.onpointerup=win.onpointercancel=e=>P.delete(e.pointerId);
win.onwheel=e=>{e.preventDefault();const z=Math.min(4,Math.max(.4,k*(e.deltaY<0?1.1:.9)))/k;x=e.clientX-(e.clientX-x)*z;y=e.clientY-(e.clientY-y)*z;k*=z;place()};
let raf,ro,down;
stage.addEventListener("pointerdown",e=>down=e.isPrimary?[e.clientX,e.clientY]:null,true);
stage.addEventListener("pointerup",e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;win.style.display="";x=e.clientX-win.offsetWidth*k/2;y=e.clientY-30;place()},true);
q("#hb").addEventListener("click",e=>{const a=e.target.dataset.a;
 if(a==="x"){stop();cancelAnimationFrame(raf);ro&&ro.disconnect();ctl&&ctl.dispose();r&&r.dispose();ui.remove()}
 if(a==="play")playing?stop():play(info.textContent&&cur<D.length-1?cur:0);
 if(a==="next")play(Math.min(D.length-1,cur+1));if(a==="prev")play(Math.max(0,cur-1));
 if(a==="view"){const off=win.style.display==="none";win.style.display=off?"":"none";if(off){x=8;y=56;k=1;place()}}
 if(a==="reset"){stop();win.style.display="";x=8;y=56;k=1;place();if(ctl){ctl.touches.ONE=T.TOUCH.ROTATE;ctl.mouseButtons.LEFT=T.MOUSE.ROTATE;q("[data-a=turn]").textContent="Move body";fly=null;ctl.enableDamping=false;ctl.update();ctl.enableDamping=true}show(0)}
 if(a==="turn"&&ctl){const turn=ctl.touches.ONE!==T.TOUCH.ROTATE;ctl.touches.ONE=turn?T.TOUCH.ROTATE:T.TOUCH.PAN;ctl.mouseButtons.LEFT=turn?T.MOUSE.ROTATE:T.MOUSE.PAN;e.target.textContent=turn?"Move body":"Turn body"}});
/* inside view */
const txt=(s,a,b,c="#dff4ff")=>{g.fillStyle=c;g.font="20px sans-serif";g.fillText(s,a,b)};
const dot=(a,b,rad,c)=>{g.shadowColor=c;g.shadowBlur=12;g.fillStyle=c;g.beginPath();g.arc(a,b,rad,0,7);g.fill();g.shadowBlur=0};
const line=(a,b,c,d,col="#38bdf8",w=2)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const swarm=(t,n,x0,y0,w,h,vx,vy,rad,col)=>{for(let i=0;i<n;i++){const m=(v,s)=>((v%s)+s)%s;dot(x0+m(i*97+t*vx,w),y0+m(i*53+t*vy,h),rad,col)}};
const cells=(t,y0,h,n=9,v=40)=>{for(let i=0;i<n;i++){const a=(i*83+t*v)%640-20,b=y0+(i*41)%h;g.strokeStyle="#7dd3fc";g.lineWidth=5;g.shadowColor="#38bdf8";g.shadowBlur=10;g.beginPath();g.ellipse(a,b,15,9+4*Math.sin(t+i),i,0,7);g.stroke();g.shadowBlur=0}};
const vessel=(a,b)=>{g.fillStyle="#0a2c5e88";g.fillRect(0,a,600,b-a);line(0,a,600,a,"#7dd3fc",4);line(0,b,600,b,"#7dd3fc",4)};
const DRUG="#fde047",BAD="#fb7185",GOOD="#4ade80";
function inside(t){g.clearRect(0,0,600,380);const s=scene;
 for(let a=0;a<380;a+=8)line(0,a,600,a,"#38bdf810",1);
 if(s==="inject"||s==="prime"){vessel(190,300);cells(t,215,60);const c=s==="inject"?DRUG:"#bae6fd";line(300,30,300,190,"#7dd3fc",14);swarm(t,6,294,40,12,150,0,70,5,c);swarm(t,14,300,200,280,90,55,0,5,c);txt(s==="inject"?"Heparin enters the blood line":"Saline fills the line, air is pushed out",16,345)}
 else if(s==="skin"){[["Skin",40,100],["Fat under the skin",100,240],["Blood capillary",260,330]].forEach(([n,a,b])=>{line(0,a,600,a);txt(n,12,a+24)});line(120,20,300,170,"#e0f2fe",7);swarm(t,14,270,170,110,90,8,22,6,DRUG);vessel(270,330);cells(t,285,30,7);swarm(t,8,0,285,600,30,45,0,5,DRUG);txt("Slow absorption into blood",16,362)}
 else if(s==="clot"){vessel(70,310);for(let i=0;i<16;i++)line(200+i*13,75,400-i*11,305,"#e0f2fe",2);cells(t,110,160,8,0);swarm(t,8,0,90,600,200,30,0,9,BAD);txt("Red: thrombin. White strands: fibrin",16,345)}
 else if(s==="block"){vessel(70,310);cells(t,100,180,6);for(let i=0;i<5;i++){const a=(i*130+t*30)%640-20,b=110+(i*67)%170;dot(a,b,16,BAD);dot(a-17,b,12,"#38bdf8");dot(a-30,b,7,DRUG)}txt("Yellow heparin + blue antithrombin",16,345);txt("lock red thrombin and factor Xa",16,370)}
 else if(s==="marrow"){g.strokeStyle="#7dd3fc";g.lineWidth=14;g.strokeRect(20,40,560,280);for(let i=0;i<6;i++){const a=90+i*85,b=140+(i%2)*90;dot(a,b,28+3*Math.sin(t*2+i),"#1d4ed8");dot(a,b,10,"#bfdbfe");dot(a+24,b-18,7,DRUG)}swarm(t,8,30,60,540,250,20,35,5,DRUG);txt("Precursor cells with EPO bound",40,360)}
 else if(s==="release"){vessel(190,320);for(let i=0;i<10;i++){const a=40+i*56,p=(t*.25+i*.17)%1;dot(a,60+p*170,11,"#60a5fa")}cells(t,215,80,22);txt("New red cells leave the marrow",16,360)}
 else if(s==="mem"){vessel(60,180);cells(t,85,70);for(let a=0;a<600;a+=30)line(a,190,a+16,190,"#e0f2fe",6);swarm(t,14,0,90,600,180,30,38,6,DRUG);swarm(t,10,0,90,600,180,-30,-34,5,GOOD);swarm(t,8,0,230,600,100,-60,0,3,"#38bdf8");txt("Blood  →",16,45);txt("←  Dialysate",16,365);txt("Yellow waste out, green bicarbonate in",210,45)}
 else if(s==="pd"||s==="fill"||s==="drain"){vessel(50,130);cells(t,70,45);for(let a=0;a<600;a+=34)line(a,148,a+18,148,"#e0f2fe",6);const lv=s==="fill"?(t*25)%170:s==="drain"?170-(t*25)%170:170;const top=340-lv,q=g.createLinearGradient(0,top,0,340);q.addColorStop(0,"#7dd3fccc");q.addColorStop(1,"#0369a166");g.fillStyle=q;g.beginPath();g.moveTo(0,340);for(let a=0;a<=600;a+=12)g.lineTo(a,top+4*Math.sin(a/38+t*3));g.lineTo(600,340);g.fill();
  if(s!=="pd"){const out=s==="drain",pipe=()=>{g.beginPath();g.moveTo(600,150);g.bezierCurveTo(500,150,470,200,465,318)};g.lineCap="round";g.strokeStyle="#e0f2fe55";g.lineWidth=18;pipe();g.stroke();g.strokeStyle="#38bdf8";g.lineWidth=9;g.setLineDash([22,10]);g.lineDashOffset=(out?1:-1)*t*70;pipe();g.stroke();g.setLineDash([]);
   for(let i=0;i<10;i++){const k=(t*.7+i/10)%1,d=out?1-k:k;dot(465+(i%5-2)*26*d,318+Math.sin(i*2)*14*d,4*(1-d)+1.5,"#bae6fd")}}if(s==="pd"){swarm(t,12,0,90,600,240,6,40,6,DRUG);swarm(t,10,0,90,600,240,-5,-28,4,"#bae6fd")}txt("Capillaries",16,35);txt(s==="pd"?"Yellow waste and pale water move into the fluid":s==="fill"?"Fluid filling the abdomen":"Used fluid draining",16,366)}
 else if(s==="mix"){[["Water",40,"#38bdf8"],["Acid",230,DRUG],["Bicarbonate",420,GOOD]].forEach(([n,a,c])=>{g.strokeStyle=c;g.lineWidth=3;g.strokeRect(a,40,130,90);txt(n,a+12,92,c);for(let i=0;i<4;i++){const p=(t*.5+i/4)%1;dot(a+65+(300-a-65)*p,135+125*p,6,c)}});vessel(265,330);swarm(t,20,0,275,600,45,50,0,5,"#a5f3fc");txt("Mixed dialysate, checked by conductivity",16,362)}
 else if(s==="filter"){["Softener","Carbon","Reverse osmosis"].forEach((n,i)=>{const a=130+i*160;line(a,60,a,300,"#7dd3fc",8);txt(n,a-60,335)});swarm(t,26,0,70,600,220,45,0,4,"#7dd3fc");swarm(t,8,0,70,125,220,30,0,7,DRUG);swarm(t,6,0,80,285,200,35,0,6,BAD);swarm(t,6,0,90,445,190,25,0,5,GOOD);txt("Each stage holds back impurities",16,370)}
 else if(s==="shift"){vessel(130,230);cells(t,150,60);swarm(t,12,0,140,600,80,40,0,5,"#bae6fd");swarm(t,14,0,40,600,85,4,-18,5,"#bae6fd");swarm(t,14,0,238,600,100,4,18,5,"#bae6fd");txt("Saline spreading into tissue spaces",16,365)}
 else{const v=s==="volume";vessel(v?90-8*Math.sin(t):110,v?290+8*Math.sin(t):270);cells(t,135,110,11);swarm(t,14,0,125,600,135,55,0,5,v||key==="rx_saline"?"#bae6fd":key==="rx_epo"||key==="rx_heparin"?DRUG:GOOD);txt(v?"Circulating volume rises":"Travelling in the blood",16,350)}
 txt("Inside view · not to scale",330,22,"#7dd3fc")}
place();
if(!r){const loop=t=>{inside(t/1000);raf=requestAnimationFrame(loop)};show(0);play(0);raf=requestAnimationFrame(loop);return}
r.setPixelRatio(Math.min(devicePixelRatio,1.75));stage.append(r.domElement);
const sc=new T.Scene();cam=new T.PerspectiveCamera(38,1,.05,200);ctl=new T.OrbitControls(cam,r.domElement);
Object.assign(ctl,{enablePan:true,screenSpacePanning:true,enableDamping:true,minDistance:1,maxDistance:40});
ctl.touches={ONE:T.TOUCH.ROTATE,TWO:T.TOUCH.DOLLY_PAN};ctl.mouseButtons.LEFT=T.MOUSE.ROTATE;ctl.addEventListener("start",()=>fly=null);
const holo=a=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},a:{value:a}},
vertexShader:"varying vec3 n,v;varying float y;void main(){vec4 w=modelMatrix*vec4(position,1.);y=w.y;vec4 m=viewMatrix*w;v=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}",
fragmentShader:"uniform float t,a;varying vec3 n,v;varying float y;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.5);float s=.8+.2*sin(y*40.-t*3.);gl_FragColor=vec4(.12+f*.3,.6+f*.3,1.,(.012+f*.55)*s*a);}"});
const skin=holo(.8),bone=holo(.4),nerve=holo(.7);
const add=(geo,m,p,par=sc)=>{const o=new T.Mesh(geo,m);o.position.set(...p);par.add(o);return o};
sc.add(new T.HemisphereLight(0xcfe8ff,0x101830,.9));const sun=new T.DirectionalLight(0xffffff,.8);sun.position.set(3,4,6);sc.add(sun);
const tc=document.createElement("canvas");tc.width=tc.height=64;const tg=tc.getContext("2d");for(let i=0;i<500;i++){const c=150+Math.random()*105|0;tg.fillStyle=`rgb(${c},${c},${c})`;tg.fillRect(Math.random()*64,Math.random()*64,7,2)}
const bump=new T.CanvasTexture(tc);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(8,2);
const wallM=col=>new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.25,roughness:.35,metalness:.1,bumpMap:bump,bumpScale:.006});
const RED=wallM(0xc8323c),BLUE=wallM(0x2f62d8),LINE=new T.MeshStandardMaterial({color:0xdbeafe,transparent:true,opacity:.45,roughness:.15});
/* tapered vessel: wide at the first point, narrow at the last */
const vas=(pts,r0,r1,m)=>{const c=new T.CatmullRomCurve3(pts.map(V),false,"centripetal"),N=48,S=10,geo=new T.TubeGeometry(c,N,1,S),P=geo.attributes.position,v=new T.Vector3;
 for(let i=0;i<=N;i++){const o=c.getPointAt(i/N),rad=r0+(r1-r0)*i/N;for(let j=0;j<=S;j++){const n=i*(S+1)+j;v.fromBufferAttribute(P,n).sub(o).multiplyScalar(rad).add(o);P.setXYZ(n,v.x,v.y,v.z)}}
 return add(geo,m,[0,0,0])};
/* small branches: arterioles and venules */
const twigs=(p,m,dx,dy)=>[-1,0,1].forEach(i=>vas([p,[p[0]+dx*.5,p[1]+dy*.5+i*.04,p[2]+i*.03],[p[0]+dx,p[1]+dy+i*.1,p[2]+i*.05]],.012,.004,m));
vas(AORTA,.075,.05,RED);vas(CAVA,.085,.06,BLUE);
[-1,1].forEach(d=>{
 const leg=[[d*.1,-.7,-.14],[d*.38,-1.2,-.05],[d*.45,-2,-.1],[d*.43,-3,-.22],[d*.42,-3.9,-.25]];
 vas(leg,.05,.016,RED);vas(leg.map(q=>[q[0]+d*.07,q[1],q[2]-.03]),.055,.018,BLUE);
 const art=[[0,1.85,-.05],[d*.55,1.9,-.05],[d*.95,1.45,-.1],[d*1.1,.7,-.14],[d*1.17,0,-.04],[d*1.3,-.55,.14]];
 vas(art,.038,.012,RED);vas(d>0?[...VARM].reverse():VARM.map(q=>[-q[0],q[1],q[2]]),.048,.016,BLUE);
 vas([[0,1.9,-.02],[d*.14,2.4,0],[d*.17,3,0]],.032,.014,RED);vas([[d*.1,1.8,.04],[d*.22,2.4,.05],[d*.24,3,.02]],.04,.016,BLUE);
 /* bean-shaped kidneys, hilum towards the spine */
 const kg=new T.SphereGeometry(1,32,24),P=kg.attributes.position;for(let i=0;i<P.count;i++){const X=P.getX(i),Y=P.getY(i);P.setX(i,(X-d*.35*Y*Y+(X*d<0?d*.45*Math.exp(-Y*Y*8):0))*.15);P.setY(i,Y*.27);P.setZ(i,P.getZ(i)*.11)}kg.computeVertexNormals();
 add(kg,new T.MeshStandardMaterial({color:0x9a4a46,emissive:0x3a1412,roughness:.5,transparent:true,opacity:.85,bumpMap:bump,bumpScale:.008}),[d*.36,.55,-.25]);
 vas([[-.08,.62,-.2],[d*.14,.58,-.23],[d*.26,.55,-.25]],.032,.02,RED);vas([[.13,.52,-.12],[d*.18,.5,-.2],[d*.26,.5,-.25]],.04,.025,BLUE);
 twigs([d*.42,-3.9,-.25],RED,d*.04,-.25);twigs([d*1.3,-.55,.14],RED,d*.04,-.3);twigs([d*.49,-3.9,-.28],BLUE,-d*.04,-.25);
});
add(new T.SphereGeometry(.2,24,18),wallM(0x9f2436),HEART).scale.set(1,1.2,.8);
add(new T.BoxGeometry(.7,1.2,.4),holo(1.4),MAC);
/* dialysis tubing: deliberately outside the body, running to the machine */
vas([ARM,[1.6,.35,.35],[2.1,.3,0]],.022,.022,LINE);vas([[1.19,-.15,.05],[1.65,-.45,.35],[2.1,-.5,0]],.022,.022,LINE);
/* route: thin yellow line, moving arrowheads that show direction, and named start and end */
const Y=()=>new T.MeshBasicMaterial({color:0xfde047,depthTest:false,transparent:true});
const path=new T.Group;sc.add(path);
const arrows=[0,1,2,3,4].map(()=>add(new T.ConeGeometry(.075,.2,12),Y(),[0,0,0],path));
const drop=add(new T.SphereGeometry(.1,14,12),Y(),[0,0,0],path);
const tag=()=>{const c=document.createElement("canvas");c.width=512;c.height=80;const x=new T.CanvasTexture(c),s=new T.Sprite(new T.SpriteMaterial({map:x,depthTest:false,sizeAttenuation:false,transparent:true}));s.scale.set(.25,.039,1);s.renderOrder=9;path.add(s);
 s.say=(t,p,dy)=>{const g=c.getContext("2d");g.clearRect(0,0,512,80);g.font="600 40px sans-serif";g.textAlign="center";const w=Math.min(500,g.measureText(t).width+32);g.fillStyle="#020a1ce6";g.fillRect(256-w/2,8,w,64);g.fillStyle="#fde047";g.fillText(t,256,54,480);x.needsUpdate=true;s.position.set(p[0],p[1]+dy,p[2])};return s};
const from=tag(),to=tag();let tube;
draw=(a,b)=>{const same=a===b;if(tube){path.remove(tube);tube.geometry.dispose()}
 tube=add(new T.TubeGeometry(curve,96,.014,6),Y(),[0,0,0],path);tube.visible=drop.visible=to.visible=!same;arrows.forEach(o=>o.visible=!same);
 if(same)from.say("Happens here: "+place_(a),a,.45);else{from.say("From: "+place_(a),a,.3);to.say("To: "+place_(b),b,-.3)}};
(async()=>{if(!window.HOLO)await load("models/holo_proc.js");
 const raw=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer,H=window.HOLO;let box,sk;
 for(const[n,m] of[["skin",skin],["bone",bone],["nerve",nerve]]){const d=H[n],p=Float32Array.from(new Int16Array(raw(d.p)),v=>v/16000),geo=new T.BufferGeometry;
  geo.setAttribute("position",new T.BufferAttribute(p,3));geo.setIndex(new T.BufferAttribute(new(d.w===4?Uint32Array:Uint16Array)(raw(d.i)),1));geo.computeVertexNormals();
  if(!box){geo.computeBoundingBox();box=geo.boundingBox;sk=8.15/(box.max.y-box.min.y)}
  const c=box.getCenter(new T.Vector3),o=add(geo,m,[-c.x*sk,-.32-c.y*sk,-c.z*sk]);o.scale.setScalar(sk)}
})().catch(()=>{info.textContent="Body model missing: keep models/holo_proc.js next to the app."});
const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h,false);r.domElement.style.cssText="width:100%;height:100%;touch-action:none";cam.aspect=w/h;cam.updateProjectionMatrix();place()};
ro=new ResizeObserver(fit);ro.observe(stage);fit();cam.position.set(0,-1,16);ctl.target.set(0,-1,0);show(0);play(0);
(function loop(ms){const t=(ms||0)/1000;raf=requestAnimationFrame(loop);skin.uniforms.t.value=bone.uniforms.t.value=nerve.uniforms.t.value=t;const up=new T.Vector3(0,1,0);arrows.forEach((o,i)=>{const k=(t*.07+i/5)%1;o.position.copy(curve.getPointAt(k));o.quaternion.setFromUnitVectors(up,curve.getTangentAt(k))});drop.position.copy(curve.getPointAt((t*.2)%1));
 if(fly){cam.position.lerp(fly.p,.07);ctl.target.lerp(fly.c,.07);if(cam.position.distanceTo(fly.p)<.03)fly=null}ctl.update();r.render(sc,cam);if(win.style.display!=="none")inside(t)})()};
const btn=document.createElement("button");btn.id="xholo";btn.textContent="How it works in the body (3D)";btn.style.cssText="display:block;width:100%;margin:12px 0;padding:14px;border:0;border-radius:999px;background:#4f46e5;color:#fff;font:600 16px sans-serif";
btn.onclick=()=>{const x=document.getElementById("xplay");if(x&&x.textContent==="Stop lesson")x.click();if(typeof stopSteps==="function")stopSteps();window.speechSynthesis&&speechSynthesis.cancel();window.openBody(tk)};
setInterval(()=>{const on=typeof tk==="string"&&tk.startsWith("rx_"),pane=document.getElementById("pane");if(on&&pane){if(!pane.contains(btn))pane.prepend(btn)}else btn.remove()},300);
})();
