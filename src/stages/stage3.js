/* ================= STAGE 3 · SCENE VIGNETTES ================= */
/* Every scene gets a cut-paper picture (480 × 150) in the house style: ink silhouettes, blood and gilt
   overprinted, paper cut-outs. Each hides one prop from the play (see PROPS). Motion is decorative only:
   the global reduced-motion and Calmer motion rules switch it off. */
const n1=v=>Math.round(v*10)/10;
const vc=c=>c?' class="'+c+'"':'';
/* the graver's lines: thin cuts that show the paper through a black shape, or ink lines on a paper one (c is the shape's class) */
const vCut=(c,d,w)=>'<path class="'+(c==="p"?"s":"sp")+' vg-cut" stroke-width="'+(w||1)+'" d="'+d+'"/>';
/* a standing figure: o.c class, o.skirt, o.crown, o.hood, o.arm ("up","out","fwd","low"), o.held (svg at hand), o.cape */
function vFig(x,y,h,o){o=o||{};const c=vc(o.c),hr=h*.085,hy=y-h+hr,sh=hy+hr*1.15,bw=o.skirt?h*.27:h*.17,nw=h*.075;
 let s='';
 if(o.hood){s+='<path'+c+' d="M'+n1(x-hr*1.5)+' '+n1(hy+hr*1.4)+' L'+n1(x)+' '+n1(hy-hr*2.6)+' L'+n1(x+hr*1.5)+' '+n1(hy+hr*1.4)+'Z"/>';s+='<path class="'+(o.face||"p")+'" d="M'+n1(x-hr*.55)+' '+n1(hy-hr*.2)+' h'+n1(hr*1.1)+' v'+n1(hr*1.2)+' h'+n1(-hr*1.1)+'Z"/>'}
 else s+='<circle'+c+' cx="'+n1(x)+'" cy="'+n1(hy)+'" r="'+n1(hr)+'"/>';
 s+='<path'+c+' d="M'+n1(x-nw)+' '+n1(sh)+' L'+n1(x+nw)+' '+n1(sh)+' Q'+n1(x+bw*.8)+' '+n1(y-h*.35)+' '+n1(x+bw)+' '+n1(y)+' L'+n1(x-bw)+' '+n1(y)+' Q'+n1(x-bw*.8)+' '+n1(y-h*.35)+' '+n1(x-nw)+' '+n1(sh)+'Z"/>';
 if(h>=40&&(!o.c||o.c==="p"))s+=vCut(o.c,(o.skirt?[[-.6,.3],[-.2,.4],[.22,.34],[.62,.24]]:[[-.42,.3],[.34,.36]]).map(f=>'M'+n1(x+f[0]*bw*.62)+' '+n1(y-h*f[1])+' Q'+n1(x+f[0]*bw*.8)+' '+n1(y-h*.18)+' '+n1(x+f[0]*bw)+' '+n1(y-h*.05)).join(" "),h>55?1:.85);
 if(o.crown){const w=hr*1.1,b=hy-hr*.7;s+='<path class="g" d="M'+n1(x-w)+' '+n1(b)+' l0 '+n1(-hr*.9)+' l'+n1(w*.5)+' '+n1(hr*.5)+' l'+n1(w*.5)+' '+n1(-hr*.8)+' l'+n1(w*.5)+' '+n1(hr*.8)+' l'+n1(w*.5)+' '+n1(-hr*.5)+' l0 '+n1(hr*.9)+'Z"/>'}
 const ax=x+(o.left?-1:1)*nw*1.1,ay=sh+h*.03,L=h*.36,dir=o.left?-1:1;
 let hx=null,hy2=null;
 if(o.arm==="up"){hx=ax+dir*h*.1;hy2=ay-L*.85}
 else if(o.arm==="out"){hx=ax+dir*L;hy2=ay+h*.02}
 else if(o.arm==="fwd"){hx=ax+dir*L*.8;hy2=ay-L*.35}
 else if(o.arm==="low"){hx=ax+dir*L*.55;hy2=ay+L*.75}
 if(hx!=null){const t=h*.032;s+='<path'+c+' d="M'+n1(ax)+' '+n1(ay-t)+' L'+n1(hx)+' '+n1(hy2-t)+' L'+n1(hx)+' '+n1(hy2+t)+' L'+n1(ax)+' '+n1(ay+t*2.2)+'Z"/>';if(o.held)s+=o.held(n1(hx),n1(hy2))}
 return s}
/* hooded witch, as in the witches glyph */
function vWitch(x,y,h,c){const w=h*.3;return '<path'+vc(c)+' d="M'+n1(x-w)+' '+y+' L'+n1(x-w*.15)+' '+n1(y-h*.7)+' L'+n1(x)+' '+n1(y-h)+' L'+n1(x+w*.15)+' '+n1(y-h*.7)+' L'+n1(x+w)+' '+y+'Z"/><path class="'+(c==="p"?"":"p")+'" d="M'+n1(x-w*.22)+' '+n1(y-h*.66)+' h'+n1(w*.44)+' v'+n1(h*.15)+' h'+n1(-w*.44)+'Z"/>'+(h>=34?vCut(c,[-.5,-.12,.3].map((f,k)=>'M'+n1(x+f*w*.34)+' '+n1(y-h*(.36-k%2*.08))+' L'+n1(x+f*w)+' '+n1(y-h*(.06+k%2*.05))).join(" ")):'')}
function vGround(y,amp,c,seed){let d='M0 '+VH+' L0 '+y;const k=seed||1;for(let i=1;i<=8;i++){const x=i*60,yy=y+Math.sin(i*1.7*k)*amp;d+=' Q'+(x-30)+' '+n1(yy-amp*.9*Math.cos(i*k))+' '+x+' '+n1(yy)}let f='';for(let i=0;i<22;i++){const x=(i*97+k*31)%468+4,yy=y+amp+7+(i*5%Math.max(4,VH-y-amp-12)),w=7+i*7%15;f+='M'+n1(x)+' '+n1(yy)+' q'+n1(w/2)+' '+(i%2?-1.6:-2.6)+' '+w+' 0 '}
 return '<path'+vc(c)+' d="'+d+' L'+VW+' '+VH+'Z"/>'+vCut(c,f,.9)}
/* an indoor floor: boards that run towards the back wall */
function vFloor(y,c){let d='';for(let i=-9;i<=9;i++)d+='M'+(240+i*26)+' '+(y+1.5)+' L'+n1(240+i*40)+' '+(VH-1)+' ';return '<path'+vc(c)+' d="M0 '+y+' H480 V150 H0Z"/>'+vCut(c,d+'M0 '+n1(y+(VH-y)*.42)+' H480',.8)}
const vShield=(x,y,s,k)=>'<path d="M'+n1(x-9*s)+' '+n1(y-10*s)+' h'+n1(18*s)+' v'+n1(9*s)+' q0 '+n1(8*s)+' '+n1(-9*s)+' '+n1(13*s)+' q'+n1(-9*s)+' '+n1(-5*s)+' '+n1(-9*s)+' '+n1(-13*s)+'Z"/>'+vCut("",k?'M'+x+' '+n1(y-8*s)+' V'+n1(y+9*s)+' M'+n1(x-7*s)+' '+n1(y-1*s)+' H'+n1(x+7*s):'M'+n1(x-7*s)+' '+n1(y-7*s)+' L'+x+' '+n1(y+1*s)+' L'+n1(x+7*s)+' '+n1(y-7*s)+' M'+n1(x-6*s)+' '+n1(y+1*s)+' L'+x+' '+n1(y+8*s)+' L'+n1(x+6*s)+' '+n1(y+1*s),1.3*s);
/* roof beams across a dark ceiling */
function vBeams(h){let d='';for(let x=24;x<480;x+=48)d+='M'+x+' 1 V'+(h-3)+' ';return vCut("",d+'M0 '+(h-3)+' H480',.9)}
const VH=150,VW=480;
function vCastle(x,y,w,h,c,o){o=o||{};const cr=Math.max(6,w/9);let d='M'+x+' '+y+' L'+x+' '+(y-h);for(let k=0;k*cr<w;k++){const x0=x+k*cr;d+=' L'+x0+' '+(y-h)+(k%2?'':' L'+x0+' '+(y-h-cr*.8)+' L'+Math.min(x+w,x0+cr)+' '+(y-h-cr*.8)+' L'+Math.min(x+w,x0+cr)+' '+(y-h))}d+=' L'+(x+w)+' '+(y-h)+' L'+(x+w)+' '+y+'Z';
 let s='<path'+vc(c)+' d="'+d+'"/>';
 if(o.tower){const tx=x+w*.62,tw=w*.24,th=h*1.6;s+='<path'+vc(c)+' d="M'+tx+' '+y+' L'+tx+' '+(y-th)+' L'+(tx+tw*.5)+' '+(y-th-tw*.8)+' L'+(tx+tw)+' '+(y-th)+' L'+(tx+tw)+' '+y+'Z"/>';if(o.win)s+='<path class="'+o.win+'" d="M'+(tx+tw*.38)+' '+(y-th*.75)+' h'+(tw*.24)+' v'+(th*.14)+' h'+(-tw*.24)+'Z"/>'}
 if(c!=="p"&&w>=90){let d='';const sk=o.keep||[];const cut=(X,Y,W)=>{if(!sk.some(r=>X+W>r[0]&&X<r[2]&&Y>r[1]&&Y<r[3]))d+='M'+n1(X)+' '+n1(Y)+' h'+n1(W)+' '};
  const top=x>0?y-h+9:y-h+11,hs=(a,b)=>{const q=Math.sin(a*12.9898+b*78.233)*43758.5453;return q-Math.floor(q)};
  for(let r=0,Y=top;Y<y-5;r++,Y+=6)for(let X=x+4+(r%2)*6;X<x+w-12;X+=12){if(hs(X-x,r)>.3)continue;if(o.gate&&X>x+w*.14&&X<x+w*.4&&Y>y-h*.64)continue;cut(X,Y,8.5)}
  const sl=[.05,.5,.95].map(f=>x+w*f).filter(X=>X<476);d+=sl.map(X=>sk.some(r=>X>r[0]&&X<r[2])?'':'M'+n1(X)+' '+n1(y-h*.86)+' v'+n1(Math.min(9,h*.2))).join(" ");s+=vCut(c,d,1.1)}
 if(o.gate)s+='<path class="'+(o.gate===true?"p":o.gate)+'" d="M'+(x+w*.2)+' '+y+' L'+(x+w*.2)+' '+(y-h*.42)+' Q'+(x+w*.29)+' '+(y-h*.62)+' '+(x+w*.38)+' '+(y-h*.42)+' L'+(x+w*.38)+' '+y+'Z"/>';
 return s}
function vTree(x,y,h,c){const w=h*.32;return '<path'+vc(c)+' d="M'+x+' '+(y-h)+' L'+n1(x+w*.6)+' '+n1(y-h*.6)+' L'+n1(x+w*.28)+' '+n1(y-h*.6)+' L'+n1(x+w)+' '+n1(y-h*.18)+' L'+n1(x-w)+' '+n1(y-h*.18)+' L'+n1(x-w*.28)+' '+n1(y-h*.6)+' L'+n1(x-w*.6)+' '+n1(y-h*.6)+'Z"/><path'+vc(c)+' d="M'+n1(x-h*.04)+' '+n1(y-h*.2)+' h'+n1(h*.08)+' V'+y+' h'+n1(-h*.08)+'Z"/>'+(h>=50?vCut(c,[[.62,.5,.34],[.36,.75,.2],[.26,.4,.22],[.8,.2,.5]].map(b=>'M'+n1(x-w*b[1]*.18)+' '+n1(y-h*(b[0]))+' l'+n1(-w*b[1]*.42)+' '+n1(h*.085)).join(" ")+' M'+n1(x+w*.12)+' '+n1(y-h*.46)+' l'+n1(w*.24)+' '+n1(h*.09)):'')}
function vMoon(x,y,r,bg){return '<circle class="g" cx="'+x+'" cy="'+y+'" r="'+r+'"/><circle class="'+(bg||"p")+'" cx="'+n1(x+r*.45)+'" cy="'+n1(y-r*.2)+'" r="'+n1(r*.92)+'"/>'}
function vCloud(x,y,s,c){return '<g'+vc(c)+'><ellipse cx="'+x+'" cy="'+y+'" rx="'+n1(28*s)+'" ry="'+n1(9*s)+'"/><ellipse cx="'+n1(x-12*s)+'" cy="'+n1(y-6*s)+'" rx="'+n1(13*s)+'" ry="'+n1(9*s)+'"/><ellipse cx="'+n1(x+9*s)+'" cy="'+n1(y-9*s)+'" rx="'+n1(15*s)+'" ry="'+n1(11*s)+'"/>'+vCut(c,'M'+n1(x-19*s)+' '+n1(y-3*s)+' q'+n1(1*s)+' '+n1(-8*s)+' '+n1(9*s)+' '+n1(-7*s)+' M'+n1(x+1*s)+' '+n1(y-7*s)+' q'+n1(3*s)+' '+n1(-9*s)+' '+n1(12*s)+' '+n1(-6*s)+' M'+n1(x-10*s)+' '+n1(y+4*s)+' h'+n1(20*s),1.1)+'</g>'}
function vBird(x,y,s,c){return '<path'+vc(c||"s")+' stroke-width="'+n1(1.6*s)+'" d="M'+n1(x-7*s)+' '+n1(y-2*s)+' Q'+n1(x-3*s)+' '+n1(y-5*s)+' '+x+' '+y+' Q'+n1(x+3*s)+' '+n1(y-5*s)+' '+n1(x+7*s)+' '+n1(y-2*s)+'"/>'}
function vStars(pts,c,cls){return pts.map((p,k)=>'<polygon class="'+(c||"p")+(cls?" "+cls:"")+'" style="animation-delay:'+(k*.37%2.6).toFixed(2)+'s" points="'+star(p[0],p[1],p[2]||3.2,(p[2]||3.2)*.4,4)+'"/>').join("")}
const vFlame=(x,y,s)=>'<g class="flame"><path class="g" d="M'+x+' '+n1(y-12*s)+' Q'+n1(x+5*s)+' '+n1(y-4*s)+' '+x+' '+y+' Q'+n1(x-5*s)+' '+n1(y-4*s)+' '+x+' '+n1(y-12*s)+'Z"/><path class="r" d="M'+x+' '+n1(y-6*s)+' Q'+n1(x+2.2*s)+' '+n1(y-2*s)+' '+x+' '+y+' Q'+n1(x-2.2*s)+' '+n1(y-2*s)+' '+x+' '+n1(y-6*s)+'Z"/></g>';
const vTorchH=(s)=>(x,y)=>'<path d="M'+x+' '+y+' l'+n1(-2*s)+' '+n1(-14*s)+' l'+n1(4*s)+' 0Z"/>'+vFlame(x,n1(y-13*s),s);
const vBanner=(x,y,h,c,r)=>'<path'+vc(c)+' d="M'+x+' '+y+' V'+(y-h)+' h1.6 V'+y+'Z"/><path class="'+(r||"r")+' vg-wave" d="M'+(x+1.6)+' '+(y-h)+' h18 l-5 6 l5 6 h-18Z"/>';
function vSpears(x0,x1,y,h,step,c){let s='';for(let x=x0;x<=x1;x+=step)s+='<path'+vc(c)+' d="M'+x+' '+y+' V'+(y-h)+' l2 -5 l2 5 V'+y+'Z"/>';return s}
function vBubbles(xs,y){return xs.map((x,k)=>'<circle class="sg vg-rise" stroke-width="1.4" style="animation-delay:'+(k*.6)+'s" cx="'+x+'" cy="'+y+'" r="'+(3+k%3*1.6)+'"/>').join("")}
function vCandle(x,y,s,c){return '<path class="'+(c||"ps")+'" stroke-width="1.2" d="M'+n1(x-2.5*s)+' '+y+' v'+n1(-12*s)+' h'+n1(5*s)+' v'+n1(12*s)+'Z"/>'+vFlame(x,n1(y-12.5*s),s*.8)}
/* a horse at a walk, facing right: y is the ground, and its back is 26 units up, where a rider sits (redrawn 26 Dec 2026) */
function vHorse(x,y,s,c,rear){return '<g'+vc(c)+' transform="translate('+x+' '+y+')'+(rear?' rotate(-24)':'')+' scale('+s+')"><path d="M-19 -22Q-16 -27.500 -8 -26Q2 -24.500 8 -26.500L7.500 -29L10.500 -29.500L10 -32.500L13 -33L13 -36L16 -37.500L15.500 -43.500L19.500 -40Q22.500 -40 24 -38L31.500 -31.500Q33.500 -29 31.800 -27Q29.800 -25.800 27.500 -27L24.500 -28.500Q22.500 -27.500 20.500 -28Q19.500 -24 18 -20Q17 -15.500 14.500 -13.500L15.200 -7.500L14.200 -1.800L16.800 0H11.600L12 -7.200L10.200 -13Q2 -11.600 -7 -13.500L-12 -12L-14.400 -7.600L-13 -1.800L-10.800 0H-15.900L-17.400 -7.600L-17.600 -13Q-20.500 -17 -19 -22Z"/><path d="M12 -16L20 -11.500L18.400 -5.400L20.400 -3.800L16 -3.800L16.600 -9.800L9 -12ZM-6.500 -15L-8.600 -8L-6.600 -1.800L-4.600 0H-9.400L-11.400 -8L-13 -15ZM-18 -24Q-26.500 -23 -25.500 -12Q-25 -7 -27.500 -3.500Q-21 -6 -21.300 -12Q-21.400 -17 -17 -19Z"/></g>'}
const vProp=(sc,label,svg)=>'<g class="vg-prop" data-prop="'+sc+'" tabindex="0" role="button" aria-label="'+esc(label)+'">'+svg+'</g>';
const vInk=()=>'<rect x="0" y="0" width="'+VW+'" height="'+VH+'"/>';
const vRain=()=>{let s='<g class="vg-rain">';for(let k=0;k<26;k++){const x=(k*37)%480,y=(k*23)%90;s+='<path class="sp" stroke-width="1" d="M'+x+' '+y+' l-4 12"/>'}return s+'</g>'};

