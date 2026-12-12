/* ================= THROUGH THE YEAR =================
   A small seasonal trim that hangs from the foot of the masthead on certain days, each with one thing to tap.
   Advent (1 to 24 December): a string of 24 bulbs, one more lit each day. The newest bulb opens that day's door:
   the play's 24 key moments (EV), one a day, so the whole play is told by Christmas Eve. Then every bulb is lit
   until Twelfth Night, and the holly opens a card (Hogmanay has its own). Other days: bats at Halloween, Guy
   Fawkes' lantern at Bonfire Night, a heart and dagger before Valentine's Day, a quill for Shakespeare's birthday.
   Nothing appears on arrival; the trim waits to be noticed. Found days are kept in lf9-yr (savedwork.js).
   Quotations in YR_DAYS are checked against PLAY by tools/check.mjs (YR12). */
const YR12={
 halloween:{name:"Halloween",when:"in late October",glyph:"witches",title:"Something wicked",q:"By the pricking of my thumbs, / Something wicked this way comes.",s:"Second Witch",sc:"4.1",
  n:"The witch feels Macbeth coming before he knocks. One reading: in Act 1 the witches waited on the heath for a hero; by Act 4 he comes looking for them, and even they call him ‘something wicked’."},
 bonfire:{name:"Bonfire Night",when:"in early November",glyph:"barrel",title:"The everlasting bonfire",q:"Faith, here’s an equivocator … who committed treason enough for God’s sake, yet could not equivocate to heaven.",s:"Porter",sc:"2.3",
  n:"The Gunpowder Plot was found out on 5 November 1605, and the play was probably written in 1606, while the plotters’ trials were news. At his trial the Jesuit Henry Garnet defended ‘equivocation’: answering with a double meaning to avoid telling a lie. Many critics hear him in the Porter’s joke, and the same speech ends at ‘the everlasting bonfire’."},
 christmas:{name:"Christmas to Twelfth Night",when:"after Christmas Eve",glyph:"candle",title:"The season of all natures",q:"You lack the season of all natures, sleep.",s:"Lady Macbeth",sc:"3.4",
  n:"Here ‘season’ probably means what keeps every living thing fresh, as salt seasons meat. Macbeth has murdered sleep, and the play never gives it back to him. Over the holiday, take yours."},
 hogmanay:{name:"Hogmanay",when:"on New Year’s Eve",glyph:"crown",title:"Hail, King of Scotland",q:"Hail, King of Scotland.",s:"Macduff, then all",sc:"5.9",
  n:"Scotland sees in the new year at Hogmanay, and the first visitor through the door after midnight, the first-footer, brings coal for a warm year. The play ends with a new start of its own: Macduff hails Malcolm, everyone repeats it, and Malcolm promises to put things right ‘in measure, time and place’. One reading: the order Macbeth broke is restored. Another notices that the word that crowns Malcolm, ‘hail’, is the witches’ word."},
 valentine:{name:"Valentine’s Day",when:"in early February",glyph:"dagger",title:"Dearest partner",q:"my dearest partner of greatness",s:"Macbeth’s letter, read by Lady Macbeth",sc:"1.5",
  n:"Macbeth’s letter calls his wife his ‘dearest partner of greatness’, and they plan the murder together. One reading: by 3.2 he keeps her out of the plan to kill Banquo (‘Be innocent of the knowledge, dearest chuck’), and the partnership has quietly ended."},
 shakespeare:{name:"Shakespeare’s birthday",when:"in late April",glyph:"quill",title:"A poor player",q:"Life’s but a walking shadow, a poor player, / That struts and frets his hour upon the stage,",s:"Macbeth",sc:"5.5",
  n:"Shakespeare is traditionally said to have been born on 23 April 1564. He was baptised on 26 April, and he died on 23 April 1616. He was an actor as well as a writer, so a ‘poor player’ who ‘struts and frets’ is someone he knew well. One reading: at his lowest, Macbeth sees his whole life as a bad performance."}
};
const YR_ORDER=["halloween","bonfire","advent","christmas","hogmanay","valentine","shakespeare"];
/* which day is it? [month, day] windows, inclusive; advent and the days after Christmas are worked out below */
const YR_WIN={halloween:[[10,24],[10,31]],bonfire:[[11,2],[11,6]],valentine:[[2,7],[2,14]],shakespeare:[[4,23],[4,26]]};
function yrToday(){const t=new Date(),m=t.getMonth()+1,d=t.getDate();
 if(m===12&&d<=24)return {k:"advent",door:d};
 if((m===12&&d===31)||(m===1&&d===1))return {k:"hogmanay"};
 if((m===12&&d>=25)||(m===1&&d<=6))return {k:"christmas"};
 for(const [k,[a,b]] of Object.entries(YR_WIN)){const n=m*100+d;if(n>=a[0]*100+a[1]&&n<=b[0]*100+b[1])return {k}}
 return null}
