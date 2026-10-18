/* ================= READING PREFERENCES ================= */
/* The Settings panel (#display-panel): quick set-ups, plus proxies for Present and Recall. Not a stage patch: no existing function is wrapped.
   The real buttons (#t-present, #t-recall, #t-clear) keep their ids and handlers; the panel's copies call those handlers directly
   (calling .click() on #t-present would reach the core "click outside closes the panel" rule, because #t-present sits outside the panel).
   Class (data-yr) and Read at (data-depth) are duplicated buttons that applyYear and setDepth already keep in step. */
function rp9Sync(){document.querySelectorAll("[data-rp9t]").forEach(b=>{const t=document.getElementById(b.dataset.rp9t);if(t)b.setAttribute("aria-pressed",t.getAttribute("aria-pressed")==="true"?"true":"false")});fr9Sync()}
function rp9Tog(id,on){const t=document.getElementById(id);if(t&&(t.getAttribute("aria-pressed")==="true")!==on&&t.onclick)t.onclick.call(t)}
function rp9Preset(k){let m="";
 if(k==="first"){applyYear(9,true);setDepth(1);fr9Set(true);m="Quick set-up: first time through. Year 9, Read at Story, and First reading on."}
 else if(k==="gcse"){applyYear(10,true);setDepth(2);fr9Set(false);m="Quick set-up: revising for GCSE. GCSE, Read at Study, and First reading off."}
 else if(k==="plain"){rp9Tog("t-clear",true);applyCalm(true);applySpacing("wide");m="Quick set-up: plain and steady. Clear reading and Calmer motion are on, and spacing is Wide."}
 else if(k==="board"){rp9Tog("t-present",true);applyCalm(true);m="Quick set-up: on the board. Present and Calmer motion are on."}
 else return;
 rp9Sync();try{menuCur9()}catch(e){}requestAnimationFrame(fitDisp);announce(m)}
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 if(t.closest("[data-rp9-close]")){const pn=document.getElementById("display-panel"),b=document.getElementById("t-display");pn.hidden=true;b.setAttribute("aria-expanded","false");b.focus();return}
 const p=t.closest("[data-rp9]");if(p){rp9Preset(p.dataset.rp9);return}
 const x=t.closest("[data-rp9t]");if(x){const r=document.getElementById(x.dataset.rp9t);if(r&&r.onclick)r.onclick.call(r);rp9Sync();try{menuCur9()}catch(e){}requestAnimationFrame(fitDisp);return}
 if(t.closest("#t-display"))rp9Sync()});
/* Escape closes the panel and puts focus back on its button, also from a control inside the panel */
document.addEventListener("keydown",ev=>{if(ev.key!=="Escape")return;const pn=document.getElementById("display-panel"),b=document.getElementById("t-display");
 if(!pn||pn.hidden||document.querySelector("dialog[open]"))return;
 const a=document.activeElement;if(!(pn.contains(a)||a===b))return;
 pn.hidden=true;b.setAttribute("aria-expanded","false");b.focus();ev.stopPropagation()},true);
