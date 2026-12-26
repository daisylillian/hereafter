/* ================= CLASS QUIZ (25 Dec 2026) =================
   Three pictures on the board give every pupil the same ten questions, on any device, with nothing sent anywhere. The three words are a number:
   which moment the class has read up to (1 to 24) and one of 1,365 sets. Classroom shows them; Games, Class quiz takes them (#class-raven-owl-bat).
   Nothing is saved. A word list of 32 in this order is part of the code: never reorder it. */
const KQW=[["raven","raven"],["owl","owl"],["serpent","serpent"],["cat","cat"],["toad","toad"],["martlet","martlet"],["horse","horse"],["falcon","falcon"],["bat","bat"],["beetle","beetle"],["scorpion","scorpion"],["wolf","wolf"],["rhino","rhino"],["hen","hen"],["wren","wren"],["bear","bear"],["dagger","dagger"],["crown","crown"],["candle","candle"],["hands","hands"],["letter","letter"],["flower","flower"],["cauldron","cauldron"],["scales","scale"],["hourglass","hourglass"],["robe","robe"],["helmet","helmet"],["chair","chair"],["door","door"],["torch","torch"],["wood","trees"],["leaf","yellowleaf"]];
const KQ={w:[],qs:null,lim:0,k:0,res:[],p:null,msg:"",bw:null,bq:null,bl:0,show:false};
/* multiplying by an odd number and back mixes the words up, so that two quizzes for the same scene do not look alike */
const KQM=20011,KQN=32768;let KQI=1;while(KQM*KQI%KQN!==1)KQI+=2;
function kqWords(lim,set){const n=((lim-1+24*set)*KQM+777)%KQN;return [n>>10,(n>>5)&31,n&31]}
function kqRead(w){const n=(w[0]<<10|w[1]<<5|w[2]),v=((n-777+KQN)%KQN)*KQI%KQN;return v>=24*1365?null:{lim:v%24+1,set:Math.floor(v/24)}}
/* the same questions everywhere: the question makers run once with a counted sequence in place of chance */
function kqMake(lim,set){const was=Math.random,g=GLIM;let x=(set*7919+lim*104729+12345)>>>0;Math.random=()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296};
 try{GLIM=lim;const kinds=shuffle(lim<4?["who","who","who","gap","gap","act","first","first","next","next"]:lim<24?["who","who","who","gap","gap","first","next","next","act","act"]:["who","who","gap","gap","first","next","next","act","whoami","whoami"]),seen=new Set();
  return kinds.map(k=>{let q,t=0;do{q=GEN[k]()}while(seen.has(q.quote+q.ask+q.ans)&&++t<30);seen.add(q.quote+q.ask+q.ans);return q})}finally{Math.random=was;GLIM=g}}
const kqPic=i=>BSTA[KQW[i][1]]?bsCut(KQW[i][1]):G(KQW[i][1]);
const kqCard=(i,big)=>'<span class="clq-card'+(big?" big":"")+'">'+kqPic(i)+'<b>'+KQW[i][0]+'</b></span>';
/* ---- the pupil's side ---- */
function kqStart(){const r=kqRead(KQ.w);if(!r){KQ.msg="Those three do not make a quiz. Check the board: the order matters.";return}KQ.lim=r.lim;KQ.qs=kqMake(r.lim,r.set);KQ.k=0;KQ.res=[];KQ.p=null;KQ.msg=""}
function kqPick(){return '<p class="qz-ask">Choose the three pictures on the board, in the same order.</p><ol class="clq-slots" aria-label="Your three">'+[0,1,2].map(i=>'<li>'+(KQ.w[i]!=null?kqCard(KQ.w[i]):'<span class="clq-card none"><b>'+(i+1)+'</b></span>')+'</li>').join("")+'</ol><p class="clq-msg" id="clq-msg" role="status" tabindex="-1">'+esc(KQ.msg)+'</p><div class="q-actions"><button type="button" class="btn red" data-kq="start"'+(KQ.w.length===3?"":" disabled")+'>Start</button><button type="button" class="btn" data-kq="back"'+(KQ.w.length?"":" disabled")+'>Take one back</button><button type="button" class="btn" data-kq="own">No class? Make my own</button></div>'+
 '<div class="clq-grid" role="group" aria-label="Pictures">'+KQW.map((w,i)=>'<button type="button" data-kq="w:'+i+'"'+(KQ.w.length===3?" disabled":"")+'>'+kqCard(i)+'</button>').join("")+'</div>'}
