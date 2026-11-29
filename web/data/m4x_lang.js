/* Zemoura School 2 — 4AM (BEM) : enrichissement français / anglais */
(function(){
var P=P0,ADD=P.ADD;
function mk(lab){return function(t,ic,kind,o,q,g){var c=[["🎯",lab[0],o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️",lab[1]+" "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️",lab[2],o.err],["📝",lab[3],o.sum]);return P.L(t,ic,kind,c,q,g);};}
var FR=mk(["Objectif","Exemple","Erreur fréquente","À retenir"]),EN=mk(["Goal","Example","Common mistake","Remember"]);
ADD("m4_fr",0,[
 FR("Thèse, arguments et exemples","🧠","texte",{goal:"Construire un paragraphe argumentatif solide.",
  exp:[["La thèse","l’opinion défendue : « La lecture est indispensable aux jeunes. »"],["L’argument","la raison qui justifie : « Elle enrichit le vocabulaire. »"],["L’exemple","un fait concret qui illustre : « Un élève qui lit beaucoup écrit mieux ses rédactions. »"],["Le plan","introduction (thèse) → 2 ou 3 arguments avec exemples → conclusion."]],
  ex:[["Thèse : le sport est bénéfique. Donne un argument et un exemple.","Argument : il protège la santé. Exemple : la marche quotidienne réduit les risques cardiaques."]],
  err:"Confondre argument et exemple.",sum:"Thèse + arguments + exemples + conclusion."},
  [["« La pollution détruit la nature » peut être …",["une thèse","un connecteur","un titre de chapitre"]],["L’exemple sert à …",["illustrer l’argument","remplacer la thèse","conclure"]],["Le paragraphe argumentatif commence par …",["un argument","un exemple chiffré seulement","une question sans lien"]]]),
 FR("Exprimer la cause et la conséquence","🔗","grammaire",{goal:"Varier l’expression de la cause et de la conséquence.",
  exp:[["Cause","parce que, car, puisque, comme, en raison de, grâce à (positif), à cause de (négatif)."],["Conséquence","donc, c’est pourquoi, par conséquent, si bien que, de sorte que."],["Ponctuation","« Donc » et « par conséquent » se placent souvent après une virgule."]],
  ex:[["Relie : « Les forêts brûlent. Le climat se réchauffe. »","Le climat se réchauffe, si bien que les forêts brûlent plus souvent."]],
  err:"Utiliser « grâce à » pour une cause négative.",sum:"Cause = pourquoi ; conséquence = résultat."},
  [["Connecteur de cause :",["puisque","par conséquent","si bien que"]],["« ___ à la pluie, la récolte est bonne. »",["Grâce","À cause","Donc"]],["Connecteur de conséquence :",["par conséquent","car","comme"]]],["s",["cause","conséquence"],[["parce que",0],["donc",1],["car",0],["c’est pourquoi",1]]])]);
ADD("m4_fr",1,[FR("Le mode impératif et le subjonctif pour inciter","📢","grammaire",{goal:"Inciter à agir avec l’impératif, le subjonctif et les tournures d’obligation.",
 exp:[["Impératif","Protégeons l’eau ! Éteignez la lumière !"],["Subjonctif","Il faut que chacun agisse. Il est urgent que nous recyclions."],["Tournures","Il est nécessaire de…, Nous devons…"]],
 ex:[["Transforme : « Vous devez trier vos déchets. »","Triez vos déchets ! / Il faut que vous triiez vos déchets."]],
 err:"Écrire « il faut que nous recyclons » (indicatif).",sum:"« Il faut que » + subjonctif."},
 [["« Il faut que tu ___ (venir). »",["viennes","viens","viendras"]],["Impératif de « agir » (nous) :",["Agissons !","Agir !","Nous agissons !"]],["Tournure d’obligation :",["Il est nécessaire de","Il était une fois","Peut-être"]]])]);
ADD("m4_fr",2,[FR("Méthodologie de la production écrite au BEM","📝","méthode",{goal:"Réussir la situation d’intégration en français.",
 exp:[["Comprendre la consigne","Type de texte (argumentatif, lettre…), destinataire, nombre de lignes, éléments imposés."],["Planifier","Brouillon : thèse, 2–3 arguments, exemples, conclusion."],["Rédiger","Paragraphes, connecteurs logiques, phrases courtes et correctes."],["Relire","Accords, conjugaison, ponctuation, majuscules."]],
 ex:[["Consigne : écris une lettre au maire pour demander un espace vert.","Lieu et date, formule d’appel (Monsieur le Maire), exposé du problème, arguments, demande polie, formule de politesse, signature."]],
 err:"Ne pas respecter le type de texte demandé ou oublier les éléments imposés.",sum:"Consigne → brouillon → rédaction → relecture."},
 [["Dans une lettre ouverte on met …",["une formule d’appel et une signature","des dialogues de conte","une recette"]],["Avant de rédiger, on fait …",["un brouillon","rien","la conclusion"]],["Les connecteurs servent à …",["organiser les idées","décorer la feuille","remplacer les phrases"]]])]);
ADD("m4_en",0,[EN("Used to: past habits","🕰️","grammar",{goal:"Compare past and present lifestyles.",
 exp:[["Form","used to + base verb: People used to walk to school."],["Negative","didn’t use to: We didn’t use to have smartphones."],["Question","Did you use to play outside?"]],
 ex:[["Compare: grandparents / write letters — today / send messages","My grandparents used to write letters; today we send messages."]],
 err:"Saying “I use to” for the past.",sum:"used to = past habit that is no longer true."},
 [["My father ___ play football every day.",["used to","use to","uses to"]],["Did you ___ live in a village?",["use to","used to","using to"]],["Negative:",["We didn’t use to watch TV.","We didn’t used to watched TV.","We not used to watch TV."]]])]);
ADD("m4_en",1,[EN("Linking words in a paragraph","🔗","writing",{goal:"Write a coherent paragraph using sequencers and linkers.",
 exp:[["Sequencers","First, Then, Next, Finally."],["Addition","Moreover, In addition, also."],["Contrast","However, but, although."],["Result","So, therefore."]],
 ex:[["Join: “Science helps us. It can be dangerous.”","Science helps us; however, it can be dangerous."]],
 err:"Starting every sentence with “and”.",sum:"Use varied linkers to organise ideas."},
 [["Contrast linker:",["However","Moreover","First"]],["Result linker:",["Therefore","Although","Then"]],["To add an idea:",["In addition","But","Finally"]]])]);
ADD("m4_en",2,[EN("Conditional type 1 and 2","🚀","grammar",{goal:"Talk about real and imaginary situations.",
 exp:[["Type 1 (real)","If + present, will + verb: If we reduce waste, we will protect the planet."],["Type 2 (imaginary)","If + past simple, would + verb: If I were an astronaut, I would visit Mars."],["Note","With type 2 we often say “If I were…”."]],
 ex:[["Complete: “If I (have) a telescope, I (watch) the stars.” (imaginary)","If I had a telescope, I would watch the stars."]],
 err:"Using “would” in the if-clause.",sum:"Type 1: present + will ; type 2: past + would."},
 [["If it rains, we ___ stay inside.",["will","would","are"]],["If I ___ rich, I would build a school.",["were","am","will be"]],["Type 2 result clause uses …",["would + verb","will + verb","did + verb"]]])]);
ADD("m4_en",3,[EN("BEM writing: a guided paragraph","📝","method",{goal:"Write a well-organised paragraph for the BEM exam.",
 exp:[["Read the task","Topic, purpose (inform, advise, describe), number of lines, words to use."],["Plan","Topic sentence → 2–3 supporting ideas → concluding sentence."],["Write","Use the tenses and vocabulary of the sequence; use linkers."],["Check","Spelling, capital letters, punctuation, verb agreement."]],
 ex:[["Task: advise people how to prepare for an earthquake.","Topic sentence: Earthquakes are dangerous, but we can be ready. Ideas: prepare an emergency kit; fix heavy furniture; know a safe place. Conclusion: Being prepared saves lives."]],
 err:"Writing a list of sentences with no topic sentence or conclusion.",sum:"Topic sentence + ideas + linkers + conclusion."},
 [["A paragraph starts with …",["a topic sentence","the conclusion","a random example"]],["Last step:",["check your writing","add new topics","copy the task"]],["Linkers help to …",["organise ideas","make spelling mistakes","fill the page"]]])]);
})();