/* ---- the 29 pictures ---- */
const VIG={
 "1.1":{m:"storm",a:"Three witches on a hill in thunder and lightning, a storm cloud rolling over them.",d:()=>vInk()+vRain()+'<path class="g vg-bolt" d="M300 0 L284 40 L296 40 L272 92 L312 34 L298 34 L316 0Z"/>'+vCloud(110,26,1.6,"p vg-drift")+vCloud(400,20,1.2,"p vg-drift2")+vGround(118,8,"p",1.3)+'<g class="vg-cast">'+vWitch(170,122,62,"p")+vWitch(214,120,74,"p")+vWitch(258,122,62,"p")+'</g>'+
  vProp("1.1","A grey shape crouched by the rock",'<g><ellipse class="" cx="398" cy="113" rx="9" ry="6"/><circle cx="406" cy="106" r="4.6"/><path d="M403 103 l1 -4 l2 3Z M408 102 l2 -3 l0 4Z"/><path class="s" stroke-width="2" d="M389 112 q-7 -2 -6 -9"/><circle class="g" cx="407.5" cy="105.5" r="1.1"/></g>')+'<path class="p" d="M370 120 q16 -16 40 -6 q10 4 12 10Z"/>'},
 "1.2":{m:"battle",a:"A camp near the battlefield: banners, spears, a wounded captain and King Duncan; on a far wall, a traitor’s head on a spike.",d:()=>vGround(122,5,"",2)+vSpears(18,120,122,46,9,"")+'<path class="r" d="M0 122 Q120 108 240 122Z" opacity=".55"/>'+vBanner(60,80,38,"","r")+vBanner(130,90,30,"","g")+
  vFig(250,122,58,{crown:1,cape:1})+vFig(300,122,52,{arm:"out",left:1})+'<path class="r" d="M296 76 h8 v4 h-8Z"/>'+vCastle(370,122,96,28,"")+
  vProp("1.2","A small dark shape above the far wall",'<path class="s" stroke-width="1.6" d="M436 94 V72"/><circle cx="436" cy="70" r="4"/><path class="r" d="M434 74 q2 4 4 0Z"/>')},
 "1.3":{m:"heath",a:"Macbeth and Banquo on the heath; the witches vanish like bubbles into the air. Far off, a tiny boat sails on the sea.",d:()=>'<path class="sg" stroke-width="1.2" d="M0 96 H480" opacity=".6"/>'+vGround(110,10,"",1)+vFig(150,124,60,{arm:"fwd"})+vFig(200,124,56,{})+
  '<g class="tc-wit" opacity=".85">'+vWitch(310,112,40,"")+vWitch(340,108,46,"")+vWitch(372,112,40,"")+'</g>'+vBubbles([310,330,350,372,392],98)+
  vProp("1.3","A sieve sailing on the far water",'<g class="vg-bob"><rect class="hit" x="424" y="74" width="44" height="28"/><path d="M428 88 h34 q-2 12 -17 12 q-15 0 -17 -12Z"/><path class="g" d="M426 86 h38 v3.4 h-38Z"/><g class="p"><circle cx="433" cy="92.6" r="1.05"/><circle cx="438" cy="92.6" r="1.05"/><circle cx="443" cy="92.6" r="1.05"/><circle cx="448" cy="92.6" r="1.05"/><circle cx="453" cy="92.6" r="1.05"/><circle cx="458" cy="92.6" r="1.05"/><circle cx="436" cy="96.4" r="1.05"/><circle cx="441" cy="96.4" r="1.05"/><circle cx="446" cy="96.4" r="1.05"/><circle cx="451" cy="96.4" r="1.05"/><circle cx="456" cy="96.4" r="1.05"/></g><path class="s" stroke-width="1.4" d="M445 86 V74"/><path d="M445.8 75 L456 83 H445.8Z"/></g>')},
 "1.4":{m:"court",a:"The palace at Forres: Duncan on his throne, under a red canopy, names Malcolm heir; Macbeth turns away under the stars.",d:()=>'<rect x="0" y="0" width="480" height="58"/>'+vStars([[40,16],[96,30,2.6],[150,12],[214,26,2.4],[262,10],[330,22],[380,12,2.6],[440,32]],"p","vg-tw")+'<path d="M0 58 H480 V150 H0Z" class="p"/>'+
  '<path d="M150 58 V128 M190 58 V128 M290 58 V128 M330 58 V128" class="s" stroke-width="7"/>'+vFloor(128,"p")+'<path class="r" d="M200 58 h80 v13 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8Z"/><path d="M216 122 V86 l24 -12 l24 12 V122 h9 v6 h-66 v-6Z"/><path class="p" d="M223 119 V90 l17 -8.6 l17 8.6 V119Z"/>'+vFig(240,122,42,{crown:1})+vFig(312,128,44,{left:1,arm:"fwd"})+vFig(362,128,46,{left:1})+vFig(392,128,44,{left:1,arm:"fwd"})+vFig(80,128,58,{left:1,arm:"up"})+
  vProp("1.4","A star that does not want to be seen",'<polygon class="g vg-hide" points="'+star(118,46,5,2,5)+'"/>')+'<path d="M0 128 H480" class="s" stroke-width="2"/>'},
 "1.5":{m:"dusk",a:"Inverness castle at dusk. Lady Macbeth reads the letter at a window; a raven on the battlements.",d:()=>'<circle class="r" cx="380" cy="64" r="34" opacity=".55"/>'+vGround(130,4,"",3)+vCastle(150,130,220,70,"",{tower:1,win:"g",gate:true})+
  '<path class="g" d="M196 84 h18 v22 h-18Z"/>'+vFig(205,106,20,{skirt:1,c:"",arm:"fwd",held:(x,y)=>'<path class="p" d="M'+x+' '+(y-3)+' h5 v4 h-5Z"/>'})+
  vProp("1.5","A raven on the battlements, croaking",'<g transform="translate(363 40.4) scale(1.1)"><rect class="hit" x="-22" y="-27" width="60" height="29"/><path d="M-19 -3 L-10 -10.4 Q-8 -19.6 2 -20.4 Q6 -24.4 12.4 -24.4 Q17.6 -24.2 20.4 -21.6 L28 -18.8 L19.8 -17.4 L25.6 -14.2 L17.6 -14.2 L15.8 -11.6 L14.4 -13.2 L13 -10 L11.6 -11.6 Q10 -5.4 2 -4.6 L-7 -4.6 Q-12 -4.2 -15 -2.6 L-20.4 0Z"/><circle class="p" cx="13.4" cy="-20.4" r="1.3"/><path class="s" stroke-width="1.6" d="M0 -5 L-1 0 M4 -5 L5 0 M-3.4 0 h10"/><path class="s" stroke-width="1.3" d="M31 -20.4 q2.4 2.4 0 5 M35 -23 q4 5 0 10"/></g>')},
 "1.6":{m:"day",a:"Inverness in fair weather. Duncan and Banquo admire the castle; martlets wheel round its walls.",d:()=>'<polygon class="g" points="'+star(70,40,22,14,12)+'"/>'+vGround(128,4,"",1.1)+vCastle(200,128,210,70,"",{tower:1,gate:true})+
  '<g class="vg-fly">'+vBird(150,40,1.2)+vBird(176,30,1)+vBird(130,58,.9)+'</g>'+vFig(90,128,52,{crown:1,arm:"fwd"})+vFig(132,128,50,{})+vFig(252,128,34,{skirt:1,arm:"out",left:1})+
  vProp("1.6","A martlet’s nest hanging under the battlements",'<g><rect class="hit" x="404" y="50" width="32" height="36"/><path d="M409 66 H429 Q429 81 417 82 Q409.5 82 409.5 75Z"/><path class="sp" stroke-width=".9" d="M411 70.5 q8 1.4 16.5 -.6 M411 75.5 q6 1.2 12.5 -.4"/><circle cx="415" cy="62.6" r="2.7"/><circle cx="422.6" cy="62" r="2.7"/><path class="g" d="M416.6 61.4 l4.4 -3.4 l-1.6 3.6 l2 1.8Z M424.2 60.8 l4.4 -3.4 l-1.6 3.6 l2 1.8Z"/><circle class="p" cx="414.4" cy="61.8" r=".7"/><circle class="p" cx="422" cy="61.2" r=".7"/></g>')},
 "1.7":{m:"feast",a:"Inside the castle, torches burn while servants carry dishes to the feast. Macbeth stands alone, arguing with himself.",d:()=>'<path d="M0 0 H480 V150 H0Z" class="p"/><path d="M0 0 H480 V24 H0Z"/>'+[60,180,300,420].map(x=>'<path d="M'+(x-26)+' 24 Q'+x+' 2 '+(x+26)+' 24Z" class="p"/>').join("")+vFloor(132,"p")+
  '<path class="s" stroke-width="3" d="M120 70 l0 18 M360 70 l0 18"/>'+vFlame(120,70,1.2)+vFlame(360,70,1.2)+vFig(40,132,44,{arm:"fwd",held:(x,y)=>'<ellipse cx="'+x+'" cy="'+(y-2)+'" rx="8" ry="3"/>'})+vFig(76,132,44,{arm:"fwd",held:(x,y)=>'<ellipse cx="'+x+'" cy="'+(y-2)+'" rx="8" ry="3"/>'})+
  vFig(250,132,64,{arm:"low"})+'<g class="vg-drift" opacity=".75"><path class="g" d="M300 50 q20 -10 40 2 q-14 2 -20 10Z"/><circle class="g" cx="304" cy="46" r="4"/></g>'+
  vProp("1.7","A cat staring at a fish",'<g><ellipse cx="420" cy="128" rx="8" ry="5.5"/><circle cx="428" cy="122" r="4"/><path d="M425 119 l1 -4 l2 3Z M430 118 l2 -3 l0 4Z"/><path class="s" stroke-width="1.8" d="M412 127 q-6 -1 -5 -8"/><path class="g" d="M440 129 q6 -5 12 0 l4 -3 v6 l-4 -3 q-6 5 -12 0Z"/></g>')+'<path d="M0 132 H480" class="s" stroke-width="2"/>'},
 "2.1":{m:"night",a:"A courtyard at night with no moon. Banquo and Fleance carry a torch; Macbeth faces a dagger hanging in the air.",d:()=>vInk()+vStars([[60,20],[160,14],[420,24],[300,10]],"p","vg-tw")+vFloor(130,"p")+'<path class="sp" stroke-width="2" d="M150 130 V70 Q190 40 230 70 V130" opacity=".6"/>'+
  vFig(70,130,52,{c:"p",arm:"up",held:vTorchH(1.4)})+vFig(100,130,36,{c:"p"})+'<g class="tc-mac">'+vFig(330,130,62,{c:"p",arm:"fwd"})+'</g>'+
  '<g class="tc-dag"><g class="vg-bob"><path class="g" d="M386 56 l3 -6 l3 6 v26 l-3 8 l-3 -8Z"/><path class="g" d="M380 56 h18 v3 h-18Z"/><path class="r" d="M386 74 l6 -1 v9 l-3 8 l-3 -8Z"/></g></g>'+
  vProp("2.1","A glint of something precious",'<polygon class="g" points="'+star(190,122,5,2.2,4)+'"/><polygon class="p" points="'+star(190,122,2,1,4)+'"/>')},
 "2.2":{m:"night",a:"A dark room at night. Lady Macbeth waits by a door left ajar; an owl watches from a beam above.",d:()=>vInk()+'<path class="p" d="M0 30 H480 V36 H0Z"/>'+'<path class="g" d="M300 132 V60 h40 V132Z" opacity=".9"/><path class="r" d="M300 132 V60 h12 V132Z"/>'+
  vFig(200,132,58,{c:"p",skirt:1,arm:"out"})+vFloor(132,"p")+'<path class="r" d="M318 140 q4 -6 8 0 q-4 4 -8 0Z M340 144 q3 -5 6 0 q-3 3 -6 0Z"/>'+
  vProp("2.2","Two round eyes on the beam",'<g class="vg-owl"><ellipse class="p" cx="100" cy="24" rx="11" ry="14"/><circle cx="96" cy="20" r="3.4"/><circle cx="105" cy="20" r="3.4"/><circle class="g" cx="96" cy="20" r="1.3"/><circle class="g" cx="105" cy="20" r="1.3"/><path d="M99 25 l1.5 3 l1.5 -3Z"/></g>')},
 "2.3":{m:"dawn",a:"The castle gate in the grey morning. The drunken Porter fumbles with his key while someone knocks and knocks.",d:()=>'<rect class="r" x="0" y="0" width="480" height="40" opacity=".25"/>'+vCastle(140,132,220,96,"",{}) +'<g class="vg-knock"><path class="p" d="M200 132 V70 Q250 34 300 70 V132Z"/><path class="s" stroke-width="2" d="M216 132 V60 M233 132 V52 M250 132 V50 M267 132 V52 M284 132 V60"/><circle class="sr" stroke-width="3" cx="270" cy="96" r="6"/></g>'+
  vFig(100,132,52,{arm:"out",held:(x,y)=>'<path class="g" d="M'+x+' '+y+' h10 v3 h-3 v3 h-3 v-3 h-4Z"/>'})+'<path class="g" d="M68 132 l3 -14 h6 l3 14Z" opacity=".9"/>'+vFloor(132)+
  vProp("2.3","A small iron by the wall",'<g><path d="M392 132 l4 -8 h16 l6 8Z"/><path class="s" stroke-width="2" d="M398 124 q2 -7 10 -7 q4 0 4 7"/></g>')},
 "2.4":{m:"eclipse",a:"Outside the castle, the morning stays dark: an eclipsed sun, an owl striking at a falcon, and Duncan’s horses gone wild.",d:()=>'<polygon class="g" points="'+star(390,40,34,22,14)+'"/><circle class="r" cx="390" cy="40" r="20"/><circle cx="393" cy="38" r="19"/>'+vGround(128,6,"",2.2)+
  '<g class="vg-strike"><g transform="translate(190 29) scale(.9)"><path d="M-3 -4 C-8 -12 -18 -14 -27 -8 C-23 -8 -21 -5 -23 -2 C-19 -3 -17 0 -18 3 C-12 1 -7 0 -3 3Z"/><path d="M-2 -6 C-4 -16 -12 -22 -23 -22 C-19 -18 -19 -15 -16 -12 C-13 -13 -9 -10 -5 -8Z"/><ellipse transform="rotate(35)" cx="2" cy="0" rx="6.4" ry="9.6"/><circle cx="6" cy="-9" r="5.4"/><path d="M2.6 -13.4 L1.8 -19.6 L6.6 -14.4Z"/><path d="M7 -14.2 L10.6 -19.4 L10.8 -12.8Z"/><circle class="p" cx="4.4" cy="-9.4" r="1.7"/><circle class="p" cx="8.4" cy="-9.4" r="1.7"/><circle cx="4.8" cy="-9.4" r=".8"/><circle cx="8.8" cy="-9.4" r=".8"/><path class="p" d="M6.2 -8 L5.4 -5.8 L7.4 -6.6Z"/><path class="s" stroke-width="1.6" d="M2 8 L9.6 14 M9.6 14 L15.4 13.4 M9.6 14 L14.4 17.4 M9.6 14 L10.6 19"/></g></g><g transform="translate(238 47) scale(.9)"><path d="M-14 3 C-10 -2 0 -4 8 -3 C10 -6 14 -6.4 15.4 -3.4 L19.6 -1.4 Q20.2 1 17.4 1 L15 0.4 C14 3 8 4.6 0 5.4 C-6 6 -11 5 -14 3Z"/><path d="M-12 3.6 L-24 1 L-24.6 6.2 L-21.4 6 L-23.6 10 L-12 6Z"/><path d="M2 -2 C0 -10 -6 -18 -17 -23.6 C-12.6 -15 -9 -8 -6.4 -1Z"/><path d="M4 -3 C6 -11.6 12 -18 21 -20.6 C17 -13 13 -8 9.6 -2.6Z"/><circle class="p" cx="12.4" cy="-3.6" r=".9"/></g>'+
  vFig(60,128,50,{})+vFig(92,128,54,{arm:"fwd"})+
  vProp("2.4","Two horses rearing against each other",'<g><rect class="hit" x="240" y="54" width="134" height="76"/><g transform="translate(272 128) scale(.78)"><path d="M20 -48 C24 -47.6 28 -46.2 30.6 -44.8 Q34 -43.2 32.8 -40.4 Q31.6 -38.8 29.6 -39.4 C26 -39.4 23 -38.6 20 -37Z"/><path d="M30 -41.2 L33 -40 L31.4 -29.8 L28.4 -30.4Z"/><path d="M28.2 -30.2 L31.4 -29.8 L33 -25.6 L29 -24.4 L27.4 -27.8Z"/><path d="M2 -28 C2 -22 0 -18 -1.2 -14.5 L0.8 -5 L1.2 -3.2 L1 -1 L0.4 0 L7.6 0 L6.4 -2.2 L5.4 -4.8 L2.4 -12.5 C5 -17 7 -22 9 -30Z"/><path d="M-17 -26 C-17 -21 -16 -16 -14.5 -13 L-9.8 -5 L-9.4 -3.4 L-9.8 -1 L-10.6 0 L-3 0 L-4.2 -2.2 L-5.4 -4.8 L-8.6 -12.6 C-5 -16 -2 -19 0 -22Z"/><path d="M-14 -34 C-6 -42 2 -52 10 -58 C9 -66 13 -76 21 -81.5 C22 -83 23 -84.5 24.8 -84.8 Q28 -83 30.1 -78.7 C32 -76 34 -74 35.8 -71.8 C38.500 -70.200 41 -68 42 -65.600 C42.800 -63 41.800 -61 39.800 -60.500 Q37.600 -60.200 36 -61.400 C34 -62.600 32.600 -63.400 31.200 -63.800 Q27 -62.800 23.600 -66 C22.400 -62 25 -58 26 -52 C28 -48 26 -44 22 -42 C14 -36 6 -28 0 -22 L-8 -20 C-19 -24 -19 -30 -14 -34Z"/><path d="M20.6 -82 Q19.4 -88 21.8 -91 Q24.6 -88.5 25.4 -85Z"/><path d="M24 -85 Q25 -89.6 28.2 -90.6 Q29 -87 28.6 -83.6Z"/><path d="M21 -81 Q13 -87 7 -80 Q13 -81 17 -77Z"/><path d="M16.5 -76 Q8 -80 2 -71 Q9 -72 13 -68Z"/><path d="M13 -70 Q5 -71 0 -61 Q7 -63 10.5 -60Z"/><path d="M10.5 -64 Q3 -62 0 -52 Q6 -56 9 -54Z"/><path d="M22.6 -83.5 Q27 -86.5 30 -82 Q26 -82.5 23 -80Z"/><path d="M-14 -36 C-22 -38 -30 -34 -34 -26 C-37 -20 -36 -14 -40 -9 C-36 -11 -33 -12 -32 -15 C-33 -20 -32 -24 -26 -26 C-22 -27 -19 -27 -14 -29Z"/><path d="M-20 -30 C-26 -31 -30 -26 -31.6 -20 C-33 -14 -32 -8 -34 -3 C-30 -6 -28 -9 -27 -13 C-27.5 -18 -26 -23 -22 -26Z"/><path d="M18 -54 C25 -54 31 -53 35 -51.8 Q39.6 -50.6 38.4 -47.4 Q37 -45.6 34.6 -45.8 C28 -45 24 -43.5 20 -41Z"/><path d="M35.2 -49.6 L38.8 -48.6 L37.6 -38.2 L34.8 -38.6Z"/><path d="M34.6 -38.8 L37.6 -38.2 L39.2 -33.8 L35.4 -32.4 L33.8 -35.4Z"/><ellipse class="p" cx="27.6" cy="-78.8" rx=".95" ry=".62"/><circle class="p" cx="39.6" cy="-65.4" r=".75"/></g><g transform="translate(339 128) scale(-.78 .78)"><path d="M20 -48 C24 -47.6 28 -46.2 30.6 -44.8 Q34 -43.2 32.8 -40.4 Q31.6 -38.8 29.6 -39.4 C26 -39.4 23 -38.6 20 -37Z"/><path d="M30 -41.2 L33 -40 L31.4 -29.8 L28.4 -30.4Z"/><path d="M28.2 -30.2 L31.4 -29.8 L33 -25.6 L29 -24.4 L27.4 -27.8Z"/><path d="M2 -28 C2 -22 0 -18 -1.2 -14.5 L0.8 -5 L1.2 -3.2 L1 -1 L0.4 0 L7.6 0 L6.4 -2.2 L5.4 -4.8 L2.4 -12.5 C5 -17 7 -22 9 -30Z"/><path d="M-17 -26 C-17 -21 -16 -16 -14.5 -13 L-9.8 -5 L-9.4 -3.4 L-9.8 -1 L-10.6 0 L-3 0 L-4.2 -2.2 L-5.4 -4.8 L-8.6 -12.6 C-5 -16 -2 -19 0 -22Z"/><path d="M-14 -34 C-6 -42 2 -52 10 -58 C9 -66 13 -76 21 -81.5 C22 -83 23 -84.5 24.8 -84.8 Q28 -83 30.1 -78.7 C32 -76 34 -74 35.8 -71.8 C38.500 -70.200 41 -68 42 -65.600 C42.800 -63 41.800 -61 39.800 -60.500 Q37.600 -60.200 36 -61.400 C34 -62.600 32.600 -63.400 31.200 -63.800 Q27 -62.800 23.600 -66 C22.400 -62 25 -58 26 -52 C28 -48 26 -44 22 -42 C14 -36 6 -28 0 -22 L-8 -20 C-19 -24 -19 -30 -14 -34Z"/><path d="M20.6 -82 Q19.4 -88 21.8 -91 Q24.6 -88.5 25.4 -85Z"/><path d="M24 -85 Q25 -89.6 28.2 -90.6 Q29 -87 28.6 -83.6Z"/><path d="M21 -81 Q13 -87 7 -80 Q13 -81 17 -77Z"/><path d="M16.5 -76 Q8 -80 2 -71 Q9 -72 13 -68Z"/><path d="M13 -70 Q5 -71 0 -61 Q7 -63 10.5 -60Z"/><path d="M10.5 -64 Q3 -62 0 -52 Q6 -56 9 -54Z"/><path d="M22.6 -83.5 Q27 -86.5 30 -82 Q26 -82.5 23 -80Z"/><path d="M-14 -36 C-22 -38 -30 -34 -34 -26 C-37 -20 -36 -14 -40 -9 C-36 -11 -33 -12 -32 -15 C-33 -20 -32 -24 -26 -26 C-22 -27 -19 -27 -14 -29Z"/><path d="M-20 -30 C-26 -31 -30 -26 -31.6 -20 C-33 -14 -32 -8 -34 -3 C-30 -6 -28 -9 -27 -13 C-27.5 -18 -26 -23 -22 -26Z"/><path d="M18 -54 C25 -54 31 -53 35 -51.8 Q39.6 -50.6 38.4 -47.4 Q37 -45.6 34.6 -45.8 C28 -45 24 -43.5 20 -41Z"/><path d="M35.2 -49.6 L38.8 -48.6 L37.6 -38.2 L34.8 -38.6Z"/><path d="M34.6 -38.8 L37.6 -38.2 L39.2 -33.8 L35.4 -32.4 L33.8 -35.4Z"/><ellipse class="p" cx="27.6" cy="-78.8" rx=".95" ry=".62"/><circle class="p" cx="39.6" cy="-65.4" r=".75"/></g></g>')},
 "3.1":{m:"court",a:"The throne room at Forres. A crown rests on a cushion; through the door, Banquo rides out.",d:()=>'<path d="M0 0 H480 V20 H0Z"/>'+vBeams(20)+'<path d="M40 132 V40 Q80 10 120 40 V132Z" class="g" opacity=".25"/>'+vHorse(80,124,.8,"")+vFig(78,104,22,{})+
  '<path d="M196 132 V70 l10 -14 h68 l10 14 V132Z"/><path class="p" d="M212 132 V78 h56 V132Z"/><path class="r" d="M216 108 h48 v8 h-48Z"/><path class="g" d="M226 108 l-2 -16 l9 8 l7 -12 l7 12 l9 -8 l-2 16Z"/>'+
  vFig(370,132,60,{crown:1,arm:"fwd"})+vFloor(132)+
  vProp("3.1","A rod lying beside the throne",'<g><path class="g" d="M290 130 l40 -6 l1 3 l-40 6Z"/><circle class="g" cx="333" cy="124.5" r="3.4"/></g>')},
 "3.2":{m:"night",a:"Night falls in the palace. Scorpions scuttle across the floor; a bat flits past the window.",d:()=>vInk()+'<path class="p" d="M60 30 h70 v70 h-70Z"/>'+vMoon(96,62,14,"")+'<path class="s" stroke-width="3" d="M95 30 v70 M60 65 h70"/>'+
  vFig(250,132,60,{c:"p",crown:1,arm:"fwd"})+vFig(310,132,52,{c:"p",skirt:1,crown:1})+vFloor(132,"p")+
  '<g class="vg-flit"><path class="p" d="M170 40 l-12 -6 l4 6 l-6 2 l14 2 l4 -4 l4 4 l14 -2 l-6 -2 l4 -6 l-12 6Z"/></g>'+
  '<g class="r"><path d="M150 140 q6 -6 12 0 l4 -3 q2 -6 -2 -8"/><ellipse cx="156" cy="140" rx="6" ry="3"/><ellipse cx="400" cy="142" rx="6" ry="3"/><path class="sr" stroke-width="1.6" d="M406 142 q8 -2 6 -10 q-1 -3 -4 -2"/></g>'+
  vProp("3.2","Something humming in the dark",'<g class="vg-hum"><ellipse class="g" cx="430" cy="58" rx="6" ry="4"/><path class="sp" stroke-width="1" d="M426 54 q4 -6 8 0"/><path class="sg" stroke-width="1" d="M420 58 q-4 -2 -6 0 M440 58 q4 -2 6 0" opacity=".7"/></g>')},
 "3.3":{m:"dusk",a:"A park at dusk with the last streaks of daylight. Murderers wait in the trees; a torch falls, and Fleance runs.",d:()=>'<path class="r" d="M0 70 H480 V82 H0Z" opacity=".35"/><path class="g" d="M0 82 H480 V88 H0Z" opacity=".5"/>'+[30,80,420,456].map((x,k)=>vTree(x,128,70+k%2*14,"")).join("")+vGround(128,3,"",1.4)+
  vFig(150,128,50,{arm:"out"})+vFig(186,128,50,{arm:"up"})+vFig(240,128,52,{left:1})+'<g class="vg-run">'+vFig(360,128,34,{arm:"out"})+'</g>'+
  vProp("3.3","A torch on the ground, still smoking",'<g><rect class="hit" x="258" y="86" width="50" height="44"/><path d="M262 127.2 L290 117.4 L291.4 121 L263.4 130.6Z"/><path class="sp" stroke-width="1" d="M270 124.6 l1.2 3.2 M276 122.6 l1.2 3.2"/><path d="M289 114.6 L297 112 L298.6 120.4 L291.2 123Z"/><path class="g" d="M292 114.6 L297 113 L298 118.6 L293 120.2Z"/><circle class="r" cx="295.4" cy="116.6" r="1.7"/><path class="s vg-smoke" stroke-width="2.4" d="M297 110 q-5 -5 1 -9 q6 -4 0 -9 q-5 -4 1 -8" opacity=".85"/></g>')+'<rect class="tc-dark" x="0" y="0" width="480" height="150"/>'},
 "3.4":{m:"feast",a:"The banqueting hall: a long table set for a feast, candles burning, and one seat left empty.",d:()=>'<path d="M0 0 H480 V18 H0Z"/>'+vBeams(18)+[110,210,290,390].map((x,k)=>vShield(x,46,1.05,k%2)).join("")+'<path d="M40 108 H440 V116 H40Z"/><path d="M50 116 v20 h4 v-20Z M426 116 v20 h4 v-20Z"/>'+
  [90,170,250,330].map(x=>vCandle(x,108,1.1)).join("")+[70,120,210,280,370,410].map((x,k)=>vFig(x,108,30,{crown:k===3})).join("")+
  '<path d="M150 136 V86 l5 -8 h22 l5 8 V136Z" class="ps" stroke-width="2"/><g class="vg-ghost tc-gho"><circle class="g" cx="166" cy="84" r="6" opacity=".45"/><path class="g" d="M156 104 Q156 92 166 92 Q176 92 176 104Z" opacity=".45"/></g>'+
  vProp("3.4","A raised cup",'<g><path class="g" d="M298 96 h10 l-2 8 h-6Z"/><path class="g" d="M302 104 h2 v4 h-2Z M298 108 h10 v1.6 h-10Z"/></g>')+vFloor(136)},
 "3.5":{m:"night",a:"The heath by night. Hecate, goddess of witchcraft, rides a cloud under a crescent moon.",d:()=>vInk()+vStars([[40,30],[120,14],[220,40],[300,18],[450,40]],"p","vg-tw")+vMoon(380,46,26,"vg-ink")+'<path class="p" d="M0 130 Q120 116 240 128 T480 124 V150 H0Z"/>'+vCut("p",'M24 138 q8 -3 16 0 M96 135 q6 -2 13 0 M160 140 q9 -3 18 0 M236 138 q7 -2 12 0 M290 141 q8 -3 17 0 M436 137 q8 -3 16 0 M60 144 q8 -3 16 0 M348 143 q6 -2 13 0')+
  '<g class="vg-drift">'+vCloud(180,96,1.7,"p")+vFig(184,86,40,{c:"p",crown:1,skirt:1,arm:"up"}).replace(/<path class="g"/,'<path class="r"')+'</g>'+vWitch(330,130,36,"p")+vWitch(360,128,40,"p")+vWitch(392,130,36,"p")+
  vProp("3.5","A drop hanging from the moon’s horn",'<path class="g vg-drop" d="M366 70 q4 6 0 10 q-4 -4 0 -10Z"/>')},
 "3.6":{m:"grey",a:"Two lords talk quietly in a castle room; through the window, a messenger angel flies south towards England.",d:()=>'<path class="p" d="M0 0 H480 V150 H0Z"/><path d="M0 0 H480 V150 H0Z" opacity=".12"/>'+'<path d="M300 20 h140 v90 h-140Z" class="g" opacity=".35"/><path class="s" stroke-width="4" d="M370 20 v90 M300 65 h140"/><path class="s" stroke-width=".8" opacity=".55" d="M300 42 l23 -22 M300 88 l70 -68 M324 110 l46 -45 M300 65 l46 45 M300 42 l70 68 M323 20 l47 45 M370 42 l23 -22 M370 88 l70 -68 M394 110 l46 -45 M370 65 l46 45 M370 42 l70 68 M393 20 l47 45"/>'+vShield(60,56,1.2,1)+'<path d="M140 110 h34 v4 h-4 v18 h-3 v-18 h-20 v18 h-3 v-18 h-4Z"/>'+vCandle(157,110,1,"p")+
  vFig(120,132,58,{arm:"fwd"})+vFig(190,132,56,{left:1})+vFloor(132)+
  vProp("3.6","Something with wings, flying south",'<g class="vg-fly"><path class="g" d="M402 40 q-10 -10 -22 -6 q10 2 14 8 q-12 -2 -18 4 q12 0 18 2Z"/><circle class="g" cx="404" cy="42" r="3"/></g>')},
 "4.1":{m:"cave",a:"The witches’ cavern: the cauldron boils, and a line of eight kings passes like shadows.",d:()=>vInk()+'<path class="p" d="M0 0 Q240 50 480 0 V12 Q240 64 0 12Z"/>'+vCut("",'M20 141 q9 -3 18 0 M74 145 q8 -2 15 0 M118 139 q7 -3 14 0 M168 143 q9 -3 18 0 M300 141 q8 -3 16 0 M352 144 q10 -3 19 0 M404 138 q7 -2 14 0 M440 145 q8 -3 16 0 M40 60 l5 -7 M58 66 l4 -6 M424 60 l-5 -7 M402 67 l-4 -6 M150 72 l3 -6 M318 74 l-3 -6')+
  '<path class="p" d="M200 132 Q190 96 210 88 H270 Q290 96 280 132Z"/><path class="r" d="M206 92 h68 v4 h-68Z"/>'+vBubbles([220,236,252,268],86)+vFlame(220,140,1.2)+vFlame(240,140,1.5)+vFlame(260,140,1.2)+
  [0,1,2,3,4,5,6,7].map(k=>'<g class="tc-king" style="--i:'+k+'" opacity="'+(1-k*.08)+'">'+vFig(310+k*20,120-k*3,40-k*2.4,{c:"p",crown:1})+'</g>').join("")+vWitch(60,132,50,"p")+vWitch(100,132,54,"p")+vWitch(140,132,46,"p")+
  vProp("4.1","A glass the last king carries",'<g><rect class="hit" x="452" y="64" width="28" height="46"/><path class="g" d="M465.6 86 h3.4 l.4 14 h-4.2Z"/><circle class="g" cx="467.4" cy="77" r="9.6"/><circle class="p" cx="467.4" cy="77" r="7.2"/><path  d="M461.6 80.6 v-3.78 l1.35 1.728 l1.35 -2.268 l1.35 2.268 l1.35 -1.728 v3.78Z"/><path  d="M467 78.6 v-2.8 l1 1.28 l1 -1.68 l1 1.68 l1 -1.28 v2.8Z"/><path  d="M471.4 76.8 v-2.1 l0.75 0.96 l0.75 -1.26 l0.75 1.26 l0.75 -0.96 v2.1Z"/><path class="sg" stroke-width="1" d="M462.4 72.6 q2 -2.6 5 -3"/></g>')},
 "4.2":{m:"home",a:"Lady Macduff’s home at Fife: a mother and her son between the fire and the window, a small bird’s nest outside.",d:()=>'<path class="p" d="M0 0 H480 V150 H0Z"/>'+'<path d="M280 24 h120 v80 h-120Z"/><path class="g" d="M290 34 h100 v60 h-100Z" opacity=".6"/>'+vTree(330,94,46,"")+'<path d="M22 132 V74 h-5 v-6 h76 v6 h-5 V132 h-14 V96 q-19 -16 -38 0 V132Z"/>'+vCut("",'M22 78 H88 M28 86 h9 M74 86 h9 M27 98 h6 M77 98 h7 M28 110 h5 M78 112 h6 M27 122 h6 M77 124 h7')+'<path d="M42 132 l22 -5 l1.4 3 M46 127 l22 5 v2"/>'+vFlame(55,129,1.7)+
  vFig(140,132,58,{skirt:1,arm:"out"})+vFig(180,132,34,{arm:"up"})+vFloor(132)+
  vProp("4.2","A wren guarding her nest",'<g><rect class="hit" x="352" y="46" width="40" height="42"/><path class="s" stroke-width="2.2" d="M390 82 Q376 80 352 84"/><path d="M360 72 q12 11 25 0Z"/><path class="sp" stroke-width=".8" d="M362.6 74.4 q10 4 20 0"/><ellipse cx="372" cy="65.6" rx="7" ry="5.4"/><circle cx="365.4" cy="62" r="3.6"/><path d="M362.4 61.6 l-5.4 1 l5.2 1.4Z"/><path d="M376.6 64 L381.4 51.6 L384.6 52.8 L380.6 66.6Z"/><circle class="p" cx="364.6" cy="61" r=".85"/><path class="s" stroke-width="1.1" d="M370.6 70.6 l-.6 3 M374 70.6 l.4 3"/></g>')},
 "4.3":{m:"court",a:"The English court: pillars, a royal banner, and two exiled Scots talking long into the night.",d:()=>'<path d="M0 0 H480 V18 H0Z"/>'+vBeams(18)+[40,110,370,440].map(x=>'<path d="M'+(x-9)+' 18 h18 v6 h-4 V126 h4 v6 h-18 v-6 h4 V24 h-4Z"/>').join("")+
  '<path class="r" d="M210 22 h60 v58 l-30 -12 l-30 12Z"/><path class="g" d="M232 34 l8 10 l8 -10 v18 h-16Z"/>'+vFig(190,132,58,{arm:"fwd"})+vFig(290,132,60,{left:1,arm:"low"})+vFloor(132)+
  vProp("4.3","A gold coin on a ribbon",'<g><path class="sr" stroke-width="1.4" d="M150 60 q8 14 16 0"/><circle class="g" cx="158" cy="76" r="5"/><circle class="p" cx="158" cy="76" r="2"/></g>')},
 "5.1":{m:"night",a:"A dark corridor at night. Lady Macbeth walks in her sleep with a taper; the Doctor and Gentlewoman watch.",d:()=>vInk()+vFloor(132,"p")+[60,420].map(x=>'<path class="p" d="M'+(x-20)+' 132 V50 Q'+x+' 30 '+(x+20)+' 50 V132Z" opacity=".22"/>').join("")+
  '<g class="tc-lad">'+vFig(230,132,62,{c:"p",skirt:1,arm:"fwd",held:(x,y)=>vCandle(x,y,1)})+'</g>'+vFig(370,132,52,{c:"p"})+vFig(404,132,48,{c:"p",skirt:1})+
  vProp("5.1","An open notebook",'<g><path class="g" d="M340 104 l9 -3 l9 3 v10 l-9 -3 l-9 3Z"/><path class="sr" stroke-width=".8" d="M342 106 l6 -2 M342 108.6 l6 -2 M351 104 l5 1.6"/></g>')},
 "5.2":{m:"march",a:"The Scottish thanes march to join Malcolm’s army, banners and drums at the front.",d:()=>vGround(130,4,"",1.7)+[0,1,2,3,4].map(k=>vFig(80+k*52,130,48,{arm:k%2?"fwd":"up",held:k%2?null:(x,y)=>'<path class="s" stroke-width="1.8" d="M'+x+' '+y+' V'+(y-24)+'"/><path class="r vg-wave" d="M'+x+' '+(y-24)+' h14 l-4 5 l4 5 h-14Z"/>'})).join("")+
  '<ellipse cx="370" cy="118" rx="14" ry="10" class="r"/><path class="s" stroke-width="2" d="M360 96 l8 14 M382 96 l-8 14"/>'+vFig(400,130,46,{arm:"out"})+
  vProp("5.2","A small physic bottle",'<g><path class="g" d="M444 130 q-8 -4 -6 -12 q2 -6 6 -6 h2 q4 0 6 6 q2 8 -6 12Z"/><path class="g" d="M443 110 h4 v-4 h-4Z"/><path class="r" d="M440 122 h10 v4 h-10Z"/></g>')},
 "5.3":{m:"autumn",a:"Inside Dunsinane, Macbeth calls for his armour as a yellow leaf falls past the window.",d:()=>'<path class="p" d="M0 0 H480 V150 H0Z"/><path d="M0 0 H480 V24 H0Z"/>'+vBeams(24)+'<path d="M280 30 h120 v80 h-120Z" opacity=".15"/>'+vTree(340,110,64,"")+
  '<g class="vg-fall"><path class="g" d="M320 40 q8 -6 12 4 q-6 6 -12 -4Z"/></g><g class="vg-fall" style="animation-delay:2.4s"><path class="g" d="M360 34 q8 -6 12 4 q-6 6 -12 -4Z"/></g>'+
  vFig(150,132,64,{crown:1,arm:"out"})+vFig(220,132,46,{left:1})+vFloor(132)+
  vProp("5.3","Armour waiting on a stand",'<g><path class="s" stroke-width="2" d="M60 132 V80"/><path d="M48 84 h24 l-2 26 h-20Z"/><path d="M52 72 q8 -10 16 0 v8 h-16Z"/><path class="p" d="M56 76 h8 v2 h-8Z"/></g>')},
 "5.4":{m:"wood",a:"Birnam Wood: soldiers cut branches to carry before them, so the army will look like a moving forest.",d:()=>'<g class="vg-sway">'+[30,70,110,150,190,230,270,310,350,390,430,465].map((x,k)=>vTree(x,124,60+(k%3)*16,"")).join("")+'</g>'+vGround(124,3,"",2)+
  vFig(200,140,40,{c:"p",arm:"up"})+vFig(260,140,40,{c:"p",arm:"up"})+
  vProp("5.4","A freshly cut bough",'<g transform="translate(0 7)"><rect class="hit" x="286" y="112" width="60" height="30"/><path class="sp" stroke-width="3" d="M292 136 Q312 128 340 122"/><path class="sp" stroke-width="1.6" d="M306 131 l2 -9 M318 127 l5 -9 M326 125.4 l8 4 M314 129 l2 6"/><path class="p" transform="translate(307 122) rotate(-80)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(309 121) rotate(-40)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(323 118) rotate(-60)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(324 118) rotate(-10)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(334 129.4) rotate(20)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(339 122) rotate(-20)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(342 121) rotate(25)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(316 135) rotate(70)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><path class="p" transform="translate(298 131) rotate(-110)" d="M0 0 q4 -3.4 9 0 q-4 3.4 -9 0Z"/><circle class="g" cx="292" cy="136" r="2.6"/><circle class="r" cx="292" cy="136" r="1"/></g>')},
 "5.5":{m:"walls",a:"Dunsinane’s battlements with banners hung out. Far off, Birnam Wood begins to move; a cry is heard inside.",d:()=>'<g class="tc-wood"><g class="vg-march">'+[300,330,360,390,420,450].map((x,k)=>vTree(x,118,24+(k%2)*6,"")).join("")+'</g></g>'+vCastle(0,132,250,74,"",{tower:1,win:"r"})+
  [12,68,234].map(x=>vBanner(x,37,24,"","r")).join("")+vFig(97,60,34,{crown:1,arm:"fwd"})+vGround(131,2,"",1.2)+
  vProp("5.5","A tiny actor on a tiny stage",'<g><rect class="hit" x="60" y="90" width="56" height="44"/><path class="p" d="M63 92 h50 v40 h-50Z"/><path class="g" d="M67 96 h42 v28 h-42Z"/><path class="r" d="M67 96 h42 v4 q-5.25 5 -10.5 0 q-5.25 5 -10.5 0 q-5.25 5 -10.5 0 q-5.25 5 -10.5 0Z"/><path class="r" d="M67 100 q4 0 6 6 q-1 10 -2 18 h-4Z M109 100 q-4 0 -6 6 q1 10 2 18 h4Z"/><g class="vg-strut"><circle class="p" cx="88" cy="106" r="2.8"/><path class="p" d="M84.8 109.2 h6.4 l2 14.8 h-10.4Z"/><path class="sp" stroke-width="1.7" d="M90.6 110.6 l5 -5.4 M85.4 110.6 l-4.4 3"/></g></g>')},
 "5.6":{m:"march",a:"Before Dunsinane, the soldiers throw down their branches and the trumpets sound.",d:()=>vCastle(330,132,150,60,"",{tower:1})+vGround(132,2,"",1)+[60,100,140,180].map((x,k)=>vFig(x,132,46,{arm:"up"})).join("")+
  [42,84,126,164,204].map((x,k)=>'<path class="sp" stroke-width="1.6" d="M'+x+' '+(142+k%2*3)+' l24 -5 M'+(x+7)+' '+(140.5+k%2*3)+' l3 -6 M'+(x+12)+' '+(139.5+k%2*3)+' l6 3 M'+(x+15)+' '+(139+k%2*3)+' l2 -6"/>').join("")+
  vProp("5.6","A trumpet lifted high",'<g><path class="g" d="M240 82 l34 -12 l1 3 l-34 12Z"/><path class="g" d="M272 66 q10 2 8 12 l-6 -3Z"/>'+vFig(232,132,48,{arm:"up"})+'</g>')},
 "5.7":{m:"battle",a:"The battlefield: Macbeth fights on alone as smoke rises and Young Siward falls.",d:()=>'<path class="r" d="M0 40 Q120 10 240 34 T480 28 V60 H0Z" opacity=".3"/>'+vGround(130,5,"",2.5)+vSpears(300,470,130,36,14,"")+
  vFig(170,130,62,{crown:1,arm:"out",held:(x,y)=>'<path d="M'+x+' '+y+' l30 -16 l1 2 l-30 16Z"/>'})+'<path d="M90 130 l40 -6 l2 4 l-40 6Z"/>'+
  vProp("5.7","A bear chained to a stake",'<g><rect class="hit" x="226" y="80" width="70" height="52"/><path d="M233 130 V84 h5.4 V130Z"/><path class="g" d="M231.6 82 h8.2 v3.6 h-8.2Z"/><path class="sg" stroke-width="1.8" stroke-dasharray="2.4 1.4" d="M238.4 98 Q245 108 252.6 110"/><g transform="translate(272 130) scale(1.12)"><path d="M-26 -16.4 Q-25 -19.4 -21.6 -20.4 Q-19.6 -23 -17.4 -23.6 L-16.6 -27.4 Q-14.4 -28.6 -13 -26.2 Q-8 -30.8 -2 -31 Q8 -30 14 -26.6 Q20.6 -24 20.4 -16 L19.6 -4 L20 0 L13.4 0 L12.8 -8.6 L10.6 -7.6 L8 -9.2 L5.6 -7.4 L3 -9 L0.6 -7.4 L-2 -9 L-4.4 -7.6 L-6.6 -9 L-7.4 0 L-14 0 L-14.4 -9.6 Q-17.8 -12.6 -21 -13.4 Q-24.6 -14 -26 -16.4Z"/><circle class="p" cx="-18.6" cy="-20.2" r=".95"/><circle cx="-26" cy="-16.6" r="1.5"/></g><path class="r" d="M250.6 106.4 l4.6 -.4 l1 6.4 l-4.4 .8Z"/></g>')},
 "5.8":{m:"duel",a:"Macduff and Macbeth fight at last, swords crossed, under a blood-red sky.",d:()=>'<rect class="r" x="0" y="0" width="480" height="70" opacity=".35"/>'+vGround(132,4,"",3)+
  '<g class="tc-kin">'+vFig(190,132,64,{crown:1,arm:"fwd",held:(x,y)=>'<path d="M'+x+' '+y+' l34 -26 l2 2 l-34 26Z"/>'})+'</g><g class="tc-duf">'+vFig(290,132,64,{left:1,arm:"fwd",held:(x,y)=>'<path d="M'+x+' '+y+' l-34 -26 l-2 2 l34 26Z"/>'})+'</g>'+
  vProp("5.8","A painted board on a pole",'<g><path d="M70 132 V60 h3 V132Z"/><path class="g" d="M50 42 h44 v24 h-44Z"/><path class="sr" stroke-width="1.4" d="M56 50 h32 M56 56 h24"/></g>')},
 "5.9":{m:"dawn",a:"Sunrise over Dunsinane. Malcolm is hailed as King of Scotland.",d:()=>'<polygon class="g vg-sun" points="'+star(240,120,90,60,20,Math.PI/20)+'"/><rect class="p" x="0" y="118" width="480" height="32"/>'+vCastle(0,140,120,58,"")+
  '<path class="s" stroke-width="1.6" d="M0 140 H480"/>'+vCut("p",'M20 145 h16 M58 147 h10 M120 145 h20 M196 146 h12 M250 145 h18 M330 146 h14 M372 145 h9 M452 146 h15')+[180,210,270,300].map((x,k)=>vFig(x,140,44,{arm:"up"})).join("")+vFig(240,140,52,{crown:1})+'<path class="s" stroke-width="2" d="M150 140 V96"/><circle cx="150" cy="94" r="4"/>'+
  vProp("5.9","A large flat stone",'<g transform="translate(0 -2)"><path d="M400 142 l4 -10 h40 l4 10Z"/><path class="sp" stroke-width="1.2" d="M410 136 h28"/></g>')}
};
function vigSVG(sc){const V=VIG[sc];if(!V)return "";return '<svg class="glyph vig-svg" viewBox="0 0 '+VW+' '+VH+'" preserveAspectRatio="xMidYMid slice" role="group" aria-label="'+esc("Picture of "+sc+": "+V.a)+'" focusable="false"><g filter="url(#rough)">'+V.d()+'</g></svg>'}

