/* ================= WAY IN (Year 9, piloted on 1.5 and 1.7) ================= */
/* Comprehension before technique, in the Read view, in Year 9 mode only, before the scene's other blocks (Rival readings,
   scene work, Next step). Nothing here gives away an interpretation: it asks only what the words say.
   · Who wants what, right now? (WI12): for a few moments, the character, what they want (choose), what stands in the way
     (choose), each shown with the line that says so; then the pupil's own "… wants …, but …" sentence with Copy.
   · Untangle a sentence (UT12): tap who does it, what they do, and to whom or what; then the line in plain order and in
     everyday words; then the pupil's own version with Copy. Markers in q: {words|w} who, {words|v} does, {words|o} to whom/what.
   renderRead is wrapped (not edited). State wi12S(), for this visit only; nothing is saved.
   Own clicks: data-wi12, data-ut12 (+ data-wi12-i, data-ut12-i); boxes: data-wi12-in, data-ut12-in.
   tools/check.mjs checks every line (and the untangled sentence with its markers removed) is an exact quotation of its scene. */
/* WI12 item: who, when, w: [options, answer index] what they want, wl: [line, note], o: [options, answer] the obstacle, ol: [line, note] */
const WI12={
 "1.5":[
  {who:"Lady Macbeth",when:"Reading her husband’s letter",w:[["Macbeth to become king","Macbeth to stay Thane of Cawdor","to meet the witches herself"],0],
   wl:["Glamis thou art, and Cawdor, and shalt be / What thou art promised.","He is Glamis and Cawdor already; she wants him to be what he was ‘promised’: king."],
   o:[["Macbeth has no ambition","his nature is too kind","the King has forbidden it"],1],
   ol:["Yet do I fear thy nature, / It is too full o’th’ milk of human kindness","She fears he is too kind to take ‘the nearest way’. She also says he is ‘not without ambition’."]},
  {who:"Lady Macbeth",when:"After the messenger says the King is coming",w:[["to welcome the King kindly","to be filled with cruelty","to send the King away"],1],
   wl:["fill me from the crown to the toe, top-full / Of direst cruelty.","She calls on spirits to fill her with cruelty, from head to toe."],
   o:[["her own pity and conscience could stop her","the messenger might talk","her husband’s letter has gone astray"],0],
   ol:["Stop up th’access and passage to remorse,","She asks for the way to ‘remorse’ to be blocked, so that pity cannot stop her."]},
  {who:"Lady Macbeth",when:"When Macbeth arrives",w:[["Macbeth to tell everyone the news","Macbeth to hide what he is thinking","Macbeth to leave the castle"],1],
   wl:["look like the innocent flower, / But be the serpent under’t.","She tells him to look innocent and hide what is underneath."],
   o:[["the servants are listening","the King already suspects","his face shows what he is thinking"],2],
   ol:["Your face, my thane, is as a book, where men / May read strange matters;","People can read his face like a book."]}],
 "1.7":[
  {who:"Macbeth",when:"Alone, while the King eats",w:[["to tell Duncan everything","the murder done with nothing to follow it","to leave Scotland"],1],
   wl:["If th’assassination / Could trammel up the consequence,","He wishes the killing could catch up, like a net, everything that would follow from it."],
   o:[["violence comes back on whoever starts it","the guards are awake","Lady Macbeth has refused"],0],
   ol:["We still have judgement here, that we but teach / Bloody instructions, which being taught, return / To plague th’inventor.","In this life, he says, bloody lessons come back to plague the one who taught them."]},
  {who:"Macbeth",when:"When Lady Macbeth finds him",w:[["to kill Duncan tonight","to stop the plan","to be named Prince"],1],
   wl:["We will proceed no further in this business:","He tells her plainly: no further."],
   o:[["Duncan has left the castle","Lady Macbeth will not accept it","the witches have warned him"],1],
   ol:["Was the hope drunk / Wherein you dressed yourself?","She answers his decision with a question."]},
  {who:"Lady Macbeth",when:"After his doubts",w:[["Macbeth to go through with the murder","Macbeth to rest","to go home"],0],
   wl:["But screw your courage to the sticking place, / And we’ll not fail.","She tells him to fix his courage in place."],
   o:[["the guards are sober","he fears they might fail","she has changed her mind"],1],
   ol:["If we should fail?","His question to her. She answers it with a plan."]}]};
