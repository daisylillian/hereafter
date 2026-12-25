/* ================= STAGE 8 · WORKSHOP AND TWO PUZZLES (v17) ================= */
/* Storage keys: lf8-. Hidden fours and Guess who? live in Games; the Workshop view holds the
   paragraph builder, Grade 4/6/8 models, Find and fix, and the word explorer. Step by step reuses them. */

/* ---------- Hidden fours: 16 tiles, four hidden groups (levels 1–4, easiest first) ---------- */
const W8FOURS=[
 {n:"Who said it?",g:[
  ["The witches","Chanting rhyme, paradox and greetings that sound like blessings.",["Fair is foul","Double, double","All hail, Macbeth","Something wicked this way comes"]],
  ["Lady Macbeth","Commands and plans in Act 1; broken fragments in 5.1.",["Unsex me here","Out, damned spot","Screw your courage","The serpent under’t"]],
  ["Macbeth","From ambition (1.4, 1.7) through fear (3.2) to despair (5.5).",["Vaulting ambition","Full of scorpions","Out, out, brief candle","Stars, hide your fires"]],
  ["Macduff","Grief in 4.3, then revenge and the riddle solved in 5.8.",["All my pretty ones","Untimely ripped","Bleed, bleed, poor country","Turn, hell-hound, turn"]]]},
 {n:"The cast list",g:[
  ["They flee or escape","Malcolm to England, Donalbain to Ireland, Fleance from the murderers, Macduff to England.",["Malcolm","Donalbain","Fleance","Macduff"]],
  ["Lords who turn against Macbeth","Scottish nobles; by Act 5 they have joined Malcolm’s side.",["Ross","Lennox","Angus","Menteith"]],
  ["Killed in the play","Macdonald is the rebel Macbeth ‘unseamed’ in 1.2; Young Siward dies fighting Macbeth in 5.7.",["Banquo","Young Siward","Lady Macduff","Macdonald"]],
  ["Kings in the play","Edward is the saintly English king; Sweno is ‘the Norways’ king’, beaten in 1.2. Malcolm is the trap: he becomes king, but he must flee first.",["Duncan","Macbeth","Edward","Sweno"]]]},
 {n:"Pictures in words",g:[
  ["Darkness","The Macbeths call on night to hide what they do.",["Stars, hide your fires","Come thick night","Seeling night","Light thickens"]],
  ["Blood","Guilt that will not wash away, and violence that breeds more violence.",["Neptune’s ocean","Stepped in so far","The smell of the blood","Blood will have blood"]],
  ["Clothing","Titles that do not fit: Macbeth wears honours that belong to someone else.",["Borrowed robes","A giant’s robe","Strange garments","Dressed yourself"]],
  ["Animals","Scorpions (3.2), the serpent (1.5), the owl that kills a falcon (2.4), the baited bear (5.7). ‘Seeling’ is the trap: it is a falconer’s word, but here it is night.",["Scorpions","Serpent","Mousing owl","Bear-like"]]]},
 {n:"Big ideas",g:[
  ["Guilt","Sleeplessness, a prayer he cannot finish, a mind full of stings, a spot that will not go.",["Out, damned spot","Sleep no more","Amen stuck in my throat","Full of scorpions"]],
  ["Masculinity","What does it mean to be a man? Lady Macbeth, Malcolm and Macduff all answer differently.",["Then you were a man","Dispute it like a man","Unsex me here","Feel it as a man"]],
  ["Fate and prophecy","Greetings, riddles and promises that seem to settle the future.",["All hail, Macbeth","None of woman born","Birnam Wood","Thou shalt get kings"]],
  ["Kingship","Good kings (Duncan, the ‘graces’ Malcolm lists) set against a tyrant whose title does not fit.",["King-becoming graces","Bleed, bleed, poor country","His faculties so meek","A giant’s robe"]]]},
 {n:"Methods",g:[
  ["Sound","How the words sound when spoken.",["Alliteration","Sibilance","Rhyme","Plosives"]],
  ["Imagery","Pictures made with words.",["Metaphor","Simile","Personification","Symbol"]],
  ["Drama","Methods that belong to the stage.",["Soliloquy","Aside","Dramatic irony","Stage direction"]],
  ["Structure","How the play is put together and ordered.",["Foreshadowing","Juxtaposition","Climax","Cyclical structure"]]]},
 {n:"Which scene?",g:[
  ["5.1 · Sleepwalking","A taper, two watchers and a stain that will not go.",["Taper","Doctor","Gentlewoman","Out, damned spot"]],
  ["4.1 · The cauldron","The witches’ last scene: the apparitions, Hecate, and Banquo’s line of kings.",["Cauldron","Apparitions","Hecate","Eight kings"]],
  ["3.4 · The banquet","A toast, a murderer at the door, and a ghost in Macbeth’s seat (‘You look but on a stool’).",["Ghost","Stool","A toast","First Murderer"]],
  ["2.2 · After the murder","Daggers carried out by mistake, a prayer he cannot say, hands no ocean can clean, and knocking at the gate. Knocking is the trap: Lady Macbeth hears it again in her sleep in 5.1.",["Daggers","Amen","Neptune’s ocean","Knocking"]]]},
 {n:"Nature and omens",g:[
  ["In the cauldron","Ingredients from the witches’ chant in 4.1.",["Eye of newt","Toe of frog","Scale of dragon","Tooth of wolf"]],
  ["Birds","The raven (1.5), the martlet (1.6), the crow (3.2) and the magpies that reveal murderers (3.4).",["Raven","Martlet","Crow","Maggot-pies"]],
  ["Nature turned upside down","After Duncan’s murder (2.3, 2.4), the natural order breaks. The owl is the trap: it belongs here, not with the birds.",["Horses eat each other","Darkness by day","Owl kills falcon","The earth was feverous"]],
  ["Covered in blood","The ‘bloody man’ of 1.2, the smeared grooms, Banquo’s ‘gory locks’ and the second apparition.",["The Captain","The grooms","Banquo’s ghost","Bloody child"]]]},
 {n:"Who does what?",g:[
  ["Lady Macbeth","Reads the letter (1.5), drugs the grooms (2.2), faints or seems to (2.3), sleepwalks (5.1).",["Reads a letter","Drugs the grooms","Faints","Sleepwalks"]],
  ["Macbeth","The dagger (2.1), the grooms (2.3), the murderers (3.1), the witches again (4.1).",["Sees a dagger","Kills the grooms","Hires murderers","Visits the witches"]],
  ["Macduff","Finds the body (2.3), stays away from Scone (2.4), leaves his family (4.2), kills Macbeth (5.8).",["Finds the body","Skips the coronation","Leaves his family","Kills Macbeth"]],
  ["Malcolm","Flees (2.3), tests Macduff (4.3), orders the boughs (5.4), is hailed king (5.9). Macduff also flees to England, which is the trap.",["Flees to England","Tests Macduff","Orders the boughs cut","Is hailed king"]]]}
];

/* ---------- Guess who? ---------- */
const W8GWC=[["macbeth","Macbeth","swords"],["lady","Lady Macbeth","hands"],["banquo","Banquo","chair"],["duncan","Duncan","crown"],
 ["malcolm","Malcolm","sunrise"],["donalbain","Donalbain","land"],["macduff","Macduff","sword"],["ladym","Lady Macduff","nest"],
 ["fleance","Fleance","torch"],["son","Macduff’s son","child"],["ross","Ross","letter"],["lennox","Lennox","eye"],
 ["witches","The witches","witches"],["porter","The Porter","door"],["ysiward","Young Siward","helmet"],["doctor","The Doctor","candle"]];
const W8GWQ=[
 ["female","Is your character female?"],["super","Is your character supernatural?"],["king","Is your character ever king?"],
 ["dies","Does your character die in the play?"],["killed","Is your character killed by Macbeth, or on his orders?"],
 ["son","Is your character someone’s son, with the father in the play?"],["parent","Does your character have a child who appears in the play?"],
 ["witches","Does your character meet the witches?"],["flees","Does your character flee or escape, and survive?"],
 ["act5","Does your character appear in Act 5?"],["inv","Does your character speak in 2.3, the scene in which Duncan’s body is found?"],
 ["works","Does your character work for the Macbeths?"],["tyrant","Does your character call Macbeth a ‘tyrant’?"],["english","Is your character English?"]];
/* every “yes”, with its evidence; anything not listed is “no” */
const W8GWF={
 macbeth:{king:"Crowned at Scone after Duncan’s murder (2.4).",dies:"Killed by Macduff (5.8).",witches:"Meets them in 1.3 and seeks them out in 4.1.",act5:"‘Tomorrow, and tomorrow, and tomorrow’ (5.5).",inv:"Claims he killed the grooms in a rage (2.3)."},
 lady:{female:"Calls on spirits to ‘unsex me here’ (1.5).",dies:"Malcolm reports that she died ‘by self and violent hands’ (5.9).",act5:"Sleepwalks in 5.1.",inv:"‘Help me hence, ho!’ (2.3)."},
 banquo:{dies:"Murdered on the road (3.3).",killed:"Macbeth hires the murderers (3.1).",parent:"Fleance is his son.",witches:"Told he will ‘get kings’ (1.3).",inv:"‘Fears and scruples shake us’ (2.3)."},
 duncan:{king:"King of Scotland at the start of the play.",dies:"Murdered in his sleep (2.2).",killed:"Macbeth kills him.",parent:"Malcolm and Donalbain are his sons."},
 malcolm:{king:"Hailed king in 5.9.",son:"Duncan’s elder son.",flees:"‘I’ll to England’ (2.3).",act5:"Orders every soldier to ‘hew him down a bough’ (5.4).",inv:"Plans his escape with Donalbain (2.3).",tyrant:"‘This tyrant, whose sole name blisters our tongues’ (4.3)."},
 donalbain:{son:"Duncan’s younger son.",flees:"‘To Ireland, I’ (2.3).",inv:"‘There’s daggers in men’s smiles’ (2.3)."},
 macduff:{parent:"‘All my pretty ones?’ (4.3).",flees:"‘Macduff is fled to England’ (4.1).",act5:"Kills Macbeth (5.8).",inv:"Finds the body: ‘O horror, horror, horror’ (2.3).",tyrant:"‘Tyrant, show thy face’ (5.7)."},
 ladym:{female:"Macduff’s wife (4.2).",dies:"Killed at her castle in Fife (4.2).",killed:"Macbeth orders the attack (4.1).",parent:"‘Sirrah, your father’s dead’ (4.2)."},
 fleance:{son:"Banquo’s son.",flees:"‘Fly, good Fleance, fly, fly, fly’ (3.3)."},
 son:{dies:"Stabbed by the murderers (4.2).",killed:"Sent by Macbeth.",son:"Macduff’s son."},
 ross:{act5:"Tells Siward that his son is dead (5.9).",tyrant:"‘I saw the tyrant’s power afoot’ (4.3)."},
 lennox:{act5:"Marches with the rebels (5.2).",inv:"‘The night has been unruly’ (2.3).",tyrant:"‘the tyrant’s feast’ (3.6)."},
 witches:{female:"The ‘weïrd sisters’, though Banquo notices their beards (1.3).",super:"They vanish ‘Into the air’ (1.3)."},
 porter:{inv:"Answers the knocking at the gate (2.3).",works:"The porter at Macbeth’s castle (2.3)."},
 ysiward:{dies:"Killed by Macbeth in single combat (5.7).",killed:"Macbeth kills him.",son:"Siward’s son.",act5:"Fights in 5.7.",tyrant:"‘Thou liest, abhorrèd tyrant’ (5.7).",english:"Comes with Siward’s English army."},
 doctor:{act5:"Watches the sleepwalking (5.1).",works:"Macbeth orders him to ‘Cure her of that’ (5.3)."}
};

