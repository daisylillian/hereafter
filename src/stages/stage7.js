/* ================= STAGE 7 · STEP BY STEP (v16): a calmer route for grades 4–5 ================= */
/* Tiers: m = Must know, u = Useful, x = Stretch. Pedagogy from the department's SEND / EAL / Grade 4 guidance. Quotations checked against the play text. */

/* ---------- the ten-scene spine (event → character state → key idea → one phrase) ---------- */
const S7SPINE=[
 {sc:"1.2",act:1,t:"The brave hero",g:"sword",ev:2,what:"Macbeth wins a battle for King Duncan. Everyone praises him.",who:"Macbeth is brave and loyal.",idea:["courage","violence"],q:"brave"},
 {sc:"1.3–1.4",act:1,t:"The witches’ promise",g:"crownDotted",ev:3,what:"Three witches say Macbeth will be king. Straight away, he starts to think about murder.",who:"Macbeth is tempted.",idea:["ambition","the supernatural"],q:"black"},
 {sc:"1.5",act:1,t:"Lady Macbeth calls on spirits",g:"letter",ev:5,what:"Lady Macbeth reads Macbeth’s letter. She asks evil spirits to make her cruel, so she can help kill the king.",who:"Lady Macbeth is powerful and determined.",idea:["ambition","men and women"],q:"unsex"},
 {sc:"1.7",act:1,t:"Macbeth decides",g:"scale",ev:7,what:"Macbeth decides not to kill Duncan. Lady Macbeth says he is a coward and not a real man. He changes his mind.",who:"Macbeth is torn: pulled two ways.",idea:["ambition","being a man"],q:"vaulting"},
 {sc:"2.1–2.2",act:2,t:"The murder",g:"dagger",ev:9,what:"Macbeth sees a floating dagger. He kills Duncan while he sleeps. Straight away, he feels terrible guilt.",who:"Macbeth is guilty and afraid.",idea:["guilt","violence"],q:"sleep"},
 {sc:"3.1–3.4",act:3,t:"Banquo and the ghost",g:"ghostchair",ev:16,what:"Macbeth is king, but he fears Banquo. He pays men to murder him. At a feast, Banquo’s ghost sits in Macbeth’s seat.",who:"Macbeth is king, but full of fear.",idea:["power","fear","guilt"],q:"scorpions"},
 {sc:"4.1",act:4,t:"The apparitions",g:"cauldron",ev:17,what:"Macbeth visits the witches again. Strange visions, called apparitions, tell him he is safe. He believes them.",who:"Macbeth is over-confident.",idea:["the supernatural","power"],q:"wicked"},
 {sc:"4.3",act:4,t:"Malcolm and Macduff",g:"land",ev:19,what:"In England, Malcolm and Macduff talk about what makes a good king. Macduff hears that Macbeth has murdered his wife and children.",who:"Macbeth is now a tyrant: a cruel ruler.",idea:["kingship","tyranny"],q:"graces"},
 {sc:"5.1",act:5,t:"Lady Macbeth sleepwalks",g:"candle",ev:20,what:"Lady Macbeth walks in her sleep. She tries to wash away blood that is not there.",who:"Lady Macbeth is broken by guilt.",idea:["guilt","change"],q:"spot"},
 {sc:"5.5–5.9",act:5,t:"The end",g:"swords",ev:23,what:"Lady Macbeth dies. Macbeth fights on, but Macduff kills him. Malcolm becomes the new king.",who:"Macbeth is alone and without hope.",idea:["consequences","order"],q:"butcher"}
];

/* ---------- seven people ---------- */
const S7PEOPLE=[
 {id:"macbeth",n:"Macbeth",g:"swords",who:"A brave Scottish soldier. He becomes king by murder.",wants:"To be king, and then to stay king.",end:"He becomes a cruel ruler. Macduff kills him."},
 {id:"lady",n:"Lady Macbeth",g:"hands",who:"Macbeth’s wife. She pushes him to kill Duncan.",wants:"Power for her husband, and for herself.",end:"Guilt breaks her mind. She dies."},
 {id:"duncan",n:"Duncan",g:"crown",who:"The King of Scotland. A good, gentle king.",wants:"To reward Macbeth, whom he trusts.",end:"Macbeth murders him in his sleep (2.2)."},
 {id:"banquo",n:"Banquo",g:"chair",who:"Macbeth’s friend. He also hears the witches.",wants:"To stay honest. He does not act on the prophecy.",end:"Macbeth has him murdered. His ghost returns (3.4)."},
 {id:"witches",n:"The witches",g:"witches",who:"Three strange women. They tell the future.",wants:"To make trouble. Nobody knows why.",end:"Their promises come true, but not as Macbeth hoped."},
 {id:"macduff",n:"Macduff",g:"nest",who:"A Scottish lord. He suspects Macbeth.",wants:"To save Scotland from Macbeth.",end:"Macbeth kills his family. Macduff kills Macbeth."},
 {id:"malcolm",n:"Malcolm",g:"sunrise",who:"Duncan’s son. He escapes to England.",wants:"To take back the crown and rule well.",end:"He becomes king at the end (5.9)."}
];
const S7JOURNEY={
 macbeth:[["1.2","Brave hero"],["1.3","Tempted"],["2.2","Murderer"],["3.2","Fearful king"],["4.2","Tyrant"],["5.9","‘Dead butcher’"]],
 lady:[["1.5","Determined"],["1.7","Persuader"],["2.2","Calm and in control"],["3.2","Shut out"],["5.1","Broken by guilt"],["5.5","Dies"]]
};
const S7IDEAS=[
 ["Ambition","Macbeth wants to be king so much that he kills for it.",[1,3,9]],
 ["Guilt","After the murder, Macbeth and Lady Macbeth cannot feel at peace.",[4,5,8]],
 ["Power","Once Macbeth is king, he uses violence to stay king.",[5,7,9]],
 ["The supernatural","The witches’ words push Macbeth, but he still makes his own choices.",[1,6]],
 ["Being a man","Lady Macbeth says a real man would kill. Macduff shows that a real man also feels grief.",[3,7]],
 ["Kingship","The play compares good kings (Duncan, Malcolm) with a bad king (Macbeth).",[0,7,9]],
 ["Violence","Violence starts as heroic in battle. It becomes cruel murder.",[0,4,5]]
];

/* ---------- quotations: 6 must know, 6 useful, 3 stretch ---------- */
/* L: the five quote-explosion lenses [question, model]; w: model sentence; gap: partly finished sentence ([[answer]]); fx: flex it */
const S7Q=[
{id:"brave",t:"brave Macbeth",full:"For brave Macbeth (well he deserves that name)",sp:"The Captain",sc:"1.2",tier:"m",g:"sword",sn:0,gw:"brave",
 say:"A soldier says Macbeth is brave, and that he has earned the name.",k:[["brave","full of courage; not afraid"],["deserves","has earned"]],
 L:{m:["What does the soldier think of Macbeth?","Macbeth is a hero. Everyone agrees that he is brave."],
  i:["What has Macbeth just done in the battle?","He has cut an enemy open and put his head on the castle wall. His bravery is very violent."],
  f:["How do we feel about Macbeth here?","We admire him. But the violence may also make us a little uneasy."],
  a:["Why does Shakespeare show Macbeth as a hero first?","So that his fall is bigger. He starts high, so we notice how far he drops."],
  l:["What is Macbeth called at the end?","‘This dead butcher’ (5.9). It is the same violence, but now it is called murder."]},
 w:"Shakespeare first presents Macbeth as a hero, because the Captain calls him ‘brave Macbeth’. This shows that his violence is praised when he fights for the king. Later, Malcolm calls him a ‘dead butcher’, so Shakespeare shows how far Macbeth falls.",
 gap:"Shakespeare first presents Macbeth as a [[hero]], because the Captain calls him ‘brave Macbeth’. This shows that his violence is [[praised]] when he fights for the king.",
 fx:[["Courage","He is famous for being brave in battle."],["Violence","His bravery is shown through killing."],["Change","He starts as a hero and ends as a ‘butcher’."],["Being a man","Being a man is linked to fighting."]]},

{id:"vaulting",t:"vaulting ambition",full:"I have no spur / To prick the sides of my intent, but only / Vaulting ambition, which o’er-leaps itself, / And falls on th’other.",sp:"Macbeth",sc:"1.7",tier:"m",g:"scale",sn:3,gw:"ambition",
 say:"Macbeth says he has no good reason to kill Duncan. Only his ambition pushes him, and it jumps too far.",k:[["vaulting","jumping high"],["ambition","a strong wish for power or success"],["o’er-leaps","jumps too far"]],
 L:{m:["What does Macbeth admit?","The only reason to kill Duncan is his own ambition. Nothing else."],
  i:["What do you picture?","A rider who jumps onto a horse too hard, and falls off the other side."],
  f:["How does it make us feel?","Worried. Macbeth seems to know that his ambition will make him fall."],
  a:["Why does Shakespeare show him thinking this?","Macbeth knows murder is wrong. So when he does it, it is his own choice."],
  l:["What does ambition lead to?","Fear. Once he is king, his mind is ‘full of scorpions’ (3.2)."]},
 w:"Shakespeare presents Macbeth’s ambition as dangerous. Macbeth says he has only ‘vaulting ambition’. The image of vaulting suggests a jump that goes too far, so Macbeth knows his ambition could make him fall. This makes his choice to kill Duncan more shocking, because he knows the risk.",
 gap:"Macbeth says he has only ‘vaulting ambition’. The image of vaulting suggests a [[jump that goes too far]], so Macbeth knows his ambition could make him [[fall]].",
 fx:[["Ambition","He admits ambition is his only reason."],["Guilt","He knows it is wrong before he does it."],["Power","His wish for the crown pushes him past what is right."],["Change","Here he stops to think. Later he kills without thinking."]]},

{id:"sleep",t:"murdered sleep",full:"‘Glamis hath murdered sleep, and therefore Cawdor / Shall sleep no more. Macbeth shall sleep no more.’",sp:"Macbeth",sc:"2.2",tier:"m",g:"sleep",sn:4,gw:"sleep",
 say:"Just after he kills Duncan, Macbeth hears a voice. It says he has killed sleep, so he will never sleep again.",k:[["murdered","killed on purpose"],["Glamis, Cawdor","Macbeth’s titles: other names for him"]],
 L:{m:["What does the voice say?","Macbeth has killed sleep itself. He will never rest again."],
  i:["What picture does it give?","Sleep as a person who has been murdered. Sleep is another innocent victim, like Duncan."],
  f:["How does Macbeth feel?","Terrified and guilty. He cannot stop hearing the voice."],
  a:["Why does Shakespeare do this?","To show that guilt punishes Macbeth straight away, inside his own mind."],
  l:["Where does sleep come back?","Lady Macbeth walks in her sleep in 5.1. Guilt takes her rest too."]},
 w:"Shakespeare presents guilt as a punishment inside Macbeth’s mind. Macbeth hears a voice say he has ‘murdered sleep’. This suggests that sleep is like an innocent victim, so Macbeth has destroyed his own peace. Later, Lady Macbeth cannot sleep peacefully either.",
 gap:"Macbeth hears a voice say he has ‘murdered sleep’. This suggests that sleep is like an innocent [[victim]], so Macbeth has destroyed his own [[peace]].",
 fx:[["Guilt","Guilt starts the moment the murder is done."],["Consequences","Murder takes away his rest."],["The supernatural","A strange voice: is it real, or in his head?"],["Change","The brave soldier is now terrified."]]},

{id:"scorpions",t:"full of scorpions is my mind",full:"O, full of scorpions is my mind, dear wife:",sp:"Macbeth",sc:"3.2",tier:"m",g:"scorpion",sn:5,gw:"scorpions",
 say:"Macbeth tells his wife that his mind is full of scorpions. His thoughts hurt and frighten him.",k:[["scorpions","small animals with a poisonous sting in the tail"]],
 L:{m:["What is Macbeth saying about his mind?","His thoughts are painful and dangerous. He cannot rest."],
  i:["What do you picture?","Scorpions crawling and stinging inside his head. They are poisonous and never still."],
  f:["How do we feel about Macbeth now?","Uneasy. He has the crown, but he is in pain. We may even pity him a little."],
  a:["Why does Shakespeare use this image?","To show that power has not made Macbeth safe or happy. It has made him afraid."],
  l:["What does his fear make him do?","He has Banquo killed (3.3), and later Macduff’s family (4.2)."]},
 w:"Shakespeare presents Macbeth as tormented by fear after he becomes king. He says his mind is ‘full of scorpions’. The image of scorpions suggests that his thoughts are painful and poisonous, so being king has not made him feel safe. Later, this fear leads him to kill Macduff’s family.",
 gap:"He says his mind is ‘full of scorpions’. The image of scorpions suggests that his thoughts are [[painful and poisonous]], so being king has not made him feel [[safe]].",
 fx:[["Fear","His mind is full of danger."],["Power","Power brings fear, not safety."],["Guilt","His crimes poison his thoughts."],["Relationships","He calls her ‘dear wife’, but will not tell her his plan."]]},

{id:"spot",t:"Out, damned spot",full:"Out, damned spot: out, I say.",sp:"Lady Macbeth",sc:"5.1",tier:"m",g:"candle",sn:8,gw:"spot",
 say:"Lady Macbeth is sleepwalking. She tries to rub a spot of blood off her hand. There is no blood there.",k:[["damned","cursed; sent to hell"],["spot","a small mark"]],
 L:{m:["What is she trying to do?","Wash away a blood stain that only she can see."],
  i:["What do we see on stage?","A woman in the dark with a candle, rubbing her hands again and again."],
  f:["How does the audience feel?","Shocked, and perhaps sorry for her. She was so strong before."],
  a:["Why does Shakespeare show her like this?","To show that guilt cannot be washed away. Her strength has broken."],
  l:["What did she say earlier?","‘A little water clears us of this deed’ (2.2). She was wrong."]},
 w:"Shakespeare presents Lady Macbeth as destroyed by guilt. In her sleep she orders, ‘Out, damned spot’. The word ‘damned’ suggests that she fears hell, so the stain is really guilt, not dirt. Earlier she said ‘a little water’ would clean them, so Shakespeare shows how wrong she was.",
 gap:"The word ‘damned’ suggests that she fears [[hell]], so the stain is really [[guilt]], not dirt.",
 fx:[["Guilt","Guilt is a stain she cannot remove."],["Change","Strong in Act 1, broken in Act 5."],["Men and women","She asked to lose her womanly feelings. Now she is weak and alone."],["Consequences","The murder destroys her mind."]]},

{id:"graces",t:"The king-becoming graces",full:"The king-becoming graces, / As justice, verity, temperance, stableness, / Bounty, perseverance, mercy, lowliness, / Devotion, patience, courage, fortitude",sp:"Malcolm",sc:"4.3",tier:"m",g:"sunrise",sn:7,gw:"graces",
 say:"Malcolm lists the good qualities that a king should have, like fairness, honesty, mercy and courage.",k:[["king-becoming","suitable for a king"],["graces","good qualities"],["verity","truth"],["temperance","self-control"],["bounty","generosity"]],
 L:{m:["What is Malcolm listing?","The qualities that make a good king."],
  i:["What picture of a good king do we get?","A ruler who is fair, honest, calm, generous and kind."],
  f:["How does the list make us feel about Macbeth?","Angry or sad. Macbeth is brave in battle, but he lacks key qualities such as justice and mercy."],
  a:["Why does Shakespeare include this list?","To show the difference between a good king and a tyrant."],
  l:["Who else is a good king?","Duncan, who ruled gently (1.7). Malcolm becomes king at the end (5.9)."]},
 w:"Shakespeare contrasts good kingship with Macbeth’s cruel rule. Malcolm lists the ‘king-becoming graces’, such as ‘justice’ and ‘mercy’. The long list suggests that a good king needs many good qualities. Macbeth has courage in battle, but he lacks key moral virtues such as justice and mercy. This prepares us for Malcolm to become the rightful king at the end.",
 gap:"Malcolm lists the ‘king-becoming graces’, such as ‘justice’ and ‘mercy’. The long list suggests that a good king needs many [[good qualities]]. Macbeth has courage in battle, but he lacks key [[moral virtues]].",
 fx:[["Kingship","It is a checklist for a good king."],["Tyranny","Macbeth has courage but lacks key virtues such as justice and mercy."],["Order","Malcolm will bring back good rule."],["Change","Scotland moves from a tyrant to a good king."]],
 note:"Malcolm is pretending he has none of these qualities. He is testing whether Macduff can be trusted."},

{id:"black",t:"black and deep desires",full:"Stars, hide your fires, / Let not light see my black and deep desires.",sp:"Macbeth (aside)",sc:"1.4",tier:"u",g:"eye",sn:1,gw:"desires",
 say:"Macbeth speaks to himself. He asks the stars to stop shining, so nobody can see his secret wish to be king.",k:[["desires","strong wishes"],["aside","words only the audience hears"]],
 L:{m:["What is Macbeth hiding?","His wish to kill Duncan and become king."],
  i:["What picture does it give?","Darkness covering his thoughts. Black wishes hidden from the light."],
  f:["How do we feel?","Shocked. The hero is already thinking about murder."],
  a:["Why is it an aside?","Only the audience hears it, so we know his secret before anyone else does."],
  l:["Where does darkness come back?","Lady Macbeth calls, ‘Come thick night’ (1.5). Darkness and evil go together."]},
 w:"Shakespeare presents Macbeth’s ambition as secret and evil. He asks the stars to hide his ‘black and deep desires’. The word ‘black’ suggests that his wishes are dark and wicked, so he already knows they are wrong.",
 gap:"The word ‘black’ suggests that his wishes are [[dark and wicked]], so he already knows they are [[wrong]].",
 fx:[["Ambition","He secretly wants the crown."],["Hiding the truth","He hides his thoughts from everyone."],["Guilt","He knows his wishes are wrong."]]},

{id:"unsex",t:"unsex me here",full:"Come you spirits / That tend on mortal thoughts, unsex me here,",sp:"Lady Macbeth",sc:"1.5",tier:"u",g:"letter",sn:2,gw:"unsex",
 say:"Lady Macbeth asks evil spirits to take away her womanly feelings, so she can be cruel enough to help kill Duncan.",k:[["spirits","ghosts or evil powers"],["mortal","deadly; also, human"],["unsex","take away my female qualities"]],
 L:{m:["What does she ask for?","To stop being gentle, and to be filled with cruelty."],
  i:["What picture do we get?","Her body being emptied and filled with cruelty, ‘from the crown to the toe’."],
  f:["How would the audience feel?","Frightened. She calls on evil spirits, like a witch."],
  a:["Why does Shakespeare write this?","To show Lady Macbeth breaking the rules for women in her time. Her power feels dangerous."],
  l:["What happens to her later?","She cannot control her guilt in 5.1. The spirits do not keep her strong."]},
 w:"Shakespeare presents Lady Macbeth as powerful and frightening. She calls on spirits to ‘unsex’ her. This suggests that she thinks women are too gentle to kill, so she wants to lose her womanly feelings. Later, her guilt in 5.1 shows that she cannot escape her feelings after all.",
 gap:"She calls on spirits to ‘unsex’ her. This suggests that she thinks women are too [[gentle]] to kill, so she wants to lose her [[womanly feelings]].",
 fx:[["Men and women","She rejects what a woman was expected to be."],["Ambition","She will do anything for the crown."],["The supernatural","She calls on evil spirits."],["Power","She takes control of the plan."]]},

{id:"man",t:"When you durst do it, then you were a man",full:"When you durst do it, then you were a man;",sp:"Lady Macbeth",sc:"1.7",tier:"u",g:"helmet",sn:3,gw:"man",
 say:"Lady Macbeth tells Macbeth he was a real man when he dared to plan the murder. Now he is backing out, so she says he is not a man.",k:[["durst","dared"]],
 L:{m:["What does she tell Macbeth?","A real man would be brave enough to kill Duncan."],
  i:["What idea of a ‘man’ does she use?","A man is someone who dares to be violent."],
  f:["How does Macbeth feel?","Ashamed. She attacks his pride."],
  a:["Why does Shakespeare show this argument?","To show how she manipulates him: she uses his fear of looking weak."],
  l:["Who shows a different kind of man?","Macduff, in 4.3: ‘I must also feel it as a man’. A real man can feel grief."]},
 w:"Shakespeare shows Lady Macbeth manipulating Macbeth by attacking his manhood. She says, ‘When you durst do it, then you were a man’. This suggests that being a man means being brave enough to kill, so Macbeth feels he must prove himself. Later, Macduff shows a better kind of man, who feels grief.",
 gap:"This suggests that being a man means being brave enough to [[kill]], so Macbeth feels he must [[prove himself]].",
 fx:[["Being a man","She says a man dares to kill."],["Relationships","She controls Macbeth with shame."],["Ambition","She pushes the plan forward."],["Power","Here, she has the power over him."]]},

{id:"water",t:"A little water clears us of this deed",full:"A little water clears us of this deed.",sp:"Lady Macbeth",sc:"2.2",tier:"u",g:"hands",sn:4,gw:"water",
 say:"After the murder, Lady Macbeth says a little water will wash the blood off. Then they will be free of the crime.",k:[["clears","cleans; makes free of blame"],["deed","an action; here, the murder"]],
 L:{m:["What does she think water will do?","Wash away the blood, and the crime with it."],
  i:["What picture do we get?","Simply washing your hands after a messy job."],
  f:["How does her calm make us feel?","Uneasy. She is far too calm about a murder."],
  a:["Why does Shakespeare give her these words?","So her guilt later is a shock. Here, she thinks murder is easy to forget."],
  l:["When does washing come back?","In 5.1 she rubs her hands: ‘Out, damned spot’. Water could not clean her."]},
 w:"Shakespeare shows Lady Macbeth believing that guilt is easy to remove. She says ‘a little water clears us of this deed’. The word ‘little’ suggests that she thinks the murder is a small problem. In 5.1 she cannot clean the ‘spot’, so Shakespeare shows that she was wrong.",
 gap:"The word ‘little’ suggests that she thinks the murder is a [[small problem]]. In 5.1 she cannot clean the ‘spot’, so Shakespeare shows that she was [[wrong]].",
 fx:[["Guilt","She thinks guilt washes off. Act 5 proves her wrong."],["Change","Calm in Act 2, broken in Act 5."],["Relationships","She is calm while Macbeth panics."]]},

{id:"wicked",t:"Something wicked this way comes",full:"By the pricking of my thumbs, / Something wicked this way comes.",sp:"Second Witch",sc:"4.1",tier:"u",g:"cauldron",sn:6,gw:"wicked",
 say:"A witch feels her thumbs tingle. She knows that something evil is coming. It is Macbeth.",k:[["wicked","evil"],["pricking","a tingling feeling, like small pin pricks"]],
 L:{m:["Who is the ‘something wicked’?","Macbeth. Even the witches now call him evil."],
  i:["What picture do we get?","A witch feeling evil in her body, like a warning."],
  f:["How does it feel?","Creepy and sad. Even the witches think Macbeth is wicked."],
  a:["Why does Shakespeare do this?","To show how far Macbeth has fallen. He is ‘something’, not even ‘someone’."],
  l:["What was he called before?","‘Brave Macbeth’ (1.2). Now he is ‘wicked’."]},
 w:"Shakespeare shows how evil Macbeth has become by Act 4. The witch says ‘something wicked this way comes’. The word ‘something’ suggests that he is hardly human any more. This contrasts with ‘brave Macbeth’ in 1.2, so we see how much he has changed.",
 gap:"The word ‘something’ suggests that he is hardly [[human]] any more. This contrasts with ‘brave Macbeth’ in 1.2, so we see how much he has [[changed]].",
 fx:[["Change","From ‘brave’ to ‘wicked’."],["The supernatural","The witches sense evil coming."],["Violence","His crimes have made him evil."]]},

{id:"butcher",t:"this dead butcher",full:"this dead butcher, and his fiend-like queen,",sp:"Malcolm",sc:"5.9",tier:"u",g:"swords",sn:9,gw:"butcher",
 say:"At the end, Malcolm calls Macbeth a dead butcher, and Lady Macbeth a queen like a devil.",k:[["butcher","someone who cuts up meat; a cruel killer"],["fiend-like","like a devil"]],
 L:{m:["What does Malcolm think of the Macbeths?","Macbeth was a cruel killer. Lady Macbeth was like a devil."],
  i:["What picture does ‘butcher’ give?","A man cutting up meat. People were just meat to Macbeth."],
  f:["Do you agree with Malcolm?","Partly. But we have also seen Macbeth suffer, so we may feel some pity."],
  a:["Why end with these words?","To give the final verdict on Macbeth. A good king and order are back."],
  l:["What was he called at the start?","‘Brave Macbeth’ (1.2). The play goes from brave to butcher."]},
 w:"Shakespeare ends by showing how far Macbeth has fallen. Malcolm calls him ‘this dead butcher’. The word ‘butcher’ suggests that he killed people as if they were meat. This contrasts with ‘brave Macbeth’ at the start, so the same violence is now seen as evil.",
 gap:"The word ‘butcher’ suggests that he killed people as if they were [[meat]]. This contrasts with ‘brave Macbeth’ at the [[start]].",
 fx:[["Change","From ‘brave’ to ‘butcher’."],["Violence","The final word on his killing."],["Kingship","The tyrant is gone; order returns."],["Men and women","Lady Macbeth is called ‘fiend-like’."]]},

{id:"tomorrow",t:"Tomorrow, and tomorrow, and tomorrow",full:"Tomorrow, and tomorrow, and tomorrow, / Creeps in this petty pace from day to day",sp:"Macbeth",sc:"5.5",tier:"x",g:"snuff",sn:9,gw:"pace",gt:"Tomorrow, and tomorrow, and tomorrow, / Creeps in this petty pace",
 say:"After his wife dies, Macbeth says that life is just one dull day after another, and it means nothing.",k:[["creeps","moves slowly"],["petty","small; unimportant"],["pace","the speed of walking"]],
 L:{m:["What does Macbeth feel about life now?","Life has no meaning. Every day is the same."],
  i:["What picture does the repetition give?","Days crawling forward, slowly, one after another, for ever."],
  f:["How does the audience feel?","Sad, perhaps pity. He has what he wanted, and it is worth nothing."],
  a:["Why does Shakespeare repeat ‘tomorrow’?","The repetition sounds slow and tired, like the days it describes."],
  l:["What did the witches promise?","‘King hereafter’ (1.3). The future he wanted is now empty."]},
 w:"Shakespeare presents ambition as leading to emptiness. Macbeth repeats ‘tomorrow, and tomorrow, and tomorrow’. The repetition makes time sound slow and pointless, so the crown has not given his life meaning.",
 gap:"The repetition makes time sound slow and [[pointless]], so the crown has not given his life [[meaning]].",
 fx:[["Consequences","Ambition leaves him with nothing."],["Change","The crown has not made him happy."],["Relationships","This is his answer to his wife’s death."]]},

{id:"bleed",t:"Bleed, bleed, poor country",full:"Bleed, bleed, poor country.",sp:"Macduff",sc:"4.3",tier:"x",g:"land",sn:7,gw:"country",
 say:"Macduff says that Scotland is bleeding and hurt, because Macbeth rules it cruelly.",k:[["bleed","lose blood; suffer"]],
 L:{m:["What is happening to Scotland?","It is suffering under Macbeth’s rule."],
  i:["What picture does it give?","The country as a wounded body, bleeding."],
  f:["How does it make us feel?","Sad for the people of Scotland."],
  a:["Why show the country as a body?","To show that a bad king hurts everyone, not only his enemies."],
  l:["Where else is blood?","Blood is heroic in 1.2 and guilty in 2.2. Now the whole country bleeds."]},
 w:"Shakespeare shows that Macbeth’s tyranny harms all of Scotland. Macduff cries, ‘Bleed, bleed, poor country’. The image of a bleeding body suggests that the whole nation is wounded, so a bad king is a danger to everyone.",
 gap:"The image of a bleeding body suggests that the whole nation is [[wounded]], so a bad king is a danger to [[everyone]].",
 fx:[["Kingship","A bad king wounds his country."],["Tyranny","Macbeth’s rule causes suffering."],["Violence","Blood now covers the whole country."]]},

{id:"blood",t:"blood will have blood",full:"It will have blood they say: blood will have blood:",sp:"Macbeth",sc:"3.4",tier:"x",g:"ghostchair",sn:5,gw:"blood",gt:"blood will have blood",gi:2,
 say:"After he sees Banquo’s ghost, Macbeth says that killing leads to more killing.",k:[["it","the murder"]],
 L:{m:["What does Macbeth mean?","One murder leads to another. Violence brings revenge."],
  i:["What picture does the repeated word give?","Blood leading to more blood, like a chain."],
  f:["How does he feel?","Afraid and trapped."],
  a:["Why repeat ‘blood’?","To make violence sound like a cycle that cannot be stopped."],
  l:["Is he right?","Yes. He kills Macduff’s family, and Macduff kills him (5.8)."]},
 w:"Shakespeare presents violence as a cycle. After the ghost appears, Macbeth says ‘blood will have blood’. The repetition of ‘blood’ suggests that one murder leads to another, so he feels trapped.",
 gap:"The repetition of ‘blood’ suggests that one murder leads to [[another]], so he feels [[trapped]].",
 fx:[["Violence","Killing leads to more killing."],["Guilt","He cannot escape what he has done."],["Consequences","His violence comes back to him."]]}
];
const S7LENS=[["m","Meaning","What does it mean?","This means…"],["i","Imagery","What do you picture?","The image of ___ makes me picture…"],["f","Feeling","What feelings or tone does it create?","The feeling or tone is ___ because…"],["a","Writer’s aims","Why might Shakespeare have written it this way?","Shakespeare may be showing…"],["l","Link","Where else in the play?","This links to ___ when…"]];

