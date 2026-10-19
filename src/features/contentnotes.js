/* ================= CONTENT NOTES (optional, off unless turned on) ================= */
/* Key: lf9-cn ("1" on, "0" off; not written at start-up). Data: CN12 (src/content/07-content-notes.js).
   cnHTML(si) is called by renderRead straight after the scene title (above the summary). "Read on" lasts for this visit only (cn12S). */
function cn12S(){return cn12S.s||(cn12S.s={ok:{}})}
function cnOn(){return lsGet("lf9-cn")==="1"}
function cnHTML(si){const s=PLAY[si],t=CN12[s.id];if(!t||!cnOn()||cn12S().ok[s.id])return"";const nx=PLAY[si+1];
 return '<aside class="cn12" role="note" aria-labelledby="cn12-h"><p class="cn12-h" id="cn12-h">Content note</p><p class="cn12-t">'+esc(t)+'</p><div class="q-actions">'+
  '<button type="button" class="btn red" data-cn12="on">Read on</button>'+
  (frOn()?'<button type="button" class="btn" data-cn12="sum">What happens, in brief</button>':'')+
  (nx?'<button type="button" class="btn" data-cn12="skip">Skip to '+nx.id+'</button>':'')+'</div></aside>'}
function cnSync(){const b=document.querySelector('[data-cn12="toggle"]');if(b)b.setAttribute("aria-pressed",cnOn()?"true":"false")}
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-cn12]");if(!b)return;const k=b.dataset.cn12;
 if(k==="toggle"){const on=!cnOn();lsSet("lf9-cn",on?"1":"0");cn12S.s=null;cnSync();if(S.view==="read")renderRead();announce(on?"Content notes on.":"Content notes off.");return}
 const id=PLAY[R.si].id;
 if(k==="on"){cn12S().ok[id]=1;const n=b.closest(".cn12");if(n)n.remove();const l=document.querySelector("#rd-text .rl");if(l)l.focus();return}
 if(k==="sum"){const d=document.querySelector(".rd-top details.fr9-sum");if(d){d.open=true;const s=d.querySelector("summary");if(s)s.focus()}return}
 if(k==="skip"){setScene(R.si+1);const h=$("#rd-title");if(h)try{h.focus({preventScroll:true})}catch(e){}return}});
cnSync();
HOWTO.push(["Choose content notes.","A few scenes include violence that some readers find distressing. Under <em>Settings</em>, <em>Content notes</em> shows a short note at the start of those scenes, saying what kind of content is coming without giving away what happens. You can read on, or skip to the next scene. It is off unless you turn it on."]);
{const g=HT5.find(x=>x[0]==="Start here");if(g){const k=g[1].indexOf("Read the play");g[1].splice(k<0?g[1].length:k+1,0,"Choose content notes")}}
