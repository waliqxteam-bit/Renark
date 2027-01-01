/* 3D procedure and table stage: blue hologram body, equipment, moving fluid, camera that follows the step. */
(function(){
const T3=THREE,V=(x,y,z)=>new T3.Vector3(x,y,z||0),RM=()=>window.isRM&&isRM();
let R,scene,cam,ctl,world,box,tags,raf=0,goal=null,ticks=[],named={},cache={};
const std=(c,o)=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:.1},o));
const glass=(c,op)=>std(c||0xcfe4ff,{transparent:true,opacity:op||.22,depthWrite:false,side:2,roughness:.15});
const M=(g,m,p,parent)=>{const o=new T3.Mesh(g,m);if(p)o.position.set(p[0],p[1],p[2]||0);(parent||world).add(o);return o};
const cyl=(r,h,m,p,par,r2)=>M(new T3.CylinderGeometry(r,r2===undefined?r:r2,h,28),m,p,par);
const bx=(w,h,d,m,p,par)=>M(new T3.BoxGeometry(w,h,d),m,p,par);
const sph=(r,m,p,par)=>M(new T3.SphereGeometry(r,20,14),m,p,par);
const curve=pts=>new T3.CatmullRomCurve3(pts.map(p=>V(...p)),false,"centripetal");
const tube=(pts,r,m,par)=>{const c=curve(pts);return{c,m:M(new T3.TubeGeometry(c,pts.length*24,r,10),m,null,par)}};
const grp=(p,par)=>{const g=new T3.Group();if(p)g.position.set(p[0],p[1],p[2]||0);(par||world).add(g);return g};
const COL={a:0xe0463c,v:0x3d7dff,w:0xbfe6ff,d:0x37c9a7,y:0xe6c04a,g:0x9b7bff};
/* ---------- hologram body ---------- */
function geo(k){if(cache[k])return cache[k];const d=HOLO[k],u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,p=new Int16Array(u(d.p)),f=new Float32Array(p.length);for(let i=0;i<p.length;i++)f[i]=p[i]/16000;
 const g=new T3.BufferGeometry();g.setAttribute("position",new T3.BufferAttribute(f,3));g.setIndex(new T3.BufferAttribute(new(d.w===4?Uint32Array:Uint16Array)(u(d.i)),1));g.computeVertexNormals();return cache[k]=g}
const holoMat=(col,base,rim)=>new T3.ShaderMaterial({transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:0,uniforms:{c:{value:new T3.Color(col)},a:{value:base},b:{value:rim}},
 vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-m.xyz;gl_Position=projectionMatrix*m;}",
 fragmentShader:"uniform vec3 c;uniform float a,b;varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,a+b*pow(f,2.2));}"});
/* centre, width and front of the arm or trunk at height y, read from the body surface */
function slice(y,x0,x1){const p=geo("skin").attributes.position.array;let a=9,b=-9,z0=9,z1=-9;for(let i=0;i<p.length;i+=3){if(Math.abs(p[i+1]-y)<.018&&p[i]>x0&&p[i]<x1){a=Math.min(a,p[i]);b=Math.max(b,p[i]);z0=Math.min(z0,p[i+2]);z1=Math.max(z1,p[i+2])}}
 return a>b?{x:(x0+x1)/2,w:.06,z:.02,f:.05}:{x:(a+b)/2,w:b-a,z:(z0+z1)/2,f:z1}}
const armAt=(side,y)=>side>0?slice(y,.17,.36):slice(y,-.36,-.17);
/* point on the front of the arm: u is -1 (little finger side) to 1 (thumb side) */
const onArm=(side,y,u,lift)=>{const s=armAt(side,y),x=s.x+side*u*s.w*.28;const d=(s.f-s.z)*Math.sqrt(1-Math.pow(u*.56,2));return[x,y,s.z+d+(lift||0)]};
function body(opt){opt=opt||{};const g=grp(opt.at);
 M(geo("skin"),holoMat(0x2f9bff,.035,.55),null,g);M(geo("bone"),holoMat(0x8fd4ff,.05,.32),null,g);M(geo("nerve"),holoMat(0xffd36b,.012,.09),null,g);
 if(!opt.noveins){[1,-1].forEach(s=>{const line=(u,c,r)=>tube([.875,.93,.99,1.05,1.11,1.17,1.23].map(y=>onArm(s,y,u,-.004)),r,std(c,{emissive:c,emissiveIntensity:.55}),g);
   line(.75,COL.v,.0032);line(-.6,COL.v,.0028);line(.15,COL.a,.0024);
   tube([onArm(s,1.07,.75,-.004),onArm(s,1.105,0,-.003),onArm(s,1.14,-.6,-.004)],.0028,std(COL.v,{emissive:COL.v,emissiveIntensity:.55}),g)})}
 named.body=g;return g}
const ring=(p,r,col)=>{const g=grp(p);const a=M(new T3.TorusGeometry(r,r*.09,10,48),new T3.MeshBasicMaterial({color:col||0xffe14d,depthTest:false}),null,g);ticks.push(t=>{const k=1+.18*Math.sin(t*4);a.scale.set(k,k,k);g.lookAt(cam.position)});return g};
/* ---------- equipment ---------- */
function bag(p,col,level,s,par){const g=grp(p,par);s=s||1;bx(.2*s,.3*s,.07*s,glass(0xdff0ff,.28),[0,0,0],g);const f=bx(.18*s,.27*s,.05*s,std(col,{transparent:true,opacity:.7}),[0,0,0],g);
 M(new T3.TorusGeometry(.03*s,.006*s,8,20),std(0xdddddd),[0,.175*s,0],g);cyl(.012*s,.05*s,std(0xffffff),[0,-.175*s,0],g);bx(.1*s,.06*s,.002,std(0xffffff),[0,.03*s,.038*s],g);
 g.level=v=>{f.scale.y=Math.max(.04,v);f.position.y=-.135*s*(1-f.scale.y)};g.level(level);return g}
