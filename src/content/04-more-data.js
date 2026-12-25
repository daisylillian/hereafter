/* ================= MORE DATA ================= */
const ACT_SUM=[
 "Three witches tell the war hero Macbeth that he will be king. Urged on by his wife, he decides to murder King Duncan.",
 "Macbeth kills Duncan in his sleep. Duncan’s sons flee, Macbeth is crowned, and nature itself seems to rebel.",
 "Afraid of Banquo, whose descendants were promised the crown, Macbeth has him killed. Banquo’s ghost appears at a royal feast.",
 "The witches’ apparitions give Macbeth false confidence. He slaughters Macduff’s family, and Macduff joins Malcolm in England.",
 "Lady Macbeth, broken by guilt, dies. Birnam Wood ‘moves’, Macduff kills Macbeth, and Malcolm becomes king."
];

const PERSONAE=[
 ["The Macbeths",[["macbeth","Macbeth","Thane of Glamis, then Cawdor, then King. A general in Duncan’s army.","2.4","Thane of Glamis, then Cawdor. A general in Duncan’s army."],["lady","Lady Macbeth","His wife. Shakespeare never gives her a first name."]]],
 ["The royal family",[["duncan","Duncan","King of Scotland at the start of the play, and Macbeth’s cousin.","2.2","King of Scotland, and Macbeth’s cousin."],["malcolm","Malcolm","Duncan’s elder son, named heir as Prince of Cumberland.","1.4","Duncan’s elder son."],[null,"Donalbain","Duncan’s younger son. Flees to Ireland.","2.3","Duncan’s younger son."]]],
 ["Banquo’s line",[["banquo","Banquo","A general, with Macbeth when they meet the witches."],[null,"Fleance","Banquo’s son. Escapes the murderers; his descendants will be kings.","3.3","Banquo’s son."]]],
 ["Macduff’s household",[["macduff","Macduff","Thane of Fife. Discovers Duncan’s body, and later kills Macbeth.","5.9","Thane of Fife."],[null,"Lady Macduff","His wife, left unprotected at Fife.","4.2","His wife."],[null,"Their son","Killed with his mother in 4.2.","4.2","Macduff’s young son."]]],
 ["Thanes and allies",[[null,"Ross, Lennox, Angus, Menteith, Caithness","Scottish thanes (noblemen). Ross carries news throughout the play."],[null,"Siward","Earl of Northumberland, commanding the English forces.","3.6","Earl of Northumberland."],[null,"Young Siward","His son, killed by Macbeth in the final battle.","5.7","Siward’s son."]]],
 ["The supernatural",[["witches","The Witches","The weïrd sisters: ‘weïrd’ carries its old sense of fate."],[null,"Hecate","Goddess of witchcraft. Her scenes may have been written by Thomas Middleton."],[null,"The Apparitions","Raised by the witches in 4.1.","4.1","Spirits called up by the witches."],[null,"Banquo’s Ghost","Seen only by Macbeth, at the banquet in 3.4.","3.4",null]]],
 ["Servants and witnesses",[[null,"The Porter","Keeps the gate of Macbeth’s castle at Inverness."],[null,"A Captain; an Old Man","Witnesses of the battle (1.2) and of the unnatural night (2.4).","2.4","A Captain brings news of the battle (1.2); an Old Man appears later."],[null,"A Doctor; a Gentlewoman","Watch Lady Macbeth walk in her sleep (5.1).","5.1","Two witnesses who appear late in the play."],[null,"The Murderers","Hired to kill Banquo, Fleance and Macduff’s family.","4.2","Hired men."],[null,"Seyton","Macbeth’s servant at Dunsinane."]]]
];

const TERMS={
 "soliloquy":"A speech made alone on stage, letting the audience hear a character’s private thoughts.",
 "aside":"A line the audience hears but the other characters on stage do not.",
 "dramatic irony":"The audience knows something that a character on stage does not.",
 "couplet":"Two rhyming lines together. Often used to close a scene, or to make a line sound final, like a vow or a spell.",
 "imperative":"A command form of a verb: ‘Come’, ‘Stop up’, ‘Look like’.",
 "hyperbole":"Deliberate exaggeration, not meant to be taken literally.",
 "extended metaphor":"A metaphor developed over several lines.",
 "metaphor":"Describing one thing as if it were another.",
 "epithet":"A descriptive word attached to a name that works as a judgement: ‘brave Macbeth’.",
 "foil":"A character whose qualities show up another’s by contrast. Banquo and Macduff are both foils to Macbeth.",
 "paradox":"A statement that seems to contradict itself but contains a truth.",
 "pathetic fallacy":"Nature made to reflect human feeling or human wrongdoing.",
 "euphemism":"A softened word for something hard to name: ‘the deed’ for murder.",
 "tricolon":"A group of three, often building in force.",
 "juxtaposition":"Placing two things side by side so that each changes how we see the other.",
 "prose":"Speech without the regular rhythm of verse. Shakespeare uses it for many things: letters, comedy, servants and the Porter, plain talk, and disturbed minds such as Lady Macbeth’s in 5.1. Ask why a character speaks prose at that moment.",
 "allusion":"A reference to another story or text: here, the Bible.",
 "rhetorical question":"A question asked for effect rather than to get an answer.",
 "repetition":"Saying a word or phrase again for emphasis.",
 "spectacle":"Something the audience sees on stage that carries meaning: a ghost, a feast, a procession.",
 "reversal":"The point where a character’s fortunes turn. Critics use the Greek word peripeteia.",
 "offstage":"Action that happens out of sight and is only reported.",
 "reported action":"Events described by a character rather than shown on stage.",
 "choric":"A scene in which minor characters step back and comment on events, like a chorus.",
 "comic interlude":"A comic episode placed inside a serious action. The Porter’s jokes also tell the truth about the castle.",
 "riddle":"A puzzling statement with a hidden meaning.",
 "equivocation":"Using words that are technically true but meant to mislead.",
 "persuasion":"Language designed to change someone’s mind.",
 "vision":"Something seen that may not really be there.",
 "broken lines":"Short, shared or interrupted lines that suggest panic or tension. Rapid alternating lines are called stichomythia.",
 "imagery":"Language that creates pictures or ideas in the mind.",
 "echo":"A word or image that returns from earlier in the play, asking us to compare the two moments.",
 "revelation":"The moment when hidden information comes out.",
 "testing scene":"A scene in which one character tests another’s loyalty.",
 "delay":"Holding back information to build tension.",
 "alternate":"Scenes that switch back and forth between places, tightening the tension.",
 "theatre as metaphor":"Shakespeare reminds the audience that they are watching a play: life as ‘a poor player’ on a stage.",
 "ending":"How the final scene resolves, or echoes, the opening.",
 "opening scene":"The first scene sets the mood, themes and expectations for the whole play.",
 "chant":"Rhythmic, rhyming speech that sounds like a spell.",
 "public versus private":"The gap between how characters appear in public and what they are in private.",
 "onstage":"Action shown to the audience rather than reported.",
 "darkness on stage":"In 1606 darkness was shown through torches, candles and dialogue; light going out is both practical and symbolic.",
 "biblical":"A reference to the Bible."
};
const TERMKEYS=Object.keys(TERMS).sort((a,b)=>b.length-a.length);

