/* ================= STAGE 11 · OPEN IN THE PLAY, AND YOUR TRAIL ================= */
/* where a quotation sits in the play: qLine first (the line it starts in), else the first row in those scenes holding its
   opening words, else the top of the first scene; null when no scene is known */
function qipFind(text,sis,sp){const r=qLine(String(text||""),sis,sp);if(r)return r;
 const f=sKey(plain(String(text||"").split(" / ")[0].split("…")[0]));
 if(f.length>=2)for(const si of sis){const B=LBS[si]||[],K=LKEY&&LKEY[si];for(let j=0;j<B.length;j++){if((" "+(K?K[j]:sKey(B[j].p))+" ").includes(" "+f+" "))return {si,ri:B[j].ri}}}
 return sis.length?{si:sis[0],ri:-1}:null}
/* open the Play tab at that line, as a search result does (flash, focus on the line); false when it cannot be placed */
function qipGo(text,sis,sp){const r=qipFind(text,sis,sp);if(!r){announce("Couldn’t find that line in the play.");return false}sGo("read:"+r.si+":"+r.ri);return true}
/* a saved quotation's scenes: its sc, else the act and scene from its ref */
function qipMineSis(x){const sc=x&&(x.sc||String(x.ref||"").split(".").slice(0,2).join("."));return sc&&SCI[sc]!=null?[SCI[sc]]:[]}
window.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-qip]");if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();
 const x=QB[+b.dataset.qip];if(x)qipGo(x.q.t,evScenes(byId(x.e)),x.q.s)},true);

/* ---------- Your trail (#tr11): the last few places visited in this tab, newest on the right ----------
   A crumb is {k,h,v,y, si?,ei?,ty?,id?,p?,qv?,w?}: k its key, h the address to route to, v the view, y the last scroll
   position there. Kept in sessionStorage (lf10-trail): this tab only, not saved work. Labels are numbers, thread names,
   people and tool names, never scene or event titles (First reading). */
const TR11={c:[],i:-1,open:false,t:0,raf:0,ys:0,sig:null,focus:null};
const TR11MAX=6,TR11VIEWS=["timeline","read","know","people","trace","arcs","prophecies","home","quotes","extract","quiz","plan","classroom","context","aos","resources","workshop","steps"],TR11QV=["bank","explode","flash","word","mine"];
function tr11Save(){try{sessionStorage.setItem("lf10-trail",JSON.stringify({c:TR11.c,i:TR11.i}))}catch(e){}}
/* a crumb's address must be the one its own fields give, so an edited crumb cannot say one place and open another */
function tr11H(c){if(c.v==="people")return c.h===(c.p?"#people-"+c.p:"#people");if(c.v==="quotes")return c.h==="#quotes";return c.h==="#"+c.k&&c.k.indexOf(c.v)===0||(c.v==="timeline"&&c.ei!=null&&c.h==="#e"+EV[c.ei].id&&c.k===c.h.slice(1))}
function tr11Load(){try{const o=JSON.parse(sessionStorage.getItem("lf10-trail")||"null");
  if(!o||typeof o!=="object"||!Array.isArray(o.c)||o.c.length>TR11MAX||!Number.isInteger(o.i)||o.i<-1||o.i>=o.c.length||(o.c.length&&o.i<0))return;
  const ix=(n,L)=>n==null||(Number.isInteger(n)&&n>=0&&n<L.length);
  const good=c=>c&&typeof c==="object"&&typeof c.k==="string"&&c.k.length&&c.k.length<=120&&typeof c.h==="string"&&c.h[0]==="#"&&c.h.length<=120&&TR11VIEWS.includes(c.v)&&typeof c.y==="number"&&isFinite(c.y)&&c.y>=0&&
   ix(c.si,PLAY)&&ix(c.ei,EV)&&(c.ty==null||(TR[c.ty]&&["character","theme","motif"].includes(c.ty)&&TR[c.ty].some(t=>t.id===c.id)))&&(c.p==null||c.p===""||Object.prototype.hasOwnProperty.call(PEOPLE,c.p))&&tr11H(c)&&
   (c.qv==null||TR11QV.includes(c.qv))&&(c.w==null||(typeof c.w==="string"&&c.w.length<=40));
  if(!o.c.every(good))return;TR11.c=o.c.map(c=>Object.assign({},c));TR11.i=o.i}catch(e){}}