/* UT12 item: q: the line with markers, a: the three questions [who, does, to whom/what], p: in everyday words */
const UT12={
 "1.5":[
  {q:"Yet {do|v} {I|w} {fear|v} {thy nature|o},",a:["Who is afraid?","What does she do?","What is she afraid of?"],p:"But I am afraid of your nature."},
  {q:"{The raven himself|w} is hoarse / That {croaks|v} {the fatal entrance of Duncan|o} / Under my battlements.",a:["Who makes the sound?","What does it do?","What does it croak?"],p:"Even the raven that croaks out Duncan’s fatal arrival at my castle is hoarse."},
  {q:"{you|w} {shall put|v} / {This night’s great business|o} into my dispatch,",a:["Who acts?","What will they do?","What will they hand over?"],p:"You will leave tonight’s great business to me to manage."}],
 "1.7":[
  {q:"{his virtues|w} / {Will plead|v} like angels, trumpet-tongued, against / {The deep damnation of his taking off|o};",a:["Who, or what, will speak out?","What will they do?","Against what?"],p:"Duncan’s good qualities will speak out like angels, as loud as trumpets, against the terrible sin of killing him."},
  {q:"{his two chamberlains|o} / {Will|v} {I|w} with wine and wassail so {convince|v},",a:["Who acts?","What will she do?","To whom?"],p:"I will overpower his two servants with wine and drinking."},
  {q:"When {you|w} {durst do|v} {it|o}, then you were a man;",a:["Who dared?","What did they dare?","Dared to do what?"],p:"When you dared to do it, you were a man."}]};
const UT12R=["w","v","o"],UT12N={w:"who",v:"does",o:"to whom or what"};
/* tokens: [text, role or "", tail punctuation]; "/" becomes a line mark */
function ut12Toks(q){const T=[],rx=/\{([^|}]+)\|([wvo])\}|(\S+)/g;let m;
 while((m=rx.exec(q))){if(m[1]!=null)T.push([m[1],m[2],""]);else if(/^[^A-Za-z’‘]+$/.test(m[3])&&m[3]!=="/"&&T.length)T[T.length-1][2]+=m[3];else T.push([m[3],"",""])}return T}
const ut12Plain=q=>q.replace(/\{([^|}]+)\|[wvo]\}/g,"$1");
function wi12S(id){const s=wi12S.s||(wi12S.s={});return s[id]||(s[id]={wi:{i:0,w:null,o:null,shown:false,done:false,txt:""},ut:{i:0,step:0,miss:"",shown:false,txt:""}})}
function wi12HTML(id){const s=wi12S(id).wi,L=WI12[id];if(!L)return"";const d=L[s.i],both=s.shown||(s.w!=null&&s.o!=null);
 const q=(k,lab)=>{const o=d[k],pick=s[k],line=d[k+"l"];let h='<p class="sk12-try" id="wi12-t'+k+'">'+lab+'</p>';
  if(pick==null&&!s.shown)return h+'<ul class="sk12-opts" aria-labelledby="wi12-t'+k+'">'+o[0].map((x,i)=>'<li><button type="button" class="sk12-opt" data-wi12="'+k+'" data-wi12-i="'+i+'">'+esc(x)+'</button></li>').join("")+'</ul>';
  return h+(pick!=null?'<p class="sk12-fb'+(pick===o[1]?' ok':'')+'">'+(pick===o[1]?'Yes.':'Not quite. You chose: '+esc(o[0][pick])+'. Read the line.')+'</p>':'')+
   '<ul class="sk12-notes"><li class="sk12-best"><span class="sk12-k">'+esc(o[0][o[1]])+'</span>'+sk12Q(line[0])+'<span class="sk12-why">'+esc(line[1])+'</span></li></ul>'};
 let h='<section class="sk12 wi12" data-wi12-id="'+esc(id)+'" aria-labelledby="wi12-h">'+sk12Head("wi12","?","Who wants what, right now?","Before any analysis: who is speaking, what do they want at this moment, and what is in the way? The line tells you.")+
  '<div class="sk12-card"><p class="sk12-step">'+esc(d.who)+' <span class="sk12-count">'+esc(d.when)+' · moment '+(s.i+1)+' of '+L.length+'</span></p>'+
  q("w","What does "+esc(d.who)+" want, right now?")+((s.w!=null||s.shown)?q("o","What is in the way?"):'')+
  (both?'<p class="sk12-sum"><span class="sk12-tag">In one sentence</span>'+esc(d.who)+' wants '+esc(d.w[0][d.w[1]])+', but '+esc(d.o[0][d.o[1]])+'.</p>':'<div class="sk12-row"><button type="button" class="btn" data-wi12="show">Just show me</button></div>')+'</div>'+
  '<div class="sk12-row">'+(both&&s.i<L.length-1?'<button type="button" class="btn" data-wi12="next">Next moment</button>':'')+(s.i>0?'<button type="button" class="btn" data-wi12="prev">Back a moment</button>':'')+'</div>';
 if(both&&s.i===L.length-1)h+='<div class="sk12-card"><label class="sk12-try" for="wi12-in">Your turn: choose any character in this scene and finish the sentence.</label>'+
  '<textarea id="wi12-in" data-wi12-in rows="2" placeholder="… wants …, but …">'+esc(s.txt)+'</textarea><div class="sk12-row"><button type="button" class="btn" data-wi12="copy">Copy</button><button type="button" class="btn" data-wi12="again">Start again</button><span class="sk12-note">Optional. Nothing is saved or marked.</span></div></div>';
 return h+'</section>'}