/* ---------- Paragraph builder: pieces in model order; k = s stem, a point/analysis, q quotation, c context, l link ---------- */
const W8PB=[
 {id:"amb",n:"Ambition",sc:"1.7",q:"How does Shakespeare present Macbeth’s ambition in 1.7?",
  p:[["s","Shakespeare presents Macbeth’s ambition as"],["a","a desire he understands clearly but still cannot resist."],["s","In his soliloquy he admits that he has no reason to kill Duncan except"],["q","‘Vaulting ambition, which o’er-leaps itself’."],["s","The verb ‘o’er-leaps’ suggests"],["a","a rider jumping so eagerly into the saddle that he falls on the other side, so Macbeth predicts his own downfall."],["s","Many in a Jacobean audience"],["c","believed kings were chosen by God, so they would see a man knowingly choosing regicide as both criminal and sinful."],["s","This prepares us for"],["l","the Macbeth of Act 5, who has the crown but finds that life is ‘Signifying nothing’."]],
  d:[["Then Lady Macbeth comes in and calls him a coward.","Retelling the story: it says what happens next, but it explains nothing."],["Shakespeare was born in 1564.","Context tacked on: it is true, but it tells us nothing about ambition."]]},
 {id:"lady",n:"Lady Macbeth",sc:"1.5",q:"How does Shakespeare present Lady Macbeth as powerful in 1.5?",
  p:[["s","Shakespeare presents Lady Macbeth as"],["a","a woman who tries to make herself powerful by rejecting everything her society expects of her."],["s","She calls on evil spirits to"],["q","‘unsex me here’."],["s","The imperative ‘unsex’ suggests"],["a","that she sees kindness as a female weakness she must remove before she can act."],["s","This would shock a Jacobean audience, because"],["c","she subverts the role of obedient wife, and calling on spirits sounded like witchcraft."],["s","However, her power does not last:"],["l","by 5.1 not even ‘all the perfumes of Arabia’ can sweeten ‘this little hand’."]],
  d:[["Lady Macbeth is a very interesting character.","No real explanation: it gives an opinion, but no reason and no evidence."],["She says ‘Is this a dagger which I see before me’.","Misused quotation: Macbeth says this, in 2.1."]]},
 {id:"guilt",n:"Guilt",sc:"2.2",q:"How does Shakespeare present Macbeth’s guilt in 2.2?",
  p:[["s","Shakespeare presents Macbeth’s guilt as"],["a","immediate and overwhelming."],["s","Straight after the murder he asks:"],["q","‘Will all great Neptune’s ocean wash this blood / Clean from my hand?’"],["s","The hyperbole suggests"],["a","that his guilt is bigger than all the seas, so it can never be washed away."],["s","This contrasts with Lady Macbeth, who claims that"],["q","‘A little water clears us of this deed’."],["s","For a Christian audience,"],["c","blood on the hands was a sign of sin on the soul, which only God could forgive."],["s","Ironically, it is Lady Macbeth who later"],["l","tries and fails to wash her hands clean in her sleep."]],
  d:[["Shakespeare uses lots of language techniques here.","Technique not named or explained: which technique, and what does it do?"],["After this, someone knocks at the gate and the Porter answers it.","Retelling the story: it moves the plot on instead of analysing."]]},
 {id:"witch",n:"The witches",sc:"1.3",q:"How does Shakespeare present the witches in 1.3?",
  p:[["s","Shakespeare presents the witches as"],["a","dangerous because they use truths to mislead."],["s","Banquo warns Macbeth that"],["q","‘oftentimes, to win us to our harm, / The instruments of darkness tell us truths’."],["s","The phrase ‘instruments of darkness’ suggests"],["a","that the witches are tools of the devil, offering small truths to deceive their victims before a great betrayal."],["s","King James, who"],["c","wrote a book about witchcraft and believed witches had plotted against him, would have shared Banquo’s fear."],["s","Macbeth only learns this lesson at the end, when he calls them"],["l","‘juggling fiends’."]],
  d:[["In Act 4 the witches show Macbeth three apparitions and a line of kings.","Retelling the story: it lists events from a different scene, with no analysis."],["In the 1600s people believed in witches.","Context tacked on: true, but not linked to Banquo’s words or to the effect on the audience."]]},
 {id:"king",n:"Kingship",sc:"4.3",q:"How does Shakespeare present Macbeth’s rule in 4.3?",
  p:[["s","Shakespeare presents Macbeth’s rule as"],["a","a disease that harms the whole country."],["s","Macduff cries out:"],["q","‘Bleed, bleed, poor country’."],["s","The personification of Scotland as a wounded body suggests"],["a","that a tyrant’s violence does not stay in the castle: it spreads to every ordinary person."],["s","This links to the Jacobean idea that"],["c","a true king was appointed by God to protect his people, so a murderous king turns the natural order upside down."],["s","By contrast, when Malcolm tests Macduff, he lists"],["l","the ‘king-becoming graces’, such as ‘justice’ and ‘mercy’, that a true king needs and Macbeth’s rule lacks, even though he has courage."]],
  d:[["Duncan is the king at the start of the play.","Retelling the story: a plot fact, not an idea about this moment."],["‘Bleed, bleed, poor country’ uses alliteration.","Technique spotted, not explained: what does the alliteration do?"]]},
 {id:"brave",n:"Bravery and violence",sc:"1.2",q:"How does Shakespeare present Macbeth as a soldier in 1.2?",
  p:[["s","At the start of the play Shakespeare presents Macbeth as"],["a","a hero whose bravery is already bound up with brutal violence."],["s","The Captain reports that Macbeth"],["q","‘unseamed him from the nave to th’ chops’."],["s","The verb ‘unseamed’ suggests"],["a","that Macbeth cuts a man open as easily as a tailor unpicks a seam, which makes his skill sound chillingly casual."],["s","In a warrior society,"],["c","such violence earned praise and reward, which is why Duncan calls him ‘valiant cousin’."],["s","The same skill later becomes terrifying when"],["l","Macbeth turns his violence on his king, his friend and Macduff’s children."]],
  d:[["Macbeth is brave.","No real explanation: true, but it is a label, not an idea."],["The Captain says ‘Fair is foul, and foul is fair’.","Misused quotation: the witches say this, in 1.1."]]}
];
const W8KIND={s:["Sentence stem","murrey"],a:["Point or analysis","woad"],q:["Quotation","blood"],c:["Context","verdigris"],l:["Link","gilt"]};

/* ---------- Three answers, one question: [q|quotation] [m|method] [c|context] [i|another reading] [w|whole-play link] [t|big idea] ---------- */
const W8HL={t:["Big idea","madder","An argument about why, not just what"],q:["Quotation","blood","Evidence from the text"],m:["Method","woad","A choice Shakespeare made, named and explained"],c:["Context","verdigris","Ideas of the time, linked to the point"],w:["Whole play","gilt","Links to other moments"],i:["Another reading","murrey","A second interpretation, weighed up"]};
const W8MOD=[
 {id:"amb",n:"Ambition (1.7)",sc:"1.7",q:"Starting with Macbeth’s soliloquy in 1.7 (‘If it were done when ’tis done…’), explore how Shakespeare presents Macbeth’s ambition. Write about how Shakespeare presents Macbeth’s ambition in this speech and in the play as a whole.",
  a:{
  4:{h:"Some explained comments",t:"In this speech Macbeth is thinking about killing Duncan. He knows it is wrong because Duncan is a good king and his [q|‘virtues / Will plead like angels’]. This shows that Duncan is a good person and that killing him would be bad. Macbeth also says he has [q|‘Vaulting ambition’], which means he wants to be king a lot. The word ‘vaulting’ makes it sound like he is jumping, so his ambition is too big. [c|In Shakespeare’s time people believed the king was chosen by God], so the audience would think Macbeth was evil. [w|In the rest of the play Macbeth kills Duncan and then Banquo, and at the end he is called a ‘dead butcher’], so his ambition has destroyed him.",
   up:["Opens with what happens rather than an argument.","Quotations are relevant, but the explanation stays general: ‘would be bad’.","Context is a general fact, not linked to the words.","‘The audience would think…’ claims one reaction for everyone. Stronger answers qualify it (‘some Jacobean spectators might…’) and support it with the words of the play.","The whole-play link is a list of events."]},
  6:{h:"Clear, explained",t:"[t|Shakespeare presents Macbeth’s ambition as a desire he understands but cannot resist.] In this soliloquy Macbeth lists the reasons not to kill Duncan: he is [q|‘his kinsman, and his subject’] and also his host. This shows he knows the murder breaks every rule of loyalty. He admits he has no reason except [q|‘Vaulting ambition, which o’er-leaps itself’]. [m|The metaphor of a rider who leaps too far and falls ‘on th’other’ side] foreshadows Macbeth’s own downfall. This creates [m|dramatic irony], because the audience knows what Duncan, at supper in the castle, does not. [c|King James I taught the Divine Right of Kings, so to many in the audience killing Duncan would be a sin against God as well as a crime], which makes Macbeth’s choice more shocking. [w|Later his ambition becomes more violent: he orders the murders of Banquo and of Macduff’s family], showing how ambition corrupts him. Just as he feared, [q|‘Bloody instructions, which being taught, return / To plague th’inventor’].",
   up:["Opens with a clear argument and keeps to it.","Names methods (metaphor, dramatic irony) and explains their effect.","Context is linked to the point being made.","Connects this speech to later moments in the play."]},
  8:{h:"Thoughtful, developed, convincing",t:"[t|Shakespeare presents ambition not as a sudden temptation but as a desire Macbeth analyses with frightening clarity, and that clarity is what makes him culpable.] The soliloquy opens with a hesitant conditional, [q|‘If it were done when ’tis done’], and [m|the repetition of ‘done’] shows a mind trying to make murder sound finished before it has begun. [m|Shakespeare juxtaposes this cold logic with explosive images]: Duncan’s virtues [q|‘Will plead like angels, trumpet-tongued’], and [q|‘pity, like a naked new-born babe, / Striding the blast’] is carried on the storm. [m|The paradox of a helpless baby ‘striding’ the wind] suggests that innocence will become a force of judgement, as if the moral order of the universe will rise against him. [i|Macbeth’s hesitation is ambiguous: some readers argue that he fears only being caught, since ‘We’d jump the life to come’ suggests he cares more about consequences ‘here’ than in heaven. Yet the speech is better read as real moral insight that he then chooses to ignore], because he names his only motive himself: [q|‘Vaulting ambition, which o’er-leaps itself’]. [m|The image is never finished]: the line breaks off when Lady Macbeth enters, so the speech enacts the fall it describes. [c|For a Jacobean audience, for whom regicide was sacrilege against a divinely ordained order and the Gunpowder Plot was a recent memory], this self-awareness makes Macbeth more frightening than a simple villain. [w|By 5.5 the ambition that ‘o’er-leaps itself’ has landed in a world without meaning], where life is a tale [q|‘Signifying nothing’]. Shakespeare presents ambition as Macbeth’s hamartia, the flaw that makes a tragic hero fall, because the crown he wanted leaves him nothing left to want.",
   up:["Concept-led: the argument is about why, and it builds.","Explores small details and patterns (repetition, an unfinished image).","Weighs another reading instead of ignoring it.","Context is woven into the argument, not added on.","The ending answers the bigger question: what is ambition worth?"]}}},
 {id:"guilt",n:"Guilt (5.1)",sc:"5.1",q:"Starting with the sleepwalking scene (5.1), explore how Shakespeare presents guilt. Write about how Shakespeare presents guilt in this scene and in the play as a whole.",
  a:{
  4:{h:"Some explained comments",t:"In this scene Lady Macbeth is sleepwalking and the Doctor and Gentlewoman are watching her. She keeps rubbing her hands and says [q|‘Out, damned spot’]. This shows she feels guilty about the murder of Duncan. She also asks [q|‘who would have thought the old man to have had so much blood in him?’] This shows she is remembering the murder. [w|At the start of the play she was strong and said ‘A little water clears us of this deed’], but now she can’t get clean, so she has changed. [c|In Jacobean times people believed in God and in Heaven and Hell], so the audience would think she is being punished. Later she dies, which shows guilt destroyed her.",
   up:["Retells what is happening before it analyses.","‘This shows she feels guilty’ explains, but only in general.","Context is a general fact, not linked to the words.","‘The audience would think…’ claims one reaction for everyone. Stronger answers qualify it (‘some Jacobean spectators might…’) and support it with the words of the play.","A good whole-play link, though it is not explored."]},
  6:{h:"Clear, explained",t:"[t|Shakespeare presents guilt as a punishment that Lady Macbeth cannot control, even though she tried to deny it.] The sleepwalking itself matters, because she reveals in her sleep what she hid while she was awake. Her command [q|‘Out, damned spot: out, I say’] uses [m|imperatives], as she once used them to control Macbeth, but now they have no power. The adjective [q|‘damned’] suggests that she believes the stain on her hand is a sign of damnation. [m|She speaks in prose instead of the iambic pentameter she used in Act 1], which shows that her mind has broken down. [w|This contrasts with Act 2, when she told Macbeth that ‘A little water clears us of this deed’]: Shakespeare shows that her confidence was a false front. [c|Many in a Jacobean audience would see her guilt as the voice of conscience and of God’s judgement], so the scene works as a warning about the consequences of evil.",
   up:["Opens with a clear argument.","Names methods (imperatives, prose) and explains their effect.","Context is linked to the point.","Compares two moments to show change."]},
  8:{h:"Thoughtful, developed, convincing",t:"[t|Shakespeare presents guilt as the return of everything Lady Macbeth tried to suppress: the conscience she asked the spirits to block comes back through a body she cannot control.] In 1.5 she begged them to [q|‘Stop up th’access and passage to remorse’]; [w|in 5.1 that passage is wide open], and remorse leaks out in fragments. [m|The shift from her commanding blank verse to broken prose] mirrors this. [q|‘One; two. Why then ’tis time to do’t. Hell is murky’] jumps from the signal before the murder to a vision of damnation, as if time has collapsed into one guilty moment. [m|The image of the spot that will not wash out continues the motif of blood and water], and it inverts her earlier claim that [q|‘A little water clears us of this deed’]: now she is the one who sees blood that is not there, just as Macbeth once saw the dagger. [i|It is possible to read her as a victim, crushed by a guilt that Macbeth has stopped feeling; but Shakespeare keeps her dangerous], since even asleep she is still managing her husband: [q|‘No more o’that, my lord’]. [c|The Doctor’s verdict, ‘More needs she the divine than the physician’, reflects the Jacobean belief that guilt was a sickness of the soul], so her suffering becomes a sign that the moral order she defied cannot be escaped. Finally, [m|the adjective ‘little’] in [q|‘All the perfumes of Arabia will not sweeten this little hand’] shrinks the powerful woman of Act 1 into a frightened figure. Shakespeare suggests that guilt, not Macduff’s sword, makes the Macbeths’ defeat inevitable.",
   up:["Concept-led: guilt is the return of what she suppressed.","Tracks patterns across the play (remorse in 1.5, water in 2.2).","Weighs another reading of Lady Macbeth.","Context comes from the play itself and is woven in.","Ends with a judgement that answers the question."]}}}
];

