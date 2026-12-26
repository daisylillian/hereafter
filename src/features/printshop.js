/* ================= THE PRINT SHOP (25 Dec 2026) =================
   Workshop, Print shop (#workshop-poster): a line, a woodcut and one large word become an A4 broadside, and the pupil says why the picture fits.
   One renderer, psDraw, paints a canvas 1240 by 1754; the screen, the printer and the saved picture all use it. Nothing is saved.
   Pictures: BSTA (the Bestiary) and the glyphs in PSG. First reading: only lines and creatures already met are offered. */
const PSG=[["dagger","Dagger"],["crown","Crowne"],["candle","Candle"],["hands","Bloodie Hands"],["sleep","Closed Eye"],["eye","Open Eye"],["letter","Letter"],["flower","Flower"],["witches","Three Witches"],["cauldron","Cauldron"],["scale","Balance"],["hourglass","Houre-glasse"],["twoface","Two Faces"],["robe","Borrowed Robe"],["helmet","Helmet"],["chair","Emptie Chaire"],["door","Gate"],["torch","Torch"],["child","Childe"],["fruitless","Fruitlesse Crowne"],["trees","Walking Wood"],["yellowleaf","Yellow Leafe"],["hecate","Moone"],["smile","Smile"]];
const PSB={raven:"Raven",owl:"Owle",serpent:"Serpent",cat:"Cat",toad:"Toade",martlet:"Martlet",horse:"Two Horses",falcon:"Faulcon",bat:"Bat",beetle:"Beetle",scorpion:"Scorpions",wolf:"Wolfe",rhino:"Rhinoceros",hen:"Hen",wren:"Wren",bear:"Beare"};
const PSH=["The Tragedie of Macbeth.","Of Ambition.","Of Guilt.","Of Kings, and Tyrants.","Of Faire, and Foule.","Of the Supernaturall.","Of Men, and Women.","Of Sleepe.","Of Darknesse.","Of Blood.","Of Loyaltie, and Treason."];
const PSI={cream:["Cream","#EDE6D6","#1C1713","#9E1B1F","#735410"],ink:["Black","#1C1713","#EDE4D3","#D8392F","#C79B3F"],red:["Red","#9E1B1F","#F3EADA","#1C1713","#E3B95C"]};
const PSO={rule:["Rules"],crown:["Crowns","M4 34V12l9 10 7-14 7 14 9-10v22Z"],leaf:["Leaves","M20 3Q34 16 20 37Q6 16 20 3Z"],drop:["Blood","M20 4Q32 22 30 28A10 10 0 0 1 10 28Q8 22 20 4Z"],star:["Stars","M20 3l4 12 13 5-13 5-4 12-4-12-13-5 13-5Z"]};
const PS={L:null,k:0,w:-1,c:"raven",h:0,s:"cream",b:"rule",o:"top",why:"",by:"",img:{},raf:0};
function psLines(){const out=[],seen=new Set(),add=(g,t,sp,sc)=>{if(!t||seen.has(t))return;seen.add(t);out.push({g,t,sp:sp||"",sc:(sc||"").split("–")[0]})};
 if(PS.add)add("Chosen",PS.add.t,PS.add.sp,PS.add.sc);
 getMine().forEach(m=>add("My quotations",m.t,m.sp,m.sc));
 QB.filter(x=>frIdOk(x.e)).forEach(x=>{const e=byId(x.e);add("Act "+e.act,x.q.t,x.q.s,e.sc)});return out}
