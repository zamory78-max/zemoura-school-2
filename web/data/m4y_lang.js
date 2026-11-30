/* Zemoura School 2 — 4AM : leçons complémentaires (français / anglais) */
(function(){
var P=P0,ADD=P.ADD;
function FR(t,ic,kind,o,q,g){var c=[["🎯","Objectif",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Exemple "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Erreur fréquente",o.err],["📝","À retenir",o.sum]);return P.L(t,ic,kind,c,q,g);}
function EN(t,ic,kind,o,q,g){var c=[["🎯","Goal",o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️","Example "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️","Common mistake",o.err],["📝","Remember",o.sum]);return P.L(t,ic,kind,c,q,g);}
ADD("m4_fr",{t:"Leçons complémentaires : langue",term:3},[
FR("Le conditionnel présent","🌈","conjugaison",{goal:"Former le conditionnel présent et l’utiliser pour exprimer un souhait, une hypothèse ou un conseil.",
 exp:[["Formation","radical du futur + terminaisons de l’imparfait : -ais, -ais, -ait, -ions, -iez, -aient : je parlerais, nous finirions."],["Radicaux irréguliers","être → je serais, avoir → j’aurais, aller → j’irais, faire → je ferais, pouvoir → je pourrais, vouloir → je voudrais."],["Emplois","politesse (Je voudrais un renseignement), souhait (J’aimerais voyager), conseil (Tu devrais lire), hypothèse avec si + imparfait (Si nous recyclions, nous protégerions la planète)."]],
 ex:[["Complète : Si tout le monde (respecter) la nature, la Terre (être) plus propre.","Si tout le monde respectait la nature, la Terre serait plus propre."]],
 err:"Mettre le conditionnel après « si » : « Si j’aurais le temps » est faux (Si j’avais).",sum:"radical du futur + -ais… ; si + imparfait → conditionnel."},
 [["« Il ___ partir tôt. » (devoir, conseil)",["devrait","doit","devait"]],["« Si j’avais de l’argent, j’___ les pauvres. »",["aiderais","aiderai","aidais"]],["Conditionnel de « venir » (nous) :",["nous viendrions","nous venions","nous viendrons"]]]),
FR("L’expression du but","🎯","grammaire",{goal:"Exprimer le but dans un texte argumentatif.",
 exp:[["Avec un infinitif","pour, afin de, en vue de : Il faut planter des arbres afin de lutter contre la pollution."],["Avec une subordonnée au subjonctif","pour que, afin que, de sorte que : Agissons pour que nos enfants vivent mieux."],["Avec un nom","pour, en vue de : Une campagne pour la propreté."]],
 ex:[["Transforme avec « afin que » : « Économisons l’eau pour préserver les ressources. »","Économisons l’eau afin que les ressources soient préservées."]],
 err:"Utiliser l’indicatif après « pour que » : « pour qu’il vient » est faux (pour qu’il vienne).",sum:"pour/afin de + infinitif ; pour que/afin que + subjonctif."},
 [["« Il travaille ___ réussir. »",["pour","parce que","donc"]],["« Parle fort pour que tout le monde t’___ . »",["entende","entend","entendra"]],["Outil de but :",["afin de","malgré","car"]]]),
FR("La nominalisation","🔄","grammaire",{goal:"Transformer un verbe ou un adjectif en nom pour condenser un texte.",
 exp:[["Verbe → nom","construire → la construction, polluer → la pollution, découvrir → la découverte, arriver → l’arrivée."],["Adjectif → nom","propre → la propreté, libre → la liberté, généreux → la générosité."],["Usage","titres, slogans, résumés : « Les déchets sont recyclés » → « Recyclage des déchets »."]],
 ex:[["Nominalise : « On a protégé la forêt. »","La protection de la forêt."]],
 err:"Inventer des noms qui n’existent pas : « la protègement ».",sum:"-tion, -ment, -age, -ure, -té : un nom remplace une phrase."},
 [["Nom de « réparer » :",["la réparation","le réparement","la répare"]],["Nom de « solidaire » :",["la solidarité","la solidairité","le solide"]],["« Les prix augmentent » → ",["L’augmentation des prix","Augmenter prix","Les prix augmentés"]]])
]);
ADD("m4_en",{t:"Extra lessons: grammar",term:3},[
EN("Reported speech","🗨️","grammar",{goal:"Report what someone said.",
 exp:[["Statements","He said, “I am tired.” → He said (that) he was tired."],["Tense changes","present simple → past simple; present continuous → past continuous; will → would; can → could."],["Pronoun and time changes","I → he/she; today → that day; tomorrow → the next day; here → there."],["Questions","She asked, “Where do you live?” → She asked me where I lived."]],
 ex:[["Report: Sara said, “I will help you.”","Sara said (that) she would help me."]],
 err:"Keeping the question order: “She asked where did I live” is wrong.",sum:"Move tenses one step back and change pronouns and time words."},
 [["“I can swim.” → He said he ___ swim.",["could","can","will"]],["“I’m reading.” → She said she ___ reading.",["was","is","were"]],["“tomorrow” becomes …",["the next day","yesterday","today"]]]),
EN("Must, have to and mustn’t","❗","grammar",{goal:"Express obligation, necessity and prohibition.",
 exp:[["must","strong obligation, often from the speaker: You must wear a seatbelt."],["have to / has to","obligation from rules or circumstances: I have to wear a uniform at school."],["mustn’t","prohibition: You mustn’t smoke here."],["don’t have to","no obligation (it isn’t necessary): You don’t have to come early."]],
 ex:[["Give a rule for the library: no noise.","You mustn’t make noise in the library."]],
 err:"Confusing mustn’t (forbidden) with don’t have to (not necessary).",sum:"must / have to = obligation; mustn’t = forbidden; don’t have to = not necessary."},
 [["You ___ cross the road when the light is red.",["mustn’t","don’t have to","must"]],["She ___ wake up early; it’s a holiday.",["doesn’t have to","mustn’t","must"]],["Students ___ respect their teachers.",["must","mustn’t","don’t have to"]]]),
EN("Gerund or infinitive?","🔀","grammar",{goal:"Choose between verb-ing and to + verb after common verbs.",
 exp:[["Gerund (-ing)","after enjoy, finish, avoid, mind, keep, love/like/hate (usually), and after prepositions: I enjoy reading. She is good at drawing."],["Infinitive (to + verb)","after want, decide, hope, plan, need, promise, learn, would like: I want to travel."],["Gerund as subject","Swimming is good for health."]],
 ex:[["Complete: We decided ___ (plant) trees, and we enjoyed ___ (work) together.","We decided to plant trees, and we enjoyed working together."]],
 err:"Saying “I enjoy to read” instead of “I enjoy reading”.",sum:"enjoy/finish/avoid + -ing; want/decide/hope + to + verb."},
 [["He avoided ___ the question.",["answering","to answer","answer"]],["I hope ___ a doctor.",["to become","becoming","become"]],["___ is my favourite hobby.",["Reading","To reads","Read"]]],["s",["+ -ing","+ to + verb"],[["enjoy",0],["want",1],["finish",0],["decide",1],["avoid",0],["hope",1]]])
]);
})();
