/* ================= STAGE 9 · THE BINDERY (v18): Hereafter bound as a folio ================= */
/* ===== STAGE 9 art: the sisters' thread, headpiece, printer's device, endpaper ===== */
const A9={};
/* a pale claw of a hand: wrist at 0,0, reaching left (mirror for right) */
A9.claw=(x,y,r,m)=>'<g transform="translate('+x+' '+y+') rotate('+r+')'+(m?' scale(-1 1)':'')+'"><path class="p" d="M10 -5 Q2 -6 -3 -3 Q-6 0 -3 3 Q2 6 10 5Z"/><path class="sp" stroke-width="2.1" d="M-3 -2.5 Q-11 -9 -19 -8 M-3.5 -0.5 Q-13 -3 -21 -1 M-3.5 1.5 Q-12 3.5 -19 6 M-2.5 3 Q-8 9 -14 11 M2 4 Q-1 11 -6 15"/></g>';
A9.sisters=()=>{
 let s='';
 /* sky: crescent moon (gilt), lightning (red), rain */
 s+='<path class="g" d="M58 34 A20 20 0 1 0 82 62 A15 15 0 1 1 58 34Z"/>';
 s+='<path class="r" d="M336 18 L318 52 L330 52 L312 88 L348 44 L335 44 L350 18Z"/>';
 s+='<path class="s" stroke-width="1.6" d="M104 30 l-4 11 M120 44 l-4 11 M96 62 l-4 11 M282 30 l-4 11 M300 62 l-4 11 M268 52 l-4 11 M366 104 l-4 11 M350 120 l-4 11 M40 104 l-4 11 M28 128 l-4 11"/>';
 /* heath */
 s+='<path d="M0 270 Q40 262 80 268 T160 266 T240 268 T320 264 T400 268 L400 300 L0 300Z"/>';
 s+='<path class="sp" stroke-width="1.4" d="M20 282 l6 -6 M34 286 l5 -7 M60 284 l6 -6 M300 284 l6 -6 M330 286 l5 -7 M362 282 l6 -6 M120 288 h20 M250 290 h22"/>';
 /* the three sisters: hooded cones */
 s+='<path d="M28 272 Q62 170 101 62 Q107 56 114 62 Q142 168 176 272Z"/>';
 s+='<path d="M372 272 Q338 170 299 62 Q293 56 286 62 Q258 168 224 272Z"/>';
 s+='<path d="M136 272 Q170 140 196 26 Q200 18 204 26 Q230 140 264 272Z"/>';
 /* faces: pale slots, dark eyes */
 s+='<path class="p" d="M97 92 L115 89 L114 111 Q106 117 98 111Z"/><path d="M100 98h5v2.6h-5zM108 97.5h4.5v2.6h-4.5z"/><path class="s" stroke-width="1.4" d="M103 107 q3 -1.6 6 0"/>';
 s+='<path class="p" d="M303 92 L285 89 L286 111 Q294 117 302 111Z"/><path d="M295 98h5v2.6h-5zM287.5 97.5h4.5v2.6h-4.5z"/><path class="s" stroke-width="1.4" d="M291 107 q3 -1.6 6 0"/>';
 s+='<path class="p" d="M190 58 L210 58 L209 81 Q200 88 191 81Z"/><path d="M193 65h5.5v2.6h-5.5zM202 65h5.5v2.6h-5.5z"/><path class="s" stroke-width="1.4" d="M197 76 q3 -1.6 6 0"/>';
 /* hands */
 s+=A9.claw(126,160,-12,0)+A9.claw(274,160,12,1);
 s+='<g transform="translate(200 150) scale(.8) translate(-200 -150)">'+A9.claw(189,147,62,0)+A9.claw(211,147,-62,1)+'</g>';
 /* cauldron with an eye */
 s+='<path class="sp" stroke-width="5" d="M160 240h80 M166 247 L234 247 L231 252 Q237 274 218 278 L182 278 Q163 274 169 252Z"/>';
 s+='<path d="M160 240h80v7h-80z"/><path d="M166 247 L234 247 L231 252 Q237 274 218 278 L182 278 Q163 274 169 252Z"/>';
 return s};
/* drawn outside the rough filter, so the moving parts stay cheap to animate */
A9.live=()=>'<path class="sr t9" pathLength="1" stroke-width="4.6" d="M200 166 C228 128 284 128 284 166 C284 204 228 204 200 166 C172 128 116 128 116 166 C116 204 172 204 200 166 C205 190 194 210 200 232"/>'+
 '<defs><clipPath id="s9eyeclip"><path d="M178 262 Q200 248 222 262 Q200 276 178 262Z"/></clipPath></defs>'+
 '<g class="s9-eye" role="button" tabindex="0" aria-label="The cauldron’s eye"><circle class="s9-hit" cx="200" cy="262" r="26" fill="transparent"/><g class="s9-blink"><g class="s9-eyei"><path class="p" d="M178 262 Q200 248 222 262 Q200 276 178 262Z"/><g clip-path="url(#s9eyeclip)"><g class="s9-look"><circle class="r" cx="200" cy="262" r="6.5"/><circle cx="200" cy="262" r="2.6"/></g></g></g></g></g>'+
 '<circle class="r s9-pot" cx="200" cy="237" r="3.5"/>';
