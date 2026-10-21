/* ================= GAMES ================= */
const DEC=[
 {e:3,sc:"1.3",set:"Three strange women hail you as Thane of Cawdor and future king. Minutes later a messenger confirms it: you are Thane of Cawdor.",sh:0,o:[
  {t:"Write to your wife and tell her everything.",out:"You share the secret with the one person most ready to act on it. ‘My dearest partner of greatness’: the letter sets everything in motion."},
  {t:"Agree with Banquo that it is a devil’s trick, and say nothing.",out:"You treat the witches as Banquo does, as ‘instruments of darkness’ that ‘tell us truths’ to betray us. You may still be king one day, honestly. The play would be very short."}]},
 {e:4,sc:"1.4",set:"In front of the whole court, King Duncan names his son Malcolm as heir to the throne.",sh:1,o:[
  {t:"Wait: ‘If chance will have me king, why chance may crown me, / Without my stir.’",out:"You leave it to fate, as you briefly thought of doing in 1.3. Malcolm is young; much could happen, none of it by your hand."},
  {t:"See Malcolm as ‘a step / On which I must fall down, or else o’er-leap’.",out:"You ask the stars to hide your ‘black and deep desires’. A thought has become a desire."}]},
 {e:7,sc:"1.7",set:"You have argued yourself out of murder: Duncan is your king, your kinsman and your guest. Your wife calls you a coward.",sh:1,o:[
  {t:"Hold firm: ‘I dare do all that may become a man, / Who dares do more, is none.’",out:"You keep your own idea of what a man is. Duncan wakes in the morning. Your wife may never forgive you, but Scotland stays at peace."},
  {t:"‘I am settled.’",out:"You bend ‘each corporal agent to this terrible feat’. Everything that follows begins here.",b:1}]},
 {e:11,sc:"2.3",set:"Morning. Macduff has found Duncan’s body. The drugged servants lie smeared with blood, their daggers beside them.",sh:0,o:[
  {t:"Kill the servants in a show of ‘fury’ before anyone can question them.",out:"The only witnesses are silenced. It looks like loyalty. It is the second murder.",b:2},
  {t:"Leave them alive to be questioned.",out:"Dazed and terrified, they swear they are innocent. Questions begin to turn towards the host whose castle it was."}]},
 {e:13,sc:"3.1",set:"You are king. But the witches promised Banquo’s sons the crown, and Banquo is starting to suspect you.",sh:1,o:[
  {t:"Accept a ‘fruitless crown’: you are king, whoever comes after.",out:"You rule without an heir, but without more blood. Banquo keeps his suspicions; Fleance grows up."},
  {t:"Hire murderers to kill Banquo and Fleance.",out:"Banquo dies; Fleance escapes in the dark. The prophecy survives, and Banquo’s ghost comes to supper.",b:1}]},
 {e:18,sc:"4.1",set:"The apparitions say no man ‘of woman born’ can harm you, but to beware Macduff. Then news: Macduff has fled to England.",sh:0,o:[
  {t:"Order the murder of Macduff’s wife, children and servants.",out:"‘The very firstlings of my heart shall be / The firstlings of my hand.’ An innocent family dies, and Macduff gains a reason for revenge.",b:3},
  {t:"Trust the prophecy: ‘Then live, Macduff: what need I fear of thee?’",out:"You spare his family. Macduff still comes for you, but for Scotland rather than for revenge."}]},
 {e:23,sc:"5.8",set:"Macduff tells you he was ‘from his mother’s womb / Untimely ripped’. He offers you your life, as a tyrant put on show for the crowds.",sh:1,o:[
  {t:"Yield.",out:"You live, on display, under a painted sign that names you a tyrant. A smaller ending. Braver, or more shameful? The play has its own answer."},
  {t:"‘Lay on, Macduff.’",out:"You fight a battle you know you cannot win, and Macduff kills you. Courage, or despair?",b:1}]}
];
const HEAD=[
 {e:11,spin:"KING’S OWN SERVANTS SLAY HIM IN HIS BED; LOYAL MACBETH AVENGES HIS LORD IN RIGHTEOUS FURY",truth:"Macbeth murders the sleeping king, then kills the only witnesses"},
 {e:11,spin:"DUNCAN’S SONS FLEE THE COUNTRY: GUILT SUSPECTED",truth:"Duncan’s sons run for their lives from a murderer they cannot yet name"},
 {e:12,spin:"MACBETH CROWNED AT SCONE AMID GREAT REJOICING",truth:"Darkness at noon as a killer takes the throne; Macduff stays away"},
 {e:13,spin:"KING WELCOMES GENERAL BANQUO AS CHIEF GUEST AT TONIGHT’S FEAST",truth:"King plots Banquo’s death while inviting him to supper"},
 {e:15,spin:"GENERAL BANQUO SLAIN BY THIEVES ON THE ROAD; HIS SON SOUGHT FOR QUESTIONING",truth:"The king’s hired killers murder Banquo; Fleance escapes in the dark"},
 {e:16,spin:"KING TAKEN ILL AT STATE BANQUET; GUESTS SENT HOME EARLY",truth:"Macbeth shouts at an empty chair in front of the whole court"},
 {e:18,spin:"TRAITOR MACDUFF FLEES TO ENGLAND, ABANDONING WIFE AND CHILDREN",truth:"Tyrant slaughters Macduff’s wife and children at Fife"},
 {e:20,spin:"QUEEN RESTING AFTER A SHORT ILLNESS, SAYS PALACE",truth:"Queen walks the castle at night, scrubbing at blood no one else can see"},
 {e:21,spin:"LOYAL THANES RALLY TO THEIR KING AT DUNSINANE",truth:"Thanes desert Macbeth; those who stay obey only out of fear"},
 {e:22,spin:"ENEMY ARMY HIDES IN WOODLAND; KING UNCONCERNED",truth:"Birnam Wood comes to Dunsinane, and the king begins to doubt"},
 {e:24,spin:"BUTCHER SLAIN: SCOTLAND FREED BY GOOD KING MALCOLM",truth:"A man who once had a conscience dies fighting, alone",note:"The last one is Malcolm’s official version, not Macbeth’s. Every new ruler tells the story their way."}
];
const INSULTS=[
 ["Infirm of purpose","Lady Macbeth","Macbeth",10,"She mocks her husband for being too frightened to take the daggers back.","Who is really in control here? By 5.1 their roles have reversed."],
 ["And live a coward in thine own esteem","Lady Macbeth","Macbeth",7,"She attacks his courage so that he will commit to the murder.","Why does ‘coward’ work on him better than any argument?"],
 ["Like the poor cat i’th’ adage","Lady Macbeth","Macbeth",7,"The cat in the proverb wanted the fish but would not wet its paws.","She makes his conscience sound ridiculous rather than moral."],
 ["What? Quite unmanned in folly.","Lady Macbeth","Macbeth",16,"Hissed at the banquet while he stares at the ghost.","Compare 1.7: the same attack no longer works."],
 ["There the grown serpent lies; the worm that’s fled","Macbeth","Banquo and Fleance",16,"Banquo is the snake; Fleance the young worm whose venom will come later.","The serpent image from 1.5 returns, now aimed at the innocent."],
 ["Thou liest, thou shag-haired villain.","Macduff’s son","A murderer",18,"A child defends his absent father to his killer’s face.","The bravest line in the scene belongs to its smallest character."],
 ["What, you egg! Young fry of treachery!","A murderer","Macduff’s son",18,"Spoken as he kills the boy.","‘Egg’ and ‘fry’ make the child something to be crushed: the play at its cruellest."],
 ["O hell-kite. All?","Macduff","Macbeth",19,"A kite is a bird of prey; ‘all my pretty chickens’ follows.","The insult is also a howl of grief."],
 ["The devil damn thee black, thou cream-faced loon. / Where got’st thou that goose-look?","Macbeth","A servant",21,"The terrified servant has come to report the approaching army.","Macbeth mocks fear in others now that he can hardly feel it himself."],
 ["Hang loose about him, like a giant’s robe / Upon a dwarfish thief.","Angus","Macbeth",21,"The thanes mock the king they once feared.","The clothing imagery that began in 1.3 comes to its end."],
 ["Thou liest, abhorrèd tyrant","Young Siward","Macbeth",23,"Spoken to his face, moments before Macbeth kills him.","‘Tyrant’ is now what Scotland calls him."],
 ["Turn, hell-hound, turn.","Macduff","Macbeth",23,"Macduff finally finds him on the battlefield.","From ‘brave Macbeth’ to a dog of hell."],
 ["Of this dead butcher, and his fiend-like queen","Malcolm","The Macbeths",24,"The new king’s verdict on the old.","Does the play support it completely?"]
];
const BODIES=[
 [1,"Macdonald","Killed by Macbeth in battle (reported, 1.2)","m"],[1,"The Thane of Cawdor","Executed for treason (reported, 1.4)","o"],
 [2,"Duncan","Murdered by Macbeth in his sleep (2.2)","m"],[2,"Duncan’s two servants","Killed by Macbeth in his ‘fury’ (2.3)","m"],
 [3,"Banquo","Killed by murderers Macbeth hired (3.3)","h"],
 [4,"Macduff’s son","Killed on stage by Macbeth’s murderers (4.2)","h"],[4,"Lady Macduff, her other children and servants","‘Wife, children, servants, all that could be found’ (4.3)","h"],
 [5,"Lady Macbeth","Dies offstage; thought to have taken her own life (5.5, 5.9)","o"],[5,"Young Siward","Killed by Macbeth in single combat (5.7)","m"],[5,"Macbeth","Killed by Macduff (5.8)","o"]
];
const GM={dec:{k:0,path:[],picked:null},spin:null,ins:null,bz:{run:false,left:60,score:0,n:0,q:null,h:null,flash:""}};
function newSpin(){const items=shuffle(HEAD.flatMap((h,i)=>[{i,kind:"spin"},{i,kind:"truth"}])).slice(0,8);GM.spin={items,k:0,score:0,picked:null}}
function newIns(){GM.ins={i:rnd(INSULTS.length),shown:false}}
const GAME_MODES=[["round","Ten questions"],["blitz","Against the clock"],["whosaid","Who said it?"],["finish","Finish the line"],["where","Where in the play?"],["oldwords","Old words"],["order","Put in order"],["speech","Rebuild the speech"],["be","Be Macbeth"],["spin","Spin or truth?"],["insult","Insult machine"]];
function renderBe(){
 const m=$("#qz-main"),D=GM.dec,dots='<div class="be-path" aria-label="Your path so far">'+DEC.map((d,k)=>'<i class="'+(k<D.path.length?(D.path[k]===d.sh?"same":"diff"):k===D.k?"cur":"")+'"></i>').join("")+'</div>';
 if(D.k>=DEC.length){const same=D.path.filter((p,k)=>p===DEC[k].sh).length,blood=D.path.reduce((a,p,k)=>a+(DEC[k].o[p].b||0),0);
  const v=same===7?"You are Shakespeare’s Macbeth. Every step was a choice, and you took each one.":same>=4?"You followed him part of the way, then turned back. The tragedy could have stopped wherever you did.":same>=1?"You would have been a footnote in Holinshed’s Chronicles: a loyal thane who once heard a strange prophecy.":"You are Banquo. You heard the same promise, and waited.";
  m.innerHTML='<div class="qz-card be">'+dots+'<p class="qz-kind">Your Macbeth</p><p class="qz-big">'+same+'<small>/7</small></p><p class="be-sub">choices the same as Shakespeare’s Macbeth · blood on your hands: '+(blood?'<span class="drops">'+'<i></i>'.repeat(blood)+'</span>':"none")+'</p><blockquote class="qz-verdict">'+esc(v)+'</blockquote><ol class="be-list">'+DEC.map((d,k)=>'<li class="'+(D.path[k]===d.sh?"same":"diff")+'"><span class="mono">'+d.sc+'</span> '+esc(d.o[D.path[k]].t)+(D.path[k]===d.sh?"":' <em>Shakespeare’s Macbeth: '+esc(d.o[d.sh].t)+'</em>')+'</li>').join("")+'</ol><div class="be-point"><p class="mono">The point</p><p>The witches spoke to Macbeth once before the murder. On one reading, every decision after that was his own, and that is what makes the play a tragedy rather than a trap.</p><p class="be-q"><b>Argue it:</b> which of these seven choices was the point of no return?</p></div><div class="q-actions"><button type="button" class="btn red" data-be-restart>Play again</button></div></div>';return}
 const d=DEC[D.k],p=D.picked;
 m.innerHTML='<div class="qz-card be">'+dots+'<p class="qz-kind">Be Macbeth · decision '+(D.k+1)+' of 7 · '+d.sc+'</p><p class="be-set">'+esc(d.set)+'</p><p class="qz-ask">What do you do?</p><div class="qz-opts">'+d.o.map((o,k)=>'<button type="button" class="qz-opt be-opt'+(p!=null?(k===p?" chosen":""):"")+'" '+(p!=null?"disabled":'data-be="'+k+'"')+'>'+verse(o.t).replace(/<br>/g," / ")+'</button>').join("")+'</div>'+
 (p!=null?'<div class="qz-fb '+(p===d.sh?"bad":"good")+'"><p class="mono">'+(p===d.sh?"This is what Shakespeare’s Macbeth does":"Shakespeare’s Macbeth chose differently")+'</p><p>'+esc(d.o[p].out)+'</p>'+(p!==d.sh?'<p class="be-other"><b>In the play:</b> '+esc(d.o[d.sh].t)+' '+esc(d.o[d.sh].out)+'</p>':"")+'<div class="q-actions"><button type="button" class="btn red" data-be-next>'+(D.k===DEC.length-1?"See your Macbeth":"Next decision")+' →</button><button type="button" class="btn" data-openev="'+d.e+'">Open the moment</button></div></div>':"")+'</div>';
}
function renderSpin(){
 const m=$("#qz-main"),G2=GM.spin;
 if(G2.k>=G2.items.length){m.innerHTML='<div class="qz-card spin"><p class="qz-kind">Spin or truth? · result</p><p class="qz-big">'+G2.score+'<small>/'+G2.items.length+'</small></p><p class="be-sub">In 1606 the government published its own account of the Gunpowder Plot trials: <i>A True and Perfect Relation</i>. Official versions have always had a way with words.</p><div class="q-actions"><button type="button" class="btn red" data-spin-new>Another edition</button></div></div>';return}
 const it=G2.items[G2.k],h=HEAD[it.i],txt=h[it.kind],p=G2.picked,ok=p===it.kind;
 m.innerHTML='<div class="qz-card spin"><p class="qz-kind">Spin or truth? · '+(G2.k+1)+' of '+G2.items.length+' · score '+G2.score+'</p><div class="broadsheet'+(p?" "+it.kind:"")+'"><p class="bs-mast">'+(p?(it.kind==="spin"?"A True and Perfect Relation":"What the audience saw"):"· The Scottish News ·")+'</p><p class="bs-head">'+esc(txt)+'</p><p class="bs-date">Act '+ACTS[byId(h.e).act-1].r+' · '+byId(h.e).sc+'</p></div><p class="qz-ask">Is this the official version, or what really happened?</p><div class="qz-opts">'+[["spin","The official version"],["truth","What really happened"]].map(([k,l])=>'<button type="button" class="qz-opt'+(p?(k===it.kind?" right":k===p?" wrong":""):"")+'" '+(p?"disabled":'data-spin="'+k+'"')+'>'+l+'</button>').join("")+'</div>'+
 (p?'<div class="qz-fb '+(ok?"good":"bad")+'"><p class="mono">'+(ok?"Correct":"Not quite")+'</p><div class="bs-pair"><div><span class="mono">Official</span>'+esc(h.spin)+'</div><div><span class="mono">True</span>'+esc(h.truth)+'</div></div>'+(h.note?'<p class="be-other">'+esc(h.note)+'</p>':"")+'<div class="q-actions"><button type="button" class="btn red" data-spin-next>Next headline →</button><button type="button" class="btn" data-openev="'+h.e+'">Open the moment</button></div></div>':"")+'</div>';
}
function renderInsult(){
 const m=$("#qz-main"),I=INSULTS[GM.ins.i],sh=GM.ins.shown,e=byId(I[3]);
 m.innerHTML='<div class="qz-card insult"><p class="qz-kind">Insult machine · '+INSULTS.length+' real insults from the play</p><blockquote class="ins-q">‘'+verse(I[0])+'’</blockquote>'+
 (sh?'<p class="ins-who"><b>'+esc(I[1])+'</b> <span aria-hidden="true">→</span> <b>'+esc(I[2])+'</b> · '+e.sc+'</p><p class="ins-ctx">'+esc(I[4])+'</p><p class="ins-think"><span class="mono">Think</span> '+esc(I[5])+'</p>':'<button type="button" class="reveal" data-ins-show><span class="mono">Who said it, to whom?</span>Guess first, then tap to check.</button>')+
 '<div class="q-actions"><button type="button" class="btn red" data-ins-next>Hurl another</button>'+(sh?'<button type="button" class="btn" data-openev="'+e.id+'">Open the moment</button>':"")+'</div></div>';
}
function bodiesHTML(){
 return '<div class="qz-card bodies"><div class="tally">'+ACTS.map(a=>{const L=BODIES.filter(b=>b[0]===a.n);return '<div class="t-act"><p class="t-h"><span>'+a.r+'</span> '+esc(a.name)+'</p><div class="t-marks" aria-hidden="true">'+L.map(b=>'<i class="'+b[3]+'"></i>').join("")+'</div><ul>'+L.map(b=>'<li class="'+b[3]+'"><b>'+esc(b[1])+'</b><span>'+esc(b[2])+'</span></li>').join("")+'</ul></div>'}).join("")+'</div>'+
 '<div class="t-key"><span><i class="m"></i>By Macbeth’s own hand</span><span><i class="h"></i>By killers he hired</span><span><i class="o"></i>Other</span></div><div class="be-point"><p class="mono">The pattern</p><p>Macbeth kills with his own hands in Acts 1, 2 and 5, and through others in Acts 3 and 4. As king, he no longer does his own killing: the violence spreads further and falls on the innocent.</p><p class="be-q"><b>Argue it:</b> does killing through others make Macbeth more guilty, or less?</p></div></div>'}