const psCuts=()=>BEASTS.filter(bsOk).map(b=>b.id).concat(PSG.map(g=>g[0]));
const psSign=c=>PSB[c]||(PSG.find(g=>g[0]===c)||["",""])[1];
const psLine=()=>PS.L[PS.k]||PS.L[0];
const psTok=t=>t.replace(/[,;:]$/,"").split(" / ").map(v=>v.split(" "));
const psClean=w=>w.replace(/^[‘“(]+|[’”),.;:!?]+$/g,"");
const psWhere=l=>{const m=/^(\d)\.(\d+)$/.exec(l.sc);return (l.sp?l.sp+", ":"")+(m?"Act "+m[1]+", Scene "+m[2]:l.sc)};
/* the woodcut as an image: the glyph classes painted in the sheet's own inks */
function psCut(id,done){const key=id+PS.s;if(PS.img[key])return PS.img[key].ok?PS.img[key]:null;const [,bg,ink,red,gilt]=PSI[PS.s],b=BSTA[id],vb=b?"0 0 200 150":"-6 -6 112 112",[,,w,h]=vb.split(" ").map(Number);
 const css="svg{color:"+ink+";fill:"+ink+"}.r{fill:"+red+"}.g{fill:"+gilt+"}.p{fill:"+bg+"}.ps{fill:"+bg+";stroke:"+ink+";stroke-width:3}.s{fill:none;stroke:"+ink+";stroke-linecap:round;stroke-linejoin:round}.sr{fill:none;stroke:"+red+";stroke-linecap:round;stroke-linejoin:round}.sg{fill:none;stroke:"+gilt+";stroke-linecap:round}.sp{fill:none;stroke:"+bg+";stroke-linecap:round}";
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" width="'+w*8+'" height="'+h*8+'" style="--bst-in:'+bg+';--paper:'+bg+';--ink:'+ink+';--blood:'+red+';--gilt:'+gilt+'"><style>'+css+'</style><defs>'+document.getElementById("rough").outerHTML.replace(/scale="2.6"/,'scale="'+(b?2:1.3)+'"')+'</defs><g filter="url(#rough)">'+(b||GL[id])()+'</g></svg>';
 const im=new Image();im.ar=w/h;PS.img[key]=im;im.onload=()=>{im.ok=true;psPaint()};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);return null}
const psFont=(n,v)=>(document.documentElement.dataset.read==="clear"?'"Atkinson Hyperlegible",Verdana,sans-serif':n==="d"?'"IM Fell English",Georgia,serif':n==="l"?'"Alegreya SC",Alegreya,Georgia,serif':'Alegreya,Georgia,serif');
function psWrap(x,words,max){const L=[];let c="";words.forEach(w=>{const t=c?c+" "+w:w;if(c&&x.measureText(t).width>max){L.push(c);c=w}else c=t});if(c)L.push(c);return L}
/* the words: verse lines kept, wrapped if they must be; the chosen word on a line of its own, as large as the sheet allows */
function psSet(x,l,max,room){const V=psTok(l.t);let n=0;const A=V.map(v=>v.map(w=>({w,i:n++})));A[0][0].w="‘"+A[0][0].w;const z=A[A.length-1];z[z.length-1].w+="’";
 for(let f=104;f>=34;f-=4){const rows=[];x.font=f+"px "+psFont("d");let big=0;
  A.forEach(v=>{const k=v.findIndex(t=>t.i===PS.w);const put=ws=>psWrap(x,ws.map(t=>t.w),max).forEach(t=>rows.push({t,f}));if(k<0)put(v);else{put(v.slice(0,k));let g=Math.min(250,f*2.7);x.font=g+"px "+psFont("d");const w=x.measureText(v[k].w).width;if(w>max)g=g*max/w;rows.push({t:v[k].w,f:g,key:1});big=g;x.font=f+"px "+psFont("d");put(v.slice(k+1))}});
  const h=rows.reduce((s,r)=>s+r.f*(r.key?1:1.14),0);if(h<=room||f===34)return {rows,h}}}
