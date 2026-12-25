/* ================= HOME (title page) ================= */
/* tiles that used to share a picture get their own */
GL.grid=()=>'<path d="M14 10 H86 V90 H14Z"/><path class="p" d="M21 18 H47 V44 H21Z M53 18 H79 V44 H53Z M21 50 H79 V60 H21Z M21 66 H47 V82 H21Z M53 66 H79 V82 H53Z"/><path class="r" d="M53 18 H79 V44 H53Z"/><path class="s" stroke-width="3" d="M26 27 H42 M26 34 H38 M26 73 H42 M58 73 H74"/>';
GL.die=()=>'<path d="M14 30 L50 14 L86 30 L86 72 L50 88 L14 72Z"/><path class="sp" stroke-width="3" d="M14 30 L50 46 L86 30 M50 46 V88"/><ellipse class="r" cx="50" cy="30" rx="8" ry="4.5"/><circle class="p" cx="25" cy="52" r="4.5"/><circle class="p" cx="39" cy="72" r="4.5"/><circle class="p" cx="59" cy="56" r="4.5"/><circle class="p" cx="68" cy="63" r="4.5"/><circle class="p" cx="77" cy="70" r="4.5"/>';
GL.burst=()=>'<path class="r" d="M50.0 4.0 L57.8 21.0 L73.0 10.2 L71.2 28.8 L89.8 27.0 L79.0 42.2 L96.0 50.0 L79.0 57.8 L89.8 73.0 L71.2 71.2 L73.0 89.8 L57.8 79.0 L50.0 96.0 L42.2 79.0 L27.0 89.8 L28.8 71.2 L10.2 73.0 L21.0 57.8 L4.0 50.0 L21.0 42.2 L10.2 27.0 L28.8 28.8 L27.0 10.2 L42.2 21.0Z"/><path d="M31 56 Q31 40 45 36 V42 Q38 45 38 50 H45 V64 H31Z M55 56 Q55 40 69 36 V42 Q62 45 62 50 H69 V64 H55Z"/>';
function renderHome(){
 const seen=getSeen(),nSeen=EV.filter(e=>seen.has(e.id)).length,last=+lsGet("lf-last")||0,lastEv=byId(last);
 const nEx=Object.keys(EXPLODE).length,nTh=TR.character.length+TR.theme.length+TR.motif.length;
 const ways=[
  ["sunrise","The play in 90 seconds","Every key moment, one after another","tour"],
  ["torch","Read the whole play","All 29 scenes, glossed, with Listen and Learn lines","view:read"],
  ["grid","Knowledge organiser","Year 9 or GCSE, with Cover and recall","view:know"],
  ["crownDotted","Begin at the beginning","The timeline, from 1.1 · Fair is foul","go:0"],
  lastEv?["eye","Carry on in the timeline",lastEv.sc+(frEvOk(lastEv)?" · "+lastEv.title:""),"go:"+idx(last)]:["dagger","Start in the middle","2.1 · The dagger","go:7"],
  ["swords","Meet the characters","A relationship map and a page for each","view:people"],
  ["hands","Follow a thread","Blood, sleep, ambition, Lady Macbeth…","view:trace"],
  ["die","Games",GAME_MODES.length+" games: Lay on Macduff, the Equivocator, Double double…","view:quiz"],
  ["flower","Quotation bank","Every key quotation, searchable","view:quotes"],
  ["burst","Explode a quotation","Five lenses, plain English, links and context","qexplode"],
  ["land","Context","Why it mattered in 1606, and how to weave it in","view:context"],
  ["scale","AO guide","What earns marks, weak to best","view:aos"],
  ["letter","Plan an answer","Extract, focus, microscope, telescope","view:plan"],
  ["eclipse","For teachers","Run a lesson, Do Nows, plenaries, explosion boards, cold call","view:classroom"],
  ["door","Practise an extract","A key extract, an exam question, a clock","view:extract"],
  ["cauldron","Surprise me","Open a random moment","rand"],
  ["book","Resources","Videos, podcasts, guides and whole productions","view:resources"],
  ["pencil","Workshop","Build a paragraph, compare grades 4, 6 and 8, find and fix mistakes, own the words, print a poster","view:workshop"],
  ["steps","Step by step","A calmer route for grades 4 and 5: five steps, more help","s7:start"]
 ].filter(w=>!(YR.get()===9&&(w[3]==="view:plan"||w[3]==="view:extract")));
 const rank=a=>{const i=WAYORDER.indexOf(a!=="go:0"&&/^go:/.test(a)?"go:*":a);return i<0?99:i};
 ways.sort((a,b)=>rank(a[3])-rank(b[3]));
 const conf=getConf(),cc=[0,0,0,0];EV.forEach(e=>cc[conf[e.id]||0]++);const nx0=nextToRevise(),nx=nx0&&frEvOk(nx0)?nx0:null;
 const prog='<div class="progress" aria-label="'+nSeen+' of '+EV.length+' timeline moments opened">'+EV.map(e=>'<i class="'+(conf[e.id]?"c"+conf[e.id]:seen.has(e.id)?"on":"")+'" title="'+esc(e.sc+(frEvOk(e)?" "+e.title:" · Not read yet"))+'"></i>').join("")+'</div><p class="tp-conf"><span><i class="k3"></i>'+cc[3]+' confident</span><span><i class="k2"></i>'+cc[2]+' shaky</span><span><i class="k1"></i>'+cc[1]+' not yet</span><span><i class="k0"></i>'+cc[0]+' unmarked</span></p>'+(nx?'<button type="button" class="btn" data-home="go:'+idx(nx.id)+'">Revise next: '+nx.sc+' · '+esc(nx.title)+' →</button>':nx0?"":'<p class="tp-conf">Every moment marked confident. ‘Thou hast it now.’</p>');
 $("#home-body").innerHTML=
 '<section class="title-page"><div class="tp-left"><p class="tp-kick">The Tragedie of Macbeth</p><h1 class="tp-title">Hereafter<span class="tp-stop" data-stop role="button" tabindex="0" aria-label="A red full stop">.</span></h1><p class="tp-sub">Every scene, line, quotation and thread of the play.</p></div>'+
 '<div class="tp-right">'+G("crownDotted","tp-glyph")+'<p class="tp-lede">The witches promise Macbeth he will be <q>king hereafter</q> (1.3). '+(frMore()?"Read on to see where that word leads. This is a map of the whole journey.":"By 5.5 the same word brings only death: <q>She should have died hereafter.</q> This is a map of everything in between.")+'</p>'+
 '<dl class="tp-stats"><div><dt>'+LINES.length.toLocaleString("en-GB")+'</dt><dd>lines of the play</dd></div><div><dt>'+nTh+'</dt><dd>threads to trace</dd></div><div><dt>'+nEx+'</dt><dd>quotations to explode</dd></div><div class="tp5-secrets"><dt>'+EGGS.length+'</dt><dd>secrets to find</dd></div></dl>'+
 '<div class="tp-prog"><span class="mono">You have opened '+nSeen+' of '+EV.length+' timeline moments</span>'+prog+'</div></div></section>'+
 '<nav class="ways" aria-label="Ways in">'+ways.map(w=>'<button type="button" class="way" '+(w[3]==="s7:start"?'data-s7go="start"':'data-home="'+w[3]+'"')+'>'+G(w[0])+'<b>'+esc(w[1])+'</b><span>'+esc(w[2])+'</span></button>').join("")+'</nav>'+
 sistersHTML()+'<section class="home-sec h5-pair" id="hs-fun" data-hs="fun"><div id="h5-day">'+dayHTML()+'</div><div id="h5-cq">'+cqHTML()+'</div></section>'+
 '<section class="home-sec"><p class="lab">The whole play</p><h2>Five acts, five sentences.</h2><ol class="five">'+ACTS.map((a,k)=>'<li><button type="button" data-home="go:'+EV.findIndex(e=>e.act===a.n)+'"><span class="rn">'+a.r+'</span><span class="an">'+esc(frActLab(a))+'</span><p>'+esc(frActDone(a.n)?ACT_SUM[k]:"Read on to find out.")+'</p></button></li>').join("")+'</ol></section>'+
 '<section class="home-sec"><p class="lab">Dramatis personae</p><h2>Who’s who.</h2><div class="cast">'+frPersonae().map(g=>'<div class="cast-group"><h3>'+esc(g[0])+'</h3><dl>'+g[1].map(p=>'<dt>'+(p[0]?'<button type="button" data-mapsel="'+p[0]+'" title="Open the page for '+esc(p[1])+'">'+esc(p[1])+' <span aria-hidden="true">→</span></button>':esc(p[1]))+'</dt><dd>'+esc(p[2])+'</dd>').join("")+'</dl></div>').join("")+'</div></section>'+
 '<section class="home-sec"><p class="lab">Context · AO3</p><h2>The play and its first audiences.</h2><p class="home-intro">Use context to explain an idea in the play, not as a bolt-on sentence. Open a card to see what it changes and how to weave it in.</p><div class="ctx">'+CTX.map(c=>'<div><h3>'+esc(c.t)+'</h3><p>'+esc(c.one)+'</p><div class="sclinks"><button type="button" data-ctxgo="'+c.id+'">Open the card →</button>'+c.ev.slice(0,2).map(id=>'<button type="button" data-openev="'+id+'">'+byId(id).sc+' '+esc(frEvTitle(byId(id)))+'</button>').join("")+'</div></div>').join("")+'</div></section>'+
 '<section class="home-sec">'+porterList()+'</section>'+
 '<section class="home-sec">'+propsTableHTML()+'</section>'+
 '<section class="home-sec"><p class="lab">How to use it</p><h2>Find your way around.</h2>'+howtoHTML()+'</section>';
 const hb=$("#home-body");
 /* every long section folds */
 [...hb.querySelectorAll(":scope > .home-sec")].forEach(sec=>{if(sec.dataset.hs)return;const lab=sec.querySelector(".lab");if(!lab)return;const id=HSLAB[lab.textContent.trim().toLowerCase()];if(!id)return;
  let extra="";if(id==="porter"){const f=eggsFound();extra='<span class="hs5-meter" aria-hidden="true">'+EGGS.map(e=>'<i class="'+(f.has(e[0])?"on":"")+'"></i>').join("")+'</span>'}
  if(id==="howto")extra='<span class="owl5" role="button" tabindex="0" data-owl5 aria-label="An owl">'+G("owl")+'<span class="owl5-b" aria-hidden="true">Tu-whit!</span></span>';
  if(id==="acts")extra='<span class="mono hs5-hint">'+ACTS.length+' acts</span>';if(id==="cast")extra='<span class="mono hs5-hint">'+frPersonae().reduce((n,g)=>n+g[1].length,0)+' parts</span>';if(id==="ctx")extra='<span class="mono hs5-hint">'+CTX.length+' cards</span>';
  collapsify(sec,id,extra)});
 /* on this page */
 const ids=[...hb.querySelectorAll(":scope > .home-sec[data-hs]")].map(s=>s.dataset.hs);
 hb.querySelector(".ways").insertAdjacentHTML("afterend",'<nav class="otp5" aria-label="On this page"><span class="mono">On this page</span><div class="otp5-l">'+ids.map(id=>'<button type="button" data-h5jump="'+id+'">'+esc(HSNAME[id]||id)+'</button>').join("")+'</div><span class="otp5-all"><button type="button" class="small-btn" data-h5all="1">Open all</button><button type="button" class="small-btn" data-h5all="0">Close all</button></span></nav>');
}

