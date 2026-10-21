/* ================= WEIGH THE EVIDENCE (Quotes: evidence against, and best evidence of three) ================= */
/* Under the Quotation bank (Quotes view, bank mode) a "Weigh the evidence" block with two short tasks:
   - Find evidence against: an over-confident claim and three lines; pupils pick the one that goes against it (or "Just show me"),
     then see a note on every line (labelled as a reading) and a fairer claim, with an optional box to rewrite the claim, and Copy.
   - Best evidence of three: a claim and three lines; pupils choose the strongest, may say why in one sentence (Copy),
     then see a suggested ranking with reasons (a reading: other orders can be argued).
   renderQuotes is wrapped (not edited) and the block is appended to #quotes-body in bank mode only. In First reading only items
   whose lines are all in scenes already reached are offered. Nothing is stored: state lives in ev12S() for this visit only.
   Own clicks: data-ev12="pick|show|next|copy|rank" (+ data-ev12-t="a|b", data-ev12-i); boxes: data-ev12-in="a|b".
   Every quotation must be an exact quotation of its scene (tools/check.mjs checks EV12A and EV12B). */
/* EV12A item: {c: claim, l: [[quotation, scene, against (1) or not (0), note]], f: a fairer claim} */
const EV12A=[
 {c:"Macbeth is a loyal hero with no dark thoughts at the start of the play.",
  l:[["For brave Macbeth (well he deserves that name)","1.2",0,"Praise from the battlefield: this supports the claim, as far as it goes."],
   ["why do I yield to that suggestion / Whose horrid image doth unfix my hair","1.3",1,"Minutes after the prophecy, Macbeth already pictures something ‘horrid’. The dark thought is his own, and it comes quickly."],
   ["O valiant cousin, worthy gentleman.","1.2",0,"The King’s praise supports the claim, though it tells us what Duncan sees, not what Macbeth thinks."]],
  f:"Macbeth is praised as a loyal hero, but his own words show dark thoughts as soon as the witches speak."},
 {c:"Lady Macbeth feels nothing about the murder of Duncan.",
  l:[["Leave all the rest to me.","1.5",0,"Brisk and in control: this fits the claim, before the murder happens."],
   ["A little water clears us of this deed.","2.2",0,"She sounds untroubled here, so this seems to support the claim, though it may be a show put on for Macbeth."],
   ["Had he not resembled / My father as he slept, I had done’t.","2.2",1,"She could not kill Duncan herself because he looked like her father. Something in her did feel, and stopped her hand."]],
  f:"Lady Macbeth acts as if she feels nothing, but a moment of feeling stopped her killing Duncan herself."},
 {c:"Banquo never gives the witches’ promises a second thought.",
  l:[["The instruments of darkness tell us truths","1.3",0,"He warns Macbeth that the witches may trick them, which supports the claim at first."],
   ["May they not be my oracles as well / And set me up in hope?","3.1",1,"Alone, he wonders whether the prophecy for his sons will come true too. He is thinking about it, and hoping."],
   ["In the great hand of God I stand","2.3",0,"He puts his trust in God in public, which fits the claim, though he says nothing here of what he suspects."]],
  f:"Banquo distrusts the witches out loud, but in private he hopes their promise to him will come true."},
 {c:"By the end of the play Macbeth feels nothing at all.",
  l:[["I have almost forgot the taste of fears.","5.5",0,"He says himself that fear no longer touches him: this supports the claim."],
   ["She should have died hereafter","5.5",0,"His flat reply to his wife’s death can be read as numbness, which supports the claim."],
   ["As honour, love, obedience, troops of friends, / I must not look to have","5.3",1,"He lists what he has lost, and the list hurts: he still feels the lack of love and friends."]],
  f:"Macbeth has grown numb to fear, but he still feels what he has lost."}];
