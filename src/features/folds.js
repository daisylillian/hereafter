/* ================= FOLDED TOOLS (25 Dec 2026) =================
   Long pages open with their main part; the smaller tools after it wait behind a one-line heading that says what is inside.
   The tools redraw themselves, so the heading is put back whenever a page's children change. Open ones stay open for the visit. */
const FD={open:new Set(),L:{
 "quotes-body":[[".ev12","Weigh the evidence","Find a line that argues against a claim, then choose the best of three."],[".cl12","Interpretation clinic","Mend a claim that is too sure of itself."]],
 "know-body":[[".cb12","Closed-book precision","Say the line from memory, then check it against the text."],[".rq12","Remembered line, new question","A line you know, and a question you did not expect."]],
 "aos-body":[[".ao-model","One paragraph, every AO","See where each mark is earned."],["#ao-spot","Spot the AO","Ten sentences: which objective does each one show?"],[".ao-levels:not(.ao-finish)","What each level sounds like","AQA’s six levels, from simple to convincing."],[".ao-finish","Before you finish","Six questions for the last few minutes."]],
 "plan-out":[[".pt12","Does the plan hold together?","Read your argument without its evidence."],[".rv12","Draft, revise, compare","Write one paragraph, mend one thing, and see what changed."]]}};
function fdMount(id){const b=document.getElementById(id);if(!b)return;FD.L[id].forEach(([sel,t,hint],i)=>{const n=b.querySelector(":scope > "+sel);if(!n||n.querySelector(":scope > .fd-b"))return;
 const k=id+i,on=FD.open.has(k),h=document.createElement("button");h.type="button";h.className="fd-b";h.dataset.fd=k;h.setAttribute("aria-expanded",on);
 h.innerHTML='<span class="fd-t"><b>'+t+'</b><span>'+hint+'</span></span><span class="hs5-tw mono" aria-hidden="true">'+(on?"Close":"Open")+'</span><span class="sr-only fd-sr">'+(on?"Close "+t:"")+'</span>';
 n.classList.add("fd");n.classList.toggle("fd-shut",!on);n.prepend(h)})}
Object.keys(FD.L).forEach(id=>{const go=()=>{const b=document.getElementById(id);if(b&&!b._fd){b._fd=1;fdMount(id);new MutationObserver(()=>fdMount(id)).observe(b,{childList:true})}};go();
 /* plan-out is made each time the Plan page is drawn */
 if(id==="plan-out")new MutationObserver(go).observe($("#plan-body"),{childList:true})});
document.addEventListener("click",ev=>{const h=ev.target instanceof Element&&ev.target.closest(".fd-b");if(!h)return;const on=h.getAttribute("aria-expanded")!=="true",k=h.dataset.fd;
 on?FD.open.add(k):FD.open.delete(k);h.setAttribute("aria-expanded",on);h.parentElement.classList.toggle("fd-shut",!on);h.querySelector(".hs5-tw").textContent=on?"Close":"Open";h.querySelector(".fd-sr").textContent=on?"Close "+h.querySelector("b").textContent:""});
/* Plan on a phone or tablet: its four boxes one at a time */
const PLT={i:0,n:["Extract","Whole play","Context","My argument"]};
function plTabs(){const g=document.querySelector("#plan-out>.plan-grid");if(!g)return;g.dataset.pl=PLT.i;const n=document.createElement("nav");n.className="pl-tabs";n.setAttribute("aria-label","Parts of the plan");
 n.innerHTML=PLT.n.map((t,i)=>'<button type="button" data-pltab="'+i+'" aria-pressed="'+(i===PLT.i)+'">'+t+'</button>').join("");g.before(n)}
{const _pt=renderPlanOut;renderPlanOut=function(){const v=_pt.apply(this,arguments);plTabs();return v}}
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-pltab]");if(!b)return;PLT.i=+b.dataset.pltab;document.querySelector("#plan-out>.plan-grid").dataset.pl=PLT.i;document.querySelectorAll("[data-pltab]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
/* The scene's heading and its picture share a line on a laptop (44-scale.css), so the first lines of the play come sooner */
{const _rr=renderRead;renderRead=function(){const v=_rr.apply(this,arguments),t=document.querySelector("#read-body .rd-page>.rd-top"),f=t&&t.nextElementSibling;
 if(f&&f.classList.contains("vig-read")){const h=document.createElement("div");h.className="rd-hd";t.before(h);h.append(t,f)}return v}}
/* Trace on a phone: the 26 threads wait behind one button, so that the thread itself comes first */
{const _rp=renderPicker;renderPicker=function(){const v=_rp.apply(this,arguments),p=$("#picker");let b=$("#pk-b");
 if(!b){b=document.createElement("button");b.type="button";b.id="pk-b";b.className="btn";b.setAttribute("aria-controls","picker");p.before(b);b.addEventListener("click",()=>pkOpen(b.getAttribute("aria-expanded")!=="true"))}
 pkOpen(!S.trace);return v}}
function pkOpen(on){const b=$("#pk-b");if(!b)return;b.setAttribute("aria-expanded",on);b.textContent=on?"Hide the list":"Choose another character, theme or motif";$("#picker").classList.toggle("pk-on",on)}