/* ---- new scene glyphs (100 × 100, same press as the others) ---- */
Object.assign(GL,{
 stars:()=>'<polygon class="g" points="'+star(56,40,30,12,4)+'"/><polygon class="g" points="'+star(18,18,8,3.4,4)+'"/><polygon class="r" points="'+star(86,14,7,3,4)+'"/><path d="M6 88 Q4 70 20 68 Q22 52 40 56 Q50 40 66 52 Q84 48 86 64 Q98 66 96 88Z"/>',
 martlet:()=>'<path d="M8 52 Q12 44 24 43.6 Q44 43 62 47.6 L94 32 L73 52.4 L95 68 L62 56.6 Q44 61 24 60.4 Q12 60 8 52Z"/><path d="M32 46 Q54 20 92 6 Q68 28 54 48Z"/><path d="M38 58 Q52 72 78 88 Q62 68 52 56Z" opacity=".75"/><path d="M8.6 50.6 L1 52.4 L8.6 54Z"/><path class="r" d="M12 56 Q18 61.6 26 59.6 Q20 57.6 16 54Z"/><circle class="p" cx="17.4" cy="49.6" r="2.2"/>',
 hecate:()=>vMoon(56,40,30,"p")+'<path class="r" d="M30 64 q8 12 0 22 q-8 -10 0 -22Z"/><path d="M12 92 Q50 74 88 92Z"/>',
 wing:()=>'<path d="M90 30 Q60 4 22 18 Q44 22 54 34 Q28 28 10 44 Q36 42 52 48 Q30 56 22 74 Q50 62 70 50Z"/><circle class="g" cx="80" cy="34" r="8"/><path class="r" d="M6 84 h40 l-6 6 h-34Z"/>',
 yellowleaf:()=>'<path class="g" d="M50 6 Q86 30 70 70 Q60 88 50 94 Q40 88 30 70 Q14 30 50 6Z"/><path class="s" stroke-width="3" d="M50 12 V96 M50 36 L36 26 M50 50 L66 38 M50 64 L36 54"/><path class="r" d="M62 66 q6 4 4 10 q-6 -2 -4 -10Z"/>',
 trumpet:()=>'<path d="M8 44.6 L70 39 L70.6 46.4 L8.6 52Z"/><path d="M68 38.6 Q80 34 94 16 L95.4 70 Q80 50 68.6 47Z"/><circle cx="8.4" cy="48.2" r="5.6"/><circle class="p" cx="8.4" cy="48.2" r="2"/><path class="sp" stroke-width="2.4" d="M40 42 l.6 7.4"/><path class="r" d="M24 51 L58 47.8 L59.4 76 L50 69.6 L42 79.6 L34.6 71.4 L25.6 78Z"/><path class="g" d="M36 57 l5 -4.4 l5 4 l-5 7.6Z"/>',
 bear:()=>'<path d="M8 94 V18 h8 V94Z"/><path class="g" d="M5 14 h14 v6 h-14Z"/><path class="sg" stroke-width="3.4" stroke-dasharray="4 2.6" d="M16 44 Q24 60 34 62"/><g transform="translate(64 94) scale(1.42)"><path d="M-26 -16.4 Q-25 -19.4 -21.6 -20.4 Q-19.6 -23 -17.4 -23.6 L-16.6 -27.4 Q-14.4 -28.6 -13 -26.2 Q-8 -30.8 -2 -31 Q8 -30 14 -26.6 Q20.6 -24 20.4 -16 L19.6 -4 L20 0 L13.4 0 L12.8 -8.6 L10.6 -7.6 L8 -9.2 L5.6 -7.4 L3 -9 L0.6 -7.4 L-2 -9 L-4.4 -7.6 L-6.6 -9 L-7.4 0 L-14 0 L-14.4 -9.6 Q-17.8 -12.6 -21 -13.4 Q-24.6 -14 -26 -16.4Z"/><circle class="p" cx="-18.6" cy="-20.2" r="1"/><circle cx="-26" cy="-16.6" r="1.5"/></g><path class="r" d="M32.6 56.4 l7 -1.2 l2.2 9.6 l-6.8 1.4Z"/>'
});
const SCG={"1.1":"witches","1.2":"sword","1.3":"crownDotted","1.4":"stars","1.5":"letter","1.6":"martlet","1.7":"scale","2.1":"dagger","2.2":"sleep","2.3":"door","2.4":"eclipse","3.1":"fruitless","3.2":"scorpion","3.3":"torch","3.4":"chair","3.5":"hecate","3.6":"wing","4.1":"cauldron","4.2":"nest","4.3":"land","5.1":"candle","5.2":"robe","5.3":"yellowleaf","5.4":"trees","5.5":"snuff","5.6":"trumpet","5.7":"bear","5.8":"swords","5.9":"sunrise"};
function scGlyph(scid){return SCG[scid]||(evForScene(scid)||{}).glyph||"crown"}
/* the scene a timeline event is mainly about */
const EVSC={4:"1.4",6:"1.6",18:"4.2",21:"5.2",23:"5.8"};
function evScene(e){return EVSC[e.id]||e.sc.split("–")[0]}

/* ================= STAGE 3 · THE PROPS TABLE ================= */
/* One prop hidden in every scene picture. [scene, prop, quotation, speaker, note] */
const PROPS=[
 ["1.1","Gray-Malkin, the grey cat","I come, Gray-Malkin.","First Witch","A familiar: an evil spirit in animal form that serves a witch. King James described such spirits in his <i>Daemonologie</i> (1597). The witches answer their familiars’ calls and leave, so they too take orders. From whom?"],
 ["1.2","A traitor’s head","And fixed his head upon our battlements.","Captain","Macdonald’s head ends up on Duncan’s walls. In 5.9 Macbeth’s head is carried on stage. The play is framed by two traitors’ heads, and the hero of the first is the traitor of the second."],
 ["1.3","The sieve","But in a sieve I’ll thither sail, / And like a rat without a tail, / I’ll do, I’ll do, and I’ll do.","First Witch","In 1590 the North Berwick witches were accused of sailing in sieves to raise storms against King James’s ship. Yet this witch admits ‘his bark cannot be lost’: she can torment the sailor, not sink him. Their power has limits. Keep that in mind when you judge what they do to Macbeth."],
 ["1.4","The star that hides","Stars, hide your fires, / Let not light see my black and deep desires.","Macbeth","Macbeth asks heaven not to watch. Light and dark become the play’s moral code: one scene later his wife calls on ‘thick night’ in almost the same words. She has not yet heard him say it."],
 ["1.5","The raven","The raven himself is hoarse / That croaks the fatal entrance of Duncan / Under my battlements.","Lady Macbeth","Ravens were birds of ill omen, believed to foretell death. This one is hoarse from croaking: she talks as if Duncan’s death is already announced, before anything has been decided."],
 ["1.6","The martlet’s nest","Hath made his pendent bed, and procreant cradle","Banquo","Banquo admires a castle where birds nest safely and ‘The air is delicate’. The audience knows it is a trap. Hold on to the nest: it comes back, broken, at Macduff’s castle in 4.2."],
 ["1.7","The poor cat","Like the poor cat i’th’ adage?","Lady Macbeth","The proverb: the cat wanted the fish but would not wet its paws. She turns his conscience into a joke about a timid cat. Her mockery may work on him better than any argument."],
 ["2.1","Duncan’s diamond","This diamond he greets your wife withal, / By the name of most kind hostess","Banquo","Duncan’s last act is a gift to the woman planning his death, and Banquo hands it to Macbeth minutes before the dagger speech. Macbeth takes the gift and goes on with the plan."],
 ["2.2","The owl","it was the owl that shrieked, / The fatal bellman, which gives the stern’st good night.","Lady Macbeth","The bellman rang outside a condemned prisoner’s cell on the night before execution. It startles her (‘Hark, peace’), though she is quick to explain it."],
 ["2.3","The tailor’s goose","Come in, tailor; here you may roast your goose.","The Porter","A tailor’s ‘goose’ was the iron he heated to press cloth. The Porter plays the gatekeeper of hell, letting in sinners, including an ‘equivocator’: probably a jab at the Jesuit Henry Garnet, tried after the Gunpowder Plot in 1606."],
 ["2.4","Duncan’s horses","’Tis said they eat each other.","Old Man","With the king murdered, the whole of nature seems to rebel. The finest horses in Scotland turn cannibal: perhaps a picture of what its nobles are about to do to one another."],
 ["3.1","The barren sceptre","Upon my head they placed a fruitless crown / And put a barren sceptre in my gripe","Macbeth","Crown and sceptre, but no child to pass them on. Macbeth has the throne and now wants to choose who comes after him, so he decides that Banquo and Fleance must die."],
 ["3.2","The beetle","The shard-born beetle, with his drowsy hums, / Hath rung night’s yawning peal","Macbeth","His language turns lush and drowsy as he hints at a murder he will not name. The night images now belong to him, not to his wife: he has taken over her part."],
 ["3.3","The struck-out torch","Who did strike out the light?","Third Murderer","In the dark the murderers do only half the job, and Fleance escapes. Darkness was meant to hide the crime; here it saves the prophecy."],
 ["3.4","The raised cup","I drink to the general joy o’the whole table, / And to our dear friend Banquo, whom we miss","Macbeth","He toasts the man he has just had killed, and the ghost appears. The lie told for show calls up the very thing it hides."],
 ["3.5","The vaporous drop","Upon the corner of the moon / There hangs a vaporous drop profound","Hecate","Hecate will distil this drop into spirits that make Macbeth over-confident, because ‘security / Is mortals’ chiefest enemy’. Many scholars think Thomas Middleton added her scenes."],
 ["3.6","The holy angel","Some holy angel / Fly to the court of England and unfold / His message ere he come","Lennox","Scotland can only be rescued from outside. Lennox turns politics into prayer: the English king is ‘the most pious Edward’, while Macbeth is called a ‘tyrant’."],
 ["4.1","The eighth king’s glass","And yet the eighth appears, who bears a glass / Which shows me many more","Macbeth","The mirror shows Banquo’s line stretching on beyond the stage, towards King James, who believed he was Banquo’s heir. Macbeth sees a future he can never own."],
 ["4.2","The wren","the poor wren, / The most diminutive of birds, will fight, / Her young ones in her nest, against the owl.","Lady Macduff","She says a tiny bird would do what her husband has not. The owl that shrieked at Duncan’s death returns as the predator. Is Macduff a coward or a patriot? The play makes him answer in 4.3."],
 ["4.3","The golden stamp","Hanging a golden stamp about their necks, / Put on with holy prayers","Malcolm","English kings were believed to cure scrofula, ‘the king’s evil’, by touch, and gave each sufferer a gold coin. James I kept up the custom. The good king heals his country; the tyrant makes it sick."],
 ["5.1","The Doctor’s notes","I will set down what comes from her, to satisfy my remembrance the more strongly.","Doctor","He writes down a confession nobody intended to make. ‘Infected minds / To their deaf pillows will discharge their secrets.’ What she hid while awake, she tells in her sleep."],
 ["5.2","The medicine","Meet we the medicine of the sickly weal","Caithness","Scotland is the patient, Malcolm the cure, and the thanes offer their own blood as the purge. In Act 5 the disease imagery makes Macbeth the sickness."],
 ["5.3","The armour","I’ll fight, till from my bones my flesh be hacked. / Give me my armour.","Macbeth","He calls for his armour too early, then half-takes it off, then calls again. The fearless soldier of 1.2 is still in there, fighting without hope."],
 ["5.4","Birnam bough","Let every soldier hew him down a bough / And bear’t before him","Malcolm","A sensible piece of camouflage fulfils an impossible-sounding prophecy. The witches told the truth, but not the whole truth."],
 ["5.5","The poor player","Life’s but a walking shadow, a poor player, / That struts and frets his hour upon the stage","Macbeth","An actor said this on a stage. In the middle of a performance Macbeth calls life a bad performance: the play reminds us it is a play, and that every part ends."],
 ["5.6","The trumpet","Make all our trumpets speak, give them all breath, / Those clamorous harbingers of blood and death.","Macduff","A rhyming couplet like a fanfare. Noise, colour and order: Malcolm’s army sounds united, while Macbeth has just been left almost alone."],
 ["5.7","The bear’s stake","They have tied me to a stake; I cannot fly, / But bear-like I must fight the course.","Macbeth","In bear-baiting a chained bear fought dogs for a paying crowd, at Paris Garden, close to the Globe. The king now sees himself as an animal on show."],
 ["5.8","The painted sign","We’ll have thee, as our rarer monsters are, / Painted upon a pole, and underwrit, / ‘Here may you see the tyrant’.","Macduff","Freak-shows hung painted signs outside their booths. Macduff offers Macbeth his life as a sideshow. Macbeth chooses to fight: ‘Lay on, Macduff’."],
 ["5.9","The Stone of Scone","Whom we invite to see us crowned at Scone.","Malcolm","Scottish kings were crowned at Scone on the Stone of Destiny. Edward I took it to Westminster in 1296; it went back to Scotland in 1996, and south again for the coronation of 2023. The play ends where Macbeth’s reign began: ‘He is already named, and gone to Scone / To be invested’ (2.4)."]
];
const PROPI={};PROPS.forEach((p,i)=>{PROPI[p[0]]=i});
function propsFound(){try{return new Set(JSON.parse(lsGet("lf-props")||"[]"))}catch(e){return new Set()}}
let toastT=null;
function toast(glyph,kicker,title,html,actions){const box=$("#egg");
 box.innerHTML='<div class="egg-g">'+G(glyph)+'</div><div class="egg-t"><p class="mono">'+kicker+'</p><h3>'+esc(title)+'</h3><div class="egg-x">'+html+'</div>'+(actions?'<div class="q-actions egg-acts">'+actions+'</div>':"")+'</div><button type="button" class="x" data-eggclose aria-label="Close">×</button>';
 box.hidden=false;box.classList.remove("in");void box.offsetWidth;box.classList.add("in");clearTimeout(eggTimer);clearTimeout(toastT);
 const arm=()=>{clearTimeout(toastT);toastT=setTimeout(()=>{if(!box.matches(":hover")&&!box.contains(document.activeElement))box.hidden=true;else arm()},14000)};arm()}
function propCard(sc,fresh){const p=PROPS[PROPI[sc]];if(!p)return;const f=propsFound();
 toast(SCG[sc]||"crown",fresh?"Prop found · "+f.size+" of "+PROPS.length+" on the table":"From the props table · "+sc,p[1],
  '<blockquote>‘'+verse(p[2])+'’</blockquote><p class="mono" style="color:var(--ink-3)">'+esc(p[3])+' · '+sc+'</p><p>'+p[4]+'</p>',
  '<button type="button" class="btn" data-propread="'+sc+'">Find it in the play →</button>')}
let lastProp=[0,""];
function findProp(sc,el){const now=Date.now();if(lastProp[1]===sc&&now-lastProp[0]<500)return;lastProp=[now,sc];const f=propsFound(),fresh=!f.has(sc);f.add(sc);lsSet("lf-props",JSON.stringify([...f]));
 document.querySelectorAll('.vg-prop[data-prop="'+sc+'"]').forEach(g=>g.classList.add("found"));
 if(el&&!calm()){el.classList.remove("got");void el.getBoundingClientRect();el.classList.add("got")}
 propCard(sc,fresh);document.querySelectorAll(".vig-n").forEach(x=>x.textContent=f.size);
 if(fresh&&f.size===PROPS.length)setTimeout(curtainCall,1600);
 if(S.view==="home")renderPropsTable()}
/* the figure under each picture */
function vigHTML(sc,where){if(!VIG[sc])return "";const f=propsFound(),p=PROPS[PROPI[sc]];
 return '<figure class="vig vig-'+where+(["storm","night","cave"].includes(VIG[sc].m)?" night":"")+'" data-sc="'+sc+'">'+vigSVG(sc)+
 '<figcaption><span class="vig-sc">'+sc+'</span><span class="vig-hint">'+(f.has(sc)?'<button type="button" class="linkish" data-propcard="'+sc+'">'+esc(p[1])+'</button> is on the props table':'One prop from the play is hidden in this picture.')+' <span class="vig-cnt"><b class="vig-n">'+f.size+'</b>/'+PROPS.length+'</span></span></figcaption></figure>'}
/* props table on the title page */
function propsTableHTML(){const f=propsFound();
 return '<div class="props" id="props-table"><p class="lab">The props table</p><h3>'+f.size+' of '+PROPS.length+' props found</h3><p class="porter-intro">Every scene picture hides one object from the play. Find it, tap it, and it goes on the table with its line and why it matters.'+(f.size===PROPS.length?' The table is full. <button type="button" class="linkish" data-curtain>Take another bow</button>':'')+'</p>'+
 '<ol class="pt-grid">'+PROPS.map(p=>{const got=f.has(p[0]);return '<li><button type="button" class="pt'+(got?" got":"")+'" '+(got?'data-propcard="'+p[0]+'"':'data-propgo="'+p[0]+'"')+' title="'+(got?esc(p[1]):"Not found yet: look in the picture for "+p[0])+'">'+G(got?SCG[p[0]]:"crown")+'<span class="pt-sc">'+p[0]+'</span><span class="pt-n">'+(got?esc(p[1]):"?")+'</span></button></li>'}).join("")+'</ol></div>'}
function renderPropsTable(){const t=$("#props-table");if(t)t.outerHTML=propsTableHTML()}
function curtainCall(){const cast=["crown","witches","sword","flower","dagger","nest","land","candle","sunrise"];
 cast.forEach((g,k)=>setTimeout(()=>spawn("walker",G(g),1,9000,()=>({bottom:"4vh",width:"64px"})),k*420));
 egg("curtain","sunrise","Curtain call","<p>Every prop is on the table. The players come out to bow, and so should you.</p><p>Tap ‘Take another bow’ on the props table whenever you like.</p>")}

