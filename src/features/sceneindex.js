/* ================= SCENE INDEX PICTURES (V06) ================= */
/* "Choose by picture" on the Play tab's scene index opens small, still copies of the 29 scene pictures (VIG, stage3.js).
   Drawn only when opened; each copy is built once per visit and kept as a string. The copies are not the real pictures:
   no .vig or .vig-svg (the checks, padProps and the off-screen pause ignore them), no hidden-prop buttons, no rough filter,
   no motion. First reading: a scene not reached shows a blank leaf, never its picture. Thumbnails use data-rpic, not data-rsc:
   the main Play click handler (11-arcs-mine-events.js) runs first in the capture phase and would take data-rsc clicks.
   Nothing is stored: the panel closes on every pick. */
function rdPicsS(){return rdPicsS.s||(rdPicsS.s={open:false,svg:{}})}
function rdThumbSVG(id){const st=rdPicsS();if(st.svg[id]!=null)return st.svg[id];const V=VIG[id];if(!V)return st.svg[id]="";
 const d=V.d().replace(/<g class="vg-prop" data-prop="[^"]*" tabindex="0" role="button" aria-label="[^"]*">/g,"<g>");
 return st.svg[id]='<svg class="glyph rd-th-art" viewBox="90 0 300 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g>'+d+'</g></svg>'}
function rdPicsBtn(){return '<button type="button" class="small-btn rd-picbtn" data-rpics aria-expanded="'+rdPicsS().open+'" aria-controls="rd-pics">Choose by picture</button>'}
function rdPicsHTML(mm,mx){if(!rdPicsS().open)return '<div class="rd-pics" id="rd-pics" hidden></div>';
 return '<div class="rd-pics" id="rd-pics">'+ACTS.map(a=>'<div class="rd-pa" role="group" aria-labelledby="rd-pa'+a.n+'"><p class="rd-pan" id="rd-pa'+a.n+'">Act '+a.r+'</p><div class="rd-pg">'+PLAY.map((s,si)=>{if(s.a!==a.n)return "";const ok=frSiOk(si)||si===R.si,lab=s.id+" · "+(ok?s.t:"Not read yet"),V=VIG[s.id];
  return '<button type="button" class="rd-th'+(si===R.si?" on":"")+(ok?"":" unread")+(ok&&V&&["storm","night","cave"].includes(V.m)?" night":"")+'" data-rpic="'+si+'" aria-label="'+esc(lab)+'" title="'+esc(lab)+'"'+(si===R.si?' aria-current="true"':"")+'><span class="rd-th-pic">'+(ok?rdThumbSVG(s.id):"")+(mm?'<i style="--h:'+(mm[si]/mx*100).toFixed(0)+'%" aria-hidden="true"></i>':"")+'</span><span class="rd-th-n" aria-hidden="true">'+s.id+'</span></button>'}).join("")+'</div></div>').join("")+'</div>'}
/* redraw only the index (strip + panel), not the scene, and keep focus where it belongs */
function rdPicsRedraw(sel){const ix=document.getElementById("rd-ix");if(!ix)return;ix.outerHTML=sceneIndex();const f=sel&&document.querySelector(sel);if(f)try{f.focus({preventScroll:true})}catch(e){}}
document.addEventListener("click",ev=>{const t=ev.target;if(!t||!t.closest)return;let b;
 if((b=t.closest("[data-rpics]"))){ev.stopImmediatePropagation();rdPicsS().open=!rdPicsS().open;rdPicsRedraw("[data-rpics]");return}
 if((b=t.closest(".rd-th[data-rpic]"))){ev.stopImmediatePropagation();rdPicsS().open=false;setScene(+b.dataset.rpic);const h=document.getElementById("rd-title");if(h)try{h.focus({preventScroll:true})}catch(e){}}
},true);
/* on window in the capture phase, so it runs before the Play handler's Escape (which clears a line selection and redraws): one Escape closes one layer */
window.addEventListener("keydown",ev=>{if(ev.key!=="Escape"||!rdPicsS().open)return;const p=document.getElementById("rd-pics");if(!p||!p.contains(document.activeElement))return;ev.stopPropagation();rdPicsS().open=false;rdPicsRedraw("[data-rpics]")},true);
