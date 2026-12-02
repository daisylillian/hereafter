/* ================= GROUP WORK: False friends, Set the question, Group card ================= */
/* Three small tasks built the same way as Rival readings and Scene work: try first, then reveal; readings are labelled as readings;
   nothing is stored (state lives in gw12S() for this visit only); no answer is marked.
   · False friends (FF12, K06; Read view, the scenes that have one): a word that looks modern but means something else here. The
     pupil sees the exact line, guesses the sense from three, then sees the sense in context, why the modern meaning misleads, and
     the scene's own glossary entry. "Just show me" is always offered. Own clicks: data-ff12 (+ data-ff12-i, data-ff12-o).
   · Set the question (SQ12, N16; Read view, GCSE only, four scenes): a short extract, the pupil writes an exam-style question, gets
     light hints about its shape (never marks), picks two other moments from the play up to that scene, then sees one defensible
     question and pair of moments. It is never presented as a real AQA question and no exam-board rule is claimed.
     Own clicks: data-sq12 (+ data-sq12-i); box: data-sq12-in.
   · Group card (GR12, N18/T03; Classroom mode "Group card", scenes 3.4 and 1.7): four roles (reader, director, sceptic, editor)
     with a prompt for the passage, and a teacher-controlled reveal: passage, question, two readings, a counter-example. Buttons,
     the arrow keys and R step through it. A printable sheet (passage, question and the four role cards only) prints from the same
     view. Own clicks: data-gr12.
   renderRead is wrapped (not edited): the blocks are inserted before .ns12 / .rd-turn, after the other Scene work blocks.
   renderCL is wrapped for the new mode. Every quotation must be an exact quotation of its scene (tools/check.mjs checks FF12, SQ12, GR12). */
function gw12S(){return gw12S.s||(gw12S.s={ff:{},sq:{}})}

/* ---------- False friends ---------- */
/* FF12[scene] items: w: the word, l: an exact line of that scene containing it, g: the scene's glossary key (its entry must exist),
   o: three possible senses, a: the sense that fits (index), m: the modern trap (index), n: why the modern sense misleads */
