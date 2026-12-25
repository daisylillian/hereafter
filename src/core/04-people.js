/* ================= PEOPLE ================= */
const PEOPLE={
 macbeth:{glyph:"swords",sentence:"A celebrated soldier who murders his king to make a prophecy come true, and is destroyed by the guilt, fear and tyranny that follow.",
  purpose:"Shakespeare uses Macbeth to explore what unchecked ambition does to a conscience: how a man who knows exactly why murder is wrong can choose it anyway, and what that choice costs him.",
  traits:[["Brave, and violent","brave Macbeth (well he deserves that name)",2,"His courage is real, but it is the courage of a killer. The skill that makes him a hero makes him dangerous."],
   ["Ambitious, and knows it","Vaulting ambition, which o’er-leaps itself",7,"He names his motive and predicts its failure. That self-knowledge makes him responsible."],
   ["Imaginative and guilt-ridden","O, full of scorpions is my mind, dear wife",14,"His vivid imagination shows him the horror of his deeds, before and after he commits them."],
   ["Increasingly ruthless","The very firstlings of my heart shall be / The firstlings of my hand",18,"Thought and action become one. The hesitation that defined him in Act 1 disappears."]],
  foils:[["banquo","Hears a similar prophecy and resists it."],["macduff","A warrior whose manhood includes feeling."],["duncan","A king who rules by trust, not fear."]],
  readings:[["A victim of forces beyond him","The witches, his wife and fate all push him. Even the dagger ‘marshall’st me the way that I was going’."],["The author of his own fall","He hears predictions, not orders, and argues himself out of murder in 1.7 before choosing it. The witches never tell him to kill."]],
  ladder:["Macbeth changes from a brave soldier into a cruel tyrant because of his ambition.",
   "Shakespeare presents Macbeth as a man whose ambition gradually overwhelms his conscience: although he recognises in 1.7 that his only motive is ‘vaulting ambition’, he chooses to murder Duncan, and by 4.1 he kills without hesitation.",
   "Macbeth’s tragedy lies less in his ambition than in his self-knowledge: Shakespeare gives him the clearest moral vision in the play, so that each murder is committed with open eyes, and his final ‘Signifying nothing’ reads as the logical end of a man who has destroyed the meaning he once understood."],
  avoid:["Don’t write that the witches ‘make’ Macbeth kill Duncan. They predict; he chooses.","Don’t treat him as simply evil. The play keeps his conscience alive to the end, which is what makes him tragic."],
  question:"Starting with the extract, explore how Shakespeare presents Macbeth as a character who changes."},
 lady:{glyph:"hands",sentence:"Macbeth’s wife, who drives the plan to murder Duncan, is shut out of her husband’s later crimes, and is destroyed by the guilt she tried to suppress.",
  purpose:"Shakespeare uses Lady Macbeth to explore expectations of women and the cost of suppressing conscience: she tries to make herself cruel by force of will, and the play shows that nature cannot simply be commanded.",
  traits:[["Determined and persuasive","When you durst do it, then you were a man",7,"She wins by attacking his identity rather than answering his reasons."],
   ["Rejects what is expected of her","Come you spirits / That tend on mortal thoughts, unsex me here",5,"She asks to be stripped of the pity her society linked with women."],
   ["Controlled, and controlling","A little water clears us of this deed",10,"In the crisis she is calm and practical. Her control is real, but it takes effort."],
   ["Isolated and broken","Out, damned spot: out, I say",20,"Guilt she pushed down returns in her sleep, and she speaks in broken prose, not the commanding verse of Act 1."]],
  foils:[["macbeth","Their positions reverse: he hardens as she breaks."],["macduff","He insists a man must ‘feel’; she asked to feel nothing."],["ladymacduff","A wife and mother the play pities, seen only in 4.2."]],
  readings:[["The ‘fiend-like queen’","Malcolm’s verdict: she chose evil, invited spirits in and drove her husband to murder."],["A woman forcing herself against her nature","She needs spirits to make her cruel, cannot kill a man who ‘resembled / My father’, and is destroyed by conscience. Her cruelty was a performance she could not keep up."]],
  ladder:["Lady Macbeth is powerful at the start but becomes weak and guilty by the end.",
   "Shakespeare presents Lady Macbeth’s strength as something she has to force: she calls on spirits to ‘unsex’ her, which suggests that ruthlessness is not natural to her, and this is confirmed when guilt overwhelms her in 5.1.",
   "Lady Macbeth’s collapse is prepared in her first soliloquy: a woman who must beg spirits to ‘Stop up th’access and passage to remorse’ has already admitted that remorse exists, so Shakespeare presents the sleepwalking less as a sudden change than as the return of everything she tried to wall away."],
  avoid:["Don’t say she disappears for no reason. Macbeth shuts her out (3.2), and her absence from Act 4 is part of the story.","Avoid a bolt-on ‘a Jacobean audience would think she is evil’. Explain how the play tests what was expected of women."],
  question:"Starting with the extract, explore how Shakespeare presents Lady Macbeth as a powerful woman."},
 banquo:{glyph:"chair",sentence:"Macbeth’s fellow general, who receives a prophecy of his own but refuses to act on it, and is murdered because his descendants threaten Macbeth’s crown.",
  purpose:"Shakespeare uses Banquo as a foil: he shows that the witches’ temptation can be resisted, which makes Macbeth’s choice more clearly his own.",
  traits:[["Suspicious of the supernatural","What, can the devil speak true?",3,"He sees the witches as agents of evil from the start."],
   ["Tempted, but restrained","Merciful powers, / Restrain in me the cursèd thoughts",8,"He dreams of the witches too, but prays rather than acts."],
   ["Silent, perhaps compromised","I fear / Thou played’st most foully for’t",13,"He suspects Macbeth yet says nothing. Is he protecting his own prophecy?"],
   ["A protective father","Fly, good Fleance, fly, fly, fly",15,"His last thought is for his son, and so for his line."]],
  foils:[["macbeth","The same temptation, a different choice."]],
  readings:[["The play’s moral centre","He resists temptation, prays for restraint and dies protecting his son."],["Not so innocent","He suspects Macbeth after the murder and keeps quiet, perhaps hoping the prophecy for his own children will come true."]],
  ladder:["Banquo is a good character who does not trust the witches.",
   "Shakespeare uses Banquo as a foil to Macbeth: both hear the witches’ prophecies, but Banquo warns that ‘instruments of darkness tell us truths’ in order to deceive, which highlights Macbeth’s choice to act.",
   "Banquo’s silence in 3.1 complicates his role as a foil: writing under a king who claimed descent from him, Shakespeare makes him resist temptation, yet lets him keep his suspicions to himself, so that even the play’s most virtuous thane seems touched by the prophecy’s appeal."],
  avoid:["Don’t forget the context: James I believed he was descended from Banquo.","Don’t ignore his silence in 3.1. It is the most interesting thing about him."],
  question:"Starting with the extract, explore how Shakespeare presents Banquo as a contrast to Macbeth."},
 witches:{glyph:"witches",sentence:"The weïrd sisters, who greet Macbeth with prophecies that are true but misleading, and whose power over events the play never fully defines.",
  purpose:"Shakespeare uses the witches to explore fate, free will and equivocation: they show how words can tell the truth and still destroy.",
  traits:[["Paradoxical","Fair is foul, and foul is fair",1,"They make uncertainty the rule before any human appears."],
   ["They tempt; they do not force","All hail Macbeth, that shalt be king hereafter",3,"They never tell Macbeth to kill Duncan. Only later does an apparition urge him to be ‘bloody’ (4.1)."],
   ["Equivocal: true, but misleading","none of woman born / Shall harm Macbeth",17,"Their promises are true, and built to mislead."],
   ["Sinister and unnatural","By the pricking of my thumbs, / Something wicked this way comes",17,"They sense Macbeth coming, and call him ‘wicked’."]],
  foils:[["banquo","He calls them ‘instruments of darkness’; Macbeth trusts them."]],
  readings:[["Agents of fate","They see the future and set the tragedy in motion. Macbeth is their target."],["Mirrors of desire","They only say what Macbeth already wants. The ‘horrid image’ of murder is his own."]],
  ladder:["The witches are evil and they trick Macbeth with their prophecies.",
   "Shakespeare presents the witches as tempters rather than controllers: they predict that Macbeth will be ‘king hereafter’ but never tell him to kill, which leaves the responsibility with him.",
   "The witches’ power lies in language rather than action: Shakespeare makes equivocation their method, so that each prophecy is true and still ruinous, and the question of how much they cause becomes inseparable from how Macbeth chooses to hear them."],
  avoid:["Don’t write that the witches control Macbeth. The text never shows it.","Don’t bolt on ‘people believed in witches’. Explain why that makes their ambiguity frightening."],
  question:"Starting with the extract, explore how Shakespeare presents the witches as a powerful influence."},
 duncan:{glyph:"crown",sentence:"The King of Scotland, generous and trusting, who rewards Macbeth and is murdered by him while a guest in his castle.",
  purpose:"Shakespeare uses Duncan to show what rightful, virtuous kingship looks like, so that Macbeth’s rule can be measured against it.",
  traits:[["Generous","O valiant cousin, worthy gentleman",2,"He rewards loyalty openly and warmly."],
   ["Trusting, perhaps too trusting","There’s no art / To find the mind’s construction in the face",4,"He admits he misjudged one traitor, then trusts another."],
   ["Virtuous","hath borne his faculties so meek",7,"Even his murderer calls him a good king."],
   ["Sacred","Duncan’s horses… / Turned wild in nature",12,"After his death, others report nature itself thrown into disorder."]],
  foils:[["macbeth","Rule by trust against rule by fear."],["malcolm","His son learns the lesson he never did: test before you trust."]],
  readings:[["The ideal king","Gentle, grateful and ‘clear in his great office’: the order Macbeth destroys."],["A poor judge of character","He trusted the first Thane of Cawdor and trusts the second. Is his kindness a failure of judgement?"]],
  ladder:["Duncan is a kind king who trusts Macbeth.",
   "Shakespeare presents Duncan as a virtuous king whose trust makes him vulnerable: his remark that there is ‘no art / To find the mind’s construction in the face’ is ironic, because Macbeth enters immediately afterwards.",
   "Duncan is the play’s measure of rightful kingship: Shakespeare lets even his murderer testify that he has ‘borne his faculties so meek’, so that his death reads less as the removal of a rival than as a violation of the natural order that the rest of the play must repair."],
  avoid:["Don’t forget that he matters long after he dies: his death is what the ending repairs.","Don’t call him simply foolish without evidence. The play praises him."],
  question:"Starting with the extract, explore how Shakespeare presents ideas about good kingship."},
 macduff:{glyph:"nest",sentence:"The Thane of Fife, who discovers Duncan’s body, refuses to support Macbeth, loses his family to Macbeth’s tyranny, and kills him in the final battle.",
  purpose:"Shakespeare uses Macduff to offer an alternative to the Macbeths’ idea of manhood, and to embody the justice that finally defeats tyranny.",
  traits:[["Honest","O horror, horror, horror",11,"His shock is raw and unrehearsed, unlike Macbeth’s performance of grief."],
   ["Independent","Lest our old robes sit easier than our new",12,"He refuses to go to the coronation."],
   ["Feeling","But I must also feel it as a man",19,"Grief and courage belong together."],
   ["The avenger","Macduff was from his mother’s womb / Untimely ripped",23,"He is the prophecy’s hidden exception, and the agent of justice."]],
  foils:[["macbeth","Both warriors: one kills for himself, one for Scotland."],["lady","She asked to feel nothing; he insists a man must feel."]],
  readings:[["The hero of the ending","Loyal, honest and brave, he restores order to Scotland."],["A flawed patriot","He leaves his family unprotected. ‘He loves us not’, says his wife. Is loyalty to Scotland a failure as a father?"]],
  ladder:["Macduff is brave and loyal, and he gets revenge on Macbeth for killing his family.",
   "Shakespeare presents Macduff as an alternative model of manhood: told to ‘Dispute it like a man’, he replies that he must ‘also feel it as a man’, which challenges Lady Macbeth’s claim that manhood means daring to kill.",
   "Macduff is shaped as Macbeth’s counterpart rather than simply his opponent: both are warriors, but Shakespeare gives Macduff the grief that Macbeth has lost, so that the man not ‘of woman born’ in the usual sense becomes the play’s most fully human figure."],
  avoid:["Don’t ignore why he left his family. His wife’s complaint is part of the play’s argument.","Remember he is the exception to the prophecy: link 4.1 with 5.8."],
  question:"Starting with the extract, explore how Shakespeare presents Macduff as a hero."},
 malcolm:{glyph:"sunrise",sentence:"Duncan’s elder son and heir, who flees after the murder, tests Macduff’s loyalty in England, leads the army that defeats Macbeth, and is hailed as king at the end.",
  purpose:"Shakespeare uses Malcolm to show kingship being learned and restored: he names the ‘king-becoming graces’, such as justice and mercy, that Macbeth’s rule lacks (he has courage, but not these moral virtues).",
  traits:[["Cautious","I’ll to England",11,"He flees rather than trust anyone at court. It looks guilty, but it keeps him alive."],
   ["Shrewd","Unspeak mine own detraction",19,"He pretends to be wicked to test Macduff, learning what his father never did."],
   ["A defender of good kingship","the king-becoming graces",19,"He lists justice, mercy and patience as what a king needs."],
   ["A restorer of order","by the grace of grace, / We will perform in measure, time and place",24,"His rhyming couplets close the play with measured, godly rule."]],
  foils:[["macbeth","Macbeth seizes the crown; Malcolm is given it."],["duncan","He learns to test before he trusts."]],
  readings:[["The ideal ruler","Wise, cautious and godly, he heals Scotland."],["A cold politician","His test of Macduff is manipulative, and his verdict, ‘dead butcher, and his fiend-like queen’, flattens everything the audience has seen."]],
  ladder:["Malcolm is the rightful king, and he becomes king at the end.",
   "Shakespeare presents Malcolm as a king who has learned from his father’s mistakes: by testing Macduff in 4.3, he shows the caution Duncan lacked when he trusted Macbeth.",
   "Malcolm restores order, but Shakespeare does not make that restoration simple: his final judgement of ‘this dead butcher, and his fiend-like queen’ is the language of a new regime, and it asks the audience to weigh the official verdict against the inner lives the play has shown."],
  avoid:["Don’t skip 4.3. It is long, but it is where the play defines a good king.","Don’t assume the ending is entirely happy. Order is restored by violence."],
  question:"Starting with the extract, explore how Shakespeare presents Malcolm as a good king."}
};
/* nodes: [x, y, name, where the name sits ("up", "down", or below to one "side" or "left")]; map-ph places them for a narrow screen */
const MAP={nodes:{witches:[120,118,"The Witches","up"],lady:[478,104,"Lady Macbeth","up"],duncan:[850,118,"Duncan","up"],banquo:[120,350,"Banquo","side"],macbeth:[490,346,"Macbeth","left"],malcolm:[776,366,"Malcolm","down"],fleance:[120,590,"Fleance","down"],ladymacduff:[322,590,"Lady Macduff","down"],macduff:[652,590,"Macduff","down"],donalbain:[900,590,"Donalbain","down"]},
 ph:{witches:[84,104],lady:[290,104],duncan:[508,104],banquo:[76,338],macbeth:[272,338],malcolm:[452,356],fleance:[76,620],ladymacduff:[222,566],macduff:[378,620],donalbain:[524,566]},
 art:{fleance:"fleeing",ladymacduff:"wren",donalbain:"smile"},
 edges:[["macbeth","lady","family","Married: partners, then strangers"],["macbeth","duncan","violence","Murders his king and cousin (2.2)"],["macbeth","banquo","violence","Has his friend murdered (3.3)"],["witches","macbeth","tempt","Tempt him with prophecies (1.3, 4.1)"],["witches","banquo","tempt","Promise his sons will be kings (1.3)"],["macbeth","ladymacduff","violence","Has her and her son murdered (4.2)"],["macduff","macbeth","violence","Kills the tyrant (5.8)"],["macbeth","malcolm","rival","Takes the crown that should be his"],["lady","duncan","violence","Plans his murder; he looks like her father"],["duncan","malcolm","family","Father and heir"],["duncan","donalbain","family","Father and younger son"],["banquo","fleance","family","Father and son"],["macduff","ladymacduff","family","Husband and wife"],["macduff","malcolm","ally","Allies, after Malcolm tests him (4.3)"]]};
