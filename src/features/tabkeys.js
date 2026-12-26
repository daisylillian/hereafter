/* ================= ARROW KEYS ON ROWS OF TABS ================= */
/* The Context tabs have their own handler (stage4.js). The Workshop's tools and the AO guide redraw when a tab is chosen, so the focus is put back on the new tab. */
document.addEventListener("keydown",ev=>{const step={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[ev.key];if((!step&&ev.key!=="Home"&&ev.key!=="End")||ev.metaKey||ev.ctrlKey||ev.altKey)return;
 const row=ev.target.closest&&ev.target.closest(".w8tools,.aostrip");if(!row||ev.target.getAttribute("role")!=="tab")return;
 const L=[...row.querySelectorAll('[role="tab"]')],i=L.indexOf(ev.target),k=ev.key==="Home"?0:ev.key==="End"?L.length-1:(i+step+L.length)%L.length,cls="."+row.classList[0];
 ev.preventDefault();ev.stopPropagation();L[k].click();const t=document.querySelector(cls+' [role="tab"][aria-selected="true"]');if(t)t.focus()});
