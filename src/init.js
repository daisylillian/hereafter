/* ================= INIT ================= */
$("#logo").innerHTML=G("crown");
buildThread();
try{new ResizeObserver(()=>{const w=$("#thread").clientWidth;if(w&&w!==lastThreadW)requestAnimationFrame(()=>updateThread(false))}).observe($("#thread"))}catch(e){window.addEventListener("resize",()=>updateThread(false))}
setDepth(+(lsGet("lf-depth")||1)||1);
if(lsGet("lf-clear")==="1"){document.documentElement.dataset.read="clear";$("#t-clear").setAttribute("aria-pressed","true")}
syncNight();
lateNight();
syncWitch(lsGet("lf-witch-on")==="1");
applySize(lsGet("lf-size")||"m");
applyCalm(lsGet("lf-calm")==="1");
applyCandle(lsGet("lf-candle")==="1");
applyOverlay(lsGet("lf-ov")||"off",lsGet("lf-ov-a")||45);
applySpacing(lsGet("lf-spacing")||"normal");
applyContrast(lsGet("lf-contrast")==="1");
applyBig(lsGet("lf-big")==="1");
{const M=getMyX();if(M.length)lsSet("lf-myx",JSON.stringify(M));M.forEach(m=>{try{if(SCI[m[0]]!=null)makeExtract(m[0],m[1],m[2],false)}catch(e){}})}
{const r=lsGet("lf-read");if(r&&SCI[r]!=null)R.si=SCI[r];const g=lsGet("lf-rgl");if(["tap","margin","off"].includes(g))R.gloss=g;R.colour=lsGet("lf-rcol")==="1"}
applyYear(YR.get(),false);
applyRuler(lsGet("lf-ruler")==="1");
function routeHash(){
 let h=(location.hash||"").slice(1);let m;
 if(kqHash(h))return;
 if(h==="three"&&typeof thOpen==="function"){thOpen();return}
 if((m=h.match(/^workshop(?:-(build|models|fix|words|poster|mark|essay|claim))?$/))){if(m[1]){W8.tool=(w8y9()&&W8Y9.includes(m[1]))?"fix":m[1];lsSet("lf8-tool",W8.tool)}setView("workshop",true);return}
 if((m=h.match(/^steps(?:-(story|quotes|extract|write|exam|teachers))?(?:-([a-z]+))?$/))){S7.page=m[1]||"start";S7.sub=m[2]||null;if(S7.page==="quotes"&&S7.sub&&!s7qById(S7.sub))S7.sub=null;if(S7.page==="extract"&&S7.sub){if(S7X.some(x=>x.id===S7.sub)){S7.x=S7.sub;S7.pass=1;S7.xp={picked:[],checked:false}}else S7.sub=null}if(S7.page!=="quotes"&&S7.page!=="extract")S7.sub=null;
  lsSet("lf7-on","1");lsSet("lf7-last",S7.page+(S7.sub?"-"+S7.sub:""));setView("steps",true);setHash(false);window.scrollTo({top:0});return}
 if(!h&&lsGet("lf7-on")==="1"){const l=(lsGet("lf7-last")||"start").split("-");S7.page=S7P.includes(l[0])?l[0]:"start";S7.sub=l[1]||null;setView("steps",true);return}
 if((m=h.match(/^resources(?:-([a-z0-9-]+))?$/))){if(m[1])RS6ST.jump=m[1];setView("resources",true);scrollThread();return}
 if((m=h.match(/^context-([a-z]+)$/))){if(CX4SUBS.some(s=>s[0]===m[1])&&m[1]!=="explore"){CX4.sub=m[1];setView("context",true);return}if(cx4C(m[1])){CX4.sub="explore";CX4.cur=m[1];setView("context",true);return}}
 if(YR.get()===9&&(h==="extract"||h==="plan"))h="know";
 if((m=h.match(/^e(\d+)$/))&&byId(+m[1])){S.i=idx(+m[1]);setView("timeline",true)}
 else if((m=h.match(/^people-([a-z]+)$/))&&PEOPLE[m[1]]){S.person=S.mapSel=m[1];setView("people",true)}
 else if((m=h.match(/^trace-(character|theme|motif)-([a-z]+)$/))&&TR[m[1]].some(t=>t.id===m[2])){S.trace={type:m[1],id:m[2]};setView("trace",true)}
 else if((m=h.match(/^read-(\d\.\d)$/))&&SCI[m[1]]!=null){R.si=SCI[m[1]];lsSet("lf-read",m[1]);setView("read",true)}
 else{const last=+lsGet("lf-last");S.i=byId(last)?idx(last):0;
  if(["arcs","prophecies","trace","quotes","quiz","plan","home","people","extract","classroom","read","know","context","aos","resources"].includes(h))setView(h,true);else setView("home",true)}
 requestAnimationFrame(scrollThread);
}
routeHash();
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)delete document.documentElement.dataset.clfs});
/* Back fires popstate then hashchange: route once */
let popH=null;window.addEventListener("popstate",()=>{popH=location.hash;routeHash()});
window.addEventListener("hashchange",()=>{if(popH===location.hash){popH=null;return}popH=null;const h=(location.hash||"").slice(1);const cur=S.view==="timeline"?"e"+EV[S.i].id:S.view==="trace"&&S.trace?"trace-"+S.trace.type+"-"+S.trace.id:S.view==="people"?"people-"+S.person:S.view==="read"?"read-"+PLAY[R.si].id:S.view;if(h&&h!==cur)routeHash()});
/* every hidden prop gets an invisible tap target of at least ~40px on screen, however small it is drawn */
function padProps(svg){const k=svg.getBoundingClientRect().width/VW;if(!k)return;svg.querySelectorAll(".vg-prop").forEach(g=>{const o=g.querySelector(":scope>.hit");if(o)o.remove();const b=g.getBBox();if(!b.width&&!b.height)return;const m=40/k,w=Math.max(b.width+6,m),h=Math.max(b.height+6,m),r=document.createElementNS("http://www.w3.org/2000/svg","rect");
 r.setAttribute("class","hit");r.setAttribute("x",(b.x+b.width/2-w/2).toFixed(1));r.setAttribute("y",(b.y+b.height/2-h/2).toFixed(1));r.setAttribute("width",w.toFixed(1));r.setAttribute("height",h.toFixed(1));g.insertBefore(r,g.firstChild)})}
const propRO=typeof ResizeObserver==="function"?new ResizeObserver(es=>es.forEach(e=>padProps(e.target))):null;
/* a picture scrolled out of view pauses its animations */
const vigIO=typeof IntersectionObserver==="function"?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("vig-off",!e.isIntersecting))):null;
function watchVig(n){if(propRO)(n.matches(".vig-svg")?[n]:[...n.querySelectorAll(".vig-svg")]).forEach(v=>propRO.observe(v));if(vigIO)(n.matches(".vig")?[n]:[...n.querySelectorAll(".vig")]).forEach(v=>vigIO.observe(v))}
if(propRO||vigIO){watchVig(document.body);
 new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)watchVig(n)}).observe(document.body,{childList:true,subtree:true})}

})();