function pole(p,h){const g=grp(p),m=std(0xaab4c4,{metalness:.7,roughness:.3});cyl(.012,h,m,[0,h/2,0],g);bx(.2,.012,.012,m,[0,h,0],g);for(let i=0;i<5;i++){const a=i*1.2566,l=bx(.22,.02,.02,m,[Math.cos(a)*.11,.01,Math.sin(a)*.11],g);l.rotation.y=-a}return g}
function pumpHead(p,par){const g=grp(p,par);bx(.34,.3,.14,std(0x39455c),[0,0,-.04],g);const h=cyl(.115,.06,std(0x1b2233),[0,0,.05],g);h.rotation.x=Math.PI/2;const rot=grp([0,0,.09],g);bx(.17,.035,.02,std(0xd9dee8,{metalness:.6}),[0,0,0],rot);[-.08,.08].forEach(x=>{const r=cyl(.032,.04,std(0xf2f4f8,{metalness:.4}),[x,0,.012],rot);r.rotation.x=Math.PI/2});g.spin=rot;return g}
function dialyzer(p,h,par){const g=grp(p,par);h=h||.72;cyl(.1,h,glass(0xdcefff,.2),[0,0,0],g);for(let i=0;i<22;i++){const a=i*2.4,r=.075*Math.sqrt((i+.5)/22);cyl(.0045,h*.94,std(0xc0353f),[Math.cos(a)*r,0,Math.sin(a)*r],g)}
 [[-1,COL.a],[1,COL.v]].forEach(([s,c])=>{cyl(.118,.07,std(c),[0,s*(h/2+.03),0],g);cyl(.03,.07,std(c),[0,s*(h/2+.09),0],g)});[-.28,.28].forEach(y=>{const n=cyl(.025,.09,std(0xdfe6f0),[.125,y*h,0],g);n.rotation.z=Math.PI/2});return g}
function chamber(p,level,par){const g=grp(p,par);cyl(.075,.3,glass(0xdcefff,.25),[0,0,0],g);cyl(.067,.28*level,std(0xb3262f,{transparent:true,opacity:.85}),[0,-.14*(1-level),0],g);[-1,1].forEach(s=>cyl(.082,.03,std(0x3d7dff),[0,s*.165,0],g));return g}
function device(p,w,h,col,par){const g=grp(p,par);bx(w,h,.12,std(col||0xe8edf5),[0,0,-.02],g);bx(w*.7,h*.45,.01,std(0x123058,{emissive:0x2a7de0,emissiveIntensity:.5}),[0,h*.12,.045],g);[-1,0,1].forEach(i=>sph(.014,std([0x37c96b,0xe6c04a,0xe0463c][i+1]),[i*w*.2,-h*.3,.045],g));return g}
function syringePump(p){const g=device(p,.42,.16,0x56627a);const s=cyl(.035,.24,glass(0xffffff,.35),[0,.11,.02],g);s.rotation.z=Math.PI/2;const f=cyl(.028,.15,std(0x9b7bff),[-.03,.11,.02],g);f.rotation.z=Math.PI/2;const pl=cyl(.012,.12,std(0xffffff),[.17,.11,.02],g);pl.rotation.z=Math.PI/2;return g}
function jerry(p,col){const g=grp(p);bx(.26,.3,.16,std(col),[0,0,0],g);cyl(.035,.05,std(0x222833),[-.06,.175,0],g);M(new T3.TorusGeometry(.05,.013,8,20,Math.PI),std(col),[.05,.15,0],g);return g}
function tank(p){const g=grp(p);cyl(.11,.34,std(0x9fb4cc,{metalness:.6,roughness:.3}),[0,0,0],g);sph(.11,std(0x9fb4cc,{metalness:.6,roughness:.3}),[0,.17,0],g).scale.y=.45;cyl(.02,.07,std(0x3d7dff),[0,.24,0],g);return g}
function clip(p,par){const g=grp(p,par),m=std(0x37c96b),a=bx(.09,.024,.05,m,[0,.04,0],g),b=bx(.09,.024,.05,m,[0,-.04,0],g);bx(.018,.11,.05,m,[-.052,0,0],g);
 g.shut=s=>{m.color.set(s?0xff2b2b:0x37c96b);m.emissive.set(s?0x8a0000:0);a.position.y=s?.022:.045;b.position.y=-a.position.y};g.shut(false);return g}
function glow(o){const h=[];o.traverse(m=>{if(m.isMesh&&m.material.emissive){m.material=m.material.clone();h.push(m.material)}});ticks.push(t=>h.forEach(m=>{m.emissive.set(0xffd21f);m.emissiveIntensity=.3+.25*Math.sin(t*4)}))}
/* liquid column: enters from the first point, then pulses travel the way the fluid moves */
const VS="varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position,1.);w=-m.xyz;gl_Position=projectionMatrix*m;}";
function flow(c,col,speed,count,r){const len=c.getLength(),sp=speed||.12;
 const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T3.Color(col)},t:{value:0},f:{value:RM()?1:0},k:{value:Math.max(2,len/.11)},s:{value:sp}},vertexShader:VS,
 fragmentShader:"uniform vec3 c,n0;uniform float t,f,k,s;varying vec2 u;varying vec3 n,w;void main(){if(u.x>f)discard;float e=abs(dot(normalize(n),normalize(w)));float p=fract(u.x*k-t*s*k);float g=smoothstep(0.,.75,p)*(1.-smoothstep(.82,1.,p));vec3 q=c*(.6+.4*e)+g*.4+pow(e,12.)*.35;gl_FragColor=vec4(q,.78+.22*g);}"});
 M(new T3.TubeGeometry(c,120,(r||.015)*.85,12),m);let t0;
 ticks.push(t=>{if(RM())return;if(t0===undefined)t0=t;m.uniforms.t.value=t;m.uniforms.f.value=Math.min(1,(t-t0)*Math.max(.45,sp*3))})}
/* ---------- rigs ---------- */
function patientArm(p){const g=grp(p),skin=holoMat(0x2f9bff,.14,.6);const a=M(new T3.CylinderGeometry(.065,.1,.78,28,1,true),skin,[0,0,0],g);a.rotation.z=Math.PI/2;
 const h=sph(.085,skin,[-.46,0,0],g);h.scale.set(1.2,.55,.8);tube([[-.4,-.01,.05],[0,0,.07],[.38,.02,.085]],.011,std(COL.v,{emissive:COL.v,emissiveIntensity:.4}),g);tube([[-.4,-.04,.02],[0,-.05,.04],[.38,-.055,.05]],.008,std(COL.a,{emissive:COL.a,emissiveIntensity:.4}),g);return g}
