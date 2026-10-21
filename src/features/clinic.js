/* ================= INTERPRETATION CLINIC (Quotes: repair an over-confident claim) ================= */
/* Under "Weigh the evidence" (Quotes view, bank mode) an "Interpretation clinic" block about the wording of a claim:
   1. Try first: tap the words that make the claim too sure of itself (or "Just show me"); then Check marks them.
   2. Evidence for and against the claim (notes labelled as readings), then: which repair is fairest? (three versions).
   3. Notes on each version, the suggested repair with the moves that make it fairer (hedge, qualify, both sides),
      an optional box to write their own version, and Copy.
   renderQuotes is wrapped (not edited) and the block goes after .ev12 in #quotes-body, in bank mode only. In First reading only
   claims whose lines are all in scenes already reached are offered. Nothing is stored: state lives in cl12S() for this visit only.
   Own clicks: data-cl12="word|check|show|pick|reveal|next|copy" (+ data-cl12-i); box: data-cl12-in.
   Every quotation must be an exact quotation of its scene (tools/check.mjs checks CL12). */
/* CL12 item: {c: the claim, words in [brackets] are the over-confident ones (a bracket may hold a phrase),
   f: [[quotation, scene, note]] evidence for, a: [[quotation, scene, note]] evidence against,
   o: [[a repaired version, what is wrong or right with it]], b: index of the fairest version in o, m: the moves that make it fairer} */
const CL12=[
 {c:"Lady Macbeth [controls] Macbeth [completely]: he would [never] have killed Duncan without her.",
  f:[["When you durst do it, then you were a man;","1.7","She works on his pride as a man, and he gives in to her by the end of the scene."]],
  a:[["Stars, hide your fires, / Let not light see my black and deep desires.","1.4","Before he has seen her, he already has ‘desires’ he wants hidden."],
   ["Be innocent of the knowledge, dearest chuck,","3.2","Later he plans Banquo’s murder and keeps her out of it."]],
  o:[["Macbeth controls Lady Macbeth completely: she only does what he wants.","Just as sure of itself, the other way round, and it ignores 1.7."],
   ["Lady Macbeth is quite an important character in the play.","Safe, but too vague to argue with: it says nothing about Macbeth."],
   ["Lady Macbeth pushes Macbeth hard towards killing Duncan, but the desire to be king is already his, and later he acts without her.","Qualified and supported: it keeps what is true in the claim and adds the evidence against."]],
  b:2,m:["‘pushes … hard’ in place of ‘controls completely’: a verb the evidence can carry","‘but … already his’ brings in the evidence against","‘later he acts without her’ shows the balance changes over the play"]},
 {c:"The witches [make] Macbeth kill Duncan, so he is [not to blame].",
  f:[["All hail Macbeth, that shalt be king hereafter.","1.3","The prophecy puts the crown in his mind, and the murder follows from it."]],
  a:[["If chance will have me king, why chance may crown me, / Without my stir.","1.3","He sees for himself that he could wait for chance: the witches never tell him to kill."]],
  o:[["The witches can be read as tempting Macbeth, but they never tell him to kill, so the choice to murder is still his.","Hedged and fair to both sides: it keeps the witches’ part and says where the choice lies."],
   ["The witches have nothing to do with what Macbeth does.","Just as sure of itself, the other way round, and it ignores 1.3."],
   ["The witches are a bit to blame and Macbeth is a bit to blame.","Hedged, but vague: it does not say how, or point to any words."]],
  b:0,m:["‘can be read as’ shows it is a reading, not a fact","‘tempting’ in place of ‘make’: they put the idea there, but do not force it","‘but … still his’ brings in the evidence against"]},
 {c:"Macduff is [simply] a [coward] who [does not care] about his family.",
  f:[["His flight was madness.","4.2","His own wife cannot see a good reason for him leaving them."]],
  a:[["He is noble, wise, judicious, and best knows / The fits o’th’ season.","4.2","Ross defends him: he may know something about the danger that we do not."],
   ["But I must also feel it as a man:","4.3","When he hears the news, he insists on feeling his grief, not hiding it."]],
  o:[["Macduff is a perfect hero who did nothing wrong.","Just as sure of itself, the other way round, and it ignores his wife’s words."],
   ["Leaving his family can be read as a terrible misjudgement, but Ross defends his reasons and Macduff’s grief shows how much he cares.","Qualified and supported: it keeps the charge, calls it a reading, and answers it with evidence."],
   ["Macduff’s actions are hard to judge.","True, perhaps, but it gives up: it does not say what makes them hard to judge."]],
  b:1,m:["‘can be read as … misjudgement’ in place of ‘simply a coward’: a reading, with a more exact word","‘but Ross defends his reasons’ brings in a second view from the same scene","‘his grief shows how much he cares’ answers ‘does not care’ with evidence"]},
 {c:"Duncan is a [foolish] king who [deserves] to be killed.",
  f:[["There’s no art / To find the mind’s construction in the face:","1.4","He admits he trusted the traitor Cawdor completely, and he goes on to trust Macbeth."]],
  a:[["his virtues / Will plead like angels, trumpet-tongued, against / The deep damnation of his taking off;","1.7","Even his murderer calls him virtuous and calls killing him ‘deep damnation’."]],
  o:[["Duncan is not a very good judge of people.","Closer to the evidence, but it drops the point about his murder."],
   ["Duncan is a perfect king and the play shows no weakness in him at all.","Just as sure of itself, the other way round, and it ignores 1.4."],
   ["Duncan can be read as too trusting, but even Macbeth sees him as virtuous, and the play presents his murder as a terrible wrong.","Qualified and supported: a fair criticism, balanced by evidence on the other side."]],
  b:2,m:["‘too trusting’ in place of ‘foolish’: a weakness the evidence shows","‘can be read as’ shows it is a reading","‘but even Macbeth sees him as virtuous’ brings in the evidence against ‘deserves’"]}];
