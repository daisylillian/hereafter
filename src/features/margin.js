/* ================= METHODS IN THE MARGIN (25 Dec 2026) =================
   Three methods for each scene (MARGIN, src/content/22-margin.js), printed beside the line on a wide page and folded under it on a narrow one,
   each with the quotation's own woodcut where it has one. Left out of a First reading and of learning lines. The switch lasts for the visit. */
const MG={on:true,wide:matchMedia("(min-width:1240px)")};
const mgPlate=w=>{const f=mpNorm(w),q=QB.find(q=>mpNorm(q.q.t).includes(f));return q&&qPlate(q.q.t)||qPlate(w)};
function mgMount(){const s=PLAY[R.si],L=s&&MARGIN[s.id],box=$("#rd-text"),tools=document.querySelector("#read-body .rd-tools");if(!L||!box||frOn())return;
 if(tools){const b=document.createElement("button");b.type="button";b.className="tog";b.dataset.mg="";b.setAttribute("aria-pressed",MG.on);b.title="Three methods to name, beside their lines";b.textContent="Margin notes";const o=tools.querySelector("[data-rdec]");if(o)o.after(b);else tools.append(b)}
 if(!MG.on||R.cue)return;box.classList.add("has-mg");
 L.forEach(([w,n,t])=>{const ri=s.r.findIndex(r=>(r[0]==="v"||r[0]==="p")&&r[1].includes(w)),row=box.querySelector('[data-r="'+ri+'"]');if(!row)return;const P=mgPlate(w),d=document.createElement("details");
  d.className="mg"+(row.classList.contains("bt-off")?" bt-off":"");d.open=MG.wide.matches;d.dataset.bt=row.dataset.bt||"";
  d.innerHTML='<summary><span>'+esc(n)+'</span></summary><div class="mg-b">'+(P?'<div class="mg-p" aria-hidden="true">'+qpSVG(P,1)+'</div>':"")+'<p><q>'+verse(w)+'</q> '+esc(t).replace(/\*(.+?)\*/g,"<i>$1</i>")+'</p></div>';
  if(MG.wide.matches)row.before(d);else row.after(d)})}
{const _rr=renderRead;renderRead=function(){const v=_rr.apply(this,arguments);mgMount();return v}}
MG.wide.addEventListener("change",()=>{if(S.view==="read")renderRead()});
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-mg]");if(!t)return;ev.stopImmediatePropagation();MG.on=!MG.on;const y=scrollY;renderRead();scrollTo(0,y);const b=document.querySelector("[data-mg]");if(b)b.focus({preventScroll:true})},true);
/* a glossed phrase is a span (core/09): Enter and Space open it, as they would a button */
document.addEventListener("keydown",ev=>{const t=ev.target;if((ev.key==="Enter"||ev.key===" ")&&t instanceof Element&&t.matches("span.gw")){ev.preventDefault();ev.stopImmediatePropagation();t.click()}},true);
/* on a phone the reading tools fold into one line, so that the play starts sooner */
const RTF={open:false,ph:matchMedia("(max-width:640px)")};
{const _rr=renderRead;renderRead=function(){const v=_rr.apply(this,arguments),t=document.querySelector("#read-body .rd-tools");
 if(t&&RTF.ph.matches){const d=document.createElement("details");d.className="rt-fold";d.open=RTF.open;d.innerHTML="<summary>Reading tools</summary>";t.before(d);d.append(t);d.addEventListener("toggle",()=>{RTF.open=d.open})}return v}}
