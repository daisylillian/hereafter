/* ================= FIVE QUESTIONS UP THE WALL (25 Dec 2026) =================
   LADDER (src/content/23-ladder.js): twelve scenes, five questions each, from finding a line to arguing a case. At the end of the scene in the Play,
   folded, and on the board in the Classroom (mode "ladder"). A pupil may start on any rung. What they type lasts for the visit and is not saved. */
const LD={};
const ldS=id=>LD[id]||(LD[id]={i:0,hint:false,show:false,t:["","","","",""],up:new Set()});
function ldArt(i,done){let r="";for(let k=0;k<11;k++){const y=292-k*22,x=52+k*7.4;r+='<path d="M'+x.toFixed(1)+' '+y+'l44 3v5l-44 -3Z"/>'}
 const st=[[118,120],[158,150],[124,178],[170,206],[130,236],[164,262],[186,96],[176,128]].map(([x,y])=>'<path class="sp" stroke-width="2" d="M'+x+' '+y+'h16"/>').join("");
 return '<svg class="ld-art'+(done?" done":"")+'" viewBox="0 -16 220 328" aria-hidden="true" focusable="false"><g filter="url(#rough)"><path d="M108 304V66H122V80H136V66H150V80H164V66H178V80H192V66H206V304Z"/>'+st+'<path class="p" d="M150 104q8 -14 16 0v24h-16Z"/><g class="fl"><path d="M176 66V22H180V66Z"/><path class="r" d="M180 24L212 32L180 44Z"/></g>'+
  '<path d="M44 300L126 52H133L51 300ZM88 304L170 56H177L95 304Z" class="ld-r"/><g class="ld-r">'+r+'</g><path d="M0 300Q60 294 120 301T220 299V308Q160 312 110 308T0 309Z"/>'+
  '<g class="ld-m" style="--k:'+i+'"><circle cx="66" cy="206" r="9"/><path d="M56 216Q68 210 78 218L74 250L82 270L74 274L64 254L58 252L54 280L45 279L48 246Z"/><path d="M72 216L92 196L97 201L78 226ZM60 218L74 194L80 198L68 226Z"/><path class="r" d="M58 217Q42 232 40 254L56 250L60 226Z"/></g></g></svg>'}
function ldHTML(id,board){const L=LADDER[id],s=ldS(id),i=s.i,Q=L[i],all=s.up.size===5;
 return '<div class="ld'+(board?" board":"")+'" data-ldsc="'+id+'"><div class="ld-pic">'+ldArt(i,all)+'</div><div class="ld-b"><ol class="ld-n">'+LADNAMES.map((n,k)=>'<li><button type="button" data-ld="g:'+k+'"'+(k===i?' aria-current="step"':"")+' class="'+(s.up.has(k)?"up":"")+'"><b>'+(k+1)+'</b><span>'+n+'</span></button></li>').join("")+'</ol>'+
  '<p class="ld-q" tabindex="-1">'+esc(Q[0])+'</p>'+(s.hint?'<p class="ld-h"><b>Hint</b> '+esc(Q[1])+'</p>':"")+
  (board?"":'<label class="ld-l" for="ld-t-'+id+'">Have a go first. This box isn’t saved.</label><textarea id="ld-t-'+id+'" rows="'+(i>2?4:2)+'" data-ldt="'+id+'">'+esc(s.t[i])+'</textarea>')+
  (s.show?'<div class="ld-a" role="status"><p><b>'+(i<2?"The answer":"One good answer")+'</b> '+esc(Q[2])+'</p>'+(i>1?'<p class="ld-c" data-d="2">'+(i===4?"You may well disagree. If you do, which line is on your side?":"What have you got that this answer hasn’t?")+'</p>':"")+'</div>':"")+
  '<div class="q-actions">'+(s.show?(i<4?'<button type="button" class="btn red" data-ld="g:'+(i+1)+'" data-cl-new>Up to question '+(i+2)+' →</button>':'<button type="button" class="btn red" data-ld="end">'+(all?"Climb it again":"Back to a question I missed")+'</button>'):'<button type="button" class="btn red" data-ld="show" data-cl-reveal>'+(i<2?"See the answer":"See one good answer")+'</button>')+(s.hint||s.show?"":'<button type="button" class="btn" data-ld="hint">Give me a hint</button>')+'</div></div></div>'}