function psDraw(cv,k){const W=1240,H=1754,x=cv.getContext("2d"),[,bg,ink,red]=PSI[PS.s],l=psLine();cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0);x.fillStyle=bg;x.fillRect(0,0,W,H);x.textAlign="center";x.textBaseline="alphabetic";
 x.strokeStyle=ink;x.fillStyle=ink;
 if(PS.b==="rule"){x.lineWidth=9;x.strokeRect(62,62,W-124,H-124);x.lineWidth=2.5;x.strokeRect(80,80,W-160,H-160)}
 else{x.lineWidth=2.5;x.strokeRect(50,50,W-100,H-100);x.strokeRect(104,104,W-208,H-208);const p=new Path2D(PSO[PS.b][1]),nx=26,ny=37,st=(a,b,i)=>{x.save();x.translate(a-17,b-17);x.scale(.85,.85);x.fillStyle=i%4===2?red:ink;x.fill(p);x.restore()};
  for(let i=0;i<nx;i++){const a=77+i*(W-154)/(nx-1);st(a,77,i);st(a,H-77,i+2)}for(let i=1;i<ny-1;i++){const b=77+i*(H-154)/(ny-1);st(77,b,i);st(W-77,b,i+2)}}
 const M=W-300;let top=190,bot=H-150;
 x.fillStyle=ink;x.font="italic 62px "+psFont("d");x.fillText(PSH[PS.h],W/2,top);top+=30;x.lineWidth=2;[0,7].forEach(d=>{x.beginPath();x.moveTo(150,top+d);x.lineTo(W-150,top+d);x.stroke()});top+=40;
 x.font="italic 30px "+psFont("b");x.fillText("Imprinted "+(PS.by.trim()?"by "+PS.by.trim()+", ":"")+"at the signe of the "+psSign(PS.c)+".",W/2,bot);bot-=52;
 const why=PS.why.trim();if(why){x.font="40px "+psFont("b");const R=psWrap(x,why.split(/\s+/),M).slice(0,7);bot-=(R.length-1)*48;R.forEach((t,i)=>x.fillText(t,W/2,bot+i*48));bot-=70}
 x.lineWidth=2;x.beginPath();x.moveTo(W/2-170,bot);x.lineTo(W/2+170,bot);x.stroke();bot-=40;
 x.font="34px "+psFont("l");x.fillText(psWhere(l),W/2,bot);bot-=44;
 const S=psSet(x,l,M,(bot-top)*.52),im=psCut(PS.c),ph=bot-top-S.h-30;
 const words=y=>{S.rows.forEach(r=>{y+=r.f*(r.key?.86:.94);x.font=r.f+"px "+psFont("d");x.fillStyle=r.key?red:ink;x.fillText(r.t,W/2,y);y+=r.f*(r.key?.14:.2)})};
 const pic=y=>{if(!im)return;let h=Math.min(ph,840),w=h*im.ar;if(w>W-260){w=W-260;h=w/im.ar}x.drawImage(im,(W-w)/2,y+(ph-h)/2,w,h)};
 if(PS.o==="top"){pic(top);words(top+ph+20)}else{words(top);pic(top+S.h+30)}
 /* a hand press never inks evenly: small flecks of the paper show through */
 let s=7;const rnd12=()=>(s=(s*16807)%2147483647)/2147483647;x.fillStyle=bg;x.globalAlpha=.55;for(let i=0;i<1500;i++){const r=rnd12()*1.5+.3;x.beginPath();x.arc(rnd12()*W,rnd12()*H,r,0,7);x.fill()}x.globalAlpha=1}