const EDGE_KEY=[["family","Family"],["violence","Violence"],["tempt","Temptation"],["ally","Alliance"],["rival","Rivalry"]];
function nm(id){return (MAP.nodes[id]||[0,0,(CH[id]||{n:id}).n])[2]}
function presentIn(id,e){return e.chars.includes(id)||(id==="banquo"&&e.chars.includes("ghost"))||(id==="witches"&&e.chars.includes("apparitions"))}
/* First reading: a link whose label cites a scene beyond the reach is left out */
const mapEdges=()=>frOn()?MAP.edges.filter(e=>frCited(e[3])<=frAt()):MAP.edges;
const mapPh=matchMedia("(max-width:640px)");
/* a small dagger on each violent link, pointing at the person harmed */
const MAPDAG='<path d="M19 0 L-3 -5.6 L-3 5.6Z"/><path d="M-7 -11h4v22h-4z"/><path d="M-19 -2.8h12.5v5.6h-12.5z"/>';
function mapSVG(){
 const ph=mapPh.matches,R=ph?47:52,W=ph?600:1000,H=ph?722:690,at=id=>ph?MAP.ph[id]:MAP.nodes[id];
 const sel=S.mapSel,rel=e=>e[0]===sel||e[1]===sel,linked=new Set([sel]);mapEdges().forEach(e=>{if(rel(e)){linked.add(e[0]);linked.add(e[1])}});
 let s='<svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Relationship map. Choose a character to see their relationships.">';
 mapEdges().slice().sort((a,b)=>rel(a)-rel(b)).forEach(e=>{const a=at(e[0]),b=at(e[1]),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),k=(R+25)/L;
  s+='<g class="mel'+(rel(e)?" on":" off")+'"><line class="me '+e[2]+'" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>'+(e[2]==="violence"?'<g class="medag" transform="translate('+(b[0]-dx*k).toFixed(1)+' '+(b[1]-dy*k).toFixed(1)+') rotate('+(Math.atan2(dy,dx)*180/Math.PI).toFixed(1)+')"><rect x="-23" y="-9" width="42" height="18"/>'+MAPDAG+'</g>':"")+'</g>'});
 Object.entries(MAP.nodes).forEach(([id,n])=>{const [x,y]=at(id),label=n[2],page=!!PEOPLE[id],k=R*1.24/100,off=R*.62,pos=n[3];
  s+='<g class="mn'+(id===sel?" sel":"")+(linked.has(id)?"":" off")+'" data-mapsel="'+id+'" role="button" tabindex="0" aria-label="'+esc(label)+(page?": show relationships and character page":": show relationships")+'"><circle cx="'+x+'" cy="'+y+'" r="'+R+'"/><g class="glyph mapglyph" transform="translate('+(x-off)+' '+(y-off)+') scale('+k+')"><g filter="url(#rough)">'+GL[page?PEOPLE[id].glyph:MAP.art[id]]()+'</g></g>'+
   (pos==="side"&&!ph?'<text x="'+(x+R*.62)+'" y="'+(y+R+16)+'">':pos==="left"?'<text x="'+(x-(ph?30:58))+'" y="'+(y+R+(ph?20:14))+'" text-anchor="end">':'<text x="'+x+'" y="'+(pos==="up"?y-R-15:y+R+29)+'" text-anchor="middle">')+esc(label)+'</text></g>'});
 return s+'</svg>';
}
mapPh.addEventListener("change",()=>{const m=document.querySelector("#people-body .map-box");if(m)m.innerHTML=mapSVG()});
function relPanelHTML(){const sel=S.mapSel,id=S.person,rels=mapEdges().filter(e=>e[0]===sel||e[1]===sel),later=frOn()&&MAP.edges.some(e=>(e[0]===sel||e[1]===sel)&&frCited(e[3])>frAt());
 return '<div class="rel-panel"><p class="lab">Relationships</p><h3>'+esc(nm(sel))+'</h3><ul class="rel-list">'+rels.map(e=>{const o=e[0]===sel?e[1]:e[0];return '<li><i class="sw '+e[2]+'"></i><div><b>'+esc(nm(o))+'</b><span>'+esc(e[3])+'</span></div></li>'}).join("")+'</ul>'+(later?'<p class="rel-note">Some links come later in the play.</p>':"")+'<div class="edge-key">'+EDGE_KEY.map(k=>'<span><i class="sw '+k[0]+'"></i>'+k[1]+'</span>').join("")+'<span class="ek-d"><svg viewBox="-20 -12 40 24" aria-hidden="true">'+MAPDAG+'</svg>points at the victim</span></div>'+(PEOPLE[sel]?"":'<p class="rel-note">'+esc(nm(sel))+' does not have a full page. The page below still shows '+esc(nm(id))+'.</p>')+'</div>'}
