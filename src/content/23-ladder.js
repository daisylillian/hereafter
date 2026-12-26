/* ================= CONTENT: FIVE QUESTIONS UP THE WALL (25 Dec 2026) =================
   Twelve scenes, five questions each, from finding a line to arguing a case (src/features/ladder.js, at the end of a scene in the Play and in the Classroom).
   Each is [question, hint, one good answer]. The fifth answer is a reading, and the page says "One good answer".
   Words in ‘ ’ must match PLAY; tools/check.mjs checks them. */
const LADNAMES=["Find it","Say what it means","Look at the words","Link it","Argue it"];
const LADDER={
"1.3":[
 ["What three titles do the witches give Macbeth?","One is his already, one is his without his knowing it, and one is in the future.","Thane of Glamis, Thane of Cawdor, and king hereafter."],
 ["Banquo asks Macbeth why he seems ‘to fear / Things that do sound so fair’. What has he noticed?","Think about how you would expect somebody to look when they are told they will be king.","Macbeth has jumped. He ought to be pleased, and he looks frightened, as if he has been caught thinking about something."],
 ["Macbeth says that the news ‘Cannot be ill; cannot be good’. What does the shape of that line show us?","Look at the two halves.","The halves match, except that they say opposite things. He is stuck in the middle, arguing with himself and not winning."],
 ["Macbeth’s first words are ‘So foul and fair a day I have not seen.’ What do they remind you of, and why does it matter?","Go back to the last lines of 1.1.","The witches said ‘Fair is foul, and foul is fair’. He is using their words before he has met them, so we link him with them straight away."],
 ["Do the witches put murder into Macbeth’s head?","Find the first person who says the word.","Shakespeare suggests that they don’t have to. They promise a crown and say nothing about how he will get it. ‘Murder’ is Macbeth’s own word, in his own private speech, so the danger seems to be in him already."]],
"1.5":[
 ["What does Lady Macbeth say her husband’s nature is ‘too full’ of?","It is something you would give a baby.","The ‘milk of human kindness’."],
 ["What is she worried that Macbeth will do?","Look at what she says straight after she has read the letter.","Nothing. He wants to be king, but she thinks he is too kind to take the quickest way there."],
 ["She asks the spirits to ‘unsex me here’. What does that word suggest about how she sees being a woman?","What does she want them to take away?","She thinks that a woman is expected to be gentle, and that gentleness would stop her. She wants it removed, as if it were part of her body."],
 ["She tells Macbeth to ‘look like the innocent flower, / But be the serpent under’t’. Where else in Act 1 do looks and truth pull apart?","Try the witches in 1.1, or Duncan in 1.4.","In 1.4 Duncan says that there is no way to read a person’s mind in their face. She is teaching her husband to make sure of it."],
 ["Is Lady Macbeth powerful in this scene?","She gives a lot of orders. Who is she giving them to?","In part. She plans everything, and Macbeth hardly speaks. But she has to ask the spirits for help, and she wouldn’t ask to be filled with cruelty if she were already full of it. Her power sounds like an effort."]],
"1.7":[
 ["Find two reasons Macbeth gives for not killing Duncan.","He counts them: ‘First, as I am …’","Any two: he is Duncan’s kinsman, his subject and his host, and Duncan has been a good king."],
 ["What does Macbeth say is the only thing driving him on?","It comes at the end of his long speech, and it has to do with a horse.","‘Vaulting ambition’. He has no good reason to do it, only the wish to have more."],
 ["Look at ‘If it were done, when ’tis done, then ’twere well / It were done quickly’. Why doesn’t he say what ‘it’ is?","Count how many times he says ‘done’.","He goes round and round before he says ‘murderer’, and when he does, he is talking about somebody else: the man a good host should lock out. He can hardly bear to name what he is planning."],
 ["Lady Macbeth says ‘When you durst do it, then you were a man’. Who else in the play is told how a man should behave?","Try 3.1, or the end of 4.3.","In 3.1 Macbeth says something very similar to the murderers, so he has learnt the trick. In 4.3 Macduff answers it: he must ‘feel it as a man’ as well."],
 ["Who is more to blame for Macbeth’s decision, him or his wife?","He says no before she starts to argue with him. What does he say after she has finished?","She pushes him hard, and he changes his mind only after she has questioned his courage. But he has already listed every reason against it, so nobody has tricked him. Shakespeare shows a man who is persuaded to do what he already wanted."]],
"2.1":[
 ["What time is it, and how do we know?","Listen to Banquo and Fleance at the very start.","After midnight. Fleance says that the moon has gone down, and Banquo says that she sets at twelve."],
 ["Why can’t Banquo sleep?","He asks the ‘Merciful powers’ for help.","He keeps having ‘cursèd thoughts’. He seems to be tempted by what the witches said, and he is afraid of his own dreams."],
 ["Macbeth calls the dagger ‘A dagger of the mind, a false creation’. What does that tell us about him?","Does he believe in it or not?","He knows that it isn’t real, and he follows it anyway. His mind is working well enough to spot the trick, and it doesn’t save him."],
 ["Macbeth sees something that may not be there. When does that happen again?","Think of a crowded room in Act 3.","At the banquet in 3.4 he sees Banquo’s ghost, and nobody else does. By then he can’t hide it."],
 ["Is the dagger leading Macbeth, or is he leading himself?","‘Thou marshall’st me the way that I was going’: which way was he going before he saw it?","Shakespeare leaves room for both, but Macbeth’s own words suggest the second. The dagger points ‘the way that I was going’. He had already chosen the door; he would just like to feel that he was shown to it."]],
"2.2":[
 ["What has Macbeth brought with him that he should have left behind?","Lady Macbeth notices before he does.","The daggers."],
 ["Why is Macbeth upset that he couldn’t say ‘Amen’?","What would it have meant if he could?","He needed a blessing and the word stuck in his throat. He feels that he has been cut off from God."],
 ["He asks ‘Will all great Neptune’s ocean wash this blood / Clean from my hand?’ Why choose something as big as an ocean?","Compare it with what is on his hand.","The blood is a small amount, and the guilt isn’t. The size of the sea tells us the size of what he feels."],
 ["Lady Macbeth says ‘A little water clears us of this deed’. What happens to that idea later?","Look at 5.1.","In 5.1 she can’t get her hands clean, asleep, with no blood on them. She has ended up where he was in this scene."],
 ["Who is stronger in this scene?","She takes the daggers back. But what does she say about her father?","Lady Macbeth acts while he stands still, so she looks stronger. Yet she admits that she couldn’t do it herself, because Duncan looked like her father. One reading is that she isn’t less shaken than he is, only quicker to cover it."]],
"2.3":[
 ["Who finds Duncan’s body?","He came to wake the King.","Macduff."],
 ["What place does the Porter pretend to be guarding?","He says that he will ‘devil-porter it no further’.","The gate of hell."],
 ["Macbeth describes Duncan’s ‘silver skin laced with his golden blood’. Does it sound like grief?","Would you talk like that if you had just had a terrible shock?","It is very beautiful, and that is the trouble with it. It sounds prepared, and it makes a murder sound like jewellery."],
 ["The Porter jokes about an ‘equivocator’, somebody who tells the truth in order to mislead. Who else in the play does that?","Remember what is promised in 4.1.","The witches. The Apparitions’ promises are true word by word, and they let Macbeth fool himself. By 5.5 he calls it ‘th’equivocation of the fiend’."],
 ["Why does Shakespeare put jokes straight after a murder?","What do we know that the Porter doesn’t?","The laugh gives us a rest, but we know what is upstairs, so the jokes make the wait worse. They also tell the truth by accident: the Porter plays at living in hell, and Macbeth has just turned the castle into it."]],
"3.1":[
 ["What does Banquo suspect?","He tells us in the first three lines.","That Macbeth ‘played’st most foully’ to become king."],
 ["Why does Macbeth think that he has murdered Duncan for nothing?","What were Banquo’s children promised?","Banquo’s descendants will be kings, not his. He has done the crime, and another family will have the reward."],
 ["Macbeth says that he has a ‘fruitless crown’ and a ‘barren sceptre’. What do the two describing words have in common?","Both could be said of a tree or a field.","Both mean that nothing will grow. He has the things a king holds, and no child to give them to."],
 ["How does Macbeth persuade the murderers, and where have we heard it before?","‘Ay, in the catalogue ye go for men’.","He questions whether they are real men, as Lady Macbeth did to him in 1.7. He has picked up her method."],
 ["Has Macbeth changed since Duncan’s murder?","Who planned the first murder, and who is planning this one? Does he see a dagger this time?","Yes. In 1.7 he argued against himself for a whole speech and needed his wife to push him. Here he plans alone, hires other people and feels no doubt. What frightens him now is losing what the crime has bought him."]],
"3.4":[
 ["Where does the Ghost sit?","Macbeth says that ‘The table’s full.’","In Macbeth’s own place."],
 ["What excuse does Lady Macbeth make for him?","She talks to the guests as if this were quite normal.","She says that he often has fits like this, and has had them since he was young. She asks them to take no notice and eat."],
 ["He is ‘cabined, cribbed, confined, bound in’. What do the sounds add to the meaning?","Say it aloud and feel where your mouth shuts.","Three hard ‘c’ sounds in a row, one after another, like bolts. The words trap your mouth in the way that he feels trapped."],
 ["At the start guests are told ‘You know your own degrees, sit down’. At the end she says ‘Stand not upon the order of your going’. What has changed?","‘Degrees’ means rank: who sits above whom.","The feast begins with everybody in their proper place and ends with everybody rushing out. Macbeth can’t keep order at his own table, and Scotland is going the same way."],
 ["Is this the moment when Macbeth starts to lose?","What does he lose here: the crown, his friends, his wife’s help, or himself?","You could say so. Nothing is taken from him, but the lords have seen him terrified, and after this scene they start to talk. His wife covers for him for the last time. Others would choose 3.3, when Fleance escapes."]],
"4.1":[
 ["What are the three Apparitions?","One wears a helmet, and two are very young.","An armed head, a bloody child, and a child wearing a crown with a tree in its hand."],
 ["Why does Macbeth feel safe after he has listened to them?","Take their words at face value, as he does.","He is told that nobody born of a woman can harm him, and that he won’t be beaten until a wood walks up a hill. Neither sounds possible."],
 ["The witches say ‘Something wicked this way comes.’ Why ‘something’, and not ‘someone’?","Think about who is saying it.","It makes him a thing and not a person. When witches call you wicked, you have come a long way."],
 ["How is this meeting with the witches different from the one in 1.3?","Who went looking for whom?","In 1.3 they waited for him, and he asked them to stay. Now he goes to find them, and orders them to answer. He needs them, and he doesn’t even notice it."],
 ["Macbeth says ‘The very firstlings of my heart shall be / The firstlings of my hand.’ Is this the point at which we stop feeling sorry for him?","What does he decide to do in the next few lines, and who will be hurt by it?","For many people it is. He used to argue with himself; now he promises to act before he can think, and the first victims are a mother and her children. They can’t threaten him, so he can’t even call it safety."]],
"4.3":[
 ["What news does Ross bring Macduff?","He puts it off for as long as he can.","His wife and children, and everyone else in the castle, have been killed."],
 ["Why does Malcolm say that he would be a terrible king?","He takes it all back afterwards.","It is a test. He wants to see whether Macduff cares about Scotland, or would follow anybody."],
 ["Macduff says ‘All my pretty ones? / Did you say all?’ What do the questions tell us?","He has already been told the answer.","He has heard it, but he can’t take it in. The sentences get shorter, as if he can hardly breathe."],
 ["Malcolm tells him to ‘Dispute it like a man.’ What did that word mean in 1.7?","Compare it with Macduff’s reply.","In 1.7 being a man meant daring to kill. Macduff says ‘I must also feel it as a man’. He will fight, but he won’t pretend that it doesn’t hurt."],
 ["What makes a good king, according to this scene?","There is a list. Is anyone in the play like that?","Malcolm lists twelve qualities, such as justice and mercy, and Edward of England seems to have them. But the scene also shows Malcolm being careful, which his father wasn’t. Shakespeare suggests that goodness needs good judgement to go with it."]],
"5.1":[
 ["Who is watching Lady Macbeth?","One of them has been called in, and has watched for two nights.","A Doctor and a Gentlewoman who looks after her."],
 ["What does she think is on her hands?","‘Yet here’s a spot.’","Blood. She can see it and smell it, though there is nothing there."],
 ["She says ‘Out, damned spot: out, I say.’ What has happened to the way she speaks?","Compare it with ‘Come you spirits’ in 1.5.","She used to give orders to spirits, in verse. Now she gives them to a stain, in broken bits of prose, and it doesn’t obey."],
 ["‘What’s done, cannot be undone.’ When did she say something like this before?","She was comforting her husband, in Act 3.","In 3.2 she said ‘what’s done, is done’, and meant that he should stop thinking about it. The words have hardly changed, and now they mean that she never can."],
 ["Does the play want us to feel sorry for her?","The Doctor has heard everything. What does he say she needs?","It seems to, without letting her off. She remembers Duncan, Lady Macduff and Banquo, so we can’t forget them either. But the Doctor hears it all and says ‘God, God forgive us all’, and he counts himself in."]],
"5.5":[
 ["What news does Seyton bring?","Macbeth has just heard a cry.","‘The Queen, my lord, is dead.’"],
 ["Macbeth says ‘I have almost forgot the taste of fears.’ Is that a good thing?","Think about what sort of person feels nothing when they hear a scream.","He isn’t being brave. So many terrible things have happened that nothing shocks him now, even this."],
 ["‘Tomorrow, and tomorrow, and tomorrow, / Creeps in this petty pace’. How does the line sound like what it says?","Try to say it quickly.","You can’t hurry it. The same long word comes three times, joined by ‘and’, so the line creeps along like the days."],
 ["‘Out, out, brief candle.’ Where have we just seen a candle?","Who was carrying it?","Lady Macbeth carried one in 5.1, and had it by her all the time. When he talks about a candle going out, we may think of her even if he doesn’t."],
 ["He calls life a tale ‘Signifying nothing.’ Is that the message of the play?","Who is speaking, and what has he just heard?","It is what Macbeth believes at his lowest point, and that isn’t the same as what Shakespeare believes. Four scenes later a new king promises to put things right. The speech shows what murder has done to one man: he has emptied his own life, and he blames life for it."]]
};