/* ================= STAGE 3 · GAME DATA ================= */
/* The Equivocator: [statement, true?, why, event, level] — some are true, some ‘lie like truth’ */
const EQV=[
 ["The witches tell Macbeth to murder Duncan.",0,"They only predict; they never tell him to kill. The word ‘murder’ comes from Macbeth himself, in his aside: ‘My thought, whose murder yet is but fantastical’.",3,1],
 ["Duncan is murdered offstage.",1,"We never see the killing. We hear it through Macbeth’s and Lady Macbeth’s terrified whispers in 2.2, which makes it worse.",9,1],
 ["Lady Macbeth stabs Duncan herself.",0,"She says she would have, ‘Had he not resembled / My father as he slept’. Macbeth does the killing.",9,1],
 ["Fleance escapes when Banquo is murdered.",1,"‘Fly, good Fleance, fly, fly, fly.’ The torch goes out and he gets away, so the witches’ prophecy for Banquo survives.",15,1],
 ["Macduff’s wife and children are killed on Macbeth’s orders.",1,"After the apparitions tell him to ‘Beware Macduff’, he has the whole household killed at Fife (4.2).",18,1],
 ["Everyone at the banquet can see Banquo’s ghost.",0,"Only Macbeth sees it. To the lords he is shouting at an empty chair.",16,1],
 ["Lady Macbeth walks in her sleep and tries to wash blood from her hands.",1,"5.1: ‘Out, damned spot: out, I say.’ The Gentlewoman has seen her do it for a quarter of an hour.",20,1],
 ["Malcolm is king at the end of the play.",1,"The last word of the play is his, and the lords hail him: ‘Hail, King of Scotland’.",24,1],
 ["Macbeth kills Macduff in the final fight.",0,"Macduff kills Macbeth and brings on his head in 5.9.",23,1],
 ["The play begins with the witches.",1,"Thunder, lightning, three witches. We hear Macbeth’s name before we see him.",1,1],
 ["Macbeth’s castle is at Inverness.",1,"Duncan stays the night at Inverness (1.6) and never leaves it.",6,1],
 ["Malcolm and Donalbain both escape to England.",0,"Malcolm goes to England; Donalbain says ‘To Ireland, I’. Splitting up makes them harder to kill.",11,1],
 ["Macbeth sees a dagger in the air before he kills Duncan.",1,"‘Is this a dagger which I see before me’ (2.1). It even seems to drip with blood.",8,1],
 ["The witches tell Banquo he will be king.",0,"They say he will ‘get kings, though thou be none’: father to kings, never king himself.",3,1],
 ["‘Is this a dagger which I see before me’ is spoken by Lady Macbeth.",0,"Macbeth, alone, in 2.1, just before the murder.",8,2],
 ["Macbeth kills Duncan’s two servants the morning after the murder.",1,"He blames his ‘fury’. Killing them silences the only people who might have said they were drugged.",11,2],
 ["Lady Macbeth fears her husband is ‘too full o’th’ milk of human kindness’.",1,"1.5, as she reads his letter. She thinks he is too gentle to take the quick way to the crown.",5,2],
 ["Macbeth plans Banquo’s murder without telling his wife the details.",1,"‘Be innocent of the knowledge, dearest chuck’ (3.2). The partnership is already breaking.",14,2],
 ["Banquo’s ghost appears twice at the banquet.",1,"It enters, vanishes, and returns just as Macbeth toasts ‘our dear friend Banquo, whom we miss’.",16,2],
 ["The bloody child tells Macbeth that none of woman born can harm him.",1,"The Second Apparition: ‘none of woman born / Shall harm Macbeth’. It sounds like a guarantee. It is a riddle.",17,2],
 ["Malcolm tells Macduff that his wife and children have been killed.",0,"Ross brings the news, and at first cannot bring himself to say it.",19,2],
 ["In England, Malcolm pretends to be wicked to test Macduff.",1,"He claims to be lustful, greedy and worse than Macbeth, to see whether Macduff is a spy. Macduff’s despair convinces Malcolm that he is honest.",19,2],
 ["Lady Macbeth dies on stage.",0,"Her death happens offstage: a cry of women, then Seyton’s report. Malcolm later reports that she is thought to have taken her own life ‘by self and violent hands’.",22,2],
 ["Macbeth’s reply to his wife’s death begins ‘She should have died hereafter’.",1,"5.5. ‘Hereafter’ was the witches’ word for his future as king.",22,2],
 ["Birnam Wood seems to move because soldiers carry branches as camouflage.",1,"Malcolm’s order in 5.4. A practical trick fulfils a supernatural promise.",22,2],
 ["Macduff was ‘from his mother’s womb / Untimely ripped’.",1,"Born by Caesarean section, so not ‘born’ in the usual sense. The promise had a gap in it.",23,2],
 ["Macduff kills Young Siward.",0,"Macbeth kills him in single combat in 5.7, which convinces Macbeth his charm still works.",23,2],
 ["Duncan calls Macbeth ‘O valiant cousin, worthy gentleman’.",1,"1.2. Duncan trusts the man who will kill him; the Captain has just described Macbeth cutting a man open.",2,2],
 ["Macbeth’s last speech ends ‘And damned be him, that first cries, “Hold, enough”’.",1,"5.8. He fights knowing the prophecy has betrayed him. Courage or despair?",23,2],
 ["The Old Man reports that a falcon was killed by a mousing owl.",1,"2.4. A lesser bird kills a greater one, just as a subject has killed his king.",12,2],
 ["The traitor Thane of Cawdor dies defiantly, refusing to confess.",0,"He confessed and repented: ‘Nothing in his life / Became him like the leaving it’. Duncan has trusted a traitor, and is about to trust another.",4,2],
 ["When the witches hail Macbeth as Thane of Cawdor, Duncan has already given him the title.",1,"Duncan grants it in 1.2. The prophecy is already true when it is spoken: the witches know, or see, what Macbeth doesn’t.",3,3],
 ["Macbeth’s first line in the play echoes the witches.",1,"‘So foul and fair a day I have not seen.’ He speaks their language before he has met them.",3,3],
 ["The witches usually speak in the same iambic pentameter as the nobles.",0,"Their chants are mostly shorter four-beat lines that rhyme (‘Double, double, toil and trouble’). They sound different from everyone else.",17,3],
 ["The Porter speaks in prose.",1,"Comic and low-status characters often speak prose. The switch from Macbeth’s verse in 2.2 is part of the shock.",11,3],
 ["Lady Macbeth speaks in prose in the sleepwalking scene.",1,"Her controlled verse of Acts 1 and 2 has collapsed into broken prose: the form shows the mind.",20,3],
 ["King James I wrote a book about witchcraft.",1,"<i>Daemonologie</i>, 1597. He had attended witch trials himself.",1,3],
 ["In Holinshed’s Chronicles, Shakespeare’s source, Banquo helps Macbeth kill Duncan.",1,"In Holinshed Banquo is an accomplice. Shakespeare makes him innocent, probably because King James claimed descent from him.",13,3],
 ["The real Macbeth ruled Scotland for about seventeen years.",1,"From 1040 to 1057, by most accounts reasonably well. Shakespeare squeezes the reign into what feels like a few months.",21,3],
 ["The ‘equivocator’ in the Porter’s speech is often linked to the Gunpowder Plot trials.",1,"The Jesuit Henry Garnet defended equivocation at his trial in 1606, shortly before the play was written.",11,3],
 ["‘Weïrd’ in ‘the weïrd sisters’ means odd or strange.",0,"It comes from Old English ‘wyrd’, fate. The weïrd sisters are the sisters of fate, which is far more frightening than ‘odd’.",3,3],
 ["Many scholars think Shakespeare added the Hecate scenes late in his career.",0,"Many think they were added by Thomas Middleton, whose play <i>The Witch</i> contains the songs the Folio calls for.",17,3],
 ["After 3.4, Lady Macbeth appears on stage only once more: sleepwalking.",1,"Her last waking scene is the banquet. The next time we see her, in 5.1, she is asleep, watched by a Doctor and a Gentlewoman she does not know are there.",20,3],
 ["The image of ‘a naked new-born babe’ is used by Lady Macbeth to persuade her husband.",0,"It is Macbeth’s image of pity, in his 1.7 soliloquy. Her baby image is the opposite: dashing out its brains.",7,3],
 ["Malcolm calls the Macbeths ‘this dead butcher, and his fiend-like queen’.",1,"5.9. It is the winner’s verdict. Is it the play’s?",24,3],
 ["When Birnam Wood begins to move, Macbeth decides to surrender.",0,"‘At least we’ll die with harness on our back’: he arms and goes out to fight.",22,3],
 ["Macbeth says ‘I am in blood / Stepped in so far’ after he has seen the ghost.",1,"3.4, after the banquet. Going back would be as hard as going on, so he goes on.",16,3],
 ["Banquo dies without speaking.",0,"His last words are to his son: ‘Fly, good Fleance, fly, fly, fly. / Thou mayst revenge.’",15,3],
 ["The play contains more scenes in Act 5 than in any other act.",1,"Nine short scenes, cutting between Dunsinane and the advancing army, speed the play towards its end.",21,3],
 ["Lady Macbeth claims she has ‘given suck’ to a child.",1,"1.7: ‘I have given suck, and know / How tender ’tis to love the babe that milks me.’ We never learn what happened to that child.",7,3]
];
/* Double, double: echo pairs for King level [quote A, sc, quote B, sc, connection] */
const ECHO2=[
 ["Fair is foul, and foul is fair","1.1","So foul and fair a day I have not seen.","1.3","Macbeth’s first words repeat the witches before he has met them."],
 ["look like the innocent flower, / But be the serpent under’t","1.5","There the grown serpent lies; the worm that’s fled","3.4","The serpent hides first under a flower; later Macbeth sees serpents everywhere."],
 ["A little water clears us of this deed.","2.2","What, will these hands ne’er be clean?","5.1","Confidence in 2.2, despair in 5.1: the water never worked."],
 ["Macbeth does murder sleep","2.2","You lack the season of all natures, sleep.","3.4","The murdered sleep never comes back to either of them."],
 ["Stars, hide your fires","1.4","Come thick night","1.5","Husband and wife both call on darkness, a scene apart."],
 ["When you durst do it, then you were a man","1.7","Are you a man?","3.4","The same taunt, but by the banquet it no longer works."],
 ["what’s done, is done","3.2","What’s done, cannot be undone.","5.1","Her brisk dismissal comes back, in her sleep, as a lament."],
 ["that shalt be king hereafter","1.3","She should have died hereafter","5.5","The witches’ promised future ends in a word about death."],
 ["why do you dress me / In borrowed robes?","1.3","like a giant’s robe / Upon a dwarfish thief","5.2","The clothes of power never fit him."],
 ["For brave Macbeth (well he deserves that name)","1.2","Of this dead butcher","5.9","From the hero’s epithet to the tyrant’s."],
 ["fixed his head upon our battlements","1.2","Th’usurper’s cursèd head","5.9","A traitor’s head is displayed near the start (1.2) and at the end (5.9)."],
 ["Thou shalt get kings, though thou be none","1.3","Upon my head they placed a fruitless crown","3.1","Banquo’s promise is Macbeth’s torment."],
 ["Will all great Neptune’s ocean wash this blood / Clean from my hand?","2.2","All the perfumes of Arabia will not sweeten this little hand.","5.1","His guilt is ocean-sized from the start; hers arrives later, and smells."],
 ["unsex me here","1.5","But I must also feel it as a man","4.3","Two ideas of manhood: hers rejects feeling, Macduff’s includes it."],
 ["There’s no art / To find the mind’s construction in the face","1.4","Your face, my thane, is as a book, where men / May read strange matters","1.5","Duncan cannot read faces; Lady Macbeth reads her husband’s at once."],
 ["she has light by her continually","5.1","Out, out, brief candle","5.5","The candle she cannot sleep without goes out with her."],
 ["I am in blood / Stepped in so far","3.4","Here’s the smell of the blood still.","5.1","Both are trapped in blood: he wades on, she cannot wash it off."]
];
/* Diagnose the line: [line, technique, target words, why it works, scene, level] */
const DIAG=[
 ["O, full of scorpions is my mind, dear wife","Metaphor",["scorpions"],"The scorpions are already inside him. Stinging, crawling, poisonous thoughts he cannot escape.","3.2",1],
 ["Look like the innocent flower, / But be the serpent under’t","Imperative",["Look","be"],"Two commands: Lady Macbeth directs her husband as if he were an actor.","1.5",1],
 ["Look like the innocent flower, / But be the serpent under’t","Antithesis",["flower","serpent"],"Innocent flower against hidden serpent: appearance against reality, and an echo of the serpent in Eden.","1.5",3],
 ["Fly, good Fleance, fly, fly, fly","Repetition",["fly"],"Four ‘fly’s in one line. Banquo spends his last breath on saving his son, which keeps the prophecy alive.","3.3",1],
 ["Out, out, brief candle","Metaphor",["candle"],"Life is a candle: short, flickering, easily snuffed. It is also the candle his wife carried.","5.5",1],
 ["Life’s but a walking shadow, a poor player","Metaphor",["shadow","player"],"Life is an actor strutting for an hour, then forgotten. Spoken by an actor, on a stage.","5.5",1],
 ["There the grown serpent lies; the worm that’s fled","Metaphor",["serpent","worm"],"Banquo is the grown snake, Fleance the young worm whose venom will come later. People become vermin to him.","3.4",1],
 ["But screw your courage to the sticking place","Imperative",["screw"],"A command with a mechanical image: courage is wound tight until it locks, perhaps like a crossbow string, or a peg on a lute.","1.7",1],
 ["Your face, my thane, is as a book, where men / May read strange matters","Simile",["as","book"],"His face is as readable as a book: his guilt shows, so she must teach him to hide it.","1.5",1],
 ["We have scorched the snake, not killed it","Metaphor",["snake"],"The danger is hurt, and still alive. Banquo and Fleance are the snake that will recover and strike.","3.2",1],
 ["Will all great Neptune’s ocean wash this blood / Clean from my hand?","Hyperbole",["Neptune’s","ocean","great"],"All the ocean for a little blood: the exaggeration measures his guilt.","2.2",2],
 ["The multitudinous seas incarnadine, / Making the green, one red","Hyperbole",["multitudinous","seas","incarnadine"],"His hand would turn every sea red. A line of long, Latin-sounding words, then a line of short, plain ones.","2.2",2],
 ["He that’s coming / Must be provided for","Euphemism",["provided"],"‘Provided for’ sounds like hospitality, but it means murder, a word she avoids.","1.5",2],
 ["The deep damnation of his taking off","Euphemism",["taking","off"],"‘Taking off’ softens killing into removal, but ‘deep damnation’ around it gives the game away.","1.7",2],
 ["The deep damnation of his taking off","Alliteration",["deep","damnation"],"Heavy ‘d’ sounds toll like a bell. He hears the consequence before the act.","1.7",2],
 ["The night has been unruly","Pathetic fallacy",["unruly"],"The weather mirrors the murder: the night itself has broken the rules.","2.3",2],
 ["This castle hath a pleasant seat","Dramatic irony",["pleasant"],"Duncan admires the house where he will die. We know; he doesn’t.","1.6",2],
 ["And pity, like a naked new-born babe, / Striding the blast","Personification",["pity","striding"],"Pity becomes a newborn child riding the storm: helpless and yet unstoppable, the force that should stop him.","1.7",2],
 ["Was the hope drunk / Wherein you dressed yourself?","Personification",["drunk"],"His ambition was a drunk who has now sobered up. She mocks his courage as last night’s bravado.","1.7",2],
 ["Light thickens","Metaphor",["thickens"],"Light cannot really thicken. The metaphor makes the dusk feel dense, like fog or blood.","3.2",2],
 ["And yet dark night strangles the travelling lamp","Personification",["strangles"],"Night strangles the sun: nature commits a murder to match Duncan’s.","2.4",2],
 ["why do you dress me / In borrowed robes?","Metaphor",["borrowed","robes"],"Titles are clothes: Cawdor’s belongs to someone else. The image will grow into ‘a giant’s robe’.","1.3",2],
 ["Hear it not, Duncan, for it is a knell / That summons thee to heaven, or to hell.","Rhyming couplet",["knell","hell"],"A rhyme seals the decision and ends the scene like a door slamming.","2.1",2],
 ["Meet we the medicine of the sickly weal","Metaphor",["medicine","sickly"],"Scotland is a sick body and Malcolm its cure: the disease imagery of Act 5.","5.2",2],
 ["He was a gentleman on whom I built / An absolute trust.","Dramatic irony",["absolute","trust"],"Duncan says this about the old traitor Cawdor, and at that moment the new Cawdor walks in.","1.4",2],
 ["So foul and fair a day I have not seen.","Oxymoron",["foul","fair"],"Opposites joined in one phrase. Macbeth echoes the witches before he has met them.","1.3",3],
 ["Fair is foul, and foul is fair","Chiasmus",["fair","foul"],"The words cross over and reverse (ABBA). The line swaps its words round, just as good and evil change places.","1.1",3],
 ["Stars, hide your fires","Apostrophe",["stars"],"He speaks directly to the stars, as if heaven could be told not to look.","1.4",3],
 ["Come thick night, / And pall thee in the dunnest smoke of hell","Apostrophe",["night"],"She addresses night itself and orders it to wear a funeral cloth of smoke.","1.5",3],
 ["And with some sweet oblivious antidote / Cleanse the stuffed bosom of that perilous stuff","Sibilance",["sweet","oblivious","cleanse","stuffed","stuff"],"Hissing ‘s’ sounds: a sigh, a wish to rinse the mind clean. He is talking about his wife, and himself.","5.3",3],
 ["This night’s great business into my dispatch","Euphemism",["business","dispatch"],"Murder becomes ‘business’ and ‘dispatch’, the language of a well-run household.","1.5",3],
 ["Here lay Duncan, / His silver skin laced with his golden blood","Imagery",["silver","golden"],"Macbeth turns the corpse into treasure, a little too beautifully. Fine words to cover a crime.","2.3",3],
 ["Nothing in his life / Became him like the leaving it","Paradox",["life","leaving"],"The best thing he did in life was to die. A traitor’s good death, reported just before Macbeth enters.","1.4",3],
 ["I bear a charmèd life, which must not yield / To one of woman born","Dramatic irony",["charmèd"],"We have seen the prophecies; we suspect the catch. He boasts of the protection that is about to fail.","5.8",3]
];
/* Lay on, Macduff: exam-skill questions. {lv,y9,ask,quote,o:[...],a,why,ao}. loQ shuffles the options each time, so no option text or why may depend on its position. */
const LAYON=[
 {lv:1,y9:1,ask:"Which is the best analytical sentence about this quotation?",quote:"O, full of scorpions is my mind, dear wife",o:["Macbeth says his mind is full of scorpions.","Shakespeare uses a metaphor here.","The scorpions suggest stinging, poisonous thoughts Macbeth cannot escape, showing that becoming king has tormented him."],a:2,why:"One retells and one only spots a feature. The best says what the image suggests and why it matters.",ao:"AO2"},
 {lv:1,y9:1,ask:"Which quotation best supports this point? Lady Macbeth is more ruthless than her husband in Act 1.",o:["‘The raven himself is hoarse’","‘Come you spirits / That tend on mortal thoughts, unsex me here’","‘Is this a dagger which I see before me’"],a:1,why:"She actively calls for cruelty. The raven is atmospheric; the dagger is Macbeth’s.",ao:"AO1"},
 {lv:1,y9:1,ask:"Which is the strongest opening for an answer about guilt?",o:["Macbeth is a play by William Shakespeare written in 1606.","In this essay I am going to write about guilt.","Shakespeare presents guilt as a punishment that grows in secret: Macbeth hears it at once, but his wife only breaks under it later."],a:2,why:"Start with an argument. The others waste the examiner’s first minute.",ao:"AO1"},
 {lv:1,y9:1,ask:"Which of these is a quotation embedded well?",o:["Macbeth says “O, full of scorpions is my mind, dear wife”.","Macbeth’s mind is ‘full of scorpions’, as if his own thoughts could sting him.","Macbeth says a quote. “O, full of scorpions is my mind, dear wife.” This shows he is upset."],a:1,why:"Short, precise and woven into your own sentence, then immediately interpreted.",ao:"AO1"},
 {lv:1,y9:1,ask:"Which word in this quotation is most worth zooming in on?",quote:"Look like the innocent flower, / But be the serpent under’t",o:["‘like’","‘serpent’","‘the’"],a:1,why:"‘Serpent’ carries the richest connotations: hidden danger, temptation, the devil in Eden.",ao:"AO2"},
 {lv:1,y9:1,ask:"Spot the factual error.",o:["Banquo is murdered on Macbeth’s orders.","Fleance escapes the murderers.","Macbeth sees Banquo’s ghost at the coronation."],a:2,why:"The ghost appears at the banquet (3.4), not the coronation.",ao:"AO1"},
 {lv:1,y9:1,ask:"Which context point actually helps explain the witches?",o:["Shakespeare was born in Stratford in 1564.","King James believed witches were real and had written a book about them, so the audience would take the witches’ threat seriously.","The Globe theatre was round."],a:1,why:"Context earns marks when it explains something in the play, not when it is a fact on its own.",ao:"AO3"},
 {lv:1,y9:1,ask:"Which is the best one-sentence summary of Macbeth’s journey?",o:["Macbeth kills lots of people and then dies.","Macbeth moves from a celebrated hero to a hated tyrant as his choices, more than the witches, destroy him.","Macbeth meets some witches."],a:1,why:"It names a change (hero to tyrant) and a cause (his choices), which is the start of an argument.",ao:"AO1"},
 {lv:1,y9:1,ask:"Which sentence makes a point about the writer as well as the character?",o:["Lady Macbeth is evil.","Lady Macbeth sleepwalks.","Shakespeare uses Lady Macbeth’s collapse to show that guilt cannot be shut out by will alone."],a:2,why:"‘Shakespeare uses… to show…’ keeps the focus on choices made by the writer.",ao:"AO2"},
 {lv:1,y9:1,ask:"Which quotation best shows Macbeth’s guilt straight after the murder?",o:["‘I have done the deed’","‘Methought I heard a voice cry, “Sleep no more”’","‘Lay on, Macduff’"],a:1,why:"He hears an accusation that he will never sleep again: guilt arriving instantly.",ao:"AO1"},
 {lv:1,y9:1,ask:"Which statement about the witches is most accurate?",o:["They make Macbeth kill Duncan.","They predict; Macbeth decides.","They do not appear after Act 1."],a:1,why:"They never tell him to kill. They return in 4.1.",ao:"AO1"},
 {lv:1,y9:1,ask:"Which is the best way to end a paragraph?",o:["That is all I have to say about this quote.","This links to the question.","This makes the audience see that Macbeth’s fear, not his courage, now drives him, a reversal of the hero of Act 1."],a:2,why:"End by linking back to the question and the whole play, with a specific point.",ao:"AO1"},
 {lv:2,y9:1,ask:"Which thesis best answers: ‘How does Shakespeare present Lady Macbeth as a powerful woman?’",o:["Lady Macbeth is powerful because she is mean.","Lady Macbeth’s power is real but borrowed: she controls her husband through language in Act 1, yet the play shows that power built on suppressing feeling cannot last.","Lady Macbeth is in Act 1, Act 2, Act 3 and Act 5."],a:1,why:"A thesis with a ‘but’ shows a developing argument across the play.",ao:"AO1"},
 {lv:2,y9:0,ask:"Which assessment objective is this sentence mainly earning? ‘The short, broken lines in 2.2 mimic the Macbeths’ panic.’",o:["AO1","AO2","AO3"],a:1,why:"It analyses form and structure (line length) and its effect: AO2.",ao:"AO2"},
 {lv:2,y9:0,ask:"Which assessment objective is this sentence mainly earning? ‘A Jacobean audience, taught that kings were chosen by God, would see regicide as an attack on heaven itself.’",o:["AO2","AO3","AO4"],a:1,why:"It uses historical context to explain a reaction: AO3.",ao:"AO3"},
 {lv:2,y9:1,ask:"Which quotation best supports the idea that Macbeth’s ambition is self-aware?",o:["‘I have no spur / To prick the sides of my intent, but only / Vaulting ambition’","‘Is this a dagger which I see before me’","‘Fair is foul’"],a:0,why:"He names his own ambition and its danger: he knows exactly what drives him.",ao:"AO1"},
 {lv:2,y9:1,ask:"Which sentence best links the extract to the whole play?",o:["Later on in the play some other things happen.","Her confident ‘A little water clears us of this deed’ will return as ‘What, will these hands ne’er be clean?’ in 5.1, turning certainty into despair.","This scene is in Act 2."],a:1,why:"A precise echo, two quotations and a sense of change: telescope work.",ao:"AO1"},
 {lv:2,y9:1,ask:"Which is the most precise explanation of ‘Will all great Neptune’s ocean wash this blood / Clean from my hand?’",o:["It shows Macbeth has blood on his hands.","The hyperbole of a whole ocean for a few drops of blood shows that his guilt is spiritual, not physical: no water can clean it.","It is a question."],a:1,why:"Names the method, explains the effect, and draws the interpretation.",ao:"AO2"},
 {lv:2,y9:1,ask:"Which context sentence is woven in rather than bolted on?",o:["In 1606 people believed in the Divine Right of Kings.","Macbeth kills Duncan. Also, people believed in the Divine Right of Kings.","Because kings were thought to rule by God’s will, the darkness and wild horses of 2.4 show nature itself recoiling from Duncan’s murder."],a:2,why:"The belief explains a specific moment in the play.",ao:"AO3"},
 {lv:2,y9:1,ask:"Spot the factual error.",o:["Macduff flees to England.","Macbeth has Macduff’s family killed.","Malcolm tells Macduff the news."],a:2,why:"It is Ross who brings the news.",ao:"AO1"},
 {lv:2,y9:1,ask:"Which is the best alternative interpretation of the witches?",o:["The witches are bad.","The witches might be real agents of evil, or they might simply voice what Macbeth already wants: ‘Why do you start, and seem to fear / Things that do sound so fair?’","The witches are women."],a:1,why:"Offers two readings and grounds the second in evidence.",ao:"AO1"},
 {lv:2,y9:1,ask:"Which quotation best supports the idea that the Macbeths’ marriage breaks down?",o:["‘My dearest partner of greatness’","‘Be innocent of the knowledge, dearest chuck’","‘My hands are of your colour’"],a:1,why:"In 3.2 he shuts her out of his plans. The other two show partnership.",ao:"AO1"},
 {lv:2,y9:1,ask:"Which is the most developed point about the Porter scene?",o:["The Porter is funny.","The Porter is a drunk man who opens the door.","The Porter imagines himself as gatekeeper of hell, so the comedy reminds us where the murderer’s castle now belongs."],a:2,why:"Connects the joke to the play’s moral world.",ao:"AO2"},
 {lv:2,y9:1,ask:"Which sentence uses a critical view best?",o:["Some people think Lady Macbeth is a fiend.","Malcolm calls her a ‘fiend-like queen’, but the sleepwalking scene complicates this: a fiend would not be destroyed by guilt.","A critic said something about her."],a:1,why:"Takes a view from inside the play and tests it against evidence.",ao:"AO1"},
 {lv:3,y9:0,ask:"Which sentence would most likely be in a top-band answer?",o:["Shakespeare uses lots of techniques such as metaphor, imagery and alliteration to make the audience feel things.","Macbeth’s ‘charmèd life’ is the language of a man who has stopped trusting himself and trusts only a riddle; the play makes his last courage inseparable from his despair.","Macbeth dies at the end, which is sad."],a:1,why:"Conceptual, precise, and alert to ambiguity.",ao:"AO1"},
 {lv:3,y9:1,ask:"Which word best describes Macbeth when he hears that his wife is dead (5.5)?",o:["Ambitious","Numb","Brave"],a:1,why:"‘I have almost forgot the taste of fears’ and ‘Signifying nothing’: he has stopped feeling.",ao:"AO1"},
 {lv:3,y9:0,ask:"Which is the best point about structure?",o:["The play has five acts.","Lady Macbeth dominates Act 1 but speaks only in her sleep in Act 5, so the structure stages the reversal of power within the marriage.","Act 5 has lots of scenes."],a:1,why:"Structure analysed for meaning, across the whole play.",ao:"AO2"},
 {lv:3,y9:1,ask:"Which reading of ‘Lay on, Macduff’ is the most thoughtful?",o:["It shows Macbeth is brave.","It shows Macbeth is evil.","It recovers the soldier of 1.2 at the moment the prophecy collapses: courage and despair become impossible to separate."],a:2,why:"Holds two ideas together and links back to the opening.",ao:"AO1"},
 {lv:3,y9:0,ask:"What does AO3 reward?",o:["Accurate spelling and punctuation","Understanding of the relationships between texts and the contexts in which they were written","Naming as many techniques as possible"],a:1,why:"Context used to explain meaning.",ao:"AO3"},
 {lv:3,y9:1,ask:"Which quotation best supports ‘The play questions whether Malcolm will be a better king’?",o:["‘Hail, King of Scotland’","‘this dead butcher, and his fiend-like queen’","‘Unspeak mine own detraction’"],a:2,why:"In 4.3 Malcolm shows he can lie convincingly. A good king who is a skilled liar can make the ending unsettling.",ao:"AO1"},
 {lv:3,y9:1,ask:"Which is the strongest use of the term ‘tragic hero’?",o:["Macbeth is a tragic hero because he dies.","Macbeth is a tragic hero: a man of real greatness whose fatal ambition makes him the cause of his own fall, so we feel both horror and pity.","A tragic hero is in a tragedy."],a:1,why:"Defines the term through this play, including the audience’s response.",ao:"AO1"},
 {lv:3,y9:1,ask:"Which is the most precise comment on ‘Tomorrow, and tomorrow, and tomorrow’?",o:["It repeats ‘tomorrow’ three times.","The repetition and the polysyndeton (‘and… and’) make time drag, so the line ‘creeps’ the way the days do for him.","Macbeth is talking about the future."],a:1,why:"Identifies the device and shows how form enacts meaning.",ao:"AO2"},
 {lv:3,y9:0,ask:"Which sentence brings context, method and meaning together?",o:["Equivocation was in the news. The Porter mentions it.","The witches’ riddling apparitions in 4.1 work like the equivocation defended at the 1606 Gunpowder Plot trials: true in words, false in meaning, which is exactly how Macbeth is undone.","The Gunpowder Plot happened in 1605."],a:1,why:"Context explains a method and an effect on Macbeth.",ao:"AO3"},
 {lv:3,y9:1,ask:"Spot the factual error.",o:["Macbeth kills Young Siward.","Macduff reveals he was ‘untimely ripped’.","Malcolm kills Macbeth."],a:2,why:"Macduff kills Macbeth.",ao:"AO1"},
 {lv:3,y9:1,ask:"Which interpretation of Banquo is best supported?",o:["Banquo is entirely innocent throughout.","Banquo suspects Macbeth but says nothing, ‘I fear / Thou played’st most foully for’t’, perhaps because the prophecy promises him something too.","Banquo helps kill Duncan."],a:1,why:"Uses his 3.1 soliloquy to show his silence is morally complicated.",ao:"AO1"},
 {lv:3,y9:1,ask:"Which is the best way to write about the audience?",o:["The audience would be shocked.","The audience feels sad.","An audience that has watched Macbeth argue himself out of murder in 1.7 feels the horror of 2.2 more sharply: he knew, and did it anyway."],a:2,why:"Specific, grounded in the play’s structure, explains why.",ao:"AO2"}
];
const TAUNTS=["‘I bear a charmèd life, which must not yield / To one of woman born.’","‘Of all men else I have avoided thee.’","‘Thou wast born of woman.’","‘I will not yield / To kiss the ground before young Malcolm’s feet.’","‘They have tied me to a stake; I cannot fly.’","‘Why should I play the Roman fool, and die / On mine own sword?’"];

/* ================= STAGE 3 · NEW GAMES ================= */
/* Six new mechanics: stakes (Equivocator), memory pairs (Double, double), tap-the-words (Diagnose),
   push-your-luck on real counts (More or less?), a boss fight on exam skills (Lay on, Macduff),
   and a timed seating plan for themes (The banquet). Each keeps its own streak and best. */
const DEF={"metaphor":"Saying one thing is another, to transfer its qualities.","simile":"A comparison using ‘like’ or ‘as’.","imperative":"A command form of a verb.","repetition":"Saying a word or phrase again for force or feeling.","hyperbole":"Deliberate exaggeration.","euphemism":"A mild word used in place of a harsh one.","alliteration":"Repeated consonant sounds at the start of nearby words.","pathetic fallacy":"Weather or nature reflecting human feelings and events.","dramatic irony":"The audience knows something a character does not.","personification":"Giving human actions or qualities to something that is not human.","rhyming couplet":"Two rhyming lines together, often closing a scene.","antithesis":"Opposites set against each other in balanced phrases.","oxymoron":"Two contradictory words placed together.","chiasmus":"A pattern that reverses itself: A B, B A.","apostrophe":"Speaking directly to someone absent, or to a thing or idea.","sibilance":"Repeated ‘s’ and soft hissing sounds.","imagery":"Language that makes us picture something, here through a striking choice of detail.","paradox":"A statement that seems to contradict itself but holds a truth."};
const G3={st:{},eq:null,pr:null,dg:null,ml:null,lo:null,bq:null};
const LVN=[[1,"Glamis"],[2,"Cawdor"],[3,"King hereafter"]];
function g3Lv(id){const v=+lsGet("lf3-lv-"+id);return v>=1&&v<=3?v:1}
function g3St(id){return G3.st[id]||(G3.st[id]={cur:0,best:+lsGet("lf3-"+id+"-bs")||0})}
function g3Hit(id,ok){const s=g3St(id);if(ok){s.cur++;if(s.cur>s.best){s.best=s.cur;lsSet("lf3-"+id+"-bs",s.best)}}else s.cur=0;return s}
function g3Best(key,v,low){const old=lsGet(key);if(old==null||old===""||(low?v<+old:v>+old)){lsSet(key,v);return true}return false}
function g3Top(id,kind,levels,extra){const s=g3St(id);
 return '<div class="g3-top"><p class="qz-kind">'+kind+'</p><div class="g3-stats" aria-live="polite"><span class="g3-chip'+(s.cur>=3?" hot":"")+'" title="Right answers in a row, in this game only">Streak <b>'+s.cur+'</b></span><span class="g3-chip">Best streak <b>'+s.best+'</b></span>'+(extra||"")+'</div>'+
 (levels?'<div class="seg g3-lv" role="group" aria-label="Level">'+LVN.map(([v,l])=>'<button type="button" data-g3lv="'+id+':'+v+'" aria-pressed="'+(g3Lv(id)===v)+'">'+l+'</button>').join("")+'</div>':"")+'</div>'}
const crowns=n=>'<span class="eq-crowns" aria-label="'+n+' crowns">'+(n>0?'<svg viewBox="0 0 100 100" class="eq-c" aria-hidden="true"><path d="M8 80 L6 30 L28 54 L50 14 L72 54 L94 30 L92 80Z"/></svg>'.repeat(Math.min(n,14)):'<em>none</em>')+'</span>';

/* ---------- 1 · The Equivocator ---------- */
function eqNew(){const lv=g3Lv("equiv"),pool=EQV.filter(e=>lv===1?e[4]===1:lv===2?e[4]<=2:e[4]>=2);G3.eq={qs:sample(pool,10),k:0,crowns:5,stake:0,picked:null,hi:0,log:[]}}
function renderEquiv(){const m=$("#qz-main");if(!G3.eq)eqNew();const Q=G3.eq,fin=Q.k>=Q.qs.length||Q.crowns<=0,nb=fin&&Q.crowns>0&&!Q.saved&&g3Best("lf3-equiv-best",Q.crowns);if(fin)Q.saved=Q.saved||nb||true;if(nb)Q.nb=true;const top=g3Top("equiv","The Equivocator · true, or lying like truth?",true,'<span class="g3-chip">Best purse <b>'+(+lsGet("lf3-equiv-best")||0)+'</b></span>');
 if(fin){const won=Q.crowns>0,nb=Q.nb;
  m.innerHTML='<div class="qz-card eq">'+top+'<p class="qz-big">'+Math.max(0,Q.crowns)+'<small> crowns</small></p><blockquote class="qz-verdict">'+(won?(Q.crowns>=15?"‘Thou hast it now, King, Cawdor, Glamis, all.’":Q.crowns>=8?"‘I have bought / Golden opinions from all sorts of people.’":"‘We will proceed no further in this business.’"):"‘My way of life / Is fallen into the sere, the yellow leaf.’ Your crown is spent.")+'</blockquote><p class="be-sub">'+(nb?"A new best purse. ":"")+Q.log.filter(x=>x).length+' of '+Q.log.length+' judged right. The statements that lie like truth are the ones worth re-reading.</p><ol class="eq-log">'+Q.qs.slice(0,Q.log.length).map((e,k)=>'<li class="'+(Q.log[k]?"ok":"no")+'"><b>'+(e[1]?"True":"False")+'</b> '+e[0]+'</li>').join("")+'</ol><div class="q-actions"><button type="button" class="btn red" data-g3="eq-new">Swear again</button></div></div>';return}
 const e=Q.qs[Q.k],p=Q.picked,ok=p!=null&&(p===e[1]);
 m.innerHTML='<div class="qz-card eq">'+top+'<div class="eq-purse"><span class="mono">Your purse</span>'+crowns(Q.crowns)+'<span class="mono">Statement '+(Q.k+1)+' of '+Q.qs.length+'</span></div>'+
 '<div class="eq-oath"><p class="mono">I swear that</p><p class="eq-st">'+e[0]+'</p></div>'+
 (p==null?(Q.stake?'<p class="qz-ask">You have staked '+Q.stake+(Q.stake>1?" crowns":" crown")+'. Is it true?</p><div class="qz-opts eq-tf"><button type="button" class="qz-opt" data-g3="eq-tf:1">True</button><button type="button" class="qz-opt" data-g3="eq-tf:0">It lies like truth</button></div><button type="button" class="linkish eq-back" data-g3="eq-stake:0">Change my stake</button>':
  '<p class="qz-ask">How sure are you? Stake your crowns first.</p><div class="eq-stakes">'+[[1,"A little","Lose 1 if wrong"],[2,"Quite sure","Win or lose 2"],[3,"On my crown","Win or lose 3"]].map(([v,l,s])=>'<button type="button" class="eq-stake" data-g3="eq-stake:'+v+'"'+(v>Q.crowns?" disabled":"")+'><b>'+v+'</b><span>'+l+'</span><small>'+s+'</small></button>').join("")+'</div>'):
 '<div class="qz-fb '+(ok?"good":"bad")+'"><p class="mono">'+(ok?"Well judged · +"+Q.stake:"Equivocated · −"+Q.stake)+' · it is '+(e[1]?"true":"false")+'</p><p>'+e[2]+'</p><div class="q-actions"><button type="button" class="btn red" data-g3="eq-next">'+(Q.k===Q.qs.length-1||Q.crowns<=0?"Count your crowns":"Next statement")+' →</button><button type="button" class="btn" data-openev="'+e[3]+'">Open the moment</button></div></div>')+'</div>'}
function eqAnswer(v){const Q=G3.eq,e=Q.qs[Q.k];if(Q.picked!=null||!Q.stake)return;Q.picked=v;const ok=v===e[1];Q.crowns+=ok?Q.stake:-Q.stake;Q.log.push(ok);g3Hit("equiv",ok);
 Q.hi=ok&&Q.stake===3?Q.hi+1:0;if(Q.hi>=5)setTimeout(()=>egg("equivocator","scale","The equivocator","<blockquote>Faith, here’s an equivocator that could swear in both the scales against either scale</blockquote><p>The Porter, 2.3. Five oaths in a row, every crown at stake, and not one of them equivocal. Garnet would have hated you.</p>"),500);renderEquiv()}

