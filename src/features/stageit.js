/* ================= STAGE IT (Games, Big picture; 24 Dec 2026) =================
   The pupil directs six moments: three ways to stage each, three ways to light it, drawn on a woodcut stage. Every choice
   says what it makes the audience think (a reading), the line that supports it and what it gives up. Then one sentence about
   the play as a performance (AO2). Nothing is saved: choices and the sentence live in SG12S for this visit.
   Every line must be an exact quotation of its scene (tools/check.mjs checks SG12). A door to it sits in the Play at each scene. */
const SG12=[
 {id:"witches",sc:"1.3",t:"The three Witches",q:"Macbeth meets the Witches. Who, or what, are they?",f:[410,170],o:[
  {t:"Three figures from a nightmare",d:"Tall, hooded shapes that do not move like people.",r:"Evil is out there in the world, and it has come looking for Macbeth.",l:"That look not like th’inhabitants o’th’ earth,",c:"They can seem so strange that nobody would believe them."},
  {t:"Three ordinary women",d:"They could have followed the battle, picking through what was left.",r:"What they say has power only because Macbeth wants it to. The danger is already in him.",l:"You should be women,",c:"The scene loses some of its terror."},
  {t:"Voices in the fog",f:[130,190,170],d:"Eyes, a movement, a voice. We never see a whole face.",r:"We share Macbeth’s doubt about what is real, and ‘Fair is foul’ starts to happen to us.",l:"The earth hath bubbles, as the water has,",c:"Banquo describes their beards and lips, so the words and the picture may not match."}],
  w:"If the Witches appear as …, their words seem …, because …"},
 {id:"dagger",sc:"2.1",t:"The dagger",q:"Macbeth reaches for a dagger. What does the audience see?",f:[330,150],o:[
  {t:"A real dagger, hanging",d:"A dagger hangs in the air in front of him. We see exactly what he sees.",r:"The supernatural seems real. Something is leading him, so we may blame him a little less.",l:"I see thee yet, in form as palpable",c:"It is harder to show a mind that is breaking."},
  {t:"Nothing at all",d:"He clutches at empty air. We see a man and his own hand.",r:"The dagger is in his mind. We watch guilt begin before the murder has happened.",l:"There’s no such thing.",c:"It is harder to believe that the witches still have power here."},
  {t:"The shadow of a dagger",d:"A light throws a huge blade across the wall. It moves when his hand moves.",r:"We cannot be sure. The shadow is real, but he may be making it himself.",l:"A dagger of the mind, a false creation,",c:"A clever effect can pull attention away from the words."}],
  w:"By letting the audience see …, a production could suggest that Macbeth is …"},
 {id:"hands",sc:"2.2",t:"After the murder",q:"Macbeth comes back from Duncan’s room. How much blood do we see?",f:[250,190],o:[
  {t:"Blood to the elbow",d:"Both hands are red, and so are the daggers. It is the only colour on the stage.",r:"We are made to look at what the play only describes. The murder happened offstage, but the guilt is in full view.",l:"Will all great Neptune’s ocean wash this blood",c:"Shock can drown out the quiet fear in the words."},
  {t:"Clean hands",d:"He stares at hands that look perfectly clean.",r:"The stain is in his conscience. When Lady Macbeth says water will be enough, we know she is wrong.",l:"A little water clears us of this deed.",c:"The script has real daggers and real blood in it, so a director would need to explain the choice."},
  {t:"Too dark to tell",f:[462,290,210],d:"Two shapes in the dark, whispering. The only light is under the door where someone is knocking.",r:"We listen harder. Every sound becomes a threat, just as it does for them.",l:"Wake Duncan with thy knocking.",c:"We lose their faces at the worst moment of their lives."}],
  w:"The audience never sees the murder. Showing … instead makes them …"},
 {id:"ghost",sc:"3.4",t:"Banquo’s ghost",q:"Macbeth sees Banquo at the feast. Do we?",f:[300,150],o:[
  {t:"The ghost sits down",d:"Banquo walks in, covered in blood, and takes Macbeth’s chair. The First Folio has a stage direction for this.",r:"We are inside Macbeth’s mind, or the dead really do come back. Either way, we see why he is terrified.",l:"never shake / Thy gory locks at me.",c:"The lords look foolish for seeing nothing."},
  {t:"The chair stays empty",d:"He shouts at a chair with nobody in it.",r:"We see what the lords see: a king losing control in public. His guilt has no outside cause.",l:"You look but on a stool.",c:"We watch him from a distance and may feel less for him."},
  {t:"Every guest is Banquo",d:"One by one, all the lords turn round with Banquo’s face.",r:"There is nowhere for Macbeth to look. A crime against one man has spoiled every friendship he has.",l:"the very painting of your fear",c:"It is a long way from the script, so it needs a strong reason."}],
  w:"Whether the ghost is seen or not changes how the audience judges Macbeth, because …"},
 {id:"sleep",sc:"5.1",t:"Lady Macbeth’s candle",q:"Lady Macbeth walks in her sleep. How alone is she?",f:[300,170],o:[
  {t:"One candle, an empty stage",f:[340,200,150],d:"A small light crosses a very large darkness.",r:"The woman who called on ‘thick night’ now cannot bear the dark. She has nobody left.",l:"she has light by her continually",c:"We may forget that other people are listening."},
  {t:"Two people watching",d:"The Doctor and the Gentlewoman stand close by, and he writes down every word.",r:"Her secret is not a secret any more. Private guilt becomes evidence.",l:"I will set down what comes from her",c:"It can feel like a detective scene, and we feel less pity."},
  {t:"Among the audience",d:"The house lights come up. She walks between the seats, looking straight at us and not seeing us.",r:"We know what she did, so we become her witnesses. It is hard to look away and hard to judge.",l:"Who knows it when none can call our power to account?",c:"Coming so close can break the spell of the play."}],
  w:"In Act 1 Lady Macbeth seemed … Here, staging her … shows how far she has …"},
 {id:"end",sc:"5.9",t:"The last picture",q:"Macbeth is dead and Malcolm is king. What does the audience go home with?",f:[300,140],o:[
  {t:"The tyrant’s head",d:"Macduff holds it up for everyone to see, as the stage direction asks.",r:"Justice is done, but the play that began with a severed head ends with one too. Has violence really stopped?",l:"Behold where stands / Th’usurper’s cursèd head",c:"A bad prop can make an audience laugh."},
  {t:"Only the crown",d:"No head, no body. Macduff brings back the crown and puts it in Malcolm’s hands.",r:"What matters is that order returns. Macbeth has become nothing, and the crown goes back where it belongs.",l:"the time is free",c:"It makes the ending neater than the play may want it to be."},
  {t:"The Witches are still there",d:"Everyone cheers for Malcolm. Behind them, three figures watch, and wait.",r:"The danger has not gone. ‘Hail’ was the Witches’ word first, and it could all begin again.",l:"Hail, King of Scotland.",c:"Shakespeare does not bring them back here, so say clearly that it is a director’s idea."}],
  w:"Ending on … leaves the audience feeling …, which suggests that power …"}];