function bzNew(){const kinds=["who","gap","act","whoami","first"];GM.bz.q=GEN[kinds[rnd(kinds.length)]]()}
function renderBlitz(){
 const m=$("#qz-main"),B=GM.bz;
 if(!B.run&&B.n===0){m.innerHTML='<div class="qz-card blitz"><p class="qz-kind">Against the clock</p><p class="qz-big">60<small>s</small></p><p class="be-sub">As many as you can in sixty seconds. No second chances. Your best: '+(+lsGet("lf-bz")||0)+'</p><div class="q-actions"><button type="button" class="btn red" data-bz-go>Start the clock</button><button type="button" class="btn red" data-qz-mode="round" data-restart>Ten questions, no clock</button></div></div>';return}
 if(!B.run){const best=Math.max(B.score,+lsGet("lf-bz")||0);lsSet("lf-bz",best);m.innerHTML='<div class="qz-card blitz"><p class="qz-kind">Time!</p><p class="qz-big">'+B.score+'<small>/'+B.n+'</small></p><p class="be-sub">Your best: '+best+' correct in a minute.</p><div class="q-actions"><button type="button" class="btn red" data-bz-go>Go again</button><button type="button" class="btn red" data-qz-mode="round" data-restart>Ten questions, no clock</button></div></div>';return}
 const q=B.q;m.innerHTML='<div class="qz-card blitz '+B.flash+'"><div class="bz-top"><span class="bz-clock'+(B.left<=10?" low":"")+'" id="bz-clock">'+B.left+'</span><span class="mono">Score '+B.score+' · '+B.n+' answered</span></div><div class="bz-bar"><i style="width:'+(B.left/60*100)+'%"></i></div><p class="qz-kind">'+esc(q.kind)+'</p>'+(q.quote?'<blockquote class="qz-quote">'+q.quote+'</blockquote>':"")+'<p class="qz-ask">'+esc(q.ask)+'</p>'+optsHTML(q,null,"bz")+'</div>';
}
function bzTick(){const B=GM.bz;if(!B.run)return;B.left--;if(B.left<=0){B.run=false;clearInterval(B.h);if(S.view==="quiz"&&QZ.mode==="blitz")renderBlitz();return}const c=$("#bz-clock");if(c){c.textContent=B.left;c.classList.toggle("low",B.left<=10);const bar=document.querySelector(".bz-bar i");if(bar)bar.style.width=(B.left/60*100)+"%"}}

