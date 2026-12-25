/* ================= EXTRACT AND WHOLE PLAY (3.4) · CLOSED-BOOK PRECISION (Organiser) ================= */
/* Two GCSE blocks, built like the scene work blocks (src/features/scenework.js): try first, then a suggested account;
   readings are labelled as readings; nothing is stored. Shown in GCSE mode only (Year 9 tucks the essay tools away).
   · Extract and whole play (XW12, Read view at 3.4, before Next step): choose one detail of the extract, choose an earlier
     or later moment and say whether it develops or contradicts it, then write one joined-up point; compare with a
     "two halves" version and a joined-up one. First reading offers only moments in scenes reached.
   · Closed-book precision (CB12, Organiser, GCSE, after the organiser): the words are hidden; recall the quotation, close
     wording or the moment; bring the text back to check; decide which you had; see four ways to use the moment.
     Uses the GCSE organiser quotations (KOQ[10], by number). First reading offers only quotations from scenes reached.
   renderRead and renderKnow are wrapped (not edited). State: xw12S(), cb12S(), for this visit only.
   Own clicks: data-xw12, data-cb12 (+ data-xw12-i, data-cb12-i, data-cb12-v); boxes: data-xw12-in, data-cb12-in.
   tools/check.mjs checks every quotation, every ‘quoted’ phrase in the notes and models, and that each invented
   quotation is NOT in the play. */
/* XW12 scene: d: details [q quotation, sp speaker, n what to notice, m moments [quotation, scene, speaker, "d" develops |
   "c" contradicts, note], two: a "two halves" paragraph, one: a joined-up point (uses m[0], always an earlier scene),
   j: what joins it] */
const XW12={"3.4":{d:[
 {q:"Are you a man?",sp:"Lady Macbeth",n:"She says it to him alone, while the lords look on and he stares at what only he can see.",
  m:[["When you durst do it, then you were a man;","1.7","Lady Macbeth","d","The same weapon, used before. In 1.7 the taunt about manhood pushed him towards the murder; at the banquet she reaches for it again. It develops: the tactic is repeated, and here it does not stop what he sees."],
   ["I dare do all that may become a man, / Who dares do more, is none.","1.7","Macbeth","c","Macbeth once put limits on what a man should dare. At the banquet she asks him to be a man by keeping calm in front of the guests. You could argue it contradicts his own earlier idea of a man."],
   ["But I must also feel it as a man:","4.3","Macduff","c","Macduff, hearing terrible news, says a man must feel grief, not only bear it. It contradicts the idea, in Lady Macbeth’s question, that being a man means hiding what you feel."]],
  two:"In the extract, Lady Macbeth asks Macbeth ‘Are you a man?’ This shows she is questioning his masculinity. In Act 1 Scene 7 she also says ‘When you durst do it, then you were a man’. This shows she manipulates him.",
  one:"Lady Macbeth’s ‘Are you a man?’ reaches for the weapon that worked in 1.7, where ‘When you durst do it, then you were a man’ helped to push him towards murder; at the banquet the same taunt cannot stop what he sees, which suggests her hold over him is weakening.",
  j:["Both moments sit in one sentence, so the link is the point, not an add-on","A verb does the joining: ‘reaches for the weapon that worked’","It ends on what has changed: the same taunt, a weaker effect (a reading)"]},
 {q:"Thou canst not say I did it:",sp:"Macbeth",n:"He speaks to the ghost in front of his guests. Notice ‘I did it’: other men killed Banquo for him.",
  m:[["I have done the deed.","2.2","Macbeth","c","With Duncan he struck the blow himself, and said so. With Banquo, others did it for him, and he clings to that. It contradicts: from ‘I have done the deed’ to ‘Thou canst not say I did it’."],
   ["Is this a dagger which I see before me,","2.1","Macbeth","d","Before Duncan’s murder he saw a dagger no one else could see, and Lady Macbeth makes the link herself: ‘This is the air-drawn dagger’. It develops: the visions grow from a weapon before the murder to a victim after one."],
   ["Banquo’s buried; he cannot come out on’s grave.","5.1","Lady Macbeth","d","In her sleep she tells him that Banquo cannot come back, as if still calming him at the feast. It develops: the banquet she held together returns in her own mind."]],
  two:"In the extract Macbeth says ‘Thou canst not say I did it’. This shows he feels guilty. Earlier, in Act 2 Scene 2, he says ‘I have done the deed’. This shows he killed Duncan.",
  one:"Macbeth’s ‘Thou canst not say I did it’ is a claim he could never have made about Duncan, whose murder he announced with ‘I have done the deed’; leaving the killing to others has not kept the guilt away, which suggests that distance from the act brings no distance from the conscience.",
  j:["The two quotations meet in one sentence, set against each other","‘could never have made about Duncan’ names the contrast instead of listing two facts","It ends on an idea, not on the plot (a reading)"]},
 {q:"It will have blood they say: blood will have blood:",sp:"Macbeth",n:"Alone with his wife once the guests have gone. Notice ‘they say’: he repeats an old saying as if it were a law.",
  m:[["A little water clears us of this deed.","2.2","Lady Macbeth","c","After Duncan’s murder she says blood washes off easily. Now he says blood brings more blood. It contradicts: her confidence against his dread."],
   ["Will all great Neptune’s ocean wash this blood / Clean from my hand?","2.2","Macbeth","d","Even then he feared the blood would never wash away. It develops: in 2.2 the blood stains him; in 3.4 it calls for more blood."],
   ["Here’s the smell of the blood still.","5.1","Lady Macbeth","d","In her sleep the blood is still there. It develops his fear that blood will not stay in the past, and it undoes her own ‘little water’."]],
  two:"In the extract Macbeth says ‘blood will have blood’. This shows he thinks he will be punished. In Act 2 Scene 2 Lady Macbeth says ‘A little water clears us of this deed’. This shows she is not worried.",
  one:"Macbeth’s ‘blood will have blood’ answers Lady Macbeth’s ‘A little water clears us of this deed’ from 2.2: where she thought blood could be washed off, he now believes it calls for more, which suggests the murders cannot be left behind.",
  j:["‘answers’ joins the two moments as a conversation across the play","‘where she thought… he now believes’ holds both in one sentence","It ends on what the pattern suggests (a reading)"]}]}};