function rig(st,D,lit,flows,shut,opt){const P=k=>{const n=D.n[k];return[(n[0]+n[2]/2-300)/230,(450-(n[1]+n[3]/2))/230,0]};const pts=s=>s.split(" ").map(q=>{const[x,y]=q.split(",").map(Number);return[(x-300)/230,(450-y)/230,.1]});
 const made={};Object.keys(D.n).forEach(k=>{const p=P(k);let o;
  if(k==="sal"){o=bag(p,0xbfe6ff,.8,1.05);pole([p[0]-.18,0,-.08],p[1]+.24)}else if(k==="hep")o=syringePump(p);else if(k==="pump")o=pumpHead(p);else if(k==="dz")o=dialyzer(p,.74);else if(k==="vc")o=chamber(p,.7);
  else if(k==="ad"){o=device(p,.22,.2,0x56627a);const t=cyl(.03,.24,glass(0xffffff,.35),[0,0,.1],o)}else if(k==="pt")o=patientArm([p[0],p[1],0]);else if(k==="dy")o=device(p,.46,.34);
  else if(k==="w")o=tank(p);else if(k==="ch")o=jerry(p,0x2c8f86);else if(k==="di")o=jerry(p,0xd07a2c);
  else if(k==="ts"){o=device(p,.4,.28,0x56627a)}else if(k==="st"){o=grp(p);bx(.5,.03,.18,std(0xaab4c4),[0,-.16,0],o);[-.14,0,.14].forEach(x=>dialyzer([x,.02,0],.22,o).scale.setScalar(.55))}
  else if(k==="chk"){o=grp(p);bx(.26,.34,.02,std(0x8a6a44),[0,0,0],o);bx(.22,.28,.01,std(0xffffff),[0,-.01,.016],o);for(let i=0;i<5;i++)bx(.16,.012,.004,std(0x334466),[0,.08-i*.045,.024],o);bx(.09,.035,.02,std(0xaab4c4,{metalness:.7}),[0,.17,.02],o)}
  else o=device(p,.3,.2);
  made[k]=o;if(lit.includes(k)){glow(o);tag(o,D.n[k][4])}});
 if(D.n.pump&&D.n.pt)machine(P("pump")[0],P("pt")[0]);bx(2.9,.03,.8,std(0x56616f,{roughness:.8}),[0,-.03,0]);
 Object.entries(D.l).forEach(([k,[s,c]])=>{const on=flows.includes(k),t=tube(pts(s),.02,std(on?COL[c]:0x8c9ab5,{transparent:true,opacity:on?.55:.28,depthWrite:false}));if(on){flow(t.c,COL[c],.14,18);if(st)st.on=true}});
 if(flows.length&&made.pump&&made.pump.spin)ticks.push(t=>{made.pump.spin.rotation.z=RM()?0:-t*4});
 Object.entries(D.c).forEach(([k,[x,y,n]])=>{const o=clip([(x-300)/230,(450-y)/230,.1]),s=shut.includes(k);o.shut(s);if(s)tag(o,"Closed: "+n,true)});
 return made}
/* CAPD and cycler are shown on the hologram body */
function pdBase(fill){body({noveins:true});const s=slice(.99,-.16,.16),z=s.f;
 const cav=sph(1,std(0xe6c04a,{transparent:true,opacity:.42,depthWrite:false}),[0,.95,z-.085]);
 cav.material.opacity=.14;cav.scale.set(.11,.085,.055);cav.position.y=.945;
 const liq=new T3.ShaderMaterial({transparent:true,depthWrite:false,side:2,uniforms:{h:{value:0},t:{value:0}},vertexShader:"varying vec3 p;varying vec3 n,w;void main(){p=position;n=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position,1.);w=-m.xyz;gl_Position=projectionMatrix*m;}",
 fragmentShader:"uniform float h,t;varying vec3 p,n,w;void main(){float y=h+.05*sin(p.x*7.+t*2.5)+.035*sin(p.z*9.-t*3.);if(p.y>y)discard;float e=abs(dot(normalize(n),normalize(w)));float top=smoothstep(y-.12,y,p.y);vec3 c=mix(vec3(.72,.55,.12),vec3(.98,.84,.36),e)+top*.3;gl_FragColor=vec4(c,.5+top*.35);}"});
 M(new T3.SphereGeometry(.98,40,28),liq,null,cav);
 const set=v=>{liq.uniforms.h.value=-.95+1.8*v};set(fill);ticks.push(t=>liq.uniforms.t.value=RM()?0:t);
 tube([[-.005,.9,z-.07],[-.045,.95,z-.05],[-.02,1.0,z-.02],[-.075,.975,slice(.975,-.1,-.05).f+.006]],.006,std(0xffffff));
 const ex=[-.075,.975,slice(.975,-.1,-.05).f+.01];return{cav,set,ex,z}}
function capd(lit,flows,shut){const amount=flows.includes("dr")?[1,.05]:flows.includes("fi")?[.05,1]:null,b=pdBase(amount?amount[0]:.6),ex=b.ex,j=[-.2,.96,b.z+.1],ts=[-.13,.965,b.z+.05];
 pole([-.55,0,.1],1.62);const full=bag([-.55,1.45,.14],0xbfe6ff,.9,1.05),drain=bag([-.5,.22,.25],0xe6c04a,.08,1.05);bx(.36,.02,.2,std(0x25304a),[-.5,.03,.25]);
 tube([ex,ts],.008,std(0xffffff));tube([ts,j],.011,std(0x9fb4cc));sph(.028,std(0x4f46e5),j);
 const fl=[[-.55,1.26,.14],[-.36,1.15,.2],j],dl=[j,[-.34,.66,.24],[-.5,.41,.25]];
 const a=tube(fl,.012,std(0xbfe6ff,{transparent:true,opacity:.6})),d=tube(dl,.012,std(0xe6c04a,{transparent:true,opacity:.6}));
 const run=(pts,col)=>flow(curve(pts),col,.22,16,.01);
 if(flows.includes("fi"))run([...fl,ts,ex,[-.02,.95,b.z-.05]],COL.w);if(flows.includes("dr"))run([[-.02,.95,b.z-.05],ex,ts,...dl],COL.y);if(flows.includes("fl"))run([...fl,...dl.slice(1)],COL.w);
 if(amount)ticks.push(t=>{const k=RM()?1:(t%9)/8,v=amount[0]+(amount[1]-amount[0])*Math.min(1,k);b.set(v);if(flows.includes("fi")){full.level(.9*(1-Math.min(1,k))+.05);drain.level(.75)}else{full.level(.9);drain.level(.08+.75*Math.min(1,k))}});
 const c={ct:clip([ts[0],ts[1],ts[2]+.012]),cf:clip([-.37,1.15,.2]),cd:clip([-.34,.68,.24])};const nm={ct:"Transfer set closed",cf:"Fill line clamped",cd:"Drain line clamped"};
 Object.entries(c).forEach(([k,o])=>{o.scale.setScalar(.55);const s=shut.includes(k);o.shut(s);if(s)tag(o,nm[k],true)});
 if(lit.includes("fb")){ring([-.55,1.45,.2],.17);tag(full,"Fresh fluid bag (high)")}if(lit.includes("db")){ring([-.5,.22,.3],.17);tag(drain,"Drain bag (low)")}
 if(lit.includes("ab")){ring([ex[0],ex[1],ex[2]+.02],.05);tag(b.cav,"Abdomen: peritoneal cavity")}
 return{ex,full,drain}}