/* the woodcut frame that holds it */
A9.frame=(x,y,w,h)=>'<rect class="sr" stroke-width="7" x="'+(x+5)+'" y="'+(y+5)+'" width="'+(w-10)+'" height="'+(h-10)+'"/><rect class="sr" stroke-width="1.6" x="'+(x+14)+'" y="'+(y+14)+'" width="'+(w-28)+'" height="'+(h-28)+'"/>'+
 [[x+5,y+5],[x+w-5,y+5],[x+5,y+h-5],[x+w-5,y+h-5]].map(([cx,cy])=>'<rect class="r" x="'+(cx-9)+'" y="'+(cy-9)+'" width="18" height="18"/><circle class="p" cx="'+cx+'" cy="'+cy+'" r="3.6"/>').join("");
A9.heroSVG=()=>'<svg class="glyph s9-hero" viewBox="-20 -20 440 340" role="img" aria-label="Woodcut: the three weird sisters hold a red thread looped into an infinity sign over a cauldron with an eye."><g filter="url(#rough)">'+A9.frame(-20,-20,440,340)+A9.sisters()+'</g></svg>'+
 '<svg class="glyph s9-live" viewBox="-20 -20 440 340" focusable="false">'+A9.live()+'</svg>';
/* a printer's headpiece: crown between scrolling vines */
A9.vine=()=>{let s='<path class="s" stroke-width="3" d="M34 30 C60 6 86 54 112 30 S164 6 190 30 S242 54 268 30"/>';
 [[47,19,-30],[73,41,30],[99,19,-30],[125,41,30],[151,19,-30],[177,41,30],[203,19,-30],[229,41,30],[255,19,-30]].forEach(([x,y,r],i)=>{s+='<ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="4" transform="rotate('+r+' '+x+' '+y+')"/>';if(i%2===0)s+='<circle class="r" cx="'+(x+8)+'" cy="'+(y-6)+'" r="2.6"/>'});
 s+='<path d="M268 30 q14 -12 22 0 q-8 10 -22 0Z"/>';return s};
A9.headSVG=()=>'<svg class="glyph s9-head" viewBox="0 0 600 60" aria-hidden="true" focusable="false"><g filter="url(#rough)"><path class="s" stroke-width="1.4" d="M4 3H596M4 57H596"/><g transform="translate(600 0) scale(-1 1) translate(276 0)">'+A9.vine()+'</g><g transform="translate(276 0)">'+A9.vine()+'</g><g transform="translate(300 2)"><path d="M-18 46 L-20 16 L-10 28 L0 10 L10 28 L20 16 L18 46Z"/><path class="g" d="M-20 46h40v6h-40z"/><circle class="r" cx="0" cy="8" r="3.2"/><circle class="r" cx="-20" cy="13" r="2.6"/><circle class="r" cx="20" cy="13" r="2.6"/></g></g></svg>';
/* printer's device for the colophon: a crowned dagger, bound in the thread */
A9.deviceSVG=()=>'<svg class="glyph s9-device" viewBox="0 0 160 164" aria-hidden="true" focusable="false"><g filter="url(#rough)">'+
 '<ellipse class="s" stroke-width="3" cx="80" cy="82" rx="62" ry="76"/><ellipse class="s" stroke-width="1.2" cx="80" cy="82" rx="55" ry="69"/>'+
 '<path d="M60 40 L58 18 L69 28 L80 10 L91 28 L102 18 L100 40Z"/><path class="g" d="M58 40h44v6h-44z"/><circle class="r" cx="80" cy="8" r="3"/>'+
 '<path d="M77 50h6v14h-6z"/><path d="M60 64 L100 64 L95 71 L65 71Z"/><path d="M75 71 L85 71 L84 120 L80 140 L76 120Z"/><path class="r" d="M76 104 L84 102 L84 120 L80 140 L76 120Z"/>'+
 '<path class="r" d="M79 146 q3 5 0 8 q-3 -3 0 -8Z"/></g>'+
 '<path class="sr t9" pathLength="1" stroke-width="2.6" d="M80 96 C96 80 112 88 104 100 C96 112 80 104 80 96 C80 88 64 80 56 92 C48 104 64 112 80 96 C88 116 72 128 80 140"/></svg>';
/* endpaper: a diaper of crowns and daggers, as a CSS background (two colours supplied) */
A9.endpaper=(ground,line,motif,red)=>{const e=encodeURIComponent;
 const dg=(x,y)=>'<path transform="translate('+x+' '+y+')" d="M-1 -12h2v4h-2zM-5 -8h10l-1.6 1.8h-6.8zM-1.4 -6.2h2.8l-.4 11-1 3-1-3z"/>';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="80" viewBox="0 0 64 80"><rect width="64" height="80" fill="'+ground+'"/>'+
 '<path d="M0 40 L32 0 L64 40 L32 80Z" fill="none" stroke="'+line+'" stroke-width=".9"/>'+
 '<path d="M0 36 L29 0 M35 0 L64 36 M64 44 L35 80 M29 80 L0 44" fill="none" stroke="'+line+'" stroke-width=".4" opacity=".7"/>'+
 '<g fill="'+motif+'"><path d="M25 45 L24 35 L28.5 39 L32 32 L35.5 39 L40 35 L39 45Z"/><rect x="24.5" y="45" width="15" height="2.6"/>'+dg(0,2)+dg(64,2)+dg(0,82)+dg(64,82)+'</g>'+
 '<g fill="'+red+'"><circle cx="32" cy="0" r="2"/><circle cx="32" cy="80" r="2"/><circle cx="0" cy="40" r="2"/><circle cx="64" cy="40" r="2"/><circle cx="32" cy="30" r="1.4"/></g></svg>';
 return 'url("data:image/svg+xml,'+e(svg)+'")'};

