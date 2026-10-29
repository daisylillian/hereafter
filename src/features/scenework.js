/* ================= SCENE WORK (paraphrase at 1.3, persuasion at 1.7, scene hinges) ================= */
/* Three blocks in the Read view, after the scene text (after Rival readings, above Next step), built like Rival readings
   and the Interpretation clinic: try first, then reveal; readings are labelled as readings; nothing is stored.
   · What the paraphrase loses (1.3, PL12): the lines, a fluent paraphrase that adds certainty; tap the words it smuggles in
     (reuses cl12Toks from clinic.js: [brackets] mark them), see why, rewrite it, then compare with a careful version.
   · Persuasion in 1.7 (PS12): Lady Macbeth's moves revealed in order (name each move first), where Macbeth's resolve turns
     (a reading), and which of his reasons she never answers.
   · Scene hinge (HG12, six scenes): how it starts, what turns it (choose a line first), how it ends, the question it leaves;
     pupils write first, then see a suggested account.
   renderRead is wrapped (not edited); sk12Mount inserts the block before .ns12 / .rd-turn. State lives in sk12S() for this visit.
   Own clicks: data-pl12, data-ps12, data-hg12 (+ data-sk12-i); boxes: data-pl12-in, data-ps12-in, data-hg12-in="s|e|q".
   Every quotation must be an exact quotation of its scene (tools/check.mjs checks PL12, PS12 and HG12). */
/* PL12 item: l: [[quotation, speaker]], f: the fluent paraphrase ([brackets] = what it smuggles in), s: one note per bracket,
   c: a careful paraphrase, m: what keeps it careful */
const PL12=[
 {l:[["All hail Macbeth, that shalt be king hereafter.","Third Witch"],
   ["My thought, whose murder yet is but fantastical, / Shakes so my single state of man","Macbeth, aside"],
   ["If chance will have me king, why chance may crown me, / Without my stir.","Macbeth, aside"]],
  f:"The witches [order Macbeth to murder Duncan] so that he can become king. Macbeth is shaken, because [he has already made up his mind] to do it, but [he is sure] that chance will crown him.",
  s:["The witches give no order, and they never mention murder or Duncan. They greet him with a prediction: ‘shalt be king hereafter’.",
   "The thought of murder is Macbeth’s own, and he calls it ‘but fantastical’: only imagined, so far. Nothing is decided.",
   "He says ‘If’, and chance ‘may’ crown him. That is a hope, or a way of putting the thought off, not a certainty."],
  c:"The third witch greets Macbeth as the man who will be king one day: a prediction, not an order. Alone with his thoughts, Macbeth admits that the idea of murder, though only imagined so far, shakes him to the core. Then he tells himself that if chance means him to be king, chance may crown him without his doing anything.",
  m:["It keeps who says what: the witches predict; the murder is Macbeth’s own thought","It keeps the doubt: ‘yet’ and ‘but fantastical’ mean nothing is decided","It keeps the ‘If’: a condition is not a certainty"]},
 {l:[["But ’tis strange:","Banquo"],
   ["And oftentimes, to win us to our harm, / The instruments of darkness tell us truths,","Banquo"],
   ["Win us with honest trifles, to betray’s / In deepest consequence.","Banquo"]],
  f:"Banquo [is certain] that the witches [are lying], and he warns Macbeth that [they want him to kill the King].",
  s:["He only says it is ‘strange’, and speaks of what happens ‘oftentimes’: a general caution, not a firm judgement on these witches.",
   "The opposite: he warns that such powers ‘tell us truths’. The danger is that small truths win our trust.",
   "He names no crime and no king. The harm is general (‘to our harm’, ‘deepest consequence’), and he says ‘us’, not ‘you’."],
  c:"Banquo finds it strange, and warns that the powers of darkness often tell us the truth about small things to win our trust, and then betray us in the things that matter most.",
  m:["It keeps Banquo’s caution: ‘strange’ and ‘oftentimes’, not certainty","It keeps the twist: they tell truths, not lies","It keeps it general: ‘us’ and ‘harm’, with no crime named"]}];
/* PS12: m: Lady Macbeth's moves in order [quotation, the move, note]; t: Macbeth's lines [quotation, note], b: the turn most
   readers choose; u: Macbeth's reasons [quotation, answered (1) or never answered (0), note]; w: the summing-up (a reading) */