/* ---------- Find and fix ---------- */
const W8FT={
 misquote:["Misused quotation","Wrong speaker, wrong words, or a quotation that doesn’t prove the point."],
 retell:["Retelling the story","Says what happens instead of analysing it."],
 bolt:["Context tacked on","A true fact about the time, with no link to the point."],
 spot:["Technique spotted, not explained","Names a method but never says what it does."],
 term:["Wrong technique name","Uses the wrong word for the method."],
 fact:["Wrong fact","Gets something about the play wrong."],
 vague:["No real explanation","‘This shows…’ with nothing specific after it."]};
/* sentences: [text, mistake type or null, why, a fix] */
const W8FIX=[
 {id:"lady",n:"Lady Macbeth",q:"How does Shakespeare present Lady Macbeth?",p:[
  [["Shakespeare presents Lady Macbeth as a woman who wants power, manipulates her husband to get it, and is then destroyed by guilt.",null,"A clear argument that covers the whole play."],
   ["First she reads Macbeth’s letter, then she welcomes Duncan to the castle, then she tells Macbeth to kill him, and then she goes back to put the daggers by the grooms.","retell","Four events in order, and not one idea about them.","When she plans the murder, she controls every detail, which suggests that her ambition is stronger and quicker than her husband’s."],
   ["She shows her ruthlessness when she says ‘Is this a dagger which I see before me’.","misquote","Macbeth says this, alone, in 2.1. It shows his imagination, not her ruthlessness.","She shows her ruthlessness when she calls on spirits to ‘unsex me here’."],
   ["Her advice to ‘look like the innocent flower, / But be the serpent under’t’ teaches Macbeth duplicity.",null,"A precise quotation used for a precise point."],
   ["Her euphemism ‘He that’s coming / Must be provided for’ makes murder sound like hospitality.",null,"Names the method and says what it does."]],
  [["Shakespeare wrote Macbeth around 1606, and King James was on the throne.","bolt","True, but it says nothing about Lady Macbeth.","Her call to evil spirits would have alarmed an audience under King James, who had written a book about witchcraft, because it makes her sound like a witch herself."],
   ["In the sleepwalking scene Shakespeare uses prose.","spot","It names the method, but what does the prose show?","In the sleepwalking scene she speaks in prose, not verse, which suggests that her controlled mind has broken down."],
   ["Her line ‘What’s done, cannot be undone’ echoes her earlier advice that ‘what’s done, is done’, but now it sounds hopeless rather than practical.",null,"An echo across the play, and what the change means."],
   ["In the end, Macduff kills Lady Macbeth in battle.","fact","Macduff kills Macbeth. Lady Macbeth dies offstage.","In the end she dies offstage, and Malcolm reports that she is thought to have taken her own life ‘by self and violent hands’."]]]},
 {id:"witch",n:"The witches",q:"How does Shakespeare present the witches?",p:[
  [["Shakespeare presents the witches as malevolent figures who unsettle the natural order.",null,"A clear argument with a precise adjective."],
   ["The thunder and lightning that open the play work as pathetic fallacy, because the storm mirrors the chaos the witches will bring.",null,"Names the method and explains it."],
   ["‘Double, double toil and trouble’ is a simile.","term","There is no comparison with ‘like’ or ‘as’, so it is not a simile. It is repetition and rhyme.","The repetition and rhyme in ‘Double, double toil and trouble’ make their words sound like a spell."],
   ["Speaking in rhyming trochaic tetrameter, unlike the other characters, sets them apart from the human world.",null,"A precise term, and why it matters."]],
  [["In 1.3 they meet Macbeth and Banquo on the heath and say Macbeth will be Thane of Cawdor and king, and Banquo will have kings as children, and then they vanish.","retell","A summary of the scene, with nothing about how or why.","Their prophecies in 1.3 offer Macbeth a future without telling him how to reach it, so the choice to murder is left to him."],
   ["Banquo trusts the witches completely, saying ‘The instruments of darkness tell us truths’.","misquote","The quotation has been cut so that it seems to say the opposite. Banquo is warning Macbeth not to trust them.","Banquo distrusts them, warning that ‘oftentimes, to win us to our harm, / The instruments of darkness tell us truths’."],
   ["In the 1600s, lots of women were accused of witchcraft and executed.","bolt","True, but it is not linked to the witches in the play or to the audience’s response.","This would have frightened an audience under King James, who believed witches had tried to kill him, so the witches seem a real threat rather than a fantasy."],
   ["By 4.1 they speak through apparitions whose equivocation sounds reassuring but comes true in deadly ways.",null,"A strong whole-play point with a precise term."]]]},
 {id:"guilt",n:"Guilt",q:"How does Shakespeare present guilt in Macbeth?",p:[
  [["Shakespeare presents guilt as a force that attacks the mind before and after the murder.",null,"A clear argument."],
   ["In 2.1 Macbeth has a soliloquy.","spot","Names the method, but what does it let us see?","In his dagger soliloquy (2.1) Macbeth speaks alone, so the audience hears the doubts he hides from everyone else."],
   ["His question ‘Is this a dagger which I see before me’ shows his mind turning thoughts into visions.",null,"Short quotation, specific point."],
   ["After the murder he says ‘Will all of the sea wash this blood off my hands?’","misquote","Misquoted: those are not Shakespeare’s words.","After the murder he asks ‘Will all great Neptune’s ocean wash this blood / Clean from my hand?’, and the hyperbole suggests his guilt is bigger than every ocean."]],
  [["Lady Macbeth sees Banquo’s ghost at the banquet and screams.","fact","Only Macbeth sees the ghost. Lady Macbeth tries to cover for him.","Only Macbeth sees Banquo’s ghost at the banquet, which shows that his guilt is private, even though its effects are public."],
   ["Jacobean people were very religious.","bolt","True, but it isn’t linked to anything in the play.","For a Christian audience, Macbeth’s inability to say ‘Amen’ suggests that he has cut himself off from God’s forgiveness."],
   ["Then Macbeth goes to see the witches again, and they show him some apparitions, and then he decides to kill Macduff’s family.","retell","Events in order, with no point about guilt.","By 4.1 Macbeth tries to silence guilt with action, resolving that ‘The very firstlings of my heart shall be / The firstlings of my hand’."],
   ["Guilt, Shakespeare suggests, cannot be escaped; it can only be ignored until it returns.",null,"A thoughtful conclusion."]]]},
 {id:"macduff",n:"Macduff",q:"How does Shakespeare present Macduff?",p:[
  [["Shakespeare presents Macduff as a loyal thane whose idea of manhood includes feeling.",null,"A clear, specific argument."],
   ["When Macduff discovers Duncan’s body, he cries ‘O, full of scorpions is my mind’.","misquote","Wrong speaker: Macbeth says this to his wife in 3.2.","When he discovers Duncan’s body he cries ‘O horror, horror, horror’, and the repetition shows that he is too shocked for ordinary words."],
   ["His refusal to go to Macbeth’s coronation at Scone shows that he suspects the new king.",null,"A precise point about his actions."]],
  [["When Ross tells him his family is dead, Macduff’s reaction ‘All my pretty ones?’ is a soliloquy.","term","He is speaking to Ross and Malcolm, so it is not a soliloquy. It is a question that shows his disbelief.","Macduff’s question ‘All my pretty ones?’ shows that he cannot believe what he has heard."],
   ["When Malcolm tells him to ‘Dispute it like a man’, he replies that he must ‘also feel it as a man’.",null,"Two quotations set against each other."],
   ["This shows that he is a good character.","vague","‘Good’ is too general. What, exactly, does his reply show?","This shows that, for Shakespeare, real manhood includes grief, which sets Macduff against Macbeth, who has ‘almost forgot the taste of fears’."],
   ["In Act 5 he finds Macbeth, they fight, Macbeth says he can’t be killed by anyone born of a woman, Macduff says he was born by caesarean, and then he kills him.","retell","A story summary with no analysis.","In 5.8 his revelation that he was ‘from his mother’s womb / Untimely ripped’ turns the witches’ riddle against Macbeth, so the loyal thane becomes the instrument of justice."]]]}
];

