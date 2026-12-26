/* ================= TEACH A SCENE, AND SHEETS TO PRINT (25 Dec 2026) =================
   Classroom, Teach a scene: one page of advice for each of sixteen scenes (TEACH), with three sheets made from what the guide already holds:
   the page itself, a scene at a glance for pupils (BEATS and the two lines), and a rehearsal script (PLAY, a beat at a time or whole). Nothing is saved. */
CL_MODES.unshift(["teach","Teach a scene"]);
const TS={sc:null,bt:"all"};
const tsIds=()=>Object.keys(TEACH).filter(scIn);
function teachHTML(){const ids=tsIds();if(!ids.length)return '<div class="qz-card board"><p class="disc-q">Nothing yet. Read a little further first.</p></div>';
 if(!ids.includes(TS.sc))TS.sc=ids.includes(CL.f.sc)?CL.f.sc:ids[ids.length-1];const id=TS.sc,T=TEACH[id],s=PLAY[SCI[id]],B=BEATS[id]||[],i=ids.indexOf(id);
 const go=(a,t)=>'<button type="button" class="btn" data-ts="'+a+'">'+t+'</button>',L=[];
 L.push('<button type="button" class="btn red" data-g3read="'+id+'|">Open '+id+' in the Play tab</button>');if(KN12[id])L.push(go("kn","Who knows what?"));if(SG12.some(x=>x.sc===id))L.push(go("stage","Stage it"));L.push('<button type="button" class="btn" data-ts="lesson">Run it as a lesson</button>');
 return '<div class="qz-card board ts"><div class="dn-head"><div><p class="qz-kind">Teach a scene · for you, not for the board</p><h3 class="cl-title">'+id+'. '+esc(s.t)+'</h3></div><div class="q-actions"><label class="sr-only" for="ts-sc">Scene</label><select id="ts-sc">'+ids.map(k=>'<option value="'+k+'"'+(k===id?" selected":"")+'>'+k+' · '+esc(PLAY[SCI[k]].t)+'</option>').join("")+'</select></div></div>'+
 '<p class="ts-aim">'+esc(T.aim)+'</p><div class="ts-two"><div>'+
 '<h4>Lines to dwell on</h4><ul class="ts-d">'+T.d.map(d=>'<li><q>'+verse(d[0])+'</q><span>'+esc(d[1])+'</span></li>').join("")+'</ul>'+
 '<h4>What often goes wrong</h4><p class="ts-trip"><s>'+esc(T.trip[0])+'</s> '+esc(T.trip[1])+'</p><h4>Ten minutes on their feet, or in pairs</h4><p>'+esc(T.act)+'</p></div><div>'+
 '<h4>Worth disagreeing about</h4><p class="ts-talk">'+esc(T.talk)+'</p><h4>To make it easier to reach</h4><p>'+esc(T.help)+'</p><h4>To take it further</h4><p>'+esc(T.more)+'</p><h4>Then write</h4><p>'+esc(T.write)+'</p></div></div>'+
 '<div class="ts-go"><div class="q-actions">'+L.join("")+'</div></div>'+
 '<div class="ts-pr"><h4>Sheets to print</h4><div class="q-actions">'+go("page","This page")+go("glance","Scene at a glance, for pupils (two sides)")+go("script","Rehearsal script")+'<label class="sr-only" for="ts-bt">How much of the scene</label><select id="ts-bt"><option value="all">The whole scene</option>'+B.map((b,k)=>'<option value="'+k+'"'+(TS.bt===String(k)?" selected":"")+'>Beat '+(k+1)+': '+esc(b[1])+'</option>').join("")+'</select></div></div></div>'}
{const _rc=renderCL;renderCL=function(){if(CL.mode==="teach"){const m=$("#cl-main");if(m){m.innerHTML=teachHTML();return}}return _rc.apply(this,arguments)}}
/* ---- sheets: one block at the end of the page, seen only by the printer ---- */
function shPrint(html){const old=document.querySelector(".sheet");if(old)old.remove();const d=document.createElement("div"),r=document.documentElement;d.className="sheet";d.innerHTML=html;document.body.append(d);r.classList.add("print-sh");
 const done=()=>{r.classList.remove("print-sh");d.remove();window.removeEventListener("afterprint",done)};window.addEventListener("afterprint",done);setTimeout(()=>window.print(),80)}
