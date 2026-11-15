/* ================= REMEMBERED LINE, NEW QUESTION (Know view, GCSE) ================= */
/* A well-known organiser quotation (KOQ[10], by number, so no quotation is retyped) with a question the pupil has probably not
   prepared an essay on. The line is shown as word buttons: choose the exact words that make it relevant to THIS question, then
   see a suggested selection and a short reading. Roadmap G16. GCSE only (returns early in Year 9). First reading offers only
   quotations from scenes reached. Nothing is saved: state lives in rq12S() for this visit. Readings are readings, not facts,
   and nothing here is an AQA rule. Choices are never scored: the suggestion is one defensible selection.
   renderKnow is wrapped again (after CB12's wrap in wholeplay.js). Own clicks: data-rq12 (+ data-rq12-i); box: data-rq12-in.
   tools/check.mjs checks the quotations, the suggested words (exact words of the line) and every ‘quoted’ phrase in the notes. */
/* RQ12 item: n: GCSE organiser quotation number (KOQ[10]), q: the question (a neutral premise), w: suggested words (exact,
   in order, from the quotation), why: a reading of why those words (any ‘quoted’ phrase must be in the play) */
const RQ12=[
 {n:2,q:"How does Shakespeare present the way power depends on secrecy?",w:["hide your fires","Let not light see"],
  why:"A reading: Macbeth speaks this as an aside, so only the audience hears it. ‘hide your fires’ and ‘Let not light see’ are both commands about concealment, so the words that matter for a question about secrecy and power are the ones that ask for darkness, not the ones about his desires."},
 {n:7,q:"How does Shakespeare present the danger of trusting what other people appear to be?",w:["no art","mind’s construction in the face"],
  why:"A reading: Duncan says it about the traitor he has just lost, and then Macbeth walks in. ‘no art’ admits that faces cannot be read, and ‘mind’s construction in the face’ names the very thing he gets wrong, so these words carry a question about trust."},
 {n:10,q:"How does Shakespeare show the difference between Macbeth and Lady Macbeth straight after the murder?",w:["A little water","this deed"],
  why:"A reading: ‘A little water’ makes the consequences sound small, and ‘this deed’ avoids saying murder. Set against Macbeth’s fear in the same scene, those two choices of word show her calm, so they answer a question about difference between the two."},
 {n:12,q:"How does Shakespeare make the audience uneasy at the very start of the play?",w:["Fair is foul","foul is fair"],
  why:"A reading: the line turns every value upside down, and says so twice in a single balanced sentence. The whole line works for this question, but the two halves, ‘Fair is foul’ and ‘foul is fair’, are the words where the unease sits."},
 {n:15,q:"How does Shakespeare present Banquo as a man who thinks before he acts?",w:["The instruments of darkness"],
  why:"A reading: where Macbeth wants to believe the Witches, Banquo gives them a name that is a warning. ‘The instruments of darkness’ shows him weighing what he has heard before he accepts it, which is the part of the line that answers a question about caution."},
 {n:17,q:"How does Shakespeare use the human body to talk about Scotland?",w:["Bleed, bleed","poor country"],
  why:"A reading: the country is spoken to as if it were a wounded person. ‘Bleed, bleed’ gives it a body that can be hurt, and ‘poor country’ asks for pity, so these words matter for a question about the body."}];
