/* ================= BRIEF CANDLES (25 Dec 2026) =================
   Name the scene from six clues. Six candles burn; each new clue, and each wrong guess, puts one out. The day's scene is chosen by the date, so it is
   the same for everybody; yesterday's stays open, and there is always another. A wrong guess says whether to look earlier or later.
   Data: CANDLES (src/content/10-candles.js). Nothing is saved. First reading: only scenes already reached are used or named. */
const BC={kind:"day",id:null,lit:6,lo:0,hi:28,wrong:[],done:null,act:0};
const bcDay=(d=new Date())=>Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,0,1))/864e5);
/* each run of 29 days uses every scene once, in an order fixed by the number of the run */
function bcFor(n){const L=PLAY.map(s=>s.id),run=Math.floor(n/L.length);let x=(run*2654435761+977)>>>0;const rnd=()=>{x=(Math.imul(x^(x>>>15),2246822519)+0x9E3779B9)>>>0;return x/4294967296};
 for(let i=L.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L[((n%L.length)+L.length)%L.length]}
function bcStart(kind){const ok=PLAY.filter((s,i)=>frSiOk(i)).map(s=>s.id);let id=kind==="day"?bcFor(bcDay()):kind==="yest"?bcFor(bcDay()-1):null;
 if(!id||!ok.includes(id)){const pool=ok.filter(k=>k!==BC.id);const L=pool.length?pool:ok;id=kind==="free"?L[Math.floor(Math.random()*L.length)]:L[bcDay()%L.length]}
 Object.assign(BC,{kind,id,lit:6,lo:0,hi:ok.length-1,wrong:[],done:null,act:0,on:null})}
const BCN=["A word from the scene","A line","Part of its picture","A stage direction","Who is there","What happens"];
function bcPic(id){const c=CANDLES[id].c,[x,y,r]=c;return '<span class="bc-eye" aria-hidden="true"><svg class="glyph" viewBox="'+(x-r)+" "+(y-r)+" "+2*r+" "+2*r+'" focusable="false"><g filter="url(#rough)">'+VIG[id].d()+'</g></svg></span><span class="sr-only">'+esc(VIG[id].a)+'</span>'}
function bcClue(i){const C=CANDLES[BC.id];return i===0?"‘"+esc(C.w)+"’":i===1?"‘"+verse(C.l.replace(/[,;:]$/,""))+"’":i===2?bcPic(BC.id):i===3?"<i>["+esc(C.d)+"]</i>":i===4?esc(C.who):esc(PLAY[SCI[BC.id]].sum)}
/* the candles: cream wax on black, one motif, put out from the right */
function bcSVG(){const H=[52,70,60,78,56,66];let h='';H.forEach((t,i)=>{const x=52+i*75,y=118-t,on=i<BC.lit,just=i===BC.lit&&BC.just;
 h+='<g class="bc-c'+(on?"":" out")+'">'+(on?'<g class="bc-ray"><path d="'+[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>{const a=k*Math.PI/6,p=(q)=>(x+Math.cos(a)*q).toFixed(1)+' '+(y-16+Math.sin(a)*q).toFixed(1);return k===3?"":'M'+p(17)+'L'+p(k%2?23:28)}).join("")+'"/></g>':"")+
  '<path class="wx" d="M'+(x-9)+' 118V'+(y+5)+'q1 -5 5 -4q3 3 6 0q6 -2 7 3v10q-1 6 -3 0v-5V118Z"/><path class="wk" d="M'+x+' '+(y+1)+'v-7"/>'+
  (on?'<g class="bc-f" style="transform-origin:'+x+'px '+(y-5)+'px;animation-delay:-'+(i*.7).toFixed(1)+'s"><path class="fg" d="M'+x+' '+(y-32)+'q9 14 0 27q-9 -13 0 -27Z"/><path class="fr" d="M'+x+' '+(y-19)+'q4 7 0 13q-4 -6 0 -13Z"/></g>':
   '<path class="bc-sm'+(just?" just":"")+'" pathLength="1" d="M'+x+' '+(y-8)+'q-7 -9 0 -17q7 -8 0 -16q-5 -7 1 -13"/>')+'<path class="bs" d="M'+(x-20)+' 118h40l-6 9h-28Z"/></g>'});
 return '<svg class="bc-svg" viewBox="0 0 480 138" role="img" aria-label="'+(BC.lit?numWord(BC.lit)+" of six candles burning":"All six candles are out")+'"><g filter="url(#rough)">'+h+'</g></svg>'}
function bcChooser(){const cur=BC.act||(PLAY[Math.round((BC.lo+BC.hi)/2)]||PLAY[0]).a;const open=a=>PLAY.some((s,i)=>s.a===a&&frSiOk(i)&&i>=BC.lo&&i<=BC.hi);
 return '<div class="bc-ch"><p class="lab" id="bc-ask">Which scene is it?</p><div class="seg bc-acts" role="group" aria-label="Act">'+[1,2,3,4,5].map(a=>'<button type="button" data-bc="act:'+a+'" aria-pressed="'+(a===cur)+'"'+(open(a)?"":" disabled")+'>Act '+a+'</button>').join("")+'</div><ul class="bc-sc">'+
  PLAY.map((s,i)=>s.a!==cur?"":'<li><button type="button" data-bc="say:'+s.id+'"'+(i<BC.lo||i>BC.hi||BC.wrong.includes(s.id)||!frSiOk(i)?" disabled":"")+'><span class="bc-no">'+s.id+'</span>'+(frSiOk(i)?esc(s.t):"Not read yet")+'</button></li>').join("")+'</ul></div>'}
const bcDate=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getDate()+" "+["January","February","March","April","May","June","July","August","September","October","November","December"][d.getMonth()]};
function renderCandles(){const m=$("#qz-main");if(!m)return;if(!BC.id||!CANDLES[BC.id])bcStart("day");
 const s=PLAY[SCI[BC.id]],n=BC.done?6:Math.min(6,7-BC.lit),won=BC.done==="won",R12=NS12[BC.id].r;
 const when=BC.kind==="day"?"The scene for "+bcDate(0):BC.kind==="yest"?"The scene for "+bcDate(1):"Another scene";
 const clues='<ol class="bc-cl">'+BCN.slice(0,n).map((t,i)=>'<li class="'+(i===n-1&&!BC.done?"new":"")+'"><span class="bc-k">'+t+'</span><span class="bc-v">'+bcClue(i)+'</span></li>').join("")+'</ol>';
 m.innerHTML='<div class="qz-card bc"><div class="bc-night">'+bcSVG()+'<p class="bc-when">'+when+'</p></div><p class="bc-say" id="bc-say" role="status" tabindex="-1">'+
  (won?"Yes. It is "+s.id+", with "+(BC.lit===6?"every candle":numWord(BC.lit)+(BC.lit===1?" candle":" candles"))+" still burning.":BC.done?"Out, out. It was "+s.id+".":BC.msg||"Six candles. Each new clue puts one out, and so does a wrong guess.")+'</p>'+
  '<div class="bc-two'+(BC.done?" done":"")+'">'+clues+(BC.done?
   '<div class="bc-end"><div class="vig bc-pic" inert>'+vigSVG(BC.id)+'</div><h4>'+s.id+' '+esc(s.t)+'</h4><p>One line to keep: <q>'+verse(R12[0])+'</q> <span class="bc-by">'+esc(R12[1])+'</span></p><div class="q-actions"><button type="button" class="btn red" data-g3read="'+BC.id+'|'+esc(CANDLES[BC.id].l.split(" / ")[0])+'">Read it in the play</button><button type="button" class="btn" data-bc="free">Another scene</button></div><div class="q-actions">'+
    (BC.kind==="day"?'<button type="button" class="small-btn" data-bc="yest">Yesterday’s scene</button>':'<button type="button" class="small-btn" data-bc="day">Today’s scene</button>')+(BC.kind!=="free"?'<button type="button" class="small-btn" data-bc="copy">Copy my result</button>':"")+'</div></div>':
   bcChooser()+'<div class="q-actions bc-more"><button type="button" class="btn" data-bc="more">'+(BC.lit>1?"Another clue, one candle fewer":"Put out the last candle and see")+'</button></div>')+'</div></div>';BC.just=false}
