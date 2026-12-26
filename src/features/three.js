/* ================= THREE FOR TODAY (25 Dec 2026) =================
   Three quotations a day, each one a seed (Banquo, 1.3). A line that is remembered grows a stage and comes back later; one that is not is planted again.
   The question gets harder as the plant grows: choose the missing word, name the speaker, finish the line, say it from a cue, then use it.
   Saved: lf9-three, an object of quotation key -> [stage 0 to 5, day due, day last asked]. Days are counted from 1 January 2026 (bcDay). Rules in savedwork.js. */
const THG=[1,1,3,7,16,35],THN=["seed","shoot","seedling","sapling","tree","tree with a crown"];
const TH={ids:null,k:0,res:[],shown:false,opts:null,pick:null,extra:false,day:null,grew:null};
function thGet(){const o={};try{const j=JSON.parse(lsGet("lf9-three")||"{}");if(j&&typeof j==="object"&&!Array.isArray(j))Object.keys(j).forEach(k=>{const a=j[k];if(QB.some(x=>x.key===k)&&Array.isArray(a)&&a.length===3&&a.every(Number.isInteger)&&a[0]>=0&&a[0]<=5)o[k]=a})}catch(e){}return o}
const thPool=()=>QB.filter(x=>frIdOk(x.e));
function thPick(){const D=thGet(),t=bcDay(),P=thPool(),due=P.filter(x=>D[x.key]&&D[x.key][1]<=t&&D[x.key][2]!==t).sort((a,b)=>D[a.key][1]-D[b.key][1]||D[a.key][0]-D[b.key][0]),
 fresh=P.filter(x=>!D[x.key]&&(x.q.gap||speakerName(x.q.s))).sort((a,b)=>(b.flex?1:0)-(a.flex?1:0)||a.e-b.e),soon=P.filter(x=>D[x.key]&&D[x.key][1]>t&&D[x.key][2]!==t).sort((a,b)=>D[a.key][1]-D[b.key][1]);
 /* old before new, but always room for one new line while there are any */
 const L=due.slice(0,fresh.length&&due.length>2?2:3);while(L.length<3&&fresh.length)L.push(fresh.splice(Math.floor(fresh.length>6?rnd(4)*fresh.length/4:0),1)[0]);while(L.length<3&&soon.length)L.push(soon.shift());return L.map(x=>x.key)}
const thDoneToday=()=>{const D=thGet(),t=bcDay();return Object.values(D).filter(a=>a[2]===t).length};
function thStart(extra){Object.assign(TH,{ids:thPick(),k:0,res:[],shown:false,opts:null,pick:null,extra:!!extra,day:bcDay(),grew:null})}
function thQ(){const x=QB.find(q=>q.key===TH.ids[TH.k]),D=thGet()[x.key],e=byId(x.e);let b=D?D[0]:0;if(b===0&&!x.q.gap)b=1;if(b===1&&!speakerName(x.q.s))b=2;return {x,e,b}}
/* the first few words of a line, enough to start it off */
function thCue(t){const w=t.replace(/ \/ /g," / ").split(" "),n=Math.max(2,Math.round(w.filter(y=>y!=="/").length*.4));let c=0,i=0;while(i<w.length&&c<n){if(w[i]!=="/")c++;i++}return w.slice(0,i).join(" ")}
function thOpts(Q){const P=thPool();if(Q.b===0){const a=gapWord(Q.x.q.gap),o=[...new Set((P.length>8?P:QB).filter(y=>y.q.gap).map(y=>gapWord(y.q.gap)))].filter(w=>w.toLowerCase()!==a.toLowerCase());const n=a.split(" ").length,near=o.filter(w=>w.split(" ").length===n);return {ans:a,opts:shuffle([a,...(GAPALT[Q.x.key]||sample(near.length>2?near:o,3))])}}
 const a=speakerName(Q.x.q.s);return {ans:a,opts:shuffle([a,...sample(QNAMES.slice(0,7).filter(n=>n!==a),3)])}}