/* ---------- STAGE 9 wiring ---------- */
try{const r=document.documentElement.style;
 r.setProperty("--s9-ep-l",A9.endpaper("#5A191D","#B8933F","#DCC497","#E7D3A8"));
 r.setProperty("--s9-ep-d",A9.endpaper("#22090B","#8E6E2E","#C9A24A","#C2453C"))}catch(e){}

/* the title leaf: a Folio title page beside a bookplate on the endpaper */
const S9YH={9:"Year 9: the story and the big ideas, told plainly.",10:"GCSE: AQA Paper 1, Section A, with exam practice."};
function bind9(){
 const tp=document.querySelector("#home-body .title-page");if(!tp||tp.classList.contains("s9"))return;
 const L=tp.querySelector(".tp-left"),R=tp.querySelector(".tp-right");if(!L||!R)return;
 const q=(el,s)=>el.querySelector(s),y=YR.get();
 const bind=document.createElement("div");bind.className="s9-binding";
 bind.innerHTML='<div class="s9-spine" aria-hidden="true"><span>Hereafter</span><i>◆</i><span>Macbeth</span></div>'+
  '<div class="s9-endpaper"><div class="s9-plate"><p class="s9-exl"><span>Ex libris</span></p>'+qs9HTML()+'<h2 class="s9-who" id="s9-who">Who’s reading?</h2>'+
  '<span class="seg" role="group" aria-labelledby="s9-who"><button type="button" data-yr="9" aria-pressed="'+(y===9)+'">Year 9</button><button type="button" data-yr="10" aria-pressed="'+(y!==9)+'">GCSE</button></span>'+
  '<p class="s9-yhint">'+S9YH[y]+'</p>'+
  '<div class="s9-mark" id="s9-mark">'+mark9HTML()+'</div><hr></div></div>';
 const plate=bind.querySelector(".s9-plate"),glyph=q(R,".tp-glyph"),prog=q(R,".tp-prog");
 if(glyph)plate.prepend(glyph);if(prog)plate.append(prog);plate.insertAdjacentHTML("beforeend",'<p class="sw-plate"><button type="button" class="btn" data-sw-open>Save or move my work</button></p>');
 const fol=document.createElement("div");fol.className="s9-folio";
 fol.innerHTML='<p class="s9-mr">Mr. William <b>Shakespeares</b></p>';
 [q(L,".tp-kick"),q(L,".tp-title")].forEach(n=>n&&fol.append(n));
 fol.insertAdjacentHTML("beforeend",qs9HTML(true));
 const sub=q(L,".tp-sub");if(sub)fol.append(sub);
 fol.insertAdjacentHTML("beforeend",'<p class="s9-pub">Published according to the True Originall Copies<button type="button" class="s9-fn" data-s9fn aria-expanded="false" aria-controls="s9-note" aria-label="Footnote">†</button>:&nbsp;every line of it.</p><p class="s9-note" id="s9-note" hidden><b>†</b>Macbeth survives in only one early text: the First Folio of 1623, printed seven years after Shakespeare died. Without it we would have no Macbeth at all. This title page borrows the Folio’s layout.</p><figure class="s9-cut">'+A9.heroSVG()+'</figure>');
 [q(R,".tp-lede"),q(R,".tp-stats")].forEach(n=>n&&fol.append(n));
 fol.insertAdjacentHTML("beforeend",'<p class="s9-imprint"><span>Fisher More</span><em>Printed for Year 9 and GCSE, by the English Department, and for its Readers. 2026.</em></p>');
 tp.replaceChildren(bind,fol);tp.classList.add("s9");
 const ways=document.querySelector("#home-body .ways");
 if(ways&&!(ways.previousElementSibling&&ways.previousElementSibling.classList.contains("s9-cat")))
  ways.insertAdjacentHTML("beforebegin",'<header class="s9-cat">'+A9.headSVG()+'<h2>A Catalogue</h2><p>of the seuerall Wayes into this Volume.</p></header>');
}
function dhint9(d){return ({1:"Story: what happens, in plain English.",2:"Study: why it matters, in full.",3:"Stretch: argue about it."})[d]}
const _setDepth9=setDepth;
setDepth=function(d){_setDepth9.apply(this,arguments);if(S.view==="home"){const h=$("#depth-hint");if(h)h.textContent=HINT[S.depth]}};
/* the shape of a tragedy: Freytag's five-act pyramid, with Macbeth's moments on it */
function frey9(){const P=[[80,152,"I","Exposition","the prophecy","1.3"],[200,100,"II","Rising action","Duncan murdered","2.2"],[320,42,"III","Climax","Fleance escapes","3.3"],[440,100,"IV","Falling action","Macduff’s family","4.2"],[560,158,"V","Catastrophe","Macbeth killed","5.8"]];
 const d="M30 178 L"+P.map(p=>p[0]+" "+p[1]).join(" L")+" L610 182";
 return '<figure class="s9-frey"><div class="s9-frey-box"><svg viewBox="0 0 640 248" role="img" aria-label="Freytag’s pyramid for Macbeth: exposition, the prophecy (1.3); rising action, Duncan murdered (2.2); climax, Fleance escapes (3.3); falling action, Macduff’s family killed (4.2); catastrophe, Macbeth killed (5.8).">'+
 '<path class="fr-base" d="M20 190 H620"/><path class="fr-l" pathLength="1" d="'+d+'"/>'+
 P.map(p=>'<g class="fr-p"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="6"/><text class="fr-a" x="'+p[0]+'" y="'+(p[1]-14)+'">'+p[2]+'</text><text class="fr-t" x="'+p[0]+'" y="208">'+p[3]+'</text><text class="fr-m" x="'+p[0]+'" y="225">'+p[4]+'</text><text class="fr-r" x="'+p[0]+'" y="241">'+p[5]+'</text></g>').join("")+
 '</svg></div><figcaption>Gustav Freytag (1863) drew five-act tragedy as a pyramid. This is one way to map Macbeth onto it, with the turning point as a failure: Fleance escapes in 3.3, the one murder that does not work. Others would put the turning point at Duncan’s murder (2.2) or the banquet (3.4). Which would you choose, and why?</figcaption></figure>'}
