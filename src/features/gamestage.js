/* ================= THE GAMES, STAGED (25 Dec 2026) =================
   Pictures that answer what the pupil does, and a look back at what went wrong. Each part wraps the game's own render and adds to what it drew; scores, rules and saved bests are unchanged.
   Lay on, Macduff: a duel under Birnam Wood · More or less?: a balance · The banquet: guests at tables · Against the clock: a candle · Spin or truth?: a front page
   Be Macbeth: the scene, and a trail · the four line games: where in the play the line falls · Insult machine: build one from the play's words (INSW, checked against PLAY). */
const gsRef=ev=>'<button type="button" class="linkish" data-openev="'+ev+'">'+byId(ev).sc+'</button>';
const gsMiss=(t,L)=>L.length?'<section class="gs-miss"><h3>'+t+'</h3><ul>'+L.join("")+'</ul></section>':"";
const gsQ=q=>'<li><span>'+(q.quote?'<em>'+q.quote.replace(/<br\s*\/?>/g," / ").replace(/<\/li>\s*<li[^>]*>/g,"; ").replace(/<\/?(?:ul|ol|li)[^>]*>/g,"")+'</em> ':"")+esc(q.ask)+(q.opts.length===2?' <i>'+esc(q.opts.join(", or "))+'</i>':"")+'</span><b>'+esc(q.ans)+'</b>'+(q.ev!=null?gsRef(q.ev):"")+'</li>';

/* ---- the duel ---- */
function gsFighter(k){const m=k==="m",c=m?"lo-mac":"lo-duff";
 return '<g class="'+c+'"><g class="lo-b">'+(m?'<path class="r" d="M-8 -99Q-32 -72 -41 -22Q-28 -30 -20 -24L-8 -58Z"/>':'<path class="r" d="M-6 -99Q-22 -88 -24 -64L-14 -60Z"/>')+
 '<path d="M-6 -54L-27 -7L-36 0H-13L-12 -7L7 -44ZM-6 -54L19 -30L16 -6L30 0H5L4 -23L-11 -42Z"/><path d="M-14 -97Q0 -104 13 -96L11 -68L21 -41Q2 -34 -19 -41L-11 -68Z"/>'+
 '<path class="c" d="M-11 -66H11M-7 -92L6 -72M-9 -60L-13 -44M-2 -61L-2 -42M6 -61L11 -45"/>'+
 '<path d="M-6 -98V-106Q-9 -122 4 -123Q14 -122 13 -113L17 -108L13 -106L12 -101Q8 -98 4 -98Z"/>'+
 (m?'<path class="g" d="M-7 -119L-11 -136L-3 -127L2 -139L7 -127L15 -135L13 -118Q3 -122 -7 -119Z"/>':'<path d="M-9 -108Q-10 -129 5 -129Q17 -127 15 -112L5 -114L4 -104Z"/><path class="r" d="M2 -129Q-14 -142 -20 -122Q-10 -128 0 -124Z"/><path class="c" d="M6 -113L15 -112"/>')+
 '<g class="lo-arm"><path d="M-5 -5Q0 -9 5 -5L29 -5V4L4 5Q-5 5 -5 -5Z"/><path d="M29 -3H36V-11H40V-3L92 -2L100 0L92 2.500H40V11H36V3H29Z"/><path class="c" d="M44 0H88"/></g>'+
 '<path d="M17 -92Q34 -88 32 -66Q30 -50 20 -42Q11 -58 12 -72Q12 -86 17 -92Z"/><path class="c" d="M19 -85Q27 -80 26 -66Q24 -56 20 -51M14 -70L30 -68"/></g></g>'}