const PS12={
 m:[["Was the hope drunk / Wherein you dressed yourself?","Mocks his change of mind","She treats his doubt as the hangover after a drunken hope, as if his courage was never real."],
  ["From this time / Such I account thy love.","Ties it to his love","If he backs out, she will take that as the measure of his love for her."],
  ["Art thou afeared / To be the same in thine own act and valour, / As thou art in desire?","Calls him a coward","She sets what he wants against what he dares: to want the crown and not act would make him ‘a coward in thine own esteem’."],
  ["When you durst do it, then you were a man;","Questions his manhood","She turns his own word, ‘man’, against him: daring the murder is what made him a man."],
  ["And dashed the brains out, had I so sworn / As you have done to this.","Holds him to his promise","The most shocking image in the scene: she would kill her own baby rather than break a promise like his."],
  ["But screw your courage to the sticking place, / And we’ll not fail.","Waves away failure","His ‘If we should fail?’ gets a command, not an argument: courage, she says, is all it takes."],
  ["his two chamberlains / Will I with wine and wassail so convince,","Gives him a plan","She makes the murder practical: make the guards drunk, then blame them."],
  ["Who dares receive it other,","Promises no one will doubt them","When he asks if the guards will be blamed, she promises grief so loud that no one will dare to think otherwise."]],
 t:[["We will proceed no further in this business:","His decision when she arrives. The resolve has not turned yet."],
  ["Prithee, peace. / I dare do all that may become a man,","He still resists: he argues back about what it means to be a man."],
  ["If we should fail?","The question has changed. He no longer asks whether they should kill Duncan, only whether it could go wrong."],
  ["Bring forth men-children only;","He admires her. By now he is following her, not resisting."],
  ["I am settled,","Where he says he has decided. Many readers think the change came earlier, and this line confirms it."]],
 b:2,
 u:[["He hath honoured me of late,",0,"She talks about his courage and his love, never about the honours Duncan has just given him."],
  ["I have bought / Golden opinions from all sorts of people,",0,"She never mentions his reputation. A reading: she swaps what others think of him for what he thinks of himself."],
  ["I dare do all that may become a man, / Who dares do more, is none.",1,"She answers at once: ‘What beast was’t then / That made you break this enterprise to me?’"],
  ["If we should fail?",1,"She answers with ‘We fail?’ and then a plan."],
  ["Will it not be received, / When we have marked with blood those sleepy two",1,"She answers: ‘Who dares receive it other’."],
  ["He’s here in double trust:",0,"He says this alone, before she enters: his duty as kinsman, subject and host. He never tells her, so she never has to answer it."],
  ["his virtues / Will plead like angels, trumpet-tongued, against / The deep damnation of his taking off;",0,"Also said alone. Duncan’s goodness, and the ‘deep damnation’ of killing him, never come up between them."]],
 w:"She answers his practical fears (failing, being found out) and his pride as a man. She never answers his moral reasons: Duncan’s trust, his virtues, the honours he has given. Most of those Macbeth only says alone. A reading: she wins by changing the question from whether they should do it to whether they can."};
/* HG12 scene: s: [how it starts, quotation], t: [[quotation, note]] three lines that could turn it, b: the suggested turn,
   e: [how it ends, quotation], q: the question it leaves for the next scene */