/* EV12B item: {c: claim, l: [[quotation, scene]], r: the suggested order (indexes into l), w: a reason for each line, in l's order} */
const EV12B=[
 {c:"Lady Macbeth rejects what her time expected of women, to make herself capable of murder.",
  l:[["look like the innocent flower, / But be the serpent under’t.","1.5"],["Come you spirits / That tend on mortal thoughts, unsex me here","1.5"],["Come to my woman’s breasts, / And take my milk for gall","1.5"]],
  r:[1,2,0],
  w:["About hiding a plan behind a welcome, not about being a woman. Good for deception, weak for this claim.",
   "‘Unsex me’ asks in two words to be rid of her sex so she can be cruel: it matches the whole claim.",
   "Milk, a sign of a mother’s care, is to be turned to poison. Strong, but it makes the same point more slowly."]},
 {c:"Macbeth knows that killing Duncan is wrong.",
  l:[["I have no spur / To prick the sides of my intent, but only / Vaulting ambition","1.7"],["We will proceed no further in this business","1.7"],["He’s here in double trust","1.7"]],
  r:[2,1,0],
  w:["He admits his only reason is ambition, which suggests he knows it is not a good one. Useful, but it is about his motive.",
   "He decides to stop, but the reasons he goes on to give are about his reputation, not right and wrong.",
   "He sets out why the murder is wrong (kinsman, subject, host): his own moral case against it."]},
 {c:"Guilt breaks Lady Macbeth’s mind.",
  l:[["A little water clears us of this deed.","2.2"],["What’s done, cannot be undone.","5.1"],["Out, damned spot: out, I say.","5.1"]],
  r:[2,1,0],
  w:["Before the guilt shows: useful only as a contrast with Act 5, so it cannot prove the claim on its own.",
   "Regret in her sleep, and an echo of earlier words. It shows guilt, but not so clearly a broken mind.",
   "She scrubs at blood that is not there, in her sleep: guilt she cannot wash away has taken over her mind."]},
 {c:"Macbeth has become a tyrant who rules Scotland through fear.",
  l:[["Of this dead butcher, and his fiend-like queen","5.9"],["Each new morn / New widows howl, new orphans cry","4.3"],["Those he commands move only in command, / Nothing in love.","5.2"]],
  r:[2,1,0],
  w:["A label from his enemy, after his death. It shows how the winners judge him, not how he ruled.",
   "Shows what his rule does to ordinary people every day, though it is Macduff’s account, not ours.",
   "Says exactly how he rules: men obey because they must, not out of love. Closest to ‘through fear’."]}];
function ev12S(){return ev12S.s||(ev12S.s={a:{i:0,pick:null,shown:false,txt:""},b:{i:0,pick:null,shown:false,txt:""}})}
/* the items on offer: all of them, or in First reading only those whose lines are all in scenes reached */
function ev12List(t){const L=t==="a"?EV12A:EV12B;let on=false,at=0;try{on=frOn();at=frAt()}catch(e){}
 return L.map((x,i)=>i).filter(i=>!on||L[i].l.every(q=>SCI[q[1]]!=null&&SCI[q[1]]<=at))}