/* ---------- Word explorer. t = tier; r = roots [part, meaning]; p = from the play [text, scene]; m = from a model on this site [text, source] ---------- */
const W8VOC=[
 {w:"ambition",t:2,pos:"noun",d:"A strong desire for success, power or status.",r:[["ambi-","around (Latin)"],["-ire","to go"]],o:"Latin ambitio: going around asking for votes.",f:["ambitious","ambitiously","unambitious"],p:["Vaulting ambition, which o’er-leaps itself,","1.7"],m:["Shakespeare presents Macbeth’s ambition as a desire he understands clearly but still cannot resist.","Paragraph builder · Ambition"]},
 {w:"ambiguous",t:2,pos:"adjective",d:"Open to more than one meaning.",r:[["ambi-","both ways (Latin)"],["agere","to drive"]],o:"Driven both ways at once.",f:["ambiguity","ambiguously","unambiguous","ambivalent"],m:["Macbeth’s hesitation is ambiguous: some readers argue that he fears only being caught","Grade 8 · Ambition"]},
 {w:"conscience",t:2,pos:"noun",d:"Your inner sense of right and wrong.",r:[["con-","with (Latin)"],["scire","to know"]],o:"Knowing something within yourself.",f:["conscientious","conscious","unconscionable","science"],m:["Many in a Jacobean audience would see her guilt as the voice of conscience and of God’s judgement","Grade 6 · Guilt"]},
 {w:"corrupt",t:2,pos:"verb / adjective",d:"To make someone dishonest or evil; morally rotten.",r:[["cor-","completely (Latin)"],["rumpere","to break"]],o:"Broken all the way through.",f:["corruption","corruptible","incorruptible","rupture","interrupt"],m:["showing how ambition corrupts him","Grade 6 · Ambition"]},
 {w:"culpable",t:2,pos:"adjective",d:"Deserving blame; responsible for something wrong.",r:[["culpa","fault, blame (Latin)"]],o:"",f:["culpability","culprit","exculpate"],m:["that clarity is what makes him culpable","Grade 8 · Ambition"]},
 {w:"deceive",t:2,pos:"verb",d:"To make someone believe something that is not true.",r:[["de-","from (Latin)"],["capere","to take"]],o:"Latin decipere: to catch out or ensnare.",f:["deception","deceptive","deceit","deceitful"],p:["No more that Thane of Cawdor shall deceive","1.2"],m:["offering small truths to deceive their victims before a great betrayal","Paragraph builder · The witches"]},
 {w:"duplicity",t:2,pos:"noun",d:"Deliberately deceiving people by saying one thing and doing another; being two-faced.",r:[["duplex","twofold (Latin)"]],o:"",f:["duplicitous","duplicate","duplex"],m:["teaches Macbeth duplicity","Find and fix · Lady Macbeth"]},
 {w:"foreshadow",t:2,pos:"verb",d:"To hint at something that will happen later.",r:[["fore-","before (Old English)"],["shadow","a shape cast ahead"]],o:"",f:["foreshadowing","foreshadowed"],m:["foreshadows Macbeth’s own downfall","Grade 6 · Ambition"]},
 {w:"inevitable",t:2,pos:"adjective",d:"Certain to happen; impossible to avoid.",r:[["in-","not (Latin)"],["evitare","to avoid"]],o:"",f:["inevitably","inevitability"],m:["makes the Macbeths’ defeat inevitable","Grade 8 · Guilt"]},
 {w:"juxtapose",t:2,pos:"verb",d:"To place two things side by side so that the contrast stands out.",r:[["juxta","next to (Latin)"],["poser","to place (French)"]],o:"",f:["juxtaposition","juxtaposed"],m:["Shakespeare juxtaposes this cold logic with explosive images","Grade 8 · Ambition"]},
 {w:"malevolent",t:2,pos:"adjective",d:"Wishing harm to others.",r:[["male","badly (Latin)"],["volens","wishing"]],o:"",f:["malevolence","benevolent","malice","malign"],p:["That the malevolence of fortune nothing","3.6"],m:["Shakespeare presents the witches as malevolent figures who unsettle the natural order.","Find and fix · The witches"]},
 {w:"manipulate",t:2,pos:"verb",d:"To control or influence someone cleverly or unfairly.",r:[["manus","hand (Latin)"],["plere","to fill"]],o:"Latin manipulus: a handful.",f:["manipulation","manipulative","manual","manuscript"],m:["manipulates her husband to get it","Find and fix · Lady Macbeth"]},
 {w:"remorse",t:2,pos:"noun",d:"Deep regret for something wrong you have done.",r:[["re-","again (Latin)"],["mordere","to bite"]],o:"Guilt that bites again and again.",f:["remorseful","remorseless","remorselessly"],p:["Stop up th’access and passage to remorse,","1.5"],m:["remorse leaks out in fragments","Grade 8 · Guilt"]},
 {w:"sacrilege",t:2,pos:"noun",d:"Violating something sacred.",r:[["sacer","holy (Latin)"],["legere","to gather, to steal"]],o:"Stealing holy things from a temple.",f:["sacrilegious","sacred","sacrament"],p:["Most sacrilegious murder hath broke ope","2.3"],m:["regicide was sacrilege against a divinely ordained order","Grade 8 · Ambition"]},
 {w:"subvert",t:2,pos:"verb",d:"To undermine or overturn an expected order or idea.",r:[["sub-","from below (Latin)"],["vertere","to turn"]],o:"",f:["subversion","subversive","convert","reverse","invert"],m:["she subverts the role of obedient wife","Paragraph builder · Lady Macbeth"]},
 {w:"tyranny",t:2,pos:"noun",d:"Cruel and unjust rule by one person.",r:[["tyrannos","absolute ruler (Greek)"]],o:"",f:["tyrant","tyrannical","tyrannise"],p:["This tyrant, whose sole name blisters our tongues,","4.3"],m:["a tyrant’s violence does not stay in the castle","Paragraph builder · Kingship"]},
 {w:"usurp",t:2,pos:"verb",d:"To take a position of power illegally or by force.",r:[["usus","use (Latin)"],["rapere","to seize"]],o:"",f:["usurper","usurpation"],p:["Th’usurper’s cursèd head: the time is free.","5.9"]},
 {w:"dramatic irony",t:3,pos:"noun",d:"When the audience knows something a character does not.",r:[["eironeia","pretended ignorance (Greek)"]],o:"",f:["irony","ironic","ironically"],p:["There’s no art / To find the mind’s construction in the face","1.4"],m:["This creates dramatic irony, because the audience knows what Duncan, at supper in the castle, does not.","Grade 6 · Ambition"]},
 {w:"Divine Right of Kings",t:3,pos:"noun",d:"The belief that a king is chosen by God, so rebelling against him is a sin.",r:[["divus","god (Latin)"]],o:"",f:["divine","divinity","divinely"],m:["King James I taught the Divine Right of Kings","Grade 6 · Ambition"]},
 {w:"equivocation",t:3,pos:"noun",d:"Using ambiguous words to hide the truth or mislead, without telling a direct lie.",r:[["aequus","equal (Latin)"],["vocare","to call"]],o:"Calling two things by one name.",f:["equivocate","equivocator","unequivocal"],p:["To doubt th’equivocation of the fiend,","5.5"],m:["whose equivocation sounds reassuring but comes true in deadly ways","Find and fix · The witches"]},
 {w:"euphemism",t:3,pos:"noun",d:"A mild word used in place of a harsh or unpleasant one.",r:[["eu-","well (Greek)"],["pheme","speaking"]],o:"",f:["euphemistic","euphemistically","euphoria"],p:["He that’s coming / Must be provided for","1.5"],m:["Her euphemism ‘He that’s coming / Must be provided for’ makes murder sound like hospitality.","Find and fix · Lady Macbeth"]},
 {w:"hamartia",t:3,pos:"noun",d:"The tragic hero’s fatal flaw or error, which leads to his downfall.",r:[["hamartanein","to miss the mark (Greek)"]],o:"An archer missing the target.",f:[],m:["Shakespeare presents ambition as Macbeth’s hamartia","Grade 8 · Ambition"]},
 {w:"hyperbole",t:3,pos:"noun",d:"Deliberate exaggeration for effect.",r:[["hyper-","beyond (Greek)"],["ballein","to throw"]],o:"Throwing beyond the mark.",f:["hyperbolic","hyperbolically"],p:["Will all great Neptune’s ocean wash this blood","2.2"],m:["The hyperbole suggests that his guilt is bigger than all the seas","Paragraph builder · Guilt"]},
 {w:"iambic pentameter",t:3,pos:"noun",d:"A line of ten syllables in five da-DUM beats; the usual rhythm of Shakespeare’s nobles.",r:[["penta-","five (Greek)"],["metron","measure"]],o:"",f:["pentagon","metre","metronome"],p:["So foul and fair a day I have not seen.","1.3"],m:["She speaks in prose instead of the iambic pentameter she used in Act 1","Grade 6 · Guilt"]},
 {w:"imperative",t:3,pos:"noun / adjective",d:"A command: a verb that tells someone to do something.",r:[["imperare","to command (Latin)"]],o:"",f:["emperor","empire","imperious"],p:["Come thick night,","1.5"],m:["The imperative ‘unsex’ suggests","Paragraph builder · Lady Macbeth"]},
 {w:"Jacobean",t:3,pos:"adjective",d:"From the reign of King James I (1603–1625), when Macbeth was written.",r:[["Jacobus","James (Latin)"]],o:"",f:["Jacobite"],m:["Many in a Jacobean audience believed kings were chosen by God","Paragraph builder · Ambition"]},
 {w:"motif",t:3,pos:"noun",d:"An image or idea that keeps returning through a text.",r:[["movere","to move (Latin)"]],o:"Through French motif, a pattern that drives a piece.",f:["motive","motivate","motion"],m:["continues the motif of blood and water","Grade 8 · Guilt"]},
 {w:"paradox",t:3,pos:"noun",d:"A statement that seems to contradict itself but holds a truth.",r:[["para-","against (Greek)"],["doxa","belief"]],o:"",f:["paradoxical","paradoxically","orthodox"],p:["Fair is foul, and foul is fair,","1.1"],m:["The paradox of a helpless baby ‘striding’ the wind","Grade 8 · Ambition"]},
 {w:"pathetic fallacy",t:3,pos:"noun",d:"When the weather or setting reflects human feelings or events.",r:[["pathos","feeling (Greek)"],["fallere","to deceive (Latin)"]],o:"A ‘false’ feeling given to nature (John Ruskin’s term).",f:["sympathy","empathy","fallacy","fallible"],p:["dark night strangles the travelling lamp","2.4"],m:["The thunder and lightning that open the play work as pathetic fallacy","Find and fix · The witches"]},
 {w:"prophecy",t:3,pos:"noun",d:"A prediction of the future, often from a supernatural source.",r:[["pro-","before (Greek)"],["phanai","to speak"]],o:"",f:["prophesy (verb)","prophet","prophetic"],p:["He hath a heavenly gift of prophecy","4.3"],m:["Their prophecies in 1.3 offer Macbeth a future without telling him how to reach it","Find and fix · The witches"]},
 {w:"prose",t:3,pos:"noun",d:"Ordinary writing or speech without a regular rhythm, as opposed to verse.",r:[["prosa","straightforward (Latin)"]],o:"",f:["prosaic"],p:["Out, damned spot: out, I say.","5.1"],m:["She speaks in prose instead of the iambic pentameter she used in Act 1","Grade 6 · Guilt"]},
 {w:"regicide",t:3,pos:"noun",d:"The killing of a king.",r:[["rex, regis","king (Latin)"],["-cide","killing"]],o:"",f:["regal","reign","homicide","suicide"],m:["they would see a man knowingly choosing regicide as both criminal and sinful","Paragraph builder · Ambition"]},
 {w:"soliloquy",t:3,pos:"noun",d:"A speech in which a character, alone on stage, speaks their thoughts aloud.",r:[["solus","alone (Latin)"],["loqui","to speak"]],o:"",f:["soliloquise","solo","solitary","eloquent"],p:["Is this a dagger which I see before me,","2.1"],m:["In this soliloquy Macbeth lists the reasons not to kill Duncan","Grade 6 · Ambition"]},
 {w:"tragic hero",t:3,pos:"noun",d:"A great figure who falls because of a flaw, arousing pity and fear.",r:[["tragos","goat (Greek)"],["oide","song"]],o:"Greek tragoidia, ‘goat song’; the reason is still argued over.",f:["tragedy","tragic","tragically","tragedian"],m:["the flaw that makes a tragic hero fall","Grade 8 · Ambition"]},
 {w:"trochaic tetrameter",t:3,pos:"noun",d:"A line of four DUM-da beats; the witches’ chanting rhythm.",r:[["trochaios","running (Greek)"],["tetra-","four"]],o:"",f:["trochee","tetrahedron"],p:["Double, double toil and trouble;","4.1"],m:["Speaking in rhyming trochaic tetrameter, unlike the other characters","Find and fix · The witches"]}
];

/* ---------- state ---------- */
const W8={tool:["build","models","fix","words"].includes(lsGet("lf8-tool"))?lsGet("lf8-tool"):"build",
 pb:null,md:{i:0,hl:true,off:{}},fx:null,vc:{tier:0,cover:false,rev:{}},fo:null,gw:null,drag:null,noClick:false};
const W8TOOLS=[["build","Paragraph builder","Drag stems, quotations and analysis into order, then compare with the model","scale"],
 ["models","Grades 4, 6 and 8","One question, three answers side by side, with the differences marked","eye"],
 ["fix","Find and fix","Essays with deliberate mistakes to find and put right","sword"],
 ["words","Word explorer","Tier 2 and tier 3 words: roots, families and examples","letter"]];
const W8Y9=["build","models"];
const w8y9=()=>YR.get()===9;
const w8vis=()=>W8TOOLS.filter(t=>!(w8y9()&&W8Y9.includes(t[0])));
if(w8y9()&&W8Y9.includes(W8.tool))W8.tool="fix";
const w8box=id=>document.querySelector('.view:not([hidden]) [data-w8box="'+id+'"]');
function w8re(id){const b=w8box(id);if(b)b.innerHTML=W8R[id]()}
const w8say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.92;speechSynthesis.speak(u)}catch(e){}};

/* ================= PARAGRAPH BUILDER ================= */
function w8pbLoad(i){const P=W8PB[i],ids=P.p.map((_,k)=>String(k)).concat(P.d.map((_,k)=>"d"+k));
 W8.pb={i,placed:[],tray:shuffle(ids),checked:false,cmp:false,types:W8.pb?W8.pb.types:true}}
function w8piece(P,id){if(id[0]==="d"){const d=P.d[+id.slice(1)];return {k:/^Context/.test(d[1])?"c":/quotation/i.test(d[1])?"q":"a",t:d[0],why:d[1],decoy:true}}const p=P.p[+id];return {k:p[0],t:p[1]}}
function w8ok(pl,k){const id=pl[k];if(id[0]==="d")return false;let j=k-1;while(j>=0&&pl[j][0]==="d")j--;return j<0?+id===0:+pl[j]===+id-1}
function w8chip(P,id,where,idx){const c=w8piece(P,id),B=W8.pb,kd=W8KIND[c.k];let mark="";
 if(B.checked&&where==="para"){if(c.decoy)mark='<span class="w8mk no" aria-label="Does not belong">✕</span>';else mark=w8ok(B.placed,idx)?'<span class="w8mk ok" aria-label="Right place">✓</span>':'<span class="w8mk no" aria-label="Wrong place">✕</span>'}
 return '<li class="w8chip'+(B.types&&kd?" k-"+c.k:"")+'" data-w8chip="'+id+'" data-where="'+where+'" tabindex="0" role="button" aria-label="'+esc(c.t)+(where==="para"?". In your paragraph, position "+(idx+1)+". Press Enter to take it out; arrow keys to move it.":". Press Enter to add it to your paragraph.")+'">'+(B.types&&kd?'<span class="w8k">'+kd[0]+'</span>':'')+'<span class="w8t">'+esc(c.t)+'</span>'+mark+'</li>'}
function w8pbInner(){if(!W8.pb)w8pbLoad(0);const B=W8.pb,P=W8PB[B.i],n=P.p.length;
 const done=lsGet("lf8-pb-"+P.id)==="1";
 let h='<div class="w8chips" role="group" aria-label="Choose a paragraph">'+W8PB.map((x,k)=>'<button type="button" data-w8pbi="'+k+'" aria-pressed="'+(k===B.i)+'">'+esc(x.n)+(lsGet("lf8-pb-"+x.id)==="1"?' <span class="w8tick" aria-label="done">✓</span>':'')+'</button>').join("")+'</div>';
 h+='<p class="w8q"><span class="lab">The question</span>'+esc(P.q)+'</p>';
 h+='<p class="w8do"><b>Drag</b> the pieces into your paragraph, in order. Or <b>tap</b> a piece to add it, and tap it again to take it out. <b>Two pieces don’t belong:</b> leave them out.</p>';
 h+='<div class="w8pbgrid"><div class="w8zone w8para" data-w8zone="para"><p class="mono">Your paragraph <span>'+B.placed.filter(id=>id[0]!=="d").length+' of '+n+'</span></p><ol class="w8list">'+B.placed.map((id,k)=>w8chip(P,id,"para",k)).join("")+'</ol>'+(B.placed.length?'':'<p class="w8empty">Drop the first piece here. A paragraph usually starts with a sentence stem.</p>')+'</div>'+
  '<div class="w8zone w8tray" data-w8zone="tray"><p class="mono">Pieces</p><ul class="w8list">'+B.tray.map(id=>w8chip(P,id,"tray")).join("")+'</ul>'+(B.tray.length?'':'<p class="w8empty">All the pieces are in your paragraph. Are any of them out of place?</p>')+'</div></div>';
 h+='<div class="w8row"><button type="button" class="btn red" data-w8pb="check">Check my order</button><button type="button" class="btn" data-w8pb="cmp" aria-expanded="'+B.cmp+'">'+(B.cmp?"Hide the model":"Compare with the model")+'</button><button type="button" class="tog" data-w8pb="types" aria-pressed="'+B.types+'">Show piece types</button><button type="button" class="btn" data-w8pb="reset">Start again</button>'+(B.i<W8PB.length-1?'<button type="button" class="btn" data-w8pbi="'+(B.i+1)+'">Next paragraph →</button>':'')+'</div>';
 if(B.checked){const right=B.placed.filter((id,k)=>w8ok(B.placed,k)).length,dec=B.placed.filter(id=>id[0]==="d"),all=right===n&&!dec.length&&B.placed.length===n;
  h+='<div class="w8fb '+(all?"ok":"")+'" role="status">'+(all?'<p><b>That’s the model paragraph.</b> Every piece is in place, and you left out the two that don’t belong. Now open the model to see what each piece does.</p>':'<p><b>'+right+' of '+n+'</b> pieces follow on correctly from the piece before.'+(B.placed.length-dec.length<n?' Some pieces are still in the tray.':'')+(dec.length?'':' Pieces marked ✕ need to move.')+'</p>')+
  (dec.length?'<ul class="w8why">'+dec.map(id=>'<li><b>✕ ‘'+esc(w8piece(P,id).t)+'’</b> '+esc(w8piece(P,id).why)+'</li>').join("")+'</ul>':'')+
  (!dec.length&&B.placed.length>=n?'<p class="w8small">You left out both pieces that don’t belong. Open the model to see why.</p>':'')+'</div>'}
 if(B.cmp){h+='<div class="w8cmp"><div class="w8legend" aria-label="Key">'+Object.keys(W8KIND).map(k=>'<span class="k-'+k+'"><i></i>'+W8KIND[k][0]+'</span>').join("")+'</div>'+
  '<div class="w8two"><div><p class="lab">Your paragraph</p><p class="w8flow">'+(B.placed.length?B.placed.map(id=>{const c=w8piece(P,id);return '<span class="'+(c.decoy?"w8dec":"k-"+c.k)+'">'+esc(c.t)+'</span>'}).join(" "):'<em>Nothing yet.</em>')+'</p></div>'+
  '<div><p class="lab">The model</p><p class="w8flow">'+P.p.map(p=>'<span class="k-'+p[0]+'">'+esc(p[1])+'</span>').join(" ")+'</p>'+s8hearBtn(P.p.map(p=>p[1]).join(" "))+'</div></div>'+
  '<div class="w8box"><p class="lab">Why two pieces don’t belong</p><ul class="w8why">'+P.d.map(d=>'<li><b>‘'+esc(d[0])+'’</b> '+esc(d[1])+'</li>').join("")+'</ul></div>'+
  '<p class="w8small">Notice the pattern: <b>stem → point → stem → quotation → stem → analysis → context → link</b>. The stems do the joining, so the ideas can do the work.</p></div>'}
 return h}
