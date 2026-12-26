/* ================= WORD HELP (25 Dec 2026) =================
   The first time a hard word (PLAINW, src/content/28-plain.js) comes up in this guide's own writing, it has a dotted line under it; press it for a plain meaning.
   After An Inspector Calls and the poetry guide. It only wraps text already on the page: never the play, a quotation, a button, a heading, a field, a game or a covered answer.
   Story marks up to twelve on a page, Study up to eight, Stretch none. Nothing is saved. */
const WHD=new Map();PLAINW.forEach(([f,m])=>f.split(" ").forEach(w=>WHD.set(w,{m,k:f})));
const WHRE=new RegExp("(?<![\\p{L}’'-])("+[...WHD.keys()].sort((a,b)=>b.length-a.length).join("|")+")(?![\\p{L}’'-])","iu");
const WHNOT="button,a,summary,label,h1,h2,h3,h4,h5,svg,textarea,select,input,q,blockquote,dialog,#egg,.wh,.gap,.cover,.verse,.play,.lab,.seg,.sr-only,.qz-card,.w8pb,.next-step,[contenteditable],[data-wh-no],[role=button],[role=tab],[aria-hidden=true]";
const WHVIEWS=["timeline","know","people","trace","arcs","prophecies","quotes","read","context","extract","plan","aos","steps","classroom"];
const whIn=(t,i)=>{const a=t.lastIndexOf("‘",i);if(a<0)return false;const b=t.slice(a,i);return !/’(?!\p{L})/u.test(b)};
let whAt=null;
function whClose(back){const p=$("#whp");if(p)p.remove();if(whAt){whAt.setAttribute("aria-expanded","false");if(back)whAt.focus({preventScroll:true});whAt=null}}
function whMark(){const v=document.querySelector(".view:not([hidden])");if(!v)return;const id=v.id.replace("view-","");
 v.querySelectorAll(".wh").forEach(s=>{if(S.depth>=3){const p=s.parentNode;s.replaceWith(...s.childNodes);p.normalize()}});
 if(S.depth>=3||!WHVIEWS.includes(id)||document.documentElement.dataset.present)return;
 const old=[...v.querySelectorAll(".wh")].filter(s=>s.offsetParent),seen=new Set(old.map(s=>WHD.get(s.dataset.wh).k)),L=[];const MAX=S.depth>1?8:12;let n=old.length;if(n>=MAX)return;
 const w=document.createTreeWalker(v,NodeFilter.SHOW_TEXT,{acceptNode:x=>x.data.length>8&&WHRE.test(x.data)?1:2});while(w.nextNode())L.push(w.currentNode);
 for(const x of L){if(n>=MAX)break;const e=x.parentElement;if(!e||!e.closest("p,li,dd,td,figcaption")||e.closest(WHNOT)||!e.offsetParent)continue;let at=x;
  for(let k=0;k<4&&n<MAX;k++){const m=at.data.match(WHRE);if(!m)break;const w=m[1].toLowerCase(),d=WHD.get(w),all=e.closest("p,li,dd,td,figcaption").textContent,pos=all.indexOf(at.data);
   const hit=at.splitText(m.index),rest=hit.splitText(m[1].length);
   if(!seen.has(d.k)&&!whIn(all,(pos<0?0:pos)+m.index)){seen.add(d.k);n++;const s=document.createElement("span");s.className="wh";s.tabIndex=0;s.setAttribute("role","button");s.setAttribute("aria-expanded","false");s.dataset.wh=w;hit.replaceWith(s);s.append(hit)}
   at=rest}}
 }
function whOpen(b){const was=whAt===b;whClose();if(was)return;const d=WHD.get(b.dataset.wh);if(!d)return;whAt=b;b.setAttribute("aria-expanded","true");
 const p=document.createElement("div");p.id="whp";p.setAttribute("role","dialog");p.setAttribute("aria-label","What ‘"+b.textContent+"’ means");p.innerHTML='<p><b>'+esc(b.textContent.toLowerCase())+'</b> '+esc(d.m)+'</p><div><button type="button" class="linkish" data-whsay="'+esc(b.dataset.wh)+'">Hear it</button><button type="button" class="linkish" data-whx>Close</button></div>';
 document.body.append(p);const r=b.getClientRects()[0],w=p.offsetWidth,h=p.offsetHeight,up=r.bottom+h+14>innerHeight&&r.top>h+70;p.style.left=Math.max(10,Math.min(document.documentElement.clientWidth-w-10,r.left+r.width/2-w/2))+scrollX+"px";p.style.top=(up?r.top-h-9:r.bottom+9)+scrollY+"px";
 p.style.setProperty("--at",Math.max(14,Math.min(w-14,r.left+r.width/2+scrollX-parseFloat(p.style.left)))+"px");p.classList.toggle("up",up);p.querySelector("button").focus({preventScroll:true})}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target;if(!t)return;const b=t.closest(".wh");if(b){ev.preventDefault();ev.stopImmediatePropagation();whOpen(b);return}
 if(t.closest("[data-whx]")){ev.stopImmediatePropagation();whClose(true);return}
 const s=t.closest("[data-whsay]");if(s){ev.stopImmediatePropagation();w8say(s.dataset.whsay);return}
 if($("#whp")&&!t.closest("#whp"))whClose()},true);
document.addEventListener("keydown",ev=>{const t=ev.target;if(ev.key==="Escape"&&$("#whp")){ev.preventDefault();ev.stopImmediatePropagation();whClose(true)}else if((ev.key==="Enter"||ev.key===" ")&&t instanceof Element&&t.classList.contains("wh")){ev.preventDefault();ev.stopImmediatePropagation();whOpen(t)}},true);
{let h=0;const go=()=>{h=0;O.disconnect();if(whAt&&!whAt.isConnected)whClose();try{whMark()}finally{on()}},O=new MutationObserver(()=>{if(!h)h=setTimeout(go,160)}),on=()=>{const m=document.querySelector("main");if(m)O.observe(m,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open","aria-pressed"]})};
 const _d=setDepth;setDepth=function(){const v=_d.apply(this,arguments);whClose();if(!h)h=setTimeout(go,160);return v};on();h=setTimeout(go,300)}
