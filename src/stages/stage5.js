/* ================= STAGE 5 · TITLE PAGE, SISTERS, SAVED QUOTATIONS (v14) ================= */
const lj5=(k,d)=>{try{const v=JSON.parse(lsGet(k)||"null");return v==null?d:v}catch(e){return d}};
const sj5=(k,v)=>lsSet(k,JSON.stringify(v));
const tc5=s=>String(s||"").toLowerCase().replace(/(^|[\s-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());

/* ---------- new glyphs: the raven, the owl, the goose, and each sister alone ---------- */
GL.raven=()=>'<path d="M22 50 Q30 41 45 45 Q63 50 79 60 L97 71 L75 68 Q57 73 41 65 Q28 60 22 50Z"/><circle cx="25" cy="47" r="8.5"/><path d="M18 44 L3 49.5 L18 52Z"/><path d="M40 50 Q45 24 70 7 Q66 25 75 33 Q61 40 59 55Z"/><path d="M49 53 Q61 31 88 22 Q76 38 69 57Z" opacity=".72"/><circle class="p" cx="23.5" cy="45" r="2"/><path class="s" stroke-width="2.4" d="M46 66 l-3 10 M54 67 l-2 10 M40 77 h6 M49 78 h6"/><path class="r" d="M30 84 q4 -9 8 0 a4 4 0 1 1 -8 0Z"/>';
GL.owl=()=>'<circle class="g" cx="80" cy="15" r="9"/><path d="M31 88 Q18 60 30 34 Q36 22 50 22 Q64 22 70 34 Q82 60 69 88Z"/><path d="M30 35 L25 14 L41 27Z M70 35 L75 14 L59 27Z"/><circle class="p" cx="41" cy="43" r="9.5"/><circle class="p" cx="59" cy="43" r="9.5"/><circle cx="42" cy="44" r="4.2"/><circle cx="58" cy="44" r="4.2"/><path class="r" d="M46.5 51 L53.5 51 L50 60Z"/><path class="sp" stroke-width="2" d="M40 66 l4 4 l4 -4 M52 66 l4 4 l4 -4 M44 76 l4 4 l4 -4 M54 76 l3 3"/><path class="s" stroke-width="4.5" d="M6 89 H94"/><path class="s" stroke-width="2.4" d="M40 88 v-5 M46 88 v-5 M54 88 v-5 M60 88 v-5"/>';
GL.goose=()=>'<path d="M30 60 Q33 45 53 46 Q77 48 89 58 L96 56 L90 64 Q84 75 61 77 Q39 78 30 60Z"/><path d="M31 61 Q22 46 24 30 Q25 21 32 21 Q39 21 38 30 Q36 44 41 54Z"/><path class="g" d="M25 25 L11 29.5 L25 32Z"/><circle class="p" cx="31" cy="27" r="5.5"/><circle cx="31.6" cy="26.6" r="1.8"/><path class="sp" stroke-width="2" d="M52 56 Q66 52 78 60"/><path class="s" stroke-width="3" d="M52 77 v12 l-6 3 M63 77 v12 l-6 3"/><path class="r" d="M70 30 l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1Z"/>';
const W5=[
 ['<path d="M13 95 L27 30 L33 25 L45 95Z"/><path class="p" d="M25 48 L35 46 L34 60 L26 60Z"/><path d="M27 51h3v2h-3zM31.5 51h2.5v2h-2.5z"/>',21,'<path class="r" d="M62 2 L52 19 L58 19 L48 37 L67 13 L60 13 L68 2Z"/>'],
 ['<path d="M35 95 L50 5 L65 95Z"/><path class="p" d="M45 34 L56 34 L55 49 L46 49Z"/><path d="M47 38h3v2h-3zM52 38h3v2h-3z"/>',0,'<path class="g" d="M80 4 L70 22 L77 22 L66 42 L88 16 L80 16 L88 4Z"/><path class="g" d="M20 10 l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1Z" opacity=".8"/>'],
 ['<path d="M55 95 L67 25 L73 30 L87 95Z"/><path class="p" d="M65 46 L75 48 L74 60 L66 60Z"/><path d="M67 51h3v2h-3zM71.5 51h2.5v2h-2.5z"/>',-21,'<path class="r" d="M24 6 q4 -9 8 0 a4 4 0 1 1 -8 0Z M36 20 q4 -9 8 0 a4 4 0 1 1 -8 0Z M20 30 q4 -9 8 0 a4 4 0 1 1 -8 0Z M70 12 q4 -9 8 0 a4 4 0 1 1 -8 0Z M80 26 q4 -9 8 0 a4 4 0 1 1 -8 0Z"/>']
];
const WSC=(x,i)=>'<g transform="translate(50 62) scale(1.28) translate(-50 -62)"><g transform="translate('+x+' 0)">'+W5[i][0]+'</g></g>';
GL.witchA=()=>W5[0][2]+WSC(W5[0][1],0);
GL.witchB=()=>W5[1][2]+WSC(0,1);
GL.witchC=()=>W5[2][2]+WSC(W5[2][1],2);

/* ---------- saving any quotation ---------- */
const nf5=t=>fold(plain(String(t))).replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();
function q5Ref(t,sc){const f=nf5(String(t).split(" / ")[0]).slice(0,30);if(f.length<4)return {sc,ref:sc};
 const hit=L=>nf5(L.t).includes(f);const L=LINES.find(L=>L.sc===sc&&hit(L))||LINES.find(hit);return L?{sc:L.sc,ref:L.sc+"."+L.ln}:{sc,ref:sc}}
const isSaved5=t=>getMine().some(m=>m.t===t);
function sv5(t,sp,sc,k,cls,big){const on=isSaved5(t);return '<button type="button" class="'+(cls||"small-btn")+' sv5'+(big?" big":"")+'" data-sv5 data-t="'+esc(t)+'" data-sp="'+esc(sp||"")+'" data-sc="'+esc(sc||"")+'" data-k="'+esc(k||"")+'" aria-pressed="'+on+'" title="'+(on?"Remove from":"Save to")+' my quotations"><span class="sv5-i" aria-hidden="true"></span><span class="sv5-l">'+sv5Lab(on,big)+'</span></button>'}
const sv5Lab=(on,big)=>on?(big?"In my quotations":"Saved"):(big?"Save to my quotations":"Save");
function sv5Toggle(b){const t=b.dataset.t;const M=getMine();const i=M.findIndex(m=>m.t===t);let on;
 if(i>=0){M.splice(i,1);setMine(M);on=false;undoCancel()}   /* removed again here: the Undo for an earlier removal must not bring it back */
 else{const r=q5Ref(t,b.dataset.sc);const o={t,sp:b.dataset.sp,ref:r.ref,sc:r.sc};if(b.dataset.k)o.k=b.dataset.k;const res=mineSave(o);
  if(res==="full"||res==="fail"){const l=b.querySelector(".sv5-l");mineSaid(res,l,sv5Lab(false,b.classList.contains("big")),!b.classList.contains("big"));return}   /* pressed state unchanged */
  on=true}
 document.querySelectorAll("[data-sv5]").forEach(x=>{if(x.dataset.t!==t)return;x.setAttribute("aria-pressed",on);x.title=(on?"Remove from":"Save to")+" my quotations";x.querySelector(".sv5-l").textContent=sv5Lab(on,x.classList.contains("big"));if(on&&!calm()){x.classList.remove("pop");void x.offsetWidth;x.classList.add("pop")}});
 if(on)mineSaid("saved");else announce("Removed from my quotations");sv5Count();
 const n=getMine().length;if(on&&n>=12)egg("commonplace","book","The commonplace book","<p>Twelve quotations saved. Elizabethan students kept a <i>commonplace book</i>: a notebook of striking lines copied out to learn, reuse and argue with. Shakespeare’s first audiences would have recognised yours.</p><p>Hamlet keeps one too: ‘My tables, meet it is I set it down’.</p>")}
function sv5Count(){document.querySelectorAll(".sv5-n").forEach(x=>x.textContent=getMine().length)}

/* testing yourself on saved quotations */
const MT5={ord:null,k:0,show:false};
function mineTest(){const M=getMine(),box=$("#mine5-test");if(!box)return;if(!MT5.ord||MT5.ord.some(i=>i>=M.length))MT5.ord=shuffle(M.map((_,i)=>i));
 if(MT5.k>=MT5.ord.length){box.innerHTML='<div class="mt5"><p class="mono">All '+M.length+' tested</p><p class="mt5-q">‘Thou hast it now.’</p><div class="q-actions"><button type="button" class="btn red" data-mine5="again">Shuffle and go again</button><button type="button" class="btn" data-mine5="stop">Stop</button></div></div>';return}
 const x=M[MT5.ord[MT5.k]],w=x.t.split(" ");const keep=Math.min(3,Math.max(1,Math.floor(w.length/4)));
 box.innerHTML='<div class="mt5"><p class="mono">'+(MT5.k+1)+' of '+MT5.ord.length+' · '+esc(x.sp)+' · '+esc(x.ref)+'</p><p class="mt5-q">‘'+(MT5.show?verse(x.t):esc(w.slice(0,keep).join(" "))+' <span class="blank">…</span>')+'’</p><p class="mt5-h">'+(MT5.show?"Did you have it word for word?":"Say the rest aloud, or write it down. Then check.")+'</p><div class="q-actions">'+(MT5.show?'<button type="button" class="btn red" data-mine5="next">Next →</button>':'<button type="button" class="btn red" data-mine5="show">Check</button>')+'<button type="button" class="btn" data-mine5="stop">Stop</button></div></div>'}

/* ---------- Ask the weïrd sisters, rebuilt ---------- */
const SIS5=[["First Witch","Thunder","Scenes and reading","witchA"],["Second Witch","Lightning","Quotations and words","witchB"],["Third Witch","Rain","People, threads and games","witchC"]];
const PRO5=[
 [["All hail! Thou shalt be greater than thou art / when ‘Tomorrow’ thou hast learned by heart.","go:21"],
  ["Beware the question on the queen: / revise the sleepwalking scene.","go:19","","5.1"],
  ["Fear not the extract, great or small, / till thou hast practised one at all.","view:extract","g"],
  ["None of woman born shall make thee fail, / save one: whoever skips 4.3’s tale.","go:18","","4.3"],
  ["When shall we three meet again? / Begin where we began, and then…","go:0"],
  ["A knocking! Knocking! Who is there? / The porter, drunk, with jokes to spare.","readsc:2.3"],
  ["Thou shalt see a dagger, though none is there: / open 2.1, and clutch the air.","go:7"],
  ["The feast is laid, the thanes are met; / one chair is filled that should be empty yet.","go:15","","3.4"],
  ["Ninety seconds, five short acts: / watch the whole, then learn the facts.","tour"],
  ["Inside the castle, by the fire, / read the letter, and the lady’s fierce desire.","readsc:1.5"],
  ["The light grows thick upon the road: / read 3.3, where Banquo’s debt is owed.","readsc:3.3","","3.3"],
  ["A wren will fight to guard her nest: / read 4.2, and grieve the rest.","readsc:4.2","","4.2"],
  ["What thou hast marked as ‘Not yet’ known / revisit now, and make it all thine own.","next"],
  ["The wheel of fortune spins for thee: / a scene at random, there to see.","rand"],
  ["When Birnam Wood to Dunsinane is come, / read 5.5, and hear the distant drum.","readsc:5.5","","5.5"],
  ["An old man and a thane shall speak / of owls and horses: 2.4 thou’lt seek.","go:11"],
  ["Cover the page, recall, and test: / the Organiser shall do the rest.","view:know"],
  ["Thou shalt read the play from first to last, / with every old word glossed, and not too fast.","view:read"]],
 [["All hail! Thou shalt explode a quote, / and find in it a hidden note.","explode:10"],
  ["Thou shalt be king of quotation lore / once thou hast learned a dozen more.","qv:flash"],
  ["Double, double, less of trouble: / rebuild a speech, and learn it double.","game:speech","","4.1"],
  ["A thread of blood runs through the play: / count each drop, and find its way.","hunt:blood"],
  ["‘Sleep no more!’ a voice did cry: / count every ‘sleep’, and find out why.","hunt:sleep","","2.2"],
  ["Who said it? Thane or queen or ghost? / Name the speaker; score the most.","game:whosaid","","3.4"],
  ["Finish the line, and finish well: / the true line shall break the spell.","game:finish"],
  ["Old words, strange words, ‘thane’ and ‘seeled’: / learn what they mean, and they shall yield.","game:oldwords"],
  ["Out, damned spot! One line can tell / a whole essay: explode it well.","explode:20","","5.1"],
  ["Stars, hide your fires! Yet hear our claim: / explode this line, and learn its aim.","explode:4"],
  ["Thy own collection waits for thee: / the lines thou savest, there to see.","qv:mine"],
  ["A tale told by an idiot? No: / explode ‘Tomorrow’, and let its meaning show.","explode:22","","5.5"],
  ["Pairs and pairs and double, double: / match them up, and spare thy trouble.","game:pairs"],
  ["These hands shall ne’er be clean, they say: / count every ‘hand’ that comes thy way.","hunt:hand","","5.1"],
  ["The bank is full of starry lines: / learn the flexible ones, and use them many times.","qv:bank"],
  ["Look like the innocent flower, they say; / explode the serpent under it today.","explode:6"],
  ["Fair is foul, and foul is fair: / explode the first line, if thou dare.","explode:1"],
  ["Diagnose the line, good doctor, try: / what ails the speaker, and say why.","game:diagnose"]],
 [["Beware Macduff! Beware the thane of Fife: / trace him to the ending of a life.","trace:character:macduff","","5.8"],
  ["Lesser than Macbeth, and greater: / meet Banquo now, and not much later.","person:banquo"],
  ["‘Unsex me here!’ the spirits hear: / meet the lady, and her fear.","person:lady"],
  ["Thou shalt get marks, though fear be near, / if thou plan first and write it clear.","view:plan","g"],
  ["When the wood begins to move, / the prophecies are there to prove.","view:prophecies","","5.5"],
  ["A king once wrote a book on us: / read why our scenes caused such a fuss.","ctx:witch"],
  ["Remember, remember the powder and plot: / equivocators swear to what is not.","ctx:plot"],
  ["Thou shalt not sleep, thou shalt not rest, / till sleep’s own thread is traced: that’s best.","trace:motif:sleep"],
  ["By the pricking of my thumbs, / a quiz of ten this way comes.","game:round","","4.1"],
  ["Be Macbeth, and choose thy fate: / the dagger’s there; it is not too late.","game:be","","2.1"],
  ["Lay on, Macduff! Three lives to spare: / defeat the tyrant, if thou dare.","game:layon","","5.8"],
  ["The equivocator swears it true: / stake thy crowns, and see it through.","game:equiv"],
  ["Fate or freedom? Who can say? / Trace fate’s own thread, and have thy say.","trace:theme:fate"],
  ["What makes a man? The lady knows, / or thinks she does: trace how it grows.","trace:motif:manhood"],
  ["Good king, bad king, which is which? / The context card shall scratch that itch.","ctx:rule"],
  ["From weak to best, the marks are given: / the AO guide shall show what’s driven.","view:aos"],
  ["From the real king’s day to thine: / the timeline shows the whole long line.","cx4:timeline"],
  ["Spin or truth? We spin it well: / which is which? Canst thou tell?","game:spin"],
  ["Rising, falling, blood and dread: / see the shape of all the dead.","view:arcs"]]
];
const SISNOTE5=["Like all their prophecies, it is true, and slightly misleading.","Spoken in a riddle, meant in earnest.","They tell truths to win us with honest trifles.","Take it on trust. Or don’t: Banquo didn’t.","It will come true only if you go and do it. That is the trick."];
const SIS={w:-1,i:-1,bags:[[],[],[]],seq:[],note:0};
const sisTotal=()=>PRO5.reduce((n,p)=>n+p.filter(x=>!(isY9()&&x[2]==="g")).length,0);
const fulfilled5=()=>new Set(lj5("lf5-fulfilled",[]));
/* First reading: only prophecies that give nothing away (frSisOk); a sister with none left says so (SIS.i -1) */
const sisOk5=(w,i)=>!(isY9()&&PRO5[w][i][2]==="g")&&frSisOk(PRO5[w][i]);
function sisDraw(w){if(w<0)w=rnd(3);const pw=SIS.w,pi=SIS.i;SIS.w=w;SIS.i=-1;if(PRO5[w].some((_,i)=>sisOk5(w,i)))for(let t=0;t<80;t++){if(!SIS.bags[w].length){SIS.bags[w]=shuffle(PRO5[w].map((_,i)=>i));if(pw===w&&SIS.bags[w][0]===pi)SIS.bags[w].push(SIS.bags[w].shift())}const i=SIS.bags[w].shift();if(!sisOk5(w,i))continue;SIS.i=i;break}
 SIS.note=rnd(SISNOTE5.length);SIS.seq=(SIS.seq.concat(w)).slice(-3);return w}
function sisCardHTML(){if(SIS.i<0&&!frOn())SIS.w=-1;if(SIS.w>=0&&(SIS.i<0||!frSisOk(PRO5[SIS.w][SIS.i])))return '<div class="sis5-card" data-w="'+SIS.w+'"><p class="mono">'+SIS5[SIS.w][0]+' · '+SIS5[SIS.w][1]+'</p><blockquote>‘'+verse("Thou hast not read so far as I can see: / read on a little, then come back to me.")+'’</blockquote><p class="sis-note">Her counsel waits for scenes you have not read yet.</p><div class="q-actions">'+frReadOn()+'<button type="button" class="btn" data-h5ask="'+SIS.w+'">Ask her again</button></div></div>';
 if(SIS.w<0)return '<div class="sis5-wait"><p>Three voices on the heath are waiting.</p><p class="mono">Ask one sister, or any, and she will tell thy revision future.</p></div>';
 const s=SIS5[SIS.w],p=PRO5[SIS.w][SIS.i],done=fulfilled5().has(SIS.w+"-"+SIS.i);
 return '<div class="sis5-card" data-w="'+SIS.w+'"><p class="mono">'+s[0]+' · '+s[1]+'</p><blockquote>‘'+verse(p[0])+'’</blockquote><p class="sis-note">'+SISNOTE5[SIS.note]+'</p><div class="q-actions"><button type="button" class="btn red" data-h5go="'+esc(p[1])+'">Fulfil the prophecy →</button><button type="button" class="btn" data-h5ask="'+SIS.w+'">Ask her again</button></div>'+(done?'<p class="mono sis5-done">✓ Already fulfilled once</p>':'')+'</div>'}
function sistersHTML(){const f=fulfilled5(),tot=sisTotal();
 return '<section class="home-sec" data-hs="sisters" id="hs-sisters"><div class="sis5"><div class="sis5-l"><p class="lab">Ask the weïrd sisters</p><h2>What does thy revision hold?</h2><p class="sis5-sub">In thunder, lightning, or in rain: each sister keeps her own counsel.</p><div class="sis5-three" role="group" aria-label="Choose a sister">'+
 SIS5.map((s,w)=>'<button type="button" class="sis5-w" data-h5ask="'+w+'" aria-pressed="'+(SIS.w===w)+'">'+G(s[3])+'<b>'+s[0]+'</b><span>'+s[2]+'</span></button>').join("")+'</div><div class="sis5-foot"><button type="button" class="btn red" data-h5ask="-1">Ask any sister</button><span class="mono sis5-tally">'+Math.min(f.size,tot)+' of '+tot+' prophecies fulfilled</span></div></div>'+
 '<div class="sis5-r" id="sis5-out" aria-live="polite">'+sisCardHTML()+'</div></div></section>'}
function sisAsk(w,btn){const got=sisDraw(w);const o=$("#sis5-out");if(o)o.innerHTML=sisCardHTML();
 document.querySelectorAll(".sis5-w").forEach((b,k)=>{b.setAttribute("aria-pressed",k===got);b.classList.remove("speak");if(k===got&&!calm()){void b.offsetWidth;b.classList.add("speak")}});
 announce(SIS5[got][0]+": "+(SIS.i<0?"Thou hast not read so far as I can see. Read on a little, then come back to me.":PRO5[got][SIS.i][0].replace(/ \/ /g," ")));
 if(w>=0&&SIS.seq.join()==="0,1,2"){SIS.seq=[];const t=document.querySelector(".sis5-three");if(t&&!calm()){t.classList.remove("dance");void t.offsetWidth;t.classList.add("dance")}
  setTimeout(()=>egg("thrice","witches","Thrice to thine","<blockquote>Thrice to thine, and thrice to mine, / And thrice again, to make up nine. / Peace, the charm’s wound up.</blockquote><p>The witches, 1.3, dancing in a ring just before Macbeth arrives. Three, and three times three, are the magic numbers of the whole scene.</p>"),calm()?0:1300)}}
function sisFulfil(dest){const f=fulfilled5();f.add(SIS.w+"-"+SIS.i);sj5("lf5-fulfilled",[...f]);
 if(f.size>=5)setTimeout(()=>egg("instruments","eye","The instruments of darkness","<blockquote>oftentimes, to win us to our harm, / The instruments of darkness tell us truths, / Win us with honest trifles, to betray’s / In deepest consequence.</blockquote><p>Banquo, 1.3. Five prophecies fulfilled. Every one was true, and you went where you were told. Banquo would be worried.</p>"),600);
 sGo(dest)}

/* ---------- the day’s line ---------- */
const DL={off:0,show:false};let DLPOOL=null;
const dayNo5=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)};
function dlPool(){if(!DLPOOL)DLPOOL=LINES.filter(L=>!L.pr&&L.w>=6&&L.lab&&!/^(ALL|BOTH)/.test(L.lab)&&!/\[/.test(L.t));return DLPOOL}
function dlLine(){const P0=dlPool(),P1=P0.filter(L=>frSiOk(L.si)),P=P1.length?P1:P0,n=(dayNo5()*7919+DL.off*104729)%P.length,L=P[n],r=PLAY[L.si].r,nx=r[L.ri+1];
 const two=nx&&nx[0]==="v"?[plain(L.t),plain(nx[1])]:[plain(L.t)];return {L,t:two.join(" / "),who:tc5(L.lab.replace(/\s*[\[(].*$/,"")),ref:L.sc+"."+L.ln,title:PLAY[L.si].t}}
function dlStreak(){const d=dayNo5();let D=lj5("lf5-days",[]);if(!D.includes(d)){D.push(d);D=D.slice(-60);sj5("lf5-days",D)}let n=0;while(D.includes(d-n))n++;return n}
function dayHTML(){const x=dlLine(),st=dlStreak(),date=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
 return '<div class="h5-panel dl5"><p class="lab">'+(DL.off?"Cast by lot":"The day’s line · "+date)+'</p><h2>Whose line is it?</h2><blockquote class="dl5-q">‘'+verse(x.t)+'’</blockquote>'+
 (DL.show?'<p class="dl5-who"><b>'+esc(x.who)+'</b><span class="mono">'+esc(x.ref)+' · '+esc(x.title)+'</span></p>':'<button type="button" class="reveal dl5-rev" data-h5dl="show"><span class="mono">Who speaks, and where?</span>Guess first. Then tap to see.</button>')+
 '<div class="q-actions"><button type="button" class="small-btn" data-h5dl="read">Read it in the play</button>'+sv5(x.t,x.who,x.L.sc,"")+'<button type="button" class="small-btn" data-h5dl="lots">Cast lots for another</button></div>'+
 '<p class="mono dl5-foot">A new line each morning'+(st>1?' · '+st+' days running':'')+'</p></div>'}

/* ---------- which character art thou? ---------- */
const CQ5=[
 ["A friend says you will be head of the school one day. You…",[["Start quietly picturing how it might happen.","macbeth"],["Tell them exactly what you will both do to make it happen.","lady"],["Smile, and wonder what the catch is.","banquo"],["Laugh, and suggest a celebration first.","porter"]]],
 ["Your favourite time of day?",[["Deep night. Nobody watches; anything seems possible.","macbeth"],["Dawn, when the hard work is done and the day is yours.","malcolm"],["Whenever there is thunder.","witches"],["Two in the morning, still celebrating.","porter"]]],
 ["In a group project, you are…",[["The one with the plan, and the nerve.","lady"],["The one who checks it is actually honest.","banquo"],["The one who wants the credit, then panics.","macbeth"],["The one who says the deadline isn’t what it seems.","witches"]]],
 ["Someone wrongs your family. You…",[["Grieve properly, then go after them.","macduff","4.3","Refuse to pretend that nothing has happened."],["Test your allies’ loyalty before you act.","malcolm","4.3","Get somewhere safe first, then think it through."],["Wash your hands of it, and say no more.","lady","2.2","Smile sweetly, and plan something terrible."],["Leave them a riddle. Let them work it out.","witches"]]],
 ["Choose a prop.",[["A dagger.","macbeth","2.1","A sword, still warm from the battle."],["A candle, kept burning all night.","lady","5.1","A letter with news that cannot wait."],["A bough from Birnam Wood.","malcolm","5.4","A chessboard. You are three moves ahead."],["The key to the castle gate.","porter"]]],
 ["Choose a motto.",[["‘I dare do all that may become a man.’","macbeth"],["‘What’s done, is done.’","lady","3.2","‘Leave all the rest to me.’"],["‘I must also feel it as a man.’","macduff","4.3","‘Well may you see things well done there.’"],["‘Fair is foul, and foul is fair.’","witches"]]],
 ["How do you sleep?",[["Badly. You may have murdered it.","macbeth","2.2","Badly. Your imagination will not switch off."],["You walk about in it, talking.","lady","5.1","Briefly. There is always a plan to finish first."],["Uneasily, after strange dreams you keep to yourself.","banquo"],["Like a log, after a very long night.","porter"]]],
 ["When bad news comes, you…",[["Feel it first, then act on it.","macduff","4.3","Say what you think, and stand by it."],["Stay calm, and ask who gains from it.","malcolm"],["Say it should have come later, and keep going.","macbeth","5.5","Picture every outcome, then wish you hadn’t."],["Remember the warnings, and keep watching.","banquo"]]]
];
const CQRES={
 macbeth:["Macbeth","crown","I dare do all that may become a man; / Who dares do more is none.","Macbeth · 1.7","Brave, imaginative and far too good at picturing the future. You see every consequence in vivid detail, and then you do it anyway.","‘Vaulting ambition, which o’er-leaps itself’.","person:macbeth"],
 lady:["Lady Macbeth","candle","look like the innocent flower, / But be the serpent under’t.","Lady Macbeth · 1.5","Decisive, persuasive and ten steps ahead. When everyone else hesitates, you have already made the plan.","You bury what you feel, and it comes back at night.","person:lady","5.1",{1:"raven",5:"You push everyone else on, and forget to look after yourself."}],
 banquo:["Banquo","torch","oftentimes, to win us to our harm, / The instruments of darkness tell us truths","Banquo · 1.3","Watchful and honest. You hear the same promises as everyone else, and ask what they will cost.","You keep your suspicions to yourself a little too long.","person:banquo","3.3",{5:"You notice everything, and say very little."}],
 macduff:["Macduff","swords","I shall do so: / But I must also feel it as a man.","Macduff · 4.3","Loyal, plain-speaking and fierce in grief. You feel things fully, and then you act on them.","You leave home at the worst possible moment.","person:macduff","4.3",{2:"I’ll make so bold to call, for ’tis my limited service.",3:"Macduff · 2.3",4:"Loyal, plain-speaking and hard to fool. You say what you think, and you stand by it.",5:"You speak your mind when silence would be safer."}],
 malcolm:["Malcolm","sunrise","The night is long that never finds the day.","Malcolm · 4.3","Careful, clever and patient. You test people before you trust them, and you play the long game.","So cautious that people mistake you for cold.","person:malcolm","4.3",{2:"Nothing in his life / Became him like the leaving it.",3:"Malcolm · 1.4",4:"Careful, clever and patient. You watch people closely before you trust them, and you play the long game."}],
 porter:["The Porter","door","Knock, knock, knock. Who’s there i’th’ name of Belzebub?","The Porter · 2.3","The comic relief, with more insight than anyone gives you credit for. You make people laugh at exactly the moment they most need it.","You keep the gate, but not the hours.","readsc:2.3"],
 witches:["A weïrd sister","witches","Fair is foul, and foul is fair","The witches · 1.1","Mysterious, rhyming and always one step ahead. You never lie, exactly.","Nobody is ever quite sure whose side you are on.","person:witches"]
};
const CQ={k:-1,a:[],ord:[]};
function cqHTML(){const last=lsGet("lf5-cq");
 if(CQ.k<0)return '<div class="h5-panel cq5"><h2>Which character art thou?</h2><p class="h5-sub">Eight questions. No wrong answers, only tragic ones.</p>'+(last&&CQRES[last]?'<p class="mono cq5-last">Last time, thou wert '+esc(CQRES[last][0])+'</p>':'')+'<div class="cq5-glass" aria-hidden="true">'+G("eye")+'</div><div class="q-actions"><button type="button" class="btn red" data-h5cq="start">Look in the glass</button></div></div>';
 if(CQ.k<CQ5.length){const q=CQ5[CQ.k];return '<div class="h5-panel cq5"><p class="lab">Which character art thou? · '+(CQ.k+1)+' of '+CQ5.length+'</p><div class="cq5-dots" aria-hidden="true">'+CQ5.map((_,i)=>'<i class="'+(i<CQ.k?"on":i===CQ.k?"cur":"")+'"></i>').join("")+'</div><h3 class="cq5-q">'+esc(q[0])+'</h3><div class="cq5-opts">'+CQ.ord[CQ.k].map(i=>'<button type="button" class="cq5-o" data-h5cq="'+i+'">'+esc(frCqOpt(q[1][i]))+'</button>').join("")+'</div><button type="button" class="linkish cq5-quit" data-h5cq="quit">Start again</button></div>'}
 const key=cqResult(),R=frCqRes(CQRES[key]);
 return '<div class="h5-panel cq5 cq5-done"><p class="lab">The glass shows</p><div class="cq5-res">'+G(R[1],"cq5-g")+'<div><p class="mono">Thou art</p><h2>'+esc(R[0])+'</h2></div></div><blockquote class="cq5-line">‘'+verse(R[2])+'’</blockquote><p class="mono">'+esc(R[3])+'</p><p class="cq5-txt">'+esc(R[4])+'</p><p class="cq5-txt"><b>Beware:</b> '+esc(R[5])+'</p><div class="q-actions"><button type="button" class="btn red" data-h5go2="'+R[6]+'">'+(R[6].startsWith("person")?"Meet thyself":"Find thyself in the play")+' →</button>'+sv5(R[2],R[3].split(" · ")[0],R[3].split(" · ")[1],"","small-btn")+'<button type="button" class="small-btn" data-h5cq="start">Ask the glass again</button></div></div>'}
function cqResult(){const c={};CQ.a.forEach(k=>c[k]=(c[k]||0)+1);const mx=Math.max(...Object.values(c));const tied=Object.keys(c).filter(k=>c[k]===mx);const lastK=CQ.a[CQ.a.length-1];return tied.includes(lastK)?lastK:tied[0]}
function cqClick(v){const box=$("#h5-cq");
 if(v==="start"){CQ.k=0;CQ.a=[];CQ.ord=CQ5.map(q=>shuffle(q[1].map((_,i)=>i)))}
 else if(v==="quit"){CQ.k=-1;CQ.a=[]}
 else{CQ.a.push(CQ5[CQ.k][1][+v][1]);CQ.k++;if(CQ.k>=CQ5.length){const r=cqResult();lsSet("lf5-cq",r);setTimeout(()=>egg("glass","eye","Know thyself",(frTagOk("2.2")?"<blockquote>To know my deed, ’twere best not know myself.</blockquote><p>Macbeth, 2.2, minutes after the murder. You have looked in the glass and lived. He could not.</p>":"<blockquote>Stars, hide your fires, / Let not light see my black and deep desires.</blockquote><p>Macbeth, 1.4. You have looked in the glass and liked what you saw. He would rather nobody looked at all, himself included.</p>")),900)}}
 if(box){box.innerHTML=cqHTML();const f=box.querySelector(".cq5-o,.btn.red");if(f&&v!=="quit")try{f.focus({preventScroll:true})}catch(e){}}}

/* ---------- the title page: collapsible sections, a contents strip, grouped help ---------- */
const HT5=[["Start here",["Read the whole play","Move through the play","Choose your depth","Watch it all","Track your revision"]],
 ["Quotations",["Explode the quote","Explode every quotation","Learn the words","Save any quotation","The day’s line"]],
 ["People, threads and context",["Meet the characters","Trace a thread","See the shape","Explore the world of 1606","Direct it"]],
 ["Revision and exams",["Use the organiser","Test yourself","Practise an extract","Know what earns marks","Revise and plan"]],
 ["Teaching with it",["Teach with it","Teachers"]],
 ["Finding your way, and fun",["Find anything","Make it comfortable","Props","Ask the weïrd sisters","Which character art thou?","Hunt for secrets"]]];
function howtoHTML(){const used=new Set(),strip=s=>s.replace(/\.$/,"").trim();const groups=HT5.map(([g,names])=>[g,names.map(n=>HOWTO.find(h=>strip(h[0])===n)).filter(h=>h&&!used.has(h)&&used.add(h))]);
 const rest=HOWTO.filter(h=>!used.has(h));if(rest.length)groups.push(["And more",rest]);
 return '<div class="ht5-quick"><div><span class="ht5-n">1</span><p><b>Choose your year and how much to show.</b> Year 9 or GCSE, then Story, Study or Stretch, in the bar at the top. They change what you see.</p></div><div><span class="ht5-n">2</span><p><b>Open a moment or a scene.</b> Tap a dot on the red thread for one of 24 key moments, or read the whole play, scene by scene.</p></div><div><span class="ht5-n">3</span><p><b>Pick a depth.</b> Story, Study or Stretch, as much as you need.</p></div></div>'+
 '<div class="ht5-tools"><label class="sr-only" for="ht5-s">Find a feature</label><input id="ht5-s" class="qb-search" type="search" placeholder="Find a feature, e.g. flashcards, save, timer" autocomplete="off"><button type="button" class="small-btn" data-ht5="open">Open all</button><button type="button" class="small-btn" data-ht5="close">Close all</button></div><p class="mono ht5-none" hidden>Nothing matches. Try one word.</p>'+
 groups.map(([g,items],i)=>'<details class="ht5-g"'+(i===0?" open":"")+'><summary><span class="ht5-gn">'+esc(g)+'</span><span class="mono">'+items.length+'</span></summary><ol class="howto">'+items.map(h=>'<li><b>'+h[0]+'</b> '+h[1]+'</li>').join("")+'</ol></details>').join("")}
function htFilter(q){q=fold(q.trim());let any=false;document.querySelectorAll("#home-body .ht5-g").forEach(d=>{let n=0;d.querySelectorAll("li").forEach(li=>{const m=!q||fold(li.textContent).includes(q);li.hidden=!m;if(m)n++});d.hidden=!n;if(q&&n)d.open=true;if(n)any=true});const no=document.querySelector("#home-body .ht5-none");if(no)no.hidden=any}
const HS5={acts:0,cast:0,ctx:0,porter:0,props:0,howto:0};
const HSLAB={"the whole play":"acts","dramatis personae":"cast","context · ao3":"ctx","the porter’s list":"porter","the props table":"props","how to use it":"howto"};
const HSNAME={sisters:"The sisters",fun:"Line and glass",acts:"Five acts",cast:"Who’s who",ctx:"Context",porter:"Secrets",props:"Props",howto:"How to use it"};
const hsOpen=id=>{const o=lj5("lf5-hs",{});return id in o?!!o[id]:!!HS5[id]};
function collapsify(sec,id,extra){const lab=sec.querySelector(".lab");if(!lab)return;const h=[...lab.parentElement.children].find(el=>/^H[23]$/.test(el.tagName));
 const det=document.createElement("details");det.className="hs5";det.open=hsOpen(id);
 const sum=document.createElement("summary");sum.className="hs5-sum";const tx=document.createElement("span");tx.className="hs5-t";tx.append(lab);if(h)tx.append(h);sum.append(tx);
 sum.insertAdjacentHTML("beforeend",(extra||"")+'<span class="hs5-tw mono" aria-hidden="true"><span class="o">Open</span><span class="c">Close</span></span>');
 const body=document.createElement("div");body.className="hs5-body";while(sec.firstChild)body.append(sec.firstChild);det.append(sum,body);sec.append(det);sec.dataset.hs=id;sec.id="hs-"+id;
 det.addEventListener("toggle",()=>{const o=lj5("lf5-hs",{});o[id]=det.open;sj5("lf5-hs",o)})}
function hsJump(id){const sec=$("#hs-"+id);if(!sec)return;const d=sec.querySelector("details.hs5");if(d)d.open=true;sec.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"});sec.classList.remove("hit5");void sec.offsetWidth;sec.classList.add("hit5")}

/* ---------- secrets: birds, a goose, and the sisters’ ring ---------- */
EGGS.push(
 ["raven","The raven","Type the bird that croaked the king / beneath her battlements, and watch it wing.","1.5"],
 ["thickens","Light thickens","Type what the light does when the crow / makes wing to the rooky wood, and so…","3.2"],
 ["loon","The cream-faced loon","Call the servant what the tyrant cried: / a cream-faced something, with goose look beside.","5.3"],
 ["owl","The fatal bellman","Find the bellman where the help is kept; / tap the bird that shrieked while Duncan slept.","2.2"],
 ["thrice","Thrice to thine","Ask each sister, first, then second, then third, / and the charm’s wound up at the final word."],
 ["instruments","The instruments of darkness","Fulfil five prophecies, and find / what kind of truth the sisters had in mind."],
 ["glass","Know thyself","Ask the glass which part is thine; / answer all eight, and read the sign."],
 ["commonplace","The commonplace book","Save twelve lines to keep and learn, / and see what students did in Shakespeare’s turn."]
);
function fly5(cls,n,life,style){spawn(cls,G("raven"),n,life,style)}
function ravenEgg(){fly5("raven5",1,6200,()=>({top:"16vh"}));
 egg("raven","raven","The raven","<blockquote>The raven himself is hoarse / That croaks the fatal entrance of Duncan / Under my battlements.</blockquote><p>Lady Macbeth, 1.5, moments after reading the letter. Ravens were birds of ill omen: even the bird of death sounds hoarse announcing this one.</p>")}
function thickEgg(){const d=$("#dusk5");if(d&&!calm()){d.hidden=false;d.classList.remove("on");void d.offsetWidth;d.classList.add("on");setTimeout(()=>{d.hidden=true},7200)}
 fly5("crow5",9,7000,k=>({top:(40+(k*7)%40)+"vh",animationDelay:(k*.32).toFixed(2)+"s",width:(34+(k%4)*10)+"px"}));
 egg("thickens","raven","Light thickens","<blockquote>Light thickens, / And the crow makes wing to th’ rooky wood. / Good things of day begin to droop and drowse, / Whiles night’s black agents to their preys do rouse.</blockquote><p>Macbeth, 3.2, as he waits for Banquo’s murder. He never tells his wife the plan: he paints the dusk instead.</p>")}
function loonEgg(){const r=document.documentElement;if(!calm()){r.classList.remove("pale5");void r.offsetWidth;r.classList.add("pale5");setTimeout(()=>r.classList.remove("pale5"),3600)}
 spawn("goose5",G("goose"),1,7000,()=>({}));
 egg("loon","goose","The cream-faced loon","<blockquote>The devil damn thee black, thou cream-faced loon: / Where got’st thou that goose look?</blockquote><p>Macbeth, 5.3, to a terrified servant bringing news of ten thousand soldiers. ‘Loon’ meant a fool; the boy is white with fear. The more frightened Macbeth is, the crueller his insults get.</p>")}
function owlEgg(el){if(el&&!calm()){el.classList.remove("shriek");void el.offsetWidth;el.classList.add("shriek");clearTimeout(el._shriek5);el._shriek5=setTimeout(()=>el.classList.remove("shriek"),1900)}
 egg("owl","owl","The fatal bellman","<blockquote>It was the owl that shrieked, the fatal bellman, / Which gives the stern’st good-night.</blockquote><p>Lady Macbeth, 2.2, while Macbeth is killing Duncan. The bellman rang a bell outside a condemned prisoner’s cell the night before execution. An owl calling by day was an omen of death.</p>")}
let buf5="";document.addEventListener("keydown",ev=>{if(ev.key.length!==1||ev.metaKey||ev.ctrlKey||ev.altKey)return;buf5=(buf5+ev.key.toLowerCase()).slice(-40);const s=buf5.replace(/[^a-z]/g,"");
 if(s.endsWith("raven")){buf5="";ravenEgg()}else if(s.endsWith("lightthickens")){buf5="";thickEgg()}else if(s.endsWith("creamfacedloon")){buf5="";loonEgg()}});
document.body.insertAdjacentHTML("beforeend",'<div id="dusk5" class="dusk5" hidden aria-hidden="true"></div>');

/* ---------- clicks ---------- */
document.addEventListener("click",ev=>{const t=ev.target;if(!t.closest)return;let el;
 if((el=t.closest("[data-sv5]"))){ev.stopImmediatePropagation();ev.preventDefault();sv5Toggle(el);return}
 if((el=t.closest("[data-h5ask]"))){ev.stopImmediatePropagation();sisAsk(+el.dataset.h5ask,el);return}
 if((el=t.closest("[data-h5go]"))){ev.stopImmediatePropagation();sisFulfil(el.dataset.h5go);return}
 if((el=t.closest("[data-h5go2]"))){ev.stopImmediatePropagation();sGo(el.dataset.h5go2);return}
 if((el=t.closest("[data-h5cq]"))){ev.stopImmediatePropagation();cqClick(el.dataset.h5cq);return}
 if((el=t.closest("[data-h5dl]"))){ev.stopImmediatePropagation();const a=el.dataset.h5dl,x=dlLine();
  if(a==="show")DL.show=true;else if(a==="lots"){DL.off++;DL.show=false}else if(a==="read"){window.scrollTo({top:0});readTo(x.L.sc,x.L.ln,plain(x.L.t));return}
  const b=$("#h5-day");if(b){b.innerHTML=dayHTML();const f=b.querySelector(a==="show"?".dl5-who":".dl5-rev");if(f&&f.focus)try{f.setAttribute("tabindex","-1");f.focus({preventScroll:true})}catch(e){}}return}
 if((el=t.closest("[data-h5jump]"))){ev.stopImmediatePropagation();hsJump(el.dataset.h5jump);return}
 if((el=t.closest("[data-h5all]"))){ev.stopImmediatePropagation();const on=el.dataset.h5all==="1";document.querySelectorAll("#home-body details.hs5").forEach(d=>d.open=on);return}
 if((el=t.closest("[data-ht5]"))){ev.stopImmediatePropagation();const on=el.dataset.ht5==="open";document.querySelectorAll("#home-body .ht5-g").forEach(d=>d.open=on);return}
 if((el=t.closest("[data-owl5]"))){ev.stopImmediatePropagation();ev.preventDefault();owlEgg(el);return}
 if((el=t.closest("[data-mine5]"))){ev.stopImmediatePropagation();const a=el.dataset.mine5,M=getMine();
  if(a==="copy"){copyText(M.map(x=>refCopy(x.t,tc5(x.sp),x.ref.split(".").slice(0,2).join("."))).join("\n"),el);return}
  if(a==="test"||a==="again"){MT5.ord=null;MT5.k=0;MT5.show=false;mineTest();const b=$("#mine5-test");if(b)b.scrollIntoView({block:"nearest"});return}
  if(a==="show"){MT5.show=true;mineTest();return}if(a==="next"){MT5.k++;MT5.show=false;mineTest();return}
  if(a==="stop"){const b=$("#mine5-test");if(b)b.innerHTML="";return}}
},true);
document.addEventListener("keydown",ev=>{const el=ev.target;if(!el||!el.closest)return;if((ev.key==="Enter"||ev.key===" ")&&el.closest("[data-owl5]")){ev.preventDefault();ev.stopImmediatePropagation();owlEgg(el.closest("[data-owl5]"))}},true);
document.addEventListener("input",ev=>{if(ev.target&&ev.target.id==="ht5-s")htFilter(ev.target.value)});
/* saved key quotations open their full explosion (window capture runs before the older handler) */
window.addEventListener("click",ev=>{const el=ev.target.closest&&ev.target.closest("[data-mine-exp]");if(!el)return;const x=getMine()[+el.dataset.mineExp];if(x&&x.k&&EXPLODE[x.k]){ev.stopPropagation();ev.stopImmediatePropagation();renderExplode(x.k)}},true);
/* the summary’s owl must not toggle the section */
document.addEventListener("click",ev=>{if(ev.target.closest&&ev.target.closest("summary [data-owl5]"))ev.preventDefault()},true);