function cl12S(){return cl12S.s||(cl12S.s={i:0,sel:[],checked:false,pick:null,shown:false,txt:""})}
const cl12Lines=d=>d.f.concat(d.a);
/* the claims on offer: all, or in First reading only those whose lines are all in scenes reached */
function cl12List(){let on=false,at=0;try{on=frOn();at=frAt()}catch(e){}
 return CL12.map((x,i)=>i).filter(i=>!on||cl12Lines(CL12[i]).every(q=>SCI[q[1]]!=null&&SCI[q[1]]<=at))}
function cl12Item(){const ix=cl12List(),s=cl12S();if(!ix.length)return null;if(!ix.includes(s.i))cl12S.s={i:ix[0],sel:[],checked:false,pick:null,shown:false,txt:""};
 const t=cl12S();return{d:CL12[t.i],n:ix.indexOf(t.i)+1,of:ix.length}}
/* the claim as tokens: [text, over-confident (1) or not (0), trailing punctuation]; plain words and bracketed phrases each become one token; punctuation straight after a bracket is kept apart as its third item */
function cl12Toks(c){const out=[];c.replace(/\[([^\]]+)\]([^\s\[]*)|([^\s\[]+)/g,(m,a,p,b)=>{out.push(a!=null?[a,1,p]:[b,0,""]);return m});return out}
const cl12Q=(q,sc)=>'<q class="cl12-qt">'+esc(q)+'</q><span class="cl12-sc">'+esc(sc)+'</span>';
function cl12HTML(){const it=cl12Item();if(!it)return"";const d=it.d,s=cl12S(),T=cl12Toks(d.c),nOver=T.filter(t=>t[1]).length;
 const found=T.filter((t,i)=>t[1]&&s.sel.includes(i)).length,extra=T.filter((t,i)=>!t[1]&&s.sel.includes(i)).length;
 let h='<section class="cl12" aria-labelledby="cl12-h"><h4 id="cl12-h"><span class="cl12-pil" aria-hidden="true">✚</span>Interpretation clinic</h4>'+
  '<p class="cl12-lead">Repair a claim that is too sure of itself. The notes are readings, not facts.</p>'+
  '<div class="cl12-card"><p class="cl12-step" id="cl12-s1">1 · Which words are too sure?</p>'+
  '<p class="cl12-claim" aria-labelledby="cl12-s1"><span class="cl12-tag">An over-confident claim</span>';
 if(!s.checked){h+=T.map((t,i)=>'<button type="button" class="cl12-w" data-cl12="word" data-cl12-i="'+i+'" aria-pressed="'+s.sel.includes(i)+'">'+esc(t[0])+'</button>'+esc(t[2])).join(" ")+'</p>'+
   '<p class="cl12-try">Try first: tap the words that make this claim more certain than the play allows.</p>'+
   '<div class="cl12-row">'+(s.sel.length?'<button type="button" class="btn" data-cl12="check">Check my words</button>':'')+'<button type="button" class="btn" data-cl12="show">Just show me</button></div></div>'}
 else{h+=T.map((t,i)=>(t[1]?'<mark class="cl12-over">'+esc(t[0])+'</mark>':'<span>'+esc(t[0])+'</span>')+esc(t[2])).join(" ")+'</p>'+
   (s.sel.length?'<p class="cl12-fb'+(found===nOver&&!extra?' ok':'')+'">'+(found===nOver&&!extra?'Yes: you found all '+nOver+'.':'You found '+found+' of '+nOver+(extra?', and tapped '+extra+' that can stay':'')+'. The words that overclaim are marked.')+'</p>':'')+
   '<p class="cl12-note">These words leave no room for doubt, or for the evidence on the other side.</p></div>'+
   '<div class="cl12-card"><p class="cl12-step">2 · The evidence, both ways</p><div class="cl12-ev">'+
   '<div><p class="cl12-lab">For the claim</p><ul class="cl12-notes">'+d.f.map(x=>'<li>'+cl12Q(x[0],x[1])+'<span class="cl12-why">'+esc(x[2])+'</span></li>').join("")+'</ul></div>'+
   '<div><p class="cl12-lab cl12-lab-a">Against the claim</p><ul class="cl12-notes cl12-against">'+d.a.map(x=>'<li>'+cl12Q(x[0],x[1])+'<span class="cl12-why">'+esc(x[2])+'</span></li>').join("")+'</ul></div></div>';
  if(s.pick==null&&!s.shown){h+='<p class="cl12-try" id="cl12-tr">Which repair is fairest to all of this evidence?</p><ul class="cl12-opts" aria-labelledby="cl12-tr">'+
    d.o.map((x,i)=>'<li><button type="button" class="cl12-opt" data-cl12="pick" data-cl12-i="'+i+'">'+esc(x[0])+'</button></li>').join("")+'</ul>'+
    '<div class="cl12-row"><button type="button" class="btn" data-cl12="reveal">Just show me</button></div></div>'}
  else{h+=(s.pick!=null&&!s.shown?'<p class="cl12-fb'+(s.pick===d.b?' ok':'')+'">'+(s.pick===d.b?'Yes: that is the fairest of the three.':'Not quite: see the note on each version below.')+'</p>':'')+
    '<p class="cl12-lab">Three ways to repair it</p><ul class="cl12-notes cl12-vers">'+d.o.map((x,i)=>'<li class="'+(i===d.b?'cl12-best':'')+'"><span class="cl12-k">'+(i===d.b?'Fairest':'Weaker')+(i===s.pick&&!s.shown?' · your choice':'')+'</span><span class="cl12-v">'+esc(x[0])+'</span><span class="cl12-why">'+esc(x[1])+'</span></li>').join("")+'</ul></div>'+
    '<div class="cl12-card"><p class="cl12-step">3 · The repaired claim</p><p class="cl12-fair"><span class="cl12-tag">One way to put it</span>'+esc(d.o[d.b][0])+'</p>'+
    '<p class="cl12-lab">What makes it fairer</p><ul class="cl12-moves">'+d.m.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+
    '<label class="cl12-try" for="cl12-in">Now repair it in your own words: hedge it, qualify it, and use one line from each side.</label>'+
    '<textarea id="cl12-in" data-cl12-in rows="3" placeholder="It can be argued that … , but …">'+esc(s.txt)+'</textarea>'+
    '<div class="cl12-row"><button type="button" class="btn" data-cl12="copy">Copy</button>'+(it.of>1?'<button type="button" class="btn" data-cl12="next">Another claim</button>':'')+'<span class="cl12-note">Optional. Nothing is saved or marked.</span></div></div>'}}
 return h+'<p class="cl12-count">Claim '+it.n+' of '+it.of+'</p></section>'}
function cl12Mount(){if(QV.mode!=="bank")return;const body=$("#quotes-body");if(!body)return;const old=body.querySelector(":scope > .cl12");if(old)old.remove();
 const h=cl12HTML();if(h)body.insertAdjacentHTML("beforeend",h)}
{const _rq=renderQuotes;renderQuotes=function(){const v=_rq.apply(this,arguments);cl12Mount();return v}}
function cl12Redo(focusSel){const box=document.querySelector("#quotes-body > .cl12");if(!box)return;const h=cl12HTML();if(!h){box.remove();return}box.outerHTML=h;
 const nb=document.querySelector("#quotes-body > .cl12"),f=nb&&(nb.querySelector(focusSel)||nb.querySelector("h4"));
 if(f){if(!/^(BUTTON|TEXTAREA)$/.test(f.tagName))f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-cl12-in"))cl12S().txt=t.value});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-cl12]");if(!b||!b.closest(".cl12"))return;
 const k=b.dataset.cl12,it=cl12Item();if(!it)return;const d=it.d,s=cl12S();
 if(k==="word"){const i=+b.dataset.cl12I,j=s.sel.indexOf(i);if(j>=0)s.sel.splice(j,1);else s.sel.push(i);
  if(s.sel.length<2){cl12Redo('[data-cl12="word"][data-cl12-i="'+i+'"]')}else{b.setAttribute("aria-pressed",String(j<0))}return}
 if(k==="check"||k==="show"){s.checked=true;if(k==="show")s.sel=[];cl12Redo(k==="check"?".cl12-fb":".cl12-over");
  announce("The words that overclaim are: "+cl12Toks(d.c).filter(t=>t[1]).map(t=>t[0]).join(", ")+". Now see the evidence both ways.");return}
 if(k==="pick"){const i=+b.dataset.cl12I;if(!d.o[i])return;s.pick=i;cl12Redo(".cl12-vers");announce((i===d.b?"Yes: ":"Not quite: ")+"the fairest version is: "+d.o[d.b][0]);return}
 if(k==="reveal"){s.shown=true;cl12Redo(".cl12-vers");announce("The fairest version is: "+d.o[d.b][0]);return}
 if(k==="next"){const ix=cl12List(),n=ix[(ix.indexOf(s.i)+1)%ix.length];cl12S.s={i:n,sel:[],checked:false,pick:null,shown:false,txt:""};cl12Redo(".cl12-w");announce("Another claim.");return}
 if(k==="copy"){const ta=b.closest(".cl12").querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}});