/* ================= QUOTATION BANK ================= */
const QF={sp:"all",th:"all",act:0,flex:false,s:""};
function renderBank(){
 const sp=[["all","Everyone"],["macbeth","Macbeth"],["lady","Lady Macbeth"],["witches","Witches & apparitions"],["banquo","Banquo"],["macduff","Macduff"],["malcolm","Malcolm"],["others","Others"]];
 const pick=(k,v,l,on)=>'<button type="button" class="pick" data-qf="'+k+':'+v+'" aria-pressed="'+on+'">'+esc(l)+'</button>';
 $("#quotes-body").innerHTML=
 '<div class="arc-top"><div><h2>Quotations to learn.</h2><p>Every key quotation in the play, with who says it and where. Learn a few flexible ones well: the starred quotations work for many different questions.</p></div><label class="qb-searchlab" for="qb-search"><span class="mono">Search words, speakers, scenes</span><input id="qb-search" class="qb-search" type="search" placeholder="e.g. blood, hereafter, 3.4" value="'+esc(QF.s)+'"></label></div>'+
 '<div class="picker qb-filters">'+
  '<div class="pick-row"><span class="mono">Who says it</span><div class="opts">'+sp.map(([v,l])=>pick("sp",v,l,QF.sp===v)).join("")+'</div></div>'+
  '<div class="pick-row"><span class="mono">Theme</span><div class="opts">'+pick("th","all","Any theme",QF.th==="all")+TR.theme.map(t=>pick("th",t.id,t.name,QF.th===t.id)).join("")+'</div></div>'+
  '<div class="pick-row"><span class="mono">Act</span><div class="opts">'+pick("act",0,"Whole play",QF.act===0)+ACTS.map(a=>pick("act",a.n,"Act "+a.r,QF.act===a.n)).join("")+pick("flex","1","★ Most flexible only",QF.flex)+'</div></div>'+
 '</div><p class="qb-count mono" id="qb-count"></p><div class="qb-grid" id="qb-results"></div>';
 renderQBResults();
}
function renderQBResults(){
 if(!$("#qb-count"))return;
 const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'");const s=norm(QF.s.trim());
 const list0=QB.filter(x=>{const e=byId(x.e);
  if(QF.sp!=="all"&&x.sp!==QF.sp)return false;
  if(QF.th!=="all"&&!e.themes.includes(QF.th))return false;
  if(QF.act&&e.act!==QF.act)return false;
  if(QF.flex&&!x.flex)return false;
  if(s&&!norm(x.q.t+" "+x.q.s+" "+e.sc+" "+e.title).includes(s))return false;return true});
 const fq=frOn()&&!fr9S().all.qb,list=fq?list0.filter(x=>frIdOk(x.e)):list0,fqHid=list0.length-list.length;
 $("#qb-count").innerHTML=esc("Showing "+list.length+" of "+(fq?QB.filter(x=>frIdOk(x.e)).length:QB.length)+" quotations"+(S.recall?" · Recall is on: tap the gaps":""))+(fqHid?'<br><span class="fr9-more">'+fqHid+' more quotation'+(fqHid===1?' is':'s are')+' from scenes you have not read yet. <button type="button" class="small-btn" data-fr9all="qb">Show them</button></span>':"");
 $("#qb-results").innerHTML=list.length?list.map(x=>{const e=byId(x.e);const exKey=EXPLODE[x.key]?x.key:null;
  return '<article class="qcard">'+(x.flex?'<span class="star" title="Flexible: works for many questions">★</span>':"")+'<blockquote>'+quoteHTML(x.q,true)+'</blockquote><p class="who3">'+esc(x.q.s)+' · <button type="button" class="q-ev" data-openev="'+e.id+'" title="Open this moment on the timeline">'+e.sc+' · '+esc(e.title)+'</button></p><div class="tags">'+e.themes.map(id=>'<span class="tag small">'+esc(TR.theme.find(t=>t.id===id).name)+'</span>').join("")+'</div><div class="acts">'+(exKey?'<button type="button" class="small-btn red" data-explode="'+exKey+'">Explode</button>':"")+'<button type="button" class="small-btn" data-qip="'+QB.indexOf(x)+'" title="Open the Play tab at this line" aria-label="Read it in the play">Read it</button>'+sv5(x.q.t,x.q.s,e.sc.split("–")[0],exKey||"")+'<button type="button" class="small-btn" data-copy="'+esc("‘"+x.q.t+"’ ("+x.q.s+", "+e.sc+")")+'">Copy</button></div></article>'}).join(""):'<p class="empty">No quotations match. Try fewer filters, or a different word.</p>';
}