const _renderHome9=renderHome;
renderHome=function(){const r=_renderHome9.apply(this,arguments);try{bind9();const ab=document.querySelector("#hs-acts .hs5-body");if(ab&&!ab.querySelector(".s9-frey"))ab.insertAdjacentHTML("afterbegin",frMore()?frCover(frey9(),"The pyramid maps the whole play, to the last scene.","frey"):frey9());
 const det=document.querySelector("#hs-acts details.hs5");if(det)det.addEventListener("toggle",()=>{const f=det.querySelector(".s9-frey");if(det.open&&f){f.classList.remove("go");void f.getBoundingClientRect();f.classList.add("go")}})}catch(e){console.warn("bind9",e)}return r};

/* woodcut initials: one per page, on the page's own title, set in a red block.
   A real span (not ::first-letter) so the block can be trimmed to the capital and sit on the baseline. */
const INI9=".arc-top h2,.ledger-intro h2,.rs6-head h2,.s9-cat h2";
function ini9(root){(root||document).querySelectorAll(INI9).forEach(h=>{if(h.dataset.ini)return;h.dataset.ini="1";
 const t=h.firstChild;if(!t||t.nodeType!==3||!/^[A-Z]/.test(t.data))return;
 h.setAttribute("aria-label",h.textContent.trim());
 const rest=t.splitText(1),sp=document.createElement("span");sp.className="s9-ini";sp.setAttribute("aria-hidden","true");
 h.insertBefore(sp,rest);sp.append(t)})}
let ini9q=0;
new MutationObserver(()=>{if(ini9q)return;ini9q=requestAnimationFrame(()=>{ini9q=0;const m=$("#main");ini9(m);ko9(m);qb9()})}).observe($("#main"),{childList:true,subtree:true});

/* organiser: each numbered section folds shut until it is opened, so the page reads as a contents list */
const ko9st=()=>{try{return JSON.parse(lsGet("lf9-ko")||"{}")}catch(e){return {}}};
function ko9open(sec,open){if(!sec)return;const b=sec.querySelector(":scope > header .s9-kob");sec.classList.toggle("s9-shut",!open);if(b)b.setAttribute("aria-expanded",open);
 const k=sec.dataset.k9;if(k){const o=ko9st();o[k]=open;lsSet("lf9-ko",JSON.stringify(o))}}
function ko9(root){const secs=root.querySelectorAll(".ko-sec:not([data-k9])");if(!secs.length)return;const o=ko9st();
 secs.forEach(sec=>{const h=sec.querySelector(":scope > header"),h3=h&&h.querySelector("h3");if(!h3)return;
  const k=(YR.get()===9?"9:":"10:")+h3.textContent.trim();sec.dataset.k9=k;
  const b=document.createElement("button");b.type="button";b.className="s9-kob";b.setAttribute("aria-expanded","false");
  while(h3.firstChild)b.append(h3.firstChild);b.insertAdjacentHTML("beforeend",'<span class="hs5-tw mono" aria-hidden="true"><span class="o">Open</span><span class="c">Close</span></span>');h3.append(b);
  sec.classList.toggle("s9-shut",!o[k]);b.setAttribute("aria-expanded",!!o[k])});
 const first=root.querySelector(".ko-sec");if(first&&!root.querySelector(".s9-koall"))first.insertAdjacentHTML("beforebegin",'<div class="s9-koall"><span class="mono">Sections</span><button type="button" class="small-btn" data-s9ko="1">Open all</button><button type="button" class="small-btn" data-s9ko="0">Close all</button></div>')}