function ut12HTML(id){const s=wi12S(id).ut,L=UT12[id];if(!L)return"";const d=L[s.i],T=ut12Toks(d.q),done=s.shown||s.step>=3;
 const seen=r=>done||UT12R.indexOf(r)<s.step;
 let h='<section class="sk12 ut12" data-ut12-id="'+esc(id)+'" aria-labelledby="ut12-h">'+sk12Head("ut12","↻","Untangle a sentence","Shakespeare often moves the words out of everyday order. Find who does what, to whom, and the line comes untangled.")+
  '<div class="sk12-card"><p class="sk12-step">'+(done?'Untangled':esc(d.a[s.step]))+' <span class="sk12-count">Sentence '+(s.i+1)+' of '+L.length+'</span></p>'+
  (done?'':'<p class="sk12-try" id="ut12-tt">Try first: tap the word'+(UT12R[s.step]==="v"?' or words':'s')+' that answer it.</p>')+
  '<p class="sk12-claim ut12-line"'+(done?'':' role="group" aria-labelledby="ut12-tt"')+'>'+T.map((t,i)=>{if(t[0]==="/")return'<span class="ut12-sl" aria-hidden="true">/</span>';
   const role=t[1]&&seen(t[1])?t[1]:"";const lab=role?'<span class="sr-only"> ('+UT12N[role]+')</span>':'';
   return '<span class="ut12-tk">'+(done?'<span class="ut12-t'+(role?' ut12-'+role:'')+'">'+esc(t[0])+esc(t[2])+lab+'</span>':'<button type="button" class="sk12-w ut12-t'+(role?' ut12-'+role:'')+'" data-ut12="tok" data-ut12-i="'+i+'">'+esc(t[0])+esc(t[2])+lab+'</button>')+'</span>'}).join(" ")+'</p>'+
  '<p class="ut12-key" aria-hidden="true"><span class="ut12-w">who</span> <span class="ut12-v">does</span> <span class="ut12-o">to whom or what</span></p>'+
  (s.miss&&!done?'<p class="sk12-fb">'+esc(s.miss)+'</p>':'');
 if(!done)return h+'<div class="sk12-row"><button type="button" class="btn" data-ut12="show">Just show me</button></div></div></section>';
 const part=r=>T.filter(t=>t[1]===r).map(t=>t[0]).join(" … ");
 h+='<p class="sk12-lab">In plain order</p><p class="sk12-para ut12-plain" id="ut12-p"><span class="ut12-w">'+esc(part("w"))+'</span> → <span class="ut12-v">'+esc(part("v"))+'</span> → <span class="ut12-o">'+esc(part("o"))+'</span></p>'+
  '<p class="sk12-lab sk12-lab-a">In everyday words</p><p class="sk12-para">'+esc(d.p)+'</p>'+
  '<label class="sk12-try" for="ut12-in">Now say the line your way.</label><textarea id="ut12-in" data-ut12-in rows="2" placeholder="In my words…">'+esc(s.txt)+'</textarea>'+
  '<div class="sk12-row"><button type="button" class="btn" data-ut12="copy">Copy</button>'+(L.length>1?'<button type="button" class="btn" data-ut12="next">Another sentence</button>':'')+'<span class="sk12-note">Optional. Nothing is saved or marked.</span></div></div>';
 return h+'</section>'}
