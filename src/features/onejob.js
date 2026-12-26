/* ================= STEP BY STEP, ONE JOB AT A TIME (25 Dec 2026) =================
   Each step page shows one section, with the list of jobs above it and Back / Next below. "Check yourself" is always the last job.
   "Show the whole page" puts everything back. Changing Show (Must know, Useful, Stretch) changes the list. A link to a section opens its job.
   Nothing is saved: which job is open lasts for the visit. */
const OJ={all:false,at:{}};
const ojPage=()=>S7.page+(S7.sub?"-"+S7.sub:"");
function ojJobs(){const p=document.querySelector("#s7-body .s7page");if(!p||["start","teachers"].includes(S7.page)||p.dataset.page==="quotes-one")return null;
 const need={m:1,u:2,x:3},L=[...p.querySelectorAll(".s7body>.s7sec[data-t]")].filter(s=>S7.tier>=need[s.dataset.t]),c=p.querySelector("#s7-check");if(c)L.push(c);return L.length>1?L:null}
function ojMount(){const L=ojJobs(),p=document.querySelector("#s7-body .s7page");if(!p)return;p.classList.remove("oj-on","oj-later","oj-last");p.querySelectorAll(".oj-bar,.oj-foot").forEach(n=>n.remove());p.querySelectorAll(".oj-off").forEach(n=>n.classList.remove("oj-off"));if(!L)return;
 const cur=Math.min(OJ.at[ojPage()]||0,L.length-1);OJ.at[ojPage()]=cur;
 const nm=n=>n.id==="s7-check"?"Check yourself":n.querySelector("h2").textContent.trim();
 const bar=document.createElement("nav");bar.className="oj-bar";bar.setAttribute("aria-label","Jobs in this step");
 bar.innerHTML='<ol>'+L.map((n,i)=>'<li><button type="button" data-oj="'+i+'"'+(!OJ.all&&i===cur?' aria-current="step"':"")+'><span class="oj-n">'+(n.id==="s7-check"?"✓":i+1)+'</span><span class="oj-t">'+esc(nm(n))+'</span></button></li>').join("")+'</ol><button type="button" class="s7small" data-ojall aria-pressed="'+OJ.all+'">'+(OJ.all?"One job at a time":"Show the whole page")+'</button>';
 p.querySelector(".s7body").before(bar);
 if(OJ.all)return;p.classList.add("oj-on");p.classList.toggle("oj-later",cur>0);p.classList.toggle("oj-last",cur===L.length-1);
 p.querySelectorAll(".s7body>.s7sec[data-t],#s7-check").forEach(n=>n.classList.toggle("oj-off",n!==L[cur]));
 const f=document.createElement("nav");f.className="oj-foot";f.setAttribute("aria-label","Previous and next job");
 f.innerHTML=(cur?'<button type="button" class="btn" data-oj="'+(cur-1)+'">← Back</button>':"")+(cur<L.length-1?'<button type="button" class="btn red" data-oj="'+(cur+1)+'">Next job: '+esc(nm(L[cur+1]))+' →</button>':"")+'<span class="oj-c">Job '+(cur+1)+' of '+L.length+'</span>';
 L[cur].after(f)}
function ojGo(i,quiet){OJ.at[ojPage()]=i;ojMount();const p=document.querySelector("#s7-body .s7page"),b=p&&p.querySelector(".oj-bar"),L=ojJobs();if(!b||quiet)return;
 if(OJ.all){_ojScroll(L[i]);return}
 const h=L[i].querySelector("h2");_ojScroll(b);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
const _ojScroll=s7scrollTo;
/* anything that scrolls to a section opens its job first */
s7scrollTo=function(el){const L=el&&ojJobs();if(L&&!OJ.all){const i=L.findIndex(n=>n===el||n.contains(el));if(i>=0&&i!==OJ.at[ojPage()]){OJ.at[ojPage()]=i;ojMount()}}return _ojScroll(el)};
{const _r7=renderS7;renderS7=function(){const v=_r7.apply(this,arguments);ojMount();return v}}
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 const o=t.closest("[data-oj]");if(o){ojGo(+o.dataset.oj);return}
 if(t.closest("[data-ojall]")){OJ.all=!OJ.all;ojMount();const b=document.querySelector("[data-ojall]");if(b)b.focus({preventScroll:true})}});