/* a person's page in four parts, one shown at a time (25 Dec 2026); S.ptab stays put when another person is chosen, so that two people can be compared */
const PPT=["Who they are","Their journey","Write about them","Their lines"];
function PPTABS(n){if(!n&&S.ptab===3)S.ptab=0;return '<div class="pp-tabs" role="group" aria-label="Parts of this page">'+PPT.map((t,i)=>i===3&&!n?"":'<button type="button" data-pptab="'+i+'" aria-pressed="'+((S.ptab||0)===i)+'">'+t+'</button>').join("")+'</div>'}
function ppPanel(i,h){return '<div class="pp-pan" data-pppan="'+i+'"'+((S.ptab||0)===i?"":" hidden")+'>'+h+'</div>'}
document.addEventListener("click",ev=>{const b=ev.target instanceof Element&&ev.target.closest("[data-pptab]");if(!b)return;S.ptab=+b.dataset.pptab;const pg=b.closest(".person-page");
 pg.querySelectorAll("[data-pptab]").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.pptab===S.ptab));pg.querySelectorAll("[data-pppan]").forEach(x=>{x.hidden=+x.dataset.pppan!==S.ptab})});
function personPageHTML(){const id=S.person,P0=PEOPLE[id],T=TR.character.find(c=>c.id===id);
 const quotes=QB.filter(x=>speakerName(x.q.s)===nm(id));
 const pres=ACTS.map(a=>'<div class="pres-act"><span class="ra">'+a.r+'</span>'+EV.filter(e=>e.act===a.n).map(e=>{const on=presentIn(id,e);return '<button type="button" class="cell'+(on?" on":"")+'" data-openev="'+e.id+'" title="'+esc(e.sc+" "+e.title)+(on?" (on stage)":"")+'" aria-label="'+esc(e.sc+" "+e.title+(on?", on stage":", not on stage"))+'">'+scLab(EV.indexOf(e)).split(".")[1]+'</button>'}).join("")+'</div>').join("");
 const count=EV.filter(e=>presentIn(id,e)).length;
 const inner=
  '<header class="pp-head">'+G(P0.glyph)+'<div><p class="lab">'+esc(T.role)+'</p><h2 class="pp-name" id="pp-name">'+esc(T.name)+'</h2><p class="pp-epi">'+esc(T.thesis)+'</p><p class="pp-sent">'+esc(P0.sentence)+'</p></div></header>'+
  PPTABS(quotes.length)+
  ppPanel(0,'<div class="pp-two"><div>'+'<section class="pp-sec"><p class="lab">What Shakespeare uses '+(id==="witches"?"them":"this character")+' for <span class="ao">AO2</span></p><p class="purpose">'+esc(P0.purpose)+'</p></section>'+'<section class="pp-sec"><p class="lab">Four key traits, with evidence</p><div class="traits">'+P0.traits.map(t=>'<div class="trait"><h4>'+esc(t[0])+'</h4><button type="button" class="tq" data-openev="'+t[2]+'">‘'+verse(t[1])+'’ <span class="mono">'+byId(t[2]).sc+'</span></button><p>'+esc(t[3])+'</p></div>').join("")+'</div></section>'+'</div><div>'+'<section class="pp-sec"><p class="lab">Foils and contrasts</p><ul class="foils">'+P0.foils.map(f=>'<li>'+(PEOPLE[f[0]]?'<button type="button" data-mapsel="'+f[0]+'">'+esc(nm(f[0]))+' →</button>':'<b>'+esc(nm(f[0]))+'</b>')+'<span>'+esc(f[1])+'</span></li>').join("")+'</ul></section>'+'</div></div>')+
  ppPanel(1,'<section class="pp-sec"><div class="pres-head"><p class="lab">On stage</p><span class="mono">In '+count+' of '+EV.length+' timeline moments · tap one to open it</span></div><div class="presence">'+pres+'</div></section>'+'<section class="pp-sec"><p class="lab">Their journey</p><ol class="journey-list">'+T.steps.map(s=>'<li><button type="button" data-openev="'+s.e+'"><span class="mono">'+(s.r||byId(s.e).sc)+'</span><q>'+esc(s.q.split(" / ")[0])+'</q><span class="jn">'+esc(s.n)+'</span></button></li>').join("")+'</ol><button type="button" class="btn" data-trace="character:'+id+'" data-goview="trace">Light up the thread →</button></section>')+
  ppPanel(2,'<div class="pp-two"><div>'+'<section class="pp-sec"><p class="lab">Two ways to read '+(id==="witches"?"them":esc(T.name))+' <span class="ao">AO1</span></p><div class="readings">'+P0.readings.map((r,k)=>'<div class="reading"><span class="mono">Reading '+(k?"B":"A")+'</span><h4>'+esc(r[0])+'</h4><p>'+esc(r[1])+'</p></div>').join("")+'</div><p class="argue"><span class="mono">Argue it</span> Which reading does the text support more? Find one moment for each, then decide.</p></section>'+'<section class="pp-sec"><p class="lab">From clear to critical: one idea, three levels</p><ol class="ladder">'+P0.ladder.map((l,k)=>'<li class="lv'+(k+4)+'"><span class="mono">Level '+(k+4)+' · '+["clear","thoughtful and developed","critical and exploratory"][k]+'</span><p>'+esc(l)+'</p></li>').join("")+'</ol><p class="ladder-note">What changes up the levels is not more quotations or longer words, but a sharper argument: from what happens, to how Shakespeare builds it, to why it matters. AQA gives levels to a whole answer, not to one sentence: these show the kind of thinking each level describes.</p></section>'+'</div><div>'+'<section class="pp-sec try"><p class="lab">Try this question</p><p class="tryq">'+esc(P0.question)+'</p><button type="button" class="btn red" data-plan-person="'+id+'">Plan it →</button></section>'+'<section class="pp-sec"><p class="lab">Avoid</p><ul class="avoid">'+P0.avoid.map(a=>'<li>'+esc(a)+'</li>').join("")+'</ul></section>'+'</div></div>')+
  ppPanel(3,(quotes.length?'<section class="pp-sec"><p class="lab">In their own words</p><div class="pp-quotes">'+quotes.map(x=>'<div class="ppq"><blockquote>‘'+verse(x.q.t)+'’</blockquote><p class="who3">'+esc(x.q.s)+' · '+byId(x.e).sc+'</p><div class="acts">'+(EXPLODE[x.key]?'<button type="button" class="small-btn red" data-explode="'+x.key+'">Explode</button>':"")+'<button type="button" class="small-btn" data-openev="'+x.e+'">Open the moment</button></div></div>').join("")+'</div></section>':""));
 return '<article class="person-page" aria-labelledby="pp-name">'+(frMore()?frCover(inner,nm(id)+"’s page follows them through the whole play.","person:"+id):inner)+'</article>'}