/* ---- the seed bed: one plant for each line met, as tall as it is well known ---- */
function thPlant(s){return s===0?'<ellipse class="tg" cx="0" cy="-3" rx="4" ry="5.500"/><path class="tc" d="M0 -8Q2 -4 0 0"/>'
 :s===1?'<path class="ts" d="M0 0Q-1 -7 0 -12"/><path d="M0 -10Q-9 -12 -10 -19Q-2 -18 0 -10ZM0 -11Q8 -13 9 -21Q1 -19 0 -11Z"/>'
 :s===2?'<path class="ts" d="M0 0Q2 -14 0 -26"/><path d="M0 -10Q-10 -11 -13 -19Q-3 -20 0 -10ZM1 -15Q11 -16 13 -25Q3 -24 1 -15ZM0 -22Q-9 -25 -9 -34Q0 -31 0 -22ZM0 -23Q7 -28 6 -36Q-1 -32 0 -23Z"/>'
 :s===3?'<path d="M-2 0L-1 -24H2L3 0Z"/><path d="M0 -58Q14 -50 12 -36Q12 -24 0 -22Q-12 -24 -12 -36Q-13 -50 0 -58Z"/><path class="tc" d="M0 -48V-26M0 -40L-6 -45M0 -35L6 -41"/>'
 :'<path d="M-5 0Q-1 -14 -2 -32H3Q2 -14 6 0Z"/><path d="M0 -84Q16 -84 18 -70Q30 -62 24 -48Q26 -32 8 -31Q0 -26 -9 -31Q-26 -32 -24 -48Q-30 -62 -18 -70Q-16 -84 0 -84Z"/><path class="tc" d="M0 -72V-34M0 -62L-9 -69M0 -54L10 -62M0 -46L-11 -53M0 -41L11 -47"/>'+(s===5?'<path class="tg" d="M-13 -84L-16 -101L-7 -92L0 -105L7 -92L16 -101L13 -84Z"/>':"")}
function thBed(small){const D=thGet(),ks=QB.filter(x=>D[x.key]).map(x=>x.key),n=ks.length,rows=n>40?3:n>16?2:1,per=Math.max(10,Math.ceil(n/rows)),W=480,H=small?120:132,cnt=THN.map((_,i)=>ks.filter(k=>D[k][0]===i).length);let h="";
 for(let r=0;r<rows;r++){const A=ks.filter((_,i)=>i%rows===r),y=H-14-(rows-1-r)*9,step=(W-60)/per,sc=rows===1?1:rows===2?.84:.7;h+=A.map((k,i)=>'<g transform="translate('+(30+step*(i+.5)+(r%2?step/2:0)).toFixed(1)+' '+y+') scale('+sc+')"><g class="tp'+(k===TH.grew?" grew":"")+'">'+thPlant(D[k][0])+'</g></g>').join("")}

 /* before the first day: a spade in the earth, and in outline what a line will grow into */
 const z=n?"":'<g class="tz">'+[0,1,2,3,4,5].map((s,i)=>'<g transform="translate('+[118,176,236,300,366,436][i]+' '+(H-14)+')">'+thPlant(s)+'</g>').join("")+'</g>';
 if(!n)h='<g transform="translate(52 '+(H-12)+') rotate(9)"><path d="M-3 -34H3V-88H-3Z"/><path d="M-12 -96H12V-87H-12Z"/><path d="M-13 -36H13L11 -4Q0 6 -11 -4Z"/><path class="tc" d="M0 -30V-6M-7 -30V-10M7 -30V-10"/></g>';
 const top=Math.max(0,H-34-[14,24,40,62,88,110][n?Math.max(0,...ks.map(k=>D[k][0])):5]);   /* no taller than the tallest plant */
 return '<svg class="th-bed" viewBox="0 '+top+' '+W+' '+(H-top)+'" role="img" aria-label="'+(n?"Your seed bed: "+cnt.map((c,i)=>c?c+" "+THN[i]+(c>1&&i!==5?"s":""):"").filter(Boolean).join(", "):"Bare earth and a spade, with the six stages of growth in outline: seed, shoot, seedling, sapling, tree, and a tree with a crown")+'"><g filter="url(#rough)">'+h+'<path class="te" d="M8 '+(H-13)+'Q120 '+(H-17)+' 240 '+(H-13)+'T472 '+(H-14)+'L466 '+(H-3)+'Q240 '+(H-7)+' 14 '+(H-2)+'Z"/><path class="tc" d="M40 '+(H-9)+'h26M120 '+(H-8)+'h40M228 '+(H-9)+'h22M300 '+(H-8)+'h46M404 '+(H-9)+'h30"/></g>'+z+'</svg>'}
