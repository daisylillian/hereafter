const ECHOES=[
 {a:1,b:3,n:"The witches’ paradox becomes Macbeth’s first line, ‘So foul and fair a day I have not seen’. He speaks their language before he has met them."},
 {a:2,b:24,n:"The play opens with a traitor’s head fixed ‘upon our battlements’ and closes with Macbeth’s head carried in. Order is restored by the same kind of violence that began it."},
 {a:3,b:17,n:"In 1.3 the witches come to Macbeth; in 4.1 he goes to them. From temptation to dependence."},
 {a:3,b:22,n:"‘King hereafter’ becomes ‘She should have died hereafter’. The promised future now holds only death."},
 {a:3,b:21,n:"‘Borrowed robes’ in 1.3; ‘a giant’s robe / Upon a dwarfish thief’ in 5.2. The title never fitted."},
 {a:4,b:5,n:"Macbeth asks the stars to hide his desires; in the next scene his wife asks thick night to hide her knife. They share a language before they have even spoken."},
 {a:7,b:18,n:"In 1.7 Macbeth argues with himself for a whole soliloquy. By 4.1, ‘the very firstlings of my heart shall be / The firstlings of my hand’."},
 {a:7,b:16,n:"‘When you durst do it, then you were a man’ becomes ‘Are you a man?’ The same weapon, but it no longer works."},
 {a:10,b:20,n:"‘A little water clears us of this deed’ is answered, three acts later, by ‘What, will these hands ne’er be clean?’"},
 {a:9,b:20,n:"Macbeth hears that he has murdered sleep; it is his wife who walks in hers."},
 {a:14,b:20,n:"‘What’s done, is done’ (3.2) returns in her sleep as ‘What’s done, cannot be undone’ (5.1)."},
 {a:5,b:19,n:"Lady Macbeth asks to be ‘unsexed’ of pity; Macduff insists a man must ‘feel it as a man’."},
 {a:12,b:24,n:"Duncan’s murder throws nature out of order; Malcolm promises to restore things ‘in measure, time and place’."}
];