/* ================= CLASSROOM ================= */
let GLIM=24;const LIM=()=>GLIM;
const CL={mode:"donow",limit:24,dn:null,shown:false,ex:null,exShown:false,disc:null,quote:null,t:{set:300,left:300,run:false,h:null}};
const CL_MODES=[["donow","Do Now"],["exit","Exit ticket"],["disc","Discussion starter"],["quote","Quotation on the board"],["cold","Cold read"],["timer","Task timer"]];
function renderCL(){const m=$("#cl-main");if(!m)return;
 if(CL.mode==="donow"){if(!CL.dn)clDoNow();m.innerHTML=donowHTML();return}
 if(CL.mode==="disc"){m.innerHTML=discHTML();return}
 if(CL.mode==="plenary"){m.innerHTML=plHTML();return}
 if(CL.mode==="exit"){m.innerHTML=exitHTML();return}
 if(CL.mode==="explode"){m.innerHTML=xBoardHTML();return}
 if(CL.mode==="lesson"){m.innerHTML=lessonHTML();return}
 if(CL.mode==="picker"){m.innerHTML=pickerHTML();return}
 if(CL.mode==="quote"){const x=QB.find(q=>q.key===CL.quote),e=byId(x.e);m.innerHTML='<div class="qz-card board qboard"><p class="qz-kind">Quotation on the board'+(fOn()?' · '+filterLabel():"")+'</p>'+noteHTML(CL.quoteNote)+'<blockquote class="qb-big">‘'+verse(x.q.t)+'’</blockquote><p class="who3">'+esc(x.q.s)+' · '+e.sc+' · '+esc(e.title)+'</p><div class="q-actions">'+(EXPLODE[x.key]?'<button type="button" class="btn red" data-explode="'+x.key+'">Explode it together</button>':"")+'<button type="button" class="btn" data-cl-quote>Another quotation</button></div></div>';return}
 if(CL.mode==="cold"){m.innerHTML=coldHTML().replace('<div class="cold-body">',noteHTML(CL.coldNote)+'<div class="cold-body">');return}
 if(CL.mode==="timer"){const T=CL.t;
  m.innerHTML='<div class="qz-card board ctimer"><p class="qz-kind">Task timer</p><p class="ct-face'+(T.left===0?" done":T.left<=30?" low":"")+'" id="ct-face">'+(T.left?fmtTime(T.left):"Time")+'</p><div class="game-picks">'+[1,2,3,5,10,15].map(n=>'<button type="button" class="pick" data-ct-set="'+n*60+'" aria-pressed="'+(T.set===n*60)+'">'+n+' min</button>').join("")+'</div><div class="q-actions"><button type="button" class="btn red" data-ct-go>'+(T.run?"Pause":"Start")+'</button><button type="button" class="btn" data-ct-reset>Reset</button></div></div>'}}
