/* ================= DIALOGS ================= */
function openDlg(d){if(d.showModal){try{d.showModal()}catch(e){d.setAttribute("open","")}}else d.setAttribute("open","")}
function closeDlg(d){if(d.close)d.close();else d.removeAttribute("open")}
function renderExplode(id){
 const X=EXPLODE[id],d=$("#dlg-explode");
 const lens=LENS.map(([k,name])=>{const L=X.L[k];const note=lsGet("lf-"+id+"-"+k)||"";return '<div class="lens" data-l="'+k+'"><div class="lens-top"><span class="lens-ico" aria-hidden="true">'+ICON[k]+'</span><span class="lens-name">'+name+'</span>'+(LENSAO[k]?'<span class="lens-ao">'+LENSAO[k].filter(aoVisible).map(a=>aoChip(a)).join("")+'</span>':"")+'</div><p class="lens-q">'+esc(L[0])+'</p><label class="sr-only" for="n-'+id+'-'+k+'">Your note: '+name+'</label><textarea id="n-'+id+'-'+k+'" data-note="'+id+'-'+k+'" placeholder="Your note…">'+esc(note)+'</textarea><button type="button" class="showm" data-model>Show a model note</button><p class="model" hidden>'+esc(L[1])+'</p></div>'}).join("");
 const keys=XKEYS(),pos=keys.indexOf(String(id));
 const nav=pos>=0?'<div class="xnav"><button type="button" class="small-btn" data-explode="'+keys[(pos-1+keys.length)%keys.length]+'" aria-label="Previous quotation">← Earlier</button><span class="mono">'+(pos+1)+' of '+keys.length+'<span class="xn-x"> in play order</span></span><button type="button" class="small-btn" data-explode="'+keys[(pos+1)%keys.length]+'" aria-label="Next quotation">Later →</button></div>':'';
 const sup=X.p?'<details class="xsup"'+(S.depth===1?" open":"")+'><summary><span class="mono">Help me read it</span> Plain English and key words</summary><p class="xplain">'+esc(X.p)+'</p>'+(X.k&&X.k.length?'<dl class="xwords">'+X.k.map(w=>'<div><dt>'+esc(w[0])+'</dt><dd>'+esc(w[1])+'</dd></div>').join("")+'</dl>':'')+'<p class="xsteps"><span class="mono">Then</span> 1 Say it in your own words. 2 Pick the most important word. 3 Open one lens at a time.</p></details>':'';
 const own=!String(id).startsWith("u"),parts=String(X.s||"").split(" · ");
 const save='<div class="sv5-wrap">'+sv5(X.q,parts[0],own?xSc(id):(parts[1]||"").split(".").slice(0,2).join("."),own?id:"","small-btn",true)+'</div>';
 d.innerHTML='<div class="dlg-top"><div><p class="mono">I am exploding the quote</p><h2 id="ex-title">Five ways to look at one line.</h2></div><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><div class="seg" role="group" aria-label="How much help"><button type="button" data-lvl="1" aria-pressed="'+(S.lvl===1)+'">Guided</button><button type="button" data-lvl="2" aria-pressed="'+(S.lvl===2)+'">Prompted</button><button type="button" data-lvl="3" aria-pressed="'+(S.lvl===3)+'">Icons</button><button type="button" data-lvl="4" aria-pressed="'+(S.lvl===4)+'">Alone</button></div><button type="button" class="x" data-close>Close</button></div></div>'+nav+xfr(id,own,sup+
 '<div class="explode" data-lvl="'+S.lvl+'"><div class="ex-q"><blockquote>‘'+verse(X.q)+'’</blockquote><p class="mono">'+esc(X.s)+'</p>'+save+'</div>'+lens+'<div class="solo"><label class="mono" for="solo-'+id+'">Your analysis: meaning, image, feeling, aim, link</label><textarea id="solo-'+id+'" data-note="'+id+'-solo" placeholder="Picture the five icons around the quotation. Which lenses open it up?">'+esc(lsGet("lf-"+id+"-solo")||"")+'</textarea><button type="button" class="btn" data-lvl="3" style="align-self:flex-start">Show me the icons</button></div></div>'+
 '<div class="ex-foot"><p class="tip">You do not need all five every time. Keep moving from the word, to the speech, to the whole play.</p><button type="button" class="reveal" data-writing><span class="mono">Into writing</span>Try turning your notes into two or three sentences first. Then tap to compare with a model.</button><div class="writing" hidden><p class="lab">A model, not the answer</p><p>'+esc(X.w)+'</p></div></div>'+(own?explodeUse(id,X):""));
 openDlg(d);
}
/* First reading: a quotation from a scene not reached keeps its navigation and sits under a cover */
function xfr(id,own,h){return own&&!frItemOk({a:"explode:"+id})?frCover(h,"This quotation comes from "+xSc(id)+", which you have not read yet.","explode:"+id,frReadOn()):h}
function explodeUse(id,X){
 const ev=xEv(id),ln=(X.ln||[]).filter(k=>EXPLODE[k]&&k!==String(id)),here=xOrder(id);
 const before=ln.filter(k=>xOrder(k)<here).sort((a,b)=>xOrder(a)-xOrder(b)),after=ln.filter(k=>xOrder(k)>=here&&frItemOk({a:"explode:"+k})).sort((a,b)=>xOrder(a)-xOrder(b));
 const lk=k=>{const Y=EXPLODE[k];return '<button type="button" class="xlink" data-explode="'+k+'"><span class="mono">'+esc(xSc(k))+'</span>‘'+esc(Y.q.replace(/ \/ /g," / ").slice(0,70))+(Y.q.length>70?"…":"")+'’</button>'};
 const C=X.cx?ctxById(X.cx):null;
 return '<section class="xuse"><div class="xuse-arg"><p class="lab">Use it as evidence '+aoChip("AO1")+'</p>'+(X.arg?'<p class="xclaim"><span class="mono">It helps prove</span>'+esc(X.arg)+'</p>':'')+
  '<div class="xchain">'+(before.length?'<div><p class="mono">Earlier · set it up</p>'+before.map(lk).join("")+'</div>':'')+'<div class="xhere"><p class="mono">Here · '+esc(xSc(id))+'</p><p>‘'+esc(X.q.replace(/ \/ /g," / ").slice(0,80))+(X.q.length>80?"…":"")+'’</p></div>'+(after.length?'<div><p class="mono">Later · pay it off</p>'+after.map(lk).join("")+'</div>':'')+'</div>'+
  '<p class="xtip">Never leave a quotation alone: say what it proves, then connect it to a moment before and after.</p></div>'+
  (C&&aoVisible("AO3")?'<div class="xuse-ctx"><p class="lab">Context that sharpens it '+aoChip("AO3")+'</p><h4>'+esc(C.t)+'</h4><p>'+esc(X.cxw||C.one)+'</p><button type="button" class="linkish" data-ctxgo="'+C.id+'">Open the context card →</button></div>':'')+
  (X.st?'<details class="xst"'+(S.depth===3?" open":"")+'><summary><span class="mono">Stretch</span> Another reading, and the terms to name it</summary><p>'+esc(X.st)+'</p></details>':'')+
  (ev?'<div class="xmore"><button type="button" class="small-btn" data-openev="'+ev.id+'">Open '+ev.sc+' · '+esc(ev.title)+'</button><button type="button" class="small-btn" data-xread="'+id+'">Read it in the play</button><button type="button" class="small-btn" data-aogo="'+(isY9()?"AO1":"AO2")+'">How this earns marks</button></div>':'')+'</section>';
}
function renderCompare(a,b){
 const A=byId(a),B=byId(b),p=ECHOES.find(x=>x.a===a&&x.b===b),d=$("#dlg-compare");
 const side=e=>'<div>'+G(e.glyph)+'<p class="mono">Act '+e.act+' · '+e.sc+'</p><h3>'+esc(e.title)+'</h3><blockquote>‘'+verse(e.q.t)+'’</blockquote><p>'+esc(e.plot)+'</p><button type="button" class="btn" data-openev="'+e.id+'" style="align-self:flex-start">Open '+e.sc+' →</button></div>';
 d.innerHTML='<div class="dlg-top"><div><p class="mono">Structure · echoes across the play</p><h2 id="cmp-title">'+A.sc+' and '+B.sc+'</h2></div><button type="button" class="x" data-close>Close</button></div><div class="cmp">'+side(A)+side(B)+'</div><div class="cmp-note"><span class="mono">The echo</span>'+esc(p.n)+'</div>';
 openDlg(d);
}
function renderHelp(){
 const strip=s=>s.replace(/\.$/,"").trim(),used=new Set();
 const groups=HT5.map(([g,names])=>[g,names.map(n=>HOWTO.find(h=>strip(h[0])===n)).filter(h=>h&&!used.has(h)&&used.add(h))]).filter(g=>g[1].length);
 const rest=HOWTO.filter(h=>!used.has(h));if(rest.length)groups.push(["And more",rest]);
 const K=[["← →","Previous or next moment (Timeline), scene (Play) or card (Context)"],["1 2 3","Story, Study or Stretch depth"],["/","Search everything"],["Enter","Open the top search result"],["?","Open this guide"],["Esc","Close a window or panel"]];
 $("#dlg-help").innerHTML='<div class="dlg-top"><div><p class="mono">How to use Hereafter</p><h2 id="help-title">Find your way around.</h2></div><button type="button" class="x" data-close>Close</button></div>'+
 '<ol class="hp-quick"><li><b>Choose your year and how much to show.</b> <em>Year 9</em> or <em>GCSE</em>, then <em>Story</em>, <em>Study</em> or <em>Stretch</em>, in the bar at the top. They change what you see.</li><li><b>Pick a way in.</b> Each tile on the title page opens one part; the tabs along the top do the same.</li><li><b>Make it comfortable.</b> <em>Settings</em> has quick set-ups, text size, a colour overlay, spacing and contrast.</li></ol>'+
 '<label class="hp-search" for="hp-q"><span class="sr-only">Search this guide</span><input type="search" id="hp-q" placeholder="Search this guide: quotations, games, overlay…" autocomplete="off"></label><p class="hp-none" hidden>Nothing matches. Try a shorter word.</p>'+
 groups.map(([g,items],i)=>'<details class="hp-g"'+(i===0?" open":"")+'><summary>'+esc(g)+' <span class="mono">'+items.length+'</span></summary><ol>'+items.map(h=>'<li><b>'+h[0]+'</b> '+h[1]+'</li>').join("")+'</ol></details>').join("")+
 '<details class="hp-g"><summary>Keyboard shortcuts</summary><dl class="hp-keys">'+K.map(([k,v])=>'<div><dt>'+k.split(" ").map(x=>'<kbd>'+x+'</kbd>').join(" ")+'</dt><dd>'+v+'</dd></div>').join("")+'</dl><p class="hp-note">Click the crown, top left, to return to the title page.</p></details>'+
 '<details class="hp-g hp-secrets"><summary>Secrets: the Porter’s list</summary>'+porterList()+'</details>';
 openDlg($("#dlg-help"));
}
/* filter the guide as you type: matching groups open, the rest step aside */
document.addEventListener("input",ev=>{if(ev.target.id!=="hp-q")return;const q=fold(ev.target.value.trim());let any=false;
 document.querySelectorAll("#dlg-help .hp-g:not(.hp-secrets)").forEach((d,i)=>{let n=0;d.querySelectorAll("li,.hp-keys > div").forEach(li=>{const m=!q||fold(li.textContent).includes(q);li.hidden=!m;if(m)n++});d.hidden=!n;d.open=q?n>0:i===0;if(n)any=true});
 const s=document.querySelector("#dlg-help .hp-secrets");if(s)s.hidden=!!q;document.querySelector("#dlg-help .hp-none").hidden=any});

