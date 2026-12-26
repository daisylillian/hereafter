/* ================= STAGE 4 · CONTEXT, REBUILT (v13) ================= */
/* Context opens as four sections (Cards, Timeline, How to use it, Practise). Cards show one at a time beside an index,
   or all at once. Storage keys start lf4-. Patches: renderContext, goCtx, ctxGameHTML, routeHash, setHash, renderHelp. */
Object.assign(GL,{
 barrel:()=>'<path d="M26 20 Q50 13 74 20 Q85 52 74 84 Q50 91 26 84 Q15 52 26 20Z"/><path class="sp" stroke-width="3.5" d="M21 36 Q50 29 79 36 M20 68 Q50 75 80 68"/><path class="sp" stroke-width="2" d="M40 17 Q35 52 40 88 M60 17 Q65 52 60 88"/><path class="s" stroke-width="3" d="M50 16 Q55 6 64 9 Q72 12 76 5"/><path class="r" d="M80 1 l3 6 7-2 -5 6 6 4 -7 1 -1 7 -4-6 -6 3 3-7 -6-3 7-1z"/>',
 book:()=>'<path d="M50 30 Q31 19 6 23 L6 80 Q31 76 50 87 Q69 76 94 80 L94 23 Q69 19 50 30Z"/><path class="sp" stroke-width="2.5" d="M50 31 L50 85"/><path class="sp" stroke-width="2" d="M14 36 Q30 33 42 38 M14 46 Q30 43 42 48 M14 56 Q30 53 42 58 M14 66 Q30 63 42 68 M58 38 Q70 33 86 36 M58 48 Q70 43 86 46 M58 58 Q70 53 86 56"/><path class="r" d="M64 22 L74 22 L74 50 L69 45 L64 50Z"/>',
 globe:()=>'<path class="s" stroke-width="2.5" d="M50 16 L50 2"/><path class="r" d="M50 2 L68 6 L50 11Z"/><path d="M50 16 L80 27 L93 54 L80 81 L50 92 L20 81 L7 54 L20 27Z"/><path class="p" d="M50 30 L69 37 L77 54 L69 71 L50 78 L31 71 L23 54 L31 37Z"/><path d="M36 58 L64 58 L64 76 L36 76Z"/><path class="g" d="M40 52 L60 52 L60 58 L40 58Z"/><path class="sp" stroke-width="1.6" d="M50 16 L50 30 M80 27 L69 37 M93 54 L77 54 M20 27 L31 37 M7 54 L23 54"/>',
 angel:()=>'<path class="sr" stroke-width="3" d="M50 16 Q40 3 28 7 M50 16 Q60 3 72 7"/><circle class="g" cx="50" cy="55" r="38"/><circle class="s" stroke-width="2" cx="50" cy="55" r="32" stroke-dasharray="2 3"/><circle class="p" cx="50" cy="21" r="3.5"/><path d="M50 43 Q35 28 23 36 Q35 40 41 49Z M50 43 Q65 28 77 36 Q65 40 59 49Z"/><circle cx="50" cy="39" r="5.5"/><path d="M44 46 L56 46 L59 74 L41 74Z"/><path class="sr" stroke-width="3.2" d="M66 30 L36 84"/><path d="M30 80 Q38 74 46 80 Q40 88 30 86Z"/>',
 quill:()=>'<path d="M88 6 Q52 14 31 58 L26 72 Q38 66 42 58 Q74 40 88 6Z"/><path class="sp" stroke-width="2" d="M83 12 Q54 30 33 64"/><path class="sp" stroke-width="1.5" d="M70 20 l-6 -6 M62 28 l-7 -5 M54 37 l-7 -4 M74 26 l6 3 M66 35 l7 3 M58 44 l7 3"/><path d="M28 68 L17 90 L31 74Z"/><circle class="r" cx="14" cy="94" r="4.5"/>',
 loom:()=>'<rect x="12" y="8" width="76" height="7" rx="2"/><rect x="12" y="85" width="76" height="7" rx="2"/><rect class="r" x="19" y="15" width="62" height="70"/><path class="sp" stroke-width="3" d="M29 15v70 M41 15v70 M53 15v70 M65 15v70 M77 15v70"/><path class="sg" stroke-width="4.5" d="M19 30h62 M19 50h62 M19 70h62"/><path d="M42 40 L50 34 L58 40 L50 46Z"/>'
});
const CX4G={james:"kings",divine:"crown",plot:"barrel",witch:"witches",source:"book",gender:"robe",faith:"door",rule:"angel",mind:"sleep",tragedy:"yellowleaf",stage:"globe",readings:"quill"};
const CX4DYK={
 james:"James VI was crowned King of Scots in 1567 when he was thirteen months old. He had been a king for 36 years before he became King of England.",
 divine:"At a coronation the monarch is anointed with holy oil, which is why Macduff calls the murdered Duncan ‘The Lord’s anointed temple’.",
 plot:"Bonfire Night began with the plot: an Act of 1606, the year of the play, made 5 November a day of thanksgiving for the King’s survival.",
 witch:"Daemonologie is written as a conversation between two characters, Philomathes and Epistemon, one asking questions and the other answering them.",
 source:"The real Macbeth was secure enough to leave Scotland: in 1050 he went on pilgrimage to Rome, where a chronicler says he scattered money to the poor like seed.",
 gender:"No woman acted on the public English stage until 1660. Every Lady Macbeth in Shakespeare’s lifetime was a boy or young man.",
 faith:"Missing church could ruin you: a law of 1581 fined people who refused to attend £20 a month, far more than most people earned in a year.",
 rule:"Sufferers touched for the King’s Evil received a gold coin called an angel, stamped with St Michael killing a dragon, hung round the neck on a ribbon.",
 mind:"Doctors blamed melancholy on too much black bile, one of the four humours. ‘Melancholy’ comes from the Greek for ‘black bile’.",
 tragedy:"Macbeth is Shakespeare’s shortest tragedy, little more than half the length of Hamlet. That speed is part of the effect.",
 stage:"The earliest eyewitness account of the play comes from Simon Forman, an astrologer, who saw it at the Globe in April 1611 and noted down the plot.",
 readings:"L. C. Knights chose a deliberately silly title, ‘How Many Children Had Lady Macbeth?’, to mock critics who treated characters like real people."
};
/* the timeline: [year label, sort year, what happened, card id, flag] */
const CX4ERA=[
 [1000,"The real Macbeth","Scotland, five and a half centuries before the play."],
 [1500,"The world Shakespeare knew","Books, beliefs and a king in waiting."],
 [1603,"A new king, a new fear","Three years from coronation to the play."],
 [1606,"The play","Written, performed, remembered, printed."],
 [1650,"Afterlives","Every age reads it again."]
];
const CX4TL=[
 ["1040",1040,"Macbeth, ruler of Moray, kills King Duncan I in battle and takes the Scottish throne.","source"],
 ["1050",1050,"Macbeth feels secure enough to go on pilgrimage to Rome.","source"],
 ["1057",1057,"Macbeth is killed at Lumphanan by Duncan’s son Malcolm, after seventeen years as king.","source"],
 ["1564",1564,"Shakespeare is born in Stratford-upon-Avon.",null,"bolt"],
 ["1566",1566,"James is born in Edinburgh Castle. He is crowned King of Scots the next year, aged one.","james"],
 ["1584",1584,"Reginald Scot’s The Discoverie of Witchcraft argues that most accused witches are poor old women.","witch"],
 ["1586",1586,"Timothy Bright’s Treatise of Melancholy describes the sick mind.","mind"],
 ["1587",1587,"The second edition of Holinshed’s Chronicles: Shakespeare’s main source.","source"],
 ["1590",1590,"Storms batter James’s voyage home from Denmark with his bride. Witches are blamed, and the North Berwick trials follow.","witch"],
 ["1597",1597,"James publishes Daemonologie, his book about witchcraft.","witch"],
 ["1598",1598,"James writes The True Law of Free Monarchies: kings answer to God alone.","divine"],
 ["1599",1599,"James writes Basilikon Doron, advice for his son that contrasts a good king, who serves his people, with a tyrant, who serves himself. The Globe opens on Bankside.","rule"],
 ["1603",1603,"Elizabeth I dies. James VI of Scotland becomes James I of England, and Shakespeare’s company becomes the King’s Men.","james"],
 ["1604",1604,"A new Witchcraft Act makes it a capital crime to invoke or consult evil spirits.","witch"],
 ["1605",1605,"5 November: the Gunpowder Plot to blow up the King and Parliament is discovered.","plot"],
 ["1606",1606.2,"The plotters are tried and executed. Henry Garnet, accused of teaching ‘equivocation’, is executed in May.","plot"],
 ["c.1606",1606.5,"Macbeth is probably written and first performed.",null,"here"],
 ["1611",1611,"Simon Forman sees Macbeth at the Globe and writes down what happens: the earliest eyewitness account.","stage"],
 ["1616",1616,"Shakespeare dies.",null],
 ["1623",1623,"The First Folio prints Macbeth for the first time. It is the only early text we have.","stage"],
 ["1660s",1664,"Sir William Davenant’s version turns the witches into a song-and-dance spectacle.","stage"],
 ["1904",1904,"A. C. Bradley’s Shakespearean Tragedy reads Macbeth’s mind and character.","readings"],
 ["1933",1933,"L. C. Knights asks ‘How Many Children Had Lady Macbeth?’","readings"],
 ["1947",1947,"Cleanth Brooks traces the naked babe and the ill-fitting clothes.","readings"],
 ["1987",1987,"Janet Adelman reads the play’s fear of mothers and of being ‘born of woman’.","readings"]
];
/* true or myth: [statement, true?, why, card, Year 9 too] */
const CX4MYTH=[
 ["Macbeth was a real Scottish king.",1,"He ruled Scotland from 1040 to 1057. Shakespeare squeezed seventeen years into what feels like a few frantic months.","source",1],
 ["In Shakespeare’s source, Banquo helps Macbeth kill Duncan.",1,"In Holinshed, Banquo is an accomplice. Shakespeare made him innocent, which is often read as a compliment to King James, who claimed Banquo as an ancestor.","source",1],
 ["Plays at the Globe were performed at night, by candlelight.",0,"The Globe was open to the sky and plays began in the afternoon. Darkness in Macbeth had to be made from words: ‘Come thick night’.","stage",1],
 ["King James wrote a book about witchcraft.",1,"Daemonologie, published in 1597. He believed witches had raised storms against his ship in 1590.","witch",1],
 ["Everyone in 1606 agreed that witches were real and dangerous.",0,"Belief was contested. Reginald Scot argued in 1584 that most accused ‘witches’ were poor, old women, not servants of the Devil.","witch",1],
 ["The Gunpowder Plot happened after Macbeth was first performed.",0,"The plot was discovered in November 1605; the play probably dates from 1606, while the trials were fresh in everyone’s mind.","plot",1],
 ["Women’s parts in Shakespeare’s company were played by boys or young men.",1,"No woman acted on the public English stage until 1660. A boy asking to be ‘unsexed’ made gender visibly a performance.","gender",1],
 ["Macbeth was printed during Shakespeare’s lifetime.",0,"It first appeared in the First Folio of 1623, seven years after he died.","stage",0],
 ["Macbeth is Shakespeare’s longest tragedy.",0,"It is his shortest: little more than half the length of Hamlet.","tragedy",0],
 ["People believed a king chosen by God could cure illness by touch.",1,"The ‘King’s Evil’, scrofula, was thought to be cured by the monarch’s touch. Malcolm praises Edward the Confessor for it in 4.3.","rule",1],
 ["Killing a king was seen as an ordinary crime, like any other murder.",0,"Regicide was seen as sacrilege, a break in the Great Chain of Being, which is why nature itself seems to rebel after Duncan’s death.","divine",1],
 ["Henry Garnet was executed in 1606 after trials that made ‘equivocation’ notorious.",1,"Garnet, a Jesuit priest, was accused of teaching people to mislead with technically true words. Compare the Porter’s ‘equivocator’ in 2.3.","plot",0],
 ["Aristotle’s word for the tragic hero’s error or flaw is ‘catharsis’.",0,"It is hamartia. Catharsis is the release of pity and fear that the audience feels.","tragedy",0],
 ["The Hecate scenes may not have been written by Shakespeare.",1,"Many scholars think Thomas Middleton added them: the songs they call for also appear in his play The Witch.","stage",0],
 ["Missing church on Sunday could get you fined.",1,"Church attendance was required by law, and people who refused could face heavy fines.","faith",1],
 ["Jacobean doctors thought guilt was purely a bodily illness that medicine could cure.",0,"They distinguished the body from a troubled conscience. The Doctor says it himself: ‘More needs she the divine than the physician.’","mind",1],
 ["In Holinshed, Duncan is a gentle but ineffective ruler; Shakespeare makes him an older, virtuous king.",1,"This is Shakespeare’s change to his source (Banquo’s part in the murder goes too). Readers often argue that a virtuous king makes the murder harder to excuse, but that effect is a reading.","source",0],
 ["James I became King of England when he was already King of Scotland.",1,"He had been James VI of Scotland since 1567, and united the two crowns in 1603.","james",1]
];
const CX4PAIR=["witch","plot","james","gender","stage","tragedy"];
const CX4={sub:["explore","timeline","creatures","readers","method","practise"].includes(lsGet("lf4-cxsub"))?lsGet("lf4-cxsub"):"explore",mode:lsGet("lf4-cxmode")==="all"?"all":"one",cur:lsGet("lf4-cxcur")||"james",q:"",th:"all",shown:new Set(),game:["weave","match","myth"].includes(lsGet("lf4-cxgame"))?lsGet("lf4-cxgame"):"weave",match:null,myth:null,speaking:null};
function cx4J(k,d){try{return JSON.parse(lsGet(k)||"")||d}catch(e){return d}}
const cx4Conf=()=>cx4J("lf4-cxconf",{});
const cx4Seen=()=>new Set(cx4J("lf4-cxseen",[]));
const cx4Best=()=>cx4J("lf4-cxbest",{});
function cx4SetBest(g,v){const b=cx4Best();if(b[g]==null||v>b[g]){b[g]=v;lsSet("lf4-cxbest",JSON.stringify(b))}}
function cx4MarkSeen(id){const s=cx4Seen();if(s.has(id))return;s.add(id);lsSet("lf4-cxseen",JSON.stringify([...s]));
 const all=cx4All();if(all.every(c=>s.has(c.id)))setTimeout(()=>toast("land","Context · grand tour","Every card explored",'<p>You have opened all '+all.length+' context cards. Now rate each one honestly, then test yourself in <em>Practise</em>.</p>','<button type="button" class="btn" data-cx4sub="practise">Practise →</button>'),700)}
