/* ================= BIRNAM WOOD AT THE FOOT OF THE PAGE ================= */
/* A strip above the colophon: a wood on the left, Dunsinane on the right. Every new page or scene opened in this visit brings the
   wood a step nearer, and the pupil sees it move when the strip comes into view. At the walls the branches come down.
   The title page has its own wood (wood.js), so the strip is hidden there. Nothing is saved: the wood grows back at the next visit. First reading: the wood keeps still and its captions stay hidden. */
const BIRN={seen:new Set(),at:0,n:12,q:[[0,"Great Birnam Wood to high Dunsinane Hill","4.1"],[3,"I looked toward Birnam","5.5"],[6,"The wood began to move.","5.5"],[9,"I say, a moving grove.","5.5"],[12,"Your leafy screens throw down","5.6"]]};
function bwArt(){const T=[[8,62],[34,46],[58,70],[88,52],[112,64],[140,44],[162,72],[194,54],[218,66],[246,48],[270,60],[296,42]];let far="",near="",men="";
 T.forEach((t,k)=>{const x=t[0]+16,s=vTree(x,0,t[1],"");if(k%2)near+='<g class="bw-t" style="--k:'+k+'" transform="translate(0 96)"><g>'+s+'</g></g>';else far+='<g class="bw-t" style="--k:'+k+'" transform="translate(0 92)"><g>'+s+'</g></g>';
  if(k%2)men+='<g class="bw-m">'+vFig(x+13,97,30,{arm:"up"})+'</g>'});
 let hill='M0 96 ';for(let x=0;x<=1320;x+=60)hill+='Q'+(x+30)+' '+(96+(x/60%2?3:-3))+' '+(x+60)+' 96 ';
 const cut=[];for(let i=0;i<46;i++)cut.push('M'+((i*137)%1300+6)+' '+(102+i*5%10)+' q'+(5+i%5)+' -2.4 '+(10+i%9)+' 0');
 return '<svg class="glyph bw-svg" viewBox="0 -12 1320 128" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false"><g filter="url(#rough)"><path d="M1010 98 Q1060 72 1120 72 H1320 V106H1010Z"/>'+vCastle(1130,76,176,34,"",{tower:1,win:"g",gate:true})+[1138,1284].map(x=>'<path d="M'+x+' 40 V16 h1.8 V40Z"/><path class="r" style="transform:none" d="M'+(x+1.8)+' 16 h20 l-5 5.500 l5 5.500 h-20Z"/>').join("")+
  '<path d="'+hill+'V116 H0Z"/>'+vCut("",cut.join(" "),1)+'<g class="bw-w">'+men+far+near+'</g></g></svg>'}
function bwDraw(){const f=document.querySelector(".colophon");if(!f)return;let b=document.querySelector(".bw");
 if(!b){b=document.createElement("div");b.className="bw wrap";b.innerHTML=bwArt()+'<p class="bw-q"></p>';f.before(b);
  new IntersectionObserver(E=>{if(E.some(e=>e.isIntersecting))setTimeout(bwMove,350)},{threshold:.6}).observe(b)}
 b.hidden=S.view==="timeline";BIRN.seen.add(S.view==="read"?"read"+R.si:S.view)}
function bwMove(){const b=document.querySelector(".bw");if(!b)return;const hush=frMore();b.classList.toggle("hush",hush);if(hush)return;
 BIRN.at=Math.min(BIRN.n,BIRN.seen.size-1);b.style.setProperty("--p",BIRN.at/BIRN.n);b.classList.toggle("there",BIRN.at>=BIRN.n);
 const q=BIRN.q.filter(x=>x[0]<=BIRN.at).pop();b.querySelector(".bw-q").innerHTML='<q>'+esc(q[1])+'</q><span>'+q[2]+'</span>'}
{const _bwView=setView;setView=function(){const r=_bwView.apply(this,arguments);bwDraw();return r}}
{const _bwScene=setScene;setScene=function(){const r=_bwScene.apply(this,arguments);bwDraw();return r}}