function rq12S(){return rq12S.s||(rq12S.s={i:0,by:{}})}
const rq12Q=n=>(KOQ[10]||[]).find(x=>x.n===n);
function rq12List(){return RQ12.map((x,i)=>i).filter(i=>{const q=rq12Q(RQ12[i].n);if(!q)return false;try{return frSiOk(SCI[q.sc])}catch(e){return true}})}
const rq12N=t=>String(t).toLowerCase().replace(/[^a-z’']/g,"");
function rq12Tok(q){return String(q).split(/\s+/).filter(x=>x&&x!=="/")}
/* the word positions of each suggested phrase, matched on plain words so punctuation does not matter */
function rq12Sug(d,toks){const set=new Set(),n=toks.map(rq12N);
 d.w.forEach(p=>{const pw=p.split(/\s+/).map(rq12N);for(let i=0;i+pw.length<=n.length;i++)if(pw.every((w,j)=>n[i+j]===w)){pw.forEach((w,j)=>set.add(i+j));break}});return set}
function rq12St(){const s=rq12S();let st=s.by[s.i];if(!st)st=s.by[s.i]={sel:[],shown:false,txt:""};return st}
function rq12HTML(){if(YR.get()===9)return"";const L=rq12List();if(!L.length)return"";const s=rq12S();
 if(!L.includes(s.i))s.i=L[0];
 const d=RQ12[s.i],q=rq12Q(d.n),st=rq12St(),toks=rq12Tok(q.q),sug=rq12Sug(d,toks),sel=new Set(st.sel);
 let h='<section class="sk12 rq12" aria-labelledby="rq12-h"><h4 id="rq12-h"><span class="sk12-pil" aria-hidden="true">?</span>Remembered line, new question</h4>'+
  '<p class="sk12-lead">You may know this line well. The exam question is not always the one you prepared. Start from the question, and choose only the words that help to answer it.</p>'+
  '<div class="sk12-card"><p class="sk12-step">The question <span class="sk12-count">'+esc(q.sp)+' · '+esc(q.sc)+'</span></p><p class="rq12-q" id="rq12-qq">'+esc(d.q)+'</p>'+
  '<p class="sk12-try" id="rq12-tw">Which exact words in the line help to answer it? Choose as many or as few as you need.</p>'+
  '<div class="rq12-line" role="group" aria-labelledby="rq12-tw">'+toks.map((w,i)=>'<button type="button" class="rq12-w'+(st.shown&&sug.has(i)?' rq12-sg':'')+'" data-rq12="w" data-rq12-i="'+i+'" aria-pressed="'+sel.has(i)+'">'+esc(w)+'</button>').join(" ")+'</div>'+
  '<p class="sk12-note">The line is ‘'+esc(q.q.replace(/ \/ /g," "))+'’ ('+esc(q.sc)+'). Lines are from the play, so you can check them in the text.</p>';
 if(!st.shown)h+='<div class="sk12-row"><button type="button" class="btn" data-rq12="show">Show a suggested selection</button></div>';
 else h+='<div class="rq12-sug" id="rq12-sug" role="region" aria-label="A suggested selection"><p class="sk12-lab sk12-lab-a">A suggested selection (not the only one)</p><ul class="sk12-notes sk12-red">'+
  d.w.map(p=>'<li><q class="sk12-qt">'+esc(p)+'</q></li>').join("")+'</ul><p class="sk12-why">'+esc(d.why)+'</p>'+
  '<p class="sk12-note">The words marked in the line are the suggestion, shown by an underline as well as a colour. Another selection can be defended if you can say how the words answer the question.</p>'+
  '<p class="sk12-note"><b>Before you write:</b> start from the question, not from an explanation you learned for another essay. Say what these words do for this question, then link back to it.</p></div>';
 h+='<label class="sk12-try" for="rq12-in">Optional: one sentence that uses your chosen words to answer the question.</label>'+
  '<textarea id="rq12-in" data-rq12-in rows="3" placeholder="Write one sentence…">'+esc(st.txt)+'</textarea>'+
  '<div class="sk12-row"><button type="button" class="btn" data-rq12="copy">Copy mine</button>'+(L.length>1?'<button type="button" class="btn" data-rq12="next">Another line</button><span class="sk12-count">'+(L.indexOf(s.i)+1)+' of '+L.length+'</span>':'')+
  '<span class="sk12-note">Optional. Nothing is saved or marked.</span></div></div></section>';
 return h}
function rq12Mount(){if(typeof S==="undefined"||S.view!=="know")return;const kb=$("#know-body");if(!kb)return;const old=kb.querySelector(":scope > .rq12");if(old)old.remove();
 const h=rq12HTML();if(!h)return;const cb=kb.querySelector(":scope > .cb12"),note=kb.querySelector(":scope > .ko-note");
 if(cb)cb.insertAdjacentHTML("afterend",h);else if(note)note.insertAdjacentHTML("beforebegin",h);else kb.insertAdjacentHTML("beforeend",h)}
{const _rq=renderKnow;renderKnow=function(){const v=_rq.apply(this,arguments);rq12Mount();return v}}
document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-rq12-in"))rq12St().txt=t.value});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-rq12]");if(!b)return;const box=b.closest(".rq12");if(!box)return;
 const s=rq12S(),st=rq12St(),k=b.dataset.rq12,redo=f=>wp12Redo(box,rq12HTML(),"rq12",f);
 if(k==="w"){const i=+b.dataset.rq12I,on=b.getAttribute("aria-pressed")!=="true";st.sel=on?st.sel.concat(i):st.sel.filter(x=>x!==i);
  b.setAttribute("aria-pressed",String(on));announce(b.textContent+(on?" chosen.":" removed."));return}
 if(k==="show"){st.shown=true;redo("#rq12-sug");const d=RQ12[s.i];announce("A suggested selection: "+d.w.join(", ")+". "+d.why);return}
 if(k==="next"){const L=rq12List();s.i=L[(L.indexOf(s.i)+1)%L.length];redo("#rq12-qq");announce("Another line. The question: "+RQ12[s.i].q);return}
 if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:st.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}});