/* the part of the header that stays on screen: all of it below the brand row (headPin, src/features/reach.js); 0 where it scrolls away */
function cx4BarH(){const b=$(".bar");return b&&getComputedStyle(b).position==="sticky"?b.offsetHeight-headPin(b):0}
const cx4C=id=>CTX.find(c=>c.id===id);
function cx4All(){const y9=isY9();return CTX.filter(c=>!(y9&&c.id==="readings"&&S.depth<3))}
function cx4Kinds(){const s=new Set();CTX.forEach(c=>c.k.split(" and ").forEach(w=>s.add(w.charAt(0).toUpperCase()+w.slice(1))));return ["all",...s]}
function cx4List(){const q=CX4.q.trim().toLowerCase();
 return cx4All().filter(c=>(CV.kind==="all"||c.k.toLowerCase().includes(CV.kind.toLowerCase()))&&(CX4.th==="all"||(c.th||[]).includes(CX4.th))&&
  (!q||(frMore()&&!frCtxOk(c)&&!fr9S().show["ctx:"+c.id]?[c.t,c.k,c.d,c.one]:[c.t,c.k,c.d,c.one,c.x,c.why,c.good,c.st,CX4DYK[c.id]||""]).join(" ").toLowerCase().includes(q)))}
function cx4Hl(t){const s=esc(t),q=CX4.q.trim();if(q.length<2)return s;const e=esc(q).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return s.replace(new RegExp("("+e+")","gi"),'<mark class="cx4-hit">$1</mark>')}
const cx4First=t=>(t.match(/^.*?[.!?](\s|$)/)||[t])[0].trim();
const CX4K=[[1,"Not yet"],[2,"Shaky"],[3,"Got it"]];

