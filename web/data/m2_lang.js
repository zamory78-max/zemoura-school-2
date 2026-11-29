/* زمورة سكول 2 — السنة الثانية متوسّط: الفرنسية والإنجليزية */
(function(){
var L=P0.L;
function W(t,ic,words,notes,extra,game){
  var cards=(notes||[]).concat(words.map(function(w){return [w[2],w[0],w[1]];}));
  var q=[];
  words.slice(0,4).forEach(function(w,i){var o=words.filter(function(x,j){return j!==i;}).slice(i%2,i%2+2).map(function(x){return x[1];});if(o.length===2)q.push(["ما معنى <b dir=\"ltr\">"+w[0]+"</b>؟ "+w[2],[w[1]].concat(o),w[0]]);});
  return L(t,ic,"",cards,q.concat(extra||[]),game||["m",words.slice(0,5).map(function(w){return [w[2]+" "+w[1],w[0]];})]);
}

/* ============ Français 2AM ============ */
var F=[];function fu(t,term,l){F.push({t:t,term:term,l:l});}
fu("Projet 1 : Le conte merveilleux",1,[
 W("La situation initiale","🏰",[["il était une fois","كان يا مكان","📜"],["un roi","ملك","🤴"],["une princesse","أميرة","👸"],["un château","قصر","🏰"],["une forêt","غابة","🌲"],["autrefois","في قديم الزمان","⏳"]],
  [["📘","Le schéma narratif","Situation initiale → élément déclencheur → péripéties → dénouement → situation finale."],["✏️","L’imparfait (description)","Il était, ils vivaient, elle avait. Terminaisons : -ais, -ais, -ait, -ions, -iez, -aient."]],
  [["« Il était une fois » ouvre …",["la situation initiale","la situation finale","le dénouement"]],["Conjugue « vivre » à l’imparfait : ils …",["vivaient","vivent","vécurent"]]]),
 W("L’élément déclencheur et les péripéties","🐉",[["soudain","فجأة","⚡"],["un dragon","تنّين","🐉"],["une fée","جنّيّة طيّبة","🧚"],["une baguette magique","عصا سحريّة","🪄"],["un sorcier","ساحر","🧙"],["le héros","البطل","🦸"]],
  [["⚡","Le passé simple (actions)","Il marcha, elle prit, ils partirent. On l’utilise pour les actions de premier plan."],["🔗","Les indicateurs de temps","Soudain, un jour, tout à coup, alors, ensuite."]],
  [["« Soudain » introduit …",["l’élément déclencheur","la situation initiale","la morale"]],["Passé simple de « prendre » (il) …",["prit","prenait","prend"]]]),
 W("La situation finale","🎉",[["enfin","أخيراً","🏁"],["se marier","يتزوّج","💍"],["heureux","سعيد","😊"],["vaincre","ينتصر على","🏆"],["la récompense","المكافأة","🎁"],["pour toujours","إلى الأبد","♾️"]],
  [["🏁","Fin du conte","« Ils vécurent heureux et eurent beaucoup d’enfants » : la situation finale est stable."]],
  [["La situation finale est …",["stable et heureuse","pleine de dangers","au début du conte"]],["Antonyme de « heureux » …",["malheureux","joyeux","content"]]],
  ["o","Remets les étapes du conte dans l’ordre",["Situation initiale","Élément déclencheur","Péripéties","Dénouement","Situation finale"]])
]);
fu("Projet 2 : La fable",2,[
 W("Les personnages de la fable","🦊",[["le renard","الثعلب","🦊"],["le corbeau","الغراب","🐦‍⬛"],["la fourmi","النملة","🐜"],["la cigale","الزيز","🦗"],["le lion","الأسد","🦁"],["la tortue","السلحفاة","🐢"]],
  [["📚","La fable","Récit court, souvent en vers, où des animaux personnifiés illustrent une leçon : la morale."],["🎭","La personnification","Les animaux parlent et agissent comme des humains : le renard rusé, la fourmi travailleuse."]],
  [["Dans une fable, les animaux …",["parlent comme des humains","restent muets","sont toujours réels"]],["La fourmi symbolise souvent …",["le travail","la paresse","la ruse"]]]),
 W("La morale et le dialogue","💬",[["la morale","العبرة","💡"],["rusé","ماكر","😏"],["flatter","يتملّق","🗣️"],["paresseux","كسول","😴"],["travailleur","مجتهد","💪"],["la leçon","الدرس","📖"]],
  [["💬","Le dialogue","Guillemets « », tirets —, verbes de parole : dire, répondre, s’écrier, demander."],["💡","La morale","Elle peut être au début ou à la fin : « Rien ne sert de courir ; il faut partir à point. »"]],
  [["Le signe qui ouvre un dialogue …",["les guillemets «","le point final","la virgule"]],["« s’écrier » est un verbe …",["de parole","de mouvement","d’état"]]],
  ["m",[["😏 rusé","malin"],["😴 paresseux","fainéant"],["💪 travailleur","courageux"],["🗣️ flatter","complimenter"]]])
]);
fu("Projet 3 : La légende",3,[
 W("Personnes et faits extraordinaires","🦅",[["une légende","أسطورة","📜"],["un saint","وليّ صالح","🕌"],["un miracle","معجزة / خارق","✨"],["une source","نبع","⛲"],["un village","قرية","🏘️"],["un exploit","عمل بطوليّ","🏆"]],
  [["📜","La légende","Récit transmis oralement, qui mêle faits réels (lieu, personnage) et éléments merveilleux, pour expliquer l’origine d’un lieu ou d’une tradition."],["🇩🇿","Exemples algériens","Légendes de lieux (Hammam Debagh, la Kalaa), de saints et de héros populaires."]],
  [["Une légende mêle …",["réel et merveilleux","seulement des faits","seulement des animaux"]],["La légende est transmise surtout …",["oralement","par internet","par la télévision"]]]),
 W("Expliquer une origine","⛰️",[["l’origine","الأصل","🌱"],["se transformer","يتحوّل","🔄"],["un rocher","صخرة","🪨"],["les ancêtres","الأجداد","👴"],["raconter","يروي","🗣️"],["c’est pourquoi","لهذا السبب","➡️"]],
  [["🔗","Cause et conséquence","Parce que, car, puisque (cause) / donc, c’est pourquoi, alors (conséquence)."],["🧩","Les expansions du nom","Adjectif (un rocher immense), complément du nom (la source du village), relative (le saint qui guérissait)."]],
  [["« c’est pourquoi » exprime …",["la conséquence","la cause","le temps"]],["Dans « la source du village », « du village » est …",["un complément du nom","un verbe","un adverbe"]]])
]);
S({id:"m2_fr",grade:"m2",name:"اللغة الفرنسية",icon:"🇫🇷",color:"#8b5cf6",lang:"fr",desc:"Le conte merveilleux, la fable, la légende — imparfait et passé simple, schéma narratif, dialogue, cause et conséquence, expansions du nom",units:F});

/* ============ English 2AM ============ */
var E=[];function eu(t,term,l){E.push({t:t,term:term,l:l});}
eu("Sequence 1: Me, my abilities and my personality",1,[
 W("Abilities: can / can’t","🏊",[["swim","يسبح","🏊"],["draw","يرسم","🎨"],["sing","يغنّي","🎤"],["ride a bike","يركب درّاجة","🚲"],["cook","يطبخ","🍳"],["speak English","يتكلّم الإنجليزيّة","🗣️"]],
  [["📘","Can / can’t","I can swim. She can’t sing. Can you draw? — Yes, I can. / No, I can’t."]],
  [["She ___ ride a bike, she is too young.",["can’t","can","cans"]],["Can you cook? — Yes, I ___.",["can","do","am"]]]),
 W("My personality","😊",[["kind","لطيف","🤗"],["shy","خجول","🙈"],["brave","شجاع","🦁"],["funny","مضحك","😂"],["generous","كريم","🎁"],["lazy","كسول","😴"]],
  [["✏️","Describing people","He is kind and generous. She is never lazy. Adjectives don’t take -s: They are brave."]],
  [["Opposite of « hard-working » …",["lazy","brave","kind"]],["They are ___.",["funny","funnys","a funny"]]])
]);
eu("Sequence 2: Me and my health",1,[
 W("Health problems","🤒",[["a headache","صداع","🤕"],["a cold","زكام","🤧"],["a fever","حمّى","🤒"],["a toothache","ألم الأسنان","🦷"],["a stomachache","ألم البطن","😣"],["a cough","سعال","😷"]],
  [["💬","What’s the matter?","What’s wrong with you? — I have a headache. You should see a doctor. You shouldn’t eat too many sweets."]],
  [["I have a toothache. You ___ see a dentist.",["should","shouldn’t","can’t"]],["« fever » means …",["حمّى","سعال","صداع"]]]),
 W("Healthy habits","🥗",[["vegetables","خضر","🥦"],["fruit","فاكهة","🍎"],["exercise","يمارس الرياضة","🏃"],["sleep","ينام","😴"],["junk food","أكل غير صحّيّ","🍟"],["water","ماء","💧"]],
  [["📊","Quantifiers","How much water? (uncountable) / How many apples? (countable). A lot of, some, any, a few, a little."]],
  [["___ apples do you eat a day?",["How many","How much","How old"]],["You should eat ___ junk food.",["less","more","many"]]],
  ["s",["healthy","unhealthy"],[["vegetables",0],["fruit",0],["crisps",1],["fizzy drinks",1],["exercise",0],["staying up late",1]]])
]);
eu("Sequence 3: Me and the arts",2,[
 W("Arts and artists","🎭",[["a painter","رسّام","🖌️"],["a singer","مغنٍّ","🎤"],["a writer","كاتب","✍️"],["a museum","متحف","🏛️"],["a theatre","مسرح","🎭"],["a painting","لوحة","🖼️"]],
  [["⏳","Past simple (regular)","He painted, she visited, they played. Negative: didn’t + verb. Question: Did you visit…?"]],
  [["Mohamed Racim ___ beautiful miniatures.",["painted","paints","painting"]],["___ you visit the museum yesterday?",["Did","Do","Are"]]]),
 W("Past simple: irregular verbs","📜",[["went (go)","ذهب","🚶"],["wrote (write)","كتب","✍️"],["saw (see)","رأى","👀"],["made (make)","صنع","🛠️"],["was / were (be)","كان","⏪"],["became (become)","أصبح","⭐"]],
  [["📝","Biography","Use the past simple to tell the life of an artist: He was born in…, he studied…, he became…"]],
  [["Past of « write » …",["wrote","writed","written"]],["She ___ born in 1950.",["was","were","is"]]])
]);
eu("Sequence 4: Me and the world of science",2,[
 W("Inventions and inventors","💡",[["an inventor","مخترع","👨‍🔬"],["a telephone","هاتف","☎️"],["a light bulb","مصباح كهربائيّ","💡"],["a computer","حاسوب","💻"],["discover","يكتشف","🔍"],["invent","يخترع","⚙️"]],
  [["🔬","Ibn al-Haytham","He studied light and vision. Many scientists consider him the father of optics."]],
  [["A person who invents is an …",["inventor","invention","invent"]],["« discover » means …",["يكتشف","يخترع","ينسى"]]])
]);
eu("Sequence 5: Me and my environment",3,[
 W("Protecting nature","🌍",[["pollution","تلوّث","🏭"],["recycle","يعيد التدوير","♻️"],["plant trees","يغرس أشجاراً","🌳"],["waste","نفايات","🗑️"],["save water","يقتصد الماء","💧"],["the planet","الكوكب","🌍"]],
  [["⚠️","Must / mustn’t","We must recycle. We mustn’t throw rubbish in the street."]],
  [["We ___ throw plastic in the sea.",["mustn’t","must","should to"]],["« recycle » means …",["يعيد التدوير","يلوّث","يرمي"]]],
  ["s",["must","mustn’t"],[["plant trees",0],["save water",0],["waste food",1],["burn forests",1],["recycle paper",0],["pollute rivers",1]]])
]);
S({id:"m2_en",grade:"m2",name:"اللغة الإنجليزية",icon:"🇬🇧",color:"#14b8a6",lang:"en",desc:"Abilities and personality, health, the arts, science and inventions, the environment — can, should, quantifiers, past simple, must",units:E});
})();