function cycler(lit,flows,shut){const b=pdBase(flows.includes("in")?1:.5),ex=b.ex;bx(.5,.03,.34,std(0x25304a),[-.62,.82,.1]);cyl(.02,.8,std(0xaab4c4,{metalness:.6}),[-.62,.41,.1]);
 const cy=device([-.62,.93,.12],.42,.18,0xe8edf5),h=bag([-.62,1.06,.12],0xbfe6ff,.8,.95);h.rotation.x=-Math.PI/2;const sup=grp();[-.06,.1].forEach((dx,i)=>bag([-.98+dx,.62+i*.02,.1],0xbfe6ff,.85,.9,sup));const dr=bag([-.62,.18,.3],0xe6c04a,.2,1.1);
 const L={h:[[-.62,1.06,.2],[-.66,1.0,.24],[-.62,.94,.2]],s:[[-.92,.5,.15],[-.8,.75,.25],[-.7,.9,.2]],dr:[[-.55,.9,.2],[-.45,.55,.32],[-.62,.34,.3]],pl:[[-.45,.92,.2],[-.28,.86,.24],ex],in:[ex,[-.28,.86,.24],[-.45,.92,.2]]};
 const col={h:COL.w,s:COL.w,dr:COL.y,pl:COL.d,in:COL.y};Object.keys(L).forEach(k=>{if(k!=="in")tube(L[k],.015,std(0x8c9ab5,{transparent:true,opacity:.5}));if(flows.includes(k))flow(curve(L[k]),col[k],.2,12)});
 const c=clip([-.28,.86,.26]);c.scale.setScalar(.6);c.shut(shut.includes("cp"));if(shut.includes("cp"))tag(c,"Patient line clamped",true);
 [["cy",cy,"Cycler and cassette"],["h",h,"Heater bag"],["s",sup.children[0],"Supply bags"],["dr",dr,"Drain bag"]].forEach(([k,o,n])=>{if(lit.includes(k)){glow(o);tag(o,n)}});if(lit.includes("pt")){ring([ex[0],ex[1],ex[2]+.02],.05);tag(b.cav,"Transfer set at the abdomen")}}
/* ---------- bedside scenes on the body (Module 7) ---------- */
function guide(p,dir){const u=V(...dir).normalize(),a=V(...p).addScaledVector(u,.06),b=V(...p).addScaledVector(u,-.006);const d=sph(.0045,new T3.MeshBasicMaterial({color:0xffe14d,depthTest:false}),p);ticks.push(t=>d.position.lerpVectors(a,b,RM()?1:(t*.45)%1));ring(p,.012);const l=grp(a.toArray());tag(l,"Yellow ring: insert here. Yellow dot: path of the needle tip")}
/* dialysis machine cabinet and bed behind the bedside circuit */
function round(w,h,d,r,mat,pos,par){const q=new T3.Shape(),x=-w/2,y=-h/2;q.moveTo(x+r,y);q.lineTo(x+w-r,y);q.quadraticCurveTo(x+w,y,x+w,y+r);q.lineTo(x+w,y+h-r);q.quadraticCurveTo(x+w,y+h,x+w-r,y+h);q.lineTo(x+r,y+h);q.quadraticCurveTo(x,y+h,x,y+h-r);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+r,y);const g=new T3.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3});g.translate(0,0,-d/2);return M(g,mat,pos,par)}
function screenTex(){const c=document.createElement("canvas");c.width=512;c.height=300;const x=c.getContext("2d");x.fillStyle="#0b2447";x.fillRect(0,0,512,300);x.fillStyle="#1d4f91";x.fillRect(0,0,512,48);x.font="bold 26px sans-serif";x.fillStyle="#fff";x.fillText("HAEMODIALYSIS  (example values)",16,33);[["Blood flow","300 mL/min"],["Dialysate","500 mL/min"],["Venous pressure","120 mmHg"],["Time left","3:12"]].forEach((r,i)=>{const X=16+(i%2)*248,Y=66+Math.floor(i/2)*112;x.fillStyle="#123a6b";x.fillRect(X,Y,232,96);x.fillStyle="#9cc8ff";x.font="20px sans-serif";x.fillText(r[0],X+12,Y+30);x.fillStyle="#7dffb0";x.font="bold 34px sans-serif";x.fillText(r[1],X+12,Y+74)});const t=new T3.CanvasTexture(c);t.userData={};return t}
function machine(cx,ax){const shell=std(0xe9edf2,{roughness:.35,metalness:.1}),trim=std(0x2b6cb0,{roughness:.4}),dark=std(0x1c2533),steel=std(0xaab4c4,{metalness:.75,roughness:.3});
 round(1.25,1.3,.2,.08,shell,[cx,.78,-.22]);round(1.15,.04,.02,.01,trim,[cx,1.3,-.1]);round(1.15,.34,.02,.03,std(0xd5dbe3),[cx,.33,-.1]);
 cyl(.025,.3,steel,[cx,1.56,-.24]);round(.66,.42,.05,.03,dark,[cx,1.82,-.2]);M(new T3.PlaneGeometry(.61,.36),new T3.MeshBasicMaterial({map:screenTex()}),[cx,1.82,-.155]);
 round(1.35,.08,.34,.03,dark,[cx,.09,-.2]);[-.6,.6].forEach(x=>[-.34,-.06].forEach(z=>{const w=cyl(.05,.04,dark,[cx+x,.035,z]);w.rotation.z=Math.PI/2}));
 [["#2fbf71",-.12],["#ffb020",0],["#e5484d",.12]].forEach(([c,x])=>sph(.022,std(c,{emissive:c,emissiveIntensity:.6}),[cx+x,1.54,-.1]));
 round(.8,.09,.42,.04,std(0x7fa8d9,{roughness:.9}),[ax,.6,-.12]);round(.22,.07,.3,.03,std(0xffffff,{roughness:.9}),[ax-.27,.68,-.1]);[-.34,.34].forEach(x=>cyl(.022,.56,steel,[ax+x,.28,-.12]))}
