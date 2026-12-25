/* ================= WHO KNOWS WHAT? (25 Dec 2026) =================
   Dramatic irony as a thing to work out: mark who knows each fact, then check. Under the text at 1.6, 2.3, 3.4, 4.3 and 5.1.
   Folded like its neighbours (tk12Wrap). Nothing is saved. Left out in First reading, because the notes look back and forward. Data: KN12. */
const KNS={};
const knSt=id=>KNS[id]||(KNS[id]={on:{},done:false,txt:""});
const KNW={y:"knows",n:"does not",g:"may guess"};
function knHTML(id){const D=KN12[id],s=knSt(id),P=D.p.concat("Us");let right=0,all=0;
 const rows=D.f.map((f,i)=>'<li class="kn-f"><p class="kn-t">'+esc(f[0])+'</p><div class="kn-p" role="group" aria-label="'+esc(f[0])+' Who knows?">'+P.map((p,j)=>{const k=i+"-"+j,on=!!s.on[k],a=f[1][j],ok=a==="g"||on===(a==="y");all++;if(ok)right++;
   return s.done?'<span class="kn-b '+a+(ok?"":" miss")+'"><b>'+(p==="Us"?"We":esc(p))+'</b> '+(p==="Us"?(a==="y"?"know":"do not"):KNW[a])+'</span>':'<button type="button" class="kn-b" data-kn="t:'+k+'" aria-pressed="'+on+'">'+esc(p)+'</button>'}).join("")+'</div>'+
   (s.done?'<p class="kn-n">'+esc(f[2])+' <q>'+esc(f[3])+'</q> <span class="kn-sc">'+f[4]+'</span></p>':"")+'</li>').join("");
 return '<section class="sk12 kn12" data-kn12-id="'+id+'" aria-labelledby="kn12-h">'+sk12Head("kn12","◉","Who knows what?",esc(D.q)+(s.done?"":" Mark everybody who knows each thing."))+'<ol class="kn-l">'+rows+'</ol>'+
  (s.done?'<p class="kn-sum" role="status">You placed '+right+' of '+all+' as we did. The marks with a dotted edge are worth another look.</p><p class="kn-s">Now read this again, knowing what we know. <q>'+esc(D.s[0])+'</q> <span class="kn-by">'+esc(D.s[1])+'</span></p><label class="sk12-try" for="kn12-in">Finish the thought. When we know more than a character does, it is called dramatic irony.</label><p class="kn-w">'+esc(D.w)+'</p><textarea id="kn12-in" data-kn-in rows="3">'+esc(s.txt)+'</textarea><div class="sk12-row"><button type="button" class="btn" data-kn="copy">Copy</button><button type="button" class="btn" data-kn="again">Start again</button><span class="sk12-note">Not saved. Copy it to keep it.</span></div>':
   '<div class="sk12-row"><button type="button" class="btn red" data-kn="check">Check</button></div>')+'</section>'}
function knMount(){if(S.view!=="read")return;const id=PLAY[R.si]&&PLAY[R.si].id,pg=document.querySelector("#read-body .rd-page");if(!pg)return;
 pg.querySelectorAll(".kn12").forEach(e=>(e.closest(".tk12")||e).remove());if(!KN12[id]||frOn())return;
 const at=pg.querySelector(":scope > .tk12")||pg.querySelector(":scope > .ns12")||pg.querySelector(":scope > .rd-turn"),h=tk12Wrap("kn-"+id,"Who knows what?",esc(KN12[id].q),knHTML(id));
 if(at)at.insertAdjacentHTML("beforebegin",h);else pg.insertAdjacentHTML("beforeend",h)}
{const _rr=renderRead;renderRead=function(){const v=_rr.apply(this,arguments);knMount();return v}}
document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-kn-in"))knSt(t.closest(".kn12").dataset.kn12Id).txt=t.value});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-kn]");if(!b)return;const box=b.closest(".kn12"),id=box.dataset.kn12Id,s=knSt(id),[a,k]=b.dataset.kn.split(":");
 if(a==="t"){s.on[k]=!s.on[k];b.setAttribute("aria-pressed",s.on[k]);return}
 if(a==="copy"){copyText(box.querySelector("textarea").value,b);return}
 if(a==="check")s.done=true;else KNS[id]=null;
 box.outerHTML=knHTML(id);const n=document.querySelector("#kn12-h");if(n){n.tabIndex=-1;n.focus({preventScroll:true});n.scrollIntoView({block:"nearest"})}});