function s8hearBtn(t){return 'speechSynthesis' in window?'<button type="button" class="btn w8hear" data-w8say="'+esc(t)+'">▶ Hear it</button>':''}
function w8pbMove(id,to,idx){const B=W8.pb;B.placed=B.placed.filter(x=>x!==id);B.tray=B.tray.filter(x=>x!==id);
 if(to==="para"){if(idx==null||idx>B.placed.length)idx=B.placed.length;B.placed.splice(idx,0,id)}else B.tray.push(id);
 B.checked=false;w8re("w8pb")}
function w8pbCheck(){const B=W8.pb,P=W8PB[B.i],n=P.p.length;B.checked=true;
 const all=B.placed.length===n&&B.placed.every((id,k)=>+id===k&&id[0]!=="d");if(all){lsSet("lf8-pb-"+P.id,"1")}w8re("w8pb");
 const f=w8box("w8pb");if(f){const fb=f.querySelector(".w8fb");if(fb&&fb.getBoundingClientRect().top>innerHeight)fb.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"})}}

/* drag, by pointer (mouse, pen or touch) */
document.addEventListener("pointerdown",ev=>{const c=ev.target.closest&&ev.target.closest(".w8chip");if(!c||ev.button>0)return;
 W8.drag={id:c.dataset.w8chip,from:c.dataset.where,x:ev.clientX,y:ev.clientY,el:c,on:false,pid:ev.pointerId}});
document.addEventListener("pointermove",ev=>{const D=W8.drag;if(!D||ev.pointerId!==D.pid)return;
 if(!D.on){if(Math.hypot(ev.clientX-D.x,ev.clientY-D.y)<7)return;D.on=true;const r=D.el.getBoundingClientRect();
  const g=D.el.cloneNode(true);g.classList.add("w8ghost");g.style.width=r.width+"px";g.removeAttribute("data-w8chip");document.body.appendChild(g);D.g=g;D.dx=ev.clientX-r.left;D.dy=ev.clientY-r.top;D.el.classList.add("w8src");
  D.ins=document.createElement("li");D.ins.className="w8ins";D.ins.setAttribute("aria-hidden","true")}
 ev.preventDefault();D.g.style.transform="translate("+(ev.clientX-D.dx)+"px,"+(ev.clientY-D.dy)+"px)";
 const under=document.elementFromPoint(ev.clientX,ev.clientY),z=under&&under.closest("[data-w8zone]");
 document.querySelectorAll(".w8zone.over").forEach(e=>e!==z&&e.classList.remove("over"));
 if(z){z.classList.add("over");if(z.dataset.w8zone==="para"){const ol=z.querySelector(".w8list"),items=[...ol.querySelectorAll(".w8chip")].filter(e=>e!==D.el);let before=null;for(const it of items){const r=it.getBoundingClientRect();if(ev.clientY<r.top+r.height/2){before=it;break}}
   ol.insertBefore(D.ins,before);D.idx=[...ol.children].filter(e=>e!==D.el).indexOf(D.ins)}else if(D.ins.parentNode)D.ins.remove();D.zone=z.dataset.w8zone}else{D.zone=null;if(D.ins.parentNode)D.ins.remove()}
 if(ev.clientY<60)scrollBy(0,-12);else if(ev.clientY>innerHeight-60)scrollBy(0,12)},{passive:false});
function w8dragEnd(ev){const D=W8.drag;if(!D)return;W8.drag=null;if(!D.on)return;
 if(D.g)D.g.remove();if(D.ins&&D.ins.parentNode)D.ins.remove();D.el.classList.remove("w8src");document.querySelectorAll(".w8zone.over").forEach(e=>e.classList.remove("over"));
 W8.noClick=true;setTimeout(()=>W8.noClick=false,60);
 if(D.zone==="para")w8pbMove(D.id,"para",D.idx);else if(D.zone==="tray"&&D.from==="para")w8pbMove(D.id,"tray");}
document.addEventListener("pointerup",w8dragEnd);document.addEventListener("pointercancel",w8dragEnd);
document.addEventListener("keydown",ev=>{const c=ev.target.closest&&ev.target.closest(".w8chip");if(!c)return;const id=c.dataset.w8chip,B=W8.pb;
 if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();w8pbMove(id,c.dataset.where==="tray"?"para":"tray");w8focus(id);return}
 if(c.dataset.where==="para"&&(ev.key==="ArrowUp"||ev.key==="ArrowDown")){ev.preventDefault();const i=B.placed.indexOf(id),j=i+(ev.key==="ArrowUp"?-1:1);if(j<0||j>=B.placed.length)return;w8pbMove(id,"para",j);w8focus(id)}});
function w8focus(id){const e=document.querySelector('.view:not([hidden]) [data-w8chip="'+id+'"]');if(e)try{e.focus({preventScroll:false})}catch(x){}}

/* ================= GRADES 4, 6 AND 8 ================= */
function w8mark(t){const off=W8.md.off,hl=W8.md.hl;return esc(t).replace(/\[([tqmcwi])\|([^\]]+)\]/g,(m,k,x)=>hl&&!off[k]?'<mark class="h-'+k+'" title="'+W8HL[k][0]+'">'+x+'</mark>':x)}
function w8count(t,k){return (t.match(new RegExp("\\["+k+"\\|","g"))||[]).length}
function w8words(t){return t.replace(/\[[a-z]\|/g,"").replace(/\]/g,"").split(/\s+/).filter(Boolean).length}
function w8modInner(){const M=W8.md,Q=W8MOD[M.i];
 let h='<div class="w8chips" role="group" aria-label="Choose a question">'+W8MOD.map((x,k)=>'<button type="button" data-w8mdi="'+k+'" aria-pressed="'+(k===M.i)+'">'+esc(x.n)+'</button>').join("")+'</div>';
 h+='<p class="w8q"><span class="lab">The question · 30 marks + 4 for AO4</span>'+esc(Q.q)+'</p>';
 h+='<p class="w8do">The same part of each answer: the opening and the first main paragraph. Read across a row of colour to see what changes from grade to grade.</p>';
 h+='<div class="w8row"><button type="button" class="tog" data-w8md="hl" aria-pressed="'+M.hl+'">Highlight the differences</button>'+(M.hl?'<span class="w8legend" role="group" aria-label="Choose what to highlight">'+Object.keys(W8HL).map(k=>'<button type="button" class="h-'+k+'" data-w8hk="'+k+'" aria-pressed="'+!M.off[k]+'" title="'+esc(W8HL[k][2])+'"><i></i>'+W8HL[k][0]+'</button>').join("")+'</span>':'')+'</div>';
 h+='<div class="w8grades">'+[4,6,8].map(g=>{const A=Q.a[g];return '<article class="w8grade g'+g+'"><header><span class="w8gn">'+g+'</span><div><p class="mono">Grade '+g+'</p><p class="w8gh">'+esc(A.h)+'</p></div></header><p class="w8ans">'+w8mark(A.t)+'</p><div class="w8up"><p class="lab">'+(g===8?"What makes it a grade 8":"What holds it here")+'</p><ul>'+A.up.map(u=>'<li>'+esc(u)+'</li>').join("")+'</ul></div></article>'}).join("")+'</div>';
 h+='<div class="w8box"><p class="lab">At a glance</p><table class="w8tab"><thead><tr><th scope="col">In this section</th><th scope="col">Grade 4</th><th scope="col">Grade 6</th><th scope="col">Grade 8</th></tr></thead><tbody>'+
  '<tr><th scope="row">Words</th>'+[4,6,8].map(g=>'<td>'+w8words(Q.a[g].t)+'</td>').join("")+'</tr>'+
  Object.keys(W8HL).map(k=>'<tr><th scope="row"><span class="w8sw h-'+k+'"></span>'+W8HL[k][0]+'</th>'+[4,6,8].map(g=>{const n=w8count(Q.a[g].t,k);return '<td><span class="w8bar h-'+k+'" style="--n:'+n+'"></span>'+n+'</td>'}).join("")+'</tr>').join("")+
  '</tbody></table><p class="w8small">Longer is not the point. Grade 8 does more with each quotation: a method named and explained, an idea weighed, a link made.</p></div>';
 h+='<p class="w8small">Grades are a guide: AQA marks the whole answer against levels, not single paragraphs. Use these to see the difference, not as a template to learn by heart.</p>';
 return h}

/* ================= FIND AND FIX ================= */
function w8fxLoad(i){W8.fx={i,flag:{},act:null,checked:false,shown:false}}
function w8fxSents(E){const L=[];E.p.forEach((para,pi)=>para.forEach((s,si)=>L.push({id:pi+"-"+si,s})));return L}
/* a saved best is "score/total"; anything else (a doctored file, a hand edit) counts as no best */
function w8fxBest(id){const v=lsGet("lf8-fix-"+id);return v&&/^\d{1,3}\/\d{1,3}$/.test(v)?v:""}
/* the saved score: mistakes found, less one for each fine sentence flagged (never below 0) */
function w8fxScore(F,S){const found=S.filter(x=>x.s[1]&&F.flag[x.id]).length,wrong=S.filter(x=>!x.s[1]&&F.flag[x.id]).length;return Math.max(0,found-wrong)}   /* only flags with a kind chosen count: "Show all" fills the rest with "" */
function w8fxInner(){if(!W8.fx)w8fxLoad(0);const F=W8.fx,E=W8FIX[F.i],S=w8fxSents(E),errs=S.filter(x=>x.s[1]);
 let h='<div class="w8chips" role="group" aria-label="Choose an essay">'+W8FIX.map((x,k)=>'<button type="button" data-w8fxi="'+k+'" aria-pressed="'+(k===F.i)+'">'+esc(x.n)+(w8fxBest(x.id)?' <span class="w8tick">'+esc(w8fxBest(x.id))+'</span>':'')+'</button>').join("")+'</div>';
 h+='<p class="w8q"><span class="lab">The question</span>'+esc(E.q)+'</p>';
 h+='<p class="w8do">This answer has <b>'+errs.length+' mistakes</b>. Tap a sentence you think is wrong, then choose the kind of mistake. When you have found them all, press <b>Check</b>.</p>';
 h+='<details class="w8types"><summary>The kinds of mistake</summary><ul>'+Object.keys(W8FT).map(k=>'<li><b>'+W8FT[k][0]+'.</b> '+W8FT[k][1]+'</li>').join("")+'</ul></details>';
 h+='<div class="w8essay">'+E.p.map((para,pi)=>'<p>'+para.map((s,si)=>{const id=pi+"-"+si,fl=F.flag[id],cls=["w8s"];if(fl!=null)cls.push("flag");if(F.act===id)cls.push("act");
   if(F.checked){if(s[1]&&fl!=null)cls.push("found");else if(s[1])cls.push("missed");else if(fl!=null)cls.push("wrongflag")}
   return '<button type="button" class="'+cls.join(" ")+'" data-w8s="'+id+'" aria-pressed="'+(fl!=null)+'">'+esc(s[0])+(fl?'<span class="w8tag">'+W8FT[fl][0]+'</span>':'')+'</button>'}).join(" ")+'</p>').join("")+'</div>';
 if(F.act&&!F.checked){const s=S.find(x=>x.id===F.act).s;h+='<div class="w8pick" role="group" aria-label="What kind of mistake?"><p class="lab">What kind of mistake is it?</p><p class="w8picked">‘'+esc(s[0].length>90?s[0].slice(0,88)+"…":s[0])+'’</p><div class="w8chips">'+Object.keys(W8FT).map(k=>'<button type="button" data-w8ft="'+k+'" aria-pressed="'+(F.flag[F.act]===k)+'" title="'+esc(W8FT[k][1])+'">'+W8FT[k][0]+'</button>').join("")+'<button type="button" data-w8ft="" class="w8unflag">Not a mistake after all</button></div></div>'}
 const nf=Object.keys(F.flag).length;
 h+='<div class="w8row">'+(F.checked?'<button type="button" class="btn" data-w8fx="again">Try again</button>':'<button type="button" class="btn red" data-w8fx="check"'+(nf?'':' disabled')+'>Check ('+nf+' flagged)</button>')+'<button type="button" class="btn" data-w8fx="show">Show all the mistakes</button>'+(F.i<W8FIX.length-1?'<button type="button" class="btn" data-w8fxi="'+(F.i+1)+'">Next essay →</button>':'')+'</div>';
 if(F.checked){const found=errs.filter(x=>F.flag[x.id]!=null),typed=errs.filter(x=>F.flag[x.id]===x.s[1]),wrong=S.filter(x=>!x.s[1]&&F.flag[x.id]!=null);
  h+='<div class="w8fb'+(found.length===errs.length&&!wrong.length?" ok":"")+'" role="status"><p><b>You found '+found.length+' of '+errs.length+'</b>, and named '+typed.length+' correctly.'+(wrong.length?' '+wrong.length+' of your flags '+(wrong.length===1?"was a sentence that is":"were sentences that are")+' fine.':'')+(wrong.length&&!F.shown?' That makes your score <b>'+w8fxScore(F,S)+' out of '+errs.length+'</b>, because each fine sentence you flagged takes one off.':'')+'</p></div>';
  h+='<ol class="w8fixes">'+errs.map(x=>{const s=x.s,fl=F.flag[x.id];return '<li class="'+(fl!=null?"got":"miss")+'"><p class="w8bad"><span class="mono">'+(fl!=null?"Found":"Missed")+' · '+W8FT[s[1]][0]+(fl&&fl!==s[1]?' (you said: '+W8FT[fl][0]+')':'')+'</span><span class="w8strike">'+esc(s[0])+'</span></p><p class="w8whyx">'+esc(s[2])+'</p>'+
   '<label class="w8your"><span class="mono">Your fix</span><textarea rows="2" data-w8fixta="'+E.id+"-"+x.id+'">'+esc(lsGet("lf8-fixta-"+E.id+"-"+x.id)||"")+'</textarea></label><details class="w8good"><summary>Show a fix</summary><p>'+esc(s[3])+'</p></details></li>'}).join("")+'</ol>';
  if(wrong.length)h+='<div class="w8box"><p class="lab">These sentences were fine</p><ul class="w8why">'+wrong.map(x=>'<li><b>‘'+esc(x.s[0])+'’</b> '+esc(x.s[2]||"This sentence does its job.")+'</li>').join("")+'</ul></div>'}
 return h}