/* ---------- six exam-style extracts, read in three passes ---------- */
/* c: chunks {l: line refs, r:[[speaker,text]], p: plain English, h: 2 strong / 1 useful / 0 less, why} */
const S7X=[
{id:"spirits",sc:"1.5",ln:"38–54",t:"Lady Macbeth calls on the spirits",g:"letter",ev:5,
 before:"Lady Macbeth has just read Macbeth’s letter about the witches. A messenger says that King Duncan is coming to stay tonight.",
 who:"Lady Macbeth is alone. She speaks to evil spirits.",
 q:"Starting with this speech, explore how Shakespeare presents Lady Macbeth as a powerful woman.",focus:"a powerful woman",
 c:[{l:"38–40",r:[["LADY MACBETH","The raven himself is hoarse / That croaks the fatal entrance of Duncan / Under my battlements."]],p:"Even the raven, a bird that means death, has croaked until it is hoarse. Duncan is coming into my castle, and he will die here.",h:1,why:"She is already sure Duncan will die. She talks as if she is in control."},
  {l:"40–43",r:[["","Come you spirits / That tend on mortal thoughts, unsex me here, / And fill me from the crown to the toe, top-full / Of direst cruelty."]],p:"Come, evil spirits that help murderous thoughts. Take away my womanly feelings. Fill me from head to toe with the worst cruelty.",h:2,why:"She gives orders to spirits. She believes she must stop being ‘a woman’ to have this power."},
  {l:"43–47",r:[["","Make thick my blood, / Stop up th’access and passage to remorse, / That no compunctious visitings of nature / Shake my fell purpose, nor keep peace between / Th’effect and it."]],p:"Make my blood thick, so that pity cannot get in. Do not let my conscience stop my cruel plan.",h:2,why:"She wants to block out pity and conscience. Her power depends on feeling nothing."},
  {l:"47–50",r:[["","Come to my woman’s breasts, / And take my milk for gall, you murdering ministers, / Wherever, in your sightless substances, / You wait on nature’s mischief."]],p:"Come to my breasts and turn my milk into poison, you murdering spirits. You are invisible, and you help evil to happen.",h:2,why:"Milk stands for caring and motherhood. She wants it turned into poison."},
  {l:"50–54",r:[["","Come thick night, / And pall thee in the dunnest smoke of hell, / That my keen knife see not the wound it makes, / Nor heaven peep through the blanket of the dark / To cry, ‘Hold, hold’."]],p:"Come, dark night. Wrap yourself in the darkest smoke from hell. Then my sharp knife will not see the wound it makes, and heaven cannot look through the dark and shout, ‘Stop!’",h:1,why:"She imagines holding the knife herself, and hiding the murder from heaven."}],
 key:[{ph:"unsex me here",ci:1,ch:"A command",d:"She gives orders, again and again: ‘Come’, ‘fill me’, ‘make thick my blood’.",m:"She believes that she must stop being a woman to be powerful enough to kill."},
  {ph:"take my milk for gall",ci:3,ch:"An image",d:"Milk feeds and cares for a baby. Gall is a bitter poison.",m:"She wants to turn care into cruelty. That is how she imagines power."}],
 model:"Shakespeare presents Lady Macbeth’s power through commands. She orders the spirits to ‘unsex me here’, which suggests that she believes she must lose her womanly gentleness to be powerful enough to kill.",
 links:[{s:3,r:"same",t:"In 1.7 she uses this power on Macbeth: ‘When you durst do it, then you were a man’."},{s:8,r:"change",t:"By 5.1 her power has gone. She is broken by guilt: ‘Out, damned spot’."}],
 para:["Shakespeare presents Lady Macbeth as a powerful woman who rejects being gentle.","She commands the spirits to ‘unsex me here’.","The command ‘unsex’ suggests that she believes being a woman makes her too weak to kill, so she asks to lose her womanly feelings to gain power.","However, by Act 5 this power has gone, as she sleepwalks and cannot wash away the ‘damned spot’."]},

{id:"reasons",sc:"1.7",ln:"12–28",t:"Macbeth’s reasons not to kill",g:"scale",ev:7,
 before:"King Duncan is having dinner at Macbeth’s castle. Macbeth has left the room.",
 who:"Macbeth is alone. He speaks his thoughts aloud: this is a soliloquy.",
 q:"Starting with this speech, explore how Shakespeare presents Macbeth’s ambition.",focus:"ambition",
 c:[{l:"12–16",r:[["MACBETH","He’s here in double trust: / First, as I am his kinsman, and his subject, / Strong both against the deed. Then, as his host, / Who should against his murderer shut the door, / Not bear the knife myself."]],p:"Duncan trusts me in two ways. I am his relative, and I serve him. I am also his host. I should lock the door against a murderer, not hold the knife myself.",h:1,why:"He knows the murder is very wrong. So if he does it, ambition has won."},
  {l:"16–20",r:[["","Besides, this Duncan / Hath borne his faculties so meek, hath been / So clear in his great office, that his virtues / Will plead like angels, trumpet-tongued, against / The deep damnation of his taking off;"]],p:"Also, Duncan has been a gentle, good king. His goodness will speak out like angels with loud trumpets against the terrible sin of killing him.",h:1,why:"Duncan is a good king. Ambition would make Macbeth kill a good man."},
  {l:"21–25",r:[["","And pity, like a naked new-born babe, / Striding the blast, or heaven’s cherubin, horsed / Upon the sightless couriers of the air, / Shall blow the horrid deed in every eye, / That tears shall drown the wind."]],p:"Pity, like a newborn baby riding the wind, or like angels on invisible horses, will blow news of the murder into everyone’s eyes. People will cry so much that their tears drown the wind.",h:0,why:"Powerful images of pity. Useful for guilt or conscience, less for ambition."},
  {l:"25–28",r:[["","I have no spur / To prick the sides of my intent, but only / Vaulting ambition, which o’er-leaps itself, / And falls on th’other."]],p:"I have nothing to push my plan forward, except ambition. My ambition jumps too high, like a rider who leaps onto a horse and falls off the other side.",h:2,why:"He names ambition as his only reason. He even sees that it will make him fall."}],
 key:[{ph:"Vaulting ambition",ci:3,ch:"An image",d:"A rider jumps too high onto a horse and falls off the other side.",m:"Ambition pushes Macbeth too far, and he can see that it will make him fall."},
  {ph:"double trust",ci:0,ch:"A word",d:"‘Double’ shows that there are two strong reasons not to do it.",m:"He knows how wrong the murder is, so his ambition is a choice, not an accident."}],
 model:"Shakespeare presents Macbeth’s ambition as a danger that he can see clearly. He admits that he has only ‘vaulting ambition’, which suggests a leap that goes too far and ends in a fall.",
 links:[{s:5,r:"consequence",t:"Once he is king, ambition turns into fear: ‘full of scorpions is my mind’ (3.2)."},{s:9,r:"consequence",t:"In the end, ambition leaves him with nothing: ‘Tomorrow, and tomorrow, and tomorrow’ (5.5)."}],
 para:["Shakespeare presents Macbeth’s ambition as dangerous, and Macbeth knows it.","He says that he has no reason to kill Duncan except ‘vaulting ambition’.","The image of vaulting suggests a jump that goes too far, so Macbeth can see that his ambition will make him fall.","Later, once he is king, this ambition turns into fear, as his mind becomes ‘full of scorpions’."]},

{id:"courage",sc:"1.7",ln:"31–51",t:"Lady Macbeth questions his courage",g:"helmet",ev:7,
 before:"Macbeth has decided not to kill Duncan. Lady Macbeth comes to find him.",
 who:"Macbeth and Lady Macbeth argue, alone.",
 q:"Starting with this conversation, explore how Shakespeare presents ideas about what it means to be a man.",focus:"what it means to be a man",
 c:[{l:"31–35",r:[["MACBETH","We will proceed no further in this business: / He hath honoured me of late, and I have bought / Golden opinions from all sorts of people, / Which would be worn now in their newest gloss, / Not cast aside so soon."]],p:"We will not go on with this plan. The king has just honoured me, and people think very well of me. I want to enjoy that, not throw it away.",h:0,why:"Macbeth’s reasons to stop. Useful background, but it is not yet about manhood."},
  {l:"35–39",r:[["LADY MACBETH","Was the hope drunk / Wherein you dressed yourself? Hath it slept since? / And wakes it now to look so green and pale, / At what it did so freely? From this time / Such I account thy love."]],p:"Was your hope just drunk talk? Has it now woken up sick and pale? From now on, I will think your love for me is just as weak.",h:1,why:"She mocks him and questions his love. This is how her pressure starts."},
  {l:"39–45",r:[["","Art thou afeared / To be the same in thine own act and valour, / As thou art in desire? Wouldst thou have that / Which thou esteem’st the ornament of life, / And live a coward in thine own esteem, / Letting ‘I dare not’, wait upon ‘I would’, / Like the poor cat i’th’ adage?"]],p:"Are you scared to do what you want to do? Will you want the crown, but live like a coward, saying ‘I dare not’ straight after ‘I want to’?",h:2,why:"She calls him a coward. For a soldier, that is the worst insult."},
  {l:"45–47",r:[["MACBETH","Prithee, peace. / I dare do all that may become a man, / Who dares do more, is none."]],p:"Please, be quiet. I dare do anything a real man should do. Anyone who does more than that is not a man.",h:2,why:"Macbeth’s idea of a man: a man knows where to stop."},
  {l:"47–51",r:[["LADY MACBETH","What beast was’t then / That made you break this enterprise to me? / When you durst do it, then you were a man; / And to be more than what you were, you would / Be so much more the man."]],p:"Then what animal made you tell me this plan? When you dared to do it, you were a man. If you do even more, you will be even more of a man.",h:2,why:"Her idea of a man: a man dares to kill. She uses it to win the argument."}],
 key:[{ph:"When you durst do it, then you were a man",ci:4,ch:"A word: ‘man’, repeated",d:"She links being a man with daring to kill.",m:"She uses his pride, and his fear of looking weak, to control him."},
  {ph:"I dare do all that may become a man",ci:3,ch:"A contrast",d:"Macbeth’s idea of a man is different: a real man knows what not to do.",m:"Shakespeare puts two ideas of manhood side by side, and the violent one wins."}],
 model:"Shakespeare shows two ideas of being a man clashing. Lady Macbeth says ‘When you durst do it, then you were a man’, which suggests that a man must dare to be violent, while Macbeth believes that a man knows when to stop.",
 links:[{s:0,r:"same",t:"At the start, Macbeth is praised as ‘brave’ for violence in battle (1.2)."},{s:7,r:"contrast",t:"Macduff shows a different kind of man: ‘I must also feel it as a man’ (4.3). Real men can feel grief."}],
 para:["Shakespeare shows that Lady Macbeth controls Macbeth by questioning his manhood.","She tells him, ‘When you durst do it, then you were a man’.","This suggests that a ‘man’ is someone who dares to kill, so she makes Macbeth feel weak and ashamed for changing his mind.","In contrast, Macduff later says he must ‘feel it as a man’, showing that a real man can also feel grief."]},

{id:"sleep",sc:"2.2",ln:"27–44",t:"Macbeth has murdered sleep",g:"sleep",ev:9,
 before:"Macbeth has just killed Duncan. He comes back to Lady Macbeth, still holding the bloody daggers.",
 who:"Macbeth and Lady Macbeth, at night, in the castle.",
 q:"Starting with this extract, explore how Shakespeare presents Macbeth’s guilt.",focus:"guilt",
 c:[{l:"27–31",r:[["MACBETH","One cried, ‘God bless us’, and ‘Amen’ the other, / As they had seen me with these hangman’s hands. / Listening their fear, I could not say ‘Amen’ / When they did say, ‘God bless us’."]],p:"Two men woke up. One said ‘God bless us’ and the other said ‘Amen’, as if they could see my bloody hands. I heard their fear, but I could not say ‘Amen’.",h:2,why:"He cannot pray. His guilt cuts him off from God."},
  {l:"31–34",r:[["LADY MACBETH","Consider it not so deeply."],["MACBETH","But wherefore could not I pronounce ‘Amen’? / I had most need of blessing, and ‘Amen’ / Stuck in my throat."]],p:"Don’t think about it so much. — But why couldn’t I say ‘Amen’? I needed God’s blessing more than anyone, but the word stuck in my throat.",h:2,why:"Guilt is something physical here: the word will not come out."},
  {l:"34–35",r:[["LADY MACBETH","These deeds must not be thought / After these ways; so, it will make us mad."]],p:"We must not think about what we did like this. It will drive us mad.",h:1,why:"A warning that comes true for her in 5.1."},
  {l:"35–40",r:[["MACBETH","Methought I heard a voice cry, ‘Sleep no more. / Macbeth does murder sleep’ – the innocent sleep, / Sleep that knits up the ravelled sleave of care, / The death of each day’s life, sore labour’s bath, / Balm of hurt minds, great Nature’s second course, / Chief nourisher in life’s feast –"]],p:"I thought I heard a voice cry, ‘Sleep no more! Macbeth murders sleep.’ Innocent sleep mends our worries, soothes tired workers, heals hurt minds and feeds us like the best part of a meal.",h:2,why:"He has destroyed everything that sleep gives: rest, healing, peace."},
  {l:"42–44",r:[["MACBETH","Still it cried, ‘Sleep no more’ to all the house; / ‘Glamis hath murdered sleep, and therefore Cawdor / Shall sleep no more. Macbeth shall sleep no more.’"]],p:"The voice kept crying to the whole house: ‘Macbeth has murdered sleep, so he will never sleep again.’",h:2,why:"His punishment has already started, inside his own head."}],
 key:[{ph:"Stuck in my throat",ci:1,ch:"An image",d:"The word ‘Amen’ will not come out of his mouth.",m:"His guilt cuts him off from God. He cannot even pray."},
  {ph:"murdered sleep",ci:4,ch:"An image",d:"Sleep is pictured as a murder victim.",m:"He has killed his own peace. Guilt is his punishment."}],
 model:"Shakespeare presents guilt as an instant punishment. Macbeth believes that he has ‘murdered sleep’, which suggests that killing Duncan has also killed his own peace of mind.",
 links:[{s:5,r:"develops",t:"At the feast, Banquo’s ghost makes Macbeth’s guilt public (3.4)."},{s:8,r:"same",t:"Lady Macbeth cannot sleep peacefully either: she sleepwalks (5.1)."}],
 para:["Shakespeare presents Macbeth’s guilt as an instant punishment inside his mind.","Straight after the murder, he hears a voice say that he has ‘murdered sleep’.","This suggests that sleep is like an innocent victim, so by killing Duncan, Macbeth has also destroyed his own peace.","This guilt grows later, when Banquo’s ghost appears at the feast and Macbeth loses control in front of everyone."]},

{id:"scorpions",sc:"3.2",ln:"30–47",t:"Full of scorpions",g:"scorpion",ev:14,
 before:"Macbeth is now king. Banquo suspects him. Macbeth has secretly hired murderers to kill Banquo and his son, Fleance.",
 who:"Macbeth and Lady Macbeth, alone, before a feast.",
 q:"Starting with this conversation, explore how Shakespeare presents the relationship between Macbeth and Lady Macbeth.",focus:"relationship",
 c:[{l:"30–32",r:[["MACBETH","So shall I, love, and so I pray be you. / Let your remembrance apply to Banquo, / Present him eminence, both with eye and tongue."]],p:"I will be cheerful, my love, and you should be too. Pay special attention to Banquo tonight. Honour him with your looks and your words.",h:1,why:"He gives her instructions, but does not tell her why."},
  {l:"33–36",r:[["","Unsafe the while, that we must lave / Our honours in these flattering streams, / And make our faces vizards to our hearts, / Disguising what they are."]],p:"We are not safe while we have to keep our good names clean with flattery. Our faces must be masks that hide what is in our hearts.",h:1,why:"They are still a team that hides the truth, but only just."},
  {l:"36–38",r:[["LADY MACBETH","You must leave this."],["MACBETH","O, full of scorpions is my mind, dear wife: / Thou knowst that Banquo and his Fleance lives."]],p:"You must stop this. — My mind is full of scorpions, my dear wife. You know that Banquo and his son Fleance are still alive.",h:2,why:"He tells her about his pain, and calls her ‘dear wife’."},
  {l:"39–45",r:[["LADY MACBETH","But in them nature’s copy’s not eterne."],["MACBETH","There’s comfort yet: they are assailable. / Then be thou jocund; ere the bat hath flown / His cloistered flight, ere to black Hecate’s summons / The shard-born beetle, with his drowsy hums, / Hath rung night’s yawning peal, there shall be done / A deed of dreadful note."]],p:"They will not live for ever. — That is a comfort: they can be attacked. So be happy. Before the bat flies tonight, and the beetle hums, a terrible deed will be done.",h:1,why:"He hints at murder, but keeps the details secret."},
  {l:"45–47",r:[["LADY MACBETH","What’s to be done?"],["MACBETH","Be innocent of the knowledge, dearest chuck, / Till thou applaud the deed."]],p:"What will be done? — Don’t ask, my darling. Stay innocent of it, until you can praise the deed when it is done.",h:2,why:"He shuts her out. In 1.7 she made the plans. Now he does."}],
 key:[{ph:"full of scorpions",ci:2,ch:"An image",d:"Scorpions sting, and they are poisonous.",m:"His mind is in pain. He tells her about the pain, but not about the plan."},
  {ph:"dearest chuck",ci:4,ch:"A word: a pet name",d:"‘Chuck’ means ‘chick’. It is a loving name.",m:"He sounds loving, but he is shutting her out. Now he makes the plans."}],
 model:"Shakespeare shows the Macbeths’ relationship changing. Macbeth calls his wife ‘dearest chuck’, which sounds loving, but he refuses to tell her his plan, so she is no longer his partner in crime.",
 links:[{s:3,r:"contrast",t:"In 1.7 Lady Macbeth made the plan and Macbeth followed. Now he plans alone."},{s:8,r:"consequence",t:"By 5.1 she is alone with her guilt. They are no longer together."}],
 para:["Shakespeare shows that Macbeth and Lady Macbeth are growing apart.","Macbeth tells her that his mind is ‘full of scorpions’, but then says, ‘Be innocent of the knowledge, dearest chuck’.","The pet name ‘chuck’ sounds loving, but he will not tell her about Banquo’s murder, which suggests that he no longer needs her and now makes the plans himself.","This is the opposite of 1.7, when Lady Macbeth planned Duncan’s murder and pushed Macbeth to act."]},

{id:"spot",sc:"5.1",ln:"26–53",t:"Lady Macbeth sleepwalks",g:"candle",ev:20,prose:1,
 before:"It is late at night. A doctor and a gentlewoman (a servant) watch Lady Macbeth. She has been walking in her sleep.",
 who:"Lady Macbeth talks in her sleep. The doctor and the gentlewoman watch and listen.",
 q:"Starting with this extract, explore how Shakespeare presents Lady Macbeth’s guilt.",focus:"guilt",
 c:[{l:"26–29",r:[["DOCTOR","What is it she does now? Look how she rubs her hands."],["GENTLEWOMAN","It is an accustomed action with her, to seem thus washing her hands. I have known her continue in this a quarter of an hour."]],p:"What is she doing? Look, she is rubbing her hands. — She often does this, as if she is washing her hands. Sometimes she does it for fifteen minutes.",h:2,why:"Guilt has become a habit she cannot stop."},
  {l:"30–36",r:[["LADY MACBETH","Yet here’s a spot."],["DOCTOR","Hark, she speaks. I will set down what comes from her, to satisfy my remembrance the more strongly."],["LADY MACBETH","Out, damned spot: out, I say. One; two. Why then ’tis time to do’t. Hell is murky."]],p:"There is still a spot. (The doctor says he will write down what she says.) Go away, cursed spot! She seems to hear a clock strike two: the time of the murder. Hell is dark.",h:2,why:"She gives an order, but the stain will not obey. She is thinking about hell."},
  {l:"36–40",r:[["","Fie, my lord, fie, a soldier and afeared? What need we fear? Who knows it when none can call our power to account? Yet who would have thought the old man to have had so much blood in him?"]],p:"She talks as if Macbeth were with her on the night of the murder: Shame on you! A soldier, and scared? Why be afraid, when no one can punish us? But who knew the old man would have so much blood in him?",h:2,why:"She relives the murder. The blood she ignored then now haunts her."},
  {l:"42–45",r:[["LADY MACBETH","The Thane of Fife had a wife. Where is she now? What, will these hands ne’er be clean? No more o’that, my lord, no more o’that. You mar all with this starting."]],p:"Macduff had a wife. Where is she now? (She has been murdered.) Will my hands never be clean? Stop that, my lord. You ruin everything with your jumping.",h:2,why:"She feels guilty for every murder, even ones she did not plan."},
  {l:"50–53",r:[["LADY MACBETH","Here’s the smell of the blood still. All the perfumes of Arabia will not sweeten this little hand. Oh, oh, oh."],["DOCTOR","What a sigh is there. The heart is sorely charged."]],p:"I can still smell the blood. All the perfumes of Arabia could not make this little hand smell sweet. — What a sigh. Her heart is carrying a heavy weight.",h:2,why:"Nothing can cover her guilt. Her hand, and she herself, now seem small."}],
 key:[{ph:"Out, damned spot",ci:1,ch:"A command",d:"She gives an order, but it does not work.",m:"She gave orders easily in Act 1. Now even her commands fail."},
  {ph:"All the perfumes of Arabia will not sweeten this little hand",ci:4,ch:"An exaggeration, and the word ‘little’",d:"All the perfume in the world could not help. ‘Little’ makes her sound small.",m:"Her guilt is too big to hide, and she has become weak."}],
 model:"Shakespeare presents Lady Macbeth’s guilt as impossible to wash away. She commands ‘Out, damned spot’, but the stain stays, which suggests that her guilt is in her mind, not on her skin.",
 links:[{s:4,r:"contrast",t:"After Duncan’s murder she said, ‘A little water clears us of this deed’ (2.2). Now water is not enough."},{s:2,r:"change",t:"In 1.5 she called on spirits to make her cruel. Now she is weak, and afraid of the dark."}],
 para:["Shakespeare presents Lady Macbeth’s guilt as something that destroys her mind.","While sleepwalking, she rubs her hands and cries, ‘Out, damned spot’.","The word ‘damned’ suggests that she fears hell, so the spot is not really blood but guilt that she cannot wash away.","This reverses what she said after Duncan’s murder: ‘A little water clears us of this deed’."]}
];