/* ---------- 2 · Double, double (pairs) ---------- */
function prNew(){const lv=g3Lv("pairs");let P=[];
 if(lv===1){const by={};shuffle(QB).forEach(x=>{const n=speakerName(x.q.s);if(n&&!by[n]&&x.q.t.length<90)by[n]=x});P=sample(Object.values(by),6).map(x=>({a:'‘'+verse(x.q.t)+'’',b:esc(speakerName(x.q.s)),why:esc(x.q.s)+' · '+byId(x.e).sc+', ‘'+esc(byId(x.e).title)+'’',e:x.e}))}
 else if(lv===2){const by={};shuffle(QB).forEach(x=>{if(!by[x.e]&&x.q.t.length<90)by[x.e]=x});P=sample(Object.values(by),6).map(x=>{const e=byId(x.e);return {a:'‘'+verse(x.q.t)+'’',b:e.sc+' · '+esc(e.title),why:esc(x.q.s)+', in ‘'+esc(e.title)+'’',e:x.e}})}
 else P=sample(ECHO2,8).map(e=>({a:'‘'+verse(e[0])+'’ <small>'+e[1]+'</small>',b:'‘'+verse(e[2])+'’ <small>'+e[3]+'</small>',why:esc(e[4])}));
 G3.pr={lv,P,cards:shuffle(P.flatMap((p,i)=>[{p:i,s:0},{p:i,s:1}])),open:[],got:new Set(),moves:0,log:[],lock:false}}
function renderPairs(){const m=$("#qz-main");if(!G3.pr||G3.pr.lv!==g3Lv("pairs"))prNew();const R=G3.pr,done=R.got.size===R.P.length,bk="lf3-pairs-best-"+R.lv,best=lsGet(bk);
 const lab=["Match each quotation to its speaker","Match each quotation to its moment","Match each line to its echo elsewhere in the play"][R.lv-1];
 m.innerHTML='<div class="qz-card pairs">'+g3Top("pairs","Double, double · "+lab,true,'<span class="g3-chip">Moves <b>'+R.moves+'</b></span><span class="g3-chip">Fewest <b>'+(best||"–")+'</b></span>')+
 (done?'<div class="qz-fb good"><p class="mono">All '+R.P.length+' pairs in '+R.moves+' moves'+(R.newBest?" · a new record":"")+'</p><p>‘Fillet of a fenny snake, / In the cauldron boil and bake.’ Every card is in the pot.</p><div class="q-actions"><button type="button" class="btn red" data-g3="pr-new">Stir again</button></div></div>':'')+
 '<div class="pr-grid'+(R.lv===3?" wide":"")+'" role="group" aria-label="Cards. Turn two at a time.">'+R.cards.map((c,i)=>{const up=R.open.includes(i)||R.got.has(c.p),txt=c.s?R.P[c.p].b:R.P[c.p].a;
  return '<button type="button" class="pr-card'+(up?" up":"")+(R.got.has(c.p)?" got":"")+'" data-g3="pr-flip:'+i+'" aria-label="'+(up?"":"Card "+(i+1)+", face down")+'"'+(R.got.has(c.p)?" disabled":"")+'><span class="pr-back" aria-hidden="true">'+G("cauldron")+'</span><span class="pr-face">'+(up?txt:"")+'</span></button>'}).join("")+'</div>'+
 (R.log.length?'<ol class="pr-log" reversed>'+R.log.slice().reverse().map(x=>'<li>'+x+'</li>').join("")+'</ol>':'<p class="xhint">Turn two cards. Match them and they stay in the cauldron. Miss and they sink again.</p>')+'</div>'}
function prFlip(i){const R=G3.pr;if(R.lock||R.open.includes(i)||R.got.has(R.cards[i].p))return;R.open.push(i);
 if(R.open.length===2){R.moves++;const [a,b]=R.open.map(k=>R.cards[k]);if(a.p===b.p){R.got.add(a.p);R.open=[];g3Hit("pairs",true);R.log.push(R.P[a.p].why);
   if(R.got.size===R.P.length)R.newBest=g3Best("lf3-pairs-best-"+R.lv,R.moves,true);renderPairs()}
  else{g3Hit("pairs",false);R.lock=true;renderPairs();setTimeout(()=>{R.open=[];R.lock=false;if(S.view==="quiz"&&QZ.mode==="pairs")renderPairs()},calm()?700:1300)}}
 else renderPairs()}

/* ---------- 3 · Diagnose the line ---------- */
function dgNew(){const lv=g3Lv("diagnose"),pool=DIAG.filter(d=>lv===1?d[5]===1:lv===2?d[5]<=2:d[5]>=2);G3.dg={lv,items:sample(pool,Math.min(8,pool.length)),k:0,wrong:[],hit:null,score:0,max:0}}
const dgN=w=>w.toLowerCase().replace(/[^a-z’'èé-]/g,"").replace(/^[’']+|[’']+$/g,"");
function renderDiag(){const m=$("#qz-main");if(!G3.dg||G3.dg.lv!==g3Lv("diagnose"))dgNew();const D=G3.dg;if(D.k>=D.items.length&&!D.saved){D.saved=1;D.nb=g3Best("lf3-diagnose-best-"+D.lv,D.score)}
 const top=g3Top("diagnose","Diagnose the line · the Doctor’s casebook",true,'<span class="g3-chip">Best <b>'+(+lsGet("lf3-diagnose-best-"+D.lv)||0)+'</b></span>');
 if(D.k>=D.items.length){const nb=D.nb;
  m.innerHTML='<div class="qz-card dg">'+top+'<p class="qz-big">'+D.score+'<small>/'+D.items.length*2+'</small></p><blockquote class="qz-verdict">'+(D.score>=D.items.length*2-2?"‘This disease is beyond my practice.’ Not yours.":"‘More needs she the divine than the physician.’ More practice, then.")+'</blockquote><p class="be-sub">'+(nb?"A new best for this level. ":"")+'Two points for a first-tap diagnosis, one for a second.</p><div class="q-actions"><button type="button" class="btn red" data-g3="dg-new">New casebook</button></div></div>';return}
 const it=D.items[D.k],tgt=it[2].map(t=>dgN(t)),done=D.hit!=null||D.wrong.length>=2;let wi=0;
 const words=it[0].split(" / ").map(line=>line.split(" ").map(w=>{const i=wi++,isT=tgt.includes(dgN(w)),cls=["dg-w",D.wrong.includes(i)?"no":"",done&&isT?"ok":""].filter(Boolean).join(" ");return '<button type="button" class="'+cls+'" data-g3="dg-tap:'+i+'"'+(done?" disabled":"")+'>'+esc(w)+'</button>'}).join(" ")).join('<br>');
 const def=DEF[it[1].toLowerCase()]||"";
 m.innerHTML='<div class="qz-card dg">'+top+'<div class="dg-rx"><p class="mono">Case '+(D.k+1)+' of '+D.items.length+' · '+it[4]+'</p><p class="dg-ask">Find the <b>'+esc(it[1].toLowerCase())+'</b>.</p>'+(def?'<p class="dg-def">'+esc(def)+'</p>':"")+'</div>'+
 '<p class="dg-line" aria-label="Tap the word that shows it">'+words+'</p>'+
 (done?'<div class="qz-fb '+(D.hit!=null?"good":"bad")+'"><p class="mono">'+(D.hit!=null?(D.wrong.length?"Found it, second time":"Diagnosed at once"):"Here it is")+'</p>'+
  (D.why?(D.eff&&D.eff.trim()?'<p class="dg-mine"><b>You said:</b> '+esc(D.eff)+'</p>':'')+'<p><b>The doctor’s note:</b> '+esc(it[3])+'</p>':
   '<label class="dg-eff-q" for="dg-eff">Now the effect: what do the exact words '+it[2].map(x=>'‘'+esc(x)+'’').join(" or ")+' make us see or feel here? One sentence.</label><textarea id="dg-eff" class="dg-eff" data-dg-eff rows="2" placeholder="The word ‘…’ suggests … because …">'+esc(D.eff||"")+'</textarea>'+
   '<div class="q-actions"><button type="button" class="btn red" data-g3="dg-why">Compare with the doctor’s note</button><span class="dg-opt">Optional. Nothing is saved.</span></div>')+
  '<div class="q-actions"><button type="button" class="btn'+(D.why?' red':'')+'" data-g3="dg-next">'+(D.k===D.items.length-1?"Close the casebook":"Next patient")+' →</button><button type="button" class="btn" data-g3read="'+it[4]+'|'+esc(it[0].split(" / ")[0])+'">See it in the play</button></div></div>':
  (D.wrong.length?'<p class="xhint">Not that one. One more try.</p>':'<p class="xhint">Tap the word (or one of the words) doing the work.</p>'))+'</div>'}
function dgTap(i){const D=G3.dg,it=D.items[D.k];if(D.hit!=null||D.wrong.length>=2)return;const w=it[0].replace(/ \/ /g," ").split(" ")[i];
 if(it[2].map(dgN).includes(dgN(w))){D.hit=i;D.score+=D.wrong.length?1:2;g3Hit("diagnose",!D.wrong.length)}else{D.wrong.push(i);if(D.wrong.length>=2)g3Hit("diagnose",false)}renderDiag()}

/* ---------- 4 · More or less? (counts from the full text) ---------- */
let MLD=null;
function mlData(){if(MLD)return MLD;const sw={},aw={},scw=PLAY.map(()=>0);
 LINES.forEach(L=>{scw[L.si]+=L.w;if(L.sp==="all")return;(sw[L.sp]=sw[L.sp]||PLAY.map(()=>0))[L.si]+=L.w;(aw[L.sp]=aw[L.sp]||[0,0,0,0,0])[L.a-1]+=L.w});
 const text=LINES.map(L=>L.p.toLowerCase()).join(" \n ");return MLD={sw,aw,scw,text}}
const MAINS=["macbeth","lady","banquo","macduff","malcolm","witches","duncan","ross","lennox"];
const MLWORDS=[["blood","sleep"],["king","tyrant"],["fear","hope"],["night","day"],["man","woman"],["heaven","hell"],["hand","heart"],["sleep","dream"],["death","life"],["god","devil"],["time","tomorrow"],["good","evil"]];
function wcount(w){return (mlData().text.match(new RegExp("\\b"+w+"s?\\b","g"))||[]).length}
const AN=a=>"Act "+ACTS[a].r;
function mlQ(){const D=mlData();for(let t=0;t<40;t++){const ty=rnd(6);let q=null;
 if(ty===0){const si=rnd(PLAY.length),c=MAINS.filter(k=>D.sw[k]&&D.sw[k][si]>=25);if(c.length<2)continue;const [a,b]=sample(c,2),x=D.sw[a][si],y=D.sw[b][si];if(Math.abs(x-y)/Math.max(x,y)<.12)continue;
  q={ask:"In "+PLAY[si].id+" (‘"+PLAY[si].t+"’), who speaks more words?",A:SPNAME[a],B:SPNAME[b],x,y,unit:"words",note:"The one with most to say usually controls the scene, but not always. Ask why the quieter one is quiet.",go:PLAY[si].id}}
 else if(ty===1){const a=rnd(5),c=MAINS.filter(k=>D.aw[k]&&D.aw[k][a]>=120);if(c.length<2)continue;const [p,r]=sample(c,2),x=D.aw[p][a],y=D.aw[r][a];if(Math.abs(x-y)/Math.max(x,y)<.12)continue;
  q={ask:"Across "+AN(a)+", who speaks more words?",A:SPNAME[p],B:SPNAME[r],x,y,unit:"words",note:"Whole-act counts show who drives each stage of the story."}}
 else if(ty===2){const k=["lady","macbeth","banquo","macduff","malcolm","witches"][rnd(6)],acts=[0,1,2,3,4].filter(a=>D.aw[k][a]>0);if(acts.length<2)continue;const [a,b]=sample(acts,2).sort((m,n)=>m-n),x=D.aw[k][a],y=D.aw[k][b];if(Math.abs(x-y)/Math.max(x,y)<.12)continue;
  q={ask:"Does "+SPNAME[k]+" speak more in "+AN(a)+" or "+AN(b)+"?",A:AN(a),B:AN(b),x,y,unit:"words by "+SPNAME[k],note:k==="lady"?"Lady Macbeth’s voice shrinks as her husband’s grows: after the banquet (3.4) she speaks only in her sleep.":k==="macbeth"?"Macbeth is the play’s great talker. When does he stop talking to others and start talking to himself?":k==="banquo"?"Banquo’s lines stop with his murder in 3.3, but his ghost and his line of kings keep him in the play.":k==="witches"?"The witches open the play and return in 4.1. Do they need many words to change everything?":"Watch when each voice enters the play: Macduff and Malcolm grow as Macbeth’s Scotland falls apart."}}
 else if(ty===3){const [a,b]=sample(PLAY.map((_,i)=>i),2),x=D.scw[a],y=D.scw[b];if(Math.abs(x-y)/Math.max(x,y)<.15)continue;
  q={ask:"Which scene is longer?",A:PLAY[a].id+" · "+PLAY[a].t,B:PLAY[b].id+" · "+PLAY[b].t,x,y,unit:"words",note:"Short scenes speed the action (Act 5 is nine of them); long ones slow it down for argument, ritual or grief."}}
 else if(ty===4){const [a,b]=MLWORDS[rnd(MLWORDS.length)],x=wcount(a),y=wcount(b);if(x===y||Math.abs(x-y)<3)continue;
  q={ask:"Which word appears more often in the whole play?",A:"‘"+a+"’",B:"‘"+b+"’",x,y,unit:"times, counting plurals",note:"Counting words is a way of hearing what a play keeps returning to. A word can matter without being frequent, too."}}
 else{const ids=["blood","sleep","dark","fear","hands","king","time","manhood"],mi=MOT.findIndex(m=>m.id===ids[rnd(ids.length)]);if(mi<0)continue;const mm=motMap()[mi],act=[0,0,0,0,0];PLAY.forEach((s,si)=>act[s.a-1]+=mm[si]);const [a,b]=sample([0,1,2,3,4],2).sort((m,n)=>m-n),x=act[a],y=act[b];if(Math.abs(x-y)<3)continue;
  q={ask:"Is the ‘"+MOT[mi].n.toLowerCase()+"’ motif stronger in "+AN(a)+" or "+AN(b)+"?",A:AN(a),B:AN(b),x,y,unit:"motif words",note:"Motif counts come from word lists, so they show the pattern, not every image. Open the Arcs view to see the whole curve."}}
 if(q)return q}return mlQ()}
function mlNew(){G3.ml={q:mlQ(),pot:0,run:0,bank:0,k:0,n:12,picked:null,over:false,lost:0}}
function renderML(){const m=$("#qz-main");if(!G3.ml)mlNew();const M=G3.ml;if(M.over&&!M.saved){M.saved=1;M.nb=g3Best("lf3-moreless-best",M.bank)}
 const top=g3Top("moreless","More or less? · counted from the whole play",false,'<span class="g3-chip">Best haul <b>'+(+lsGet("lf3-moreless-best")||0)+'</b></span>');
 if(M.over){const nb=M.nb;m.innerHTML='<div class="qz-card ml">'+top+'<p class="qz-big">'+M.bank+'<small> banked</small></p><p class="be-sub">'+(nb?"A new best haul. ":"")+(M.lost?M.lost+" points lost to greed along the way. ":"")+'The counts are real: every one was taken from the play’s 2,263 lines.</p><div class="q-actions"><button type="button" class="btn red" data-g3="ml-new">Count again</button><button type="button" class="btn" data-view-go="arcs">See the arcs →</button></div></div>';return}
 const q=M.q,p=M.picked,ans=q.x>q.y?0:1,mx=Math.max(q.x,q.y)||1;
 m.innerHTML='<div class="qz-card ml">'+top+'<div class="ml-pot"><span><span class="mono">Banked</span><b>'+M.bank+'</b></span><span class="'+(M.pot?"hot":"")+'"><span class="mono">At risk</span><b>'+M.pot+'</b></span><span><span class="mono">Question</span><b>'+(M.k+1)+'/'+M.n+'</b></span></div>'+
 '<p class="qz-ask">'+esc(q.ask)+'</p><div class="ml-cards">'+[q.A,q.B].map((t,i)=>{const v=i?q.y:q.x;return '<button type="button" class="ml-card'+(p!=null?(i===ans?" right":i===p?" wrong":""):"")+'" data-g3="ml-pick:'+i+'"'+(p!=null?" disabled":"")+'><span class="ml-t">'+esc(t)+'</span>'+(p!=null?'<span class="ml-bar"><i style="width:'+(v/mx*100).toFixed(1)+'%"></i></span><span class="ml-v"><b>'+v+'</b> '+esc(q.unit)+'</span>':'<span class="mono">More</span>')+'</button>'}).join("")+'</div>'+
 (p!=null?'<div class="qz-fb '+(p===ans?"good":"bad")+'"><p class="mono">'+(p===ans?"Right · +"+M.run+" to the pot":"Wrong · the pot is lost")+'</p><p>'+esc(q.note)+'</p><div class="q-actions">'+(M.k>=M.n-1?'<button type="button" class="btn red" data-g3="ml-end">Bank and finish</button>':(p===ans?'<button type="button" class="btn red" data-g3="ml-next">Risk it: next →</button><button type="button" class="btn" data-g3="ml-bank">Bank '+M.pot+' and go on</button>':'<button type="button" class="btn red" data-g3="ml-next">Next →</button>'))+(q.go?'<button type="button" class="btn" data-g3read="'+q.go+'|">Open the scene</button>':"")+'</div></div>':'<p class="xhint">Each right answer in a row adds more to the pot: 1, then 2, then 3… Bank it, or risk it on the next question.</p>')+'</div>'}
function mlPick(i){const M=G3.ml;if(M.picked!=null)return;M.picked=i;const ok=i===(M.q.x>M.q.y?0:1);g3Hit("moreless",ok);if(ok){M.run++;M.pot+=M.run}else{M.lost+=M.pot;M.pot=0;M.run=0}renderML()}

/* ---------- 5 · Lay on, Macduff (boss fight) ---------- */
function loNew(){G3.lo={hp:12,max:12,hearts:3,tier:0,q:null,picked:null,turns:0,used:new Set(),taunt:null,over:null}}
function loQ(tier){const y9=isY9(),all=LAYON.map((q,i)=>[q,i]).filter(([q])=>q.lv===tier&&(!y9||q.y9));let pool=all.filter(([q,i])=>!G3.lo.used.has(i));if(!pool.length){all.forEach(([q,i])=>G3.lo.used.delete(i));pool=all}const it=pool[rnd(pool.length)];G3.lo.used.add(it[1]);const q=it[0],ord=shuffle(q.o.map((_,j)=>j));return Object.assign({},q,{o:ord.map(j=>q.o[j]),a:ord.indexOf(q.a)})}
function renderLayon(){const m=$("#qz-main");if(!G3.lo)loNew();const L=G3.lo;if(L.over==="won"&&!L.saved){L.saved=1;L.nb=g3Best("lf3-layon-best",L.turns,true)}
 const top=g3Top("layon","Lay on, Macduff · exam skills as single combat",false,'<span class="g3-chip">Fastest win <b>'+(lsGet("lf3-layon-best")||"–")+'</b></span>');
 const arena='<div class="lo-arena"><div class="lo-side"><div class="lo-g'+(L.hit?" hit":"")+'">'+G("crown")+'</div><p class="mono">Macbeth · a charmèd life</p><div class="lo-hp" role="meter" aria-label="Macbeth’s strength" aria-valuemin="0" aria-valuemax="'+L.max+'" aria-valuenow="'+Math.max(0,L.hp)+'"><i style="width:'+(Math.max(0,L.hp)/L.max*100)+'%"></i></div></div><div class="lo-vs" aria-hidden="true">'+G("swords")+'</div><div class="lo-side"><div class="lo-g you'+(L.hurt?" hit":"")+'">'+G("helmet")+'</div><p class="mono">You · Macduff</p><p class="lo-hearts" aria-label="'+L.hearts+' lives left">'+'<i></i>'.repeat(Math.max(0,L.hearts))+'<i class="gone"></i>'.repeat(3-Math.max(0,L.hearts))+'</p></div></div>';
 L.hit=L.hurt=false;
 if(L.over){const won=L.over==="won",nb=L.nb;
  m.innerHTML='<div class="qz-card lo">'+top+arena+'<blockquote class="qz-verdict">'+(won?"‘Behold where stands / Th’usurper’s cursèd head.’":"‘I bear a charmèd life.’ This time, he was right.")+'</blockquote><p class="be-sub">'+(won?"Victory in "+L.turns+" strikes"+(nb?", your fastest yet":"")+". "+(L.hearts===3?"Not a scratch.":""):"Every wrong answer let him strike back. Try lighter blows until you find your footing.")+'</p><div class="q-actions"><button type="button" class="btn red" data-g3="lo-new">'+(won?"Fight again":"Lay on again")+'</button><button type="button" class="btn" data-aogo="AO1">The AO guide</button></div></div>';return}
 if(!L.q){m.innerHTML='<div class="qz-card lo">'+top+arena+(L.taunt?'<p class="lo-taunt">'+verse(L.taunt)+'</p>':'<p class="lo-taunt">Macbeth cannot be harmed by one of woman born. You can, by a wrong answer.</p>')+'<p class="qz-ask">Choose your strike.</p><div class="lo-strikes">'+[[1,"Quick thrust","Glamis question · 1 damage"],[2,"Heavy blow","Cawdor question · 2 damage"],[3,"Untimely ripped","King question · 3 damage"]].map(([v,l,d])=>'<button type="button" class="eq-stake" data-g3="lo-tier:'+v+'"><b>'+"I".repeat(v)+'</b><span>'+l+'</span><small>'+d+'</small></button>').join("")+'</div></div>';return}
 const q=L.q,p=L.picked;
 m.innerHTML='<div class="qz-card lo">'+top+arena+'<p class="qz-kind">'+["","Quick thrust","Heavy blow","Untimely ripped"][L.tier]+(isY9()?"":' · '+aoChip(q.ao))+'</p><p class="qz-ask">'+esc(q.ask)+'</p>'+(q.quote?'<blockquote class="qz-quote">‘'+verse(q.quote)+'’</blockquote>':"")+
 '<div class="qz-opts lo-opts">'+q.o.map((o,k)=>'<button type="button" class="qz-opt'+(p!=null?(k===q.a?" right":k===p?" wrong":""):"")+'" '+(p!=null?"disabled":'data-g3="lo-ans:'+k+'"')+'><span class="ltr">'+"ABC"[k]+'</span>'+esc(o)+'</button>').join("")+'</div>'+
 (p!=null?'<div class="qz-fb '+(p===q.a?"good":"bad")+'"><p class="mono">'+(p===q.a?"A hit · −"+L.tier:"He strikes back · −1 life")+'</p><p>'+esc(q.why)+'</p><div class="q-actions"><button type="button" class="btn red" data-g3="lo-on">'+(L.hp<=0?"Finish it":L.hearts<=0?"Fall":"Lay on")+' →</button></div></div>':"")+'</div>'}
function loAns(k){const L=G3.lo;if(L.picked!=null)return;L.picked=k;L.turns++;const ok=k===L.q.a;g3Hit("layon",ok);if(ok){L.hp-=L.tier;L.hit=true;L.taunt=null}else{L.hearts--;L.hurt=true;L.taunt=TAUNTS[rnd(TAUNTS.length)]}renderLayon()}
function loOn(){const L=G3.lo;if(L.hp<=0){L.over="won";if(L.hearts===3)setTimeout(()=>egg("untimely","swords","Untimely ripped","<blockquote>Macduff was from his mother’s womb / Untimely ripped.</blockquote><p>5.8. You beat the charmèd life without losing one of yours: the prophecy only ever protected him from the wrong kind of opponent.</p>"),500)}else if(L.hearts<=0)L.over="lost";L.q=null;L.picked=null;renderLayon()}

/* ---------- 6 · The banquet (seat each quotation at its theme) ---------- */
function bqNew(){const lv=g3Lv("banquet"),ths=sample(TR.theme,4),guests=[];
 ths.forEach(t=>sample(t.steps.filter(s=>!/^\[/.test(s.q)),2).forEach(s=>guests.push({q:s.q,e:s.e,home:t.id})));
 G3.bq={lv,ths:ths.map(t=>t.id),guests:shuffle(guests),k:0,score:0,picked:null,res:null,seated:{},left:G3.bqOff?0:[0,0,15,9][lv],h:null}}
function bqTimer(){const B=G3.bq;clearInterval(B.h);if(!B.left||B.k>=B.guests.length)return;B.t=B.t>0&&B.t<=B.left?B.t:B.left;B.h=setInterval(()=>{if(S.view!=="quiz"||QZ.mode!=="banquet"||G3.bq!==B||B.picked!=null){clearInterval(B.h);if(B.picked==null)B.h0=0;return}B.t--;const c=$("#bq-clock");if(c){c.textContent=B.t;c.classList.toggle("low",B.t<=3)}if(B.t<=0){clearInterval(B.h);bqSeat(null)}},1000)}
function renderBanquet(){const m=$("#qz-main");if(!G3.bq||G3.bq.lv!==g3Lv("banquet"))bqNew();const B=G3.bq;if(B.k>=B.guests.length&&!B.saved){B.saved=1;B.nb=g3Best("lf3-banquet-best-"+B.lv,B.score)}const tn=id=>TR.theme.find(t=>t.id===id).name;
 const top=g3Top("banquet","The banquet · ‘You know your own degrees, sit down’",true,'<span class="g3-chip">Best <b>'+(+lsGet("lf3-banquet-best-"+B.lv)||0)+'</b></span>');
 const hall='<div class="bq-hall">'+B.ths.map(id=>'<button type="button" class="bq-table'+(B.res&&B.res.home===id?" home":"")+(B.res&&B.res.pick===id&&B.res.pts===0?" no":"")+'" data-g3="bq-seat:'+id+'"'+(B.picked!=null||B.k>=B.guests.length?" disabled":"")+'><span class="bq-name">'+esc(tn(id))+'</span><span class="bq-seats" aria-hidden="true">'+(B.seated[id]||[]).map(x=>'<i class="'+(x===2?"":x===1?"half":"ghost")+'"></i>').join("")+'</span></button>').join("")+'</div>';
 if(B.k>=B.guests.length){const nb=B.nb;
  m.innerHTML='<div class="qz-card bq">'+top+hall+'<p class="qz-big">'+B.score+'<small>/'+B.guests.length*2+'</small></p><blockquote class="qz-verdict">'+(B.score>=14?"‘Now good digestion wait on appetite, / And health on both.’":"‘You have displaced the mirth, broke the good meeting / With most admired disorder.’")+'</blockquote><p class="be-sub">'+(nb?"A new best for this level. ":"")+'Two points whenever a quotation sits at a table it genuinely fits. Many quotations fit more than one theme.</p><div class="q-actions"><button type="button" class="btn red" data-g3="bq-new">Another feast</button></div></div>';return}
 const gst=B.guests[B.k],e=byId(gst.e),p=B.picked;
 const clk=B.lv>1&&B.k<B.guests.length?'<div class="seg g3-lv bq-clk" role="group" aria-label="Clock"><button type="button" data-g3="bq-clock:1" aria-pressed="'+!G3.bqOff+'">'+[0,0,15,9][B.lv]+'-second clock</button><button type="button" data-g3="bq-clock:0" aria-pressed="'+!!G3.bqOff+'">No clock</button></div>':"";
 m.innerHTML='<div class="qz-card bq">'+top+clk+hall+'<div class="bq-door"><div class="bq-who">'+G("ghostchair")+'</div><div><p class="mono">At the door · guest '+(B.k+1)+' of '+B.guests.length+(B.left&&p==null?' · <span class="bq-clock" id="bq-clock">'+(B.t||B.left)+'</span>s before the ghost takes the seat':"")+'</p><blockquote class="qz-quote">‘'+verse(gst.q)+'’</blockquote><p class="mono" style="color:var(--ink-3)">'+e.sc+' · '+esc(e.title)+'</p></div></div>'+
 (p!=null?'<div class="qz-fb '+(B.res.pts?"good":"bad")+'"><p class="mono">'+(B.res.pts===2?(B.res.alt?"A good seat":"Seated"):B.res.pick?"Wrong table":"The ghost took the seat")+' · +'+B.res.pts+'</p><p>'+(B.res.pts===2?(B.res.alt?"It fits "+esc(tn(B.res.pick).toLowerCase())+". It also fits "+esc(tn(gst.home).toLowerCase())+": one quotation can serve more than one argument.":"It belongs with "+esc(tn(gst.home).toLowerCase())+"."):"It fits "+esc(tn(gst.home).toLowerCase())+" better.")+' '+(TR.theme.find(t=>t.id===gst.home).steps.find(s=>s.q===gst.q)||{}).n+'</p><div class="q-actions"><button type="button" class="btn red" data-g3="bq-next">'+(B.k===B.guests.length-1?"End the feast":"Next guest")+' →</button><button type="button" class="btn" data-trace="theme:'+gst.home+'">Trace '+esc(tn(gst.home).toLowerCase())+' →</button></div></div>':'<p class="xhint">Tap the table where this quotation belongs.</p>')+'</div>';
 if(p==null&&B.left&&!B.h0){B.h0=1;bqTimer()}}
function bqSeat(id){const B=G3.bq;if(B.picked!=null)return;clearInterval(B.h);const g=B.guests[B.k],e=byId(g.e);B.picked=id||"";
 const pts=id===g.home||(id&&e.themes.includes(id))?2:0;B.res={pick:id,home:g.home,pts,alt:pts===2&&id!==g.home};B.score+=pts;g3Hit("banquet",pts===2);
 const at=id||g.home;(B.seated[at]=B.seated[at]||[]).push(id?pts:0);renderBanquet()}

/* ---------- wiring: picker, trophy shelf, dispatch ---------- */
GAME_MODES.push(["equiv","The Equivocator"],["pairs","Double, double"],["diagnose","Diagnose the line"],["moreless","More or less?"],["layon","Lay on, Macduff"],["banquet","The banquet"]);
const NEWG=new Set(["equiv","pairs","diagnose","moreless","layon","banquet"]);
const GGROUPS=[["Recall","Fast retrieval of the story",["round","blitz","order","where","equiv"]],["Quotations","Who, where and what next",["whosaid","finish","speech","pairs","banquet"]],["Language","Words, methods, effects",["diagnose","oldwords","insult"]],["Big picture","Choices, versions, patterns",["be","spin","moreless"]],["Exam skills","Analysis under pressure",["layon"]]];
/* each game says in one line what it trains (Set C part 2, 12 Dec 2026: as on the sister sites) */
const GBLURB={round:"Ten mixed questions on the story so far",blitz:"As many right answers as you can in a minute",whosaid:"Read the line, name the speaker",finish:"The start of a line: finish it",where:"Place a line in its act and scene",oldwords:"Shakespeare’s words in plain English",order:"Put the events in the order they happen",speech:"Put a famous speech back together",be:"Make Macbeth’s choices and see where they lead",spin:"Spot what a character twists, and what is true",insult:"Build Shakespearean insults from the play’s words",equiv:"Stake crowns on true or false",pairs:"A memory game of matching pairs",diagnose:"Tap the words that do the work",moreless:"Real counts from the text; bank or risk",layon:"A boss fight on exam skills",banquet:"Seat quotations at their theme"};
function trophies(){const L=GAME_MODES.map(([k,l])=>{let v=null;
  if(k==="round")v=lsGet("lf-best")&&lsGet("lf-best")+"/10";else if(k==="blitz")v=lsGet("lf-bz")&&lsGet("lf-bz")+" in a minute";
  else if(["whosaid","finish","where","oldwords"].includes(k))v=+lsGet("lf-wgbest-"+k)?"streak "+lsGet("lf-wgbest-"+k):null;
  else if(k==="equiv")v=+lsGet("lf3-equiv-best")?lsGet("lf3-equiv-best")+" crowns":null;
  else if(k==="pairs"){const b=[1,2,3].map(l=>lsGet("lf3-pairs-best-"+l)).filter(Boolean);v=b.length?Math.min(...b.map(Number))+" moves":null}
  else if(k==="diagnose"){const b=[1,2,3].map(l=>+lsGet("lf3-diagnose-best-"+l)||0);v=Math.max(...b)?Math.max(...b)+" points":null}
  else if(k==="moreless")v=+lsGet("lf3-moreless-best")?lsGet("lf3-moreless-best")+" banked":null;
  else if(k==="layon")v=lsGet("lf3-layon-best")?"won in "+lsGet("lf3-layon-best"):null;
  else if(k==="banquet"){const b=[1,2,3].map(l=>+lsGet("lf3-banquet-best-"+l)||0);v=Math.max(...b)?Math.max(...b)+"/16":null}
  const bs=+lsGet("lf3-"+k+"-bs");if(NEWG.has(k)&&bs)v=(v?v+" · ":"")+"streak "+bs;
  return v?'<li><b>'+esc(l)+'</b><span>'+esc(v)+'</span></li>':""}).filter(Boolean);
 return '<details class="trophies"><summary>Your trophy shelf · '+L.length+' of '+GAME_MODES.length+' games</summary>'+(L.length?'<ul>'+L.join("")+'</ul>':'<p>Play anything and your best appears here. Streaks are kept separately for each game.</p>')+'</details>'}
/* a woodcut for every game: in the list, and larger over the game being played */
const GGLYPH={round:"tally",blitz:"hourglass",order:"leaves",where:"book",equiv:"twoface",whosaid:"speaker",finish:"quill",speech:"strips",pairs:"cauldron",banquet:"ghostchair",diagnose:"flask",oldwords:"hornbook",insult:"goose",be:"dagger",spin:"flower",moreless:"scale",layon:"swords",fours:"fourgrid",guess:"hood"};
/* choosing a game brings it to the top of the window; on a phone the list folds away as well */
const ggPh=matchMedia("(max-width:640px)");let ggPicked=false;
ggPh.addEventListener("change",()=>{const d=document.querySelector(".gg-fold");if(d)d.open=!ggPh.matches||!ggPicked});
document.addEventListener("click",ev=>{const t=ev.target;if(!t.closest)return;
 if(t.closest("[data-ggall]")){const d=document.querySelector(".gg-fold");if(d){d.open=true;window.scrollTo({top:Math.max(0,d.getBoundingClientRect().top+scrollY-(ggPh.matches?64:130))});const b=d.querySelector('.gg-b[aria-pressed="true"]');if(b)try{b.focus({preventScroll:true})}catch(e){}}return}
 if(!t.closest(".gg-b"))return;ggPicked=true;
 setTimeout(()=>{const n=document.querySelector(".gg-now"),d=document.querySelector(".gg-fold");if(!n)return;if(d&&ggPh.matches)d.open=false;window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-(ggPh.matches?70:172))});n.setAttribute("tabindex","-1");try{n.focus({preventScroll:true})}catch(e){}},0)});
