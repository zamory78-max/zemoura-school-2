/* Zemoura School 2 — 2AM : enrichissement français / anglais */
(function(){
var P=P0,ADD=P.ADD;
function mk(lab){return function(t,ic,kind,o,q,g){var c=[["🎯",lab[0],o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️",lab[1]+" "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️",lab[2],o.err],["📝",lab[3],o.sum]);return P.L(t,ic,kind,c,q,g);};}
var FR=mk(["Objectif","Exemple","Erreur fréquente","À retenir"]),EN=mk(["Goal","Example","Common mistake","Remember"]);
ADD("m2_fr",0,[
 FR("Imparfait ou passé simple ?","⏳","conjugaison",{goal:"Choisir entre l’imparfait et le passé simple dans un récit.",
  exp:[["L’imparfait","Décor, description, habitudes : Il faisait nuit, le vent soufflait."],["Le passé simple","Actions principales, ponctuelles : Soudain, la porte s’ouvrit."],["Terminaisons",P.F("imparfait : -ais, -ais, -ait, -ions, -iez, -aient<br>passé simple (1er gr.) : -ai, -as, -a, -âmes, -âtes, -èrent")]],
  ex:[["Conjugue : « Le roi (dormir) quand un cri (retentir). »","Le roi dormait quand un cri retentit."]],
  err:"Mettre la description au passé simple : « Le ciel fut bleu et les oiseaux chantèrent » pour un décor.",sum:"Imparfait = arrière-plan ; passé simple = premier plan."},
  [["Description du décor :",["imparfait","passé simple","futur"]],["« Soudain, il ___ (crier). »",["cria","criait","crie"]],["Terminaison imparfait « ils » :",["-aient","-èrent","-ont"]]],["s",["imparfait","passé simple"],[["il marchait",0],["il tomba",1],["elle chantait",0],["ils partirent",1]]]),
 FR("Les compléments circonstanciels","📍","grammaire",{goal:"Identifier les compléments de temps, de lieu et de manière.",
  exp:[["Temps","Quand ? — Il y a longtemps, un matin."],["Lieu","Où ? — dans la forêt, au château."],["Manière","Comment ? — doucement, avec courage."],["Propriété","Ils sont souvent déplaçables et supprimables."]],
  ex:[["Analyse : « Un soir, le prince marcha lentement dans le jardin. »","Un soir : CC de temps ; lentement : CC de manière ; dans le jardin : CC de lieu."]],
  err:"Confondre un COD avec un CC : « Il mange une pomme » → « une pomme » est COD.",sum:"Quand ? Où ? Comment ? → CC."},
  [["« dans la grotte » est un CC de …",["lieu","temps","manière"]],["« avec prudence » :",["CC de manière","CC de lieu","COD"]],["« Autrefois » :",["CC de temps","CC de lieu","sujet"]]])]);
ADD("m2_fr",1,[FR("Le dialogue dans la fable : ponctuation et verbes de parole","💬","texte",{goal:"Écrire un dialogue correctement ponctué.",
 exp:[["Ponctuation","Deux points et guillemets pour ouvrir, tiret pour chaque changement de personnage."],["Verbes de parole","dire, répondre, demander, s’écrier, murmurer…"],["Incise","« Viens ici, dit le renard. » — le sujet est inversé."]],
 ex:[["Ponctue : Le corbeau dit merci","Le corbeau dit : « Merci ! »"]],
 err:"Oublier les guillemets ou le tiret au changement d’interlocuteur.",sum:": + « » pour ouvrir ; — pour changer de locuteur."},
 [["Verbe de parole :",["répondre","courir","manger"]],["Pour changer d’interlocuteur on met …",["un tiret","une virgule","un point d’interrogation"]],["Incise correcte :",["« Bonjour », dit le loup.","« Bonjour » le loup dit.","Bonjour dit, le loup."]]])]);
ADD("m2_fr",2,[FR("Les expansions du nom : adjectif et complément du nom","🎨","grammaire",{goal:"Enrichir un nom avec des adjectifs et des compléments du nom.",
 exp:[["Adjectif qualificatif","s’accorde avec le nom : un héros courageux, une héroïne courageuse."],["Complément du nom","introduit par une préposition : la grotte de la montagne, l’épée en or."],["Intérêt","Rendre la description précise, comme dans la légende."]],
 ex:[["Enrichis : « un oiseau »","un oiseau gigantesque aux ailes de feu."]],
 err:"Oublier l’accord : « des montagnes haut » → « hautes ».",sum:"Adjectif accordé + complément du nom = description riche."},
 [["Complément du nom :",["de pierre","gigantesque","très"]],["Accord correct :",["des forêts sombres","des forêts sombre","des forêt sombres"]],["« une source ___ »",["magique","magiques","magiquement"]]])]);
ADD("m2_en",0,[EN("Comparatives and superlatives","📏","grammar",{goal:"Compare people and things.",
 exp:[["Short adjectives","tall → taller → the tallest ; big → bigger → the biggest."],["Long adjectives","more interesting → the most interesting."],["Irregular","good → better → the best ; bad → worse → the worst."]],
 ex:[["Compare: Sami (1.50 m) / Rami (1.60 m)","Rami is taller than Sami."]],
 err:"Saying “more tall” or “the most big”.",sum:"-er/-est for short adjectives, more/most for long ones."},
 [["Ali is ___ than Omar.",["stronger","more strong","strongest"]],["She is the ___ student.",["best","goodest","better"]],["This book is ___ than that one.",["more interesting","interestinger","most interesting"]]],["m",[["good","better"],["bad","worse"],["big","bigger"],["happy","happier"]]])]);
ADD("m2_en",1,[EN("Should / shouldn’t: giving advice","🩺","grammar",{goal:"Give health advice with should and shouldn’t.",
 exp:[["Form","Subject + should + base verb: You should drink water."],["Negative","shouldn’t + verb: You shouldn’t eat too much sugar."],["Question","Should I see a doctor?"]],
 ex:[["I have a toothache.","You should see a dentist. You shouldn’t eat sweets."]],
 err:"Saying “You should to sleep”.",sum:"should + verb (no “to”)."},
 [["I’m tired. You ___ go to bed early.",["should","shouldn’t","should to"]],["You ___ skip breakfast.",["shouldn’t","should","shoulds"]],["Correct sentence:",["He should exercise.","He should exercises.","He should to exercise."]]])]);
ADD("m2_en",2,[EN("Past simple: regular verbs and questions","📜","grammar",{goal:"Talk about past events with regular verbs.",
 exp:[["Affirmative","verb + ed: paint → painted, play → played, study → studied."],["Negative","didn’t + base verb: She didn’t paint."],["Question","Did + subject + base verb? Did you visit the museum? — Yes, I did."]],
 ex:[["Make a question: “He visited the exhibition.”","Did he visit the exhibition?"]],
 err:"Saying “Did you visited…?”",sum:"After did / didn’t, use the base verb."},
 [["Past of “study”:",["studied","studyed","studed"]],["___ she draw this picture?",["Did","Does","Was"]],["Negative:",["They didn’t dance.","They didn’t danced.","They not danced."]]])]);
ADD("m2_en",3,[EN("Passive voice (simple past): “was invented by”","💡","grammar",{goal:"Talk about inventions using the passive voice.",
 exp:[["Form","was / were + past participle: The telephone was invented by Bell."],["Why?","We focus on the invention, not on the person."],["Plural","Many robots were made in Japan."]],
 ex:[["Active → passive: “Ibn al-Haytham studied light.”","Light was studied by Ibn al-Haytham."]],
 err:"Saying “was invent” without the past participle.",sum:"was/were + past participle (+ by …)."},
 [["The bulb ___ invented by Edison.",["was","were","is"]],["Computers ___ improved over the years.",["were","was","is"]],["Correct:",["Paper was invented in China.","Paper invented in China was.","Paper was invent in China."]]])]);
ADD("m2_en",4,[EN("Will / won’t: predictions about the future","🔮","grammar",{goal:"Make predictions about the planet’s future.",
 exp:[["Form","will + base verb: People will use clean energy."],["Negative","won’t (= will not): Forests won’t disappear if we protect them."],["If-clause (type 1)","If we recycle, we will save resources."]],
 ex:[["Complete: “If we plant trees, the air ___ (be) cleaner.”","If we plant trees, the air will be cleaner."]],
 err:"Saying “If we will recycle…”.",sum:"If + present, will + base verb."},
 [["In 2050, cars ___ electric.",["will be","will are","be will"]],["If it rains, we ___ stay home.",["will","would","are"]],["Negative of will:",["won’t","willn’t","don’t will"]]])]);
})();