/* ---------- step 4: write ---------- */
const S7JOBS=[
 {k:"a",n:"Answer",ao:["AO1"],d:"Make a point about the question.",st:["Shakespeare presents ___ as ___.","At the start of the play, ___."]},
 {k:"e",n:"Evidence",ao:["AO1"],d:"Give a short quotation, or describe the moment.",st:["This is clear when ___ says ‘___’.","For example, in Act ___, ___."]},
 {k:"x",n:"Explain",ao:["AO2"],d:"Say what Shakespeare’s choice suggests, and why.",st:["The word ‘___’ suggests ___ because ___.","The image of ___ makes ___ seem ___."]},
 {k:"c",n:"Connect",ao:["AO1","AO3"],d:"Link to another moment, or a big idea.",st:["Later in the play, ___.","This links to the idea that ___."]}
];
const S7PB=[
 {id:"ambition",n:"Ambition",q:"How does Shakespeare present Macbeth’s ambition?",p:["Shakespeare presents Macbeth’s ambition as dangerous, and Macbeth knows it.","He admits that he has only ‘vaulting ambition’.","The image of vaulting suggests a jump that goes too far, so Macbeth can see that his ambition will make him fall.","Later, once he is king, his ambition turns into fear, as his mind becomes ‘full of scorpions’."]},
 {id:"guilt",n:"Guilt",q:"How does Shakespeare present Macbeth’s guilt?",p:["Shakespeare presents Macbeth’s guilt as an instant punishment inside his mind.","Straight after the murder, he hears a voice say that he has ‘murdered sleep’.","This suggests that sleep is like an innocent victim, so by killing Duncan, Macbeth has also destroyed his own peace.","This guilt grows later, when Banquo’s ghost appears at the feast and Macbeth loses control in front of everyone."]},
 {id:"man",n:"Being a man",q:"How does Shakespeare present ideas about being a man?",p:["Shakespeare shows that Lady Macbeth controls Macbeth by questioning his manhood.","She tells him, ‘When you durst do it, then you were a man’.","This suggests that a ‘man’ is someone who dares to kill, so she makes Macbeth feel weak and ashamed for changing his mind.","In contrast, Macduff later says he must ‘feel it as a man’, showing that a real man can also feel grief."]},
 {id:"power",n:"Fear and power",q:"How does Shakespeare present power in the play?",p:["Shakespeare shows that becoming king does not make Macbeth feel safe.","He tells his wife that his mind is ‘full of scorpions’.","The image of scorpions suggests that his thoughts are painful and poisonous, so power has brought him fear, not peace.","This fear makes him more violent, as he goes on to order the murder of Macduff’s family."]},
 {id:"lady",n:"Lady Macbeth",q:"How does Shakespeare present Lady Macbeth’s guilt?",p:["Shakespeare presents Lady Macbeth’s guilt as something that destroys her mind.","While sleepwalking, she rubs her hands and cries, ‘Out, damned spot’.","The word ‘damned’ suggests that she fears hell, so the spot is not really blood but guilt that she cannot wash away.","This reverses what she said after Duncan’s murder: ‘A little water clears us of this deed’."]},
 {id:"king",n:"Kingship",q:"How does Shakespeare present good and bad kings?",p:["Shakespeare contrasts a good king with Macbeth’s cruel rule.","Malcolm lists the ‘king-becoming graces’, such as ‘justice’, ‘mercy’ and ‘courage’.","The long list suggests that a good king must have many good qualities, and the audience notices that Macbeth has courage in battle but lacks key moral virtues such as justice and mercy.","This links to Duncan, who ruled in a gentle, ‘meek’ way, and it prepares us for Malcolm to restore order at the end."]}
];
const S7ROUNDS=[["See it","Read the model. Say each sentence aloud. Which job is it doing?",[0,0,0,0]],["Finish it","Three jobs are done. You write the last one.",[0,0,0,1]],["Build it","You have the point and the evidence. Explain it, then connect it.",[0,0,1,1]],["Own it","Only the question is left. Write all four jobs yourself.",[1,1,1,1]]];
const S7WORDS={
 people:[["ambitious","wants power or success very much"],["guilty","feels they have done something wrong"],["fearful","afraid"],["loyal","stays true to someone"],["violent","uses force to hurt people"],["manipulative","controls people in a sneaky way"],["isolated","alone; cut off from other people"],["tyrannical","rules in a cruel, unfair way"],["brave","not afraid of danger"],["conflicted","pulled two ways at once"]],
 verbs:[["presents","shows a character or idea in a certain way","Shakespeare presents Macbeth as brave."],["suggests","hints at a meaning","The word ‘black’ suggests evil."],["shows","makes something clear","This shows that she is in control."],["implies","suggests without saying it directly","‘Dearest chuck’ implies that he still loves her."],["contrasts","shows a difference","Shakespeare contrasts Duncan with Macbeth."],["emphasises","makes something stand out","The repetition emphasises his despair."],["develops","grows or changes over time","His fear develops into violence."]],
 change:[["initially","at first"],["later","after that"],["however","but"],["eventually","in the end"],["in contrast","on the other hand"]],
 swap:[["wants","desires"],["scared","fearful"],["bad king","tyrant"],["sorry","remorseful"],["tricks","manipulates"],["changes","develops"],["shows","suggests"]]
};
const S7LADDERS=[
 {n:"Ambition",r:[["Everyday","Macbeth really wants to be king."],["More precise","Macbeth strongly desires the crown."],["Analytical","Macbeth’s desire for the crown becomes a dangerous ambition."],["Developed","Shakespeare presents Macbeth’s ambition as increasingly destructive, because the wish to gain power becomes a need to protect it through violence."]]},
 {n:"Guilt",r:[["Simple","Macbeth is guilty."],["+ because","Macbeth is guilty because he hears voices after killing Duncan."],["+ Shakespeare and a quotation","Shakespeare presents Macbeth as guilty, because he imagines that he has ‘murdered sleep’."],["+ what it suggests","Shakespeare presents guilt as an instant punishment: Macbeth imagines that he has ‘murdered sleep’, which suggests that the murder has destroyed his peace."]]}
];
const S7BUILD={
 who:["Macbeth","Lady Macbeth","guilt","ambition"],
 as:["dangerous","powerful at first","impossible to escape","full of fear"],
 bec:[{t:"she asks the spirits to ‘unsex’ her",ok:[["Lady Macbeth","powerful at first"],["Lady Macbeth","dangerous"]]},
  {t:"he admits he has only ‘vaulting ambition’",ok:[["ambition","dangerous"],["Macbeth","dangerous"]]},
  {t:"Macbeth hears a voice say he has ‘murdered sleep’",ok:[["guilt","impossible to escape"],["Macbeth","full of fear"]]},
  {t:"he says his mind is ‘full of scorpions’",ok:[["Macbeth","full of fear"],["ambition","dangerous"],["guilt","impossible to escape"]]},
  {t:"she cannot wash out the ‘damned spot’",ok:[["guilt","impossible to escape"],["Lady Macbeth","full of fear"]]}]
};
const S7PAIRS=[
 {a:"brave",b:"butcher",r:"change",n:"The same violence is first praised as bravery, then judged as butchery."},
 {a:"water",b:"spot",r:"contrast",n:"She thought guilt would wash off, but in 5.1 it stays."},
 {a:"vaulting",b:"scorpions",r:"consequence",n:"Ambition wins him the crown, but it brings fear, not peace."},
 {a:"sleep",b:"spot",r:"same",n:"Both Macbeths lose their sleep, and their peace, to guilt."}
];
const S7REL={same:["=","Same","Similarly, …"],change:["→","Change","At first …, but later …"],contrast:["≠","Contrast","However, … / In contrast, …"],consequence:["⇒","Consequence","This leads to …"],develops:["↗","Develops","This grows later, when …"]};
const S7CTX=[
 {n:"Kingship",idea:"Killing a king was seen as a crime against God and the whole country.",bad:"In Jacobean times people believed in the Divine Right of Kings.",good:"When Macbeth kills Duncan, Scotland falls into chaos, so Shakespeare shows that attacking a rightful king harms everyone."},
 {n:"The supernatural",idea:"Many people, including King James, believed that witches were real and dangerous.",bad:"King James wrote a book about witches.",good:"The witches tempt Macbeth, but he still chooses to kill, so Shakespeare shows evil working through human choices."},
 {n:"Men and women",idea:"Men were expected to be strong and brave. Women were expected to be gentle and obedient.",bad:"Women had no power in Jacobean times.",good:"Lady Macbeth asks to be ‘unsexed’, so Shakespeare shows her breaking what was expected of women in order to gain power."},
 {n:"Sin and guilt",idea:"Christian audiences believed that sin would be punished, in this life or the next.",bad:"People were very religious back then.",good:"Macbeth cannot say ‘Amen’, so Shakespeare shows that his sin has cut him off from God."}
];

/* ---------- step 5: the exam ---------- */
const S7DECODE=[
 ["Starting with this speech,","Start here","Begin with the extract you are given. You do not have to stay in it."],
 ["explore how","Explain","Explain your ideas. Do not just retell the story."],
 ["Shakespeare presents","Writer’s choices","Talk about what Shakespeare chooses to do: words, images, actions. (AO2)"],
 ["Macbeth’s guilt","Focus","This is the focus. Use this word in every paragraph."],
 ["in the play as a whole.","Whole play","Write about other scenes too: before and after the extract."]
];
const S7QS=[
 {n:"Lady Macbeth as a powerful woman",x:"spirits",f:"lady"},
 {n:"Macbeth’s ambition",x:"reasons",f:"ambition"},
 {n:"what it means to be a man",x:"courage",f:"man"},
 {n:"Macbeth’s guilt",x:"sleep",f:"guilt"},
 {n:"the relationship between Macbeth and Lady Macbeth",x:"scorpions",f:"rel"},
 {n:"Lady Macbeth’s guilt",x:"spot",f:"lady"}
];
/* plan: beginning / middle / end — spine index + quote id */
const S7PLAN={
 ambition:{n:"Ambition",th:"Across the play, Shakespeare presents ambition as destructive. At first it tempts Macbeth, but later it brings him fear and emptiness.",r:[[1,"black"],[3,"vaulting"],[5,"scorpions"]]},
 guilt:{n:"Guilt",th:"Across the play, Shakespeare presents guilt as a punishment that cannot be escaped. At first it stops Macbeth sleeping, but later it destroys Lady Macbeth.",r:[[4,"sleep"],[5,"scorpions"],[8,"spot"]]},
 man:{n:"Being a man",th:"Across the play, Shakespeare questions what makes a real man. At first manhood means violence, but later Macduff shows that a man can also feel.",r:[[0,"brave"],[3,"man"],[7,null,"Macduff: ‘I must also feel it as a man’"]]},
 power:{n:"Power",th:"Across the play, Shakespeare shows that power gained by murder brings fear, not safety. At first Macbeth wants the crown, but later he can only keep it by killing.",r:[[1,"black"],[5,"scorpions"],[9,"butcher"]]},
 lady:{n:"Lady Macbeth",th:"Across the play, Shakespeare presents Lady Macbeth as powerful at first, but later broken by guilt.",r:[[2,"unsex"],[4,"water"],[8,"spot"]]},
 king:{n:"Kingship",th:"Across the play, Shakespeare contrasts good kings with a tyrant. Duncan and Malcolm rule fairly, but Macbeth rules through fear.",r:[[0,"brave"],[7,"graces"],[9,"butcher"]]},
 rel:{n:"The Macbeths’ marriage",th:"Across the play, Shakespeare shows the Macbeths moving from close partners to strangers. At first they plan together, but later Macbeth shuts his wife out.",r:[[3,"man"],[5,"scorpions"],[8,"spot"]]}
};
const S7SHAPE=[["Plan","8 min","Read the question. Underline the focus. Plan beginning, middle, end."],["Opening","2 sentences","Answer the question straight away."],["Paragraph 1","the extract","Four jobs, using the extract."],["Paragraph 2","earlier or later","Four jobs, using another moment."],["Paragraph 3","another moment","Show how things change."],["Ending","1 sentence","Answer the question for the whole play."],["Check","5 min","Focus word? Evidence? Explained?"]];
const S7STUCK=[["I can’t remember a quotation.","Describe the moment instead: ‘At the feast, Macbeth sees Banquo’s ghost.’ Then explain it."],["I can’t name the technique.","Write ‘the word…’, ‘the image…’ or ‘the contrast…’. Then explain what it suggests."],["I don’t understand a line.","Read the whole sentence around it. Say it in your own words first."],["I’ve lost the question.","Write: ‘Shakespeare presents [the focus] as…’ and carry on."],["I have too many ideas.","Pick the idea with the best evidence. Leave the rest."]];
const S7LEVELS=[
 ["Level 1","Simple comments","Macbeth feels guilty after killing Duncan. He hears voices and is scared.","+ add a quotation"],
 ["Level 2","Supported comments","Macbeth says he has ‘murdered sleep’, which shows he feels guilty.","+ explain it with ‘because’"],
 ["Level 3","Explained comments","After the murder, Macbeth believes he has ‘murdered sleep’. Sleep is normally peaceful and innocent, so his guilt seems like a punishment inside his own mind. This develops later, as his fear makes him more violent.","+ make it clearer, and link across the play"],
 ["Level 4","Clear understanding","Shakespeare presents Macbeth’s guilt as a form of self-punishment. When Macbeth imagines he has ‘murdered sleep’, sleep becomes almost an innocent victim, suggesting that killing Duncan has destroyed his own peace. Shakespeare develops this at the banquet, where Macbeth’s authority collapses in front of the ghost.",""]
];
const S7MODELS={
 a:["Shakespeare presents Lady Macbeth as trying to control guilt, but it becomes too powerful for her. In the extract she is sleepwalking and imagines blood on her hands. ‘Out, damned spot’ shows her trying to command the stain away, yet she cannot remove it, suggesting she cannot escape guilt.","Earlier, she tells Macbeth, ‘A little water clears us of this deed’. She treats Duncan’s murder as a problem that can be washed away. The later scene shows that confidence was misplaced, because she still suffers its consequences.","Shakespeare therefore presents guilt as stronger than Lady Macbeth expects: she can help plan a murder but cannot make herself forget it."],
 aw:"A clear position, extract and whole-play references, relevant explanation, and a useful contrast between control and guilt.",
 an:"Separate the real blood from the imagined stain. Explain more fully how her early confidence is undermined.",
 b:["Shakespeare presents Lady Macbeth’s response to guilt as a failed attempt to control the consequences of violence. Her earlier confidence treats murder as a problem of appearances; sleepwalking reveals feelings she can no longer suppress.","‘Out, damned spot’ sounds like an attempt to command the stain away, but the force of the command exposes her lack of control. Blood makes guilt seem visible, while ‘damned’ links the stain with moral condemnation.","This reverses ‘A little water clears us of this deed’. ‘Little’ minimises the problem, as though washing the hands can end responsibility. Later, Shakespeare separates hiding evidence from escaping conscience: the physical blood has gone, but the imagined stain remains."],
 bw:"One connected argument, precise detail, a structural reversal, and relevant ideas about responsibility."
};

/* ---------- checks, couplets ---------- */
const S7PAGES=[
 {id:"story",n:1,t:"Story",h:"Know the story",g:"crownDotted",goal:"You can tell the story in ten scenes, and you know who is who.",ao:["AO1"],
  short:["Macbeth is a brave soldier. Three witches say he will be king.","He kills the king to get the crown. Then he keeps killing to keep it.","In the end, he is killed, and a good king takes over."],
  chk:["I can put the ten scenes in order.","I can say who the seven main people are.","I can say how Macbeth changes, from the start to the end."],
  rhyme:"Ten scenes known, from heath to crown: / now learn the words that bring him down."},
 {id:"quotes",n:2,t:"Quotes",h:"Learn the key quotations",g:"quill",goal:"You know six quotations really well, and you can use each one for more than one question.",ao:["AO1","AO2"],
  short:["Learn a few quotations well, not lots of them badly.","Short is fine. Two or three words are enough.","If you forget a quotation, describe the moment instead."],
  chk:["I can say the six must-know quotations from memory.","I can explain what each one means, in plain English.","I can use one quotation to answer two different questions."],
  rhyme:"Six lines said, and known by heart: / now the extract plays its part."},
 {id:"extract",n:3,t:"Extract",h:"Read the extract",g:"eye",goal:"You can read an exam extract calmly, and find what you need.",ao:["AO1","AO2"],
  short:["In the exam, you get a short part of the play.","Read it three times.","First for meaning. Then for the question. Then for Shakespeare’s choices."],
  chk:["I can say who is speaking, and what is happening.","I can find two lines that answer the question.","I can explain one word or image from the extract."],
  rhyme:"Thrice the passage read and weighed: / now the paragraph is made."},
 {id:"write",n:4,t:"Write",h:"Write a paragraph",g:"letter",goal:"You can write a clear paragraph that does four jobs.",ao:["AO1","AO2","AO3"],
  short:["A good paragraph does four jobs.","Answer the question. Give evidence. Explain it.","Then connect it to another part of the play."],
  chk:["I can write a paragraph with all four jobs.","I can use ‘because’ to explain my evidence.","I can link to another moment in the play."],
  rhyme:"Four jobs done, in steady ink: / answer, evidence, explain, link."},
 {id:"exam",n:5,t:"Exam",h:"Answer the question",g:"swords",goal:"You know what to do in the exam, minute by minute.",ao:["AO1","AO2","AO3","AO4"],
  short:["You get one question on Macbeth, with an extract.","Write about the extract and the whole play.","Spend about 50 minutes on it."],
  chk:["I can find the focus word in a question.","I can plan in eight minutes: beginning, middle and end.","I know what to do if I get stuck."],
  rhyme:"The question read, the answer planned: / go, thane, with the play in hand."}
];
const S7AOS=[
 ["AO1","woad","Answer the question, and use evidence.","Your point, then a short quotation or a moment from the play.","Shakespeare presents Macbeth as fearful when he says his mind is ‘full of scorpions’."],
 ["AO2","murrey","Explain Shakespeare’s choices.","‘The word… suggests…’, ‘The image of… makes…’","The image of scorpions suggests his thoughts are poisonous."],
 ["AO3","verdigris","Link to the big ideas, and the time the play was written.","‘This links to the idea that…’ Start with the idea, not the date.","Killing a king was seen as a crime against God, so Macbeth’s fear feels like a punishment."],
 ["AO4","madder","Write clearly and accurately.","Spelling, punctuation, grammar and good words. Worth 4 marks.","Check capital letters, full stops, and the spelling of names."]
];

