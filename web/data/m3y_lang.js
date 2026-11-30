/* Zemoura School 2 — 3AM : leçons complémentaires (français / anglais) */
(function(){
var P=P0,ADD=P.ADD;
function FR(t,ic,kind,o,q,g){var c=[["🎯","Objectif",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Exemple "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Erreur fréquente",o.err],["📝","À retenir",o.sum]);return P.L(t,ic,kind,c,q,g);}
function EN(t,ic,kind,o,q,g){var c=[["🎯","Goal",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Example "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Common mistake",o.err],["📝","Remember",o.sum]);return P.L(t,ic,kind,c,q,g);}
ADD("m3_fr",{t:"Leçons complémentaires : langue",term:3},[
FR("Le discours direct et le discours indirect","💬","grammaire",{goal:"Rapporter les paroles d’un personnage directement ou indirectement.",
 exp:[["Discours direct","on cite les paroles exactes avec deux-points et guillemets : Il dit : « Je suis fatigué. »"],["Discours indirect","on intègre les paroles dans une subordonnée : Il dit qu’il est fatigué."],["Transformations","les pronoms changent (je → il), les guillemets disparaissent, et on utilise que, si, ce que, où, quand…"],["Concordance","si le verbe introducteur est au passé : présent → imparfait, futur → conditionnel, passé composé → plus-que-parfait."]],
 ex:[["Transforme : Elle a demandé : « Viendras-tu demain ? »","Elle a demandé si je viendrais le lendemain."]],
 err:"Garder les guillemets ou le pronom « je » au discours indirect.",sum:"Direct = paroles exactes ; indirect = que/si + changements de pronoms et de temps."},
 [["Discours indirect de : Il dit : « J’ai faim. »",["Il dit qu’il a faim.","Il dit : il a faim.","Il dit que j’ai faim."]],["Pour une question fermée on utilise :",["si","que","dont"]],["Au passé, le futur devient :",["le conditionnel","l’imparfait","le présent"]]]),
FR("Le plus-que-parfait","⏪","conjugaison",{goal:"Exprimer une action antérieure à une autre action passée.",
 exp:[["Formation","auxiliaire avoir ou être à l’imparfait + participe passé : j’avais mangé, elle était partie."],["Emploi","il marque l’antériorité par rapport à un fait passé : Quand je suis arrivé, le film avait commencé."],["Accord","les mêmes règles qu’au passé composé : elles étaient sorties."]],
 ex:[["Conjugue « finir » au plus-que-parfait avec « nous »","nous avions fini."]],
 err:"Confondre « j’avais » (imparfait de avoir) et « j’avais fini » (plus-que-parfait).",sum:"imparfait de l’auxiliaire + participe passé = action antérieure."},
 [["« Il ___ déjà parti quand j’ai appelé. »",["était","avait","est"]],["Plus-que-parfait de « voir » (tu) :",["tu avais vu","tu as vu","tu voyais"]],["Le plus-que-parfait exprime :",["l’antériorité","le futur","l’ordre"]]]),
FR("La phrase complexe : juxtaposition, coordination, subordination","🧱","grammaire",{goal:"Reconnaître les façons de relier des propositions.",
 exp:[["La proposition","une phrase complexe contient plusieurs verbes conjugués, donc plusieurs propositions."],["Juxtaposition","les propositions sont séparées par une virgule ou un point-virgule : Il pleut, je reste à la maison."],["Coordination","reliées par mais, ou, et, donc, or, ni, car : Il pleut donc je reste."],["Subordination","une proposition principale + une subordonnée introduite par qui, que, quand, parce que, si… : Je reste parce qu’il pleut."]],
 ex:[["Identifie : « Le ciel s’assombrit et le vent se lève. »","Deux propositions coordonnées par « et »."]],
 err:"Compter les propositions sans repérer les verbes conjugués.",sum:"Autant de verbes conjugués que de propositions ; virgule, coordination ou subordination."},
 [["« Je travaille car l’examen approche » :",["coordination","juxtaposition","phrase simple"]],["« Le livre que tu lis est ancien » contient une :",["subordonnée relative","juxtaposition","coordination"]],["Conjonction de coordination :",["donc","quand","parce que"]]]),
FR("Les figures de style","🎭","texte",{goal:"Reconnaître la comparaison, la métaphore, la personnification et l’hyperbole.",
 exp:[["La comparaison","rapproche deux éléments avec un outil (comme, tel, pareil à) : Ses yeux brillent comme des étoiles."],["La métaphore","comparaison sans outil : Ses yeux sont des étoiles."],["La personnification","attribue des traits humains à une chose : Le vent hurle dans la nuit."],["L’hyperbole","exagération : Je meurs de faim."]],
 ex:[["Identifie : « La maison abandonnée pleurait sous la pluie. »","Personnification (la maison « pleure »)."]],
 err:"Confondre comparaison et métaphore : sans « comme », c’est une métaphore.",sum:"comme → comparaison ; sans outil → métaphore ; chose humanisée → personnification ; exagération → hyperbole."},
 [["« Cet homme est un lion » :",["métaphore","comparaison","personnification"]],["« Le soleil sourit aux enfants » :",["personnification","hyperbole","comparaison"]],["« Je te l’ai dit mille fois » :",["hyperbole","métaphore","comparaison"]]],["m",[["comme un lion","comparaison"],["un lion au combat","métaphore"],["le vent chante","personnification"],["mourir de rire","hyperbole"]]])
]);
ADD("m3_en",{t:"Extra lessons: grammar",term:3},[
EN("Present perfect with for, since, just, already, yet","✅","grammar",{goal:"Use the present perfect with time expressions.",
 exp:[["Form","have / has + past participle: I have visited, she has eaten."],["for / since","for + a period (for two years), since + a starting point (since 2020)."],["just","a very recent action: I have just finished."],["already / yet","already in positive sentences; yet in negatives and questions at the end: Have you finished yet? I haven’t finished yet."],["Present perfect vs past simple","finished time (yesterday, in 2019) → past simple."]],
 ex:[["Complete: She ___ (live) in Oran ___ 2018.","has lived … since 2018."]],
 err:"Using the present perfect with “yesterday”: “I have seen him yesterday” is wrong.",sum:"for = duration, since = start point; already (+), yet (− / ?)."},
 [["I have known her ___ ten years.",["for","since","ago"]],["Has he arrived ___?",["yet","already","since"]],["They ___ just left.",["have","has","are"]]]),
EN("Relative pronouns: who, which, where, whose","🔗","grammar",{goal:"Join sentences with relative pronouns.",
 exp:[["who","for people: The man who helped me is a doctor."],["which / that","for things and animals: The book which I read was great."],["where","for places: This is the town where I was born."],["whose","for possession: The girl whose bag is red is my sister."]],
 ex:[["Join: “I met a girl. She speaks four languages.”","I met a girl who speaks four languages."]],
 err:"Using “which” for people.",sum:"who = people, which = things, where = places, whose = possession."},
 [["The museum ___ we visited was old.",["which","who","where"]],["That’s the café ___ we meet.",["where","who","whose"]],["A writer ___ books are famous.",["whose","who","which"]]]),
EN("Used to: past habits","🕰️","grammar",{goal:"Talk about past habits and states that are no longer true.",
 exp:[["Form","used to + base verb: I used to play marbles."],["Negative","didn’t use to: She didn’t use to like vegetables."],["Questions","Did you use to …?"],["Meaning","something was true in the past but not now."]],
 ex:[["Talk about your grandparents: no phones.","My grandparents didn’t use to have mobile phones."]],
 err:"Saying “I use to” for the past, or adding -ing: “used to playing”.",sum:"used to + base verb = past habit, not now."},
 [["When I was young, I ___ cartoons.",["used to watch","use to watch","used to watching"]],["___ you use to walk to school?",["Did","Do","Were"]],["People ___ use computers 100 years ago.",["didn’t use to","used not","don’t use to"]]]),
EN("The first conditional","🔮","grammar",{goal:"Talk about real possible situations in the future.",
 exp:[["Form","If + present simple, will + base verb: If it rains, we will stay at home."],["Order","the if-clause can come second (no comma): We will stay at home if it rains."],["Negative","If you don’t study, you won’t pass."],["Other modals","may, can, might instead of will."]],
 ex:[["Complete: If you ___ (heat) ice, it ___ (melt).","If you heat ice, it will melt."]],
 err:"Using will in the if-clause: “If it will rain” is wrong.",sum:"If + present, will + verb."},
 [["If she ___ hard, she will succeed.",["works","will work","worked"]],["If we recycle, we ___ the planet.",["will protect","protected","protect will"]],["If you don’t hurry, you ___ the bus.",["will miss","miss will","missed"]]])
]);
})();