/* ================= WORD EXPLORER ================= */
function w8vocInner(){const V=W8.vc;
 let h='<div class="w8row w8vtools"><span class="seg" role="group" aria-label="Which words">'+[[0,"All"],[2,"Tier 2"],[3,"Tier 3"]].map(([k,l])=>'<button type="button" data-w8vt="'+k+'" aria-pressed="'+(V.tier===k)+'">'+l+'</button>').join("")+'</span>'+
  '<label class="w8search"><span class="sr-only">Search the words</span><input type="search" data-w8vq placeholder="Search words, roots or meanings" autocomplete="off"></label>'+
  '<button type="button" class="tog" data-w8v="cover" aria-pressed="'+V.cover+'">Cover the words</button></div>';
 h+='<div class="w8two w8tiers"><p><b>Tier 2</b> words are for thinking and writing about any text: <em>ambiguous</em>, <em>juxtapose</em>, <em>culpable</em>. They make your explanations precise.</p><p><b>Tier 3</b> words belong to literature and to this play: <em>soliloquy</em>, <em>regicide</em>, <em>hamartia</em>. Use them to name what Shakespeare does.</p></div>';
 if(V.cover)h+='<p class="w8do">Read the meaning and the roots. Can you name the word? Tap <b>Show the word</b> to check.</p>';
 const VL=W8VOC.filter(v=>!V.tier||v.t===V.tier);if(!VL.some(v=>W8VOC.indexOf(v)===V.k))V.k=W8VOC.indexOf(VL[0]);
 h+='<div class="w8vx'+(V.all?" all":"")+'"><div class="w8vix"><ol aria-label="The words">'+VL.map((v,i)=>{const k=W8VOC.indexOf(v);return '<li data-w8vi="'+k+'"><button type="button" class="t'+v.t+'" data-w8vgo="'+k+'"'+(k===V.k?' aria-current="true"':"")+'>'+(V.cover&&!V.rev[k]?"Word "+(i+1):esc(v.w))+'</button></li>'}).join("")+'</ol><button type="button" class="small-btn" data-w8vall aria-pressed="'+!!V.all+'">'+(V.all?"One word at a time":"Show all "+VL.length+" cards")+'</button></div>'+
  '<div class="w8vgrid">'+VL.map((v,i)=>{const k=W8VOC.indexOf(v),hid=V.cover&&!V.rev[k];
  return '<article class="w8v t'+v.t+(k===V.k?" cur":"")+'" data-w8vk="'+k+'" data-hay="'+esc((v.w+" "+v.d+" "+v.f.join(" ")+" "+v.r.map(r=>r.join(" ")).join(" ")+" "+v.pos).toLowerCase())+'"><header><span class="w8tier">Tier '+v.t+'</span>'+(hid?'<button type="button" class="w8vrev" data-w8vrev="'+k+'">Show the word</button>':'<h3>'+esc(v.w)+'</h3>')+'<span class="w8pos">'+esc(v.pos)+'</span></header>'+
   '<p class="w8def">'+esc(v.d)+'</p><div class="w8roots" aria-label="Roots">'+v.r.map(r=>'<span><b>'+esc(r[0])+'</b><i>'+esc(r[1])+'</i></span>').join('<span class="w8plus" aria-hidden="true">+</span>')+'</div>'+(v.o?'<p class="w8orig">'+esc(v.o)+'</p>':'')+
   (hid?'':'<p class="w8fam"><span class="mono">Word family</span>'+(v.f.length?v.f.map(f=>'<span>'+esc(f)+'</span>').join(""):'<em>No close relatives in English.</em>')+'</p>'+
   (v.p?'<blockquote class="w8ex play"><span class="mono">In the play · '+v.p[1]+'</span>‘'+esc(v.p[0].replace(/[,;:]$/,""))+'’</blockquote>':'')+
   (v.m?'<blockquote class="w8ex model"><span class="mono">In a model · '+esc(v.m[1])+'</span>…'+esc(v.m[0].replace(/\.$/,""))+'…</blockquote>':'')+
   '<button type="button" class="w8say" data-w8say="'+esc(v.w)+'" aria-label="Hear ‘'+esc(v.w)+'’">▶ Say it</button>')+'<div class="w8vnav">'+(i?'<button type="button" class="btn" data-w8vgo="'+W8VOC.indexOf(VL[i-1])+'">← Back</button>':"")+(i<VL.length-1?'<button type="button" class="btn red" data-w8vgo="'+W8VOC.indexOf(VL[i+1])+'">Next word →</button>':"")+'</div></article>'}).join("")+'</div></div><p class="w8empty" data-w8none hidden>No words match that search.</p>';
 return h}