function thMark(ok){const Q=thQ(),D=thGet(),t=bcDay(),was=D[Q.x.key]?D[Q.x.key][0]:0,b=ok===2?Math.min(5,was+1):ok===1?was:was>2?1:0;D[Q.x.key]=[b,t+(ok===2?THG[b]:1),t];lsSet("lf9-three",JSON.stringify(D));TH.res[TH.k]=[ok,was,b];TH.grew=ok===2?Q.x.key:null}
function thSay(Q){const w=esc(Q.x.q.s)+", "+Q.e.sc;const X=EXPLODE[Q.x.key];
 return Q.b===0?['<blockquote class="qz-quote">'+blanked(Q.x.q)+'</blockquote>',"Which word or words are missing?"]:Q.b===1?['<blockquote class="qz-quote">‘'+verse(Q.x.q.t)+'’</blockquote>',"Who says this?"]
 :Q.b===2?['<blockquote class="qz-quote">‘'+verse(thCue(Q.x.q.t))+' …</blockquote><p class="who3">'+w+'</p>',"Say or write the rest, then look."]
 :Q.b===3?['<blockquote class="qz-quote">'+Q.e.sc+'. '+esc(Q.e.title)+'</blockquote><p class="who3">'+esc(Q.x.q.s)+(/es$/.test(Q.x.q.s)&&/^The /.test(Q.x.q.s)?' speak':' speaks')+'. It begins ‘'+esc(Q.x.q.t.split(" ").slice(0,2).join(" "))+' …’</p>',"Say or write the whole line, then look."]
 :['<blockquote class="qz-quote">‘'+verse(Q.x.q.t)+'’</blockquote><p class="who3">'+w+'</p>',"In one sentence, what could you use this line to prove?"]}