const HG12={
 "2.2":{s:["Lady Macbeth waits alone in the dark, bold with drink, listening for her husband.","That which hath made them drunk, hath made me bold;"],
  t:[["I have done the deed.","The murder happens offstage, before this line. From here the scene is about living with it."],
   ["wherefore could not I pronounce ‘Amen’?","Macbeth’s guilt takes over his speech. A strong case for where the scene turns inward."],
   ["Why did you bring these daggers from the place?","The plan breaks. Macbeth will not go back, so she must, and the scene turns from his terror to her action."]],b:2,
  e:["Knocking at the gate drives them away to wash and change. Macbeth’s last line wishes the murder undone.","Wake Duncan with thy knocking. I would thou couldst."],
  q:"Someone is at the gate. Who is it, and can the Macbeths seem innocent when the body is found?"},
 "2.3":{s:["The scene starts in grim comedy. A drunk Porter, woken by knocking, pretends to keep the gate of hell, while the audience knows what lies in the King’s chamber.","Here’s a knocking indeed: if a man were porter of Hell Gate, he should have old turning the key."],
  t:[["’Twas a rough night.","An understatement just before the turn: Macbeth knows how rough. Tense, but the scene has not turned yet."],
   ["O horror, horror, horror.","Macduff’s discovery. Waiting and small talk become alarm, and from here everyone must play a part."],
   ["O, yet I do repent me of my fury, / That I did kill them.","A second hinge you could defend: Macbeth has killed the grooms, and Macduff asks ‘Wherefore did you so?’ Doubt begins here."]],b:1,
  e:["The scene ends with the King’s sons alone. Trusting no one, they decide to flee: Malcolm to England, Donalbain to Ireland.","There’s daggers in men’s smiles;"],
  q:"The King’s sons have run away. What will the thanes make of that, and who will be king now?"},
 "3.4":{s:["The banquet opens in order: Macbeth seats his thanes by rank, playing the gracious king.","You know your own degrees, sit down."],
  t:[["There’s blood upon thy face.","The murderer at the door brings the killing into the feast, but only Macbeth sees him."],
   ["Fleance is scaped.","Bad news in private: half the plan has failed, and his fear returns before the ghost does."],
   ["Thou canst not say I did it: never shake / Thy gory locks at me.","Macbeth sees the ghost and speaks in front of everyone. The private crime breaks into the public feast."]],b:2,
  e:["The guests leave in disorder. Alone with his wife, Macbeth plans to visit the witches and to go on in blood.","I am in blood / Stepped in so far, that should I wade no more, / Returning were as tedious as go o’er."],
  q:"Macbeth will seek out the witches. What does he hope they will tell him, and what will he do with it?"},
 "4.1":{s:["The witches brew a charm around the cauldron, chanting in rhyme, before Macbeth arrives to demand answers.","Double, double, toil and trouble;"],
  t:[["Beware Macduff,","The first warning. Macbeth thanks the apparition, but the threat stays with him."],
   ["live, Macduff: what need I fear of thee?","Made confident by ‘none of woman born’, he decides Macduff can live. You could argue his confidence peaks here."],
   ["Macduff is fled to England.","The news turns comfort into action. Macbeth stops waiting and decides to strike at once."]],b:2,
  e:["Macbeth leaves determined to attack Macduff’s castle and kill his family, with no more thinking before the deed.","The castle of Macduff I will surprise,"],
  q:"Macbeth has sworn to attack Macduff’s castle. What will happen there, and does anyone at Fife know the danger?"},
 "4.3":{s:["In England, Malcolm and Macduff meet in grief and distrust. Malcolm is wary of a man who left his family behind.","Let us seek out some desolate shade and there / Weep our sad bosoms empty."],
  t:[["Fit to govern?","Macduff’s horror at the vices Malcolm claims. His despair here shows he is honest."],
   ["Macduff, this noble passion, / Child of integrity,","Malcolm ends the test and takes back his lies. Distrust becomes an alliance."],
   ["Your castle is surprised; your wife and babes","A second hinge: Ross’s news turns the scene from politics to grief, and grief into revenge."]],b:1,
  e:["Macduff turns his grief into a vow of revenge, and Malcolm leads them off to war.","The night is long that never finds the day."],
  q:"An army is setting out for Scotland. What has been happening to Macbeth and his wife meanwhile?"},
 "5.1":{s:["The scene starts quietly: a Doctor and a Gentlewoman wait to see what she has told him about.","I have two nights watched with you, but can perceive no truth in your report."],
  t:[["Yet here’s a spot.","Her first words: the watchers see her trying to wash her hands, and listen."],
   ["The Thane of Fife had a wife. Where is she now?","Her words reach beyond Duncan, to Lady Macduff and her children, killed on Macbeth’s orders. Now the watchers know too much: ‘You have known what you should not.’"],
   ["Here’s the smell of the blood still.","The guilt is in every sense now, not just sight. A strong moment, but the watchers already know her secret."]],b:1,
  e:["She goes back to bed. The Doctor, out of his depth, tells the Gentlewoman to keep watching her, and admits he dare not say what he thinks.","More needs she the divine than the physician."],
  q:"Lady Macbeth is breaking down, and Scotland is turning against her husband. Can anything cure either?"}};
