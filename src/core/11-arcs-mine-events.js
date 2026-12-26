/* ================= FULL-TEXT CHARTS (Arcs) ================= */
function renderArcs2(){const top='<div class="arc-top"><div><p class="lab">Measured from the full text</p><h2>'+(S.chart==="voices"?"Who speaks, and when.":"Where the images gather.")+'</h2><p>'+(S.chart==="voices"?"Every line of the play, counted by speaker and scene. Watch for who goes quiet.":"How often each motif’s words appear, scene by scene. Darker squares mean more uses. Tap one to read that scene with the words highlighted.")+'</p></div>'+arcSeg()+'</div>';
 const head='<div class="hm-row hm-head"><span></span>'+PLAY.map((s,si)=>'<span class="hm-c'+(si&&PLAY[si-1].a!==s.a?" act0":"")+'" title="'+esc(s.id+" · "+s.t)+'">'+(s.s===1?'<b>'+ACTS[s.a-1].r+'</b>':'')+s.s+'</span>').join("")+'<span class="hm-tot">Total</span></div>';
 if(S.chart==="voices"){const M=spMap();const keys=Object.keys(M).map(k=>[k,M[k].reduce((a,b)=>a+b,0)]).sort((a,b)=>b[1]-a[1]).slice(0,14);const mx=Math.max(...keys.map(k=>Math.max(...M[k[0]])));
  const rows=keys.map(([k,t])=>'<div class="hm-row" data-sp="'+k+'"><span class="hm-name">'+esc(SPNAME[k]||k)+'</span>'+M[k].map((v,si)=>'<button type="button" class="hm-c'+(si&&PLAY[si-1].a!==PLAY[si].a?" act0":"")+'" data-rgo="'+si+'" style="--o:'+(v?(.15+.85*Math.sqrt(v/mx)).toFixed(2):0)+'" aria-label="'+esc((SPNAME[k]||k)+", "+PLAY[si].id+": "+v+" lines")+'" title="'+esc((SPNAME[k]||k)+" · "+PLAY[si].id+" · "+v+" lines")+'">'+(v&&v>=mx*.45?v:"")+'</button>').join("")+'<span class="hm-tot">'+t+'</span></div>').join("");
  const gaps=["lady","banquo","macduff","witches","malcolm"].map(k=>{const r=M[k]||[];const sp=r.map((v,i)=>v?i:-1).filter(i=>i>=0);let best=[0,0];for(let i=1;i<sp.length;i++){const g=sp[i]-sp[i-1];if(g>best[1]-best[0])best=[sp[i-1],sp[i]]}return {k,n:sp.length,first:sp[0],last:sp[sp.length-1],gap:best}});
  const lady=gaps[0];
  $("#arcs-body").innerHTML=top+'<div class="hm-scroll"><div class="hm" role="table" aria-label="Lines spoken by each character in each scene">'+head+rows+'</div></div><p class="wh-note">Verse lines count one each; a prose speech counts one for roughly every ten words.</p>'+
  '<div class="readit">'+
  '<div><p class="mono">Lady Macbeth’s silence</p><p>She speaks in '+lady.n+' scenes. After '+PLAY[lady.gap[0]].id+' she says nothing until '+PLAY[lady.gap[1]].id+', where every line is sleepwalking prose. The next we hear of her is her death (5.5).</p></div>'+
  '<div><p class="mono">Macbeth’s share</p><p>Macbeth speaks '+Math.round(keys[0][1]/keys.reduce((a,b)=>a+b[1],0)*100)+'% of the lines counted here. Watch his row go quiet after 4.1, while Malcolm and Macduff take over the stage in 4.3.</p></div>'+
  '<div><p class="mono">The witches</p><p>They appear in only '+gaps[3].n+' scenes, yet others keep echoing their words. Compare this with the motif map for equivocation.</p></div>'+
  '<div><p class="mono">Malcolm</p><p>Almost silent in the first half, he talks more than anyone in 4.3. One reading: he learns to speak as a king before he becomes one.</p></div></div>';return}
 const MM=motMap(),RMX=MM.map(r=>Math.max(...r));
 const rows=MOT.map((m,mi)=>'<div class="hm-row"><span class="hm-name"><i style="background:'+m.c+'"></i>'+esc(m.n)+'</span>'+MM[mi].map((v,si)=>'<button type="button" class="hm-c mot'+(si&&PLAY[si-1].a!==PLAY[si].a?" act0":"")+'" data-motgo="'+m.id+':'+si+'" style="--o:'+(v?(.1+.9*v/RMX[mi]).toFixed(2):0)+';--mc:'+m.c+'" aria-label="'+esc(m.n+", "+PLAY[si].id+": "+v)+'" title="'+esc(m.n+" · "+PLAY[si].id+" · "+v)+'">'+(v&&v>=RMX[mi]*.6?v:"")+'</button>').join("")+'<span class="hm-tot">'+MM[mi].reduce((a,b)=>a+b,0)+'</span></div>').join("");
 const bi=MOT.findIndex(m=>m.id==="blood"),si2=MOT.findIndex(m=>m.id==="sleep");const peak=(i)=>MM[i].indexOf(Math.max(...MM[i]));
 $("#arcs-body").innerHTML=top+'<div class="hm-scroll"><div class="hm" role="table" aria-label="Motif words in each scene">'+head+rows+'</div></div><p class="wh-note">Counts come from word lists (blood, bleed, gore…), so they measure vocabulary, not every image. Each row is shaded against its own busiest scene.</p>'+
 '<div class="readit"><div><p class="mono">Blood</p><p>Busiest in '+PLAY[peak(bi)].id+'. Follow the red row: it thickens around the murders, then returns in 5.1 as a smell that will not wash away.</p></div><div><p class="mono">Sleep</p><p>Busiest in '+PLAY[peak(si2)].id+'. Macbeth ‘does murder sleep’ in 2.2, and the motif comes back in 5.1, where his wife walks in hers.</p></div><div><p class="mono">Try this</p><p>Pick two rows that rise and fall together. Is that a coincidence, or a connection you can argue in an essay?</p></div></div>'}

