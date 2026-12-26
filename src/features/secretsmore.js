/* ================= FIVE MORE SECRETS (25 Dec 2026) =================
   Each has a line to learn in it. Three are typed, one is the castle at the foot of the page, one is for six perfect hearings in False witness.
   A typed secret also works from the Search box, because a phone has nowhere else to type. */
EGGS.push(
 ["castle","Safe as Dunsinane","At the foot of the page a tyrant’s wall: / knock three times, and hear him call.","5.3"],
 ["hurly","The hurly-burly","Type the noise that battles make, / and hold on tight, for the page will shake."],
 ["aroynt","A sieve at sea","Type what the sailor’s wife cried out / to send a witch with chestnuts about.","1.3"],
 ["seas","The multitudinous seas","Type the word, thirteen letters long, / for the seas that cannot wash off a wrong.","2.2"],
 ["oath","The whole truth","Six witnesses swear. Catch every lie, / on your first guess, and no harm done by."]);
const SEAS="multitudinous";
function hurlyEgg(){const m=$("#main")||$("main");if(m&&!calm()&&m.animate)m.animate([0,-.5,.45,-.35,.3,-.15,0].map(r=>({transform:"rotate("+r+"deg)"})),{duration:1700,easing:"ease-in-out"});
 egg("hurly","swords","The hurly-burly","<blockquote>When the hurly-burly’s done, / When the battle’s lost, and won.</blockquote><p>Second Witch, 1.1. A battle is always lost and won: it depends on whose side you are standing on. That makes this the play’s first riddle, and it is true.</p>")}
function aroyntEgg(){spawn("sieve65",'<svg class="glyph" viewBox="416 40 60 62"><g>'+vWitch(445,88,40,"")+'<path d="M428 88h34q-2 12 -17 12q-15 0 -17 -12Z"/><path class="g" d="M426 86h38v3.400h-38Z"/></g></svg>',1,7600,()=>({}));
 egg("aroynt","witches","A sieve at sea","<blockquote>But in a sieve I’ll thither sail</blockquote><p>First Witch, 1.3. A sailor’s wife wouldn’t share her chestnuts, so the witch goes after the husband. In the trials that King James took part in, in 1590 and 1591, women were accused of going to sea in sieves to raise storms.</p>")}
function seasEgg(){spawn("sea65",'<svg viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 30q50 -30 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V300H0Z"/><g><path d="M30 74q40 -18 80 0M210 96q40 -18 80 0M420 70q40 -18 80 0M640 100q40 -18 80 0M860 74q40 -18 80 0M1050 98q40 -18 80 0M120 150q40 -18 80 0M330 170q40 -18 80 0M560 148q40 -18 80 0M770 172q40 -18 80 0M980 150q40 -18 80 0"/></g></svg>',1,6600,()=>({}));
 egg("seas","hands","The multitudinous seas","<blockquote>The multitudinous seas incarnadine, / Making the green, one red.</blockquote><p>Macbeth, 2.2, looking at his hands. Two enormous words, and then a line of short ones that says the same thing. He sounds grand, and then he sounds frightened.</p>")}
let buf65="";document.addEventListener("keydown",ev=>{if(ev.key.length!==1||ev.metaKey||ev.ctrlKey||ev.altKey)return;buf65=(buf65+ev.key.toLowerCase()).slice(-40);const s=buf65.replace(/[^a-z]/g,"");
 const f=/hurlyburly$/.test(s)?hurlyEgg:/aro[iy]nt$/.test(s)?aroyntEgg:s.endsWith(SEAS)?seasEgg:null;if(f){buf65="";f()}});
/* the castle on the strip at the foot of the page */
let cas65=[0,0];document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element)||!t.closest(".bw-svg"))return;const r=t.closest(".bw-svg").getBoundingClientRect();if(ev.clientX<r.right-r.height*2.2)return;
 const n=Date.now();cas65=[n-cas65[1]<2500?cas65[0]+1:1,n];if(cas65[0]<3)return;cas65=[0,0];
 egg("castle","trees","Safe as Dunsinane","<blockquote>I will not be afraid of death and bane / Till Birnam forest come to Dunsinane.</blockquote><p>Macbeth, 5.3. It rhymes like a spell, as if saying it could make it so. Look to the left: "+(BIRN.at>=BIRN.n?"the wood has arrived.":BIRN.at?"the wood has already started.":"the wood is still where it should be. Keep turning pages.")+"</p>")});
/* False witness: every invented line caught, and nothing true doubted, at the first cross-examination, for all six */
const oathEgg=()=>setTimeout(()=>egg("oath","eye","The whole truth","<blockquote>There’s daggers in men’s smiles</blockquote><p>Donalbain, 2.3. His father has just been found dead, and he already suspects the people who look most sorry. He could have used somebody who listens as closely as you do.</p>"),700);
/* typing into Search on a phone sends no key presses, so the letters are passed on */
let key65=false,was65="";
document.addEventListener("keydown",ev=>{if(ev.isTrusted&&ev.key.length===1&&ev.target.id==="srch")key65=true},true);
document.addEventListener("input",ev=>{const i=ev.target;if(!i||i.id!=="srch")return;const v=i.value,k=key65;key65=false;const o=was65;was65=v;if(k)return;
 let n=0;while(n<o.length&&o[n]===v[n])n++;for(const c of v.slice(n))i.dispatchEvent(new KeyboardEvent("keydown",{key:c,bubbles:true}))},true);
/* a secret found while Search is open has to show in front of it */
{const _e=egg;egg=function(){const r=_e.apply(this,arguments),d=$("#dlg-search"),b=$("#egg");if(d&&b){if(d.open&&b.parentNode!==d){const home=b.parentNode;d.append(b);d.addEventListener("close",()=>{home.append(b);b.hidden=true},{once:true})}}return r}}