const FF12={
 "1.3":[
  {w:"owe",l:"You owe this strange intelligence, or why",g:"owe",o:["own; have","be in debt for","explain"],a:0,m:1,
   n:"‘owe’ often means ‘own’ in Shakespeare’s English. Macbeth is asking how the Witches come to have this strange knowledge, not what they are in debt for."},
  {w:"fantastical",l:"My thought, whose murder yet is but fantastical,",g:"fantastical",o:["frightening and violent","existing only in the imagination","wonderful and exciting"],a:1,m:2,
   n:"‘fantastical’ comes from the word fantasy: made up in the mind. Macbeth is saying the murder is so far only a thought, not a deed."}],
 "1.5":[
  {w:"mortal",l:"That tend on mortal thoughts, unsex me here,",g:"tend on mortal thoughts",o:["thoughts that never end","only human thoughts, not divine ones","deadly thoughts, and human ones"],a:2,m:1,
   n:"‘mortal’ can mean deadly as well as human. The modern sense, human, is only half of it, and the glossary notes both, so a careful answer can say that the spirits serve thoughts that are human and murderous at once."}],
 "1.7":[
  {w:"success",l:"With his surcease, success: that but this blow",g:"success",o:["winning, or doing well","a person who has become famous","what follows afterwards; the outcome (as well as a good result)"],a:2,m:0,
   n:"the glossary gives both senses: a good outcome, and what follows after. Here the older one, what follows from the act, is easy to miss: Macbeth wants an outcome with no consequences, so the line is about results more than about winning."}],
 "2.1":[
  {w:"sensible",l:"Art thou not, fatal vision, sensible",g:"vision sensible",o:["showing good judgement","able to be felt or sensed","easily hurt"],a:1,m:0,
   n:"‘sensible’ here means able to be perceived by the senses. Macbeth is asking whether the dagger can be felt as well as seen."}],
 "3.1":[
  {w:"still",l:"Which still hath been both grave and prosperous,",g:"still",o:["without moving","even so","always"],a:2,m:0,
   n:"‘still’ often means ‘always’. Macbeth says Banquo’s advice has always been weighty and fortunate for the kingdom."}],
 "3.4":[
  {w:"admired",l:"With most admired disorder.",g:"admired",o:["carefully arranged","greatly respected","astonishing"],a:2,m:1,
   n:"‘admired’ comes from a word meaning to wonder at. Lady Macbeth calls the disorder astonishing, not impressive."}],
 "4.2":[
  {w:"doubt",l:"I doubt some danger does approach you nearly.",g:"doubt",o:["I fear","I am not sure that","I hope"],a:0,m:1,
   n:"‘doubt’ here means ‘fear’. The Messenger is warning Lady Macduff, not saying he is unsure."}],
 "4.3":[
  {w:"nice",l:"O, relation too nice, and yet too true.",g:"relation too nice",o:["pleasant","silly","exact; painfully precise"],a:2,m:0,
   n:"‘nice’ can mean precise. Macduff means the report is painfully exact."}],
 "5.1":[
  {w:"amazed",l:"My mind she has mated and amazed my sight.",g:"amazed",o:["delighted and surprised","bewildered","made very tired"],a:1,m:0,
   n:"‘amazed’ means bewildered, as if lost in a maze. What the Doctor has seen leaves his mind and sight confused."}]
};
const ff12Sc=id=>PLAY.find(s=>s.id===id);
function ff12Gl(id,g){const s=ff12Sc(id);const e=s&&s.g.find(x=>x[0]===g);return e?e[1]:""}
function ff12St(id,i){const o=gw12S().ff,k=id+"|"+i;return o[k]||(o[k]={pick:null,shown:false})}
function ff12HTML(id){const L=FF12[id];if(!L)return"";
 let h='<section class="sk12 ff12" aria-labelledby="ff12-h"><h4 id="ff12-h"><span class="sk12-pil" aria-hidden="true">≠</span>False friends</h4>'+
  '<p class="sk12-lead">Some words look modern but meant something else. Say what you think the word means here, then check.</p>';
 L.forEach((d,i)=>{const st=ff12St(id,i),done=st.shown||st.pick!=null;
  h+='<div class="sk12-card ff12-card"><p class="sk12-tag">A word to watch: <b>'+esc(d.w)+'</b></p><blockquote class="ff12-line">‘'+esc(d.l)+'’ <span class="sk12-sc">'+id+'</span></blockquote>'+
   '<p class="sk12-try" id="ff12-p-'+i+'">What does ‘'+esc(d.w)+'’ most likely mean here? Choose one first.</p>'+
   '<div role="group" aria-labelledby="ff12-p-'+i+'"><ul class="sk12-opts">'+d.o.map((t,j)=>'<li><button type="button" class="sk12-opt'+(done&&j===d.a?' ff12-right':'')+'" data-ff12="pick" data-ff12-i="'+i+'" data-ff12-o="'+j+'" aria-pressed="'+(st.pick===j)+'"'+(done?' disabled':'')+'>'+esc(t)+'</button></li>').join("")+'</ul></div>';
  if(!done)h+='<div class="sk12-row"><button type="button" class="btn" data-ff12="show" data-ff12-i="'+i+'">Just show me</button></div>';
  else{const fb=st.pick==null?"Here is the sense that fits.":st.pick===d.a?"Yes, that fits the line.":st.pick===d.m?"That is the modern meaning, and it is the usual trap.":"Not quite.";
   h+='<div class="ff12-res" id="ff12-res-'+i+'" role="region" aria-label="The sense in this line"><p class="sk12-fb'+(st.pick===d.a?' ok':'')+'">'+fb+'</p>'+
    '<p class="sk12-why"><b>Here it most likely means:</b> '+esc(d.o[d.a])+'.</p><p class="sk12-why">'+esc(d.n)+'</p>'+
    '<p class="sk12-why"><b>The glossary says:</b> '+esc(d.g)+' = '+esc(ff12Gl(id,d.g))+'. Switch Glosses to Tap or Margin in the reading controls to see it on the line.</p></div>'}
  h+='</div>'});
 return h+'<p class="sk12-note">Optional. Nothing is saved or marked. Senses are the usual ones in context, so check them against the line.</p></section>'}