function needle(p,dir,col,len,par){if(!par)guide(p,dir);const g=grp(p,par);const m=std(0xd7dde8,{metalness:.9,roughness:.2});cyl(.0016,len||.035,m,[0,(len||.035)/2,0],g,.0006);bx(.026,.012,.003,std(col),[0,(len||.035)+.004,0],g);cyl(.0045,.016,std(col),[0,(len||.035)+.016,0],g);
 g.quaternion.setFromUnitVectors(V(0,1,0),V(...dir).normalize());g.scale.setScalar(1.5);return g}
function trayAt(k,p,s,label){const src=window.P4SCN&&P4SCN[k];cyl(.014,p[1],std(0xaab4c4,{metalness:.6}),[p[0],p[1]/2,p[2]]);bx(.34,.015,.24,std(0x25304a),[p[0],p[1],p[2]]);if(!src)return;const o=src.clone(true);o.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.side=2}});const b=new T3.Box3().setFromObject(o),sz=b.getSize(V()),c=b.getCenter(V()),f=(s||.3)/Math.max(sz.x,sz.y,sz.z);const g=grp([p[0],p[1]+.01+sz.y*f/2,p[2]]);o.scale.multiplyScalar(f);o.position.sub(c.multiplyScalar(f));g.add(o);if(label)tag(g,label)}
const band=(side,y,col,h)=>{const s=armAt(side,y),o=M(new T3.CylinderGeometry(1,1,h||.018,32,1,true),std(col,{side:2}),[s.x,y,s.z]);o.scale.set(s.w/2+.004,1,(s.f-s.z)+.004);return o};
const patch=(p,w,h,col,op)=>bx(w,h,.004,std(col,{transparent:op<1,opacity:op||1}),p);
function swabbing(p,r){const s=sph(.008,std(0xc9702a),p);const trail=M(new T3.RingGeometry(.004,r,40),new T3.MeshBasicMaterial({color:0xc9702a,transparent:true,opacity:.3,side:2,depthWrite:false}),[p[0],p[1],p[2]-.001]);
 ticks.push(t=>{const k=(t*.25)%1,a=k*25,rr=.004+(r-.004)*k;s.position.set(p[0]+Math.cos(a)*rr,p[1]+Math.sin(a)*rr,p[2]+.008);trail.scale.setScalar(Math.max(.1,rr/r))})}
const slide=(o,from,to,period)=>ticks.push(t=>{const k=RM()?1:Math.min(1,(t%(period||4))/((period||4)*.65));o.position.set(from[0]+(to[0]-from[0])*k,from[1]+(to[1]-from[1])*k,from[2]+(to[2]-from[2])*k)});
function bedside(key,i){body();let view="arm",side=-1,y=.95,focus;
 if(key==="pr_iv"){const site=onArm(-1,.95,.75,0);focus=site;
  if(i===0){view="body"}
  if(i===1){trayAt("p4_cannula",[-.55,.95,.15],.24,"IV cannula");focus=[-.42,1.02,.1];view="tray"}
  if(i>=2&&i<=5){const b=band(-1,1.08,0x2e7d5b,.022);tag(b,i===5?"Release the tourniquet":"Tourniquet")}
  if(i===2){ring(site,.025);tag(grp(site),"Chosen vein");tag(grp(onArm(1,.95,.75,0)),"Fistula arm: never use",true);view="both"}
  if(i===3){swabbing(onArm(-1,.95,.75,.002),.035);tag(grp(site),"Antiseptic")}
  if(i===4){const dir=[0,-1,.45],n=needle(site,dir,0xff5fa2,.04);slide(n,[site[0],site[1]-.045,site[2]+.022],[site[0],site[1]-.004,site[2]+.001]);tag(n,"Needle and catheter, bevel up, low angle")}
  if(i===5){const c=tube([site,onArm(-1,.975,.75,.001),onArm(-1,.992,.75,.002)],.0022,std(0xffffff));tag(c.m,"Soft catheter stays in the vein");const n=needle(site,[0,-1,.45],0xff5fa2,.04);slide(n,site,[site[0]-.09,site[1]-.1,site[2]+.09]);trayAt("p4_cannula",[-.52,.86,.2],.16)}
  if(i===6){needle(site,[0,-1,.2],0xff5fa2,.02);patch(onArm(-1,.95,.75,.006),.04,.035,0xdff0ff,.55);tag(grp(site),"Sterile dressing, dated")}}
 if(key==="pr_avf"){side=1;const join=onArm(1,.885,.55,-.002),art=onArm(1,.935,.75,0),ven=onArm(1,1.04,.75,0);focus=onArm(1,.98,.5,0);
  const j=sph(.008,std(0xb04cff,{emissive:0x7a20c0,emissiveIntensity:.8}),join);tube([onArm(1,.875,.15,-.004),join,onArm(1,.9,.75,-.003)],.004,std(0xb04cff,{emissive:0x7a20c0,emissiveIntensity:.6}));
  if(i===0){ring(join,.022);tag(j,"Fistula: artery joined to vein. Feel the thrill");flow(curve([onArm(1,.9,.75,.001),onArm(1,1.0,.75,.001),onArm(1,1.12,.75,.001)]),0xff7ac8,.5,9,.004)}
  if(i===1){focus=onArm(1,.98,0,0);patch(focus,.001,.001,0xffffff,1);ticks.push((t)=>{});[0,1,2,3,4,5,6].forEach(k=>{const d=sph(.006,glass(0xbfe6ff,.8),focus);ticks.push(t=>{const a=(t*.6+k/7)%1;d.position.set(...onArm(1,1.12-.25*a,Math.sin(k*2)*.7,.012))})});tag(grp(focus),"Wash the whole access arm")}
  if(i===2){swabbing(onArm(1,.935,.75,.002),.026);swabbing(onArm(1,1.04,.75,.002),.026);tag(grp(art),"Disinfect")}
  if(i===3){ring(art,.018);ring(ven,.018);[0,1,2,3,4].forEach(k=>sph(.0035,std(0xffe14d,{emissive:0xffe14d}),onArm(1,.94+k*.04,.75,.003)));tag(grp(onArm(1,1.02,.75,0)),"Rope ladder: a new site each time")}
  if(i>=4){const na=needle(art,[0,1,.45],0xe0463c,.03);if(i===4){slide(na,[art[0],art[1]+.04,art[2]+.025],[art[0],art[1]+.003,art[2]+.001]);tag(na,"Arterial needle: blood goes out")}
   const la=tube([[art[0],art[1]+.03,art[2]+.016],[art[0]+.06,.97,art[2]+.07],[.46,.8,.2]],.004,std(COL.a));if(i===6)flow(la.c,0xff8a80,.3,12,.0045)}
  if(i>=5){const nv=needle(ven,[0,-1,.45],0x3d7dff,.03);if(i===5){slide(nv,[ven[0],ven[1]-.04,ven[2]+.025],[ven[0],ven[1]-.003,ven[2]+.001]);tag(nv,"Venous needle points towards the heart")}
   const lv=tube([[.5,.86,.2],[ven[0]+.08,1.02,ven[2]+.08],[ven[0],ven[1]-.03,ven[2]+.016]],.004,std(COL.v));if(i===6)flow(lv.c,0x9cc3ff,.3,12,.0045)}
  if(i===6){patch(onArm(1,.948,.75,.008),.05,.012,0xf4efe2,1);patch(onArm(1,1.028,.75,.008),.05,.012,0xf4efe2,1);tag(grp(onArm(1,1.0,.75,0)),"Tape, check, keep visible")}}
 if(key==="pr_dress"){const z=slice(.975,-.1,-.05).f,ex=[-.07,.975,z+.004];view="abd";focus=ex;
  tube([ex,[-.085,.94,z+.02],[-.06,.9,z+.015]],.006,std(0xffffff));sph(.008,std(0xd06060),ex);
  if(i===0){trayAt("p4_tray",[-.5,.9,.2],.3,"Sterile dressing tray");view="tray";focus=[-.3,.95,.15]}
  if(i===1){view="body";ring([0,1.62,slice(1.62,-.1,.1).f+.01],.07);tag(grp([0,1.62,.12]),"Masks for staff and patient")}
  if(i===2){const d=patch([ex[0],ex[1],ex[2]+.012],.07,.06,0xf4efe2,.95);slide(d,[ex[0],ex[1],ex[2]+.012],[ex[0]-.12,ex[1]+.04,ex[2]+.09]);tag(d,"Old dressing to biomedical waste")}
  if(i===3){ring(ex,.026);tag(grp(ex),"Exit site: redness? swelling? discharge?")}
  if(i===4){swabbing([ex[0],ex[1],ex[2]+.002],.05);tag(grp(ex),"Clean from the site outwards")}
  if(i===5){const d=patch([ex[0],ex[1],ex[2]+.012],.075,.065,0xffffff,.8);slide(d,[ex[0],ex[1],ex[2]+.1],[ex[0],ex[1],ex[2]+.012]);tag(d,"New sterile dressing")}
  if(i>0&&i<5)trayAt("p4_tray",[-.5,.9,.2],.3)}
 if(key==="pr_suture"){const w=onArm(-1,.98,0,.001);focus=w;const stitched=i>=3;
  if(i===0){view="body"}else if(i===1){trayAt("p4_suture",[-.55,.95,.15],.32,"Sterile suture tray");view="tray";focus=[-.4,1.0,.12]}
  else{tube([onArm(-1,.955,0,.001),w,onArm(-1,1.005,0,.001)],.004,std(0xff3b30,{emissive:0x99150f}));tag(grp(w),i===3?"Sterile dressing":i===4?"Cut close to the skin, then pull":"Wound")}
  if(i===2){const s=M(new T3.TorusGeometry(.011,.0012,8,32,Math.PI),std(0xd7dde8,{metalness:.9}),w);ticks.push(t=>{s.rotation.set(Math.PI/2,0,(t*1.6)%Math.PI)});trayAt("p4_suture",[-.55,.95,.15],.28)}
  if(stitched){const ys=[.962,.975,.988,.999];ys.forEach((yy,k)=>{const q=onArm(-1,yy,0,.003);if(!(i===4&&k===0)){const t=bx(.022,.0028,.003,std(0xffffff,{emissive:0x777777}),q)}else{const t=bx(.022,.0028,.003,std(0xffe14d,{emissive:0xaa8800}),q);slide(t,q,[q[0]-.05,q[1]-.03,q[2]+.05])}})}
  if(i===3){const d=patch(onArm(-1,.98,0,.01),.05,.07,0xffffff,.75);slide(d,onArm(-1,.98,0,.08),onArm(-1,.98,0,.01))}
  if(i===5)ring(w,.035)}
 return{view,focus}}