const SG12L={candle:["Candle","Candlelight leaves most of the stage black, so we search the dark along with the characters."],day:["Daylight","At the Globe the sun was up. Shakespeare’s words had to make the night, so the audience had to listen for it."],red:["Red light","Red tells us what to feel before anyone speaks. Is that a help, or is it doing the actors’ job?"]};
const SG12S={k:0,pick:null,lit:"candle",txt:{}};
/* ---------- the stage, drawn ---------- */
const sg12Fig=(x,o)=>{o=o||{};const y=o.y||302,s=o.s||1,f=o.f?-1:1;return '<g class="sg-f '+(o.c||"")+'" transform="translate('+x+' '+y+') scale('+s*f+' '+s+')">'+
  (o.lady?'<path d="M-15 -108Q-19 -134 0 -135Q19 -134 15 -108L18 -78Q34 -40 42 0H-42Q-34 -40 -18 -78Z"/><path class="fa" d="M-8 -121Q0 -131 8 -121L7 -108Q0 -101 -7 -108Z"/>':
   '<circle cx="0" cy="-122" r="12"/><path d="M-9 -111H9L21 -100Q30 -50 34 0H-34Q-30 -50 -21 -100Z"/>')+
  '<path class="cut" d="M-10 -84L-17 -6M0 -80V-6M10 -84L17 -6"/>'+
  (o.arm?'<path d="M12 -98L'+(o.arm==="up"?'52 -122L56 -113L20 -80Z':'60 -86L60 -77L16 -76Z')+'"/>'+(o.hand?'<circle class="'+o.hand+'" cx="'+(o.arm==="up"?56:63)+'" cy="'+(o.arm==="up"?-119:-82)+'" r="7"/>':''):"")+
  (o.crown?'<path class="gd" d="M-12 -132L-13 -147L-6 -139L0 -150L6 -139L13 -147L12 -132Z"/>':"")+(o.blood?'<path class="rd" d="M-9 -132Q0 -142 9 -131L6 -120Q8 -108 4 -106Q3 -117 -2 -119Q-6 -110 -8 -113ZM-14 -92L-6 -60L-10 -58ZM12 -88L9 -50L5 -52Z"/>':"")+'</g>'};
