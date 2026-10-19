/* ================= UNDO after removing a quotation ================= */
/* The one destructive delete in the site is Remove in My quotations. It offers Undo in the toast (#s7toast) for a few seconds.
   Memory only: nothing is stored, and only the last removal can be undone. Joined after stage7.js (where s7toast is) and before savedwork.js. */
const UD12={cur:null};
const UD12MSG={ok:"Put back in My quotations.",have:"It’s already back in My quotations.",full:"Couldn’t put it back: My quotations is full.",fail:"Couldn’t put it back: this browser didn’t keep it."};
/* any other toast takes the place of the offer, so its Undo is gone */
const _s7toast_ud12=s7toast;
s7toast=function(html,o){if(!(o&&o.ud12))UD12.cur=null;return _s7toast_ud12(html,o)};
/* msg: what happened. restore(): puts it back and returns "ok", "have", "full" or "fail". back(): the element focus returns to afterwards.
   kb: Remove was pressed from the keyboard. Then focus goes to Undo and the offer waits while it has focus; after a mouse or tap it stays on the list and the offer only waits while the pointer is over it. */
function undoOffer(msg,restore,back,kb){UD12.cur={restore,back};
 s7toast('<p class="mono">My quotations</p><p>'+esc(msg)+'</p><p><button type="button" class="small-btn" data-ud12>Undo</button></p>',{ms:8000,hold:true,ud12:true});
 const b=$("#s7toast [data-ud12]");if(kb&&b)b.focus({preventScroll:true});else undoFocus(back)}
function undoClose(){const t=$("#s7toast");if(t)t.hidden=true;clearTimeout(s7toast.h);UD12.cur=null}
/* a pending Undo that no longer makes sense (the quotation was removed again from the bank) */
function undoCancel(){if(!UD12.cur)return;const open=$("#s7toast [data-ud12]");UD12.cur=null;if(open)undoClose()}
/* focus goes to back(); when that gives nothing (the pupil has moved to another tab), to the My quotations tab, then to the heading of the view. Never left on the page body. */
function undoFocus(back){let el=back&&back();
 if(!el||!el.isConnected){el=$('[data-qv="mine"]');if(!el||!el.offsetParent)el=document.querySelector(".view:not([hidden]) h1,.view:not([hidden]) h2")}
 if(el){if(!/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)&&!el.hasAttribute("tabindex"))el.setAttribute("tabindex","-1");el.focus({preventScroll:true})}}
document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-ud12]");if(!b)return;
 const c=UD12.cur;if(!c)return;UD12.cur=null;
 const r=c.restore(),msg=UD12MSG[r]||UD12MSG.fail;
 s7toast('<p class="mono">My quotations</p><p>'+esc(msg)+'</p>');   /* shown for a moment, and read out: the toast is a live region */
 undoFocus(c.back)});
document.addEventListener("keydown",ev=>{if(ev.key!=="Escape"||!UD12.cur)return;
 const t=$("#s7toast");if(!t||t.hidden||document.querySelector("dialog[open]"))return;
 if(!t.contains(document.activeElement))return;   /* only from inside the toast: Escape elsewhere belongs to the menu or panel that is open */
 const c=UD12.cur;undoClose();undoFocus(c.back)});
