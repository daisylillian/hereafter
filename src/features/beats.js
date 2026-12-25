/* ================= THE SCENE IN BEATS (25 Dec 2026) =================
   Long scenes only (BEATS, src/content/09-beats.js). A list of the beats beside the text (above it on a phone), a quiet heading where each
   beat starts, and "One beat at a time", which shows a single beat with Back and Next. Nothing is saved: the choice lasts for the visit.
   First reading: a beat further on than the one being read keeps its title under its number. */
const BT={one:false,cur:0,si:-1,seen:new Set()};
const btOf=(L,ri)=>{let k=0;L.forEach((b,i)=>{if(b[0]<=ri)k=i});return k};
function btName(k,L){return frOn()&&!BT.seen.has(k)?"Beat "+(k+1):L[k][1]}
function btMount(){
 const s=PLAY[R.si],L=s&&BEATS[s.id],box=$("#rd-text");if(!L||!box)return;
 if(BT.si!==R.si){BT.si=R.si;BT.cur=0;BT.seen=new Set([0])}
 if(BT.want!=null){BT.cur=btOf(L,BT.want);BT.want=null}
 BT.seen.add(BT.cur);
 /* the text is one run of lines, and lines that belong to a beat are marked with its number */
 const rows=[...box.children];rows.forEach((n,ri)=>{const k=btOf(L,ri);n.dataset.bt=k;if(BT.one&&k!==BT.cur)n.classList.add("bt-off")});
 L.forEach((b,k)=>{const at=rows[b[0]];if(!at)return;const h=document.createElement("div");h.className="bt-h"+(BT.one&&k!==BT.cur?" bt-off":"");h.dataset.bth=k;
  h.innerHTML='<h4 tabindex="-1"><span class="bt-n">'+(k+1)+'</span>'+esc(btName(k,L))+'</h4>'+(BT.one?'<p>'+esc(L[k][2])+'</p>':"");at.before(h)});
 const list=(id)=>'<ol class="bt-l">'+L.map((b,k)=>'<li><button type="button" data-bt="'+k+'"'+(k===BT.cur?' aria-current="step"':"")+'><span class="bt-n">'+(k+1)+'</span><span class="bt-t">'+esc(btName(k,L))+'</span></button></li>').join("")+'</ol>';
 const seg='<span class="seg" role="group" aria-label="How much of the scene to show"><button type="button" data-btone="0" aria-pressed="'+!BT.one+'">Whole scene</button><button type="button" data-btone="1" aria-pressed="'+BT.one+'">One beat at a time</button></span>';
 const bar=document.createElement("nav");bar.className="bt-bar";bar.setAttribute("aria-label","The scene in beats");
 bar.innerHTML='<p class="bt-lab">This scene in '+numWord(L.length)+' beats</p>'+seg+list();const wh=box.previousElementSibling;(wh&&wh.classList.contains("rd-where")?wh:box).before(bar);
 const side=document.querySelector(".rd-side");if(side){const n=document.createElement("nav");n.className="bt-side";n.setAttribute("aria-label","The scene in beats");n.innerHTML='<p class="lab">The scene in beats</p>'+list();side.prepend(n)}
 if(BT.one){const f=document.createElement("nav");f.className="bt-turn";f.setAttribute("aria-label","Previous and next beat");
  f.innerHTML=(BT.cur?'<button type="button" class="btn" data-bt="'+(BT.cur-1)+'">← '+BT.cur+'</button>':'<span></span>')+'<span class="bt-c">Beat '+(BT.cur+1)+' of '+L.length+'</span>'+(BT.cur<L.length-1?'<button type="button" class="btn red" data-bt="'+(BT.cur+1)+'">Next: '+esc(btName(BT.cur+1,L))+' →</button>':'<span class="bt-end">End of the scene</span>');box.after(f)}
}
const numWord=n=>["none","one","two","three","four","five","six","seven","eight","nine","ten"][n]||String(n);
function btGo(k){const box=$("#rd-text");if(!box)return;BT.cur=k;BT.seen.add(k);if(BT.one||frOn())renderRead();
 const h=document.querySelector('.bt-h[data-bth="'+k+'"]');if(h){h.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"});h.firstElementChild.focus({preventScroll:true})}btMark(k)}
function btMark(k){document.querySelectorAll(".bt-l [data-bt]").forEach(b=>{if(+b.dataset.bt===k)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")})}
{const _rr=renderRead;renderRead=function(){if(R.flash!=null)BT.want=R.flash;const v=_rr.apply(this,arguments);btMount();return v}}
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 const o=t.closest("[data-btone]");if(o){const on=o.dataset.btone==="1";if(on!==BT.one){BT.one=on;renderRead();const b=document.querySelector('.bt-bar [data-btone="'+(on?1:0)+'"]');if(b){b.focus({preventScroll:true});b.closest(".bt-bar").scrollIntoView({block:"nearest"})}}return}
 const b=t.closest("button[data-bt]");if(b)btGo(+b.dataset.bt)});
/* while the whole scene is shown, the list keeps up with the reader */
let btTick=0;
addEventListener("scroll",()=>{if(btTick||BT.one||S.view!=="read")return;btTick=requestAnimationFrame(()=>{btTick=0;const hs=document.querySelectorAll(".bt-h");if(!hs.length)return;let k=0;
 for(const h of hs){if(h.getBoundingClientRect().top<innerHeight*.45)k=+h.dataset.bth;else break}if(k!==BT.cur){BT.cur=k;btMark(k)}})},{passive:true});