function w8vGo(k,focus){W8.vc.k=k;const v=document.querySelector(".view:not([hidden]) .w8vx");if(!v)return;v.querySelectorAll(".w8v").forEach(a=>a.classList.toggle("cur",+a.dataset.w8vk===k));
 v.querySelectorAll("[data-w8vi] button").forEach(b=>{if(+b.dataset.w8vgo===k)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")});
 if(focus){const c=v.querySelector(".w8v.cur");c.tabIndex=-1;c.focus({preventScroll:true});const y=c.getBoundingClientRect();if(y.top<70||y.top>innerHeight-160)c.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"})}}
function w8vFilter(q){q=q.trim().toLowerCase();let n=0;document.querySelectorAll('.view:not([hidden]) [data-w8box="w8voc"] .w8v').forEach(a=>{const on=!q||a.dataset.hay.includes(q);a.hidden=!on;const li=document.querySelector('.view:not([hidden]) [data-w8vi="'+a.dataset.w8vk+'"]');if(li)li.hidden=!on;if(on)n++});
 const c=document.querySelector(".view:not([hidden]) .w8v.cur");if(c&&c.hidden){const f=document.querySelector(".view:not([hidden]) .w8v:not([hidden])");if(f)w8vGo(+f.dataset.w8vk)}const e=document.querySelector('.view:not([hidden]) [data-w8none]');if(e)e.hidden=n>0}

const W8R={w8pb:w8pbInner,w8mod:w8modInner,w8fix:w8fxInner,w8voc:w8vocInner};
const W8BOX={build:"w8pb",models:"w8mod",fix:"w8fix",words:"w8voc"};

/* ================= THE WORKSHOP VIEW ================= */
function renderW8(){const b=$("#w8-body");if(!b)return;if(w8y9()&&W8Y9.includes(W8.tool))W8.tool="fix";const T=W8TOOLS.find(t=>t[0]===W8.tool);
 b.innerHTML='<div class="arc-top"><div><h2>Practise your writing.</h2><p>'+(w8y9()?'Three tools for the step from knowing the play to writing about it: fix mistakes, own the words, and set a line as a poster.':'Five tools for the step from knowing the play to writing about it: build a paragraph, compare grades, fix mistakes, own the words, and set a line as a poster.')+'</p></div></div>'+
 '<div class="w8tools" role="tablist" aria-label="Workshop tools">'+w8vis().map(t=>'<button type="button" role="tab" class="w8tool" data-w8tool="'+t[0]+'" aria-selected="'+(t[0]===W8.tool)+'">'+G(t[3])+'<b>'+t[1]+'</b><span>'+t[2]+'</span></button>').join("")+'</div>'+
 w8fr('<section class="w8main" aria-label="'+esc(T[1])+'"><h3 class="w8h">'+T[1]+'</h3><div data-w8box="'+W8BOX[W8.tool]+'">'+W8R[W8BOX[W8.tool]]()+'</div></section>')}
/* First reading: the essays, models and word examples draw on the whole play, so the tool sits under a cover until the play is read */
function w8fr(h){return frMore()?frCover(h,"The Workshop’s essays and examples draw on the whole play, to the last scene.","workshop",frReadOn()):h}
function w8setTool(t,scroll){if(w8y9()&&W8Y9.includes(t))t="fix";W8.tool=t;lsSet("lf8-tool",t);if(S.view==="workshop"){renderW8();setHash(true);if(scroll){const m=document.querySelector(".w8main");if(m){const top=m.getBoundingClientRect().top+scrollY-(cx4BarH()||46)-12;scrollTo({top,behavior:calm()?"auto":"smooth"})}}}else{scrollTo({top:0});setView("workshop")}}

/* ================= HIDDEN FOURS ================= */
function w8foLoad(i){const P=W8FOURS[i];W8.fo={i,items:shuffle(P.g.flatMap((g,gi)=>g[2].map(t=>({t,gi})))),sel:[],solved:[],mist:0,tried:[],msg:"",over:false,last:null,def:false,why:"",alt:[]}}
function renderFours(){const m=$("#qz-main");if(!m)return;if(!W8.fo)w8foLoad(0);const F=W8.fo,P=W8FOURS[F.i],left=4-F.mist;
 const order=F.over?F.solved.concat([0,1,2,3].filter(g=>!F.solved.includes(g))):F.solved;
 let h='<div class="qz-card w8fo"><div class="wg-top"><p class="qz-kind">Hidden fours · '+esc(P.n)+'</p><span class="mono">Puzzle '+(F.i+1)+' of '+W8FOURS.length+'</span></div>'+
  '<p class="w8do">Sixteen tiles hide four groups of four. Choose four that belong together and press <b>Submit</b>. Watch for traps: some tiles seem to fit two groups.</p>'+
  '<div class="w8fopick" role="group" aria-label="Choose a puzzle">'+W8FOURS.map((p,k)=>{const r=lsGet("lf8-fours-"+k);return '<button type="button" data-w8foi="'+k+'" aria-pressed="'+(k===F.i)+'" title="'+esc(p.n)+'">'+(k+1)+(r!=null?'<i class="'+(r==="x"?"lost":"won")+'" aria-label="'+(r==="x"?"tried":"solved")+'"></i>':'')+'</button>'}).join("")+'</div>'+
  '<div class="w8fogrid">'+order.map(gi=>{const g=P.g[gi];return '<div class="w8fosolved l'+(gi+1)+(F.solved.includes(gi)?"":" shown")+(F.fresh===gi||(!F.solved.includes(gi)&&F.fresh==="all")?" fresh":"")+'"><b>'+esc(g[0])+'</b><span>'+g[2].map(esc).join(" · ")+'</span><em>'+esc(g[1])+'</em></div>'}).join("")+
  (F.over?'':F.items.filter(x=>!F.solved.includes(x.gi)).map(x=>'<button type="button" class="w8tile" data-w8tile="'+esc(x.t)+'" aria-pressed="'+F.sel.includes(x.t)+'">'+esc(x.t)+'</button>').join(""))+'</div>';
 h+='<div class="w8fomsg" role="status" aria-live="polite">'+(F.msg?esc(F.msg):"")+'</div>';
 /* a defended alternative: after a wrong four, the pupil may say what links them; a reason of three words or more is accepted and the mistake is given back */
 if(!F.over&&F.last)h+=F.def?'<div class="w8fodef"><label for="w8fowhy">What links <b>'+F.last.map(esc).join(" · ")+'</b>? Say it in a sentence.</label><textarea id="w8fowhy" data-w8fowhy rows="2" placeholder="These four all …">'+esc(F.why)+'</textarea><div class="w8forow"><button type="button" class="btn red" data-w8fo="accept">Accept my group</button><button type="button" class="btn" data-w8fo="nodef">Never mind</button></div></div>'
  :'<div class="w8forow"><button type="button" class="btn" data-w8fo="defend">I can defend this four</button></div>';
 if(F.alt.length)h+='<div class="w8foalt"><p class="mono">Your defended groups</p><ul>'+F.alt.map(a=>'<li><b>'+a.t.map(esc).join(" · ")+'</b><span>'+esc(a.why)+'</span></li>').join("")+'</ul><p class="w8fonote">Accepted: a link you can defend from the play is a good answer too. The puzzle’s own four groups are still there to find.</p></div>';
 if(!F.over)h+='<div class="w8forow"><span class="w8mist" aria-label="'+left+' mistakes left">Mistakes left '+'<i class="on"></i>'.repeat(left)+'<i></i>'.repeat(F.mist)+'</span><span class="spacer"></span><button type="button" class="btn" data-w8fo="shuffle">Shuffle</button><button type="button" class="btn" data-w8fo="clear"'+(F.sel.length?'':' disabled')+'>Deselect</button><button type="button" class="btn red" data-w8fo="submit"'+(F.sel.length===4?'':' disabled')+'>Submit</button></div>';
 else h+='<div class="w8forow"><p class="w8foend">'+(F.solved.length===4?(F.mist===0?"Perfect: no mistakes. ":"Solved, with "+F.mist+" mistake"+(F.mist===1?"":"s")+". "):"Out of mistakes. Here are the four groups. ")+'Read the notes: they explain each link.</p><span class="spacer"></span><button type="button" class="btn" data-w8foi="'+F.i+'">Play again</button>'+(F.i<W8FOURS.length-1?'<button type="button" class="btn red" data-w8foi="'+(F.i+1)+'">Next puzzle →</button>':'')+'</div>';
 m.innerHTML=h+'</div>';F.fresh=null}
function w8foSubmit(){const F=W8.fo,P=W8FOURS[F.i];if(F.sel.length!==4)return;const key=F.sel.slice().sort().join("|");
 if(F.tried.includes(key)){F.msg="You have tried those four already.";return renderFours()}F.tried.push(key);
 const gis=F.sel.map(t=>F.items.find(x=>x.t===t).gi),cnt={};gis.forEach(g=>cnt[g]=(cnt[g]||0)+1);const best=Math.max(...Object.values(cnt));
 if(best===4){F.solved.push(gis[0]);F.sel=[];F.fresh=gis[0];F.msg="Yes: "+P.g[gis[0]][0]+".";if(F.solved.length===4){F.over=true;lsSet("lf8-fours-"+F.i,String(F.mist))}}
 else{F.mist++;F.last=F.sel.slice();F.def=false;F.why="";F.msg=best===3?"One away…":"Not a group.";if(F.mist>=4){F.over=true;F.sel=[];F.msg="Out of mistakes.";F.fresh="all";if(lsGet("lf8-fours-"+F.i)==null)lsSet("lf8-fours-"+F.i,"x")}}
 renderFours()}

/* ================= GUESS WHO? ================= */
const w8gwYes=(c,q)=>!!(W8GWF[c]&&W8GWF[c][q]);
function w8gwNew(mode){mode=mode||(W8.gw&&W8.gw.mode)||"ask";
 W8.gw=mode==="ask"?{mode,secret:W8GWC[rnd(W8GWC.length)][0],down:[],asked:[],guessing:false,over:false,wrong:0,msg:""}:{mode,cand:W8GWC.map(c=>c[0]),asked:[],cur:null,over:false,final:null,check:null};
 if(mode==="ai")w8gwNext()}
function w8gwNext(){const G=W8.gw,used=new Set(G.asked.map(a=>a[0]));let best=null,bs=99;
 W8GWQ.forEach(([q])=>{if(used.has(q))return;const y=G.cand.filter(c=>w8gwYes(c,q)).length,n=G.cand.length-y;if(!y||!n)return;const s=Math.max(y,n)+Math.random()*.5;if(s<bs){bs=s;best=q}});
 G.cur=best;if(!best){G.final=G.cand.length===1?G.cand[0]:null;if(!G.cand.length)G.final="none"}}
function w8gwCard(id,cls,attr){const c=W8GWC.find(x=>x[0]===id);return '<button type="button" class="w8gwc '+cls+'" '+attr+'><span class="w8gwg">'+G(c[2])+'</span><b>'+esc(c[1])+'</b></button>'}
function w8gwFacts(id){const F=W8GWF[id]||{};return '<ul class="w8gwfacts">'+W8GWQ.map(([q,t])=>F[q]?'<li><b>'+esc(t.replace(/^(Is|Does) your character /,"").replace(/\?$/,""))+'</b> '+esc(F[q])+'</li>':'').join("")+'</ul>'}
function renderGuess(){const m=$("#qz-main");if(!m)return;if(!W8.gw)w8gwNew("ask");const Gw=W8.gw,nm2=id=>W8GWC.find(c=>c[0]===id)[1];
 let h='<div class="qz-card w8gw"><div class="wg-top"><p class="qz-kind">Guess who?</p><span class="seg" role="group" aria-label="Who asks?"><button type="button" data-w8gwm="ask" aria-pressed="'+(Gw.mode==="ask")+'">You ask</button><button type="button" data-w8gwm="ai" aria-pressed="'+(Gw.mode==="ai")+'">I ask</button></span></div>';
 if(Gw.mode==="ask"){
  h+='<p class="w8do">I have picked one of these sixteen characters. Ask yes-or-no questions, then <b>tap a card to flip it down</b> when the answer rules that character out. Use what you know about the play. When you are sure, press <b>Make a guess</b>.</p>';
  h+='<div class="w8gwlay"><div class="w8gwboard'+(Gw.guessing?" guessing":"")+'">'+W8GWC.map(c=>{const dn=Gw.down.includes(c[0]),win=Gw.over&&c[0]===Gw.secret;return w8gwCard(c[0],(dn?"down":"")+(win?" win":""),'data-w8gwc="'+c[0]+'" aria-pressed="'+dn+'"'+(Gw.over?' disabled':'')+' aria-label="'+esc(c[1])+(dn?", flipped down":"")+(Gw.guessing?". Tap to guess.":"")+'"')}).join("")+'</div>';
  h+='<div class="w8gwside">';
  if(Gw.over){h+='<div class="w8fb ok" role="status"><p><b>It was '+esc(nm2(Gw.secret))+'.</b> You got there with '+Gw.asked.length+' question'+(Gw.asked.length===1?"":"s")+(Gw.wrong?' and '+Gw.wrong+' wrong guess'+(Gw.wrong===1?"":"es"):'')+'.</p></div><p class="lab">The evidence</p>'+w8gwFacts(Gw.secret)+'<div class="w8row"><button type="button" class="btn red" data-w8gw="new">Play again</button></div>'}
  else{h+=(Gw.msg?'<p class="w8fomsg" role="status">'+esc(Gw.msg)+'</p>':'')+'<p class="lab">Ask a question <span class="mono">'+Gw.asked.length+' asked</span></p><div class="w8gwqs">'+W8GWQ.map(([q,t])=>{const a=Gw.asked.find(x=>x[0]===q);return '<button type="button" data-w8gwq="'+q+'"'+(a?' disabled class="asked '+(a[1]?"y":"n")+'"':'')+'>'+esc(t)+(a?' <b>'+(a[1]?"Yes":"No")+'</b>':'')+'</button>'}).join("")+'</div>'+
   '<div class="w8row"><button type="button" class="btn red" data-w8gw="guess" aria-pressed="'+Gw.guessing+'">'+(Gw.guessing?"Cancel guess":"Make a guess")+'</button><button type="button" class="btn" data-w8gw="flip"'+(Gw.asked.length?'':' disabled')+'>Flip down for me</button><button type="button" class="btn" data-w8gw="new">New character</button></div>'+(Gw.guessing?'<p class="w8do"><b>Tap the card</b> you think it is.</p>':'')}
  h+='</div></div>'}
 else{
  h+='<p class="w8do">Choose one of these characters and keep it in your head (or write it down). I will ask yes-or-no questions and try to find it. Answer truthfully, from the play.</p>';
  h+='<div class="w8gwlay"><div class="w8gwboard">'+W8GWC.map(c=>{const out=!Gw.cand.includes(c[0])&&!(Gw.over&&Gw.final==="none"&&!Gw.check);return w8gwCard(c[0],(out?"down":"")+(Gw.check===c[0]?" win":""),(Gw.over&&!Gw.check&&Gw.final!==null&&!Gw.found?'data-w8gwmine="'+c[0]+'"':'disabled')+' aria-label="'+esc(c[1])+(out?", ruled out":"")+'"')}).join("")+'</div><div class="w8gwside">';
  const ans=Gw.asked.map(a=>'<li>'+esc(W8GWQ.find(q=>q[0]===a[0])[1])+' <b>'+(a[1]?"Yes":"No")+'</b></li>').join("");
  if(!Gw.over&&Gw.cur){h+='<p class="lab">Question '+(Gw.asked.length+1)+'</p><p class="w8gwask">'+esc(W8GWQ.find(q=>q[0]===Gw.cur)[1])+'</p><div class="w8row"><button type="button" class="btn red" data-w8gwa="1">Yes</button><button type="button" class="btn" data-w8gwa="0">No</button></div><p class="w8small">'+Gw.cand.length+' characters still possible.</p>'}
  else if(!Gw.over&&Gw.final&&Gw.final!=="none"){h+='<p class="lab">My guess</p><p class="w8gwask">Is it '+esc(nm2(Gw.final))+'?</p><div class="w8row"><button type="button" class="btn red" data-w8gwy="1">Yes</button><button type="button" class="btn" data-w8gwy="0">No</button></div>'}
  else if(Gw.over&&Gw.found){h+='<div class="w8fb ok" role="status"><p><b>'+esc(nm2(Gw.final))+'!</b> I found it in '+Gw.asked.length+' questions.</p></div><p class="lab">Check the evidence</p>'+w8gwFacts(Gw.final)}
  else if(Gw.over&&Gw.check){const id=Gw.check,miss=Gw.asked.filter(a=>w8gwYes(id,a[0])!==!!a[1]);
   h+='<div class="w8fb" role="status"><p><b>You were thinking of '+esc(nm2(id))+'.</b> '+(miss.length?'The play disagrees with '+miss.length+' of your answers:':'Your answers all fit, so I should have found it. Sorry!')+'</p></div>'+(miss.length?'<ul class="w8gwfacts">'+miss.map(a=>{const q=W8GWQ.find(x=>x[0]===a[0]);return '<li><b>'+esc(q[1])+'</b> You said '+(a[1]?"yes":"no")+'; the play says '+(a[1]?"no.":"yes. "+esc(W8GWF[id][a[0]]))+'</li>'}).join("")+'</ul>':'')}
  else{h+='<div class="w8fb" role="status"><p><b>No one fits all of those answers.</b> Tap the card you were thinking of, and I’ll show you which answer the play disagrees with.</p></div>'}
  if(ans)h+='<details class="w8gwlog"'+(Gw.over?' open':'')+'><summary>Your answers</summary><ol>'+ans+'</ol></details>';
  h+='<div class="w8row"><button type="button" class="btn" data-w8gw="new">Start again</button></div></div></div>'}
 m.innerHTML=h+'</div>'}

/* ================= CLICKS (window capture, before the older handlers) ================= */
window.addEventListener("click",ev=>{const t=ev.target;if(!t.closest)return;let el;
 const stop=()=>{ev.stopPropagation();ev.stopImmediatePropagation()};
 if(W8.noClick&&t.closest(".w8chip")){stop();ev.preventDefault();return}
 if((el=t.closest("[data-w8tool]"))){stop();w8setTool(el.dataset.w8tool,true);return}
 if((el=t.closest("[data-w8say]"))){stop();w8say(el.dataset.w8say);return}
 /* builder */
 if((el=t.closest(".w8chip"))){stop();w8pbMove(el.dataset.w8chip,el.dataset.where==="tray"?"para":"tray");return}
 if((el=t.closest("[data-w8pbi]"))){stop();w8pbLoad(+el.dataset.w8pbi);w8re("w8pb");return}
 if((el=t.closest("[data-w8pb]"))){stop();const a=el.dataset.w8pb,B=W8.pb;if(a==="check")w8pbCheck();else{if(a==="cmp")B.cmp=!B.cmp;else if(a==="types")B.types=!B.types;else if(a==="reset")w8pbLoad(B.i);w8re("w8pb")}return}
 /* models */
 if((el=t.closest("[data-w8mdi]"))){stop();W8.md.i=+el.dataset.w8mdi;w8re("w8mod");return}
 if((el=t.closest("[data-w8md]"))){stop();W8.md.hl=!W8.md.hl;w8re("w8mod");return}
 if((el=t.closest("[data-w8hk]"))){stop();const k=el.dataset.w8hk;W8.md.off[k]=!W8.md.off[k];w8re("w8mod");return}
 /* find and fix */
 if((el=t.closest("[data-w8fxi]"))){stop();w8fxLoad(+el.dataset.w8fxi);w8re("w8fix");return}
 if((el=t.closest("[data-w8s]"))){stop();const F=W8.fx,id=el.dataset.w8s;if(F.checked)return;if(F.act===id&&F.flag[id]!=null){F.act=null}else{if(F.flag[id]==null)F.flag[id]="";F.act=id}w8re("w8fix");const p=w8box("w8fix")&&w8box("w8fix").querySelector(".w8pick");if(p&&p.getBoundingClientRect().bottom>innerHeight)p.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"});return}
 if((el=t.closest("[data-w8ft]"))){stop();const F=W8.fx,k=el.dataset.w8ft;if(!F.act)return;if(k==="")delete F.flag[F.act];else F.flag[F.act]=k;F.act=null;w8re("w8fix");return}
 if((el=t.closest("[data-w8fx]"))){stop();const F=W8.fx,a=el.dataset.w8fx,E=W8FIX[F.i];
  if(a==="check"){F.checked=true;F.act=null;const S=w8fxSents(E),n=S.filter(x=>x.s[1]).length,sc=w8fxScore(F,S),prev=w8fxBest(E.id),pn=prev?+prev.split("/")[0]:-1;if(sc>pn)lsSet("lf8-fix-"+E.id,sc+"/"+n)}
  else if(a==="again")w8fxLoad(F.i);else if(a==="show"){w8fxSents(E).forEach(x=>{if(x.s[1]&&F.flag[x.id]==null)F.flag[x.id]=""});F.checked=true;F.shown=true;F.act=null}
  w8re("w8fix");return}
 /* words */
 if((el=t.closest("[data-w8vgo]"))){stop();w8vGo(+el.dataset.w8vgo,true);return}
 if(t.closest("[data-w8vall]")){stop();W8.vc.all=!W8.vc.all;w8re("w8voc");return}
 if((el=t.closest("[data-w8vt]"))){stop();W8.vc.tier=+el.dataset.w8vt;w8re("w8voc");return}
 if((el=t.closest("[data-w8v]"))){stop();W8.vc.cover=!W8.vc.cover;W8.vc.rev={};w8re("w8voc");return}
 if((el=t.closest("[data-w8vrev]"))){stop();W8.vc.rev[+el.dataset.w8vrev]=true;const k=+el.dataset.w8vrev;w8re("w8voc");const a=document.querySelector('.view:not([hidden]) [data-w8vk="'+k+'"]');if(a)a.classList.add("lit");return}
 /* hidden fours */
 if((el=t.closest("[data-w8foi]"))){stop();w8foLoad(+el.dataset.w8foi);renderFours();return}
 if((el=t.closest("[data-w8tile]"))){stop();const F=W8.fo,x=el.dataset.w8tile;F.msg="";if(!F.def)F.last=null;if(F.sel.includes(x))F.sel=F.sel.filter(s=>s!==x);else if(F.sel.length<4)F.sel.push(x);renderFours();return}
 if((el=t.closest("[data-w8fo]"))){stop();const F=W8.fo,a=el.dataset.w8fo;F.msg="";if(a==="shuffle")F.items=shuffle(F.items);else if(a==="clear"){F.sel=[];if(!F.def)F.last=null}else if(a==="submit"){F.last=null;F.def=false;return w8foSubmit()}
  else if(a==="defend"){F.def=true;renderFours();const ta=document.getElementById("w8fowhy");if(ta)ta.focus();return}else if(a==="nodef"){F.def=false;F.last=null}
  else if(a==="accept"){if(!F.last)return;if(F.why.trim().split(/\s+/).filter(Boolean).length<3){F.msg="Say what links them in a few words first.";renderFours();const ta=document.getElementById("w8fowhy");if(ta)ta.focus();return}
   F.alt.push({t:F.last,why:F.why.trim()});F.mist=Math.max(0,F.mist-1);F.last=null;F.def=false;F.why="";F.sel=[];F.msg="Accepted as your own group, and the mistake is given back."}
  renderFours();return}
 /* guess who */
 if((el=t.closest("[data-w8gwm]"))){stop();w8gwNew(el.dataset.w8gwm);renderGuess();return}
 if((el=t.closest("[data-w8gwq]"))){stop();const Gw=W8.gw,q=el.dataset.w8gwq;Gw.asked.push([q,w8gwYes(Gw.secret,q)]);Gw.msg="";renderGuess();return}
 if((el=t.closest("[data-w8gwc]"))){stop();const Gw=W8.gw,id=el.dataset.w8gwc;if(Gw.over)return;
  if(Gw.guessing){Gw.guessing=false;if(id===Gw.secret){Gw.over=true;const sc=Gw.asked.length+Gw.wrong,b=+lsGet("lf8-gw-best")||0;if(!b||sc<b)lsSet("lf8-gw-best",String(sc))}else{Gw.wrong++;if(!Gw.down.includes(id))Gw.down.push(id);Gw.msg="Not "+W8GWC.find(c=>c[0]===id)[1]+". That counts as a question."}}
  else Gw.down=Gw.down.includes(id)?Gw.down.filter(x=>x!==id):Gw.down.concat(id);renderGuess();return}
 if((el=t.closest("[data-w8gw]"))){stop();const Gw=W8.gw,a=el.dataset.w8gw;if(a==="new")w8gwNew();else if(a==="guess")Gw.guessing=!Gw.guessing;
  else if(a==="flip"){const before=Gw.down.length;W8GWC.forEach(c=>{if(Gw.asked.some(x=>w8gwYes(c[0],x[0])!==x[1])&&!Gw.down.includes(c[0]))Gw.down.push(c[0])});Gw.msg=Gw.down.length>before?"Flipped "+(Gw.down.length-before)+" more. Do you agree with each one?":"Nothing more to flip: your board already matches the answers."}
  renderGuess();return}
 if((el=t.closest("[data-w8gwa]"))){stop();const Gw=W8.gw,y=el.dataset.w8gwa==="1";Gw.asked.push([Gw.cur,y]);Gw.cand=Gw.cand.filter(c=>w8gwYes(c,Gw.cur)===y);if(!Gw.cand.length){Gw.over=true;Gw.final="none"}else w8gwNext();renderGuess();return}
 if((el=t.closest("[data-w8gwy]"))){stop();const Gw=W8.gw;Gw.over=true;if(el.dataset.w8gwy==="1")Gw.found=true;else{Gw.cand=[];Gw.final="none"}renderGuess();return}
 if((el=t.closest("[data-w8gwmine]"))){stop();W8.gw.check=el.dataset.w8gwmine;renderGuess();return}
},true);
document.addEventListener("input",ev=>{const t=ev.target;if(t.matches&&t.matches("[data-w8fowhy]")&&W8.fo){W8.fo.why=t.value;return}if(t.matches&&t.matches("[data-w8vq]"))w8vFilter(t.value);else if(t.matches&&t.matches("[data-w8fixta]"))lsSet("lf8-fixta-"+t.dataset.w8fixta,t.value)});

/* ================= WIRING ================= */
GAME_MODES.push(["fours","Hidden fours"],["guess","Guess who?"]);
NEWG.add("fours");NEWG.add("guess");
GGROUPS.splice(3,0,["Puzzles","Think in groups; ask good questions",["fours","guess"]]);
GBLURB.fours="Sixteen tiles, four hidden groups";GBLURB.guess="Ask yes-or-no questions to find the character";

{const g=HT5.find(x=>x[0]==="Revision and exams");if(g)g[1].push("Use the workshop");const f=HT5.find(x=>/^Finding your way/.test(x[0]));if(f)f[1].push("Puzzle it out")}
PRO5[0].push(["Ask by yes, and ask by no, / till only one is left to show.","game:guess"]);
PRO5[1].push(["Sixteen words, in fours they hide: / find the thread that ties each side.","game:fours"],["Every word has roots below: / dig, and watch the branches grow.","wk:words"]);
PRO5[2].push(["A quote misused, a tale retold: / find the fault, and fix it bold.","wk:fix"],["Stem and quote and reason, set / in order: that’s a paragraph yet.","wk:build"],["Four, then six, then eight: compare, / and see what lifts the answer there.","wk:models"]);

/* ---------- how to use it, condensed ---------- */
GL.pencil=()=>'<g transform="rotate(-40 50 50)"><path class="ps" d="M27 41 L9 50 L27 59Z"/><path d="M15 47 L9 50 L15 53Z"/><path d="M27 40 H72 V60 H27Z"/><path class="sp" stroke-width="1.8" d="M30 46.5 H70 M30 53.5 H70"/><path class="g" d="M72 39 H83 V61 H72Z"/><path class="sp" stroke-width="1.6" d="M76 40 V60 M79.5 40 V60"/><path class="r" d="M83 40 H89 Q95 40 95 46 V54 Q95 60 89 60 H83Z"/></g><path class="sr" stroke-width="3.5" d="M10 88 q7 -9 14 0 t14 0 t14 0 t14 0"/>';
HOWTO.splice(0,HOWTO.length,
 ["Read the play.","<em>Play</em> has every line, with glosses: tap a word for its meaning, colour the speakers, listen, or tap lines to copy, save or explode them. Move on with the buttons at the foot of each scene, or <kbd>←</kbd> <kbd>→</kbd>."],
 ["Choose your depth.","<em>Story</em> tells you what happens. <em>Study</em> adds quotations, themes, methods, context and director’s choices. <em>Stretch</em> adds deeper readings and a question to argue about."],
 ["Go step by step.","A calmer route for grades 4 and 5: five steps with plain English, sentence starters and read-aloud. "+'<button type="button" class="linkish" data-s7go="start">Open Step by step →</button>'],
 ["Recap and track.","<em>The play in 90 seconds</em> runs through the 24 key moments in order. Mark each moment <em>Not yet</em>, <em>Shaky</em> or <em>Confident</em>, and the title page tells you what to revise next."],
 ["Explode a quotation.","The red button on every scene, or <em>Quotes → Explode</em> for all of them: meaning, imagery, feeling, writer’s aims and links, with as much help as you want."],
 ["Learn and keep quotations.","<em>Quotes</em> has a searchable bank, <em>Flashcards</em> and <em>Word hunt</em>. Tap <em>Save</em> on any quotation to keep it in <em>My quotations</em>."],
 ["Meet the characters.","<em>People</em> has a relationship map and a page for each character: traits with evidence, two readings and a model sentence."],
 ["Trace a thread.","Choose a character, theme or motif and every moment it appears lights up. <em>Arcs</em> (with <em>Night and day</em>, the light in every scene) and <em>Prophecies</em> show the shape of the whole play."],
 ["Explore the world of 1606.","<em>Context</em> has cards, a timeline, a method for weaving context into a sentence, and three practice games."],
 ["Revise.","<em>Organiser</em> (with <em>Cover and recall</em>), <em>Recall</em> mode to hide key words, and <em>Plan</em> to build an essay plan from any scene."],
 ["Practise for the exam.","<em>Extract</em> sets a real passage with an exam-style question. <em>AO guide</em> shows what earns marks; <em>Workshop</em> turns knowledge into paragraphs. "+'<button type="button" class="linkish" data-sgo="wk:build">Open the workshop →</button>'],
 ["Play games and puzzles.","<em>Games</em> has a quiz, a 60-second challenge, sequencing, Rebuild the speech, Be Macbeth, Spin or truth?, the Insult machine, and two puzzles: Hidden fours and Guess who?"],
 ["Find more resources.","Videos, study guides, podcasts and full productions of the play. "+'<button type="button" class="linkish" data-sgo="view:resources">Open Resources →</button>'],
 ["Teach with it.","<em>Classroom</em> has a Do Now, exit tickets, discussion starters, a timer and <em>Run a lesson</em>. Set how far the class has read and nothing later appears; <em>Present</em> enlarges a scene for the board."],
 ["Find anything.","<em>Search</em> (or <kbd>/</kbd>) finds any scene, person, quotation, term or line. Press <kbd>Enter</kbd> to open the top result."],
 ["Make it comfortable.","<em>Settings</em> holds quick set-ups, your class, Read at, and the display choices: text size, a colour overlay and its strength, line and letter spacing, high contrast, bigger buttons, a plainer font, Lighting (<em>Fair day</em> or <em>Thick night</em>), calmer motion and a reading ruler. Your choices are remembered on this device."],
 ["Look for hidden things.","The title page has the sisters’ prophecies, the day’s line, <em>Which character art thou?</em> and the Porter’s riddles. Every scene picture hides a prop to collect."]);
HT5.splice(0,HT5.length,
 ["Start here",["Read the play","Choose your depth","Go step by step","Find anything","Make it comfortable"]],
 ["Revise",["Recap and track","Revise","Learn and keep quotations","Explode a quotation","Play games and puzzles"]],
 ["Understand the play",["Meet the characters","Trace a thread","Explore the world of 1606"]],
 ["Exam practice",["Practise for the exam","Find more resources"]],
 ["Teaching",["Teach with it"]],
 ["Just for fun",["Look for hidden things"]]);

/* ---------- home: a Step by step way in ---------- */
GL.steps=()=>'<path d="M8 90 H76 V26 H60 V42 H44 V58 H28 V74 H8Z"/><path class="r" d="M76 10 H94 V90 H76Z"/><path class="sp" stroke-width="3" d="M14 82 H70"/>';
/* title-page tiles: get going, know the play, practise, then extras */
const WAYORDER=["go:0","go:*","tour","view:read","s7:start","view:know","view:people","view:trace","view:context","view:quotes","qexplode","view:quiz","view:extract","view:plan","view:workshop","view:aos","view:resources","view:classroom","rand"];
