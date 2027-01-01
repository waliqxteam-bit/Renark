/* Detailed code-built models: anaemia and BP, PD catheter, PD cycler. Teaching models, not to scale. */
(function(){const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z||0);
const M=(c,r=.4,m=0,o)=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,clearcoat:.5,clearcoatRoughness:.3,...o}),
clear=(c=0xdcefff,op=.3)=>M(c,.08,0,{transparent:true,opacity:op,depthWrite:false}),steel=M(0xc3cbd6,.22,.85),white=M(0xf1f4f7,.35),dark=M(0x1f2a3c,.45,.2);
let G,part;
const P=(n,d)=>{part=new T.Group();part.userData={label:n,def:d+" TO CHECK."};part.name=n;G.add(part)};
const add=(g,m,x=0,y=0,z=0,rx=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);part.add(o);return o};
function box(w,h,d,m,x,y,z,r=.08){const s=new T.Shape(),a=w/2-r,b=h/2-r;[[a,b,0],[-a,b,1],[-a,-b,2],[a,-b,3]].forEach(([p,q,i])=>s.absarc(p,q,r,i*Math.PI/2,(i+1)*Math.PI/2));
 const g=new T.ExtrudeGeometry(s,{depth:Math.max(.01,d-r),bevelSize:r*.4,bevelOffset:-r*.4,bevelThickness:r/2,bevelSegments:4});g.center();return add(g,m,x,y,z)}
const cyl=(r,h,m,x,y,z,rx,rz,r2=r)=>add(new T.CylinderGeometry(r,r2,h,48),m,x,y,z,rx,rz);
const tube=(pts,r,m)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,"centripetal");add(new T.TubeGeometry(c,160,r,16),m);return c};
const lathe=(pts,m,x,y,z)=>add(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),48),m,x,y,z);
function face(w,h,x,y,z,draw){const c=document.createElement("canvas");c.width=512;c.height=Math.round(512*h/w);const k=c.getContext("2d");draw(k,512,c.height);add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}),x,y,z)}
const screen=(w,h,x,y,z,lines)=>face(w,h,x,y,z,(k,W,H)=>{k.fillStyle="#08182c";k.fillRect(0,0,W,H);lines.forEach(([t,s,c],i)=>{k.fillStyle=c;k.font=`600 ${s}px sans-serif`;k.fillText(t,28,H*(i+1)/(lines.length+.5))})});
const bag=(x,y,z,w,h,liq)=>{box(w,h,.16,clear(0xeaf6ff,.28),x,y,z);box(w*.86,h*.68,.11,M(liq,.15,0,{transparent:true,opacity:.75}),x,y-h*.1,z);box(w*.5,h*.22,.01,white,x,y+h*.12,z+.1,.02);cyl(.035,.14,white,x,y-h/2-.06,z)};
const S={};
S.y3_12_0=()=>{const skin=M(0xc98e6c,.65),cuff=M(0x24476f,.85);
 P("Upper arm","Where blood pressure is usually taken. Avoid the fistula arm.");
 lathe([[0,-1.7],[.3,-1.68],[.34,-1.2],[.42,-.3],[.47,.5],[.44,1.2],[.5,1.55],[.3,1.8],[0,1.82]],skin,-1.3,.2,0).rotation.z=Math.PI/2;
 P("Blood pressure cuff","Inflates around the upper arm, just above the elbow.");
 cyl(.53,1.05,cuff,-1.5,.2,0,0,Math.PI/2);[-.53,.53].forEach(d=>add(new T.TorusGeometry(.53,.03,12,64),dark,-1.5+d,.2,0).rotation.y=Math.PI/2);box(.75,.3,.04,M(0x3a628f,.9),-1.5,.34,.52,.02);
 P("Cuff tubing","Joins the cuff to the monitor.");tube([[-1.3,-.3,.3],[-1.2,-1,.6],[-.6,-1.45,.5],[-.2,-1.3,.3]],.045,dark);
 P("BP monitor","Shows systolic and diastolic pressure and pulse.");box(1.35,1.05,.45,white,.45,-1.2,0,.14);screen(1.05,.72,.45,-1.14,.29,[["SYS  128",74,"#7dffdc"],["DIA   82",74,"#7dffdc"],["PULSE 76",48,"#ffd36b"]]);cyl(.07,.05,M(0x2f7fe0),.95,-1.63,.24,Math.PI/2);
 P("ESA syringe barrel","Holds the erythropoiesis stimulating agent.");cyl(.17,1.15,clear(),1.45,.35,0);cyl(.14,.6,M(0xbfe3ff,.1,0,{transparent:true,opacity:.6}),1.45,.07,0);cyl(.28,.05,white,1.45,.95,0);for(let i=0;i<9;i++)box(i%2?.07:.12,.014,.01,dark,1.45,-.15+i*.1,.175,.004);
 P("ESA syringe plunger","Pushes the dose out.");cyl(.14,.1,dark,1.45,.43,0);cyl(.05,.95,white,1.45,.93,0);cyl(.2,.07,white,1.45,1.42,0);
 P("Needle","Gives the dose under the skin or into the line.");cyl(.06,.18,M(0xd9363e),1.45,-.31,0,0,0,.1);cyl(.016,.5,steel,1.45,-.65,0);
 P("Iron infusion bag","Intravenous iron refills iron stores.");bag(2.55,.75,0,.85,1.25,0x7a3b14);tube([[2.55,0,0],[2.6,-.7,.2],[2.3,-1.4,.2],[2.75,-1.7,0]],.025,clear(0x8a4a20,.8));
 P("Iron infusion bag","Intravenous iron refills iron stores.");cyl(.035,3.5,steel,3.15,-.05,-.1);box(.75,.07,.3,steel,2.8,1.68,-.1,.03);box(.8,.08,.4,dark,3.15,-1.82,-.1,.03);
 P("Red blood cell","Carries oxygen. Its number is low in anaemia.");[[.1,1.25,1],[.75,.75,.65],[-.45,.95,.55]].forEach(([x,y,k])=>{const o=lathe([[0,.07],[.14,.085],[.27,.15],[.37,.12],[.4,0],[.37,-.12],[.27,-.15],[.14,-.085],[0,-.07]],M(0xb3121f,.35),x,y,0);o.rotation.x=1.15;o.scale.setScalar(k)})};