const DIRECT={
 1:{q:"How should the witches first appear?",o:[["Frightening and otherworldly","The play starts in fear: the supernatural feels powerful and real, and Macbeth looks like its victim."],["Ordinary, even comic, old women","The audience may laugh, and later wonder whether the evil came from them at all, or from Macbeth."]]},
 7:{q:"How should Lady Macbeth say ‘We fail?’ (1.7)",o:[["As a scornful question","She mocks the very idea of failing. Her confidence is overwhelming."],["In astonishment","She has never imagined failure: the thought is new to her."],["As a flat statement: ‘We fail.’","She accepts the risk calmly. If we fail, we fail. Chillingly practical."]]},
 8:{q:"Should the audience see the dagger?",o:[["Yes: a real dagger hangs in the air","The supernatural seems to be leading him, which makes him look more like a victim of evil forces."],["No: Macbeth stares at empty air","The dagger is ‘of the mind’. We watch a man’s imagination lead him to murder."]]},
 11:{q:"Is Lady Macbeth’s faint real?",o:[["Real: she is genuinely overwhelmed","The first sign of the guilt that destroys her in 5.1."],["Fake: a distraction","Macbeth’s grief is starting to sound suspicious, and she rescues him. She is still in control."]]},
 16:{q:"Should the audience see Banquo’s ghost?",o:[["Yes: an actor sits in Macbeth’s chair","We share Macbeth’s terror. The ghost seems real."],["No: the chair stays empty","We see what the lords see: a king shouting at nothing. Macbeth looks mad."]]},
 22:{q:"How should Macbeth take the news ‘The Queen, my lord, is dead’?",o:[["Cold indifference","He has ‘supped full with horrors’. Nothing can touch him now."],["Numb, crushing grief","Her death empties what is left of his life, and ‘Tomorrow’ becomes a lament."]]},
 23:{q:"How should Macbeth say ‘Lay on, Macduff’?",o:[["With courage recovered","He dies as the ‘brave Macbeth’ of 1.2. The audience may feel something like admiration."],["In despair","He knows he will die and fights only because he will not yield. Tragedy with no redemption."]]},
 24:{q:"Should the ending feel settled?",o:[["Yes: Malcolm is hailed as king and the play ends","Order feels restored. The nightmare is over."],["No: add a final image of what might come next","Roman Polanski’s 1971 film ends with Donalbain going to find the witches. The cycle of ambition could begin again."]]}
};

const FLEX=new Set(["2","5","6","7","8","9","10","14","20","22"]);
function speakerKey(s){if(/Lady Macduff/.test(s))return"others";if(/Lady Macbeth/.test(s))return"lady";if(/^Macbeth/.test(s))return"macbeth";if(/Witch|Apparition/.test(s))return"witches";if(/Banquo/.test(s))return"banquo";if(/Macduff/.test(s))return"macduff";if(/Malcolm/.test(s))return"malcolm";return"others"}
function speakerName(s){const m=[[/Lady Macduff/,"Lady Macduff"],[/Lady Macbeth/,"Lady Macbeth"],[/^Macbeth/,"Macbeth"],[/Witch/,"The Witches"],[/Banquo/,"Banquo"],[/Macduff/,"Macduff"],[/Malcolm/,"Malcolm"],[/Duncan/,"Duncan"],[/Ross/,"Ross"],[/Porter/,"The Porter"]];for(const [r,n] of m)if(r.test(s))return n;return null}
const QB=[];EV.forEach(e=>{[["",e.q],["b",e.q2]].forEach(([suf,q])=>{if(q)QB.push({e:e.id,key:String(e.id)+suf,q:q,sp:speakerKey(q.s),flex:FLEX.has(String(e.id)+suf),prime:!suf})})});
const HOWTO=[];