/* long lists show their first few, then the rest on request (quotation bank, a character's own words) */
const MORE9=[["#qb-results",".qcard",12,"quotations","bank"],["#people-body .pp-quotes",".ppq",6,"of their lines","person"]],MORE9ALL={};
function qb9(){MORE9.forEach(([sel,item,lim,word,key])=>{const g=$(sel);if(!g)return;const n=g.querySelectorAll(":scope > "+item).length,sig=n+"|"+!!MORE9ALL[key];if(g.dataset.s9===sig)return;g.dataset.s9=sig;
 const cut=!MORE9ALL[key]&&n>lim;g.classList.toggle("s9-few",cut);let more=g.nextElementSibling&&g.nextElementSibling.classList.contains("s9-more")?g.nextElementSibling:null;
 if(cut){const t="Show all "+n+" "+word;if(!more)g.insertAdjacentHTML("afterend",'<button type="button" class="btn s9-more" data-s9more="'+key+'">'+t+'</button>');else more.textContent=t}else if(more)more.remove()})}

/* the red full stop falls into the cauldron */
function stopEgg(el){
 egg("stop","hands","The full stop","<blockquote>Out, damned spot: out, I say.</blockquote><p>Lady Macbeth, 5.1. Even the full stop will not come clean.</p>");
 if(calm()||el.classList.contains("s9-fall"))return;
 const pot=document.querySelector(".s9-live .s9-pot"),a=el.getBoundingClientRect();
 if(pot){const b=pot.getBoundingClientRect();el.style.setProperty("--fx",Math.round(b.left+b.width/2-(a.left+a.width/2))+"px");el.style.setProperty("--fy",Math.round(b.top+b.height/2-(a.top+a.height*.72))+"px")}
 el.classList.add("s9-fall");
 setTimeout(()=>{const h=document.querySelector(".s9-live");if(h){h.classList.remove("plop");void h.getBoundingClientRect();h.classList.add("plop")}},1480);
 setTimeout(()=>el.classList.remove("s9-fall"),1720)};

/* the ribbon: a silk bookmark. Lay it on any page; the bookplate takes you back. */
function place9(){const v=S.view;try{
 if(v==="timeline"){const e=EV[S.i];return e.sc+" · "+e.title}
 if(v==="read"&&PLAY[R.si])return PLAY[R.si].id+" · "+PLAY[R.si].t;
 if(v==="steps")return "Step by step";
 const t=document.querySelector('.tab[aria-selected="true"]');return t?t.textContent.trim():"The title page"}catch(e){return "This page"}}
const mark9=()=>{try{return JSON.parse(lsGet("lf9-ribbon")||"null")}catch(e){return null}};
function mark9HTML(){const m=mark9();return m?'<span class="mono">Your ribbon is at</span><button type="button" class="btn" data-s9back>'+esc(m.l)+' →</button>':'<p class="s9-dhint">Click the red ribbon on any page to keep your place.</p>'}
/* quick starts on the bookplate: continue (the last scene read in the Play tab, past 1.1), begin the play, revise.
   The first button is the suggested next step, so it is filled red. The bookplate holds them on wide screens;
   below 981px a compact copy (mini) sits under the title, so they show on a phone's first screen. */
function qs9HTML(mini){const r=lsGet("lf-read"),c=r&&r!==PLAY[0].id&&SCI[r]!=null,b=(a,t,s,on)=>'<button type="button" class="btn s9-qsb'+(on?' red':'')+'" '+a+'><b>'+t+(on?'<i class="sr-only"> (suggested)</i>':'')+'</b><span>'+esc(s)+'</span></button>';
 const cont=c?b('data-s9qs="'+r+'"',"Continue reading","Back to "+r+" · "+PLAY[SCI[r]].t,true):"";
 return '<nav class="s9-qs'+(mini?' s9-qs-mini':' s9-qs-plate')+'" aria-label="Quick starts"><span class="mono">Start here</span>'+cont+b('data-s9qs="'+PLAY[0].id+'"',"Begin the play","The play text from 1.1, with glosses on the hard words",!c)+b('data-home="view:know"',"Revise for a test","Test yourself with the knowledge organiser")+b('data-s9soon',"I have a test soon","15 minutes: a Do Now, cover and recall, one next step")+(mini?"":b('data-s7go="last"',"Step by step","A calmer route: one job at a time"))+'</nav>'}
function ribbon9(sway){const b=document.querySelector(".bar");if(!b)return;let r=b.querySelector(".s9-ribbon");
 if(!r){b.insertAdjacentHTML("beforeend",'<button type="button" class="s9-ribbon" aria-pressed="false"></button><span class="s9-kept" aria-hidden="true"></span>');r=b.querySelector(".s9-ribbon")}
 const m=mark9(),here=!!m&&m.h===location.hash&&S.view!=="home";
 r.setAttribute("aria-pressed",here);r.setAttribute("aria-label",here?"Ribbon laid here. Click to lift it":"Lay the ribbon here: bookmark this page");r.title=here?"Your ribbon is here":"Bookmark this page";
 if(sway===false||calm())return;r.classList.remove("sway");requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add("sway")))}