function yrFound(){try{const a=JSON.parse(lsGet("lf9-yr")||"[]");return new Set(Array.isArray(a)?a.filter(x=>typeof x==="string"):[])}catch(e){return new Set()}}
function yrKeep(id){const f=yrFound(),isNew=!f.has(id);if(isNew){f.add(id);lsSet("lf9-yr",JSON.stringify([...f]))}return isNew}
const yrDoors=f=>[...f].filter(x=>/^a\d+$/.test(x)).length;
const yrDays=f=>YR_ORDER.filter(k=>k==="advent"?yrDoors(f)>0:f.has(k)).length;

/* ---------- the trim ---------- */
const YR_HOLLY='<svg viewBox="0 0 40 26" aria-hidden="true" focusable="false"><path class="yr-lf" d="M3 9C7 7 9 4 9 1C12 4 15 4 18 3C17 6 18 9 21 11C17 11 14 13 13 16C10 13 6 12 3 9Z"/><path class="yr-lf" d="M37 9C33 7 31 4 31 1C28 4 25 4 22 3C23 6 22 9 19 11C23 11 26 13 27 16C30 13 34 12 37 9Z"/><circle class="yr-br" cx="17" cy="15" r="3.2"/><circle class="yr-br" cx="23" cy="15" r="3.2"/><circle class="yr-br" cx="20" cy="20.5" r="3.2"/></svg>';
const YR_IVY='<svg viewBox="0 0 30 20" aria-hidden="true" focusable="false"><path class="yr-lf" d="M15 1C13 3 10 3 8 2C8 5 6 7 3 8C6 9 8 11 8 14C11 12 13 12 15 13C17 12 19 12 22 14C22 11 24 9 27 8C24 7 22 5 22 2C20 3 17 3 15 1Z"/><path class="yr-vein" d="M15 2V12M15 7L10 5M15 7L20 5" fill="none" stroke-width=".7"/></svg>';
const YR_COAL='<svg viewBox="0 0 40 30" aria-hidden="true" focusable="false"><path class="yr-ink" d="M8 13L14 8L24 7L33 11L35 20L28 27L15 28L6 22Z"/><path class="yr-red" d="M19 7.5L21 7.5L21 28L19 28Z"/><path class="yr-red" d="M20 7C16 1 9 1 9 5C9 8 15 8 20 7C25 8 31 8 31 5C31 1 24 1 20 7Z"/></svg>';
const YR_BOW='<svg viewBox="0 0 40 30" aria-hidden="true" focusable="false"><path class="yr-red" d="M20 9C14 2 4 1 3 7C2 13 12 14 20 11C28 14 38 13 37 7C36 1 26 2 20 9Z"/><path class="yr-red" d="M18 11L11 28L16 25L18 29L20 12ZM22 11L29 28L24 25L22 29L20 12Z"/><circle class="yr-ink" cx="20" cy="10" r="3"/></svg>';
const YR_BAT='<svg viewBox="0 0 40 22" aria-hidden="true" focusable="false"><path class="yr-ink" d="M20 7C19 5 18.6 3 18 1.5L17 5C15 4.5 13 5 11.5 6.5C9.5 3.5 5 2 0 3.5C3 5.5 4 9 3.5 12.5C6.5 11 9.5 12 11 15C12.5 13 14.5 12.8 16.5 14.5L18 12L20 15L22 12L23.5 14.5C25.5 12.8 27.5 13 29 15C30.5 12 33.5 11 36.5 12.5C36 9 37 5.5 40 3.5C35 2 30.5 3.5 28.5 6.5C27 5 25 4.5 23 5L22 1.5C21.4 3 21 5 20 7Z"/><circle class="yr-eye" cx="18.6" cy="7.4" r=".9"/><circle class="yr-eye" cx="21.4" cy="7.4" r=".9"/></svg>';
const YR_LANTERN='<svg viewBox="0 0 30 44" aria-hidden="true" focusable="false"><path class="yr-ink" d="M15 0V5M9 5H21L23 9H7Z"/><path class="yr-glow" d="M10 11H20V33H10Z"/><path class="yr-ink yr-frame" d="M8 10H22V34H8ZM15 10V34M8 22H22" fill="none" stroke-width="1.6"/><path class="yr-ink" d="M6 34H24L22 38H8Z"/><path class="yr-ink" d="M11 38H19L17 43H13Z"/></svg>';
const YR_HEART='<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path class="yr-red" d="M20 36C9 27 3 21 3 13C3 7 7 3 12 3C16 3 19 6 20 9C21 6 24 3 28 3C33 3 37 7 37 13C37 21 31 27 20 36Z"/><g transform="rotate(-38 20 20)"><path class="yr-ink" d="M18.6 -4H21.4V8H18.6ZM14 8H26V10.5H14Z"/><path class="yr-ink" d="M19 10.5H21L20.6 36L20 40L19.4 36Z"/></g></svg>';
const YR_QUILL='<svg viewBox="0 0 30 48" aria-hidden="true" focusable="false"><path class="yr-ink" d="M22 1C12 6 7 16 8 30C9 26 11 24 13 23C11 27 11 30 12 33C16 25 22 13 22 1Z"/><path class="yr-ink" d="M8 30L7 40L9 36" fill="none" stroke-width="1.4"/><circle class="yr-red" cx="7.6" cy="45" r="2.2"/></svg>';
function yrHang(k,svg,label,left,cls){return '<button type="button" class="yr-hang '+(cls||"")+'" data-yrt="'+k+'" style="left:'+left+'%" aria-label="'+esc(label)+'"><i class="yr-str" aria-hidden="true"></i>'+svg+'</button>'}
/* each bulb's place in the twinkle: scattered so neighbours never glow in step */
const YR_J=[3,19,7,17,11,20,9,2,21,14,1,12,6,16,10,5,23,15,4,22,13,0,8,18];
function yrTrim(){const old=document.getElementById("yr");if(old)old.remove();const T=yrToday();document.documentElement.classList.toggle("yr-xmas",!!T&&["advent","christmas","hogmanay","newyear"].includes(T.k));if(!T)return;const bar=document.querySelector(".bar");if(!bar)return;
 const f=yrFound();let h="";
 if(T.k==="advent"||T.k==="christmas"||T.k==="hogmanay"){const lit=T.k==="advent"?T.door:24;let w="M0 2";for(let i=0;i<24;i++)w+="Q"+(i*100+50)+" 22 "+(i*100+100)+" 2";
  h='<svg class="yr-wire" viewBox="0 0 2400 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="'+w+'" vector-effect="non-scaling-stroke"/></svg>';
  for(let i=1;i<=24;i++){const x=(3+(i-.5)*(94/24)).toFixed(2),on=i<=lit,cls="yr-b"+(on?" lit":"")+(f.has("a"+i)?" open":"");
   h+=(T.k==="advent"&&i===lit)?'<button type="button" class="'+cls+' today" data-yrt="door" data-door="'+i+'" style="left:'+x+'%;--i:'+i+';--j:'+YR_J[i-1]+'" aria-label="An advent light, lit for '+i+' December. Open today’s door"><i></i></button>':'<span class="'+cls+'" style="left:'+x+'%;--i:'+i+';--j:'+YR_J[i-1]+'" aria-hidden="true"><i></i></span>'}
  /* holly and ivy, the evergreens of an Elizabethan Christmas, at alternate hooks */
  for(const k of [3,6,9,12,15,18,21]){h+='<span class="yr-orn'+(k%6?' yr-ivy':'')+'" style="left:'+(3+k*(94/24)).toFixed(2)+'%" aria-hidden="true">'+(k%6?YR_IVY:YR_HOLLY)+'</span>'}
  h+='<span class="yr-bow" aria-hidden="true">'+YR_BOW+'</span>';
  h+=T.k==="advent"?'<span class="yr-holly" aria-hidden="true">'+YR_HOLLY+'</span>':T.k==="hogmanay"?'<button type="button" class="yr-holly yr-coal yr-tap" data-yrt="hogmanay" aria-label="A lump of coal tied with red ribbon, a first-footer’s gift. Happy Hogmanay">'+YR_COAL+'</button>':'<button type="button" class="yr-holly yr-tap" data-yrt="christmas" aria-label="A sprig of holly. Happy Christmas">'+YR_HOLLY+'</button>'}
 else if(T.k==="halloween")h='<span class="yr-hang yr-bat" style="left:14%" aria-hidden="true"><i class="yr-str"></i>'+YR_BAT+'</span>'+yrHang("halloween",YR_BAT,"A bat, hanging from the masthead",52,"yr-bat yr-tap")+'<span class="yr-hang yr-bat" style="left:86%" aria-hidden="true"><i class="yr-str"></i>'+YR_BAT+'</span>';
 else if(T.k==="bonfire")h=yrHang("bonfire",YR_LANTERN,"A lantern, like Guy Fawkes’s",88,"yr-lantern yr-tap");
 else if(T.k==="valentine")h=yrHang("valentine",YR_HEART,"A heart with a dagger through it",88,"yr-heart yr-tap");
 else if(T.k==="shakespeare")h=yrHang("shakespeare",YR_QUILL,"A quill",88,"yr-quill yr-tap");
 const d=document.createElement("div");d.id="yr";d.className="yr yr-"+T.k;d.innerHTML=h;bar.appendChild(d)}