S.o_pdcath=()=>{const slab=(x,w,c)=>box(w,3.5,.9,M(c,.7),x,0,-.55,.05);
 P("Abdominal wall","Skin, fat and muscle that the catheter passes through.");slab(-1.55,.22,0xd59a7b);slab(-1.1,.62,0xf0c95a);slab(-.5,.54,0xa3333c);for(let i=0;i<14;i++)box(.5,.035,.02,M(0x7d242e,.7),-.5,-1.6+i*.245,-.08,.01);slab(-.18,.08,0xf1d3cd);
 P("Peritoneal cavity","Space that holds the dialysate during a dwell.");box(2.2,3.5,.9,clear(0x8fd4ff,.14),.98,0,-.55);
 const path=[[-2.5,.25,.2],[-1.75,.8,.2],[-1.1,1.12,.2],[-.55,.95,.2],[-.1,.45,.2],[.35,-.25,.2],[.75,-.85,.2]];for(let i=0;i<=40;i++){const a=i/40*Math.PI*3.3,r=.45*(1-i/62);path.push([1.15-r*Math.cos(a),-1-r*Math.sin(a),.2+i*.006])}
 P("Peritoneal catheter","Soft silicone tube for filling and draining.");const c=tube(path,.085,M(0xf4f6f8,.25));tube(path.map(p=>[p[0],p[1],p[2]+.082]),.012,M(0x3a4756));cyl(.11,.3,M(0x2f6fe0),-2.55,.21,.2,0,1.05);
 const cf=(n,d,t)=>{P(n,d);const o=cyl(.17,.26,M(0x2fbf9f,.95),0,0,0);o.position.copy(c.getPointAt(t));o.quaternion.setFromUnitVectors(V(0,1,0),c.getTangentAt(t))};
 cf("Superficial cuff","External cuff under the skin, near the exit site.",.14);cf("Deep cuff","Internal cuff at the muscle. Seals and anchors.",.25);
 P("Exit site","Where the catheter leaves the skin. Check for redness or discharge.");add(new T.TorusGeometry(.14,.04,16,48),M(0xd9606a),-1.7,.82,.2).rotation.y=Math.PI/2;
 P("Side holes (tip)","Let fluid pass in and out, low in the pelvis.");for(let i=0;i<14;i++){const p=c.getPointAt(.62+i*.026);add(new T.SphereGeometry(.028,12,8),dark,p.x,p.y,p.z+.082)}};
S.o_cycler=()=>{P("Cycler control unit","Runs the exchanges and records volumes.");box(2.7,1.05,1.3,white,0,-.35,0,.2);box(2.72,.1,1.32,M(0x2f7f8f),0,-.66,0,.04);box(.75,.6,.05,M(0xaeb8c6),.82,-.3,.67,.05);[-.9,.9].forEach(x=>cyl(.11,.1,dark,x,-.92,.3));
 P("Cycler screen","Shows the phase, volumes and alarms.");box(1.4,.8,.08,dark,-.5,-.25,.69,.06);screen(1.28,.68,-.5,-.25,.75,[["FILL  cycle 2 of 5",48,"#7dffdc"],["Volume 2000 mL",44,"#fff"],["Dwell next",38,"#ffd36b"]]);
 P("Heater tray and bag","Warms fluid to about body temperature before filling.");box(2,.09,1.05,steel,0,.23,0,.03);bag(0,.55,0,1.6,.5,0x9fd8f5);
 P("Supply bags","Fresh PD solution.");[-2.45,-1.85].forEach(x=>{bag(x,.55,-.2,.5,.8,0x9fd8f5);tube([[x,.05,-.2],[x+.2,-.3,.3],[-1.3,-.55,.5]],.028,clear(0xbfe3ff,.75))});
 P("Patient line","Joins the cycler to the PD catheter.");tube([[.75,-.55,.7],[.9,-1.15,1],[.1,-1.55,1],[-1.2,-1.4,.8],[-2.3,-1.7,.6]],.04,white);cyl(.07,.22,M(0x2f6fe0),-2.38,-1.72,.58,0,1.3);
 P("Drain bag","Collects used dialysate. Check for cloudiness.");bag(2.15,-1.35,.2,.85,.9,0xf2dc7a);tube([[1.05,-.5,.7],[1.7,-.55,.75],[2.15,-.85,.2]],.04,clear(0xffe9a0,.8))};
window.P4SCN=window.P4SCN||{};for(const k in S){G=new T.Group();S[k]();P4SCN[k]=G}
})();