function kept9(t){const k=$(".s9-kept");if(!k)return;k.textContent=t;k.classList.add("on");clearTimeout(kept9.t);kept9.t=setTimeout(()=>k.classList.remove("on"),2200);announce(t)}
function lay9(){const m=mark9();
 if(m&&m.h===location.hash&&S.view!=="home"){lsSet("lf9-ribbon","");kept9("Ribbon lifted");ribbon9(false);return}
 if(S.view==="home"){kept9("Open a page first, then lay the ribbon there");return}
 if(!location.hash)setHash(false);   /* an empty address (Step by step resumed) gets its view's own, so the ribbon can find its way back */
 const isNew=!m;lsSet("lf9-ribbon",JSON.stringify({h:location.hash,l:place9(),y:Math.round(scrollY)}));ribbon9();kept9("Kept: "+place9());
 if(isNew)egg("ribbon","book","The yellow leaf","<blockquote>my way of life / Is fallen into the sere, the yellow leaf</blockquote><p>Macbeth, 5.3: his life is a leaf turning brown. Yours is marked. The bookplate on the title page will take you back to it.</p>")}
/* back to the ribbon: open its address, then scroll once that page has drawn and is tall enough (checked each frame, for up to 3 s; a pupil's own scroll or key press stops it) */
function back9(){back9go(mark9())}
/* the return itself, for any {h,y}: the ribbon's mark, or a crumb of Your trail (stage 11) */
function back9go(m){if(!m)return;const y=+m.y||0,t0=performance.now();let routed=true,tv=null;
 if(m.h&&location.hash!==m.h){routed=false;addEventListener("hashchange",()=>{routed=true},{once:true});location.hash=m.h}   /* init.js routes it on hashchange */
 else{if(!m.h){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}routeHash()}   /* the same address (or an empty one): route it here */
 let last=-1,still=0,gave=false;const KEYS=["wheel","touchstart","keydown","pointerdown"],stop=()=>{gave=true},off=()=>KEYS.forEach(t=>removeEventListener(t,stop));KEYS.forEach(t=>addEventListener(t,stop,{passive:true}));
 const tick=()=>{if(gave){off();return}const v=S.view!=="home"&&$("#view-"+S.view),H=document.documentElement.scrollHeight,late=performance.now()-t0>3000;
  if(!routed&&!late){requestAnimationFrame(tick);return}
  if(v&&!v.hidden){if(tv==null)tv=S.view;else if(S.view!==tv){off();return}   /* the pupil went somewhere else */
   if(H===last)still++;else{still=0;last=H}
   /* tall enough: go. Still for about 60 frames (1 s) and not tall enough: the page is now shorter than it was, so go to its end */
   if((still>=2&&H-innerHeight>=y)||still>=60||late){scrollTo({top:Math.min(y,Math.max(0,H-innerHeight)),behavior:"auto"});off();return}}
  else if(late){off();return}
  requestAnimationFrame(tick)};
 requestAnimationFrame(tick)}

const _setView9=setView;
/* the phone menu: below 641px the masthead tabs fold into a Menu button. The panel is built once from the tabs, so the two cannot drift apart. */
let MENU9=false,MENU9T=false;
function menu9(){const m=$("#s9-menu"),tabs=$(".bar .tabs");if(!m||!tabs||MENU9)return;MENU9=true;
 const gs=[[]];[...tabs.children].forEach(c=>{if(c.classList.contains("s9-sep"))gs.push([]);else if(c.matches(".tab[data-view]"))gs[gs.length-1].push(c)});
 const nm=["Learn the play","Practise","The exam","Teach"],it=t=>'<li'+(t.hidden?' hidden':'')+'><button type="button" data-s9nav="'+t.dataset.view+'"><b>'+esc(t.textContent.trim())+'</b><span>'+esc(t.title||"")+'</span></button></li>';
 let h='<button type="button" class="s9-top" data-s9nav="home"><b>Title page</b></button>';
 gs.forEach((g,i)=>{if(g.length)h+='<div class="s9-mg"><button type="button" class="s9-mh" id="s9-mh-'+i+'" aria-expanded="false" aria-controls="s9-ml-'+i+'">'+(nm[i]||"More")+'</button><ul id="s9-ml-'+i+'" class="s9-ml" hidden aria-labelledby="s9-mh-'+i+'">'+g.map(it).join("")+'</ul></div>'});
 h+='<div class="s9-mg"><button type="button" class="s9-mh" id="s9-mh-t" aria-expanded="false" aria-controls="s9-ml-t">Tools</button><div class="s9-tl s9-ml" id="s9-ml-t" hidden role="group" aria-labelledby="s9-mh-t"><span class="seg" role="group" aria-label="Class"><button type="button" data-yr="9" aria-pressed="false">Year 9</button><button type="button" data-yr="10" aria-pressed="true">GCSE</button></span>'+
  [["t-present","Present"],["t-recall","Recall"],["t-help","How to use"]].map(a=>'<button type="button" class="s9-tb" data-s9tool="'+a[0]+'" aria-pressed="false">'+a[1]+'</button>').join("")+'</div></div>';
 m.innerHTML=h}
