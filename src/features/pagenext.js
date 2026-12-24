/* ================= NEXT STEP AT THE FOOT OF EVERY MAIN PAGE (22 Dec 2026) =================
   The Play has its own after each scene (nextstep.js). Every other page ends with two places to go next, first choice first.
   One block after the views, refilled when the view changes. A page whose tab is put away (Year 9, First reading) is never offered. */
const PNX={
 timeline:[["read","Read the play","Every scene, with the hard words explained."],["trace","Trace a theme or character","Follow one thread from scene to scene."]],
 people:[["trace","Trace a character","Their journey, moment by moment."],["arcs","See how they change","Characters and themes as charts."],["quotes","Find their quotations","The bank, sorted by speaker and theme."]],
 know:[["quiz","Test what you know","Short games on the plot, people and quotations."],["quotes","Learn the quotations","Flashcards and the full bank."]],
 context:[["quotes","Find a line it explains","Context earns its place beside a quotation."],["workshop","Use it in a paragraph","Build one, then check it."],["read","Read the play","See it at work in a scene."]],
 quotes:[["quiz","Test yourself on them","Finish the line, name the speaker."],["workshop","Write about one","Turn a quotation into a paragraph."],["read","Find them in the play","Every scene, line by line."]],
 trace:[["plan","Plan an essay on it","Turn the thread into an argument."],["arcs","See it as a chart","How characters rise and fall."],["quotes","Learn the quotations","Flashcards and the full bank."]],
 arcs:[["trace","Trace one character","The moments behind the lines on the chart."],["plan","Plan an essay on change","Pick two moments and argue."],["people","Meet the characters","Who they are, and how they are linked."]],
 prophecies:[["trace","Trace a motif","Prophecy, blood, sleep and darkness."],["read","Read the scenes","Start with 1.3 or 4.1."]],
 quiz:[["quotes","Learn the ones you missed","Flashcards and the full bank."],["extract","Try an extract","Practise against the clock."],["read","Back to the play","Reread a scene you were unsure of."]],
 extract:[["workshop","Improve a paragraph","Take one you have just written."],["aos","See what earns marks","The assessment objectives, plainly."],["read","Read the whole scene","What comes before and after."]],
 plan:[["workshop","Write the first paragraph","Build it step by step."],["extract","Practise an extract","Then put it against the clock."],["quotes","Choose your quotations","Find the lines that prove it."]],
 workshop:[["extract","Try it in an exam answer","An extract, a question and a clock."],["aos","See what earns marks","The assessment objectives, plainly."],["quotes","Find another quotation","The bank, by theme and speaker."]],
 aos:[["workshop","Practise a paragraph","Build one that meets them."],["extract","Try an extract question","Against the clock, when you are ready."]],
 resources:[["read","Back to the play","Every scene, with the hard words explained."],["context","The world of the play","Why it mattered in 1606."],["people","Meet the characters","Who they are, and how they are linked."]],
 classroom:[["quiz","Games for the board","Retrieval games for the whole class."],["know","The knowledge organiser","One page to print or cover."]]};
function pnxDraw(){let n=$("#pnx");const L=(PNX[S.view]||[]).filter(o=>{const t=$("#tab-"+o[0]);return t&&!t.hidden}).slice(0,2);
 if(!n){n=document.createElement("section");n.id="pnx";n.className="pnx";n.setAttribute("aria-labelledby","pnx-h");$("#view-steps").after(n)}
 n.hidden=!L.length;
 n.innerHTML=L.length?'<h2 id="pnx-h"><span aria-hidden="true">¶</span>Next step</h2><div class="pnx-row">'+L.map((o,i)=>'<button type="button" class="pnx-b" data-view-go="'+o[0]+'"><b>'+(i?"Or: ":"")+esc(o[1])+'</b><span>'+esc(o[2])+'</span></button>').join("")+'</div>':""}
{const _pnxView=setView;setView=function(){const r=_pnxView.apply(this,arguments);pnxDraw();return r}}
{const _pnxYear=applyYear;applyYear=function(){const r=_pnxYear.apply(this,arguments);pnxDraw();return r}}