/* ---------- Set the question ---------- */
/* SQ12[scene]: x: the extract (exact lines, [speaker, line]), f: words for ideas the extract invites (a light hint only),
   p: pool of six moments up to this scene [quotation, scene, note], q: one defensible question, m: two pool indexes it uses,
   why: a reading of how those two moments help (labelled as a reading) */
const SQ12={
 "1.7":{x:[["Macbeth","Prithee, peace."],["Macbeth","I dare do all that may become a man,"],["Macbeth","Who dares do more, is none."],["Lady Macbeth","What beast was’t then"],["Lady Macbeth","That made you break this enterprise to me?"],["Lady Macbeth","When you durst do it, then you were a man;"],["Lady Macbeth","And to be more than what you were, you would"],["Lady Macbeth","Be so much more the man."]],
  f:["lady macbeth","macbeth","man","manhood","persuade","persuasion","power","ambition","courage","control"],
  p:[["If chance will have me king, why chance may crown me,","1.3","Macbeth wishes the crown could come without a deed."],["Stars, hide your fires,","1.4","Macbeth hides his desire."],["look like the innocent flower,","1.5","Lady Macbeth plans how they will appear."],["Vaulting ambition, which o’er-leaps itself,","1.7","Macbeth says ambition is his only spur."],["But screw your courage to the sticking place,","1.7","She turns his fear into a task."],["We fail?","1.7","Her reply to his doubt."]],
  q:"How does Shakespeare present Lady Macbeth’s power over Macbeth?",m:[2,4],
  why:"A reading: in 1.5 the plan to ‘look like the innocent flower’ shows her directing him as soon as he arrives, and in 1.7 ‘screw your courage to the sticking place’ shows her turning that plan into pressure on him. Together with the extract, they let you say how her power works as well as that it exists."},
 "2.2":{x:[["Macbeth","I’ll go no more."],["Macbeth","I am afraid to think what I have done;"],["Macbeth","Look on’t again, I dare not."],["Lady Macbeth","Infirm of purpose,"],["Lady Macbeth","Give me the daggers. The sleeping and the dead"],["Lady Macbeth","Are but as pictures; ’tis the eye of childhood"],["Lady Macbeth","That fears a painted devil. If he do bleed,"],["Lady Macbeth","I’ll gild the faces of the grooms withal,"],["Lady Macbeth","For it must seem their guilt."]],
  f:["lady macbeth","macbeth","fear","guilt","blood","control","courage","murder","daggers"],
  p:[["look like the innocent flower,","1.5","She teaches him to hide the plan."],["But screw your courage to the sticking place,","1.7","She steadies him before the murder."],["Is this a dagger which I see before me,","2.1","His imagination takes over."],["Stars, hide your fires,","1.4","He hides his desires from the light."],["Still it cried, ‘Sleep no more’ to all the house;","2.2","He hears the consequences already."],["A little water clears us of this deed.","2.2","She believes the guilt can be washed away."]],
  q:"How does Shakespeare show Lady Macbeth taking control when Macbeth loses his nerve?",m:[1,5],
  why:"A reading: ‘screw your courage to the sticking place’ shows her steadying him before the murder, and ‘A little water clears us of this deed’ shows the same confidence afterwards. Set beside the extract, the two moments let you ask whether her control lasts."},
 "3.4":{x:[["Macbeth","Blood hath been shed ere now, i’th’ olden time,"],["Macbeth","Ere humane statute purged the gentle weal;"],["Macbeth","Ay, and since too, murders have been performed"],["Macbeth","Too terrible for the ear. The times have been,"],["Macbeth","That when the brains were out, the man would die,"],["Macbeth","And there an end. But now they rise again"],["Macbeth","With twenty mortal murders on their crowns,"],["Macbeth","And push us from our stools. This is more strange"],["Macbeth","Than such a murder is."]],
  f:["macbeth","blood","murder","guilt","ghost","fear","past","consequence","time"],
  p:[["Stars, hide your fires,","1.4","He wants the deed hidden."],["Is this a dagger which I see before me,","2.1","The first vision."],["Will all great Neptune’s ocean wash this blood","2.2","He cannot wash the guilt away."],["To be thus is nothing, but to be safely thus:","3.1","He is king, but not safe."],["It will have blood they say: blood will have blood:","3.4","Murder seems to demand more murder."],["Stepped in so far, that should I wade no more,","3.4","He cannot turn back."]],
  q:"How does Shakespeare present Macbeth’s fear that murder will not stay in the past?",m:[2,4],
  why:"A reading: in 2.2 ‘Will all great Neptune’s ocean wash this blood’ shows him learning that the deed cannot be undone, and ‘blood will have blood’ shows the fear spreading from one deed to the next. The extract is where he says the dead no longer stay dead."},
 "5.1":{x:[["Doctor","Foul whisperings are abroad. Unnatural deeds"],["Doctor","Do breed unnatural troubles. Infected minds"],["Doctor","To their deaf pillows will discharge their secrets."],["Doctor","More needs she the divine than the physician."],["Doctor","God, God forgive us all. Look after her,"],["Doctor","Remove from her the means of all annoyance,"],["Doctor","And still keep eyes upon her. So, goodnight."],["Doctor","My mind she has mated and amazed my sight."],["Doctor","I think, but dare not speak."]],
  f:["doctor","lady macbeth","guilt","secrets","sleep","conscience","unnatural","witness","speak"],
  p:[["A little water clears us of this deed.","2.2","She believes guilt can be washed away."],["Will all great Neptune’s ocean wash this blood","2.2","He fears it cannot."],["Infirm of purpose,","2.2","She criticises his weakness."],["look like the innocent flower,","1.5","She teaches how to hide."],["Stepped in so far, that should I wade no more,","3.4","He cannot go back."],["What’s done, cannot be undone.","5.1","She now says the opposite of her confidence."]],
  q:"How does Shakespeare use the Doctor to shape what the audience thinks of Lady Macbeth’s guilt?",m:[0,5],
  why:"A reading: ‘A little water clears us of this deed’ is her early belief that guilt can be washed away, and ‘What’s done, cannot be undone’ is where she loses it. The extract shows what an outside witness makes of that change."}
};
function sq12St(id){const o=gw12S().sq;return o[id]||(o[id]={txt:"",chk:[false,false,false,false],pick:[],hints:null,shown:false})}
const SQ_CHK=["It is about this extract and also reaches beyond it (a character, an idea or a method).","It is arguable: two sensible pupils could answer it differently.","I can find at least three details in the extract to use.","I can name two other moments that would help me answer it."];
function sq12Hints(id,txt){const d=SQ12[id],t=txt.trim(),low=t.toLowerCase(),out=[];
 if(!t)return["Write your question first. Even a rough one will do."];
 if(t.split(/\s+/).length<6)out.push("It is quite short. Try to say what the question asks about, and how.");
 if(!d.f.some(w=>low.includes(w)))out.push("It does not name a character or idea that this extract is about yet. Is there one you want to explore?");
 if(!/\b(how|why|to what extent|in what ways|explore|consider|discuss|show|present|use)\b/i.test(t))out.push("It does not yet say what to do with the idea (for example, how it is shown). An exam task can be a question or an instruction: either is fine here.");
 if(!out.length)out.push("The shape looks workable. Now check it against the four statements below. These are hints for you, not marks.");
 return out}
