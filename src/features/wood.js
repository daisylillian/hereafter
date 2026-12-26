/* ================= BIRNAM WOOD (25 Dec 2026) =================
   On the title page the 24 moments are a wood: each one opened pulls up its roots and marches towards Dunsinane, in the colour of its confidence mark.
   Reads the same saved marks as before (lf-seen, lf-conf); keeps nothing of its own. */
function wdTree(x,y,cl,walk){return '<g class="'+cl+'" transform="translate('+x+' '+y+')"><path d="M0 -24L7 -12H4L9 -3H-9L-4 -12H-7Z"/>'+(walk?'<path class="wl" d="M-3 -3L-6 5H-2L-1 -3M2 -3L5 5H9L5 1L4 -3"/>':'<path d="M-1.500 -3H1.500V5H-1.500Z"/>')+'</g>'}
function wdSVG(mark){const on=mark.filter(m=>m),n=on.length,off=24-n;let a='',b='';
 for(let i=0;i<off;i++){const r=i%3,c=Math.floor(i/3);a+=wdTree(12+c*9+r*3,58+r*9,"wo",0)}
 const front=n?96+n*5.4:0;for(let r=2;r>=0;r--)on.forEach((m,i)=>{if(i%3===r)b+=wdTree((front-Math.floor(i/3)*15-r*5).toFixed(1),58+(2-r)*9,m,1)});
 return '<svg class="wd" viewBox="0 0 300 88" aria-hidden="true" focusable="false"><g filter="url(#rough)"><path d="M0 82Q120 78 205 82T300 80" class="wg"/><path d="M226 82Q240 62 300 60V84H226Z"/><path d="M244 66V34h5v5h4v-5h5v5h4v-5h5V26h5v5h5v-5h5v5h5v-5h5V66Z"/><path class="wp" d="M264 64V52q4 -6 8 0V64ZM251 46h3v6h-3ZM281 38h3v7h-3Z"/><path class="ws" d="M282 27V8"/><path class="'+(n===24?"wv":"wf")+'" d="M282 8L300 12L282 18Z"/>'+a+'<g class="wm">'+b+'</g></g></svg>'}
{const _h=renderHome;renderHome=function(){const v=_h.apply(this,arguments),P=document.querySelector("#home-body .progress");if(!P)return v;
 const M=[...P.children].map(i=>i.className),n=M.filter(x=>x).length;P.classList.add("wd-p");P.setAttribute("role","img");
 P.innerHTML=wdSVG(M)+(frMore()?"":'<p class="wd-c">'+(n===24?'‘Now near enough. Your leafy screens throw down.’ (5.6)':n?'Birnam Wood has moved '+numWord(n)+(n===1?" pace":" paces")+' towards Dunsinane.':'Birnam Wood is standing still. Open a moment and it will move.')+'</p>');return v}}