function bcSnuff(){BC.lit--;BC.just=true;if(!BC.lit)BC.done="out"}
{const _rq=renderQZ;renderQZ=function(){return QZ.mode==="candles"?renderCandles():_rq.apply(this,arguments)}}
GAME_MODES.push(["candles","Brief candles"]);GBLURB.candles="Name the scene from six clues; a new one each day";GGLYPH.candles="candle";
GGROUPS.find(g=>g[0]==="Recall")[2].unshift("candles");
/* the way in, above the groups: today's scene */
{const _gh=gameHead;gameHead=function(){const h=_gh.apply(this,arguments);if(QZ.mode==="candles")return h;
 return h.replace('<details class="gg-fold"','<div class="bc-door">'+G("candle")+'<p><b>Brief candles.</b> Today’s scene, in six clues. The same scene for everybody.</p><button type="button" class="btn red" data-bc="open">Light the candles →</button></div>$&')}}
function bcOpen(k){QZ.mode="candles";if(k!=="day"||!BC.id||BC.kind!=="day")bcStart(k);setView("quiz");const n=$("#qz-main");if(n)window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-150)})}
document.addEventListener("click",ev=>{const el=ev.target.closest&&ev.target.closest("[data-bc]");if(!el)return;ev.stopImmediatePropagation();const [a,v]=el.dataset.bc.split(":");
 if(a==="open"){ggPicked=true;bcOpen("day");return}
 if(a==="copy"){copyText("Brief candles, "+bcDate(BC.kind==="yest"?1:0)+": "+(BC.lit?BC.lit+" of 6 still burning "+"🕯".repeat(BC.lit):"all six out, and I know the scene now"),el);return}
 BC.msg="";
 if(a==="act"){BC.act=+v;g3Re();const b=document.querySelector('[data-bc="act:'+v+'"]');if(b)b.focus({preventScroll:true});return}
 if(["day","yest","free"].includes(a)){bcStart(a);g3Re();const s=$("#bc-say");if(s)s.focus({preventScroll:true});const n=$("#qz-main");window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-150)});return}
 if(a==="more")bcSnuff();
 else if(a==="say"){if(v===BC.id)BC.done="won";else{const i=SCI[v],t=SCI[BC.id];BC.wrong.push(v);if(t>i)BC.lo=Math.max(BC.lo,i+1);else BC.hi=Math.min(BC.hi,i-1);BC.act=0;BC.msg="Not "+v+". Look "+(t>i?"later":"earlier")+" in the play.";bcSnuff()}}
 if(BC.lit&&!BC.done&&!BC.msg)BC.msg="Clue "+(7-BC.lit)+": "+BCN[6-BC.lit].toLowerCase()+".";
 g3Re();const f=$("#bc-say");if(f)f.focus({preventScroll:true})},true);