const sg12Gl=(n,x,y,s,c)=>'<g class="glyph '+(c||"")+'" transform="translate('+x+' '+y+') scale('+s+')">'+GL[n]()+'</g>';
const sg12Eyes=(x,y,s)=>'<g class="lt" transform="translate('+x+' '+y+') scale('+s+')"><path class="dk" d="M-38 4Q-30 -26 0 -24Q30 -26 38 4Q26 22 0 20Q-26 22 -38 4Z"/><path d="M-20 0Q-12 -9 -4 0Q-12 6 -20 0ZM4 0Q12 -9 20 0Q12 6 4 0Z"/></g>';
const sg12Wisp=(y,o)=>'<path class="lt fog" style="opacity:'+o+'" d="M64 '+y+'q60 -26 118 -4t120 -4t118 4t116 -6v26q-60 18 -118 2t-118 4t-118 -4t-118 6Z"/>';
const SG12A={
 dagger:[()=>sg12Fig(190,{arm:"up"})+'<path class="cut2" d="M368 52V104"/>'+sg12Gl("dagger",318,100,1),()=>sg12Fig(230,{arm:"up"})+'<path class="lt2" d="M322 158q18 -12 30 2M326 178q22 -6 34 8M318 196q14 2 20 12"/>',
  ()=>'<g class="shade" transform="translate(250 60) rotate(8)"><path d="M112 0h20v44h-20zM78 44h88l-12 18h-64ZM104 62h36l-6 116l-12 40l-12 -40Z"/></g>'+sg12Fig(190,{arm:"up"})],
 witches:[()=>sg12Fig(140,{})+sg12Fig(96,{s:.94})+sg12Gl("witchA",236,132,1.7)+sg12Gl("witchB",314,122,1.8)+sg12Gl("witchC",392,132,1.7),
  ()=>sg12Fig(140,{})+sg12Fig(96,{s:.94})+sg12Fig(368,{lady:1,s:.86,f:1})+sg12Fig(432,{lady:1,s:.95,f:1})+sg12Fig(492,{lady:1,s:.8,f:1})+'<path class="cut2" d="M330 303l54 -8M400 306l70 4"/>',
  ()=>sg12Fig(140,{})+sg12Fig(96,{s:.94})+sg12Eyes(350,150,1)+sg12Eyes(446,120,1.25)+sg12Eyes(490,206,.85)+sg12Wisp(208,.5)+sg12Wisp(246,.72)+sg12Wisp(280,.9)],
 hands:[()=>sg12Fig(410,{lady:1,f:1})+sg12Fig(210,{arm:"flat",hand:"rd big"})+'<g transform="translate(278 206)"><path class="rd" d="M-6 0q-3 24 1 40q6 -4 4 -14l3 -26ZM8 2q2 16 5 28q5 -6 2 -16l-1 -12Z"/></g>'+'<g transform="translate(262 206) rotate(24) scale(.62)">'+GL.dagger()+'</g>',
  ()=>sg12Fig(410,{lady:1,f:1})+sg12Fig(210,{arm:"flat",hand:"lt"})+'<g class="lt" transform="translate(326 246)"><path d="M-30 0H30Q26 26 0 26Q-26 26 -30 0Z"/><path class="cutd" d="M-22 7Q-10 1 0 7T22 7"/></g><path d="M300 272h52v30h-52z"/>',
  ()=>sg12Fig(240,{c:"dim"})+sg12Fig(310,{lady:1,f:1,c:"dim"})+'<path class="lt" d="M424 296h78v6h-78z"/><path class="lt2" d="M446 130q12 10 0 22M460 120q20 20 0 42M474 110q28 30 0 62"/>'],
 ghost:[()=>sg12Tab([1,3])+sg12Fig(300,{s:.86,y:246,c:"pale",blood:1})+sg12Clo()+sg12Fig(110,{crown:1,arm:"up"}),()=>sg12Tab([1,3])+sg12Clo()+sg12Fig(110,{crown:1,arm:"up"}),
  ()=>sg12Tab([])+[210,260,340,390].map((x,i)=>sg12Fig(x,{s:.8,y:246,c:"pale",blood:1})).join("")+sg12Fig(300,{s:.86,y:246,c:"pale",blood:1})+sg12Clo()+sg12Fig(110,{crown:1,arm:"up"})],
 sleep:[()=>sg12Cand(300,{}),()=>sg12Fig(150,{s:.98})+'<g class="lt" transform="translate(178 214) rotate(-10)"><path d="M0 0H26V32H0Z"/><path class="cutd" d="M5 8H21M5 15H21M5 22H15"/></g>'+sg12Fig(460,{lady:1,f:1,s:.96})+sg12Cand(300,{}),
  ()=>sg12Cand(300,{y:286,s:1.05})+[70,128,186,246,356,414,472,530].map((x,i)=>'<path class="hd" d="M'+(x-27)+' 372Q'+(x-27)+' '+(338-i%3*5)+' '+(x-9)+' '+(334-i%3*5)+'a13 15 0 1 1 18 0Q'+(x+27)+' '+(338-i%3*5)+' '+(x+27)+' 372Z"/>').join("")],
 end:[()=>sg12Fig(410,{crown:1})+sg12Fig(470,{s:.92})+sg12Fig(210,{arm:"up"})+'<path d="M262 112h7v190h-7z"/><g transform="translate(265 104)"><path d="M-15 -14Q-14 -32 0 -32Q15 -32 15 -14Q15 6 6 15L-6 15Q-15 6 -15 -14Z"/><path class="cut" d="M-9 -12h6M3 -12h6M-6 3q6 -5 12 0"/><path class="rd" d="M-8 14h16l-3 20l-4 -8l-4 14Z"/></g>',
  ()=>sg12Fig(410,{f:1})+sg12Fig(210,{arm:"flat"})+'<g transform="translate(270 174) scale(.8)"><path class="gd" d="M0 50L-8 4L20 26L42 -8L64 26L92 4L84 50Z"/></g>'+sg12Fig(478,{s:.9,f:1})+sg12Fig(140,{s:.9}),
  ()=>'<g class="back">'+sg12Gl("witchA",212,96,1.15)+sg12Gl("witchB",252,90,1.2)+sg12Gl("witchC",300,96,1.15)+'</g>'+sg12Fig(300,{crown:1})+sg12Fig(170,{arm:"up"})+sg12Fig(118,{s:.92,arm:"up"})+sg12Fig(430,{f:1,arm:"up"})+sg12Fig(484,{f:1,s:.92,arm:"up"})]};
