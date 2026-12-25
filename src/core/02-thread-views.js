/* ================= THREAD ================= */
function buildThread(){
 const th=$("#thread");let h='<svg class="arcs" aria-hidden="true"><line class="base" id="baseline"/><g id="arcg"></g></svg>';
 ACTS.forEach(a=>{
  const evs=EV.map((e,i)=>[e,i]).filter(([e])=>e.act===a.n);
  const x0=xPct(evs[0][1])-1.2,x1=xPct(evs[evs.length-1][1])+1.2;
  h+='<div class="act-tick" style="left:'+x0+'%;width:'+(x1-x0)+'%"></div>';
  h+='<button class="act-lab" data-act="'+a.n+'" style="left:'+((x0+x1)/2)+'%"><b>'+a.r+'</b>'+a.name+'</button>';
 });
 EV.forEach((e,i)=>{h+='<button class="node" data-i="'+i+'" style="left:'+xPct(i)+'%" aria-label="'+esc("Moment "+(i+1)+" of "+EV.length+" ("+e.sc+"): "+e.title)+'"><i></i><span>'+scLab(i)+'</span><em class="tip">'+esc(e.title)+'</em></button>'});
 th.innerHTML=h;frThread();
 th.addEventListener("click",ev=>{
  const n=ev.target.closest(".node");if(n){go(+n.dataset.i,true);return}
  const a=ev.target.closest(".act-lab");if(a){go(EV.findIndex(e=>e.act===+a.dataset.act),true)}
 });
}
let lastThreadW=0;
function updateThread(animate){
 if($("#thread-block").hidden)return;
 frThread();
 const t=traceItem();const set=t?new Set(t.steps.map(s=>s.e)):null;const seen=getSeen(),conf=getConf();
 document.querySelectorAll(".node").forEach(n=>{
  const i=+n.dataset.i,id=EV[i].id;
  n.classList.toggle("lit",!!set&&set.has(id));
  n.classList.toggle("dim",!!set&&!set.has(id));
  n.classList.toggle("seen",seen.has(id));n.dataset.conf=conf[id]||0;
  n.setAttribute("aria-current",S.view==="timeline"&&i===S.i?"true":"false");
 });
 document.querySelectorAll(".act-lab").forEach(a=>a.setAttribute("aria-current",S.view==="timeline"&&+a.dataset.act===EV[S.i].act?"true":"false"));
 const th=$("#thread"),W=th.clientWidth||1000,H=th.clientHeight||132,BY=Math.round(H*.64);lastThreadW=W;
 th.querySelector("svg.arcs").setAttribute("viewBox","0 0 "+W+" "+H);
 const bl=$("#baseline");bl.setAttribute("x1",W*.015);bl.setAttribute("x2",W*.985);bl.setAttribute("y1",BY);bl.setAttribute("y2",BY);
 let arcs="";const peaks=[];const ids=t?[...new Set(t.steps.map(s=>s.e))].sort((a,b)=>a-b):[];
 for(let k=0;k<ids.length-1;k++){const x1=xPct(idx(ids[k]))/100*W,x2=xPct(idx(ids[k+1]))/100*W,hgt=Math.min(BY-46,10+(x2-x1)*.09);
  const d="M"+x1.toFixed(1)+" "+BY+" Q"+((x1+x2)/2).toFixed(1)+" "+(BY-hgt*2).toFixed(1)+" "+x2.toFixed(1)+" "+BY;
  peaks.push([(x1+x2)/2,BY-hgt]);
  arcs+='<path class="arc hatch'+(animate?' draw':'')+'" d="'+d+'" style="animation-delay:'+(k*.42+.35).toFixed(2)+'s"/><path class="arc'+(animate?' draw':'')+'" pathLength="1" d="'+d+'" style="animation-delay:'+(k*.42).toFixed(2)+'s"/>';}
 if(S.trace&&S.trace.type==="motif"&&S.trace.id==="blood")arcs+=peaks.map((p,k)=>'<circle class="drip" cx="'+p[0].toFixed(1)+'" cy="'+(p[1]+2).toFixed(1)+'" r="2.8" style="animation-delay:'+(1.2+k*.55).toFixed(2)+'s"/>').join("");
 $("#arcg").innerHTML=arcs;
 document.querySelectorAll(".node").forEach(n=>{const i=n.querySelector("i"),p=ids.indexOf(EV[+n.dataset.i].id);i.style.animation=(animate&&p>=0)?"nodepop .45s "+(Math.max(0,p*.42-.05)).toFixed(2)+"s both":""});
 $("#tracing-pill").innerHTML=t?'<span class="tracing">Following: '+esc(t.name)+' <button type="button" id="clear-trace" aria-label="Stop following this thread">×</button></span>':"";
 const ct=$("#clear-trace");if(ct)ct.onclick=()=>{S.trace=null;renderAll();};
}
function scrollThread(){if($("#thread-block").hidden)return;const sc=$("#thread-scroll");if(sc.scrollWidth<=sc.clientWidth)return;const n=document.querySelector('.node[data-i="'+S.i+'"]');if(!n)return;const target=n.offsetLeft-sc.clientWidth/2;sc.scrollTo({left:target,behavior:"smooth"})}