/* ---------- one card ---------- */
/* First reading: a card that cites moments not yet read keeps its header and summary; the rest sits behind a cover */
/* the How to use it and Practise panels draw on every card, so they are covered whole while something is unread */
function cx4Fr9(html,label,key){return frMore()?frCover(html,label,key,frReadOn()):html}
function cx4Fr(c,html){return frMore()&&!frCtxOk(c)?frCover(html,"This card looks across the whole play.","ctx:"+c.id,frReadOn()):html}
function cx4Card(c,i,n,mode,prev,next){
 const y9=isY9(),conf=cx4Conf()[c.id]||0,evs=c.ev.map(byId).filter(Boolean),xs=c.qs.filter(k=>EXPLODE[k]);
 const shown=mode==="all"||CX4.shown.has(c.id),draft=lsGet("lf4-cxw-"+c.id)||"";
 const th=(c.th||[]).map(t=>TR.theme.find(x=>x.id===t)).filter(Boolean);
 return '<article class="cxcard cx4card'+(mode==="one"?" solo":"")+'" id="cx-'+c.id+'" tabindex="-1" aria-labelledby="cx4h-'+c.id+'">'+
 '<header class="cx4-head"><button type="button" class="cx4-g" data-cx4g="'+c.id+'" aria-label="Emblem: '+esc(c.t)+'">'+G(CX4G[c.id]||"crown")+'</button><div><p class="mono"><span class="cxk">'+esc(c.k)+'</span> · '+esc(c.d)+(mode==="one"?' · <span class="cx4-pos">'+(i+1)+' of '+n+'</span>':'')+'</p><h3 id="cx4h-'+c.id+'">'+cx4Hl(c.t)+'</h3></div></header>'+
 '<p class="cx-one">'+cx4Hl(c.one)+'</p>'+cx4Fr(c,
 '<details class="cx-fact"'+(y9&&S.depth===1&&!CX4.q?"":" open")+'><summary><span class="mono">The facts</span></summary><p>'+cx4Hl(c.x)+'</p></details>'+
 '<div class="cx-why"><p class="mono">So what? How it changes the reading</p><p>'+cx4Hl(c.why)+'</p></div>'+
 '<div class="cx-weave cx4-weave"><p class="mono cx4-wl">Bolted on or woven in?</p><p class="bad"><b>✗ Bolted on</b> '+esc(c.bad)+'</p>'+
 (shown?(draft.trim()&&mode==="one"?'<p class="cx4-yours"><b>Yours</b> '+esc(draft)+'</p>':'')+'<p class="good"><b>✓ Woven in</b> '+esc(c.good)+'</p>':
  '<details class="cx4-try"'+(draft?" open":"")+'><summary><span class="mono">Have a go first</span> Weave it in yourself</summary>'+
  '<label class="sr-only" for="cx4w-'+c.id+'">Your woven sentence about '+esc(c.t)+'</label><textarea id="cx4w-'+c.id+'" class="cx4-ta" data-cx4w="'+c.id+'" rows="3" placeholder="Name a moment or words in the play, then say what this context changes about them.">'+esc(draft)+'</textarea>'+
  '<fieldset class="cx4-ck"><legend class="mono">Did you…</legend><label><input type="checkbox"> state the fact briefly?</label><label><input type="checkbox"> name a moment or words?</label><label><input type="checkbox"> say what it changes?</label></fieldset><p class="cx4-note">Your sentence stays on this device.</p></details>'+
  '<button type="button" class="btn red cx4-reveal" data-cx4show="'+c.id+'">Show the woven version</button>')+'</div>'+
 (CX4DYK[c.id]?'<aside class="cx4-dyk" aria-label="Did you know?"><p class="mono">Did you know?</p><p>'+cx4Hl(CX4DYK[c.id])+'</p></aside>':'')+
 '<details class="xst"'+(S.depth===3?" open":"")+'><summary><span class="mono">Stretch</span> Complicate it</summary><p>'+esc(c.st)+'</p><p class="cx-ask"><span class="mono">Argue</span> '+esc(c.ask)+'</p></details>'+
 '<div class="cx-links"><p class="mono">See it in the play</p><div class="sclinks">'+evs.map(e=>'<button type="button" data-openev="'+e.id+'">'+e.sc+' '+esc(e.title)+'</button>').join("")+'</div>'+
 (xs.length?'<div class="cx-qs">'+xs.map(k=>'<button type="button" class="xlink" data-explode="'+k+'"><span class="mono">'+esc(xSc(k))+'</span>‘'+esc(EXPLODE[k].q.slice(0,58))+(EXPLODE[k].q.length>58?"…":"")+'’</button>').join("")+'</div>':'')+
 (th.length?'<div class="tags">'+th.map(T=>'<button type="button" class="tag" data-trace="theme:'+T.id+'" data-goview="trace">'+esc(T.name)+'</button>').join("")+'</div>':'')+'</div>'+
 '<div class="cx4-conf" role="group" aria-label="Could you use this in an essay?"><p class="mono">Could you use it in an essay?</p>'+CX4K.map(([v,l])=>'<button type="button" class="cx4-cb k'+v+'" data-cx4conf="'+c.id+':'+v+'" aria-pressed="'+(conf===v)+'">'+l+'</button>').join("")+'</div>'+
 '<div class="q-actions cx4-acts"><button type="button" class="small-btn" data-cx4copy="'+c.id+'">Copy the woven sentence</button>'+("speechSynthesis" in window?'<button type="button" class="small-btn" data-cx4say="'+c.id+'" aria-pressed="'+(CX4.speaking===c.id)+'">'+(CX4.speaking===c.id?"Stop":"Listen")+'</button>':'')+'</div>')+
 (mode==="one"?'<nav class="cx4-pager" aria-label="Previous and next card">'+(prev?'<button type="button" class="cx4-pg" data-cx4go="'+prev.id+'" data-cx4focus><span class="mono">← Previous</span><b>'+esc(prev.t)+'</b></button>':'<span></span>')+
  (next?'<button type="button" class="cx4-pg nx" data-cx4go="'+next.id+'" data-cx4focus><span class="mono">Next →</span><b>'+esc(next.t)+'</b></button>':'<button type="button" class="cx4-pg nx" data-cx4sub="practise"><span class="mono">That’s every card</span><b>Test yourself →</b></button>')+'</nav>':'')+
 '</article>'}

