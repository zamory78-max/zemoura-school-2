/* Zemoura School 2 — 3AM : enrichissement français / anglais */
(function(){
var P=P0,ADD=P.ADD;
function mk(lab){return function(t,ic,kind,o,q,g){var c=[["🎯",lab[0],o.goal]];o.exp.forEach(function(e){c.push([e[2]||"📘",e[0],e[1]]);});o.ex.forEach(function(e,i){c.push(["✏️",lab[1]+" "+(i+1),"<b>"+e[0]+"</b><br>"+e[1]]);});c.push(["⚠️",lab[2],o.err],["📝",lab[3],o.sum]);return P.L(t,ic,kind,c,q,g);};}
var FR=mk(["Objectif","Exemple","Erreur fréquente","À retenir"]),EN=mk(["Goal","Example","Common mistake","Remember"]);
ADD("m3_fr",0,[FR("Le passé composé et l’accord du participe","✍️","conjugaison",{goal:"Former le passé composé et accorder le participe passé.",
 exp:[["Formation","avoir ou être au présent + participe passé : il a écrit, elle est née."],["Avec être","le participe s’accorde avec le sujet : elles sont parties."],["Avec avoir","pas d’accord avec le sujet : elles ont travaillé."]],
 ex:[["Conjugue : « Elle (naître) en 1920 et (devenir) médecin. »","Elle est née en 1920 et elle est devenue médecin."]],
 err:"Écrire « elles ont travaillées ».",sum:"être → accord avec le sujet ; avoir → pas d’accord avec le sujet."},
 [["« Ils ___ arrivés hier. »",["sont","ont","est"]],["Accord correct :",["Elles sont allées","Elles sont allé","Elles ont allées"]],["Participe de « écrire » :",["écrit","écrivé","écrire"]]]),
 FR("Les indicateurs de temps dans la biographie","📅","texte",{goal:"Organiser une biographie avec des repères chronologiques.",
  exp:[["Dates","En 1931, le 1er novembre 1954…"],["Expressions","à l’âge de…, quelques années plus tard, dès son enfance, à la fin de sa vie."],["Ordre","naissance → enfance → études → œuvres → mort ou héritage."]],
  ex:[["Relie : « Il est né à Tlemcen. Il a étudié à Alger. »","Né à Tlemcen, il a, quelques années plus tard, étudié à Alger."]],
  err:"Mélanger l’ordre chronologique sans indicateurs.",sum:"Dates + indicateurs = biographie claire."},
  [["Indicateur de temps :",["quelques années plus tard","parce que","mais"]],["Ordre logique d’une biographie :",["naissance puis études","mort puis naissance","œuvres puis naissance"]],["« À l’âge de dix ans » exprime …",["le temps","le lieu","la cause"]]])]);
ADD("m3_fr",1,[FR("Le vocabulaire de la peur et les modalisateurs","👻","texte",{goal:"Créer une atmosphère fantastique et exprimer le doute.",
 exp:[["Peur","frissonner, trembler, glacé d’effroi, une ombre inquiétante."],["Modalisateurs du doute","peut-être, il me sembla que, comme si, sans doute, je crus voir."],["Hésitation","Le personnage hésite entre explication rationnelle et surnaturelle."]],
 ex:[["Transforme : « Une ombre bougea. »","Il me sembla qu’une ombre bougeait, comme si quelqu’un m’observait."]],
 err:"Tout expliquer clairement : le fantastique repose sur le doute.",sum:"Peur + doute = fantastique."},
 [["Modalisateur du doute :",["il me sembla que","donc","enfin"]],["Mot de la peur :",["frissonner","sourire","chanter"]],["Le fantastique repose sur …",["l’hésitation","la certitude","la recette"]]])]);
ADD("m3_fr",2,[FR("Les prépositions de lieu et l’ordre de la description","🧭","texte",{goal:"Décrire un lieu avec ordre et précision.",
 exp:[["Prépositions","devant, derrière, à gauche, à droite, au fond, au-dessus, au centre."],["Ordre","du général au particulier, de près à loin, ou de haut en bas."],["Sens","vue, ouïe, odorat pour rendre le lieu vivant."]],
 ex:[["Décris une place","Au centre de la place se dresse une fontaine ; à droite, des cafés animés ; au fond, la vieille mosquée."]],
 err:"Décrire au hasard sans organisateurs spatiaux.",sum:"Organisateurs spatiaux + sens = description vivante."},
 [["Organisateur spatial :",["au fond","ensuite","parce que"]],["Ordre de description possible :",["du général au particulier","au hasard","de la fin au début"]],["« l’odeur du pain » fait appel à …",["l’odorat","la vue","l’ouïe"]]])]);
ADD("m3_en",0,[EN("Present perfect: experiences","🌍","grammar",{goal:"Talk about experiences with have/has + past participle.",
 exp:[["Form","have/has + past participle: I have visited Algiers."],["Ever / never","Have you ever sent a letter? — No, I have never sent one."],["Already / yet","I have already finished. Have you finished yet?"]],
 ex:[["Make a question with “ever”: travel by plane","Have you ever travelled by plane?"]],
 err:"Saying “I have visit” instead of “I have visited”.",sum:"have/has + past participle for experiences."},
 [["She ___ visited Ghardaia.",["has","have","is"]],["Have you ___ eaten couscous with milk?",["ever","yet","already"]],["Past participle of “write”:",["written","wrote","writed"]]])]);
ADD("m3_en",1,[EN("Going to: plans and intentions","🧳","grammar",{goal:"Talk about holiday plans with be going to.",
 exp:[["Form","am/is/are + going to + verb: We are going to visit Djanet."],["Negative","I’m not going to stay at home."],["Question","Are you going to travel this summer?"]],
 ex:[["Plan: next summer / camp in the desert","Next summer, I am going to camp in the desert."]],
 err:"Forgetting the verb “to be”: “I going to travel”.",sum:"be + going to + verb."},
 [["They ___ going to swim.",["are","is","am"]],["Question:",["Is he going to come?","He is going come?","Going he to come?"]],["We ___ going to stay at a hotel.",["aren’t","isn’t","not"]]])]);
ADD("m3_en",2,[EN("Past continuous vs past simple","🎞️","grammar",{goal:"Tell a story about a remarkable person.",
 exp:[["Past continuous","was/were + -ing: background action — She was studying in Paris."],["Past simple","short action that interrupts: when the war started."],["When / while","While he was working, he discovered a new method."]],
 ex:[["Combine: “He was walking. He found a coin.”","He was walking when he found a coin."]],
 err:"Using past continuous for short actions: “He was finding”.",sum:"long action (was -ing) + short action (past simple)."},
 [["She ___ reading when the phone rang.",["was","were","did"]],["While they ___ playing, it started to rain.",["were","was","are"]],["Short action:",["arrived","was arriving","arriving"]]])]);
ADD("m3_en",3,[EN("Countable and uncountable: some, any, much, many","🍲","grammar",{goal:"Talk about ingredients and quantities.",
 exp:[["Countable","carrots, eggs → many, a few."],["Uncountable","flour, milk, oil → much, a little."],["some / any","some in affirmative, any in negative and questions."]],
 ex:[["Ask about sugar","How much sugar do we need? — A little."]],
 err:"Saying “How many milk?”.",sum:"many + countable, much + uncountable."},
 [["How ___ eggs?",["many","much","any"]],["We don’t have ___ flour.",["any","some","many"]],["Uncountable noun:",["rice","apple","onion"]]],["s",["countable","uncountable"],[["tomato",0],["water",1],["egg",0],["salt",1]]])]);
})();