function menuCur9(){const m=$("#s9-menu"),b=$("#s9-mb");if(!m||!b)return;
 m.querySelectorAll("[data-s9nav]").forEach(x=>{const v=x.dataset.s9nav,t=v==="home"?null:$("#tab-"+v);if(t&&x.parentElement.tagName==="LI")x.parentElement.hidden=t.hidden;
  if(v===S.view)x.setAttribute("aria-current","page");else x.removeAttribute("aria-current")});
 m.querySelectorAll("[data-s9tool]").forEach(x=>{const t=$("#"+x.dataset.s9tool);if(t)x.setAttribute("aria-pressed",t.getAttribute("aria-pressed")||"false")});
 m.querySelectorAll("[data-yr]").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.yr===YR.get()));
 const c=b.querySelector(".s9-mbc"),tab=$('.tab[data-view="'+S.view+'"]'),n=S.view==="home"?"Title page":S.view==="steps"?"Step by step":tab?tab.textContent.trim():"This page";
 if(c&&c.lastChild)c.lastChild.textContent=n}
/* the phone menu folds into groups: a heading button opens or closes its list. Nothing is stored; each time the menu opens, the group that holds the current page is open (The play on the Title page and Step by step) and the rest are shut. */
function grp9(g,on){const b=g&&g.querySelector(".s9-mh"),l=g&&g.querySelector(".s9-ml");if(!b||!l)return;b.setAttribute("aria-expanded",on?"true":"false");l.hidden=!on}
function menuOpen9(on){const m=$("#s9-menu"),b=$("#s9-mb");if(!m||!b)return;if(on){menuCur9();const cur=m.querySelector("[aria-current=page]"),gc=cur&&cur.closest(".s9-mg");m.querySelectorAll(".s9-mg").forEach((g,i)=>grp9(g,gc?g===gc:i===0))}m.hidden=!on;b.setAttribute("aria-expanded",on)}
{const _ay9=applyYear;applyYear=function(){const r=_ay9.apply(this,arguments);menuCur9();return r}}
setView=function(v){const before=S.view;const r=_setView9.apply(this,arguments);if(S.view!==before){ribbon9();menuOpen9(false)}else ribbon9(false);menuCur9();return r};

/* the colophon */
(function(){const f=document.querySelector("footer.colophon");if(!f)return;const crest=f.querySelector(".col-crest"),p=f.querySelector("p");
 f.classList.add("s9-col");f.innerHTML='<div class="s9-finis"><p class="s9-fin">Finis.</p><button type="button" class="s9-dev" data-s9dev aria-label="The printer’s device: a crowned dagger bound with a red thread">'+A9.deviceSVG()+'</button><p class="s9-motto">What’s done, cannot be undone</p></div>'+
 '<p class="s9-colo">Here endeth <i>Hereafter</i>, a companion to <i>The Tragedie of Macbeth</i>.</p>';
 const sc=document.createElement("div");sc.className="s9-school";if(crest)sc.append(crest);if(p)sc.append(p);f.append(sc);
 /* a short privacy note for pupils, parents and staff: folded, at the foot of every page */
 const pv=document.createElement("details");pv.className="s9-priv";
 pv.innerHTML='<summary>Your privacy</summary>'+
  '<p><b>No accounts.</b> You never sign in, and Hereafter never asks for your name or email address.</p>'+
  '<p><b>Your work stays in this browser.</b> Ticks, notes, drafts, scores and saved quotations are kept on this device, in this browser, until you or the browser clear them. Nobody else can see them unless they use this browser on this device. A shared computer may not keep them, so export a copy if they matter.</p>'+
  '<p><b>Nothing you write is sent anywhere.</b> Hereafter has no adverts and no tracking of its own. It does reach outside the page in three small ways: it loads its fonts from Google Fonts; the links in Resources and the school crest open other websites; and in some browsers the read-aloud buttons use an online voice. Like any website, the site that hosts this page can see that the page was visited.</p>';
 f.append(pv)})();

EGGS.push(
 ["eye","Eye of newt","On the title leaf a cauldron stares: / meet its eye, if anyone dares."],
 ["undone","Undone","Where the book ends, a thread is tied: / pull it, and hear what she replied."],
 ["ribbon","The yellow leaf","A silken thread can keep your place: / lay it down on any page."]);
