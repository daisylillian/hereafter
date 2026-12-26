/* ================= EXTRACT: THE PAPER BESIDE THE TASK (25 Dec 2026) =================
   One step at a time (X.step 1-4, or 0 for all four). On a laptop the paper stays in view on the left and scrolls by itself; on a phone
   a button at the foot of the screen goes from the step to the extract and back. Nothing new is saved. */
const XS=[["Microscope","Pick quotations"],["Telescope","Link the whole play"],["Argument","Answer the question"],["Write","Against the clock"]];
X.step=1;if(innerWidth<1081)X.gloss=false; /* the glossary waits behind Show on a phone, so that the question is not far below the text */
function xStepBar(){return '<nav class="xs-bar" aria-label="Steps"><ol>'+XS.map((s,i)=>'<li><button type="button" data-xgo="'+(i+1)+'"'+(X.step===i+1?' aria-current="step"':"")+'><span class="xs-n">'+(i+1)+'</span><span><b>'+s[0]+'</b><span class="xs-s">'+s[1]+'</span></span></button></li>').join("")+'</ol></nav>'}
function xStepMount(){
 const b=$("#extract-body"),ol=b&&b.querySelector(".xsteps"),pap=b&&b.querySelector(".paper");if(!ol||!pap)return;
 const w=document.createElement("div");w.className="xs-wrap";pap.before(w);const r=document.createElement("div");r.className="xs-side";r.id="xs-side";w.append(pap,r);
 const q=pap.querySelector(".pq-lead");r.innerHTML=xStepBar()+(q?'<p class="xs-q">'+q.innerHTML+'</p>':"");r.append(ol);pap.id="x-paper";pap.tabIndex=-1;
 const f=document.createElement("div");f.className="xs-foot";r.append(f);
 const ao=[...b.children].find(n=>n.classList.contains("aobar"));if(ao)r.append(ao);
 const j=document.createElement("button");j.type="button";j.className="btn xs-jump";j.dataset.xjump="";b.append(j);
 /* the picture sits beside the heading on a laptop */
 const top=b.querySelector(".arc-top"),v=b.querySelector(".vig");if(top&&v){const h=document.createElement("div");h.className="xs-top";top.before(h);h.append(top,v)}
 xStepShow();
}
function xStepShow(){
 const r=$("#xs-side");if(!r)return;const all=!X.step;
 r.querySelectorAll(".xstep").forEach((li,i)=>{li.hidden=!all&&i!==X.step-1});
 r.querySelectorAll("[data-xgo]").forEach(b=>{if(+b.dataset.xgo===X.step)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")});
 const n=X.step;r.querySelector(".xs-foot").innerHTML=all?'<button type="button" class="small-btn" data-xgo="1">One step at a time</button>':
  (n>1?'<button type="button" class="btn" data-xgo="'+(n-1)+'">← Back</button>':"")+(n<4?'<button type="button" class="btn red" data-xgo="'+(n+1)+'">Next: '+XS[n][0]+' →</button>':"")+'<button type="button" class="small-btn" data-xgo="0">Show all four</button>';
 xJumpSync()}
function xJumpSync(){const j=document.querySelector(".xs-jump"),r=$("#xs-side"),p=$("#x-paper");if(!j||!r||!p||S.view!=="extract")return;
 const side=r.getBoundingClientRect(),pb=p.getBoundingClientRect(),toText=side.top<innerHeight*.6;
 j.hidden=pb.top>innerHeight*.5||side.bottom<innerHeight*.4;j.dataset.xjump=toText?"text":"task";j.textContent=toText?"↑ Back to the extract":"↓ "+(X.step?"Step "+X.step+": "+XS[X.step-1][0]:"The four steps")}
{const _rx=renderExtract;renderExtract=function(){const v=_rx.apply(this,arguments);xStepMount();return v}}
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 const g=t.closest("[data-xgo]");if(g){X.step=+g.dataset.xgo;xStepShow();const s=$("#xs-side");const b=s.querySelector('.xs-bar [aria-current="step"]')||s.querySelector(".xs-bar button");if(b)b.focus({preventScroll:true});
  const y=s.getBoundingClientRect().top,bar=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--barh"))||60)+12;if(y<bar||y>innerHeight*.5)scrollTo({top:scrollY+y-bar,behavior:calm()?"auto":"smooth"});return}
 const j=t.closest("[data-xjump]");if(j){const to=j.dataset.xjump==="text"?$("#x-paper .xtext")||$("#x-paper"):$("#xs-side");to.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"})}});
let xjT=0;addEventListener("scroll",()=>{if(xjT||S.view!=="extract")return;xjT=requestAnimationFrame(()=>{xjT=0;xJumpSync()})},{passive:true});