function ev12Item(t){const ix=ev12List(t),s=ev12S()[t];if(!ix.length)return null;if(!ix.includes(s.i)){s.i=ix[0];s.pick=null;s.shown=false}return{d:(t==="a"?EV12A:EV12B)[s.i],n:ix.indexOf(s.i)+1,of:ix.length}}
const ev12Q=(q,sc)=>'<q class="ev12-qt">'+esc(q)+'</q><span class="ev12-sc">'+esc(sc)+'</span>';
function ev12A(){const it=ev12Item("a");if(!it)return"";const d=it.d,s=ev12S().a,done=s.shown||s.pick!=null;
 const right=d.l.findIndex(x=>x[2]);
 let h='<div class="ev12-task" data-ev12-box="a"><h5 class="ev12-h" id="ev12-ha">Find evidence against</h5>'+
  '<p class="ev12-claim"><span class="ev12-tag">An over-confident claim</span>'+esc(d.c)+'</p>';
 if(!done){h+='<p class="ev12-try" id="ev12-tra">Try first: which line goes against this claim, or makes it more complicated?</p><ul class="ev12-opts" aria-labelledby="ev12-tra">'+
   d.l.map((x,i)=>'<li><button type="button" class="ev12-opt" data-ev12="pick" data-ev12-t="a" data-ev12-i="'+i+'">'+ev12Q(x[0],x[1])+'</button></li>').join("")+'</ul>'+
   '<div class="ev12-row"><button type="button" class="btn" data-ev12="show" data-ev12-t="a">Just show me</button></div>'}
 else{h+=(s.pick!=null&&!s.shown?'<p class="ev12-fb'+(s.pick===right?' ok':'')+'">'+(s.pick===right?'Yes: that line goes against the claim.':'Not quite: the line that goes against the claim is marked below.')+'</p>':'')+
   '<p class="ev12-lab">A reading of each line</p><ul class="ev12-notes">'+d.l.map((x,i)=>'<li class="'+(x[2]?'ev12-against':'')+'"><span class="ev12-k">'+(x[2]?'Goes against the claim':'Fits the claim')+(i===s.pick&&!s.shown?' · your choice':'')+'</span>'+ev12Q(x[0],x[1])+'<span class="ev12-why">'+esc(x[3])+'</span></li>').join("")+'</ul>'+
   '<p class="ev12-fair"><span class="ev12-tag">A fairer claim (one way to put it)</span>'+esc(d.f)+'</p>'+
   '<label class="ev12-try" for="ev12-ina">Now rewrite the claim in your own words so that it fits all three lines.</label>'+
   '<textarea id="ev12-ina" data-ev12-in="a" rows="2" placeholder="At first … , but …">'+esc(s.txt)+'</textarea>'+
   '<div class="ev12-row"><button type="button" class="btn" data-ev12="copy" data-ev12-t="a">Copy</button>'+(it.of>1?'<button type="button" class="btn" data-ev12="next" data-ev12-t="a">Another claim</button>':'')+'<span class="ev12-note">Optional. Nothing is saved or marked.</span></div>'}
 return h+'<p class="ev12-count">Claim '+it.n+' of '+it.of+'</p></div>'}
function ev12B(){const it=ev12Item("b");if(!it)return"";const d=it.d,s=ev12S().b,best=d.r[0];
 let h='<div class="ev12-task" data-ev12-box="b"><h5 class="ev12-h" id="ev12-hb">Best evidence of three</h5>'+
  '<p class="ev12-claim"><span class="ev12-tag">The claim</span>'+esc(d.c)+'</p>';
 if(!s.shown){h+='<p class="ev12-try" id="ev12-trb">Try first: which line is the strongest evidence for this claim?</p><ul class="ev12-opts" aria-labelledby="ev12-trb">'+
   d.l.map((x,i)=>'<li><button type="button" class="ev12-opt" data-ev12="pick" data-ev12-t="b" data-ev12-i="'+i+'" aria-pressed="'+(s.pick===i)+'">'+ev12Q(x[0],x[1])+'</button></li>').join("")+'</ul>'+
   (s.pick!=null?'<label class="ev12-try" for="ev12-inb">Why is it the strongest? Say it in one sentence.</label>'+
    '<textarea id="ev12-inb" data-ev12-in="b" rows="2" placeholder="This line is the strongest because …">'+esc(s.txt)+'</textarea>'+
    '<div class="ev12-row"><button type="button" class="btn" data-ev12="copy" data-ev12-t="b">Copy</button><button type="button" class="btn" data-ev12="rank" data-ev12-t="b">Show the suggested ranking</button><span class="ev12-note">Optional. Nothing is saved or marked.</span></div>'
    :'<div class="ev12-row"><button type="button" class="btn" data-ev12="rank" data-ev12-t="b">Just show me</button></div>')}
 else{h+=(s.pick!=null?'<p class="ev12-fb'+(s.pick===best?' ok':'')+'">'+(s.pick===best?'You chose the line most readers would put first.':'You chose a different line: see where it comes below, and whether your reason still convinces you.')+'</p>':'')+
   '<p class="ev12-lab">A suggested ranking (a reading: other orders can be argued)</p><ol class="ev12-notes ev12-rank">'+d.r.map(i=>'<li><span class="ev12-k">'+(i===d.r[0]?'Strongest':i===d.r[2]?'Weakest for this claim':'Next')+(i===s.pick?' · your choice':'')+'</span>'+ev12Q(d.l[i][0],d.l[i][1])+'<span class="ev12-why">'+esc(d.w[i])+'</span></li>').join("")+'</ol>'+
   (s.txt.trim()?'<p class="ev12-mine"><span class="ev12-tag">Your sentence</span>'+esc(s.txt)+'</p>':'')+
   '<div class="ev12-row">'+(s.txt.trim()?'<button type="button" class="btn" data-ev12="copy" data-ev12-t="b">Copy</button>':'')+(it.of>1?'<button type="button" class="btn" data-ev12="next" data-ev12-t="b">Another claim</button>':'')+'</div>'}
 return h+'<p class="ev12-count">Claim '+it.n+' of '+it.of+'</p></div>'}
