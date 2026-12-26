/* ================= BRIEF CANDLES (25 Dec 2026) =================
   One entry a scene: w a word found in this scene and no other, l a line (not its most famous), c the part of the scene's picture to show
   [x, y, radius] in the picture's 480 by 150 frame, d words from a stage direction, who is on the stage. The sixth clue is the scene's summary (PLAY.sum).
   Words, lines and stage directions are checked against PLAY by npm run check. */
const CANDLES={
"1.1":{w:"Paddock",l:"That will be ere the set of sun.",c:[92,18,34],d:"Thunder and lightning.",who:"Three speakers. Nobody else."},
"1.2":{w:"Golgotha",l:"So well thy words become thee as thy wounds,",c:[72,92,34],d:"Alarum within.",who:"A king, his two sons, his lords and a wounded soldier."},
"1.3":{w:"ronyon",l:"The earth hath bubbles, as the water has",c:[338,92,32],d:"Drum within.",who:"Three who vanish, two friends coming home, and then two messengers."},
"1.4":{w:"recompense",l:"To find the mind’s construction in the face",c:[242,92,34],d:"Flourish.",who:"A king and his sons, and the men who won his battle."},
"1.5":{w:"metaphysical",l:"Thy letters have transported me beyond",c:[312,54,24],d:"alone with a letter.",who:"A wife, a servant with news, and then her husband."},
"1.6":{w:"jutty",l:"The air is delicate.",c:[162,38,34],d:"Hautboys and Torches.",who:"A king and all his company, and the lady of the house."},
"1.7":{w:"trammel",l:"Letting ‘I dare not’, wait upon ‘I would’,",c:[60,92,28],d:"with dishes and service, over the stage.",who:"Servants pass. Then a husband and a wife."},
"2.1":{w:"Tarquin’s",l:"There’s husbandry in heaven,",c:[78,52,28],d:"A bell rings.",who:"A father and his son, and then one man alone."},
"2.2":{w:"multitudinous",l:"I heard the owl scream and the crickets cry.",c:[100,25,26],d:"Knock within.",who:"A husband and a wife, trying not to be heard."},
"2.3":{w:"equivocator",l:"But this place is too cold for hell.",c:[270,98,30],d:"Lady Macbeth is helped out.",who:"First one servant, and in the end the whole house."},
"2.4":{w:"Colmekill",l:"Thou seest the heavens, as troubled with man’s act,",c:[434,45,38],d:"with an Old Man.",who:"A lord, somebody of seventy, and one more lord on his way home."},
"3.1":{w:"shoughs",l:"Ride you this afternoon?",c:[82,102,28],d:"Sennet sounded.",who:"A new king and queen, a guest who suspects them, and two men for hire."},
"3.2":{w:"seeling",l:"Should be without regard: what’s done, is done.",c:[96,64,38],d:"Enter Lady Macbeth and a Servant.",who:"A king and a queen, who hardly sit down together now."},
"3.3":{w:"lated",l:"It will be rain tonight.",c:[360,110,26],d:"strikes out the light.",who:"Three men waiting. A father and a son arrive."},
"3.4":{w:"trenched",l:"Which of you have done this?",c:[164,105,32],d:"Banquet prepared.",who:"Hosts and guests, and one more guest whom only one of them can see."},
"3.5":{w:"chiefest",l:"Loves for his own ends, not for you.",c:[178,82,42],d:"Sing within.",who:"Three who have been careless, and the one they answer to."},
"3.6":{w:"thralls",l:"men must not walk too late.",c:[92,98,30],d:"and another Lord.",who:"Two lords, talking very carefully."},
"4.1":{w:"chawdron",l:"Of Nature’s germen tumble altogether",c:[464,78,26],d:"He descends.",who:"Women at work, a king who wants answers, and a line of kings who say nothing."},
"4.2":{w:"wren",l:"Our fears do make us traitors.",c:[150,108,32],d:"crying ‘Murder’.",who:"A mother and her child, a cousin who cannot stay, and strangers at the door."},
"4.3":{w:"avaricious",l:"Dispute it like a man.",c:[242,34,36],d:"Enter a Doctor.",who:"A prince and a lord, a long way from home, and then a messenger."},
"5.1":{w:"perturbation",l:"The Thane of Fife had a wife. Where is she now?",c:[252,64,24],d:"with a taper.",who:"Two who watch, and one who does not see them."},
"5.2":{w:"distempered",l:"His secret murders sticking on his hands;",c:[371,112,26],d:"Drum and Colours.",who:"Four Scottish lords and their soldiers."},
"5.3":{w:"rhubarb",l:"Bring me no more reports, let them fly all;",c:[346,42,34],d:"Enter Seyton.",who:"A king, a frightened servant, a doctor and an officer."},
"5.4":{w:"arbitrate",l:"What wood is this before us?",c:[222,120,28],d:"and Soldiers marching.",who:"Two armies’ leaders, side by side, with their soldiers."},
"5.5":{w:"dareful",l:"I have supped full with horrors",c:[88,112,28],d:"A cry within of women.",who:"A king, his last officer, and a messenger who is afraid to speak."},
"5.6":{w:"leafy",l:"And show like those you are.",c:[78,110,32],d:"with boughs.",who:"A prince, an old soldier and a great many branches."},
"5.7":{w:"bear-like",l:"The devil himself could not pronounce a title",c:[372,112,34],d:"Fight,",who:"A hunted king, and a very young man who will not run away."},
"5.8":{w:"intrenchant",l:"Of all men else I have avoided thee.",c:[240,55,28],d:"Exeunt fighting.",who:"Two men, face to face at last."},
"5.9":{w:"unshrinking",l:"He only lived but till he was a man",c:[224,78,44],d:"Retreat and Flourish.",who:"The winners, one father who has lost his son, and a new king."}};
