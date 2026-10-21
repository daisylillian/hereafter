/* ================= TEST SOON (v19): a fifteen-minute session on the Organiser =================
   Three steps: a Do Now on the weakest scenes (about 4 minutes), cover and recall of three quotations (about 8), one next step (about 3).
   State lives in KR.soon only (rebuilt if the class changes); the one thing kept is the pupil's own line, in lf9-soon.
   It uses nothing new: the scene marks (lf-conf), the organiser marks (lf-kc-9, lf-kc-10), the Do Now questions (TQ) and the organiser quotations (KOQ). */
const SOON_STEPS=[["Do Now",4],["Cover and recall",8],["Next step",3]];
/* a mark's place in the order weakest first: Not yet, Shaky, unmarked, Confident */
const soonOrd=v=>v===1?0:v===2?1:v===3?3:2;
/* every play scene, weakest first: by its mark on the timeline, then by its lowest mark on organiser quotations from it; the rest in random order */
function soonRank(){const c=getConf(),k=kcGet(),Q=KOQ[YR.get()];
 const low=sc=>{const m=Q.filter(q=>q.sc===sc).map(q=>soonOrd(k[q.n]||0));return m.length?Math.min(...m):2};
 return shuffle(PLAY.map(s=>s.id)).map(sc=>({sc,m:soonOrd(c[evForScene(sc).id]||0),k:low(sc)})).sort((a,b)=>a.m-b.m||a.k-b.k).map(x=>x.sc)}
function soonNew(){const y=YR.get(),rank=soonRank(),Q=KOQ[y],k=kcGet(),dn=[],qs=[];
 for(const sc of rank){const T=TQ[sc];if(T&&T.dn&&T.dn.length)dn.push({sc,i:rnd(T.dn.length)});if(dn.length===5)break}
 for(const sc of rank){const p=Q.filter(q=>q.sc===sc);if(!p.length)continue;qs.push(shuffle(p).sort((a,b)=>soonOrd(k[a.n]||0)-soonOrd(k[b.n]||0))[0].n);if(qs.length===3)break}
 weakest().forEach(q=>{if(qs.length<3&&!qs.includes(q.n))qs.push(q.n)});
 KR.soon={y,step:0,rank,dn,qs,shown:false,note:"",last:lsGet("lf9-soon")||""}}
function soonHTML(){if(!KR.soon||KR.soon.y!==YR.get())soonNew();const Z=KR.soon,st=SOON_STEPS[Z.step];
 const dots='<ol class="ls-dots s9-sdots" aria-label="Test soon: the three steps">'+SOON_STEPS.map((x,i)=>'<li><button type="button" class="'+(i===Z.step?"on":i<Z.step?"done":"")+'" data-s9t="go:'+i+'" aria-current="'+(i===Z.step?"step":"false")+'">'+(i+1)+' <span>'+x[0]+'</span></button></li>').join("")+'</ol>';
 let body="";
 if(Z.step===0){
  body=(Z.last?'<p class="s9-soon-last"><span class="mono">Last time you wrote</span> ‘'+esc(Z.last)+'’</p>':"")+
   '<p class="be-sub">Five questions, one from each of your weakest scenes. Answer each in your head or on paper first, then reveal the answers and mark how well you knew the scene.</p>'+
   '<ol class="dn-list">'+Z.dn.map(d=>{const q=TQ[d.sc].dn[d.i];return '<li><p class="qz-kind">Recall · '+d.sc+' · '+esc(PLAY[SCI[d.sc]].t)+'</p><p class="qz-ask">'+esc(q[0])+'</p>'+(Z.shown?'<p class="dn-fb">'+esc(q[1])+'</p>'+confHTML(evForScene(d.sc)):"")+'</li>'}).join("")+'</ol>'+
   '<div class="q-actions"><button type="button" class="btn red" data-s9t="reveal" aria-expanded="'+Z.shown+'">'+(Z.shown?"Hide answers":"Reveal answers")+'</button></div>'}
 else if(Z.step===1){
  body='<p class="be-sub">Say each quotation aloud first. Then reveal it and mark how well you knew it.</p><ul class="kqs">'+Z.qs.map(n=>{const q=koQ(n);
   return '<li class="kq"><div class="kq-top"><span class="kq-n">Q'+q.n+'</span><span class="mono">'+esc(q.sp)+' · '+q.sc+'</span></div><blockquote><button type="button" class="cover" data-cover aria-label="Reveal: quotation '+q.n+' from '+q.sc+'">Tap to reveal</button><span hidden>‘'+verse(q.q)+'’</span></blockquote>'+
    '<div class="kq-acts">'+kcHTML(q.n)+'<button type="button" class="small-btn" data-s9t="mem:'+q.n+'">Memorise it</button><button type="button" class="small-btn" data-koread="'+q.n+'">Read it in the play</button></div></li>'}).join("")+'</ul>'}
 else{
  const c=getConf(),sc=Z.rank.find(id=>{const m=c[evForScene(id).id]||0;return m===1||m===2}),ev=sc&&evForScene(sc),m=sc?c[ev.id]:0;
  body=(sc?'<p class="s9-soon-next"><b>Your next step:</b> go back to <b>'+sc+' · '+esc(PLAY[SCI[sc]].t)+'</b>, which you have marked <b>'+(m===1?"Not yet":"Shaky")+'</b>. Read it again, then try its Do Now question from memory.</p><div class="q-actions"><button type="button" class="btn red" data-home="go:'+idx(ev.id)+'">Open it on the timeline</button><button type="button" class="btn" data-s9qs="'+sc+'">Read it</button></div>'
   :'<p class="s9-soon-next"><b>Your next step:</b> no scene is marked Not yet or Shaky, so test yourself harder. Write down everything you remember about one part of the play, then check it against the organiser.</p><div class="q-actions"><button type="button" class="btn red" data-krmode="blurt">Start a Blurt</button></div>')+
   '<p class="s9-soon-in"><label for="s9-soon-in">One line for next time: what will you do first?</label><span class="mono" id="s9-soon-keep">Kept only in this browser</span><input type="text" id="s9-soon-in" maxlength="140" autocomplete="off" aria-describedby="s9-soon-keep" value="'+esc(Z.note)+'"></p>'}
 return '<div class="qz-card s9-soon"><p class="qz-kind">Test soon · about 15 minutes · weakest scenes first</p>'+dots+'<h3 class="cl-title s9-sh" id="s9-soon-h" tabindex="-1">'+(Z.step+1)+'. '+st[0]+' <small>about '+st[1]+' min</small></h3><div class="ls-body">'+body+'</div>'+
  '<div class="q-actions ls-nav"><button type="button" class="btn" data-s9t="prev"'+(Z.step?"":" disabled")+'>← Back</button>'+(Z.step<2?'<button type="button" class="btn red" data-s9t="next">Next: '+SOON_STEPS[Z.step+1][0]+' →</button>':'<button type="button" class="btn red" data-krmode="soon">Back to the organiser</button>')+'</div></div>'}
