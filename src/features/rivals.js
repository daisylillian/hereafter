/* ================= RIVAL READINGS (two ways to read four scenes) ================= */
/* At 1.2, 1.5, 3.1 and 5.5 the Read view shows a "Rival readings" block after the scene text (above Next step): two readings
   side by side, then four lines from the scene. Pupils try first (which reading does each line support best?) or press
   "Just show me". Once every line is placed, an optional box asks which reading they find more convincing, with Copy.
   renderRead is wrapped (not edited) and the block is inserted before .ns12 / .rd-turn. Nothing is stored: picks and the
   sentence live in rr12S() for this visit only. Own clicks: data-rr12="a|b|show|again|copy" (+ data-rr12-i); box: data-rr12-in.
   Every quotation must be an exact quotation of its scene (tools/check.mjs checks RR12). */
/* Collapsible wrapper shared by Rival readings and the scene work blocks (native details/summary, closed by default). Whether one is open
   is remembered for this visit only (tk12Mem, never stored); the block inside keeps its own markup and re-renders itself. */
const tk12Mem={};
function tk12Wrap(key,title,prompt,inner){return '<details class="tk12" data-tk12="'+key+'"'+(tk12Mem[key]?' open':'')+'><summary class="tk12-sum"><span class="tk12-t">'+title+'</span><span class="tk12-p">'+prompt+'</span></summary>'+inner+'</details>'}
document.addEventListener("toggle",ev=>{const d=ev.target;if(d instanceof Element&&d.classList.contains("tk12"))tk12Mem[d.dataset.tk12]=d.open},true);
function rr12S(){return rr12S.s||(rr12S.s={})}
const RR12={
 "1.2":{q:"Is Macbeth a hero here, or is something already troubling about him?",
  a:["Heroic","Macbeth is a loyal, fearless soldier. Everyone who speaks of him praises him, so we admire him before his fall."],
  b:["Troubling","What is praised is savage, bloody violence. Even now Macbeth seems to relish killing, which hints at what he could become."],
  ev:[["For brave Macbeth (well he deserves that name)","a","The Captain stops to insist the word ‘brave’ is earned: the praise is a shared judgement, not flattery."],
   ["Till he unseamed him from the nave to th’ chops","b","Ripping a man open from navel to jaw is shocking detail. The killing is brutal as well as brave."],
   ["Except they meant to bathe in reeking wounds","b","‘Bathe’ suggests wallowing in blood, as if the fighting goes beyond duty into something like pleasure."],
   ["O valiant cousin, worthy gentleman.","a","The King himself calls Macbeth ‘valiant’ and ‘worthy’, and claims him as family."]]},
 "1.5":{q:"Is Lady Macbeth full of authority, or full of insecurity?",
  a:["Authority","She takes charge at once: she reads the letter, makes the plan and gives Macbeth orders. The power in this marriage looks like hers."],
  b:["Insecurity","Her commanding words cover doubt. She fears her husband’s nature and calls on spirits to make her cruel, as if she cannot trust herself."],
  ev:[["Yet do I fear thy nature","b","Her first thought after the letter is fear: she doubts Macbeth will go through with it."],
   ["you shall put / This night’s great business into my dispatch","a","She takes the murder out of Macbeth’s hands and calls it ‘business’, as if she were managing it."],
   ["Come you spirits / That tend on mortal thoughts, unsex me here","b","She has to ask for help to become cruel, which suggests the cruelty is not yet hers."],
   ["Leave all the rest to me.","a","A short, final command. Macbeth gets no answer to it: the scene ends on her word."]]},
 "3.1":{q:"Is Macbeth driven by power here, or by fear?",
  a:["Power","Macbeth now acts like a king who uses his power coldly: he manipulates the murderers and treats Banquo’s death as state business."],
  b:["Fear","The crown has not made him feel safe. What he does here comes from fear of Banquo, and of the promise that Banquo’s sons will be kings."],
  ev:[["To be thus is nothing, but to be safely thus","b","Being king means ‘nothing’ to him unless he is safe, and the crown has only made him worry."],
   ["Ay, in the catalogue ye go for men","a","He sorts the murderers like dogs in a list and shames them into obeying. This is a king using his power to control people."],
   ["Our fears in Banquo stick deep","b","‘Stick deep’ makes fear a wound he cannot pull out, and he names Banquo as its cause."],
   ["With bare-faced power sweep him from my sight","a","He says he could kill Banquo openly, as king. He could act openly, and he chooses not to."]]},
 "5.5":{q:"Is ‘Tomorrow, and tomorrow’ the voice of nihilism (the belief that life has no meaning), or of exhaustion?",
  a:["Nihilism","Macbeth now believes life itself is empty. The speech passes judgement on every human life, his own included."],
  b:["Exhaustion","Macbeth is worn out and numb after everything he has done. The speech comes from a man who has lost everything and is tired out. It needn’t be what he has always believed."],
  ev:[["I have supped full with horrors","b","He has had his fill of horror, like a meal. He is too numb to feel fear, or grief."],
   ["Life’s but a walking shadow, a poor player","a","Life is unreal: a shadow, an actor who pretends. Notice he says ‘Life’, not ‘my life’."],
   ["I ’gin to be aweary of the sun","b","‘Aweary’ is tiredness: he is sick of living, worn down rather than reasoning."],
   ["full of sound and fury / Signifying nothing","a","All the noise of life adds up to ‘nothing’, and the line ends on that word."]]}};
