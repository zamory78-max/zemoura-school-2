/* Zemoura School 2 — 2AM : leçons complémentaires (français / anglais) */
(function(){
var P=P0,ADD=P.ADD;
function FR(t,ic,kind,o,q,g){var c=[["🎯","Objectif",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Exemple "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Erreur fréquente",o.err],["📝","À retenir",o.sum]);return P.L(t,ic,kind,c,q,g);}
function EN(t,ic,kind,o,q,g){var c=[["🎯","Goal",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Example "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Common mistake",o.err],["📝","Remember",o.sum]);return P.L(t,ic,kind,c,q,g);}
ADD("m2_fr",{t:"Leçons complémentaires : langue",term:3},[
FR("Le passé simple des trois groupes","📜","conjugaison",{goal:"Conjuguer et reconnaître le passé simple dans un récit.",
 exp:[["Emploi","temps des actions ponctuelles et principales du récit (contes, fables, légendes)."],["1er groupe","-ai, -as, -a, -âmes, -âtes, -èrent : il marcha, ils marchèrent."],["2e groupe","-is, -is, -it, -îmes, -îtes, -irent : il finit, ils finirent."],["3e groupe","en -is (il prit, il fit, il dit), en -us (il eut, il fut, il put, il voulut), en -ins (il vint, il tint)."],["Être et avoir","je fus, il fut, ils furent ; j’eus, il eut, ils eurent."]],
 ex:[["Conjugue au passé simple : « Le loup (sortir) et (courir) vers la forêt. »","Le loup sortit et courut vers la forêt."]],
 err:"Confondre « il chanta » (passé simple) et « il chantait » (imparfait).",sum:"Passé simple = actions de premier plan ; imparfait = décor."},
 [["Passé simple de « être » (il) :",["fut","était","a été"]],["« Ils ___ (partir) à l’aube. »",["partirent","partèrent","partaient"]],["Terminaison du 1er groupe (elles) :",["-èrent","-irent","-urent"]]],["m",[["il fit","faire"],["il vint","venir"],["il eut","avoir"],["il prit","prendre"]]]),
FR("Les pronoms relatifs qui, que, où, dont","🔗","grammaire",{goal:"Relier deux phrases avec le pronom relatif qui convient.",
 exp:[["qui","remplace le sujet : J’ai un ami. Cet ami habite Oran. → J’ai un ami qui habite Oran."],["que (qu’)","remplace le COD : Le livre que je lis est passionnant."],["où","remplace un complément de lieu ou de temps : La ville où je suis né. Le jour où il est arrivé."],["dont","remplace un complément introduit par « de » : Le héros dont je parle."]],
 ex:[["Relie : « Voici la fable. Tu m’as raconté cette fable. »","Voici la fable que tu m’as racontée."]],
 err:"Utiliser « qui » à la place de « que » : « le gâteau qui je mange » est faux.",sum:"qui = sujet, que = COD, où = lieu/temps, dont = de + nom."},
 [["« Le renard ___ parle est rusé. »",["qui","que","où"]],["« La maison ___ j’habite est grande. »",["où","que","qui"]],["« Le film ___ tu parles. »",["dont","que","qui"]]]),
FR("Les degrés de l’adjectif : comparatif et superlatif","📊","grammaire",{goal:"Comparer des personnes ou des choses.",
 exp:[["Comparatif","plus … que (supériorité), aussi … que (égalité), moins … que (infériorité) : Le lion est plus fort que le renard."],["Superlatif","le/la/les plus … , le/la/les moins … : C’est la plus belle légende."],["Formes irrégulières","bon → meilleur → le meilleur ; mauvais → pire ; bien → mieux."]],
 ex:[["Compare : la tortue / le lièvre (rapide)","La tortue est moins rapide que le lièvre."]],
 err:"Dire « plus bon » au lieu de « meilleur ».",sum:"plus/aussi/moins … que ; le plus / le moins ; meilleur, mieux."},
 [["« Ce conte est ___ que l’autre » (bon)",["meilleur","plus bon","bonner"]],["Comparatif d’égalité :",["aussi … que","plus … que","le plus"]],["« C’est ___ élève de la classe. » (superlatif)",["le meilleur","plus meilleur","meilleur que"]]]),
FR("Les adverbes en -ment","🏃","grammaire",{goal:"Former des adverbes de manière à partir des adjectifs.",
 exp:[["Règle générale","adjectif au féminin + -ment : lent → lente → lentement ; doux → douce → doucement."],["Adjectif terminé par une voyelle","on ajoute -ment au masculin : poli → poliment, vrai → vraiment."],["-ant / -ent","-ant → -amment (courant → couramment) ; -ent → -emment (prudent → prudemment)."],["Rôle","l’adverbe modifie le sens d’un verbe : Il marche lentement."]],
 ex:[["Forme l’adverbe : rapide, sérieux, patient","rapidement, sérieusement, patiemment."]],
 err:"Écrire « prudament » au lieu de « prudemment ».",sum:"féminin + -ment ; -ant → -amment ; -ent → -emment."},
 [["Adverbe de « heureux » :",["heureusement","heureuxment","heureument"]],["Adverbe de « évident » :",["évidemment","évidamment","évidentement"]],["Adverbe de « joli » :",["joliment","jolimment","joliement"]]])
]);
ADD("m2_en",{t:"Extra lessons: grammar",term:3},[
EN("The present continuous","⏳","grammar",{goal:"Talk about actions happening now.",
 exp:[["Form","am / is / are + verb-ing: I am reading, she is cooking, they are playing."],["Spelling","write → writing (drop e), swim → swimming (double consonant), lie → lying."],["Negative and questions","She isn’t sleeping. Are you listening?"],["Time words","now, right now, at the moment, Look!, Listen!"],["Present simple or continuous?","habit: I usually walk. now: Today I am taking the bus."]],
 ex:[["Complete: Look! The children ___ (play) in the garden.","are playing."]],
 err:"Forgetting the verb to be: “She cooking now” is wrong.",sum:"am/is/are + -ing for actions in progress."},
 [["Listen! The baby ___ .",["is crying","cries","cry"]],["Spelling of “run + ing”:",["running","runing","runeing"]],["___ they watching TV now?",["Are","Do","Is"]]]),
EN("Countable and uncountable nouns: some, any, much, many","🧺","grammar",{goal:"Use some, any, much, many and a lot of correctly.",
 exp:[["Countable","can be counted: an apple, two apples."],["Uncountable","cannot be counted: water, rice, milk, bread, sugar."],["some / any","some in positive sentences, any in negatives and questions: I have some milk. Have you got any eggs?"],["much / many","many + countable (many books), much + uncountable (much water), mostly in negatives and questions: How much sugar? How many eggs?"],["a lot of","with both, in positive sentences: a lot of friends, a lot of time."]],
 ex:[["Complete: How ___ bottles of water do we need?","many (bottles are countable)."]],
 err:"Saying “waters” or “breads” for general uncountable nouns.",sum:"many + countable, much + uncountable; some (+), any (− / ?)."},
 [["How ___ milk is there?",["much","many","a"]],["There aren’t ___ bananas.",["any","some","much"]],["Uncountable noun:",["rice","apple","chair"]]],["s",["countable","uncountable"],[["egg",0],["bread",1],["tomato",0],["water",1],["book",0],["sugar",1]]]),
EN("Prepositions of time: in, on, at","📅","grammar",{goal:"Use in, on and at with times and dates.",
 exp:[["at","clock times and moments: at 8 o’clock, at noon, at night, at the weekend (BrE)."],["on","days and dates: on Monday, on 5th July, on my birthday."],["in","months, seasons, years, parts of the day: in May, in winter, in 2025, in the morning."]],
 ex:[["Complete: Independence Day is ___ 5th July.","on 5th July."]],
 err:"Saying “in Monday” instead of “on Monday”.",sum:"at + time, on + day/date, in + month/season/year."},
 [["___ 7:30",["at","on","in"]],["___ Friday",["on","in","at"]],["___ summer",["in","on","at"]]],["s",["at","on","in"],[["midnight",0],["Sunday",1],["2030",2],["noon",0],["my birthday",1],["the evening",2]]]),
EN("There was / there were and past of to be","🏚️","grammar",{goal:"Describe the past with was, were, there was and there were.",
 exp:[["was / were","I/he/she/it was; you/we/they were: The museum was open."],["there was / there were","there was + singular or uncountable; there were + plural: There was a castle. There were many soldiers."],["Negative","wasn’t / weren’t: There weren’t any cars 200 years ago."],["Questions","Was there a library? — Yes, there was."]],
 ex:[["Describe old times: no internet, few roads.","There wasn’t any internet and there were few roads."]],
 err:"Using “there was” with plural nouns: “There was many people” is wrong.",sum:"was (singular), were (plural)."},
 [["There ___ three bridges in the old town.",["were","was","is"]],["My grandfather ___ a farmer.",["was","were","are"]],["___ there a market? — Yes, there was.",["Was","Were","Did"]]])
]);
})();