/* ================= CONTROL ================= */
const HINT={1:"What happens.",2:"Why it matters.",3:"Argue about it."};
const HINT2={1:"Plain English and help open.",2:"The full analysis.",3:"Other readings open."};
function setDepth(d){S.depth=d;document.body.dataset.depth=d;document.querySelectorAll(".seg [data-depth]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.depth===d));$("#depth-hint").textContent=(S.view==="timeline"?HINT:HINT2)[d];lsSet("lf-depth",d);if(S.view==="context"){const y=window.scrollY;renderContext();window.scrollTo({top:y})}else if(S.view==="aos"){}else if(S.view==="quotes"&&QV.mode==="explode"&&$("#xf-res"))renderXRes();const dx=$("#dlg-explode");if(dx&&dx.open){dx.querySelectorAll(".xsup").forEach(e=>e.open=d===1);dx.querySelectorAll(".xst").forEach(e=>e.open=d===3)}}
function setView(v,noHash){
 if(v==="steps")document.documentElement.dataset.sbs="1";else delete document.documentElement.dataset.sbs;
 if(v!=="steps"&&S7.t90)s7t90();
 if(YR.get()===9&&(v==="extract"||v==="plan")){v="know";noHash=false}
 if(v!=="classroom"&&document.documentElement.dataset.clfs){try{document.exitFullscreen()}catch(e){}}
 const changed=S.view!==v;S.view=v;
  {const h=$("#view-h1"),t=document.querySelector('.tab[data-view="'+v+'"]');h.hidden=v==="home";h.textContent="Hereafter: "+(t?t.textContent.trim():"Step by step")}
 document.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.view===v));
 ["timeline","read","know","people","trace","arcs","prophecies","home","quotes","extract","quiz","plan","classroom","context","aos","resources","workshop","steps"].forEach(k=>$("#view-"+k).hidden=k!==v);
 if(v!=="read"){stopListen();hideGloss()}
 $("#depthbox").hidden=!["home","timeline","context","quotes"].includes(v);$("#depth-hint").textContent=(v==="timeline"||v==="home"?HINT:HINT2)[S.depth];
 $("#mnav").hidden=v!=="timeline";
 $("#thread-block").hidden=!(v==="timeline"||v==="trace");
 if(v==="trace"&&!S.trace)S.trace={type:"motif",id:"blood"};
 VSWITCH=changed;try{renderAll(true)}finally{VSWITCH=false}
 if(!noHash)setHash(changed);
 s7bar();s7pill();
}
function setHash(push){let h="";
 if(S.view==="workshop")h="workshop-"+W8.tool;
 else if(S.view==="steps")h="steps"+(S7.page!=="start"?"-"+S7.page:"")+(S7.sub?"-"+S7.sub:"");
 else if(S.view==="resources")h="resources";
 else if(S.view==="context")h="context"+(CX4.sub==="explore"?(CX4.mode==="one"&&CX4.cur?"-"+CX4.cur:""):"-"+CX4.sub);
 else if(S.view==="timeline")h="e"+EV[S.i].id;else if(S.view==="trace"&&S.trace)h="trace-"+S.trace.type+"-"+S.trace.id;else if(S.view==="people")h="people-"+S.person;else if(S.view==="read")h="read-"+PLAY[R.si].id;else h=S.view;try{if(location.hash!=="#"+h)history[push?"pushState":"replaceState"](null,"","#"+h)}catch(e){}}