function xw12S(id){const s=xw12S.s||(xw12S.s={});return s[id]||(s[id]={d:null,m:null,rel:null,all:false,txt:"",cmp:false})}
const xw12Ok=sc=>{try{return frSiOk(SCI[sc])}catch(e){return true}};
const xw12Rel=r=>r==="d"?"Develops it":"Contradicts it";
function xw12HTML(id){const X=XW12[id];if(!X)return"";const s=xw12S(id);
 let h='<section class="sk12 xw12" data-xw12-id="'+esc(id)+'" aria-labelledby="xw12-h">'+sk12Head("xw12","⇄","Extract and whole play","One detail from the extract, one moment from elsewhere in the play, joined in one point rather than written as two halves. The extract is the microscope; the whole play is the telescope.")+
  '<div class="sk12-card"><p class="sk12-step">1 · Choose one detail from the extract</p>';
 if(s.d==null)h+='<ul class="sk12-opts">'+X.d.map((d,i)=>'<li><button type="button" class="sk12-opt" data-xw12="detail" data-xw12-i="'+i+'">‘'+esc(d.q)+'’ <span class="sk12-sc">'+esc(d.sp)+'</span></button></li>').join("")+'</ul></div>';
 else{const d=X.d[s.d];h+='<ul class="sk12-notes sk12-red"><li>'+sk12Q(d.q,d.sp+" · "+id)+'<span class="sk12-why">'+esc(d.n)+'</span></li></ul><div class="sk12-row"><button type="button" class="btn" data-xw12="redetail">Choose a different detail</button></div></div>';
  const M=d.m.map((x,i)=>i).filter(i=>xw12Ok(d.m[i][1])),picked=s.m!=null;
  h+='<div class="sk12-card"><p class="sk12-step">2 · Find a moment elsewhere</p><p class="sk12-try" id="xw12-tm">'+(picked||s.all?'Each link is a reading: you can argue another if the words support it.':'Try first: choose one moment, and say whether it develops the detail or contradicts it.')+'</p><ul class="sk12-pool xw12-pool" aria-labelledby="xw12-tm">'+
   M.map(i=>{const x=d.m[i],open=s.all||s.m===i;return'<li class="'+(s.m===i?'sk12-best':'')+'"><span class="xw12-m">'+sk12Q(x[0],x[2]+" · "+x[1])+
    (open?(s.m===i?'<span class="sk12-fbs">You said: '+esc(xw12Rel(s.rel).toLowerCase())+(s.rel===x[3]?'. The suggested reading agrees.':'. The suggested reading says it '+(x[3]==="d"?"develops":"contradicts")+' it; argue yours if the words support it.')+'</span>':'')+
     '<span class="sk12-k">'+esc(xw12Rel(x[3]))+' (a reading)</span><span class="sk12-why">'+esc(x[4])+'</span>':'')+'</span>'+
    (picked||s.all?'':'<span class="sk12-btns"><button type="button" class="btn" data-xw12="link" data-xw12-v="d" data-xw12-i="'+i+'">Develops it</button><button type="button" class="btn" data-xw12="link" data-xw12-v="c" data-xw12-i="'+i+'">Contradicts it</button></span>')+'</li>'}).join("")+'</ul>'+
   (s.all?'':'<div class="sk12-row"><button type="button" class="btn" data-xw12="all">'+(picked?'Show the other links':'Just show me')+'</button></div>')+
   (M.length<d.m.length?'<p class="sk12-note">More moments appear as you read on.</p>':'')+'</div>';
  if(picked||s.all){const lm=d.m[picked?s.m:0];
   h+='<div class="sk12-card"><p class="sk12-step">3 · One joined-up point</p><label class="sk12-try" for="xw12-in">Write one sentence that holds both moments and says what changes between them.</label>'+
    '<p class="sk12-note">One way to start: ‘'+esc(d.q)+'’ ('+esc(id)+') echoes / answers / undoes ‘'+esc(lm[0].split(" / ")[0].replace(/[;:,.]$/,""))+'’ ('+esc(lm[1])+'): where…, now…, which suggests…</p>'+
    '<textarea id="xw12-in" data-xw12-in rows="3" placeholder="'+esc(d.sp)+'’s ‘'+esc(d.q)+'’…">'+esc(s.txt)+'</textarea>';
   if(!s.cmp)h+='<div class="sk12-row"><button type="button" class="btn" data-xw12="cmp">Compare with a suggested account</button><button type="button" class="btn" data-xw12="copy">Copy mine</button></div></div>';
   else h+='<div class="sk12-cols"><div><p class="sk12-lab">Two halves</p><p class="sk12-para">'+esc(d.two)+'</p></div><div><p class="sk12-lab sk12-lab-a">Joined up</p><p class="sk12-para" id="xw12-one">'+esc(d.one)+'</p></div></div>'+
    '<p class="sk12-lab">What joins it</p><ul class="sk12-moves">'+d.j.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+
    '<div class="sk12-row"><button type="button" class="btn" data-xw12="copy">Copy mine</button><button type="button" class="btn" data-xw12="again">Start again</button><span class="sk12-note">Optional. Nothing is saved or marked.</span></div></div>'}}
 return h+'</section>'}