function soonStart(){KR.soon=null;KR.mode="soon";KON.quiz=null;setView("know");frKnowOpen();const q=$("#ko-quiz");if(q)q.innerHTML="";rerenderKR();
 const m=$("#kr-main"),h=$("#s9-soon-h");if(m)m.scrollIntoView({block:"start",behavior:"auto"});if(h)h.focus({preventScroll:true})}
/* capture phase, before the shared handlers redraw or stop the click: note which Test soon mark was pressed (and which question it sits in), and give a revealed cover focus */
let SOONCF=null;
window.addEventListener("click",ev=>{SOONCF=null;const t=ev.target;if(!(t instanceof Element))return;
 const cf=t.closest(".cf[data-conf]");
 if(cf&&cf.closest(".s9-soon")){const li=cf.closest(".dn-list > li");SOONCF={conf:cf.dataset.conf,li:li?[...li.parentElement.children].indexOf(li):-1}}
 const cv=t.closest("[data-cover]");
 if(cv&&cv.closest(".s9-soon")){const sp=cv.nextElementSibling;setTimeout(()=>{if(sp&&sp.isConnected&&!sp.hidden){sp.tabIndex=-1;sp.focus({preventScroll:true})}},0)}},true);
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 if(t.closest("[data-s9soon]")){soonStart();return}
 /* the shared handler has redrawn the mark that was clicked: redraw any other question on the same timeline event, and keep the pupil's place on the button */
 if(SOONCF&&t.closest(".cf[data-conf]")){const {conf,li}=SOONCF;SOONCF=null;const [id]=conf.split(":").map(Number),e=byId(id);
  if(e){document.querySelectorAll(".s9-soon .conf").forEach(c=>{const b=c.querySelector(".cf[data-conf]");if(b&&+b.dataset.conf.split(":")[0]===id)c.outerHTML=confHTML(e)});
   const row=li>=0&&document.querySelectorAll(".s9-soon .dn-list > li")[li],nb=row&&row.querySelector('.cf[data-conf="'+conf+'"]');if(nb)nb.focus({preventScroll:true})}return}
 const a=t.closest("[data-s9t]");if(!a||!KR.soon)return;const Z=KR.soon,v=a.dataset.s9t;let focus="";
 if(v==="next"||v==="prev"||v.startsWith("go:")){const n=v==="next"?Z.step+1:v==="prev"?Z.step-1:+v.slice(3);if(!(n>=0&&n<=2))return;Z.step=n;focus="h"}
 else if(v==="reveal"){Z.shown=!Z.shown;focus="b"}
 else if(v.startsWith("mem:")){memNew(+v.slice(4));KR.mode="mem";rerenderKR();const m=$("#kr-main");if(m)m.scrollIntoView({block:"start",behavior:"auto"});return}
 else return;
 rerenderKR();
 if(focus==="h"){const h=$("#s9-soon-h");if(h)h.focus()}else{const b=document.querySelector('#kr-main [data-s9t="reveal"]');if(b)b.focus({preventScroll:true})}});
/* an empty line removes the key rather than storing "" */
function soonKeep(v){if(v)return lsSet("lf9-soon",v);try{if(localStorage.getItem("lf9-soon")!=null)VGEN++;localStorage.removeItem("lf9-soon")}catch(e){VGEN++;swFail(e)}}
document.addEventListener("input",ev=>{const el=ev.target;if(el&&el.id==="s9-soon-in"&&KR.soon){KR.soon.note=el.value;soonKeep(el.value.trim())}});