function rr12St(id){const s=rr12S();return s[id]||(s[id]={p:{},shown:false,txt:""})}
function rr12Done(id){const d=RR12[id],t=rr12St(id);return t.shown||d.ev.every((e,i)=>t.p[i])}
function rr12Line(id,i){const d=RR12[id],t=rr12St(id),e=d.ev[i],own=d[e[1]][0],pick=t.p[i];
 let fb="";if(pick&&!t.shown)fb=pick===e[1]?'<span class="rr12-fb ok">You chose this one.</span>':'<span class="rr12-fb">You chose '+esc(d[pick][0])+'; it fits '+esc(own)+' better.</span>';
 return '<li><q class="rr12-qt">'+esc(e[0])+'</q>'+fb+'<span class="rr12-why">'+esc(e[2])+'</span></li>'}
function rr12HTML(id){const d=RR12[id];if(!d)return"";const t=rr12St(id),done=rr12Done(id);
 const col=k=>{const placed=d.ev.map((e,i)=>i).filter(i=>d.ev[i][1]===k&&(t.shown||t.p[i]));
  return '<div class="rr12-col"><p class="rr12-tag">A reading</p><h5>'+esc(d[k][0])+'</h5><p class="rr12-claim">'+esc(d[k][1])+'</p>'+
   (placed.length?'<p class="rr12-ev-lab">Evidence</p><ul class="rr12-ev">'+placed.map(i=>rr12Line(id,i)).join("")+'</ul>':'')+'</div>'};
 const left=d.ev.map((e,i)=>i).filter(i=>!t.shown&&!t.p[i]);
 const right=d.ev.filter((e,i)=>t.p[i]===e[1]).length,n=d.ev.length;
 return '<section class="rr12" data-rr12-id="'+esc(id)+'" aria-labelledby="rr12-h"><h4 id="rr12-h"><span class="rr12-pil" aria-hidden="true">¶</span>Rival readings</h4>'+
  '<p class="rr12-lead">Two ways to read this scene. Each is a reading, not a fact: weigh it against the lines.</p>'+
  '<p class="rr12-q">'+esc(d.q)+'</p><div class="rr12-cols">'+col("a")+col("b")+'</div>'+
  (left.length?'<div class="rr12-try"><p class="rr12-try-h" id="rr12-try-h">Try first: which reading does each line support best?</p><ul class="rr12-pool" aria-labelledby="rr12-try-h">'+
   left.map(i=>'<li><q class="rr12-qt" id="rr12-l'+i+'">'+esc(d.ev[i][0])+'</q><span class="rr12-btns"><button type="button" class="btn" data-rr12="a" data-rr12-i="'+i+'" aria-describedby="rr12-l'+i+'">'+esc(d.a[0])+'</button><button type="button" class="btn" data-rr12="b" data-rr12-i="'+i+'" aria-describedby="rr12-l'+i+'">'+esc(d.b[0])+'</button></span></li>').join("")+
   '</ul><div class="rr12-row"><button type="button" class="btn" data-rr12="show">Just show me</button></div></div>':'')+
  (done?'<div class="rr12-end">'+(t.shown?'':'<p class="rr12-score">You placed '+right+' of '+n+' lines where most readers would.</p>')+
   '<label class="rr12-try-h" for="rr12-in">Which reading do you find more convincing? Say why in one sentence, using a line.</label>'+
   '<textarea id="rr12-in" data-rr12-in rows="2" placeholder="I find the ___ reading more convincing because…">'+esc(t.txt)+'</textarea>'+
   '<p class="rr12-tip">You can also argue both: one reading on the surface, the other underneath.</p>'+
   '<div class="rr12-row"><button type="button" class="btn" data-rr12="copy">Copy</button><button type="button" class="btn" data-rr12="again">Start again</button><span class="rr12-note">Not saved. Copy it to keep it.</span></div></div>':'')+
 '</section>'}
function rr12Mount(){if(typeof S==="undefined"||S.view!=="read")return;const id=PLAY[R.si]&&PLAY[R.si].id;if(!RR12[id])return;const d=RR12[id];
 const pg=document.querySelector("#read-body .rd-page");if(!pg)return;const old=pg.querySelector(".rr12");if(old)(old.closest(".tk12")||old).remove();
 const at=pg.querySelector(":scope > .ns12")||pg.querySelector(":scope > .rd-turn");
 const h=tk12Wrap("rr-"+id,"Rival readings",esc(d.q),rr12HTML(id));if(at)at.insertAdjacentHTML("beforebegin",h);else pg.insertAdjacentHTML("beforeend",h)}
{const _rr=renderRead;renderRead=function(){const v=_rr.apply(this,arguments);rr12Mount();return v}}
function rr12Redo(box,focusSel){const id=box.dataset.rr12Id;box.outerHTML=rr12HTML(id);const nb=document.querySelector('.rr12[data-rr12-id="'+id+'"]');
 const f=nb&&(nb.querySelector(focusSel)||nb.querySelector(".rr12-pool button")||nb.querySelector("textarea")||nb.querySelector("h4"));
 if(f){if(f.tagName==="H4")f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-rr12-in")){const b=t.closest(".rr12");if(b)rr12St(b.dataset.rr12Id).txt=t.value}});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-rr12]");if(!b)return;const box=b.closest(".rr12");if(!box)return;
 const id=box.dataset.rr12Id,d=RR12[id],t=rr12St(id),k=b.dataset.rr12;if(!d)return;
 if(k==="a"||k==="b"){const i=+b.dataset.rr12I,e=d.ev[i];if(!e)return;t.p[i]=k;rr12Redo(box,".rr12-pool button");
  announce((k===e[1]?"Yes: ":"Not quite: ")+"this line fits the "+d[e[1]][0]+" reading. "+e[2]+(rr12Done(id)?" All lines placed.":""));return}
 if(k==="show"){t.shown=true;rr12Redo(box,"textarea");announce("Both readings shown with their evidence.");return}
 if(k==="again"){rr12S()[id]=null;rr12Redo(box,".rr12-pool button");announce("Started again.");return}
 if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:t.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}});
