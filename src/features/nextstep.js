/* ================= NEXT STEP (end of each scene) ================= */
/* nsHTML(si) is called by renderRead, just before nav.rd-turn. Data: NS12 (src/content/06-scene-steps.js).
   The suggestion button reuses existing handlers (data-explode, data-sgo, data-openev, data-motgo, data-view-go).
   Own clicks: data-ns12="cover|find|save". Nothing is stored; the fold-out's open state lasts for this visit (ns12S). */
function ns12S(){return ns12S.s||(ns12S.s={open:false})}
function nsOk(g,si){if(!g)return false;const k=g[0];
 if(k==="xp"&&YR.get()===9)return false;
 if(frOn()&&(k==="ex"||k==="xp"))return false;
 if(k==="ev"){const e=EV.find(x=>x.id===g[1]);return !!e&&frEvOk(e)}
 if(k==="mot"){const i=MOT.findIndex(m=>m.id===g[1]);return i>=0&&(motMap()[i]||[])[si]>0}
 return true}
function nsPick(n,si){return nsOk(n.go,si)?n.go:nsOk(n.f,si)?n.f:null}
function nsRem(n){return (YR.get()===9&&n.r9)||n.r}
function nsOnKO(t,sc){const f=x=>fold(plain(x)).replace(/[^a-z ]/g,"").replace(/\s+/g," ").trim(),a=f(t);
 return (KOQ[YR.get()]||[]).some(q=>q.sc===sc&&(a.includes(f(q.q))||f(q.q).includes(a)))}
function nsBtn(g,n,si){const k=g[0],v=g[1];let a="",l="";
 if(k==="ex"){a='data-explode="'+esc(v)+'"';l=n.l}
 else if(k==="xp"){a='data-sgo="extract:'+v+'"';l=n.l}
 else if(k==="ev"){const e=EV.find(x=>x.id===v);a='data-openev="'+v+'"';l="Open the moment ‘"+e.title+"’"}
 else if(k==="tr"){const [t,id]=v.split(":"),T=TR[t].find(x=>x.id===id);a='data-sgo="trace:'+t+':'+id+'"';l=t==="character"?"Trace "+T.name:"Follow the thread ‘"+T.name+"’"}
 else if(k==="mot"){const m=MOT.find(x=>x.id===v);a='data-motgo="'+v+':'+si+'"';l="Highlight ‘"+m.n+"’ words in this scene"}
 else if(k==="pr"){a='data-view-go="prophecies"';l="Track the prophecies"}
 return '<button type="button" class="btn ns12-btn" '+a+'>'+esc(l)+' <span aria-hidden="true">→</span></button>'}
const NS12WHY={ev:"The timeline page for this moment: what happens, and why it matters.",tr:"Follow this thread from scene to scene.",mot:"See where these words fall in the scene you have just read.",pr:"Each prophecy: who hears it, and how they react."};
function nsHTML(si){const s=PLAY[si],n=NS12[s.id];if(!n)return"";
 const g=nsPick(n,si),r=nsRem(n),cov=!!R.cue,ko=nsOnKO(r[0],s.id);
 return '<section class="ns12" aria-labelledby="ns12-h"><h4 id="ns12-h"><span class="ns12-pil" aria-hidden="true">¶</span>Next step</h4>'+
  (g?'<div class="ns12-go">'+nsBtn(g,n,si)+'<p class="ns12-why">'+esc(g===n.go?n.w:NS12WHY[g[0]])+'</p></div>':'')+
  '<details class="ns12-more"'+(ns12S().open?' open':'')+'><summary>Understand, Think, Remember</summary>'+
   '<div class="ns12-p"><h5>Understand</h5><p>'+esc(n.u[0])+'</p><details class="ns12-ans"><summary>Show one answer</summary><p>One answer: '+esc(n.u[1])+'</p></details></div>'+
   '<div class="ns12-p"><h5>Think</h5><p>'+esc(n.k)+'</p><p class="ns12-note">A question to argue about. There is no single right answer: back your view with words from the scene.</p></div>'+
   '<div class="ns12-p ns12-rem"><h5>Remember</h5><p class="ns12-q"'+(cov?' hidden':'')+'>'+esc(r[0])+'</p><p class="ns12-cov"'+(cov?'':' hidden')+'>Covered. Say it from memory, then show it.</p>'+
   '<p class="ns12-who">'+esc(r[1])+', '+s.id+(ko?' <span class="ns12-ko">On your organiser</span>':'')+'</p>'+
   '<div class="q-actions"><button type="button" class="small-btn" data-ns12="cover" aria-pressed="'+cov+'">'+(cov?"Show it":"Cover it")+'</button><button type="button" class="small-btn" data-ns12="find">Find it in the scene</button><button type="button" class="small-btn" data-ns12="save">Save to my quotations</button></div></div>'+
  '</details></section>'}
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-ns12]");if(!b)return;
 const s=PLAY[R.si],n=NS12[s.id];if(!n)return;const r=nsRem(n),k=b.dataset.ns12;
 if(k==="cover"){const box=b.closest(".ns12-rem"),q=box.querySelector(".ns12-q"),c=box.querySelector(".ns12-cov"),on=!q.hidden;q.hidden=on;c.hidden=!on;b.setAttribute("aria-pressed",on?"true":"false");b.textContent=on?"Show it":"Cover it";return}
 if(k==="find"){qipGo(r[0],[R.si],r[1]);return}
 if(k==="save"){mineSaid(mineSave({t:r[0],sp:r[1],ref:s.id,sc:s.id}),b,"Save to my quotations");return}});
document.addEventListener("toggle",ev=>{const d=ev.target;if(d instanceof Element&&d.classList.contains("ns12-more"))ns12S().open=d.open},true);
/* choosing the other class on the Play tab: the Year 9 lines and the allowed tools differ, so redraw just this block */
{const _ns12Year=applyYear;applyYear=function(){const r=_ns12Year.apply(this,arguments);const n=S.view==="read"&&document.querySelector(".ns12");if(n)n.outerHTML=nsHTML(R.si);return r}}
