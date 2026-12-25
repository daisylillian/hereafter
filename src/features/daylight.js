/* ================= NIGHT AND DAY (Arcs) =================
   The light in every scene as one long woodcut: 29 blocks, a skyline under them and a red dagger where somebody is killed.
   Data in src/content/08-light.js. The picture is one decorative SVG; 29 ordinary buttons lie over it, and the line opens below. */
const LT_NAME={n:"Night",e:"Nightfall or daybreak",m:"Daytime made dark",d:"Daylight",u:"The text does not say"};
const LT_W=34,LT_H=150,LT_SKY=104;
/* what stands on the skyline in each scene: heath, castle, palace, wood, wood coming closer */
const LT_LAND={"1.1":"heath","1.2":"tents","1.3":"heath","1.4":"hall","1.5":"castle","1.6":"castle","1.7":"castle","2.1":"castle","2.2":"castle","2.3":"castle","2.4":"hill","3.1":"hall","3.2":"hall","3.3":"trees","3.4":"hall","3.5":"heath","3.6":"hall","4.1":"heath","4.2":"castle","4.3":"hall","5.1":"castle","5.2":"tents","5.3":"castle","5.4":"trees","5.5":"castle","5.6":"trees","5.7":"tents","5.8":"castle","5.9":"castle"};
const LT_ART={
 heath:'M0 150V120Q8 113 17 117T34 116V150Z M7 117q-1-9-5-12M7 117q0-8 4-13M26 116q0-7 4-10',
 hill:'M0 150V122Q17 104 34 122V150Z',
 tents:'M0 150V124H4L11 108L18 124H21L27 112L33 124H34V150Z M11 108V101h5M27 112V106h4',
 hall:'M0 150V124H5V112L17 102L29 112V124H34V150Z',
 castle:'M0 150V122H5V104H8V107H11V104H14V107H17V104H20V114H23V111H26V114H29V122H34V150Z',
 trees:'M0 150V124H3L7 112L11 124H13L18 105L23 124H25L29 113L33 124H34V150Z'};
function ltSky(sc,k,x){
 let s="";const R=(a,b,w,h,c)=>'<rect class="'+c+'" x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'"/>';
 s+=R(0,0,LT_W,LT_H,k==="n"?"lt-n":k==="u"?"lt-u":"lt-d");
 if(k==="e")for(let i=0;i<13;i++){const y=sc==="2.3"?96-i*8:i*8,h=7.4-i*.56;s+=R(0,sc==="2.3"?y+8-h:y,LT_W,+h.toFixed(2),"lt-n")}   /* the dark thins from the top at nightfall; at daybreak it lifts from the ground */
 if(k==="m"){let d="";for(let i=-3;i<14;i++)d+="M0 "+(i*8+26)+"L34 "+(i*8);s+='<path class="lt-h" d="'+d+'"/><path class="lt-n" d="M3 30q-1-9 8-9q3-8 11-4q9-1 9 7q4 7-5 8H8q-5 0-5-2z"/>';if(sc!=="2.4")s+='<path class="lt-n" d="M19 36l-7 15h5l-4 15l13-20h-6l5-10z"/>';else s+='<circle class="lt-n" cx="17" cy="62" r="9"/><circle class="lt-o" cx="17" cy="62" r="12"/>'}
 if(k==="d"){let d="";for(let a=0;a<12;a++){const t=a*Math.PI/6,q=a%2?16:13.5;d+="M"+(17+10*Math.cos(t)).toFixed(1)+" "+(34+10*Math.sin(t)).toFixed(1)+"L"+(17+q*Math.cos(t)).toFixed(1)+" "+(34+q*Math.sin(t)).toFixed(1)}s+='<circle class="lt-n" cx="17" cy="34" r="7.4"/><path class="lt-o" d="'+d+'"/>'}
 if(k==="n"&&sc!=="2.1"){[[7,14],[26,22],[12,48],[28,58],[5,74],[21,82]].forEach((p,i)=>{if((i+sc.charCodeAt(2))%3)s+='<path class="lt-s" d="M'+p[0]+' '+(p[1]-2.6)+'l.8 1.8l1.8.8l-1.8.8l-.8 1.8l-.8-1.8l-1.8-.8l1.8-.8z"/>'})}
 if(sc==="1.7"||sc==="3.5")s+='<path class="lt-s" d="M21 24a10 10 0 1 0 5 15a8 8 0 1 1-5-15z"/>';
 if(sc==="5.1")s+='<path class="lt-s" d="M14.5 60h5v24h-5z"/><path class="lt-s" d="M17 40q6 8 3.4 13q-1.4 3-3.4 3t-3.4-3Q11 48 17 40z"/>';
 return s}
