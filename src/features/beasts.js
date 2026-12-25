/* ================= THE BESTIARY (25 Dec 2026) =================
   Context, Creatures: sixteen woodcuts, one page open at a time (#context-creatures). Words in BEASTS, pictures in BSTA. Nothing is saved.
   First reading: a creature appears with its first scene, and its later lines with theirs. */
const BST={i:0};
const bsOk=b=>frSiOk(SCI[b.l[0][1]]);
function bsCut(id,cls){return '<svg class="glyph bst '+(cls||"")+'" viewBox="0 0 200 150" aria-hidden="true" focusable="false"><g filter="url(#rough)">'+BSTA[id]()+'</g></svg>'}
function bsPage(){const b=BEASTS[BST.i],L=b.l.filter(x=>frSiOk(SCI[x[1]])),n=BEASTS.length,full=L.length===b.l.length;
 return '<article class="bs-page" id="bs-page" tabindex="-1" aria-labelledby="bs-h"><div class="bs-pl">'+bsCut(b.id,"bs-big")+'</div><div class="bs-ln"><h3 id="bs-h">'+esc(b.o)+'</h3><ul class="bs-l">'+L.map(x=>'<li><q>'+verse(x[0])+'</q><button type="button" class="tag" data-g3read="'+x[1]+'|'+esc(x[0].split(" / ")[0])+'" aria-label="Read it in the play, '+x[1]+'">'+x[1]+'</button></li>').join("")+'</ul>'+
  '</div><dl class="bs-fact"><dt>In 1606</dt><dd>'+esc(b.b)+'</dd></dl><div class="bs-rd"><dl>'+(full?'<dt>One reading</dt><dd>'+esc(b.w)+'</dd><dt>Argue about it</dt><dd>'+esc(b.q)+'</dd>':'<dt>One reading</dt><dd>This looks further on than you have read. Come back to it later.</dd>')+'</dl>'+
  '<div class="q-actions"><button type="button" class="btn red" data-ps="beast">Make a poster</button><button type="button" class="btn" data-bs="'+(BST.i+n-1)%n+'">← '+esc(BEASTS[(BST.i+n-1)%n].n)+'</button><button type="button" class="btn" data-bs="'+(BST.i+1)%n+'">'+esc(BEASTS[(BST.i+1)%n].n)+' →</button></div></div></article>'}
function bsHTML(){if(!bsOk(BEASTS[BST.i]))BST.i=0;
 return '<p class="bs-in">Shakespeare’s audience knew these creatures from the street, from the Bible and from books of strange beasts. Choose one to see where it comes in the play, and what it might be doing there.</p><div class="bs-two"><ul class="bs-ix" aria-label="Creatures">'+BEASTS.map((b,i)=>'<li><button type="button" data-bs="'+i+'"'+(i===BST.i?' aria-current="true"':"")+(bsOk(b)?"":" disabled")+'>'+(bsOk(b)?bsCut(b.id):'<span class="bs-no" aria-hidden="true"></span>')+'<span>'+(bsOk(b)?esc(b.n):"Later")+'</span></button></li>').join("")+'</ul>'+bsPage()+'</div>'}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-bs]");if(!t)return;const i=+t.dataset.bs,b=BEASTS[i];if(!b||!bsOk(b))return;
 BST.i=i;document.querySelectorAll(".bs-ix [data-bs]").forEach(x=>{if(+x.dataset.bs===i)x.setAttribute("aria-current","true");else x.removeAttribute("aria-current")});
 const p=$("#bs-page");p.outerHTML=bsPage();const q=$("#bs-page");q.focus({preventScroll:true});const y=q.getBoundingClientRect().top;if(y<60||y>innerHeight*.6)q.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"});announce(b.n)});
/* in the Play tab, a scene's creatures stand in the margin; and the search finds them */
{const _r=renderRead;renderRead=function(){const v=_r.apply(this,arguments),id=(PLAY[R.si]||{}).id,L=BEASTS.map((b,i)=>[b,i,b.l.find(x=>x[1]===id)]).filter(x=>x[2]&&bsOk(x[0])),n=document.querySelector("#read-body .rd-side>.note");
 if(n&&L.length)n.insertAdjacentHTML("afterend",'<div class="rd-links bs-side"><p class="lab">Creatures in this scene</p>'+L.map(([b,i,l])=>'<button type="button" class="sclink" data-bsgo="'+i+'">'+bsCut(b.id)+'<span><b>'+esc(b.n)+'</b><span>‘'+esc(l[0].split(" / ")[0].replace(/[,;:]$/,""))+'’</span></span></button>').join("")+'</div>');return v};
 const _i=buildIndex;buildIndex=function(){const I=_i.apply(this,arguments);const add=(t,s,h,a)=>I.push({k:"Page",t,s,h,a,n:snorm(h)});
  add("Creatures","Sixteen woodcuts: the animals in the play and what people believed about them","creatures animals bestiary beasts birds omens woodcuts","bs:0");add("Print shop","Set a line as a poster with a woodcut","print shop poster broadside woodcut display quotation picture","wk:poster");
  BEASTS.forEach((b,i)=>{if(bsOk(b))I.push({k:"Creature",t:b.n,s:b.b,h:b.n+" "+b.b,a:"bs:"+i,n:snorm(b.n+" "+b.b+" creature animal")})});return I};
 const _s=sGo;sGo=function(a){if(/^bs:/.test(a)){closeAllDlg();bsGo(+a.slice(3));return}return _s.apply(this,arguments)}}
function bsGo(i){BST.i=i;cx4SetSub("creatures")}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-bsgo]");if(t){bsGo(+t.dataset.bsgo);window.scrollTo({top:0})}});