const EXPLODE={
 1:{q:"Fair is foul, and foul is fair",s:"The Witches · 1.1",L:{
  m:["What happens to ‘fair’ and ‘foul’ when they swap places?","Good and bad, beautiful and ugly, have become the same thing. The words cross over and reverse (a chiasmus)."],
  i:["What kind of world does it make you picture?","Fog, ‘filthy air’ and thunder: a world where you cannot see clearly or tell one thing from another."],
  f:["How does the chant make the audience feel?","Unsettled. The rhyme and heavy rhythm sound like a spell, confident and sinister, so we begin the play off balance."],
  a:["Why might Shakespeare open the play with this line?","He makes uncertainty the rule before any human appears: every appearance in the play may now be a lie."],
  l:["Where does this idea come back?","Macbeth’s first line echoes it (1.3); the serpent under the flower (1.5); equivocation (2.3, 4.1, 5.5)."]},
  w:"The witches’ chiasmus ‘Fair is foul, and foul is fair’ reverses its own terms, so the play begins in a world where good and evil cannot be told apart. Shakespeare places the paradox before any human speaks, which makes moral confusion the condition of the whole play: a condition Macbeth unknowingly enters when his first line, ‘So foul and fair a day’, repeats the witches’ words."},
 5:{q:"Come you spirits / That tend on mortal thoughts, unsex me here",s:"Lady Macbeth · 1.5",L:{
  m:["What two meanings can ‘mortal’ carry? What does ‘unsex’ ask for?","‘Mortal’ means both human and deadly: the spirits serve murderous human thoughts. ‘Unsex’ asks them to strip away everything she links with being a woman."],
  i:["What image of her body does the speech create?","Her body as a container to be emptied and refilled ‘from the crown to the toe, top-full / Of direst cruelty’. Even her milk is to become gall, a poison."],
  f:["Does she sound confident, or afraid of herself?","The commands sound fearless, but she needs help to become cruel: she fears that ‘compunctious visitings of nature’ might still stop her."],
  a:["What might Shakespeare be exploring?","How far ambition will go against nature, and a society’s fear of a woman who rejects the role expected of her."],
  l:["Where does this lead?","Her ‘thick’ blood and blocked remorse break open in 5.1. Macduff’s ‘feel it as a man’ (4.3) answers her idea of gender."]},
  w:"Lady Macbeth’s command ‘unsex me here’ asks the spirits to remove the pity she associates with womanhood, as though cruelty could be poured into her ‘from the crown to the toe’. Yet the very need to call on spirits suggests that ruthlessness is not natural to her, and that the ‘compunctious visitings of nature’ she fears are real, as the sleepwalking scene suggests."},
 6:{q:"look like the innocent flower, / But be the serpent under’t",s:"Lady Macbeth · 1.5",L:{
  m:["What is she telling Macbeth to do?","To look harmless and welcoming while hiding a deadly purpose. ‘Look like’ and ‘be’ split appearance from reality."],
  i:["What do the two images make you picture?","A pretty flower with a snake coiled beneath it: danger hidden by beauty."],
  f:["What tone does she use?","Calm and instructive, almost like a teacher. She has already planned everything; he is being coached."],
  a:["Why might Shakespeare choose a serpent?","It recalls the Devil tempting Eve in Eden, so the plan becomes a sin against God, not just a crime."],
  l:["Where else is appearance false?","‘There’s no art / To find the mind’s construction in the face’ (1.4); ‘False face must hide what the false heart doth know’ (1.7); Macbeth calls Banquo ‘the grown serpent’ (3.4)."]},
  w:"Lady Macbeth’s instruction to ‘look like the innocent flower, / But be the serpent under’t’ divides appearance from reality in a single balanced sentence. The serpent recalls the tempter in Eden, so that the welcome awaiting Duncan becomes not merely a deception but a fall. Shakespeare sharpens this with dramatic irony, as Duncan arrives praising the castle’s ‘pleasant seat’."},
 7:{q:"I have no spur / To prick the sides of my intent, but only / Vaulting ambition",s:"Macbeth · 1.7",L:{
  m:["What is Macbeth admitting?","He has no good reason to kill Duncan. His only motive is ambition, and he knows it is dangerous."],
  i:["Picture the horse and rider.","His intention is a horse he cannot urge on; ambition is a rider who leaps into the saddle so hard that he falls off the other side."],
  f:["How does he feel about his own ambition?","Uneasy and self-aware: he judges himself even as he admits what drives him."],
  a:["Why might Shakespeare let Macbeth see this so clearly?","The murder then becomes a choice made with open eyes, which deepens both the tragedy and his responsibility."],
  l:["What happens to this ambition?","It ‘o’er-leaps itself’: by 5.5 everything he gained signifies ‘nothing’. Lady Macbeth enters mid-sentence and becomes his spur."]},
  w:"Macbeth concedes that he has ‘no spur… but only / Vaulting ambition’, an image of a rider who leaps too eagerly into the saddle and ‘falls on th’other’. The metaphor shows that he understands ambition as self-defeating before he acts on it. Significantly, the sentence is never finished: Lady Macbeth enters and, in effect, becomes the spur he lacked."},
 8:{q:"Is this a dagger which I see before me, / The handle toward my hand?",s:"Macbeth · 2.1",L:{
  m:["Why ask a question?","He cannot trust his senses: is the dagger real, or ‘a dagger of the mind’?"],
  i:["What does the image offer him?","A weapon turned conveniently towards his hand, as if inviting him. Later its blade drips ‘gouts of blood’."],
  f:["What does Macbeth feel?","Fear and fascination together. The broken questions sound like a mind talking itself into, and out of, the act."],
  a:["What does the uncertainty do for the audience?","It puts us inside his head. We cannot decide whether the supernatural is leading him or he is leading himself."],
  l:["Where else do visions test him?","Banquo’s ghost (3.4); the apparitions (4.1). ‘Thou marshall’st me the way that I was going’: fate, or free will?"]},
  w:"Macbeth’s question, ‘Is this a dagger which I see before me’, stages his divided mind: the dagger’s handle turns ‘toward my hand’ as though inviting the murder, yet he cannot say whether it is real or ‘a dagger of the mind’. Shakespeare leaves the uncertainty unresolved, so that the audience, like Macbeth, cannot tell whether the supernatural is driving him or merely showing him where he was already going."},
 10:{q:"Will all great Neptune’s ocean wash this blood / Clean from my hand?",s:"Macbeth · 2.2",L:{
  m:["What answer does he expect?","No. The rhetorical question says the guilt is permanent; his hand would turn the sea red instead."],
  i:["How big is the image?","Vast: a god’s entire ocean against one bloody hand, and losing. Hyperbole that turns ‘the green, one red’."],
  f:["What is his state of mind?","Horror and despair. ‘Every noise appals’ him."],
  a:["Why the contrast with Lady Macbeth?","Her ‘little water’ makes his guilt look spiritual and hers practical, a contrast the play will later reverse."],
  l:["Where does blood return?","‘Blood will have blood’ (3.4); ‘Out, damned spot’ (5.1); ‘all the perfumes of Arabia’ (5.1)."]},
  w:"Macbeth’s rhetorical question pits ‘all great Neptune’s ocean’ against a single hand and expects the ocean to lose. Lady Macbeth’s reply, ‘A little water clears us of this deed’, shrinks the ocean to a basin; yet it is she who, in 5.1, cannot clean ‘this little hand’. Shakespeare builds the reversal into the imagery itself."},
 14:{q:"O, full of scorpions is my mind, dear wife",s:"Macbeth · 3.2",L:{
  m:["What does he say is in his mind?","His mind is crowded with scorpions: a metaphor for thoughts that sting and poison him."],
  i:["What do you picture?","Small, hidden, venomous creatures swarming inside a closed space that he cannot escape."],
  f:["What do you notice about ‘dear wife’?","Torment and dread, yet ‘dear wife’ is tender. Intimacy sits beside a secret: he will not tell her his plan for Banquo."],
  a:["What might Shakespeare be showing about kingship?","A king whom the crown has made less secure, not more: one murder breeds the fear that demands another."],
  l:["Where does this connect?","The snake ‘scorched’, not killed (3.2); sleep murdered (2.2); ‘black and deep desires’ (1.4); conscience as punishment."]},
  w:"Macbeth’s cry that his mind is ‘full of scorpions’ turns guilt into physical torment: the metaphor crowds his mind with small, hidden creatures whose sting he cannot escape. The tenderness of ‘dear wife’ makes the line more unsettling, because Macbeth is about to shut his wife out of his next murder. Shakespeare suggests that the crown has brought not security but a mind that poisons itself."},
 18:{q:"The very firstlings of my heart shall be / The firstlings of my hand",s:"Macbeth · 4.1",L:{
  m:["What are ‘firstlings’?","The first-born of animals, or the first of anything. He will act on his very first impulse, instantly."],
  i:["Heart and hand: what shape does the line make?","A straight line from feeling to action, with no gap for thought in between."],
  f:["What is the tone?","Cold decisiveness. There is no fear in it now, which is more frightening than his fear was."],
  a:["Why might Shakespeare place this here?","To measure how far Macbeth has fallen by removing the hesitation that once defined him."],
  l:["What should we compare it with?","1.7’s long debate with himself. ‘Firstlings’ is grimly apt when the next scene is the murder of children."]},
  w:"Macbeth’s resolve that ‘the very firstlings of my heart shall be / The firstlings of my hand’ closes the gap between thought and action that once saved Duncan for a whole soliloquy. The word ‘firstlings’, the first-born of a flock, becomes grimly literal in the next scene, when Macduff’s children are killed. Shakespeare measures Macbeth’s decline by the speed of his decisions."},
 20:{q:"Out, damned spot: out, I say.",s:"Lady Macbeth · 5.1",L:{
  m:["What spot? What does ‘damned’ add?","An imagined bloodstain on her hand. ‘Damned’ is both a curse and the word for a soul sent to hell."],
  i:["What do we see on stage?","A woman in a nightgown, her candle set down, rubbing her hands again and again at nothing."],
  f:["How does the scene position the audience?","Towards pity as well as horror: the commanding voice of 1.5 is now broken and repetitive."],
  a:["Why might Shakespeare use prose here?","The fall from verse into broken prose shows her mind coming apart. Guilt she pushed down returns in sleep."],
  l:["What does it echo?","‘A little water clears us of this deed’ (2.2). ‘Come thick night’ (1.5) becomes ‘she has light by her continually’."]},
  w:"Lady Macbeth’s broken command ‘Out, damned spot’ answers her own confidence in 2.2 that ‘a little water clears us of this deed’. The stain she tries to remove exists only in her mind, which is precisely why no water can reach it. By moving her from commanding verse into fragmented prose, Shakespeare lets the form of her speech enact the collapse that her words attempt to deny."},
 22:{q:"Tomorrow, and tomorrow, and tomorrow, / Creeps in this petty pace from day to day",s:"Macbeth · 5.5",L:{
  m:["What does he mean?","Time is an endless, pointless crawl towards death."],
  i:["What pictures follow?","Days creeping forward; then a ‘brief candle’, a ‘walking shadow’, an actor strutting on a stage."],
  f:["What is the tone?","Exhausted, numb and bleak. He has ‘almost forgot the taste of fears’."],
  a:["What might Shakespeare be showing?","That ambition achieved can feel like nothing: the tragedy is inside Macbeth before it is on the battlefield."],
  l:["What links outward?","‘Hereafter’ (1.3 and 5.5); ‘Out, out, brief candle’ joins the darkness and light motif; ‘poor player’ reminds us we are watching a play."]},
  w:"The threefold ‘Tomorrow, and tomorrow, and tomorrow’ drags at the ‘petty pace’ it describes, turning time into a weight rather than a promise. The word ‘hereafter’, which in 1.3 carried a crown, now carries only death. Shakespeare lets Macbeth reach the summit of his ambition and find it empty, so that his defeat is complete before Macduff arrives."}
};