function sk12S(){return sk12S.s||(sk12S.s={pl:{i:0,sel:[],checked:false,shown:false,txt:"",by:{}},ps:{mv:[],turn:null,un:{},unShown:false,txt:""},hg:{}})}
const sk12Q=(q,sp)=>'<q class="sk12-qt">'+esc(q)+'</q>'+(sp?'<span class="sk12-sc">'+esc(sp)+'</span>':'');
const sk12Head=(k,pil,title,lead)=>'<h4 id="'+k+'-h"><span class="sk12-pil" aria-hidden="true">'+pil+'</span>'+title+'</h4><p class="sk12-lead">'+lead+'</p>';
/* ---------- What the paraphrase loses (1.3) ---------- */
function pl12HTML(){const s=sk12S().pl,d=PL12[s.i],T=cl12Toks(d.f),nOver=T.filter(t=>t[1]).length;
 const found=T.filter((t,i)=>t[1]&&s.sel.includes(i)).length,extra=T.filter((t,i)=>!t[1]&&s.sel.includes(i)).length;
 const marked=()=>T.map(t=>(t[1]?'<mark class="sk12-over">'+esc(t[0])+'</mark>':'<span>'+esc(t[0])+'</span>')+esc(t[2])).join(" ");
 let h='<section class="sk12 pl12" data-sk12="pl12" aria-labelledby="pl12-h">'+sk12Head("pl12","≈","What the paraphrase loses","A paraphrase can sound right and still say more than the lines do. Find what this one smuggles in, then fix it.")+
  '<div class="sk12-card"><p class="sk12-step">The lines</p><ul class="sk12-notes">'+d.l.map(x=>'<li>'+sk12Q(x[0],x[1])+'</li>').join("")+'</ul></div>'+
  '<div class="sk12-card"><p class="sk12-step">1 · A fluent paraphrase</p><p class="sk12-claim"><span class="sk12-tag">Sounds right, says too much</span>';
 if(!s.checked)return h+T.map((t,i)=>'<button type="button" class="sk12-w" data-pl12="word" data-sk12-i="'+i+'" aria-pressed="'+s.sel.includes(i)+'">'+esc(t[0])+'</button>'+esc(t[2])).join(" ")+'</p>'+
  '<p class="sk12-try">Try first: tap the words that add something the lines do not say.</p>'+
  '<div class="sk12-row">'+(s.sel.length?'<button type="button" class="btn" data-pl12="check">Check my words</button>':'')+'<button type="button" class="btn" data-pl12="show">Just show me</button></div></div>'+pl12Foot(s);
 h+=marked()+'</p>'+(s.sel.length?'<p class="sk12-fb'+(found===nOver&&!extra?' ok':'')+'">'+(found===nOver&&!extra?'Yes: you found all '+nOver+'.':'You found '+found+' of '+nOver+(extra?', and tapped '+extra+' that can stay':'')+'. What it smuggles in is marked.')+'</p>':'')+
  '<p class="sk12-lab">What it smuggles in</p><ul class="sk12-notes sk12-red">'+T.filter(t=>t[1]).map((t,n)=>'<li><span class="sk12-k">“'+esc(t[0])+'”</span><span class="sk12-why">'+esc(d.s[n]||"")+'</span></li>').join("")+'</ul></div>'+
  '<div class="sk12-card"><p class="sk12-step">2 · Fix it</p><label class="sk12-try" for="pl12-in">Rewrite the paraphrase so that it says only what the lines say.</label>'+
  '<textarea id="pl12-in" data-pl12-in rows="3" placeholder="The witches…">'+esc(s.txt)+'</textarea>';
 if(!s.shown)h+='<div class="sk12-row"><button type="button" class="btn" data-pl12="careful">Compare with a careful version</button></div></div>';
 else h+='<div class="sk12-cols"><div><p class="sk12-lab">Fluent</p><p class="sk12-para">'+marked()+'</p></div><div><p class="sk12-lab sk12-lab-a">Careful</p><p class="sk12-para" id="pl12-c">'+esc(d.c)+'</p></div></div>'+
  '<p class="sk12-lab">What keeps it careful</p><ul class="sk12-moves">'+d.m.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+
  '<div class="sk12-row"><button type="button" class="btn" data-pl12="copy">Copy mine</button><span class="sk12-note">Optional. Nothing is saved or marked.</span></div></div>';
 return h+pl12Foot(s)}