function go(i,fromUser){
 if(i<0||i>=EV.length)return;
 S.i=i;
 if(S.view!=="timeline"){setView("timeline");}
 else{renderAct();renderLeaf(true);updateThread(false);setHash()}
 scrollThread();
 announce("Moment "+(i+1)+" of "+EV.length+" ("+EV[i].sc+"): "+(frEvOk(EV[i])?EV[i].title:"not read yet"));
 if(fromUser){const h=$("#leaf > .fr9-cv > .fr9-top > p")||$("#leaf-title");if(h){h.setAttribute("tabindex","-1");try{h.focus({preventScroll:true})}catch(e){}}}
 if(fromUser){const lf=$("#leaf");const r=lf.getBoundingClientRect();if(r.top<0||r.top>window.innerHeight*.7){const top=lf.getBoundingClientRect().top+window.scrollY-(cx4BarH()||46)-12;window.scrollTo({top,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}
}
function setTrace(type,id,toView){
 if(S.trace&&S.trace.type===type&&S.trace.id===id&&!toView){S.trace=null}else S.trace={type,id};
 if(toView&&S.view!==toView){setView(toView);return}
 renderAll(true);setHash();
}
function renderAll(anim){
 const v=S.view;
 if(!(VSWITCH&&!VNOKEEP.has(v)&&VDRAWN[v]===VGEN)){
  if(S.view==="timeline"){renderAct();renderLeaf(false)}
  if(S.view==="trace"){renderPicker();renderTrail()}
  if(S.view==="arcs")renderArcs();
  if(S.view==="prophecies")renderLedger();
  if(S.view==="home")renderHome();
  if(S.view==="people")renderPeople();
  if(S.view==="extract")renderExtract();
  if(S.view==="classroom")renderClassroom();
  if(S.view==="quotes")renderQuotes();
  if(S.view==="quiz")renderQuiz();
  if(S.view==="plan")renderPlan();
  if(S.view==="read")renderRead();
  if(S.view==="know")renderKnow();
  if(S.view==="context")renderContext();
  if(S.view==="aos")renderAOs();
  if(S.view==="resources")renderRes6();
  if(S.view==="steps")renderS7();
  if(S.view==="workshop")renderW8();
  VDRAWN[v]=VGEN}
 selBar();
 updateThread(anim);
}

document.addEventListener("click",ev=>{
 const t=ev.target;
 const sg=t.closest("[data-sgo]");if(sg){const a=sg.dataset.sgo;if(a!=="none")sGo(a);return}
 if(t.closest("#t-search")){openSearch();return}
 const dpb=t.closest("#t-display");if(dpb){const pn=$("#display-panel");pn.hidden=!pn.hidden;dpb.setAttribute("aria-expanded",!pn.hidden);return}
 if(!t.closest(".disp-wrap")&&!$("#display-panel").hidden){$("#display-panel").hidden=true;$("#t-display").setAttribute("aria-expanded","false")}
 const szb=t.closest("button[data-size]");if(szb){applySize(szb.dataset.size);return}
 if(t.closest("#t-calm")){applyCalm(document.documentElement.dataset.calm!=="1");return}
 const cp=t.closest("[data-copy]");if(cp){copyText(cp.dataset.copy,cp);return}
 const spl=t.closest("[data-spl]");if(spl){GM.sp.picked.push(+spl.dataset.spl);renderSpeech();return}
 if(t.closest("[data-sp-undo]")){GM.sp.picked.pop();renderSpeech();return}
 if(t.closest("[data-sp-new]")){newSpeech();renderSpeech();return}
 const spx=t.closest("[data-sp-extract]");if(spx){X.id=+spx.dataset.spExtract;X.picked=[];X.focus=null;setView("extract");window.scrollTo({top:0});return}
 if(t.closest("[data-seyton]")){seytonEgg();return}
 if(t.closest("[data-kings]")){kingsEgg();return}
 if(t.closest("#skip")){const h=document.querySelector(".view:not([hidden]) h1, .view:not([hidden]) h2");if(h){h.setAttribute("tabindex","-1");h.focus()}return}
 const tr2=t.closest("[data-tour]");if(tr2){const a=tr2.dataset.tour;if(a==="close")closeTour();else if(a==="play"){TOUR.run=!TOUR.run;if(TOUR.run&&TOUR.i===EV.length-1)TOUR.i=0;renderTour();tourTimer()}else if(a==="prev"){TOUR.i=Math.max(0,TOUR.i-1);renderTour();tourTimer()}else if(a==="next"){TOUR.i=Math.min(EV.length-1,TOUR.i+1);renderTour();tourTimer()}else if(a==="again"){TOUR.i=0;TOUR.run=true;renderTour();tourTimer()}else if(a==="open"){const i=TOUR.i;closeTour();go(i,false);window.scrollTo({top:0})}return}
 const cf=t.closest(".cf[data-conf]");if(cf){const [id,v]=cf.dataset.conf.split(":").map(Number);setConf(id,v);cf.closest(".conf").outerHTML=confHTML(byId(id));updateThread(false);return}
 if(t.closest("[data-proph]")){let n;do{n=rnd(PROPH2.length)}while(n===prophI);prophI=n;$("#sis-out").innerHTML=prophecyHTML();t.closest("[data-proph]").textContent="Ask again";return}
 const qv=t.closest("[data-qv]");if(qv){QV.mode=qv.dataset.qv;renderQuotes();return}
 const fc=t.closest("[data-fc]");if(fc){const F=QV.fc,a=fc.dataset.fc;if(a==="flip")F.flip=true;else if(a==="hint")F.hint=true;else if(a==="got"){F.deck.shift();F.got++;F.flip=false;F.hint=false}else if(a==="again"){const c=F.deck.shift();F.deck.splice(Math.min(3,F.deck.length),0,c);F.flip=false;F.hint=false}else if(a==="reset")newDeck();renderFlash();return}
 const wh=t.closest("[data-wh]");if(wh){QV.word=wh.dataset.wh;$("#wh-in").value=QV.word;renderHunt(false);return}
 if(t.closest("#t-candle")){applyCandle($("#candle").hidden);return}
 const stp=t.closest("[data-stop]");if(stp){stopEgg(stp);return}
 if(t.closest("[data-remember]")){egg("porter","door","Remember the porter","<blockquote>Anon, anon, I pray you, remember the porter.</blockquote><p>The Porter, 2.3. He asks for a tip, often straight to the audience: for a moment the play steps out of Scotland and into the theatre.</p>");return}
 const cm2=t.closest("[data-cl-mode]");if(cm2){CL.mode=cm2.dataset.clMode;renderClassroom();return}
 if(t.closest("[data-cl-reveal]")){CL.shown=!CL.shown;renderCL();return}
 if(t.closest("[data-cl-new]")){clDoNow();renderCL();return}
 if(t.closest("[data-cl-exshow]")){CL.exShown=!CL.exShown;renderCL();return}
 if(t.closest("[data-cl-disc]")){clDisc();renderCL();return}
 if(t.closest("[data-cl-quote]")){clQuote();renderCL();return}
 const cts=t.closest("[data-ct-set]");if(cts){const T=CL.t;T.run=false;clearInterval(T.h);T.set=T.left=+cts.dataset.ctSet;renderCL();return}
 if(t.closest("[data-ct-go]")){const T=CL.t;T.run=!T.run;clearInterval(T.h);if(T.run){if(!T.left)T.left=T.set;T.h=setInterval(ctTick,1000)}renderCL();return}
 if(t.closest("[data-ct-reset]")){const T=CL.t;T.run=false;clearInterval(T.h);T.left=T.set;renderCL();return}
 if(t.closest("#t-witch")){const on=document.documentElement.dataset.witch!=="1";if(on)document.documentElement.dataset.witch="1";else delete document.documentElement.dataset.witch;lsSet("lf-witch-on",on?"1":"0");syncWitch(false);return}
 if(t.closest("[data-eggclose]")){$("#egg").hidden=true;return}
 if(t.closest("[data-uncurse]")){$("#curse").hidden=true;return}
 const sp=t.closest("[data-spot]");if(sp){rubSpot(sp,.25);return}
 const lg=t.closest(".leafglyph[data-egg]");if(lg){glyphClick(lg);return}
 if(t.closest("#home-btn")){crownClick();if(S.view!=="home")setView("home");window.scrollTo({top:0});return}
 const tab=t.closest(".tab");if(tab){setView(tab.dataset.view);window.scrollTo({top:0});return}
 const hm=t.closest("[data-home]");if(hm&&hm.dataset.home==="qexplode"){window.scrollTo({top:0});QV.mode="explode";setView("quotes");return}if(hm){const [k,v]=hm.dataset.home.split(":");window.scrollTo({top:0});if(k==="go")go(+v,false);else if(k==="view")setView(v);else if(k==="tour")openTour();else go(rnd(EV.length),false);return}
 const xl=t.closest("[data-xline]");if(xl){const k=+xl.dataset.xline,i=X.picked.indexOf(k);if(i>=0){X.picked.splice(i,1);xPicked([],[k])}else{X.picked.push(k);xPicked([k],X.picked.length>3?[X.picked.shift()]:[])}return}
 const xu=t.closest("[data-xunpick]");if(xu){const k=+xu.dataset.xunpick;X.picked=X.picked.filter(j=>j!==k);xPicked([],[k]);const l=document.querySelector('#extract-body [data-xline="'+k+'"]');if(l)l.focus({preventScroll:true});return}
 if(t.closest("[data-xrand]")){let n;do{n=EXTRACTS[rnd(EXTRACTS.length)].id}while(n===X.id);X.id=n;X.picked=[];X.focus=null;renderExtract();return}
 const xg=t.closest("[data-xgloss]");if(xg){X.gloss=!X.gloss;const x=EXTRACTS.find(e=>e.id===X.id),pb=xg.closest(".paper-body"),as=xg.closest(".xgloss");if(!pb||!as){renderExtract();return}pb.classList.toggle("nogloss",!X.gloss);xg.textContent=X.gloss?"Hide":"Show";const dl=as.querySelector("dl");if(dl)dl.remove();as.insertAdjacentHTML("beforeend",xGlossList(x));return}
 const xv=t.closest("[data-xlvl]");if(xv){X.lvl=+xv.dataset.xlvl;const st=$("#xstep1");if(!st){renderExtract();return}st.querySelectorAll("[data-xlvl]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.xlvl===X.lvl));const p=st.querySelector(".xpicked");if(p)p.dataset.lvl=X.lvl;return}
 const xt=t.closest("[data-xtimer]");if(xt){if(xt.dataset.xtimer==="reset"){X.timer.run=false;clearInterval(X.timer.h);X.timer.left=3000}else{X.timer.run=!X.timer.run;clearInterval(X.timer.h);if(X.timer.run){if(!X.timer.left)X.timer.left=3000;X.timer.h=setInterval(xTick,1000)}}const f=$("#t-face");if(f){f.textContent=fmtTime(X.timer.left);f.classList.remove("low")}const c=document.querySelector("#t-can .bcd");if(c)burnTo(c,X.timer.left/3000);const b=document.querySelector('[data-xtimer="go"]');if(b)b.textContent=X.timer.run?"Pause":"Start the clock";return}
 if(t.closest("#t-predict")){S.predict=!S.predict;renderLedger();return}
 const ms=t.closest("[data-mapsel]");if(ms){const id=ms.dataset.mapsel,prev=S.person;S.mapSel=id;if(PEOPLE[id])S.person=id;const inMap=!!ms.closest(".map-box,.person-picks");if(S.view!=="people"){setView("people");window.scrollTo({top:0})}else{updatePeople(prev);setHash();if(!inMap){const pp=document.querySelector(".person-page");if(pp)window.scrollTo({top:pp.getBoundingClientRect().top+window.scrollY-20})}else{const f=document.querySelector('.mn[data-mapsel="'+id+'"]');if(f&&ms.classList.contains("mn"))f.focus()}}return}
 const pl=t.closest("[data-plan-person]");if(pl){const T=TR.character.find(c=>c.id===pl.dataset.planPerson);P.f="character:"+T.id;P.e=T.steps[Math.floor(T.steps.length/2)].e;setView("plan");window.scrollTo({top:0});return}
 const qf=t.closest("[data-qf]");if(qf){const [k,v]=qf.dataset.qf.split(":");if(k==="act")QF.act=+v;else if(k==="flex")QF.flex=!QF.flex;else QF[k]=v;renderQuotes();return}
 const tm=t.closest("[data-term]");if(tm){const note=tm.closest(".note"),def=note.querySelector(".def");const open=tm.getAttribute("aria-expanded")==="true";note.querySelectorAll("[data-term]").forEach(b=>b.setAttribute("aria-expanded","false"));if(open){def.hidden=true}else{tm.setAttribute("aria-expanded","true");def.textContent=TERMS[tm.dataset.term];def.hidden=false}return}
 const dr=t.closest("[data-dir]");if(dr){const [id,k]=dr.dataset.dir.split(":").map(Number);const box=dr.closest(".direct");box.querySelectorAll("[data-dir]").forEach(b=>b.setAttribute("aria-pressed",b===dr));const eff=box.querySelector(".dir-eff");eff.textContent=DIRECT[id].o[k][1];eff.hidden=false;return}
 const be=t.closest("[data-be]");if(be){GM.dec.picked=+be.dataset.be;renderBe();return}
 if(t.closest("[data-be-next]")){GM.dec.path.push(GM.dec.picked);GM.dec.k++;GM.dec.picked=null;renderBe();const c=document.querySelector(".qz-card");if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView();return}
 if(t.closest("[data-be-restart]")){GM.dec={k:0,path:[],picked:null};renderBe();return}
 const sp2=t.closest("[data-spin]");if(sp2){const it=GM.spin.items[GM.spin.k];GM.spin.picked=sp2.dataset.spin;if(GM.spin.picked===it.kind)GM.spin.score++;renderSpin();return}
 if(t.closest("[data-spin-next]")){GM.spin.k++;GM.spin.picked=null;renderSpin();return}
 if(t.closest("[data-spin-new]")){newSpin();renderSpin();return}
 if(t.closest("[data-ins-show]")){GM.ins.shown=true;renderInsult();return}
 if(t.closest("[data-ins-next]")){let i;do{i=rnd(INSULTS.length)}while(i===GM.ins.i);GM.ins={i,shown:false};renderInsult();return}
 if(t.closest("[data-bz-go]")){const B=GM.bz;clearInterval(B.h);Object.assign(B,{run:true,left:60,score:0,n:0,flash:""});bzNew();B.h=setInterval(bzTick,1000);renderBlitz();return}
 const bz=t.closest("[data-bz]");if(bz){const B=GM.bz;if(!B.run)return;const ok=B.q.opts[+bz.dataset.bz]===B.q.ans;B.n++;if(ok)B.score++;B.flash=ok?"ok":"no";bzNew();renderBlitz();return}
 const qm=t.closest("[data-qz-mode]");if(qm){QZ.mode=qm.dataset.qzMode;if(QZ.mode==="round"&&(QZ.k>=10||qm.hasAttribute("data-restart")))newRound();renderQuiz();return}
 const qo=t.closest("[data-qz-opt]");if(qo){const q=QZ.qs[QZ.k];QZ.picked=+qo.dataset.qzOpt;QZ.res[QZ.k]=q.opts[QZ.picked]===q.ans;renderQZ();return}
 if(t.closest("[data-qz-next]")){QZ.k++;QZ.picked=null;renderQZ();const c=document.querySelector(".qz-card");if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView();return}
 const od=t.closest("[data-ord]");if(od){QZ.ord.picked.push(+od.dataset.ord);renderQZ();return}
 if(t.closest("[data-ord-new]")){newOrder();renderQZ();return}
 if(t.closest("[data-ord-reset]")){QZ.ord.picked=[];renderQZ();return}
 if(t.closest("[data-dn-reveal]")){QZ.shown=!QZ.shown;renderQZ();return}
 if(t.closest("[data-dn-new]")){newDoNow();renderQZ();return}
 if(t.closest("[data-plan-rand]")){const all=TR.character.map(x=>["character",x]).concat(TR.theme.map(x=>["theme",x]),TR.motif.map(x=>["motif",x]));const [ty,tt]=all[rnd(all.length)];P.f=ty+":"+tt.id;P.e=tt.steps[rnd(tt.steps.length)].e;renderPlan();return}
 const dp=t.closest(".seg [data-depth]");if(dp){setDepth(+dp.dataset.depth);return}
 const sd=t.closest("[data-setdepth]");if(sd){setDepth(+sd.dataset.setdepth);return}
 const ac=t.closest(".acard");if(ac){go(+ac.dataset.i,true);return}
 const st=t.closest("[data-step]");if(st){go(S.i+ +st.dataset.step,true);return}
 const g=t.closest("[data-go]");if(g){go(idx(+g.dataset.go),true);return}
 const gt=t.closest("[data-goto]");if(gt&&gt.dataset.goto){go(idx(+gt.dataset.goto),true);return}
 const oe=t.closest("[data-openev]");if(oe){[...document.querySelectorAll("dialog[open]")].forEach(closeDlg);if(S.view!=="timeline"){S.i=idx(+oe.dataset.openev);setView("timeline");window.scrollTo({top:0})}else go(idx(+oe.dataset.openev),true);return}
 const tr=t.closest("[data-trace]");if(tr){const [ty,id]=tr.dataset.trace.split(":");setTrace(ty,id,tr.dataset.goview||(S.view==="timeline"&&tr.classList.contains("btn")?"trace":null));return}
 const vg=t.closest("[data-view-go]");if(vg){setView(vg.dataset.viewGo);window.scrollTo({top:0});return}
 const gp=t.closest(".gap");if(gp){gp.classList.add("shown");gp.setAttribute("aria-label",gp.dataset.w);return}
 const rv=t.closest("[data-reveal]");if(rv){const nx=rv.nextElementSibling;if(nx){nx.hidden=false;nx.classList.add("revealed")}rv.remove();return}
 const ex=t.closest("[data-explode]");if(ex){renderExplode(ex.dataset.explode);return}
 const cm=t.closest("[data-cmp]");if(cm){const [a,b]=cm.dataset.cmp.split("-").map(Number);renderCompare(a,b);return}
 const ch=t.closest("[data-chart]");if(ch){S.chart=ch.dataset.chart;renderArcs();return}
 const lv=t.closest("button[data-lvl]");if(lv){S.lvl=+lv.dataset.lvl;const box=document.querySelector(".explode");if(box)box.dataset.lvl=S.lvl;document.querySelectorAll("#dlg-explode .seg [data-lvl]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.lvl===S.lvl));return}
 const sm=t.closest("[data-model]");if(sm){const m=sm.nextElementSibling;m.hidden=!m.hidden;sm.textContent=m.hidden?"Show a model note":"Hide the model note";return}
 const wr=t.closest("[data-writing]");if(wr){wr.nextElementSibling.hidden=false;wr.remove();return}
 const cl=t.closest("[data-close]");if(cl){closeDlg(cl.closest("dialog"));return}
});
/* while the 90-second tour is open it owns the keyboard: no page underneath reacts */
document.addEventListener("keydown",ev=>{if($("#tour").hidden)return;ev.stopImmediatePropagation();
 if(ev.key==="Escape")closeTour();else if(ev.key==="ArrowRight"){TOUR.i=Math.min(EV.length-1,TOUR.i+1);renderTour();tourTimer()}else if(ev.key==="ArrowLeft"){TOUR.i=Math.max(0,TOUR.i-1);renderTour();tourTimer()}else return;ev.preventDefault()},true);
document.addEventListener("keydown",ev=>{
 if(ev.key==="Enter"&&ev.target.id==="srch"){const f=document.querySelector("#srch-res button.srch-it");if(f){ev.preventDefault();f.click()}return}
 /* typing a character while the Search button has focus opens search with it ("/" and "?" keep their own shortcuts) */
 if(ev.target.id==="t-search"&&ev.key.length===1&&ev.key!==" "&&ev.key!=="/"&&ev.key!=="?"&&!ev.isComposing&&!ev.metaKey&&!ev.ctrlKey&&!ev.altKey){ev.preventDefault();openSearch(ev.key);return}
 if(ev.target.closest("input,textarea,select")||document.querySelector("dialog[open]"))return;
 if(ev.key==="/"){ev.preventDefault();openSearch();return}
 if(ev.key==="?"){ev.preventDefault();renderHelp();return}
 if(ev.key==="Escape"&&!$("#display-panel").hidden){$("#display-panel").hidden=true;return}
 if(!ev.metaKey&&!ev.ctrlKey&&!ev.altKey){eggKeys(ev);eggKeys2(ev)}
 if(ev.metaKey||ev.ctrlKey||ev.altKey)return;
 if((ev.key==="Enter"||ev.key===" ")&&ev.target.matches("#rd-text .rl")){ev.preventDefault();ev.target.click();return}
 if((ev.key==="Enter"||ev.key===" ")&&ev.target.matches("[role=button]")){ev.preventDefault();ev.target.dispatchEvent(new MouseEvent("click",{bubbles:true}));return}
 if(kon>=5&&ev.key.startsWith("Arrow"))return;
 if(S.view==="timeline"&&ev.key==="ArrowRight"){go(S.i+1,false);ev.preventDefault()}
 else if(S.view==="timeline"&&ev.key==="ArrowLeft"){go(S.i-1,false);ev.preventDefault()}
 else if(["1","2","3"].includes(ev.key))setDepth(+ev.key);

});
document.addEventListener("input",ev=>{const el=ev.target,n=el.dataset&&el.dataset.note;if(n)lsSet("lf-"+n,el.value);
 if(el.id==="qb-search"){QF.s=el.value;renderQBResults()}
 if(el.id==="srch")renderSearch();
 if(el.id==="wh-in"){QV.word=el.value;renderHunt(false)}
 if(el.dataset&&el.dataset.planNote)lsSet(el.dataset.planNote,el.value);
 if(el.dataset&&el.dataset.xq)lsSet(xKey()+"-q"+el.dataset.xq,el.value);
 if(el.dataset&&el.dataset.xnote)lsSet(xKey()+"-"+el.dataset.xnote,el.value);
 if(el.dataset&&el.dataset.xfield){lsSet(xKey()+"-"+el.dataset.xfield,el.value);if(el.dataset.xfield==="essay"){const w=el.value.trim()?el.value.trim().split(/\s+/).length:0;$("#x-wc").textContent=w+" words"}}});
document.addEventListener("change",ev=>{const el=ev.target;if(el.id==="plan-e"){P.e=+el.value;renderPlanOut()}if(el.id==="plan-f"){P.f=el.value;renderPlanOut()}if(el.id==="x-sel"){X.id=+el.value;X.picked=[];X.focus=null;renderExtract()}if(el.id==="x-focus"){X.focus=el.value;renderExtract()}if(el.id==="cl-lim"){CL.limit=+el.value;CL.dn=null;CL.disc=null;CL.quote=null;CL.ex=null;CL.cold=null;renderClassroom()}if(el.id==="cl-ex"){CL.ex=+el.value;CL.exShown=false;renderCL()}});
document.addEventListener("change",ev=>{const el=ev.target;if(el.dataset&&el.dataset.ck)lsSet(el.dataset.ck,el.checked?"1":"")});
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",ev=>{if(ev.target!==d)return;const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeDlg(d)}));

$("#t-recall").onclick=function(){S.recall=!S.recall;this.setAttribute("aria-pressed",S.recall);if(S.view==="timeline")renderLeaf(true);else if(S.view==="quotes")renderQBResults()};
$("#t-present").onclick=function(){const on=this.getAttribute("aria-pressed")!=="true";this.setAttribute("aria-pressed",on);if(on){document.documentElement.dataset.present="1"}else delete document.documentElement.dataset.present;if(S.view!=="steps")window.scrollTo({top:0})};
$("#t-clear").onclick=function(){const on=this.getAttribute("aria-pressed")!=="true";this.setAttribute("aria-pressed",on);if(on)document.documentElement.dataset.read="clear";else delete document.documentElement.dataset.read;lsSet("lf-clear",on?"1":"0")};
function isDark(){const t=document.documentElement.dataset.theme;return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches}
/* Lighting, as on the sister sites (Daisy, 12 Dec 2026): Auto, Fair day ("So foul and fair a day") and Thick night ("Come, thick night"); kept in lf-theme */
const HOST_TH=document.documentElement.getAttribute("data-theme");
function applyTheme(v){if(v!=="light"&&v!=="dark")v="auto";const r=document.documentElement;if(v==="auto"){if(HOST_TH)r.setAttribute("data-theme",HOST_TH);else r.removeAttribute("data-theme")}else r.dataset.theme=v;
 document.querySelectorAll("button[data-theme-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.themeSet===v));lsSet("lf-theme",v)}
function syncNight(){applyTheme(lsGet("lf-theme")||"auto")}
document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("button[data-theme-set]");if(b)applyTheme(b.dataset.themeSet)});
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",syncNight)}catch(e){}
$("#t-help").onclick=renderHelp;