/* ================= TIMELINE VIEW ================= */
function renderAct(){
 const ev=EV[S.i],a=ACTS[ev.act-1];
 const aOk=frActDone(a.n);
 $("#act-head").innerHTML='<div class="act-head"><p class="kick">Act '+a.r+'</p><h2>'+esc(aOk?a.name:frActLab(a))+(aOk?'.':'')+'</h2>'+(aOk?'<p class="tagline">'+esc(a.tag)+'</p><p class="bigq"><span class="mono">Big question</span><q>'+esc(a.q)+'</q></p>':'')+'</div>';
 const t=traceItem(),set=t?new Set(t.steps.map(s=>s.e)):null;
 $("#act-cards").innerHTML=EV.map((e,i)=>e.act!==a.n?"":'<button class="acard'+(set&&!set.has(e.id)?' dim':'')+'" data-i="'+i+'" aria-current="'+(i===S.i)+'">'+G(e.glyph)+'<span class="n">'+e.sc+'</span><h3>'+esc(frEvTitle(e))+'</h3>'+(frEvOk(e)?'<p>'+esc(e.short)+'</p>':'')+'</button>').join("");
 requestAnimationFrame(()=>{const cur=document.querySelector('.acard[aria-current="true"]');if(cur){const box=$("#act-cards");if(box.scrollWidth>box.clientWidth)box.scrollTo({left:cur.offsetLeft-16,behavior:"smooth"})}})
}
function quoteHTML(q,withGap){
 let t=verse(q.t);
 if(withGap&&S.recall){
  const clean=w=>String(w||"").replace(/^[‘“'"]+|[”’“‘'",.;:!?]+$/g,"");
  const STOP=new Set("about after again against because before being could every from have into more must shall should than that their them then there these they this those through very were what when where which while will with would your".split(" "));
  let g=clean(q.gap);
  const plain=q.t.replace(/ \/ /g," ");
  if(!g||plain.toLowerCase().indexOf(g.toLowerCase())<0){
   const ws=(plain.match(/[A-Za-z’'-]+/g)||[]).map(clean).filter(w=>w.length>=4&&!STOP.has(w.toLowerCase()));
   g=ws.length?ws.reduce((a,b)=>b.length>=a.length?b:a):clean((plain.match(/[A-Za-z’'-]+/g)||[""]).slice(-1)[0]);
  }
  if(g){
   const e=esc(g),parts=t.split("<br>");
   for(let i=parts.length-1;i>=0;i--){
    let k=parts[i].lastIndexOf(e);
    if(k<0){const m=parts[i].toLowerCase().lastIndexOf(e.toLowerCase());if(m>=0){k=m}}
    if(k>=0){const shown=parts[i].slice(k,k+e.length);
     parts[i]=parts[i].slice(0,k)+'<button type="button" class="gap" data-w="'+shown+'" aria-label="Hidden word: tap to reveal">'+shown+'</button>'+parts[i].slice(k+e.length);break}
   }
   t=parts.join("<br>");
  }
 }
 return '‘'+t+'’';
}
function chips(ev){
 return ev.chars.map(c=>{const ch=CH[c]||{n:c};if(ch.t){const on=S.trace&&S.trace.type==="character"&&S.trace.id===c;return '<button type="button" class="chip'+(on?' on':'')+'" data-trace="character:'+c+'" title="Trace '+esc(ch.n)+' through the play">'+esc(ch.n)+'</button>'}return c==="porter"?'<button type="button" class="chip plain" data-remember>'+esc(ch.n)+'</button>':c==="seyton"?'<button type="button" class="chip plain" data-seyton>'+esc(ch.n)+'</button>':'<span class="chip plain">'+esc(ch.n)+'</span>'}).join("");
}
function tagList(ev,type){
 const list=type==="theme"?ev.themes:ev.motifs;
 return list.map(id=>{const t=TR[type].find(x=>x.id===id);const on=S.trace&&S.trace.type===type&&S.trace.id===id;return '<button type="button" class="tag'+(type==="motif"?' motif':'')+(on?' on':'')+'" data-trace="'+type+':'+id+'">'+esc(t.name)+'</button>'}).join("");
}
function renderLeaf(anim){
 const ev=EV[S.i],leaf=$("#leaf"),prev=EV[S.i-1],next=EV[S.i+1],fr=!frEvOk(ev)&&!fr9S().show["leaf:"+ev.id];if(!fr)markSeen(ev.id);
 const t=traceItem();let tn="";
 if(t){const k=t.steps.findIndex(s=>s.e===ev.id);if(k>=0){const st=t.steps[k];const pe=t.steps[k-1],ne=t.steps[k+1];
  tn='<div class="note trailnote"><h4>On the '+esc(t.name)+' thread · '+(k+1)+' of '+t.steps.length+'</h4><p>‘'+verse(st.q)+'’</p><p style="font-family:var(--f-body);font-size:.95rem;margin-top:6px">'+esc(st.n)+'</p><div class="row"><button type="button" data-goto="'+(pe?pe.e:"")+'" '+(pe?'':'disabled')+'>← Previous</button><button type="button" data-goto="'+(ne?ne.e:"")+'" '+(ne?'':'disabled')+'>Next on thread →</button></div></div>'}}
 const ex=EXPLODE[ev.id]?'<button type="button" class="btn red" data-explode="'+ev.id+'">'+ICON.burst.replace('<svg','<svg class="ico"')+'Explode the quote</button>':"";
 const firstMotif=ev.motifs[0]?TR.motif.find(m=>m.id===ev.motifs[0]):null;
 const tm=firstMotif?'<button type="button" class="btn" data-trace="motif:'+firstMotif.id+'">Trace '+esc(firstMotif.name.toLowerCase())+' →</button>':"";
 const plot=S.recall?'<button type="button" class="reveal" data-reveal="plot"><span class="mono">Recall</span>What happens in this moment? Say it aloud or jot it down, then tap to check.</button><p class="plot" hidden>'+esc(ev.plot)+'</p>':'<p class="plot">'+esc(ev.plot)+'</p>';
 const frThen=ev.then.to&&!frIdOk(ev.then.to);
 const then=frThen?'<div class="then"><span class="hand" aria-hidden="true">☞</span><div><p class="lab" style="margin:0">Therefore</p><p>What happens next? Read on to find out.</p>'+frReadOn()+'</div></div>':ev.then.to?(S.recall?'<button type="button" class="reveal" data-reveal="then"><span class="mono">Therefore…</span>What happens as a result? Predict, then tap to check.</button><div class="then" hidden>':'<div class="then">')+'<span class="hand" aria-hidden="true">☞</span><div><p class="lab" style="margin:0">Therefore</p><p>'+esc(ev.then.t)+'</p><button type="button" class="go" data-go="'+ev.then.to+'">Go to '+byId(ev.then.to).sc+' · '+esc(byId(ev.then.to).title)+' →</button></div></div>':'<div class="then"><span class="hand" aria-hidden="true">☞</span><div><p class="lab" style="margin:0">Finally</p><p>'+esc(ev.then.t)+'</p></div></div>';
 const echoes=ECHOES.filter(p=>(p.a===ev.id||p.b===ev.id)&&frIdOk(p.a===ev.id?p.b:p.a));
 const arc=ev.arc?'<div class="note" data-d="2"><h4>Character journey</h4><dl class="journey"><dt>Before</dt><dd>'+esc(ev.arc[0])+'</dd><dt>Now</dt><dd class="now">'+esc(ev.arc[1])+'</dd><dt>Later</dt><dd>'+esc(frMore()?'Read on to find out.':ev.arc[2])+'</dd></dl></div>':"";
 leaf.innerHTML=
 '<div class="leaf-main">'+
  '<p class="meta mono"><b>Act '+ev.act+' · Scene '+ev.sc.replace(/^\d\./,"").replace(/–\d\./,"–")+'</b> · '+esc(ev.place)+' · Moment '+(S.i+1)+' of '+EV.length+'</p>'+
  '<div class="title-row"><h2 id="leaf-title">'+esc(ev.title)+'</h2><div class="leafglyph" data-egg="'+ev.glyph+'">'+G(ev.glyph)+'</div></div>'+(ev.id===20?'<button type="button" class="spot" data-spot aria-label="A spot of blood on the page. Rub it out."></button>':"")+
  '<p class="lab">What happens</p>'+plot+
  (S.recall?"":'<p class="more" data-d="2">'+esc(ev.more)+'</p>')+
  '<div class="blk"><p class="lab">Who is here</p><div class="who">'+chips(ev)+'</div></div>'+
  '<figure class="quote"><p class="lab">Key quotation</p><blockquote>'+quoteHTML(ev.q,true)+'</blockquote><figcaption>'+esc(ev.q.s)+' · '+ev.sc+'</figcaption><div class="q-actions">'+ex+tm+sv5(ev.q.t,ev.q.s,evScene(ev),String(ev.id),"btn",true)+'</div></figure>'+
  (ev.q2?'<figure class="quote q2" data-d="2"><p class="lab">Also worth knowing</p><blockquote>'+quoteHTML(ev.q2,false)+'</blockquote><figcaption>'+esc(ev.q2.s)+'</figcaption><div class="q-actions">'+(EXPLODE[ev.id+"b"]?'<button type="button" class="btn" data-explode="'+ev.id+'b">'+ICON.burst.replace('<svg','<svg class="ico"')+'Explode this one too</button>':"")+sv5(ev.q2.t,ev.q2.s,evScene(ev),EXPLODE[ev.id+"b"]?ev.id+"b":"","btn",true)+'</div></figure>':"")+
  then+directHTML(ev)+
  (frMore()?frCover('<section class="deep"><h3>Going deeper</h3>'+ev.deep.map(p=>'<p>'+p+'</p>').join("")+(ev.debate?'<div class="debate"><span class="mono">Argue it</span><q>'+esc(ev.debate)+'</q></div>':"")+'</section>',"Going deeper and Argue it look across the whole play.","deep:"+ev.id,"",'data-d="3"'):'<section class="deep" data-d="3"><h3>Going deeper</h3>'+ev.deep.map(p=>'<p>'+p+'</p>').join("")+(ev.debate?'<div class="debate"><span class="mono">Argue it</span><q>'+esc(ev.debate)+'</q></div>':"")+'</section>')+
  '<p class="upsell" data-only="1">Why does this moment matter?<button type="button" class="btn" data-setdepth="2">Switch to Study</button></p>'+
  confHTML(ev)+'<nav class="turnbar" aria-label="Turn the page">'+
   (prev?'<button type="button" data-step="-1"><span class="mono">← Previous · '+prev.sc+'</span><span class="cw">'+esc(frEvTitle(prev))+'</span></button>':'<span></span>')+
   (next?'<button type="button" class="next" data-step="1"><span class="mono">'+(frEvOk(next)?'Catchword · ':'')+'next '+next.sc+' →</span><span class="cw">'+esc(frEvTitle(next))+'</span></button>':'<button type="button" class="next" data-view-go="arcs"><span class="mono">Finis · see the arcs →</span><span class="cw">The whole shape</span></button>')+
  '</nav>'+
 '</div>'+
 '<aside class="margins" aria-label="Notes in the margin">'+
  '<p class="margin-head">In the margins</p>'+vigHTML(evScene(ev),"leaf")+tn+
  '<div class="note"><h4>What changes</h4><p>'+esc(ev.change)+'</p></div>'+arc+
  '<div class="note"><h4>Themes · ideas</h4><div class="tags">'+tagList(ev,"theme")+'</div></div>'+
  (ev.motifs.length?'<div class="note" data-d="2"><h4>Motifs · images that return</h4><div class="tags">'+tagList(ev,"motif")+'</div></div>':"")+
  '<div class="note gcse" data-d="2"><h4>'+(isY9()?"The key point":"The GCSE point")+aoChip("AO1")+(isY9()?"":aoChip("AO2"))+'</h4><p>'+esc(frMore()&&/\blater\b/.test(ev.insight)?"Read on: this moment is picked up again further into the play.":ev.insight)+'</p></div>'+ctxNote(ev)+
  '<div class="note" data-d="2"><h4>Shakespeare’s method · tap a term</h4><div class="terms">'+termsHTML(ev.method)+'</div><p class="def" hidden></p></div>'+
  (echoes.length?'<div class="note" data-d="3"><h4>Echoes elsewhere · structure</h4>'+echoes.map(p=>{const o=byId(p.a===ev.id?p.b:p.a);return '<button type="button" class="echo" data-cmp="'+p.a+'-'+p.b+'"><b>'+o.sc+'</b>Compare with ‘'+esc(o.title)+'’ →</button>'}).join("")+'</div>':"")+
 '</aside>';
 if(fr){const to=SCI[ev.sc.split("–")[0]]>frAt()?ev.sc.split("–")[0]:PLAY[Math.min(PLAY.length-1,frAt()+1)].id;
  leaf.innerHTML=frCover(leaf.innerHTML,"You have not reached "+ev.sc+" yet.","leaf:"+ev.id,'<button type="button" class="btn red" data-sgo="readsc:'+to+'">Read '+to+' in the play</button>')}
 if(anim){leaf.classList.remove("turn");void leaf.offsetWidth;leaf.classList.add("turn")}
 const mt=$("#mn-t");if(mt)mt.textContent=ev.sc+(frEvOk(ev)?" · "+ev.title:"");
}

/* ================= TRACE VIEW ================= */
function renderPicker(){
 const row=(type,lab,sub)=>'<div class="pick-row"><span class="mono">'+lab+'<em>'+sub+'</em></span><div class="opts">'+TR[type].map(t=>'<button type="button" class="pick" data-trace="'+type+':'+t.id+'" aria-pressed="'+(!!S.trace&&S.trace.type===type&&S.trace.id===t.id)+'">'+esc(t.name)+'</button>').join("")+'</div></div>';
 $("#picker").innerHTML=row("character","Characters","people who change")+row("theme","Themes","ideas the play explores")+row("motif","Motifs","images and words that return");
}
function renderTrail(){
 const t=traceItem();if(!t){$("#trail").innerHTML="";return}
 const kind={character:"Trace a character",theme:"Trace a theme",motif:"Trace a motif"}[S.trace.type];
 const first=t.steps[0],last=t.steps[t.steps.length-1],fo=frMore()&&!fr9S().all.trace;
 const nm=S.trace.type==="character"?t.name:t.name.toLowerCase().replace(/ & /g," and ");
 const qtxt=S.trace.type==="character"?"Starting with this extract, explore how Shakespeare presents "+t.name+" as a character who changes.":S.trace.type==="theme"?"Starting with this extract, explore how Shakespeare presents "+nm+" in Macbeth.":"Starting with this extract, explore how Shakespeare uses the motif of "+nm+" in Macbeth.";
 $("#trail").innerHTML=
 '<div class="trail-head"><div><p class="kick">'+kind+(t.role?' · '+esc(t.role):"")+'</p><h2>'+esc(t.name)+'.</h2>'+(fo?frCover('<p class="thesis">'+esc(t.thesis)+'</p>',"The summary follows the thread to the end of the play.","thesis:"+S.trace.type+":"+S.trace.id):'<p class="thesis">'+esc(t.thesis)+'</p>')+'</div><p class="count"><b>'+t.steps.length+'</b>'+(fo?'so far':'moments on the thread')+'</p></div>'+(fo&&t.hid?'<p class="fr9-more">'+t.hid+' more moment'+(t.hid===1?' is':'s are')+' in scenes you have not read yet. <button type="button" class="btn" data-fr9all="trace">Show them</button></p>':"")+
 '<ol class="trail">'+t.steps.map(s=>{const e=byId(s.e);return '<li class="step"><span class="sc-no">'+(s.r||e.sc.split("–")[0])+'<small>ACT '+ACTS[e.act-1].r+'</small></span><div><h3>'+esc(e.title)+'</h3><blockquote>‘'+verse(s.q)+'’</blockquote><p>'+esc(s.n)+'</p></div><button type="button" class="btn open" data-openev="'+s.e+'">Open the moment →</button></li>'}).join("")+'</ol>'+
 (first?'<div class="essay"><div><p class="mono">Telescope</p><h3>How it changes</h3><p>It begins with <q>'+esc(first.q.split(" / ")[0])+'</q> ('+(first.r||byId(first.e).sc)+') and ends with <q>'+esc(last.q.split(" / ")[0])+'</q> ('+(last.r||byId(last.e).sc)+'). Say in one sentence what has changed between those two moments, and why.</p></div>'+
 '<div><p class="mono">Try it</p><h3>An exam-style question</h3><p><q>'+esc(qtxt)+'</q></p><p style="margin-top:8px;color:var(--ink-2)">Pick one moment for the microscope (the extract) and two from this thread for the telescope (the whole play).</p></div></div>':'');
}

/* ================= ARCS VIEW ================= */
/* the shading between the two lines: which of them is higher, and the points where they change places.
   Both lines are read off every quarter-slot where both exist. */
function chartGap(C,X,Y){
 const at=(ser,x)=>{const P=ser.pts.map(p=>[X(idx(p[0])),p[1]]);if(x<P[0][0]||x>P[P.length-1][0])return null;for(let i=1;i<P.length;i++)if(x<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return P[P.length-1][1]};
 const ends=[C.a,C.b].map(q=>[X(idx(q.pts[0][0])),X(idx(q.pts[q.pts.length-1][0]))]);
 const x0=Math.max(ends[0][0],ends[1][0]),x1=Math.min(ends[0][1],ends[1][1]),n=240,runs=[],cross=[];let cur=null,last=null;
 for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,a=at(C.a,x),b=at(C.b,x),k=a>=b?"a":"b",p=[x,a,b];
  if(cur&&cur.k!==k){const t=(last[2]-last[1])/((last[2]-last[1])-(b-a)),cx=last[0]+(x-last[0])*t,cv=last[1]+(a-last[1])*t,c=[cx,cv,cv];cur.p.push(c);cross.push([cx,Y(cv)]);runs.push(cur);cur={k:k,p:[c]}}
  if(!cur)cur={k:k,p:[]};cur.p.push(p);last=p}
 if(cur)runs.push(cur);
 const d=q=>"M"+q.p.map(p=>p[0].toFixed(1)+" "+Y(p[1]).toFixed(1)).join("L")+"L"+q.p.slice().reverse().map(p=>p[0].toFixed(1)+" "+Y(p[2]).toFixed(1)).join("L")+"Z";
 return {fill:runs.map(q=>'<path class="gp-'+q.k+'" d="'+d(q)+'"/>').join(""),ring:cross.map(c=>'<circle class="gp-x" cx="'+c[0].toFixed(1)+'" cy="'+c[1].toFixed(1)+'" r="13"/>').join("")}}
/* one woodcut sign over each act of the chart */
const CHART_ACT=["witches","dagger","crown","cauldron","trees"];
function chartSVG(key){
 const C=CHARTS[key],W=1000,L=24,R=24,T=74,pw=W-L-R,ph=326;
 const X=i=>L+(slot(i)+.5)*(pw/SLOTS),Y=v=>T+ph*(1-v/100);
 /* scene numbers sit below the lowest label that hangs under its point, so the two never overlap */
 const AX=Math.max(T+ph+22,...C.ann.filter(a=>a.p!=="u").map(a=>Y(C[a.s].pts.find(q=>q[0]===a.e)[1])+32+24)),H=AX+28;
 let s='<svg viewBox="0 0 '+W+' '+H+'" role="group" aria-labelledby="chart-t chart-d"><title id="chart-t">'+esc(C.title)+'</title><desc id="chart-d">'+esc(C.sub)+'</desc>';
 ACTS.forEach((a,k)=>{const evs=EV.map((e,i)=>[e,i]).filter(([e])=>e.act===a.n);const x0=X(evs[0][1])-pw/SLOTS*.5,x1=X(evs[evs.length-1][1])+pw/SLOTS*.5;
  if(k%2===0)s+='<rect class="band" x="'+x0+'" y="'+T+'" width="'+(x1-x0)+'" height="'+ph+'"/>';
  const lb=a.r+' '+a.name.toUpperCase(),lw=lb.length*7.2;
  s+=G(CHART_ACT[k]).replace('<svg ','<svg x="'+((x0+x1)/2-lw/2-18).toFixed(1)+'" y="'+(T-71)+'" width="28" height="28" ')+'<text x="'+((x0+x1)/2+15)+'" y="'+(T-52)+'" text-anchor="middle" font-size="11">'+lb+'</text>'});
 const gap=chartGap(C,X,Y);
 s+='<defs><pattern id="gp-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path class="gp-ln" d="M0 3H6"/></pattern></defs>';
 [0,50,100].forEach(v=>s+='<line class="grid" x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/>');
 s+='<text x="'+(L+6)+'" y="'+(Y(100)+16)+'" font-size="11">↑ '+C.top.toUpperCase()+'</text><text x="'+(L+6)+'" y="'+(Y(0)-8)+'" font-size="11">↓ '+C.bot.toUpperCase()+'</text>';
 EV.forEach((e,i)=>{s+='<text x="'+X(i)+'" y="'+AX+'" text-anchor="middle" font-size="11">'+scLab(i)+'</text>'});
 const line=(ser,cls)=>'<path class="'+cls+'" d="'+ser.pts.map((p,k)=>(k?"L":"M")+X(idx(p[0])).toFixed(1)+" "+Y(p[1]).toFixed(1)).join(" ")+'"/>';
 s+='<defs><clipPath id="rv"><rect class="revealrect" x="0" y="0" width="'+W+'" height="'+H+'"/></clipPath></defs><g clip-path="url(#rv)">'+gap.fill+line(C.a,"l1")+line(C.b,"l2")+gap.ring+'</g><g class="anns">';
 [[C.a,"nm1"],[C.b,"nm2"]].forEach(([ser,c])=>{const p=ser.pts[0],o=ser.lab||[-8,-14];s+='<text class="'+c+'" x="'+(X(idx(p[0]))+o[0]).toFixed(1)+'" y="'+(Y(p[1])+o[1]).toFixed(1)+'" font-size="18">'+esc(ser.name)+'</text>'});
 const marks=(ser,cls,shape)=>ser.pts.map(p=>{const e=byId(p[0]),x=X(idx(p[0])),y=Y(p[1]);const lab=esc(ser.name+" at "+e.sc+", "+e.title+". Open this scene.");
  return shape==="d"?'<path class="'+cls+'" tabindex="0" role="button" data-openev="'+p[0]+'" aria-label="'+lab+'" d="M'+x+' '+(y-8)+' L'+(x+8)+' '+y+' L'+x+' '+(y+8)+' L'+(x-8)+' '+y+'Z"><title>'+lab+'</title></path>':'<circle class="'+cls+'" tabindex="0" role="button" data-openev="'+p[0]+'" aria-label="'+lab+'" cx="'+x+'" cy="'+y+'" r="6.5"><title>'+lab+'</title></circle>'}).join("");
 C.ann.forEach(a=>{const ser=C[a.s],p=ser.pts.find(q=>q[0]===a.e);const x=X(idx(a.e)),y=Y(p[1]);const up=a.p==="u";const ty=up?y-22:y+32;const anchor=a.a||(x<L+90?"start":x>W-R-110?"end":"middle");const tx=x+(a.a==="start"?8:a.a==="end"?-8:0);
  s+='<line class="lead" x1="'+x+'" y1="'+(up?y-9:y+9)+'" x2="'+x+'" y2="'+(up?ty+5:ty-15)+'"/><text class="ann" x="'+tx+'" y="'+ty+'" text-anchor="'+anchor+'" font-size="17">'+esc(a.t)+'</text>'});
 s+='</g><g clip-path="url(#rv)">'+marks(C.a,"m1","c")+marks(C.b,"m2","d")+'</g>';
 return s+'</svg>';
}
function arcSeg(){return '<div class="seg" role="group" aria-label="Choose a chart">'+[["cross","The Macbeths"],["crown","Crown &amp; conscience"],["bodies","The body count"],["voices","Who speaks"],["motifs","Motif map"],["light","Night and day"]].map(([k,l])=>'<button type="button" data-chart="'+k+'" aria-pressed="'+(S.chart===k)+'">'+l+'</button>').join("")+'</div>'}
function renderArcs(){
 if(frMore()&&!fr9S().show.arcs&&!renderArcs.busy){renderArcs.busy=1;try{renderArcs()}finally{renderArcs.busy=0}const b=$("#arcs-body");b.innerHTML=frCover(b.innerHTML,"The arcs follow each character to the end of the play.","arcs",frReadOn());return}
 if(S.chart==="light"){renderLight();return}
 if(S.chart==="voices"||S.chart==="motifs"){renderArcs2();return}
 if(S.chart==="bodies"){$("#arcs-body").innerHTML='<div class="arc-top"><div><p class="lab">Violence across the play</p><h2>The body count</h2><p>Who dies, who is responsible, and whether we see it, hear it or are only told.</p></div>'+arcSeg()+'</div><div style="margin-top:18px">'+bodiesHTML()+'</div>';return}
 const C=CHARTS[S.chart];
 const table='<details class="alt"><summary>Show these values as a table</summary><div style="overflow-x:auto"><table><thead><tr><th>Scene</th><th>'+esc(C.a.name)+'</th><th>'+esc(C.b.name)+'</th></tr></thead><tbody>'+EV.filter(e=>C.a.pts.some(p=>p[0]===e.id)||C.b.pts.some(p=>p[0]===e.id)).map(e=>{const a=C.a.pts.find(p=>p[0]===e.id),b=C.b.pts.find(p=>p[0]===e.id);return '<tr><td>'+e.sc+' '+esc(e.title)+'</td><td>'+(a?a[1]:"–")+'</td><td>'+(b?b[1]:"–")+'</td></tr>'}).join("")+'</tbody></table></div></details>';
 const people=TR.character.map(c=>{const f=c.steps[0],l=c.steps[c.steps.length-1];return '<div class="person"><p class="role">'+esc(c.role)+'</p><h3>'+esc(c.name)+'</h3><p class="th">'+esc(c.thesis)+'</p><div class="fromto"><b>From</b><span>‘'+esc(f.q.split(" / ")[0])+'’ · '+(f.r||byId(f.e).sc)+'</span><b>To</b><span>‘'+esc(l.q.split(" / ")[0])+'’ · '+(l.r||byId(l.e).sc)+'</span></div><button type="button" class="btn" data-trace="character:'+c.id+'" data-goview="trace">Trace '+(c.id==="witches"?"them":"the journey")+' →</button></div>'}).join("");
 $("#arcs-body").innerHTML=
 '<div class="arc-top"><div><p class="lab">One reading of the play</p><h2>'+esc(C.title)+'</h2><p>'+esc(C.sub)+'</p></div>'+arcSeg()+'</div>'+
 '<div class="chart-box">'+chartSVG(S.chart)+'</div>'+
 '<div class="legend"><span><svg viewBox="0 0 34 12"><line x1="0" y1="6" x2="34" y2="6" stroke="currentColor" stroke-width="2.5"/><circle cx="17" cy="6" r="4.5" fill="currentColor"/></svg>'+esc(C.a.name)+' (solid, circles)</span><span style="color:var(--blood)"><svg viewBox="0 0 34 12"><line x1="0" y1="6" x2="34" y2="6" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M17 1 L22 6 L17 11 L12 6Z" fill="currentColor"/></svg>'+esc(C.b.name)+' (dashed, diamonds)</span><span><svg viewBox="0 0 34 12"><rect class="gp-b" width="15" height="12"/><rect class="gp-k" x="19" width="15" height="12"/></svg>Shading: '+esc(C.b.name)+' higher (red), '+esc(C.a.name)+' higher (grey)</span><span><svg viewBox="0 0 34 12"><circle class="gp-x" cx="17" cy="6" r="5"/></svg>The lines cross</span><span>Click any point to open that scene</span></div>'+
 '<div class="readit">'+C.read.map(r=>'<div><p class="mono">'+esc(r[0])+'</p><p>'+esc(r[1])+'</p></div>').join("")+'</div>'+table+
 '<div class="people">'+people+'</div>';
}

/* ================= PROPHECIES VIEW ================= */
function hideC(html,prompt){return S.predict?'<button type="button" class="cellhide" data-reveal>'+esc(prompt)+' Tap to check.</button><div hidden>'+html+'</div>':html}
function renderLedger(){
 $("#ledger").innerHTML=
 '<div class="ledger-intro"><h2>What the witches say, and what comes true.</h2><p>The witches <b>never tell Macbeth to kill Duncan</b>. Follow each prophecy across the page: what is said, what Macbeth hears in it, what he does, and what actually happens.</p><button type="button" class="tog" id="t-predict" aria-pressed="'+!!S.predict+'" >Predict first: hide the answers</button></div>'+
 '<div class="ledger" role="table" aria-label="Prophecies"><div class="lrow head" role="row"><div role="columnheader">Who, when</div><div role="columnheader">Said<span>the exact words</span></div><div role="columnheader">Heard<span>what Macbeth takes it to mean</span></div><div role="columnheader">Did<span>what he does about it</span></div><div role="columnheader">Happened<span>how it really comes true</span></div></div>'+
 PROPH.map((p,pi)=>{if(!frSiOk(SCI[p.sc]==null?0:SCI[p.sc]))return '<div class="lrow fr9-lrow" role="row"><div role="cell" class="fr9-lr">A later prophecy ('+p.sc+')</div></div>';const fl=p.ev.some(id=>!frIdOk(id)),cv=(h,l,k)=>fl?frCover(h,"This comes later in the play.","ph:"+pi+":"+k):h;return '<div class="lrow" role="row"><div class="who2" role="cell">'+(p.g==="kings"?'<button type="button" class="lensglyph" data-kings aria-label="The line of kings">'+G(p.g)+'</button>':G(p.g))+'<span class="mono">'+esc(p.who)+'<br>'+p.sc+'</span></div><div class="said" role="cell"><span class="ml">Said</span><blockquote>‘'+verse(p.said)+'’</blockquote></div><div role="cell"><span class="ml">Heard</span>'+hideC(esc(p.heard),"What will Macbeth take it to mean?")+'</div><div role="cell"><span class="ml">Did</span>'+cv(hideC(esc(p.did),"What will he do?"),0,"did")+'</div><div class="hap" role="cell"><span class="ml">Happened</span>'+cv(hideC(esc(p.hap)+'<div class="links">'+p.ev.map(id=>'<button type="button" data-openev="'+id+'" aria-label="Open '+esc(byId(id).title)+'">'+byId(id).sc+'</button>').join("")+'</div>',"How does it really come true?"),0,"hap")+'</div></div>'}).join("")+
 '</div><div class="ledger-foot"><span>'+(frSiOk(SCI["5.5"])?'Equivocation: words that are true, and still mislead. The Porter jokes about it in 2.3; by 5.5 Macbeth begins ‘To doubt th’equivocation of the fiend, / That lies like truth’.':'Equivocation: words that are true, and still mislead.')+'</span><button type="button" class="btn" data-trace="motif:equivocation" data-goview="trace">Trace equivocation →</button></div>';
}

/* ================= LEAF HELPERS ================= */
function getSeen(){try{return new Set(JSON.parse(lsGet("lf-seen")||"[]"))}catch(e){return new Set()}}
function markSeen(id,fromPlay){const s=getSeen();if(s.has(id)){if(!fromPlay&&lsGet("lf-last")!==String(id))lsSet("lf-last",id);return}const had=s.size;s.add(id);lsSet("lf-seen",JSON.stringify([...s]));if(!fromPlay)lsSet("lf-last",id);if(EV.every(e=>s.has(e.id))&&had<EV.length)setTimeout(()=>egg("whole","crownDotted","The whole play","<blockquote>Thou hast it now, King, Cawdor, Glamis, all</blockquote><p>Banquo, 3.1. You have opened all 24 moments on the timeline. Unlike Macbeth, you came by it honestly.</p>"),1500)}
function markScene(scid){const e=evsForScene(scid);(e.length?e:[evForScene(scid)]).forEach(x=>markSeen(x.id,true))}
function termsHTML(method){return method.split(" · ").map(p=>{const lo=p.toLowerCase();const k=TERMKEYS.find(k=>lo.includes(k));return k?'<button type="button" class="term" data-term="'+k+'" aria-expanded="false">'+esc(p)+'</button>':'<span class="term plain">'+esc(p)+'</span>'}).join("")}
function directHTML(ev){const d=DIRECT[ev.id];if(!d)return"";return '<section class="direct" data-d="2"><p class="mono">You direct</p><h3>'+esc(d.q)+'</h3><div class="dir-opts">'+d.o.map((o,k)=>'<button type="button" class="dir-opt" data-dir="'+ev.id+':'+k+'" aria-pressed="false">'+esc(o[0])+'</button>').join("")+'</div><p class="dir-eff" hidden></p><p class="dir-note">There is no single right answer. The text allows each choice; what changes is how the audience responds.</p></section>'}

