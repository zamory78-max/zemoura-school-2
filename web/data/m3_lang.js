/* زمورة سكول 2 — السنة الثالثة متوسّط: الفرنسية والإنجليزية */
(function(){
var L=P0.L;
function W(t,ic,words,notes,extra,game){
  var cards=(notes||[]).concat(words.map(function(w){return [w[2],w[0],w[1]];}));
  var q=[];
  words.slice(0,4).forEach(function(w,i){var o=words.filter(function(x,j){return j!==i;}).slice(i%2,i%2+2).map(function(x){return x[1];});if(o.length===2)q.push(["ما معنى <b dir=\"ltr\">"+w[0]+"</b>؟ "+w[2],[w[1]].concat(o),w[0]]);});
  return L(t,ic,"",cards,q.concat(extra||[]),game||["m",words.slice(0,5).map(function(w){return [w[2]+" "+w[1],w[0]];})]);
}

/* ============ Français 3AM ============ */
var F=[];function fu(t,term,l){F.push({t:t,term:term,l:l});}
fu("Projet 1 : Le récit de vie et la biographie",1,[
 W("Raconter une vie","📖",[["naître","يولد","👶"],["l’enfance","الطفولة","🧒"],["étudier","يدرس","📚"],["devenir","يصبح","⭐"],["mourir","يموت","🕯️"],["une œuvre","عمل / مؤلَّف","📕"]],
  [["📘","Biographie / autobiographie","Biographie : la vie d’une personne racontée par un autre (il). Autobiographie : l’auteur raconte sa propre vie (je)."],["⏳","Les temps du récit","Passé composé et imparfait, ou passé simple et imparfait. Indicateurs : en 1954, à l’âge de dix ans, plus tard."]],
  [["« Je suis né à Tlemcen » est extrait d’une …",["autobiographie","biographie","fable"]],["« plus tard » est un indicateur de …",["temps","lieu","cause"]]]),
 W("Le portrait","🧑",[["les yeux","العينان","👀"],["les cheveux","الشعر","💇"],["grand","طويل","📏"],["généreux","كريم","🎁"],["courageux","شجاع","🦁"],["le visage","الوجه","🙂"]],
  [["🖼️","Portrait physique et moral","Physique : taille, visage, vêtements. Moral : qualités et défauts. Outils : adjectifs qualificatifs, comparaisons (comme, tel), verbes d’état (être, paraître, sembler)."]],
  [["« Il semble fatigué » : « semble » est un verbe …",["d’état","d’action","de parole"]],["« courageux » décrit le portrait …",["moral","physique","du lieu"]]])
]);
fu("Projet 2 : Le récit fantastique",2,[
 W("L’atmosphère fantastique","👻",[["la nuit","الليل","🌙"],["une ombre","ظلّ","🌑"],["étrange","غريب","❓"],["la peur","الخوف","😱"],["un bruit","صوت / ضجّة","🔊"],["frissonner","يرتجف","🥶"]],
  [["👻","Le fantastique","Un événement étrange surgit dans un cadre réel ; le héros (et le lecteur) hésite entre explication rationnelle et surnaturelle."],["🔎","Les modalisateurs","Il me sembla, peut-être, sans doute, j’eus l’impression que… expriment le doute."]],
  [["Le récit fantastique se passe d’abord dans un cadre …",["réel","merveilleux","futuriste toujours"]],["« peut-être » exprime …",["le doute","la certitude","l’ordre"]]]),
 W("Les temps et la ponctuation expressive","❗",[["soudain","فجأة","⚡"],["hurler","يصرخ","😫"],["trembler","يرتعش","😰"],["disparaître","يختفي","🫥"],["une porte","باب","🚪"],["grincer","يصرّ (الباب)","🔉"]],
  [["⏳","Imparfait / passé simple","L’imparfait décrit le décor (la nuit était noire) ; le passé simple raconte les actions soudaines (la porte grinça)."],["❗","Ponctuation","Points d’exclamation et de suspension créent le suspense : « Qui est là…? »"]],
  [["« La porte grinça » : temps …",["passé simple","imparfait","présent"]],["Les points de suspension créent …",["le suspense","la joie","la fin du texte"]]])
]);
fu("Projet 3 : Le texte descriptif — décrire un lieu",3,[
 W("Décrire un lieu","🏞️",[["au loin","في البعيد","🔭"],["à gauche","على اليسار","⬅️"],["au premier plan","في المقدّمة","🖼️"],["une colline","تلّة","⛰️"],["une ruelle","زقاق","🛤️"],["la Casbah","القصبة","🏘️"]],
  [["🧭","L’organisation spatiale","On décrit d’un point de vue : du plus proche au plus loin, de haut en bas, avec des indicateurs de lieu."],["🎨","Les sens","Vue, ouïe, odorat, toucher, goût : « l’odeur du pain chaud flottait dans la ruelle »."]],
  [["« au loin » est un indicateur de …",["lieu","temps","cause"]],["« l’odeur du pain » fait appel à …",["l’odorat","la vue","l’ouïe"]]],
  ["o","Décris du plus proche au plus loin",["au premier plan","au milieu","à l’arrière-plan","au loin, l’horizon"]])
]);
S({id:"m3_fr",grade:"m3",name:"اللغة الفرنسية",icon:"🇫🇷",color:"#8b5cf6",lang:"fr",desc:"Biographie et autobiographie, portrait, récit fantastique, description d’un lieu — temps du récit, modalisateurs, organisation spatiale",units:F});

/* ============ English 3AM ============ */
var E=[];function eu(t,term,l){E.push({t:t,term:term,l:l});}
eu("Sequence 1: Communication",1,[
 W("Means of communication","📱",[["a smartphone","هاتف ذكيّ","📱"],["an e-mail","بريد إلكترونيّ","📧"],["a letter","رسالة","✉️"],["a text message","رسالة نصّيّة","💬"],["social media","مواقع التواصل","🌐"],["a video call","مكالمة فيديو","📹"]],
  [["⏳","Present perfect","I have sent an e-mail. She has just called. Have you ever used…? — with just, already, yet, ever, never."]],
  [["I have ___ finished my homework.",["just","yet","ago"]],["Have you ___ written a letter?",["ever","already ago","since"]]]),
 W("Polite requests and offers","🙏",[["could you…?","هل يمكنك…؟","🙋"],["would you like…?","هل تودّ…؟","☕"],["of course","بالطبع","👍"],["I’m sorry","أنا آسف","🙇"],["sure","أكيد","✅"],["no problem","لا مشكلة","👌"]],
  [["💬","Functions","Requesting: Could you help me, please? Offering: Would you like some tea? Accepting: Yes, please. Refusing: No, thank you."]],
  [["« Would you like some juice? » is …",["an offer","a refusal","an order"]],["Polite answer to a request …",["Of course","Go away","Never"]]])
]);
eu("Sequence 2: Travel and tourism",1,[
 W("Holidays and places","🏖️",[["a beach","شاطئ","🏖️"],["a desert","صحراء","🏜️"],["a ticket","تذكرة","🎫"],["a hotel","فندق","🏨"],["a passport","جواز سفر","🛂"],["a souvenir","تذكار","🎁"]],
  [["🗓️","Future: going to / will","I’m going to visit Tassili next summer (plan). It will be sunny (prediction)."]],
  [["We ___ visit Timgad next week. (plan)",["are going to","going","goes to"]],["Tassili n’Ajjer is in the …",["desert","sea","forest"]]]),
 W("Comparing places","⚖️",[["bigger than","أكبر من","🔼"],["the most beautiful","الأجمل","🌟"],["cheaper","أرخص","💲"],["more expensive","أغلى","💎"],["the best","الأفضل","🏆"],["as … as","مثل","🟰"]],
  [["📏","Comparatives & superlatives","Short adj.: big → bigger → the biggest. Long adj.: beautiful → more beautiful → the most beautiful. Irregular: good → better → the best."]],
  [["Algeria is ___ country in Africa.",["the biggest","bigger","the most big"]],["Comparative of « good » …",["better","gooder","more good"]]])
]);
eu("Sequence 3: Remarkable people and achievements",2,[
 W("Talking about the past","🏅",[["was born","وُلد","👶"],["won","فاز","🏆"],["became famous","اشتهر","⭐"],["while","بينما","⏳"],["an achievement","إنجاز","🎯"],["a champion","بطل","🥇"]],
  [["⏳","Past continuous","I was reading when the phone rang. While she was running, it started to rain."]],
  [["She ___ studying when I arrived.",["was","were","is"]],["They ___ playing football at 5 pm yesterday.",["were","was","are"]]])
]);
eu("Sequence 4: Food and cultures",3,[
 W("Traditional dishes","🍲",[["couscous","كسكسي","🍲"],["a recipe","وصفة","📝"],["ingredients","مكوّنات","🧂"],["boil","يغلي","♨️"],["mix","يخلط","🥣"],["serve","يقدّم","🍽️"]],
  [["📝","Imperative & sequencers","First, mix the flour and water. Then, add salt. Next, boil the vegetables. Finally, serve hot."]],
  [["The word that ends a recipe …",["Finally","First","Then first"]],["« boil » means …",["يغلي","يقطع","يبرّد"]]],
  ["o","Order the recipe steps",["First, wash the vegetables","Then, cut them","Next, boil them","Finally, serve the soup"]])
]);
S({id:"m3_en",grade:"m3",name:"اللغة الإنجليزية",icon:"🇬🇧",color:"#14b8a6",lang:"en",desc:"Communication, travel and tourism, remarkable people, food and cultures — present perfect, polite requests, future, comparatives, past continuous, imperative",units:E});
})();