/* where the pupil is now, or null on the title page and in Step by step (not recorded) */
function here11(){const v=S.view;
 if(v==="home"||v==="steps")return null;
 if(v==="read")return {k:"read-"+PLAY[R.si].id,h:"#read-"+PLAY[R.si].id,v,si:R.si};
 if(v==="timeline")return {k:"e"+EV[S.i].id,h:"#e"+EV[S.i].id,v,ei:S.i};
 if(v==="trace"){if(!S.trace)return {k:"trace",h:"#trace",v};const k="trace-"+S.trace.type+"-"+S.trace.id;return {k,h:"#"+k,v,ty:S.trace.type,id:S.trace.id}}
 if(v==="people")return {k:"people-"+(S.person||""),h:S.person?"#people-"+S.person:"#people",v,p:S.person||""};
 if(v==="quotes"){const w=QV.mode==="word"?String(QV.word||"").slice(0,40):undefined;return {k:"quotes:"+QV.mode+(QV.mode==="word"?":"+w:""),h:"#quotes",v,qv:QV.mode,w}}
 const hh=(location.hash||"").slice(1),k=hh.indexOf(v)===0&&hh.length<=110?hh:v;return {k,h:"#"+k,v}}
/* a step that continues the same stop: the next or previous scene, the next event, another tool on the same page */
function sameStop11(c,n){if(c.v!==n.v)return false;if(n.v==="read")return Math.abs(c.si-n.si)===1;if(n.v==="timeline")return Math.abs(c.ei-n.ei)===1;return !["trace","people"].includes(n.v)}
const tr11Fields=["si","ei","ty","id","p","qv","w"];
function tr11Put(c,n){tr11Fields.forEach(f=>{delete c[f]});Object.keys(n).forEach(f=>{if(n[f]!==undefined&&f!=="y")c[f]=n[f]})}
function tr11Sync(){const n=here11();if(!n){tr11Render();return}
 const c=TR11.c[TR11.i];if(c&&c.k===n.k){tr11Render();return}
 const j=TR11.c.findIndex(x=>x.k===n.k);
 if(j>=0){TR11.i=j;tr11Put(TR11.c[j],n)}   /* been here: the marker moves, nothing added or lost */
 else if(c&&sameStop11(c,n)){tr11Put(c,n);c.y=0}   /* same page, next scene or another tool: updated in place */
 else{const m={y:0};tr11Put(m,n);TR11.c.push(m);TR11.i=TR11.c.length-1;if(TR11.c.length>TR11MAX){TR11.c.shift();TR11.i--}}   /* a new place goes at the end */
 TR11.open=false;tr11Save();tr11Render()}
function tr11Soon(){if(TR11.raf)return;TR11.raf=requestAnimationFrame(()=>{TR11.raf=0;tr11Sync()})}
function tr11Lab(c){
 if(c.v==="read")return "Play "+(PLAY[c.si]?PLAY[c.si].id:"");
 if(c.v==="timeline")return "Timeline "+(EV[c.ei]?EV[c.ei].sc:"");
 if(c.v==="trace"){const t=c.ty&&TR[c.ty]&&TR[c.ty].find(x=>x.id===c.id);return t?t.name:"Trace"}
 if(c.v==="people"){const t=c.p&&TR.character.find(x=>x.id===c.p);return t?t.name:"People"}
 if(c.v==="quotes")return c.qv==="word"?"Word hunt: ‘"+(c.w||"")+"’":({bank:"Quotation bank",mine:"My quotations",flash:"Flashcards",explode:"Explode"})[c.qv]||"Quotes";
 if(c.v==="workshop"){const t=W8TOOLS.find(x=>"workshop-"+x[0]===c.k);return "Workshop"+(t?": "+t[1]:"")}
 const tab=document.querySelector('.tab[data-view="'+c.v+'"]');return tab?tab.textContent.trim():c.v}
