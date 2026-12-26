/* ================= NIGHT AND DAY (Arcs) =================
   One entry per scene, in play order: [scene, light, line from that scene, note].
   light: n night · e nightfall or daybreak · m daytime made dark (storm, fog, eclipse) · d day · u the text does not say.
   The lines are checked against PLAY by tools/check.mjs. */
const LIGHT=[
 ["1.1","m","Hover through the fog and filthy air","It is before ‘the set of sun’, but thunder and fog hide the day."],
 ["1.2","u","","Nobody says what time it is. The battle has been fought today, and the news is still arriving."],
 ["1.3","m","So foul and fair a day I have not seen","Daytime, with thunder. Macbeth’s first words cannot decide what kind of day it is."],
 ["1.4","u","Stars, hide your fires","No hour is given, but Macbeth is already asking for the dark."],
 ["1.5","d","Come thick night","Night has not fallen yet. Lady Macbeth calls for it, so that nobody will see."],
 ["1.6","e","We are your guest tonight","The stage direction asks for torches, so evening is coming on as Duncan walks in."],
 ["1.7","n","his day’s hard journey","Torches again, and supper is nearly over. Duncan is tired and will sleep soundly."],
 ["2.1","n","The moon is down; I have not heard the clock","No moon and no stars: Banquo jokes that heaven has put its candles out."],
 ["2.2","n","It was the owl that shrieked","Duncan is killed in the dark, and we only hear about it."],
 ["2.3","e","Good morrow, noble sir","Morning comes with a knock at the gate. Macbeth kills the grooms before they can be questioned."],
 ["2.4","m","By th’ clock ’tis day, / And yet dark night strangles the travelling lamp","It should be light. Ross says the sun itself is being strangled."],
 ["3.1","d","Tonight we hold a solemn supper, sir","Plain daylight. Macbeth uses it to find out exactly when Banquo will be riding in the dark."],
 ["3.2","e","Light thickens","Macbeth watches night fall, and welcomes it."],
 ["3.3","e","The west yet glimmers with some streaks of day","The last light goes. A murderer puts out the torch, and Fleance gets away."],
 ["3.4","n","Almost at odds with morning, which is which","The banquet ends so late that Lady Macbeth cannot tell night from morning."],
 ["3.5","n","this night I’ll spend","Thunder, and Hecate flies off to work by night."],
 ["3.6","u","","No hour is given. Two lords speak carefully, as if somebody might be listening."],
 ["4.1","m","you secret, black and midnight hags","Hecate told the witches to come in the morning, yet there is thunder and Macbeth calls them midnight hags."],
 ["4.2","u","","No hour is given. A director has to choose: is Lady Macduff’s family killed in the dark, or in full daylight?"],
 ["4.3","u","The night is long that never finds the day","Malcolm means Macbeth’s rule. Night has become a word for tyranny, and he expects it to end."],
 ["5.1","n","she has light by her continually; ’tis her command","The woman who called for thick night now cannot be without a candle."],
 ["5.2","u","","No hour is given. The Scottish lords march to meet Malcolm near Birnam Wood."],
 ["5.3","u","","No hour is given. Macbeth calls for his armour before he needs it."],
 ["5.4","u","","No hour is given. The soldiers cut branches so that nobody can count them."],
 ["5.5","d","I ’gin to be aweary of the sun","It is the light, now, that Macbeth is tired of."],
 ["5.6","d","Do we but find the tyrant’s power tonight","Night has not come yet. The army throws down its branches and can be seen."],
 ["5.7","d","The day almost itself professes yours","‘The day’ here means the battle: Siward says it is nearly won. Young Siward has just been killed."],
 ["5.8","d","","The fight goes straight on. Macbeth is killed in the open, by a man he can see."],
 ["5.9","d","So great a day as this is cheaply bought","‘Day’ means the victory. Malcolm promises to put things right in the proper ‘time and place’."]
];
/* the killings that happen during the play, by scene */
const LIGHT_KILL={"2.2":"Duncan","2.3":"the grooms","3.3":"Banquo","4.2":"Lady Macduff and her children","5.7":"Young Siward","5.8":"Macbeth"};