/* ---------- index, tools, body ---------- */
function cx4Rail(list){const conf=cx4Conf(),seen=cx4Seen(),all=cx4All();
 return '<nav class="cx4-rail" aria-label="Context cards"><p class="mono cx4-rh">'+(list.length===all.length?all.length+" cards":list.length+" of "+all.length+" cards")+'</p><ol>'+list.map(c=>{const v=conf[c.id]||0,s=seen.has(c.id);
  return '<li><button type="button" class="cx4-ri k'+v+'" data-cx4go="'+c.id+'"'+(CX4.mode==="one"&&c.id===CX4.cur?' aria-current="true"':'')+'>'+G(CX4G[c.id]||"crown")+'<span class="cx4-rt">'+cx4Hl(c.t)+'</span><span class="cx4-rd">'+esc(c.d)+(s?'':' · <i>new</i>')+'</span><span class="sr-only">'+(v?", "+CX4K[v-1][1]:"")+'</span></button></li>'}).join("")+
 '</ol><button type="button" class="small-btn cx4-shuf" data-cx4shuf>Surprise me</button></nav>'}
function cx4BodyHTML(){const list=cx4List();
 if(!list.length)return '<div class="cx4-none"><p>No card matches '+(CX4.q.trim()?'‘'+esc(CX4.q.trim())+'’':'those filters')+'.</p><button type="button" class="btn" data-cx4clear>Clear the filters</button></div>';
 if(CX4.mode==="all")return cx4Rail(list)+'<div class="cxgrid cx4-grid">'+list.map((c,i)=>cx4Card(c,i,list.length,"all")).join("")+'</div>';
 let i=list.findIndex(c=>c.id===CX4.cur);if(i<0){i=0;CX4.cur=list[0].id}cx4MarkSeen(CX4.cur);
 return cx4Rail(list)+'<div class="cx4-stage" id="cx4-stage">'+cx4Card(list[i],i,list.length,"one",list[i-1],list[i+1])+'</div>'}
function cx4ExploreHTML(){
 const ths=[...new Set(CTX.flatMap(c=>c.th||[]))].map(t=>TR.theme.find(x=>x.id===t)).filter(Boolean);
 return '<div class="cx4-tools"><div class="cx4-srch"><label class="sr-only" for="cx4-q">Search the context cards</label><input id="cx4-q" type="search" autocomplete="off" placeholder="Search: witches, 1605, Banquo…" value="'+esc(CX4.q)+'"></div>'+
 '<div class="game-picks" role="group" aria-label="Filter by kind of context">'+cx4Kinds().map(k=>'<button type="button" class="pick" data-cvk="'+k+'" aria-pressed="'+(CV.kind===k)+'">'+(k==="all"?"All kinds":esc(k))+'</button>').join("")+'</div>'+
 '<div class="cx4-row"><label class="cx4-th"><span class="mono">Theme</span><select id="cx4-th"><option value="all">Any theme</option>'+ths.map(T=>'<option value="'+T.id+'"'+(CX4.th===T.id?" selected":"")+'>'+esc(T.name)+'</option>').join("")+'</select></label>'+
 '<div class="seg" role="group" aria-label="Layout"><button type="button" data-cx4mode="one" aria-pressed="'+(CX4.mode==="one")+'">One card</button><button type="button" data-cx4mode="all" aria-pressed="'+(CX4.mode==="all")+'">All cards</button></div>'+
 '<button type="button" class="small-btn" data-cx4print>Print the cards</button></div></div>'+
 '<div class="cx4-body'+(CX4.mode==="all"?" all":"")+'" id="cx4-body">'+cx4BodyHTML()+'</div>'}
function cx4RefreshBody(){const b=$("#cx4-body");if(!b)return;b.className="cx4-body"+(CX4.mode==="all"?" all":"");b.innerHTML=cx4BodyHTML();const p=$("#cx4-prog");if(p)p.innerHTML=cx4ProgHTML()}

/* ---------- timeline ---------- */
function cx4TimelineHTML(){const now=new Date().getFullYear(),L=1000,R=now+14,pc=y=>((y-L)/(R-L)*100).toFixed(2)+"%";
 const strip='<figure class="cx4-strip"><div class="cx4-bar" role="img" aria-label="A line from the year 1000 to today. Macbeth reigns 1040 to 1057; Shakespeare lives 1564 to 1616 and writes the play around 1606; you are reading it in '+now+'.">'+
  '<span class="cx4-span reign" style="left:'+pc(1040)+';width:'+pc(L+17)+'"></span><span class="cx4-span life" style="left:'+pc(1564)+';width:'+pc(L+52)+'"></span><span class="cx4-pin play" style="left:'+pc(1606)+'"></span><span class="cx4-pin now" style="left:'+pc(now)+'"></span>'+
  [1100,1200,1300,1400,1500,1600,1700,1800,1900,2000].map(y=>[y,Math.abs(y-1606)>60&&Math.abs(y-1040)>70&&Math.abs(y-now)>45]).map(([y,lab])=>'<span class="cx4-tick" style="left:'+pc(y)+'">'+(lab?'<i>'+y+'</i>':'')+'</span>').join("")+
  '<span class="cx4-bl lo l" style="left:'+pc(1040)+'">Macbeth reigns<br><b>1040–57</b></span><span class="cx4-bl hi" style="left:'+pc(1564)+'">Shakespeare<br><b>1564–1616</b></span><span class="cx4-bl lo" style="left:'+pc(1606)+'">The play<br><b>c.1606</b></span><span class="cx4-bl hi r" style="left:'+pc(now)+'">You<br><b>'+now+'</b></span></div>'+
  '<figcaption>Shakespeare wrote about 550 years after the real Macbeth died: as far from him as we are from the Wars of the Roses. Everything below was news, or old history, to the first audience.</figcaption></figure>';
 let html='',e=0;const rows=CX4TL.slice().sort((a,b)=>a[1]-b[1]);
 rows.forEach(r=>{while(e<CX4ERA.length&&r[1]>=CX4ERA[e][0]){html+='<li class="cx4-era"><h3>'+esc(CX4ERA[e][1])+'</h3><p>'+esc(CX4ERA[e][2])+'</p></li>';e++}
  const C=r[3]&&cx4C(r[3]),fl=r[4]||"";
  html+='<li class="cx4-ev'+(fl?" "+fl:"")+'"><span class="cx4-y">'+esc(r[0])+'</span><div class="cx4-et"><p>'+esc(r[2])+'</p>'+
   (fl==="here"?'<p class="cx4-here mono">You are here: the play’s first audience</p>':'')+
   (fl==="bolt"?'<button type="button" class="linkish cx4-boltb" data-cx4bolt>Use it in an essay?</button>':'')+
   (C&&cx4All().includes(C)?'<button type="button" class="cx4-chip" data-ctxgo="'+C.id+'">'+G(CX4G[C.id])+'<span>'+esc(C.t)+'</span></button>':'')+'</div></li>'});
 html+='<li class="cx4-ev now"><span class="cx4-y">'+now+'</span><div class="cx4-et"><p>You, reading it. A modern audience brings its own context: what do we notice that 1606 did not?</p></div></li>';
 return '<div class="cx4-tlwrap">'+strip+'<ol class="cx4-tl">'+html+'</ol></div>'}