const PROPH=[
 {g:"robe",who:"Second Witch",sc:"1.3",said:"All hail Macbeth, hail to thee, Thane of Cawdor.",heard:"Proof that the witches can see the future.",did:"Nothing. It comes true without him: Ross arrives with the news moments later.",hap:"True at once. It becomes the ‘earnest of success’ that makes him trust the rest.",ev:[3]},
 {g:"crownDotted",who:"Third Witch",sc:"1.3",said:"All hail Macbeth, that shalt be king hereafter.",heard:"A promise, and perhaps an invitation: ‘why do I yield to that suggestion?’",did:"Murders Duncan.",hap:"He becomes king. But was it fate or his own choice? He once thought ‘chance may crown me, / Without my stir.’",ev:[3,9,12]},
 {g:"kings",who:"Third Witch, to Banquo",sc:"1.3",said:"Thou shalt get kings, though thou be none.",heard:"His own crown is ‘fruitless’: Banquo’s children will inherit it.",did:"Hires murderers to kill Banquo and Fleance.",hap:"Fleance escapes. The procession of eight kings (4.1) confirms Banquo’s line.",ev:[13,15,17]},
 {g:"helmet",who:"First Apparition, an armed head",sc:"4.1",said:"Beware Macduff, / Beware the Thane of Fife.",heard:"‘Thou hast harped my fear aright.’",did:"Has Macduff’s wife and children slaughtered.",hap:"Macduff’s grief becomes revenge. He kills Macbeth.",ev:[17,18,23]},
 {g:"child",who:"Second Apparition, a bloody child",sc:"4.1",said:"none of woman born / Shall harm Macbeth.",heard:"He cannot be killed: ‘Then live, Macduff: what need I fear of thee?’",did:"Kills Macduff’s family anyway, to ‘make assurance double sure’, and fights on at Dunsinane.",hap:"Macduff was ‘untimely ripped’ from his mother’s womb, so he was not ‘born’ in the usual sense.",ev:[17,23]},
 {g:"trees",who:"Third Apparition, a crowned child holding a tree",sc:"4.1",said:"Macbeth shall never vanquished be, until / Great Birnam Wood to high Dunsinane Hill / Shall come against him.",heard:"‘That will never be’: forests cannot walk.",did:"Shuts himself up in Dunsinane, sure of his safety.",hap:"Malcolm’s soldiers carry branches as camouflage (5.4), and the wood seems to move (5.5).",ev:[17,21,22]}
];

