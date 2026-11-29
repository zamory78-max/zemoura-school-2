/* زمورة سكول 2 — السنة الرابعة متوسّط: الفرنسية والإنجليزية */
(function(){
var L=P0.L;
function W(t,ic,words,notes,extra,game){
  var cards=(notes||[]).concat(words.map(function(w){return [w[2],w[0],w[1]];}));
  var q=[];
  words.slice(0,4).forEach(function(w,i){var o=words.filter(function(x,j){return j!==i;}).slice(i%2,i%2+2).map(function(x){return x[1];});if(o.length===2)q.push(["ما معنى <b dir=\"ltr\">"+w[0]+"</b>؟ "+w[2],[w[1]].concat(o),w[0]]);});
  return L(t,ic,"",cards,q.concat(extra||[]),game||["m",words.slice(0,5).map(function(w){return [w[2]+" "+w[1],w[0]];})]);
}

/* ============ Français 4AM : le texte argumentatif ============ */
var F=[];function fu(t,term,l){F.push({t:t,term:term,l:l});}
fu("Projet 1 : Argumenter pour défendre une opinion",1,[
 W("La structure du texte argumentatif","🗣️",[["la thèse","الأطروحة / الرأي","💡"],["un argument","حجّة","🧱"],["un exemple","مثال","📌"],["la conclusion","الخاتمة","🏁"],["convaincre","يُقنع","🤝"],["l’opinion","الرأي","💭"]],
  [["🧱","Le plan","Introduction (thème + thèse) → développement (arguments + exemples) → conclusion (rappel de la thèse, ouverture)."],["💭","Exprimer son opinion","Je pense que, à mon avis, selon moi, je suis convaincu que…"]],
  [["L’idée défendue par l’auteur s’appelle …",["la thèse","l’exemple","le titre"]],["« À mon avis » sert à …",["exprimer une opinion","donner un exemple","conclure un récit"]]]),
 W("Les articulateurs logiques","🔗",[["d’abord","أوّلاً","1️⃣"],["ensuite","ثمّ","2️⃣"],["de plus","بالإضافة إلى ذلك","➕"],["en effet","في الواقع / بالفعل","✔️"],["enfin","أخيراً","🔚"],["donc","إذن","➡️"]],
  [["🔗","Rôle","Ils organisent les arguments : énumération (d’abord, ensuite, enfin), addition (de plus), explication (en effet), conséquence (donc, ainsi)."]],
  [["« de plus » exprime …",["l’addition","l’opposition","le but"]],["« donc » exprime …",["la conséquence","la cause","le temps"]]],
  ["o","Remets les articulateurs dans l’ordre",["D’abord","Ensuite","De plus","Enfin"]])
]);
fu("Projet 2 : Argumenter pour faire réagir",2,[
 W("La concession et l’opposition","⚖️",[["mais","لكن","↔️"],["cependant","غير أنّ","🔄"],["certes","صحيح أنّ","🤔"],["pourtant","ومع ذلك","↩️"],["au contraire","على العكس","🔃"],["bien que","رغم أنّ","🧩"]],
  [["⚖️","La concession","On reconnaît un argument adverse puis on le réfute : « Certes, le portable est utile, mais il nuit à la concentration. »"]],
  [["« Certes …, mais … » exprime …",["la concession","la cause","la comparaison"]],["Après « bien que », on emploie …",["le subjonctif","le passé simple","l’impératif"]]]),
 W("L’appel et le slogan","📣",[["protéger","يحمي","🛡️"],["agir","يتصرّف","🏃"],["ensemble","معاً","🤝"],["il faut","يجب","❗"],["l’avenir","المستقبل","🔭"],["sensibiliser","يُحسّس / يوعّي","📢"]],
  [["📣","L’appel","Il vise à faire agir : impératif (Protégeons la nature !), « il faut que + subjonctif », phrases exclamatives, slogan court et rythmé."]],
  [["« Protégeons la planète ! » est au mode …",["impératif","indicatif","conditionnel"]],["Un slogan doit être …",["court et frappant","long et détaillé","sans verbe ni sens"]]])
]);
fu("Projet 3 : Débattre",3,[
 W("Le débat et la lettre ouverte","✉️",[["un débat","مناظرة / نقاش","🎙️"],["le pour","المؤيّد","👍"],["le contre","المعارض","👎"],["une lettre ouverte","رسالة مفتوحة","✉️"],["un destinataire","المرسَل إليه","📬"],["réfuter","يفنّد","❌"]],
  [["🎙️","Le débat","Chacun présente ses arguments, écoute l’autre, réfute avec respect et propose une synthèse."],["✉️","La lettre ouverte","Lieu et date, formule d’appel, exposé du problème, arguments, demande, formule de politesse, signature."]],
  [["« Réfuter » un argument, c’est …",["le contester","l’accepter","le répéter"]],["La lettre ouverte se termine par …",["une formule de politesse et une signature","une recette","un poème"]]],
  ["s",["pour","contre"],[["Les écrans aident à apprendre",0],["Les écrans nuisent au sommeil",1],["Internet facilite la recherche",0],["Les réseaux sociaux isolent",1],["La tablette remplace des livres lourds",0],["Les jeux vidéo créent la dépendance",1]]])
]);
S({id:"m4_fr",grade:"m4",name:"اللغة الفرنسية",icon:"🇫🇷",color:"#8b5cf6",lang:"fr",desc:"Le texte argumentatif : thèse, arguments, exemples, articulateurs logiques, concession, appel et slogan, débat et lettre ouverte — préparation au BEM",units:F});

/* ============ English 4AM ============ */
var E=[];function eu(t,term,l){E.push({t:t,term:term,l:l});}
eu("Sequence 1: Me and my lifestyle",1,[
 W("Daily routines and habits","⏰",[["usually","عادةً","🔁"],["always","دائماً","♾️"],["never","أبداً","🚫"],["used to","اعتاد أن (في الماضي)","⏪"],["a healthy lifestyle","نمط حياة صحّيّ","🥗"],["screen time","وقت الشاشة","📱"]],
  [["⏪","Used to","When I was a child, I used to play in the street. Now I usually read. (past habit vs present habit)"]],
  [["When I was young, I ___ watch cartoons every day.",["used to","use to","am used"]],["« never » means …",["أبداً","دائماً","عادةً"]]])
]);
eu("Sequence 2: Me and the scientific world",1,[
 W("Science and the passive voice","🔬",[["invented","اختُرع","💡"],["discovered","اكتُشف","🔍"],["a scientist","عالِم","👩‍🔬"],["research","بحث","📚"],["a laboratory","مخبر","🧪"],["a vaccine","لقاح","💉"]],
  [["🔄","Passive voice","Active: Bell invented the telephone. Passive: The telephone was invented by Bell. (be + past participle)"]],
  [["The vaccine ___ discovered in 1885.",["was","were","is being"]],["Passive of « They make cars here »: Cars ___ here.",["are made","made","is made"]]])
]);
eu("Sequence 3: Me and the universe",2,[
 W("Space and planets","🪐",[["the Earth","الأرض","🌍"],["the Moon","القمر","🌙"],["a planet","كوكب","🪐"],["a star","نجم","⭐"],["an astronaut","رائد فضاء","👨‍🚀"],["the solar system","المجموعة الشمسيّة","☀️"]],
  [["🔮","Future and conditional type 1","People will live on Mars one day. If we protect the Earth, our children will live better."]],
  [["If it rains, we ___ stay at home.",["will","would","are"]],["The closest star to the Earth is …",["the Sun","the Moon","Mars"]]],
  ["o","Order the planets from the Sun",["Mercury","Venus","Earth","Mars","Jupiter"]])
]);
eu("Sequence 4: Me and the Earth",3,[
 W("Natural disasters and solutions","🌪️",[["an earthquake","زلزال","🏚️"],["a flood","فيضان","🌊"],["a drought","جفاف","🏜️"],["global warming","الاحتباس الحراريّ","🌡️"],["renewable energy","طاقة متجدّدة","☀️"],["reduce","يقلّل","⬇️"]],
  [["✉️","Writing for the BEM","An e-mail or an article: greeting / introduction, 2–3 ideas with linkers (first, moreover, however, finally), conclusion."]],
  [["We should ___ the use of plastic.",["reduce","increase","waste"]],["« drought » means …",["جفاف","فيضان","زلزال"]]])
]);
S({id:"m4_en",grade:"m4",name:"اللغة الإنجليزية",icon:"🇬🇧",color:"#14b8a6",lang:"en",desc:"Lifestyle, the scientific world, the universe, the Earth — used to, passive voice, future and conditional type 1, writing for the BEM",units:E});
})();
