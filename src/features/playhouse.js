/* ================= IN THE PLAYHOUSE (25 Dec 2026) =================
   Three small things on the Play page: a heading in the First Folio's manner where an act begins, night in the margins of a night scene,
   and eight scene pictures that do something when they are touched, each with the line that goes with it. */
/* [what the button says, the line, who says it, what to notice]. The picture gets .go, and src/styles/65-playhouse.css moves the tc- groups */
const TCH={
"1.3":["Question the witches","The earth hath bubbles, as the water has","Banquo","They vanish at the moment when Macbeth most wants to hear more. He has the half he likes, and nobody to ask about the rest."],
"2.1":["Reach for the dagger","I have thee not, and yet I see thee still","Macbeth","His hand closes on nothing. The dagger always moves ahead of him, towards Duncan’s door."],
"3.3":["Strike out the light","Who did strike out the light?","Third Murderer","Macbeth has been asking for darkness since 1.4. Tonight it helps Fleance to get away."],
"3.4":["Offer the King his seat","The table’s full","Macbeth","The stage direction sends on a ghost that only Macbeth can see. A director has to decide whether we see it too."],
"4.1":["Bring on the kings","What, will the line stretch out to th’ crack of doom?","Macbeth","Eight kings, and all of them Banquo’s family. Macbeth has killed for a crown that he can’t pass on."],
"5.1":["Follow the candle","she has light by her continually; ’tis her command","Gentlewoman","In 1.5 she called for ‘thick night’. Now she can’t bear the dark."],
"5.5":["Look towards Birnam","The wood began to move","Messenger","The promise that kept Macbeth safe is walking towards him."],
"5.8":["Let them fight","Lay on, Macduff","Macbeth","He knows by now that he can’t win. He fights as he did in 1.2, before the witches ever spoke to him."]};
function tcMount(){const f=document.querySelector("#read-body .vig-read"),T=f&&TCH[f.dataset.sc];if(!T)return;const d=document.createElement("div");d.className="tc";
 d.innerHTML='<button type="button" class="small-btn" data-tc>'+esc(T[0])+'</button><p class="tc-l" role="status"></p>';f.append(d)}
function tcGo(b){const f=b.closest(".vig"),T=TCH[f.dataset.sc],p=f.querySelector(".tc-l");f.classList.remove("go");void f.getBoundingClientRect();f.classList.add("go");clearTimeout(f._tc);f._tc=setTimeout(()=>f.classList.remove("go"),calm()?2500:5200);
 p.innerHTML='<q class="cm-line">‘'+verse(T[1])+'’</q> <span>'+esc(T[2])+'.</span> '+esc(T[3])}
document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-tc]");if(b)tcGo(b)});
/* the First Folio (1623) numbers its acts in Latin */
const PHACT=[["Primus","Scœna"],["Secundus","Scena"],["Tertius","Scena"],["Quartus","Scena"],["Quintus","Scena"]];
const PHART={1:["witches","letter"],2:["dagger","owl"],3:["torch","ghostchair"],4:["cauldron","kings"],5:["candle","trees"]};
function phHead(a){const g=PHART[a];
 return '<div class="ph-act" aria-hidden="true"><svg class="glyph ph-svg" viewBox="0 0 800 62" focusable="false"><g filter="url(#rough)"><path class="s" stroke-width="1.4" d="M4 3H796M4 59H796"/><g transform="translate(182 1) scale(-.62 1)">'+A9.vine()+'</g><g transform="translate(618 1) scale(.62 1)">'+A9.vine()+'</g>'+mpP(g[0],198,31,.5)+mpP(g[1],602,31,.5)+'</g><text class="ph-t" x="400" y="41" text-anchor="middle">Actus '+PHACT[a-1][0]+'. '+PHACT[a-1][1]+' Prima.</text></svg></div>'}
{const _rr=renderRead;renderRead=function(){const v=_rr.apply(this,arguments),s=PLAY[R.si],pg=document.querySelector("#read-body .rd-page"),k=(LIGHT.find(x=>x[0]===s.id)||[])[1];
 if(pg&&s.s===1)pg.insertAdjacentHTML("afterbegin",phHead(s.a));
 const w=$("#read-body");if(w)w.dataset.sky=k==="n"?"n":k==="m"||k==="e"?"m":"d";tcMount();return v}}