/* in the Play */
{const _rr=renderRead;renderRead=function(){const v=_rr.apply(this,arguments),id=PLAY[R.si]&&PLAY[R.si].id,pg=document.querySelector("#read-body .rd-page");
 if(LADDER[id]&&pg&&!frOn()){const at=pg.querySelector(":scope > .tk12")||pg.querySelector(":scope > .ns12")||pg.querySelector(":scope > .rd-turn"),h=tk12Wrap("ld","Five questions","Each one harder than the last. Climb as far as you can.",ldHTML(id));if(at)at.insertAdjacentHTML("beforebegin",h);else pg.insertAdjacentHTML("beforeend",h)}return v}}
/* on the board */
const LDC={sc:""};
CL_MODES.splice(CL_MODES.findIndex(m=>m[0]==="plenary"),0,["ladder","Five questions"]);CLG.find(g=>g[0]==="Check")[1].unshift("ladder");
function ldBoard(){const ids=Object.keys(LADDER).filter(scIn);if(!ids.length)return '<div class="qz-card board"><p class="disc-q">Nothing yet. The first set of questions is for 1.3.</p></div>';if(!ids.includes(LDC.sc))LDC.sc=ids.includes(CL.f.sc)?CL.f.sc:ids[ids.length-1];
 return '<div class="qz-card board"><div class="dn-head"><p class="qz-kind">Five questions, each harder than the last</p><div class="q-actions"><label class="sr-only" for="ld-sc">Scene</label><select id="ld-sc">'+ids.map(k=>'<option value="'+k+'"'+(k===LDC.sc?" selected":"")+'>'+k+' · '+esc(PLAY[SCI[k]].t)+'</option>').join("")+'</select></div></div>'+ldHTML(LDC.sc,true)+'</div>'}
{const _c=renderCL;renderCL=function(){const m=$("#cl-main");if(m&&CL.mode==="ladder"){m.innerHTML=ldBoard();return}return _c.apply(this,arguments)}}
document.addEventListener("change",ev=>{if(ev.target.id==="ld-sc"){LDC.sc=ev.target.value;renderCL();const s=$("#ld-sc");if(s)s.focus({preventScroll:true})}});
document.addEventListener("input",ev=>{const id=ev.target.dataset&&ev.target.dataset.ldt;if(id){const s=ldS(id);s.t[s.i]=ev.target.value}});
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-ld]");if(!t)return;ev.stopImmediatePropagation();const box=t.closest(".ld"),id=box.dataset.ldsc,s=ldS(id),[a,v]=t.dataset.ld.split(":"),was=s.i;let f=".ld-q";
 if(a==="hint"){s.hint=true;f='[data-ld="show"]'}else if(a==="show"){s.show=true;s.up.add(s.i);f=s.i<4?'.q-actions [data-ld="g:'+(s.i+1)+'"]':'[data-ld="end"]'}
 else{s.i=a==="g"?+v:s.up.size===5?0:[0,1,2,3,4].find(k=>!s.up.has(k));if(a==="end"&&s.up.size===5){s.up.clear();s.t=["","","","",""]}s.hint=s.show=false}
 const y=scrollY,board=box.classList.contains("board");box.outerHTML=ldHTML(id,board);scrollTo(0,y);const n=document.querySelector('.ld[data-ldsc="'+id+'"]'),e=n&&n.querySelector(f);if(e)e.focus({preventScroll:true});
 const m=n&&n.querySelector(".ld-m");if(m&&m.animate&&!calm()&&(was!==s.i)){const p=k=>({transform:"translate("+k*14.8+"px,"+-k*44+"px)"});m.animate([p(was),p(s.i)],{duration:Math.abs(was-s.i)*420,easing:"steps("+Math.abs(was-s.i)*4+",end)"})}},true);