function ctTick(){const T=CL.t;if(!T.run)return;T.left=Math.max(0,T.left-1);const f=$("#ct-face");if(f){f.textContent=T.left?fmtTime(T.left):"Time";f.classList.toggle("low",T.left>0&&T.left<=30);f.classList.toggle("done",T.left===0)}if(!T.left){T.run=false;clearInterval(T.h);const b=document.querySelector("[data-ct-go]");if(b)b.textContent="Start"}}

/* ================= MORE SECRETS ================= */
EGGS.push(
 ["candle","Brief candle","Where ‘Tomorrow’ creeps and a queen is dead, / touch the candle by its head.","5.5"],
 ["wicked","Something wicked","Up, up, down, down, left, right, left, right, then B and A: / something wicked comes your way."],
 ["hecate","The goddess in the margins","Type the goddess of the spell / whose scenes another pen may tell.","3.5"],
 ["porter","Remember the porter","Where the gate is kept all night, / tap the porter: tip him right."],
 ["fair","Fair is foul","Type the words the witches cry, / and watch the fair and foul swap by."],
 ["bell","The bell","Linger where the dagger floats, / and wait to hear the bell’s dark notes.","2.1"],
 ["whole","The whole play","Open every page, all twenty-four, / and one will greet you at the door."],
 ["sisters","The weïrd sisters","Find the rest, and you shall see / the sisters’ own weird livery."]
);
let sistersDue=false;
function checkAllEggs(){const f=eggsFound();if(!sistersDue&&!f.has("sisters")&&EGGS.every(e=>e[0]==="sisters"||f.has(e[0]))){sistersDue=true;setTimeout(()=>{egg("sisters","witches","The weïrd sisters","<p>Every secret found. You have unlocked <b>Witching hour</b>: a new colour scheme for the heath at night. Switch it on or off in the header.</p>");lsSet("lf-witch","1");syncWitch(true)},9500)}}
function syncWitch(on){const b=$("#t-witch");if(lsGet("lf-witch")!=="1"&&!on){b.hidden=true;return}b.hidden=false;if(on)document.documentElement.dataset.witch="1";b.setAttribute("aria-pressed",document.documentElement.dataset.witch==="1")}
function lightsOut(){const c=$("#lights");c.innerHTML='<p>Out, out, brief candle,<br>Life’s but a walking shadow…</p>';c.hidden=false;c.classList.remove("on");void c.offsetWidth;c.classList.add("on");setTimeout(()=>{c.hidden=true},calm()?2500:5200);
 egg("candle","snuff","Brief candle","<blockquote>Out, out, brief candle, / Life’s but a walking shadow</blockquote><p>Macbeth, 5.5. The candle Lady Macbeth could not sleep without has gone out, and so has she.</p>")}
