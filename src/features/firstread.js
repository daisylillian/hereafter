/* ================= FIRST READING (spoiler-safe mode) ================= */
/* Keys: lf9-first ("1" on, "0" off; not written at start-up) and lf9-reach (the furthest scene reached, e.g. "2.2").
   The core builders call these helpers where they would otherwise show a later scene, so nothing is drawn and then removed.
   Helpers are function declarations (hoisted) and the state sits behind fr9S(), never a top-level const or let:
   core render code calls them, and a const would throw if anything rendered before this file ran.
   Nothing here is stored except the two keys. A "Show it anyway" lasts for this visit only (fr9S().show). */
function fr9S(){return fr9S.s||(fr9S.s={show:{},all:{},keep:{}})}
function frOn(){return lsGet("lf9-first")==="1"}
/* the furthest scene reached, as an index into PLAY: lf9-reach, else the last scene opened (lf-read), else 1.1 */
function frAt(){let i=SCI[lsGet("lf9-reach")];if(i==null)i=SCI[lsGet("lf-read")];return i==null?0:i}
/* First reading is on and part of the play is still unread: the covers over whole-play pages apply only then */
function frMore(){return frOn()&&frAt()<PLAY.length-1}
function frSiOk(si){return !frOn()||si<=frAt()}
/* an event counts as reached only when the last scene it covers is reached (as limSc does) */
function frEvOk(e){if(!frOn())return true;const i=SCI[e.sc.split("–").pop()];return i==null||i<=frAt()}
function frIdOk(id){return frEvOk(byId(id))}
function frActDone(a){if(!frOn())return true;let last=-1;PLAY.forEach((s,i)=>{if(s.a===a)last=i});return last<=frAt()}
function frActStarted(a){return PLAY.findIndex(s=>s.a===a)<=frAt()}
/* what an act's name shows: the name once the act is finished, never before */
function frActLab(a){return frActDone(a.n)?a.name:frActStarted(a.n)?"In progress":"Not read yet"}
/* the cast list for the title page: an entry tied to a scene (4th field) shows its safe line (5th) until that scene is read; null drops it */
function frPersonae(){return PERSONAE.map(g=>[g[0],g[1].map(p=>{if(p[3]&&SCI[p[3]]!=null&&!frSiOk(SCI[p[3]])){return p[4]==null?null:[p[0],p[1],p[4]]}return [p[0],p[1],p[2]]}).filter(Boolean)]).filter(g=>g[1].length)}
/* a context card is safe to read when every moment it cites is read */
function frCtxOk(c){return c.ev.every(frIdOk)}
function frEvTitle(e){return frEvOk(e)?e.title:"Not read yet"}
function frTrace(t){return Object.assign({},t,{steps:t.steps.filter(s=>frIdOk(s.e)),hid:t.steps.filter(s=>!frIdOk(s.e)).length})}
/* a scene number cited in a label, such as "(1.3, 4.1)": the furthest one, as an index, or -1 */
function frCited(label){let m=/Takes the crown/.test(label)?PLAY.length-1:-1;(String(label).match(/\b[1-5]\.[1-9]\b/g)||[]).forEach(x=>{if(SCI[x]!=null&&SCI[x]>m)m=SCI[x]});return m}
function frSet(si){si=Math.max(0,Math.min(PLAY.length-1,si));lsSet("lf9-reach",PLAY[si].id);fr9S().all={}}
/* opening the scene straight after the last one reached moves the reach on; a bigger jump does not (frJumpBar asks) */
function frRead(si){if(frRead.last===si)return;frRead.last=si;if(frOn()&&si===frAt()+1)frSet(si)}
function frReadOn(){const n=frAt()+1;return n<PLAY.length?'<button type="button" class="btn red" data-sgo="readsc:'+PLAY[n].id+'">Read on: '+PLAY[n].id+'</button>':""}
/* text and a Show it anyway button over content that is in the page but hidden (hidden, never blurred: blurred text still reaches screen readers) */
function frCover(html,label,key,extra,attr){if(fr9S().show[key])return html;
 return '<div class="fr9-cv"'+(attr?" "+attr:"")+'><div class="fr9-top"><p>'+esc(label)+'</p><div class="fr9-btns">'+(extra||"")+'<button type="button" class="btn" data-fr9show="'+esc(key)+'">Show it anyway</button></div></div><div class="fr9-in" hidden>'+html+'</div></div>'}
/* the bar in the Play when a scene is opened beyond the next one: one stray tap must not unlock the play */
function frJumpBar(si){if(!frOn()||si<=frAt()||fr9S().keep[si])return"";const at=PLAY[frAt()].id,to=PLAY[si].id;
 return '<div class="fr9-jump" role="group" aria-label="You have jumped ahead"><p>You have jumped ahead to '+to+'. You had read up to '+at+'.</p><div class="q-actions"><button type="button" class="btn red" data-fr9count="'+si+'">Count '+to+' as read</button><button type="button" class="btn" data-fr9keep="'+si+'">Keep '+at+'</button></div></div>'}
/* the thread's scene nodes and act names, kept neutral for what is not reached (the thread is built once, so it is updated in place) */
function frThread(){const th=document.getElementById("thread");if(!th)return;
 th.querySelectorAll(".node").forEach(n=>{const e=EV[+n.dataset.i];if(!e)return;const t=frEvTitle(e);n.setAttribute("aria-label","Moment "+(+n.dataset.i+1)+" of "+EV.length+" ("+e.sc+"): "+(t==="Not read yet"?"not read yet":t));const tip=n.querySelector(".tip");if(tip)tip.textContent=t});
 th.querySelectorAll(".act-lab").forEach(l=>{const a=ACTS[+l.dataset.act-1];if(!a)return;const b=l.querySelector("b");if(b)b.nextSibling&&(b.nextSibling.nodeValue=frActDone(a.n)?a.name:"")})}
