/* ================= SEARCH ================= */
let SINDEX=null;
function buildIndex(){const I=[],nq=s=>s.replace(/ \/ /g," / ");
 [["home","Title page"],["timeline","Timeline"],["read","The whole play"],["know","Knowledge organiser"],["people","People"],["trace","Trace a thread"],["arcs","Arcs"],["prophecies","Prophecies"],["quotes","Quotation bank"],["extract","Extract practice"],["quiz","Games"],["plan","Plan an answer"],["classroom","Classroom tools"],["context","Context (AO3)"],["aos","AO guide: assessment objectives"]].forEach(([v,l])=>I.push({k:"Page",t:l,s:"",h:l+(v==="aos"?" AO1 AO2 AO3 AO4 marks levels assessment objectives":""),a:"view:"+v}));
 CTX.forEach(c=>I.push({k:"Context",t:c.t,s:c.one,h:c.t+" "+c.one+" "+c.x,a:"ctx:"+c.id}));
 AOG.aos.forEach(a=>I.push({k:"AO guide",t:a.ao+" · "+a.name,s:a.full,h:a.ao+" "+a.name+" "+a.full+" "+a.plain,a:"ao:"+a.ao}));
 XKEYS().forEach(k=>{const X=EXPLODE[k];I.push({k:"Explosion",t:"‘"+nq(X.q)+"’",s:X.s+(X.arg?" · "+X.arg:""),h:X.q+" "+X.s+" "+(X.p||""),a:"explode:"+k})});
 EV.forEach(e=>I.push({k:"Moment",t:e.sc+" · "+e.title,s:e.plot,h:e.sc+" "+e.title+" "+e.plot+" "+e.place,a:"go:"+idx(e.id)}));
 Object.keys(PEOPLE).forEach(id=>{const T=TR.character.find(c=>c.id===id);I.push({k:"Character",t:T.name,s:T.thesis,h:T.name+" "+T.role+" "+T.thesis,a:"person:"+id})});
 ["theme","motif"].forEach(ty=>TR[ty].forEach(t=>I.push({k:ty==="theme"?"Theme":"Motif",t:t.name,s:t.thesis,h:t.name+" "+t.thesis+" "+(t.gloss||""),a:"trace:"+ty+":"+t.id})));
 const seen=new Set();const addQ=(q,sp,e)=>{if(seen.has(q))return;seen.add(q);const ev=byId(e),r=qLine(q,evScenes(ev),sp);I.push({k:"Quotation",t:"‘"+nq(q)+"’",s:(sp?sp+" · ":"")+ev.sc+" · "+ev.title,h:q+" "+(sp||""),a:r?"read:"+r.si+":"+r.ri:"go:"+idx(e)})};
 QB.forEach(x=>addQ(x.q.t,x.q.s,x.e));["character","theme","motif"].forEach(ty=>TR[ty].forEach(t=>t.steps.forEach(st=>addQ(st.q,"",st.e))));
 EXTRACTS.forEach(x=>{I.push({k:"Key extract",t:x.sc+" · "+x.t,s:x.s,h:x.sc+" "+x.t+" "+x.s,a:"extract:"+x.id});const inPlay=new Set((LBS[SCI[x.sc]]||[]).map(L=>L.p));x.r.forEach(r=>{if((r[0]==="t"||r[0]==="i")&&!inPlay.has(plain(r[1])))I.push({k:"Key extract line",t:r[1],s:x.sc+" · "+x.t,h:r[1],a:"extract:"+x.id,line:1})})});
 Object.entries(TERMS).forEach(([k,v])=>I.push({k:"Term",t:k,s:v,h:k+" "+v,a:"none"}));
 PLAY.forEach((p,si)=>I.push({k:"Play scene",t:p.id+" · "+p.t,s:p.sum,h:p.id+" "+p.t+" "+p.sum,a:"read:"+si+":-1"}));
 /* a Line result shows who speaks it, the act and scene, and the lines either side. No line numbers: they can be one out. */
 LBS.forEach((B,si)=>B.forEach((L,j)=>I.push({k:"Line",t:L.p,s:spk(L)+" · Act "+L.a+", Scene "+PLAY[si].s+" ("+L.sc+")",h:L.p,a:"read:"+si+":"+L.ri,line:1,L,j})));
 PLAY.forEach((p,si)=>p.g.forEach(g=>I.push({k:"Gloss",t:g[0],s:g[1]+" · "+p.id,h:g[0],a:"read:"+si+":-1",line:1})));
 I.push({k:"Page",t:"Resources",s:"Videos, revision guides, podcasts and full productions",h:"Resources videos youtube podcasts revision guides bitesize productions further reading links",a:"view:resources"});
 RS6ALL.forEach(it=>I.push({k:"Resource",t:it.t,s:it.src+(it.lv!=="a"?" · "+RS6LV[it.lv]:""),h:it.t+" "+it.src+" "+(it.d||"")+" "+(it.cast||"")+" "+(it.dir||"")+" resource",a:"res:item:"+it.id}));
 I.push({k:"Page",t:"Step by step",s:"A calmer route for grades 4 and 5: five steps, fewer quotations, more help",h:"step by step steps grade 4 grade 5 send eal scaffold calmer simple easy help intervention",a:"s7:start"});
 S7PAGES.forEach(P=>I.push({k:"Page",t:"Step by step · "+P.n+" "+P.t,s:P.goal,h:"step by step "+P.t+" "+P.h+" "+P.goal,a:"s7:"+P.id}));
 I.push({k:"Page",t:"Step by step · teacher notes",s:"Diagnose, plan sessions, EAL, SEND and access arrangements",h:"teacher notes intervention diagnose send eal access arrangements jcq reader scribe extra time ta prompts feedback codes",a:"s7:teachers"});
 S7X.forEach(x=>I.push({k:"Page",t:"Step by step · extract · "+x.t,s:x.q,h:"step by step extract "+x.t+" "+x.q+" "+x.sc,a:"s7:x:"+x.id}));
 I.push({k:"Page",t:"Workshop",s:(w8y9()?"Find and fix, word explorer":"Paragraph builder, grades 4 6 8, find and fix, word explorer"),h:"workshop writing paragraph essay model answers grades vocabulary words",a:"wk:build"});
 w8vis().forEach(t=>I.push({k:"Workshop",t:t[1],s:t[2],h:t[1]+" "+t[2]+" workshop "+(t[0]==="models"?"grade 4 grade 6 grade 8 model answer exemplar compare":t[0]==="fix"?"mistakes errors spot fix proofread misused quote retelling context":t[0]==="words"?"vocabulary tier 2 tier 3 roots etymology word families glossary":"drag order sentence stems paragraph structure peel"),a:"wk:"+t[0]}));
 W8VOC.forEach(v=>I.push({k:"Word",t:v.w,s:v.d,h:v.w+" "+v.d+" vocabulary word explorer "+v.f.join(" "),a:"wk:words"}));
 I.push({k:"Game",t:"Hidden fours",s:"Sixteen tiles, four hidden groups: quotations, characters, themes, methods",h:"hidden fours connections groups puzzle sixteen game",a:"game:fours"});
 I.push({k:"Game",t:"Guess who?",s:"Find the character with yes-or-no questions, or let the page guess yours",h:"guess who character yes no questions game",a:"game:guess"});
 I.forEach(it=>it.n=snorm(it.h));return I}