function thProof(Q){const X=EXPLODE[Q.x.key];return X&&X.arg?X.arg:Q.e.change||Q.e.plot}
function renderTH(){const m=$("#qz-main");if(!m)return;if(!TH.ids||TH.day!==bcDay())thStart();const done=!TH.extra&&!TH.res.length&&thDoneToday()>=3;
 const head='<div class="th-top"><div><p class="qz-kind">Three for today</p><p class="th-q">‘If you can look into the seeds of time, / And say which grain will grow’</p></div>'.replace(" / ","<br>")+thBed()+'</div>';
 if(done||TH.k>=TH.ids.length){const D=thGet(),t=bcDay(),due=Object.values(D).filter(a=>a[1]===t+1).length,R=TH.res.filter(r=>r&&r[0]===2).length;
  m.innerHTML='<div class="qz-card th">'+head+'<p class="qz-ask" id="th-end" tabindex="-1">'+(done?"Today’s three are done.":R===TH.ids.length?"All three grew.":R?numWord(R).replace(/^./,c=>c.toUpperCase())+" of the three grew. The rest are planted again for tomorrow.":"All three are planted again for tomorrow.")+'</p><p>'+(due?numWord(due).replace(/^./,c=>c.toUpperCase())+(due===1?" line is":" lines are")+" due tomorrow.":"Nothing is due tomorrow, so there will be something new.")+'</p>'+
   (TH.res.length?'<ul class="th-r">'+TH.ids.map((k,i)=>{const x=QB.find(q=>q.key===k),r=TH.res[i];return '<li><span>‘'+esc(x.q.t.split(" / ")[0].replace(/[,;:.]$/,""))+'’</span><i>'+(r[0]===2?"now a "+THN[r[2]]+", back in "+(THG[r[2]]===1?"one day":THG[r[2]]+" days"):"back tomorrow")+'</i></li>'}).join("")+'</ul>':"")+
   '<div class="q-actions"><button type="button" class="btn red" data-th="more">Three more</button><button type="button" class="btn" data-view-go="quotes">The whole quotation bank</button></div></div>';return}
 const Q=thQ(),S12=thSay(Q),mc=Q.b<2;if(mc&&!TH.opts)TH.opts=thOpts(Q);const kind=["Choose the word","Name the speaker","Finish the line","Say it from a cue","Use it","Use it"][Q.b],D=thGet()[Q.x.key];
 const full='<blockquote class="qz-quote th-full">‘'+verse(Q.x.q.t)+'’</blockquote><p class="who3">'+esc(Q.x.q.s)+', '+Q.e.sc+' · '+esc(Q.e.title)+'</p>';
 const nx='<button type="button" class="btn red" data-th="next">'+(TH.k===TH.ids.length-1?"See what grew":"Next line")+' →</button><button type="button" class="btn" data-g3read="'+Q.e.sc.split("–")[0]+'|'+esc(Q.x.q.t.split(" / ")[0])+'">Read it in the play</button>';
 let b="";if(mc)b='<p class="qz-ask" id="th-ask" tabindex="-1">'+S12[1]+'</p>'+optsHTML(Object.assign({ask:S12[1]},TH.opts),TH.pick,"tho")+(TH.pick!=null?'<div class="qz-fb '+(TH.opts.opts[TH.pick]===TH.opts.ans?"good":"bad")+'"><p class="mono">'+(TH.opts.opts[TH.pick]===TH.opts.ans?"Correct. It grows.":"Not quite. The answer is "+esc(TH.opts.ans)+". Planted again for tomorrow.")+'</p>'+(Q.b===0?full:"<p>"+esc(Q.x.q.s)+", "+Q.e.sc+" · "+esc(Q.e.title)+"</p>")+'<div class="q-actions">'+nx+'</div></div>':"");
 else b='<p class="qz-ask" id="th-ask" tabindex="-1">'+S12[1]+'</p><label class="sr-only" for="th-in">Your answer</label><textarea id="th-in" rows="2" placeholder="Out loud is fine too."'+(TH.shown?" readonly":"")+'>'+esc(TH.txt||"")+'</textarea>'+(!TH.shown?'<div class="q-actions"><button type="button" class="btn red" data-th="show">Now look</button></div>':
  '<div class="qz-fb good">'+(Q.b<4?full:'<p class="mono">One answer</p><p>'+esc(thProof(Q))+'</p>')+(TH.res[TH.k]?'<div class="q-actions">'+nx+'</div>':'<p class="qz-ask">Be honest. How close were you?</p><div class="q-actions"><button type="button" class="btn red" data-th="m:2">I had it</button><button type="button" class="btn" data-th="m:1">Nearly</button><button type="button" class="btn" data-th="m:0">Not yet</button></div>')+'</div>');
 m.innerHTML='<div class="qz-card th">'+head+'<p class="qz-kind">'+(TH.k+1)+' of '+TH.ids.length+' · '+kind+(D?" · "+THN[D[0]]:" · new")+'</p>'+(TH.shown&&Q.b<4||(mc&&TH.pick!=null&&Q.b===0)?"":S12[0])+b+'</div>'}
{const _rq=renderQZ;renderQZ=function(){return QZ.mode==="three"?renderTH():_rq.apply(this,arguments)}}
GAME_MODES.push(["three","Three for today"]);GBLURB.three="Three lines a day, and each comes back just before you forget it";GGLYPH.three="yellowleaf";GGROUPS.find(g=>g[0]==="Recall")[2].unshift("three");
function thOpen(){ggPicked=true;QZ.mode="three";setView("quiz");const n=$("#qz-main");if(n)window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-110)})}
/* the way in from the title page */
{const _h=renderHome;renderHome=function(){const v=_h.apply(this,arguments),f=document.querySelector("#hs-fun");if(!f)return v;const n=Object.keys(thGet()).length,d=thDoneToday()>=3;
 f.insertAdjacentHTML("beforebegin",'<section class="home-sec th-home" id="hs-three">'+thBed(1)+'<div><h2>Three for today</h2><p>'+(d?"Today’s three are done. "+(n===1?"One line is":numWord(n).replace(/^./,c=>c.toUpperCase())+" lines are")+" growing.":n?numWord(n).replace(/^./,c=>c.toUpperCase())+(n===1?" line is":" lines are")+" growing. Three are ready to be asked.":"Three lines a day. Each one that you remember grows, and comes back later. Each one that you forget is planted again.")+'</p><button type="button" class="btn'+(d?"":" red")+'" data-th="open">'+(d?"Look at the seed bed":n?"Today’s three →":"Plant the first three →")+'</button></div></section>');return v}}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-th],[data-tho]");if(!t)return;ev.stopImmediatePropagation();let f=null;
 if(t.dataset.tho!=null){if(TH.pick!=null)return;TH.pick=+t.dataset.tho;const ok=TH.opts.opts[TH.pick]===TH.opts.ans;thKeep(()=>thMark(ok?2:0));announce(ok?"Correct":"Not quite. The answer is "+TH.opts.ans);f='[data-th="next"]'}
 else{const [a,v]=t.dataset.th.split(":");if(a==="open"){thOpen();return}
  if(a==="show"){const i=$("#th-in");TH.txt=i?i.value:"";TH.shown=true;f='[data-th="m:2"]'}
  else if(a==="m"){thKeep(()=>thMark(+v));f='[data-th="next"]'}
  else if(a==="next"){TH.k++;Object.assign(TH,{shown:false,opts:null,pick:null,txt:"",grew:null,b:null});f=TH.k>=TH.ids.length?"#th-end":"#th-ask"}
  else if(a==="more"){thStart(true);f="#th-ask"}}
 g3Re();const el=f&&document.querySelector(f);if(el)el.focus({preventScroll:true})},true);
/* marking moves the line on a stage; until Next is pressed the page still shows the question that was asked */
function thKeep(fn){TH.b=thQ().b;fn()}
{const _q=thQ;thQ=function(){const Q=_q();if(TH.b!=null)Q.b=TH.b;return Q}}