const shHead=(id,k)=>'<header><p>The Tragedie of Macbeth</p><h1>'+id+'. '+esc(PLAY[SCI[id]].t)+'</h1><p>'+k+'</p></header>';
const shRule=n=>'<span class="sh-ln"></span>'.repeat(n);
function shPage(id){const T=TEACH[id];return shHead(id,"Teacher’s page")+'<p class="sh-aim">'+esc(T.aim)+'</p><h2>Lines to dwell on</h2>'+T.d.map(d=>'<p><q>'+verse(d[0])+'</q><br>'+esc(d[1])+'</p>').join("")+
 [["What often goes wrong","‘"+T.trip[0].replace(/\.$/,"")+".’ "+T.trip[1]],["Ten minutes on their feet, or in pairs",T.act],["Worth disagreeing about",T.talk],["To make it easier to reach",T.help],["To take it further",T.more],["Then write",T.write]].map(([h,t])=>'<h2>'+h+'</h2><p>'+esc(t)+'</p>').join("")}
function shGlance(id){const T=TEACH[id],B=BEATS[id]||[];return shHead(id,"Scene at a glance. Name: ______________________")+'<div class="sh-pic">'+vigSVG(id)+'</div><p class="sh-aim">'+esc(PLAY[SCI[id]].sum)+'</p>'+
 (B.length?'<h2>What happens</h2><p>Add what somebody <i>feels</i> at each step, and the word that tells you.</p><ol class="sh-b">'+B.map(b=>'<li><b>'+esc(b[1])+'.</b> '+esc(b[2])+shRule(1)+'</li>').join("")+'</ol>':"")+
 '<h2>Two lines to know</h2><div class="sh-two">'+T.d.map(d=>'<div><q>'+verse(d[0])+'</q><p>'+esc(d[1])+'</p>'+shRule(3)+'</div>').join("")+'</div><h2 class="sh-ov">Talk, then write</h2><p>'+esc(T.talk)+' I think … because …</p>'+shRule(5)+'<p>'+esc(T.write)+'</p>'+shRule(20)}
function shScript(id,k){const s=PLAY[SCI[id]],B=BEATS[id]||[],i=k==="all"?-1:+k,from=i<0?0:B[i][0],to=i<0||!B[i+1]?s.r.length:B[i+1][0];let h="",last="";
 if(i>0&&s.r[from][0]!=="s")for(let j=from;j>=0;j--)if(s.r[j][0]==="s"){h='<p class="s">'+esc(s.r[j][1])+'</p>';break}
 s.r.slice(from,to).forEach(r=>{h+=r[0]==="s"?'<p class="s">'+esc(r[1])+'</p>':r[0]==="d"?'<p class="d">['+esc(r[1])+']</p>':'<p class="'+r[0]+'">'+esc(r[1])+'</p>'});
 return shHead(id,"Rehearsal script"+(i<0?"":". Beat "+(i+1)+": "+esc(B[i][1])))+'<div class="sh-sc"><div class="sh-tx">'+h+'</div><div class="sh-mg"><p>Moves, pauses, looks: what the words ask for</p></div></div>'}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-ts]");if(!t)return;ev.stopImmediatePropagation();const a=t.dataset.ts,id=TS.sc;
 if(a==="page")shPrint(shPage(id));else if(a==="glance")shPrint(shGlance(id));else if(a==="script")shPrint(shScript(id,TS.bt));
 else if(a==="lesson"){CL.ls={sc:null,k:0};lessonBuild(id);CL.mode="lesson";renderClassroom()}
 else if(a==="stage"){SG12S.k=SG12.findIndex(x=>x.sc===id);SG12S.pick=null;ggPicked=true;QZ.mode="stage";setView("quiz")}
 else if(a==="kn"){readTo(id,0,null);setTimeout(()=>{const d=document.querySelector('details[data-tk12="kn-'+id+'"]');if(d){d.open=true;d.scrollIntoView({block:"start"})}},400)}},true);
document.addEventListener("change",ev=>{const t=ev.target;if(t.id==="ts-sc"){TS.sc=t.value;TS.bt="all";renderCL();const s=$("#ts-sc");if(s)s.focus({preventScroll:true})}else if(t.id==="ts-bt")TS.bt=t.value});
