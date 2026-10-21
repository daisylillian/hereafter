/* ================= NOW USE IT (a transfer task at the end of every game) ================= */
/* One shared, optional block: when a game's end state is on screen, a "Now use it" box is added at the foot of #qz-main,
   with one prompt from TR12 (a sentence starter tied to what that game trains), a box, Copy and Skip. No scoring, no judging.
   End states are read from each game's own state (tr12End). A MutationObserver on #quiz-body re-adds the block after any
   render, so no game's render function is patched. The endless games offer it every 5 answers (Who said it?, Finish the line,
   Where in the play?, Old words) or every 3 insults revealed (Insult machine).
   Nothing is stored: the sentence lives in tr12S() for this visit only. Own clicks: data-tr12="copy|skip"; box: data-tr12-in. */
function tr12S(){return tr12S.s||(tr12S.s={skip:null,tok:null,txt:"",ins:new WeakSet(),insN:0,insAt:null})}
const TR12={
 round:["Pick one answer you got right and use it in a sentence about the play.","This matters in the play because…"],
 blitz:["Pick one question that caught you out and write its answer as a fact to remember.","I now know that…"],
 whosaid:["Pick one speaker and write: ___ speaks like this because…","___ speaks like this because…"],
 finish:["Pick one line you finished and say what the next line adds to it.","The next line adds…"],
 where:["Pick one quotation and say why it belongs in its scene.","This line fits its scene because…"],
 oldwords:["Use one old word you met in a sentence of your own about the play.","Shakespeare’s word ‘___’ suggests…"],
 order:["Pick two of the scenes and say how the first leads to the second.","The first leads to the second because…"],
 speech:["Say what helped you put one line in its place.","I knew this line came next because…"],
 be:["Pick one of the choices and say what it shows about Macbeth.","When Macbeth chooses to ___, it shows…"],
 spin:["Pick one headline and say what the official version leaves out.","The official version leaves out…"],
 insult:["Pick one insult and say what it shows about the speaker.","This insult shows that the speaker…"],
 equiv:["Pick one statement that sounded true but was not, and say how it misleads.","This sounds true, but…"],
 pairs:["Pick one pair and say what links its two halves.","These two belong together because…"],
 diagnose:["Pick one word you tapped and say what effect it has.","The word ‘___’ suggests…"],
 moreless:["Pick one count that surprised you and say what it suggests about the play.","It is striking that…"],
 layon:["Write one sentence you could use in an exam answer.","Shakespeare presents ___ as… because…"],
 banquet:["Pick one quotation and say how it shows its theme.","This quotation shows ___ because…"],
 fours:["Pick one group and say what links its four tiles.","These four belong together because…"],
 guess:["Pick one clue and say what it tells you about the character.","___ is… which we see when…"]};
/* the end state of the game on screen: a token unique to this finished game (or checkpoint), or null while it is still going */
function tr12End(k){
 if(k==="round")return QZ.k>=10&&QZ.qs.length?QZ.qs:null;
 if(k==="blitz"){const B=GM.bz;return !B.run&&B.n>0?"bz"+B.h:null}
 if(k==="order"){const o=QZ.ord;return o&&o.picked.length===o.set.length?o:null}
 if(k==="speech"){const P=GM.sp;return P&&P.picked.length===5?P:null}
 if(k==="be")return GM.dec.k>=DEC.length?GM.dec:null;
 if(k==="spin"){const g=GM.spin;return g&&g.k>=g.items.length?g:null}
 if(k==="insult"){const I=GM.ins,s=tr12S();if(!I||!I.shown)return null;if(!s.ins.has(I)){s.ins.add(I);s.insN++;if(s.insN%3===0)s.insAt=I}return s.insAt===I?I:null}
 if(["whosaid","finish","where","oldwords"].includes(k))return WG.q&&WG.kind===k&&WG.picked!=null&&wgS(k).n>0&&wgS(k).n%5===0?WG.q:null;
 if(k==="equiv"){const Q=G3.eq;return Q&&(Q.k>=Q.qs.length||Q.crowns<=0)?Q:null}
 if(k==="pairs"){const R=G3.pr;return R&&R.got.size===R.P.length?R:null}
 if(k==="diagnose"){const D=G3.dg;return D&&D.k>=D.items.length?D:null}
 if(k==="moreless"){const M=G3.ml;return M&&M.over?M:null}
 if(k==="layon"){const L=G3.lo;return L&&L.over?L:null}
 if(k==="banquet"){const B=G3.bq;return B&&B.k>=B.guests.length?B:null}
 if(k==="fours"){const F=W8.fo;return F&&F.over?F:null}
 if(k==="guess"){const g=W8.gw;return g&&g.over?g:null}
 return null}
function tr12HTML(k){const t=TR12[k],s=tr12S();
 return '<section class="tr12" aria-labelledby="tr12-h"><h4 id="tr12-h"><span class="tr12-pil" aria-hidden="true">¶</span>Now use it</h4>'+
  '<p class="tr12-lead">Now use what you noticed in one sentence.</p><p class="tr12-p" id="tr12-p">'+esc(t[0])+'</p>'+
  '<label class="sr-only" for="tr12-in">Your sentence (optional)</label><textarea id="tr12-in" data-tr12-in rows="2" aria-describedby="tr12-p" placeholder="'+esc(t[1])+'">'+esc(s.txt)+'</textarea>'+
  '<div class="tr12-row"><button type="button" class="btn" data-tr12="copy">Copy</button><button type="button" class="btn" data-tr12="skip" aria-label="Skip this task">Skip</button><span class="tr12-note">Optional. Nothing is saved or marked.</span></div></section>'}
function tr12Sync(){if(typeof S==="undefined"||S.view!=="quiz")return;const m=document.getElementById("qz-main");if(!m)return;
 const k=QZ.mode,s=tr12S(),old=m.querySelector(":scope > .tr12");let tok=TR12[k]?tr12End(k):null;
 if(tok&&s.skip===tok)tok=null;
 if(!tok){if(old)old.remove();return}
 if(old&&old.tr12tok===tok)return;
 if(s.tok!==tok){s.tok=tok;s.txt=""}
 if(old)old.remove();
 m.insertAdjacentHTML("beforeend",tr12HTML(k));m.lastElementChild.tr12tok=tok}
{const qb=document.getElementById("quiz-body");if(qb&&typeof MutationObserver!=="undefined")new MutationObserver(tr12Sync).observe(qb,{childList:true,subtree:true})}
document.addEventListener("input",ev=>{const t=ev.target;if(t instanceof Element&&t.hasAttribute("data-tr12-in"))tr12S().txt=t.value});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-tr12]");if(!b)return;const s=tr12S(),box=b.closest(".tr12");
 if(b.dataset.tr12==="copy"){const ta=box&&box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b);return}
 if(b.dataset.tr12==="skip"){s.skip=box?box.tr12tok:s.tok;s.txt="";const m=document.getElementById("qz-main");if(box)box.remove();
  const f=m&&(m.querySelector(".qz-card .btn.red:not(:disabled)")||m.querySelector(".qz-card .btn:not(:disabled)"));if(f)f.focus();else if(m){m.setAttribute("tabindex","-1");m.focus()}}});