const TR11MQ=matchMedia("(max-width:640px)");
function tr11Nav(){let n=$("#tr11");if(!n){const w=$("#sw-warn");if(!w)return null;n=document.createElement("nav");n.className="tr11";n.id="tr11";n.setAttribute("aria-label","Your trail");n.hidden=true;w.after(n)}return n}
function tr11Render(){const nav=tr11Nav();if(!nav)return;
 const vis=TR11.c.map((c,i)=>i).filter(i=>{const c=TR11.c[i],t=$("#tab-"+c.v);if(i===TR11.i)return true;if(t&&t.hidden)return false;   /* First reading: no crumb for a scene or event beyond the reach, even one visited before it was turned on */
  return !(c.si!=null&&!frSiOk(c.si))&&!(c.ei!=null&&EV[c.ei]&&!frEvOk(EV[c.ei]))}),off=S.view==="home"||S.view==="steps"||vis.length<2;
 let h="";
 if(!off){let show=vis,more=0;const p=vis.indexOf(TR11.i);
  if(TR11MQ.matches&&!TR11.open&&vis.length>3&&p>=vis.length-3){more=vis.length-3;show=vis.slice(-3)}
  h='<span class="tr11-h mono" aria-hidden="true">Your trail</span><ol>'+(more?'<li><button type="button" class="tr11-b tr11-more" data-tr11-more aria-label="Show '+more+' earlier place'+(more===1?"":"s")+'">+'+more+' earlier</button></li>':"")+
   show.map(i=>{const l=esc(tr11Lab(TR11.c[i]));return '<li>'+(i===TR11.i?'<span class="tr11-b" aria-current="location" tabindex="-1" title="'+l+'">'+l+'</span>':'<button type="button" class="tr11-b" data-tr11="'+i+'" title="'+l+'">'+l+'</button>')+'</li>'}).join("")+
   '</ol><button type="button" class="small-btn tr11-x" data-tr11-x aria-label="Clear your trail">Clear</button>'}
 const sig=(off?"0":"1")+h;
 if(sig!==TR11.sig){TR11.sig=sig;nav.hidden=off;nav.innerHTML=h}
 /* after going back to a crumb: once it is the current one, focus it and say where */
 if(TR11.focus!=null){const c=TR11.c[TR11.i];if(c&&c.k===TR11.focus){TR11.focus=null;const s=nav.querySelector('[aria-current="location"]');if(s&&!off)try{s.focus({preventScroll:true})}catch(e){}announce("Back to "+tr11Lab(c))}}}
function tr11Go(i){const c=TR11.c[i];if(!c)return;
 if(c.v==="quotes"){QV.mode=c.qv||"bank";if(c.qv==="word"&&c.w)QV.word=c.w}
 TR11.focus=c.k;back9go({h:c.h,y:c.y});tr11Soon()}
window.addEventListener("click",ev=>{const t=ev.target.closest&&ev.target.closest("[data-tr11],[data-tr11-x],[data-tr11-more]");if(!t||!t.closest("#tr11"))return;ev.stopImmediatePropagation();ev.preventDefault();
 if(t.hasAttribute("data-tr11-x")){TR11.c=[];TR11.i=-1;TR11.open=false;TR11.focus=null;tr11Sync();tr11Save();announce("Trail cleared");const m=$("#main");if(m)try{m.focus({preventScroll:true})}catch(e){}return}
 if(t.hasAttribute("data-tr11-more")){TR11.open=true;tr11Render();const b=$("#tr11 [data-tr11],#tr11 [aria-current]");if(b)try{b.focus({preventScroll:true})}catch(e){}return}
 tr11Go(+t.dataset.tr11)},true);
/* the scroll position of the place the pupil is on (navigation code runs before the next frame's scroll event, so a page left behind keeps its own) */
window.addEventListener("scroll",()=>{if(TR11.ys)return;TR11.ys=requestAnimationFrame(()=>{TR11.ys=0;const n=here11();if(!n)return;const c=TR11.c.find(x=>x.k===n.k);if(!c)return;const y=Math.max(0,Math.round(scrollY));if(c.y===y)return;
  /* phones: the header is not sticky, so a pupil scrolls back up to reach the Menu before leaving; keep the reading place, not the header */
  if(TR11MQ.matches&&c.y>0){const b=$("#s9-mb");if(b&&y<b.getBoundingClientRect().bottom+scrollY)return}c.y=y;clearTimeout(TR11.t);TR11.t=setTimeout(tr11Save,500)})},{passive:true});
try{TR11MQ.addEventListener("change",()=>{TR11.open=false;tr11Render()})}catch(e){}
{const _sv11=setView;setView=function(){const r=_sv11.apply(this,arguments);tr11Soon();return r}}
{const m=$("#main");if(m&&typeof MutationObserver==="function")new MutationObserver(ms=>{const n=$("#tr11");if(n&&ms.every(x=>n.contains(x.target)))return;tr11Soon()}).observe(m,{childList:true,subtree:true})}
HOWTO.push(["Retrace your steps.","The row at the top of each page, <em>Your trail</em>, lists the pages you have just visited. Tap one to go back to it, at the same place on the page. <em>Clear</em> starts a new trail. It lasts until you close the tab."]);
{const g=HT5.find(x=>x[0]==="Start here");if(g){const k=g[1].indexOf("Find anything");g[1].splice(k<0?g[1].length:k+1,0,"Retrace your steps")}}
tr11Load();tr11Nav();