/* ================= QUIZ ================= */
const rnd=n=>Math.floor(Math.random()*n);
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function sample(a,k){return shuffle(a).slice(0,k)}
const QNAMES=["Macbeth","Lady Macbeth","Banquo","The Witches","Macduff","Malcolm","Duncan","Ross","The Porter","Lady Macduff"];
const gapWord=g=>g.replace(/[”’“‘,.;:!?]+$/,"");
function blanked(q){let t=verse(q.t);const w=esc(gapWord(q.gap)),k=t.lastIndexOf(w);if(k>=0)t=t.slice(0,k)+'<span class="blank">______</span>'+t.slice(k+w.length);return '‘'+t+'’'}
const GEN={
 who(){const pool=QB.filter(x=>speakerName(x.q.s)&&x.e<=LIM());const it=pool[rnd(pool.length)],ans=speakerName(it.q.s),e=byId(it.e);
  const d=sample(QNAMES.slice(0,6).filter(n=>n!==ans),3);
  return {kind:"Who said it?",quote:'‘'+verse(it.q.t)+'’',ask:"Who says this?",opts:shuffle([ans,...d]),ans,fb:ans+" says this in "+e.sc+", ‘"+e.title+"’.",ev:e.id}},
 gap(){const es=EV.filter(e=>e.q.gap&&e.id<=LIM());const e=es[rnd(es.length)],ans=gapWord(e.q.gap);
  const uniq=l=>{const seen=new Set([ans.toLowerCase()]);return l.filter(x=>x!==e).map(x=>gapWord(x.q.gap)).filter(w=>{const k=w.toLowerCase();if(seen.has(k))return false;seen.add(k);return true})};let pool=uniq(es);if(pool.length<3)pool=uniq(EV.filter(x=>x.q.gap));
  return {kind:"Finish the quotation",quote:blanked(e.q),ask:"Which word or words are missing?",opts:shuffle([ans,...(GAPALT[e.id]||sample(pool,3))]),ans,fb:"‘"+e.q.t.replace(/ \/ /g," / ")+"’ ("+e.q.s+", "+e.sc+")",ev:e.id}},
 first(){const fp=EV.filter(e=>e.id<=Math.max(2,LIM()));let a,b,n=0;do{[a,b]=sample(fp,2)}while(a.sc===b.sc&&++n<20);const ans=(a.id<b.id?a:b).title;const later=(a.id<b.id?b:a);
  return {kind:"Which comes first?",quote:"",ask:"Which of these happens first?",opts:shuffle([a.title,b.title]),ans,fb:"‘"+ans+"’ ("+(a.id<b.id?a:b).sc+") comes before ‘"+later.title+"’ ("+later.sc+").",ev:(a.id<b.id?a:b).id}},
 next(){const L=Math.max(3,LIM()),pool=EV.filter(e=>e.then.to&&e.then.to<=L),e=pool[rnd(pool.length)],tg=byId(e.then.to),ans=tg.title;
  return {kind:"What happens next?",quote:"",ask:"After ‘"+e.title+"’ ("+e.sc+"), what happens next?",opts:shuffle([ans,...sample(EV.filter(x=>(x.id<e.id||x.id>tg.id)&&x.id<=Math.max(L,6)),3).map(x=>x.title)]),ans,fb:e.then.t,ev:tg.id}},
 act(){const aq=QB.filter(x=>x.e<=LIM()),it=aq[rnd(aq.length)],e=byId(it.e),ans="Act "+ACTS[e.act-1].r;
  return {kind:"Which act?",quote:'‘'+verse(it.q.t)+'’',ask:"Which act is this from?",opts:shuffle([ans,...sample(ACTS.filter(a=>a.n!==e.act),3).map(a=>"Act "+a.r)]),ans,fb:it.q.s+", "+e.sc+", ‘"+e.title+"’.",ev:e.id}}
};
const QZ={mode:"round",qs:[],k:0,res:[],picked:null,ord:null,dn:null,shown:false};
function newRound(){QZ.hailed=false;const kinds=shuffle(["who","who","gap","gap","first","next","next","act","whoami","whoami"]);QZ.qs=kinds.map(k=>GEN[k]());QZ.k=0;QZ.res=[];QZ.picked=null}
function newOrder(){const set=sample(EV.map((e,i)=>i),5).sort((a,b)=>a-b);QZ.ord={set,shown:shuffle(set),picked:[]}}
function newDoNow(){QZ.dn=shuffle(["who","gap","next","whoami","first"]).map(k=>GEN[k]());QZ.shown=false}
function verdict(n){if(n===10)return["‘Thou hast it now, King, Cawdor, Glamis, all.’","Banquo, 3.1"];if(n>=7)return["‘I have bought / Golden opinions from all sorts of people.’","Macbeth, 1.7"];if(n>=4)return["‘Screw your courage to the sticking place, / And we’ll not fail.’","Lady Macbeth, 1.7"];return["‘What’s done, cannot be undone.’ But a new round can.","after Lady Macbeth, 5.1"]}
function renderQuiz(){
 const qm='<div id="qz-main" class="qz-main"></div>';
 /* First reading: the games draw on the whole play, so the game area sits under a cover until the play is read */
 $("#quiz-body").innerHTML=gameHead()+(frMore()&&QZ.mode!=="class"?frCover(qm,"The games draw on the whole play, to the last scene.","games",frReadOn()):qm);
 if(QZ.mode==="round"&&!QZ.qs.length)newRound();
 if(QZ.mode==="order"&&!QZ.ord)newOrder();
 if(QZ.mode==="donow"&&!QZ.dn)newDoNow();
 if(QZ.mode==="spin"&&!GM.spin)newSpin();
 if(QZ.mode==="insult"&&!GM.ins)newIns();
 renderQZ();
}
/* a question that asks who is speaking shows each one's woodcut beside the name */
const FACEX={ladymacduff:"wren",donalbain:"smile",fleance:"fleeing",ross:"letter",porter:"door",lennox:"torch",doctor:"candle",captain:"helmet",angus:"robe"};
const faceG=n=>{const k=Object.keys(SPNAME).find(k=>SPNAME[k]===n),g=k&&(PEOPLE[k]?PEOPLE[k].glyph:FACEX[k]);return g?'<span class="qz-face" aria-hidden="true">'+G(g)+'</span>':""};
function optsHTML(q,picked,attr){return '<div class="qz-opts">'+q.opts.map((o,k)=>{let c="qz-opt";if(picked!=null){if(o===q.ans)c+=" right";else if(k===picked)c+=" wrong"}return '<button type="button" class="'+c+'" '+(picked!=null?'disabled':'data-'+attr+'="'+k+'"')+'><span class="ltr">'+"ABCD"[k]+'</span>'+esc(o)+(/^Who /.test(q.ask||"")?faceG(o):"")+'</button>'}).join("")+'</div>'}
function renderQZ(){
 if(QZ.mode==="fours")return renderFours();if(QZ.mode==="guess")return renderGuess();
 const m=$("#qz-main");if(!m)return;
 if(QZ.mode==="equiv")return renderEquiv();if(QZ.mode==="pairs")return renderPairs();if(QZ.mode==="diagnose")return renderDiag();
 if(QZ.mode==="moreless")return renderML();if(QZ.mode==="layon")return renderLayon();if(QZ.mode==="banquet")return renderBanquet();
 if(["whosaid","finish","where","oldwords"].includes(QZ.mode))return renderWG();
 if(QZ.mode==="speech"){if(!GM.sp)newSpeech();return renderSpeech()}
 if(QZ.mode==="be")return renderBe();
 if(QZ.mode==="spin")return renderSpin();
 if(QZ.mode==="insult")return renderInsult();
 if(QZ.mode==="blitz")return renderBlitz();
 if(QZ.mode==="round"){
  const dots='<div class="score" role="img" aria-label="Score so far">'+Array.from({length:10},(_,k)=>'<i class="'+(QZ.res[k]===true?"ok":QZ.res[k]===false?"no":"")+(k===QZ.k?" cur":"")+(k===QZ.k&&QZ.picked!=null?" new":"")+'"></i>').join("")+'</div>';
  if(QZ.k>=10){const n=QZ.res.filter(Boolean).length;if(n===10&&!QZ.hailed){QZ.hailed=true;setTimeout(hailEgg,300)}const best=Math.max(n,+lsGet("lf-best")||0);lsSet("lf-best",best);const v=verdict(n);
   m.innerHTML='<div class="qz-card qz-end">'+dots+'<p class="qz-kind">Round complete</p><p class="qz-big">'+n+'<small>/10</small></p><blockquote class="qz-verdict">'+verse(v[0])+'</blockquote><p class="mono">'+esc(v[1])+' · Your best: '+best+'/10</p><div class="q-actions"><button type="button" class="btn red" data-qz-mode="round" data-restart>Play again</button><button type="button" class="btn" data-qz-mode="order">Try Put in order</button></div></div>';return}
  const q=QZ.qs[QZ.k];const p=QZ.picked;
  m.innerHTML='<div class="qz-card">'+dots+'<p class="qz-kind">'+esc(q.kind)+' · '+(QZ.k+1)+' of 10</p>'+(q.quote?'<blockquote class="qz-quote">'+q.quote+'</blockquote>':"")+'<p class="qz-ask">'+esc(q.ask)+'</p>'+optsHTML(q,p,"qz-opt")+
   (p!=null?'<div class="qz-fb '+(q.opts[p]===q.ans?"good":"bad")+'"><p class="mono">'+(q.opts[p]===q.ans?"Correct":"Not quite · the answer is "+esc(q.ans))+'</p><p>'+esc(q.fb)+'</p><div class="q-actions"><button type="button" class="btn red" data-qz-next>'+(QZ.k===9?"See your score":"Next question")+' →</button><button type="button" class="btn" data-openev="'+q.ev+'">Open the moment</button></div></div>':"")+'</div>';
 }
 if(QZ.mode==="order"){
  const o=QZ.ord,done=o.picked.length===o.set.length;
  let out='<div class="qz-card"><p class="qz-kind">Put in order</p><p class="qz-ask">Tap these five scenes in the order they happen.</p><div class="ord-grid">'+o.shown.map(i=>{const e=EV[i],pos=o.picked.indexOf(i);return '<button type="button" class="ord'+(pos>=0?" on":"")+'" '+(pos>=0||done?'disabled':'data-ord="'+i+'"')+'>'+(pos>=0?'<span class="ord-n">'+(pos+1)+'</span>':"")+G(e.glyph)+'<b>'+esc(e.title)+'</b><span>'+esc(e.short)+'</span></button>'}).join("")+'</div>';
  if(done){const n=o.picked.filter((x,k)=>x===o.set[k]).length;out+='<div class="qz-fb '+(n===5?"good":"bad")+'"><p class="mono">'+n+' of 5 in the right place</p><ol class="ord-ans">'+o.set.map((i,k)=>'<li class="'+(o.picked[k]===i?"ok":"no")+'"><b>'+EV[i].sc+'</b> '+esc(EV[i].title)+(o.picked[k]===i?' ✓':' <em>(you put ‘'+esc(EV[o.picked[k]].title)+'’)</em>')+'</li>').join("")+'</ol><div class="q-actions"><button type="button" class="btn red" data-ord-new>New set of five</button></div></div>'}
  else if(o.picked.length)out+='<div class="q-actions"><button type="button" class="btn" data-ord-reset>Start again</button></div>';
  m.innerHTML=out+'</div>';
 }
 if(QZ.mode==="donow"){
  m.innerHTML='<div class="qz-card donow"><div class="dn-head"><div><p class="qz-kind">Do Now · five questions for the board</p><p class="dn-sub">Answer on mini whiteboards or in books. Then reveal.</p></div><div class="q-actions"><button type="button" class="btn red" data-dn-reveal>'+(QZ.shown?"Hide answers":"Reveal answers")+'</button><button type="button" class="btn" data-dn-new>New Do Now</button></div></div><ol class="dn-list">'+QZ.dn.map(q=>'<li><p class="qz-kind">'+esc(q.kind)+'</p>'+(q.quote?'<blockquote class="qz-quote">'+q.quote+'</blockquote>':"")+'<p class="qz-ask">'+esc(q.ask)+'</p><ol class="dn-opts" type="A">'+q.opts.map(o=>'<li class="'+(QZ.shown&&o===q.ans?"ans":"")+'">'+esc(o)+'</li>').join("")+'</ol>'+(QZ.shown?'<p class="dn-fb">'+esc(q.fb)+'</p>':"")+'</li>').join("")+'</ol></div>';
 }
}