function sq12HTML(id){const d=SQ12[id];if(!d)return"";const st=sq12St(id);
 let h='<section class="sk12 sq12" data-sq12-id="'+id+'" aria-labelledby="sq12-h"><h4 id="sq12-h"><span class="sk12-pil" aria-hidden="true">?</span>Set the question</h4>'+
  '<p class="sk12-lead">Exam practice often starts from a question someone else wrote. Try writing one: it makes you notice what an extract is really about.</p>'+
  '<div class="sk12-card"><p class="sk12-step">1. The extract <span class="sk12-count">'+id+'</span></p><div class="sq12-x">'+d.x.map(r=>'<p class="sq12-l"><b>'+esc(r[0])+'</b> '+esc(r[1])+'</p>').join("")+'</div></div>'+
  '<div class="sk12-card"><p class="sk12-step">2. Write an exam-style question</p><label class="sk12-try" for="sq12-in">Write one question (or instruction) that could be answered from this extract and from the play as a whole.</label>'+
  '<textarea id="sq12-in" data-sq12-in rows="2" placeholder="How does Shakespeare…">'+esc(st.txt)+'</textarea>'+
  '<div class="sk12-row"><button type="button" class="btn" data-sq12="hint">Check the shape</button></div>'+
  (st.hints?'<ul class="sk12-moves" id="sq12-hints" role="region" aria-label="Hints about the shape of your question">'+st.hints.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':'')+
  '<p class="sk12-lab">Check your own question</p><ul class="sk12-opts">'+SQ_CHK.map((t,i)=>'<li><button type="button" class="sk12-opt sq12-chk" data-sq12="chk" data-sq12-i="'+i+'" aria-pressed="'+st.chk[i]+'">'+(st.chk[i]?'✓ ':'')+esc(t)+'</button></li>').join("")+'</ul></div>'+
  '<div class="sk12-card"><p class="sk12-step">3. Pick two moments</p><p class="sk12-try" id="sq12-pp">Which two other moments, up to this scene, would help you answer your question best? Choose two.</p>'+
  '<div role="group" aria-labelledby="sq12-pp"><ul class="sk12-pool">'+d.p.map((p,i)=>'<li><span class="sk12-qt">'+esc(p[0])+'</span><span class="sk12-sc">'+p[1]+' · '+esc(p[2])+'</span><button type="button" class="btn sq12-pk" data-sq12="pick" data-sq12-i="'+i+'" aria-pressed="'+st.pick.includes(i)+'">'+(st.pick.includes(i)?'Chosen':'Choose')+'</button></li>').join("")+'</ul></div>'+
  '<p class="sk12-count">'+st.pick.length+' of 2 chosen</p></div>';
 if(!st.shown)h+='<div class="sk12-row"><button type="button" class="btn" data-sq12="show">Compare with one defensible choice</button></div>';
 else{const m=d.m,hit=st.pick.filter(i=>m.includes(i)).length;
  h+='<div class="sk12-card sq12-sug" id="sq12-sug" role="region" aria-label="One defensible choice"><p class="sk12-lab sk12-lab-a">One defensible choice (not the only one)</p><p class="sk12-step">'+esc(d.q)+'</p>'+
   '<ul class="sk12-notes sk12-red">'+m.map(i=>'<li><q class="sk12-qt">'+esc(d.p[i][0])+'</q><span class="sk12-sc">'+d.p[i][1]+'</span></li>').join("")+'</ul><p class="sk12-why">'+esc(d.why)+'</p>'+
   '<p class="sk12-note">'+(st.pick.length===2?'You chose '+hit+' of the same 2 moments. A different pair can be just as good if you can say how each one helps answer your question.':'Choose two moments of your own to compare them with this pair.')+
   ' This is practice at shaping a question. It is not a real exam question, and nothing here is marked.</p></div>';
  h+='<div class="sk12-row"><button type="button" class="btn" data-sq12="copy">Copy mine</button><button type="button" class="btn" data-sq12="again">Start again</button><span class="sk12-note">Optional. Nothing is saved or marked.</span></div>'}
 return h+'</section>'}

/* ---------- mounting in the Read view ---------- */
function gw12Mount(){if(typeof S==="undefined"||S.view!=="read")return;const id=PLAY[R.si]&&PLAY[R.si].id;if(!id)return;
 const pg=document.querySelector("#read-body .rd-page");if(!pg)return;pg.querySelectorAll(":scope > .tk12[data-tk12^=gw-]").forEach(e=>e.remove());
 const at=pg.querySelector(":scope > .ns12")||pg.querySelector(":scope > .rd-turn");
 let h="";if(FF12[id])h+=tk12Wrap("gw-ff-"+id,"False friends","Words that look modern but are not.",ff12HTML(id));
 if(SQ12[id]&&YR.get()!==9)h+=tk12Wrap("gw-sq-"+id,"Set the question","Write an exam-style question on this extract.",sq12HTML(id));
 if(!h)return;if(at)at.insertAdjacentHTML("beforebegin",h);else pg.insertAdjacentHTML("beforeend",h)}
{const _gw=renderRead;renderRead=function(){const v=_gw.apply(this,arguments);gw12Mount();return v}}
function gw12Redo(box,html,cls,focusSel){box.outerHTML=html;const nb=document.querySelector("."+cls);if(!nb)return;
 const f=focusSel.split("|").map(q=>nb.querySelector(q)).find(Boolean)||nb.querySelector("h4");
 if(f){if(!/^(BUTTON|TEXTAREA)$/.test(f.tagName))f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-sq12-in")){const b=t.closest(".sq12");if(b)sq12St(b.dataset.sq12Id).txt=t.value}});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-ff12],[data-sq12]");if(!b)return;
 const id=PLAY[R.si]&&PLAY[R.si].id;
 if(b.hasAttribute("data-ff12")){const box=b.closest(".ff12");if(!box||!FF12[id])return;const i=+b.dataset.ff12I,st=ff12St(id,i),d=FF12[id][i];
  if(b.dataset.ff12==="pick")st.pick=+b.dataset.ff12O;else st.shown=true;
  gw12Redo(box,ff12HTML(id),"ff12","#ff12-res-"+i);announce(st.pick==null?"The sense that fits: "+d.o[d.a]:(st.pick===d.a?"Yes. ":"")+"Here it most likely means: "+d.o[d.a]);return}
 const box=b.closest(".sq12");if(!box)return;const sid=box.dataset.sq12Id,st=sq12St(sid),k=b.dataset.sq12,redo=f=>gw12Redo(box,sq12HTML(sid),"sq12",f);
 const ta=box.querySelector("textarea");if(ta)st.txt=ta.value;
 if(k==="hint"){st.hints=sq12Hints(sid,st.txt);redo("#sq12-hints");announce(st.hints.join(" "));return}
 if(k==="chk"){const i=+b.dataset.sq12I;st.chk[i]=!st.chk[i];redo('[data-sq12="chk"][data-sq12-i="'+i+'"]');return}
 if(k==="pick"){const i=+b.dataset.sq12I;if(st.pick.includes(i))st.pick=st.pick.filter(x=>x!==i);else{st.pick.push(i);if(st.pick.length>2)st.pick.shift()}
  redo('[data-sq12="pick"][data-sq12-i="'+i+'"]');announce(st.pick.length+" of 2 moments chosen.");return}
 if(k==="show"){st.shown=true;redo("#sq12-sug");announce("One defensible choice: "+SQ12[sid].q);return}
 if(k==="again"){delete gw12S().sq[sid];redo("#sq12-in");return}
 if(k==="copy"){const d=SQ12[sid],v=[st.txt.trim(),st.pick.map(i=>'‘'+d.p[i][0]+'’ ('+d.p[i][1]+')').join("; ")].filter(Boolean).join("\n");if(!v){if(ta)ta.focus();return}copyText(v,b)}});

