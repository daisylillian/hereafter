/* ================= EXTRACT PRACTICE ================= */
const XLENS={m:"What does it mean, literally and figuratively? Which words carry connotations?",i:"What does it make you picture or imagine?",f:"What does the character feel? How does the play position the audience?",a:"What might Shakespeare be doing here: exposing, criticising, building sympathy or suspicion?",l:"Where else does this idea, image or character appear in the play?"};
const X={id:8,focus:null,picked:[],lvl:1,gloss:true,timer:{left:3000,run:false,h:null}};
function xFocusOptions(x){const ev=byId(x.ev);const speakers=new Set(x.r.filter(r=>r[0]==="s").map(r=>r[1].replace(/ \[.*$/,"")));
 const chars=TR.character.filter(c=>[...speakers].some(s=>s===c.name.toUpperCase()||(c.id==="witches"&&/WITCH|ALL/.test(s)))||ev.chars.includes(c.id));
 return {character:chars,theme:TR.theme.filter(t=>ev.themes.includes(t.id)),motif:TR.motif.filter(t=>ev.motifs.includes(t.id))}}
function xQuestion(f){const [ty,id]=f.split(":"),t=TR[ty].find(x=>x.id===id);const nm=ty==="character"?t.name:t.name.toLowerCase().replace(/ & /g," and ");
 const verb=ty==="motif"?"uses the motif of "+nm:"presents "+nm;return {t,ty,lead:"Starting with this extract, explore how Shakespeare "+verb+" in "+"<i>Macbeth</i>.",b1:"how Shakespeare "+verb+" in this extract",b2:"how Shakespeare "+verb+" in the play as a whole."}}
function xKey(){return "lf-x-"+X.id+"-"+X.focus}
function fmtTime(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function xqHTML(x,k){const norm=s=>s.toLowerCase().replace(/[^a-z]/g,"");const text=x.r[k][1];const qk=lsGet(xKey()+"-q"+k);const model=Object.entries(EXPLODE).find(([key,v])=>{const a=norm(v.q.split(" / ")[0]),b=norm(text);return a.length>8&&(b.includes(a.slice(0,24))||a.includes(b.slice(0,24)))});
  return '<div class="xq" data-xqbox="'+k+'"><div class="xq-top"><label class="mono" for="xq-'+k+'">Your quotation · trim it to the words that matter</label><button type="button" class="small-btn" data-xunpick="'+k+'">Remove</button></div><input id="xq-'+k+'" class="xq-in" data-xq="'+k+'" value="'+esc(qk||text)+'">'+
  '<div class="xlenses">'+LENS.map(([l,name])=>'<div class="lens" data-l="'+l+'"><div class="lens-top"><span class="lens-ico" aria-hidden="true">'+ICON[l]+'</span><span class="lens-name">'+name+'</span></div><p class="lens-q">'+esc(XLENS[l])+'</p><label class="sr-only" for="xn-'+k+'-'+l+'">'+name+'</label><textarea id="xn-'+k+'-'+l+'" data-xnote="'+k+'-'+l+'" placeholder="Your note…">'+esc(lsGet(xKey()+"-"+k+"-"+l)||"")+'</textarea></div>').join("")+'</div>'+
  (model?'<button type="button" class="btn" data-explode="'+model[0]+'">Compare with a model explosion →</button>':"")+'</div>'}
function xStep1HTML(x){return '<p class="lab">Step 1 · Microscope</p><h3>Pick up to three quotations from the extract</h3><p class="xhint">Tap lines in the extract above. Look for powerful words, imagery, repetition, questions and exclamations, imperatives, stage directions, and shifts between verse and prose. Then trim each quotation and explode it.</p>'+(X.picked.length?'<div class="seg" role="group" aria-label="How much help"><button type="button" data-xlvl="1" aria-pressed="'+(X.lvl===1)+'">Guided</button><button type="button" data-xlvl="2" aria-pressed="'+(X.lvl===2)+'">Prompted</button><button type="button" data-xlvl="3" aria-pressed="'+(X.lvl===3)+'">Icons</button></div><div class="xpicked" data-lvl="'+X.lvl+'">'+X.picked.map(k=>xqHTML(x,k)).join("")+'</div>':'<p class="xempty">No quotations picked yet.</p>')}
const xGlossList=x=>X.gloss?'<dl>'+x.g.map(g=>'<dt>'+esc(g[0])+'</dt><dd>'+esc(g[1])+'</dd>').join("")+'</dl>':"";
/* a line picked or dropped: update the lines and add or remove one quotation, not the whole page */
function xPicked(add,drop){const x=EXTRACTS.find(e=>e.id===X.id),st=$("#xstep1");
 document.querySelectorAll("#extract-body [data-xline]").forEach(b=>{const on=X.picked.includes(+b.dataset.xline);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
 const box=st&&st.querySelector(".xpicked");
 if(!st||!box||!X.picked.length){if(st)st.innerHTML=xStep1HTML(x);return}
 drop.forEach(k=>{const b=box.querySelector('[data-xqbox="'+k+'"]');if(b)b.remove()});
 add.forEach(k=>box.insertAdjacentHTML("beforeend",xqHTML(x,k)))}
function renderExtract(){
 const x=EXTRACTS.find(e=>e.id===X.id),opts=xFocusOptions(x);
 const all=[...opts.theme.map(t=>"theme:"+t.id),...opts.character.map(t=>"character:"+t.id),...opts.motif.map(t=>"motif:"+t.id)];
 if(!X.focus||!all.includes(X.focus))X.focus=all[0];
 const og=(ty,lab)=>opts[ty].length?'<optgroup label="'+lab+'">'+opts[ty].map(t=>'<option value="'+ty+':'+t.id+'"'+(X.focus===ty+":"+t.id?" selected":"")+'>'+esc(t.name)+'</option>').join("")+'</optgroup>':"";
 const Q=xQuestion(X.focus);
 let rows="";x.r.forEach((r,k)=>{
  if(r[0]==="s")rows+='<p class="xs">'+esc(r[1].replace(/\[(.+)\]/,"").trim())+(/\[/.test(r[1])?' <em>['+esc(r[1].match(/\[(.+)\]/)[1])+']</em>':"")+'</p>';
  else if(r[0]==="d")rows+='<p class="xd">['+esc(r[1])+']</p>';
  else if(r[0]==="c")rows+='<p class="xc">[ … ]</p>';
  else{const on=X.picked.includes(k);rows+='<button type="button" class="xl'+(r[0]==="i"?" it":"")+(on?" on":"")+'" data-xline="'+k+'" aria-pressed="'+on+'"><span class="xt">'+esc(r[1])+'</span>'+(r[2]?'<span class="xn">'+r[2]+'</span>':"")+'</button>'}
 });
 const [ty,fid]=X.focus.split(":"),T=TR[ty].find(t=>t.id===fid);
 const before=T.steps.filter(s=>s.e<x.ev),after=T.steps.filter(s=>s.e>x.ev);
 const pickB=before.length>2?[before[0],before[before.length-1]]:before,pickA=after.length>2?[after[0],after[after.length-1]]:after;
 const mom=s=>{const e=byId(s.e);return '<div class="pmom"><p class="mono">'+(s.r||e.sc)+' · '+esc(e.title)+'</p><blockquote>‘'+verse(s.q)+'’</blockquote><p>'+esc(s.n)+'</p></div>'};
 const frames=["Shakespeare presents "+(ty==="character"?T.name:T.name.toLowerCase().replace(/ & /g," and "))+" as ___, but ___.","In this extract ___; across the play, this becomes ___.","The more obvious reading is ___; it is complicated by ___."];
 const essay=lsGet(xKey()+"-essay")||"";const wc=essay.trim()?essay.trim().split(/\s+/).length:0;
 $("#extract-body").innerHTML=
 '<div class="arc-top"><div><p class="lab">Paper 1, Section A</p><h2>Extract to essay.</h2><p>A real extract from the play and an exam-style question. Pick quotations, explode them, connect them to the whole play, then write.</p></div><div class="x-controls"><label for="x-sel">Extract<select id="x-sel">'+EXTRACTS.map(e=>'<option value="'+e.id+'"'+(e.id===X.id?" selected":"")+'>'+e.sc+' · '+esc(e.t)+'</option>').join("")+'</select></label><label for="x-focus">Question focus<select id="x-focus">'+og("theme","Themes")+og("character","Characters")+og("motif","Motifs")+'</select></label><button type="button" class="btn red" data-xrand>Random extract</button></div></div>'+
 vigHTML(x.sc,"extract")+'<section class="paper"><div class="paper-head"><span class="mono">Section A · Shakespeare</span><span class="mono">Answer the question in this section</span></div>'+
  '<p class="paper-intro">Read the following extract from Act '+x.act+' Scene '+x.sc.split(".")[1]+' of <i>Macbeth</i> and then answer the question that follows.</p><p class="paper-ctx"><span class="mono">At this point in the play</span> '+esc(x.s)+'</p>'+
  '<div class="paper-body'+(X.gloss?"":" nogloss")+'"><div class="xtext" aria-label="Extract. Tap a line to pick it as a quotation.">'+rows+'</div>'+
  '<aside class="xgloss"><div class="xg-top"><p class="mono">Glossary</p><button type="button" class="small-btn" data-xgloss>'+(X.gloss?"Hide":"Show")+'</button></div>'+xGlossList(x)+'</aside></div>'+
  '<div class="paper-q"><p class="pq-lead">'+Q.lead+'</p><p>Write about:</p><ul><li>'+esc(Q.b1)+'</li><li>'+esc(Q.b2)+'</li></ul><p class="pq-marks">[30 marks] <span>AO4 [4 marks]</span></p></div></section>'+
 '<ol class="xsteps">'+
  '<li class="xstep" id="xstep1">'+xStep1HTML(x)+'</li>'+
  '<li class="xstep"><p class="lab">Step 2 · Telescope</p><h3>Connect it to the whole play</h3><p class="xhint">These moments come before and after this extract on the '+esc(T.name)+' thread. Pick at least two to use.</p><div class="xtele"><div><p class="mono">Before the extract</p>'+(pickB.length?pickB.map(mom).join(""):'<p class="plan-warn">Nothing on this thread comes earlier. Your argument can begin here.</p>')+'</div><div><p class="mono">After the extract</p>'+(pickA.length?pickA.map(mom).join(""):'<p class="plan-warn">Nothing on this thread comes later. Ask what the ending does to it.</p>')+'</div></div></li>'+
  '<li class="xstep"><p class="lab">Step 3 · Argument</p><h3>Answer the question in one or two sentences</h3><ul class="frames">'+frames.map(f=>'<li>'+esc(f)+'</li>').join("")+'</ul><label class="sr-only" for="x-thesis">Your argument</label><textarea id="x-thesis" class="xbig" data-xfield="thesis" placeholder="My argument…">'+esc(lsGet(xKey()+"-thesis")||"")+'</textarea></li>'+
  '<li class="xstep"><p class="lab">Step 4 · Write</p><h3>About 50 minutes in the exam</h3><div class="timer"><span class="t-face" id="t-face">'+fmtTime(X.timer.left)+'</span><button type="button" class="btn red" data-xtimer="go">'+(X.timer.run?"Pause":"Start the clock")+'</button><button type="button" class="btn" data-xtimer="reset">Reset</button></div><label class="sr-only" for="x-essay">Your answer</label><textarea id="x-essay" class="xessay" data-xfield="essay" placeholder="Write your answer here. Start with your argument, not a stock opening.">'+esc(essay)+'</textarea><p class="mono wc" id="x-wc">'+wc+' words</p><div class="checks">'+["The extract","The whole play","The question answered in every paragraph","Short, precise references","Accurate spelling and punctuation (AO4)"].map((c,k)=>'<label><input type="checkbox" id="xc-'+k+'" data-ck="'+xKey()+'-ck'+k+'"'+(lsGet(xKey()+"-ck"+k)==="1"?" checked":"")+'> '+esc(c)+'</label>').join("")+'</div></li>'+
 '</ol>'+aoStrip("How this will be marked");
}
function xTick(){if(!X.timer.run)return;X.timer.left=Math.max(0,X.timer.left-1);const f=$("#t-face");if(f){f.textContent=X.timer.left?fmtTime(X.timer.left):"Time";f.classList.toggle("low",X.timer.left<=300)}if(!X.timer.left){X.timer.run=false;clearInterval(X.timer.h);const b=document.querySelector('[data-xtimer="go"]');if(b)b.textContent="Start the clock"}}

/* ================= SECRETS (the Porter's list) ================= */
const EGGS=[
 ["name","The name","Type his name where players dwell, / and bring the playhouse curse as well."],
 ["knock","Knock, knock","Knock three times upon the gate; / the porter wakes, however late."],
 ["dagger","The air-drawn dagger","Reach to clutch the blade in air; / touch it, and it is not there."],
 ["cauldron","Double, double","Touch the pot where visions brew, / and hear the sisters chant for you."],
 ["ghost","The guest at the feast","At the feast an empty chair: / touch it, and a guest is there."],
 ["spot","The damnèd spot","Where the candle burns all night, / rub the stain with all your might."],
 ["birnam","The wood that walks","Type the wood that cannot walk, / and watch it march while tyrants talk."],
 ["crown","The giant’s robe","Tap the crown five times, and see / how loose a stolen crown can be."],
 ["sleep","Sleep no more","Study past the midnight bell, / and one will bid you sleep, and well."],
 ["hail","All hail","Answer ten and miss not one, / and all shall hail what you have done."]
];
function eggsFound(){try{return new Set(JSON.parse(lsGet("lf-eggs")||"[]"))}catch(e){return new Set()}}
const calm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.dataset.calm==="1";
let eggTimer=null;
function egg(id,glyph,title,html){
 const f=eggsFound(),isNew=!f.has(id);f.add(id);lsSet("lf-eggs",JSON.stringify([...f]));
 const box=$("#egg");box.innerHTML='<div class="egg-g">'+G(glyph)+'</div><div class="egg-t"><p class="mono">'+(isNew?"Secret found · "+f.size+" of "+EGGS.length:"Found again")+'</p><h3>'+esc(title)+'</h3><div class="egg-x">'+html+'</div></div><button type="button" class="x" data-eggclose aria-label="Close">×</button>';
 box.hidden=false;box.classList.remove("in");void box.offsetWidth;box.classList.add("in");
 clearTimeout(eggTimer);eggTimer=setTimeout(()=>{box.hidden=true},9000);
 if(S.view==="home"&&isNew)renderHome();
 checkAllEggs();
}
function spawn(cls,html,n,life,style){if(calm())return;for(let k=0;k<n;k++){const d=document.createElement("div");d.className=cls;d.innerHTML=html;d.setAttribute("aria-hidden","true");const st=style(k);Object.assign(d.style,st);$("#fx").appendChild(d);setTimeout(()=>d.remove(),life)}}
function porterList(){const f=eggsFound();return '<div class="porter"><p class="lab">The Porter’s list</p><h3>'+f.size+' of '+EGGS.length+' secrets found</h3><p class="porter-intro">‘Knock, knock. Who’s there?’ '+EGGS.length+' secrets are hidden in these pages. Each riddle points to one.</p><ol>'+EGGS.map(e=>'<li class="'+(f.has(e[0])?"got":"")+'"><span class="pl-t">'+(f.has(e[0])?"✓ "+esc(e[1]):"?")+'</span><span class="pl-r">'+verse(e[2])+'</span></li>').join("")+'</ol></div>'}

/* the curse: typing the name */
function curse(){
 const c=$("#curse");c.innerHTML='<div class="curse-card" role="alertdialog" aria-labelledby="curse-t"><p class="mono">A theatre superstition</p><h2 id="curse-t">You have said the name.</h2><p>Actors will not say ‘Macbeth’ inside a theatre except in performance; they call it ‘the Scottish play’. Say it by accident and tradition demands a remedy: leave the building, turn round three times, spit, and knock to be let back in. Some quote <i>Hamlet</i> instead.</p><div class="q-actions"><button type="button" class="btn red" data-uncurse>‘Angels and ministers of grace defend us!’</button><button type="button" class="btn" data-uncurse>Say ‘the Scottish play’</button></div></div>';
 c.hidden=false;c.classList.remove("on");void c.offsetWidth;c.classList.add("on");
 egg("name","witches","The name","<p>Nobody agrees where the superstition began. Some blame real spells in the witches’ lines; others the play’s violent stage fights. Either way, you must now say ‘the Scottish play’.</p>");
}
let keybuf="";
function eggKeys(ev){if(ev.key.length!==1)return;keybuf=(keybuf+ev.key.toLowerCase()).slice(-24);
 if(keybuf.endsWith("macbeth"))curse();
 if(keybuf.endsWith("scottish play"))$("#curse").hidden=true;
 if(keybuf.endsWith("birnam")){spawn("walker",'<svg class="glyph" viewBox="0 0 100 100"><g filter="url(#rough)"><path d="M50 8 L66 36 L57 36 L72 62 L28 62 L43 36 L34 36Z"/><path d="M47 62h6v18h-6z"/><path class="s" stroke-width="4" d="M47 80 l-6 12 M53 80 l6 12"/></g></svg>',7,9000,k=>({bottom:(4+(k%3)*3)+"vh",animationDelay:(k*.35)+"s",width:(58+(k%3)*14)+"px"}));
  egg("birnam","trees","The wood that walks","<blockquote>‘Fear not, till Birnam Wood / Do come to Dunsinane’, and now a wood / Comes toward Dunsinane.</blockquote><p>Macbeth, 5.5. Malcolm’s soldiers carried branches as camouflage: the prophecy was true, and useless.</p>")}
}

/* clicks on the scene glyph */
let knocks=[],crownClicks=[];
function glyphClick(g){
 const kind=g.dataset.egg,now=Date.now();
 if(kind==="door"){knocks=knocks.filter(t=>now-t<2200);knocks.push(now);const lf=S.view==="read"?document.querySelector(".rd-page"):$("#leaf");if(!lf)return;lf.classList.remove("shake");void lf.offsetWidth;lf.classList.add("shake");
  if(knocks.length>=3){knocks=[];egg("knock","door","Knock, knock","<blockquote>Here’s a knocking indeed: if a man were porter of Hell Gate, he should have old turning the key. Knock, knock, knock. Who’s there, i’th’ name of Belzebub?</blockquote><p>The Porter, 2.3. The knocking began the moment Duncan died: Shakespeare turns the morning after the murder into a joke about hell’s gate.</p>")}}
 if(kind==="snuff"){lightsOut();return}
 if(kind==="letter"){letterEgg();return}
 if(kind==="eclipse"){eclipseEgg();return}
 if(kind==="cauldron"){const r=g.getBoundingClientRect();spawn("bubble","",14,2600,k=>({left:(r.left+r.width*(.25+Math.random()*.5))+"px",top:(r.top+r.height*.55)+"px",animationDelay:(Math.random()*.9)+"s",width:(6+Math.random()*12)+"px",height:(6+Math.random()*12)+"px"}));
  egg("cauldron","cauldron","Double, double","<blockquote>Double, double, toil and trouble; / Fire burn, and cauldron bubble.</blockquote><p>The Witches, 4.1. The chant’s four-beat rhythm (trochaic tetrameter) sets the witches apart from the play’s human speakers.</p>")}
 if(kind==="chair"){const on=!g.classList.contains("haunted");g.classList.toggle("haunted",on);g.innerHTML=G(on?"ghostchair":"chair");if(on){document.documentElement.classList.remove("chill");void document.body.offsetWidth;document.documentElement.classList.add("chill");
  egg("ghost","ghostchair","The guest at the feast","<blockquote>Thou canst not say I did it: never shake / Thy gory locks at me.</blockquote><p>Macbeth, 3.4. Only he can see the ghost. Tap the chair again to empty it: that is how the lords see it.</p>")}}
}
function crownClick(){const now=Date.now();crownClicks=crownClicks.filter(t=>now-t<2500);crownClicks.push(now);
 if(crownClicks.length>=5){crownClicks=[];const l=$("#logo");if(!calm()){l.classList.remove("slip");void l.offsetWidth;l.classList.add("slip")}
  egg("crown","robe","The giant’s robe","<blockquote>now does he feel his title / Hang loose about him, like a giant’s robe / Upon a dwarfish thief.</blockquote><p>Angus, 5.2. A stolen crown never quite fits.</p>")}}

/* the dagger that will not be clutched */
let daggerTries=0;
document.addEventListener("pointerover",ev=>{const g=ev.target.closest&&ev.target.closest('.leafglyph[data-egg="dagger"]');if(!g||g.dataset.busy)return;g.dataset.busy="1";
 daggerTries++;const dx=(Math.random()<.5?-1:1)*(40+Math.random()*50),dy=(Math.random()-.5)*50,rot=(Math.random()-.5)*40;
 g.style.transform="translate("+dx+"px,"+dy+"px) rotate("+rot+"deg)";setTimeout(()=>{g.style.transform="";delete g.dataset.busy},900);
 if(daggerTries===5){daggerTries=0;egg("dagger","dagger","The air-drawn dagger","<blockquote>Come, let me clutch thee. / I have thee not, and yet I see thee still.</blockquote><p>Macbeth, 2.1. Is it real, or ‘a dagger of the mind’? It still will not let you hold it.</p>")}});

/* the spot that will not wash out */
let rub=0;
function rubSpot(sp,amt){if(sp.dataset.gone)return;rub=Math.min(1,rub+amt);sp.style.opacity=String(1-rub*.95);
 if(rub>=1){sp.dataset.gone="1";sp.style.opacity="0";egg("spot","candle","The damnèd spot","<blockquote>What, will these hands ne’er be clean?</blockquote><p>Lady Macbeth, 5.1. Wait a moment. It always comes back.</p>");
  setTimeout(()=>{rub=0;delete sp.dataset.gone;sp.style.opacity="1";sp.classList.remove("back");void sp.offsetWidth;sp.classList.add("back")},4500)}}
document.addEventListener("pointermove",ev=>{const sp=ev.target.closest&&ev.target.closest(".spot");if(sp)rubSpot(sp,.012)});

/* late at night */
function lateNight(){const h=new Date().getHours();if(h>=23||h<5){let seen=false;try{seen=sessionStorage.getItem("lf-late")==="1";sessionStorage.setItem("lf-late","1")}catch(e){}
 if(!seen)setTimeout(()=>egg("sleep","sleep","Sleep no more","<blockquote>Sleep that knits up the ravelled sleave of care…</blockquote><p>Macbeth murdered his sleep. You needn’t: it is late, and memory works best after rest. The play will still be here tomorrow, and tomorrow, and tomorrow.</p>"),2500)}}

/* a perfect round */
function hailEgg(){spawn("crownrain",'<svg class="glyph" viewBox="0 0 100 100"><path class="g" d="M8 80 L6 30 L28 54 L50 14 L72 54 L94 30 L92 80Z"/></svg>',26,4200,k=>({left:(Math.random()*96)+"vw",animationDelay:(Math.random()*1.4)+"s",width:(18+Math.random()*22)+"px"}));
 egg("hail","crownDotted","All hail","<blockquote>Hail, King of Scotland.</blockquote><p>Ten out of ten. Unlike Macbeth, you earned it.</p>")}