const pl12Foot=s=>(PL12.length>1?'<div class="sk12-row"><button type="button" class="btn" data-pl12="next">Another passage</button><span class="sk12-count">Passage '+(s.i+1)+' of '+PL12.length+'</span></div>':'')+'</section>';
/* ---------- Persuasion in 1.7 ---------- */
/* three options for move i: the answer and two moves not yet revealed (earlier ones only when too few are left), in a seeded order */
function ps12Rnd(seed){let x=seed*9301+49297;return()=>(x=(x*9301+49297)%233280)/233280}
const ps12Opts=i=>{const n=PS12.m.length,r=ps12Rnd(i+11),later=[];for(let j=i+1;j<n;j++)later.push(j);
 const pool=later.length>=2?later:later.concat([...Array(i).keys()].reverse()),d=[];
 while(d.length<2&&pool.length)d.push(pool.splice(Math.floor(r()*pool.length),1)[0]);
 const o=[i,...d];for(let k=o.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[o[k],o[j]]=[o[j],o[k]]}return o};
function ps12HTML(){const s=sk12S().ps,M=PS12.m,n=s.mv.length;
 let h='<section class="sk12 ps12" data-sk12="ps12" aria-labelledby="ps12-h">'+sk12Head("ps12","❦","Persuasion in 1.7","How does Lady Macbeth change his mind? Name each move before you see it. The notes are readings, not facts.")+
  '<div class="sk12-card"><p class="sk12-step">1 · Her moves, in order</p>'+(n?'<ol class="sk12-notes sk12-moveslist">'+s.mv.map((p,i)=>'<li>'+sk12Q(M[i][0])+'<span class="sk12-k">'+(i+1)+' · '+esc(M[i][1])+'</span>'+
   (p>=0&&p!==i?'<span class="sk12-fbs">You chose ‘'+esc(M[p][1])+'’.</span>':'')+'<span class="sk12-why">'+esc(M[i][2])+'</span></li>').join("")+'</ol>':'');
 if(n<M.length)h+='<p class="sk12-try" id="ps12-tr">Move '+(n+1)+' of '+M.length+': what is she doing here?</p>'+sk12Q(M[n][0])+
  '<ul class="sk12-opts" aria-labelledby="ps12-tr">'+ps12Opts(n).map(j=>'<li><button type="button" class="sk12-opt" data-ps12="move" data-sk12-i="'+j+'">'+esc(M[j][1])+'</button></li>').join("")+'</ul>'+
  '<div class="sk12-row"><button type="button" class="btn" data-ps12="moveshow">Just show me</button><button type="button" class="btn" data-ps12="moveall">Show every move</button></div>';
 else h+='<p class="sk12-fb ok">'+(s.mv.some((p,i)=>p!==i)?'All eight moves.':'You named every move.')+' Notice how they build: mockery, love, courage, manhood, a promise, then a plan.</p>';
 h+='</div><div class="sk12-card"><p class="sk12-step">2 · Where does his resolve turn?</p>';
 if(s.turn==null)h+='<p class="sk12-try" id="ps12-tt">Try first: choose the line where Macbeth stops resisting.</p><ul class="sk12-opts" aria-labelledby="ps12-tt">'+
  PS12.t.map((x,i)=>'<li><button type="button" class="sk12-opt" data-ps12="turn" data-sk12-i="'+i+'">'+esc(x[0])+'</button></li>').join("")+'</ul><div class="sk12-row"><button type="button" class="btn" data-ps12="turnshow">Just show me</button></div>';
 else h+=(s.turn>=0?'<p class="sk12-fb'+(s.turn===PS12.b?' ok':'')+'">'+(s.turn===PS12.b?'That is where many readers place it.':'Many readers place it elsewhere; if you disagree, find the words to defend your line.')+'</p>':'')+
  '<ul class="sk12-notes sk12-turns">'+PS12.t.map((x,i)=>'<li class="'+(i===PS12.b?'sk12-best':'')+'">'+sk12Q(x[0])+'<span class="sk12-k">'+(i===PS12.b?'The turn, in one reading':'')+(i===s.turn?(i===PS12.b?' · ':'')+'your choice':'')+'</span><span class="sk12-why">'+esc(x[1])+'</span></li>').join("")+'</ul>';
 const U=PS12.u,left=U.map((x,i)=>i).filter(i=>!s.unShown&&!s.un[i]),done=!left.length;
 h+='</div><div class="sk12-card"><p class="sk12-step">3 · What she never answers</p><p class="sk12-note">Macbeth’s reasons against the murder, in this scene. Some he says to her; some he says only alone.</p>';
 const placed=U.map((x,i)=>i).filter(i=>s.unShown||s.un[i]);
 if(placed.length)h+='<ul class="sk12-notes">'+placed.map(i=>{const p=s.un[i],ok=p===(U[i][1]?"y":"n");return'<li class="'+(U[i][1]?'':'sk12-best')+'">'+sk12Q(U[i][0])+'<span class="sk12-k">'+(U[i][1]?'She answers it':'She never answers it')+'</span>'+
  (p&&!s.unShown&&!ok?'<span class="sk12-fbs">You said she '+(p==="y"?'answers it':'never answers it')+'.</span>':'')+'<span class="sk12-why">'+esc(U[i][2])+'</span></li>'}).join("")+'</ul>';
 if(left.length)h+='<p class="sk12-try" id="ps12-tu">Try first: does she answer this reason, or never answer it?</p><ul class="sk12-pool" aria-labelledby="ps12-tu">'+left.map(i=>'<li>'+sk12Q(U[i][0])+
  '<span class="sk12-btns"><button type="button" class="btn" data-ps12="un" data-sk12-v="y" data-sk12-i="'+i+'">She answers it</button><button type="button" class="btn" data-ps12="un" data-sk12-v="n" data-sk12-i="'+i+'">She never answers it</button></span></li>').join("")+'</ul>'+
  '<div class="sk12-row"><button type="button" class="btn" data-ps12="unshow">Just show me</button></div>';
 if(done)h+='<p class="sk12-sum"><span class="sk12-tag">A reading</span>'+esc(PS12.w)+'</p><label class="sk12-try" for="ps12-in">In one sentence, using a line: how does she win?</label>'+
  '<textarea id="ps12-in" data-ps12-in rows="2" placeholder="She wins by…">'+esc(s.txt)+'</textarea>'+
  '<div class="sk12-row"><button type="button" class="btn" data-ps12="copy">Copy</button><button type="button" class="btn" data-ps12="again">Start again</button><span class="sk12-note">Optional. Nothing is saved or marked.</span></div>';
 return h+'</div></section>'}
