/* ================= UNDO after removing a quotation ================= */
/* The one destructive delete in the site is Remove in My quotations. It offers Undo in the toast (#s7toast) for a few seconds.
   Memory only: nothing is stored, and only the last removal can be undone. Joined after stage7.js (where s7toast is) and before savedwork.js. */
const UD12={cur:null};
const UD12MSG={ok:"Put back in My quotations.",have:"It’s already back in My quotations.",full:"Couldn’t put it back: My quotations is full.",fail:"Couldn’t put it back: this browser didn’t keep it."};
/* any other toast takes the place of the offer, so its Undo is gone */
const _s7toast_ud12=s7toast;
s7toast=function(html,o){if(!(o&&o.ud12))UD12.cur=null;return _s7toast_ud12(html,o)};
/* msg: what happened. restore(): puts it back and returns "ok", "have", "full" or "fail". back(): the element focus returns to afterwards. */
function undoOffer(msg,restore,back){UD12.cur={restore,back};
 s7toast('<p class="mono">My quotations</p><p>'+esc(msg)+'</p><p><button type="button" class="small-btn" data-ud12>Undo</button></p>',{ms:8000,hold:true,ud12:true});
 announce(msg+" Undo is available.");
 const b=$("#s7toast [data-ud12]");if(b)b.focus({preventScroll:true})}
function undoClose(){const t=$("#s7toast");if(t)t.hidden=true;clearTimeout(s7toast.h)}
function undoFocus(back){const el=back&&back();if(el&&el.isConnected)el.focus({preventScroll:true})}
document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-ud12]");if(!b)return;
 const c=UD12.cur;if(!c)return;UD12.cur=null;
 const r=c.restore(),msg=UD12MSG[r]||UD12MSG.fail;
 if(r==="ok")undoClose();else s7toast('<p class="mono">My quotations</p><p>'+esc(msg)+'</p>');
 announce(msg);undoFocus(c.back)});
document.addEventListener("keydown",ev=>{if(ev.key!=="Escape"||!UD12.cur)return;
 const t=$("#s7toast");if(!t||t.hidden||document.querySelector("dialog[open]"))return;
 const a=document.activeElement;if(!(t.contains(a)||a===document.body))return;
 const c=UD12.cur;UD12.cur=null;undoClose();undoFocus(c.back)});
