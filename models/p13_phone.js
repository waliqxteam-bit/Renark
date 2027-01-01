/* Phone layout: four small buttons under the 3D view, other controls in the panel, panel drags down. */
addEventListener("load",()=>setTimeout(()=>{const mq=matchMedia("(max-width:899px)");if(!mq.matches)return;
const q=s=>document.querySelector(s),V=q("#viewer"),P=q("#panel"),S=q("#stage"),play=q("#xplay"),rv=q("#rv");
document.head.insertAdjacentHTML("beforeend",`<style>
#viewer #stage #xt{top:auto;bottom:8px;right:8px;flex-direction:row;align-items:center;gap:8px}
#stage #xz{display:flex;flex-direction:row;gap:8px}#stage.flat #xz{display:none}
#stage #xt button,#stage.ready #rv,#stage #rv{width:44px;height:44px;min-height:44px;padding:0;justify-content:center;border-radius:50%;font-size:0}
#stage #xin,#stage #xout{font-size:22px!important}
#stage #rv,#stage.ready #rv{left:8px;right:auto;bottom:8px;display:flex;align-items:center}#rv svg{width:20px;height:20px}
#stage.proc #rv,#viewer #stage.flat #rv,#viewer #stage.flat #xt{display:none}
#xplay::before{content:"▶";font-size:15px}#xplay.on::before{content:"■"}
#stage #xc{bottom:60px}#stage .note{bottom:60px}
#tools{flex:none;padding:0 20px;max-height:40%;overflow-y:auto}
#tools #fx,#tools>div{position:static!important;flex-direction:row!important;flex-wrap:wrap}
#tools #xex{display:none}
#exl{display:block;text-align:center;font-size:10px;letter-spacing:.2em;opacity:.55;padding-top:2px}
#exl input{display:block;width:100%;height:22px;margin:0;background:none;-webkit-appearance:none;appearance:none}
#exl input::-webkit-slider-runnable-track{height:1px;background:currentColor}
#exl input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:5px;margin-top:-2px;border-radius:3px;background:#12877f}
#exl input::-moz-range-track{height:1px;background:currentColor}
#viewer#viewer.low{--panelh:92px}#viewer.low .panel{height:92px}.low #pane,.low #tools{display:none}
.grab,#tabs{touch-action:none}</style>`);
P.insertBefore(Object.assign(document.createElement("div"),{id:"tools"}),q("#pane"));const tools=q("#tools");
tools.insertAdjacentHTML("beforeend",'<label id="exl" hidden><input type="range" min="0" max="100" value="0" aria-label="Explode">explode</label>');
const exl=q("#exl"),r=exl.firstElementChild;let drag=false;
const isOn=b=>b.textContent.startsWith("Put");
r.oninput=()=>{drag=true;const b=q("#xex");if(b&&(r.value>50)!==isOn(b))b.click()};r.onchange=()=>{drag=false;r.value=r.value>50?100:0};
play.setAttribute("aria-label","Play lesson");rv.setAttribute("aria-label","Restart view");
/* panel: 0 = tabs only, 1 = normal, 2 = tall */
const level=()=>V.classList.contains("low")?0:P.classList.contains("big")?2:1;
const go=n=>{n=Math.max(0,Math.min(2,n));V.classList.toggle("low",!n);P.classList.toggle("big",n===2);setTimeout(()=>dispatchEvent(new Event("resize")),320)};
let y=null,moved=false;
P.addEventListener("pointerdown",e=>{moved=false;y=e.target.closest("#grab,#tabs")?e.clientY:null});
addEventListener("pointerup",e=>{if(y===null)return;const d=e.clientY-y;y=null;if(Math.abs(d)>30){moved=true;go(d>0?(d>160?0:level()-1):level()+1)}});
let ty=null;const pane=q("#pane");
pane.addEventListener("touchstart",e=>ty=pane.scrollTop<=0?e.touches[0].clientY:null,{passive:true});
pane.addEventListener("touchend",e=>{if(ty!==null&&e.changedTouches[0].clientY-ty>90)go(level()-1);ty=null},{passive:true});
q("#grab").onclick=()=>{if(!moved)go(level()===1?2:1)};
q("#tabs").addEventListener("click",()=>{if(!moved&&!level())go(1)});q("#vParts").addEventListener("click",()=>go(1));
let last;setInterval(()=>{
 if(V.hidden){last=null;return}if(tk!==last){last=tk;go(q("#t-3d").getAttribute("aria-selected")==="true"?0:1)}
 play.classList.toggle("on",play.textContent.startsWith("Stop"));
 const b=q("#xex"),m=[...S.children].find(d=>d.style.top==="64px"),on3=q("#t-3d").getAttribute("aria-selected")==="true";
 [b,q("#fx"),q("#x3d"),m].forEach(e=>{if(e&&e.parentNode!==tools)tools.append(e)});
 tools.style.display=on3?"":"none";exl.hidden=!b||b.hidden;if(b&&!drag)r.value=isOn(b)?100:0},200)}));
/* Procedures: dark 3D stage, slim symbol controls, panel always reachable, nav labels inside the pill. */
addEventListener("load",()=>setTimeout(()=>{const q=s=>document.querySelector(s),P=q("#panel"),pane=q("#pane");
document.head.insertAdjacentHTML("beforeend",`<style>
#viewer #stage.proc{top:64px;background:radial-gradient(100% 100% at 50% 40%,#12294a,#050b16);border-radius:18px;--text-strong:#eaf2ff;--text-muted:#a9bdd6;--bg-0:#0c1a2e;--border:#3a5273}
#stage{isolation:isolate}.panel{z-index:6}#viewer{overflow:clip}
@media(max-width:899px){#pill button,#pill button *{font-size:10px!important;letter-spacing:-.01em}
#pane .ctrl{display:none}
#pbar{display:flex;justify-content:center;gap:18px;flex:none;padding:4px 0;border-bottom:1px solid #8884}
#pbar[hidden],.low #pbar{display:none}
#pbar button{width:40px;height:32px;border:0;border-radius:16px;background:none;color:inherit;font-size:14px}
#pbar [data-x=play]{background:#12877f;color:#fff}}</style>`);
dispatchEvent(new Event("resize"));
if(!matchMedia("(max-width:899px)").matches)return;
const bar=document.createElement("div");bar.id="pbar";bar.hidden=true;P.insertBefore(bar,pane);
bar.innerHTML=[["prev","⏮\uFE0E","Previous step"],["play","▶\uFE0E","Play"],["next","⏭\uFE0E","Next step"],["again","↻","Replay"]].map(([a,g,l])=>`<button data-x="${a}" aria-label="${l}">${g}</button>`).join("");
bar.onclick=e=>{const b=e.target.closest("button"),o=b&&pane.querySelector(`[data-p="${b.dataset.x}"]`);if(o)o.click()};
setInterval(()=>{const o=pane.querySelector('[data-p="play"]'),b=bar.children[1];bar.hidden=!o;if(!o)return;const on=o.textContent==="Pause";b.textContent=on?"⏸\uFE0E":"▶\uFE0E";b.setAttribute("aria-label",on?"Pause":"Play")},200)}));
