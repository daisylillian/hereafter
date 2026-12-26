/* ================= KEEP THE KEYBOARD'S PLACE ================= */
/* Most buttons redraw the part of the page they stand in, which throws away the focused button: Tab then starts again from the top.
   After a key press (never a mouse click), if the focus has fallen to the body, it goes back to the same button in the new drawing;
   if that button has gone, to the next control in the same place; on a new page, to its heading. */
function kfMark(e){return e.id?"#"+e.id:e.tagName+[...e.attributes].filter(a=>/^data-(?!was)/.test(a.name)).map(a=>a.name+"="+a.value).sort().join("|")}
function kfList(){const v=document.querySelector(".view:not([hidden])")||document;return [...v.querySelectorAll('button:not([disabled]),a[href],select,input,textarea,[role="button"][tabindex]')].filter(e=>e.getClientRects().length)}
function kfBack(was){if(document.activeElement!==document.body&&document.activeElement)return;if(document.querySelector("dialog[open]"))return;
 let t=null;if(was.view===S.view&&was.hash===location.hash.split("-")[0]){const L=kfList(),same=L.filter(e=>kfMark(e)===was.mark);t=same[Math.min(was.nth,same.length-1)]||L.find(e=>e.classList.contains(was.cls)&&was.kind&&e.hasAttribute(was.kind))||L[Math.min(was.at,L.length-1)]}
 if(!t){t=[...document.querySelectorAll(".view:not([hidden]) :is(h1,h2,h3)")].find(e=>e.getClientRects().length);if(t&&!t.hasAttribute("tabindex"))t.tabIndex=-1}
 if(t)t.focus({preventScroll:was.view===S.view})}
/* some pages finish drawing a moment later, and copying borrows the focus, so look twice */
function kfSoon(was){setTimeout(()=>kfBack(was),0);setTimeout(()=>kfBack(was),60)}
/* on window, in the capture phase, and early in the manifest: several handlers stop the event */
window.addEventListener("click",ev=>{if(ev.detail!==0||!ev.isTrusted)return;const e=document.activeElement;if(!e||e===document.body)return;const L=kfList(),mark=kfMark(e),d=[...e.attributes].find(a=>/^data-/.test(a.name));
 const was={mark,nth:L.filter(x=>kfMark(x)===mark).indexOf(e),at:L.indexOf(e),cls:e.classList[0]||"-",kind:d&&d.name,view:S.view,hash:location.hash.split("-")[0]};if(was.at<0)return;kfSoon(was)},true);
window.addEventListener("change",ev=>{const e=ev.target;if(!e.matches||!e.matches("select"))return;const L=kfList(),mark=kfMark(e);const was={mark,nth:L.filter(x=>kfMark(x)===mark).indexOf(e),at:L.indexOf(e),cls:"-",view:S.view,hash:location.hash.split("-")[0]};if(was.at>=0)kfSoon(was)},true);