function wicked(){spawn("peek",G("witches"),3,5200,k=>({left:(20+k*28)+"vw",animationDelay:(k*.25)+"s"}));
 egg("wicked","cauldron","Something wicked","<blockquote>By the pricking of my thumbs, / Something wicked this way comes.</blockquote><p>Second Witch, 4.1, as Macbeth arrives. The wicked thing is him.</p>")}
function fairFoul(){const r=document.documentElement;r.classList.remove("foul");void r.offsetWidth;r.classList.add("foul");setTimeout(()=>r.classList.remove("foul"),calm()?1500:3200);
 egg("fair","witches","Fair is foul","<blockquote>Fair is foul, and foul is fair</blockquote><p>The Witches, 1.1. For a moment, light and dark swapped places. That is the play in a single line.</p>")}
const KONAMI=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"];let kon=0,konT=0;
function eggKeys2(ev){const k=ev.key.toLowerCase(),now=Date.now();
 if(!["shift","control","alt","meta","capslock"].includes(k)){if(now-konT>2500)kon=0;konT=now;kon=k===KONAMI[kon]?kon+1:(k===KONAMI[0]?1:0);if(kon===KONAMI.length){kon=0;wicked()}}
 const sb=ev.key.length===1?keybuf.replace(/\s/g,""):"";if(sb.endsWith("hecate"))egg("hecate","witches","The goddess in the margins","<p>Hecate, goddess of witchcraft, appears in 3.5 and 4.1. Many scholars think her scenes were added later by Thomas Middleton: the First Folio calls for songs that also appear in his play <i>The Witch</i>. The <i>Macbeth</i> we read may be a revised version.</p>");
 if(sb.endsWith("fairisfoul"))fairFoul()}
let idleT=null;const onDagger=()=>S.view==="timeline"&&EV[S.i]&&EV[S.i].id===8||S.view==="read"&&PLAY[R.si]&&PLAY[R.si].id==="2.1";function idleReset(){if(idleT){clearTimeout(idleT);idleT=null}if(onDagger())idleT=setTimeout(()=>{if(onDagger()){const b=$("#bell");b.hidden=false;b.classList.remove("on");void b.offsetWidth;b.classList.add("on");setTimeout(()=>b.hidden=true,3000);
 egg("bell","dagger","The bell","<blockquote>I go, and it is done; the bell invites me. / Hear it not, Duncan, for it is a knell / That summons thee to heaven, or to hell.</blockquote><p>Macbeth, 2.1. The bell is Lady Macbeth’s signal that all is ready.</p>")}},25000)}
["pointermove","keydown","scroll","click"].forEach(t=>window.addEventListener(t,idleReset,{passive:true}));