function wi12Mount(){if(typeof S==="undefined"||S.view!=="read")return;const id=PLAY[R.si]&&PLAY[R.si].id;
 const pg=document.querySelector("#read-body .rd-page");if(!pg)return;pg.querySelectorAll(":scope > .wi12, :scope > .ut12").forEach(e=>e.remove());
 if(YR.get()!==9||!(WI12[id]||UT12[id]))return;const h=wi12HTML(id)+ut12HTML(id);
 const at=pg.querySelector(":scope > .rr12, :scope > .sk12, :scope > .ns12")||pg.querySelector(":scope > .rd-turn");
 if(at)at.insertAdjacentHTML("beforebegin",h);else pg.insertAdjacentHTML("beforeend",h)}
{const _wi=renderRead;renderRead=function(){const v=_wi.apply(this,arguments);wi12Mount();return v}}
document.addEventListener("input",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 const k=t.hasAttribute("data-wi12-in")?"wi":t.hasAttribute("data-ut12-in")?"ut":null;if(!k)return;
 const b=t.closest(k==="wi"?".wi12":".ut12");if(b)wi12S(b.dataset[k==="wi"?"wi12Id":"ut12Id"])[k].txt=t.value});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-wi12],[data-ut12]");if(!b)return;
 if(b.hasAttribute("data-wi12")){const box=b.closest(".wi12");if(!box)return;const id=box.dataset.wi12Id,L=WI12[id];if(!L)return;
  const s=wi12S(id).wi,d=L[s.i],k=b.dataset.wi12,i=+b.dataset.wi12I,redo=f=>wp12Redo(box,wi12HTML(id),"wi12",f);
  if(k==="w"||k==="o"){s[k]=i;const o=d[k];redo(k==="w"?'.sk12-opt|.sk12-sum':'.sk12-sum|.sk12-fb');announce((i===o[1]?"Yes. ":"Not quite. ")+o[0][o[1]]+". "+d[k+"l"][1]);return}
  if(k==="show"){s.shown=true;redo(".sk12-sum");announce(d.who+" wants "+d.w[0][d.w[1]]+", but "+d.o[0][d.o[1]]+".");return}
  if(k==="next"||k==="prev"){const n=s.i+(k==="next"?1:-1);if(!L[n])return;Object.assign(s,{i:n,w:null,o:null,shown:false});redo(".sk12-opt|.sk12-sum");announce("Moment "+(n+1)+": "+L[n].who+", "+L[n].when.toLowerCase()+".");return}
  if(k==="again"){wi12S(id).wi={i:0,w:null,o:null,shown:false,txt:""};redo(".sk12-opt");announce("Started again.");return}
  if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}return}
 const box=b.closest(".ut12");if(!box)return;const id=box.dataset.ut12Id,L=UT12[id];if(!L)return;
 const s=wi12S(id).ut,d=L[s.i],k=b.dataset.ut12,redo=f=>wp12Redo(box,ut12HTML(id),"ut12",f);
 if(k==="tok"){const t=ut12Toks(d.q)[+b.dataset.ut12I],r=UT12R[s.step];if(!t||!r)return;
  if(t[1]===r){s.step++;s.miss="";redo(s.step>=3?"#ut12-p":'[data-ut12-i="'+b.dataset.ut12I+'"]');
   announce("Yes: "+t[0]+" ("+UT12N[r]+")."+(s.step<3?" Next: "+d.a[s.step]:" Untangled."));return}
  s.miss=r==="w"?"Not that one. Look for who is doing the action: it may come after the verb.":r==="v"?"Not that one. Look for the action word: it may be split in two.":"Not that one. Look for who or what the action is done to.";
  redo('[data-ut12-i="'+b.dataset.ut12I+'"]');announce(s.miss);return}
 if(k==="show"){s.shown=true;redo("#ut12-p");announce("In plain order: "+UT12R.map(r=>ut12Toks(d.q).filter(t=>t[1]===r).map(t=>t[0]).join(" ")).join(", ")+". "+d.p);return}
 if(k==="next"){const n=(s.i+1)%L.length;wi12S(id).ut={i:n,step:0,miss:"",shown:false,txt:""};redo(".sk12-w");announce("Sentence "+(n+1)+". "+L[n].a[0]);return}
 if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}});

{const _ay12=applyYear;applyYear=function(){const r=_ay12.apply(this,arguments);if(S.view==="read"){xw12Mount();wi12Mount()}return r}}
