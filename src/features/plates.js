/* ================= PICTURES ON TRACE, AND READ THE PICTURE (25 Dec 2026) =================
   Trace: beside the thread stands a picture of the step being read. A motif has its own small woodcuts (PLATES in src/content/15-plates.js), with all
   of them in a strip underneath; a character or theme borrows the scene's illustration. The picture follows scrolling, pointing and focus.
   Read the picture (Games, Language): a woodcut, four lines from the play; which line is it a picture of? Nothing is saved. */
const TP={k:0,io:null};
const tpAll=t=>TR.motif.find(m=>m.id===t.id);
const plateSVG=(id,i,small)=>'<svg class="glyph mp" viewBox="0 0 240 180" '+(small?'aria-hidden="true"':'role="img" aria-label="'+esc("Picture. "+PLATES[id][i][1])+'"')+' focusable="false"><g filter="url(#'+(small?"rough":"rough-l")+')">'+PLATES[id][i][0]()+'</g></svg>';
function tpItems(){const t=traceItem();if(!t)return [];return t.steps.map(s=>{const sc=byId(s.e).sc.split("–")[0];if(S.trace.type!=="motif")return {sc:s.r||sc,s};const A=tpAll(t).steps;return {sc:s.r||sc,s,i:A.findIndex(x=>x.e===s.e&&x.q===s.q)}})}
function tpShow(k,anim){const L=tpItems(),x=L[k],f=$("#tp-pic");if(!x||!f)return;if(k===TP.k&&f.firstChild)return;TP.k=k;const m=S.trace.type==="motif";
 f.innerHTML=m?plateSVG(S.trace.id,x.i):'<div class="vig'+(["storm","night","cave"].includes((VIG[x.sc]||{}).m)?" night":"")+'" inert>'+vigSVG(x.sc)+'</div>';f.classList.toggle("in",!!anim&&!calm());
 $("#tp-cap").innerHTML='<b>'+x.sc+'</b> '+(m?esc(PLATES[S.trace.id][x.i][1]):esc(byId(x.s.e).title));
 document.querySelectorAll("#trail .step").forEach((e,i)=>e.classList.toggle("now",i===k));document.querySelectorAll("#trail [data-tp]").forEach((b,i)=>b.setAttribute("aria-pressed",i===k))}
{const _r=renderTrail;renderTrail=function(){const v=_r.apply(this,arguments),ol=$("#trail .trail");if(!ol)return v;const L=tpItems(),m=S.trace.type==="motif";if(!L.length||(m&&!PLATES[S.trace.id]))return v;
 const w=document.createElement("div");w.className="tp-wrap";ol.before(w);w.append(ol);
 w.insertAdjacentHTML("beforeend",'<aside class="tp" aria-label="A picture for each step"><figure><div id="tp-pic" class="tp-pic"></div><figcaption id="tp-cap"></figcaption></figure>'+(m?'<div class="tp-strip" role="group" aria-label="All '+L.length+' pictures">'+L.map((x,i)=>'<button type="button" data-tp="'+i+'" aria-pressed="false" aria-label="'+x.sc+', picture '+(i+1)+'">'+plateSVG(S.trace.id,x.i,1)+'<span>'+x.sc+'</span></button>').join("")+'</div><p class="tp-ask">Look along the row. What stays the same, and what changes?</p><button type="button" class="small-btn" data-tpgame>Read the picture: a game with these →</button>':"")+'</aside>');
 /* on a phone each step carries its own picture */
 if(m)ol.querySelectorAll(".step").forEach((li,i)=>li.querySelector("div").insertAdjacentHTML("afterbegin",'<div class="tp-in" aria-hidden="true">'+plateSVG(S.trace.id,L[i].i,1)+'</div>'));
 TP.k=-1;tpShow(0);if(TP.io)TP.io.disconnect();const st=[...ol.querySelectorAll(".step")];
 st.forEach((li,i)=>{li.addEventListener("mouseenter",()=>tpShow(i,1));li.addEventListener("focusin",()=>tpShow(i,1))});
 if("IntersectionObserver" in window){TP.io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&!w.matches(":hover"))tpShow(st.indexOf(e.target),1)}),{rootMargin:"-38% 0px -58% 0px"});st.forEach(li=>TP.io.observe(li))}
 return v}}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-tp],[data-tpgame]");if(!t)return;
 if(t.dataset.tpgame!=null){ggPicked=true;QZ.mode="plates";RP.only=S.trace.id;rpNew();setView("quiz");const n=$("#qz-main");if(n)window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-150)});return}
 const i=+t.dataset.tp;tpShow(i,1);const li=document.querySelectorAll("#trail .step")[i];if(li&&matchMedia("(min-width:1000px)").matches)window.scrollTo({top:Math.max(0,li.getBoundingClientRect().top+scrollY-innerHeight*.4),behavior:calm()?"auto":"smooth"})});