function sg12Tab(seats){return '<path d="M262 96h76l-6 60v90h-64v-90Z"/><path class="ltc" d="M276 112h48l-4 40h-40Z"/>'+[[210],[1],[390]].map(()=>"").join("")+seats.map(i=>sg12Fig(i===1?215:385,{s:.82,y:246,f:i!==1})).join("")+(seats.length?sg12Fig(440,{s:.82,y:246,f:1}):"")}
function sg12Clo(){return '<path class="lt" d="M168 222H470L482 280H156Z"/><path class="cutd" d="M176 234l-9 38M206 232l-3 42M432 232l4 42M460 234l10 38"/><path d="M168 216h302v9H168z"/><path class="rd" d="M238 200h16l-3 16h-10zM366 200h16l-3 16h-10z"/><path d="M180 280h12v22h-12zM446 280h12v22h-12z"/>'}
function sg12Cand(x,o){const y=o.y||302,s=o.s||1;return sg12Fig(x,{lady:1,c:"pale",arm:"flat",y,s})+'<g transform="translate('+(x+63*s)+' '+(y-84*s)+')"><path class="lt" d="M-3.5 0h7v-22h-7z"/><path class="gd sg-flame" d="M0 -23q-8 -9 0 -22q8 12 0 22Z"/></g>'}
function sg12SVG(k,i,lit){const M=SG12[k],art=i==null?"":SG12A[M.id][i](),F=i==null?[300,170,215]:M.o[i].f||M.f;
 const boards=[322,338,356].map(y=>'M56 '+y+'H544').join("")+[110,190,280,350,430,500].map((x,n)=>'M'+x+' 306L'+(300+(x-300)*1.16).toFixed(0)+' 372').join("");
 return '<svg class="sg-st lit-'+lit+(i==null?" shut":"")+'" viewBox="0 0 600 400" role="img" aria-label="'+esc(i==null?"A stage with its curtains closed":M.o[i].t+". "+M.o[i].d)+'"><defs><radialGradient id="sg-glow" gradientUnits="userSpaceOnUse" cx="'+F[0]+'" cy="'+(F[1]+20)+'" r="'+(F[2]||215)+'"><stop offset="0" stop-color="#F1E4C6"/><stop offset=".5" stop-color="#D9C49A"/><stop offset=".78" stop-color="#7A6444"/><stop offset="1" stop-color="#1C1713"/></radialGradient><clipPath id="sg-clip"><path d="M54 40H546V378H54Z"/></clipPath></defs>'+
  '<rect class="wall" x="52" y="40" width="496" height="264"/><path class="wl" d="M52 104H548M52 172H548M52 240H548M118 40V104M236 40V104M354 40V104M472 40V104M176 104V172M294 104V172M412 104V172M118 172V240M236 172V240M354 172V240M472 172V240M176 240V304M294 240V304M412 240V304"/>'+
  '<rect class="floor" x="52" y="302" width="496" height="74"/><path class="wl" d="'+boards+'"/><g class="act">'+art+'</g>'+
  '<g class="sg-cur" clip-path="url(#sg-clip)"><g class="l"><path d="M44 30H304V378H44Z"/><path class="fold" d="M80 40Q70 200 84 376M124 40Q114 200 128 376M168 40Q158 200 172 376M212 40Q202 200 216 376M256 40Q246 200 260 376"/></g><g class="r2"><path d="M296 30H556V378H296Z"/><path class="fold" d="M344 40Q354 200 340 376M388 40Q398 200 384 376M432 40Q442 200 428 376M476 40Q486 200 472 376M520 40Q530 200 516 376"/></g></g>'+
  '<g class="fr"><path d="M14 8H586V46H14ZM18 46H54V384H18ZM546 46H582V384H546ZM8 376H592V394H8Z"/><path class="cut" d="M24 16H576M24 38H576M28 56V368M44 56V368M556 56V368M572 56V368M20 385H580"/><path class="gd" d="'+[70,130,190,410,470,530].map(x=>'M'+x+' 19l2.4 5.4 5.6 .6 -4.2 4 1.2 5.8 -5 -3 -5 3 1.2 -5.8 -4.2 -4 5.6 -.6Z').join("")+'"/><path class="rd" d="M250 14H350V41H250Z"/></g><text class="sg-tx" x="300" y="33" text-anchor="middle">'+M.sc+'</text></svg>'}