/* ---------- the cards ---------- */
const yrKick=(name,isNew)=>esc(name)+" · "+(isNew?yrDays(yrFound())+" of "+YR_ORDER.length+" days found":"found before");
function yrDay(k){const D=YR12[k];if(!D)return;const isNew=yrKeep(k);
 const body='<blockquote>‘'+verse(D.q)+'’</blockquote><p class="mono" style="color:var(--ink-3)">'+esc(D.s)+' · '+D.sc+'</p><p>'+D.n+'</p>';
 toast(D.glyph,yrKick(D.name,isNew),D.title,frTagOk(D.sc)?body:frCover(body,"This belongs to "+D.sc+", which you have not read yet.","yr:"+k),'<button type="button" class="btn" data-yrread="'+k+'">Find it in the play →</button>');yrMark()}
function yrDoor(n){const e=EV[n-1];if(!e)return;const T=yrToday(),max=T&&T.k==="advent"?T.door:24;n=Math.max(1,Math.min(n,max));
 const isNew=yrKeep("a"+n),f=yrFound(),qi=QB.findIndex(x=>x.e===e.id&&x.prime);
 const body='<blockquote>‘'+verse(e.q.t)+'’</blockquote><p class="mono" style="color:var(--ink-3)">'+esc(e.q.s)+' · '+e.sc+'</p><p>'+esc(e.change)+'</p><p class="yr-ask">Before you close it: what has just happened, and what happens next?</p>';
 const last=String(e.sc).split(/[–-]/).pop();
 toast(e.glyph,"Advent · door "+n+" of 24","Moment "+n+": "+e.title,frTagOk(last)?body:frCover(body,"This moment is in "+e.sc+", which you have not read yet.","yr:a"+n),
  (qi>=0?'<button type="button" class="btn" data-qip="'+qi+'" title="Open the Play tab at this line">Read it in the play</button>':"")+(n>1?'<button type="button" class="btn" data-yrdoor="'+(n-1)+'">← Door '+(n-1)+'</button>':"")+(n<max?'<button type="button" class="btn" data-yrdoor="'+(n+1)+'">Door '+(n+1)+' →</button>':""));
 yrMark()}