/* ---------- Group card (Classroom) ---------- */
/* GR12[scene]: x: the passage ([speaker, line], exact), q: a discussion question (not an exam question), r: two readings (each begins
   "A reading"), c: a counter-example to test both, role: [reader, director, sceptic, editor] prompts for this passage */
const GR_ROLES=[["Reader","reads"],["Director","stages"],["Sceptic","questions"],["Editor","decides"]];
const GR12={
 "3.4":{x:[["Lady Macbeth","Feed, and regard him not. [to Macbeth] Are you a man?"],["Macbeth","Ay, and a bold one, that dare look on that"],["Macbeth","Which might appal the devil."],["Lady Macbeth","O, proper stuff."],["Lady Macbeth","This is the very painting of your fear:"],["Lady Macbeth","This is the air-drawn dagger which you said"],["Lady Macbeth","Led you to Duncan. O, these flaws and starts,"],["Lady Macbeth","Imposters to true fear, would well become"],["Lady Macbeth","A woman’s story at a winter’s fire,"],["Lady Macbeth","Authorized by her grandam. Shame itself."],["Lady Macbeth","Why do you make such faces? When all’s done"],["Lady Macbeth","You look but on a stool."]],
  q:"How is Lady Macbeth trying to control the room, and is it working?",
  r:["A reading: she is managing two audiences at once. ‘Feed, and regard him not’ tells the guests to look away, while ‘You look but on a stool’ tells Macbeth what they can see.",
     "A reading: she repeats the pressure that worked in 1.7, but it no longer works. ‘Are you a man?’ and ‘Shame itself’ are the same weapons, and Macbeth answers back instead of giving way."],
  c:"To test both readings, add the lines after the Ghost leaves: ‘What? Quite unmanned in folly.’ and ‘Fie, for shame.’ Is she still managing him, or has she run out of ways to?",
  c1:["What? Quite unmanned in folly.","Fie, for shame."],
  role:["Read the passage aloud twice. The second time, lean hard on one word in Lady Macbeth’s speech. Which word, and why?","Stage the moment. Where does she stand, who can hear her, and who do the lords look at? Decide, and point to a line that supports it.","Find the weakest point in the group’s reading. What would someone who disagrees say about ‘You look but on a stool’?","Write one sentence the group agrees on, using a quotation of five words or fewer. Cut anything the lines cannot prove."]},
 "1.7":{x:[["Macbeth","I dare do all that may become a man,"],["Macbeth","Who dares do more, is none."],["Lady Macbeth","What beast was’t then"],["Lady Macbeth","That made you break this enterprise to me?"],["Lady Macbeth","When you durst do it, then you were a man;"],["Lady Macbeth","And to be more than what you were, you would"],["Lady Macbeth","Be so much more the man."]],
  q:"What happens to the word ‘man’ between Macbeth’s speech and hers?",
  r:["A reading: Macbeth uses ‘man’ as a limit (‘all that may become a man’), and Lady Macbeth turns it into a test of daring. Whoever controls the meaning of the word controls the argument.",
     "A reading: she uses his own word against him, so refusing the murder counts as failing to be a man. The word stays the same but its meaning has moved, and he does not challenge it."],
  c:"To test both readings, add Macbeth’s next words: ‘If we should fail?’ Does he sound persuaded, or still worried?",
  c1:["If we should fail?"],
  role:["Read the exchange aloud. Which word does each speaker repeat, and who has the last word?","Stage the two of them: close or far apart, one still, one moving? Choose one arrangement and defend it with a line.","Is Macbeth really persuaded here, or worn down? Find a line that supports each, and decide which is stronger.","Write one sentence the group agrees on about ‘man’, using a quotation of five words or fewer. Cut anything the lines cannot prove."]}
};
function gr12St(){if(!CL.gr||typeof CL.gr!=="object")CL.gr={sc:"3.4",k:0};return CL.gr}
function gr12List(){return Object.keys(GR12).filter(id=>{try{return scIn(id)}catch(e){return true}})}
function gr12HTML(){const L=gr12List();
 if(!L.length)return '<div class="qz-card board gr12"><p class="qz-kind">Group card</p><p class="pl-main">Move “We have read up to” to 1.7 or later to use the group card.</p></div>';
 const st=gr12St();if(!L.includes(st.sc)){st.sc=L[0];st.k=0}const d=GR12[st.sc],k=st.k;
 const lines=d.x.map(r=>'<p class="gr12-l"><b>'+esc(r[0])+'</b> '+esc(r[1])+'</p>').join("");
 const steps=["Passage","Question","Readings","Counter-example"];
 let h='<div class="qz-card board gr12" data-gr12-box><div class="gr12-stage"><p class="qz-kind">Group card · '+st.sc+'</p>'+
  '<div class="q-actions"><span class="mono">Scene</span>'+L.map(id=>'<button type="button" class="pick" data-gr12="sc" data-gr12-v="'+id+'" aria-pressed="'+(id===st.sc)+'">'+id+'</button>').join("")+'</div>'+
  '<ol class="ls-dots gr12-dots" aria-label="Reveal steps">'+steps.map((s,i)=>'<li><button type="button" class="'+(i===k?"on":i<k?"done":"")+'" data-gr12="go" data-gr12-v="'+i+'" aria-current="'+(i===k?"step":"false")+'">'+(i+1)+' <span>'+s+'</span></button></li>').join("")+'</ol>'+
  '<div class="gr12-pass" id="gr12-pass" tabindex="-1">'+lines+'</div>'+
  (k>=1?'<p class="gr12-qq"><span class="sk12-tag">Discuss</span>'+esc(d.q)+'</p>':'')+
  (k>=2?'<div class="gr12-rd"><p class="sk12-tag">Two readings (readings, not facts)</p>'+d.r.map(x=>'<p class="gr12-r">'+esc(x)+'</p>').join("")+'</div>':'')+
  (k>=3?'<div class="gr12-cx"><p class="sk12-tag">A counter-example to test them</p><p class="gr12-r">'+esc(d.c)+'</p></div>':'')+
  '<div class="q-actions ls-nav"><button type="button" class="btn" data-gr12="back"'+(k?"":" disabled")+'>← Back</button><button type="button" class="btn red" data-gr12="next"'+(k<3?"":" disabled")+'>'+(k<3?"Next: "+steps[k+1]+" →":"All revealed")+'</button>'+
  '<button type="button" class="btn" data-gr12="print">Print the role cards</button></div>'+
  '<p class="sk12-note">Keys: → or R to reveal the next step, ← to go back. Switch on Present for bigger text on the board.</p></div>'+
  '<div class="gr12-sheet"><div class="gr12-pr"><p class="qz-kind">Group card · '+st.sc+'</p><div class="gr12-pass">'+lines+'</div><p class="gr12-qq"><span class="sk12-tag">Discuss</span>'+esc(d.q)+'</p></div>'+
  '<p class="sk12-tag gr12-roles-h">The four roles: one each, then swap</p><div class="gr12-roles">'+GR_ROLES.map((r,i)=>'<div class="gr12-role"><p class="gr12-rn">'+(i+1)+'. '+r[0]+'</p><p>'+esc(d.role[i])+'</p></div>').join("")+'</div>'+
  '<p class="sk12-note gr12-pr">Not an exam question: a discussion question for a group. Readings are readings, so test them against the words.</p></div></div>';
 return h}