function renderKQ(){const m=$("#qz-main");if(!m)return;if(!KQ.qs){m.innerHTML='<div class="qz-card clq"><p class="qz-kind">Class quiz</p>'+kqPick()+'</div>';return}
 const dots='<div class="score" role="img" aria-label="'+KQ.res.filter(Boolean).length+' right so far">'+Array.from({length:10},(_,k)=>'<i class="'+(KQ.res[k]===true?"ok":KQ.res[k]===false?"no":"")+(k===KQ.k?" cur":"")+'"></i>').join("")+'</div>',name=KQ.w.map(i=>KQW[i][0]).join(", ");
 if(KQ.k>9){const n=KQ.res.filter(Boolean).length,bad=KQ.qs.map((q,i)=>[q,i]).filter(x=>!KQ.res[x[1]]);
  m.innerHTML='<div class="qz-card clq qz-end">'+dots+'<p class="qz-kind">'+esc(name)+'</p><p class="qz-big" tabindex="-1" id="clq-end">'+n+'<small>/10</small></p>'+(bad.length?'<p class="qz-ask">Look at '+(bad.length===1?"this one":"these")+' again.</p><ol class="clq-bad">'+bad.map(([q,i])=>'<li value="'+(i+1)+'"><b>'+esc(q.ans)+'</b> <span>'+esc(q.fb)+'</span> <button type="button" class="small-btn" data-openev="'+q.ev+'">Open the moment</button></li>').join("")+'</ol>':'<p class="qz-ask">All ten. Now make up an eleventh for the class.</p>')+
   '<div class="q-actions"><button type="button" class="btn" data-kq="again">The same ten again</button><button type="button" class="btn" data-kq="new">Different pictures</button></div></div>';return}
 const q=KQ.qs[KQ.k],p=KQ.p;m.innerHTML='<div class="qz-card clq">'+dots+'<p class="qz-kind">'+esc(name)+' · '+(KQ.k+1)+' of 10</p>'+(q.quote?'<blockquote class="qz-quote">'+q.quote+'</blockquote>':"")+'<p class="qz-ask" id="clq-ask" tabindex="-1">'+esc(q.ask)+'</p>'+optsHTML(q,p,"kqo")+
  (p!=null?'<div class="qz-fb '+(q.opts[p]===q.ans?"good":"bad")+'"><p class="mono">'+(q.opts[p]===q.ans?"Correct":"Not quite. The answer is "+esc(q.ans))+'</p><p>'+esc(q.fb)+'</p><div class="q-actions"><button type="button" class="btn red" data-kq="next">'+(KQ.k===9?"See your score":"Next question")+' →</button></div></div>':"")+'</div>'}
{const _rq=renderQZ;renderQZ=function(){return QZ.mode==="class"?renderKQ():_rq.apply(this,arguments)}}
GAME_MODES.push(["class","Class quiz"]);GBLURB.class="Three pictures give everybody the same ten questions";GGLYPH.class="fourgrid";GGROUPS.find(g=>g[0]==="Recall")[2].push("class");
/* the class may be further on than a first reader's own place, but the teacher chose the limit, so the quiz is not covered */
function kqOpen(w){KQ.w=w||[];KQ.qs=null;KQ.msg="";if(w&&w.length===3)kqStart();ggPicked=true;QZ.mode="class";setView("quiz");const n=$("#qz-main");if(n)window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-110)})}
function kqHash(h){const m=/^class(?:-([a-z]+)-([a-z]+)-([a-z]+))?$/.exec(h);if(!m)return false;const w=m[1]?m.slice(1).map(x=>KQW.findIndex(y=>y[0]===x)):[];kqOpen(w.some(i=>i<0)?[]:w);return true}
/* ---- the board ---- */
CL_MODES.splice(1,0,["class","Class quiz"]);
function kqNew(){KQ.bl=Math.max(3,CL.limit);KQ.bw=kqWords(KQ.bl,Math.floor(Math.random()*1365));const r=kqRead(KQ.bw);KQ.bq=kqMake(r.lim,r.set);KQ.show=false}
function kqBoard(){if(!KQ.bw||KQ.bl!==Math.max(3,CL.limit))kqNew();const e=EV[KQ.bl-1];
 return '<div class="qz-card board clq"><div class="dn-head"><div><p class="qz-kind">Class quiz · up to '+e.sc+'</p><p class="dn-sub">Everyone opens Games, then Class quiz, and chooses these three in order. The ten questions will be the same on every screen.</p></div><div class="q-actions"><button type="button" class="btn" data-kq="bnew">Another quiz</button><button type="button" class="btn red" data-kq="bshow" aria-expanded="'+KQ.show+'">'+(KQ.show?"Hide the answers":"Go through the answers")+'</button></div></div>'+
 '<div class="clq-big">'+KQ.bw.map(i=>kqCard(i,1)).join("")+'</div>'+(KQ.show?'<ol class="clq-key">'+KQ.bq.map(q=>'<li>'+(q.quote&&!/<ul/.test(q.quote)?'<span class="clq-q">'+q.quote+'</span> ':"")+'<span>'+esc(q.ask)+'</span> <b>'+esc(q.ans)+'</b></li>').join("")+'</ol><p class="dn-sub">Hands up for each question missed. The one with most hands is the one to teach again.</p>':"")+'</div>'}
{const _rc=renderCL;renderCL=function(){if(CL.mode==="class"){const m=$("#cl-main");if(m){m.innerHTML=kqBoard();return}}return _rc.apply(this,arguments)}}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-kq],[data-kqo]");if(!t)return;ev.stopImmediatePropagation();
 if(t.dataset.kqo!=null){KQ.p=+t.dataset.kqo;const q=KQ.qs[KQ.k];KQ.res[KQ.k]=q.opts[KQ.p]===q.ans;g3Re();announce(KQ.res[KQ.k]?"Correct":"Not quite. The answer is "+q.ans);const b=document.querySelector('[data-kq="next"]');if(b)b.focus({preventScroll:true});return}
 const [a,v]=t.dataset.kq.split(":");if(a==="bnew"||a==="bshow"){if(a==="bnew")kqNew();else KQ.show=!KQ.show;const y=scrollY;renderCL();window.scrollTo({top:y});const b=document.querySelector('[data-kq="'+a+'"]');if(b)b.focus({preventScroll:true});return}
 let f=null;
 if(a==="w"){if(KQ.w.length<3)KQ.w.push(+v);KQ.msg=KQ.w.length===3?"Ready.":"";f=KQ.w.length===3?'[data-kq="start"]':'[data-kq="w:'+v+'"]'}
 else if(a==="back"){KQ.w.pop();KQ.msg="";f='[data-kq="back"]:not([disabled]),[data-kq="w:0"]'}
 else if(a==="start"){kqStart();f=KQ.qs?"#clq-ask":"#clq-msg"}
 else if(a==="own"){KQ.w=kqWords(frOn()?Math.max(3,LIM()):24,Math.floor(Math.random()*1365));KQ.msg="Here are three. Give them to a friend and you will both get the same ten questions.";f="#clq-msg"}
 else if(a==="next"){KQ.k++;KQ.p=null;f=KQ.k>9?"#clq-end":"#clq-ask"}
 else if(a==="again"){kqStart();f="#clq-ask"}
 else if(a==="new"){KQ.w=[];KQ.qs=null;f='[data-kq="w:0"]'}
 g3Re();const el=f&&document.querySelector(f);if(el){el.focus({preventScroll:true});const r=$("#qz-main").getBoundingClientRect();if(a!=="w"&&(r.top<0||r.top>innerHeight*.5))window.scrollTo({top:Math.max(0,r.top+scrollY-110)})}},true);