let eye9=0,eye9t=0;
function eye9Click(){const l=$(".s9-live");if(l&&!calm()){l.classList.remove("boil");void l.getBoundingClientRect();l.classList.add("boil")}
 const now=Date.now();if(now-eye9t>2500)eye9=0;eye9t=now;
 if(++eye9<3)return;eye9=0;
 egg("eye","cauldron","Eye of newt","<blockquote>Eye of newt and toe of frog</blockquote><p>4.1. The witches chant in lines of four beats that start on the stress: <i>EYE of NEWT and TOE of FROG</i>. Macbeth and Duncan speak in five beats that start off the stress (da-DUM). The rhythm alone tells you who is not human.</p>")}
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 if(t.closest("#s9-mb")){const m=$("#s9-menu");menuOpen9(!!m&&m.hidden);return}
 const mh=t.closest("#s9-menu .s9-mh");if(mh){grp9(mh.parentElement,mh.getAttribute("aria-expanded")!=="true");return}
 const mn=t.closest("[data-s9nav]");if(mn){setView(mn.dataset.s9nav);window.scrollTo({top:0});menuOpen9(false);$("#s9-mb").focus();return}
 const mt=t.closest("[data-s9tool]");if(mt){const o=$("#"+mt.dataset.s9tool);if(o){if(o.id==="t-help"){menuOpen9(false);$("#s9-mb").focus()}MENU9T=true;try{o.click()}finally{MENU9T=false}menuCur9()}return}
 const kb=t.closest(".s9-kob");if(kb){const sec=kb.closest(".ko-sec");ko9open(sec,sec.classList.contains("s9-shut"));return}
 const ka=t.closest("[data-s9ko]");if(ka){document.querySelectorAll("#know-body .ko-sec").forEach(x=>ko9open(x,ka.dataset.s9ko==="1"));return}
 const mo=t.closest("[data-s9more]");if(mo){MORE9ALL[mo.dataset.s9more]=true;qb9();return}
 if(t.closest(".s9-ribbon")){lay9();return}
 if(t.closest("[data-s9back]")){back9();return}
 const qs=t.closest("[data-s9qs]");if(qs){const id=qs.dataset.s9qs;if(SCI[id]!=null){R.si=SCI[id];setView("read");window.scrollTo({top:0})}return}
 const fn=t.closest("[data-s9fn]");if(fn){const n=$("#s9-note");if(n){n.hidden=!n.hidden;fn.setAttribute("aria-expanded",!n.hidden)}return}
 if(t.closest(".s9-eye")){eye9Click();return}
 const dv=t.closest("[data-s9dev]");if(dv){if(!calm()){dv.classList.remove("undo");void dv.offsetWidth;dv.classList.add("undo")}
  egg("undone","hands","Undone","<blockquote>what’s done, is done.</blockquote><p>Lady Macbeth, 3.2: forget it, it is finished.</p><blockquote>What’s done, cannot be undone.</blockquote><p>Lady Macbeth, 5.1, asleep: the same words, but now they are a sentence she cannot escape, not a comfort.</p>")}});
/* a click outside the Menu closes it. Capture phase on window, so it also runs before the handlers that stop the click (reading ruler, gloss words, covers, organiser modes) */
window.addEventListener("click",ev=>{const t=ev.target,m=$("#s9-menu");if(!(t instanceof Element)||!m||m.hidden||MENU9T)return;if(!t.closest("#s9-menu")&&!t.closest("#s9-mb"))menuOpen9(false)},true);
window.addEventListener("keydown",ev=>{const m=$("#s9-menu");if(ev.key==="Escape"&&m&&!m.hidden&&!document.querySelector("dialog[open]")){const inside=m.contains(document.activeElement);menuOpen9(false);if(inside)$("#s9-mb").focus()}},true);
/* the Menu also closes when the window passes the width where the tabs come back, and when the address changes */
window.addEventListener("hashchange",()=>menuOpen9(false));
{const mq=matchMedia("(max-width:1100px)"),f=()=>menuOpen9(false);if(mq.addEventListener)mq.addEventListener("change",f);else if(mq.addListener)mq.addListener(f)}
document.addEventListener("keydown",ev=>{if((ev.key==="Enter"||ev.key===" ")&&ev.target instanceof Element&&ev.target.closest(".s9-eye")){ev.preventDefault();eye9Click()}});

/* keep the reader's place when a new version of the page arrives */
(function(){const H=window.claude&&window.claude.hot;if(!H)return;
 try{H.snapshot&&H.snapshot(()=>({h:location.hash,y:Math.round(scrollY)}))}catch(e){}
 const go=d=>{if(!d||d.y==null)return;
  if(d.h&&d.h!==location.hash){try{history.replaceState(null,"",d.h);dispatchEvent(new HashChangeEvent("hashchange"))}catch(e){}}
  requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo(0,d.y)))};
 try{H.ready?H.ready(go):go(H.data)}catch(e){}})();
ribbon9();menu9();menuCur9();
/* the hint after Read at shows only while the whole toolbar fits on one row, so it never pushes a button onto a second row (as in the sister books) */
function fitHint9(){const t=$(".bar .tools"),h=$("#depth-hint");if(!t||!h)return;h.classList.remove("hint-off");if(!h.offsetWidth)return;
 const tops=[...t.children].filter(e=>e.offsetWidth&&e.offsetHeight>4).map(e=>e.getBoundingClientRect().top);if(Math.max(...tops)-Math.min(...tops)>16)h.classList.add("hint-off");fitDisp()}
{const _sd=setDepth;setDepth=function(){const r=_sd.apply(this,arguments);fitHint9();return r}}
{const _sv=setView;setView=function(){const r=_sv.apply(this,arguments);fitHint9();return r}}
addEventListener("resize",fitHint9,{passive:true});
document.addEventListener("click",()=>requestAnimationFrame(fitHint9));
try{document.fonts&&document.fonts.ready.then(fitHint9)}catch(e){}
fitHint9();