/* accents are folded ("weird" finds weïrd, "blessed" finds blessèd); full stops that end a sentence become spaces, so "sleep." is the whole word sleep; 3.4 and 1.3.1 keep theirs */
const snorm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘'“”]/g,"").replace(/[^a-z0-9. ]/g," ").replace(/(^|[^0-9])\.|\.(?![0-9])/g,"$1 ");
/* the speaker of a line, from its label: brackets dropped, title case ("MACBETH [aside]" gives "Macbeth") */
const spk=L=>L.lab.replace(/\s*[\[(].*$/,"").trim().toLowerCase().replace(/(^|[\s,’'-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
/* the play scenes an event covers: "1.3–1.4" is two scenes */
function evScenes(ev){const [a,b]=ev.sc.split("–"),o=[];if(SCI[a]==null)return o;for(let i=SCI[a];i<=(SCI[b||a]==null?SCI[a]:SCI[b||a]);i++)o.push(i);return o}
/* find where a bank quotation really sits in the play: the line it starts in, as [scene, row]. The event's own scenes first, then any single match in the whole play; null if unsure. */
const sKey=t=>fold(t).replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
let LKEY=null;
/* sp is the speaker the bank gives: when several lines hold the words (“Hail, King of Scotland.” is said by Macduff and then by All), the one that speaker says wins; otherwise the first */
function qLine(text,sis,sp){if(!LKEY)LKEY=LBS.map(B=>B.map(L=>sKey(L.p)));
 const t=text.split("…")[0],k=sKey(plain(t));if(k.length<6)return null;const n=t.split(" / ").length+1;
 const inScene=(si,many)=>{const K=LKEY[si],hits=[];for(let i=0;i<K.length;i++){let s=K[i];for(let m=1;m<=n&&i+m<K.length;m++)s+=" "+K[i+m];const at=s.indexOf(k);if(at>=0&&at<K[i].length){hits.push({si,ri:LBS[si][i].ri,who:spk(LBS[si][i]).toLowerCase()});if(!many)break}}return hits};
 const who=String(sp||"").split(/[·,]/)[0].trim().toLowerCase(),mine=[];for(const si of sis)mine.push(...inScene(si,1));
 if(mine.length){const r=(who&&mine.find(h=>h.who===who))||mine[0];return {si:r.si,ri:r.ri}}
 const all=[];for(let si=0;si<PLAY.length;si++){if(sis.includes(si))continue;const r=inScene(si)[0];if(r){all.push(r);if(all.length>1)return null}}
 return all.length===1?all[0]:null}
function y9Blocked(a){return a==="view:extract"||a==="view:plan"||a==="ao:AO2"||a==="ao:AO4"||/^extract:/.test(a)}
let SLT=0;
function renderSearch(){if(!SINDEX)SINDEX=buildIndex();const raw=$("#srch").value.trim(),q=snorm(raw).trim(),box=$("#srch-res");
 /* the live region follows 600 ms after typing stops, so a screen reader hears the outcome once */
 const say=m=>{clearTimeout(SLT);SLT=setTimeout(()=>{const l=$("#srch-live");if(l)l.textContent=m},600)};
 if(!q){box.innerHTML='<p class="srch-empty">Try <b>blood</b>, <b>Banquo</b>, <b>3.4</b>, <b>equivocation</b> or any line you half-remember. Each line of the play shows who says it, the act and scene, and the lines either side.</p>';say("");return}
 const words=q.split(/\s+/).filter(Boolean),qq=q.replace(/\s+/g," "),CAP=60;const y9=YR.get()===9;
 /* lines are searched from three letters, but three-letter searches match whole words only (so "sea" does not find every "season") */
 const wq=new RegExp("(^| )"+qq.replace(/[.]/g,"\\.")+"( |$)");
 let res=SINDEX.filter(it=>(!it.line||(q.length>=3&&(q.length>=4||wq.test(it.n))))&&!(y9&&y9Blocked(it.a))&&words.every(w=>it.n.includes(w)));
 const order=["Page","AO guide","Moment","Play scene","Character","Theme","Motif","Context","Workshop","Game","Quotation","Explosion","Term","Word","Resource","Gloss","Key extract","Key extract line","Line"],ord=k=>{const i=order.indexOf(k);return i<0?order.length:i};
 /* best match first: exact title, whole words in the title, title starts with it, title contains it, then anywhere; category breaks ties */
 const rank=it=>{const t=it.tn||(it.tn=snorm(it.t).replace(/\s+/g," ").trim());return t===qq?0:wq.test(t)?1:t.startsWith(qq)?2:t.includes(qq)?3:words.every(w=>t.includes(w))?4:it.n.includes(qq)?5:6};res.forEach(it=>it.rk=rank(it));res.sort((a,b)=>a.rk-b.rk||ord(a.k)-ord(b.k));
 const frAll=frOn()&&!fr9S().all.search;let frHid=0,frFoot="";if(frAll){const k=res.length;res=res.filter(frItemOk);frHid=k-res.length;res.forEach(it=>{if(it.k==="Character"||it.k==="Theme"||it.k==="Motif")it.fs=1});if(frHid)frFoot='<p class="fr9-more">'+frHid+' more result'+(frHid===1?' is':'s are')+' from scenes you have not read yet. <button type="button" class="small-btn" data-fr9all="search">Show them</button></p>'}
 const n=res.length;res=res.slice(0,CAP);
 if(!n){const none="Nothing found for ‘"+raw+"’. Check the spelling, or try part of the word: sleep also finds sleeping, asleep and sleepy. For a scene, type its number, such as 2.2.",more=q.length<3?"Type at least three letters to search the lines of the play.":"";
  box.innerHTML='<p class="srch-empty">'+esc(none)+'</p>'+(more?'<p class="srch-empty">'+esc(more)+'</p>':"")+frFoot;say(none+(more?" "+more:"")+(frHid?" "+frHid+" more are from scenes you have not read yet.":""));return}
 /* short words (under three letters, or the whole search under four) are marked as whole words only: "a" does not mark the letters inside "air-drawn" */
 const hre=new RegExp("(?:"+words.map(w=>{const e=w.replace(/\./g,"\\.");return w.length<3||q.length<4?"\\b"+e+"\\b":e}).join("|")+")","gi");
 /* a neighbouring line in the same scene; its speaker is named only when it changes */
 const ctx=(it,d,cls,lab)=>{const M=LBS[it.L.si][it.j+d];return M?'<span class="srch-ctx '+cls+'"><span class="sr-only">'+lab+': </span>'+(spk(M)!==spk(it.L)?'<i>'+esc(spk(M))+':</i> ':"")+esc(M.p)+'</span>':""};
 const more=n>CAP&&/^[a-z]{3,}$/.test(q)?'<button type="button" class="btn srch-more" data-sgo="hunt:'+q+'">Every use of ‘'+q+'’, scene by scene, in the Word hunt</button>':"";
 box.innerHTML='<p class="mono srch-n">'+n+' result'+(n===1?"":"s")+(n>CAP?" · showing "+CAP:"")+'</p>'+more+res.map(it=>{
  if(it.L){const hit=it.t.length>120?it.t.slice(0,120).replace(/\s+\S*$/,"")+"…":it.t;
   /* the name a screen reader hears: who, where, then the line itself (not the lines either side) */
   return '<button type="button" class="srch-it srch-line" data-sgo="'+esc(it.a)+'" aria-label="'+esc("Line, "+it.s.replace(" · ",", ").replace(/ \(.*$/,"")+": "+hit)+'"><span class="mono">'+esc(it.k)+'</span><b>'+hl(it.t,hre,1)+'</b><span class="srch-s">'+esc(it.s)+'</span>'+ctx(it,-1,"srch-before","Before")+ctx(it,1,"srch-after","After")+'</button>';}
  const inner='<span class="mono">'+esc(it.k)+'</span><b>'+esc(it.t)+'</b>'+(it.s&&!(frAll&&it.fs)?'<span class="srch-s">'+esc(it.s)+'</span>':"");return it.a==="none"?'<div class="srch-it srch-def">'+inner+'</div>':'<button type="button" class="srch-it" data-sgo="'+esc(it.a)+'">'+inner+'</button>'}).join("")+frFoot;
 say(n+" result"+(n===1?"":"s")+(frHid?", and "+frHid+" more from scenes you have not read yet":""))}
function openSearch(q){const d=$("#dlg-search");if(frOn())fr9S().all.search=false;openDlg(d);const i=$("#srch");i.value=typeof q==="string"?q:"";renderSearch();setTimeout(()=>{i.focus();const n=i.value.length;try{i.setSelectionRange(n,n)}catch(e){}},30)}
function sGo(a){const [k,v,w]=String(a).split(":");const ds=$("#dlg-search"),shut=()=>{if(ds.open||ds.hasAttribute("open"))closeDlg(ds)},top=()=>window.scrollTo({top:0});
 if(k==="wk"){shut();w8setTool(W8TOOLS.some(t=>t[0]===v)?v:W8.tool,false);return}
 if(k==="s7"){shut();if(v==="q")s7go("quotes",{sub:w});else if(v==="x"){S7.x=w;S7.pass=1;S7.xp={picked:[],checked:false};s7go("extract:work",{sub:w})}else s7go(v+(w?":"+w:""));return}
 if(k==="res"){shut();const id=v==="item"?w:v;
  if(S.view==="resources"){if(id)rs6Jump(id)}else{RS6ST.jump=id||null;top();setView("resources")}return}
 if(k==="tour"){openTour();return}
 if(k==="rand"){top();go(rnd(EV.length),false);return}
 if(k==="next"){const e=nextToRevise();top();go(e?idx(e.id):0,false);return}
 if(k==="readsc"){[...document.querySelectorAll("dialog[open]")].forEach(closeDlg);top();readTo(v,0,w||null);return}
 if(k==="qv"){top();QV.mode=v;S.view==="quotes"?renderQuotes():setView("quotes");return}
 if(k==="hunt"){shut();top();QV.mode="word";QV.word=v;QV.scope="play";S.view==="quotes"?renderQuotes():setView("quotes");return}
 if(k==="cx4"){top();cx4SetSub(v);return}
 if(k==="people"){top();S.person=S.mapSel=v;setView("people");return}
 shut();top();
 if(k==="go")go(+v,false);else if(k==="view")setView(v);else if(k==="person"){S.person=S.mapSel=v;setView("people")}else if(k==="trace")setTrace(v,w,"trace");else if(k==="extract"){X.id=+v;X.picked=[];X.focus=null;S.view==="extract"?renderExtract():setView("extract")}else if(k==="explode")renderExplode(v);else if(k==="ctx")goCtx(v);else if(k==="ao")goAO(v);else if(k==="game"){QZ.mode=v;setView("quiz")}else if(k==="read"){const ri=+w>=0?+w:null;setScene(+v,ri);
  /* a result that names a line leaves the keyboard on that line, once the scene has drawn */
  if(ri!=null)setTimeout(()=>{const el=document.querySelector('#rd-text .rl[data-r="'+ri+'"]');if(el)el.focus({preventScroll:true})},60)}}

/* ================= DISPLAY ================= */
function applySize(z){const r=document.documentElement;if(z==="m")delete r.dataset.size;else r.dataset.size=z;document.querySelectorAll("button[data-size]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.size===z));lsSet("lf-size",z)}
function applyCalm(on){const r=document.documentElement;if(on)r.dataset.calm="1";else delete r.dataset.calm;$("#t-calm").setAttribute("aria-pressed",!!on);lsSet("lf-calm",on?"1":"0")}
function copyText(txt,btn){const done=()=>{const o=btn.textContent;btn.textContent="Copied";setTimeout(()=>btn.textContent=o,1500)};
 try{navigator.clipboard.writeText(txt).then(done,()=>fallbackCopy(txt,btn,done))}catch(e){fallbackCopy(txt,btn,done)}}
function fallbackCopy(txt,btn,done){const ta=document.createElement("textarea");ta.value=txt;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}ta.remove();if(ok)done();else{btn.textContent="Select and copy the quotation";}}

/* ================= REBUILD THE SPEECH ================= */
const RUNS=[];EXTRACTS.forEach(x=>{let run=[],sp="";const flush=()=>{if(run.length>=7)RUNS.push({x:x.id,sp,lines:run.slice()});run=[]};x.r.forEach(r=>{if(r[0]==="s"){flush();sp=r[1].replace(/ \[.*$/,"")}else if(r[0]==="t"&&!/\[/.test(r[1]))run.push(r[1]);else flush()});flush()});
function newSpeech(){const R0=RUNS[rnd(RUNS.length)],st=rnd(R0.lines.length-5),lines=R0.lines.slice(st,st+6);GM.sp={run:R0,lines,shown:shuffle([1,2,3,4,5]),picked:[]}}
function renderSpeech(){
 const m=$("#qz-main"),P0=GM.sp,x=EXTRACTS.find(e=>e.id===P0.run.x),done=P0.picked.length===5;
 const sp=P0.run.sp.charAt(0)+P0.run.sp.slice(1).toLowerCase().replace(/\b(macbeth|macduff|malcolm|banquo|ross|duncan|lady)\b/g,w=>w[0].toUpperCase()+w.slice(1));
 let out='<div class="qz-card speech"><p class="qz-kind">Rebuild the speech · '+esc(sp)+' · '+x.sc+' · '+esc(x.t)+'</p><p class="qz-ask">The first line is given. Tap the other five lines in the right order.</p><ol class="sp-built"><li class="given">'+esc(P0.lines[0])+'</li>'+P0.picked.map((k,i)=>'<li class="'+(done?(k===i+1?"ok":"no"):"")+'">'+esc(P0.lines[k])+'</li>').join("")+'</ol>';
 if(!done)out+='<div class="sp-pool">'+P0.shown.filter(k=>!P0.picked.includes(k)).map(k=>'<button type="button" class="sp-line" data-spl="'+k+'">'+esc(P0.lines[k])+'</button>').join("")+'</div>'+(P0.picked.length?'<div class="q-actions"><button type="button" class="btn" data-sp-undo>Undo last line</button></div>':"");
 else{const n=P0.picked.filter((k,i)=>k===i+1).length;out+='<div class="qz-fb '+(n===5?"good":"bad")+'"><p class="mono">'+n+' of 5 in the right place</p>'+(n<5?'<ol class="sp-built right"><li class="given">'+esc(P0.lines[0])+'</li>'+P0.lines.slice(1).map(l=>'<li>'+esc(l)+'</li>').join("")+'</ol>':"")+'<p class="be-other">Listen for the clues: sentences that run on, rhymes, and ideas that need the line before them.</p><div class="q-actions"><button type="button" class="btn red" data-sp-new>Another speech</button><button type="button" class="btn" data-sp-extract="'+x.id+'">Open this extract</button></div></div>'}
 m.innerHTML=out+'</div>';
}

/* ================= FOUR MORE SECRETS ================= */
EGGS.push(
 ["letter","The letter","Open the letter at Inverness; / read what the husband would confess.","1.5"],
 ["seyton","The servant’s name","Tap the servant at the end / whose name sounds like a darker friend.","5.3"],
 ["kings","The line of kings","Where the prophecies are kept in rows, / tap the line of kings, and watch it grow.","4.1"],
 ["eclipse","Darkness at noon","Tap the sun the morning after: / day goes dark, and night comes faster.","2.4"]
);
function darkness(html,dur){const c=$("#lights");c.innerHTML='<p>'+html+'</p>';c.hidden=false;c.classList.remove("on");void c.offsetWidth;c.classList.add("on");setTimeout(()=>{c.hidden=true},calm()?2500:(dur||5200))}
function letterEgg(){const x=EXTRACTS.find(e=>e.sc==="1.5"&&e.r.some(r=>r[0]==="i"));const txt=x?x.r.filter(r=>r[0]==="i").map(r=>esc(r[1])).join(" "):"";
 egg("letter","letter","The letter","<div class=\"letter-text\">"+txt+"</div><p>Macbeth’s letter, 1.5. ‘My dearest partner of greatness’: notice what he tells her, and what he leaves unsaid.</p>")}
function seytonEgg(){egg("seyton","robe","The servant’s name","<blockquote>Seyton, I am sick at heart</blockquote><p>Macbeth, 5.3. His last loyal servant is called Seyton, and many readers hear ‘Satan’ in the name. Whether or not Shakespeare meant it, the tyrant’s final companion sounds like the devil.</p>")}
function kingsEgg(){spawn("walker kingwalk",'<svg class="glyph" viewBox="0 0 100 100"><g filter="url(#rough)"><path class="g" d="M8 80 L6 30 L28 54 L50 14 L72 54 L94 30 L92 80Z"/></g></svg>',8,9500,k=>({top:(8+(k%2)*4)+"vh",animationDelay:(k*.45)+"s",width:(46-k*2)+"px"}));
 egg("kings","kings","The line of kings","<p>In 4.1 the witches show Macbeth a procession of eight kings descended from Banquo, the last holding a mirror that shows still more. King James believed he was Banquo’s heir, so the line could seem to stretch from the stage to the king himself.</p>")}
function eclipseEgg(){darkness("By th’ clock ’tis day,<br>And yet dark night strangles the travelling lamp.");
 egg("eclipse","eclipse","Darkness at noon","<blockquote>By th’ clock ’tis day, / And yet dark night strangles the travelling lamp.</blockquote><p>Ross, 2.4. The morning after the murder, the sun does not properly rise.</p>")}

/* ================= REVISION CONFIDENCE ================= */
function getConf(){try{return JSON.parse(lsGet("lf-conf")||"{}")}catch(e){return {}}}
function setConf(id,v){const c=getConf();if(c[id]===v)delete c[id];else c[id]=v;lsSet("lf-conf",JSON.stringify(c))}
const CONF=[[1,"Not yet"],[2,"Shaky"],[3,"Confident"]];
function confHTML(ev){const c=getConf()[ev.id]||0;return '<div class="conf"><p class="lab">How well do you know this?</p><div class="conf-row">'+CONF.map(([v,l])=>'<button type="button" class="cf cf'+v+'" data-conf="'+ev.id+':'+v+'" aria-pressed="'+(c===v)+'">'+l+'</button>').join("")+'</div><p class="conf-note">Only saved in this browser. Your marks show on the thread and the title page.</p></div>'}
function nextToRevise(){const c=getConf();for(const lv of [2,1,0]){const e=EV.find(x=>(c[x.id]||0)===lv);if(e)return e}return null}

/* ================= HEREAFTER IN 90 SECONDS ================= */
const TOUR={i:0,run:false,h:null};
function openTour(){TOUR.i=0;TOUR.run=true;const t=$("#tour");t.hidden=false;document.documentElement.classList.add("touring");renderTour();tourTimer();setTimeout(()=>{const c=t.querySelector("[data-tour=play]");if(c)c.focus()},50)}
function closeTour(){TOUR.run=false;clearTimeout(TOUR.h);$("#tour").hidden=true;document.documentElement.classList.remove("touring")}
function tourTimer(){clearTimeout(TOUR.h);if(TOUR.run)TOUR.h=setTimeout(()=>{if(TOUR.i<EV.length-1){TOUR.i++;renderTour();tourTimer()}else{TOUR.run=false;renderTour()}},3800)}
function renderTour(){const e=EV[TOUR.i],a=ACTS[e.act-1],last=TOUR.i===EV.length-1;
 $("#tour").innerHTML='<div class="tour-in"><div class="tour-top"><span class="mono">Hereafter in 90 seconds · '+(TOUR.i+1)+' of '+EV.length+'</span><div class="q-actions"><button type="button" class="btn" data-tour="prev" aria-label="Previous moment">←</button><button type="button" class="btn red" data-tour="play">'+(TOUR.run?"Pause":"Play")+'</button><button type="button" class="btn" data-tour="next" aria-label="Next moment">→</button><button type="button" class="x" data-tour="close">Close</button></div></div>'+
 '<div class="tour-card"><p class="tour-act">Act '+a.r+' · '+esc(a.name)+'</p><div class="tour-glyph">'+G(e.glyph)+'</div><p class="mono tour-sc">'+e.sc+'</p><h2 class="tour-title">'+esc(e.title)+'</h2><p class="tour-plot">'+esc(e.plot)+'</p><blockquote class="tour-q">‘'+verse(e.q.t)+'’ <span class="mono">'+esc(e.q.s)+'</span></blockquote>'+(last&&!TOUR.run?'<p class="tour-end">Finis. <button type="button" class="btn red" data-tour="open">Open this moment</button> <button type="button" class="btn" data-tour="again">Watch again</button></p>':"")+'</div>'+
 '<div class="tour-thread" aria-hidden="true">'+EV.map((x,k)=>'<i class="'+(k<TOUR.i?"done":k===TOUR.i?"now":"")+(k&&EV[k-1].act!==x.act?" gap":"")+'"></i>').join("")+'</div></div>'}

/* ================= ASK THE WEÏRD SISTERS ================= */
const PROPH2=[
 ["First Witch","All hail! Thou shalt be greater than thou art / when ‘Tomorrow’ thou hast learned by heart.","go:21"],
 ["Second Witch","All hail! Thou shalt explode a quote, / and find in it a hidden note.","explode:10"],
 ["Third Witch","Beware the question on the queen: / revise the sleepwalking scene.","go:19"],
 ["First Witch","Fear not the extract, great or small, / till thou hast practised one at all.","view:extract"],
 ["Second Witch","None of woman born shall make thee fail, / save one: whoever skips 4.3’s tale.","go:18"],
 ["Third Witch","Thou shalt get marks, though fear be near, / if thou plan first and write it clear.","view:plan"],
 ["First Witch","Seek the man not born in woman’s way, / and trace him to the final day.","trace:character:macduff"],
 ["Second Witch","A thread of blood runs through the play: / follow it, and learn the way.","trace:motif:blood"],
 ["Third Witch","Lesser than Macbeth, and greater: / meet Banquo now, and not much later.","person:banquo"],
 ["First Witch","Thou shalt be king of quotation lore / once thou hast learned a dozen more.","view:quotes"],
 ["Second Witch","When the wood begins to move, / the prophecies are there to prove.","view:prophecies"],
 ["Third Witch","Double, double, less of trouble: / rebuild a speech, and learn it double.","game:speech"]
];
let prophI=-1;
function prophecyHTML(){if(prophI<0)return '<p class="sis-wait">Three voices on the heath are waiting. Ask, and one will tell your revision future.</p>';const p=PROPH2[prophI];
 return '<div class="sis-card"><p class="mono">'+p[0]+'</p><blockquote>‘'+verse(p[1])+'’</blockquote><p class="sis-note">Like all their prophecies, it is true, and slightly misleading.</p><button type="button" class="btn red" data-sgo="'+p[2]+'">Fulfil the prophecy →</button></div>'}

/* ================= QUOTES: FLASHCARDS AND WORD HUNT ================= */
const QV={mode:"bank",word:"blood",fc:null};
function qvSeg(){return '<div class="game-picks qv" role="group" aria-label="Quotation tools">'+[["bank","Quotation bank"],["explode","Explode"],["flash","Flashcards"],["word","Word hunt"],["mine","My quotations"]].map(([k,l])=>'<button type="button" class="pick" data-qv="'+k+'" aria-pressed="'+(QV.mode===k)+'">'+l+(k==="mine"?' <span class="sv5-n">'+getMine().length+'</span>':"")+'</button>').join("")+'</div>'}
function renderQuotes(){
 if(QV.mode==="bank"){renderBank();const top=$("#quotes-body .arc-top");if(top)top.insertAdjacentHTML("afterend",qvSeg());return}
 if(QV.mode==="explode"){$("#quotes-body").innerHTML='<div class="arc-top"><div><h2>Explode, then connect.</h2><p>Every key quotation with five lenses, plain English, the argument it can prove, the moments it links to, and the context that sharpens it.</p></div><div>'+aoChip("AO1")+(isY9()?"":aoChip("AO2"))+aoChip("AO3")+'</div></div>'+qvSeg()+'<div id="qv-main"></div>';renderXLib();return}
 const head=QV.mode==="flash"?['Flashcards','Learn them by heart.','See who speaks and where, say the quotation, then flip the card. Cards you miss come back sooner.']:QV.mode==='mine'?['My quotations','Your own collection.','Every line you have saved: key quotations from the bank, the explosions, the flashcards and the scene pages, and any lines you selected in the play. Take them into an explosion, an essay plan or your own revision cards.']:['Word hunt','Count the words.','Find every use of a word across the whole play, scene by scene and speaker by speaker. Repetition is how Shakespeare builds a motif.'];
 $("#quotes-body").innerHTML='<div class="arc-top"><div><h2>'+head[1]+'</h2><p>'+head[2]+'</p></div></div>'+qvSeg()+'<div id="qv-main"></div>';
 if(QV.mode==="flash"){if(!QV.fc||QV.fc.fr!==fcFr())newDeck();renderFlash()}else if(QV.mode==="mine")renderMine();else renderHunt(true);
}
/* First reading: the deck holds only cards from scenes reached (fcFr changes when the reach or the setting does, and a new deck is dealt) */
function fcFr(){return frOn()&&!fr9S().all.fc?"r"+frAt():""}
function newDeck(){const ix=QB.map((x,i)=>i).filter(i=>!fcFr()||frIdOk(QB[i].e));QV.fc={deck:shuffle(ix),flip:false,got:0,hint:false,fr:fcFr(),n:ix.length,hid:QB.length-ix.length}}
function fcMore(F){return F.hid?'<p class="fr9-more">'+F.hid+' more card'+(F.hid===1?' is':'s are')+' from scenes you have not read yet. <button type="button" class="small-btn" data-fr9all="fc">Show them</button></p>':""}
function renderFlash(){const F=QV.fc,m=$("#qv-main");
 if(!F.deck.length){m.innerHTML='<div class="qz-card"><p class="qz-kind">Deck complete</p><p class="qz-big">'+(F.hid?F.n:QB.length)+'<small> cards</small></p><p class="be-sub">'+(F.hid?'Every key quotation from the scenes you have read, learned at least once. Read on and the deck grows.':'Every key quotation, learned at least once. Come back tomorrow: memory needs a second visit.')+'</p><div class="q-actions"><button type="button" class="btn red" data-fc="reset">Shuffle and start again</button>'+(F.hid?frReadOn():"")+'</div></div>'+fcMore(F);return}
 const x=QB[F.deck[0]],e=byId(x.e),words=x.q.t.replace(/ \/ /g," ").split(" ");
 m.innerHTML='<p class="mono fc-count">'+F.deck.length+' to go · '+F.got+' learned</p>'+fcMore(F)+'<div class="fc'+(F.flip?" flipped":"")+'"><div class="fc-inner"><div class="fc-face fc-front"><p class="mono">'+esc(x.q.s)+' · '+e.sc+'</p><h3>'+esc(e.title)+'</h3><p class="fc-prompt">What is the quotation?</p>'+(F.hint?'<p class="fc-hint">It begins ‘'+esc(words.slice(0,2).join(" "))+'…’</p>':'<button type="button" class="small-btn" data-fc="hint">Show a hint</button>')+'</div><div class="fc-face fc-back"><blockquote>‘'+verse(x.q.t)+'’</blockquote><p class="mono">'+esc(x.q.s)+' · '+e.sc+'</p></div></div></div>'+
 '<div class="q-actions fc-acts">'+(F.flip?'<button type="button" class="btn" data-fc="again">Again soon</button><button type="button" class="btn red" data-fc="got">Got it</button>'+sv5(x.q.t,x.q.s,evScene(e),EXPLODE[x.key]?x.key:"","btn",true):'<button type="button" class="btn red" data-fc="flip">Flip the card</button>')+'</div>'}
function hl(t,re,fl){const u=fl?t.replace(/[\u00c0-\u024f]/g,c=>c.normalize("NFD")[0]):t;let o='',i=0,m;re.lastIndex=0;while((m=re.exec(u))){if(!m[0]){re.lastIndex++;continue}o+=esc(t.slice(i,m.index))+'<mark>'+esc(t.slice(m.index,m.index+m[0].length))+'</mark>';i=m.index+m[0].length}return o+esc(t.slice(i))}

/* ================= OVERLAYS, SPACING, CONTRAST ================= */
const OVC={cream:"#FFF1BF",peach:"#FFD2AE",rose:"#FFC3D0",mint:"#C4EFD2",blue:"#BCDDF7",lavender:"#DCCAF5",grey:"#CFCFCF"};
/* keep the whole Display panel on screen: two columns of toggles, and scroll if the window is short; when Settings sits near the left edge (the toolbar wrapped), the panel opens rightwards instead of off the page */
function fitDisp(){const p=$("#display-panel");if(!p||p.hidden)return;p.style.left="";p.style.right="";if(getComputedStyle(p).position==="fixed"){p.style.maxHeight="";return}
 const r=p.getBoundingClientRect();if(r.left<8){const w=p.parentElement.getBoundingClientRect().left;p.style.right="auto";p.style.left=(8-w)+"px"}
 p.style.maxHeight=Math.max(200,innerHeight-p.getBoundingClientRect().top-12)+"px"}
document.addEventListener("click",ev=>{if(ev.target.closest&&ev.target.closest("#t-display"))requestAnimationFrame(fitDisp)});window.addEventListener("resize",fitDisp);
function applyOverlay(k,a){if(!OVC[k])k="off";a=Math.min(100,Math.max(10,+a||45));const o=$("#overlay"),r=document.documentElement,on=k!=="off";o.hidden=!on;
 if(on){r.style.setProperty("--ov",OVC[k]);r.style.setProperty("--ov-a",a/100);r.dataset.ov=k}else{r.style.removeProperty("--ov");r.style.removeProperty("--ov-a");delete r.dataset.ov}
 document.querySelectorAll("button[data-ov]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.ov===k));const s=$("#ov-str");s.value=a;s.disabled=!on;$("#ov-out").textContent=a+"%";lsSet("lf-ov",k);lsSet("lf-ov-a",String(a))}
function applySpacing(v){if(!["wide","wider"].includes(v))v="normal";const r=document.documentElement;if(v==="normal")delete r.dataset.spacing;else r.dataset.spacing=v;document.querySelectorAll("button[data-spacing]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.spacing===v));lsSet("lf-spacing",v)}
function applyContrast(on){const r=document.documentElement;if(on)r.dataset.contrast="high";else delete r.dataset.contrast;$("#t-contrast").setAttribute("aria-pressed",!!on);lsSet("lf-contrast",on?"1":"0")}
function applyBig(on){const r=document.documentElement;if(on)r.dataset.tap="large";else delete r.dataset.tap;const b=$("#t-big");if(b)b.setAttribute("aria-pressed",!!on);lsSet("lf-big",on?"1":"0")}
document.addEventListener("click",ev=>{const t=ev.target;let b;
 if((b=t.closest("button[data-ov]"))){applyOverlay(b.dataset.ov,$("#ov-str").value);return}
 if((b=t.closest("button[data-spacing]"))){applySpacing(b.dataset.spacing);return}
 if(t.closest("#t-contrast"))applyContrast(document.documentElement.dataset.contrast!=="high");
 if(t.closest("#t-big"))applyBig(document.documentElement.dataset.tap!=="large")});
document.addEventListener("input",ev=>{if(ev.target.id==="ov-str")applyOverlay(document.documentElement.dataset.ov||"off",ev.target.value)});

/* ================= CANDLELIGHT ================= */
let candleRAF=null;
function applyCandle(on){const c=$("#candle");c.hidden=!on;$("#t-candle").setAttribute("aria-pressed",!!on);lsSet("lf-candle",on?"1":"0")}
window.addEventListener("pointermove",ev=>{const c=$("#candle");if(!c||c.hidden)return;if(candleRAF)return;candleRAF=requestAnimationFrame(()=>{c.style.setProperty("--cx",ev.clientX+"px");c.style.setProperty("--cy",ev.clientY+"px");candleRAF=null})},{passive:true});

/* ================= THE FULL STOP ================= */
EGGS.push(["stop","The full stop","Touch the full stop, red and small; / watch it drip, and watch it fall."]);