function xw12Mount(){if(typeof S==="undefined"||S.view!=="read")return;const id=PLAY[R.si]&&PLAY[R.si].id;
 const pg=document.querySelector("#read-body .rd-page");if(!pg)return;pg.querySelectorAll(".xw12").forEach(e=>(e.closest(".tk12")||e).remove());
 if(!XW12[id]||YR.get()===9)return;const at=pg.querySelector(":scope > .ns12")||pg.querySelector(":scope > .rd-turn");
 const h=xw12HTML(id);if(!h)return;const w=tk12Wrap("xw-"+id,"Extract and whole play","One detail from this scene, one moment from elsewhere.",h);if(at)at.insertAdjacentHTML("beforebegin",w);else pg.insertAdjacentHTML("beforeend",w)}
{const _xw=renderRead;renderRead=function(){const v=_xw.apply(this,arguments);xw12Mount();return v}}
function wp12Redo(box,html,cls,focusSel){box.outerHTML=html;const nb=document.querySelector("."+cls);if(!nb)return;
 const f=focusSel.split("|").map(q=>nb.querySelector(q)).find(Boolean)||nb.querySelector("h4");
 if(f){if(!/^(BUTTON|TEXTAREA)$/.test(f.tagName))f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
/* ---------- Closed-book precision ---------- */
/* CB12 item: n: GCSE organiser quotation number (KOQ[10]), p: the prompt (the moment, without its words), k: key words to
   quote alone (exact, from the quotation), c: close wording (no quotation marks), r: an accurate reference, x: an invented
   quotation (must NOT be in the play) */
const CB12=[
 {n:2,p:"Malcolm has just been named heir. Macbeth speaks to the stars about what he wants hidden. What does he say?",k:"black and deep desires",
  c:"he tells the stars to hide their fires so that light cannot see his dark desires",r:"In 1.4, as soon as Malcolm is named heir, Macbeth asks the stars to hide their light so that no one can see his dark desires.",x:"Stars, hide your light, let none see my dark ambition"},
 {n:3,p:"Alone, Macbeth weighs up the murder and admits he has only one reason to do it. How does he picture that reason?",k:"Vaulting ambition",
  c:"his ambition vaults so high that it jumps over itself",r:"In his soliloquy in 1.7, Macbeth admits that the only thing driving him to murder is ambition, which he pictures as a rider who leaps too high and falls.",x:"My vaulting ambition shall be my downfall"},
 {n:9,p:"Macbeth says he dares do all that becomes a man. Lady Macbeth answers by telling him when he was a man. What does she say?",k:"then you were a man",
  c:"when you dared to do it, you were a man",r:"In 1.7, when Macbeth pulls back from the murder, Lady Macbeth tells him he was a man when he first dared to plan it.",x:"Be a man, and dare to do the deed"},
 {n:4,p:"Alone at night, just before the murder, Macbeth sees something in the air in front of him. What does he ask?",k:"dagger",
  c:"he asks whether this is a dagger that he can see in front of him",r:"In 2.1, just before the murder, Macbeth sees a dagger in the air in front of him and asks whether it is real.",x:"Is that a dagger floating in the air before me"},
 {n:10,p:"Straight after the murder, Lady Macbeth tells her husband how easily they can be rid of it. What does she say?",k:"A little water",
  c:"a little water will clear them of the deed",r:"In 2.2, straight after the murder, Lady Macbeth tells Macbeth that a little water will wash the deed away.",x:"A little water will wash away our guilt"},
 {n:5,p:"Now king, Macbeth tells his wife what his mind is like. What does he say it is full of?",k:"full of scorpions",
  c:"his mind is full of scorpions, he tells his dear wife",r:"In 3.2, after he has been crowned, Macbeth tells Lady Macbeth that his mind is full of scorpions.",x:"My mind is full of snakes and scorpions"},
 {n:11,p:"Sleepwalking, Lady Macbeth tries to wash something from her hand. What does she say?",k:"damned spot",
  c:"she orders the damned spot to go",r:"In 5.1, sleepwalking, Lady Macbeth rubs her hands as if washing them, and orders a spot of blood to go.",x:"Out, out, damned spot of blood"},
 {n:6,p:"After news of his wife’s death, Macbeth describes what life is. What does he call it?",k:"walking shadow",
  c:"life is just a walking shadow, a poor actor",r:"In 5.5, after news of Lady Macbeth’s death, Macbeth describes life as a shadow and as a poor actor who has his hour on stage and is then heard no more.",x:"Life is but a shadow and a stage"}];
function cb12S(){return cb12S.s||(cb12S.s={i:0,txt:"",back:false,self:null,by:{}})}
const cb12Q=n=>(KOQ[10]||[]).find(x=>x.n===n);
function cb12List(){return CB12.map((x,i)=>i).filter(i=>{const q=cb12Q(CB12[i].n);if(!q)return false;try{return frSiOk(SCI[q.sc])}catch(e){return true}})}
const cb12W=t=>String(t).toLowerCase().replace(/[’‘'\-]/g,"").replace(/[^a-z ]+/g," ").split(/\s+/).filter(Boolean);
/* a first suggestion only; the pupil decides: exact (every word, in order), close (most of the words), else a reference */
function cb12Guess(txt,q){const a=cb12W(txt),b=cb12W(q);if(!a.length)return null;if((" "+a.join(" ")+" ").includes(" "+b.join(" ")+" "))return"exact";
 const set=new Set(a),hit=b.filter(w=>set.has(w)).length;return hit/b.length>=.6?"close":"ref"}
const CB12K={exact:["Exact quotation","Every word, in order. Use quotation marks, and check each word: one changed word makes it a misquotation."],
 close:["Close wording","Most of the words, not all. Drop the quotation marks, or quote only the words you are sure of, such as the key words below."],
 ref:["An accurate reference","Not the words, but the right moment. Say who, when and what happens, without quotation marks. That still shows you know the play."],
 miss:["Not yet","Read it in the play, then cover it and try again."]};
function cb12HTML(){if(YR.get()===9)return"";const L=cb12List();if(!L.length)return"";const s=cb12S();
 if(!L.includes(s.i)){s.i=L[0];s.txt="";s.back=false;s.self=null}
 const d=CB12[s.i],q=cb12Q(d.n),quote=q.q,g=s.back?cb12Guess(s.txt,quote):null;
 let h='<section class="sk12 cb12" aria-labelledby="cb12-h"><h4 id="cb12-h"><span class="sk12-pil" aria-hidden="true">✎</span>Closed-book precision</h4>'+
  '<p class="sk12-lead">In the exam the book is closed. Recall the exact words if you can; if not, close wording or an accurate reference to the moment. The text comes back to check.</p>'+
  '<div class="sk12-card"><p class="sk12-step">'+(s.back?'The text is back':'The text is hidden')+' <span class="sk12-count">'+esc(q.sp)+' · '+esc(q.sc)+'</span></p><p class="cb12-p">'+esc(d.p)+'</p>'+
  '<label class="sk12-try" for="cb12-in">From memory: the words, or the moment in your own words.</label><textarea id="cb12-in" data-cb12-in rows="2" placeholder="Write what you remember…">'+esc(s.txt)+'</textarea>';
 if(!s.back)return h+'<div class="sk12-row"><button type="button" class="btn" data-cb12="back">Bring the text back</button><button type="button" class="btn" data-cb12="show">Just show me</button></div></div>'+cb12Foot(L,s)+'</section>';
 h+='<p class="sk12-lab sk12-lab-a">The play</p><blockquote class="cb12-q" id="cb12-q">'+sk12Q(quote,q.sp+" · "+q.sc)+'</blockquote>'+
  '<div class="sk12-row"><button type="button" class="small-btn" data-koread="'+d.n+'">Read it in the play</button></div>'+
  (g?'<p class="sk12-fb">A first guess from your words: '+esc(CB12K[g][0].toLowerCase())+'. You decide.</p>':'')+
  '<p class="sk12-try" id="cb12-tw">What did you have?</p><div class="sk12-btns" role="group" aria-labelledby="cb12-tw">'+["exact","close","ref","miss"].map(k=>'<button type="button" class="btn" data-cb12="self" data-cb12-v="'+k+'" aria-pressed="'+(s.self===k)+'">'+CB12K[k][0]+'</button>').join("")+'</div>'+
  (s.self?'<p class="sk12-sum"><span class="sk12-tag">'+esc(CB12K[s.self][0])+'</span>'+esc(CB12K[s.self][1])+'</p>':'')+'</div>'+
  '<div class="sk12-card"><p class="sk12-step">Five ways to use this moment</p><ul class="sk12-notes cb12-ways">'+
  '<li class="sk12-best"><span class="sk12-k">Exact quotation</span>'+sk12Q(quote)+'</li>'+
  '<li><span class="sk12-k">Only the words you are sure of</span><span class="cb12-t">‘'+esc(d.k)+'’ ('+esc(q.sc)+')</span></li>'+
  '<li><span class="sk12-k">Close wording (no quotation marks)</span><span class="cb12-t">'+esc(d.c)+'</span></li>'+
  '<li><span class="sk12-k">An accurate reference</span><span class="cb12-t">'+esc(d.r)+'</span></li>'+
  '<li class="cb12-bad"><span class="sk12-k">An invented quotation: avoid</span><span class="cb12-t"><s>‘'+esc(d.x)+'’</s></span><span class="sk12-why">These words are not in the play. Inside quotation marks they claim to be.</span></li></ul>'+
  '<p class="sk12-note">AQA asks for references to the text, and quotations are not compulsory: an accurate reference to a moment also shows what you know. A rule of thumb, not an AQA rule: if you are unsure of the words, describe the moment accurately rather than invent a quotation.</p>'+
  '<div class="sk12-row"><button type="button" class="btn" data-cb12="copy">Copy mine</button><button type="button" class="btn" data-cb12="again">Try it again</button><span class="sk12-note">Optional. Nothing is saved or marked.</span></div></div>';
 return h+cb12Foot(L,s)+'</section>'}
const cb12Foot=(L,s)=>L.length>1?'<div class="sk12-row"><button type="button" class="btn" data-cb12="next">Another quotation</button><span class="sk12-count">'+(L.indexOf(s.i)+1)+' of '+L.length+'</span></div>':'';
function cb12Mount(){if(typeof S==="undefined"||S.view!=="know")return;const kb=$("#know-body");if(!kb)return;const old=kb.querySelector(":scope > .cb12");if(old)old.remove();
 const h=cb12HTML();if(!h)return;const note=kb.querySelector(":scope > .ko-note");if(note)note.insertAdjacentHTML("beforebegin",h);else kb.insertAdjacentHTML("beforeend",h)}
{const _cb=renderKnow;renderKnow=function(){const v=_cb.apply(this,arguments);cb12Mount();return v}}
/* ---------- events ---------- */
document.addEventListener("input",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 if(t.hasAttribute("data-xw12-in")){const b=t.closest(".xw12");if(b)xw12S(b.dataset.xw12Id).txt=t.value}
 else if(t.hasAttribute("data-cb12-in"))cb12S().txt=t.value});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-xw12],[data-cb12]");if(!b)return;
 if(b.hasAttribute("data-xw12")){const box=b.closest(".xw12");if(!box)return;const id=box.dataset.xw12Id,X=XW12[id];if(!X)return;
  const s=xw12S(id),k=b.dataset.xw12,i=+b.dataset.xw12I,redo=f=>wp12Redo(box,xw12HTML(id),"xw12",f);
  if(k==="detail"){s.d=i;s.m=null;s.rel=null;s.all=false;s.cmp=false;redo(".xw12-pool .btn");announce("Detail chosen: "+X.d[i].q+". Now find a moment elsewhere.");return}
  if(k==="redetail"){Object.assign(s,{d:null,m:null,rel:null,all:false,cmp:false});redo(".sk12-opt");return}
  const d=s.d!=null&&X.d[s.d];if(!d)return;
  if(k==="link"){s.m=i;s.rel=b.dataset.xw12V;redo(".sk12-fbs|textarea");const x=d.m[i];announce("Suggested reading: "+xw12Rel(x[3]).toLowerCase()+". "+x[4]);return}
  if(k==="all"){s.all=true;redo(".xw12-pool");announce("Every link shown, each a reading.");return}
  if(k==="cmp"){s.cmp=true;redo("#xw12-one");announce("Joined up: "+d.one);return}
  if(k==="again"){xw12S.s[id]=null;redo(".sk12-opt");announce("Started again.");return}
  if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}return}
 const box=b.closest(".cb12");if(!box)return;const s=cb12S(),k=b.dataset.cb12,redo=f=>wp12Redo(box,cb12HTML(),"cb12",f);
 if(k==="back"||k==="show"){s.back=true;redo("#cb12-q");const q=cb12Q(CB12[s.i].n);announce("The text: "+q.q.replace(/ \/ /g," ")+". "+q.sp+", "+q.sc+".");return}
 if(k==="self"){s.self=b.dataset.cb12V;redo('[data-cb12="self"][aria-pressed="true"]');announce(CB12K[s.self][0]+". "+CB12K[s.self][1]);return}
 if(k==="again"){Object.assign(s,{txt:"",back:false,self:null});redo("textarea");announce("Text hidden again.");return}
 if(k==="next"){const L=cb12List(),n=L[(L.indexOf(s.i)+1)%L.length];s.by[s.i]={txt:s.txt,back:s.back,self:s.self};
  Object.assign(s,{i:n,txt:"",back:false,self:null},s.by[n]||{});redo("textarea");announce("Another quotation: "+CB12[n].p);return}
 if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}});