function gr12Redo(focus,alt){const m=$("#cl-main");if(!m)return;m.innerHTML=gr12HTML();const f=(focus&&m.querySelector(focus))||(alt&&m.querySelector(alt));if(f){try{f.focus({preventScroll:true})}catch(e){}}}
{const _rc=renderCL;renderCL=function(){if(CL.mode==="group"){const m=$("#cl-main");if(m){m.innerHTML=gr12HTML();return}}return _rc.apply(this,arguments)}}
if(!CL_MODES.some(m=>m[0]==="group")){const i=CL_MODES.findIndex(m=>m[0]==="disc");CL_MODES.splice(i<0?CL_MODES.length:i+1,0,["group","Group card"])}
function gr12Step(d){const st=gr12St(),n=Math.max(0,Math.min(3,st.k+d));if(n===st.k)return;st.k=n;gr12Redo('[data-gr12="next"]:not([disabled])',' [data-gr12="back"]');announce(["The passage","The question","Two readings","A counter-example"][n])}
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-gr12]");if(!b)return;const a=b.dataset.gr12,st=gr12St();ev.stopImmediatePropagation();
 if(a==="sc"){st.sc=b.dataset.gr12V;st.k=0;gr12Redo('[data-gr12="sc"][aria-pressed="true"]')}
 else if(a==="go"){st.k=+b.dataset.gr12V;gr12Redo('[data-gr12="go"][aria-current="step"]')}
 else if(a==="next")gr12Step(1);else if(a==="back")gr12Step(-1);
 else if(a==="print"){const r=document.documentElement;r.classList.add("print-board","print-gr");setTimeout(()=>{window.print();setTimeout(()=>r.classList.remove("print-board","print-gr"),400)},60)}},true);
document.addEventListener("keydown",ev=>{if(S.view!=="classroom"||CL.mode!=="group"||ev.metaKey||ev.ctrlKey||ev.altKey)return;const tg=ev.target;
 if(tg.closest&&tg.closest("input,textarea,select,[contenteditable]"))return;if(document.querySelector("dialog[open]"))return;
 const k=ev.key.toLowerCase();if(k==="arrowright"||k==="r"){gr12Step(1);ev.preventDefault();ev.stopImmediatePropagation()}else if(k==="arrowleft"){gr12Step(-1);ev.preventDefault();ev.stopImmediatePropagation()}},true);
