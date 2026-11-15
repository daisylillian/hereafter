/* ================= DOES THE PLAN HOLD TOGETHER? (Plan view) ================= */
/* Roadmap G09. Under the Plan grid (before Draft, revise, compare): the thesis is read live from #plan-thesis, and the pupil
   writes about three one-line claims (a common shape, not a rule: the number of paragraphs is the pupil's choice; AQA sets no
   paragraph count). "Read it as an argument" shows ONLY the thesis and the claims, no evidence, with questions to ask and a few
   quick checks that are labelled as rules of thumb. Move up / Move down buttons reorder (no drag); "Join with the next" combines
   two claims. Nothing is saved or marked: the claim boxes carry NO data-plan-note, so saved work never sees them. State lives in
   pt12S(), keyed by extract and focus, for this visit only. renderPlanOut is wrapped again (after revise.js).
   Own clicks: data-pt12 (+ data-pt12-i); boxes: data-pt12-in (+ index). */
const pt12Key=()=>P.e+"-"+P.f;
function pt12S(){const all=pt12S.all||(pt12S.all={}),k=pt12Key();return all[k]||(all[k]={c:["","",""],read:false})}
const pt12Th=()=>{const t=document.querySelector("#plan-thesis");return t?t.value.trim():""};
const pt12Stop=new Set("a an the and or but of to in on at by for with from as is are was were be it its this that these those his her their he she they who which what how why not no so do does did has have had will would can could may might than then there into out up over about more most very also".split(" "));
const pt12W=t=>String(t).toLowerCase().replace(/[^a-z’' ]+/g," ").split(/\s+/).filter(Boolean);
const pt12Key2=t=>pt12W(t).filter(w=>w.length>2&&!pt12Stop.has(w));
function pt12Checks(th,cs){const out=[],f=cs.filter(c=>c.trim()).map((c,i)=>({c:c.trim(),i}));
 if(!th)out.push("There is no thesis yet. Write one in ‘My argument’ above, and the claims can answer it.");
 if(!f.length){out.push("There are no claims yet. Write one line for each step of your argument.");return out}
 f.forEach(x=>{const n=pt12W(x.c).length;
  if(n<4)out.push("Claim "+(x.i+1)+" is very short. A topic (‘ambition’) is not yet a claim: what do you want to say about it?");
  if(/["“”‘’]/.test(x.c.replace(/(\w)[’'](?=\w)/g,"$1").replace(/s[’'](?=\s|$)/g,"s")))out.push("Claim "+(x.i+1)+" seems to contain a quotation. Keep the claim as an idea and put the evidence in the paragraph.")});
 for(let a=0;a<f.length;a++)for(let b=a+1;b<f.length;b++){const A=new Set(pt12Key2(f[a].c)),B=pt12Key2(f[b].c);
  if(A.size>2&&B.length>2&&B.filter(w=>A.has(w)).length/Math.min(A.size,B.length)>=.6)out.push("Claims "+(f[a].i+1)+" and "+(f[b].i+1)+" use many of the same words. Does the second add something new, or could they be joined?")}
 if(th){const T=new Set(pt12Key2(th));f.forEach(x=>{if(pt12Key2(x.c).length>2&&!pt12Key2(x.c).some(w=>T.has(w)))out.push("Claim "+(x.i+1)+" shares no key words with your thesis. That can be fine if you use other words, but check it still answers the question.")})}
 return out}
function pt12Text(th,cs){return (th?"Thesis: "+th+"\n":"")+cs.map(c=>c.trim()).filter(Boolean).map((c,i)=>(i+1)+". "+c).join("\n")}
function pt12HTML(){const s=pt12S(),th=pt12Th(),n=s.c.length;
 let h='<section class="pt12" data-pt12-k="'+esc(pt12Key())+'" aria-labelledby="pt12-h"><h3 id="pt12-h"><span class="pt12-pil" aria-hidden="true">≡</span>Does the plan hold together?</h3>'+
  '<p class="pt12-lead">Your thesis and a line for each step of your argument, without the evidence. Three is a common shape, not a rule: use the number your argument needs.</p>'+
  '<p class="pt12-tag">Your thesis (read from My argument above)</p><p class="pt12-th" id="pt12-th">'+(th?esc(th):'<i>Nothing there yet. Write your thesis in My argument above.</i>')+'</p>';
 if(!s.read){h+='<p class="pt12-tag" id="pt12-cl">Your claims, one line each</p><ol class="pt12-list" aria-labelledby="pt12-cl">'+s.c.map((c,i)=>'<li class="pt12-item"><label class="sr-only" for="pt12-c'+i+'">Claim '+(i+1)+'</label>'+
   '<input type="text" id="pt12-c'+i+'" data-pt12-in="'+i+'" value="'+esc(c)+'" autocomplete="off" placeholder="One line: what this step of the argument claims">'+
   '<span class="pt12-btns"><button type="button" class="small-btn" data-pt12="up" data-pt12-i="'+i+'"'+(i===0?' disabled':'')+' aria-label="Move claim '+(i+1)+' up">Move up</button>'+
   '<button type="button" class="small-btn" data-pt12="down" data-pt12-i="'+i+'"'+(i===n-1?' disabled':'')+' aria-label="Move claim '+(i+1)+' down">Move down</button>'+
   (i<n-1?'<button type="button" class="small-btn" data-pt12="join" data-pt12-i="'+i+'" aria-label="Join claim '+(i+1)+' with claim '+(i+2)+'">Join with the next</button>':'')+'</span></li>').join("")+'</ol>'+
   '<div class="pt12-row">'+(n<6?'<button type="button" class="btn" data-pt12="add">Add a claim</button>':'')+'<button type="button" class="btn red" data-pt12="read">Read it as an argument</button><span class="pt12-note">Not saved: copy your work before you leave the page.</span></div>'}
 else{const cs=s.c.filter(c=>c.trim()),ck=pt12Checks(th,s.c);
  h+='<div class="pt12-arg"><p class="pt12-tag">The argument, with no evidence</p><ol class="pt12-flow">'+(th?'<li class="pt12-t" value="0"><b>Thesis.</b> '+esc(th)+'</li>':'')+cs.map(c=>'<li>'+esc(c.trim())+'</li>').join("")+'</ol></div>'+
   '<p class="pt12-tag">Ask yourself</p><ul class="pt12-qs"><li>Can you follow the argument from these lines alone, without any evidence?</li><li>Does each claim answer the question?</li><li>Does each one add something new, or does it repeat an earlier one?</li><li>Is this the best order for it, or would a different order build better?</li></ul>'+
   '<p class="pt12-tag">Quick checks (rules of thumb, not marking)</p>'+(ck.length?'<ul class="pt12-qs">'+ck.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':'<p class="pt12-sum">Nothing stood out in these quick checks. They look only at the words, so your own reading of the argument matters more.</p>')+
   '<div class="pt12-row"><button type="button" class="btn red" data-pt12="copy">Copy as text</button><button type="button" class="btn" data-pt12="edit">Back to the claims</button></div>'}
 return h+'</section>'}
function pt12Mount(){const out=$("#plan-out");if(!out)return;const old=out.querySelector(":scope > .pt12");if(old)old.remove();
 const g=out.querySelector(":scope > .plan-grid");if(g)g.insertAdjacentHTML("afterend",pt12HTML());else out.insertAdjacentHTML("beforeend",pt12HTML())}
{const _ppo=renderPlanOut;renderPlanOut=function(){const v=_ppo.apply(this,arguments);pt12Mount();return v}}
function pt12Redo(focusSel){const box=document.querySelector("#plan-out > .pt12");if(!box)return;box.outerHTML=pt12HTML();
 const nb=document.querySelector("#plan-out > .pt12"),f=nb&&(focusSel&&nb.querySelector(focusSel)||nb.querySelector("h3"));
 if(f){if(!/^(BUTTON|TEXTAREA|INPUT)$/.test(f.tagName))f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
document.addEventListener("input",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 if(t.hasAttribute("data-pt12-in")){pt12S().c[+t.getAttribute("data-pt12-in")]=t.value;return}
 if(t.id==="plan-thesis"){const th=document.querySelector("#pt12-th");if(th){const v=t.value.trim();th.innerHTML=v?esc(v):'<i>Nothing there yet. Write your thesis in My argument above.</i>'}}});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-pt12]");if(!b||!b.closest(".pt12"))return;const s=pt12S(),k=b.dataset.pt12,i=+b.dataset.pt12I,c=s.c;
 if(k==="up"||k==="down"){const j=k==="up"?i-1:i+1;if(j<0||j>=c.length)return;[c[i],c[j]]=[c[j],c[i]];
  pt12Redo('[data-pt12="'+k+'"][data-pt12-i="'+j+'"]:not([disabled])')||0;
  const nb=document.querySelector('#plan-out > .pt12 [data-pt12="'+k+'"][data-pt12-i="'+j+'"]');
  if(!nb||nb.disabled){const o=document.querySelector('#plan-out > .pt12 [data-pt12="'+(k==="up"?"down":"up")+'"][data-pt12-i="'+j+'"]');if(o)o.focus({preventScroll:true})}
  announce("Claim moved "+k+" to position "+(j+1)+" of "+c.length+".");return}
 if(k==="join"){if(i>=c.length-1)return;c.splice(i,2,[c[i].trim(),c[i+1].trim()].filter(Boolean).join("; and "));pt12Redo("#pt12-c"+i);announce("Claims "+(i+1)+" and "+(i+2)+" joined. "+c.length+" claims now.");return}
 if(k==="add"){if(c.length>=6)return;c.push("");pt12Redo("#pt12-c"+(c.length-1));announce("A claim added: "+c.length+" in all.");return}
 if(k==="read"){s.read=true;pt12Redo("#pt12-h");announce("The argument without evidence: read it, then ask whether you can follow it.");return}
 if(k==="edit"){s.read=false;pt12Redo("#pt12-c0");return}
 if(k==="copy"){const v=pt12Text(pt12Th(),c);if(v.trim())copyText(v,b)}});