/* ---------- v16.1: support for pupils working towards a 5 ---------- */
const S7FIVE={
 brave:"The bracket ‘(well he deserves that name)’ makes the praise sound certain, so the audience trusts that Macbeth is a hero. This makes his fall more shocking, because the skill in killing that Scotland admires here is the same skill that later makes him a ‘butcher’.",
 vaulting:"‘O’er-leaps itself’ suggests that ambition defeats itself: the jump is so big that the rider falls. Shakespeare lets Macbeth predict his own downfall, so his tragedy comes from choosing something he already knows will ruin him.",
 sleep:"Sleep is called ‘innocent’, just like the sleeping Duncan. By killing a man in his sleep, Macbeth has attacked innocence itself, so the punishment fits the crime: the man who killed a sleeper can never sleep again.",
 scorpions:"Scorpions are small, hidden and deadly. The image suggests that Macbeth fears secret threats, not armies, which explains why he turns on his friend Banquo. Calling her ‘dear wife’ in the same line shows that he still needs her, even as he starts to keep secrets from her.",
 spot:"The commands ‘Out’ and ‘out, I say’ sound like the Lady Macbeth of Act 1, who gave orders to spirits. Now her orders do not work, so Shakespeare shows that her power was never as complete as she believed.",
 graces:"Malcolm is only pretending to lack these qualities, to test whether Macduff can be trusted. This shows that a good king must also be careful, so Shakespeare contrasts Malcolm’s caution with Duncan’s easy trust and Macbeth’s tyranny.",
 black:"The aside comes straight after Duncan has praised Macbeth. The king trusts the very man who is hiding ‘desires’ to kill him, so Shakespeare creates dramatic irony: the audience knows a secret that Duncan does not.",
 unsex:"‘Unsex’ is a strange, shocking word. By making Lady Macbeth reject her own nature, Shakespeare suggests that the murder breaks the natural order even before it happens.",
 man:"Lady Macbeth wins the argument without answering any of Macbeth’s reasons. She changes the question from ‘Is it right?’ to ‘Are you a man?’, so Shakespeare shows how persuasion can replace thinking.",
 water:"‘Little’ shrinks the murder to a small mess. The line comes just after Macbeth says that all the oceans could not clean his hand, so the contrast shows how differently they face guilt at first, before their roles reverse in Act 5.",
 wicked:"In Act 1 the witches came to Macbeth. Now he goes to them, so Shakespeare shows that he now chooses evil instead of being tempted by it.",
 butcher:"‘Butcher’ is the play’s final verdict on Macbeth. But the audience has heard his private thoughts, so the word may feel true and also incomplete: he knew what he was doing, and he suffered for it.",
 tomorrow:"Macbeth reacts to his wife’s death with weariness, not grief. His ambition has emptied out his feelings, so Shakespeare shows that the cost of power is losing everything that gave life meaning.",
 bleed:"Shakespeare turns Scotland into a wounded body, so Macbeth’s violence is no longer private. The whole country becomes his victim, which justifies the rebellion against him.",
 blood:"‘They say’ shows that Macbeth knows the old belief that murder will always be revealed. The repetition makes it sound like a law he cannot break, so his later violence seems both a choice and a trap."
};
const S7XFIVE={
 spirits:"This matters at this point because she says it before Macbeth has agreed to anything: the plan begins with her, which makes her collapse in Act 5 more striking.",
 reasons:"This matters at this point because it comes just before Lady Macbeth enters: Macbeth has already talked himself out of the murder, so her persuasion, not his reasoning, decides what happens next.",
 courage:"This matters because she never answers Macbeth’s reasons; she changes the question to whether he is a man, which shows how persuasion can replace moral thinking.",
 sleep:"This matters at this point because Macbeth has only just become a murderer: his punishment begins before anyone has even discovered the crime.",
 scorpions:"This matters because it is the first murder Macbeth plans without his wife, which shows that he no longer needs her to push him.",
 spot:"This matters because we only see her guilt through the doctor and the gentlewoman, who watch her in secret, which suggests that she is now completely alone."
};
const S7PBDEV={
 ambition:"This matters because his downfall is not caused by the witches alone: he sees the danger clearly and chooses it anyway.",
 guilt:"This matters at this point because the punishment begins before anyone has discovered the crime, so Shakespeare suggests that guilt is harsher than any outside justice.",
 man:"This matters because Lady Macbeth wins without answering any of his reasons, which shows how dangerous this idea of manhood is.",
 power:"This matters because his new victims are no threat to him, which shows that power has made him cruel rather than safe.",
 lady:"This matters because her calm in Act 2 looked like strength, but Shakespeare reveals that it was only denial, which she cannot keep up.",
 king:"This matters because Malcolm is only pretending to lack these qualities, to test Macduff, which shows that a good king must also be careful."
};
const S7DEV={k:"d",n:"Develop",ao:["AO2","AO3"],d:"For a 5: say why it matters at this point, or what it shows that is not obvious.",st:["This matters at this point because ___.","This shows more than ___, because ___."]};
const S7WHY=[
 [1,"The witches say he will be king","Macbeth thinks about murder","The prophecy puts the idea in his head, but the ‘black and deep desires’ are his own."],
 [3,"Macbeth decides not to kill Duncan","He changes his mind","Lady Macbeth attacks his courage and his love until he gives in."],
 [5,"Duncan is murdered","Macbeth fears Banquo","Banquo heard the witches too, and they promised that his sons would be kings."],
 [6,"Fleance escapes","Macbeth goes back to the witches","He feels unsafe, and he wants to know what will happen."],
 [7,"Macbeth hears that Macduff has gone to England","Macbeth has Macduff’s family killed","He now acts on his first thought, with no hesitation at all."],
 [9,"Macduff’s family is murdered","Macduff kills Macbeth","Grief turns into revenge, and the prophecy does not protect Macbeth: Macduff was cut from his mother’s womb."]
];
const S7CHK5={story:"I can explain why one scene leads to the next.",quotes:"I can explain one word in a quotation as well as the whole line.",extract:"I can explain why a detail matters at that point in the play.",write:"I can add a sentence that develops my explanation.",exam:"I can build one argument across my paragraphs, and keep it up for 50 minutes."};
const S7AIM={
 4:{h:"Working towards a 4",d:"Get the basics secure, every time.",l:["Answer the exact question.","Understand the extract before you analyse it.","Use evidence that supports your point.","Explain it with ‘because’.","Write about the extract and the whole play."]},
 5:{h:"Working towards a 5",d:"Go deeper, and connect your ideas.",l:["Build one argument across your paragraphs.","Explain a specific word or image, not the whole line.","Say why a detail matters at that point in the play.","Link moments to show change, contrast or consequence.","Use context to explain the evidence."]}
};


/* ---------- teacher notes, one per step ---------- */
const S7TN={
 story:"Use the order game as a starter, then turn the pictures off once it is secure. For quick retrieval, give a scene number and ask for the event and one big idea, or give a phrase and ask for the scene. For pupils working towards a 5, ‘Why does it happen?’ (Stretch) asks for cause and consequence.",
 quotes:"Put a quotation page on the board (Present) and explode it together, one lens at a time. For independent practice, set ‘Icons only’ or ‘On my own’. The quiz runs from recognition (fill the gap) to recall (which scene). ‘Push it to a 5’ (Stretch) gives a developed reading to compare with the ‘Write it’ sentence.",
 extract:"Passes 1 and 2 work well as paired reading; Passes 3 and 4 as individual writing. ‘Hide the plain English’ turns Pass 1 into a test. The 90-second timer can be run on the board with any extract. At Stretch, Pass 4 adds a fifth box, Develop.",
 write:"Start each pupil at the round they can manage, and move them on when the writing is secure. At Stretch, a fifth box, Develop, adds the sentence that takes a paragraph towards a 5; ‘From grade 4 to grade 5’ has worked examples.",
 exam:"The decoder and the three-minute plan can be practised on their own, without writing the essay. ‘What to aim for’ (Useful) has separate habit lists for pupils working towards a 4 and towards a 5; ‘Two answers compared’ (Stretch) shows the difference."
};
const S7DIAG=[
 ["Retells the plot","Ask for a one-sentence answer to the question","Step 5: read the question · Step 4: the ‘because’ test","exam:decode"],
 ["Drifts off the question","Underline the focus word after each paragraph","Step 5: read the question","exam:decode"],
 ["Can’t use the extract","Ask for a plain-English paraphrase of four lines","Step 3: Pass 1","extract:work"],
 ["Knows the plot, not the quotations","Allow scene references: does the quality rise?","Step 2: the six · if you forget","quotes:six"],
 ["Quotes, but doesn’t explain","Ask ‘because?’ aloud","Step 4: the ‘because’ test","write:because"],
 ["Names techniques only","Ban terminology for one paragraph","Step 4: don’t just spot devices","write:devices"],
 ["Only writes about the extract","Ask for three linked scenes aloud","Step 1: ten scenes · Step 4: connect","story:spine"],
 ["Bolts on context","Remove the context: does the argument improve?","Step 4: big ideas and context","write:context"],
 ["Strong aloud, weak on paper","Scribe the oral answer and compare","Step 4: build a paragraph (round 1)","write:build"],
 ["Writes too little","Compare an untimed and a timed paragraph","Step 5: the shape of your answer","exam:shape"],
 ["Explains in general, not specific words","Ask: which single word does the work?","A quotation page: Push it to a 5","quotes:six"],
 ["Links moments, but doesn’t explain the link","Ask: same, change, contrast or consequence?","Step 4: connect two moments","write:connect"],
 ["Separate points, no line of argument","Ask for the whole answer in one sentence","Step 5: plan · Two answers compared","exam:plan"]
];

/* ---------- state ---------- */
const S7={page:"start",sub:null,tier:+(lsGet("lf7-tier")||1)||1,help:+(lsGet("lf7-help")||1)||1,spine:0,lens:0,
 x:lsGet("lf7-x")||"spirits",pass:1,xp:{picked:[],checked:false},plain:true,ord:null,qz:null,
 focus:lsGet("lf7-focus")||"ambition",round:+(lsGet("lf7-round")||1)||1,plan:lsGet("lf7-plan")||"guilt",dec:[],ladder:[1,1],build:{who:null,as:null,bec:null},t90:null};
const S7P=["start","story","quotes","extract","write","exam","teachers"];
if(!S7X.some(x=>x.id===S7.x))S7.x="spirits";if(!S7PB.some(x=>x.id===S7.focus))S7.focus="ambition";if(!S7PLAN[S7.plan])S7.plan="guilt";
const s7n=k=>lsGet("lf7-n-"+k)||"";
const s7qById=id=>S7Q.find(q=>q.id===id);
const s7x=()=>S7X.find(x=>x.id===S7.x)||S7X[0];
const s7tierOK=t=>t==="m"||(t==="u"&&S7.tier>=2)||(t==="x"&&S7.tier>=3);
function s7chk(){try{return JSON.parse(lsGet("lf7-chk")||"{}")}catch(e){return {}}}
function s7done(id){return (s7chk()[id]||[]).slice(0,3).filter(Boolean).length}
const S7TL={m:"Must know",u:"Useful",x:"Stretch"};
function s7tier(t){return '<span class="s7t" data-t="'+t+'"><i aria-hidden="true"></i>'+S7TL[t]+'</span>'}
const S7AOT={AO1:"AO1: answer the question and use evidence",AO2:"AO2: explain Shakespeare’s choices",AO3:"AO3: link to big ideas and context",AO4:"AO4: spelling, punctuation and grammar"};
function s7ao(list){return '<span class="s7aos">'+list.map(a=>'<button type="button" class="s7ao" data-s7go="exam:aos" style="--ac:var(--'+AOC[a]+')" title="'+S7AOT[a]+'">'+a+'</button>').join("")+'</span>'}
const S7SAY="speechSynthesis" in window;
const S7SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function s7hear(text,lab){if(!S7SAY)return"";return '<button type="button" class="s7hear" data-s7say="'+esc(text)+'" aria-label="'+(lab||"Hear it read aloud")+'">'+S7SPK+'<span>Hear it</span></button>'}
function s7speak(t,btn){try{speechSynthesis.cancel();document.querySelectorAll(".s7hear.on").forEach(b=>b.classList.remove("on"));const u=new SpeechSynthesisUtterance(String(t).replace(/ \/ /g,", ").replace(/___/g,"blank"));u.lang="en-GB";u.rate=.88;const v=(speechSynthesis.getVoices()||[]).find(v=>/en[-_]GB/i.test(v.lang));if(v)u.voice=v;if(btn){btn.classList.add("on");u.onend=u.onerror=()=>btn.classList.remove("on")}speechSynthesis.speak(u)}catch(e){}}
function s7sec(t,id,h,sub,body,cls){return '<section class="s7sec'+(cls?" "+cls:"")+'" data-t="'+t+'" id="s7-'+id+'"><header class="s7sh">'+s7tier(t)+'<h2>'+h+'</h2>'+(sub?'<p class="s7sub">'+sub+'</p>':'')+'</header>'+body+'</section>'}
function s7sc(sc){const m=String(sc).match(/^(\d)\.(\d)$/);return m?"Act "+m[1]+" Scene "+m[2]:"Act "+sc.charAt(0)+" · "+sc}
function s7stems(st){return '<p class="s7stem"><span class="mono">Start with</span> '+st.map(esc).join(' <span class="s7or">or</span> ')+'</p>'}
function s7ta(key,rows,lab,ph){return '<textarea rows="'+(rows||2)+'" data-s7n="'+key+'" aria-label="'+esc(lab||"Your writing")+'"'+(ph?' placeholder="'+esc(ph)+'"':'')+'>'+esc(s7n(key))+'</textarea>'}
function s7model(id,text,lab){return '<button type="button" class="s7small" data-s7show="'+id+'" aria-expanded="false">'+(lab||"Show the model")+'</button><div class="s7model" id="'+id+'" hidden><p>'+esc(text)+'</p></div>'}
function s7gaps(t){return esc(t).replace(/\[\[(.+?)\]\]/g,(m,w)=>'<button type="button" class="s7gap" data-s7gap aria-label="Hidden word. Tap to see it."><span>'+w+'</span></button>')}

/* ---------- the stair, for the title: five steps up to Duncan's door, with bare feet on the treads and the dagger of 2.1 in the air ---------- */
const S7SOLE="M0 -13 C6 -13 8 -5 7 2 C6 8 5 10 5 13 C5 17 2.5 19 0 19 C-3 19 -5 17 -5 13 C-5 9 -7 5 -7 -1 C-7 -8 -5 -13 0 -13Z",
 S7TOES='<circle cx="-4.6" cy="-17.5" r="2.6"/><circle cx="-0.8" cy="-19.6" r="2.2"/><circle cx="2.6" cy="-19" r="2"/><circle cx="5.4" cy="-17" r="1.8"/><circle cx="7.2" cy="-14" r="1.5"/>';
/* at: on a step's own page, the feet have climbed as far as that step and its riser is red */
function s7stair(at){const hw=[205,184,165,148,133,120],y=[322,291,270,243,225.5,201.5,187,165.5,153.5,134.5,123],c=230,f=n=>n.toFixed(1);
 const lit=(yy)=>{const t=(yy-123)/199;return [228-6*t,270+52*t]};
 let s='<svg class="s7stairs glyph" viewBox="0 0 460 366" aria-hidden="true" focusable="false"><g filter="url(#rough)">';
 s+='<path class="s" stroke-width="2.4" d="M28 40 H70 M28 40 V58 M96 118 H128 M128 118 V104 M20 150 H50 M50 150 V168 M392 128 H430 M430 128 V146 M410 26 H440 M410 26 V42 M372 166 H396 M56 196 H74 M410 208 H438 M410 208 V222"/>';
 s+='<path d="M168 126 V60 Q168 8 230 5 Q292 8 292 60 V126Z"/><path class="p" d="M181 126 V62 Q181 20 230 17 Q279 20 279 62 V126Z"/><path class="r" d="M184 126 V63 Q184 23 230 20 Q276 23 276 63 V126Z"/>';
 s+='<path d="M181 126 V62 Q181 28 206 20 L230 30 V120 Z"/><path class="sp" stroke-width="2" d="M194 34 V122 M206 27 V121 M218 30 V120"/><path class="sp" stroke-width="2.4" d="M183 58 H229 M183 98 H229"/><circle class="sp" stroke-width="2.6" cx="223" cy="80" r="4"/>';
 for(let k=0;k<5;k++){const yf=y[2*k+1],yb=y[2*k+2],a=hw[k],b=hw[k+1],yr=y[2*k],F=lit(yf),B=lit(yb),done=s7done(S7PAGES[k].id)===3;
  s+='<path class="ps" stroke-width="2.4" d="M'+(c-a)+' '+yf+' L'+(c-b)+' '+yb+' H'+(c+b)+' L'+(c+a)+' '+yf+'Z"/><path class="r" d="M'+f(F[0])+' '+(yf-1)+' L'+f(B[0])+' '+(yb+1)+' H'+f(B[1])+' L'+f(F[1])+' '+(yf-1)+'Z"/>';
  s+='<path class="s7rise'+(at?k<at?" on":"":done?" done":"")+'" d="M'+(c-a)+' '+yf+' H'+(c+a)+' V'+yr+' H'+(c-a)+'Z"/><path class="sp" stroke-width="1.8" d="M'+(c-a*.55)+' '+(yf+3)+' V'+(yr-3)+' M'+(c+a*.6)+' '+(yf+3)+' V'+(yr-3)+'"/>'}
 s+='<path class="s" stroke-width="2.6" d="M4 322 H456"/>';
 s+='<path d="M352 58 H372 L366 72 H358Z M359 72 H365 L364 116 H360Z M356 88 H368 V93 H356Z"/><g class="flame"><path class="r" d="M362 58 Q344 46 356 28 Q358 38 364 34 Q364 24 372 18 Q370 32 376 40 Q380 52 362 58Z"/></g>';
 s+='<g class="s7fp" style="--i:9"><g transform="translate(92 88) rotate(-7)"><path class="sr" stroke-width="2.8" stroke-linejoin="round" d="M56 0 L10 -8 L10 8Z M10 -17 H4 V17 H10Z M4 -4 H-22 V4 H4Z"/><circle class="sr" stroke-width="2.8" cx="-28" cy="0" r="5"/></g></g></g>';
 const foot=(i,x,yy,k,L,p)=>'<g class="s7fp'+(p?' p':'')+'" style="--i:'+i+'"><g transform="translate('+x+' '+yy+') scale('+(L?-k:k)+' '+(k*(p?.42:.56)).toFixed(2)+') rotate(5)"><path d="'+S7SOLE+'"/>'+S7TOES+'</g></g>';
 s+='<g filter="url(#rough)">'+foot(0,228,352,1.15,1)+foot(1,268,337,1.08,0);
 [[238,281,.92,1],[270,235,.82,0],[241,194.8,.74,1],[262,160,.62,0],[244,129.2,.54,1]].slice(0,at||5).forEach((q,i)=>{s+=foot(i+2,q[0],q[1],q[2],q[3],1)});
 s+='</g><g class="s7rn">'+[0,1,2,3,4].map(k=>'<text x="'+(c-hw[k]*.78).toFixed(0)+'" y="'+f((y[2*k]+y[2*k+1])/2+[8,7,6.2,5.6,5][k])+'" font-size="'+[25,22,19.5,17.5,15.5][k]+'" text-anchor="middle">'+(k+1)+'</text>').join("")+'</g>';
 return s+'</svg>'}
GL.feet=()=>{const sole="M0 -13 C6 -13 8 -5 7 2 C6 8 5 10 5 13 C5 17 2.5 19 0 19 C-3 19 -5 17 -5 13 C-5 9 -7 5 -7 -1 C-7 -8 -5 -13 0 -13Z",toes='<circle cx="-4.6" cy="-17.5" r="2.6"/><circle cx="-0.8" cy="-19.6" r="2.2"/><circle cx="2.6" cy="-19" r="2"/><circle cx="5.4" cy="-17" r="1.8"/><circle cx="7.2" cy="-14" r="1.5"/>';return '<g transform="translate(34 60) rotate(-10) scale(-1.75 1.75)"><path d="'+sole+'"/>'+toes+'</g><g transform="translate(68 42) rotate(10) scale(1.75)"><g class="r"><path d="'+sole+'"/>'+toes+'</g></g>'};

/* ---------- page frame ---------- */
function s7head(P){return '<header class="s7head"><div class="s7num" aria-hidden="true">'+P.n+'</div><div class="s7ht"><p class="s7kick"><span class="mono">Step '+P.n+' of 5</span>'+s7ao(P.ao)+'</p><h1 id="s7h1" tabindex="-1">'+P.h+'</h1><p class="s7goal"><span class="mono">By the end</span>'+esc(P.goal)+'</p></div><div class="s7hg">'+(P.n>0&&P.n<6?s7stair(P.n):G(P.g))+'</div></header>'+
 '<div class="s7short"><p class="lab">In short</p><p class="s7sl">'+P.short.map(s=>'<span>'+esc(s)+'</span>').join("")+'</p>'+s7hear(P.short.join(" "))+'</div>'}