/* ---------- table scenes ---------- */
function marker(points,label){points.forEach(p=>{ring(p,.06,0xff5a4d);sph(.02,new T3.MeshBasicMaterial({color:0xff5a4d,transparent:true,opacity:.8,depthTest:false}),p)});tag(grp(points[0]),label)}
const front=(y,x)=>[x||0,y,slice(y,-.16,.16).f+.01];
function symptom(name){const n=name.toLowerCase(),has=r=>r.test(n);body({noveins:!has(/needle|bleed|clot|access/)});let p,v="body";
 if(has(/cramp/))p=[[-.09,.38,.04],[.09,.38,.04]];else if(has(/disequi|headache/)&&!has(/nausea/))p=[[0,1.65,.08]];else if(has(/nausea/))p=[[0,1.65,.08],front(1.1)];
 else if(has(/low blood|pressure/))p=[front(1.3,.03),[0,1.64,.08]];else if(has(/chest|air|haemoly|reaction|breath/))p=[front(1.3,.03)];else if(has(/needle|bleed|clot|access|site/))p=[onArm(1,.98,.6,.008)];else if(has(/fever|temperature/))p=[[0,1.66,.09],front(1.2)];else p=[front(1.2)];
 marker(p,name);return{view:v,focus:p[0]}}
function crrt(mode){const has=r=>r.test(mode),D=has(/CVVHD|HDF/i),Rp=has(/^CVVH$|CVVHDF|^HDF/i);const L=(p,c,on)=>{const t=tube(p,.018,std(on?c:0x5b657c,{transparent:true,opacity:on?.55:.2,depthWrite:false}));if(on)flow(t.c,c,.14,14)};
 bx(2.7,.03,.7,std(0x25304a),[0,-.03,0]);const pa=patientArm([-.95,.35,.1]);const pm=pumpHead([-.55,.85,0]);ticks.push(t=>pm.spin.rotation.z=-t*3);const dz=dialyzer([.1,1.05,0],.7);const vc=chamber([.62,.85,0],.7);
 L([[-.75,.38,.18],[-.75,.7,.12],[-.55,.85,.12],[-.3,.62,.1],[.1,.58,.05]],COL.a,true);L([[.1,1.52,.05],[.5,1.45,.1],[.62,1.05,.1],[.62,.65,.12],[.1,.3,.15],[-.6,.33,.18]],COL.v,true);
 const rb=bag([.95,1.7,0],0x9b7bff,.85,1.1),db=bag([-.3,1.75,0],0x37c9a7,.85,1.1),ef=bag([.95,.35,.1],0xe6c04a,.5,1.2);if(!Rp)rb.visible=false;if(!D)db.visible=false;
 L([[.95,1.5,0],[.8,1.2,.1],[.62,1.02,.1]],COL.g,Rp);L([[-.3,1.55,0],[-.1,1.4,.1],[.22,1.25,.02]],COL.d,D);L([[.22,.85,.02],[.45,.6,.15],[.95,.55,.1]],COL.y,true);
 tag(dz,"Haemofilter");tag(ef,"Effluent bag");if(Rp)tag(rb,"Replacement fluid");if(D)tag(db,"Dialysate");if(!Rp&&!D)tag(pm,"Blood pump")}