function psPaint(){cancelAnimationFrame(PS.raf);PS.raf=requestAnimationFrame(()=>{const cv=$("#ps-cv");if(!cv)return;psDraw(cv,1);const l=psLine();cv.setAttribute("aria-label","Your poster. "+PSH[PS.h]+" Picture: "+psSign(PS.c)+". ‘"+l.t.replace(/ \/ /g," ")+"’ "+psWhere(l)+". "+PS.why)})}
const psSeg=(k,lab,O)=>'<div class="ps-f"><span class="lab" id="ps-l-'+k+'">'+lab+'</span><div class="seg" role="group" aria-labelledby="ps-l-'+k+'">'+Object.entries(O).map(([v,n])=>'<button type="button" data-ps="'+k+':'+v+'" aria-pressed="'+(PS[k]===v)+'">'+n+'</button>').join("")+'</div></div>';
const psNames=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v[0]]));
function psWords(){const l=psLine();let n=0;return psTok(l.t).map(v=>'<span class="ps-v">'+v.map(w=>{const i=n++;return '<button type="button" data-ps="w:'+i+'" aria-pressed="'+(PS.w===i)+'">'+esc(w)+'</button>'}).join(" ")+'</span>').join("")}
const psHint=()=>{const w=PS.w<0?"":psClean(psTok(psLine().t).flat()[PS.w]||"");return "The "+(BSTA[PS.c]?BEASTS.find(b=>b.id===PS.c).n.toLowerCase():"picture")+" belongs with "+(w?"‘"+w+"’":"this line")+" because …"};
function psInner(){if(!PS.L||PS.fr!==frOn()){PS.L=psLines();PS.fr=frOn();if(PS.k>=PS.L.length)PS.k=0}
 if(!psCuts().includes(PS.c))PS.c="crown";const G12={};PS.L.forEach((l,i)=>(G12[l.g]=G12[l.g]||[]).push([l,i]));
 return '<div class="ps"><div class="ps-c"><p class="ps-in">Choose a line, a word and a woodcut, then say why they belong together. The obvious picture shows the thing named. A better one shows what the line means.</p>'+
  '<div class="ps-f"><label class="lab" for="ps-line">The line</label><select id="ps-line" data-psc="k">'+Object.entries(G12).map(([g,L])=>'<optgroup label="'+esc(g)+'">'+L.map(([l,i])=>'<option value="'+i+'"'+(i===PS.k?" selected":"")+'>'+esc(l.t.replace(/ \/ /g," ").replace(/^(.{70}\S*).+$/,"$1 …"))+(l.sc?" ("+l.sc+")":"")+'</option>').join("")+'</optgroup>').join("")+'</select></div>'+
  '<div class="ps-f"><span class="lab" id="ps-l-w">Which word matters most? It is printed large.</span><div class="ps-w" id="ps-w" role="group" aria-labelledby="ps-l-w">'+psWords()+'</div></div>'+
  '<div class="ps-f"><span class="lab" id="ps-l-c">The woodcut</span><div class="ps-cuts" role="group" aria-labelledby="ps-l-c">'+psCuts().map(c=>'<button type="button" data-ps="c:'+c+'" aria-pressed="'+(PS.c===c)+'" aria-label="'+esc(psSign(c))+'" title="'+esc(psSign(c))+'">'+(BSTA[c]?bsCut(c):G(c))+'</button>').join("")+'</div></div>'+
  '<div class="ps-f"><label class="lab" for="ps-why">Your reason</label><textarea id="ps-why" data-psi="why" rows="3" maxlength="320" placeholder="'+esc(psHint())+'">'+esc(PS.why)+'</textarea></div>'+
  '<details class="ps-fin"'+(innerWidth>860?" open":"")+'><summary>Heading, paper and border</summary><div class="ps-g"><div class="ps-f"><label class="lab" for="ps-h">Heading</label><select id="ps-h" data-psc="h">'+PSH.map((h,i)=>'<option value="'+i+'"'+(i===PS.h?" selected":"")+'>'+esc(h)+'</option>').join("")+'</select></div><div class="ps-f"><label class="lab" for="ps-by">Printed by (initials will do)</label><input id="ps-by" data-psi="by" maxlength="30" autocomplete="off" value="'+esc(PS.by)+'"></div></div>'+
  psSeg("s","Paper",psNames(PSI))+psSeg("b","Border",psNames(PSO))+psSeg("o","Order",{top:"Picture first",foot:"Words first"})+
  '</details></div><div class="ps-r"><canvas id="ps-cv" role="img" width="1240" height="1754"></canvas><div class="q-actions"><button type="button" class="btn red" data-ps="print">Print it (A4)</button><button type="button" class="btn" data-ps="save">Save as a picture</button><button type="button" class="btn" data-ps="deal">Deal me a pair</button></div><p class="ps-m" id="ps-m" role="status">Nothing is kept here, so print or save it before you leave.</p></div></div>'}
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",()=>psPaint());   /* on a slow line the letters arrive after the first impression */
function psShow(){const L=["IM Fell English","Alegreya SC","Alegreya"];psPaint();if(document.fonts&&document.fonts.load)Promise.all(L.flatMap(f=>['40px "'+f+'"','italic 40px "'+f+'"']).map(f=>document.fonts.load(f).catch(()=>0))).then(psPaint)}
W8TOOLS.push(["poster","Print shop","Set a line as a poster with a woodcut, and defend your choice","hornbook"]);W8R.w8ps=psInner;W8BOX.poster="w8ps";
if(lsGet("lf8-tool")==="poster")W8.tool="poster";
{const _r=renderW8;renderW8=function(){const v=_r.apply(this,arguments);if(W8.tool==="poster")psShow();return v};
 const _f=w8fr;w8fr=h=>W8.tool==="poster"?h:_f(h)}
