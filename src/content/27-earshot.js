/* ================= WITHIN EARSHOT (25 Dec 2026) =================
   Lines for the game (src/features/earshot.js), in the order of the play.
   sc, l: the line; sp: who says it, as a chess piece; on: who else is on stage, as [piece, name]; h: which of them hear it (none: only the audience);
   k: the kind (EARKINDS); w: why it matters; x: a question for Stretch. */
const EARKINDS={sol:["A soliloquy","Somebody speaks their thoughts aloud, alone on the stage."],asi:["An aside","Other people are on stage, and by convention they can’t hear."],pri:["A private word","Meant for one person, while others are close by."],ovr:["Overheard","The speaker doesn’t know that anybody is listening."],pub:["Said in front of everyone","The whole room hears it."]};
const EARSHOT=[
{sc:"1.3",sp:["warder","Macbeth","sun"],l:"My thought, whose murder yet is but fantastical",on:[["warder","Banquo","tree"],["warder","Ross","cross"],["warder","Angus","bars"]],h:[],k:"asi",
 w:"We hear the word ‘murder’ and the others don’t. Banquo can see that something is wrong, and he makes a polite excuse: ‘New honours come upon him’.",x:"Why might Shakespeare want us to know about the thought so long before the deed?"},
{sc:"1.4",sp:["warder","Macbeth","sun"],l:"Stars, hide your fires, / Let not light see my black and deep desires.",on:[["king","Duncan"],["prince","Malcolm"],["warder","Banquo","tree"]],h:[],k:"asi",
 w:"The King is a few steps away and hears nothing. A moment later he calls Macbeth ‘a peerless kinsman’. We know more than he does, and we can’t warn him.",x:"What does the rhyme of ‘fires’ and ‘desires’ do for a line that nobody on stage can hear?"},
{sc:"1.5",sp:["queen","Lady Macbeth"],l:"unsex me here, / And fill me from the crown to the toe, top-full / Of direst cruelty",on:[],h:[],k:"sol",
 w:"No other person is there. She is speaking to spirits, and they don’t answer. We have to decide whether anything is listening.",x:"She is alone and she still gives orders. What does that suggest about her?"},
{sc:"2.3",sp:["prince","Malcolm"],l:"Why do we hold our tongues, that most may claim / This argument for ours?",on:[["prince","Donalbain"],["warder","Macbeth","sun"],["warder","Macduff","star"],["warder","Banquo","tree"]],h:[0],k:"pri",
 w:"Their father has just been murdered, and everybody is making speeches except his sons. They whisper, and by the end of the scene they have decided to run.",x:"Whose grief do you trust in this scene, and does the staging help you to decide?"},
{sc:"3.1",sp:["warder","Banquo","tree"],l:"Thou hast it now, King, Cawdor, Glamis, all, / As the weïrd women promised, and I fear / Thou played’st most foully for’t.",on:[],h:[],k:"sol",
 w:"Banquo has guessed. He tells us and nobody else, and when Macbeth comes in he stops himself: ‘But hush, no more’. By the end of the act he is dead.",x:"He says ‘Thou’ to somebody who isn’t there. Why might Shakespeare let him practise the accusation and never make it?"},
{sc:"3.2",sp:["king","Macbeth"],l:"Be innocent of the knowledge, dearest chuck, / Till thou applaud the deed.",on:[["queen","Lady Macbeth"]],h:[0],k:"pri",
 w:"She hears every word and still isn’t told. In 1.7 the two of them planned a murder together. This time he only says that there is something she doesn’t know.",x:"‘Dearest chuck’ is affectionate, and he is shutting her out. Which matters more here?"},
{sc:"3.4",sp:["king","Macbeth"],l:"Thou canst not say I did it: never shake / Thy gory locks at me.",on:[["queen","Lady Macbeth"],["warder","Ross","cross"],["warder","Lennox","chevron"]],h:[0,1,2],k:"pub",
 w:"He is talking to a ghost that nobody else can see. The guests hear the words, though, and the words are a king saying that he didn’t do it.",x:"What would a guest who didn’t see the Ghost make of this sentence?"},
{sc:"3.4",sp:["queen","Lady Macbeth"],l:"This is the very painting of your fear",on:[["king","Macbeth"],["warder","Ross","cross"],["warder","Lennox","chevron"]],h:[0],k:"pri",
 w:"She has told the guests to eat and take no notice. Then she turns to Macbeth and says what she really thinks. An actor has to do both in a few seconds.",x:"How could a director show us that the guests are pretending not to notice?"},
{sc:"5.1",sp:["gentle","Lady Macbeth"],l:"What, will these hands ne’er be clean?",on:[["doctor","The Doctor"],["maid","The Gentlewoman"]],h:[0,1],k:"ovr",
 w:"She is asleep, so she can’t choose who hears. The Doctor writes it down. A woman who controlled every word in Act 1 can’t keep a secret now.",x:"In 1.5 she spoke alone and in control. How does Shakespeare use an audience on the stage to show what has changed?"}];