function hdScene(lit,flows){return rig(null,PRD,lit,flows||["art","tp","bl","up","ven"],[])}
let PRD=null;
function table(key,row){const name=row[0],n=name.toLowerCase();
 if(key==="hdcomp")return symptom(name);
 if(key==="p4_hbv"){body({noveins:true});const liver=sph(1,std(0xa4442f,{transparent:true,opacity:.75,emissive:0x40140c}),[-.07,1.14,.04]);liver.scale.set(.1,.065,.06);ring([-.07,1.14,.11],.09);tag(liver,"Liver: hepatitis viruses attack it");
  if(/reuse/i.test(n))tag(dialyzer([-.55,1.1,.1],.4),"Dialyzer: not reused");if(/vaccine/i.test(n)){const s=needle([-.19,1.36,.05],[-1,.3,.4],0x37c9a7,.06);tag(s,"Vaccine: hepatitis B only")}if(/spread|testing/i.test(n))tag(bag([-.55,1.1,.1],0xb3262f,.6,1),"Blood: the route of spread");return{view:"chest",focus:[-.12,1.14,.05]}}
 if(key==="pdfluid"){const lv=/4\.25/.test(n)?1:/2\.5/.test(n)?.75:/1\.5/.test(n)?.55:.8;const b=pdBase(.5);ticks.push(t=>b.set(.5+(lv-.5)*((t%6)/6)));const g=bag([-.24,1.12,.2],/ico/.test(n)?0x9b7bff:0xbfe6ff,.85,.55);tag(g,name);tag(b.cav,"Fluid drawn into the cavity");
  const c=curve([[-.14,1.0,b.z+.03],[-.08,.98,b.z],[0,.95,b.z-.06]]);flow(c,COL.w,.2*lv,Math.round(lv*14));return{view:"abd",focus:[-.12,1.0,b.z]}}
 if(key==="p4_modes"||key==="modes"){crrt(name.split(" ")[0]);return{view:"rig"}}
 if(key==="hdalarm"){const k=/arterial/.test(n)?["pump"]:/venous/.test(n)?["vc"]:/air/.test(n)?["ad"]:/temp|conduct|leak/.test(n)?["dy"]:["dz"];hdScene(k,["art","tp","bl","up","ven","di","do"]);return{view:"rig"}}
 if(key==="hdmon"){if(/identity|weight/.test(n)){body({noveins:true});marker([front(1.3,.03)],"Weight, blood pressure, pulse, temperature");return{view:"body",focus:front(1.2)}}
  const k=/access/.test(n)?["pt"]:/pressure and pulse/.test(n)?["pt"]:/flow, arterial/.test(n)?["pump","vc","dz"]:/fluid removed, dia/.test(n)?["dy","dz"]:["pt","dy"];hdScene(k,/problems/.test(n)?[]:["art","tp","bl","up","ven","di","do"]);return{view:"rig"}}
 /* cleaning and maintenance */
 const made=hdScene(/surfaces/.test(n)?["dy","hep","ad"]:/pathway/.test(n)?["dy","dz"]:/monitors/.test(n)?["pump","ad","dy"]:[],/pathway/.test(n)?["di","do"]:[]);
 if(/spill/.test(n)){const s=cyl(.16,.006,std(0xb3262f,{emissive:0x500000}),[-.2,0,.3]);tag(s,"Blood spill: act at once");ring([-.2,.05,.3],.19)}
 if(/water/.test(n)){const w=tank([.95,.3,.3]);glow(w);tag(w,"Water treatment plant")}return{view:"rig"}}
/* ---------- labels, camera, loop ---------- */
function tag(o,text,warn){const e=document.createElement("span");e.textContent=text;e.className=warn?"w":"";tags.push({o,e})}
function place(){const W=box.clientWidth,H=box.clientHeight,used=[],v=V();tags.forEach(t=>{t.o.getWorldPosition(v);v.project(cam);if(!t.e.parentNode)box.querySelector(".lb").append(t.e);
 const w=t.e.offsetWidth,h=t.e.offsetHeight;let x=Math.min(W-w-6,Math.max(6,(v.x+1)/2*W-w/2)),y=Math.min(H-h-6,Math.max(6,(1-v.y)/2*H-h-16));
 for(let n=0;n<12&&used.some(u=>x<u[0]+u[2]&&x+w>u[0]&&y<u[1]+u[3]&&y+h>u[1]);n++)y=y+h+4>H-h?6:y+h+4;used.push([x,y,w,h]);t.e.style.transform=`translate(${x}px,${y}px)`})}
function view(name,f){const a=cam.aspect||1,fit=(w,h)=>Math.max(h,w/a)/(2*Math.tan(cam.fov*Math.PI/360))*1.1;let t,d,dir=V(0,.05,1);
 if(name==="body"){t=V(0,.9,0);d=fit(.9,1.85)}else if(name==="rig"){t=V(0,.95,0);d=fit(2.75,2.0)}else if(name==="arm"){t=V(f[0],f[1],f[2]);d=fit(.2,.23);dir=V(f[0]>0?.45:-.45,.05,1)}
 else if(name==="both"){t=V(0,1,0);d=fit(.85,.6)}else if(name==="abd"){t=V(f[0],f[1],f[2]);d=fit(.42,.42)}else if(name==="chest"){t=V(-.15,1.14,0);d=fit(.9,.7)}else if(name==="tray"){t=V(-.42,1.0,.12);d=fit(.6,.5);dir=V(-.1,.55,1)}else if(name==="pd"){t=V(-.24,.9,.05);d=fit(1.0,1.75)}else{t=V(-.5,.8,.1);d=fit(1.3,1.6)}
 return{t,p:t.clone().add(dir.normalize().multiplyScalar(d))}}