/* ---------- Scene hinges ---------- */
function hg12St(id){const s=sk12S().hg;return s[id]||(s[id]={turn:null,shown:false,t:{s:"",e:"",q:""}})}
function hg12HTML(id){const d=HG12[id];if(!d)return"";const s=hg12St(id),sh=s.shown;
 const box=(k,lab,ph)=>'<label class="sk12-try" for="hg12-'+k+'">'+lab+'</label><textarea id="hg12-'+k+'" data-hg12-in="'+k+'" rows="2" placeholder="'+esc(ph)+'">'+esc(s.t[k])+'</textarea>';
 const sug=(t,q)=>sh?'<p class="sk12-sum"><span class="sk12-tag">Suggested</span>'+esc(t)+(q?' '+sk12Q(q):'')+'</p>':'';
 let h='<section class="sk12 hg12" data-sk12="hg12" data-sk12-id="'+esc(id)+'" aria-labelledby="hg12-h">'+sk12Head("hg12","⁂","Scene hinge","See the scene as a whole: how it starts, what turns it, how it ends and what it leaves open. Try first, then compare with a suggested account: one reading, not the only one.")+
  '<div class="sk12-hinge">'+
  '<div class="sk12-card"><p class="sk12-step">1 · How does it start?</p>'+box("s","In your words: the situation, the mood, who is there.","It starts with…")+sug(d.s[0],d.s[1])+'</div>'+
  '<div class="sk12-card"><p class="sk12-step">2 · What turns it?</p>';
 if(s.turn==null&&!sh)h+='<p class="sk12-try" id="hg12-tt">Try first: which line turns the scene?</p><ul class="sk12-opts" aria-labelledby="hg12-tt">'+d.t.map((x,i)=>'<li><button type="button" class="sk12-opt" data-hg12="turn" data-sk12-i="'+i+'">'+esc(x[0])+'</button></li>').join("")+'</ul>';
 else h+=(s.turn!=null?'<p class="sk12-fb'+(s.turn===d.b?' ok':'')+'">'+(s.turn===d.b?'That is the turn in the suggested account.':'The suggested account puts the turn elsewhere. Yours can be defended too, if the words support it.')+'</p>':'')+
  '<ul class="sk12-notes sk12-turns">'+d.t.map((x,i)=>'<li class="'+(i===d.b?'sk12-best':'')+'">'+sk12Q(x[0])+'<span class="sk12-k">'+(i===d.b?'Suggested turn':'')+(i===s.turn?(i===d.b?' · ':'')+'your choice':'')+'</span><span class="sk12-why">'+esc(x[1])+'</span></li>').join("")+'</ul>';
 h+='</div><div class="sk12-card"><p class="sk12-step">3 · How does it end?</p>'+box("e","Who is left, what has changed, the last words.","It ends with…")+sug(d.e[0],d.e[1])+'</div>'+
  '<div class="sk12-card"><p class="sk12-step">4 · What question does it leave?</p>'+box("q","What does the next scene need to answer?","We want to know…")+sug(d.q)+'</div></div>'+
  '<div class="sk12-row">'+(sh?'<button type="button" class="btn" data-hg12="copy">Copy my account</button><button type="button" class="btn" data-hg12="again">Start again</button>':'<button type="button" class="btn" data-hg12="show">Show a suggested account</button>')+
  '<span class="sk12-note">Optional. Nothing is saved or marked.</span></div></section>';
 return h}
