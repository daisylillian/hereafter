/* ================= STAGE 10 · ACT FOR WHAT YOU SELECT (play reader) ================= */
/* Select words in the play text (drag, double-click, long-press) and #rd-pick offers what applies: gloss, copy with
   reference, save to my quotations, find the word across the play. The words are taken from the text as it stands in PLAY
   (checked against the rows' text), so a saved or copied quotation is always exact. The whole-line bar (#rd-bar, R.sel) is unchanged. */
const RDP={snap:null,key:"",gone:"",down:0,t:0,raf:0};
function rdpEl(make){let e=$("#rd-pick");if(!e&&make){e=document.createElement("div");e.id="rd-pick";e.className="rdpick";e.setAttribute("role","toolbar");e.hidden=true;
  e.addEventListener("mousedown",ev=>ev.preventDefault());e.addEventListener("pointerdown",ev=>ev.preventDefault());
  e.addEventListener("focusin",ev=>{const b=ev.target.closest&&ev.target.closest("button");if(b)e.querySelectorAll("button").forEach(x=>{x.tabIndex=x===b?0:-1})});
  document.body.appendChild(e)}return e}
const rdpNF=x=>fold(x).replace(/\s*\/\s*/g," / ").replace(/\s+/g," ").trim();
const rdpTitle=x=>x.toLowerCase().replace(/(^|[\s-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
/* a copy of the range moved out to whole words (letters and apostrophes), so a drag from inside one word to inside another never gives part-words */
function rdpWiden(r){const g=r.cloneRange(),wc=/[\p{L}'’]/u;
 let n=g.startContainer,o=g.startOffset;if(n.nodeType===3){while(o>0&&wc.test(n.data[o-1]))o--;g.setStart(n,o)}
 n=g.endContainer;o=g.endOffset;if(n.nodeType===3){while(o<n.data.length&&wc.test(n.data[o]))o++;g.setEnd(n,o)}
 return g}
/* what is selected now, or null: only inside the scene text, 2+ characters, at most six lines */
function rdpSnap(){
 if(S.view!=="read")return null;
 const sel=window.getSelection(),box=$("#rd-text");
 if(!sel||!box||sel.rangeCount===0||sel.isCollapsed||!box.contains(sel.anchorNode)||!box.contains(sel.focusNode))return null;
 const rg=rdpWiden(sel.getRangeAt(0)),s=PLAY[R.si],parts=[];
 for(const e of box.querySelectorAll(".rl")){
  if(!rg.intersectsNode(e))continue;
  if(e.classList.contains("cue-hide"))return null;
  const rt=e.querySelector(".rt");if(!rt)continue;
  const r2=document.createRange();r2.selectNodeContents(rt);
  if(rg.compareBoundaryPoints(Range.START_TO_START,r2)>0)r2.setStart(rg.startContainer,rg.startOffset);
  if(rg.compareBoundaryPoints(Range.END_TO_END,r2)<0)r2.setEnd(rg.endContainer,rg.endOffset);
  const d=document.createElement("div");d.appendChild(r2.cloneContents());
  d.querySelectorAll(".rn,rt").forEach(x=>x.remove());d.querySelectorAll("br").forEach(b=>b.replaceWith(" / "));
  const t=d.textContent.replace(/\s*\[[^\]]*\]\s*/g," ").replace(/\s+/g," ").replace(/^( \/ )+|( \/ )+$/g,"").trim();
  if(!t)continue;parts.push({ri:+e.dataset.r,t});if(parts.length>6)return null}
 if(!parts.length)return null;
 let text=parts.map(p=>p.t).join(" / ");
 const src=parts.map(p=>{const r=s.r[p.ri];return r?rdpNF(r[1].replace(/\s*\[[^\]]*\]\s*/g," ")):""}).join(" / ");
 if(!src.includes(rdpNF(text)))text=parts.map(p=>plain(s.r[p.ri][1])).join(" / ");
 if(text.length<2)return null;
 const first=parts[0].ri,last=parts[parts.length-1].ri;let sp="";const sps=new Set();
 for(let i=0;i<=last;i++){const r=s.r[i];if(r[0]==="s")sp=r[1].replace(/\s*[\[(].*$/,"");if(i>=first&&(r[0]==="v"||r[0]==="p"))sps.add(sp)}
 const gw=[],seen=new Set();
 if(R.gloss!=="off")box.querySelectorAll(".gw").forEach(b=>{if(gw.length<2&&rg.intersectsNode(b)&&!(b.closest(".rl")||b).classList.contains("cue-hide")&&!seen.has(b.dataset.gw)){seen.add(b.dataset.gw);gw.push({gi:b.dataset.gw,w:b.textContent.trim()})}});
 const w=text.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g,"");
 const find=parts.length===1&&!/\s/.test(text)&&w.length>=3&&/^[A-Za-z]+(?:['’-][A-Za-z]+)*$/.test(w)?w:"";
 return {text,first,last,n:parts.length,sps:[...sps],spt:[...sps].map(rdpTitle).join(", "),sc:s.id,a:ACTS[s.a-1].n,sn:s.s,gw,find,key:s.id+"|"+first+"|"+last+"|"+text,range:rg.cloneRange()}}
function rdpHTML(sn){
 const b=(k,t,x)=>'<button type="button" class="small-btn" data-rdp="'+k+'"'+(x||"")+' tabindex="-1">'+t+'</button>';
 let h="";sn.gw.forEach(g=>{h+=b("gloss","Gloss: ‘"+esc(g.w)+"’",' data-rdp-gi="'+esc(g.gi)+'"')});
 h+=b("copy","Copy with reference")+b("save","Save to my quotations");
 if(sn.find)h+=b("find","Find ‘"+esc(sn.find)+"’ across the play");
 return h}
function rdpCheck(kb){
 const sn=rdpSnap(),e=rdpEl(false);
 if(!sn){RDP.gone="";if(e&&!e.hidden)rdpHide();RDP.snap=null;RDP.key="";return}
 if(RDP.down&&performance.now()-RDP.down<15000)return;
 if(sn.key===RDP.gone)return;
 const el=rdpEl(true),changed=sn.key!==RDP.key||el.hidden;
 RDP.snap=sn;RDP.key=sn.key;
 if(changed){el.innerHTML=rdpHTML(sn);const b=el.querySelector("button");if(b)b.tabIndex=0;el.setAttribute("aria-label","Selected words, Act "+sn.a+" Scene "+sn.sn)}
 el.hidden=false;el.style.width="";
 if(rdpPlace()&&changed&&kb)announce("Options for the selected words: press Tab")}
function rdpHide(){const e=$("#rd-pick");if(!e||e.hidden)return;if(e.contains(document.activeElement))rdpBack();e.hidden=true;e.style.visibility=""}
/* focus back to the line where the selection starts, selection kept */
function rdpBack(){const sn=RDP.snap,row=sn&&document.querySelector('#rd-text .rl[data-r="'+sn.first+'"]');if(!row)return;
 try{row.focus({preventScroll:true})}catch(x){}
 const g=getSelection();if(sn.range&&(!g.rangeCount||g.isCollapsed)){try{g.removeAllRanges();g.addRange(sn.range)}catch(x){}}}
/* above the selection with a mouse, below it on a touch screen (the system menu sits above); always clear of the toolbar and the place marker */
function rdpPlace(){const e=$("#rd-pick");if(!e||e.hidden)return false;
 const sel=getSelection();if(!sel||!sel.rangeCount||sel.isCollapsed){rdpHide();return false}
 const rects=[...sel.getRangeAt(0).getClientRects()].filter(r=>r.width>0&&r.height>0);
 if(!rects.length){rdpHide();return false}
 const first=rects[0],last=rects[rects.length-1],bar=$(".bar"),rb=$("#rd-bar"),vw=window.innerWidth,vh=window.innerHeight;
 const minTop=(bar?Math.max(0,bar.getBoundingClientRect().bottom):0)+30+8;
 const lim=vh-12-(document.documentElement.classList.contains("has-sel")&&rb&&!rb.hidden?rb.offsetHeight:0);
 if(last.bottom<minTop-8||first.top>lim){e.style.visibility="hidden";return false}
 e.style.visibility="";e.style.width="";e.style.left="0px";e.style.top="0px";
 const w=e.offsetWidth,h=e.offsetHeight,coarse=matchMedia("(pointer:coarse)").matches;
 const above=first.top-h-8,below=last.bottom+(coarse?28:8),fa=above>=minTop,fb=below+h<=lim;
 const y=coarse?(fb?below:fa?above:minTop):(fa?above:fb?below:minTop);
 e.style.width=w+"px";e.style.left=(Math.max(12,Math.min(first.left,vw-w-12))+window.scrollX)+"px";e.style.top=(y+window.scrollY)+"px";return true}
function rdpAct(b){const sn=RDP.snap;if(!sn)return;const k=b.dataset.rdp;
 if(k==="gloss"){const w=document.querySelector('#rd-text .gw[data-gw="'+b.dataset.rdpGi+'"]');if(w)showGloss(w);return}
 if(k==="copy"){copyText(refCopy(sn.text,sn.spt,sn.sc),b);return}
 if(k==="save"){const M=getMine();if(!M.some(m=>m.t===sn.text&&m.sc===sn.sc)){M.unshift({t:sn.text,sp:sn.sps.join(", "),ref:sn.sc,sc:sn.sc});setMine(M)}
  b.textContent="Saved";setTimeout(()=>{if(b.isConnected)b.textContent="Save to my quotations"},1400);return}
 if(k==="find"){const w=sn.find.toLowerCase();try{getSelection().removeAllRanges()}catch(x){}rdpHide();RDP.snap=null;RDP.key="";
  QV.mode="word";QV.word=w;QV.scope="play";window.scrollTo({top:0});S.view==="quotes"?renderQuotes():setView("quotes")}}
/* events: window capture, so these run before the reader's own key and click handlers */
window.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("#rd-pick [data-rdp]");if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();rdpAct(b)},true);
window.addEventListener("keydown",ev=>{const e=$("#rd-pick");if(!e||e.hidden||e.style.visibility==="hidden")return;
 const a=document.activeElement,inPick=e.contains(a),inText=!!(a&&a.closest&&a.closest("#rd-text")),btns=[...e.querySelectorAll("button")];
 if(ev.key==="Escape"){if(inPick||inText){RDP.gone=RDP.key;rdpHide()}return}
 if(ev.key==="Tab"&&!ev.ctrlKey&&!ev.altKey&&!ev.metaKey){
  if(inText&&!ev.shiftKey&&btns.length){ev.preventDefault();ev.stopImmediatePropagation();const f=btns.find(x=>x.tabIndex===0)||btns[0];f.focus({preventScroll:true});return}
  if(inPick){ev.preventDefault();ev.stopImmediatePropagation();rdpBack()}
  return}
 if(inPick&&!ev.ctrlKey&&!ev.altKey&&!ev.metaKey&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(ev.key)){
  ev.preventDefault();ev.stopImmediatePropagation();let i=btns.indexOf(a);
  if(ev.key==="Home")i=0;else if(ev.key==="End")i=btns.length-1;else i=(i+(ev.key==="ArrowLeft"||ev.key==="ArrowUp"?-1:1)+btns.length)%btns.length;
  btns[i].focus({preventScroll:true})}},true);
document.addEventListener("selectionchange",()=>{clearTimeout(RDP.t);RDP.t=setTimeout(()=>rdpCheck(false),200)});
document.addEventListener("pointerdown",ev=>{if(ev.target.closest&&ev.target.closest("#rd-text"))RDP.down=performance.now()},true);
["pointerup","pointercancel"].forEach(n=>document.addEventListener(n,()=>{if(!RDP.down)return;RDP.down=0;clearTimeout(RDP.t);rdpCheck(false)},true));
document.addEventListener("keyup",ev=>{if(ev.shiftKey||ev.key==="Shift"){clearTimeout(RDP.t);rdpCheck(true)}},true);
{const q=()=>{if(RDP.raf)return;RDP.raf=requestAnimationFrame(()=>{RDP.raf=0;const e=$("#rd-pick");if(e&&!e.hidden)rdpPlace()})};
 window.addEventListener("scroll",q,{passive:true});window.addEventListener("resize",q)}
{const _rr=renderRead;renderRead=function(){rdpHide();RDP.snap=null;RDP.key="";RDP.gone="";return _rr.apply(this,arguments)}}
{const _sv=setView;setView=function(v){if(v!=="read"){rdpHide();RDP.snap=null;RDP.key=""}return _sv.apply(this,arguments)}}