/* ================= NEW GAMES from the full text ================= */
const WG={kind:null,q:null,picked:null,m:{}};
function wgS(k){k=k||QZ.mode;return WG.m[k]||(WG.m[k]={score:0,n:0,streak:0,best:+lsGet("lf-wgbest-"+k)||0})}
const WG_MODES=[["whosaid","Who said it?"],["finish","Finish the line"],["where","Where in the play?"],["oldwords","Old words"]];
let WGP=null;function wgPool(){return WGP||(WGP=LINES.filter(L=>L.w>=6&&L.w<=40&&L.sp!=="all"))}
const FAMOUS=[];function famous(){if(FAMOUS.length)return FAMOUS;const qs=QB.map(x=>fold(plain(x.q.t)).replace(/[^a-z ]/g,"").slice(0,22));LINES.forEach(L=>{const f=fold(plain(L.t)).replace(/[^a-z ]/g,"");if(qs.some(q=>q.length>12&&f.includes(q)))FAMOUS.push(L)});return FAMOUS}
function fullLine(L){let t=plain(L.t);if(L.pr)return t;const s=PLAY[L.si];for(let i=L.ri+1,k=0;k<2&&!/[.?!;:]['’]?$/.test(t);i++,k++){const r=s.r[i];if(!r||r[0]!=="v")break;t+=" / "+plain(r[1])}return t}
function wgNew(){const k=QZ.mode;WG.kind=k;WG.picked=null;
 if(k==="whosaid"){const pool=wgPool().filter(L=>["macbeth","lady","banquo","witches","macduff","malcolm","duncan","ross","porter","ladymacduff","lennox","doctor"].includes(L.sp));const F=famous().filter(x=>x.sp!=="all"),L=Math.random()<.35&&F.length?F[rnd(F.length)]:pool[rnd(pool.length)];const ans=SPNAME[L.sp];const others=["macbeth","lady","banquo","witches","macduff","malcolm","duncan","ross","lennox","porter","ladymacduff"].filter(x=>x!==L.sp).map(x=>SPNAME[x]);WG.q={L,quote:fullLine(L),ask:"Who says this?",ans,opts:shuffle([ans,...sample(others,3)])};return}
 if(k==="finish"){let L,nx;for(let t=0;t<60;t++){const pool=LINES.filter(x=>!x.pr);L=pool[rnd(pool.length)];const s=PLAY[L.si];const n=s.r[L.ri+1];if(n&&n[0]==="v"&&!n[3]&&plain(L.t).split(" ").length>=5&&plain(n[1]).split(" ").length>=4){nx=n;break}}
  const ans=plain(nx[1]);const same=LINES.filter(x=>x.si===L.si&&!x.pr&&x.ri!==L.ri+1&&x.ri!==L.ri&&plain(x.t).split(" ").length>=4).map(x=>plain(x.t));WG.q={L,quote:plain(L.t)+" …",ask:"Which line comes next?",ans,opts:shuffle([ans,...sample([...new Set(same)].filter(x=>x!==ans),3)])};return}
 if(k==="where"){const pool=Math.random()<.5&&famous().length?famous():wgPool();const L=pool[rnd(pool.length)];const ans=L.sc+" · "+PLAY[L.si].t;const others=PLAY.filter(s=>s.id!==L.sc).map(s=>s.id+" · "+s.t);WG.q={L,quote:fullLine(L),ask:"Which scene is this from?",ans,opts:shuffle([ans,...sample(others,3)])};return}
 if(k==="oldwords"){let s,g,ri=-1;for(let t=0;t<300;t++){s=PLAY[rnd(PLAY.length)];g=s.g[rnd(s.g.length)];if(!g||g[0].split(" ").length>3||g[1].length>70||/…|\//.test(g[0]))continue;const f=fold(g[0]);ri=s.r.findIndex(r=>(r[0]==="v"||r[0]==="p")&&fold(r[1]).includes(f));if(ri>=0)break}
  const all=PLAY.flatMap(x=>x.g).filter(x=>x[1].length<=70&&x[1]!==g[1]&&fold(x[0])!==fold(g[0])&&!x[1].split(/[;,] ?/).some(p=>g[1].split(/[;,] ?/).includes(p)));const L=LINES.find(x=>x.si===SCI[s.id]&&x.ri===ri);
  WG.q={L,term:g[0],quote:plain(s.r[ri][1]),ask:"In this line, what does ‘"+g[0]+"’ mean?",ans:g[1],opts:shuffle([g[1],...sample(wgLike(g[1],[...new Set(all.map(x=>x[1]))]),3)])}}}
/* wrong meanings shaped like the right one (a verb beside a verb, a phrase beside a phrase), so that grammar alone does not give the answer away */
const wgShape=t=>{const w=t.toLowerCase().split(/[ ;,]/)[0],n=t.split(" ").length;return (/^(an?|the|his|her|their|my|your)$/.test(w)?"n":/^to$/.test(w)?"v":/ing$/.test(w)?"g":/ed$/.test(w)?"d":/ly$/.test(w)?"y":/^(in|on|at|by|with|from|for|of|as|out|into|before|after|without)$/.test(w)?"p":/s$/.test(w)?"s":"o")+(n<=2?1:n<=5?2:3)};
function wgLike(a,L){const k=wgShape(a),S1=L.filter(x=>wgShape(x)===k);if(S1.length>=6)return S1;const S2=L.filter(x=>wgShape(x)[0]===k[0]);return S2.length>=6?S2:L}
function renderWG(){const m=$("#qz-main");if(!WG.q||WG.kind!==QZ.mode)wgNew();const q=WG.q,p=WG.picked;
 const quote=q.term?hl(q.quote,new RegExp(q.term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/['’]/g,"['’]"),"gi")):esc(q.quote);
 const sub={whosaid:"Any line from the whole play. A third are famous; the rest are less well known.",finish:S.depth>1?"Read the line, say what comes next, then look at the choices.":"Read the line, then pick the one that follows it in the play.",where:"Name the scene. The scene titles are your clues.",oldwords:"Every question uses a gloss from the Play tab."}[QZ.mode];
 m.innerHTML='<div class="qz-card"><div class="wg-top"><p class="qz-kind">'+esc(WG_MODES.find(x=>x[0]===QZ.mode)[1])+' · '+wgS().score+' of '+wgS().n+'</p><p class="mono">Streak '+wgS().streak+' · best '+wgS().best+'</p></div><p class="be-sub">'+esc(sub)+'</p><blockquote class="qz-quote">‘'+quote.replace(/ \/ /g,"<br>")+'’</blockquote><p class="qz-ask">'+esc(q.ask)+'</p>'+(QZ.mode==="finish"&&S.depth>1&&p==null&&WG.said!==q?'<p class="wg-say">Say the next line aloud, or as much of it as you can. Then see whether it is one of these four.</p><div class="q-actions"><button type="button" class="btn red" data-wg-said>I’ve said it: show the four</button></div>':optsHTML(q,p,"wg"))+
 (p!=null?'<div class="qz-fb '+(q.opts[p]===q.ans?"good":"bad")+'"><p class="mono">'+(q.opts[p]===q.ans?"Correct":"Not quite · "+esc(q.ans))+'</p><p>'+esc((SPNAME[q.L.sp]||"")+" · "+lineRef(q.L)+" · "+PLAY[q.L.si].t)+'</p><div class="q-actions"><button type="button" class="btn red" data-wg-next>Next →</button><button type="button" class="btn" data-rline="'+q.L.si+':'+q.L.ri+'">Read it in the play</button></div></div>':'')+'</div>'}

document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-wg-said]");if(!b)return;WG.said=WG.q;renderWG();const f=document.querySelector("#qz-main .qz-opt");if(f)f.focus({preventScroll:true})});
/* ================= MY QUOTATIONS ================= */
function renderMine(){const M=getMine(),m=$("#qv-main");
 m.innerHTML=M.length?'<div class="mine5-bar"><p class="mono">'+M.length+' saved · newest first</p><div class="q-actions"><button type="button" class="small-btn" data-mine5="copy">Copy them all</button><button type="button" class="small-btn" data-mine5="test">Test me on these</button></div></div>'+(M.length>=MINE_WARN?'<p class="sw-alert mine5-cap">'+(M.length>=MINE_MAX
   ?'<b>My quotations is full.</b> It holds '+MINE_MAX+', so new ones can’t be saved until you remove some. Export a copy first if you want to keep them all.'
   :'<b>'+M.length+' of '+MINE_MAX+' saved.</b> When My quotations is full, new ones can’t be saved, so export a copy and remove any you no longer need.')
  +' <button type="button" class="small-btn" data-sw-open>Export a copy</button></p>':swHereNote())+'<div id="mine5-test"></div><ol class="mine">'+M.map((x,i)=>'<li><blockquote>‘'+verse(x.t)+'’</blockquote><p class="mono">'+esc(x.sp)+' · '+esc(x.ref)+'</p><div class="kq-acts"><button type="button" class="small-btn" data-mine-read="'+i+'">Read it in the play</button><button type="button" class="small-btn" data-mine-exp="'+i+'">'+(x.k&&EXPLODE[x.k]?"Open its explosion":"Explode it")+'</button><button type="button" class="small-btn" data-copy="'+esc(refCopy(x.t,tc5(x.sp),String(x.ref||"").split(".").slice(0,2).join(".")))+'">Copy</button><button type="button" class="small-btn" data-mine-del="'+i+'">Remove</button></div></li>').join("")+'</ol>':'<div class="empty-card"><p class="empty">No saved quotations yet.</p><p>Tap <b>Save</b> on any key quotation: in the <button type="button" class="linkish" data-sgo="qv:bank">quotation bank</button>, the <button type="button" class="linkish" data-sgo="qv:explode">explosions</button>, the flashcards or a scene page. Or open <button type="button" class="linkish" data-view-go="read">the play</button>, tap a line (or two, to take several) and choose <b>Save to my quotations</b>. They stay in this browser.</p></div>'}

/* Remove from My quotations, with an Undo for the last one removed (undoOffer is in src/features/undo.js) */
function mineRemove(i,kb){const M=getMine(),item=M[i];if(!item)return;M.splice(i,1);
 if(!setMine(M)){s7toast('<p class="mono">My quotations</p><p>Couldn’t remove it: this browser didn’t keep the change.</p>');announce("Couldn’t remove it: this browser didn’t keep the change.");return}   /* the list stays as it was */
 renderMine();sv5Count();
 const li=()=>{if(S.view!=="quotes"||QV.mode!=="mine")return null;const ol=$("#qv-main .mine"),el=ol&&ol.children[Math.min(i,ol.children.length-1)];return el||ol||$("#qv-main .empty-card")||$("#qv-main")};
 undoOffer("Quotation removed.",()=>{const N=getMine();
   if(N.some(m=>mineKey(m)===mineKey(item)))return "have";if(N.length>=MINE_MAX)return "full";
   N.splice(Math.min(i,N.length),0,item);if(!setMine(N))return "fail";
   if(S.view==="quotes"&&QV.mode==="mine"&&$("#qv-main"))renderMine();sv5Count();
   document.querySelectorAll("[data-sv5]").forEach(x=>{if(x.dataset.t===item.t){x.setAttribute("aria-pressed","true");x.title="Remove from my quotations";const l=x.querySelector(".sv5-l");if(l)l.textContent=sv5Lab(true,x.classList.contains("big"))}});
   return "ok"},
  ()=>{const el=li();if(el&&!el.hasAttribute("tabindex"))el.setAttribute("tabindex","-1");return el},kb)}

/* ================= CLASSROOM: cold read ================= */
function coldHTML(){if(!CL.cold)clCold();const C=CL.cold,s=PLAY[C.si];let rows="";for(let i=C.a;i<=C.b;i++){const r=s.r[i];if(r[0]==="s")rows+='<p class="rs">'+esc(r[1])+'</p>';else if(r[0]==="d")rows+='<p class="rd-d">['+esc(r[1])+']</p>';else rows+='<p class="cold-l">'+inl(r[1])+'</p>'}
 const txt=fold(s.r.slice(C.a,C.b+1).map(r=>r[1]).join(" "));const g=s.g.filter(x=>{const f=fold(x[0].split(/…|\//)[0].trim());return f.length>1&&txt.includes(f)}).slice(0,8);
 return '<div class="qz-card cold"><div class="dn-head"><div><p class="qz-kind">Cold read · an unseen passage</p><p class="dn-sub">Read it aloud twice. Then, in pairs: who is speaking, to whom, and when? Which word matters most? What happens next?</p></div><div class="q-actions"><button type="button" class="btn red" data-cold-new>New passage</button><button type="button" class="btn" data-cold-gl>'+(C.gl?"Hide":"Show")+' glosses</button><button type="button" class="btn" data-cold-where>'+(C.where?"Hide":"Reveal")+' where it is</button></div></div><div class="cold-body"><div class="cold-text">'+rows+'</div>'+(C.gl&&g.length?'<dl class="cold-gl">'+g.map(x=>'<dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd>').join("")+'</dl>':'')+'</div>'+(C.where?'<p class="cold-where"><b>'+s.id+' · '+esc(s.t)+'.</b> '+esc(s.sum)+' <button type="button" class="linkish" data-rline="'+C.si+':'+C.a+'">Open it in the play →</button></p>':'')+'</div>'}

/* ================= DISPLAY: reading ruler ================= */
function applyRuler(on){const r=$("#ruler");r.hidden=!on;const b=$("#t-ruler");if(b)b.setAttribute("aria-pressed",!!on);lsSet("lf-ruler",on?"1":"0")}
document.addEventListener("pointermove",ev=>{const r=$("#ruler");if(!r||r.hidden)return;r.style.transform="translateY("+(ev.clientY-22)+"px)"},{passive:true});
document.addEventListener("focusin",ev=>{const r=$("#ruler");if(!r||r.hidden)return;const b=ev.target.getBoundingClientRect();r.style.transform="translateY("+(b.top+b.height/2-22)+"px)"});

/* ================= YEAR GROUP ================= */
function applyYear(y,user){if(YR.get()!==y){KON.quiz=null;KR.mem=KR.blurt=KR.link=null}lsSet("lf-year",String(y));document.documentElement.dataset.year=y;document.querySelectorAll("[data-yr]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.yr===y));
 ["extract","plan"].forEach(v=>{const t=$("#tab-"+v);if(t)t.hidden=y===9});
 if(user&&y===9&&(S.view==="extract"||S.view==="plan"))setView("know");
 if(user&&y===9)setDepth(1);
 if(user){if(S.view==="know")renderKnow();else if(S.view==="home")renderHome();else if(S.view==="aos")renderAOs();else if(S.view==="context")renderContext();else if(S.view==="quotes")renderQuotes();else if(S.view==="timeline")renderLeaf(false);announce(y===9?"Year 9 mode":"GCSE mode")}
 SINDEX=null;if(y===9&&W8Y9.includes(W8.tool)){W8.tool="fix";lsSet("lf8-tool","fix")}if(S.view==="workshop"){renderW8();setHash(false)}}

/* ================= EVENTS for the new views ================= */
let selUndo=null;
document.addEventListener("click",ev=>{const t=ev.target;
 const yb=t.closest("button[data-yr]");if(yb){applyYear(+yb.dataset.yr,true);ev.stopImmediatePropagation();return}
 if(t.closest("#t-ruler")){applyRuler($("#ruler").hidden);ev.stopImmediatePropagation();return}
 const gw=t.closest(".gw");if(gw&&R.gloss!=="off"){ev.stopImmediatePropagation();showGloss(gw);return}
 if(!t.closest("#gpop"))hideGloss();
 const rsc=t.closest("[data-rsc]");if(rsc){ev.stopImmediatePropagation();setScene(+rsc.dataset.rsc);return}
 const rgo=t.closest("[data-rgo]");if(rgo){ev.stopImmediatePropagation();window.scrollTo({top:0});setScene(+rgo.dataset.rgo);return}
 const rscid=t.closest("[data-rscid]");if(rscid){ev.stopImmediatePropagation();window.scrollTo({top:0});setScene(SCI[rscid.dataset.rscid]);return}
 const rl=t.closest("[data-rline]");if(rl){ev.stopImmediatePropagation();[...document.querySelectorAll("dialog[open]")].forEach(closeDlg);const [si,ri]=rl.dataset.rline.split(":").map(Number);setScene(si,ri);return}
 const mg=t.closest("[data-motgo]");if(mg){ev.stopImmediatePropagation();const [id,si]=mg.dataset.motgo.split(":");R.motif=id;window.scrollTo({top:0});setScene(+si);return}
 const rgl=t.closest("[data-rgl]");if(rgl){ev.stopImmediatePropagation();R.gloss=rgl.dataset.rgl;lsSet("lf-rgl",R.gloss);renderRead();return}
 const rc=t.closest("[data-rcol]");if(rc){ev.stopImmediatePropagation();R.colour=!R.colour;lsSet("lf-rcol",R.colour?"1":"0");const tx=$("#rd-text");if(!tx){renderRead();return}tx.classList.toggle("colour",R.colour);rc.setAttribute("aria-pressed",R.colour);return}
 if(t.closest("[data-rdec]")){ev.stopImmediatePropagation();R.decode=!R.decode;renderRead();return}
 if(t.closest("[data-rlisten]")){ev.stopImmediatePropagation();if(R.listen)stopListen();else{const s=PLAY[R.si];startListen(R.sel?Math.min(R.sel.a,R.sel.b):0,s.r.length-1)}return}
 if(t.closest("[data-cue-next]")){ev.stopImmediatePropagation();const h=document.querySelector(".rl.cue-hide");if(h){R.cueShown.add(+h.dataset.r);h.classList.remove("cue-hide");h.classList.add("cue-now");renderCueCount();const r=h.getBoundingClientRect();if(r.top<120||r.bottom>window.innerHeight-60)window.scrollTo({top:r.top+window.scrollY-window.innerHeight/3,behavior:calm()?"auto":"smooth"})}return}
 if(t.closest("[data-cue-all]")){ev.stopImmediatePropagation();document.querySelectorAll(".rl.cue-hide").forEach(h=>R.cueShown.add(+h.dataset.r));renderRead();return}
 if(t.closest("[data-cue-reset]")){ev.stopImmediatePropagation();R.cueShown=new Set();renderRead();return}
 const rb=t.closest("[data-rb]");if(rb){ev.stopImmediatePropagation();rbAction(rb.dataset.rb,rb);return}
 const row=t.closest("#rd-text .rl");if(row&&!t.closest("button,a,rt")){ev.stopImmediatePropagation();const ri=+row.dataset.r;
  if(row.classList.contains("cue-hide")){R.cueShown.add(ri);row.classList.remove("cue-hide");row.classList.add("cue-now");renderCueCount();return}
  /* words dragged or double-clicked belong to the selection toolbar (stage 10): they do not select the whole line. The first click of a double-click has already toggled the line, so it is put back */
  {const g=window.getSelection(),bx=$("#rd-text");
   if(ev.detail>1){if(selUndo&&ev.timeStamp-selUndo.t<800){R.sel=selUndo.sel;selUndo=null;document.querySelectorAll("#rd-text .rl").forEach(e=>{const k=+e.dataset.r;const a=R.sel?Math.min(R.sel.a,R.sel.b):-1,b=R.sel?Math.max(R.sel.a,R.sel.b):-2;e.classList.toggle("sel",k>=a&&k<=b)});selBar()}return}
   if(ev.detail>0&&g&&bx&&!g.isCollapsed&&bx.contains(g.anchorNode)&&bx.contains(g.focusNode))return;
   selUndo={sel:R.sel?{a:R.sel.a,b:R.sel.b}:null,t:ev.timeStamp}}
  if(!R.sel)R.sel={a:ri,b:ri};else{const a=Math.min(R.sel.a,R.sel.b),b=Math.max(R.sel.a,R.sel.b);if(ri>=a&&ri<=b)R.sel=null;else if(Math.abs(ri-R.sel.a)>80)R.sel={a:ri,b:ri};else R.sel.b=ri}
  document.querySelectorAll("#rd-text .rl").forEach(e=>{const k=+e.dataset.r;const a=R.sel?Math.min(R.sel.a,R.sel.b):-1,b=R.sel?Math.max(R.sel.a,R.sel.b):-2;e.classList.toggle("sel",k>=a&&k<=b)});selBar();return}
 const koq=t.closest("[data-koq]");if(koq){ev.stopImmediatePropagation();const q=koQ(+koq.dataset.koq);if(!q)return;const el=[...document.querySelectorAll(".kq")].find(x=>x.querySelector(".kq-n").textContent==="Q"+q.n);if(el){ko9open(el.closest(".ko-sec"),true);el.scrollIntoView({block:"center",behavior:calm()?"auto":"smooth"});el.classList.remove("hit");void el.offsetWidth;el.classList.add("hit")}else{window.scrollTo({top:0});readTo(q.sc,0,q.q.split(" / ")[0])}return}
 const kr=t.closest("[data-koread]");if(kr){ev.stopImmediatePropagation();const q=koQ(+kr.dataset.koread);window.scrollTo({top:0});readTo(q.sc,0,q.q.split(" / ")[0]);return}
 const ke=t.closest("[data-koexp]");if(ke){ev.stopImmediatePropagation();const q=koQ(+ke.dataset.koexp);const xk=koXKey(q.q);if(xk)renderExplode(xk);else explodeOwn(q.q,q.sp+" · "+q.sc);return}
 if(t.closest("[data-korecall]")){ev.stopImmediatePropagation();$("#t-recall").click();if(S.view==="know"){renderKnow();const b=document.querySelector("[data-korecall]");if(b)b.focus({preventScroll:true})}return}
 const cv=t.closest("[data-cover]");if(cv){ev.stopImmediatePropagation();const n=cv.nextElementSibling;if(n)n.hidden=false;cv.remove();return}
 if(t.closest("[data-koquiz]")){ev.stopImmediatePropagation();frKnowOpen();KON.quiz=koQuizGen();$("#ko-quiz").innerHTML=koQuizHTML();$("#ko-quiz").scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"});return}
 if(t.closest("[data-koquiz-close]")){ev.stopImmediatePropagation();KON.quiz=null;$("#ko-quiz").innerHTML="";return}
 const ko=t.closest("[data-koopt]");if(ko){ev.stopImmediatePropagation();const Z=KON.quiz,q=Z.qs[Z.k];Z.picked=+ko.dataset.koopt;Z.res[Z.k]=q.opts[Z.picked]===q.ans;$("#ko-quiz").innerHTML=koQuizHTML();return}
 if(t.closest("[data-konext]")){ev.stopImmediatePropagation();KON.quiz.k++;KON.quiz.picked=null;$("#ko-quiz").innerHTML=koQuizHTML();return}
 const an=t.closest("[data-an]");if(an){ev.stopImmediatePropagation();document.querySelectorAll(".an").forEach(b=>b.classList.toggle("on",b===an));$("#an-note").textContent=KO10.anat[+an.dataset.an][1];return}
 if(t.closest("[data-dec-new]")){ev.stopImmediatePropagation();decNew(false);return}
 if(t.closest("[data-dec-famous]")){ev.stopImmediatePropagation();decNew(true);return}
 const wg=t.closest("[data-wg]");if(wg){ev.stopImmediatePropagation();const q=WG.q;WG.picked=+wg.dataset.wg;const gs=wgS(WG.kind);gs.n++;if(q.opts[WG.picked]===q.ans){gs.score++;gs.streak++;gs.best=Math.max(gs.best,gs.streak);lsSet("lf-wgbest-"+WG.kind,gs.best)}else gs.streak=0;renderWG();return}
 if(t.closest("[data-wg-next]")){ev.stopImmediatePropagation();wgNew();renderWG();return}
 const whs=t.closest("[data-whs]");if(whs){ev.stopImmediatePropagation();QV.scope=whs.dataset.whs;renderHunt(true);return}
 const mr=t.closest("[data-mine-read]");if(mr){ev.stopImmediatePropagation();const x=getMine()[+mr.dataset.mineRead];if(x)qipGo(x.t,qipMineSis(x),x.sp);return}
 const me=t.closest("[data-mine-exp]");if(me){ev.stopImmediatePropagation();const x=getMine()[+me.dataset.mineExp];if(x)explodeOwn(x.t,x.sp+" · "+x.ref);return}
 const md=t.closest("[data-mine-del]");if(md){ev.stopImmediatePropagation();mineRemove(+md.dataset.mineDel,ev.detail===0);return}
 if(t.closest("[data-cold-new]")){ev.stopImmediatePropagation();clCold();renderCL();return}
 if(t.closest("[data-cold-gl]")){ev.stopImmediatePropagation();CL.cold.gl=!CL.cold.gl;renderCL();return}
 if(t.closest("[data-cold-where]")){ev.stopImmediatePropagation();CL.cold.where=!CL.cold.where;renderCL();return}
},true);
function renderCueCount(){const bar=document.querySelector(".cue-bar p");if(!bar)return;bar.innerHTML='<b>'+esc(SPNAME[R.cue]||R.cue)+'</b>: '+R.cueShown.size+' of '+(R.cueTotal||0)+' lines revealed. Say each line aloud from its cue, then check.'}
document.addEventListener("change",ev=>{const el=ev.target;
 if(el.id==="rd-mot"){R.motif=el.value||null;renderRead()}
 if(el.id==="rd-cue"){R.cue=el.value||null;R.cueShown=new Set();R.sel=null;renderRead()}});
document.addEventListener("input",ev=>{const el=ev.target;if(el.id==="wh-in2"){QV.word2=el.value;renderHunt(false)}if(el.dataset&&el.dataset.decNote)lsSet(el.dataset.decNote,el.value)});
document.addEventListener("keydown",ev=>{if(S.view!=="read")return;if(ev.target.closest("input,textarea,select")||document.querySelector("dialog[open]"))return;if(ev.metaKey||ev.ctrlKey||ev.altKey)return;
 if(ev.key==="ArrowRight"){ev.preventDefault();ev.stopImmediatePropagation();setScene(R.si+1)}else if(ev.key==="ArrowLeft"){ev.preventDefault();ev.stopImmediatePropagation();setScene(R.si-1)}else if(ev.key==="Escape"){hideGloss();if(R.sel){R.sel=null;renderRead()}}},true);
/* a line (or glossed word) reached with Tab or Shift+Tab stays clear of the toolbar and the place marker: scroll-margin alone does not move a line that is already partly in view */
let kbTab=0;document.addEventListener("keydown",ev=>{if(ev.key==="Tab")kbTab=performance.now()},true);
document.addEventListener("focusin",ev=>{if(S.view!=="read"||performance.now()-kbTab>150)return;const t=ev.target;if(!t||!t.closest||!t.closest("#rd-text .rl"))return;
 const w=document.querySelector(".rd-where"),min=(w?parseFloat(getComputedStyle(w).top)||0:0)+44,rb=document.documentElement.classList.contains("has-sel")&&$("#rd-bar")&&!$("#rd-bar").hidden?$("#rd-bar").offsetHeight+12:24,r=t.getBoundingClientRect();
 if(r.top<min)window.scrollBy({top:r.top-min,behavior:"auto"});else if(r.bottom>window.innerHeight-rb&&r.height<window.innerHeight-min-rb)window.scrollBy({top:r.bottom-(window.innerHeight-rb),behavior:"auto"})},true);
{let wk=0;const wh=()=>{wk=0;rdWhere()};const wq=()=>{if(!wk&&S.view==="read"){wk=1;requestAnimationFrame(wh)}};
 window.addEventListener("scroll",wq,{passive:true});window.addEventListener("resize",wq);try{const bb=$(".bar");if(bb)new ResizeObserver(wq).observe(bb)}catch(e){}}
window.addEventListener("scroll",()=>{const p=$("#gpop");if(!p||p.hidden)return;const w=p._gw,r=w&&w.isConnected&&w.getBoundingClientRect(),b=$(".bar"),m=document.querySelector(".rd-where.on p"),t=Math.max(b?Math.max(0,b.getBoundingClientRect().bottom):0,m?m.getBoundingClientRect().bottom:0);if(!r||r.bottom<t||r.top>window.innerHeight)hideGloss()},{passive:true});