/* ---------- mount and events ---------- */
function sk12Block(id){return(id==="1.3"?pl12HTML():"")+(id==="1.7"?ps12HTML():"")+(HG12[id]?hg12HTML(id):"")}
const sk12Wrap=id=>id==="1.3"?tk12Wrap("sk-pl",'What the paraphrase loses','Find what this one smuggles in, then fix it.',pl12HTML()):id==="1.7"?tk12Wrap("sk-ps",'Persuasion in 1.7','How does Lady Macbeth change his mind?',ps12HTML()):HG12[id]?tk12Wrap("sk-hg-"+id,'Scene hinge','See the scene as a whole.',hg12HTML(id)):"";
function sk12Mount(){if(typeof S==="undefined"||S.view!=="read")return;const id=PLAY[R.si]&&PLAY[R.si].id;if(!id)return;
 const pg=document.querySelector("#read-body .rd-page");if(!pg)return;pg.querySelectorAll(":scope > .tk12[data-tk12^=sk-]").forEach(e=>e.remove());
 const h=sk12Wrap(id);if(!h)return;const at=pg.querySelector(":scope > .ns12")||pg.querySelector(":scope > .rd-turn");
 if(at)at.insertAdjacentHTML("beforebegin",h);else pg.insertAdjacentHTML("beforeend",h)}
{const _sk=renderRead;renderRead=function(){const v=_sk.apply(this,arguments);sk12Mount();return v}}
function sk12Redo(box,focusSel){const k=box.dataset.sk12,id=PLAY[R.si]&&PLAY[R.si].id;
 box.outerHTML=k==="pl12"?pl12HTML():k==="ps12"?ps12HTML():hg12HTML(box.dataset.sk12Id||id);
 const nb=document.querySelector('.sk12[data-sk12="'+k+'"]'),f=nb&&(focusSel.split("|").map(q=>nb.querySelector(q)).find(Boolean)||nb.querySelector("h4"));
 if(f){if(!/^(BUTTON|TEXTAREA)$/.test(f.tagName))f.setAttribute("tabindex","-1");try{f.focus({preventScroll:true})}catch(e){}}}