function lightSVG(){const W=LIGHT.length*LT_W;
 return '<svg class="lt-svg" viewBox="0 0 '+W+' '+LT_H+'" preserveAspectRatio="none" aria-hidden="true" focusable="false">'+LIGHT.map((L,i)=>{const kill=LIGHT_KILL[L[0]];
  return '<g transform="translate('+i*LT_W+' 0)">'+ltSky(L[0],L[1])+'<path class="lt-land'+(L[1]==="n"||L[1]==="e"?" dk":"")+'" d="'+LT_ART[LT_LAND[L[0]]]+'"/>'+(kill?'<path class="lt-k" d="M17 97l-3.6-9V56h7.2v32z M9 52h16v4.4H9z M15 39h4v13h-4z M17 33a3.2 3.2 0 1 1 0 6.4a3.2 3.2 0 1 1 0-6.4z"/>':"")+(i&&PLAY[SCI[L[0]]].s===1?'<path class="lt-act" d="M0 0V150"/>':"")+'</g>'}).join("")+'</svg>'}
function renderLight(){
 const at=LIGHT.some(L=>L[0]===S.light)?S.light:"2.1",L=LIGHT.find(x=>x[0]===at),i=SCI[at],kill=LIGHT_KILL[at];
 const old=$("#arcs-body .lt-scroll"),sx=old?old.scrollLeft:null;
 $("#arcs-body").innerHTML='<div class="arc-top"><div><p class="lab">One reading of the play</p><h2>Night and day</h2><p>The light in every scene, taken from what the characters say. A dagger marks a killing.</p></div>'+arcSeg()+'</div>'+
 '<div class="lt-scroll"><div class="lt"><div class="lt-acts" aria-hidden="true">'+ACTS.map(a=>'<span style="flex:'+PLAY.filter(s=>s.a===a.n).length+'">'+a.r+'</span>').join("")+'</div>'+lightSVG()+
 '<div class="lt-row" role="group" aria-label="Choose a scene">'+LIGHT.map(x=>'<button type="button" class="lt-b" data-light="'+x[0]+'" aria-pressed="'+(x[0]===at)+'" aria-label="'+esc(x[0]+", "+PLAY[SCI[x[0]]].t+". "+LT_NAME[x[1]]+(LIGHT_KILL[x[0]]?". Killed: "+LIGHT_KILL[x[0]]:""))+'" title="'+esc(x[0]+" · "+LT_NAME[x[1]])+'"><span>'+x[0]+'</span></button>').join("")+'</div></div></div>'+
 '<section class="lt-say" aria-live="polite"><p class="mono"><b>'+at+'</b> · '+LT_NAME[L[1]]+(kill?' · <span class="lt-dead">Killed: '+esc(kill)+'</span>':"")+'</p><h3>'+esc(PLAY[i].t)+'</h3>'+(L[2]?'<blockquote>‘'+verse(L[2])+'’</blockquote>':"")+'<p>'+esc(L[3])+'</p><button type="button" class="btn" data-sgo="readsc:'+at+'">Read '+at+' in the play</button></section>'+
 '<ul class="lt-key">'+["n","e","m","d","u"].map(k=>'<li><svg viewBox="0 0 34 104" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">'+ltSky(k==="n"?"3.4":k==="e"?"3.2":"1.1",k)+'</svg><span><b>'+LT_NAME[k]+'</b>'+LIGHT.filter(x=>x[1]===k).length+' scenes</span></li>').join("")+'</ul>'+
 '<div class="readit"><div><p class="mono">What it shows</p><p>From 1.7 to 3.5 only one scene, 3.1, is in plain daylight. Duncan and Banquo are both killed when the light has gone, after the Macbeths have asked for darkness.</p></div>'+
 '<div><p class="mono">Why it matters</p><p>Plays at the Globe began in the afternoon, in daylight. The audience could see perfectly well, so the actors’ words, torches and candles had to make the night. That is worth saying in an answer about stagecraft or context.</p></div>'+
 '<div><p class="mono">Argue it</p><p>Macbeth is killed by day, in the open. Is the light a sign of order returning, or has he stopped trying to hide? The text leaves eight scenes unlit: how would you light 4.2?</p></div></div>'+
 '<p class="lt-more"><button type="button" class="btn" data-trace="motif:dark" data-goview="trace">Trace darkness and light →</button></p>';
 const sc=$("#arcs-body .lt-scroll"),b=sc&&sc.querySelector('[aria-pressed="true"]');
 if(sc)sc.scrollLeft=sx!=null?sx:b?b.offsetLeft-sc.clientWidth/2:0;
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-light]");if(!b)return;S.light=b.dataset.light;renderLight();const n=$('[data-light="'+S.light+'"]');if(n)n.focus({preventScroll:true})});