/* ---- Read the picture ---- */
const RP={only:null,q:[],i:0,pick:null,res:[]};
const rpPool=()=>TR.motif.flatMap(m=>m.steps.map((s,i)=>({m:m.id,nm:m.name,i,s}))).filter(x=>frIdOk(x.s.e)&&!/^\[/.test(x.s.q)&&PLATES[x.m]&&PLATES[x.m][x.i]);
const rpLine=q=>q.replace(/[,;:]$/,"");
/* the first four rounds mix motifs; the last four choose between lines from the same motif, which is harder */
function rpNew(){const P=rpPool(),mine=RP.only?P.filter(x=>x.m===RP.only):P;const q=shuffle((mine.length?mine:P).slice()).slice(0,8);if(q.length<8)q.push(...shuffle(P.filter(x=>!q.includes(x))).slice(0,8-q.length));
 RP.q=q.map((x,k)=>{const same=P.filter(y=>y.m===x.m&&y!==x),oth=P.filter(y=>y.m!==x.m&&y.s.e!==x.s.e);const pool=(k>3||RP.only===x.m)&&same.length>2?same:oth,seen=new Set([rpLine(x.s.q)]),D=[];shuffle(pool.slice()).forEach(y=>{const l=rpLine(y.s.q);if(D.length<3&&!seen.has(l)){seen.add(l);D.push(y)}});return {x,o:shuffle([x,...D])}});RP.i=0;RP.pick=null;RP.res=[]}
function renderReadPic(){const m=$("#qz-main");if(!m)return;if(!RP.q.length)rpNew();const n=RP.q.length;
 if(RP.i>=n){const ok=RP.res.filter(Boolean).length,miss=RP.q.filter((q,i)=>!RP.res[i]);
  m.innerHTML='<div class="qz-card rp"><p class="qz-kind">Read the picture</p><h3 id="rp-h" tabindex="-1">'+ok+' of '+n+'</h3><p>'+(miss.length?"Look at these again. What in the picture belongs to the line?":"Every one. Now choose the picture you would change, and say how.")+'</p>'+(miss.length?'<ul class="rp-miss">'+miss.map(q=>'<li>'+plateSVG(q.x.m,q.x.i,1)+'<div><q>'+verse(rpLine(q.x.s.q))+'</q><p>'+esc(q.x.s.n)+'</p><button type="button" class="linkish" data-openev="'+q.x.s.e+'">Open '+byId(q.x.s.e).sc+'</button></div></li>').join("")+'</ul>':"")+
  '<div class="q-actions"><button type="button" class="btn red" data-rp="new">Another eight</button>'+(RP.only?'<button type="button" class="btn" data-rp="all">Use every motif</button>':"")+'</div></div>';return}
 const Q=RP.q[RP.i],x=Q.x,done=RP.pick!=null,good=done&&Q.o[RP.pick]===x;
 m.innerHTML='<div class="qz-card rp"><p class="qz-kind">Read the picture · '+(RP.i+1)+' of '+n+'</p><div class="rp-two"><div class="rp-pic'+(done?"":" new")+'">'+plateSVG(x.m,x.i).replace(/aria-label="[^"]*"/,done?'$&':'aria-label="'+esc("Picture. "+PLATES[x.m][x.i][1])+'"')+'</div><div><h3 id="rp-h" tabindex="-1">Which line is this a picture of?</h3><div class="qz-opts">'+
  Q.o.map((o,k)=>'<button type="button" class="qz-opt'+(done?o===x?" right":k===RP.pick?" wrong":" dim":"")+'" data-rp="pick:'+k+'"'+(done?" disabled":"")+'><b>'+"ABCD"[k]+'</b><span>‘'+verse(rpLine(o.s.q))+'’</span></button>').join("")+'</div></div></div>'+
  (done?'<div class="qz-fb '+(good?"ok":"no")+'" role="status"><p class="lab">'+(good?"Yes":"Not this one")+' · '+byId(x.s.e).sc+' · '+esc(x.nm)+'</p><p>'+esc(x.s.n)+' '+esc(PLATES[x.m][x.i][1])+'</p><p data-d="2" class="rp-d"><b>Say it aloud:</b> what has the picture chosen to show, and what has it left out?</p><div class="q-actions"><button type="button" class="btn red" data-rp="next">'+(RP.i+1<n?"Next picture":"See how you did")+' →</button><button type="button" class="btn" data-openev="'+x.s.e+'">Open the moment</button></div></div>':"")+'</div>'}
{const _rq=renderQZ;renderQZ=function(){return QZ.mode==="plates"?renderReadPic():_rq.apply(this,arguments)}}
GAME_MODES.push(["plates","Read the picture"]);GBLURB.plates="A woodcut and four lines: which line is it a picture of?";GGLYPH.plates="eye";
GGROUPS.find(g=>g[0]==="Language")[2].unshift("plates");
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-rp]");if(!t)return;ev.stopImmediatePropagation();const [a,v]=t.dataset.rp.split(":");
 if(a==="pick"){if(RP.pick!=null)return;RP.pick=+v;RP.res[RP.i]=RP.q[RP.i].o[RP.pick]===RP.q[RP.i].x}else if(a==="next"){RP.i++;RP.pick=null}else{if(a==="all")RP.only=null;rpNew()}
 g3Re();const f=a==="pick"?document.querySelector('[data-rp="next"]'):$("#rp-h");if(f)f.focus({preventScroll:true})},true);