/* ---------- how to use it ---------- */
function cx4MethodHTML(){const H=CTXHOW,A=AOG.aos.find(a=>a.ao==="AO3");
 return '<section class="cx-how cx4-how"><p class="lab">How to use context · three steps</p><ol class="cx-steps">'+H.steps.map((s,i)=>'<li><span class="cx-n">'+(i+1)+'</span><b>'+esc(s[0])+'</b><p>'+esc(s[1])+'</p><p class="cx-eg">'+esc(s[2])+'</p></li>').join("")+'</ol></section>'+
 '<div class="ko-two cx4-two"><div><p class="lab">Context made analytical</p><ul class="cx-pairs cx4-pairs">'+H.pairs.map((p,i)=>{const id=CX4PAIR[i];return '<li><b>'+esc(p[0])+'</b> → '+esc(p[1])+(id?' <button type="button" class="linkish" data-ctxgo="'+id+'" aria-label="Open the card: '+esc(cx4C(id).t)+'">card</button>':'')+'</li>'}).join("")+'</ul></div>'+
 '<div><p class="lab">Sentence starters</p><ul class="frames cx4-frames">'+H.starters.map(s=>'<li><button type="button" class="cx4-frame" data-cx4frame="'+esc(s)+'" title="Copy this starter">'+esc(s)+'</button></li>').join("")+'</ul><p class="cx4-note">Tap a starter to copy it.</p></div></div>'+
 (A&&A.check?'<section class="cx4-check"><p class="lab">Before you hand it in</p><ul>'+A.check.map(s=>'<li><label><input type="checkbox"> '+esc(s)+'</label></li>').join("")+'</ul></section>':'')+
 '<section class="cx4-fce"><p class="lab">See it built · Fact, choice, effect</p>'+cx4FceHTML()+'</section>'}
function cx4FceHTML(){const c=cx4C(CX4.fce||"james")||CTX[0];
 return '<div class="cx4-fce-in"><div class="game-picks" role="group" aria-label="Choose a context">'+cx4All().map(x=>'<button type="button" class="pick" data-cx4fce="'+x.id+'" aria-pressed="'+(x.id===c.id)+'">'+esc(x.t)+'</button>').join("")+'</div>'+
 '<div class="cx4-ladder"><div class="cx4-rung lo"><p class="mono">✗ Bolted on</p><p>'+esc(c.bad)+'</p><p class="cx4-why">A fact on its own. No moment from the play; nothing changes.</p></div><div class="cx4-arrow" aria-hidden="true">→</div><div class="cx4-rung hi"><p class="mono">✓ Woven in</p><p>'+esc(c.good)+'</p><p class="cx4-why">The fact explains a moment, and says what it changes.</p></div></div></div>'}

/* ---------- practise ---------- */
function cx4MatchNew(){const all=cx4All(),pool=[];all.forEach(c=>c.qs.forEach(k=>{if(EXPLODE[k]&&!pool.some(p=>p[0]===k))pool.push([k,c.id])}));
 CX4.match={qs:shuffle(pool).slice(0,8).map(([k,id])=>{const own=all.filter(c=>c.qs.includes(k)).map(c=>c.id);return {k,id,own,opts:shuffle([id,...shuffle(all.filter(c=>!own.includes(c.id))).slice(0,2).map(c=>c.id)])}}),i:0,picked:null,score:0}}
function cx4Done(name,score,n,g,msg){cx4SetBest(g,score);return '<div class="qz-card"><p class="qz-kind">'+name+' · done</p><p class="qz-big">'+score+'<small>/'+n+'</small></p><p class="be-sub">'+msg+'</p><div class="q-actions"><button type="button" class="btn red" data-cx4again="'+g+'">Again</button></div></div>'}
function cx4MatchHTML(){if(!CX4.match)cx4MatchNew();const M=CX4.match,n=M.qs.length;
 if(M.i>=n)return cx4Done("Match the moment",M.score,n,"match",M.score===n?"Every one. You know which context goes with which moment.":"Open the cards you missed: the ‘So what?’ box is the link between the fact and the line.");
 const Q=M.qs[M.i],X=EXPLODE[Q.k],p=M.picked,C=cx4C(Q.id),ok=p!=null&&Q.own.includes(p);
 return '<div class="qz-card"><p class="qz-kind">Match the moment · '+(M.i+1)+' of '+n+' · '+M.score+' right</p><blockquote class="cx4-q">‘'+verse(X.q)+'’</blockquote><p class="mono cx4-qsrc">'+esc(X.s)+'</p><p class="qz-ask">Which context sharpens this moment most?</p><div class="qz-opts">'+
 Q.opts.map((id,i)=>{const O=cx4C(id);let cl="qz-opt";if(p!=null){if(Q.own.includes(id))cl+=" right";else if(id===p)cl+=" wrong"}return '<button type="button" class="'+cl+'" data-cx4m="'+id+'"'+(p!=null?" disabled":"")+'><span class="ltr">'+"ABC"[i]+'</span><span><b>'+esc(O.t)+'</b><br><small>'+esc(O.one)+'</small></span></button>'}).join("")+'</div>'+
 (p!=null?'<div class="qz-fb '+(ok?"good":"bad")+'" role="status"><p class="mono">'+(ok?"Yes":"Better: "+esc(C.t))+'</p><p>'+esc(cx4First(C.why))+'</p><div class="q-actions"><button type="button" class="btn red" data-cx4m="next">Next →</button><button type="button" class="btn" data-ctxgo="'+C.id+'">Open the card</button></div></div>':'')+'</div>'}