/* search: which scene does a result belong to? null when it is not tied to one */
function frItemOk(it){if(!frOn())return true;const a=String(it.a||""),p=a.split(":");let si=null;
 if(it.L)si=it.L.si;else if(p[0]==="read")si=+p[1];else if(p[0]==="go"){const e=EV[+p[1]];return !e||frEvOk(e)}
 else if(p[0]==="extract"){const x=EXTRACTS.find(x=>x.id===+p[1]);si=x&&SCI[x.sc]!=null?SCI[x.sc]:null}
 else if(p[0]==="explode"){const i=SCI[String(xSc(p[1])).split("–").pop()];return i==null||i<=frAt()}
 return si==null||si<=frAt()}
/* a giveaway tag (a scene id) is safe once that scene is reached; no tag, or a tag that is not a scene, is always safe */
function frTagOk(sc){return !sc||SCI[sc]==null||frSiOk(SCI[sc])}
/* Ask the weïrd sisters (PRO5 entries: [rhyme, destination, "g"?, giveaway scene?]): safe when the rhyme gives nothing away
   and the destination is reached. Pages that look across the whole play count only once the play is read. */
function frSisOk(p){if(!frOn())return true;if(!frTagOk(p[3]))return false;
 const d=String(p[1]),k=d.split(":")[0],v=d.slice(k.length+1);
 if(k==="go"){const e=EV[+v];return !e||frEvOk(e)}
 if(k==="readsc")return frTagOk(v);
 if(k==="explode")return frItemOk({a:d});
 if(k==="ctx"){const c=CTX.find(c=>c.id===v);return !c||frCtxOk(c)}
 if(k==="trace"||k==="person"||k==="tour"||k==="rand"||/^view:(arcs|prophecies|know|extract)$/.test(d))return !frMore();
 return true}
/* Which character art thou: an option [text, key, giveaway scene?, safe text?] and a result (CQRES: 8th field the giveaway scene, 9th the safe fields by index) */
function frCqOpt(o){return o[2]&&o[3]&&!frTagOk(o[2])?o[3]:o[0]}
function frCqRes(R){return R[7]&&R[8]&&!frTagOk(R[7])?R.map((x,i)=>R[8][i]!=null?R[8][i]:x):R}
/* the Porter's list: a riddle tagged with a scene (4th field), and a found secret's name, are not shown until that scene is reached (pass found to let a found secret through) */
function frEggOk(e,found){return found||frTagOk(e[3])}
/* the Organiser's own Test me and Test soon open its cover first (for this visit), so they never draw into hidden content */
function frKnowOpen(){if(!frMore()||fr9S().show.know)return;fr9S().show.know=1;if(document.querySelector("#know-body .fr9-cv"))renderKnow()}
/* the panel: the toggle, and "I have read up to" while it is on */
function fr9Sync(){const b=document.querySelector("[data-fr9=toggle]"),w=document.getElementById("fr9-atw"),s=document.getElementById("fr9-at");if(!b||!w||!s)return;
 const on=frOn();b.setAttribute("aria-pressed",on?"true":"false");w.hidden=!on;
 if(!s.options.length)s.innerHTML=PLAY.map(p=>'<option value="'+p.id+'">Act '+p.a+', Scene '+p.s+'</option>').join("");
 s.value=PLAY[frAt()].id}
function frRefresh(){fr9S().all={};renderAll(false);fr9Sync();try{menuCur9()}catch(e){}requestAnimationFrame(fitDisp)}
function fr9Set(on){if(on===frOn())return;fr9S.s=null;if(on){lsSet("lf9-first","1");lsSet("lf9-reach",PLAY[frAt()].id)}else lsSet("lf9-first","0");frRefresh()}
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;let b;
 if((b=t.closest("[data-fr9show]"))){const cv=b.closest(".fr9-cv"),c=cv&&cv.querySelector(":scope > .fr9-in");if(!c)return;
  fr9S().show[b.dataset.fr9show]=1;cv.querySelector(":scope > .fr9-top").hidden=true;c.hidden=false;
  const f=c.querySelector("#leaf-title,#pp-name,h2,h3,h4")||c;if(!f.hasAttribute("tabindex"))f.setAttribute("tabindex","-1");try{f.focus()}catch(e){}return}
 if((b=t.closest("[data-fr9count]"))){frSet(+b.dataset.fr9count);renderAll(false);fr9Sync();const h=$("#rd-title");if(h)try{h.focus({preventScroll:true})}catch(e){}return}
 if((b=t.closest("[data-fr9keep]"))){fr9S().keep[+b.dataset.fr9keep]=1;renderAll(false);const h=$("#rd-title");if(h)try{h.focus({preventScroll:true})}catch(e){}return}
 if((b=t.closest("[data-fr9all]"))){const k=b.dataset.fr9all;fr9S().all[k]=1;if(k==="search")renderSearch();else if(k==="qb")renderQBResults();else renderAll(false);return}
 if(t.closest("[data-fr9=toggle]")){fr9Set(!frOn());return}
},true);
document.addEventListener("change",ev=>{if(ev.target.id!=="fr9-at")return;const si=SCI[ev.target.value];if(si==null)return;frSet(si);renderAll(false);fr9Sync()});