let zt=0;
function closeUp(){const g=view(...current);if(current[0]==="arm"){goal={t:g.t,p:g.t.clone().lerp(g.p,.6)};return}
 const b=new T3.Box3(),v=V();tags.forEach(q=>{if(q.e.className==="w")return;const o=new T3.Box3().setFromObject(q.o);if(o.isEmpty())b.expandByPoint(q.o.getWorldPosition(v));else b.union(o)});if(b.isEmpty())return;
 const c=b.getCenter(V()),z=b.getSize(V()),d=Math.max(z.y,z.x/(cam.aspect||1),.3)*2.3,dir=g.p.clone().sub(g.t);if(d<dir.length())goal={t:c,p:c.clone().add(dir.setLength(d))}}
function init(){if(R)return true;try{R=new T3.WebGLRenderer({antialias:true,alpha:true});}catch(e){return false}R.setPixelRatio(Math.min(devicePixelRatio,1.75));
 scene=new T3.Scene();cam=new T3.PerspectiveCamera(36,1,.02,50);scene.add(new T3.HemisphereLight(0xdfeaff,0x1a2238,.95));const k=new T3.DirectionalLight(0xffffff,.75);k.position.set(2,3,3);scene.add(k);const r=new T3.DirectionalLight(0x7fb0ff,.4);r.position.set(-3,1,-2);scene.add(r);
 ctl=new T3.OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.enablePan=false;ctl.addEventListener("start",()=>{goal=null;clearTimeout(zt)});
 document.head.insertAdjacentHTML("beforeend","<style>#pv canvas{opacity:1!important;visibility:visible!important;position:absolute;inset:0;width:100%!important;height:100%!important;touch-action:none}#pv .lb{position:absolute;inset:0;pointer-events:none;overflow:hidden}#pv .lb span{position:absolute;left:0;top:0;max-width:170px;padding:3px 9px;border-radius:10px;font:600 12px/1.3 Manrope,sans-serif;background:rgba(8,16,36,.86);color:#fff;border:1px solid #ffd21f}#pv .lb span.w{border-color:#ff5a4d;background:rgba(90,12,12,.9)}#stage.proc #pv{inset:56px 4px 4px}@media(min-width:900px){#stage.proc #pv{left:190px}}</style>");return true}
let t0=0,current="";
function loop(now){raf=requestAnimationFrame(loop);if(!box||!box.isConnected||box.hidden||!box.clientWidth)return;const W=box.clientWidth,H=box.clientHeight,c=R.domElement;
 if(c._w!==W||c._h!==H){c._w=W;c._h=H;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();if(current){const g=view(...current);cam.position.copy(g.p);ctl.target.copy(g.t);goal=null}}
 const t=(now-t0)/1000;ticks.forEach(f=>f(Math.max(0,t)));
 if(goal){cam.position.lerp(goal.p,.09);ctl.target.lerp(goal.t,.09);if(cam.position.distanceTo(goal.p)<.004)goal=null}
 ctl.update();R.render(scene,cam);place()}
function wipe(){if(world){scene.remove(world);world.traverse(o=>{if(o.geometry&&!Object.values(cache).includes(o.geometry)&&!o.userData.label)o.geometry.dispose()})}world=new T3.Group();scene.add(world);ticks=[];tags=[];named={};box.querySelector(".lb").innerHTML=""}
window.P3D={show(container,key,i,P){box=container;if(!init()){box.textContent="The 3D view is not available on this device.";return}
 if(R.domElement.parentNode!==box){box.innerHTML="";box.append(R.domElement);box.insertAdjacentHTML("beforeend",'<div class="lb"></div>');R.domElement._w=0}
 wipe();t0=performance.now();let v;
 if(P.rows){PRD=TOP.pr_session.proc.d;v=table(key,P.rows[i]);current=[v.view,v.focus]}
 else{const[,lit,fl,sh]=P.s[i].split("|").map((x,k)=>k?x.split(",").filter(Boolean):x);
  if(key==="pr_capd"){capd(lit,fl,sh);current=[lit.length===1&&lit[0]==="ab"?"abd":"pd",[-.08,.98,.12]]}
  else if(key==="pr_cycler"){cycler(lit,fl,sh);current=["cyc"]}
  else if(P.d.n.n0){v=bedside(key,i);current=[v.view,v.focus]}
  else{rig(null,P.d,lit,fl,sh);current=["rig"]}}
 const g=view(...current);if(!ctl.target.lengthSq()){cam.position.copy(g.p);ctl.target.copy(g.t)}else goal=g;
 clearTimeout(zt);zt=setTimeout(closeUp,1300);if(!raf)raf=requestAnimationFrame(loop)}};
/* turn the chosen tables into 3D lessons */
["hdcomp","hdmon","hdalarm","pdfluid","p4_hbv","p4_modes","p4_clean","modes"].forEach(k=>{const T=TOP[k];if(!T||!T.tbl)return;const d=document.createElement("div");d.innerHTML=T.tbl;const rows=[...d.querySelectorAll("tr")].map(r=>[...r.cells].map(c=>c.textContent));const head=rows.shift();
 LESSON[k]=rows.map(r=>{const why=Object.entries(LESSONROW[k==="modes"?"p4_modes":k]||{}).find(([w])=>r[0].toLowerCase().includes(w));
  const said={hdcomp:()=>`${r[0]}. What you may see: ${r[1]}. ${why?why[1]:""} What you do, telling the nurse or doctor: ${r[2]}.`,hdmon:()=>`We check ${r[0].toLowerCase()}. When? ${r[1]}. Compare each reading with the one before, because a change tells us more than a single number.`,
  hdalarm:()=>`The ${r[0].toLowerCase()} alarm watches this: ${r[1].toLowerCase()}. ${why?why[1]:""} When it sounds, look at the patient first, then find the cause, and only then reset.`,pdfluid:()=>`${r[0]}. ${r[1]}. ${why?why[1]:""}`,
  p4_hbv:()=>`${r[0]}. For hepatitis B: ${r[1]}. For hepatitis C: ${r[2]}. Use universal precautions for every patient, whatever the test says.`,p4_modes:()=>`${r[0]}. The main way it clears is ${r[1].toLowerCase()}. ${why?why[1]:""} Fluids used: ${r[2]}.`,p4_clean:()=>`${r[0]}. When: ${r[1]}. How: ${r[2]}. Write down what you cleaned and checked.`,modes:()=>`${r[0]}. ${why?why[1]:""} Diffusion, moving from high to low concentration: ${r[1]}. Convection, solutes dragged along with water: ${r[2]}. Replacement fluid: ${r[3]}.`}[k];return said()});
 T.table=T.tbl;delete T.tbl;T.proc={m:T.m,t:T.t,rows,head,d:{n:{}},s:rows.map(r=>r.join(" · ")+"|||")}});
})();