function cx4MythNew(){const y9=isY9();CX4.myth={qs:shuffle(CX4MYTH.filter(m=>!y9||m[4])).slice(0,10),i:0,picked:null,score:0}}
function cx4MythHTML(){if(!CX4.myth)cx4MythNew();const M=CX4.myth,n=M.qs.length;
 if(M.i>=n)return cx4Done("True or myth?",M.score,n,"myth",M.score===n?"Not one myth got past you.":M.score>=n-3?"Strong. Read the explanations for the ones that caught you.":"Myths about 1606 are everywhere. Open the cards and try again.");
 const Q=M.qs[M.i],p=M.picked,ok=p!=null&&p===Q[1];
 return '<div class="qz-card"><p class="qz-kind">True or myth? · '+(M.i+1)+' of '+n+' · '+M.score+' right</p><p class="qz-ask cx4-st">'+esc(Q[0])+'</p><div class="qz-opts cx4-tm">'+[[1,"True"],[0,"Myth"]].map(([v,l])=>{let cl="qz-opt";if(p!=null){if(v===Q[1])cl+=" right";else if(v===p)cl+=" wrong"}return '<button type="button" class="'+cl+'" data-cx4t="'+v+'"'+(p!=null?" disabled":"")+'><span class="ltr">'+(v?"T":"M")+'</span><span>'+l+'</span></button>'}).join("")+'</div>'+
 (p!=null?'<div class="qz-fb '+(ok?"good":"bad")+'" role="status"><p class="mono">'+(Q[1]?"True":"Myth")+(ok?" · well spotted":"")+'</p><p>'+esc(Q[2])+'</p><div class="q-actions"><button type="button" class="btn red" data-cx4t="next">Next →</button><button type="button" class="btn" data-ctxgo="'+Q[3]+'">Open the card</button></div></div>':'')+'</div>'}
function cx4PractiseHTML(){const b=cx4Best(),G3=[["weave","Bolted or woven?","Pick the sentence that uses context to explain the play.",CTXHOW.game.length],["match","Match the moment","Which context sharpens this quotation?",8],["myth","True or myth?","Quick-fire facts about 1606, and the myths about it.",Math.min(10,CX4MYTH.filter(m=>!isY9()||m[4]).length)]];
 return '<div class="cx4-games" role="group" aria-label="Choose a game">'+G3.map(g=>'<button type="button" class="cx4-gm" data-cx4game="'+g[0]+'" aria-pressed="'+(CX4.game===g[0])+'"><b>'+g[1]+'</b><span>'+g[2]+'</span><span class="mono">'+(b[g[0]]!=null?"Best "+b[g[0]]+"/"+g[3]:"Not played yet")+'</span></button>').join("")+'</div>'+
 (CX4.game==="weave"?'<section class="cx-game" id="cx-game" aria-live="polite">'+ctxGameHTML()+'</section>':'<section class="cx-game" id="cx4-game" aria-live="polite">'+(CX4.game==="match"?cx4MatchHTML():cx4MythHTML())+'</section>')}

/* ---------- the view ---------- */
function cx4ProgHTML(){const all=cx4All(),conf=cx4Conf(),seen=cx4Seen(),got=all.filter(c=>conf[c.id]===3).length,sn=all.filter(c=>seen.has(c.id)).length;
 return '<div class="cx4-meter" role="group" aria-label="Your cards: '+sn+' of '+all.length+' explored, '+got+' marked got it">'+all.map(c=>{const v=conf[c.id]||0;return '<button type="button" class="cx4-dot k'+v+(seen.has(c.id)?" seen":"")+'" data-cx4go="'+c.id+'" title="'+esc(c.t)+(v?" · "+CX4K[v-1][1]:"")+'"><span class="sr-only">'+esc(c.t)+(v?", "+CX4K[v-1][1]:"")+'</span></button>'}).join("")+'</div><p class="mono">'+sn+' of '+all.length+' explored · '+got+' got it</p>'}
const CX4SUBS=[["explore","Cards","letter"],["timeline","Timeline","sunrise"],["creatures","Creatures","owl"],["readers","Readers","scale"],["method","How to use it","quill"],["practise","Practise","swords"]];
function renderContext(){const y9=isY9();cx4Hush();
 const sub=CX4.sub,n=cx4All().length,meta={explore:n+" cards",timeline:"1040 to now",method:"Three steps",practise:"Three games",creatures:"Sixteen woodcuts",readers:"Four arguments"};
 const panel=sub==="creatures"?bsHTML():sub==="readers"?cx4Fr9(vrHTML(),"These arguments go right to the last scene.","ctxr"):sub==="timeline"?cx4TimelineHTML():sub==="method"?cx4Fr9(cx4MethodHTML(),"The examples here are drawn from the whole play.","ctxm"):sub==="practise"?cx4Fr9(cx4PractiseHTML(),"These games use moments from the whole play.","ctxp"):cx4ExploreHTML();
 $("#context-body").innerHTML='<div class="arc-top cx4-top"><div><p class="lab">AO3 · '+(y9?"Year 9":"15% of GCSE Literature · 6 marks on Macbeth")+'</p><h2>The world of 1606.</h2><p>'+(y9?"Life in 1606: kings, God, witches, men and women. Use it to explain the play, and to answer our enquiry question.":"Each card has a fact, what it changes in the play, and a sentence that uses it.")+'</p></div>'+
 '<div class="cx4-prog"><div id="cx4-prog">'+cx4ProgHTML()+'</div>'+aoChip("AO3","AO3 in the AO guide →")+'</div></div>'+
 '<div class="cx4-nav" role="tablist" aria-label="Context sections">'+CX4SUBS.map(s=>'<button type="button" role="tab" class="cx4-tab" id="cx4t-'+s[0]+'" aria-controls="cx4p" aria-selected="'+(sub===s[0])+'" tabindex="'+(sub===s[0]?0:-1)+'" data-cx4sub="'+s[0]+'">'+G(s[2])+'<span><b>'+s[1]+'</b><span class="mono">'+meta[s[0]]+'</span></span></button>').join("")+'</div>'+
 '<div class="cx4-panel" id="cx4p" role="tabpanel" aria-labelledby="cx4t-'+sub+'" tabindex="-1">'+panel+'</div>'}
function cx4SetSub(s,focusTab){if(!CX4SUBS.some(x=>x[0]===s))return;CX4.sub=s;lsSet("lf4-cxsub",s);if(S.view!=="context")setView("context");else renderContext();
 try{history.replaceState(null,"","#context"+(s==="explore"?"":"-"+s))}catch(e){}
 if(focusTab){const t=$("#cx4t-"+s);if(t)t.focus()}
 const nav=document.querySelector(".cx4-nav");if(nav){const r=nav.getBoundingClientRect(),bh=cx4BarH();if(r.top<bh||r.top>innerHeight*.6)window.scrollTo({top:r.top+scrollY-bh-10,behavior:calm()?"auto":"smooth"})}}
function cx4Go(id,focus){const C=cx4C(id);if(!C)return;CX4.cur=id;lsSet("lf4-cxcur",id);
 try{history.replaceState(null,"","#context-"+id)}catch(e){}
 if(CX4.sub!=="explore"||S.view!=="context"){CX4.sub="explore";lsSet("lf4-cxsub","explore");if(S.view!=="context")setView("context",true);else renderContext()}
 if(!cx4List().some(c=>c.id===id)){CV.kind="all";CX4.th="all";CX4.q="";renderContext()}
 cx4Hush();if(CX4.mode==="one")cx4RefreshBody();
 const card=$("#cx-"+id);if(!card)return;const bh=cx4BarH(),r=card.getBoundingClientRect();
 if(CX4.mode==="all"||r.top<bh||r.top>innerHeight*.55)window.scrollTo({top:r.top+scrollY-bh-14,behavior:calm()?"auto":"smooth"});
 if(focus)try{card.focus({preventScroll:true})}catch(e){}
 if(CX4.mode==="all"){card.classList.remove("hit");void card.offsetWidth;card.classList.add("hit")}
 announce("Context card: "+C.t)}