function gameHead(){if(QZ.mode==='donow'||QZ.mode==='bodies')QZ.mode='round';const name=k=>(GAME_MODES.find(g=>g[0]===k)||[k,k])[1];
 return '<div class="arc-top"><div><h2>Games to learn the play.</h2><p>Every game draws on the text, and every answer links back to its scene. Streaks are counted separately for each game.</p></div></div>'+
 '<details class="gg-fold"'+(ggPh.matches&&ggPicked?'':' open')+'><summary>Choose another game</summary><div class="ggroups">'+GGROUPS.map(([g,d,ks])=>'<section class="ggroup" aria-label="'+esc(g)+' games"><h3>'+esc(g)+'</h3><p class="gg-d">'+esc(d)+'</p><ul>'+ks.filter(k=>GAME_MODES.some(m=>m[0]===k)).map(k=>'<li><button type="button" class="gg-b" data-qz-mode="'+k+'" aria-pressed="'+(QZ.mode===k)+'">'+G(GGLYPH[k])+'<span><b>'+esc(name(k))+'</b>'+(GBLURB[k]?'<span class="gg-w">'+esc(GBLURB[k])+'</span>':"")+'</span></button></li>').join("")+'</ul></section>').join("")+'</div></details>'+trophies()+
 '<div class="gg-now">'+G(GGLYPH[QZ.mode])+'<div><h3>'+esc(name(QZ.mode))+'</h3>'+(GBLURB[QZ.mode]?'<p>'+esc(GBLURB[QZ.mode])+'.</p>':"")+'</div><button type="button" class="btn" data-ggall>All games ↑</button></div>'}
function g3Re(){const y=window.scrollY;renderQZ();window.scrollTo({top:y})}
document.addEventListener("click",ev=>{const t=ev.target;let el;
 if((el=t.closest("[data-g3lv]"))){ev.stopImmediatePropagation();const [id,v]=el.dataset.g3lv.split(":");lsSet("lf3-lv-"+id,v);if(id==="equiv")G3.eq=null;if(id==="pairs")G3.pr=null;if(id==="diagnose")G3.dg=null;if(id==="banquet"){if(G3.bq)clearInterval(G3.bq.h);G3.bq=null}g3Re();return}
 if((el=t.closest("[data-g3read]"))){ev.stopImmediatePropagation();const [sc,txt]=el.dataset.g3read.split("|");window.scrollTo({top:0});readTo(sc,0,txt||null);return}
 if(!(el=t.closest("[data-g3]")))return;ev.stopImmediatePropagation();const [a,v]=el.dataset.g3.split(":");
 if(a==="eq-new"){eqNew();g3Re()}else if(a==="eq-stake"){G3.eq.stake=+v;g3Re()}else if(a==="eq-tf")eqAnswer(+v);else if(a==="eq-next"){G3.eq.k++;G3.eq.picked=null;G3.eq.stake=0;g3Re()}
 else if(a==="pr-new"){prNew();g3Re()}else if(a==="pr-flip"){const y=window.scrollY;prFlip(+v);window.scrollTo({top:y})}
 else if(a==="dg-new"){dgNew();g3Re()}else if(a==="dg-tap"){const y=window.scrollY;dgTap(+v);window.scrollTo({top:y})}else if(a==="dg-next"){const D=G3.dg;D.k++;D.wrong=[];D.hit=null;D.why=false;D.eff="";g3Re()}else if(a==="dg-why"){G3.dg.why=true;g3Re();const n=document.querySelector(".dg .qz-fb");if(n){n.setAttribute("tabindex","-1");try{n.focus({preventScroll:true})}catch(e){}}}
 else if(a==="ml-new"){mlNew();g3Re()}else if(a==="ml-pick")mlPick(+v);else if(a==="ml-bank"){const M=G3.ml;M.bank+=M.pot;M.pot=0;M.run=0;M.k++;M.q=mlQ();M.picked=null;g3Re()}else if(a==="ml-next"){const M=G3.ml;M.k++;M.q=mlQ();M.picked=null;g3Re()}else if(a==="ml-end"){const M=G3.ml;M.bank+=M.pot;M.pot=0;M.over=true;g3Re()}
 else if(a==="lo-new"){loNew();g3Re()}else if(a==="lo-tier"){const L=G3.lo;L.tier=+v;L.q=loQ(+v);L.picked=null;g3Re()}else if(a==="lo-ans")loAns(+v);else if(a==="lo-on")loOn();
 else if(a==="bq-new"){if(G3.bq)clearInterval(G3.bq.h);bqNew();g3Re()}else if(a==="bq-seat")bqSeat(v);else if(a==="bq-clock"){const B=G3.bq;G3.bqOff=v==="0";if(B){clearInterval(B.h);B.left=G3.bqOff?0:[0,0,15,9][B.lv];B.t=B.left;B.h0=0}g3Re();const f=document.querySelector('[data-g3="bq-clock:'+v+'"]');if(f)try{f.focus({preventScroll:true})}catch(e){}}else if(a==="bq-next"){const B=G3.bq;B.k++;B.picked=null;B.res=null;B.h0=0;B.t=B.left;g3Re()}
},true);

document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-dg-eff")&&G3.dg)G3.dg.eff=t.value});

/* ================= STAGE 3 · TEACHING BANK ================= */
/* For every scene: dn = Do Now recall [question, answer, chars?, themes?], pl = plenary [prompt, chars?, themes?],
   di = discussion [question, chars?, themes?]. Scene-level c (characters) and t (themes) apply unless an item names its own. */
const TQ={
"1.1":{c:"witches",t:"supernatural appearance order",
 dn:[["Where do the witches agree to meet Macbeth?","Upon the heath."],["When will they meet?","‘When the hurly-burly’s done, / When the battle’s lost, and won’: after the battle."],["What is happening in the background as the scene opens?","Thunder and lightning; a battle is being fought."],["What are the witches’ familiars called?","Gray-Malkin (a cat) and Paddock (a toad)."]],
 pl:[["Write the witches’ plan in one sentence of modern English, then say what is missing from it."],["Which single word from 1.1 would you put on the front cover of the play? Why?"]],
 di:[["Why might Shakespeare begin with the witches rather than with Macbeth?"],["‘Fair is foul, and foul is fair’: is this a warning, a spell, or a description of the world?"]]},
"1.2":{c:"macbeth duncan",t:"violence power",
 dn:[["Who reports Macbeth’s deeds in battle?","A wounded Captain (and then Ross)."],["What does Macbeth do to the rebel Macdonald?","‘unseamed him from the nave to th’ chops’ and put his head on the battlements."],["Which traitor is to be executed?","The Thane of Cawdor."],["What does Duncan give Macbeth?","Cawdor’s title."]],
 pl:[["List three words the Captain uses about Macbeth. Which would Macbeth like best?"],["Finish the sentence: in 1.2 Macbeth is admired because…, but this is unsettling because…"]],
 di:[["Is the Macbeth of 1.2 a hero, a killer, or both?","macbeth","violence"],["Why do we hear about Macbeth before we see him?"],["Duncan trusted Cawdor completely. What does that tell us about Duncan as a king?","duncan","power"]]},
"1.3":{c:"macbeth banquo witches",t:"ambition fate supernatural",
 dn:[["What three titles do the witches give Macbeth?","Thane of Glamis, Thane of Cawdor, and king hereafter."],["What do the witches promise Banquo?","He will ‘get kings, though thou be none’: his descendants will be kings."],["Who brings the news that Macbeth is Thane of Cawdor?","Ross (with Angus)."],["What are Macbeth’s first words in the play?","‘So foul and fair a day I have not seen.’"]],
 pl:[["Compare Macbeth’s and Banquo’s reactions in two sentences: one each.","macbeth banquo"],["Which line shows the moment murder enters Macbeth’s mind? Defend your choice.","macbeth","ambition"]],
 di:[["Why does Macbeth ‘start’ at good news?","macbeth","ambition"],["‘The instruments of darkness tell us truths’: is Banquo wiser than Macbeth, or just luckier?","banquo"],["Do the witches put the idea of murder into Macbeth’s head, or find it already there?","macbeth witches","fate supernatural"]]},
"1.4":{c:"macbeth duncan malcolm",t:"ambition appearance power",
 dn:[["How did the old Thane of Cawdor die?","He confessed, repented and died well: ‘Nothing in his life / Became him like the leaving it’."],["Whom does Duncan name as his heir?","Malcolm, as Prince of Cumberland."],["What does Macbeth ask the stars to do?","‘Stars, hide your fires, / Let not light see my black and deep desires.’"],["Where does Duncan say he will go next?","To Inverness, Macbeth’s castle."]],
 pl:[["Draw a quick ‘public face / private thoughts’ split for Macbeth in this scene, with one quotation each.","macbeth","appearance"],["What is the dramatic irony of ‘There’s no art / To find the mind’s construction in the face’?","duncan","appearance"]],
 di:[["Is Duncan a good king, or a poor judge of character?","duncan","power"],["Why does naming Malcolm heir change things for Macbeth?","macbeth malcolm","ambition"]]},
"1.5":{c:"lady macbeth",t:"ambition supernatural gender",
 dn:[["How does Lady Macbeth learn about the prophecies?","From Macbeth’s letter."],["What does she fear about her husband’s nature?","‘It is too full o’th’ milk of human kindness’."],["What does she ask the spirits to do?","‘unsex me here’ and fill her with ‘direst cruelty’."],["What advice does she give Macbeth about his face?","‘look like the innocent flower, / But be the serpent under’t’."]],
 pl:[["Pick the most shocking line in her soliloquy. Explain the shock in one sentence.","lady","gender"],["Write the reply Macbeth might have sent if he had refused her plan.","macbeth lady"]],
 di:[["Does Lady Macbeth want power for herself or for her husband?","lady","ambition"],["Why does she call on spirits rather than simply decide?","lady","supernatural gender"],["Who is in control at the end of 1.5? Find a quotation for each view.","macbeth lady","power"]]},
"1.6":{c:"duncan banquo lady",t:"appearance",
 dn:[["What does Duncan think of Macbeth’s castle?","‘This castle hath a pleasant seat’; the air is sweet."],["Which bird does Banquo notice nesting there?","The martlet (house martin)."],["Who welcomes Duncan?","Lady Macbeth."],["Where is Macbeth when Duncan arrives?","Not there: he has gone ahead and does not greet him."]],
 pl:[["Find two examples of dramatic irony in 1.6.","duncan","appearance"],["Write Lady Macbeth’s private thoughts as a single aside during her welcome.","lady","appearance"]],
 di:[["Why is such a short, gentle scene placed here?"],["Does Lady Macbeth enjoy performing the perfect hostess?","lady","appearance"]]},
"1.7":{c:"macbeth lady",t:"ambition guilt appearance gender",
 dn:[["Give two reasons Macbeth gives for not killing Duncan.","He is Duncan’s kinsman, subject and host; Duncan is a good king; judgement may follow."],["What does Macbeth say is his only ‘spur’?","‘Vaulting ambition, which o’er-leaps itself’."],["How does Lady Macbeth attack him?","She calls him a coward and questions his manhood."],["What is the plan for the grooms?","Drug them, then smear them with blood and use their daggers."]],
 pl:[["Rank Lady Macbeth’s three strongest arguments. Which one actually works?","lady","gender"],["Track Macbeth from ‘We will proceed no further’ to ‘I am settled’ in three steps.","macbeth","ambition"]],
 di:[["Is this the point of no return?","macbeth","ambition"],["Who is more responsible for Duncan’s murder: Macbeth or Lady Macbeth?","macbeth lady","guilt"],["What do the Macbeths think a man is? Do they agree?","macbeth lady","gender"]]},
"2.1":{c:"macbeth banquo",t:"fate supernatural",
 dn:[["Why can’t Banquo sleep?","‘Cursèd thoughts’: he has dreamt of the witches."],["What does Banquo give Macbeth from Duncan?","A diamond for Lady Macbeth."],["What does Macbeth see before him?","A dagger, which leads him to Duncan’s room and seems to drip with blood."],["What signal tells Macbeth all is ready?","A bell rung by Lady Macbeth."]],
 pl:[["Is the dagger real? Write one line arguing yes and one arguing no.","macbeth","supernatural"],["Which word in the dagger speech best captures Macbeth’s state of mind?","macbeth"]],
 di:[["Why does Banquo keep his dreams a half-secret?","banquo"],["‘Thou marshall’st me the way that I was going’: does the dagger lead him, or follow him?","macbeth","fate"]]},
"2.2":{c:"macbeth lady duncan",t:"guilt violence",
 dn:[["Why didn’t Lady Macbeth kill Duncan herself?","‘Had he not resembled / My father as he slept, I had done’t.’"],["What word could Macbeth not say?","‘Amen’."],["What mistake does Macbeth make with the daggers?","He brings them back with him."],["What do they hear at the end of the scene?","Knocking at the south gate."]],
 pl:[["Collect three sound words or noises from 2.2. Why does Shakespeare make this a scene of sounds?","macbeth lady"],["Compare ‘A little water clears us of this deed’ with ‘Will all great Neptune’s ocean wash this blood’. Who is right?","macbeth lady","guilt"]],
 di:[["Why do we never see the murder?","","violence"],["Who is stronger in 2.2, and is their strength the same kind?","macbeth lady","guilt gender"]]},
"2.3":{c:"macduff macbeth lady malcolm",t:"appearance violence",
 dn:[["Who does the Porter pretend to be?","The porter of hell gate."],["Who discovers Duncan’s body?","Macduff."],["Why does Macbeth say he killed the grooms?","Out of love and ‘fury’ at what they had done."],["Where do Malcolm and Donalbain go?","Malcolm to England, Donalbain to Ireland."]],
 pl:[["Write the Porter’s list in modern form: who would he let into hell today?",""],["Which line of Macbeth’s sounds most like a performance?","macbeth","appearance"]],
 di:[["Why put a comic scene straight after the murder?"],["Does Lady Macbeth faint, or pretend to?","lady","appearance"],["Are Malcolm and Donalbain cowards, or wise?","malcolm"]]},
"2.4":{c:"",t:"order supernatural power",
 dn:[["Who talks with Ross outside the castle?","An Old Man."],["What has happened to Duncan’s horses?","They broke loose, ‘Turned wild in nature’, and are said to have eaten each other."],["Who is blamed for Duncan’s murder now?","His sons, because they fled."],["Where has Macbeth gone to be crowned?","Scone."]],
 pl:[["List three unnatural events in 2.4. What links them?","","order"],["Why doesn’t Macduff go to Scone?","macduff"]],
 di:[["Why does the play stop for a scene of reported omens?","","order supernatural"],["What does Macduff’s choice not to attend the coronation tell us?","macduff","power"]]},
"3.1":{c:"macbeth banquo",t:"ambition power fate",
 dn:[["What does Banquo suspect in his soliloquy?","That Macbeth ‘played’st most foully’ for the crown."],["What three questions does Macbeth ask Banquo?","Is he riding this afternoon? Is it far? Does Fleance go too?"],["What worries Macbeth about the prophecy now?","He has ‘a fruitless crown’: Banquo’s sons will be kings."],["How does Macbeth persuade the murderers?","He says Banquo is their enemy and questions their manhood."]],
 pl:[["Finish: ‘To be thus is nothing…’ What does Macbeth mean, in your own words?","macbeth","ambition"],["Compare how Lady Macbeth persuaded Macbeth with how Macbeth persuades the murderers.","macbeth lady","gender"]],
 di:[["Why doesn’t Banquo tell anyone what he suspects?","banquo"],["Is Macbeth more afraid of Banquo or of the prophecy?","macbeth banquo","fate"]]},
"3.2":{c:"macbeth lady",t:"guilt appearance",
 dn:[["What does Lady Macbeth admit when alone?","‘Naught’s had, all’s spent, / Where our desire is got without content.’"],["What is Macbeth’s mind full of?","Scorpions."],["What does he tell her about Banquo’s murder?","Nothing directly: ‘Be innocent of the knowledge, dearest chuck’."],["What does Macbeth envy Duncan for?","Duncan sleeps well in his grave: nothing can touch him now."]],
 pl:[["Draw the marriage as two lines on a graph from 1.5 to 3.2. Label one quotation at each point.","macbeth lady"],["Which of them is more frightened in 3.2? Prove it.","macbeth lady","guilt"]],
 di:[["Why does Macbeth now keep secrets from his wife?","macbeth lady"],["Has Macbeth taken over his wife’s role? Find evidence in his language of night.","macbeth lady","gender"]]},
"3.3":{c:"banquo",t:"fate violence",
 dn:[["How many murderers are there?","Three."],["What does Banquo tell Fleance as he is attacked?","‘Fly, good Fleance, fly, fly, fly. / Thou mayst revenge.’"],["Who escapes?","Fleance."],["Why does the attack go wrong?","The light is struck out, so Fleance escapes in the dark."]],
 pl:[["Write the First Murderer’s report to Macbeth in two sentences.",""],["Why does Fleance’s escape matter so much?","banquo","fate"]],
 di:[["Who is the mysterious Third Murderer, and why might Shakespeare leave it open?"],["Is this the moment fate fights back against Macbeth?","macbeth","fate"]]},
"3.4":{c:"macbeth lady",t:"guilt supernatural power order gender",
 dn:[["What news does the murderer bring?","Banquo is dead but Fleance has escaped."],["What does Macbeth see in his seat?","Banquo’s ghost."],["How does Lady Macbeth try to cover for him?","She says he has had fits since youth, then sends the guests away."],["What does Macbeth plan next?","To visit the witches, and to wade on in blood."]],
 pl:[["‘Stand not upon the order of your going’: why is the end of the feast so disordered?","lady","order"],["One word for Macbeth at the start of 3.4 and one at the end. Justify both.","macbeth"]],
 di:[["Is the ghost real?","macbeth","supernatural guilt"],["Why does Lady Macbeth’s ‘Are you a man?’ fail this time?","macbeth lady","gender"],["What does ‘I am in blood / Stepped in so far’ reveal about his choices?","macbeth","guilt"]]},
"3.5":{c:"witches",t:"supernatural fate",
 dn:[["Who is Hecate?","The goddess of witchcraft, the witches’ mistress."],["Why is she angry with the witches?","They dealt with Macbeth without her."],["What will she make from the drop on the moon?","Spirits that will mislead Macbeth."],["What does she call mortals’ ‘chiefest enemy’?","Security: over-confidence."]],
 pl:[["How does Hecate’s plan change how we see the apparitions in 4.1?","witches","fate"],["Spot one way Hecate’s verse sounds different from the main witches.","witches"]],
 di:[["Many scholars think Middleton added this scene. Does the play need it?","witches"],["If Macbeth is being tricked, is he less responsible?","macbeth witches","fate"]]},
"3.6":{c:"",t:"power order",
 dn:[["Who speaks with a Lord in 3.6?","Lennox."],["What tone does Lennox use about Macbeth?","Irony: he praises Macbeth while hinting he is guilty."],["Where has Macduff gone?","To England, to ask for help for Malcolm."],["Who is the English king?","Edward, ‘the most pious Edward’."]],
 pl:[["Rewrite one of Lennox’s ironic lines as what he really means.","","power"],["What does 3.6 tell us about Scotland under Macbeth?","","order power"]],
 di:[["Why does Lennox speak in code?","","power"],["Why must Scotland be rescued from outside?","malcolm macduff","order"]]},
"4.1":{c:"macbeth witches",t:"fate supernatural",
 dn:[["What are the three apparitions?","An armed head, a bloody child, and a child crowned with a tree in his hand."],["What does the bloody child promise?","‘none of woman born / Shall harm Macbeth’."],["When will Macbeth be vanquished, according to the third apparition?","When Birnam Wood comes to Dunsinane."],["What does the show of eight kings reveal?","Banquo’s descendants will be kings."]],
 pl:[["Rank the apparitions by how comforting they are to Macbeth. Then rank them by how dangerous they really are.","macbeth","fate"],["Compare 1.3 and 4.1: who goes to whom?","macbeth witches","supernatural"]],
 di:[["Do the apparitions lie?","witches","fate supernatural"],["Why does Macbeth want ‘assurance double sure’ if the prophecy already protects him?","macbeth","fate"],["After 4.1, Macbeth acts without thinking. Is that freedom or damnation?","macbeth"]]},
"4.2":{c:"",t:"violence gender power",
 dn:[["What does Lady Macduff accuse her husband of?","Running away and lacking ‘the natural touch’."],["What does her son say about traitors?","That liars and swearers are many, enough to hang the honest men."],["Who warns her to flee?","A messenger."],["What happens to Lady Macduff and her son?","They are murdered by Macbeth’s men."]],
 pl:[["Why does Shakespeare let us like Macduff’s son before he dies?","","violence"],["Write a headline for 4.2 from Lady Macduff’s point of view.","","violence"]],
 di:[["Was Macduff wrong to leave his family?","macduff","gender"],["What does this scene show about Macbeth’s kingship?","macbeth","power violence"]]},
"4.3":{c:"malcolm macduff",t:"power appearance gender order",
 dn:[["Why does Malcolm pretend to be wicked?","To test whether Macduff is loyal or a spy."],["Name three ‘king-becoming graces’.","Justice, verity, temperance, stableness, bounty, perseverance, mercy, lowliness, devotion, patience, courage, fortitude."],["What news does Ross bring?","Macduff’s wife and children have been murdered."],["What does Malcolm advise Macduff to do with his grief?","Turn it to anger: ‘Dispute it like a man’."]],
 pl:[["List the qualities of a good king from 4.3. Score Duncan, Macbeth and Malcolm against them.","malcolm","power"],["Finish Macduff’s reply: ‘I shall do so; / But I must also…’","macduff","gender"]],
 di:[["Is a king who can lie so convincingly a good king?","malcolm","power appearance"],["What does ‘I must also feel it as a man’ say about manhood?","macduff","gender"],["Why is this long scene placed before the rush of Act 5?"]]},
"5.1":{c:"lady",t:"guilt appearance",
 dn:[["Who watches Lady Macbeth sleepwalk?","A Doctor and a Gentlewoman."],["What does she always have by her?","A light: ‘’tis her command’."],["Name two things she says that recall earlier scenes.","‘Out, damned spot’; ‘the Thane of Fife had a wife’; ‘What’s done, cannot be undone’; ‘who would have thought…’"],["What does the Doctor conclude?","‘More needs she the divine than the physician.’"]],
 pl:[["Match three of her sleep-lines to the scenes they remember.","lady","guilt"],["Why prose? Explain in one sentence how the form shows her mind.","lady"]],
 di:[["Do we feel pity for Lady Macbeth now?","lady","guilt"],["Is she being punished, or punishing herself?","lady","guilt"]]},
"5.2":{c:"",t:"power order",
 dn:[["Where are the Scottish thanes marching?","Towards Birnam, to meet Malcolm’s English army."],["What do they say Macbeth’s title is like?","‘a giant’s robe / Upon a dwarfish thief’."],["Who obeys Macbeth now?","Only those commanded by fear: ‘nothing in love’."],["What image does Caithness use for Malcolm?","‘the medicine of the sickly weal’."]],
 pl:[["Collect the illness words in 5.2. Who is sick, and who is the cure?","","order"],["Why does Shakespeare cut between the castle and the army in Act 5?"]],
 di:[["Is ‘dwarfish thief’ fair to Macbeth?","macbeth","power"],["What makes people obey a ruler: love, fear, or law?","","power"]]},
"5.3":{c:"macbeth",t:"fate power",
 dn:[["Why isn’t Macbeth afraid of Malcolm’s army?","Malcolm was ‘born of woman’ and Birnam Wood has not moved."],["What does Macbeth call the frightened servant?","A ‘cream-faced loon’ with a ‘goose-look’."],["What has his life ‘fallen into’?","‘the sere, the yellow leaf’."],["What does he ask the Doctor to do?","Cure his wife, and cure Scotland."]],
 pl:[["Find one line that shows bravado and one that shows despair.","macbeth"],["What does Macbeth say he will never have in old age?","macbeth"]],
 di:[["Is Macbeth brave in 5.3, or just reckless?","macbeth"],["‘Throw physic to the dogs’: who could cure what is wrong?","macbeth lady","guilt"]]},
"5.4":{c:"malcolm",t:"fate",
 dn:[["Where are Malcolm’s soldiers?","Near Birnam Wood."],["What does Malcolm order?","Every soldier must cut a bough and carry it."],["Why?","To hide the army’s size."],["Which prophecy does this fulfil?","Birnam Wood coming to Dunsinane."]],
 pl:[["Explain how a sensible order fulfils a supernatural prophecy.","malcolm","fate supernatural"]],
 di:[["Did the witches know about the branches, or did Malcolm just make their words true?","malcolm witches","fate supernatural"]]},
"5.5":{c:"macbeth",t:"fate ambition",
 dn:[["Why does Macbeth no longer fear?","He has ‘supped full with horrors’; he has forgotten ‘the taste of fears’."],["What news does Seyton bring?","‘The queen, my lord, is dead.’"],["How does Macbeth respond?","‘She should have died hereafter’ and the ‘Tomorrow’ speech."],["What does the messenger report?","Birnam Wood seems to be moving."]],
 pl:[["Translate ‘Tomorrow, and tomorrow, and tomorrow’ into one modern sentence. What is lost?","macbeth"],["Pick the bleakest word in the speech. Defend it.","macbeth","ambition"]],
 di:[["Is Macbeth’s response to his wife’s death cold, or grief beyond words?","macbeth lady"],["Does ‘Signifying nothing’ mean the play means nothing?","macbeth","fate"]]},
"5.6":{c:"malcolm macduff",t:"order",
 dn:[["What do the soldiers do with their branches?","Throw them down."],["Who leads the first battle?","Siward and his son."],["What does Macduff order?","‘Make all our trumpets speak’."]],
 pl:[["Compare the sound of 5.6 with the silence of 5.5."]],
 di:[["What does the noise and order of Malcolm’s army show about the new Scotland?","malcolm","order"]]},
"5.7":{c:"macbeth macduff",t:"fate violence",
 dn:[["What does Macbeth compare himself to?","A bear tied to a stake."],["Whom does Macbeth kill?","Young Siward."],["Why does that make him confident?","Young Siward was ‘born of woman’."],["Who is searching for Macbeth?","Macduff."]],
 pl:[["Why does Shakespeare let Macbeth win one last fight?","macbeth","fate"]],
 di:[["Is the bear image pitiable or monstrous?","macbeth","violence"]]},
"5.8":{c:"macbeth macduff",t:"fate supernatural violence gender",
 dn:[["What does Macbeth say about his life?","‘I bear a charmèd life’."],["What does Macduff reveal?","He was ‘from his mother’s womb / Untimely ripped’."],["What does Macduff offer Macbeth?","Life, as a captive on show: ‘Painted upon a pole’."],["What are Macbeth’s last words?","‘Lay on, Macduff, / And damned be him, that first cries, “Hold, enough”.’"]],
 pl:[["Write Macbeth’s last thoughts before he says ‘Lay on, Macduff’.","macbeth"],["How did the witches ‘palter with us in a double sense’?","macbeth witches","fate supernatural"]],
 di:[["Does Macbeth die a hero or a villain?","macbeth"],["Who kills Macbeth: Macduff, the witches, or Macbeth?","macbeth macduff witches","fate"]]},
"5.9":{c:"malcolm macduff",t:"power order violence",
 dn:[["How does Siward react to his son’s death?","He asks if the wounds were on the front, and is satisfied: ‘God’s soldier be he’."],["What does Macduff bring on stage?","Macbeth’s head."],["What does Malcolm call the Macbeths?","‘this dead butcher, and his fiend-like queen’."],["What new title does Malcolm give the thanes?","Earls."]],
 pl:[["Is ‘dead butcher’ a fair final verdict? Give one reason for and one against.","macbeth","violence"],["Where is Malcolm going to be crowned, and why is that an echo?","malcolm","order power"]],
 di:[["Is order really restored at the end?","malcolm","order"],["Why doesn’t the play give Macbeth the last word?","macbeth"]]}
};
/* big questions by theme and character: f = the first scene the class must have read */
const BIGQ=[
 {q:"Is Macbeth’s ambition natural, or does it have to be woken?",t:"ambition",c:"macbeth",f:"1.3"},
 {q:"Is ambition ever presented as good in the play?",t:"ambition",f:"1.7"},
 {q:"Does Lady Macbeth’s ambition burn out, or turn into guilt?",t:"ambition guilt",c:"lady",f:"5.1"},
 {q:"What makes a good king? Use Duncan, Macbeth and Malcolm.",t:"power",c:"duncan malcolm macbeth",f:"4.3"},
 {q:"Is it ever right to kill a king?",t:"power order",f:"2.2"},
 {q:"Does power change Macbeth, or reveal him?",t:"power",c:"macbeth",f:"3.1"},
 {q:"Fate or free will: who wrote Macbeth’s story?",t:"fate",c:"macbeth witches",f:"1.3"},
 {q:"If the prophecies would come true anyway, why do the Macbeths act?",t:"fate",c:"macbeth lady",f:"1.7"},
 {q:"Are the witches real, or a way of showing what is already in Macbeth?",t:"supernatural",c:"witches macbeth",f:"1.3"},
 {q:"Are the dagger and the ghost supernatural, or guilt made visible?",t:"supernatural guilt",c:"macbeth",f:"3.4"},
 {q:"Who suffers more from guilt, Macbeth or Lady Macbeth?",t:"guilt",c:"macbeth lady",f:"5.1"},
 {q:"Can you escape guilt by refusing to think about it?",t:"guilt",c:"lady",f:"2.2"},
 {q:"Who in the play is honest? Is honesty rewarded?",t:"appearance",f:"4.3"},
 {q:"Is it ever right to hide your true face?",t:"appearance",c:"lady macbeth",f:"1.5"},
 {q:"What does it mean to be a man in Macbeth?",t:"gender",c:"macbeth lady macduff",f:"1.7"},
 {q:"Is Lady Macbeth the villain, or a woman with no other route to power?",t:"gender",c:"lady",f:"1.5"},
 {q:"Is violence ever heroic in the play?",t:"violence",c:"macbeth macduff",f:"1.2"},
 {q:"Does Macbeth become more violent, or just more open about it?",t:"violence",c:"macbeth",f:"4.2"},
 {q:"How does nature react when order is broken?",t:"order",f:"2.4"},
 {q:"Is Scotland at the end better than Scotland at the start?",t:"order power",c:"malcolm",f:"5.9"},
 {q:"Banquo: innocent, or silently complicit?",c:"banquo",t:"ambition",f:"3.1"},
 {q:"Why does Banquo resist temptation when Macbeth doesn’t?",c:"banquo macbeth",t:"ambition fate",f:"2.1"},
 {q:"Duncan: a saint, or a weak judge of men?",c:"duncan",t:"power",f:"1.6"},
 {q:"Macduff: patriot or deserter?",c:"macduff",t:"gender power",f:"4.3"},
 {q:"Is Malcolm ready to be king?",c:"malcolm",t:"power",f:"4.3"},
 {q:"Who has more power in the marriage, and when does it change?",c:"macbeth lady",t:"power gender",f:"3.2"},
 {q:"Do the witches want anything?",c:"witches",t:"supernatural",f:"4.1"},
 {q:"Is Macbeth a tragic hero, or simply a villain?",c:"macbeth",t:"ambition violence",f:"5.8"}
];
/* plenary formats, filled from the chosen scene */
const PLFMT=[
 ["3-2-1","Three things that happened in {sc}. Two quotations worth keeping. One question you still have."],
 ["One word","One word for {ch} at the end of {sc}. Justify it with a quotation."],
 ["Headline","Write the newspaper headline for {sc}, then the headline {ch} would want printed."],
 ["The examiner’s question","Write an exam question this scene could answer. Underline the key word."],
 ["Before and after","How has {ch} changed since the last time we saw them? One quotation for before, one for now."],
 ["Keep one","If you could keep only one quotation from {sc}, which would it be and why?"],
 ["Telescope","Link {sc} to one earlier moment and one later moment in the play."],
 ["Hot seat","Three questions you would ask {ch} about what happens in {sc}."],
 ["Prove it wrong","‘{ch} is the villain of this scene.’ Find the best evidence against it."],
 ["Tweet","Sum up {sc} in exactly twenty words. Every word must count."]
];
/* new explosions for scenes that had none, and some thin ones */
const X3={
"x3_5":{q:"And you all know, security / Is mortals’ chiefest enemy.",s:"Hecate · 3.5",ev:16,sc:"3.5",L:{
 m:["What does ‘security’ mean here?","Over-confidence, carelessness: feeling safe when you are not."],
 i:["What picture does ‘chiefest enemy’ create?","Confidence as a hidden enemy soldier, the most dangerous one of all."],
 f:["How should the audience feel, knowing this plan?","Uneasy: Macbeth is about to be comforted on purpose."],
 a:["Why does Shakespeare let us hear the plan before 4.1?","So we watch the apparitions with dramatic irony: every comfort is a trap."],
 l:["Where does over-confidence destroy Macbeth?","‘I bear a charmèd life’ (5.8); ‘Till Birnam Wood remove to Dunsinane, / I cannot taint with fear’ (5.3)."]},
 w:"Hecate’s couplet, ‘security / Is mortals’ chiefest enemy’, reveals that the apparitions of 4.1 are designed to make Macbeth feel safe. Shakespeare gives the audience the plan in advance, so every promise that follows is heard as a trap, and Macbeth’s later boast of a ‘charmèd life’ becomes the over-confidence Hecate predicted.",
 p:"Hecate says that feeling too safe is the most dangerous thing for a human being. She will use it against Macbeth.",
 k:[["security","over-confidence"],["mortals","humans"]],
 st:"The scene is often attributed to Thomas Middleton. Does knowing that change how much weight you give it? You can still argue that it sharpens the dramatic irony of 4.1.",cx:"witch",cxw:"Witches were believed to deceive by half-truths, so a plan built on false comfort matched Jacobean fears."},
"x3_6":{q:"Some holy angel / Fly to the court of England and unfold / His message ere he come",s:"Lennox · 3.6",ev:16,sc:"3.6",L:{
 m:["What is Lennox praying for?","That Macduff’s message reaches England quickly, so help comes to Scotland."],
 i:["What do you picture?","An angel flying south, carrying Scotland’s plea."],
 f:["What mood does it create?","Hope, but also how desperate things are: only heaven can help now."],
 a:["Why give politics the language of prayer?","It turns the war against Macbeth into a holy cause."],
 l:["Where does that holy cause appear?","‘the most pious Edward’ (3.6); the king who heals by touch (4.3); ‘by the grace of grace’ (5.9)."]},
 w:"Lennox’s prayer, ‘Some holy angel / Fly to the court of England’, turns a request for an army into an appeal to heaven. Shakespeare frames resistance to Macbeth as sacred, so the English army arrives as Scotland’s cure, which prepares for the saintly King Edward of 4.3.",
 p:"Lennox hopes an angel will speed Macduff’s message to England so help can come soon.",
 k:[["unfold","reveal, deliver"],["ere","before"]],
 st:"Consider how carefully the play makes an English invasion of Scotland look holy, in a play written early in the reign of a Scottish king newly on the English throne.",cx:"rule",cxw:"Good kings were thought to be God’s deputies; a pious English king fits that model, Macbeth breaks it."},
"x5_4":{q:"Let every soldier hew him down a bough / And bear’t before him",s:"Malcolm · 5.4",ev:21,sc:"5.4",L:{
 m:["What is the order?","Each soldier cuts a branch and carries it in front of him as camouflage."],
 i:["What do you see?","A forest of branches moving across the land."],
 f:["How does the audience react?","A jolt of recognition: this is the prophecy coming true."],
 a:["Why make the fulfilment so ordinary?","It shows the witches spoke true words with false meanings."],
 l:["Which prophecy is it?","‘until / Great Birnam Wood to high Dunsinane Hill / Shall come against him’ (4.1)."]},
 w:"Malcolm’s practical command, ‘Let every soldier hew him down a bough / And bear’t before him’, fulfils the apparition’s impossible-sounding prophecy by ordinary means. Shakespeare strips the supernatural of mystery at the very moment it comes true, exposing how Macbeth trusted the words of the prophecy rather than their meaning.",
 p:"Malcolm tells each soldier to cut a branch and carry it to hide how big the army is. It makes the prophecy come true.",
 k:[["hew","cut"],["bough","branch"]],
 st:"Did the witches foresee the branches, or did Malcolm make their words true? The play leaves both open.",cx:"plot",cxw:"Equivocation, words true in one sense and false in another, was notorious after the Gunpowder Plot trials."},
"x5_6":{q:"Make all our trumpets speak, give them all breath, / Those clamorous harbingers of blood and death.",s:"Macduff · 5.6",ev:22,sc:"5.6",L:{
 m:["What does Macduff order?","That every trumpet sounds for the attack."],
 i:["What do you hear?","A loud, brassy fanfare announcing battle."],
 f:["How does it feel after 5.5?","Energetic and certain, against Macbeth’s numbness."],
 a:["Why end the scene with a rhyming couplet?","It sounds like a fanfare itself, decisive and final."],
 l:["Where else does sound matter?","The knocking (2.2–2.3); the cry of women (5.5)."]},
 w:"Macduff’s couplet, ‘Make all our trumpets speak… / Those clamorous harbingers of blood and death’, closes the scene like a fanfare. Shakespeare contrasts the army’s unified, noisy purpose with Macbeth’s solitary despair in 5.5, and the personified trumpets announce that the violence about to happen is lawful and public.",
 p:"Macduff orders all the trumpets to sound the attack. They announce blood and death.",
 k:[["clamorous","loud"],["harbingers","messengers sent ahead"]],
 st:"Is the new order really less violent than the old? The trumpets announce ‘blood and death’ too.",cx:"rule",cxw:"A war to remove a usurper was thought very different from murder."},
"x4_2":{q:"the poor wren, / The most diminutive of birds, will fight, / Her young ones in her nest, against the owl.",s:"Lady Macduff · 4.2",ev:18,sc:"4.2",L:{
 m:["What is she saying about her husband?","Even a tiny bird fights to protect its young; Macduff has not."],
 i:["What do you picture?","A tiny wren facing an owl at the nest."],
 f:["How does she feel?","Betrayed and frightened."],
 a:["Why the owl?","It recalls the owl that shrieked at Duncan’s murder: the predator is coming."],
 l:["Where is this answered?","Macduff’s grief in 4.3: ‘all my pretty chickens and their dam’."]},
 w:"Lady Macduff’s image of ‘the poor wren… against the owl’ condemns her husband’s absence through nature. Shakespeare prepares the slaughter with an image of protective love, and the owl, heard in 2.2 as Duncan died, returns as predator; Macduff’s ‘pretty chickens’ in 4.3 completes the image in grief.",
 p:"Lady Macduff says even the smallest bird fights to protect its babies, but her husband ran away.",
 k:[["diminutive","small"]],
 st:"Is she right? 4.3 suggests Macduff left to save Scotland. The play makes us weigh family against country.",cx:"gender",cxw:"Men were expected to protect their households; her complaint measures Macduff against that expectation."},
"x5_7":{q:"They have tied me to a stake; I cannot fly, / But bear-like I must fight the course.",s:"Macbeth · 5.7",ev:23,sc:"5.7",L:{
 m:["How does Macbeth see himself?","As a chained bear being baited: trapped, with no choice but to fight."],
 i:["What image does it create?","A chained bear at a stake, dogs attacking it."],
 f:["Do we pity him?","Partly: he is cornered and alone."],
 a:["Why use a popular entertainment?","Bear-baiting happened near the Globe; the audience would recognise a spectacle of cruelty."],
 l:["What earlier images does it reverse?","‘brave Macbeth’ the hunter (1.2); now he is the hunted."]},
 w:"Macbeth’s image of himself tied ‘to a stake’, forced to ‘fight the course’ ‘bear-like’, turns the king into an animal in a blood-sport. Shakespeare draws on the bear-baiting pits near the Globe to make Macbeth a spectacle, a trapped beast who is brave because he cannot escape.",
 p:"Macbeth says he is like a bear chained to a post: he cannot run away, so he must fight.",
 k:[["stake","a post a bear was chained to"],["course","a round of the fight"]],
 st:"Courage without choice: is it still courage?",cx:"stage",cxw:"Bear-baiting at Paris Garden was a neighbour and rival to Bankside theatres."}
};