/* ---------- the page ---------- */
function renderStage12(){const m=$("#qz-main");if(!m)return;const T=SG12S,M=SG12[T.k],P=T.pick,O=P==null?null:M.o[P];
 m.innerHTML='<div class="qz-card sg12"><div class="sg-pick" role="group" aria-label="Choose a moment">'+SG12.map((x,i)=>'<button type="button" class="pick" data-sg12="k:'+i+'" aria-pressed="'+(i===T.k)+'"><span class="mono">'+x.sc+'</span> '+esc(x.t)+'</button>').join("")+'</div>'+
  '<div class="sg-two"><div class="sg-l">'+sg12SVG(T.k,P,T.lit)+
   (O?'<div class="sg-lit"><span class="lab">Light it</span><span class="seg" role="group" aria-label="Light the stage">'+Object.keys(SG12L).map(k=>'<button type="button" data-sg12="lit:'+k+'" aria-pressed="'+(k===T.lit)+'">'+SG12L[k][0]+'</button>').join("")+'</span></div><p class="sg-ln" aria-live="polite">'+esc(SG12L[T.lit][1])+'</p>':'')+'</div>'+
  '<div class="sg-r"><p class="qz-kind">Stage it · Act '+M.sc[0]+' Scene '+M.sc[2]+'</p><p class="qz-ask">'+esc(M.q)+'</p>'+
   '<div class="sg-opts" role="group" aria-label="Choose how to stage it">'+M.o.map((o,i)=>'<button type="button" class="qz-opt" data-sg12="o:'+i+'" aria-pressed="'+(i===P)+'"><span class="ltr">'+"ABC"[i]+'</span><span>'+esc(o.t)+'</span></button>').join("")+'</div>'+
   (O?'<div class="sg-say" id="sg-say" tabindex="-1"><p class="sg-d">'+esc(O.d)+'</p><dl><dt>What it could suggest</dt><dd>'+esc(O.r)+'</dd><dt>The line behind it</dt><dd><q>'+verse(O.l)+'</q> <button type="button" class="small-btn" data-g3read="'+M.sc+'|'+esc(O.l.split(" / ")[0])+'">Read it in the play</button></dd><dt>What it gives up</dt><dd>'+esc(O.c)+'</dd></dl></div>':
    '<p class="sg-hint">You are the director. Choose, and the curtain goes up. There is no right answer, but there are better and worse reasons.</p>')+'</div></div>'+
  (O?'<div class="sg-write"><label class="lab" for="sg-ta">Now defend it in a sentence</label><p class="frames sg-fr">'+esc(M.w)+'</p><textarea id="sg-ta" rows="3" data-sg12-in placeholder="Say what the audience sees, and why it matters.">'+esc(T.txt[M.id]||"")+'</textarea><div class="q-actions"><button type="button" class="btn red" data-sg12="next">'+(T.k<SG12.length-1?"Next moment →":"Back to the first moment")+'</button><button type="button" class="btn" data-sg12="copy">Copy</button></div>'+
   '<p class="ao-note"><span class="mono">In the exam</span> Shakespeare’s words and stage directions come first. A staging idea helps when it explains what a line could mean to an audience. Write ‘a director could’, never ‘Shakespeare shows’, for an idea of your own.</p></div>':'')+'</div>'}
{const _rq=renderQZ;renderQZ=function(){return QZ.mode==="stage"?renderStage12():_rq.apply(this,arguments)}}
GAME_MODES.push(["stage","Stage it"]);GBLURB.stage="Direct six moments and see what each choice does";GGLYPH.stage="robe";
GGROUPS.find(g=>g[0]==="Big picture")[2].unshift("stage");
function sg12Open(k){SG12S.k=k;SG12S.pick=null;QZ.mode="stage";setView("quiz");const n=$("#qz-main");if(n)window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-150)})}
document.addEventListener("click",ev=>{const t=ev.target,el=t.closest&&t.closest("[data-sg12]");if(!el)return;ev.stopImmediatePropagation();
 const [a,v]=el.dataset.sg12.split(":"),T=SG12S;
 if(a==="open"){sg12Open(+v);return}
 if(a==="copy"){const x=$("#sg-ta");copyText(x?x.value:"",el);return}
 if(a==="k"){T.k=+v;T.pick=null}else if(a==="o")T.pick=+v;else if(a==="lit")T.lit=v;else if(a==="next"){T.k=(T.k+1)%SG12.length;T.pick=null}
 const old=a==="o"&&document.querySelector(".sg-st.shut");g3Re();
 if(old){const s=$(".sg-st");if(s)s.classList.add("rise")}
 if(a==="next"){const n=$("#qz-main");window.scrollTo({top:Math.max(0,n.getBoundingClientRect().top+scrollY-150)})}
 const f=a==="next"?$('[data-sg12="o:0"]'):document.querySelector('[data-sg12="'+el.dataset.sg12+'"]');if(f)f.focus({preventScroll:true})},true);
document.addEventListener("input",ev=>{if(ev.target.matches&&ev.target.matches("[data-sg12-in]"))SG12S.txt[SG12[SG12S.k].id]=ev.target.value});
/* a door to it from the scene itself */
{const _rr=renderRead;renderRead=function(){const r=_rr.apply(this,arguments);const id=PLAY[R.si]&&PLAY[R.si].id,k=SG12.findIndex(x=>x.sc===id),pg=document.querySelector("#read-body .ns12, #read-body .rd-turn");
 if(k>=0&&pg&&!document.querySelector("#read-body .sg-door")){const d=document.createElement("div");d.className="sg-door";d.innerHTML=G("robe")+'<p><b>Stage it: '+esc(SG12[k].t.replace(/^The /,"the "))+'.</b> '+esc(SG12[k].q)+'</p><button type="button" class="btn" data-sg12="open:'+k+'">Direct this moment →</button>';pg.before(d)}
 return r}}