const CHARTS={
 cross:{title:"The Macbeths cross",sub:"How in command of themselves and events each of them seems, scene by scene. They start far apart and change places.",
  a:{name:"Macbeth",pts:[[2,85],[3,58],[4,48],[7,40],[8,45],[9,14],[10,18],[11,60],[13,72],[14,70],[16,28],[17,86],[18,92],[21,68],[22,32],[23,52]]},
  b:{name:"Lady Macbeth",lab:[-6,28],pts:[[5,88],[6,90],[7,96],[9,78],[10,90],[11,62],[14,42],[16,58],[20,8],[22,0]]},
  top:"In command",bot:"Broken",
  ann:[{s:"b",e:7,t:"‘When you durst do it’",p:"u"},{s:"a",e:9,t:"‘murder sleep’",p:"d"},{s:"b",e:14,t:"‘Naught’s had, all’s spent’",p:"d",a:"end"},{s:"a",e:13,t:"They change places",p:"u"},{s:"a",e:16,t:"The ghost",p:"d"},{s:"a",e:18,t:"‘firstlings of my heart’",p:"u"},{s:"b",e:20,t:"‘Out, damned spot’",p:"u",a:"start"}],
  read:[["What it shows","In Act 1 she leads and he hesitates. By Act 3 he acts alone and she is shut out. By Act 5 she has collapsed while he fights on."],["Why it matters","This reversal is one of the play’s key structures. Use it in any question about the Macbeths’ relationship or how either character changes."],["Argue it","This is one reading, not a fact. Is Lady Macbeth really ‘in command’ in 1.5, when she has to ask spirits for help? Where would you move her point?"]]},
 crown:{title:"Crown and conscience",sub:"Macbeth’s rank and power against his peace of mind. He gains the first by destroying the second.",
  a:{name:"Rank & power",lab:[52,-40],pts:[[2,55],[3,62],[4,62],[7,62],[9,64],[12,92],[13,94],[16,86],[17,94],[18,96],[19,84],[21,58],[22,42],[23,20],[24,0]]},
  b:{name:"Peace of mind",pts:[[2,82],[3,56],[4,40],[7,30],[8,24],[9,8],[10,8],[11,18],[13,20],[14,8],[16,4],[17,34],[18,18],[21,14],[22,4],[23,20]]},
  top:"High",bot:"Low",
  ann:[{s:"a",e:12,t:"Crowned at Scone",p:"u"},{s:"b",e:9,t:"‘Sleep no more’",p:"d"},{s:"b",e:17,t:"False comfort",p:"u"},{s:"a",e:21,t:"‘a giant’s robe’",p:"u"},{s:"b",e:22,t:"‘Signifying nothing’",p:"d"}],
  read:[["What it shows","The two lines split apart on the night of the murder. Once he is king, his rank stays high while his peace of mind never recovers."],["Why it matters","This is the tragic shape of the play: Macbeth wins everything he wanted and loses everything that made it worth wanting."],["Argue it","The apparitions in 4.1 give him false comfort. Is his last fight in 5.8 courage, or despair?"]]}
};