/* ================= STAGE 3 · TEACHER TOOLS ================= */
/* Filters (scene, character, theme) work alongside ‘we have read up to’, alone or combined. When a
   combination matches nothing, the tool relaxes one filter and says which. Everything is for the board. */
const CHO=[["macbeth","Macbeth"],["lady","Lady Macbeth"],["banquo","Banquo"],["witches","The Witches"],["duncan","Duncan"],["macduff","Macduff"],["malcolm","Malcolm"]];
const THO=()=>TR.theme.map(t=>[t.id,t.name]);
CL.f=(()=>{try{const o=JSON.parse(lsGet("lf3-clf")||"{}");return {sc:o.sc||"",ch:o.ch||"",th:o.th||""}}catch(e){return {sc:"",ch:"",th:""}}})();
CL.dnType=lsGet("lf3-dnt")||"mix";CL.fmt="tps";CL.xl=null;CL.xlv=1;CL.xwho=1;CL.xshow=new Set();CL.ls={sc:null,k:0};CL.pk={last:null,used:[]};CL.pl=null;
{const v=+lsGet("lf3-clim");if(byId(v))CL.limit=v}
function clfSave(){lsSet("lf3-clf",JSON.stringify(CL.f));lsSet("lf3-clim",CL.limit)}
function limSc(){const p=byId(CL.limit).sc.split("–");return p[p.length-1]}
const scIn=sc=>SCI[sc]!=null&&SCI[sc]<=SCI[limSc()];
const tagHas=(s,v)=>(" "+(s||"")+" ").includes(" "+v+" ");
const fOn=()=>!!(CL.f.sc||CL.f.ch||CL.f.th);
function tqItems(kind,f){const out=[];PLAY.forEach(s=>{if(!scIn(s.id)||(f.sc&&s.id!==f.sc))return;const T=TQ[s.id];if(!T)return;
 (T[kind]||[]).forEach(it=>{const dn=kind==="dn",c=(dn?it[2]:it[1]),t=(dn?it[3]:it[2]),cc=c!=null?c:T.c,tt=t!=null?t:T.t;if(f.ch&&!tagHas(cc,f.ch))return;if(f.th&&!tagHas(tt,f.th))return;out.push({sc:s.id,q:it[0],a:dn?it[1]:null})})});return out}
function evPassF(e,f){if(e.id>CL.limit)return false;if(f.sc&&!evsForScene(f.sc).includes(e)&&evForScene(f.sc)!==e)return false;if(f.ch&&!presentIn(f.ch,e))return false;if(f.th&&!e.themes.includes(f.th))return false;return true}
function relaxed(get){const F=CL.f,tries=[[F,""],[{sc:F.sc,ch:F.ch,th:""},"theme"],[{sc:F.sc,ch:"",th:F.th},"character"],[{sc:F.sc,ch:"",th:""},"character and theme"],[{sc:"",ch:F.ch,th:F.th},"scene"],[{sc:"",ch:"",th:""},"every"]];
 for(const [f,drop] of tries){const r=get(f);if(r.length)return {items:r,note:drop?'Nothing matched every filter, so the '+drop+' filter has been relaxed.':""}}return {items:[],note:"Nothing yet. Read a little further first."}}
const noteHTML=n=>n?'<p class="cl-note">'+esc(n)+'</p>':"";
const shownSc=()=>CL.f.sc||limSc();
function chName(id){return (CHO.find(c=>c[0]===id)||[id,SPNAME[id]||id])[1]}

/* ---- Do Now: short answer, multiple choice, or both ---- */
/* only offer names the class has met so far */
const QNID={"Macbeth":"macbeth","Lady Macbeth":"lady","Banquo":"banquo","The Witches":"witches","Macduff":"macduff","Malcolm":"malcolm","Duncan":"duncan","Ross":"ross","The Porter":"porter","Lady Macduff":"ladymacduff"};
const qnSeen=n=>EV.some(e=>e.id<=CL.limit&&presentIn(QNID[n],e));
function mcqF(f){const pool=QB.filter(x=>evPassF(byId(x.e),f));if(!pool.length)return null;const x=pool[rnd(pool.length)],e=byId(x.e),who=speakerName(x.q.s),k=rnd(3);
 if(k===0&&who){const d=sample(QNAMES.filter(n=>n!==who&&qnSeen(n)),3);if(d.length>=2)return {kind:"Who said it?",quote:'‘'+verse(x.q.t)+'’',ask:"Who says this?",opts:shuffle([who,...d]),ans:who,fb:x.q.s+", "+e.sc+", ‘"+e.title+"’."}}
 if(k===1&&x.key===String(e.id)&&e.q.gap){const ans=gapWord(e.q.gap),others=[...new Set(EV.filter(y=>y.q.gap&&y.id!==e.id&&y.id<=CL.limit).map(y=>gapWord(y.q.gap)))].filter(w=>w.toLowerCase()!==ans.toLowerCase());if(others.length>=2)return {kind:"Finish the quotation",quote:blanked(e.q),ask:"Which word or words are missing?",opts:shuffle([ans,...(GAPALT[e.id]||sample(others,3))]),ans,fb:"‘"+e.q.t.replace(/ \/ /g," / ")+"’ ("+e.q.s+", "+e.sc+")"}}
 const ans=e.sc+" · "+e.title,d=sample(EV.filter(y=>y.id!==e.id&&y.id<=CL.limit),3).map(y=>y.sc+" · "+y.title);if(d.length<2)return null;return {kind:"Which moment?",quote:'‘'+verse(x.q.t)+'’',ask:"Which moment in the play is this from?",opts:shuffle([ans,...d]),ans,fb:x.q.s+", "+ans+"."}}
function clDoNow(){const sh=relaxed(f=>tqItems("dn",f)),mq=relaxed(f=>QB.filter(x=>evPassF(byId(x.e),f)).length?[1]:[]);const out=[];let note=sh.note||mq.note;
 const nS=CL.dnType==="short"?5:CL.dnType==="mcq"?0:3;sample(sh.items,nS).forEach(it=>out.push({type:"s",q:it.q,a:it.a,sc:it.sc}));
 const F=(()=>{const F=CL.f,tries=[F,{sc:F.sc,ch:F.ch,th:""},{sc:F.sc,ch:"",th:F.th},{sc:F.sc,ch:"",th:""},{sc:"",ch:F.ch,th:F.th},{sc:"",ch:"",th:""}];return tries.find(f=>QB.some(x=>evPassF(byId(x.e),f)))||tries[5]})();
 const seen=new Set();if(CL.dnType!=="short")for(let t=0;out.length<5&&t<30;t++){const q=mcqF(F);if(q&&!seen.has(q.quote+q.ask)){seen.add(q.quote+q.ask);out.push(Object.assign({type:"m"},q))}}
 while(CL.dnType==="mix"&&out.length<5&&sh.items.length>out.filter(o=>o.type==="s").length){const it=sh.items.find(i=>!out.some(o=>o.q===i.q));if(!it)break;out.push({type:"s",q:it.q,a:it.a,sc:it.sc})}
 if(out.length<5&&CL.dnType!=="mix")note=(note?note+" ":"")+"Only "+out.length+" "+(CL.dnType==="short"?"short-answer":"multiple-choice")+" question"+(out.length===1?" fits":"s fit")+" so far. Try Mixed, or read further.";
 CL.dn=out;CL.dnNote=note;CL.shown=false}
function donowHTML(){const D=CL.dn||[];return '<div class="qz-card donow board"><div class="dn-head"><div><p class="qz-kind">Do Now · '+D.length+' questions'+(fOn()?' · '+filterLabel():"")+'</p><p class="dn-sub">Answer on mini whiteboards or in books. Then reveal.</p></div><div class="q-actions"><span class="seg" role="group" aria-label="Question type">'+[["mix","Mixed"],["short","Short answer"],["mcq","Multiple choice"]].map(([k,l])=>'<button type="button" data-cl3dnt="'+k+'" aria-pressed="'+(CL.dnType===k)+'">'+l+'</button>').join("")+'</span><button type="button" class="btn red" data-cl-reveal>'+(CL.shown?"Hide answers":"Reveal answers")+'</button><button type="button" class="btn" data-cl-new>New Do Now</button></div></div>'+noteHTML(CL.dnNote)+
 '<ol class="dn-list">'+D.map(q=>q.type==="s"?'<li><p class="qz-kind">Recall · '+q.sc+'</p><p class="qz-ask">'+esc(q.q)+'</p>'+(CL.shown?'<p class="dn-fb">'+esc(q.a)+'</p>':"")+'</li>':'<li><p class="qz-kind">'+esc(q.kind)+'</p>'+(q.quote?'<blockquote class="qz-quote">'+q.quote+'</blockquote>':"")+'<p class="qz-ask">'+esc(q.ask)+'</p><ol class="dn-opts" type="A">'+q.opts.map(o=>'<li class="'+(CL.shown&&o===q.ans?"ans":"")+'">'+esc(o)+'</li>').join("")+'</ol>'+(CL.shown?'<p class="dn-fb">'+esc(q.fb)+'</p>':"")+'</li>').join("")+'</ol></div>'}
function filterLabel(){const p=[];if(CL.f.sc)p.push(CL.f.sc);if(CL.f.ch)p.push(chName(CL.f.ch));if(CL.f.th)p.push(TR.theme.find(t=>t.id===CL.f.th).name);return esc(p.join(" · "))}

/* ---- discussion ---- */
function discPool(f){const out=[];tqItems("di",f).forEach(it=>out.push({q:it.q,src:it.sc}));
 if(!f.sc)BIGQ.forEach(b=>{if(!scIn(b.f))return;if(f.ch&&!tagHas(b.c,f.ch))return;if(f.th&&!tagHas(b.t,f.th))return;out.push({q:b.q,src:"Big question"})});
 EV.forEach(e=>{if(e.debate&&evPassF(e,f))out.push({q:e.debate,src:e.sc,ev:e.id})});
 const seen=new Set();return out.filter(x=>!seen.has(x.q)&&seen.add(x.q))}
function clDisc(){const r=relaxed(discPool);let it;do{it=r.items[rnd(r.items.length)]}while(r.items.length>1&&CL.disc&&it&&CL.disc.q===it.q);CL.disc=it||{q:"What has surprised you most so far?",src:""};CL.discNote=r.note}
const FMTS={tps:["Think, pair, share",[["Think","One minute alone. Find one moment in the play."],["Pair","Two minutes. Agree, or disagree with a reason."],["Share","Evidence first, then your view."]]],
 line:["Opinion line",[["Stand","Strongly agree at one wall, strongly disagree at the other. Everyone stands somewhere."],["Defend","Two people from each end give one quotation each."],["Move","Anyone persuaded moves. Ask them what changed their mind."]]],
 devil:["Devil’s advocate",[["Vote","Hands up: yes or no."],["Swap","Now argue the side you voted against, with evidence."],["Judge","Which argument was hardest to answer? Why?"]]],
 hot:["Hot seat",[["Cast","One pupil answers in role as the character most involved."],["Ask","Questions must use a quotation or a detail from the play."],["Check","Did the answers fit what the text actually says?"]]]};
function discHTML(){const d=CL.disc,F=FMTS[CL.fmt];return '<div class="qz-card board disc"><p class="qz-kind">Discussion'+(d.src?' · '+esc(d.src):"")+(fOn()?' · '+filterLabel():"")+'</p>'+noteHTML(CL.discNote)+'<p class="disc-q">'+esc(d.q)+'</p><div class="seg cl-fmt" role="group" aria-label="Format">'+Object.entries(FMTS).map(([k,v])=>'<button type="button" data-cl3fmt="'+k+'" aria-pressed="'+(CL.fmt===k)+'">'+v[0]+'</button>').join("")+'</div><ol class="tps">'+F[1].map(([b,s])=>'<li><b>'+b+'</b><span>'+s+'</span></li>').join("")+'</ol><div class="q-actions"><button type="button" class="btn red" data-cl-disc>Another question</button>'+(d.ev?'<button type="button" class="btn" data-openev="'+d.ev+'">Open the moment</button>':d.src&&SCI[d.src]!=null?'<button type="button" class="btn" data-g3read="'+d.src+'|">Open the scene</button>':"")+'</div></div>'}

/* ---- quotation on the board ---- */
function clQuote(){const r=relaxed(f=>QB.filter(x=>evPassF(byId(x.e),f)&&(f.sc||x.prime||fOn())));let q;do{q=r.items[rnd(r.items.length)]}while(r.items.length>1&&q.key===CL.quote);CL.quote=q?q.key:QB[0].key;CL.quoteNote=r.note}

/* ---- plenary ---- */
function clPl(){const r=relaxed(f=>tqItems("pl",f)),sc=shownSc(),pres=(()=>{if(CL.f.ch)return chName(CL.f.ch);const e=evForScene(sc);const k=(e&&e.chars.find(c=>CHO.some(x=>x[0]===c)))||"macbeth";return chName(k)})();
 const fm=sample(PLFMT,2).map(([n,t])=>({n,t:t.replace(/\{sc\}/g,sc).replace(/\{ch\}/g,pres)}));CL.pl={a:r.items.length?r.items[rnd(r.items.length)]:null,fm,note:r.note}}
function plHTML(){if(!CL.pl)clPl();const P=CL.pl;return '<div class="qz-card board pl"><p class="qz-kind">Plenary · '+esc(shownSc())+(fOn()?' · '+filterLabel():"")+'</p>'+noteHTML(P.note)+(P.a?'<p class="pl-main">'+esc(P.a.q)+'</p><p class="mono pl-src">'+P.a.sc+'</p>':"")+'<ol class="pl-list">'+P.fm.map(f=>'<li><b>'+esc(f.n)+'</b><span>'+esc(f.t)+'</span></li>').join("")+'</ol><div class="q-actions"><button type="button" class="btn red" data-cl3="pl-new">Another plenary</button><button type="button" class="btn" data-cl-mode="exit">Exit ticket instead</button></div></div>'}

/* ---- exit ticket by scene ---- */
function exitScenes(){return PLAY.filter(s=>scIn(s.id)&&(!CL.f.sc||s.id===CL.f.sc)).map(s=>s.id)}
function exitHTML(){const opts=exitScenes();if(!CL.exSc||!opts.includes(CL.exSc))CL.exSc=CL.f.sc||opts[opts.length-1];const sc=CL.exSc,s=PLAY[SCI[sc]],T=TQ[sc]||{dn:[],pl:[],di:[]},e=evsForScene(sc)[0]||null,sh=CL.exShown;
 const f={sc,ch:CL.f.ch,th:CL.f.th},dn=relaxed(()=>tqItems("dn",f).length?tqItems("dn",f):tqItems("dn",{sc,ch:"",th:""})).items,di=tqItems("di",f).concat(tqItems("di",{sc,ch:"",th:""}));
 const r1=dn[0],x=XKEYS().find(k=>xSc(k)===sc);let q=e?e.q:null;const xq=!q&&x?EXPLODE[x]:null;
 return '<div class="qz-card board"><div class="dn-head"><div><p class="qz-kind">Exit ticket · '+sc+'</p><h3 class="cl-title">'+esc(s.t)+'</h3></div><div class="q-actions"><label class="sr-only" for="cl3-ex">Scene</label><select id="cl3-ex">'+opts.map(id=>'<option value="'+id+'"'+(id===sc?" selected":"")+'>'+id+' · '+esc(PLAY[SCI[id]].t)+'</option>').join("")+'</select><button type="button" class="btn red" data-cl-exshow>'+(sh?"Hide answers":"Reveal answers")+'</button></div></div>'+
 '<ol class="dn-list"><li><p class="qz-kind">Recall</p><p class="qz-ask">'+(r1?esc(r1.q):"Sum up what happens in this scene in one sentence.")+'</p>'+(sh?'<p class="dn-fb">'+esc(r1?r1.a:s.sum)+'</p>':"")+'</li>'+
 (q?'<li><p class="qz-kind">Quotation</p><blockquote class="qz-quote">'+(sh?'‘'+verse(q.t)+'’':blanked(q))+'</blockquote><p class="qz-ask">Complete the quotation, and say who speaks it.</p>'+(sh?'<p class="dn-fb">'+esc(q.s)+'</p>':"")+'</li>':xq?'<li><p class="qz-kind">Quotation</p><blockquote class="qz-quote">‘'+verse(xq.q)+'’</blockquote><p class="qz-ask">Who says this, and what does it show?</p>'+(sh?'<p class="dn-fb">'+esc(xq.s)+'. '+esc(xq.p||"")+'</p>':"")+'</li>':"")+
 '<li><p class="qz-kind">Significance</p><p class="qz-ask">Why does this scene matter to the play as a whole?</p>'+(sh?'<p class="dn-fb">'+esc(e?e.insight:s.sum)+'</p>':"")+'</li>'+
 (di[0]?'<li><p class="qz-kind">Argue it</p><p class="qz-ask">'+esc(di[0].q)+'</p><p class="dn-fb">No single right answer: one reason, one piece of evidence.</p></li>':"")+'</ol></div>'}

