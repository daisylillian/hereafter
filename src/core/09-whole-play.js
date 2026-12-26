const SCI={};PLAY.forEach((s,i)=>{SCI[s.id]=i});
const SPK=[
 [/^(FIRST|SECOND|THIRD) WITCH|^HECATE/,"witches"],[/^LADY MACBETH/,"lady"],[/^LADY MACDUFF/,"ladymacduff"],[/^MACBETH, LENNOX/,"macbeth"],[/^MACBETH/,"macbeth"],
 [/^BANQUO/,"banquo"],[/^DUNCAN/,"duncan"],[/^MACDUFF/,"macduff"],[/^MALCOLM/,"malcolm"],[/^DONALBAIN/,"donalbain"],[/^FLEANCE/,"fleance"],
 [/^ROSS/,"ross"],[/^LENNOX/,"lennox"],[/^ANGUS/,"angus"],[/^PORTER/,"porter"],[/^(FIRST|SECOND|THIRD) MURDERER|^MURDERERS/,"murderers"],
 [/APPARITION/,"apparitions"],[/^SON/,"son"],[/^DOCTOR/,"doctor"],[/^GENTLEWOMAN/,"gentlewoman"],[/^OLD MAN/,"oldman"],[/^CAPTAIN/,"captain"],
 [/^MESSENGER/,"messenger"],[/^SEYTON/,"seyton"],[/^YOUNG SIWARD/,"youngsiward"],[/^SIWARD/,"siward"],[/^MENTEITH/,"menteith"],[/^CAITHNESS/,"caithness"],
 [/^LORDS?$/,"lords"],[/^SERVANT/,"servant"],[/^SOLDIER/,"soldier"]
];
const SPNAME={witches:"The Witches",lady:"Lady Macbeth",ladymacduff:"Lady Macduff",macbeth:"Macbeth",banquo:"Banquo",duncan:"Duncan",macduff:"Macduff",malcolm:"Malcolm",donalbain:"Donalbain",fleance:"Fleance",ross:"Ross",lennox:"Lennox",angus:"Angus",porter:"The Porter",murderers:"The Murderers",apparitions:"The Apparitions",son:"Macduff’s son",doctor:"The Doctor",gentlewoman:"The Gentlewoman",oldman:"The Old Man",captain:"The Captain",messenger:"A Messenger",seyton:"Seyton",youngsiward:"Young Siward",siward:"Siward",menteith:"Menteith",caithness:"Caithness",lords:"Lords",servant:"A Servant",soldier:"A Soldier",all:"All"};
function spKey(label,scid){const l=label.replace(/\s*[\[(].*$/,"").trim();if(l==="ALL")return /^(1\.1|1\.3|4\.1)$/.test(scid)?"witches":"all";for(const [re,k] of SPK)if(re.test(l))return k;return "all"}
/* every spoken row, with speaker, scene and index: the basis of hunts, games and charts */
const plain=t=>t.replace(/\s*\[[^\]]*\]\s*/g," ").replace(/ \/ /g," ").replace(/\s+/g," ").trim();
/* p = plain text and w = word count, computed once; LBS groups the lines by scene */
const LINES=[],LBS=PLAY.map(()=>[]);
PLAY.forEach((s,si)=>{let sp="all",lab="";s.r.forEach((r,ri)=>{if(r[0]==="s"){lab=r[1];sp=spKey(r[1],s.id)}else if(r[0]==="v"||r[0]==="p"){const p=plain(r[1]),L={si,ri,sc:s.id,a:s.a,sp,lab,t:r[1],p,w:p.split(" ").length,ln:r[2]||0,pr:r[0]==="p"};LINES.push(L);LBS[si].push(L)}})});
const fold=t=>t.toLowerCase().replace(/[èé]/g,"e").replace(/ë/g,"e").replace(/ï/g,"i").replace(/[’‘`]/g,"'");
function lineRef(L){return L.sc+(L.ln?"."+L.ln:"")}
const EFS={};function evForScene(scid){return EFS[scid]||(EFS[scid]=evForScene0(scid))}
function evForScene0(scid){const [a,s]=scid.split(".").map(Number);let best=null;
 EV.forEach(e=>{const parts=e.sc.split("–").map(x=>x.split(".").map(Number));const lo=parts[0],hi=parts[parts.length-1];const v=a*10+s;if(v>=lo[0]*10+lo[1]&&v<=hi[0]*10+hi[1]&&!best)best=e});
 if(!best){EV.forEach(e=>{const p=e.sc.split("–")[0].split(".").map(Number);if(p[0]*10+p[1]<=a*10+s)best=e})}return best||EV[0]}
function evsForScene(scid){const [a,s]=scid.split(".").map(Number),v=a*10+s;return EV.filter(e=>{const parts=e.sc.split("–").map(x=>x.split(".").map(Number));const lo=parts[0],hi=parts[parts.length-1];return v>=lo[0]*10+lo[1]&&v<=hi[0]*10+hi[1]})}

/* ---- motifs measured across the text ---- */
const MOT=[
 {id:"blood",n:"Blood",c:"var(--blood)",re:"blood\\w*|bleed\\w*|bled|gore|gory|gouts|gash\\w*"},
 {id:"sleep",n:"Sleep",c:"var(--woad)",re:"sleep\\w*|slept|slumber\\w*|dream\\w*|pillows?|repose|wake|waked|awake\\w*|bed"},
 {id:"hands",n:"Hands",c:"var(--madder)",re:"hands?|handle|fingers?|wash\\w*|clutch"},
 {id:"dark",n:"Darkness & light",c:"var(--ink-2)",re:"dark\\w*|night\\w*|black|light\\w*|candles?|stars?|torch|taper|moon|sun|shadows?|dunnest|blanket of the dark"},
 {id:"clothing",n:"Clothing",c:"var(--murrey)",re:"robes?|garments?|dress\\w*|borrowed|breeched|cloak|nightgown|armour|harness|belt|buckle"},
 {id:"children",n:"Children & lineage",c:"var(--verdigris)",re:"child\\w*|babes?|baby|infants?|sons?|issue|seeds?|heirs?|line|lineal|unlineal|fruitless|barren|chickens|egg|fry|milk\\w*|womb|father\\w*|posterity"},
 {id:"nature",n:"Nature & order",c:"var(--verdigris)",re:"nature\\w*|unnatural|owl|falcon|raven|crow|martlet|wren|horses|earth|storms?|thunder|wood|trees?|flower|plant\\w*|root|leaf|weeds"},
 {id:"manhood",n:"Manhood",c:"var(--gilt)",re:"man|men|manly|manhood|unmanned|unsex|woman|women|womanly|coward\\w*|valour|valiant|dare\\w*|durst|afeared"},
 {id:"equivocation",n:"Equivocation",c:"var(--murrey)",re:"equivocat\\w*|double|palter|juggling|fair|foul|lies like truth|false|seems?|seeming"},
 {id:"disease",n:"Disease & cure",c:"var(--madder)",re:"diseas\\w*|sick\\w*|physic\\w*|cure\\w*|medicine|doctor|purge|purgative|infected|fever\\w*|ague|antidote|patient|minister|balm|pestered"},
 {id:"fear",n:"Fear",c:"var(--woad)",re:"fear\\w*|afeared|afraid|terror|horror\\w*|horrible|dread\\w*|appals?|scorpions|start"},
 {id:"king",n:"Kingship",c:"var(--gilt)",re:"king\\w*|crown\\w*|throne|sceptre|royal\\w*|majesty|sovereign\\w*|tyrant\\w*|tyranny|usurper|reign\\w*"},
 {id:"time",n:"Time",c:"var(--ink-2)",re:"time|times|tomorrow|yesterdays?|hereafter|hour|hours|clock|morrow|minute\\w*"}
];
MOT.forEach(m=>m.rx=new RegExp("(^|[^a-z'’])("+m.re+")(?![a-z])","gi"));
function motCount(m,s){let n=0;m.rx.lastIndex=0;while(m.rx.exec(s))n++;return n}
let MOTMAP=null;function motMap(){if(MOTMAP)return MOTMAP;MOTMAP=MOT.map(m=>PLAY.map((s,si)=>LBS[si].reduce((a,L)=>a+motCount(m,L.p),0)));return MOTMAP}
let SPMAP=null;function spMap(){if(SPMAP)return SPMAP;const M={};LINES.forEach(L=>{if(L.sp==="all")return;(M[L.sp]=M[L.sp]||PLAY.map(()=>0));M[L.sp][L.si]+=L.pr?Math.max(1,Math.round(L.w/10)):1});SPMAP=M;return M}

/* ---- old words: a rough modern key used by the Decode tool ---- */
const OLDW={"thou":"you","thee":"you","thy":"your","thine":"your","ye":"you","thou art":"you are","hast":"have","hath":"has","doth":"does","dost":"do","didst":"did","wilt":"will","shalt":"shall","canst":"can","couldst":"could","wouldst":"would","shouldst":"should","mayst":"may","mightst":"might","wast":"were","'tis":"it is","’tis":"it is","'twere":"it would be","’twere":"it would be","’twas":"it was","'twas":"it was","o'er":"over","o’er":"over","e'er":"ever","e’er":"ever","ne'er":"never","ne’er":"never","ere":"before","anon":"soon","hie":"hurry","prithee":"please","whence":"from where","whither":"where to","wherefore":"why","hither":"here","thither":"there","hence":"away","methought":"I thought","methinks":"I think","oft":"often","ay":"yes","nay":"no","aught":"anything","naught":"nothing","nought":"nothing","yon":"that","betimes":"early","withal":"with it","afeared":"afraid","an't":"if it","th'":"the","th’":"the","o'th'":"of the","o’th’":"of the","i'th'":"in the","i’th’":"in the","’gainst":"against","'gainst":"against","’gin":"begin","perchance":"perhaps","sirrah":"sir","thane":"lord","speak'st":"speak","speak’st":"speak","com'st":"come","com’st":"come","know'st":"know","know’st":"know","liest":"lie","say'st":"say","sayst":"say","marvell'st":"wonder","marvell’st":"wonder","durst":"dared","holp":"helped","enow":"enough","nonpareil":"best","quoth":"said"};
const OLDRX=new RegExp("(^|[^a-z'’])("+Object.keys(OLDW).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(?![a-z’'])","gi");

/* ---- inline text renderer: glosses as buttons, stage directions in italics ---- */
const R={si:0,gloss:"tap",motif:null,sp:"",colour:false,cue:null,cueShown:new Set(),decode:false,sel:null,flash:null,listen:false};
function glossSpans(s){ /* returns map rowIndex -> [[start,end,gi]] */
 const out={};const cs=s.cs,nr=s.r.length;
 s.g.forEach((g,gi)=>{const first=g[0].split(/…|\.\.\.|\s\/\s|\//)[0].trim().replace(/^[‘’'“(]+|[,;:.?!’”)]+$/g,"");if(first.length<2)return;
  const lo=cs[Math.max(0,g[2]-1)]||0,hi=g[2]+2<cs.length?cs[g[2]+2]:nr;const f=fold(first);
  for(let ri=lo;ri<hi;ri++){const r=s.r[ri];if(r[0]!=="v"&&r[0]!=="p"&&r[0]!=="d")continue;const t=fold(r[1]);let k=-1,from=0;
   while((k=t.indexOf(f,from))>=0){const b=k?t[k-1]:" ",a=t[k+f.length]||" ";if(!/[a-z]/.test(b)&&!/[a-z]/.test(a))break;from=k+1}
   if(k>=0){const arr=out[ri]=out[ri]||[];if(!arr.some(x=>k<x[1]&&k+f.length>x[0])){arr.push([k,k+f.length,gi]);return}}}
 });return out}
let GSC=null,GSI=-1;
function rowHTML(t,spans){let o="",i=0;(spans||[]).slice().sort((a,b)=>a[0]-b[0]).forEach(([a,b,gi])=>{
 if(a>i&&t[a-1]==="’"&&(a===1||t[a-2]===" "))a--; /* ’Tis keeps its apostrophe */
 const w=inl(t.slice(a,b)),ph=/ /.test(t.slice(a,b)); /* a phrase is a span, because a button can’t wrap from one line to the next */
 o+=inl(t.slice(i,a))+(ph?'<span role="button" tabindex="0" class="gw" data-gw="'+gi+'">'+w+'</span>':'<button type="button" class="gw" data-gw="'+gi+'">'+w+'</button>');i=b});return o+inl(t.slice(i))}
function inl(t){return esc(t).replace(/\[([^\]]*)\]/g,'<i class="sd">[$1]</i>').replace(/ \/ /g,"<br>")}

function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)}
function numShow(s){const show=new Set();let last=-1,lastBlock=-1;s.r.forEach((r,ri)=>{if(r[0]!=="v"&&!(r[0]==="p"&&r[2]))return;const ln=r[2];if(!ln)return;
 if(r[0]==="p"){show.add(ri);return}
 const b=Math.floor(ln/5);if(ln===1&&last<1)show.add(ri);else if(b!==lastBlock&&(ln%5===0||(last>=0&&last<b*5&&ln>b*5)))show.add(ri);
 if(ln%5===0||b!==lastBlock)lastBlock=b;last=ln});return show}
function sceneStats(si){const L=LBS[si];const words=L.reduce((a,x)=>a+x.w,0);const vs=L.filter(x=>!x.pr).length,pw=L.filter(x=>x.pr).reduce((a,x)=>a+x.w,0);
 const by={};L.forEach(x=>{if(x.sp==="all")return;by[x.sp]=(by[x.sp]||0)+x.w});return {words,verse:vs,proseW:pw,by:Object.entries(by).sort((a,b)=>b[1]-a[1])}}
function readHead(){return '<div class="arc-top"><div><h2>Every line, glossed.</h2><p>All '+PLAY.length+' scenes. Tap an underlined word for its meaning, or a line to hear it, explode it or practise with it.</p></div></div>'}
function sceneIndex(){const mm=R.motif?motMap()[MOT.findIndex(m=>m.id===R.motif)]:null,mx=mm?Math.max(1,...mm):1;
 return '<div class="rd-ix" id="rd-ix"><nav class="rd-index" aria-label="Scenes"><div class="rd-acts" role="group" aria-label="Acts">'+ACTS.map(a=>'<button type="button" class="rd-ab" data-ract="'+a.n+'" aria-pressed="'+(a.n===PLAY[R.si].a)+'" aria-label="Act '+a.n+'">'+a.r+'</button>').join("")+'</div>'+ACTS.map(a=>'<div class="rd-act'+(a.n===PLAY[R.si].a?" open":"")+'" data-act-n="'+a.n+'"><span class="rd-actn">'+a.r+'</span><div class="rd-scs">'+PLAY.map((s,si)=>s.a!==a.n?"":'<button type="button" class="rd-sc'+(si===R.si?" on":"")+'" data-rsc="'+si+'" title="'+esc(s.id+" · "+(frSiOk(si)||si===R.si?s.t:"Not read yet"))+'"'+(si===R.si?' aria-current="true"':"")+'>'+s.s+(mm?'<i style="--h:'+(mm[si]/mx*100).toFixed(0)+'%" aria-hidden="true"></i>':"")+'</button>').join("")+'</div></div>').join("")+rdPicsBtn()+'</nav>'+rdPicsHTML(mm,mx)+'</div>'}
/* on a phone the index shows one act at a time: the numerals choose which */
document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-ract]");if(!b)return;const n=b.closest(".rd-index");
 n.querySelectorAll("[data-ract]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));n.querySelectorAll(".rd-act").forEach(x=>x.classList.toggle("open",x.dataset.actN===b.dataset.ract))});
function readTools(s){const sps=[...new Set(LBS[R.si].filter(x=>x.sp!=="all").map(x=>x.sp))];
 const tts="speechSynthesis" in window;
 return '<div class="rd-tools" role="group" aria-label="Reading tools">'+
 '<span class="rt-g"><span class="seg-lab" id="gl-lab">Glosses</span><span class="seg" role="group" aria-labelledby="gl-lab">'+[["tap","Tap"],["margin","Margin"],["off","Off"]].map(([k,l])=>'<button type="button" data-rgl="'+k+'" aria-pressed="'+(R.gloss===k)+'">'+l+'</button>').join("")+'</span></span>'+
 '<label class="rt-g"><span class="seg-lab">Highlight</span><select id="rd-mot"><option value="">Nothing</option>'+MOT.map(m=>'<option value="'+m.id+'"'+(R.motif===m.id?" selected":"")+'>'+esc(m.n)+'</option>').join("")+'</select></label>'+
 '<button type="button" class="tog" data-rcol aria-pressed="'+R.colour+'" title="Colour each main character’s lines">Colour speakers</button>'+
 '<button type="button" class="tog" data-rdec aria-pressed="'+R.decode+'" title="Show a modern word above old words like thou, hath and ere">Old words</button>'+
 '<label class="rt-g"><span class="seg-lab">Learn lines as</span><select id="rd-cue"><option value="">No one</option>'+sps.map(k=>'<option value="'+k+'"'+(R.cue===k?" selected":"")+'>'+esc(SPNAME[k]||k)+'</option>').join("")+'</select></label>'+
 (tts?'<button type="button" class="tog" data-rlisten aria-pressed="'+R.listen+'" title="Read the scene aloud">'+(R.listen?"Stop":"Listen")+'</button>':'')+
 '</div>'}
function renderRead(){
 try{syncBarH()}catch(e){}
 const s=PLAY[R.si];markScene(s.id);frRead(R.si);if(GSI!==R.si){GSC=glossSpans(s);GSI=R.si}
 const show=numShow(s),st=sceneStats(R.si),evs=evsForScene(s.id).filter(frEvOk),xs=EXTRACTS.filter(x=>x.sc===s.id&&x.id<900);
 let sp="all",html="";const cueRows=new Set(),cueCues=new Set();
 if(R.cue){let lastOther=-1;s.r.forEach((r,ri)=>{if(r[0]==="s"){sp=spKey(r[1],s.id)}else if(r[0]==="v"||r[0]==="p"){if(sp===R.cue){cueRows.add(ri);if(lastOther>=0)cueCues.add(lastOther);lastOther=-1}else lastOther=ri}});sp="all"}
 const selA=R.sel?Math.min(R.sel.a,R.sel.b):-1,selB=R.sel?Math.max(R.sel.a,R.sel.b):-1;
 s.r.forEach((r,ri)=>{
  if(r[0]==="s"){sp=spKey(r[1],s.id);const lab=r[1].replace(/\s*([\[(].*)$/,"");const extra=(r[1].match(/[\[(].*$/)||[""])[0];html+='<p class="rs" data-sp="'+sp+'"'+(sp==="porter"?' data-remember role="button" tabindex="0"':sp==="seyton"?' data-seyton role="button" tabindex="0"':"")+'>'+esc(lab)+(extra?' <em>'+esc(extra)+'</em>':"")+'</p>';return}
  if(r[0]==="d"){html+='<p class="rd-d">['+rowHTML(r[1],GSC[ri]).replace(/\b([A-Z])([A-Z]{2,})\b/g,(_,a,b)=>a+b.toLowerCase())+']</p>';return}
  const isP=r[0]==="p",num=show.has(ri)?r[2]:"",cont=!isP&&r[3];
  const cls=["rl",isP?"rp":"",cont?"cont":"",isP&&r[3]?"letter":"",cueRows.has(ri)&&!R.cueShown.has(ri)?"cue-hide":"",cueCues.has(ri)?"cue-cue":"",R.cue&&!cueRows.has(ri)&&!cueCues.has(ri)?"cue-dim":"",ri>=selA&&ri<=selB?"sel":""].filter(Boolean).join(" ");
  html+='<div class="'+cls+'" data-r="'+ri+'" data-sp="'+sp+'" tabindex="0"><span class="rn" aria-hidden="'+(num?"false":"true")+'">'+(num||"")+'</span><span class="rt">'+rowHTML(r[1],R.gloss==="off"?null:GSC[ri])+'</span></div>';
 });
 const pre=si=>si>=0&&si<PLAY.length?PLAY[si]:null,pv=pre(R.si-1),nx=pre(R.si+1);
 const tot=st.by.reduce((a,b)=>a+b[1],0)||1;
 const glist=R.gloss==="margin"?'<div class="rd-gl"><p class="lab">Glossary · '+s.g.length+' entries</p><dl>'+s.g.map((g,gi)=>'<div data-glist="'+gi+'"><dt>'+esc(g[0])+'</dt><dd>'+esc(g[1])+'</dd></div>').join("")+'</dl></div>':"";
 const cueN=cueRows.size,cueDone=[...cueRows].filter(ri=>R.cueShown.has(ri)).length;R.cueTotal=cueN;
 $("#read-body").innerHTML=readHead()+sceneIndex()+
 '<div class="rd-wrap"><article class="rd-page" aria-labelledby="rd-title">'+frJumpBar(R.si)+
  '<header class="rd-top"><div><p class="lat">'+esc("Act "+ACTS[s.a-1].r+" · Scene "+s.s)+'</p><h3 id="rd-title" tabindex="-1">'+esc(s.t)+'</h3>'+cnHTML(R.si)+(frOn()?'<details class="rd-sum fr9-sum"><summary>What happens in this scene</summary><p>'+esc(s.sum)+'</p></details>':'<p class="rd-sum">'+esc(s.sum)+'</p>')+'</div><div class="leafglyph" data-egg="'+scGlyph(s.id)+'">'+G(scGlyph(s.id))+'</div></header>'+vigHTML(s.id,"read")+(s.id==="5.1"?'<button type="button" class="spot" data-spot aria-label="A spot of blood on the page. Rub it out."></button>':"")+
  readTools(s)+
  (R.cue?'<div class="cue-bar"><p><b>'+esc(SPNAME[R.cue]||R.cue)+'</b>: '+cueDone+' of '+cueN+' lines revealed. Say each line aloud from its cue, then check.</p><div class="q-actions"><button type="button" class="btn red" data-cue-next>Reveal the next line</button><button type="button" class="btn" data-cue-all>Show all</button><button type="button" class="btn" data-cue-reset>Hide all again</button></div></div>':'')+
  '<div class="rd-where" aria-hidden="true"><p></p></div>'+
  '<div class="rd-text'+(R.colour?" colour":"")+(R.gloss==="off"?" nogl":"")+'" id="rd-text">'+html+'</div>'+
  nsHTML(R.si)+'<nav class="rd-turn" aria-label="Previous and next scene">'+(pv?'<button type="button" class="btn" data-rsc="'+(R.si-1)+'">← '+pv.id+(frSiOk(R.si-1)?' · '+esc(pv.t):'')+'</button>':'<span></span>')+(nx?'<button type="button" class="btn red" data-rsc="'+(R.si+1)+'">'+(frOn()&&!frSiOk(R.si+1)?'Next: '+nx.id:nx.id+' · '+esc(nx.t))+' →</button>':'<button type="button" class="btn" data-view-go="home">The end. Back to the title page</button>')+'</nav>'+
 '</article><aside class="rd-side">'+
  '<div class="note"><h4>'+esc(s.lk)+' lens</h4><p>'+esc(s.lens)+'</p></div>'+
  (evs.length?'<div class="rd-links"><p class="lab">On the timeline</p>'+evs.map(e=>'<button type="button" class="sclink" data-openev="'+e.id+'">'+G(e.glyph)+'<span><b>'+e.sc+' · '+esc(e.title)+'</b><span>'+esc(e.short)+'</span></span></button>').join("")+'</div>':"")+
  (xs.length?'<div class="rd-links"><p class="lab">Key extracts</p>'+xs.map(x=>'<button type="button" class="xlink" data-sgo="extract:'+x.id+'"><b>Lines '+esc(x.ln)+'</b> '+esc(x.t)+' <span class="mono">Practise →</span></button>').join("")+'</div>':"")+
  '<div class="rd-stats"><p class="lab">This scene in numbers</p><dl><div><dt>'+st.words.toLocaleString("en-GB")+'</dt><dd>words</dd></div><div><dt>'+st.verse+'</dt><dd>verse lines</dd></div><div><dt>'+(st.proseW?Math.round(st.proseW/st.words*100)+'%':'0%')+'</dt><dd>prose</dd></div></dl>'+
  '<p class="mono rd-who-lab">Who speaks · share of words</p><div class="rd-who">'+st.by.slice(0,6).map(([k,n])=>'<div><span>'+esc(SPNAME[k]||k)+'</span><i style="width:'+(n/tot*100).toFixed(1)+'%" data-sp="'+k+'"></i><b>'+Math.round(n/tot*100)+'%</b></div>').join("")+'</div>'+
  (R.motif?'<p class="mono rd-who-lab">‘'+esc(MOT.find(m=>m.id===R.motif).n)+'’ words here: <b>'+motMap()[MOT.findIndex(m=>m.id===R.motif)][R.si]+'</b></p>':'')+'</div>'+
  glist+
 '</aside></div>';
 if(R.motif)markMotif();
 if(R.decode)markOld();
 selBar();
 requestAnimationFrame(rdWhere);
 if(R.flash!=null){const el=document.querySelector('.rl[data-r="'+R.flash+'"]');R.flash=null;if(el){el.classList.add("flash");setTimeout(()=>{el.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"})},30)}}
}
/* the place marker: act, scene and speaker, once the scene's text has scrolled under the toolbar. It shows labels only, never line text */
function rdWhere(){
 if(S.view!=="read")return;
 const w=document.querySelector(".rd-where"),box=$("#rd-text");if(!w||!box)return;
 const p=w.firstElementChild;if(!p)return;
 const top=parseFloat(getComputedStyle(w).top),probe=(isNaN(top)?0:top)+(p.getBoundingClientRect().height||30);
 const turn=document.querySelector(".ns12")||document.querySelector(".rd-turn");
 const on=w.getBoundingClientRect().top<=(isNaN(top)?0:top)+.5&&box.getBoundingClientRect().top<probe&&!(turn&&turn.getBoundingClientRect().top<probe);
 let sp="";
 if(on){const rs=box.querySelectorAll(".rs");let lo=0,hi=rs.length-1,f=-1;
  while(lo<=hi){const m=(lo+hi)>>1;if(rs[m].getBoundingClientRect().top<=probe){f=m;lo=m+1}else hi=m-1}
  if(f>=0){let t="";for(const n of rs[f].childNodes){if(n.nodeName==="EM")break;t+=n.nodeType===3?n.nodeValue:(n.firstChild?n.firstChild.nodeValue:"")}sp=t.trim()}}
 const key=R.si+"|"+sp;
 if(w._k!==key){w._k=key;const s=PLAY[R.si];
  p.innerHTML='<span class="l">'+esc("Act "+ACTS[s.a-1].r+" · Scene "+s.s)+'</span><span class="t"> · '+esc(s.t)+'</span>'+(sp?'<span class="w"> · '+esc(sp)+'</span>':"")}
 if(w.classList.contains("on")!==on)w.classList.toggle("on",on);
}
function walkText(root,rx,wrap){const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode.closest(".rn,.sd,rt,ruby,mark")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const nodes=[];while(tw.nextNode())nodes.push(tw.currentNode);
 nodes.forEach(n=>{const t=n.nodeValue;rx.lastIndex=0;let m,last=0,frag=null;while((m=rx.exec(t))){const pre=m[1]||"",w=m[2];const st=m.index+pre.length;if(!frag)frag=document.createDocumentFragment();frag.appendChild(document.createTextNode(t.slice(last,st)));frag.appendChild(wrap(w));last=st+w.length;if(!w.length)rx.lastIndex++}
  if(frag){frag.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(frag,n)}})}
function markMotif(){const m=MOT.find(x=>x.id===R.motif);if(!m)return;const box=$("#rd-text");box.style.setProperty("--mc",m.c);walkText(box,new RegExp(m.rx.source,"gi"),w=>{const e=document.createElement("mark");e.className="mot";e.textContent=w;return e})}
function markOld(){walkText($("#rd-text"),new RegExp(OLDRX.source,"gi"),w=>{const r=document.createElement("ruby");r.className="old";r.textContent=w;const t=document.createElement("rt");t.textContent=OLDW[w.toLowerCase()]||OLDW[w.toLowerCase().replace(/'/g,"’")]||"";r.appendChild(t);return r})}
function setScene(si,flash){R.si=Math.max(0,Math.min(PLAY.length-1,si));R.sel=null;R.cueShown=new Set();if(R.cue&&!LBS[R.si].some(x=>x.sp===R.cue))R.cue=null;stopListen();R.flash=flash==null?null:flash;lsSet("lf-read",PLAY[R.si].id);
 if(S.view!=="read")setView("read");else{renderRead();setHash()}
 if(flash==null){const h=$("#rd-title");if(h){const top=$("#read-body").getBoundingClientRect().top+window.scrollY-20;if(window.scrollY>top)window.scrollTo({top});}}}
function readTo(scid,ln,text){const si=SCI[scid];if(si==null)return;const s=PLAY[si];let ri=-1;
 if(text){const f=fold(plain(text)).slice(0,40);ri=s.r.findIndex(r=>(r[0]==="v"||r[0]==="p")&&fold(plain(r[1])).includes(f))}
 if(ri<0&&ln)ri=s.r.findIndex(r=>r[0]==="v"&&r[2]>=ln);setScene(si,ri>=0?ri:null)}

/* ---- gloss popover ---- */
function showGloss(btn){const gi=+btn.dataset.gw,g=PLAY[R.si].g[gi];let pop=$("#gpop");if(!pop){pop=document.createElement("div");pop.id="gpop";pop.className="gpop";pop.setAttribute("role","status");document.body.appendChild(pop)}
 if(R.gloss==="margin"){const it=document.querySelector('[data-glist="'+gi+'"]');if(it){it.classList.remove("hit");void it.offsetWidth;it.classList.add("hit");if(matchMedia("(min-width:1081px)").matches)it.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"})}}
 pop.innerHTML='<b>'+esc(g[0])+'</b><span>'+esc(g[1])+'</span>';pop.hidden=false;const r=btn.getBoundingClientRect(),w=Math.min(320,window.innerWidth-24);pop.style.width=w+"px";
 let x=r.left+window.scrollX;x=Math.max(12,Math.min(x,window.scrollX+window.innerWidth-w-12));pop.style.left=x+"px";const h=pop.offsetHeight,b=$(".bar"),t=b?Math.max(0,b.getBoundingClientRect().bottom):0,up=r.bottom+8+h>window.innerHeight-12&&r.top-8-h>=t+12;pop.style.top=((up?r.top-8-h:r.bottom+8)+window.scrollY)+"px";pop._gw=btn;pop.dataset.gi=gi;announce(g[0]+": "+g[1])}
function hideGloss(){const p=$("#gpop");if(p)p.hidden=true}

/* ---- selection bar ---- */
function selRows(){if(!R.sel)return [];const s=PLAY[R.si],a=Math.min(R.sel.a,R.sel.b),b=Math.max(R.sel.a,R.sel.b);return s.r.slice(a,b+1).map((r,k)=>[a+k,r])}
function selInfo(){const s=PLAY[R.si],rows=selRows().filter(([ri,r])=>r[0]==="v"||r[0]==="p");if(!rows.length)return null;
 let sp="",sps=new Set();for(let i=0;i<=rows[rows.length-1][0];i++){const r=s.r[i];if(r[0]==="s")sp=r[1].replace(/\s*[\[(].*$/,"");if(i>=rows[0][0]&&(r[0]==="v"||r[0]==="p"))sps.add(sp)}
 const lns=rows.map(([,r])=>r[2]).filter(Boolean);const ref=s.id+(lns.length?"."+lns[0]+(lns.length>1&&lns[lns.length-1]!==lns[0]?"–"+lns[lns.length-1]:""):"");
 return {rows,ref,sps:[...sps],text:rows.map(([,r])=>plain(r[1])).join(" / "),n:rows.length,whole:sps.size>1||selSpeech(rows[0][0]).join()===[rows[0][0],rows[rows.length-1][0]].join()}}
/* the first and last rows of the speech that row ri belongs to. The text prints a name again when a speaker carries on after a pause, and that is still one speech */
function selSpeech(ri){const r=PLAY[R.si].r,ln=i=>r[i][0]==="v"||r[i][0]==="p";let n="",who=r.map(x=>x[0]==="s"?(n=x[1].replace(/\s*[\[(].*$/,"").trim()):n),a=ri,b=ri;
 for(let i=ri;i>=0&&who[i]===who[ri];i--)if(ln(i))a=i;for(let i=ri;i<r.length&&who[i]===who[ri];i++)if(ln(i))b=i;return [a,b]}
/* a copied quotation: the words, the speaker and the scene (no line numbers), as on the quotation bank cards */
function refCopy(t,sp,sc){return "‘"+t+"’ ("+(sp?sp+", ":"")+sc+")"}
function selBar(){let bar=$("#rd-bar");if(!bar){bar=document.createElement("div");bar.id="rd-bar";bar.className="rd-bar";bar.setAttribute("role","region");bar.setAttribute("aria-label","Selected lines");document.body.appendChild(bar)}
 const I=S.view==="read"?selInfo():null;if(!I){bar.hidden=true;document.documentElement.classList.remove("has-sel");return}
 document.documentElement.classList.add("has-sel");bar.hidden=false;
 bar.innerHTML='<div class="rb-in"><p><b>'+esc(I.ref)+'</b> · '+I.n+' line'+(I.n===1?"":"s")+' · '+esc(I.sps.map(x=>x.toLowerCase().replace(/(^|[\s-])([a-z])/g,(m,a,b)=>a+b.toUpperCase())).join(", "))+'<span class="rb-hint">Tap another line to extend.</span></p><div class="rb-acts">'+
 '<button type="button" class="small-btn" data-rb="copy">Copy with reference</button>'+(I.whole?"":'<button type="button" class="small-btn" data-rb="speech">Take the whole speech</button>')+
 (R.gloss!=="off"&&document.querySelector("#rd-text .rl.sel .gw")?'<button type="button" class="small-btn" data-rb="gloss">Gloss</button>':'')+
 ("speechSynthesis" in window?'<button type="button" class="small-btn" data-rb="listen">Listen</button>':'')+
 (I.n<=6?'<button type="button" class="small-btn" data-rb="explode">Explode it</button>':'')+
 (I.n<=6?'<button type="button" class="small-btn" data-rb="save">Save to my quotations</button>':'')+
 (I.n>=4?'<button type="button" class="small-btn red" data-rb="extract">Make it an exam extract</button>':'<span class="rb-tip mono">Select 4+ lines to make an extract</span>')+
 '<button type="button" class="small-btn" data-rb="clear" aria-label="Clear selection">×</button></div></div>'}
function rbAction(a,btn){const I=selInfo();if(!I)return;const s=PLAY[R.si];
 if(a==="gloss"){const ws=[...document.querySelectorAll("#rd-text .rl.sel .gw")];if(!ws.length)return;const i=(+btn.dataset.gi||0)%ws.length;btn.dataset.gi=i+1;ws[i].scrollIntoView({block:"center",behavior:"auto"});showGloss(ws[i]);return}
 if(a==="clear"){R.sel=null;renderRead();return}
 if(a==="speech"){const [x,y]=selSpeech(I.rows[0][0]);R.sel={a:x,b:y};document.querySelectorAll("#rd-text .rl").forEach(e=>e.classList.toggle("sel",+e.dataset.r>=x&&+e.dataset.r<=y));selBar();const f=document.querySelector('#rd-bar [data-rb="listen"],#rd-bar [data-rb="copy"]');if(f)f.focus();return}
 if(a==="copy"){copyText(refCopy(I.text,I.sps.map(x=>x.toLowerCase().replace(/(^|[\s-])([a-z])/g,(m,a,b)=>a+b.toUpperCase())).join(", "),s.id),btn);return}
 if(a==="listen"){startListen(Math.min(R.sel.a,R.sel.b),Math.max(R.sel.a,R.sel.b));return}
 if(a==="save"){mineSaid(mineSave({t:I.text,sp:I.sps.join(", "),ref:I.ref,sc:s.id}),btn,"Save to my quotations");return}
 if(a==="explode"){explodeOwn(I.text,I.sps.map(x=>x.toLowerCase().replace(/(^|[\s-])([a-z])/g,(m,a,b)=>a+b.toUpperCase())).join(", ")+" · "+I.ref);return}
 if(a==="extract"){const a0=Math.min(R.sel.a,R.sel.b),b0=Math.max(R.sel.a,R.sel.b);const x=makeExtract(s.id,a0,b0,true);X.id=x.id;X.picked=[];X.focus=null;R.sel=null;selBar();setView("extract");window.scrollTo({top:0});return}}
function getMine(){try{return JSON.parse(lsGet("lf-mine")||"[]")}catch(e){return []}}
const MINE_MAX=200,MINE_WARN=180;   /* My quotations holds 200; from 180 a save says how full it is */
function setMine(M){return lsSet("lf-mine",JSON.stringify(M.slice(0,MINE_MAX)))}
/* the one save behind every "Save to my quotations" (the reader's bar, the selection toolbar, the quotation bank):
   the same words from the same scene are kept once; a full list refuses a new one rather than dropping an old one.
   Returns "saved", "have", "full" or "fail" (the browser didn't keep it). */
function mineKey(o){return o.t+"|"+(o.sc||String(o.ref||"").split(".").slice(0,2).join("."))}   /* one saved quotation: its words and its scene (a save with no scene takes it from its reference) */
function mineSave(o){const M=getMine();if(M.some(m=>mineKey(m)===mineKey(o)))return "have";if(M.length>=MINE_MAX)return "full";M.unshift(o);return setMine(M)?"saved":"fail"}
/* a note after a save: when it failed, when the list is full, and from MINE_WARN on how full it is */
function mineNote(r){const n=getMine().length;
 if(r==="fail")return "Couldn’t save: this browser didn’t keep it, so it isn’t in My quotations.";
 if(r==="full")return "My quotations is full: it holds "+MINE_MAX+". Remove some you no longer need, then save this one. Export a copy first if you want to keep them all.";
 if(r==="saved"&&n>=MINE_WARN)return "Saved. You have "+n+" of "+MINE_MAX+" in My quotations. When it is full, new ones can’t be saved, so export a copy and remove any you no longer need.";
 return ""}
/* what the button says afterwards (back to `back` after a moment), and a note when there is one */
function mineSaid(r,el,back,short){const L={saved:"Saved",have:"Already saved",full:"Not saved: list full",fail:"Couldn’t save"},Sh={full:"List full",fail:"Not saved"};   /* short: the small button has no room for the long form */
 if(el){el.textContent=short&&Sh[r]||L[r];setTimeout(()=>{if(el.isConnected)el.textContent=back},r==="saved"||r==="have"?1400:2600)}
 const note=mineNote(r);if(note)s7toast('<p class="mono">My quotations</p><p>'+esc(note)+'</p>'+(r==="fail"?'':'<p><button type="button" class="small-btn" data-sw-open>Export a copy</button></p>'));
 announce(note||(r==="saved"?"Saved to my quotations":L[r]))}
function explodeOwn(text,src){const id="u"+hash(text);const L={};LENS.forEach(([k])=>{L[k]=[XLENS[k],""]});
 EXPLODE[id]={q:text,s:src,L,w:"Shakespeare presents … through ‘…’, which suggests … . This matters because, across the play, … ."};renderExplode(id);
 const d=$("#dlg-explode");d.querySelectorAll(".showm,.model").forEach(e=>e.remove());const wr=d.querySelector(".writing");if(wr){wr.querySelector(".lab").textContent="A frame to start from";}
 const rv=d.querySelector("[data-writing]");if(rv)rv.innerHTML='<span class="mono">Into writing</span>Turn your notes into two or three sentences. Tap for a sentence frame.'}
function makeExtract(scid,a,b,save){const si=SCI[scid],s=PLAY[si];const rows=[];let lastSp=null;
 for(let i=a;i>=0;i--){if(s.r[i][0]==="s"){lastSp=s.r[i][1];break}}
 const firstIsSpeech=s.r[a]&&s.r[a][0]!=="s";if(firstIsSpeech&&lastSp)rows.push(["s",lastSp]);
 let firstNum=true;const show=numShow(s);
 for(let i=a;i<=b;i++){const r=s.r[i];if(r[0]==="s")rows.push(["s",r[1]]);else if(r[0]==="d")rows.push(["d",r[1]]);else{const t=plain(r[1])===r[1]?r[1]:r[1].replace(/\s*\[([^\]]*)\]\s*/g," [$1] ").trim();const row=[r[0]==="p"&&r[3]?"i":"t",t];if(r[2]&&(firstNum||show.has(i)))row.push(r[2]);firstNum=false;rows.push(row)}}
 const txt=fold(rows.map(r=>r[1]).join(" "));const g=s.g.filter(x=>{const f=fold(x[0].split(/…|\//)[0].trim());return f.length>1&&txt.includes(f)}).map(x=>[x[0],x[1]]);
 const vis=s.r.slice(a,b+1).filter(r=>r[2]).map(r=>r[2]);
 const ln=vis.length?vis[0]+"–"+vis[vis.length-1]:"";
 /* the id is stored with the extract (or derived from its lines), so trimming the list never renumbers anything */
 const MY=getMyX(),m0=MY.find(m=>m[0]===scid&&m[1]===a&&m[2]===b),id=m0?m0[3]:1e10+si*1e8+a*1e4+b;
 if(!m0&&save){MY.push([scid,a,b,id]);lsSet("lf-myx",JSON.stringify(MY.slice(-30)))}const ev=evForScene(scid);
 const x={id,ev:ev.id,act:s.a,sc:scid,ln,t:"Your extract: "+s.t,s:s.sum,r:rows,g,own:1};
 const old=EXTRACTS.findIndex(e=>e.id===id);if(old>=0)EXTRACTS[old]=x;else EXTRACTS.push(x);return x}
/* entries saved before ids were stored keep the id they had (900 + position), so existing notes stay attached */
function getMyX(){let L;try{L=JSON.parse(lsGet("lf-myx")||"[]")}catch(e){L=[]}return Array.isArray(L)?L.map((m,i)=>m.length>3?m:[m[0],m[1],m[2],900+i]):[]}

/* ---- listening ---- */
const VOICE={witches:[1.45,.95],macbeth:[.85,1],lady:[1.15,1],banquo:[.95,1],macduff:[.8,1],malcolm:[1.05,1],duncan:[.75,.95],porter:[1.1,1.05],apparitions:[1.6,.85]};
let LQ=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices();return vs.find(v=>/en-GB/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null}catch(e){return null}}
function startListen(a,b){stopListen();const s=PLAY[R.si];if(!("speechSynthesis" in window))return;
 const q=[];let sp="all";for(let i=0;i<s.r.length;i++){const r=s.r[i];if(r[0]==="s")sp=spKey(r[1],s.id);if(i<a||i>b)continue;if(r[0]==="v"||r[0]==="p")q.push([i,plain(r[1]),sp])}
 LQ={q,k:0,si:R.si};R.listen=true;const t=document.querySelector("[data-rlisten]");if(t){t.setAttribute("aria-pressed","true");t.textContent="Stop"}speakNext()}
function speakNext(){if(!LQ||LQ.si!==R.si||S.view!=="read"){stopListen();return}if(LQ.k>=LQ.q.length){stopListen();return}
 const [ri,t,sp]=LQ.q[LQ.k];document.querySelectorAll(".rl.speaking").forEach(e=>e.classList.remove("speaking"));const el=document.querySelector('.rl[data-r="'+ri+'"]');if(el){el.classList.add("speaking");const r=el.getBoundingClientRect();if(r.top<(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--barh"))||120)+44||r.bottom>window.innerHeight-90)window.scrollTo({top:r.top+window.scrollY-window.innerHeight/3,behavior:calm()?"auto":"smooth"})}
 const u=new SpeechSynthesisUtterance(t);const v=pickVoice();if(v)u.voice=v;u.lang="en-GB";const pv=VOICE[sp]||[1,1];u.pitch=pv[0];u.rate=.92*pv[1];
 u.onend=()=>{if(!LQ)return;LQ.k++;speakNext()};u.onerror=()=>stopListen();try{speechSynthesis.speak(u)}catch(e){stopListen()}}
function stopListen(){if(LQ){LQ=null}try{if("speechSynthesis" in window)speechSynthesis.cancel()}catch(e){}R.listen=false;document.querySelectorAll(".rl.speaking").forEach(e=>e.classList.remove("speaking"));const t=document.querySelector("[data-rlisten]");if(t){t.setAttribute("aria-pressed","false");t.textContent="Listen"}}

/* ---- word hunt across the whole play ---- */
function huntRx(word){const w=word.trim().toLowerCase().replace(/[^a-z’' -]/g,"");if(w.length<2)return null;return {w,re:new RegExp("\\b"+w.replace(/['’]/g,"['’]").replace(/-/g,"[- ]?")+"[a-z’']*","gi")}}
function huntPlay(word){const H=huntRx(word);if(!H)return null;const acts=[0,0,0,0,0],sc=PLAY.map(()=>0),by={},hits=[];
 LINES.forEach((L,li)=>{const t=L.p;H.re.lastIndex=0;const m=t.match(H.re);if(m){acts[L.a-1]+=m.length;sc[L.si]+=m.length;by[L.sp]=(by[L.sp]||0)+m.length;hits.push({L,li,t})}});
 return {w:H.w,re:H.re,acts,sc,by,hits,n:acts.reduce((a,b)=>a+b,0)}}
function huntBook(word){const H=huntRx(word);if(!H)return null;const acts=[0,0,0,0,0],hits=[];
 EXTRACTS.forEach(x=>{if(x.own)return;x.r.forEach(r=>{if(r[0]!=="t"&&r[0]!=="i")return;H.re.lastIndex=0;const mm=r[1].match(H.re);if(mm){acts[x.act-1]+=mm.length;hits.push({x,t:r[1]})}})});return {w:H.w,re:H.re,acts,hits,n:acts.reduce((a,b)=>a+b,0)}}
function stripSVG(A,B){const W=1000,Hh=B?120:84,N=LINES.length,mid=B?60:66,x=li=>(li/N*W).toFixed(1);
 let o='<svg class="wh-strip" viewBox="0 0 '+W+' '+(Hh+22)+'" role="img" aria-label="Where ‘'+esc(A.w)+'’'+(B?' and ‘'+esc(B.w)+'’':'')+' fall across the play, from 1.1 to 5.9"><line x1="0" x2="'+W+'" y1="'+mid+'" y2="'+mid+'" class="ax"/>';
 ACTS.forEach(a=>{const li=LINES.findIndex(L=>L.a===a.n);o+='<line x1="'+x(li)+'" x2="'+x(li)+'" y1="4" y2="'+(Hh+2)+'" class="actl"/><text x="'+(+x(li)+4)+'" y="'+(Hh+18)+'" class="actt">Act '+a.r+'</text>'});
 A.hits.forEach(h=>{o+='<line x1="'+x(h.li)+'" x2="'+x(h.li)+'" y1="'+(mid-2)+'" y2="'+(B?14:6)+'" class="tk a"><title>'+esc(lineRef(h.L)+" "+(SPNAME[h.L.sp]||""))+'</title></line>'});
 if(B)B.hits.forEach(h=>{o+='<line x1="'+x(h.li)+'" x2="'+x(h.li)+'" y1="'+(mid+2)+'" y2="'+(Hh-6)+'" class="tk b"><title>'+esc(lineRef(h.L))+'</title></line>'});
 return o+'</svg>'}
/* First reading: Word hunt counts every use (numbers give nothing away) but lists only lines from scenes reached */
function whFr(){return frOn()&&!fr9S().all.wh}
function whMore(n){return n?'<p class="fr9-more">'+n+' more line'+(n===1?' is':'s are')+' from scenes you have not read yet. <button type="button" class="small-btn" data-fr9all="wh">Show them</button></p>':""}
function renderHunt(full){const m=$("#qv-main");QV.scope=QV.scope||"play";
 if(full)m.innerHTML='<div class="wh-top"><div class="wh-row"><label class="wh-l" for="wh-in"><span class="seg-lab">Find</span><input id="wh-in" class="qb-search" type="search" value="'+esc(QV.word)+'" placeholder="Type a word" autocomplete="off"></label><label class="wh-l" for="wh-in2"><span class="seg-lab">Compare with (optional)</span><input id="wh-in2" class="qb-search" type="search" value="'+esc(QV.word2||"")+'" placeholder="e.g. sleep" autocomplete="off"></label><span class="seg" role="group" aria-label="Where to look"><button type="button" data-whs="play" aria-pressed="'+(QV.scope==="play")+'">Whole play</button><button type="button" data-whs="book" aria-pressed="'+(QV.scope==="book")+'">Key extracts</button></span></div><div class="wh-sugg">'+["blood","sleep","hand","night","man","fear","done","king","hail","time","nature","eye","dark","sick","child","hell","innocent","wash","tomorrow","double"].map(w=>'<button type="button" class="pick" data-wh="'+w+'">'+w+'</button>').join("")+'</div></div><div id="wh-res"></div>';
 const r=$("#wh-res");
 if(QV.scope==="book"){const H=huntBook(QV.word);if(!H){r.innerHTML='<p class="empty">Type at least two letters.</p>';return}const max=Math.max(1,...H.acts);
  r.innerHTML='<div class="wh-head"><p class="wh-n"><b>'+H.n+'</b> '+(H.n===1?"use":"uses")+' of ‘'+esc(H.w)+'’ <span>in the '+EXTRACTS.filter(x=>!x.own).length+' key extracts</span></p><div class="wh-bars">'+H.acts.map((c,k)=>'<div class="wh-bar"><span class="wh-c">'+c+'</span><i style="height:'+(c/max*100)+'%"></i><span class="wh-a">'+ACTS[k].r+'</span></div>').join("")+'</div></div><p class="wh-note">Only the extracts you study. Switch to <button type="button" class="linkish" data-whs="play">the whole play</button> to see every use.</p>'+
  (H.hits.length?whMore(H.hits.filter(h=>whFr()&&!frTagOk(h.x.sc)).length)+'<ol class="wh-list">'+H.hits.filter(h=>!whFr()||frTagOk(h.x.sc)).slice(0,150).map(h=>'<li><button type="button" data-sgo="extract:'+h.x.id+'"><span class="mono">'+h.x.sc+' · '+esc(h.x.t)+'</span><span class="wh-line">'+hl(h.t,H.re)+'</span></button></li>').join("")+'</ol>':'<p class="empty">Not in the key extracts.</p>');return}
 const A=huntPlay(QV.word),B=QV.word2&&QV.word2.trim().length>=2?huntPlay(QV.word2):null;if(!A){r.innerHTML='<p class="empty">Type at least two letters.</p>';return}
 const max=Math.max(1,...A.acts,...(B?B.acts:[]));
 const top=Object.entries(A.by).filter(([k])=>k!=="all").sort((a,b)=>b[1]-a[1]).slice(0,6),topMax=top.length?top[0][1]:1;
 const scMax=Math.max(1,...A.sc);const busiest=A.sc.indexOf(Math.max(...A.sc));
 r.innerHTML='<div class="wh-head"><p class="wh-n"><b>'+A.n+'</b> '+(A.n===1?"use":"uses")+' of ‘'+esc(A.w)+'’'+(B?' <span class="wh-vs">and <b class="b">'+B.n+'</b> of ‘'+esc(B.w)+'’</span>':'')+' <span>in the whole play</span></p>'+
  '<div class="wh-bars">'+A.acts.map((c,k)=>'<div class="wh-bar'+(B?" pair":"")+'"><span class="wh-c">'+c+(B?' · '+B.acts[k]:'')+'</span><span class="wh-pr"><i style="height:'+(c/max*100)+'%"></i>'+(B?'<i class="b" style="height:'+(B.acts[k]/max*100)+'%"></i>':'')+'</span><span class="wh-a">'+ACTS[k].r+'</span></div>').join("")+'</div></div>'+
  (A.n?'<figure class="wh-fig"><figcaption class="mono">Every use, from the first line to the last'+(B?' · ‘'+esc(A.w)+'’ above the line, ‘'+esc(B.w)+'’ below':'')+'</figcaption><div class="wh-scroll">'+stripSVG(A,B)+'</div></figure>'+
  '<div class="wh-grid"><div><p class="lab">Who says it most</p><ol class="wh-who">'+top.map(([k,n])=>'<li><span>'+esc(SPNAME[k]||k)+'</span><i style="width:'+(n/topMax*100)+'%" data-sp="'+k+'"></i><b>'+n+'</b></li>').join("")+'</ol></div><div><p class="lab">Scene by scene</p><div class="wh-scs">'+PLAY.map((s,si)=>'<button type="button" data-rgo="'+si+'" title="'+esc(s.id+(!whFr()||frSiOk(si)?" · "+s.t:"")+": "+A.sc[si])+'" style="--o:'+(A.sc[si]/scMax).toFixed(2)+'"><span>'+s.id+'</span><b>'+(A.sc[si]||"")+'</b></button>').join("")+'</div><p class="wh-note">Busiest scene: <b>'+PLAY[busiest].id+(!whFr()||frSiOk(busiest)?' · '+esc(PLAY[busiest].t):'')+'</b> ('+A.sc[busiest]+').</p></div></div>':'')+
  (A.hits.length?whMore(A.hits.filter(h=>!frSiOk(h.L.si)&&whFr()).length)+'<ol class="wh-list">'+A.hits.filter(h=>!whFr()||frSiOk(h.L.si)).slice(0,200).map(h=>'<li><button type="button" data-rline="'+h.L.si+':'+h.L.ri+'"><span class="mono">'+lineRef(h.L)+' · '+esc(SPNAME[h.L.sp]||"")+'</span><span class="wh-line">'+hl(h.t,A.re)+'</span></button></li>').join("")+'</ol>'+(A.hits.length>200?'<p class="wh-note">Showing the first 200 lines.</p>':''):'<p class="empty">Not in the play. Try another form of the word, or a shorter one.</p>')}