/* ---- the same pictures in the quotation bank, on flashcards and in an explosion ---- */
const qpSVG=(P,small)=>'<svg class="glyph mp" viewBox="0 0 240 180" '+(small?'aria-hidden="true"':'role="img" aria-label="'+esc("Picture. "+P[1])+'"')+' focusable="false"><g filter="url(#'+(small?"rough":"rough-l")+')">'+P[0]()+'</g></svg>';
{const _q=renderQBResults;renderQBResults=function(){const v=_q.apply(this,arguments);document.querySelectorAll("#qb-results .qcard").forEach(c=>{const b=c.querySelector("[data-qip]"),x=b&&QB[+b.dataset.qip],P=x&&qPlate(x.q.t);if(P)c.querySelector("blockquote").insertAdjacentHTML("beforebegin",'<div class="qp">'+qpSVG(P)+'</div>')});return v}}
{const _f=renderFlash;renderFlash=function(){const v=_f.apply(this,arguments),F=QV.fc;if(!F||!F.deck.length)return v;const P=qPlate(QB[F.deck[0]].q.t);if(!P)return v;const fr=document.querySelector("#qv-main .fc-front"),bk=document.querySelector("#qv-main .fc-back");if(F.pk!==F.deck[0]){F.pk=F.deck[0];F.pic=false}
 if(fr){const h=fr.querySelector('[data-fc="hint"],.fc-hint');if(F.pic)fr.querySelector("h3").insertAdjacentHTML("beforebegin",'<div class="qp">'+qpSVG(P)+'</div>');else if(h)h.insertAdjacentHTML("beforebegin",'<button type="button" class="small-btn" data-qpic>Show a picture of it</button> ')}
 if(bk)bk.insertAdjacentHTML("afterbegin",'<div class="qp">'+qpSVG(P)+'<p>'+esc(P[1])+'</p></div>');return v}}
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-qpic]");if(!b||!QV.fc)return;QV.fc.pic=true;renderFlash();const n=document.querySelector('#qv-main [data-fc="hint"],#qv-main [data-fc="flip"]');if(n)n.focus({preventScroll:true})});
{const _x=renderExplode;renderExplode=function(id){const v=_x.apply(this,arguments),X=EXPLODE[id],P=X&&X.q&&qPlate(X.q),q=$("#dlg-explode .ex-q");if(P&&q)q.insertAdjacentHTML("afterbegin",'<div class="qp">'+qpSVG(P)+'</div>');return v}}

/* ---- Plan: the scene of the extract; Organiser: the crown, act by act ---- */
{const _p=renderPlanOut;renderPlanOut=function(){const v=_p.apply(this,arguments),b=$("#plan-body"),sc=byId(P.e).sc.split("–")[0];let f=$("#pl-pic");if(!b||!VIG[sc])return v;if(!f){f=document.createElement("figure");f.id="pl-pic";b.append(f)}
 if(f.dataset.sc!==sc){f.dataset.sc=sc;f.innerHTML='<div class="vig'+(["storm","night","cave"].includes(VIG[sc].m)?" night":"")+'" inert>'+vigSVG(sc)+'</div><figcaption><b>'+sc+'</b> '+esc(PLAY[SCI[sc]].t)+'</figcaption>'}return v}}
const KOCR=[["I","Promised",()=>PLATEQ["All hail Macbeth"]],["II","Stolen",()=>[()=>mpP("crown",120,104,1.1)+'<g transform="translate(120 58) scale(.92) translate(-50 -50)">'+GL.dagger()+'</g>',"A dagger comes down through the crown."]],["III","Childless",()=>PLATES.children[2]],["IV","Someone else’s",()=>PLATES.children[0]],["V","Broken",()=>PLATES.children[7]]];
{const _k=renderKnow;renderKnow=function(){const v=_k.apply(this,arguments),b=document.querySelector("#view-know .ko-big");if(!b||b.querySelector(".ko-cr"))return v;const top=frMore()?Math.max(1,PLAY[Math.max(0,frAt())].a):5;
 b.insertAdjacentHTML("beforeend",'<ol class="ko-cr" aria-label="The crown, act by act">'+KOCR.map((c,i)=>{if(i>=top)return "";const P=c[2]();return '<li>'+qpSVG(P)+'<p><span>Act '+c[0]+'</span> '+c[1]+'</p></li>'}).join("")+'</ol>');return v}}