/* ---- the quote explosion board (four corners, quotation centred) ---- */
function xPool(f){return XKEYS().filter(k=>{const sc=xSc(k);if(!scIn(sc)||(f.sc&&sc!==f.sc))return false;const X=EXPLODE[k],e=xEv(k);if(f.ch){const sp=speakerKey(X.s.split(" · ")[0]);if(sp!==f.ch&&!(e&&presentIn(f.ch,e)))return false}if(f.th&&!(e&&e.themes.includes(f.th)))return false;return true})}
function clX(){const r=relaxed(xPool);let k;do{k=r.items[rnd(r.items.length)]}while(r.items.length>1&&k===CL.xl);CL.xl=k||null;CL.xNote=r.note;CL.xshow=new Set()}
function xBoardHTML(){if(!CL.xl||!EXPLODE[CL.xl])clX();const k=CL.xl;if(!k)return '<div class="qz-card board"><p>Nothing to explode yet.</p></div>';const X=EXPLODE[k],lv=CL.xlv,who=["I am","We are","You are"][CL.xwho];
 const cor=[["m","tl","Meaning"],["i","tr","Imagery"],["f","bl","Feeling"],["a","br","Writer’s aims"]];
 const cell=([l,pos,name])=>{const on=CL.xshow.has(l);return '<button type="button" class="xb-c xb-'+pos+' l-'+l+(on?" on":"")+'" data-cl3x="'+l+'" aria-pressed="'+on+'"><span class="xb-ico" aria-hidden="true">'+ICON[l]+'</span><span class="xb-name">'+name+'</span>'+(lv===1&&!on?'<span class="xb-q">'+esc(X.L[l][0])+'</span>':"")+(on?'<span class="xb-a">'+esc(X.L[l][1])+'</span>':"")+'</button>'};
 return '<div class="qz-card board xboard"><div class="dn-head"><div><p class="qz-kind">Explode a line · '+esc(X.s)+(fOn()?' · '+filterLabel():"")+'</p><p class="xb-cap">'+who+' exploding the quote.</p></div><div class="q-actions"><span class="seg" role="group" aria-label="Who is exploding">'+["I do","We do","You do"].map((l,i)=>'<button type="button" data-cl3xw="'+i+'" aria-pressed="'+(CL.xwho===i)+'">'+l+'</button>').join("")+'</span><span class="seg" role="group" aria-label="Scaffold">'+[[1,"Prompts"],[2,"Icons only"]].map(([v,l])=>'<button type="button" data-cl3xl="'+v+'" aria-pressed="'+(lv===v)+'">'+l+'</button>').join("")+'</span></div></div>'+noteHTML(CL.xNote)+
 '<div class="xb-grid">'+cell(cor[0])+cell(cor[1])+'<blockquote class="xb-q0">‘'+verse(X.q)+'’</blockquote>'+cell(cor[2])+cell(cor[3])+'</div>'+
 '<button type="button" class="xb-link l-l'+(CL.xshow.has("l")?" on":"")+'" data-cl3x="l" aria-pressed="'+CL.xshow.has("l")+'"><span class="xb-ico" aria-hidden="true">'+ICON.l+'</span><span class="xb-name">Link to the whole play</span>'+(lv===1&&!CL.xshow.has("l")?'<span class="xb-q">'+esc(X.L.l[0])+'</span>':"")+(CL.xshow.has("l")?'<span class="xb-a">'+esc(X.L.l[1])+'</span>':"")+'</button>'+
 '<p class="xhint">Tap a corner to reveal the model note. Fade the scaffold: prompts, then icons only, then a blank board in books.</p><div class="q-actions"><button type="button" class="btn red" data-cl3="x-all">'+(CL.xshow.size===5?"Hide every note":"Reveal every note")+'</button><button type="button" class="btn" data-cl3="x-new">Another quotation</button><button type="button" class="btn" data-explode="'+k+'">Open the full explosion</button></div></div>'}

/* ---- cold read honours the filters ---- */
function clCold(){const pick=f=>LINES.filter(L=>!L.pr&&scIn(L.sc)&&(!f.sc||L.sc===f.sc)&&(!f.ch||L.sp===f.ch)&&(!f.th||evsForScene(L.sc).some(e=>e.themes.includes(f.th))));const r=relaxed(pick);const ok=r.items.length?r.items:LINES.filter(L=>!L.pr&&scIn(L.sc));let L,ri,s,end;
 for(let t=0;t<50;t++){L=ok[rnd(ok.length)];s=PLAY[L.si];ri=L.ri;let n=0;end=ri;for(let i=ri;i<s.r.length&&n<8;i++){if(s.r[i][0]==="v")n++;end=i}if(n>=6)break}
 let st=ri;while(st>0&&s.r[st-1][0]==="s")st--;CL.cold={si:L.si,a:st,b:end,gl:false};CL.coldNote=r.note}

/* ---- run a lesson: six stages for one scene ---- */
const LSTAGE=[["Do Now","Retrieval from earlier scenes",5],["Enquiry question","Set up the lesson’s big question",3],["Read","Read the scene, or a passage cold",15],["Explode","One quotation, five lenses",10],["Discuss","Talk with evidence",8],["Exit","Check what stuck",5]];
function lessonBuild(sc){const si=SCI[sc],prev=PLAY.filter((s,i)=>i<si).map(s=>s.id),items=[];prev.slice(-6).forEach(id=>(TQ[id]||{dn:[]}).dn.forEach(d=>items.push({sc:id,q:d[0],a:d[1]})));
 const T=TQ[sc]||{dn:[],pl:[],di:[]},evs=evsForScene(sc),x=XKEYS().filter(k=>xSc(k)===sc);
 const big=(T.di[0]||[evs[0]&&evs[0].debate||"What do we learn in this scene, and why does it matter?"])[0];
 CL.ls={sc,k:0,dn:sample(items,5),big,x:x.length?x[rnd(x.length)]:null,di:(T.di[1]||T.di[0]||[big])[0],pl:T.pl.length?T.pl[rnd(T.pl.length)][0]:"One thing you learned, one quotation you will remember, one question you still have.",shown:false,xs:new Set()}}
function lessonHTML(){const opts=PLAY.filter(s=>scIn(s.id)).map(s=>s.id);if(!CL.ls.sc||!CL.ls.dn||!opts.includes(CL.ls.sc))lessonBuild(CL.f.sc&&opts.includes(CL.f.sc)?CL.f.sc:opts[opts.length-1]);const Lz=CL.ls,s=PLAY[SCI[Lz.sc]],st=LSTAGE[Lz.k];
 let body="";
 if(Lz.k===0)body=Lz.dn.length?'<ol class="dn-list">'+Lz.dn.map(q=>'<li><p class="qz-kind">Recall · '+q.sc+'</p><p class="qz-ask">'+esc(q.q)+'</p>'+(Lz.shown?'<p class="dn-fb">'+esc(q.a)+'</p>':"")+'</li>').join("")+'</ol><div class="q-actions"><button type="button" class="btn red" data-cl3="ls-show">'+(Lz.shown?"Hide answers":"Reveal answers")+'</button></div>':'<p class="disc-q">What do you already believe about witches, kings and fate?</p><p class="be-sub">The first scene: there is nothing to retrieve yet, so collect predictions instead.</p>';
 else if(Lz.k===1)body='<p class="ls-eq">'+esc(Lz.big)+'</p><p class="be-sub">Write it at the top of the page. Every task today answers it.</p>';
 else if(Lz.k===2)body='<p class="rd-sum ls-sum">'+esc(s.sum)+'</p><div class="q-actions"><button type="button" class="btn red" data-g3read="'+Lz.sc+'|">Open '+Lz.sc+' in the Play view</button><button type="button" class="btn" data-cl3="ls-cold">Cold read a passage from it</button></div>'+vigHTML(Lz.sc,"lesson");
 else if(Lz.k===3)body=Lz.x?(()=>{const X=EXPLODE[Lz.x];return '<blockquote class="qb-big">‘'+verse(X.q)+'’</blockquote><p class="who3">'+esc(X.s)+'</p><div class="q-actions"><button type="button" class="btn red" data-explode="'+Lz.x+'">Explode it together</button><button type="button" class="btn" data-cl3="ls-board">Use the four-corner board</button></div>'})():'<p class="be-sub">No model explosion for this scene yet: choose a line from the text and use the board with your own notes.</p><div class="q-actions"><button type="button" class="btn" data-cl-mode="explode">Open the explosion board</button></div>';
 else if(Lz.k===4)body='<p class="disc-q">'+esc(Lz.di)+'</p><ol class="tps">'+FMTS.tps[1].map(([b,t])=>'<li><b>'+b+'</b><span>'+t+'</span></li>').join("")+'</ol>';
 else body='<p class="pl-main">'+esc(Lz.pl)+'</p><p class="be-sub">Back to the enquiry question: ‘'+esc(Lz.big)+'’ Has your answer changed?</p>';
 return '<div class="qz-card board lesson"><div class="dn-head"><div><p class="qz-kind">Run a lesson · '+Lz.sc+' · '+esc(s.t)+'</p><h3 class="cl-title">'+(Lz.k+1)+'. '+st[0]+' <small>'+st[1]+' · about '+st[2]+' min</small></h3></div><div class="q-actions"><label class="sr-only" for="cl3-ls">Scene</label><select id="cl3-ls">'+opts.map(id=>'<option value="'+id+'"'+(id===Lz.sc?" selected":"")+'>'+id+' · '+esc(PLAY[SCI[id]].t)+'</option>').join("")+'</select><button type="button" class="btn" data-cl3="ls-timer">'+st[2]+'-minute timer</button></div></div>'+
 '<ol class="ls-dots" aria-label="Lesson stages">'+LSTAGE.map((x,i)=>'<li><button type="button" class="'+(i===Lz.k?"on":i<Lz.k?"done":"")+'" data-cl3ls="'+i+'" aria-current="'+(i===Lz.k?"step":"false")+'">'+(i+1)+' <span>'+x[0]+'</span></button></li>').join("")+'</ol>'+
 '<div class="ls-body">'+body+'</div><div class="q-actions ls-nav"><button type="button" class="btn" data-cl3="ls-prev"'+(Lz.k?"":" disabled")+'>← Back</button><button type="button" class="btn red" data-cl3="ls-next"'+(Lz.k<5?"":" disabled")+'>'+(Lz.k<5?"Next: "+LSTAGE[Lz.k+1][0]+" →":"Lesson complete")+'</button></div></div>'}

/* ---- cold call: names on this device only ---- */
function names(){return (lsGet("lf3-names")||"").split(/\n|,/).map(s=>s.trim()).filter(Boolean)}
function pickerHTML(){const N=names(),P=CL.pk;return '<div class="qz-card board picker"><p class="qz-kind">Cold call · names are saved on this device only</p><div class="pk-face" id="pk-face" aria-live="polite">'+(P.last?esc(P.last):N.length?"Ready":"Add your class")+'</div><div class="q-actions" style="justify-content:center"><button type="button" class="btn red" data-cl3="pk-go"'+(N.length?"":" disabled")+'>Pick a name</button><button type="button" class="btn" data-cl3="pk-pairs"'+(N.length>1?"":" disabled")+'>Make pairs</button><button type="button" class="btn" data-cl3="pk-show">Show me: 3, 2, 1</button><button type="button" class="btn" data-cl3="pk-reset">Start the list again</button></div><p class="mono pk-left">'+(N.length?(N.length-P.used.length)+" of "+N.length+" not yet picked":"")+'</p><div id="pk-pairs"></div><details class="pk-names"'+(N.length?"":" open")+'><summary>Class list</summary><label class="sr-only" for="pk-in">Names, one per line</label><textarea id="pk-in" rows="6" placeholder="One name per line">'+esc(N.join("\n"))+'</textarea><p class="xhint">Kept in this browser only; never sent anywhere.</p></details></div>'}
function pkGo(){const N=names();if(!N.length)return;let pool=N.filter(n=>!CL.pk.used.includes(n));if(!pool.length){CL.pk.used=[];pool=N}const pick=pool[rnd(pool.length)];CL.pk.used.push(pick);CL.pk.last=pick;const f=$("#pk-face");
 if(f&&!calm()){let k=0;const spin=setInterval(()=>{f.textContent=N[rnd(N.length)];if(++k>9){clearInterval(spin);f.textContent=pick;f.classList.remove("hit");void f.offsetWidth;f.classList.add("hit");const l=document.querySelector(".pk-left");if(l)l.textContent=(N.length-CL.pk.used.length)+" of "+N.length+" not yet picked"}},70)}else renderCL()}
function showMe(){const c=$("#lights");let n=3;c.innerHTML='<p class="showme">3</p>';c.hidden=false;c.classList.remove("on");c.style.opacity="1";const tick=()=>{n--;c.querySelector("p").textContent=n>0?String(n):"Show me!";if(n>0)setTimeout(tick,800);else setTimeout(()=>{c.hidden=true;c.style.opacity=""},1200)};setTimeout(tick,800)}

/* ---- the classroom shell ---- */
CL_MODES.splice(0,CL_MODES.length,["lesson","Run a lesson"],["donow","Do Now"],["plenary","Plenary"],["exit","Exit ticket"],["disc","Discussion"],["explode","Explode a line"],["quote","A line"],["cold","Cold read"],["picker","Cold call"],["timer","Timer"]);
if(!CL_MODES.some(m=>m[0]===CL.mode))CL.mode="donow";
function renderClassroom(){
 if(CL._lim!==CL.limit){CL._lim=CL.limit;CL.pl=null;CL.xl=null;if(CL.ls.sc&&!scIn(CL.ls.sc))CL.ls.sc=null;if(CL.exSc&&!scIn(CL.exSc))CL.exSc=null}
 if(CL.f.sc&&!scIn(CL.f.sc))CL.f.sc="";
 if(!CL.dn||!CL.dn.length||CL.dn[0].type==null)clDoNow();if(!CL.disc||typeof CL.disc!=="object")clDisc();if(!CL.quote||!QB.some(q=>q.key===CL.quote&&byId(q.e).id<=CL.limit))clQuote();
 const scs=PLAY.filter(s=>scIn(s.id));
 const sel=(id,lab,opts,val)=>'<label class="cl-lim" for="'+id+'"><span class="mono">'+lab+'</span><select id="'+id+'"><option value="">Any</option>'+opts.map(([v,l])=>'<option value="'+v+'"'+(v===val?" selected":"")+'>'+esc(l)+'</option>').join("")+'</select></label>';
 $("#class-body").innerHTML='<button type="button" class="board-exit" data-cl3="board">Leave board mode</button><div class="arc-top"><div><p class="lab">For the board</p><h2>Teach it.</h2><p>Everything here is made for the board. Set how far the class has read, then narrow by scene, character or theme.</p></div><div class="cl-tools"><button type="button" class="tog plain" data-cl3="board" title="Hide everything but the board (Escape leaves)">Board mode</button><button type="button" class="tog plain" data-cl3="fs" title="Full screen (F)">Full screen</button><button type="button" class="tog plain" data-cl3="copy" title="Copy the board as plain text">Copy text</button><button type="button" class="tog plain" data-cl3="print" title="Print this board as a handout">Print</button></div></div>'+
 '<div class="cl-filters" role="group" aria-label="Question filters"><label class="cl-lim" for="cl-lim"><span class="mono">We have read up to</span><select id="cl-lim">'+EV.map(e=>'<option value="'+e.id+'"'+(e.id===CL.limit?" selected":"")+'>'+e.sc+' · '+esc(e.title)+'</option>').join("")+'</select></label>'+
 sel("cl3-sc","Scene",scs.map(s=>[s.id,s.id+" · "+s.t]),CL.f.sc)+sel("cl3-ch","Character",CHO,CL.f.ch)+sel("cl3-th","Theme",THO(),CL.f.th)+
 (fOn()?'<button type="button" class="linkish cl-clear" data-cl3="clear">Clear filters</button>':"")+'<p class="cl-count mono" id="cl-count">'+countLine()+'</p></div>'+
 '<div class="game-picks" role="group" aria-label="Choose a tool"><button type="button" class="pick" data-home="tour">▶ The play in 90 seconds</button>'+CL_MODES.map(([k,l])=>'<button type="button" class="pick" data-cl-mode="'+k+'" aria-pressed="'+(CL.mode===k)+'">'+l+'</button>').join("")+'</div><div id="cl-main" class="cl-main"></div><p class="cl-keys mono">Keys: N new · R reveal · F full screen · ← → lesson stages · Space timer</p>';
 renderCL()}
function countLine(){const f=CL.f,dn=tqItems("dn",f).length,di=discPool(f).length,x=xPool(f).length,q=QB.filter(x=>evPassF(byId(x.e),f)).length;return dn+" recall · "+di+" discussion · "+x+" explosions · "+q+" quotations match"}
function clRefresh(){CL.dn=null;CL.disc=null;CL.quote=null;CL.cold=null;CL.pl=null;CL.xl=null;clfSave();const y=window.scrollY;renderClassroom();window.scrollTo({top:y})}
function boardText(){const m=$("#cl-main");return m?m.innerText.replace(/\n{3,}/g,"\n\n").trim():""}
function stageTimer(min){CL.t.set=min*60;CL.t.left=min*60;CL.t.run=true;clearInterval(CL.t.h);CL.t.h=setInterval(ctTick,1000);const b=document.querySelector('[data-cl3="ls-timer"]');if(b)b.textContent="Timer running: see Timer";}
document.addEventListener("click",ev=>{const t=ev.target;let el;
 if((el=t.closest("[data-cl3dnt]"))){ev.stopImmediatePropagation();CL.dnType=el.dataset.cl3dnt;lsSet("lf3-dnt",CL.dnType);clDoNow();renderCL();return}
 if((el=t.closest("[data-cl3fmt]"))){ev.stopImmediatePropagation();CL.fmt=el.dataset.cl3fmt;renderCL();return}
 if((el=t.closest("[data-cl3x]"))){ev.stopImmediatePropagation();const l=el.dataset.cl3x;CL.xshow.has(l)?CL.xshow.delete(l):CL.xshow.add(l);renderCL();return}
 if((el=t.closest("[data-cl3xl]"))){ev.stopImmediatePropagation();CL.xlv=+el.dataset.cl3xl;renderCL();return}
 if((el=t.closest("[data-cl3xw]"))){ev.stopImmediatePropagation();CL.xwho=+el.dataset.cl3xw;renderCL();return}
 if((el=t.closest("[data-cl3ls]"))){ev.stopImmediatePropagation();CL.ls.k=+el.dataset.cl3ls;renderCL();return}
 if(!(el=t.closest("[data-cl3]")))return;ev.stopImmediatePropagation();const a=el.dataset.cl3;
 if(a==="clear"){CL.f={sc:"",ch:"",th:""};clRefresh()}
 else if(a==="pl-new"){clPl();renderCL()}
 else if(a==="x-new"){clX();renderCL()}else if(a==="x-all"){CL.xshow=CL.xshow.size===5?new Set():new Set(["m","i","f","a","l"]);renderCL()}
 else if(a==="ls-next"){if(CL.ls.k<5)CL.ls.k++;renderCL()}else if(a==="ls-prev"){if(CL.ls.k>0)CL.ls.k--;renderCL()}else if(a==="ls-show"){CL.ls.shown=!CL.ls.shown;renderCL()}
 else if(a==="ls-cold"){CL.f.sc=CL.ls.sc;CL.cold=null;CL.mode="cold";clfSave();renderClassroom()}
 else if(a==="ls-board"){CL.xl=CL.ls.x;CL.xshow=new Set();CL.mode="explode";renderClassroom()}
 else if(a==="ls-timer"){stageTimer(LSTAGE[CL.ls.k][2])}
 else if(a==="pk-go")pkGo();else if(a==="pk-reset"){CL.pk={last:null,used:[]};renderCL()}else if(a==="pk-show")showMe();
 else if(a==="pk-pairs"){const N=shuffle(names()),P=[];for(let i=0;i<N.length;i+=2)P.push(N.slice(i,i+2+(N.length-i===3?1:0)));if(N.length%2&&P.length>1&&P[P.length-1].length===1)P.pop();$("#pk-pairs").innerHTML='<ol class="pk-pairs">'+P.map(p=>'<li>'+p.map(esc).join(" &amp; ")+'</li>').join("")+'</ol>'}
 else if(a==="fs"){const d=document;try{if(d.fullscreenElement)d.exitFullscreen();else{d.documentElement.dataset.clfs="1";d.documentElement.requestFullscreen().catch(()=>{delete d.documentElement.dataset.clfs})}}catch(e){delete d.documentElement.dataset.clfs}}
 else if(a==="board"){const r=document.documentElement;if(r.dataset.clfs){if(document.fullscreenElement)document.exitFullscreen();delete r.dataset.clfs}else r.dataset.clfs="board"}
 else if(a==="copy")copyText(boardText(),el);
 else if(a==="print"){document.documentElement.classList.add("print-board");setTimeout(()=>{window.print();setTimeout(()=>document.documentElement.classList.remove("print-board"),400)},60)}
},true);
document.addEventListener("change",ev=>{const el=ev.target;if(!el.id)return;
 if(el.id==="cl3-sc"){CL.f.sc=el.value;if(el.value&&el.value!==CL.ls.sc)CL.ls={sc:null,k:0};clRefresh()}
 else if(el.id==="cl3-ch"){CL.f.ch=el.value;clRefresh()}
 else if(el.id==="cl3-th"){CL.f.th=el.value;clRefresh()}
 else if(el.id==="cl-lim"){setTimeout(clfSave,0)}
 else if(el.id==="cl3-ex"){CL.exSc=el.value;CL.exShown=false;renderCL()}
 else if(el.id==="cl3-ls"){lessonBuild(el.value);renderCL()}});
document.addEventListener("input",ev=>{if(ev.target.id==="pk-in"){lsSet("lf3-names",ev.target.value);CL.pk={last:null,used:[]};const l=document.querySelector(".pk-left");const N=names();if(l)l.textContent=N.length?N.length+" of "+N.length+" not yet picked":"";document.querySelectorAll('[data-cl3="pk-go"],[data-cl3="pk-pairs"]').forEach((b,i)=>b.disabled=i?N.length<2:!N.length)}});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&document.documentElement.dataset.clfs==="board"){delete document.documentElement.dataset.clfs;return}});
document.addEventListener("keydown",ev=>{if(S.view!=="classroom"||ev.metaKey||ev.ctrlKey||ev.altKey)return;const tg=ev.target;if(tg.closest&&tg.closest("input,textarea,select,[contenteditable]"))return;if(document.querySelector("dialog[open]"))return;const k=ev.key.toLowerCase();
 const click=sel=>{const b=document.querySelector("#cl-main "+sel);if(b){b.click();return true}return false};
 if(k==="n"){if(click("[data-cl-new]")||click("[data-cl-disc]")||click("[data-cl-quote]")||click('[data-cl3="pl-new"]')||click('[data-cl3="x-new"]')||click("[data-cold-new]")||click('[data-cl3="pk-go"]'))ev.preventDefault()}
 else if(k==="r"){if(click("[data-cl-reveal]")||click("[data-cl-exshow]")||click('[data-cl3="x-all"]')||click('[data-cl3="ls-show"]')||click("[data-cold-where]"))ev.preventDefault()}
 else if(k==="f"){const b=document.querySelector('[data-cl3="fs"]');if(b){b.click();ev.preventDefault()}}
 else if(k==="arrowright"&&CL.mode==="lesson"){click('[data-cl3="ls-next"]');ev.preventDefault()}
 else if(k==="arrowleft"&&CL.mode==="lesson"){click('[data-cl3="ls-prev"]');ev.preventDefault()}
 else if(k===" "&&CL.mode==="timer"&&!(tg.closest&&tg.closest("button"))){click("[data-ct-go]");ev.preventDefault()}});

/* ================= STAGE 3 · HOOKS, SECRETS, FAMILIARS ================= */
Object.keys(X3).forEach(k=>{EXPLODE[k]=X3[k]});
EGGS.push(
 ["familiars","The familiars","A toad, a rat, a Harpier too: / they hide in Organiser, Arcs and Quotes from you."],
 ["pace","Petty pace","Type ‘tomorrow, and tomorrow’ out, / and see what petty pace is about.","5.5"],
 ["equivocator","The equivocator","Stake three crowns, and swear it true, / five times running, as equivocators do."],
 ["untimely","Untimely ripped","Defeat the tyrant, sword in hand, / with all three lives, as Macduff planned.","5.8"],
 ["curtain","Curtain call","Find the prop in every scene, / and take your bow where the players have been."]
);
GL.snail=()=>'<path d="M10 80 Q30 70 60 74 L90 80 Q92 86 84 86 L14 86Z"/><circle cx="50" cy="56" r="22"/><path class="sp" stroke-width="3" d="M50 56 m-12 0 a12 12 0 1 0 12 -12 a7 7 0 1 0 6 7"/><path class="s" stroke-width="3" d="M80 74 l6 -18 M86 76 l10 -14"/><circle class="r" cx="86" cy="55" r="3"/><circle class="r" cx="96" cy="61" r="3"/>';
/* prop clicks, by pointer or keyboard */
document.addEventListener("click",ev=>{const t=ev.target;let el;
 if((el=t.closest&&t.closest(".vg-prop"))){ev.stopImmediatePropagation();findProp(el.dataset.prop,el);return}
 if((el=t.closest("[data-propcard]"))){ev.stopImmediatePropagation();propCard(el.dataset.propcard,false);return}
 if((el=t.closest("[data-propgo]"))){ev.stopImmediatePropagation();window.scrollTo({top:0});setScene(SCI[el.dataset.propgo]);return}
 if((el=t.closest("[data-propread]"))){ev.stopImmediatePropagation();const p=PROPS[PROPI[el.dataset.propread]];$("#egg").hidden=true;window.scrollTo({top:0});readTo(p[0],0,p[2].split(" / ")[0]);return}
 if((el=t.closest("[data-curtain]"))){ev.stopImmediatePropagation();curtainCall();return}
 if((el=t.closest("[data-fam]"))){ev.stopImmediatePropagation();famFound(el.dataset.fam,el);return}
},true);
document.addEventListener("keydown",ev=>{if((ev.key==="Enter"||ev.key===" ")&&ev.target.classList&&ev.target.classList.contains("vg-prop")){ev.preventDefault();findProp(ev.target.dataset.prop,ev.target)}});
/* hovering a picture for a while gives a nudge */
let vigHover=null;document.addEventListener("pointerover",ev=>{const v=ev.target.closest&&ev.target.closest(".vig");if(!v){clearTimeout(vigHover);vigHover=null;return}if(vigHover)return;vigHover=setTimeout(()=>{const g=v.querySelector(".vg-prop:not(.found)");if(g&&!calm()){g.classList.remove("nudge");void g.getBoundingClientRect();g.classList.add("nudge")}},6000)});
/* ---- the familiars: three creatures hidden in study pages ---- */
const FAM={paddock:["know-body","Paddock","Paddock calls.","Second Witch, 1.1","A toad: the Second Witch’s familiar. Toads were thought to carry poison and serve witches, and ‘Toad, that under cold stone’ is the first ingredient into the cauldron in 4.1.",'<ellipse cx="50" cy="64" rx="34" ry="20"/><circle cx="34" cy="44" r="10"/><circle cx="66" cy="44" r="10"/><circle class="g" cx="34" cy="43" r="4"/><circle class="g" cx="66" cy="43" r="4"/><path class="sp" stroke-width="3" d="M34 70 q16 8 32 0"/><path d="M16 74 l-10 12 h16Z M84 74 l10 12 h-16Z"/>'],
 harpier:["arcs-body","Harpier","Harpier cries, ‘’Tis time, ’tis time.’","Third Witch, 4.1","The Third Witch’s familiar, probably named after the harpy, a monster that was half woman, half bird. It gives the signal to begin the spell.",'<path d="M50 30 Q20 10 4 30 Q26 30 32 44 Q14 44 8 60 Q30 54 40 58Z M50 30 Q80 10 96 30 Q74 30 68 44 Q86 44 92 60 Q70 54 60 58Z"/><circle cx="50" cy="40" r="11"/><circle class="r" cx="46" cy="38" r="2"/><circle class="r" cx="54" cy="38" r="2"/><path d="M40 52 h20 l-4 30 h-12Z"/>'],
 rat:["quotes-body","The rat without a tail","And like a rat without a tail, / I’ll do, I’ll do, and I’ll do.","First Witch, 1.3","Witches were believed to change into animals, though never perfectly: a witch turned rat would have no tail. ‘I’ll do, I’ll do, and I’ll do’ sounds like a threat that never says what it will do.",'<ellipse cx="46" cy="62" rx="32" ry="18"/><path d="M74 54 L96 62 L74 72Z"/><circle cx="72" cy="48" r="7"/><circle class="r" cx="84" cy="60" r="2.4"/><path class="s" stroke-width="3" d="M30 78 v10 M58 78 v10"/>']};
function famsFound(){try{return new Set(JSON.parse(lsGet("lf3-fam")||"[]"))}catch(e){return new Set()}}
function famFound(id,el){const f=famsFound(),fresh=!f.has(id);f.add(id);lsSet("lf3-fam",JSON.stringify([...f]));const F=FAM[id];if(el)el.classList.add("got");
 if(f.size===3&&fresh){egg("familiars","witches","The familiars","<blockquote>"+esc(F[2])+"</blockquote><p>All three familiars found: Gray-Malkin’s friends. In 1.1 and 4.1 the witches answer their calls, which hints that they serve someone, or something, too.</p>");return}
 toast("witches",(fresh?"Familiar found · ":"Familiar · ")+f.size+" of 3",F[1],'<blockquote>‘'+verse(F[2])+'’</blockquote><p class="mono" style="color:var(--ink-3)">'+esc(F[3])+'</p><p>'+esc(F[4])+'</p>')}
function placeFamiliars(){Object.entries(FAM).forEach(([id,F])=>{const box=document.getElementById(F[0]);if(!box||!box.firstElementChild||box.querySelector(".familiar"))return;box.insertAdjacentHTML("afterbegin",'<button type="button" class="familiar fam-'+id+(famsFound().has(id)?" got":"")+'" data-fam="'+id+'" aria-label="Something small is hiding here"><svg class="glyph" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><g filter="url(#rough)">'+F[5]+'</g></svg></button>')})}
try{const mo=new MutationObserver(()=>placeFamiliars());["know-body","arcs-body","quotes-body"].forEach(id=>{const el=document.getElementById(id);if(el)mo.observe(el,{childList:true})})}catch(e){}
/* ---- petty pace: type ‘tomorrow and tomorrow’ ---- */
let buf3="";document.addEventListener("keydown",ev=>{if(ev.key.length!==1)return;buf3=(buf3+ev.key.toLowerCase()).slice(-40);if(buf3.replace(/[^a-z]/g,"").endsWith("tomorrowandtomorrow")){buf3="";
 spawn("walker snail",G("snail"),1,17000,()=>({bottom:"3vh",width:"58px",animationDuration:"16s"}));
 egg("pace","snail","Petty pace","<blockquote>Tomorrow, and tomorrow, and tomorrow, / Creeps in this petty pace from day to day</blockquote><p>Macbeth, 5.5. Watch it creep. The repetition and the ‘and… and’ slow the line down until time itself seems to crawl.</p>")}});
/* Witching hour toggle re-check, since there are more secrets now */
setTimeout(()=>{try{checkAllEggs()}catch(e){}},2000);