function gsDuel(L,act){const n=Math.round((L.max-Math.max(0,L.hp))/L.max*14);let w="";for(let i=0;i<14;i++){const x=i<n?640-i*21-(i%3)*5:640+20;if(i<n)w+=wdTree(x,152+(i%3)*4,"dt"+(i>=n-(act==="hit"?2:0)?" new":""),1)}
 return '<svg class="gs-duel'+(act?" "+act:"")+(L.over?" "+L.over:"")+'" viewBox="0 0 660 196" role="img" aria-label="'+(L.over==="won"?"Macbeth has fallen, and Birnam Wood stands behind Macduff":L.over==="lost"?"Macduff is down, and Macbeth stands over him":"Macbeth, crowned, and Macduff, helmeted, face each other with swords. "+(n?"Birnam Wood has come closer.":"Birnam Wood is far away."))+'"><g filter="url(#rough)">'+
 '<path class="f" d="M0 160V74h12v-12h12v12h12v-12h12v12h12V48h12v10h10V48h12v10h10V48h12v112Z"/><path class="f2" d="M30 160V122q9 -14 18 0V160ZM84 76h8v16h-8Z"/>'+w+'<path d="M0 164Q170 156 330 163T660 160V172Q480 168 330 173T0 174Z"/>'+
 '<g transform="translate(232 166)">'+gsFighter("m")+'</g><g transform="translate(424 166) scale(-1 1)">'+gsFighter("d")+'</g><path class="r gs-spark" d="M328 62l5 14 14 -7 -8 13 15 5 -15 5 8 13 -14 -7 -5 14 -5 -14 -14 7 8 -13 -15 -5 15 -5 -8 -13 14 7Z"/></g></svg>'}
{const _r=renderLayon;renderLayon=function(){const L=G3.lo,act=L?(L.hit?"hit":L.hurt?"hurt":""):"";const v=_r.apply(this,arguments),A=document.querySelector("#qz-main .lo-arena");if(A)A.insertAdjacentHTML("afterbegin",gsDuel(G3.lo,act));return v}}

/* ---- the balance ---- */
{const _r=renderML;renderML=function(){const v=_r.apply(this,arguments),M=G3.ml,C=document.querySelector("#qz-main .ml-cards");if(!C||M.over)return v;
 const d=M.picked==null?0:(M.q.y-M.q.x)/Math.max(M.q.x,M.q.y),t=Math.sign(d)*Math.min(1,.35+Math.abs(d)),slips=(x,o)=>{let h="";const n=M.picked==null?0:Math.max(1,Math.round(x/Math.max(M.q.x,M.q.y)*7));for(let i=0;i<n;i++)h+='<path class="s" d="M'+(-26+(i%2)*5)+' '+(32-i*6)+'l50 -2 2 5 -50 2Z"/>';return h||'<path class="s" d="M-17 34Q-24 14 -7 8L-10 0H10L7 8Q24 14 17 34Z"/><path class="q" d="M-5 17Q-4 11 1 12Q6 14 2 19L0 23M0 27V28"/>'};
 const pan=(x,k,n)=>'<g transform="translate('+x+' 34)"><g class="gs-pan '+k+'"><path class="w" d="M0 0L-44 38M0 0L44 38"/>'+slips(n)+'<path d="M-52 38H52Q44 58 0 58Q-44 58 -52 38Z"/><path class="c" d="M-36 46Q0 54 36 46"/></g></g>';
 C.insertAdjacentHTML("beforebegin",'<svg class="gs-bal'+(M.picked!=null?" on":"")+'" style="--t:'+t.toFixed(3)+'" viewBox="0 0 800 142" aria-hidden="true" focusable="false"><g filter="url(#rough)"><path d="M395 24H405L409 118H391ZM352 132Q356 116 400 115Q444 116 448 132Z"/><circle class="r" cx="400" cy="22" r="7"/>'+pan(200,"a",M.q.x)+pan(600,"b",M.q.y)+'<g transform="translate(400 32)"><path class="gs-beam" d="M-208 -3Q-100 -9 0 -9Q100 -9 208 -3V3Q100 1 0 4Q-100 1 -208 3Z"/></g></g></svg>');return v}}

/* ---- the feast ---- */
{const guest=(x,k)=>'<g transform="translate('+x+' 31)">'+(k==null?'<path class="st" d="M-8 0V-9H8V0"/>':k===0?'<path class="gh" d="M-9 0Q-11 -12 -5 -14Q-9 -26 0 -27Q9 -26 5 -14Q11 -12 9 0Z"/><path class="r" d="M-3 -20h2v2h-2ZM1.500 -20h2v2h-2Z"/>':'<path d="M-10 0Q-11 -12 -4 -14V-16Q-8 -26 0 -27Q8 -26 4 -16V-14Q11 -12 10 0Z"/><path class="c" d="M-4 -12L0 -7L4 -12"/><path class="g" d="M10 -9H17L15.500 -4H14.500V0H12.500V-4H11.500Z"/>')+'</g>';
 const _r=renderBanquet;renderBanquet=function(){const v=_r.apply(this,arguments),B=G3.bq;document.querySelectorAll("#qz-main .bq-table").forEach((b,i)=>{const s=(B.seated[B.ths[i]]||[]).slice(-4),X=[24,58,102,136];b.querySelector(".bq-seats").innerHTML='<svg viewBox="0 0 160 62"><g filter="url(#rough)">'+X.map((x,k)=>guest(x,s[k])).join("")+
  '<path d="M77 30V18H83V30Z"/><path class="g" d="M80 17Q75 12 80 5Q85 12 80 17Z"/><path d="M2 31L158 30V37L2 38Z"/><path class="r" d="M10 38H150L146 45L138 40L130 47L121 40L112 46L103 40L94 47L84 40L74 46L64 40L55 47L46 40L37 46L28 40L18 46Z"/><path d="M22 44L16 61H22L30 45ZM138 44L144 61H138L130 45Z"/></g></svg>'});return v}}