function s7foot(P){const c=s7chk()[P.id]||[],all=P.chk.every((_,i)=>c[i]),i=S7PAGES.indexOf(P),prev=S7PAGES[i-1],next=S7PAGES[i+1];
 return '<div class="s7hidden" id="s7-hidden" role="status"></div>'+
 '<section class="s7check" id="s7-check"><p class="lab">Check yourself</p><h2>Can you do this?</h2><ul>'+P.chk.map((s,k)=>'<li><button type="button" class="s7tick" data-s7chk="'+P.id+':'+k+'" aria-pressed="'+!!c[k]+'"><i aria-hidden="true"></i><span>'+esc(s)+'</span></button></li>').join("")+'</ul>'+
 '<div class="s7only5 s7chk5">'+s7tier("x")+'<span class="mono">Working towards a 5</span><button type="button" class="s7tick" data-s7chk="'+P.id+':3" aria-pressed="'+!!c[3]+'"><i aria-hidden="true"></i><span>'+esc(S7CHK5[P.id])+'</span></button></div>'+
 (all?'<p class="s7rhyme"><span>‘'+verse(P.rhyme)+'’</span><span class="mono">The weïrd sisters</span></p>':'<p class="s7hint">Tick each one when you can do it without help.</p>')+'</section>'+
 '<details class="s7tnote"><summary><span class="mono">For teachers</span> Teaching this step</summary><p>'+S7TN[P.id]+'</p><button type="button" class="s7small" data-s7go="teachers">All teacher notes →</button></details>'+
 '<nav class="s7nav" aria-label="Previous and next step">'+(prev?'<button type="button" data-s7go="'+prev.id+'"><span class="mono">Back</span>Step '+prev.n+': '+prev.t+'</button>':'<button type="button" data-s7go="start"><span class="mono">Back</span>The start</button>')+
 (next?'<button type="button" class="s7next" data-s7go="'+next.id+'"><span class="mono">Next</span>Step '+next.n+': '+next.t+'</button>':'<button type="button" class="s7next" data-s7go="start"><span class="mono">Finished?</span>Back to the start</button>')+'</nav>'}

/* ---------- START ---------- */
function s7Start(){const next=S7PAGES.find(P=>s7done(P.id)<3);const last=lsGet("lf7-last");
 const stones=S7PAGES.map(P=>{const d=s7done(P.id);return '<li class="s7stone'+(d===3?" done":d?" part":"")+'" style="--i:'+(P.n-1)+'"><button type="button" data-s7go="'+P.id+'"><span class="s7sn">'+P.n+'</span><span class="s7sg">'+G(P.g)+'</span><b>'+P.h+'</b><span class="s7sgoal">'+esc(P.goal)+'</span><span class="s7sst mono">'+(d===3?"Done ✓":d?d+" of 3 ticked":"Not started")+'</span></button></li>'}).join("");
 return '<header class="s7hero"><div class="s7ht"><p class="s7kick"><span class="mono">Hereafter · for grades 4 and 5</span></p><h1 class="s7title" id="s7h1" tabindex="-1">Step by step</h1>'+
 '<p class="s7motto">‘Thou sure and firm-set earth,<br>Hear not my steps’<span class="mono">Macbeth, 2.1</span></p><p class="s7wink">Macbeth hoped nobody would hear his steps. Here, every step you take counts.</p></div><div class="s7heroart">'+s7stair()+'</div></header>'+
 '<div class="s7short"><p class="lab">In short</p><p class="s7sl"><span>This is a calmer way through Macbeth.</span><span>There are five steps.</span><span>Each step has a few things to learn, and one thing to do.</span></p>'+s7hear("This is a calmer way through Macbeth. There are five steps. Each step has a few things to learn, and one thing to do.")+'</div>'+
 '<section class="s7sec s7plain" id="s7-path"><header class="s7sh"><h2>Your five steps</h2><p class="s7sub">Do them in order. Tick the boxes at the end of each step.</p></header><ol class="s7path">'+stones+'</ol>'+
 '<div class="s7aim" role="group" aria-label="Which grade are you working towards?"><p class="lab">Which grade are you working towards?</p><div class="s7aimg">'+[4,5].map(g=>{const A=S7AIM[g],on=lsGet("lf7-aim")===String(g);return '<button type="button" class="s7aimc'+(on?" on":"")+'" data-s7aim="'+g+'" aria-pressed="'+on+'"><span class="s7aimn">'+g+'</span><span class="s7aimt"><b>'+A.h+'</b><span>'+A.d+'</span><span class="mono">'+(g===4?"Shows: Must know. Add Useful when you are ready.":"Shows: everything, including Stretch.")+'</span></span></button>'}).join("")+'</div></div>'+
 '<div class="s7row s7go1">'+(next?'<button type="button" class="btn red big" data-s7go="'+next.id+'">'+(s7done(next.id)||next.n>1?"Carry on: ":"Start with ")+'Step '+next.n+': '+next.t+' →</button>':'<button type="button" class="btn red big" data-s7go="exam">All five done. Practise a question →</button>')+(last&&last!=="start"&&last.indexOf("-")>0?'<button type="button" class="btn" data-s7go="last">Back to where you were</button>':'')+'</div></section>'+
 '<div class="s7two"><section class="s7box"><p class="lab">What the examiner wants</p><h2>Four things</h2><ul class="s7aol">'+S7AOS.map(a=>'<li><span class="s7aob" style="--ac:var(--'+a[1]+')">'+a[0]+'</span><span>'+esc(a[2])+'</span></li>').join("")+'</ul><button type="button" class="s7small" data-s7go="exam:aos">What each one looks like →</button></section>'+
 '<section class="s7box"><p class="lab">How the colours work</p><h2>What to learn first</h2><ul class="s7legend"><li>'+s7tier("m")+'<span>The core. Everyone learns this first.</span></li><li>'+s7tier("u")+'<span>Learn this next. It helps you move up.</span></li><li>'+s7tier("x")+'<span>For pupils working towards a 5.</span></li><li><span class="s7lc stem">Purple</span><span>Sentence starters, to help you write.</span></li><li><span class="s7lc def">Pink</span><span>What a word means.</span></li></ul><p class="s7hint">Use <b>Show</b> at the top to choose how much you see.</p></section></div>'+
 '<section class="s7box s7tcta"><div>'+G("book")+'</div><div><h2>Teacher notes</h2><p>Routes for a 4 and a 5, a diagnostic table, session and six-week plans, and access arrangements. Each step also has a short ‘Teaching this step’ note.</p><button type="button" class="btn" data-s7go="teachers">Teacher notes →</button></div></section>'}

/* ---------- STEP 1 · STORY ---------- */
function s7spineDetail(k){const s=S7SPINE[k],q=s7qById(s.q);return '<div class="s7spdc"><div class="s7spdg">'+G(s.g)+'</div><div class="s7spdt"><p class="mono">'+s.sc+' · scene '+(k+1)+' of 10</p><h3>'+s.t+'</h3><dl class="s7four"><div><dt>What happens</dt><dd>'+esc(s.what)+'</dd></div><div><dt>The character</dt><dd>'+esc(s.who)+'</dd></div><div><dt>Big ideas</dt><dd>'+s.idea.join(" · ")+'</dd></div><div><dt>One phrase</dt><dd><button type="button" class="s7qlink" data-s7q="'+q.id+'">‘'+esc(q.t)+'’</button></dd></div></dl>'+
 '<div class="s7row"><button type="button" class="s7small" data-s7spine="'+(k-1)+'"'+(k?'':' disabled')+'>← Before</button><button type="button" class="s7small" data-s7spine="'+(k+1)+'"'+(k<9?'':' disabled')+'>After →</button>'+s7hear(s.t+". "+s.what+" "+s.who)+'<button type="button" class="s7link" data-openev="'+s.ev+'">See it in the full timeline</button></div></div></div>'}
function s7spineHTML(){const i=S7.spine;let lastAct=0;return '<ol class="s7spine">'+S7SPINE.map((s,k)=>{const na=s.act!==lastAct;lastAct=s.act;return '<li class="s7sp'+(k===i?" on":"")+(na?" newact":"")+'" data-act="'+ACTS[s.act-1].r+'"><button type="button" data-s7spine="'+k+'" aria-pressed="'+(k===i)+'"><span class="s7spg">'+G(s.g)+'</span><span class="s7spn">'+(k+1)+'</span><span class="s7spt">'+s.t+'</span><span class="s7sps mono">'+s.sc+'</span></button>'+(k===i?'<div class="s7spd-in">'+s7spineDetail(k)+'</div>':'')+'</li>'}).join("")+'</ol><div class="s7spd" aria-live="polite">'+s7spineDetail(i)+'</div>'}
function s7ordNew(pics){S7.ord={mode:"order",deck:shuffle([...Array(10).keys()]),placed:[],wrong:null,pics:pics!==false,miss:null}}
function s7missNew(){const O=S7.ord;const hide=sample([...Array(10).keys()],3).sort((a,b)=>a-b);O.mode="miss";O.miss={hide,found:[],wrong:null,opts:null};s7missOpts()}
function s7missOpts(){const M=S7.ord.miss,cur=M.hide.find(h=>!M.found.includes(h));if(cur==null){M.opts=null;return}M.opts=shuffle([cur,...sample([...Array(10).keys()].filter(k=>k!==cur),3)])}
function s7ordHTML(){if(!S7.ord)s7ordNew();const O=S7.ord;
 const top='<div class="s7gtop"><div class="seg" role="group" aria-label="Choose a game"><button type="button" data-s7ord="m:order" aria-pressed="'+(O.mode==="order")+'">Put in order</button><button type="button" data-s7ord="m:miss" aria-pressed="'+(O.mode==="miss")+'">What’s missing?</button></div>'+(O.mode==="order"?'<button type="button" class="s7small" data-s7ord="pics" aria-pressed="'+O.pics+'">Pictures: '+(O.pics?"on":"off")+'</button>':'')+'</div>';
 if(O.mode==="miss"){const M=O.miss,cur=M.hide.find(h=>!M.found.includes(h));
  return top+'<p class="s7gq">'+(cur==null?'You found all three. Well done.':'Three scenes are missing. What happens in scene <b>'+(cur+1)+'</b>?')+'</p><ol class="s7line">'+S7SPINE.map((s,k)=>{const hidden=M.hide.includes(k)&&!M.found.includes(k);return '<li class="'+(hidden?(k===cur?"ask":"q"):"in")+'">'+(hidden?'<span class="mono">'+(k+1)+' ?</span>':G(s.g)+'<span>'+s.t+'</span>')+'</li>'}).join("")+'</ol>'+
  (cur==null?'<div class="s7row"><button type="button" class="btn red" data-s7ord="again">Play again</button></div>':'<div class="s7pool">'+M.opts.map(k=>'<button type="button" class="s7card'+(M.wrong===k?" no":"")+'" data-s7ord="x'+k+'">'+G(S7SPINE[k].g)+'<span>'+S7SPINE[k].t+'</span></button>').join("")+'</div>'+(M.wrong!=null?'<p class="s7gmsg" role="status">Not that one. Look at the scenes before and after the gap.</p>':''))}
 const done=O.placed.length===10;
 return top+'<p class="s7gq">'+(done?'All ten, in the right order. Well done.':'Tap the scene that comes <b>'+(O.placed.length?"next":"first")+'</b>.')+'</p><ol class="s7line">'+[...Array(10).keys()].map(k=>{const s=O.placed[k]!=null?S7SPINE[O.placed[k]]:null;return '<li class="'+(s?"in":"")+'">'+(s?(O.pics?G(s.g):'')+'<span>'+s.t+'</span>':'<span class="mono">'+(k+1)+'</span>')+'</li>'}).join("")+'</ol>'+
 (done?'<div class="s7row"><button type="button" class="btn red" data-s7ord="again">Play again</button>'+(O.pics?'<button type="button" class="btn" data-s7ord="nopics">Harder: no pictures</button>':'')+'<button type="button" class="btn" data-s7ord="m:miss">Try ‘What’s missing?’</button></div>':
 '<div class="s7pool">'+O.deck.filter(i=>!O.placed.includes(i)).map(i=>{const s=S7SPINE[i];return '<button type="button" class="s7card'+(O.wrong===i?" no":"")+'" data-s7ord="'+i+'">'+(O.pics?G(s.g):'')+'<span>'+s.t+'</span></button>'}).join("")+'</div>'+(O.wrong!=null?'<p class="s7gmsg" role="status">Not yet. Something else happens before that.</p>':''))}
const S7R={};
S7R.story=()=>s7sec("m","people","Who is who?","Seven people to know. Read each card.",'<ul class="s7people">'+S7PEOPLE.map(p=>'<li class="s7pp">'+G(p.g)+'<div><h3>'+p.n+'</h3><p>'+esc(p.who)+'</p><dl><div><dt>Wants</dt><dd>'+esc(p.wants)+'</dd></div><div><dt>In the end</dt><dd>'+esc(p.end)+'</dd></div></dl></div></li>').join("")+'</ul>')+
 s7sec("m","spine","The play in ten scenes","Tap a scene. Each one has the same four parts.",'<div id="s7spinebox">'+s7spineHTML()+'</div>')+
 s7sec("m","order","Put the scenes in order","A game. Play it until you can do it without the pictures.",'<div class="s7game" id="s7ordbox">'+s7ordHTML()+'</div>')+
 s7sec("u","journey","How the Macbeths change","Read along each line, from left to right.",'<div class="s7jour">'+[["macbeth","Macbeth","swords"],["lady","Lady Macbeth","hands"]].map(([k,n,g])=>'<div class="s7jr"><div class="s7jrh">'+G(g)+'<h3>'+n+'</h3></div><ol>'+S7JOURNEY[k].map((s,i)=>'<li style="--i:'+i+'"><span class="mono">'+s[0]+'</span><b>'+s[1]+'</b></li>').join("")+'</ol></div>').join("")+'</div><p class="s7stem"><span class="mono">Say it</span> At the start, Macbeth is ___. By the end, he is ___.</p>')+
 s7sec("u","ideas","The big ideas","Exam questions are usually about one of these.",'<ul class="s7ideas">'+S7IDEAS.map(d=>'<li><h3>'+d[0]+'</h3><p>'+esc(d[1])+'</p><p class="s7idsc"><span class="mono">See scenes</span>'+d[2].map(k=>'<button type="button" class="s7chipb" data-s7spine="'+k+'" data-s7jump="spine">'+(k+1)+' · '+S7SPINE[k].t+'</button>').join("")+'</p></li>').join("")+'</ul>')+
 s7sec("x","why","Why does it happen?","Answers near a 5 explain how one moment leads to the next.",'<ol class="s7why">'+S7WHY.map((w,i)=>'<li style="--i:'+i+'"><div class="s7whyr"><span class="s7wa">'+esc(w[1])+'</span><span class="s7rel" aria-hidden="true">⇒</span><span class="s7wb">'+esc(w[2])+'</span></div><button type="button" class="s7small" data-s7show="s7why'+i+'" aria-expanded="false">Why?</button><p class="s7model" id="s7why'+i+'" hidden>'+esc(w[3])+'</p></li>').join("")+'</ol><p class="s7stem"><span class="mono">Start with</span> This happens because ___. This leads to ___.</p>')+
 s7sec("x","deeper","Go deeper","The full site has every scene, every line and every character.",'<div class="s7row"><button type="button" class="btn" data-view-go="timeline">The whole timeline</button><button type="button" class="btn" data-view-go="read">Read the whole play</button><button type="button" class="btn" data-view-go="people">The relationship map</button></div>');

/* ---------- STEP 2 · QUOTES ---------- */
function s7qcard(q){return '<article class="s7qc"><div class="s7qcg">'+G(q.g)+'</div><blockquote>‘'+esc(q.t)+'’</blockquote><p class="s7qcw">'+esc(q.sp)+' · '+s7sc(q.sc)+'</p><p class="s7qcp">'+esc(q.say)+'</p><p class="s7qct"><span class="mono">Use it for</span>'+q.fx.map(f=>'<span>'+f[0]+'</span>').join("")+'</p><div class="s7qcb"><button type="button" class="btn red" data-s7q="'+q.id+'">Explode it</button>'+s7hear(q.full)+'</div></article>'}
function s7qzQ(q,mode){const SPK=["Macbeth","Lady Macbeth","The Captain","Malcolm","Macduff","Second Witch"],sp=q.sp.replace(/ \(aside\)/,"");
 if(mode==="gap"){const src=q.gt||q.t,i=src.toLowerCase().lastIndexOf(q.gw.toLowerCase()),others=[...new Set(S7Q.map(x=>x.gw.toLowerCase()))].filter(w=>w!==q.gw.toLowerCase());return {q,ask:"Fill the gap.",show:'‘'+verse(src.slice(0,i))+'<span class="s7blank">______</span>'+verse(src.slice(i+q.gw.length))+'’',opts:shuffle([q.gw,...sample(others,3)]),ans:q.gw}}
 if(mode==="who")return {q,ask:"Who says it?",show:'‘'+verse(q.t)+'’',opts:shuffle([sp,...sample(SPK.filter(s=>s!==sp),3)]),ans:sp};
 const ans=S7SPINE[q.sn].t;return {q,ask:"Which scene is it from?",show:'‘'+verse(q.t)+'’',opts:shuffle([ans,...sample(S7SPINE.filter((s,k)=>k!==q.sn).map(s=>s.t),3)]),ans}}
function s7qzNew(mode){const pool=S7Q.filter(q=>s7tierOK(q.tier));S7.qz={mode,qs:sample(pool,Math.min(6,pool.length)).map(q=>s7qzQ(q,mode)),k:0,picked:null,score:0}}
function s7qzHTML(){if(!S7.qz)s7qzNew("gap");const Z=S7.qz,n=Z.qs.length;
 const modes='<div class="seg" role="group" aria-label="Kind of question">'+[["gap","Fill the gap"],["who","Who says it?"],["scene","Which scene?"]].map(([m,l])=>'<button type="button" data-s7quiz="mode:'+m+'" aria-pressed="'+(Z.mode===m)+'">'+l+'</button>').join("")+'</div>';
 if(Z.k>=n)return modes+'<div class="s7qzend"><p class="s7big">'+Z.score+' <small>out of</small> '+n+'</p><p>'+(Z.score===n?'Every one. ‘Thou hast it now.’':Z.score>=n-2?'Nearly there. Go again to make them stick.':'Go back to the cards, then try again.')+'</p><button type="button" class="btn red" data-s7quiz="again">Six more questions</button></div>';
 const Q=Z.qs[Z.k],p=Z.picked;
 return modes+'<div class="s7qzc"><p class="mono">Question '+(Z.k+1)+' of '+n+' · '+Z.score+' right so far</p><p class="s7qzask">'+Q.ask+'</p><blockquote class="s7qzq">'+Q.show+'</blockquote><div class="s7opts">'+Q.opts.map((o,i)=>{let c="s7opt";if(p!=null){if(o===Q.ans)c+=" ok";else if(i===p)c+=" no"}return '<button type="button" class="'+c+'" data-s7quiz="opt:'+i+'"'+(p!=null?' disabled':'')+'>'+esc(o)+'</button>'}).join("")+'</div>'+
 (p!=null?'<div class="s7qzfb" role="status"><p>'+(Q.opts[p]===Q.ans?'<b>Yes.</b> ':'<b>Not quite.</b> The answer is ‘'+esc(Q.ans)+'’. ')+esc(Q.q.say)+'</p><button type="button" class="btn red" data-s7quiz="next">'+(Z.k<n-1?"Next question →":"See your score")+'</button></div>':'')+'</div>'}
S7R.quotes=()=>{const how=[["Say it","Read it aloud three times."],["Mean it","Say it in plain English."],["See it","Picture it. Look at the drawing."],["Place it","Who says it? In which scene?"],["Use it","Write one sentence about it."]];
 return s7sec("m","how","How to learn a quotation","Five small steps. Do them in order, for each quotation.",'<ol class="s7how5">'+how.map((h,i)=>'<li><span class="s7n">'+(i+1)+'</span><b>'+h[0]+'</b><span>'+h[1]+'</span></li>').join("")+'</ol>')+
 s7sec("m","six","The six to know","Learn these first. Each one has a drawing to help you remember it.",'<div class="s7qgrid">'+S7Q.filter(q=>q.tier==="m").map(s7qcard).join("")+'</div>')+
 s7sec("m","forget","If you forget a quotation","Don’t freeze. Describe the moment instead. It still counts as evidence.",'<div class="s7swapbox"><p class="s7bad"><span class="mono">Instead of</span>Macbeth says ‘__________’.</p><p class="s7good"><span class="mono">Write</span>At the feast, Macbeth sees Banquo’s ghost and loses control in front of the lords.</p></div><p class="s7hint">Then explain what the moment shows, just as you would with a quotation.</p>')+
 s7sec("m","test","Test yourself","Six quick questions on the quotations you are showing.",'<div class="s7quiz" id="s7qz">'+s7qzHTML()+'</div>')+
 s7sec("u","more","Six more","Learn these when the first six feel easy.",'<div class="s7qgrid">'+S7Q.filter(q=>q.tier==="u").map(s7qcard).join("")+'</div>')+
 s7sec("x","stretch","Three for stretch","For when you want more to say.",'<div class="s7qgrid">'+S7Q.filter(q=>q.tier==="x").map(s7qcard).join("")+'</div><p class="s7hint">The full site has 80 quotations to explode. <button type="button" class="s7link" data-view-go="quotes">Open the quotation bank</button></p>')};

/* ---------- a single quotation: explode it ---------- */
function s7xkey(q){const norm=s=>String(s).toLowerCase().replace(/[^a-z]/g,"");const t=norm(q.t).slice(0,14);let best=null;Object.keys(EXPLODE).forEach(k=>{if(String(k).startsWith("u"))return;const X=EXPLODE[k];if(X&&norm(X.q).includes(t)&&!best)best=k});return best}
function s7lensHTML(q){const h=S7.help,k=Math.max(0,Math.min(4,S7.lens));
 const seg='<div class="s7helpseg"><span class="seg-lab">How much help?</span><div class="seg" role="group" aria-label="How much help">'+[[1,"With help"],[2,"Icons only"],[3,"On my own"]].map(([v,l])=>'<button type="button" data-s7help="'+v+'" aria-pressed="'+(h===v)+'">'+l+'</button>').join("")+'</div></div>';
 if(h===3)return seg+'<div class="s7solo"><label class="lab" for="s7solo">Explode it on your own</label><p class="s7hint">Picture the five icons around the quotation. Meaning, imagery, feeling, writer’s aims, link. Write as much as you can.</p><textarea id="s7solo" rows="7" data-s7n="q-'+q.id+'-solo">'+esc(s7n("q-"+q.id+"-solo"))+'</textarea><div class="s7row"><button type="button" class="s7small" data-s7help="2">Show me the icons</button>'+s7model("s7solom",q.w,"Show a model")+'</div></div>';
 const [key,name,gq,stem]=S7LENS[k],LL=q.L[key];
 return seg+'<div class="s7ltabs" role="group" aria-label="Choose a lens">'+S7LENS.map((x,j)=>'<button type="button" class="s7ltab" data-l="'+x[0]+'" data-s7lens="'+j+'" aria-pressed="'+(j===k)+'"><span class="s7li">'+ICON[x[0]]+'</span><span class="s7ln">'+x[1]+'</span>'+(s7n("q-"+q.id+"-"+x[0])?'<i class="s7ldot" title="Note written"></i>':'')+'</button>').join("")+'</div>'+
 '<div class="s7lp" data-l="'+key+'"><div class="s7lph"><span class="s7li big">'+ICON[key]+'</span><div><p class="s7lnm mono">Lens '+(k+1)+' of 5 · '+name+'</p>'+(h===1?'<p class="s7lq">'+esc(LL[0])+'</p>':'')+'</div></div>'+(h===1?'<p class="s7stem"><span class="mono">Start with</span> '+esc(stem)+'</p>':'')+
 '<label class="sr-only" for="s7ln">Your note: '+name+'</label><textarea id="s7ln" rows="3" data-s7n="q-'+q.id+'-'+key+'" placeholder="Say it first. Then write it here.">'+esc(s7n("q-"+q.id+"-"+key))+'</textarea>'+
 '<div class="s7row"><button type="button" class="s7small" data-s7show="s7lm" aria-expanded="false">Show me</button><span class="s7grow"></span><button type="button" class="s7small" data-s7lens="'+(k-1)+'"'+(k?'':' disabled')+'>← Back</button><button type="button" class="btn red" data-s7lens="'+(k<4?k+1:"w")+'">'+(k<4?"Next lens →":"Now write it →")+'</button></div><div class="s7model" id="s7lm" hidden><p>'+esc(LL[1])+'</p></div></div>'}