/* from a quotation card, or from a page of the Bestiary */
function psFrom(t,sp,sc,c){PS.add={t,sp,sc};PS.L=psLines();PS.fr=frOn();PS.k=0;PS.w=-1;if(c)PS.c=c;w8setTool("poster",true)}
{const _q=renderQBResults;renderQBResults=function(){const v=_q.apply(this,arguments);document.querySelectorAll("#qb-results .qcard .acts [data-copy]").forEach(b=>{const s=b.parentNode.querySelector("[data-sv5]");if(s)b.insertAdjacentHTML("afterend",'<button type="button" class="small-btn" data-ps="from" title="Set this line as a poster in the Print shop">Poster</button>')});return v}}
function psSay(t){const p=$("#ps-m");if(p)p.textContent=t}
function psSave(){const cv=document.createElement("canvas");psDraw(cv,1.5);const name="macbeth-"+psClean(psTok(psLine().t).flat().slice(0,4).join("-")).toLowerCase().replace(/[^a-z-]/g,"")+".png";
 cv.toBlob(b=>{if(!b){psSay("Your browser could not make the picture. Try Print it, and choose Save as PDF.");return}
  const plain12=()=>{const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=name;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1e4);psSay("Your picture should be in your Downloads folder: "+name+".")};
  const dl=window.claude&&typeof window.claude.use==="function"?Promise.race([Promise.resolve().then(()=>window.claude.use("downloads")).catch(()=>null),new Promise(r=>setTimeout(()=>r(null),2500))]):null;if(!dl){plain12();return}
  psSay("Getting your picture ready…");dl.then(d=>{if(!d||typeof d.save!=="function"){plain12();return}d.save({filename:name,data:b}).then(()=>psSay("Saved as "+name+"."),e=>psSay(e&&e.code==="declined"?"Not saved. You can try again.":"The picture could not be saved here. Try Print it, and choose Save as PDF."))})},"image/png")}
function psPrint(){const cv=document.createElement("canvas");psDraw(cv,1.8);const im=new Image(),r=document.documentElement;im.className="ps-print";im.alt="";const done=()=>{r.classList.remove("print-ps");im.remove();window.removeEventListener("afterprint",done)};
 im.onload=()=>{document.body.append(im);r.classList.add("print-ps");window.addEventListener("afterprint",done);setTimeout(()=>window.print(),60)};im.src=cv.toDataURL("image/png")}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-ps]");if(!t)return;const [a,v]=t.dataset.ps.split(":");
 if(a==="print")psPrint();else if(a==="save")psSave();
 else if(a==="from"){const s=t.parentNode.querySelector("[data-sv5]");psFrom(s.dataset.t,s.dataset.sp,s.dataset.sc)}
 else if(a==="beast"){const b=BEASTS[BST.i],l=b.l.find(x=>frSiOk(SCI[x[1]]));psFrom(l[0],"",l[1],b.id)}
 else if(a==="deal"){const C=psCuts();PS.k=rnd(PS.L.length);PS.c=C[rnd(C.length)];PS.w=-1;PS.why="";renderW8();const b=document.querySelector('[data-ps="deal"]');if(b)b.focus({preventScroll:true});psSay("The "+psSign(PS.c)+", with a line from "+psLine().sc+". Can you make a case for it?")}
 else{PS[a]=a==="w"?(PS.w===+v?-1:+v):v;t.parentNode.closest("[role=group]").querySelectorAll("[data-ps]").forEach(b=>b.setAttribute("aria-pressed",String(a==="w"?+b.dataset.ps.slice(2)===PS.w:b===t)));const y=$("#ps-why");if(y)y.placeholder=psHint();psPaint()}});
document.addEventListener("change",ev=>{const t=ev.target;if(!t.dataset||!t.dataset.psc)return;PS[t.dataset.psc]=+t.value;if(t.dataset.psc==="k"){PS.w=-1;$("#ps-w").innerHTML=psWords();$("#ps-why").placeholder=psHint()}psPaint()});
document.addEventListener("input",ev=>{const t=ev.target;if(!t.dataset||!t.dataset.psi)return;PS[t.dataset.psi]=t.value;psPaint()});
