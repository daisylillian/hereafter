/* ===== Classroom: Hinge question (Set D, 12 Dec 2026) =====
   The core board the sister sites share: one multiple-choice question, big, for a show of fingers or mini whiteboards.
   Made by mcqF from the bank, so it keeps to "We have read up to" and the class filters; the answer stays covered until shown. */
{const i=CL_MODES.findIndex(m=>m[0]==="exit");if(!CL_MODES.some(m=>m[0]==="hinge"))CL_MODES.splice(i<0?CL_MODES.length:i,0,["hinge","Hinge question"])}
const HG={q:null,shown:false,note:""};
function hgNew(){const F=CL.f,tries=[F,{sc:F.sc,ch:F.ch,th:""},{sc:F.sc,ch:"",th:""},{sc:"",ch:"",th:""}];let q=null,note="";
 for(let t=0;t<tries.length&&!q;t++){for(let k=0;k<12&&!q;k++)q=mcqF(tries[t]);if(q&&t)note="Nothing matched every filter, so some have been relaxed."}
 HG.q=q;HG.shown=false;HG.note=note}
function hingeHTML(){if(!HG.q)hgNew();const q=HG.q;
 if(!q)return '<div class="qz-card board hinge"><p class="qz-kind">Hinge question</p><p class="disc-q">Nothing yet. Read a little further first.</p></div>';
 return '<div class="qz-card board hinge"><div class="dn-head"><div><p class="qz-kind">Hinge question · '+esc(q.kind)+(fOn()?' · '+filterLabel():"")+'</p><p class="dn-sub">Everyone answers at once: fingers up for A to D, or on mini whiteboards. Then reveal.</p></div></div>'+noteHTML(HG.note)+
  (q.quote?'<blockquote class="qb-big">'+q.quote+'</blockquote>':"")+'<p class="disc-q">'+esc(q.ask)+'</p>'+
  '<ol class="hg-opts">'+q.opts.map((o,i)=>'<li class="'+(HG.shown&&o===q.ans?"right":"")+'"><b>'+"ABCD"[i]+'</b> '+esc(o)+'</li>').join("")+'</ol>'+
  (HG.shown?'<p class="dn-fb"><b>'+"ABCD"[q.opts.indexOf(q.ans)]+'.</b> '+esc(q.fb&&q.fb.includes(q.ans)?q.fb:q.ans+(q.fb?". "+q.fb:""))+'</p>':"")+
  '<div class="q-actions"><button type="button" class="small-btn red" data-hg="show">'+(HG.shown?"Hide the answer":"Show the answer")+'</button><button type="button" class="small-btn" data-hg="new">Another question</button></div></div>'}
{const _rc=renderCL;renderCL=function(){if(CL.mode==="hinge"){const m=$("#cl-main");if(m){m.innerHTML=hingeHTML();return}}return _rc.apply(this,arguments)}}
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-hg]");if(!b)return;ev.stopImmediatePropagation();
 if(b.dataset.hg==="new")hgNew();else HG.shown=!HG.shown;const y=window.scrollY;renderCL();window.scrollTo({top:y})},true);