/* ================= PLAN ================= */
const P={e:7,f:"theme:ambition"};
function renderPlan(){
 const fo=(type,lab)=>'<optgroup label="'+lab+'">'+TR[type].map(t=>'<option value="'+type+':'+t.id+'"'+(P.f===type+":"+t.id?" selected":"")+'>'+esc(t.name)+'</option>').join("")+'</optgroup>';
 $("#plan-body").innerHTML='<div class="arc-top"><div><p class="lab">Paper 1, Section A</p><h2>Plan an essay.</h2><p>Choose an extract and a focus. The planner lays out the extract (microscope), the moments before and after it on that thread (telescope), and context that explains it.</p></div></div>'+
 '<div class="plan-controls"><label for="plan-e">The extract<select id="plan-e">'+EV.map(e=>'<option value="'+e.id+'"'+(e.id===P.e?" selected":"")+'>'+e.sc+' · '+esc(e.title)+'</option>').join("")+'</select></label><label for="plan-f">The focus of the question<select id="plan-f">'+fo("character","Characters")+fo("theme","Themes")+fo("motif","Motifs")+'</select></label><button type="button" class="btn" data-plan-rand>Random question</button></div><div id="plan-out"></div>';
 renderPlanOut();
}
function renderPlanOut(){
 const [ty,id]=P.f.split(":"),t=TR[ty].find(x=>x.id===id),ev=byId(P.e);
 const nm=ty==="character"?t.name:t.name.toLowerCase().replace(/ & /g," and ");
 const question=ty==="character"?"Starting with this extract, explore how Shakespeare presents "+t.name+" in Macbeth.":ty==="theme"?"Starting with this extract, explore how Shakespeare presents "+nm+" in Macbeth.":"Starting with this extract, explore how Shakespeare uses the motif of "+nm+" in Macbeth.";
 const on=t.steps.find(s=>s.e===ev.id);
 const before=t.steps.filter(s=>s.e<ev.id),after=t.steps.filter(s=>s.e>ev.id);
 const pickB=before.length>2?[before[0],before[before.length-1]]:before,pickA=after.length>2?[after[0],after[after.length-1]]:after;
 const mom=s=>{const e=byId(s.e);return '<div class="pmom"><p class="mono">'+(s.r||e.sc)+' · '+esc(e.title)+'</p><blockquote>‘'+verse(s.q)+'’</blockquote><p>'+esc(s.n)+'</p></div>'};
 const ctxs=CTX.filter(c=>c.ev.includes(ev.id)||t.steps.some(s=>c.ev.includes(s.e))).slice(0,2);
 const frames=ty==="character"?["At the start of the play, "+t.name+" ___; by the end, ___.","In the extract, Shakespeare presents "+t.name+" as ___, which matters because ___.","This reading is complicated by ___, where ___."]:["Shakespeare presents "+nm+" as ___, but ___.","In the extract, "+nm+" ___; across the whole play it becomes ___.","The more obvious reading is ___; it is complicated by ___."];
 const key="lf-plan-"+P.e+"-"+P.f;
 const checks=["The extract","The whole play","The question answered in every paragraph","Short, precise references","Accurate spelling and punctuation (AO4)"];
 $("#plan-out").innerHTML='<p class="plan-q"><span class="mono">The question</span>'+esc(question)+'</p>'+
 '<div class="plan-grid">'+
  '<div class="plan-box"><p class="mono">Microscope · the extract</p><h3>'+ev.sc+' · '+esc(ev.title)+'</h3>'+(on?'<div class="pmom on"><p class="mono">On the '+esc(t.name)+' thread</p><blockquote>‘'+verse(on.q)+'’</blockquote><p>'+esc(on.n)+'</p></div>':'<p class="plan-warn">This scene is not on the '+esc(t.name)+' thread. That can still work: ask how the extract sets up, delays or contrasts with the moments on the right.</p>')+'<div class="pmom"><p class="mono">Key quotation</p><blockquote>‘'+verse(ev.q.t)+'’</blockquote><p>Method: '+esc(ev.method)+'</p></div>'+(EXPLODE[ev.id]?'<button type="button" class="btn red" data-explode="'+ev.id+'" style="align-self:flex-start">Explode this quotation</button>':"")+'</div>'+
  '<div class="plan-box"><p class="mono">Telescope · the whole play</p><h3>Before and after</h3>'+(pickB.length?'<p class="lab">Before the extract</p>'+pickB.map(mom).join(""):'<p class="plan-warn">Nothing on this thread comes before the extract. Your argument can begin here.</p>')+(pickA.length?'<p class="lab">After the extract</p>'+pickA.map(mom).join(""):'<p class="plan-warn">Nothing on this thread comes after the extract. Say where this idea stands at the end.</p>')+'<button type="button" class="btn" data-trace="'+P.f+'" data-goview="trace" style="align-self:flex-start">See the whole thread →</button></div>'+
  '<div class="plan-box"><p class="mono">Context that explains · AO3</p><h3>Only if it helps</h3>'+(ctxs.length?ctxs.map(c=>'<div class="pmom"><p class="mono">'+esc(c.t)+'</p><p>'+esc(c.x)+'</p><p class="good"><b>✓ Woven in</b> '+esc(c.good)+'</p><button type="button" class="linkish" data-ctxgo="'+c.id+'">Open the card →</button></div>').join(""):'<p class="plan-warn">No card fits closely. Context is only 6 of the 30 marks: explain an idea in the play rather than adding a fact.</p>')+'</div>'+
  '<div class="plan-box plan-mine"><p class="mono">My argument</p><h3>Answer the question first</h3><div class="pm-l"><p class="lab">Sentence starters</p><ul class="frames">'+frames.map(f=>'<li>'+esc(f)+'</li>').join("")+'</ul><label class="sr-only" for="plan-thesis">My argument</label><textarea id="plan-thesis" data-plan-note="'+key+'" placeholder="One or two sentences that answer the question…">'+esc(lsGet(key)||"")+'</textarea>'+swHereNote()+'</div><div class="pm-r"><p class="lab">Final check</p><div class="checks">'+checks.map((c,k)=>'<label><input type="checkbox" id="pc-'+k+'"> '+esc(c)+'</label>').join("")+'</div></div></div>'+
 '</div>'+aoStrip("Before you write: check the AOs");
}