function cx4Step(d){const L=cx4List(),i=L.findIndex(c=>c.id===CX4.cur);if(!L.length)return;const j=Math.max(0,Math.min(L.length-1,(i<0?0:i)+d));if(j!==i)cx4Go(L[j].id,true)}
function goCtx(id){closeAllDlg();if(!cx4C(id))return;cx4Go(id,true)}
function cx4Hush(){if(CX4.speaking){try{speechSynthesis.cancel()}catch(e){}CX4.speaking=null}}
function cx4Say(id,btn){if(CX4.speaking===id){cx4Hush();if(btn){btn.textContent="Listen";btn.setAttribute("aria-pressed","false")}return}cx4Hush();const C=cx4C(id);
 try{const u=new SpeechSynthesisUtterance(C.t+". "+C.one+" So what? "+C.why+" Woven in: "+C.good);const v=pickVoice();if(v)u.voice=v;u.rate=.95;u.onend=()=>{if(CX4.speaking===id){CX4.speaking=null;const b=document.querySelector('[data-cx4say="'+id+'"]');if(b){b.textContent="Listen";b.setAttribute("aria-pressed","false")}}};CX4.speaking=id;speechSynthesis.speak(u);if(btn){btn.textContent="Stop";btn.setAttribute("aria-pressed","true")}}catch(e){}}
function cx4Copy(text,btn,done){const ok=()=>{if(!btn)return;const o=btn.dataset.lab||btn.textContent;btn.dataset.lab=o;btn.textContent=done||"Copied";setTimeout(()=>{btn.textContent=o},1600)};
 try{navigator.clipboard.writeText(text).then(ok,()=>fb())}catch(e){fb()}
 function fb(){const t=document.createElement("textarea");t.value=text;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();try{document.execCommand("copy");ok()}catch(e){}t.remove()}}
function cx4Print(){const was=CX4.mode;CX4.mode="all";CX4.sub="explore";renderContext();document.querySelectorAll("#context-body details").forEach(d=>d.open=true);document.documentElement.classList.add("print-cx");
 const back=()=>{document.documentElement.classList.remove("print-cx");CX4.mode=was;renderContext();window.removeEventListener("afterprint",back)};window.addEventListener("afterprint",back);setTimeout(()=>window.print(),60)}
function cx4Wiggle(el){if(calm()||!el)return;el.classList.remove("wig");void el.offsetWidth;el.classList.add("wig")}

/* ---------- secrets ---------- */
EGGS.push(
 ["angel","The angel","Where the good king heals by touch, / tap the coin that’s worth so much.","4.3"],
 ["bolt","Bolted on","On the timeline one fact is bare: / true, but bolted on. Find it there."],
 ["gunpowder","Remember, remember","Type the word the bonfires keep, / twice, and watch the powder leap."],
 ["tapestry","The tapestry","Mark every card ‘Got it’, true and fair, / and see the tapestry woven there."]
);
function cx4Sparks(){if(calm())return;const fx=$("#fx");if(!fx)return;for(let k=0;k<26;k++){const d=document.createElement("i");d.className="spark4";d.setAttribute("aria-hidden","true");d.style.left=(6+Math.random()*88)+"vw";d.style.setProperty("--dx",((Math.random()-.5)*180).toFixed(0)+"px");d.style.setProperty("--h",(-(38+Math.random()*48)).toFixed(0)+"vh");d.style.animationDelay=(Math.random()*.8).toFixed(2)+"s";d.style.background=["var(--gilt)","var(--blood)","#E8A33A"][k%3];fx.appendChild(d);setTimeout(()=>d.remove(),3600)}}
let buf4="";document.addEventListener("keydown",ev=>{if(ev.key.length!==1||ev.metaKey||ev.ctrlKey||ev.altKey)return;buf4=(buf4+ev.key.toLowerCase()).slice(-30);if(buf4.replace(/[^a-z]/g,"").endsWith("rememberremember")){buf4="";cx4Sparks();
 egg("gunpowder","barrel","Remember, remember","<blockquote>Faith, here’s an equivocator … who committed treason enough for God’s sake, yet could not equivocate to heaven.</blockquote><p>The Porter, 2.3. Months after the Gunpowder Plot, the joke had a likely target: Henry Garnet, executed in May 1606. An Act of the same year made 5 November a day of thanksgiving, and the bonfires never went out.</p>")}});
function cx4CheckTapestry(){const c=cx4Conf(),all=cx4All();if(all.every(x=>c[x.id]===3)&&!eggsFound().has("tapestry"))setTimeout(()=>egg("tapestry","loom","The tapestry","<p>Every context card marked <b>Got it</b>. Fact, choice, effect: the threads of 1606 are woven into the play. The best test now is to teach one card to someone else without looking.</p>"),500)}