/* ---- the candle, and the ones that got away ---- */
{const _n=bzNew;bzNew=function(){const B=GM.bz;if(!B.n)B.miss=[];else if(B.q&&B.flash==="no"&&B.miss&&!B.miss.some(q=>q.ask===B.q.ask&&q.quote===B.q.quote))B.miss.push(B.q);return _n.apply(this,arguments)};
 const candle=l=>{const h=Math.max(3,74*l/60);return '<svg class="gs-can'+(l<=10?" low":"")+'" id="gs-can" viewBox="0 0 60 120" aria-hidden="true" focusable="false"><g filter="url(#rough)"><g class="gs-wax" style="--h:'+(h/74).toFixed(3)+'"><path class="wx" d="M20 100V26Q24 23 30 25Q37 22 40 27V100Z"/><path class="c" d="M25 34V60M34 40V50"/></g><g class="gs-fl" style="--y:'+(74-h).toFixed(1)+'px"><path d="M29 26V17H31V26Z"/>'+(l>0?'<path class="g" d="M30 20Q21 13 30 -1Q39 13 30 20Z"/><path class="r" d="M30 19Q26 14 30 8Q34 14 30 19Z"/>':'<path class="sm" d="M30 15Q24 9 30 4T29 -7"/>')+'</g><path d="M10 100H50L45 108H33V112H46V117H14V112H27V108H15Z"/></g></svg>'};
 const _r=renderBlitz;renderBlitz=function(){const v=_r.apply(this,arguments),B=GM.bz,c=document.querySelector("#qz-main .blitz");if(!c)return v;c.classList.add("gs-lit");c.insertAdjacentHTML("afterbegin",candle(B.run?B.left:B.n?0:60));
  if(!B.run&&B.n)c.insertAdjacentHTML("beforeend",gsMiss("Look at these again",(B.miss||[]).slice(0,8).map(gsQ)));return v};
 const _t=bzTick;bzTick=function(){const v=_t.apply(this,arguments),s=$("#gs-can"),B=GM.bz;if(s&&B.run){const h=Math.max(3,74*B.left/60);s.querySelector(".gs-wax").style.setProperty("--h",(h/74).toFixed(3));s.querySelector(".gs-fl").style.setProperty("--y",(74-h).toFixed(1)+"px");s.classList.toggle("low",B.left<=10)}return v}}

/* ---- ten questions: what to look at again, and a round that begins with them ---- */
{const _rq=renderQZ;renderQZ=function(){const v=_rq.apply(this,arguments);if(QZ.mode!=="round"||QZ.k<10)return v;const c=document.querySelector("#qz-main .qz-end"),L=QZ.qs.filter((q,i)=>QZ.res[i]===false);if(!c||!L.length)return v;
 const a=c.querySelector(".q-actions");a.insertAdjacentHTML("beforebegin",gsMiss("Look at these again",L.map(gsQ)));const b=a.querySelector("[data-restart]");b.insertAdjacentHTML("afterend",'<button type="button" class="btn" data-gs="again">A new round, starting with '+(L.length===1?"that one":"those "+numWord(L.length))+'</button>');return v}}
{const _r=renderEquiv;renderEquiv=function(){const v=_r.apply(this,arguments),Q=G3.eq;document.querySelectorAll("#qz-main .eq-log li.no").forEach(li=>{const e=Q.qs[[...li.parentNode.children].indexOf(li)];li.insertAdjacentHTML("beforeend",'<span class="gs-why">'+e[2]+' '+gsRef(e[3])+'</span>')});return v}}

/* ---- the front page ---- */
{const _s=newSpin;newSpin=function(){const v=_s.apply(this,arguments);GM.spin.log=[];return v};
 const _r=renderSpin;renderSpin=function(){const v=_r.apply(this,arguments),G2=GM.spin,m=$("#qz-main");
 if(G2.k>=G2.items.length){const L=(G2.log||[]).map((p,i)=>[p,G2.items[i]]).filter(([p,it])=>it&&p!==it.kind);const a=m.querySelector(".q-actions");if(a)a.insertAdjacentHTML("beforebegin",gsMiss("The ones that took you in",L.map(([p,it])=>'<li><span>'+esc(HEAD[it.i][it.kind].replace(/^(.)(.*)$/,(x,a,b)=>it.kind==="spin"?a+b.toLowerCase():x))+'</span><b>'+(it.kind==="spin"?"The official version":"What really happened")+'</b>'+gsRef(HEAD[it.i].e)+'</li>')));return v}
 if(G2.picked){G2.log=G2.log||[];G2.log[G2.k]=G2.picked}
 const h=HEAD[G2.items[G2.k].i],b=m.querySelector(".bs-date");if(b){b.insertAdjacentHTML("beforebegin",'<div class="gs-fp"><i></i><span class="gs-cut">'+G(byId(h.e).glyph)+'</span><i></i></div>')}return v}}

