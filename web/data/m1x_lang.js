/* Zemoura School 2 — 1AM : enrichissement français / anglais */
(function(){
var P=P0,D=P.D,ADD=P.ADD;
function FR(t,ic,kind,o,q,g){var c=[["🎯","Objectif",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Exemple "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Erreur fréquente",o.err],["📝","À retenir",o.sum]);return P.L(t,ic,kind,c,q,g);}
function EN(t,ic,kind,o,q,g){var c=[["🎯","Goal",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Example "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Common mistake",o.err],["📝","Remember",o.sum]);return P.L(t,ic,kind,c,q,g);}
ADD("m1_fr",0,[
 FR("Les articles et le nom (genre et nombre)","🔤","grammaire",{goal:"Reconnaître les articles définis et indéfinis et accorder le nom.",
  exp:[["Articles définis","le, la, l’, les : le soleil, la pluie, l’eau, les nuages."],["Articles indéfinis","un, une, des : un arbre, une fleur, des oiseaux."],["Le pluriel","On ajoute généralement -s : un nuage → des nuages. Les noms en -eau prennent -x : un oiseau → des oiseaux."]],
  ex:[["Mets au pluriel : « le chapeau, une feuille »","les chapeaux, des feuilles."]],
  err:"Écrire « des oiseaus » au lieu de « des oiseaux ».",sum:"Le déterminant indique le genre et le nombre du nom."},
  [["Le pluriel de « un bateau » :",["des bateaux","des bateaus","des bateau"]],["« ___ eau » :",["l’","le","un"]],["Article indéfini féminin :",["une","la","le"]]],["s",["masculin","féminin"],[["le vent",0],["la mer",1],["un volcan",0],["une planète",1]]]),
 FR("Les connecteurs de l’explication","🔗","texte",{goal:"Utiliser les connecteurs pour expliquer un phénomène dans l’ordre.",
  exp:[["Chronologie","d’abord, ensuite, puis, enfin."],["Cause","parce que, car, grâce à, à cause de."],["Conséquence","donc, c’est pourquoi, alors."]],
  ex:[["Complète : « L’eau chauffe, ___ elle s’évapore. »","L’eau chauffe, donc elle s’évapore."]],
  err:"Confondre cause et conséquence : « Il pleut donc les nuages sont lourds » (inversé).",sum:"D’abord → ensuite → enfin ; parce que = cause ; donc = conséquence."},
  [["Connecteur de cause :",["parce que","donc","enfin"]],["Connecteur de conséquence :",["c’est pourquoi","car","d’abord"]],["Pour terminer une explication :",["enfin","d’abord","car"]]],["o","Remets dans l’ordre (cycle de l’eau)",["D’abord, le soleil chauffe l’eau.","Ensuite, la vapeur monte.","Puis elle forme des nuages.","Enfin, il pleut."]])
]);
ADD("m1_fr",1,[FR("Le verbe : 1er, 2e et 3e groupes","🧮","conjugaison",{goal:"Classer un verbe dans son groupe et le conjuguer au présent.",
 exp:[["1er groupe","Verbes en -er (sauf aller) : laver, mélanger."],["2e groupe","Verbes en -ir qui font -issons : finir → nous finissons."],["3e groupe","Tous les autres : prendre, faire, aller, venir, mettre."]],
 ex:[["Conjugue « remplir » au présent","je remplis, tu remplis, il remplit, nous remplissons, vous remplissez, ils remplissent."]],
 err:"Classer « aller » dans le 1er groupe : il est du 3e groupe.",sum:"-er = 1er groupe ; -ir/-issons = 2e ; le reste = 3e."},
 [["« choisir » est du …",["2e groupe","1er groupe","3e groupe"]],["« aller » est du …",["3e groupe","1er groupe","2e groupe"]],["nous (finir) :",["finissons","finons","finirons"]]],["s",["1er groupe","2e groupe","3e groupe"],[["couper",0],["grandir",1],["prendre",2],["verser",0],["réussir",1],["faire",2]]])]);
ADD("m1_fr",2,[FR("Les personnages et les lieux du conte","🏰","texte",{goal:"Identifier les personnages, les lieux et les formules du conte.",
 exp:[["Formules","Il était une fois… / Il y a très longtemps… — … et ils vécurent heureux."],["Personnages","Le héros, l’opposant (qui l’empêche), l’adjuvant (qui l’aide)."],["Lieux et temps","Un village, une forêt, un château ; un temps lointain et imprécis."]],
 ex:[["Dans un conte, un vieil homme donne au héros une clé magique : quel rôle ?","C’est un adjuvant, car il aide le héros."]],
 err:"Confondre l’opposant et l’adjuvant.",sum:"Héros + adjuvant contre opposant, dans un temps lointain."},
 [["Formule d’ouverture :",["Il était une fois","Enfin","Donc"]],["Celui qui aide le héros :",["l’adjuvant","l’opposant","le narrateur"]],["Le temps du conte est …",["lointain et imprécis","toujours aujourd’hui","précis à la minute"]]])]);
ADD("m1_en",0,[EN("The verb “to be” and personal pronouns","🧍","grammar",{goal:"Use subject pronouns and the verb “to be” correctly.",
 exp:[["Pronouns","I, you, he, she, it, we, they."],["To be (present)","I am — you are — he/she/it is — we/you/they are."],["Negative & question","I am not (I’m not). Is she Algerian? — Yes, she is."]],
 ex:[["Complete: “My friends ___ from Oran.”","My friends are from Oran."]],
 err:"Saying “He are” instead of “He is”.",sum:"am with I, is with he/she/it, are with you/we/they."},
 [["She ___ twelve.",["is","are","am"]],["We ___ classmates.",["are","is","am"]],["Question form:",["Are you happy?","You are happy?","Is you happy?"]]],["m",[["I","am"],["she","is"],["they","are"],["I’m","I am"]]])]);
ADD("m1_en",1,[EN("Possessive adjectives and ’s","👪","grammar",{goal:"Talk about family members using my, your, his, her and ’s.",
 exp:[["Possessive adjectives","my, your, his, her, its, our, their."],["Genitive ’s","Samir’s sister = the sister of Samir."],["his / her","his for a boy (his bike), her for a girl (her bag)."]],
 ex:[["Complete: “Lina loves ___ grandmother.”","Lina loves her grandmother."]],
 err:"Using “his” for a girl.",sum:"his → boy, her → girl, their → many."},
 [["Amine and ___ brother.",["his","her","their"]],["The cat of Sara = …",["Sara’s cat","Sara cat’s","cat Sara’s"]],["We love ___ parents.",["our","their","my"]]])]);
ADD("m1_en",2,[EN("Telling the time","⏰","vocabulary",{goal:"Ask and tell the time in English.",
 exp:[["Question","What time is it? — It’s …"],["o’clock / half past","7:00 → seven o’clock ; 7:30 → half past seven."],["quarter","7:15 → quarter past seven ; 7:45 → quarter to eight."]],
 ex:[["Say 9:15","It’s quarter past nine."],["Say 4:30","It’s half past four."]],
 err:"Saying “half past eight” for 7:30.",sum:"past = after the hour ; to = before the next hour."},
 [["6:30 →",["half past six","half past seven","six o’clock"]],["10:45 →",["quarter to eleven","quarter past ten","eleven o’clock"]],["3:00 →",["three o’clock","half past three","quarter to three"]]],["m",[["8:00","eight o’clock"],["8:15","quarter past eight"],["8:30","half past eight"],["8:45","quarter to nine"]]])]);
ADD("m1_en",3,[EN("Imperatives: classroom rules","📏","grammar",{goal:"Give instructions and rules with the imperative.",
 exp:[["Affirmative","Base verb: Open your book. Listen carefully."],["Negative","Don’t + verb: Don’t run in the corridor."],["Polite","Add please: Please, close the door."]],
 ex:[["Write two classroom rules","Raise your hand before speaking. Don’t eat in class."]],
 err:"Saying “No run!” instead of “Don’t run!”.",sum:"Verb for do ; Don’t + verb for don’t."},
 [["Negative imperative:",["Don’t shout.","No shout.","Not shout."]],["Choose the rule:",["Respect your classmates.","Respects your classmates.","Respecting classmates you."]],["Polite form:",["Please, sit down.","Sit down you.","Sitting down."]]])]);
ADD("m1_en",4,[EN("There is / There are + prepositions","📍","grammar",{goal:"Describe a town using there is / there are and prepositions of place.",
 exp:[["there is / are","There is a mosque. There are two parks."],["Prepositions","next to, opposite, between, behind, in front of."],["Questions","Is there a library? — Yes, there is. / No, there isn’t."]],
 ex:[["Describe: bank – post office – school (bank in the middle)","The bank is between the post office and the school."]],
 err:"Saying “There is three shops”.",sum:"is for one, are for many."},
 [["There ___ many trees.",["are","is","am"]],["Is there a hospital? — Yes, there ___.",["is","are","does"]],["The café is ___ the bank and the shop.",["between","under","on"]]])]);
})();