document.addEventListener("input",ev=>{const t=ev.target;if(!(t instanceof Element))return;const s=sk12S();
 if(t.hasAttribute("data-pl12-in"))s.pl.txt=t.value;else if(t.hasAttribute("data-ps12-in"))s.ps.txt=t.value;
 else if(t.hasAttribute("data-hg12-in")){const b=t.closest(".hg12");if(b)hg12St(b.dataset.sk12Id).t[t.getAttribute("data-hg12-in")]=t.value}});
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-pl12],[data-ps12],[data-hg12]");if(!b)return;const box=b.closest(".sk12");if(!box)return;
 const S2=sk12S(),i=+b.dataset.sk12I;
 if(b.hasAttribute("data-pl12")){const s=S2.pl,d=PL12[s.i],k=b.dataset.pl12;
  if(k==="word"){const j=s.sel.indexOf(i);if(j>=0)s.sel.splice(j,1);else s.sel.push(i);
   if(s.sel.length<2)sk12Redo(box,'[data-pl12="word"][data-sk12-i="'+i+'"]');else b.setAttribute("aria-pressed",String(j<0));return}
  if(k==="check"||k==="show"){s.checked=true;if(k==="show")s.sel=[];sk12Redo(box,k==="check"?".sk12-fb":".sk12-over");
   announce("It smuggles in: "+cl12Toks(d.f).filter(t=>t[1]).map(t=>t[0]).join("; ")+". Now fix it.");return}
  if(k==="careful"){s.shown=true;sk12Redo(box,"#pl12-c");announce("A careful version: "+d.c);return}
  if(k==="next"){const by=s.by||{};by[s.i]={sel:s.sel,checked:s.checked,shown:s.shown,txt:s.txt};const n=(s.i+1)%PL12.length;
   S2.pl=Object.assign({i:n,sel:[],checked:false,shown:false,txt:""},by[n]||{},{by});sk12Redo(box,".sk12-w");announce("Another passage.");return}
  if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}return}
 if(b.hasAttribute("data-ps12")){const s=S2.ps,k=b.dataset.ps12,M=PS12.m;
  if(k==="move"||k==="moveshow"){const n=s.mv.length;if(n>=M.length)return;s.mv.push(k==="move"?i:-1);sk12Redo(box,s.mv.length<M.length?".sk12-opt":".sk12-moveslist|.sk12-fb");
   announce((k==="move"?(i===n?"Yes: ":"Not quite: ")+"":"")+"Move "+(n+1)+": "+M[n][1]+". "+M[n][2]);return}
  if(k==="moveall"){while(s.mv.length<M.length)s.mv.push(-1);sk12Redo(box,".sk12-moveslist");announce("Every move shown, in order.");return}
  if(k==="turn"||k==="turnshow"){s.turn=k==="turn"?i:-1;sk12Redo(box,".sk12-turns");announce("In one reading the turn is: "+PS12.t[PS12.b][0]);return}
  if(k==="un"){const x=PS12.u[i];if(!x)return;s.un[i]=b.dataset.sk12V;sk12Redo(box,'[data-ps12="un"]|.sk12-sum');
   announce(((s.un[i]==="y")===!!x[1]?"Yes: ":"Not quite: ")+(x[1]?"she answers it. ":"she never answers it. ")+x[2]);return}
  if(k==="unshow"){s.unShown=true;sk12Redo(box,".sk12-sum");announce(PS12.w);return}
  if(k==="again"){S2.ps={mv:[],turn:null,un:{},unShown:false,txt:""};sk12Redo(box,".sk12-opt");announce("Started again.");return}
  if(k==="copy"){const ta=box.querySelector("textarea"),v=(ta?ta.value:s.txt).trim();if(!v){if(ta)ta.focus();return}copyText(v,b)}return}
 const id=box.dataset.sk12Id,d=HG12[id];if(!d)return;const s=hg12St(id),k=b.dataset.hg12;
 if(k==="turn"){s.turn=i;sk12Redo(box,".sk12-turns");announce("Suggested turn: "+d.t[d.b][0]+". "+d.t[d.b][1]);return}
 if(k==="show"){s.shown=true;sk12Redo(box,".sk12-sum");announce("Suggested account shown under each of your answers.");return}
 if(k==="again"){sk12S().hg[id]=null;sk12Redo(box,"textarea");announce("Started again.");return}
 if(k==="copy"){const L=[["Start",s.t.s],["Turn",s.turn!=null?"‘"+d.t[s.turn][0]+"’":""],["End",s.t.e],["Question",s.t.q]].filter(x=>x[1].trim());
  if(!L.length){const ta=box.querySelector("textarea");if(ta)ta.focus();return}copyText("Scene "+id+"\n"+L.map(x=>x[0]+": "+x[1].trim()).join("\n"),b)}});