function s7QuotePage(id){const q=s7qById(id),i=S7Q.indexOf(q),prev=S7Q[(i+S7Q.length-1)%S7Q.length],next=S7Q[(i+1)%S7Q.length],xk=s7xkey(q);
 const first=q.t.split(/\s+/).map(w=>w.replace(/^([‘’']?\W*)(\w).*$/,"$1$2")+"…").join(" ");
 return '<div class="s7crumb"><button type="button" class="s7small" data-s7go="quotes:six">← All quotations</button><span class="mono">'+(i+1)+' of '+S7Q.length+'</span><span class="s7grow"></span><button type="button" class="s7small" data-s7q="'+prev.id+'">← Previous</button><button type="button" class="s7small" data-s7q="'+next.id+'">Next →</button></div>'+
 '<header class="s7qhead"><p class="s7kick">'+s7tier(q.tier)+'<span class="mono">Step 2 · quotations</span>'+s7ao(["AO1","AO2"])+'</p><h1 id="s7h1" tabindex="-1">Explode the quote</h1><p class="s7goal"><span class="mono">Five lenses</span>Open one at a time. Say your idea out loud before you write it.</p></header>'+
 '<div class="s7ex play" id="s7ex"><button type="button" class="s7exc" data-l="m" data-s7lens="0" aria-label="Meaning"><span class="s7ci">'+ICON.m+'</span><span class="s7cl">Meaning</span></button><button type="button" class="s7exc" data-l="i" data-s7lens="1" aria-label="Imagery"><span class="s7ci">'+ICON.i+'</span><span class="s7cl">Imagery</span></button>'+
 '<div class="s7exq"><div class="s7exg">'+G(q.g)+'</div><blockquote>‘'+esc(q.t)+'’</blockquote><p class="mono">'+esc(q.sp)+' · '+s7sc(q.sc)+'</p><div class="s7row c">'+s7hear(q.full)+'<button type="button" class="s7small" data-s7boom>Explode it again</button></div></div>'+
 '<button type="button" class="s7exc" data-l="f" data-s7lens="2" aria-label="Feeling"><span class="s7ci">'+ICON.f+'</span><span class="s7cl">Feeling</span></button><button type="button" class="s7exc" data-l="l" data-s7lens="4" aria-label="Link"><span class="s7ci">'+ICON.l+'</span><span class="s7cl">Link</span></button><button type="button" class="s7exc" data-l="a" data-s7lens="3" aria-label="Writer’s aims"><span class="s7ci">'+ICON.a+'</span><span class="s7cl">Writer’s aims</span></button></div>'+
 '<div class="s7body">'+
 s7sec("m","say","Say it. Mean it.","Read it aloud. Then read it in plain English.",'<div class="s7say"><div><p class="lab">In the play</p><blockquote class="s7full">'+(q.full.startsWith("‘")?verse(q.full):'‘'+verse(q.full)+'’')+'</blockquote>'+s7hear(q.full)+'</div><div><p class="lab">In plain English</p><p class="s7plainp">'+esc(q.say)+'</p>'+s7hear(q.say)+(q.note?'<p class="s7careful"><b>Careful:</b> '+esc(q.note)+'</p>':'')+'</div><div><p class="lab">Key words</p><dl class="s7kw">'+q.k.map(w=>'<div><dt>'+esc(w[0])+'</dt><dd>'+esc(w[1])+'</dd></div>').join("")+'</dl></div></div>')+
 s7sec("m","lenses","Explode it: five lenses","Tap a lens. Answer the question. Then press ‘Show me’ to compare.",'<div id="s7lensbox">'+s7lensHTML(q)+'</div>')+
 s7sec("m","write","Write it","Fill the gaps in your head. Tap each gap to check.",'<div class="s7wr"><p class="s7gapline">'+s7gaps(q.gap)+'</p>'+s7model("s7wm",q.w,"Show the whole model")+'<p class="lab">Now write your own sentence</p><p class="s7stem"><span class="mono">Start with</span> The word/image ‘___’ suggests ___ because ___.</p>'+s7ta("q-"+q.id+"-w",3,"Your sentence")+'</div>')+
 s7sec("u","flex","Flex it","One quotation can answer many different questions.",'<ul class="s7flex">'+q.fx.map(f=>'<li><b>'+f[0]+'</b><span>'+esc(f[1])+'</span></li>').join("")+'</ul><p class="s7stem"><span class="mono">Try</span> This quotation could also help with a question about ___, because ___.</p>')+
 s7sec("u","learn","Learn it by heart","Cover it. Type it. Check it.",'<div class="s7tm"><label class="lab" for="s7tmi">Type the quotation from memory</label><input id="s7tmi" type="text" autocomplete="off" spellcheck="false"><div class="s7row"><button type="button" class="btn red" data-s7tm="check" data-q="'+q.id+'">Check</button><button type="button" class="s7small" data-s7tm="hint" data-hint="'+esc(first)+'">Give me a hint</button></div><p class="s7tmr" id="s7tmr" role="status"></p></div>')+
 s7sec("x","five","Push it to a 5","Zoom in on one word, and say why it matters here. Compare this with your ‘Write it’ sentence.",'<div class="s7cmp5"><div><p class="lab">A clear answer</p><p>'+esc(q.w)+'</p></div><div><p class="lab">Pushed further</p><p>'+esc(S7FIVE[q.id]||"")+'</p>'+s7hear(S7FIVE[q.id]||"")+'</div></div><p class="s7stem"><span class="mono">Start with</span> The word ‘___’ is important because ___. This matters at this point because ___.</p>'+s7ta("q-"+q.id+"-5",3,"Your developed sentence"))+
 s7sec("x","deeper","Go deeper","More readings, the context, and links across the play.",'<div class="s7row">'+(xk?'<button type="button" class="btn" data-explode="'+xk+'">Open the full explosion</button>':'')+'<button type="button" class="btn" data-s7read="'+q.sc+'">Read it in the play</button></div>')+
 '<div class="s7hidden" id="s7-hidden" role="status"></div></div>'+
 '<nav class="s7nav" aria-label="Previous and next quotation"><button type="button" data-s7q="'+prev.id+'"><span class="mono">Previous</span>‘'+esc(prev.t)+'’</button><button type="button" class="s7next" data-s7q="'+next.id+'"><span class="mono">Next</span>‘'+esc(next.t)+'’</button></nav>'}

/* ---------- STEP 3 · EXTRACT ---------- */
function s7glossList(X){const out=[],seen=new Set();EXTRACTS.filter(e=>e.sc===X.sc).forEach(e=>e.g.forEach(g=>{const t=g[0];if(/…|\.\.\./.test(t)||t.length<3||seen.has(t.toLowerCase()))return;seen.add(t.toLowerCase());out.push([t,String(g[1]).replace(/\s*\*\*.*$/,"")])}));
 const fix=(S7GLFIX[X.id]||{});Object.keys(fix).forEach(t=>{const i=out.findIndex(g=>g[0].toLowerCase()===t);if(i>=0)out[i][1]=fix[t];else out.push([t,fix[t]])});return out.sort((a,b)=>b[0].length-a[0].length)}
const S7GLFIX={
 spirits:{battlements:"the top walls of a castle",direst:"most terrible",keen:"sharp"},
 reasons:{clear:"innocent; without fault",kinsman:"a relative",host:"the person who welcomes guests into their home","deep damnation":"being sent to hell for ever",intent:"plan; aim","vaulting":"leaping high"},
 courage:{valour:"courage",esteem:"opinion of yourself","esteem’st":"value; think of as"},
 sleep:{"amen":"‘so be it’: the word said at the end of a prayer","glamis":"one of Macbeth’s titles"},
 scorpions:{lave:"wash","flattering streams":"streams of flattery","nature’s copy’s not eterne":"their lease on life will not last for ever",assailable:"able to be attacked",jocund:"cheerful","cloistered flight":"flight around dark buildings","hecate":"the goddess of witchcraft","shard-born beetle":"a beetle carried on its wing cases, or born in dung","yawning peal":"a sleepy ringing, like a bedtime bell","dreadful note":"terrible fame",applaud:"praise; clap for"},
 spot:{fie:"shame on you",mar:"spoil"}};
function s7glossText(text,gl,used){const ranges=[],low=text.toLowerCase();
 gl.forEach(([t,d])=>{if(used.has(t.toLowerCase()))return;const re=new RegExp("(^|[^a-z’'])("+t.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?=$|[^a-z’'])");const m=re.exec(low);if(!m)return;const s=m.index+m[1].length,e=s+t.length;if(ranges.some(r=>s<r[1]&&e>r[0]))return;ranges.push([s,e,d]);used.add(t.toLowerCase())});
 ranges.sort((a,b)=>a[0]-b[0]);let o="",p=0;ranges.forEach(([s,e,d])=>{o+=esc(text.slice(p,s))+'<button type="button" class="s7gl" data-s7gl aria-expanded="false">'+esc(text.slice(s,e))+'<span class="s7gld" role="tooltip">'+esc(d)+'</span></button>';p=e});return o+esc(text.slice(p))}
function s7lines(c,X,mode){const gl=mode==="gloss"?s7glossList(X):null,used=new Set();
 return c.r.map(([sp,t])=>(sp?'<p class="s7spk">'+esc(sp)+'</p>':'')+(X.prose?'<p class="s7prose">'+(gl?s7glossText(t,gl,used):esc(t))+'</p>':'<p class="s7verse">'+t.split(" / ").map(l=>'<span>'+(gl?s7glossText(l,gl,used):esc(l))+'</span>').join("")+'</p>')).join("")}
function s7hl(q,f){const i=q.toLowerCase().indexOf(f.toLowerCase());if(i<0)return esc(q);return esc(q.slice(0,i))+'<mark class="s7focus">'+esc(q.slice(i,i+f.length))+'</mark>'+esc(q.slice(i+f.length))}
function s7p1(X){return '<p class="s7do"><b>Do this:</b> Read each chunk aloud. Read the plain English. Then say it in your own words.</p><div class="s7row"><button type="button" class="s7small" data-s7plain aria-pressed="'+!S7.plain+'">'+(S7.plain?"Hide the plain English (test yourself)":"Show all the plain English")+'</button></div>'+
 '<ol class="s7chunks">'+X.c.map((c,i)=>'<li class="s7ch"><div class="s7cho"><p class="mono">Chunk '+(i+1)+' · lines '+c.l+'</p>'+s7lines(c,X,"gloss")+s7hear(c.r.map(r=>r[1]).join(" "))+'</div><div class="s7chp"><p class="mono">In plain English</p>'+(S7.plain?'<p>'+esc(c.p)+'</p>':'<button type="button" class="s7cover" data-s7uncover>Say it yourself first. Then tap to check.</button><p hidden>'+esc(c.p)+'</p>')+'</div></li>').join("")+'</ol>'+
 '<p class="s7hint">Words with a dotted line have a meaning. Tap one to see it.</p><div class="s7pnext"><button type="button" class="btn red" data-s7pass="2">Pass 2: find what answers the question →</button></div>'}
function s7markText(t,phs){let h=esc(t);phs.forEach(ph=>{const e=esc(ph),i=h.toLowerCase().indexOf(e.toLowerCase());if(i>=0)h=h.slice(0,i)+'<mark class="s7mk">'+h.slice(i,i+e.length)+'</mark>'+h.slice(i+e.length)});return h.replace(/ \/ /g,"<br>")}
function s7p2(X){const P=S7.xp;
 return '<p class="s7do"><b>Do this:</b> Read the question again. Tap the chunks that help you answer it. Then press Check.</p><p class="s7xqq small">'+s7hl(X.q,X.focus)+'</p>'+
 '<ol class="s7find">'+X.c.map((c,i)=>{const on=P.picked.includes(i),phs=P.checked?X.key.filter(k=>k.ci===i).map(k=>k.ph):[];return '<li><button type="button" class="s7fc'+(on?" on":"")+(P.checked?" chk":"")+'" data-s7xpick="'+i+'" aria-pressed="'+on+'"'+(P.checked?' disabled':'')+'><span class="s7fch"><span class="mono">Chunk '+(i+1)+'</span>'+(P.checked?'<span class="s7h" data-h="'+c.h+'">'+["Less useful","Useful","Strong"][c.h]+'</span>':on?'<span class="s7h pick">Chosen</span>':'')+'</span><span class="s7fct">'+c.r.map(r=>s7markText(r[1],phs)).join("<br>")+'</span></button>'+(P.checked?'<p class="s7why">'+esc(c.why)+'</p>':'')+'</li>'}).join("")+'</ol>'+
 (P.checked?'<div class="s7keys"><p class="lab">The two best details</p>'+X.key.map(k=>'<p class="s7key"><mark>‘'+esc(k.ph)+'’</mark><span class="mono">chunk '+(k.ci+1)+'</span></p>').join("")+'</div><div class="s7pnext"><button type="button" class="s7small" data-s7xreset>Try again</button><button type="button" class="btn red" data-s7pass="3">Pass 3: explain Shakespeare’s choices →</button></div>':
 '<div class="s7pnext"><button type="button" class="btn red" data-s7xcheck'+(P.picked.length?'':' disabled')+'>Check</button></div>')}
function s7p3(X){return '<p class="s7do"><b>Do this:</b> For each detail, ask two questions. What has Shakespeare chosen? What does it suggest?</p><div class="s7kgrid">'+X.key.map(k=>'<article class="s7kc"><blockquote>‘'+esc(k.ph)+'’</blockquote><dl><div data-l="i"><dt>The choice</dt><dd><b>'+esc(k.ch)+'.</b> '+esc(k.d)+'</dd></div><div data-l="a"><dt>What it suggests</dt><dd>'+esc(k.m)+'</dd></div></dl></article>').join("")+'</div>'+
 '<div class="s7wr"><p class="lab">Now say it as one sentence</p><p class="s7stem"><span class="mono">Start with</span> Shakespeare presents ___ through ‘___’, which suggests ___.</p>'+s7ta("x-"+X.id+"-s",3,"Your sentence")+s7model("s7p3m",X.model)+'</div><div class="s7pnext"><button type="button" class="btn red" data-s7pass="4">Pass 4: connect it and write →</button></div>'}
function s7devBox(key,text){return '<div class="s7job own s7only5" data-j="d"><div class="s7jh"><span class="s7jn">5</span><b>'+S7DEV.n+'</b>'+s7tier("x")+'<span class="s7jd">'+S7DEV.d+'</span></div>'+s7stems(S7DEV.st)+s7ta(key+"-d",2,S7DEV.n)+s7model("s7m-"+key+"-d",text)+'</div>'}
function s7jobsWrite(key,model,dev){return '<div class="s7jw">'+S7JOBS.map((J,i)=>'<div class="s7job own" data-j="'+J.k+'"><div class="s7jh"><span class="s7jn">'+(i+1)+'</span><b>'+J.n+'</b><span class="s7jd">'+J.d+'</span></div>'+s7stems(J.st)+s7ta(key+"-"+J.k,2,J.n)+s7model("s7m-"+key+"-"+J.k,model[i])+'</div>').join("")+(dev?s7devBox(key,dev):'')+'</div><div class="s7row"><button type="button" class="btn" data-s7copy="'+key+'">Copy my paragraph</button></div>'}
function s7p4(X){return '<p class="s7do"><b>Do this:</b> Choose one link to another scene. Then write your paragraph. It has four jobs.</p><div class="s7links">'+X.links.map(L=>{const s=S7SPINE[L.s],R=S7REL[L.r];return '<div class="s7lk"><span class="s7rel" aria-hidden="true">'+R[0]+'</span><div><p class="mono">'+R[1]+' · '+s.sc+' · '+s.t+'</p><p>'+esc(L.t)+'</p><p class="s7stem"><span class="mono">Link with</span> '+esc(R[2])+'</p></div></div>'}).join("")+'</div>'+s7jobsWrite("x-"+X.id,X.para,S7XFIVE[X.id])}
function s7xwork(){const X=s7x();
 return '<div class="s7xh"><div class="s7xg">'+G(X.g)+'</div><div><p class="mono">'+s7sc(X.sc)+' · lines '+X.ln+'</p><h3>'+X.t+'</h3></div></div>'+
 '<div class="s7xq"><p class="lab">The question</p><p class="s7xqq">'+s7hl(X.q,X.focus)+'</p>'+s7hear(X.q)+'</div><div class="s7xctx"><div><p class="lab">What has just happened?</p><p>'+esc(X.before)+'</p></div><div><p class="lab">Who is speaking?</p><p>'+esc(X.who)+'</p></div></div>'+
 '<div class="s7pass" role="group" aria-label="The passes">'+[["Understand","What does it mean?"],["Find","What answers the question?"],["Explain","What does Shakespeare choose?"],["Connect and write","Where else? Now write."]].map((p,i)=>'<button type="button" data-s7pass="'+(i+1)+'" aria-pressed="'+(S7.pass===i+1)+'"><span class="s7n">'+(i+1)+'</span><b>'+p[0]+'</b><span>'+p[1]+'</span></button>').join("")+'</div>'+
 '<div class="s7pbody" id="s7pbody">'+[s7p1,s7p2,s7p3,s7p4][S7.pass-1](X)+'</div>'}
function s7xpick(){return '<div class="s7xpick">'+S7X.map(x=>'<button type="button" class="s7xc'+(x.id===S7.x?" on":"")+'" data-s7x="'+x.id+'" aria-pressed="'+(x.id===S7.x)+'">'+G(x.g)+'<span class="mono">'+x.sc+'</span><b>'+x.t+'</b><span>Question on: '+esc(x.focus)+'</span></button>').join("")+'</div>'}
function s7ninety(){return '<ol class="s7n90" id="s7n90">'+[["20 sec","Read the question. Underline the focus word."],["25 sec","Who is speaking? Where are we in the play?"],["25 sec","Underline two details that help with the focus."],["20 sec","Think of one scene before or after the extract."]].map((s,i)=>'<li data-k="'+i+'"><span class="s7n">'+(i+1)+'</span><span class="mono">'+s[0]+'</span><b>'+s[1]+'</b></li>').join("")+'</ol><div class="s7row"><button type="button" class="btn red" data-s7t90 id="s7t90b">Time me: 90 seconds</button><span class="s7clock mono" id="s7t90" aria-live="polite"></span></div><p class="s7hint">Practise this on lots of extracts, without always writing the essay.</p>'}
S7R.extract=()=>{if(S7.sub&&S7X.some(x=>x.id===S7.sub))S7.x=S7.sub;
 return s7sec("m","ninety","Start in 90 seconds","Do this every time, before you plan.",s7ninety())+
 s7sec("m","pick","Choose an extract","Each one is the size of an exam extract, with a real exam-style question.",'<div id="s7xpickbox">'+s7xpick()+'</div>')+
 s7sec("m","work","Read it in three passes","Understand it. Find it. Explain it. Then connect it and write.",'<div id="s7xw">'+s7xwork()+'</div>')+
 s7sec("u","choices","Shakespeare’s choices you can name","You don’t need hard words. These are enough.",'<ul class="s7choices">'+[["the word…","one word that matters: ‘black’, ‘little’, ‘damned’"],["the image…","a picture in words: scorpions, a bleeding country"],["the command…","an order: ‘Come you spirits’, ‘Out, damned spot’"],["the question…","‘Art thou afeared?’ What does it show?"],["the repetition…","a word said again: ‘tomorrow, and tomorrow’"],["the contrast…","two opposites: light and dark, brave and butcher"],["the stage moment…","what we see: a ghost, a candle, bloody hands"]].map(c=>'<li><b>'+c[0]+'</b><span>'+esc(c[1])+'</span></li>').join("")+'</ul>')+
 s7sec("x","more","More extracts","The full site has 41 extracts from the whole play, with focus questions and a timer.",'<button type="button" class="btn" data-view-go="extract">Open extract practice →</button>')};

/* ---------- STEP 4 · WRITE ---------- */
function s7pbHTML(){const F=S7PB.find(x=>x.id===S7.focus)||S7PB[0],R=S7ROUNDS[S7.round-1];
 return '<div class="s7chips" role="group" aria-label="Choose a focus">'+S7PB.map(x=>'<button type="button" data-s7focus="'+x.id+'" aria-pressed="'+(x.id===F.id)+'">'+x.n+'</button>').join("")+'</div>'+
 '<div class="s7rounds" role="group" aria-label="How much help">'+S7ROUNDS.map((r,i)=>'<button type="button" data-s7round="'+(i+1)+'" aria-pressed="'+(S7.round===i+1)+'"><span class="s7n">'+(i+1)+'</span>'+r[0]+'</button>').join("")+'</div>'+
 '<p class="s7pbq"><span class="lab">The question</span>'+esc(F.q)+'</p><p class="s7do"><b>Round '+S7.round+': '+R[0]+'.</b> '+R[1]+(S7.round>1?' <span class="s7say1">Say each sentence aloud before you write it.</span>':'')+'</p>'+
 '<div class="s7jw">'+S7JOBS.map((J,i)=>{const own=R[2][i],key="pb-"+F.id+"-"+J.k;return '<div class="s7job'+(own?" own":"")+'" data-j="'+J.k+'"><div class="s7jh"><span class="s7jn">'+(i+1)+'</span><b>'+J.n+'</b><span class="s7jd">'+J.d+'</span></div>'+(own?s7stems(J.st)+s7ta(key,2,J.n)+s7model("s7m-"+key,F.p[i]):'<p class="s7given">'+esc(F.p[i])+'</p>')+'</div>'}).join("")+s7devBox("pb-"+F.id,S7PBDEV[F.id])+'</div>'+
 '<div class="s7row">'+(S7.round<4?'<button type="button" class="btn red" data-s7round="'+(S7.round+1)+'">Next round: less help →</button>':'')+'<button type="button" class="btn" data-s7copy="pb-'+F.id+'">Copy my paragraph</button>'+s7hear(F.p.join(" "),"Hear the model paragraph")+'</div>'+
 '<div class="s7mini"><p class="lab">Check it</p><ol><li>Did I answer the question?</li><li>Did I explain my evidence?</li><li>Did I connect it to the play?</li><li class="s7only5">For a 5: did I say why it matters at this point?</li></ol></div>'}
function s7ladHTML(){return '<div class="s7ladders">'+S7LADDERS.map((L,li)=>{const n=S7.ladder[li];return '<div class="s7lad"><p class="lab">'+L.n+'</p><ol>'+L.r.slice(0,n).map((r,i)=>'<li style="--i:'+i+'"><span class="mono">'+r[0]+'</span><p>'+esc(r[1])+'</p></li>').join("")+'</ol>'+(n<L.r.length?'<button type="button" class="s7small" data-s7climb="'+li+'">Climb one step ↑</button>':'<button type="button" class="s7small" data-s7climb="'+li+':0">Start again</button>')+'</div>'}).join("")+'</div>'}
function s7buildHTML(){const B=S7.build,col=(k,arr,lab)=>'<div class="s7bcol"><p class="mono">'+lab+'</p>'+arr.map((x,i)=>'<button type="button" data-s7b="'+k+':'+i+'" aria-pressed="'+(B[k]===i)+'">'+esc(typeof x==="string"?x:x.t)+'</button>').join("")+'</div>';
 let fb="";if(B.who!=null&&B.as!=null&&B.bec!=null){const w=S7BUILD.who[B.who],a=S7BUILD.as[B.as],c=S7BUILD.bec[B.bec],ok=c.ok.some(p=>p[0]===w&&p[1]===a);fb='<p class="s7built">Shakespeare presents <b>'+esc(w)+'</b> as <b>'+esc(a)+'</b> because <b>'+esc(c.t)+'</b>.</p><p class="s7bfb '+(ok?"ok":"no")+'" role="status">'+(ok?"✓ That makes sense. The evidence proves the point.":"Hmm. Does that evidence really prove that point? Change one part and try again.")+'</p>'}
 return '<div class="s7bgrid"><div class="s7bfix"><span>Shakespeare presents</span></div>'+col("who",S7BUILD.who,"Who or what?")+'<div class="s7bfix"><span>as</span></div>'+col("as",S7BUILD.as,"What are they like?")+'<div class="s7bfix"><span>because</span></div>'+col("bec",S7BUILD.bec,"What is the evidence?")+'</div><div id="s7bout" aria-live="polite">'+fb+'</div>'}
S7R.write=()=>{const M=S7PB[0];
 return s7sec("m","jobs","The four jobs","Every paragraph does these four jobs, in this order.",'<ol class="s7jobs4">'+S7JOBS.map((J,i)=>'<li data-j="'+J.k+'"><span class="s7jn">'+(i+1)+'</span><b>'+J.n+'</b><span>'+J.d+'</span>'+s7ao(J.ao)+'</li>').join("")+'</ol>'+
  '<div class="s7demo play" id="s7demo"><p class="lab">Watch one being built</p><p class="s7pbq">'+esc(M.q)+'</p><p class="s7demop">'+M.p.map((s,i)=>'<span class="s7ds" data-j="'+S7JOBS[i].k+'" style="--d:'+(i*.9+.2)+'s"><i>'+S7JOBS[i].n+'</i>'+esc(s)+'</span>').join(" ")+'</p><div class="s7row"><button type="button" class="s7small" data-s7replay="s7demo">Play it again</button>'+s7hear(M.p.join(" "))+'</div></div>')+
 s7sec("m","because","The ‘because’ test","Never stop at ‘this shows…’. Always add ‘because’.",'<div class="s7because"><p class="s7b0"><span class="mono">Not enough</span>This shows Macbeth is guilty.</p><p class="s7b1" id="s7b1" hidden><span class="mono">+ because</span>…because he believes his crime has destroyed his peace: he has ‘murdered sleep’.</p><p class="s7b2" id="s7b2" hidden><span class="mono">+ therefore</span>Therefore, Shakespeare presents guilt as a punishment that begins inside Macbeth’s own mind.</p></div><div class="s7row"><button type="button" class="s7small" data-s7show="s7b1" aria-expanded="false">Add ‘because’</button><button type="button" class="s7small" data-s7show="s7b2" aria-expanded="false">Add ‘therefore’</button></div><p class="s7rule">The rule: after every quotation, write one sentence that starts with ‘This suggests…’ and includes ‘because’.</p>')+
 s7sec("m","build","Your turn: build a paragraph","Choose a focus. Start in round 1. Each round gives you less help.",'<div id="s7pb">'+s7pbHTML()+'</div>'+swHereNote())+
 s7sec("m","words","Words to use","These few words will help in any answer. The pink text says what each word means.",'<div class="s7words"><div><p class="lab">Describe a character</p><ul class="s7wl">'+S7WORDS.people.map(w=>'<li><b>'+w[0]+'</b><span class="s7def">'+esc(w[1])+'</span></li>').join("")+'</ul></div><div><p class="lab">Talk about Shakespeare</p><ul class="s7wl">'+S7WORDS.verbs.map(w=>'<li><b>'+w[0]+'</b><span class="s7def">'+esc(w[1])+'</span><span class="s7eg">'+esc(w[2])+'</span></li>').join("")+'</ul></div><div><p class="lab">Show change</p><ul class="s7wl">'+S7WORDS.change.map(w=>'<li><b>'+w[0]+'</b><span class="s7def">'+esc(w[1])+'</span></li>').join("")+'</ul><p class="s7stem"><span class="mono">Try</span> Initially, Macbeth is ___. However, later he ___.</p></div></div>')+
 s7sec("u","ladder","Climb the ladder","The same idea, said in a clearer and clearer way. Climb one step at a time.",'<div id="s7lad">'+s7ladHTML()+'</div><div class="s7swaps"><p class="lab">Swap one word</p><ul class="s7swap">'+S7WORDS.swap.map(w=>'<li><span>'+w[0]+'</span><i aria-hidden="true">→</i><b>'+w[1]+'</b></li>').join("")+'</ul><p class="s7hint">Swap one everyday word in each paragraph. Not every word.</p></div>')+
 s7sec("u","builder","Build a sentence","Choose one from each column. Does the evidence prove the point?",'<div id="s7build">'+s7buildHTML()+'</div>')+
 s7sec("u","devices","Don’t just spot devices","Naming a technique earns little. Explaining what it does earns marks.",'<div class="s7swapbox"><p class="s7bad"><span class="mono">Weak</span>Shakespeare uses a metaphor. This is effective and makes the reader interested.</p><p class="s7ask">Effective <i>how</i>? Interested in <i>what</i>? How does it answer the question?</p><p class="s7good"><span class="mono">Better</span>By saying he has ‘murdered sleep’, Macbeth treats sleep as another innocent victim. Shakespeare makes guilt seem like an instant punishment.</p></div><p class="s7hint">Can’t name the technique? Write ‘the word…’, ‘the image…’ or ‘the contrast…’ and explain it.</p>')+
 s7sec("u","connect","Connect two moments","Link moments across the play. Tap a pair to see the link.",'<ul class="s7pairs">'+S7PAIRS.map((p,i)=>{const a=s7qById(p.a),b=s7qById(p.b),R=S7REL[p.r];return '<li><button type="button" class="s7pair" data-s7show="s7pr'+i+'" aria-expanded="false"><span class="s7pq"><span class="mono">'+a.sc+'</span>‘'+esc(a.t)+'’</span><span class="s7rel" title="'+R[1]+'">'+R[0]+'</span><span class="s7pq"><span class="mono">'+b.sc+'</span>‘'+esc(b.t)+'’</span></button><div class="s7pairx" id="s7pr'+i+'" hidden><p><b>'+R[1]+'.</b> '+esc(p.n)+'</p><p class="s7stem"><span class="mono">Link with</span> '+esc(R[2])+'</p></div></li>'}).join("")+'</ul><p class="s7hint">Four kinds of link: <b>same</b> (=), <b>change</b> (→), <b>contrast</b> (≠) and <b>consequence</b> (⇒).</p>')+
 s7sec("u","context","Big ideas and context","Start with the idea, not the date. Context should explain the play.",'<ul class="s7ctx">'+S7CTX.map(c=>'<li><h3>'+c.n+'</h3><p class="s7cxi">'+esc(c.idea)+'</p><p class="s7bad"><span class="mono">✗ Bolted on</span>'+esc(c.bad)+'</p><p class="s7good"><span class="mono">✓ Woven in</span>'+esc(c.good)+'</p></li>').join("")+'</ul><p class="s7stem"><span class="mono">Start with</span> This links to the idea that ___. / Shakespeare shows a world in which ___.</p>')+
 s7sec("x","five","From grade 4 to grade 5","Once your paragraphs do all four jobs, make them deeper.",'<ol class="s7three"><li>Why does this detail matter <i>here</i>?</li><li>What does it show that a simple description misses?</li><li>How does another moment develop it, or challenge it?</li></ol><p class="s7hint">Ask one of these after your explanation. Don’t force all three into every paragraph.</p><div class="s7swapbox"><p class="s7bad"><span class="mono">Basic</span>Lady Macbeth says that water clears the deed, so she thinks the murder can be forgotten.</p><p class="s7good"><span class="mono">Developed</span>Lady Macbeth reduces murder to a practical problem that water can remove. This makes her confidence look stronger than Macbeth’s fear. Her later sleepwalking challenges that confidence: the stain cannot be removed, because it is guilt, not dirt.</p></div><div class="s7swapbox"><p class="s7bad"><span class="mono">Too strong</span>Lady Macbeth controls Macbeth throughout the play.</p><p class="s7good"><span class="mono">Qualified</span>Lady Macbeth strongly influences the decision to kill Duncan, but Macbeth later organises violence on his own.</p></div>')+
  s7sec("u","w8build","Put a paragraph in order","Drag the pieces into order, then compare your paragraph with the model.",'<div class="w8in" data-w8box="w8pb">'+w8pbInner()+'</div>')+
  s7sec("u","w8fix","Find and fix","Each answer has mistakes. Find them, name them, then fix them.",'<div class="w8in" data-w8box="w8fix">'+w8fxInner()+'</div>')+
  s7sec("x","w8words","Words worth owning","Learn a word’s root, and you can often work out its relatives.",'<div class="w8in" data-w8box="w8voc">'+w8vocInner()+'</div>')};

/* ---------- STEP 5 · EXAM ---------- */
function s7decHTML(){const D=S7.dec,part=i=>'<button type="button" class="s7dp'+(D.includes(i)?" on":"")+'" data-s7dec="'+i+'" data-k="'+i+'" aria-pressed="'+D.includes(i)+'">'+(D.includes(i)?'<span class="s7dl">'+S7DECODE[i][1]+'</span>':'')+esc(S7DECODE[i][0])+'</button>';
 return '<p class="s7do"><b>Do this:</b> Tap each part of the question to see what it tells you.</p><div class="s7dq"><p>'+part(0)+' '+part(1)+' '+part(2)+' '+part(3)+'.</p><p class="s7dqw">Write about:</p><ul><li>how Shakespeare presents Macbeth’s guilt in this speech</li><li>how Shakespeare presents Macbeth’s guilt '+part(4)+'</li></ul></div>'+
 '<ol class="s7dex">'+S7DECODE.map((d,i)=>D.includes(i)?'<li data-k="'+i+'"><b>'+d[1]+'</b> '+esc(d[2])+'</li>':'').join("")+'</ol>'+(D.length<5?'<button type="button" class="s7small" data-s7dec="all">Show all five</button>':'')+
 '<div class="s7thesis"><p class="lab">Now answer it in one sentence</p><p class="s7stem"><span class="mono">Start with</span> Across the play, Shakespeare presents ___ as ___. At first ___, but later ___.</p>'+s7ta("thesis-guilt",2,"Your one-sentence answer")+s7model("s7thm","Across the play, Shakespeare presents Macbeth’s guilt as a punishment he cannot escape. At first it stops him sleeping, but later it turns into fear and more violence.","Show a model")+'</div>'}
function s7planHTML(){const f=S7.plan,P=S7PLAN[f];
 return '<div class="s7chips" role="group" aria-label="Choose a focus">'+Object.keys(S7PLAN).map(k=>'<button type="button" data-s7plan="'+k+'" aria-pressed="'+(k===f)+'">'+S7PLAN[k].n+'</button>').join("")+'</div>'+
 '<div class="s7plan"><div class="s7pth"><p class="lab">1 · Your answer in one sentence</p>'+s7ta("plan-"+f+"-th",2,"Your one-sentence answer","Across the play, Shakespeare presents…")+s7model("s7pthm-"+f,P.th,"Show a model")+'</div>'+
 ["Beginning","Middle","End"].map((lab,i)=>{const r=P.r[i],s=S7SPINE[r[0]],q=r[1]?s7qById(r[1]):null;return '<div class="s7prow"><div class="s7prg">'+G(s.g)+'</div><div><p class="lab">'+(i+2)+' · '+lab+'</p><p class="s7prs"><b>'+s.sc+' · '+s.t+'</b> '+(q?'<button type="button" class="s7qlink" data-s7q="'+q.id+'">‘'+esc(q.t)+'’</button>':'<span>'+esc(r[2]||"")+'</span>')+'</p>'+s7ta("plan-"+f+"-"+i,2,lab+": what it shows","What does this moment show about "+P.n.toLowerCase()+"?")+'</div></div>'}).join("")+'</div><p class="s7hint">Three minutes. Notes, not sentences. The suggested scenes are a start: use your own if you prefer.</p>'}
S7R.exam=()=>{const tot=S7SHAPE.length;
 return s7sec("m","glance","The question at a glance","What you will see on the day.",'<div class="s7glance"><div><span class="s7big">1</span><span>question on Macbeth</span></div><div><span class="s7big">30</span><span>marks for your ideas: AO1, AO2, AO3</span></div><div><span class="s7big">+4</span><span>marks for spelling, punctuation and grammar: AO4</span></div><div><span class="s7big">50</span><span>minutes or so, out of 1 hour 45</span></div></div><p class="s7p">It is in <b>Paper 1, Section A</b>. You get an extract from the play. You write about the extract <b>and</b> the whole play. The examiner marks your whole answer together.</p>')+
 s7sec("m","decode","Read the question","Before you plan, work out exactly what it asks.",'<div id="s7decbox">'+s7decHTML()+'</div>')+
 s7sec("m","plan","Plan in eight minutes","Beginning, middle, end. That gives your answer a direction.",'<div id="s7planbox">'+s7planHTML()+'</div>')+
 s7sec("m","shape","One shape for your answer","Short and clear beats long and lost.",'<ol class="s7shape">'+S7SHAPE.map((s,i)=>'<li style="--i:'+i+'"><b>'+s[0]+'</b><span class="mono">'+s[1]+'</span><span>'+esc(s[2])+'</span></li>').join("")+'</ol><div class="s7two"><div class="s7box"><p class="lab">A good opening</p><p>Across the play, Shakespeare presents Macbeth’s guilt as a punishment he cannot escape. At first it stops him sleeping, but later it turns into fear and more violence.</p></div><div class="s7box"><p class="lab">A good ending</p><p>Ultimately, Shakespeare shows that guilt punishes Macbeth from the inside, long before Macduff kills him.</p></div></div>')+
 s7sec("m","stuck","If you get stuck","Every one of these has happened to someone. Here is what to do.",'<ul class="s7stuck">'+S7STUCK.map(s=>'<li><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></li>').join("")+'</ul>')+
 s7sec("m","checkit","Check your answer","Three questions. If the answer is ‘no’, fix that first.",'<ol class="s7mini big"><li>Did I answer the question, using the focus word?</li><li>Did I explain my evidence, with ‘because’?</li><li>Did I connect to other parts of the play?</li></ol><p class="s7lab2">Working towards a 5? Also ask:</p><ol class="s7mini" start="4"><li>Did I explain one of Shakespeare’s choices?</li><li>Did I link to a bigger idea?</li></ol>')+
s7sec("u","aim","What to aim for","Two lists of habits. Use the one for the grade you are working towards.",'<div class="s7two">'+[4,5].map(g=>'<div class="s7box"><p class="lab">'+S7AIM[g].h+'</p><ul class="s7tl">'+S7AIM[g].l.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>').join("")+'</div>')+
 s7sec("u","aos","What the examiner looks for","The four assessment objectives (AOs), in plain English.",'<ul class="s7aofull">'+S7AOS.map(a=>'<li style="--ac:var(--'+a[1]+')"><span class="s7aob">'+a[0]+'</span><div><h3>'+esc(a[2])+'</h3><p><span class="mono">Looks like</span>'+esc(a[3])+'</p><p class="s7eg">'+esc(a[4])+'</p></div></li>').join("")+'</ul><p class="s7hint">AO1, AO2 and AO3 share the 30 marks. There is no rule like ‘half on the extract’.</p>')+
 s7sec("u","levels","Climb the levels","How an answer gets better. These are levels for one answer, not GCSE grades.",'<ol class="s7levels">'+S7LEVELS.map((l,i)=>'<li style="--i:'+i+'"><div class="s7lvh"><b>'+l[0]+'</b><span>'+l[1]+'</span></div><p>'+esc(l[2])+'</p>'+(l[3]?'<p class="s7up mono">'+esc(l[3])+'</p>':'')+'</li>').join("")+'</ol><p class="s7hint">Your grade comes from both papers added together, not from one answer.</p>')+
 s7sec("u","day","On exam day","Know this now, so nothing surprises you.",'<ul class="s7day"><li>You cannot take in notes, this site, or a dictionary.</li><li><b>Bilingual dictionaries are not allowed</b> in English Literature.</li><li>If you have extra time, a reader, a laptop or rest breaks, <b>practise with them now</b>.</li><li>Not sure what you are allowed? Ask your teacher.</li></ul>')+
 s7sec("u","practice","Practice questions","Each one has an extract in Step 3, and a plan above.",'<ul class="s7pql">'+S7QS.map(x=>'<li><p>Starting with this extract, explore how Shakespeare presents <b>'+esc(x.n)+'</b>.</p><div class="s7row"><button type="button" class="s7small" data-s7x="'+x.x+'">Read the extract</button><button type="button" class="s7small" data-s7plan="'+x.f+'">Plan it</button></div></li>').join("")+'</ul>')+
 s7sec("x","models","Two answers compared","The same question, answered twice. Read them both. What makes the second one stronger?",'<p class="s7pbq"><span class="lab">The question</span>Starting with Act 5 Scene 1, explore how Shakespeare presents Lady Macbeth’s response to guilt.</p><div class="s7two"><div class="s7box s7mod"><p class="lab">Answer A · a useful start</p>'+S7MODELS.a.map(p=>'<p>'+esc(p)+'</p>').join("")+'<p class="s7ok"><b>What works:</b> '+esc(S7MODELS.aw)+'</p><p class="s7nx"><b>Next:</b> '+esc(S7MODELS.an)+'</p></div><div class="s7box s7mod"><p class="lab">Answer B · more developed</p>'+S7MODELS.b.map(p=>'<p>'+esc(p)+'</p>').join("")+'<p class="s7ok"><b>Why it is stronger:</b> '+esc(S7MODELS.bw)+'</p></div></div><p class="s7hint">These are teaching models, written by teachers. They have not been marked by AQA. Use them paragraph by paragraph: don’t learn them by heart.</p>')+
  s7sec("u","w8models","Three answers, one question","The same question at grade 4, 6 and 8. What changes?",'<div class="w8in" data-w8box="w8mod">'+w8modInner()+'</div>')};

/* ---------- TEACHERS ---------- */
function s7Teach(){const tbl=(head,rows)=>'<div class="s7tbl"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join("")+'</tr></thead><tbody>'+rows.join("")+'</tbody></table></div>';
 const T=(id,lab,h,body)=>'<section class="s7sec s7plain s7tsec" id="s7-'+id+'"><header class="s7sh"><p class="lab">'+lab+'</p><h2>'+h+'</h2></header>'+body+'</section>';
 const go=(d,l)=>'<button type="button" class="s7link" data-s7go="'+d+'">'+l+'</button>';
 return '<header class="s7head s7th"><div class="s7num s7pen" aria-hidden="true">'+G("pencil")+'</div><div class="s7ht"><p class="s7kick"><span class="mono">Step by step · teacher notes</span></p><h1 id="s7h1" tabindex="-1">Teaching with Step by step</h1><p class="s7goal"><span class="mono">For</span>Lessons and intervention groups with pupils working towards a 4 or a 5, including SEND and EAL pupils.</p></div><div class="s7hg">'+G("book")+'</div></header>'+
 '<nav class="s7toc" aria-label="On this page">'+[["how","How it works"],["grades","Towards a 4, towards a 5"],["diagnose","Find the bottleneck"],["session","A 25-minute session"],["weeks","Six weeks"],["prompts","Prompts and feedback"],["eal","EAL and SEND"],["access","Access arrangements"],["track","Tracking"]].map(([a,l])=>'<button type="button" class="s7chipb" data-s7go="teachers:'+a+'">'+l+'</button>').join("")+'<button type="button" class="s7chipb" data-s7print>Print this page</button></nav>'+
 T("how","Start here","How it works",'<ul class="s7tl"><li>Five steps: Story, Quotes, Extract, Write, Exam. Every page has the same shape: goal, ‘In short’, Must know, Useful, Stretch, then ‘Check yourself’.</li><li><b>Show</b> (top left) sets what pupils see: Must know, + Useful, or + Stretch. Keys 1, 2 and 3 do the same. Pupils can also choose ‘towards a 4’ or ‘towards a 5’ on the start page.</li><li>Every page, quotation and extract has its own link, for example <code>#steps-extract-sleep</code> or <code>#steps-quotes-scorpions</code>. Send pupils straight to the page they need.</li><li><b>Present</b> enlarges everything for the board.</li><li>Notes, ticks and paragraphs are saved in each pupil’s browser only. Ask pupils to copy finished paragraphs into their books.</li></ul>')+
 T("grades","Two routes","Towards a 4, towards a 5",'<div class="s7two"><div class="s7box"><p class="lab">Working towards a 4</p><p class="s7p"><b>Show:</b> Must know, then add Useful.</p><ul class="s7tl"><li>Question focus: '+go("exam:decode","Step 5, read the question")+'</li><li>Literal understanding: '+go("extract:work","Step 3, Passes 1 and 2")+'</li><li>Explanation with ‘because’: '+go("write:because","Step 4, the ‘because’ test")+'</li><li>A complete paragraph: '+go("write:build","Step 4, rounds 1 to 3")+'</li><li>Extract and whole play: '+go("story:spine","Step 1, ten scenes")+'</li></ul></div><div class="s7box"><p class="lab">Working towards a 5</p><p class="s7p"><b>Show:</b> + Stretch.</p><ul class="s7tl"><li>Specific words, not whole lines: the ‘Push it to a 5’ section on each '+go("quotes:six","quotation page")+'</li><li>Why a detail matters here: Step 3, Pass 4, the Develop box</li><li>Developed paragraphs: '+go("write:build","Step 4, round 4 and Develop")+' · '+go("write:five","From grade 4 to grade 5")+'</li><li>Cause and consequence across the play: '+go("story:why","Step 1, why does it happen?")+'</li><li>One line of argument: '+go("exam:models","Step 5, two answers compared")+'</li></ul></div></div>')+
 T("diagnose","Diagnose","Find the bottleneck",'<p class="s7p">Start from the earliest step that breaks down.</p>'+tbl(["What you see","Quick test","Start here"],S7DIAG.map(r=>'<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td><button type="button" class="s7link" data-s7go="'+r[3]+'">'+esc(r[2])+' →</button></td></tr>')))+
 T("session","Run a session","A 25-minute session",'<ol class="s7sess">'+[["4 min","Retrieval","Step 1 order game, or the Step 2 quiz."],["5 min","Model","One Must know section on the board, with Present."],["5 min","Guided and oral","Pupils say the sentence before they write it."],["8 min","Independent writing","Paragraph builder or Pass 4, at the pupil’s round."],["3 min","Feedback","One or two codes and one next step."]].map((s,i)=>'<li style="--i:'+i+'"><span class="mono">'+s[0]+'</span><b>'+s[1]+'</b><span>'+s[2]+'</span></li>').join("")+'</ol>')+
 T("weeks","Plan","Six weeks, twelve short sessions",tbl(["Week","Session A","Session B","Independent check"],[
  ["1","Diagnostic, then "+go("exam:decode","read the question"),go("story:spine","The ten-scene spine"),"Order the ten scenes without pictures"],
  ["2",go("extract:work","Three passes: understand"),go("quotes:six","Explode a quotation"),"Paraphrase four lines and explain one word"],
  ["3",go("write:devices","Choices, not devices"),go("write:connect","Connect two moments"),"Pair six details with earlier or later moments"],
  ["4",go("write:context","Context, idea first"),go("write:build","The four-job paragraph"),"One paragraph in eight minutes"],
  ["5",go("exam:plan","The three-minute plan"),"Model, then joint, then independent (rounds 1 to 4)","A new focus, own evidence and explanation"],
  ["6","Timed mini-response","Full response, compared with week 1","Focus, evidence, explanation, whole-play links"]].map(r=>'<tr>'+r.map((c,i)=>'<td>'+(i?c:'<b>'+c+'</b>')+'</td>').join("")+'</tr>')))+
 T("prompts","When a pupil is stuck","Prompts and feedback",'<ol class="s7prompt">'+[["Self","‘What is your next step?’"],["General","‘Look at the question focus.’"],["Narrowed","‘Which of these two lines is about guilt?’"],["Partial","‘“Murdered sleep” suggests Macbeth has lost his…’"],["Model","‘It suggests he has lost his peace. Now explain why.’"]].map((p,i)=>'<li style="--i:'+i+'"><b>'+p[0]+'</b><span>'+p[1]+'</span></li>').join("")+'</ol><p class="s7p">Note how far down the ladder a pupil needed to go, and start one step higher next time.</p>'+
  '<div class="s7two"><div class="s7box"><p class="lab">TA prompt card</p><ul class="s7tl"><li>Wait before helping.</li><li>Ask the pupil to find the question word.</li><li>Ask them to say it before they write it.</li><li>Cue the routine, not the answer.</li><li>Step back once they have started.</li></ul></div><div class="s7box"><p class="lab">Feedback codes</p><ul class="s7codes">'+[["Q","question focus"],["E","evidence"],["X","explanation"],["M","writer’s method"],["W","whole-play link"],["C","context or idea"],["S","sentence clarity"]].map(c=>'<li><b>'+c[0]+'</b>'+c[1]+'</li>').join("")+'</ul></div></div>')+
 T("eal","Features","EAL and SEND: what to use",'<div class="s7two"><div class="s7box"><p class="lab">EAL</p><ul class="s7tl"><li><b>Hear it</b> on every quotation, summary and extract chunk.</li><li><b>Pass 1</b> puts plain English beside Shakespeare’s lines.</li><li>Tap any dotted word for its meaning; key words are in pink.</li><li>'+go("write:ladder","Climb the ladder")+', swap one word, and '+go("write:builder","build a sentence")+' (Step 4, Useful).</li><li>Sentence starters in every writing box.</li><li>People cards and drawings for new-to-English pupils.</li></ul></div><div class="s7box"><p class="lab">SEND</p><ul class="s7tl"><li><b>Show: Must know</b> keeps each page short.</li><li>The extract opens one pass at a time.</li><li>The order game works with or without pictures.</li><li>Paragraph rounds 1 to 4 fade the model.</li><li>Three-item checks on every step.</li><li>Under <b>Settings</b>: Clear reading, larger text, Calmer motion, Reading ruler.</li></ul></div></div>')+
 T("access","Exams","Access arrangements, 2026/27",'<ul class="s7tl"><li>A <b>reader or computer reader</b> is permitted in GCSE English Literature for eligible candidates.</li><li>A <b>scribe or speech recognition</b> may be permitted; spelling, punctuation and grammar marks only reward what the candidate shows independently.</li><li><b>Extra time</b> is not automatic, and EAL alone does not bring extra time.</li><li><b>Bilingual dictionaries are not permitted</b> in GCSE English Literature.</li><li>Arrangements must reflect the pupil’s normal way of working, so practise the Macbeth task with them.</li><li>Confirm eligibility with the SENCo or exams officer, against the current JCQ documents.</li></ul>')+
 T("track","Track","Tracking",'<div class="s7two"><div class="s7box"><p class="lab">The Friday check</p><p>Without support, the pupil:</p><ol class="s7mini"><li>explains one scene;</li><li>recalls one quotation;</li><li>explains one quotation;</li><li>answers one question in a paragraph.</li></ol><p class="s7hint">Next week starts at the step that failed.</p></div><div class="s7box"><p class="lab">Scaffold fading</p>'+tbl(["Scaffold","Next reduction"],[["Show","Must know → + Useful → + Stretch"],["Quotation page","With help → Icons only → On my own"],["Paragraph builder","Round 1 → Round 4, then Develop"],["Extract","Plain English shown → hidden"],["Teacher prompt","Wait ten seconds longer"]].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'))+'</div></div><p class="s7hint">Record each skill as not yet · with support · independent · on a new task.</p>')+
 '<nav class="s7nav"><button type="button" data-s7go="start"><span class="mono">Back</span>The start</button><button type="button" class="s7next" data-s7go="story"><span class="mono">Pupil steps</span>Step 1: Story</button></nav>'}

/* ---------- render ---------- */
function s7bar(){document.querySelectorAll("#s7tabs [data-s7go]").forEach(b=>{const on=b.dataset.s7go===S7.page;b.setAttribute("aria-current",on?"page":"false");const P=S7PAGES.find(x=>x.id===b.dataset.s7go);if(P)b.classList.toggle("done",s7done(P.id)===3)});
 document.querySelectorAll("[data-s7tier]").forEach(b=>{if(b.closest("#s7tools")){b.setAttribute("aria-pressed",+b.dataset.s7tier===S7.tier);b.classList.toggle("inc",+b.dataset.s7tier<S7.tier)}});
 const sm=document.querySelector(".mark small");if(sm){if(!sm.dataset.orig)sm.dataset.orig=sm.textContent;sm.textContent=S.view==="steps"?"Step by step · a calmer route for grades 4 and 5":sm.dataset.orig}}
function s7hiddenNote(){const b=$("#s7-body"),hn=$("#s7-hidden");if(!b||!hn)return;const secs=[...b.querySelectorAll(".s7sec[data-t]")];const u=secs.filter(s=>s.dataset.t==="u"&&S7.tier<2).length,x=secs.filter(s=>s.dataset.t==="x"&&S7.tier<3).length;
 hn.innerHTML=u+x?'<p><span class="mono">There is more</span>'+[u?u+" Useful":"",x?x+" Stretch":""].filter(Boolean).join(" and ")+" section"+(u+x>1?"s are":" is")+' hidden on this page.</p><button type="button" class="s7small" data-s7tier="'+(u?2:3)+'">Show '+(u?"Useful":"Stretch")+'</button>':""}
function renderS7(){const b=$("#s7-body");if(!b)return;document.documentElement.dataset.sbstier=S7.tier;s7bar();let h;const p=S7.page;
 if(p==="start")h=s7Start();else if(p==="teachers")h=s7Teach();else if(p==="quotes"&&S7.sub&&s7qById(S7.sub))h=s7QuotePage(S7.sub);else{const P=S7PAGES.find(x=>x.id===p)||S7PAGES[0];h=s7head(P)+'<div class="s7body">'+S7R[P.id]()+'</div>'+s7foot(P)}
 b.innerHTML='<div class="s7page" data-page="'+p+(p==="quotes"&&S7.sub?"-one":"")+'">'+h+'</div>';s7hiddenNote()}
function s7scrollTo(el){if(!el)return;const top=el.getBoundingClientRect().top+window.scrollY-(cx4BarH()||46)-14;window.scrollTo({top:Math.max(0,top),behavior:calm()?"auto":"smooth"})}
function s7go(dest,opt){opt=opt||{};let [pg,anc]=String(dest||"start").split(":");
 if(pg==="last"){const l=(lsGet("lf7-last")||"start").split("-");pg=l[0];S7.sub=l[1]||null}else S7.sub=opt.sub||null;
 if(!S7P.includes(pg)){pg="start";S7.sub=null}S7.page=pg;lsSet("lf7-on","1");lsSet("lf7-last",pg+(S7.sub?"-"+S7.sub:""));
 if(S.view!=="steps")setView("steps");else{renderS7();setHash(true)}
 if(anc)requestAnimationFrame(()=>{let el=$("#s7-"+anc);const need=el&&el.dataset.t==="x"?3:el&&el.dataset.t==="u"?2:1;if(S7.tier<need){S7.tier=need;lsSet("lf7-tier",String(need));renderS7();el=$("#s7-"+anc)}s7scrollTo(el)});else{window.scrollTo({top:0});const h=$("#s7h1");if(h)try{h.focus({preventScroll:true})}catch(e){}}}
function s7rerender(id,fn){const el=$("#"+id);if(el)el.innerHTML=fn()}
/* o (optional): {ms: how long it stays, hold: wait while the pointer is over it or keyboard focus is inside it} */
function s7toast(html,o){const t=$("#s7toast");if(!t)return;t.innerHTML='<div class="s7toastg">'+G("witches")+'</div><div>'+html+'</div>';t.hidden=false;t.classList.remove("in");void t.offsetWidth;t.classList.add("in");clearTimeout(s7toast.h);
 const ms=o&&o.ms||6500,arm=()=>{clearTimeout(s7toast.h);s7toast.h=setTimeout(()=>{if(o&&o.hold&&(t.matches(":hover")||t.querySelector(":focus-visible")))arm();else t.hidden=true},ms)};arm()}
function s7setTier(n){S7.tier=n;lsSet("lf7-tier",String(n));S7.qz=null;const y=window.scrollY;renderS7();window.scrollTo({top:y})}
function s7copy(key){let txt;if(key.startsWith("pb-")){const F=S7PB.find(x=>"pb-"+x.id===key),R=S7ROUNDS[S7.round-1];txt=S7JOBS.map((J,i)=>R[2][i]?s7n(key+"-"+J.k):F.p[i]).filter(Boolean).join(" ")}else txt=S7JOBS.map(J=>s7n(key+"-"+J.k)).filter(Boolean).join(" ");if(S7.tier>=3&&s7n(key+"-d"))txt+=" "+s7n(key+"-d");return txt.trim()}
function s7t90(){const b=$("#s7t90b");if(S7.t90){clearInterval(S7.t90.h);S7.t90=null;if(b)b.textContent="Time me: 90 seconds";const c=$("#s7t90");if(c)c.textContent="";document.querySelectorAll("#s7n90 li").forEach(l=>l.classList.remove("now","past"));return}
 S7.t90={left:90,h:setInterval(()=>{const T=S7.t90;if(!T)return;T.left--;s7t90draw();if(T.left<=0){clearInterval(T.h);S7.t90=null;const c=$("#s7t90");if(c)c.textContent="Time. Now start your plan.";const bb=$("#s7t90b");if(bb)bb.textContent="Time me again"}},1000)};if(b)b.textContent="Stop";s7t90draw()}
function s7t90draw(){const T=S7.t90;if(!T)return;const e=90-T.left,k=e<20?0:e<45?1:e<70?2:3,c=$("#s7t90");if(c)c.textContent=String(Math.floor(T.left/60))+":"+String(T.left%60).padStart(2,"0")+" left";document.querySelectorAll("#s7n90 li").forEach(l=>{const i=+l.dataset.k;l.classList.toggle("now",i===k);l.classList.toggle("past",i<k)})}

/* ---------- clicks ---------- */
document.addEventListener("click",ev=>{const t=ev.target;if(!t.closest)return;let el;
 if((el=t.closest("#home-btn"))&&S.view==="steps"){ev.preventDefault();ev.stopImmediatePropagation();s7go("start");return}
 if(!(el=t.closest("[data-s7go],[data-s7q],[data-s7x],[data-s7pass],[data-s7tier],[data-s7chk],[data-s7say],[data-s7spine],[data-s7ord],[data-s7help],[data-s7lens],[data-s7show],[data-s7gap],[data-s7quiz],[data-s7focus],[data-s7round],[data-s7climb],[data-s7b],[data-s7dec],[data-s7plan],[data-s7copy],[data-s7replay],[data-s7exit],[data-s7read],[data-s7print],[data-s7gl],[data-s7uncover],[data-s7plain],[data-s7xpick],[data-s7xcheck],[data-s7xreset],[data-s7t90],[data-s7boom],[data-s7tm],[data-s7aim]")))return;
 const d=el.dataset;ev.stopImmediatePropagation();
 if(d.s7go!=null){s7go(d.s7go);return}
 if(d.s7q!=null){S7.lens=0;s7go("quotes",{sub:d.s7q});return}
 if(d.s7x!=null){S7.x=d.s7x;S7.pass=1;S7.xp={picked:[],checked:false};lsSet("lf7-x",S7.x);if(S.view==="steps"&&S7.page==="extract"){S7.sub=S7.x;lsSet("lf7-last","extract-"+S7.x);s7rerender("s7xpickbox",s7xpick);s7rerender("s7xw",s7xwork);setHash(false);s7scrollTo($("#s7-work"))}else s7go("extract:work",{sub:S7.x});return}
 if(d.s7pass!=null){S7.pass=+d.s7pass;s7rerender("s7xw",s7xwork);s7scrollTo($("#s7-work .s7pass"));return}
 if(d.s7tier!=null){s7setTier(+d.s7tier);return}
 if(d.s7aim!=null){lsSet("lf7-aim",d.s7aim);s7setTier(d.s7aim==="5"?3:1);return}
 if(d.s7chk!=null){const [pg,i]=d.s7chk.split(":"),c=s7chk(),P=S7PAGES.find(x=>x.id===pg);c[pg]=c[pg]||[];const before=s7done(pg);c[pg][+i]=!c[pg][+i];lsSet("lf7-chk",JSON.stringify(c));const y=window.scrollY;renderS7();window.scrollTo({top:y});if(before<3&&s7done(pg)===3&&P)s7toast('<p class="mono">Step '+P.n+' done</p><p>‘'+verse(P.rhyme)+'’</p>');return}
 if(d.s7say!=null){if(el.classList.contains("on")){try{speechSynthesis.cancel()}catch(e){}el.classList.remove("on");return}s7speak(d.s7say,el);return}
 if(d.s7spine!=null){const k=+d.s7spine;if(k<0||k>9)return;S7.spine=k;s7rerender("s7spinebox",s7spineHTML);if(d.s7jump)s7scrollTo($("#s7-spine"));else{const on=document.querySelector(".s7sp.on button");if(on&&getComputedStyle($(".s7spd")).display==="none")on.focus({preventScroll:true})}return}
 if(d.s7ord!=null){const a=d.s7ord;if(!S7.ord)s7ordNew();const O=S7.ord;
  if(a==="m:order"){s7ordNew(O.pics)}else if(a==="m:miss"){s7missNew()}else if(a==="pics"){O.pics=!O.pics}else if(a==="again"){if(O.mode==="miss")s7missNew();else s7ordNew(O.pics)}else if(a==="nopics"){s7ordNew(false)}
  else if(a.startsWith("x")){const k=+a.slice(1),M=O.miss,cur=M.hide.find(h=>!M.found.includes(h));if(k===cur){M.found.push(k);M.wrong=null;s7missOpts()}else M.wrong=k}
  else{const i=+a;if(i===O.placed.length){O.placed.push(i);O.wrong=null}else O.wrong=i}
  s7rerender("s7ordbox",s7ordHTML);return}
 if(d.s7help!=null){S7.help=+d.s7help;lsSet("lf7-help",String(S7.help));s7rerender("s7lensbox",()=>s7lensHTML(s7qById(S7.sub)));return}
 if(d.s7lens!=null){if(d.s7lens==="w"){s7scrollTo($("#s7-write"));return}const k=+d.s7lens;if(k<0||k>4)return;S7.lens=k;if(S7.help===3)S7.help=2;s7rerender("s7lensbox",()=>s7lensHTML(s7qById(S7.sub)));if(el.classList.contains("s7exc"))s7scrollTo($("#s7-lenses"));return}
 if(d.s7show!=null){const tg=$("#"+d.s7show);if(tg){tg.hidden=!tg.hidden;el.setAttribute("aria-expanded",String(!tg.hidden));if(!tg.hidden&&el.textContent.startsWith("Show"))el.textContent=el.textContent.replace(/^Show/,"Hide");else if(tg.hidden&&el.textContent.startsWith("Hide"))el.textContent=el.textContent.replace(/^Hide/,"Show")}return}
 if(d.s7gap!=null){el.classList.add("shown");el.setAttribute("aria-label",el.textContent);return}
 if(d.s7quiz!=null){const a=d.s7quiz,Z=S7.qz;if(a.startsWith("mode:"))s7qzNew(a.slice(5));else if(a==="again")s7qzNew(Z?Z.mode:"gap");else if(a==="next"){Z.k++;Z.picked=null}else if(a.startsWith("opt:")&&Z&&Z.picked==null){Z.picked=+a.slice(4);const Q=Z.qs[Z.k];if(Q.opts[Z.picked]===Q.ans)Z.score++}s7rerender("s7qz",s7qzHTML);return}
 if(d.s7focus!=null){S7.focus=d.s7focus;lsSet("lf7-focus",S7.focus);s7rerender("s7pb",s7pbHTML);return}
 if(d.s7round!=null){S7.round=+d.s7round;lsSet("lf7-round",String(S7.round));s7rerender("s7pb",s7pbHTML);s7scrollTo($("#s7-build"));return}
 if(d.s7climb!=null){const [li,z]=d.s7climb.split(":");S7.ladder[+li]=z==="0"?1:Math.min(S7LADDERS[+li].r.length,S7.ladder[+li]+1);s7rerender("s7lad",s7ladHTML);return}
 if(d.s7b!=null){const [k,i]=d.s7b.split(":");S7.build[k]=+i;s7rerender("s7build",s7buildHTML);return}
 if(d.s7dec!=null){if(d.s7dec==="all")S7.dec=[0,1,2,3,4];else{const i=+d.s7dec;if(!S7.dec.includes(i))S7.dec.push(i)}s7rerender("s7decbox",s7decHTML);return}
 if(d.s7plan!=null){S7.plan=d.s7plan;lsSet("lf7-plan",S7.plan);if(S.view==="steps"&&S7.page==="exam"){s7rerender("s7planbox",s7planHTML);s7scrollTo($("#s7-plan"))}else s7go("exam:plan");return}
 if(d.s7copy!=null){const txt=s7copy(d.s7copy);if(!txt){el.textContent="Write something first";setTimeout(()=>{el.textContent="Copy my paragraph"},1800);return}copyText(txt,el);return}
 if(d.s7replay!=null){const tg=$("#"+d.s7replay);if(tg){tg.classList.remove("play");void tg.offsetWidth;tg.classList.add("play")}return}
 if(d.s7boom!=null){const tg=$("#s7ex");if(tg){tg.classList.remove("play");void tg.offsetWidth;tg.classList.add("play")}return}
 if(d.s7exit!=null){lsSet("lf7-on","0");try{speechSynthesis.cancel()}catch(e){}setView("home");window.scrollTo({top:0});return}
 if(d.s7read!=null){if(SCI[d.s7read]!=null){R.si=SCI[d.s7read];lsSet("lf-read",d.s7read);setView("read");window.scrollTo({top:0})}return}
 if(d.s7print!=null){window.print();return}
 if(d.s7gl!=null){const open=el.getAttribute("aria-expanded")==="true";document.querySelectorAll('.s7gl[aria-expanded="true"]').forEach(g=>g.setAttribute("aria-expanded","false"));el.setAttribute("aria-expanded",String(!open));return}
 if(d.s7uncover!=null){const p=el.nextElementSibling;if(p)p.hidden=false;el.remove();return}
 if(d.s7plain!=null){S7.plain=!S7.plain;s7rerender("s7pbody",()=>s7p1(s7x()));return}
 if(d.s7xpick!=null){const i=+d.s7xpick,P=S7.xp;if(P.checked)return;P.picked=P.picked.includes(i)?P.picked.filter(x=>x!==i):[...P.picked,i];s7rerender("s7pbody",()=>s7p2(s7x()));return}
 if(d.s7xcheck!=null){S7.xp.checked=true;s7rerender("s7pbody",()=>s7p2(s7x()));return}
 if(d.s7xreset!=null){S7.xp={picked:[],checked:false};s7rerender("s7pbody",()=>s7p2(s7x()));return}
 if(d.s7t90!=null){s7t90();return}
 if(d.s7tm!=null){const r=$("#s7tmr");if(d.s7tm==="hint"){if(r)r.innerHTML='<span class="mono">Hint</span> '+esc(d.hint);return}const q=s7qById(d.q),inp=$("#s7tmi"),norm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim(),a=norm(inp?inp.value:""),b=norm(q.t);
  if(r)r.innerHTML=!a?"Type it first.":a===b?'<b class="ok">✓ Word perfect.</b> Now say it aloud, three times.':b.split(" ").filter(w=>a.split(" ").includes(w)).length>=b.split(" ").length-1?'<b>Very close.</b> It is: ‘'+esc(q.t)+'’':'<b>Not yet.</b> It is: ‘'+esc(q.t)+'’. Read it aloud, cover it, and try again.';return}
},true);
document.addEventListener("input",ev=>{const el=ev.target;if(el.dataset&&el.dataset.s7n!=null)lsSet("lf7-n-"+el.dataset.s7n,el.value)});
document.addEventListener("keydown",ev=>{if(S.view!=="steps"||ev.metaKey||ev.ctrlKey||ev.altKey)return;const t=ev.target;if(t.closest&&t.closest("input,textarea,select,[contenteditable]"))return;if(document.querySelector("dialog[open]"))return;
 if(["1","2","3"].includes(ev.key)){ev.preventDefault();ev.stopImmediatePropagation();s7setTier(+ev.key)}
 if(ev.key==="Escape"){document.querySelectorAll('.s7gl[aria-expanded="true"]').forEach(g=>g.setAttribute("aria-expanded","false"))}},true);
document.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&ev.target&&ev.target.id==="s7tmi"){ev.preventDefault();const b=document.querySelector('[data-s7tm="check"]');if(b)b.click()}});

/* ---------- wiring into the site ---------- */
function s7pill(){const p=$("#s7pill");if(p)p.hidden=!(S.view!=="steps"&&lsGet("lf7-on")==="1")}
{const g=HT5.find(x=>x[0]==="Start here");if(g)g[1].push("Go step by step")}
PRO5[0].push(["Step by step the thane shall climb: / ten scenes first, and one at a time.","s7:story"]);
PRO5[1].push(["Six small lines, well learned, outweigh / forty half-remembered on the day.","s7:quotes"]);
PRO5[2].push(["Four jobs done, in steady ink: / answer, evidence, explain, link.","s7:write"]);

