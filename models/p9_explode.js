/* Explode view: moves each part out from the centre and draws a thin line back to where it belongs. */
(function(){
let owner=null,homes=[],lines=null,on=false,oldCut="0";
const btn=document.createElement("button");btn.className="ghost glass";btn.id="xex";btn.textContent="Explode";btn.hidden=true;
const slider=()=>document.querySelector('input[aria-label="Cut depth"]');
const setCut=v=>{const i=slider();if(i){i.value=v;i.oninput()}};
function drop(){if(lines){scene.remove(lines);lines.geometry.dispose();lines=null}homes.forEach(([o,p])=>o.position.copy(p));homes=[];on=false;btn.textContent="Explode"}
function explode(){
 const i=slider();oldCut=i?i.value:"0";setCut(0);model.updateMatrixWorld(true);
 const boxes=parts.map(p=>new THREE.Box3().setFromObject(p)),all=boxes.reduce((a,b)=>a.union(b),new THREE.Box3()),mid=all.getCenter(new THREE.Vector3()),pts=[];
 parts.forEach((p,k)=>{const c=boxes[k].getCenter(new THREE.Vector3()),to=c.clone().sub(mid).multiplyScalar(.6).add(c),move=to.clone().sub(c);
  const w=p.getWorldPosition(new THREE.Vector3()).add(move);homes.push([p,p.position.clone()]);p.position.copy(p.parent.worldToLocal(w));p.updateMatrixWorld(true);
  if(move.length()>all.getSize(new THREE.Vector3()).length()*.02)pts.push(c,to)});
 lines=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x7dd3fc,transparent:true,opacity:.8}));scene.add(lines);
 on=true;btn.textContent="Put back together"}
btn.onclick=()=>{if(on){drop();setCut(oldCut)}else explode();cam.position.sub(ctl.target).multiplyScalar(on?1.3:1/1.3).add(ctl.target);ctl.update()};
setInterval(()=>{const bar=document.getElementById("xt");if(bar&&!btn.parentNode)bar.append(btn);
 if(owner!==model){drop();owner=model}
 btn.hidden=!(model&&parts.length>1&&parts.length<=150)},300);
/* moving the cut slider puts the parts back first */
document.addEventListener("input",e=>{if(on&&e.isTrusted&&e.target===slider()){const v=e.target.value;drop();setCut(v)}},true);
})();