/* ---- be Macbeth: the scene, and a trail of what you did ---- */
{const _r=renderBe;renderBe=function(){const v=_r.apply(this,arguments),D=GM.dec,c=document.querySelector("#qz-main .be");if(!c)return v;
 const P=c.querySelector(".be-path");P.classList.add("gs-trail");P.setAttribute("role","img");P.setAttribute("aria-label","Your path so far: "+(D.path.length?DEC.slice(0,D.path.length).map((d,k)=>d.sc+(D.path[k]===d.sh?", as Shakespeare’s Macbeth":", your own way")).join("; "):"nothing decided yet"));
 [...P.children].forEach((i,k)=>{i.innerHTML=G(byId(DEC[k].e).glyph)+'<b>'+DEC[k].sc+'</b>'});
 if(D.k<DEC.length){const s=c.querySelector(".be-set"),f=document.createElement("div");f.className="gs-be";s.before(f);const t=document.createElement("div");f.append(t);let n=f.nextSibling;while(n){const x=n.nextSibling;t.append(n);n=x}f.insertAdjacentHTML("beforeend",'<div class="gs-pic">'+vigSVG(DEC[D.k].sc)+'</div>')}return v}}

/* ---- the four line games: where in the play the line falls ---- */
{const _r=renderWG;renderWG=function(){const v=_r.apply(this,arguments);if(WG.picked==null)return v;const f=document.querySelector("#qz-main .qz-fb"),si=WG.q.L.si;if(!f)return v;let pk=-1;if(QZ.mode==="where"&&WG.q.opts[WG.picked]!==WG.q.ans){const id=(WG.q.opts[WG.picked].match(/^\d\.\d+/)||[""])[0];pk=SCI[id]==null?-1:SCI[id]}
 f.querySelector(".q-actions").insertAdjacentHTML("beforebegin",'<div class="gs-map" role="img" aria-label="The line is in '+PLAY[si].id+(pk>=0?"; you chose "+PLAY[pk].id:"")+'">'+ACTS.map(a=>'<div style="flex:'+PLAY.filter(s=>s.a===a.n).length+'"><span>'+PLAY.map((s,i)=>s.a===a.n?'<i class="'+(i===si?"on":i===pk?"pk":"")+'"></i>':"").join("")+'</span><b>Act '+a.r+'</b></div>').join("")+'</div>');return v}}

/* ---- the insult machine, working ---- */
/* [word on the reel, scene, what it means, the word as printed when it differs] */
const INSW=[[["cream-faced","5.3","pale with fear"],["lily-livered","5.3","cowardly: a liver with no blood in it"],["shag-haired","4.2","with long, rough hair"],["rump-fed","1.3","fat, or fed on scraps: nobody is quite sure"],["dwarfish","5.2","small, beside the giant whose robe he stole"],["fiend-like","5.9","like a devil"],["bloody-sceptred","4.3","ruling by bloodshed"]],
 [["juggling","5.8","cheating, playing tricks"],["avaricious","4.3","greedy for money"],["malicious","4.3","wanting to do harm"],["merciless","1.2","without pity"],["deceitful","4.3","always lying"],["filthy","4.1","foul"],["midnight","4.1","belonging to the dead of night"],["abhorrèd","5.7","loathed"]],
 [["loon","5.3","a worthless fellow"],["egg","4.2","a creature barely hatched"],["patch","5.3","a fool or clown"],["hell-hound","5.8","a dog of hell"],["hell-kite","4.3","a bird of prey out of hell"],["butcher","5.9","someone who kills as a trade"],["thief","5.2","one who took what was not his"],["equivocator","2.3","one who lies with true words"],["ronyon","1.3","a mangy, worthless woman"],["hag","4.1","a witch","hags"],["villain","4.2","a wicked person"]]];
