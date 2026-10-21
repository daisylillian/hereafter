/* ================= DRAFT, REVISE, COMPARE (Plan: one paragraph, one revision task) ================= */
/* Under the Plan grid (Plan view) a "Draft, revise, compare" block:
   1. Draft one paragraph for the question on the page.
   2. One revision task, picked by a quick check of the draft (no quotation → add one; a quotation but no single word looked at
      → zoom in on a word; nothing hedged → qualify the claim; no other moment → link across the play; otherwise sharpen the
      opening). The check is a guess by pattern, not marking, so the pupil can ask for a different task. The revision box starts
      as a copy of the draft.
   3. Draft and revision side by side, with words added and taken out marked, a self-check question for the task, and Copy.
   renderPlanOut is wrapped (not edited) and the block goes straight after .plan-grid. Nothing is stored: state lives in rv12S()
   for this visit only, one entry per question (extract + focus). Own clicks: data-rv12="task|other|compare|again|back|new|copy";
   boxes: data-rv12-in="d|r". */
/* RV12T task: [id, name, what to do, a model move, the self-check after, test: true when the draft seems to need this task] */
const RV12T=[
 ["quote","Add a quotation","Put in one short quotation from the extract (a few words is enough), inside quotation marks, and say who says it.","Lady Macbeth calls on the spirits to ‘unsex me here’.","Is there now a short quotation, in quotation marks, that backs up your point?",
  t=>!/(^|[\s(])['‘][^'‘’]{2,}['’]|["“][^"”]{2,}["”]/.test(t)],
 ["zoom","Zoom in on one word","Pick one word from your quotation and say what it suggests, and why Shakespeare might have chosen it over a plainer word.","The verb ‘unsex’ suggests she wants to be rid of anything gentle in her, as if it could be taken off.","Do you now name one word and say what it suggests?",
  t=>!/\b(the|this|that) (word|words|verb|noun|adjective|adverb|phrase|image|imagery|metaphor|simile|command|question)\b/i.test(t)],
 ["hedge","Qualify your claim","Find your most certain sentence. Make it a reading rather than a fact (‘suggests’, ‘could be read as’), or add ‘but’ and what complicates it.","This could be read as strength, but her need to call on spirits suggests she does not feel it yet.","Does your claim now leave room for another reading, or for the evidence against it?",
  t=>!/\b(perhaps|might|may|could|suggests?|implies|imply|seems?|possibly|arguably|can be read|could be read|but|however|although|though)\b/i.test(t)],
 ["link","Link across the play","Add one sentence that connects this moment to an earlier or later one, and say what has changed.","By 5.1 the woman who wanted to be unsexed is sleepwalking, unable to wash her hands clean.","Is there now a sentence that joins this moment to another one in the play?",
  t=>!/\b(later|earlier|by the end|at the start|at first|in act|act (one|two|three|four|five|[1-5])|scene|[1-5]\.[1-9])\b/i.test(t)],
 ["sharpen","Sharpen your opening","Rewrite your first sentence so it answers the question directly, in your own words, before any evidence.","Shakespeare presents Lady Macbeth as someone who has to work hard to make herself cruel.","Does your first sentence now answer the question on its own?",
  ()=>true]];
const rv12Key=()=>P.e+":"+P.f;
function rv12S(){const all=rv12S.all||(rv12S.all={}),k=rv12Key();return all[k]||(all[k]={step:1,d:"",r:"",t:null,msg:""})}
const rv12Words=t=>t.trim().split(/\s+/).filter(Boolean);
/* the first task the draft seems to need */
function rv12Pick(d){const i=RV12T.findIndex(x=>x[5](d));return i<0?RV12T.length-1:i}
/* words added (in the revision) and taken out (from the draft), by a longest-common-subsequence over words */
function rv12Diff(a,b){const A=rv12Words(a),B=rv12Words(b);if(A.length*B.length>360000)return[A.map(w=>[w,0]),B.map(w=>[w,0]),1];
 const n=A.length,m=B.length,L=Array.from({length:n+1},()=>new Uint16Array(m+1)),k=w=>w.toLowerCase().replace(/[^a-z0-9’']/g,"");
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=k(A[i])===k(B[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const da=[],db=[];let i=0,j=0;while(i<n&&j<m){if(k(A[i])===k(B[j])){da.push([A[i++],0]);db.push([B[j++],0])}else if(L[i+1][j]>=L[i][j+1])da.push([A[i++],1]);else db.push([B[j++],1])}
 while(i<n)da.push([A[i++],1]);while(j<m)db.push([B[j++],1]);return[da,db]}
const rv12Mark=(L,tag)=>L.map(([w,c])=>c?'<'+tag+'>'+esc(w)+'</'+tag+'>':esc(w)).join(" ");
function rv12HTML(){const s=rv12S(),T=s.t!=null?RV12T[s.t]:null;
 let h='<section class="rv12" aria-labelledby="rv12-h"><h3 id="rv12-h"><span class="rv12-pil" aria-hidden="true">✎</span>Draft, revise, compare</h3>'+
  '<p class="rv12-lead">Write one paragraph for the question above, take one revision task, then see the two versions side by side.</p>'+
  '<ol class="rv12-steps" aria-label="Steps">'+["Draft","One task","Compare"].map((x,i)=>'<li'+(s.step===i+1?' aria-current="step"':'')+'>'+(i+1)+' · '+x+'</li>').join("")+'</ol>';
 if(s.step===1){h+='<label class="rv12-lab" for="rv12-d">Your draft paragraph</label>'+
   '<textarea id="rv12-d" data-rv12-in="d" rows="7" placeholder="Make a point that answers the question, back it with a short quotation, say what its words do, and link it to the question.">'+esc(s.d)+'</textarea>'+
   (s.msg?'<p class="rv12-msg" role="status">'+esc(s.msg)+'</p>':'')+
   '<div class="rv12-row"><button type="button" class="btn red" data-rv12="task">Give me one revision task</button><span class="rv12-note">Not saved: copy your work before you leave the page.</span></div>'}
 else if(s.step===2){const auto=rv12Pick(s.d)===s.t;
  h+='<div class="rv12-task"><p class="rv12-tag">Your revision task</p><p class="rv12-tn">'+esc(T[1])+'</p><p>'+esc(T[2])+'</p>'+
   '<p class="rv12-eg"><span class="rv12-tag">For example (about Lady Macbeth)</span>'+esc(T[3])+'</p>'+
   '<p class="rv12-why">'+(auto?(T[0]==="sharpen"?'Your draft already does the other four things this checks for, so this task is about the opening.':'Chosen by a quick check of your draft, not by marking. If it has missed something you did, ask for a different task.'):'You chose this task.')+'</p></div>'+
  '<label class="rv12-lab" for="rv12-r">Your revision (it starts as a copy of your draft)</label>'+
  '<textarea id="rv12-r" data-rv12-in="r" rows="8">'+esc(s.r)+'</textarea>'+
  '<div class="rv12-row"><button type="button" class="btn red" data-rv12="compare">Compare the two</button><button type="button" class="btn" data-rv12="other">A different task</button><button type="button" class="btn" data-rv12="back">Back to my draft</button></div>'}
 else{const [da,db,rough]=rv12Diff(s.d,s.r),same=rv12Words(s.d).join(" ")===rv12Words(s.r).join(" "),added=db.filter(x=>x[1]).length,cut=da.filter(x=>x[1]).length;
  h+='<div class="rv12-two"><div class="rv12-col"><p class="rv12-tag">Your draft</p><p class="rv12-txt">'+rv12Mark(da,"del")+'</p></div>'+
   '<div class="rv12-col rv12-new"><p class="rv12-tag">Your revision · '+esc(T[1].toLowerCase())+'</p><p class="rv12-txt">'+rv12Mark(db,"ins")+'</p></div></div>'+
   '<p class="rv12-sum">'+(rough?'Too long to mark word by word: compare the two by eye.':added||cut?(added?added+' word'+(added===1?'':'s')+' added':'')+(added&&cut?', ':'')+(cut?cut+' taken out':'')+'. Added words are underlined in red; words taken out are struck through.':same?'The two versions are the same. Go back and make the change the task asks for.':'Only punctuation or capital letters have changed.')+'</p>'+
   '<p class="rv12-check"><span class="rv12-tag">Check it yourself</span>'+esc(T[4])+'</p>'+
   '<div class="rv12-row"><button type="button" class="btn red" data-rv12="copy">Copy my revision</button><button type="button" class="btn" data-rv12="again">One more task</button><button type="button" class="btn" data-rv12="back">Back to the revision</button><button type="button" class="btn" data-rv12="new">Start a new draft</button><span class="rv12-note">Not saved.</span></div>'}
 return h+'</section>'}
function rv12Mount(){const out=$("#plan-out");if(!out)return;const old=out.querySelector(":scope > .rv12");if(old)old.remove();
 const g=out.querySelector(":scope > .plan-grid");if(g)g.insertAdjacentHTML("afterend",rv12HTML());else out.insertAdjacentHTML("beforeend",rv12HTML())}
{const _rpo=renderPlanOut;renderPlanOut=function(){const v=_rpo.apply(this,arguments);rv12Mount();return v}}
function rv12Redo(focusSel){const box=document.querySelector("#plan-out > .rv12");if(!box)return;box.outerHTML=rv12HTML();
 const nb=document.querySelector("#plan-out > .rv12"),f=nb&&(nb.querySelector(focusSel)||nb.querySelector("h3"));
 if(f){if(!/^(BUTTON|TEXTAREA)$/.test(f.tagName))f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
document.addEventListener("input",ev=>{const t=ev.target;if(!(t instanceof Element)||!t.hasAttribute("data-rv12-in"))return;const s=rv12S();if(t.getAttribute("data-rv12-in")==="d")s.d=t.value;else s.r=t.value});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-rv12]");if(!b||!b.closest(".rv12"))return;const s=rv12S(),k=b.dataset.rv12;s.msg="";
 if(k==="task"){if(rv12Words(s.d).length<20){s.msg="Write a little more first: about three sentences, so there is something to revise.";rv12Redo("textarea");return}
  s.t=rv12Pick(s.d);s.r=s.d;s.step=2;rv12Redo(".rv12-tn");announce("Your revision task: "+RV12T[s.t][1]+". "+RV12T[s.t][2]);return}
 if(k==="other"){s.t=(s.t+1)%RV12T.length;rv12Redo(".rv12-tn");announce("A different task: "+RV12T[s.t][1]+". "+RV12T[s.t][2]);return}
 if(k==="compare"){s.step=3;rv12Redo(".rv12-two");announce("Your draft and your revision, side by side.");return}
 if(k==="again"){const was=s.t;s.d=s.r;s.t=rv12Pick(s.d);if(s.t===was)s.t=(was+1)%RV12T.length;s.r=s.d;s.step=2;rv12Redo(".rv12-tn");announce("Your revision is now the draft. Next task: "+RV12T[s.t][1]+".");return}
 if(k==="back"){s.step=s.step===3?2:1;rv12Redo("textarea");return}
 if(k==="new"){rv12S.all[rv12Key()]={step:1,d:"",r:"",t:null,msg:""};rv12Redo("textarea");return}
 if(k==="copy"){const v=s.r.trim();if(v)copyText(v,b)}});