function ev12HTML(){const a=ev12A(),b=ev12B();if(!a&&!b)return"";
 return '<section class="ev12" aria-labelledby="ev12-h"><h4 id="ev12-h"><span class="ev12-pil" aria-hidden="true">¶</span>Weigh the evidence</h4>'+
  '<p class="ev12-lead">Two short tasks for testing a claim against the lines. The notes are readings, not facts.</p><div class="ev12-grid">'+a+b+'</div></section>'}
function ev12Mount(){if(QV.mode!=="bank")return;const body=$("#quotes-body");if(!body)return;const old=body.querySelector(":scope > .ev12");if(old)old.remove();
 const h=ev12HTML();if(h)body.insertAdjacentHTML("beforeend",h)}
{const _rq=renderQuotes;renderQuotes=function(){const v=_rq.apply(this,arguments);ev12Mount();return v}}
function ev12Redo(t,focusSel){const box=document.querySelector('.ev12 [data-ev12-box="'+t+'"]');if(!box)return;box.outerHTML=t==="a"?ev12A():ev12B();
 const nb=document.querySelector('.ev12 [data-ev12-box="'+t+'"]'),f=nb&&(nb.querySelector(focusSel)||nb.querySelector(".ev12-h"));
 if(f){if(!/^(BUTTON|TEXTAREA)$/.test(f.tagName))f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-ev12-in")){const k=t.getAttribute("data-ev12-in");if(k==="a"||k==="b")ev12S()[k].txt=t.value}});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-ev12]");if(!b||!b.closest(".ev12"))return;
 const t=b.dataset.ev12T,k=b.dataset.ev12;if(t!=="a"&&t!=="b")return;const s=ev12S()[t],it=ev12Item(t);if(!it)return;const d=it.d;
 if(k==="pick"){const i=+b.dataset.ev12I;if(!d.l[i])return;s.pick=i;
  if(t==="a"){const r=d.l.findIndex(x=>x[2]);ev12Redo("a",".ev12-fb");announce((i===r?"Yes: ":"Not quite: ")+"the line that goes against the claim is "+d.l[r][0]+". "+d.l[r][3])}
  else{ev12Redo("b","textarea");announce("Chosen. Say why in one sentence if you like, then show the suggested ranking.")}return}
 if(k==="show"){s.shown=true;ev12Redo(t,".ev12-notes");announce("The line that goes against the claim is shown, with a note on each line.");return}
 if(k==="rank"){s.shown=true;ev12Redo(t,".ev12-rank");announce("Suggested ranking: strongest first. "+d.l[d.r[0]][0]+". "+d.w[d.r[0]]);return}
 if(k==="next"){const ix=ev12List(t),n=ix[(ix.indexOf(s.i)+1)%ix.length];ev12S()[t]={i:n,pick:null,shown:false,txt:""};ev12Redo(t,".ev12-opt");announce("Another claim.");return}
 if(k==="copy"){const box=b.closest("[data-ev12-box]"),ta=box&&box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}});