function renderPeople(){const id=S.person;
 $("#people-body").innerHTML=
 '<div class="arc-top"><div><p class="lab">Dramatis personae</p><h2>The characters, and how they are linked.</h2><p>Choose anyone on the map to see their relationships. The seven main characters each have a full page below.</p></div><div class="person-picks">'+Object.keys(PEOPLE).map(p=>'<button type="button" class="pick" data-mapsel="'+p+'" aria-pressed="'+(p===id)+'">'+esc(nm(p))+'</button>').join("")+'</div></div>'+
 '<div class="ppl-top"><div class="map-box">'+mapSVG()+'</div>'+relPanelHTML()+'</div>'+personPageHTML();
}
/* a tap on the map or a name: redraw the map and the panel, and the page only when the person changes */
function updatePeople(prev){const mb=document.querySelector("#people-body .map-box"),rp=document.querySelector("#people-body .rel-panel"),pp=document.querySelector("#people-body .person-page");if(!mb||!rp||!pp){renderPeople();return}
 document.querySelectorAll("#people-body .person-picks [data-mapsel]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mapsel===S.person));
 mb.innerHTML=mapSVG();rp.outerHTML=relPanelHTML();if(prev!==S.person)pp.outerHTML=personPageHTML()}
GEN.whoami=function(){const ids=Object.keys(PEOPLE),id=ids[rnd(ids.length)],P0=PEOPLE[id],ans=nm(id);
 return {kind:"Who am I?",quote:'<ul class="clues">'+P0.traits.map(t=>'<li>'+esc(t[0])+'</li>').join("")+'</ul>',ask:"Which character is described by these four traits?",opts:shuffle([ans,...sample(ids.filter(x=>x!==id).map(nm),3)]),ans,fb:TR.character.find(c=>c.id===id).thesis,ev:P0.traits[0][2]}};

