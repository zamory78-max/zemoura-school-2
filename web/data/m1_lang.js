/* زمورة سكول 2 — السنة الأولى متوسّط: الفرنسية والإنجليزية */
(function(){
var L=P0.L;
function W(t,ic,words,notes,extra,game){
  var cards=(notes||[]).concat(words.map(function(w){return [w[2],w[0],w[1]];}));
  var q=[];
  words.slice(0,4).forEach(function(w,i){var o=words.filter(function(x,j){return j!==i;}).slice(i%2,i%2+2).map(function(x){return x[1];});if(o.length===2)q.push(["ما معنى <b dir=\"ltr\">"+w[0]+"</b>؟ "+w[2],[w[1]].concat(o),w[0]]);});
  return L(t,ic,"",cards,q.concat(extra||[]),game||["m",words.slice(0,5).map(function(w){return [w[2]+" "+w[1],w[0]];})]);
}

/* ============ Français 1AM ============ */
var F=[];function fu(t,term,l){F.push({t:t,term:term,l:l});}
fu("Projet 1 : Le texte explicatif",1,[
 W("Expliquer un phénomène naturel","🌋",[["un volcan","بركان","🌋"],["un séisme","زلزال","🏚️"],["la pluie","المطر","🌧️"],["l’évaporation","التبخّر","♨️"],["un nuage","سحابة","☁️"],["la condensation","التكاثف","💧"]],
  [["📘","Le texte explicatif","Il répond à la question « Pourquoi ? » ou « Comment ? ». Plan : introduction (question), développement (explications), conclusion."],["💬","Exemple","Comment se forme la pluie ? Le soleil chauffe l’eau des mers : elle s’évapore. La vapeur monte, se refroidit et forme des nuages. Les gouttes deviennent lourdes et tombent : c’est la pluie."],["🔗","Les articulateurs","d’abord, ensuite, puis, enfin ; parce que, car, donc, c’est pourquoi."]],
  [["Le texte explicatif répond à la question …",["Comment ? / Pourquoi ?","Qui ?","Combien ?"]],["« car » exprime …",["la cause","la conséquence","le temps"]],["Le texte explicatif est écrit surtout au …",["présent","passé simple","futur"]]],
  ["o","Remets en ordre la formation de la pluie",["Le soleil chauffe l’eau","L’eau s’évapore","La vapeur forme des nuages","Les gouttes tombent"]]),
 W("La phrase : types et formes","❓",[["déclarative","خبريّة","."],["interrogative","استفهاميّة","❓"],["exclamative","تعجّبيّة","❗"],["impérative","أمريّة","👉"],["forme affirmative","صيغة الإثبات","✅"],["forme négative","صيغة النفي","🚫"]],
  [["📘","Règle","La phrase commence par une majuscule et se termine par un point. La forme négative : ne … pas, ne … jamais, ne … plus."],["🔁","Transformation","Le volcan est actif. → Le volcan n’est pas actif. → Est-ce que le volcan est actif ?"]],
  [["« Ne touche pas les fils ! » est une phrase …",["impérative négative","interrogative","déclarative affirmative"]],["Mets à la forme négative : Il pleut.",["Il ne pleut pas.","Il pleut pas ne.","Ne il pleut."]],["« Quelle tempête ! » est …",["exclamative","interrogative","impérative"]]]),
 W("Le présent de l’indicatif","⏱️",[["je finis","أنا أُنهي","🏁"],["nous formons","نحن نكوّن","🔨"],["il fait","هو يفعل","🛠️"],["ils vont","هم يذهبون","🚶"],["tu peux","تستطيع","💪"],["elles sont","هنّ يكنّ","👭"]],
  [["📘","Les groupes","1er groupe (-er) : -e, -es, -e, -ons, -ez, -ent. 2e groupe (-ir, -issons) : -is, -is, -it, -issons, -issez, -issent. 3e groupe : irréguliers (être, avoir, aller, faire, pouvoir…)."]],
  [["L’eau … (chauffer) au soleil.",["chauffe","chauffes","chauffent"]],["Nous … (réfléchir) au problème.",["réfléchissons","réfléchons","réfléchissez"]],["Les nuages … (faire) de l’ombre.",["font","fait","faisent"]]])
]);
fu("Projet 2 : Le texte prescriptif",2,[
 W("Donner des consignes","📋",[["d’abord","أوّلاً","1️⃣"],["ensuite","بعد ذلك","2️⃣"],["enfin","أخيراً","🏁"],["il faut","يجب","❗"],["éviter","تجنّب","🚫"],["respecter","احترم","🤝"]],
  [["📘","Le texte prescriptif","Il dit ce qu’il faut faire : recettes, règlements, modes d’emploi, conseils. Il utilise l’impératif ou l’infinitif, des étapes numérotées."],["🦠","Exemple","Pour éviter la grippe : lave-toi les mains souvent, couvre ta bouche quand tu tousses, mange des fruits, dors suffisamment."]],
  [["Le texte prescriptif utilise surtout …",["l’impératif ou l’infinitif","le passé simple","le conditionnel"]],["Une recette de cuisine est un texte …",["prescriptif","narratif","poétique"]]]),
 W("L’impératif et l’infinitif","👉",[["Lave-toi les mains.","اغسل يديك.","🧼"],["Mange des fruits.","كُل الفواكه.","🍎"],["Ne gaspille pas l’eau.","لا تبذّر الماء.","🚰"],["Éteindre la lumière.","إطفاء الضوء.","💡"],["Trier les déchets.","فرز النفايات.","♻️"],["Respectez le règlement.","احترموا النظام.","📋"]],
  [["📘","Règle","Impératif : 3 personnes sans sujet (range, rangeons, rangez). Verbes en -er : pas de « s » à la 2e personne du singulier."]],
  [["(fermer) … le robinet. — tu",["Ferme","Fermes","Fermer"]],["(choisir) … un bon livre. — vous",["Choisissez","Choisis","Choisir"]],["(être) … prudents ! — nous",["Soyons","Sommes","Êtes"]]]),
 W("Le futur simple","🔮",[["je ferai","سأفعل","🔮"],["tu seras","ستكون","⭐"],["il aura","سيكون لديه","🎁"],["nous irons","سنذهب","🚌"],["vous verrez","سترون","👀"],["ils pourront","سيستطيعون","💪"]],
  [["📘","Formation","Infinitif + ai, as, a, ons, ez, ont : je trierai, nous finirons. Irréguliers : être → je serai ; avoir → j’aurai ; aller → j’irai ; faire → je ferai ; voir → je verrai."]],
  [["Demain, nous … (planter) des arbres.",["planterons","plantons","plantions"]],["Tu … (être) en forme.",["seras","es","étais"]],["Ils … (aller) au musée.",["iront","vont","allaient"]]])
]);
fu("Projet 3 : Le conte",3,[
 W("Le schéma narratif","🏰",[["il était une fois","كان يا مكان","📖"],["un jour","ذات يوم","📅"],["soudain","فجأة","⚡"],["finalement","في النهاية","🏁"],["un héros","بطل","🦸"],["un obstacle","عقبة","🧱"]],
  [["📘","Les cinq étapes","Situation initiale → élément perturbateur → péripéties → élément de résolution → situation finale."],["🧙","Les personnages","Le héros, l’opposant (qui l’empêche), l’adjuvant (qui l’aide)."]],
  [["Le personnage qui aide le héros est …",["l’adjuvant","l’opposant","le narrateur"]],["« Soudain » introduit souvent …",["l’élément perturbateur","la situation finale","le titre"]]],
  ["o","Remets le schéma narratif en ordre",["Situation initiale","Élément perturbateur","Péripéties","Élément de résolution","Situation finale"]]),
 W("Imparfait et passé simple","⏳",[["il était","كان","⏳"],["il habitait","كان يسكن","🏡"],["il partit","انطلق","🏃"],["il rencontra","التقى","🤝"],["ils vécurent","عاشوا","❤️"],["elle prit","أخذت","✋"]],
  [["📘","Emploi","Imparfait : décor, description, habitudes (Il était une fois un roi qui vivait…). Passé simple : actions principales et soudaines (Un jour, le prince partit…)."],["📘","Passé simple (3e pers.)","-er : il chanta, ils chantèrent. -ir : il finit, ils finirent. Être : il fut. Avoir : il eut. Faire : il fit."]],
  [["Le château … (être) immense. — description",["était","fut","sera"]],["Soudain, le dragon … (apparaître).",["apparut","apparaissait","apparaîtra"]],["Ils … (vivre) heureux.",["vécurent","vivaient","vivront"]]])
]);
S({id:"m1_fr",grade:"m1",name:"اللغة الفرنسية",icon:"🇫🇷",color:"#8b5cf6",lang:"fr",desc:"Le texte explicatif, le texte prescriptif, le conte — types de phrases, présent, impératif, futur, imparfait et passé simple",units:F});

/* ============ English 1MS ============ */
var E=[];function eu(t,term,l){E.push({t:t,term:term,l:l});}
eu("Sequence 1: Me and my friends",1,[
 W("Greetings and introductions","👋",[["Hello / Hi","مرحباً","👋"],["Good morning","صباح الخير","🌅"],["Nice to meet you","تشرّفت بمعرفتك","🤝"],["Goodbye","وداعاً","🙋"],["How are you?","كيف حالك؟","😊"],["I’m fine, thanks","أنا بخير، شكراً","👍"]],
  [["💬","Dialogue","— Hello! I’m Anas. What’s your name?<br>— Hi, Anas! My name is Yasmine. Nice to meet you.<br>— Nice to meet you too. Where are you from?<br>— I’m from Algeria. I live in Oran."],["📘","Verb to be","I am, you are, he/she/it is, we are, they are."]],
  [["She … my friend.",["is","are","am"]],["We … students.",["are","is","am"]],["Where are you from? — …",["I’m from Algeria.","I’m twelve.","I’m fine."]]]),
 W("Numbers, age and nationality","🔢",[["twelve","اثنا عشر","1️⃣2️⃣"],["thirteen","ثلاثة عشر","1️⃣3️⃣"],["twenty","عشرون","2️⃣0️⃣"],["Algerian","جزائريّ","🇩🇿"],["British","بريطانيّ","🇬🇧"],["American","أمريكيّ","🇺🇸"]],
  [["💬","Asking about age","— How old are you?<br>— I’m twelve years old."],["🔠","The alphabet","Spelling names: A-N-A-S."]],
  [["How old are you? — …",["I’m twelve.","I’m Algerian.","I’m fine."]],["He is from the UK. He is …",["British","American","Algerian"]]])
]);
eu("Sequence 2: Me and my family",1,[
 W("My family","👨‍👩‍👧‍👦",[["father","الأب","👨"],["mother","الأمّ","👩"],["brother","الأخ","👦"],["sister","الأخت","👧"],["grandfather","الجدّ","👴"],["uncle","العمّ / الخال","🧔"]],
  [["💬","Talking about family","I have got two brothers and one sister. My father is a teacher."],["📘","Possessive adjectives","my, your, his, her, our, their: <b>his</b> sister, <b>her</b> brother."],["📘","Have got","I have got a cat. She has got a bike."]],
  [["Anas is my brother. … name is Anas.",["His","Her","Their"]],["She … got two cousins.",["has","have","is"]],["My father’s brother is my …",["uncle","cousin","grandfather"]]]),
 W("Describing people","🧑",[["tall","طويل","📏"],["short","قصير","🔽"],["kind","لطيف","💖"],["funny","مضحك","😂"],["curly hair","شعر مجعّد","🌀"],["brown eyes","عينان بنّيّتان","👁️"]],
  [["💬","Description","My sister is tall and kind. She has got long black hair and brown eyes."]],
  [["The opposite of “tall” is …",["short","kind","funny"]],["She has got … hair.",["curly","tall","funny"]]],
  ["m",[["📏","tall"],["🔽","short"],["💖","kind"],["😂","funny"]]])
]);
eu("Sequence 3: Me and my daily activities",2,[
 W("My daily routine","⏰",[["wake up","أستيقظ","⏰"],["have breakfast","أتناول الفطور","🥣"],["go to school","أذهب إلى المدرسة","🏫"],["do homework","أنجز الواجبات","📝"],["pray","أصلّي","🕌"],["go to bed","أذهب إلى النوم","🛏️"]],
  [["📘","Present simple","I wake up at 6:30. He wake<b>s</b> up at 7. She go<b>es</b> to school by bus."],["🕐","Telling the time","It’s seven o’clock. It’s half past eight. It’s a quarter to ten."]],
  [["She … (have) breakfast at seven.",["has","have","having"]],["What time is it? 8:30 — …",["It’s half past eight.","It’s eight o’clock.","It’s a quarter to eight."]],["He … to school by bus.",["goes","go","going"]]],
  ["o","Order Anas’s day",["wake up","have breakfast","go to school","do homework","go to bed"]]),
 W("Days and frequency","📅",[["Saturday","السبت","📅"],["Sunday","الأحد","📅"],["always","دائماً","💯"],["usually","عادةً","🔁"],["sometimes","أحياناً","🔀"],["never","أبداً","🚫"]],
  [["📘","Adverbs of frequency","I <b>always</b> do my homework. He <b>never</b> plays video games at night."]],
  [["The weekend in Algeria is …",["Friday and Saturday","Monday and Tuesday","Sunday only"]],["“never” = …",["أبداً","دائماً","أحياناً"]]])
]);
eu("Sequence 4: Me and my school",2,[
 W("School subjects and places","🏫",[["Maths","الرياضيات","📐"],["Physics","الفيزياء","⚡"],["History","التاريخ","📜"],["Computer science","الإعلام الآلي","💻"],["the library","المكتبة","📚"],["the playground","الساحة","⚽"]],
  [["💬","Talking about school","My favourite subject is Physics because it’s interesting. I don’t like History."],["📘","Like / don’t like","I like Maths. She doesn’t like History."]],
  [["She … like History.",["doesn’t","don’t","isn’t"]],["We read books in …",["the library","the playground","the canteen"]]])
]);
eu("Sequence 5: Me, my town and my environment",3,[
 W("Places in town","🏙️",[["the hospital","المستشفى","🏥"],["the post office","البريد","📮"],["the market","السوق","🛒"],["the mosque","المسجد","🕌"],["the park","الحديقة","🌳"],["the bakery","المخبزة","🥖"]],
  [["📘","There is / There are","There <b>is</b> a park near my house. There <b>are</b> two schools."],["📍","Prepositions","next to, opposite, between, behind, in front of."]],
  [["There … a big market in my town.",["is","are","am"]],["The bakery is … the bank and the school.",["between","next","on"]]]),
 W("Protecting the environment","♻️",[["recycle","يعيد التدوير","♻️"],["plant trees","يغرس الأشجار","🌳"],["save water","يقتصد الماء","🚰"],["pollution","التلوّث","🏭"],["rubbish","النفايات","🗑️"],["clean","نظيف","✨"]],
  [["📘","Should / shouldn’t","We <b>should</b> plant trees. We <b>shouldn’t</b> throw rubbish in the street."],["🛠️","Project","Make a poster: “Keep our school clean” with 5 pieces of advice."]],
  [["We … throw rubbish in the sea.",["shouldn’t","should","must to"]],["“recycle” means …",["يعيد التدوير","يرمي","يحرق"]]],
  ["s",["Good for the planet","Bad for the planet"],[["♻️ recycling",0],["🌳 planting trees",0],["🚲 cycling",0],["🔥 burning rubbish",1],["🚰 wasting water",1],["🏭 pollution",1]]])
]);
S({id:"m1_en",grade:"m1",name:"اللغة الإنجليزية",icon:"🇬🇧",color:"#14b8a6",lang:"en",desc:"Me and my friends, my family, my daily activities, my school, my town and my environment",units:E});
})();