function yrMark(){const f=yrFound();document.querySelectorAll("#yr .yr-b").forEach((b,i)=>b.classList.toggle("open",f.has("a"+(i+1))));if(S.view==="home")renderHome()}
window.addEventListener("click",ev=>{const t=ev.target;if(!t.closest)return;
 const b=t.closest("[data-yrt]");if(b){ev.preventDefault();ev.stopImmediatePropagation();if(!calm()){b.classList.remove("rung");void b.offsetWidth;b.classList.add("rung")}if(b.dataset.yrt==="door")yrDoor(+b.dataset.door);else yrDay(b.dataset.yrt);return}
 const dr=t.closest("[data-yrdoor]");if(dr){ev.stopImmediatePropagation();yrDoor(+dr.dataset.yrdoor);return}
 const rd=t.closest("[data-yrread]");if(rd){const D=YR12[rd.dataset.yrread];if(D){$("#egg").hidden=true;qipGo(D.q.split(/ \/ | … /)[0],SCI[D.sc]!=null?[SCI[D.sc]]:[])}}},true);

/* ---------- Through the year, under the Porter's list ---------- */
{const _pl=porterList;porterList=function(){const f=yrFound(),n=yrDoors(f);
 const row=(k,ok,title,when)=>'<li class="'+(ok?"got":"")+'"><span class="pl-t">'+(ok?"✓ "+esc(title):"?")+'</span><span class="pl-r">'+when+'</span></li>';
 return _pl().replace(/<\/div>$/,'<div class="yr-list"><p class="lab">Through the year</p><h3>'+yrDays(f)+' of '+YR_ORDER.length+' days found</h3><p class="porter-intro">On certain days something hangs from the top of the page. Come back then and tap it.</p><ol>'+
  YR_ORDER.map(k=>k==="advent"?row(k,n>0,"Advent: "+n+" of 24 doors opened","1 to 24 December: a light for each day, and a door for each of the play’s 24 key moments"):row(k,f.has(k),YR12[k].name+": "+YR12[k].title,f.has(k)?esc(YR12[k].name):"Come back "+YR12[k].when)).join("")+'</ol></div></div>')}}
yrTrim();