/* ---------- events ---------- */
document.addEventListener("click",ev=>{const t=ev.target;let el;if(!t.closest)return;
 if((el=t.closest("[data-cx4sub]"))){ev.stopImmediatePropagation();const eg=el.closest(".egg");if(eg)eg.hidden=true;cx4SetSub(el.dataset.cx4sub,el.classList.contains("cx4-tab"));return}
 if((el=t.closest("[data-cx4go]"))){ev.stopImmediatePropagation();cx4Go(el.dataset.cx4go,el.hasAttribute("data-cx4focus")||el.classList.contains("cx4-ri"));return}
 if((el=t.closest("[data-cx4mode]"))){ev.stopImmediatePropagation();CX4.mode=el.dataset.cx4mode;lsSet("lf4-cxmode",CX4.mode);document.querySelectorAll("[data-cx4mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cx4mode===CX4.mode));cx4Hush();cx4RefreshBody();return}
 if((el=t.closest("[data-cx4shuf]"))){ev.stopImmediatePropagation();const L=cx4List().filter(c=>c.id!==CX4.cur);if(!L.length)return;if(CX4.mode!=="one"){CX4.mode="one";lsSet("lf4-cxmode","one");document.querySelectorAll("[data-cx4mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cx4mode==="one"))}
  const seen=cx4Seen(),fresh=L.filter(c=>!seen.has(c.id)),P=fresh.length?fresh:L;cx4Go(P[rnd(P.length)].id,true);return}
 if((el=t.closest("[data-cx4clear]"))){ev.stopImmediatePropagation();CV.kind="all";CX4.th="all";CX4.q="";renderContext();const q=$("#cx4-q");if(q)q.focus();return}
 if((el=t.closest("[data-cx4show]"))){ev.stopImmediatePropagation();const id=el.dataset.cx4show;CX4.shown.add(id);const w=el.closest(".cx4-weave"),C=cx4C(id),d=lsGet("lf4-cxw-"+id)||"";
  if(w){w.innerHTML='<p class="mono cx4-wl">Bolted on or woven in?</p><p class="bad"><b>✗ Bolted on</b> '+esc(C.bad)+'</p>'+(d.trim()?'<p class="cx4-yours"><b>Yours</b> '+esc(d)+'</p>':'')+'<p class="good cx4-new" tabindex="-1"><b>✓ Woven in</b> '+esc(C.good)+'</p>'+(d.trim()?'<p class="cx4-note">Compare: does yours name a moment, and say what the context changes?</p>':'');const g=w.querySelector(".good");if(g)try{g.focus({preventScroll:true})}catch(e){}}return}
 if((el=t.closest("[data-cx4conf]"))){ev.stopImmediatePropagation();const [id,v]=el.dataset.cx4conf.split(":"),c=cx4Conf();c[id]=c[id]===+v?0:+v;if(!c[id])delete c[id];lsSet("lf4-cxconf",JSON.stringify(c));
  el.parentElement.querySelectorAll("[data-cx4conf]").forEach(b=>b.setAttribute("aria-pressed",b===el&&!!c[id]));
  document.querySelectorAll('.cx4-ri[data-cx4go="'+id+'"]').forEach(b=>{b.className="cx4-ri k"+(c[id]||0)});const p=$("#cx4-prog");if(p)p.innerHTML=cx4ProgHTML();
  if(c[id]===3){cx4Wiggle(el);cx4CheckTapestry()}announce(cx4C(id).t+": "+(c[id]?CX4K[c[id]-1][1]:"not rated"));return}
 if((el=t.closest("[data-cx4copy]"))){ev.stopImmediatePropagation();cx4Copy(cx4C(el.dataset.cx4copy).good,el);return}
 if((el=t.closest("[data-cx4frame]"))){ev.stopImmediatePropagation();cx4Copy(el.dataset.cx4frame,el,"Copied ✓");return}
 if((el=t.closest("[data-cx4say]"))){ev.stopImmediatePropagation();cx4Say(el.dataset.cx4say,el);return}
 if((el=t.closest("[data-cx4print]"))){ev.stopImmediatePropagation();cx4Print();return}
 if((el=t.closest("[data-cx4fce]"))){ev.stopImmediatePropagation();CX4.fce=el.dataset.cx4fce;const s=document.querySelector(".cx4-fce");if(s)s.innerHTML='<p class="lab">See it built · Fact, choice, effect</p>'+cx4FceHTML();return}
 if((el=t.closest("[data-cx4g]"))){ev.stopImmediatePropagation();cx4Wiggle(el);if(el.dataset.cx4g==="rule")egg("angel","angel","The angel","<blockquote>A most miraculous work in this good king</blockquote><p>Malcolm, 4.3, on Edward the Confessor. Monarchs ‘touched’ people with scrofula, the King’s Evil, and hung a gold coin called an angel round each sufferer’s neck. James I is said to have doubted the ceremony, but he kept it up. Edward heals his people; Macbeth makes his country sick.</p>");return}
 if((el=t.closest("[data-cx4bolt]"))){ev.stopImmediatePropagation();const li=el.closest(".cx4-ev");if(li)li.classList.add("unbolted");egg("bolt","door","Bolted on","<p>‘Shakespeare was born in 1564.’ True, and no use at all in an essay on <i>Macbeth</i>: it explains nothing in the play. Context earns marks only when it changes how we read a moment. Ask of every fact: <i>so what?</i></p>");return}
 if((el=t.closest("[data-cx4game]"))){ev.stopImmediatePropagation();CX4.game=el.dataset.cx4game;lsSet("lf4-cxgame",CX4.game);const p=$("#cx4p");if(p)p.innerHTML=cx4PractiseHTML();return}
 if((el=t.closest("[data-cx4again]"))){ev.stopImmediatePropagation();const g=el.dataset.cx4again;if(g==="match")CX4.match=null;else CX4.myth=null;const p=$("#cx4p");if(p)p.innerHTML=cx4PractiseHTML();return}
 if((el=t.closest("[data-cx4m]"))){ev.stopImmediatePropagation();const M=CX4.match,v=el.dataset.cx4m;if(v==="next"){M.i++;M.picked=null}else if(M.picked==null){M.picked=v;if(M.qs[M.i].own.includes(v))M.score++}$("#cx4-game").innerHTML=cx4MatchHTML();const f=document.querySelector("#cx4-game .qz-fb .btn,#cx4-game .qz-opt");if(f)try{f.focus({preventScroll:true})}catch(e){}return}
 if((el=t.closest("[data-cx4t]"))){ev.stopImmediatePropagation();const M=CX4.myth,v=el.dataset.cx4t;if(v==="next"){M.i++;M.picked=null}else if(M.picked==null){M.picked=+v;if(+v===M.qs[M.i][1])M.score++}$("#cx4-game").innerHTML=cx4MythHTML();const f=document.querySelector("#cx4-game .qz-fb .btn,#cx4-game .qz-opt");if(f)try{f.focus({preventScroll:true})}catch(e){}return}
},true);
document.addEventListener("input",ev=>{const el=ev.target;
 if(el.id==="cx4-q"){CX4.q=el.value;cx4RefreshBody()}
 if(el.dataset&&el.dataset.cx4w)lsSet("lf4-cxw-"+el.dataset.cx4w,el.value)});
document.addEventListener("change",ev=>{const el=ev.target;if(el.id==="cx4-th"){CX4.th=el.value;cx4RefreshBody()}});
document.addEventListener("keydown",ev=>{if(S.view!=="context"||ev.metaKey||ev.ctrlKey||ev.altKey)return;const t=ev.target;
 if(t.closest&&t.closest(".cx4-nav")&&["ArrowRight","ArrowLeft","Home","End"].includes(ev.key)){const ids=CX4SUBS.map(s=>s[0]);let i=ids.indexOf(CX4.sub);i=ev.key==="Home"?0:ev.key==="End"?ids.length-1:(i+(ev.key==="ArrowRight"?1:-1)+ids.length)%ids.length;ev.preventDefault();ev.stopPropagation();cx4SetSub(ids[i],true);return}
 if((t.closest&&t.closest("input,textarea,select"))||document.querySelector("dialog[open]")||($("#tour")&&!$("#tour").hidden))return;
 if(CX4.sub==="explore"&&CX4.mode==="one"&&(ev.key==="ArrowRight"||ev.key==="ArrowLeft")){ev.preventDefault();cx4Step(ev.key==="ArrowRight"?1:-1)}});

/* ---------- help and the how-to ---------- */

/* ---------- small things, everywhere ---------- */
/* the masthead's height, for sticky things and jump targets */
function syncBarH(){const h=cx4BarH(),st=document.documentElement.style;st.setProperty("--bar-pin",(h?headPin($(".bar")):0)+"px");st.setProperty("--barh",(h||46)+"px")}
/* the observer reports the bar's first size itself, so startup forces no extra layout */
try{new ResizeObserver(syncBarH).observe($(".bar"))}catch(e){syncBarH();window.addEventListener("resize",syncBarH)}
/* back to the top */
document.body.insertAdjacentHTML("beforeend",'<button type="button" class="totop" id="totop" hidden aria-label="Back to the top">'+G("crownDotted")+'<span class="mono">Top</span></button>');
{let tk=0;const tt=$("#totop");const sync=()=>{tk=0;const show=scrollY>innerHeight*1.4;if(tt.hidden===show)tt.hidden=!show;const mn=$("#mnav");tt.classList.toggle("lift",!!(mn&&!mn.hidden))};
 window.addEventListener("scroll",()=>{if(!tk){tk=1;requestAnimationFrame(sync)}},{passive:true});
 tt.addEventListener("click",()=>{window.scrollTo({top:0,behavior:calm()?"auto":"smooth"});const m=$("#main");if(m)try{m.focus({preventScroll:true})}catch(e){}})}