const GI={w:[0,0,0],hold:[false,false,false],spun:false};
const giW=()=>GI.w.map((i,r)=>INSW[r][i]);
const giOk=r=>INSW[r].map((w,i)=>i).filter(i=>frIdOkSc(INSW[r][i][1]));
function frIdOkSc(sc){return SCI[sc]==null||frSiOk(SCI[sc])}
function giSpin(){GI.w=GI.w.map((i,r)=>{if(GI.hold[r])return i;const L=giOk(r);if(!L.length)return i;let n;do{n=L[rnd(L.length)]}while(L.length>1&&n===i);return n});GI.spun=true}
function giHTML(an){const W=giW(),a=/^[aeiou]/i;return '<section class="gs-ins" aria-label="Build an insult"><p class="qz-kind">Insult machine</p><h3>Build your own, from words in the play</h3><div class="gi-m"><svg class="gi-g" viewBox="0 0 120 130" aria-hidden="true" focusable="false"><g filter="url(#rough)"><path d="M20 4H92L70 34H42ZM14 34H98V112H14ZM20 112H34V128H20ZM78 112H92V128H78Z"/><path class="c" d="M32 11H80M39 21H73M20 41H92M20 105H92"/><path class="p" d="M33 48a9 9 0 1 0 .1 0ZM79 48a9 9 0 1 0 .1 0ZM26 74Q56 66 86 74Q82 100 56 100Q30 100 26 74Z"/><path d="M34 54a4 4 0 1 0 .1 0ZM78 54a4 4 0 1 0 .1 0ZM36 73.500V81H42V72.500ZM50 72V80H56V72ZM64 72V80H70V73Z"/><path class="r" d="M44 88Q56 80 68 88L74 118Q70 128 60 127Q47 128 42 118Z"/><path class="c" d="M57 92L58 118"/><g class="gi-cr"><path d="M92 74L112 50L116 53L97 79Z"/><circle class="g" cx="114" cy="49" r="7"/></g></g></svg>'+
 '<div class="gi-r" aria-live="polite"><span class="gi-t">Thou</span>'+W.map((w,r)=>'<div class="gi-w'+(an&&!GI.hold[r]?" go":"")+'" style="--d:'+r*.16+'s"><b>'+esc(w[0])+(r===0?",":r===2?"!":"")+'</b><button type="button" class="small-btn" data-gs="hold:'+r+'" aria-pressed="'+GI.hold[r]+'" aria-label="Hold '+esc(w[0])+'">'+(GI.hold[r]?"Held":"Hold")+'</button></div>').join("")+'</div></div>'+
 '<dl class="gi-d">'+W.map(w=>'<div><dt>'+esc(w[0])+'</dt><dd>'+esc(w[2])+' <button type="button" class="linkish" data-g3read="'+w[1]+'|">'+w[1]+'</button></dd></div>').join("")+'</dl>'+
 '<div class="q-actions"><button type="button" class="btn red" data-gs="crank">Turn the handle</button><button type="button" class="btn" data-gs="copy">Copy it</button></div><p class="gi-q"><b>Now aim it.</b> Who in the play deserves this one most, and in which scene? Which of the three words fits them best?</p></section>'}
{const _r=renderInsult;renderInsult=function(){const v=_r.apply(this,arguments),c=document.querySelector("#qz-main .insult");if(!c)return v;if(!GI.spun)giSpin();c.insertAdjacentHTML("afterbegin",giHTML(GI.an));GI.an=false;const k=c.querySelector(":scope > .qz-kind");if(k)k.textContent="Or hurl one of the "+INSULTS.length+" real ones";return v}}
GBLURB.insult="Build insults from the play’s words, then meet the real ones";

document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-gs]");if(!t)return;ev.stopImmediatePropagation();const [a,x]=t.dataset.gs.split(":");
 if(a==="again"){const L=QZ.qs.filter((q,i)=>QZ.res[i]===false).map(q=>Object.assign({},q,{opts:shuffle(q.opts)}));newRound();QZ.qs=L.concat(QZ.qs.filter(q=>!L.some(l=>l.ask===q.ask&&l.quote===q.quote))).slice(0,10);while(QZ.qs.length<10)QZ.qs.push(GEN.who());renderQZ();const f=document.querySelector("#qz-main .qz-opt");if(f)f.focus({preventScroll:true});return}
 if(a==="copy"){copyText("Thou "+giW()[0][0]+", "+giW()[1][0]+" "+giW()[2][0]+"!",t);return}
 if(a==="hold")GI.hold[+x]=!GI.hold[+x];else if(a==="crank"){if(GI.hold.every(Boolean))GI.hold=[false,false,false];giSpin();GI.an=true}
 renderInsult();const f=document.querySelector('[data-gs="'+t.dataset.gs+'"]');if(f)f.focus({preventScroll:true})},true);
