/* ==========================================================================
   MaxX Edu — app.js (v5) — 16 academies, 14 mechanics, adaptive, gamif, parent, admin
   ========================================================================== */
const SUPABASE_URL='https://mlwfwemzksgrfnkrvjul.supabase.co';
const SUPABASE_ANON='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sd2Z3ZW16a3NncmZua3J2anVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNTI3MjgsImV4cCI6MjExMjgyODcyOH0.qVRgScI3avByCQvTMgIi0HPvVGmEMI-WtkXlbWEZveo';
const sb = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON) : null;

/* ================= AGES (10 ta) ================= */
const AGES=[
 {id:'0-1',label:'0–1 yosh',mode:'card',limit:0,ui:'kid',src:'WHO: 1 yoshgacha ekran tavsiya etilmaydi; Harvard: sensor va xavfsiz munosabat.'},
 {id:'1-2',label:'1–2 yosh',mode:'card',limit:0,ui:'kid',src:'WHO: 1 yoshli bolaga ekran tavsiya etilmaydi; AAP: ota-ona bilan real o‘yin.'},
 {id:'2-3',label:'2–3 yosh',mode:'card',limit:20,ui:'kid',src:'WHO 2019: 2 yoshda ekran ≤1 soat, kamroq bo‘lgani yaxshi; NAEYC: o‘yin orqali til.'},
 {id:'3-5',label:'3–5 yosh',mode:'play',limit:45,ui:'kid',src:'WHO 2019: 3–4 yoshda ekran ≤1 soat; NAEYC: maktabgacha savodxonlik.'},
 {id:'6-8',label:'6–8 yosh',mode:'play',limit:0,ui:'norm',src:'NAEYC & AAP: boshlang‘ich akademik va mantiq.'},
 {id:'9-12',label:'9–12 yosh',mode:'play',limit:0,ui:'norm',src:'Harvard: mustaqil bilim, tahlil, interleaved practice.'},
 {id:'13-17',label:'13–17 yosh',mode:'play',limit:0,ui:'norm',src:'UNICEF: media savodxonlik, tanqidiy fikrlash, hayotiy ko‘nikmalar.'},
 {id:'18-25',label:'18–25 yosh',mode:'play',limit:0,ui:'norm',src:'Kattalar ta’limi: kasbiy, moliyaviy, texnologik ko‘nikmalar.'},
 {id:'26-59',label:'26–59 yosh',mode:'play',limit:0,ui:'norm',src:'Lifelong learning: kasbiy rivojlanish, raqamli savodxonlik.'},
 {id:'60+',label:'60+ yosh',mode:'play',limit:0,ui:'sen',src:'Active aging: xotira, mantiq, raqamli ko‘nikmalar.'}
];
const ageById=id=>AGES.find(a=>a.id===id)||AGES[5];
function escapeHTML(value){return String(value??'').replace(/[&<>\"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[ch]));}

/* ================= ACHIEVEMENTS ================= */
const ACH={
 first_skill:'Birinchi ko‘nikma', c50:"50 ta to‘g‘ri javob", c200:"200 ta to‘g‘ri javob",
 streak7:'7 kunlik streak', streak30:'30 kunlik streak',
 boss_win:'Boss challenge yutildi', perfect:'100% natija',
 night_owl:'Kechki mashq', early_bird:'Ertalabki mashq',
 analyst:'Diagnostika oldin/keyin o‘sish +30%'
};

/* ================= SKILL LIBRARY (16 academies) ================= */
// Format: content = {1:[[q,a],...], 2:[...]} OR {gen:lvl=>[...]} OR {cards:[...]} OR {scenarios:[...]} OR {words:[...]} OR {chapters:[...]}

const ACADEMIES=[
/* 1. GEOGRAFIYA */
{id:'geo',name:'Geografiya',icon:'🌍',desc:'Davlatlar, poytaxtlar, xaritalar',skills:[
 {id:'geo.continents',name:"Qit'alar",desc:"Qit'alarni bilish",ages:['6-8','9-12'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Eng katta qit'a?","Osiyo"],["Nil qaysi qit'ada?","Afrika"],["Amazonka qaysi qit'ada?","Janubiy Amerika"],["Eng sovuq qit'a?","Antarktida"],["Eng kichik qit'a?","Avstraliya"]],
   2:[["Eng ko'p aholili qit'a?","Osiyo"],["Sahroi Kabir qaysi qit'ada?","Afrika"],["Everest qaysi qit'ada?","Osiyo"],["And tog'lari qaysi qit'ada?","Janubiy Amerika"],["Okeaniya eng katta davlati?","Avstraliya"]]
 }},
 {id:'geo.capitals',name:'Davlat poytaxtlari',desc:"Poytaxtlarni yodlash",ages:['9-12','13-17','18-25','26-59'],levels:3,prereq:['geo.continents'],mech:'mc',content:{
   1:[['Fransiya','Parij'],['Italiya','Rim'],['Ispaniya','Madrid'],['Germaniya','Berlin'],['Rossiya','Moskva']],
   2:[['Turkiya','Anqara'],['Xitoy','Pekin'],['Hindiston','Nyu-Dehli'],['Yaponiya','Tokio'],['Misr','Qohira']],
   3:[['Avstraliya','Kanberra'],['Kanada','Ottava'],['Braziliya','Braziliya'],['Shveytsariya','Bern'],["Qozog'iston",'Astana']]
 }},
{id:'geo.flags',name:'Bayroqlar',desc:"Bayroq va davlat",ages:['6-8','9-12'],levels:2,prereq:[],mech:'matching',content:{
   1:[['<img src="https://flagcdn.com/w160/fr.png" style="width:90px;border-radius:6px;vertical-align:middle">','Fransiya'],['<img src="https://flagcdn.com/w160/it.png" style="width:90px;border-radius:6px;vertical-align:middle">','Italiya'],['<img src="https://flagcdn.com/w160/es.png" style="width:90px;border-radius:6px;vertical-align:middle">','Ispaniya'],['<img src="https://flagcdn.com/w160/de.png" style="width:90px;border-radius:6px;vertical-align:middle">','Germaniya'],['<img src="https://flagcdn.com/w160/jp.png" style="width:90px;border-radius:6px;vertical-align:middle">','Yaponiya']],
   2:[['<img src="https://flagcdn.com/w160/tr.png" style="width:90px;border-radius:6px;vertical-align:middle">','Turkiya'],['<img src="https://flagcdn.com/w160/cn.png" style="width:90px;border-radius:6px;vertical-align:middle">','Xitoy'],['<img src="https://flagcdn.com/w160/in.png" style="width:90px;border-radius:6px;vertical-align:middle">','Hindiston'],['<img src="https://flagcdn.com/w160/eg.png" style="width:90px;border-radius:6px;vertical-align:middle">','Misr'],['<img src="https://flagcdn.com/w160/br.png" style="width:90px;border-radius:6px;vertical-align:middle">','Braziliya']]
 }},
]},
/* 2. MATEMATIKA */
{id:'math',name:'Matematika',icon:'➗',desc:'Hisob, karra, mantiq',skills:[
 {id:'math.count',name:'Sanash',desc:'Miqdorni aniqlash',ages:['2-3','3-5'],levels:2,prereq:[],mech:'mc',content:{
   gen:lvl=>{const out=[];const max=lvl===1?5:10;for(let i=0;i<6;i++){const n=1+Math.floor(Math.random()*max);out.push([`${'🍎'.repeat(n)} — nechta?`,String(n)]);}return out;}
 }},
 {id:'math.addsub',name:"Qo'shish/ayirish",desc:"Tez hisob",ages:['3-5','6-8','9-12'],levels:3,prereq:[],mech:'speed',content:{
   gen:lvl=>{const max=lvl===1?10:lvl===2?20:100;const out=[];for(let i=0;i<8;i++){const x=Math.floor(Math.random()*max),y=Math.floor(Math.random()*max);if(Math.random()<.5)out.push([`${x} + ${y}`,String(x+y)]);else{const [p,q]=x>y?[x,y]:[y,x];out.push([`${p} − ${q}`,String(p-q)]);}}return out;}
 }},
 {id:'math.tables',name:'Karra jadvali',desc:"Ko'paytirish",ages:['6-8','9-12'],levels:3,prereq:['math.addsub'],mech:'speed',content:{
   gen:lvl=>{const r={1:[2,5],2:[6,9],3:[10,15]}[lvl]||[10,15];const out=[];for(let i=0;i<8;i++){const x=r[0]+Math.floor(Math.random()*(r[1]-r[0]+1));const y=2+Math.floor(Math.random()*8);out.push([`${x} × ${y}`,String(x*y)]);}return out;}
 }},
 {id:'math.fractions',name:'Kasr va foiz',desc:"Kasr, foiz",ages:['9-12','13-17'],levels:2,prereq:['math.tables'],mech:'mc',content:{
   1:[["1/2 = ?%","50%"],["1/4 = ?%","25%"],["3/4 = ?%","75%"],["1/5 = ?%","20%"],["1/10 = ?%","10%"]],
   2:[["20% of 50","10"],["10% of 80","8"],["25% of 40","10"],["50% of 120","60"],["5% of 200","10"]]
 }},
 {id:'math.logic',name:'Mantiqiy masala',desc:"So'z masalalari",ages:['9-12','13-17'],levels:2,prereq:['math.addsub'],mech:'puzzle',content:{
   1:[["3 olma 6 pul. 5 olma?","10"],["Ikki son yig'indisi 10, biri 4. Ikkinchisi?","6"],["3 kishi 3 kun 3 ish. 9 kishi 3 kun?","9"],["5 mashina 5 daqiqada 5 detal. 100 mashina 100 detal?","5 daqiqa"],["Sinfda 20 o'quvchi, 40% qiz. Nechta o'g'il?","12"]],
   2:[["A B dan 2 barobar katta, A+B=30. A?","20"],["Bir sonning 1/3 i 12. Son?","36"],["3, 6, 12, 24, ?","48"],["Agar 5 ta mushuk 5 sichqonni 5 daqiqada tutsa, 100 sichqonni 100 mushuk qancha vaqtda tutadi?","5 daqiqa"],["1, 1, 2, 3, 5, 8, ?","13"]]
 }}
]},
/* 3. TILLAR */
{id:'lang',name:'Tillar',icon:'🗣️',desc:"Ingliz tili va boshqa tillar",skills:[
 {id:'eng.basic',name:"Birinchi so'zlar",desc:"Oddiy so'zlar",ages:['2-3','3-5','6-8'],levels:2,prereq:[],mech:'audio',content:{
   1:[['apple','olma'],['book','kitob'],['cat','mushuk'],['water','suv'],['sun','quyosh']],
   2:[['dog','it'],['house','uy'],['school','maktab'],['friend',"do'st"],['flower','gul']]
 }},
 {id:'eng.vocab',name:"Lug'at",desc:"So'z boyligi",ages:['6-8','9-12','13-17'],levels:3,prereq:['eng.basic'],mech:'mc',content:{
   1:[['olma','apple'],['kitob','book'],['suv','water'],['quyosh','sun'],['mushuk','cat']],
   2:[['maktab','school'],["do'st",'friend'],['shahar','city'],['yaxshi','good'],['uy','house']],
   3:[['taraqqiyot','development'],["mas'uliyat",'responsibility'],['bilim','knowledge'],['tajriba','experience'],['muvaffaqiyat','success']]
 }},
 {id:'eng.spelling',name:'Imlo',desc:"To'g'ri yozish",ages:['6-8','9-12'],levels:2,prereq:['eng.vocab'],mech:'typing',content:{
   1:[['olma','apple'],['kitob','book'],['suv','water'],['quyosh','sun'],['mushuk','cat']],
   2:[['maktab','school'],["do'st",'friend'],['shahar','city'],['uy','house'],['yaxshi','good']]
 }},
 {id:'eng.sentences',name:'Gaplar',desc:'Gap tuzish',ages:['9-12','13-17','18-25'],levels:2,prereq:['eng.vocab'],mech:'sequence',content:{
   1:[["I","like","apples"],["She","is","a","teacher"],["We","go","to","school"],["He","has","a","cat"]],
   2:[["I","want","to","learn","English"],["My","friend","lives","in","London"],["The","cat","is","on","the","table"],["We","are","happy","today"]]
 }},
 {id:'eng.build',name:"So'z yasash",desc:"Harflardan so'z",ages:['6-8','9-12'],levels:2,prereq:['eng.spelling'],mech:'build',content:{words:['apple','water','book','school','friend']}}
]},
/* 4. XOTIRA VA DIQQAT */
{id:'memory',name:'Xotira va Diqqat',icon:'🧠',desc:"Xotira, konsentratsiya",skills:[
 {id:'mem.cards',name:'Memory Cards',desc:'Kartalarni eslab qolish',ages:['2-3','3-5','6-8','60+'],levels:2,prereq:[],mech:'memory',content:{
   1:[['🍎','olma'],['📘','kitob'],['🐱','mushuk'],['💧','suv'],['☀️','quyosh'],['🏫','maktab']],
   2:[['🌍','dunyo'],['🚀','raketa'],['🎸','gitara'],['🐬','delfin'],['🍕','pitsa'],['⚽','futbol'],['🎨','san’at'],['🎵','musiqa']]
 }},
 {id:'mem.pairs',name:'Juftlashtirish',desc:'Mos elementlar',ages:['2-3','3-5','60+'],levels:2,prereq:[],mech:'matching',content:{
   1:[['🔴','qizil'],['🔵','ko‘k'],['🟢','yashil'],['🟡','sariq'],['🟣','binafsha']],
   2:[['🐶','it'],['🐱','mushuk'],['🐦','qush'],['🐟','baliq'],['🐰','quyon']]
 }},
 {id:'mem.seq',name:'Ketma-ketlik',desc:'Qonuniyatni topish',ages:['6-8','9-12','60+'],levels:2,prereq:['mem.pairs'],mech:'sequence',content:{
   1:[["2","4","6","8","10"],["1","3","5","7","9"],["5","10","15","20","25"],["3","6","9","12","15"]],
   2:[["1","4","9","16","25"],["2","6","12","20","30"],["1","2","4","8","16"],["100","90","80","70","60"]]
 }},
 {id:'mem.attention',name:'Diqqat',desc:"Tafsilotni topish",ages:['6-8','9-12','13-17'],levels:2,prereq:[],mech:'speed',content:{
   1:[["Qaysi biri boshqacha? 🔴🔴🔴🔵","🔵"],["Qaysi biri boshqacha? 🐶🐶🐱🐶","🐱"],["Qaysi biri boshqacha? ⭐⭐⭐⭐⭐⭐","📌"],["Qaysi biri boshqacha? 🍎🍎🍎🍎🍐","🍐"],["Qaysi biri boshqacha? 2 4 6 9 8","9"]],
   2:[["Qaysi son tushib qolgan: 2 4 _ 8 10","6"],["Qaysi tushib qolgan: A B C _ E","D"],["Qaysi tushib qolgan: 1 _ 3 4 5","2"],["Qaysi tushib qolgan: 10 20 _ 40","30"],["Qaysi tushib qolgan: 🍎 🍌 🍇 _ 🍉","🍊"]]
 }}
]},
/* 5. MANTIQ */
{id:'logic',name:'Mantiqiy fikrlash',icon:'🧩',desc:'Xulosa, strategiya',skills:[
 {id:'log.reason',name:'Mantiqiy xulosa',desc:'Sabab-oqibat',ages:['9-12','13-17','18-25'],levels:2,prereq:[],mech:'puzzle',content:{
   1:[["Barcha mushuklar hayvon. Barsik mushuk. Barsik?","Hayvon"],["Yomg'ir yog'sa yer ho'l. Yer ho'l. Yomg'ir?","Aniq emas"],["Agar 5 ta qalam 5000 so'm bo'lsa, 2 ta?","2000"],["Hamma odam o'ladi. Sokrat odam. Sokrat?","O'ladi"],["Do'st do'stga yolg'on gapirmaydi. Ali Valiga yolg'on gapirdi. Ular?","Do'st emas"]],
   2:[["A B dan katta, B C dan katta. Eng kichik?","C"],["Barcha qushlar uchadi. Pingvin qush. Pingvin?","Uchmaydi"],["Ayt: 'Bu gap yolg'on'. Bu gap?","Paradoks"],["Bugun dushanba. 100 kun keyin?","Chorshanba"],["Soat 3:00 da strelkalar orasidagi burchak?","90°"]]
 }},
 {id:'log.sudoku',name:'Mantiqiy jumboq',desc:'Sudoku uslubi',ages:['9-12','13-17','18-25','26-59'],levels:2,prereq:['log.reason'],mech:'puzzle',content:{
   1:[["1 2 _ 4. Bo'sh joy?","3"],["2 _ 4 6. Bo'sh joy?","3"],["_ 5 10 15. Bo'sh joy?","0"],["A B A B _. Keyingi?","A"],["1 1 2 3 5 _. Keyingi?","8"]],
   2:[["2 4 8 16 _","32"],["1 4 9 16 _","25"],["3 1 4 1 5 _","9"],["2 3 5 7 _","11"],["1 2 6 24 _","120"]]
 }}
]},
/* 6. MOLIYAVIY SAVODXONLIK */
{id:'fin',name:'Moliyaviy savodxonlik',icon:'💰',desc:'Budjet, jamg‘arma, kredit',skills:[
 {id:'fin.budget',name:'Shaxsiy budjet',desc:'Daromad-xarajat',ages:['13-17','18-25','26-59'],levels:2,prereq:[],mech:'simulation',content:{
   scenarios:[
     {t:"Oylik daromad 3 000 000 so'm. Xarajatlar 2 100 000 so'm.",d:"Jamg'armangiz qancha?",c:[{x:"900 000",ok:true,r:"To'g'ri: 3 000 000 − 2 100 000 = 900 000"},{x:"800 000",r:"Xato. Qayta hisoblang."},{x:"1 000 000",r:"Xato. Qayta hisoblang."}]},
     {t:"Kutilmagan xarajat (tish davolash) 500 000 so'm.",d:"Nima qilasiz?",c:[{x:"Jamg'armadan olaman",ok:true,r:"To'g'ri — zaxira jamg'arma shuning uchun kerak."},{x:"Kredit olaman",r:"Foiz to'laysiz. Zaxira bo'lsa oldin undan."},{x:"Qarzga olaman",r:"Do'st bilan munosabatga ta'sir qiladi."}]},
     {t:"Inflyatsiya 10% ga oshdi.",d:"Naqd pulingizga nima bo'ladi?",c:[{x:"Xarid qobiliyati tushadi",ok:true,r:"To'g'ri — pulning real qiymati kamayadi."},{x:"Qiymati oshadi",r:"Yo'q, aksincha."},{x:"Hech narsa o'zgarmaydi",r:"Xato."}]}
   ]
 }},
 {id:'fin.save',name:"Jamg'arma",desc:'Foiz, kredit',ages:['18-25','26-59'],levels:2,prereq:['fin.budget'],mech:'mc',content:{
   1:[["Zaxira jamg'arma necha oylik xarajat?","3–6 oylik"],["Murakkab foiz nima?","Foizga foiz"],["Oddiy foiz formulasi?","P×r×t"],["Kredit foizi past bo'lsa?","Kamroq to'laysiz"],["Inflyatsiya yuqori bo'lsa?","Naqd saqlash yomon"]],
   2:[["10% yillik foiz, 2 yil?","Murakkab: 21%"],["Aksiya xavfi?","Yuqori"],["Obligatsiya nima?","Qarz qog'ozi"],["Diversifikatsiya?","Turli aktivlarga taqsimlash"],["Likvidlik nima?","Tez naqdga aylanish"]]
 }}
]},
/* 7. HAYOTIY KO'NIKMALAR */
{id:'life',name:'Hayotiy ko‘nikmalar',icon:'🎯',desc:'Vaqt, qaror, maqsad',skills:[
 {id:'life.time',name:'Vaqtni boshqarish',desc:"Rejalashtirish",ages:['13-17','18-25','26-59'],levels:2,prereq:[],mech:'simulation',content:{
   scenarios:[
     {t:"Ertaga 2 ta imtihon, 3 ta vazifa, bir do'st uchrashuvga chaqiryapti.",d:"Nima qilasiz?",c:[{x:"Muhimni oldin, do'stni kechga",ok:true,r:"To'g'ri — ustuvorlik muhim."},{x:"Hammasini qilaman",r:"Vaqt yetmaydi, stress."},{x:"Do'stga boraman",r:"Ishlar qoladi."}]},
     {t:"Katta loyiha 30 kun qoldi.",d:"Yondashuv?",c:[{x:"Bosqichlarga bo'lib, har kuni oz-oz",ok:true,r:"To'g'ri — chunking."},{x:"Oxirgi 3 kunda qilaman",r:"Stress + sifat past."},{x:"Bugun hammasini qilaman",r:"Charchash."}]}
   ]
 }},
 {id:'life.goal',name:'Maqsad qo‘yish',desc:'SMART, odatlar',ages:['13-17','18-25','26-59','60+'],levels:2,prereq:['life.time'],mech:'mc',content:{
   1:[["SMART: S nimani anglatadi?","Aniq (Specific)"],["Odat shakllanish o'rtacha?","21–66 kun"],["Katta maqsadni bo'lish?","Kichik bosqichlar"],["Motivatsiya pasayganda?","Intizom"],["Kunlik 1% yaxshilanish — yil oxirida?","~37x"]],
   2:[["Pomodoro necha daqiqa?","25"],["Ustuvorlik matritsasi — muhim/muhim emas — qaysi asos?","Eisenhower"],["Deep work nima?","Diqqatni jamlash"],["Odatni saqlash uchun?","Trigger + takror"],["Feedback nima uchun?","Tuzatish"]]
 }}
]},
/* 8. MULOQOT */
{id:'comm',name:'Muloqot',icon:'💬',desc:'Nutq, tinglash, muzokara',skills:[
 {id:'comm.listen',name:'Faol tinglash',desc:'Tinglash mahorati',ages:['9-12','13-17','18-25','26-59'],levels:2,prereq:[],mech:'simulation',content:{
   scenarios:[
     {t:"Do'stingiz muammosini aytmoqda.",d:"Eng yaxshi javob?",c:[{x:"Tushundim, davom et",ok:true,r:"To'g'ri — faol tinglash."},{x:"Bu hech narsa emas",r:"Uning hissini rad etasiz."},{x:"Menda ham shunday bo'lgan",r:"Diqqatni o'zingizga burasiz."}]},
     {t:"Yig'ilishda sizga savol berishdi, tushunmadingiz.",d:"Nima qilasiz?",c:[{x:"Aniqlashtiraman: 'to'g'ri tushundimmi?'",ok:true,r:"To'g'ri — clarifikatsiya."},{x:"Ha deb qo'ya qolaman",r:"Xato ish."},{x:"Jim turaman",r:"Vaziyat yomonlashadi."}]}
   ]
 }},
 {id:'comm.speak',name:"Nutq",desc:'Fikrni ifodalash',ages:['9-12','13-17','18-25','26-59'],levels:2,prereq:['comm.listen'],mech:'mc',content:{
   1:[["Nutqni boshlash?","Salomlashish va mavzu"],["Xulosa qayerda?","Oxirida"],["Ko'z aloqasi?","Muhim"],["Tana tili?","Ishonchli"],["Templar?","Sekin va aniq"]],
   2:[["Argument tuzilishi?","Da'vo + dalil + xulosa"],["Savol berish?","Ochiq savol"],["Muzokarada g'alaba?","Win-win"],["Fikrni rad etish?","Hurmat bilan"],["Qisqa gap?","Aniqroq"]]
 }}
]},
/* 9. TABIIY FANLAR */
{id:'nature',name:'Tabiiy fanlar',icon:'🔬',desc:'Fizika, kimyo, biologiya',skills:[
 {id:'nat.body',name:'Inson tanasi',desc:'Anatomiya',ages:['6-8','9-12','13-17'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Yurak vazifasi?","Qon haydash"],["O'pka vazifasi?","Nafas olish"],["Miya vazifasi?","Fikrlash, boshqarish"],["Skelet vazifasi?","Qo'llab-quvvatlash"],["Oshqozon vazifasi?","Ovqat hazm qilish"]],
   2:[["Qon tarkibida kislorod tashuvchi?","Gemoglobin"],["Eng katta organ?","Teri"],["Nerv tizimi boshqaruvchisi?","Miya"],["Kichik qon tomirlar?","Kapillyar"],["Eng katta suyak?","Son suyagi"]]
 }},
 {id:'nat.space',name:'Koinot',desc:"Quyosh tizimi",ages:['6-8','9-12','13-17'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Quyosh tizimida nechta sayyora?","8"],["Eng katta sayyora?","Yupiter"],["Eng kichik?","Merkuriy"],["Qizil sayyora?","Mars"],["Uzukli sayyora?","Saturn"]],
   2:[["Yulduzlar orasida eng yaqin?","Quyosh"],["Yorug'lik tezligi?","300 000 km/s"],["Oy Yerga nisbatan?","Tabiiy yo'ldosh"],["Yer necha marta aylanadi Quyosh atrofida?","1 yilda"],["Kometa dumi qayerga?","Quyoshdan uzoqqa"]]
 }},
 {id:'nat.eco',name:'Ekologiya',desc:"Tabiat, resurslar",ages:['9-12','13-17','18-25','26-59'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Fotosintez qaysi organoidda?","Xloroplast"],["Kislorod manbai?","O'simliklar"],["Suv aylanishi?","Bug'lanish-yomg'ir"],["CO2 asosiy manbai?","Yoqilg'i"],["Qayta tiklanadigan energiya?","Quyosh"]],
   2:[["Ozon qatlamini buzadi?","CFC"],["Global isish sabab?","Issiqxona gazlari"],["Bioxilma-xillik nima?","Turlar xilma-xilligi"],["Eng katta ekotizim?","Okean"],["Kompost nima?","Organik o'g'it"]]
 }}
]},
/* 10. TARIX VA MADANIYAT */
{id:'hist',name:'Tarix va madaniyat',icon:'📜',desc:'Sanalar, shaxslar, voqealar',skills:[
 {id:'hist.world',name:'Jahon tarixi',desc:'Asosiy voqealar',ages:['9-12','13-17','18-25','26-59'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Ikkinchi jahon urushi yillari?","1939–1945"],["Birinchi jahon urushi?","1914–1918"],["Amerika mustaqilligi?","1776"],["Fransuz inqilobi?","1789"],["Buyuk ipak yo'li?","Xitoy-Yevropa"]],
   2:[["Rim imperiyasi qulaganda?","476"],["Kolumb Amerikaga?","1492"],["Inson kosmosda?","1961 (Gagarin)"],["Internet nima?","1969 ARPANET"],["Berlin devori qulashi?","1989"]]
 }},
 {id:'hist.uz',name:"O'zbekiston tarixi",desc:"Vatan tarixi",ages:['9-12','13-17','18-25','26-59','60+'],levels:2,prereq:['hist.world'],mech:'mc',content:{
   1:[["Amir Temur davlati poytaxti?","Samarqand"],["Al-Xorazmiy?","Matematik"],["Ibn Sino?","Tabib"],["Buyuk ipak yo'li?","Savdo yo'li"],["O'zbekiston mustaqillik?","1991"]],
   2:[["Mirzo Ulug'bek?","Astronom"],["Bobur?","Hindiston imperiyasi asoschisi"],["Registon qayerda?","Samarqand"],["Buxoro tarixi?","2500+ yil"],["O'zbekiston poytaxti?","Toshkent"]]
 }}
]},
/* 11. TEXNOLOGIYA VA DASTURLASH */
{id:'tech',name:'Texnologiya va dasturlash',icon:'💻',desc:'Kod, algoritm, AI',skills:[
 {id:'tech.think',name:'Algoritmik fikrlash',desc:'Mantiq, ketma-ketlik',ages:['9-12','13-17','18-25','26-59'],levels:2,prereq:[],mech:'sequence',content:{
   1:[["Kirish","Tekshirish","Chiqish","Xulosa"],["Boshla","Son kirit","Qo'sh","Natija chiqar"],["Boshla","Shart","Ha bo'lsa A","Yo'q bo'lsa B"],["Boshla","Hisobla","Saqlash","Tugat"],["A","B","C","D"]],
   2:[["Start","O'qi","Tekshir","Tuzat","Saqlash"],["Start","Son","Kvadrat","Natija"],["A","B","C","D","E"],["Kirish","Qayta ishlash","Chiqish","Yakuniy"],["Boshlash","1-qadam","2-qadam","Tugatish"]]
 }},
 {id:'tech.code',name:"Kod asoslari",desc:'JavaScript asoslari',ages:['13-17','18-25','26-59'],levels:2,prereq:['tech.think'],mech:'mc',content:{
   1:[["console.log('Salom') nima qiladi?","Chop etadi"],["O'zgaruvchi e'lon qilish?","let/const"],["if nima?","Shart"],["for nima?","Takrorlash"],["funksiya nima?","Qayta ishlatiladigan kod bloki"]],
   2:[["Massiv nima?","Elementlar ro'yxati"],["Obyekt nima?","Kalit-qiymat"],["null va undefined farqi?","Turli ma'no"],["return nima qiladi?","Natijani qaytaradi"],["== vs ===?","=== type-safe"]]
 }}
]},
/* 12. BIZNES VA TADBIRKORLIK */
{id:'biz',name:'Biznes va tadbirkorlik',icon:'🚀',desc:'Strategiya, mijoz, marketing',skills:[
 {id:'biz.start',name:"Biznes boshlash",desc:'MVP, bozor',ages:['18-25','26-59'],levels:2,prereq:[],mech:'simulation',content:{
   scenarios:[
     {t:"Siz yangi mahsulot g'oyasini o'ylab topdingiz.",d:"Birinchi qadam?",c:[{x:"Bozor tekshiruvi, mijoz bilan suhbat",ok:true,r:"To'g'ri — talabni bilish."},{x:"Darhol yaratishga kirishish",r:"Talab bo'lmasligi mumkin."},{x:"Do'stlarga ko'rsatish",r:"Noto'g'ri fikr-mulohaza."}]},
     {t:"Birinchi 10 mijoz topildi, mahsulot yaxshi.",d:"Keyingi?",c:[{x:"Fikr-mulohaza → yaxshilash → kengaytirish",ok:true,r:"To'g'ri — iteratsiya."},{x:"Katta marketingga pul sarflash",r:"Hali tayyor emas."},{x:"Tekshiruvsiz kengaytirish",r:"Xato."}]}
   ]
 }},
 {id:'biz.mkt',name:'Marketing',desc:'Mijoz, kanal',ages:['18-25','26-59'],levels:2,prereq:['biz.start'],mech:'mc',content:{
   1:[["4P nima?","Product, Price, Place, Promotion"],["Target auditoriya?","Kim uchun"],["USP?","Noyob taklif"],["CTR?","Bosish foizi"],["ROI?","Investitsiya qaytimi"]],
   2:[["A/B test?","Ikki variantni solishtirish"],["Funnel?","Sotuv bosqichlari"],["Lead?","Qiziqqan mijoz"],["Retention?","Qaytish darajasi"],["Churn?","Mijoz ketishi"]]
 }}
]},
/* 13. IJODKORLIK */
{id:'cre',name:'Ijodkorlik',icon:'🎨',desc:'Tasavvur, g‘oya, san’at',skills:[
 {id:'cre.ideas',name:"G'oya generatsiyasi",desc:"Brainstorming",ages:['6-8','9-12','13-17','18-25'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Brainstorming qoidasi?","Tanqidsiz g'oyalar"],["SCAMPER nima?","G'oya metodi"],["Muammoni qayta ifodalash?","Yangi yechim"],["Analogiya?","O'xshashlikdan foydalanish"],["Vizualizatsiya?","Tasavvurda ko'rish"]],
   2:[["Mind map?","Fikrlar xaritasi"],["Teskari tafakkur?","Orqadan boshlash"],["Yon fikrlash?","Boshqa yo'l"],["Cheklovlar?","Ijodni kuchaytiradi"],["Prototip?","Tez sinov"]]
 }}
]},
/* 14. RAQAMLI SAVODXONLIK */
{id:'dig',name:'Raqamli savodxonlik',icon:'📱',desc:'Xavfsizlik, media, texnologiya',skills:[
 {id:'dig.safe',name:'Raqamli xavfsizlik',desc:'Xavfsiz internet',ages:['9-12','13-17','18-25','26-59','60+'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Notanish havola?","Bosmaslik"],["Ikki bosqichli himoya?","2FA"],["Bir xil parol hamma joyda?","Xavfli"],["Bank SMS kodi?","Hech kimga bermaslik"],["Faqat HTTPS sayt?","Xavfsizroq"]],
   2:[["Fishing xabar?","Soxta"],["VPN nima?","Shifrlangan tunnel"],["Public Wi-Fi?","Xavfli"],["Parol menejeri?","Xavfsiz"],["Yangilanish?","Muhim"]]
 }},
 {id:'dig.media',name:'Media savodxonlik',desc:'Fake news, fakt',ages:['13-17','18-25','26-59','60+'],levels:2,prereq:['dig.safe'],mech:'simulation',content:{
   scenarios:[
     {t:"Sarlavha: 'Shoshiling! Faqat bugun 90% chegirma!'",d:"Bu nima belgisi?",c:[{x:"Shubhali reklama",ok:true,r:"To'g'ri — shoshiltirish belgisi."},{x:"Ishonchli taklif",r:"Ehtiyot bo'ling."},{x:"Yangilik",r:"Yangilik emas, reklama."}]},
     {t:"Manba ko'rsatilmagan da'vo ko'rdingiz.",d:"Nima qilasiz?",c:[{x:"Boshqa ishonchli manbalardan tekshiraman",ok:true,r:"To'g'ri — fakt tekshirish."},{x:"Do'stlarga yuboraman",r:"Yolg'on tarqalishi mumkin."},{x:"Ishonaman",r:"Xato."}]}
   ]
 }}
]},
/* 15. SHAXSIY RIVOJLANISH */
{id:'self',name:'Shaxsiy rivojlanish',icon:'🌱',desc:'Odat, fikrlash, hissiyot',skills:[
 {id:'self.habit',name:'Odatlar',desc:"Kichik odatlar",ages:['13-17','18-25','26-59'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Odat necha kun?","21–66"],["Trigger nima?","Ishga tushiruvchi"],["Mukofot?","Odatni mustahkamlaydi"],["Muhit?","Odatga ta'sir qiladi"],["Kichik odat?","Oson boshlash"]],
   2:[["Odatni buzish?","Bir kun o'tkazib yuborish emas, ikkitasi"],["Streak?","Motivatsiya"],["Journaling?","Refleksiya"],["Meditatsiya?","Diqqat"],["Uyqu?","Miya tiklanishi"]]
 }},
 {id:'self.emotion',name:'Hissiyotlarni boshqarish',desc:'Stress, xotirjamlik',ages:['13-17','18-25','26-59','60+'],levels:2,prereq:['self.habit'],mech:'simulation',content:{
   scenarios:[
     {t:"Sizni xafa qilishdi.",d:"Eng sog'lom javob?",c:[{x:"Nafas olib, keyin javob beraman",ok:true,r:"To'g'ri — hissiy regulyatsiya."},{x:"Darhol javob qaytaraman",r:"Keyin pushaymon."},{x:"Jim qolaman",r:"Ichda qoladi."}]},
     {t:"Ishda stress yuqori.",d:"Nima qilasiz?",c:[{x:"Tanaffus, harakat, nafas mashqi",ok:true,r:"To'g'ri — tiklanish."},{x:"Yana ko'proq ishlayman",r:"Kuchayadi."},{x:"Muammoni inkor etaman",r:"Yomonlashadi."}]}
   ]
 }}
]},
/* 16. ILK RIVOJLANISH (0-5) */
{id:'early',name:'Ilk rivojlanish',icon:'🧸',desc:'0–5 yosh ota-ona bilan',skills:[
 {id:'early.sensory',name:'Sensor (0–2)',desc:"Sensor tajriba",ages:['0-1','1-2'],levels:1,prereq:[],mech:'card',content:{cards:[
   {t:'Rangli predmetni kuzatish',d:"Yorqin yumshoq o'yinchoqni boladan 20–30 sm uzoqda sekin harakatlantiring.",s:'Harvard: vizual kuzatish'},
   {t:'Tovush manbasini topish',d:"Yumshoq jiringlaydigan o'yinchoqni chap/o'ngdan chiqaring.",s:'AAP: eshitish diqqati'},
   {t:'Yashiringan predmet',d:"Yengil mato ostiga o'yinchoq yashirib, birgalikda oching.",s:'Harvard: obyekt doimiyligi'},
   {t:'Navbatma-navbat tovush',d:"Bola 'aaa' desa, takrorlang va navbatni almashtiring.",s:'NAEYC: o‘zaro munosabat'},
   {t:'Tanish qo‘shiq/ritm',d:"Qisqa qo'shiq aytib, tizzada ritm bering.",s:'WHO: real muloqot'}
 ]}},
 {id:'early.toddler',name:'Rang, shakl (2–3)',desc:"Tanish, farqlash",ages:['1-2','2-3'],levels:2,prereq:[],mech:'mc',content:{
   1:[["Mushuk qanday ovoz?","miyov"],["It qanday ovoz?","vov-vov"],["Qaysi biri katta?","🐘"],["Qaysi biri kichik?","🐜"],["Qizil rang qaysi?","🔴"]],
   2:[["Doira?","⚪"],["Uchburchak?","🔺"],["Suvda yashaydi?","🐟"],["Uchadi?","🐦"],["Chizamiz?","✏️"]]
 }},
 {id:'early.preschool',name:'Harf, son (3–5)',desc:"Savodxonlikka tayyorgarlik",ages:['2-3','3-5'],levels:2,prereq:['early.toddler'],mech:'mc',content:{
   1:[["A bilan boshlanadi?","Olma"],["B bilan?","Baliq"],["Nechta? 🍎🍎🍎","3"],["Nechta? ⭐⭐⭐⭐⭐","5"],["Qaysi biri boshqacha? 🔴🔴🔵","🔵"]],
   2:[["D?","Daraxt"],["S?","Suv"],["2 + 3","5"],["4 − 1","3"],["Qaysi biri boshqacha? 🐶🐶🐱","🐱"]]
 }}
]}
];

/* ================= STATE & STORAGE ================= */
const Store={
 key:'maxx_edu_v5',
 load(){try{return JSON.parse(localStorage.getItem(this.key))||null;}catch(e){return null;}},
 save(s){try{localStorage.setItem(this.key,JSON.stringify(s));}catch(e){}},
 clear(){localStorage.removeItem(this.key);}
};
function defaultState(id){
 const today=new Date().toISOString().slice(0,10);
 return{activeId:id,user:{name:"O'quvchi",role:'self',parentId:null,ageGroup:null,xp:0,streak:0,lastDay:null,achievements:[],interests:[],dailyDone:null,weeklyDone:null,screenSeconds:0,screenDate:today},
  children:[],skills:{},diagnosticsDone:false,diagHistory:[],
  stats:{totalCorrect:0,totalWrong:0,sessions:0},
  customContent:[],metacog:[]};
}
function getDeviceId(){let id=localStorage.getItem('maxx_dev_id');if(!id){id='dev_'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem('maxx_dev_id',id);}return id;}

/* ================= GAMIFICATION ================= */
const Game={
 rank(xp){const r=[[0,'Yangi boshlovchi'],[300,"O'quvchi"],[1000,'Bilimdon'],[3000,'Ustoz'],[8000,'Akademik'],[20000,'Legenda']];let o=r[0][1];for(const[t,n]of r)if(xp>=t)o=n;return o;},
 level(xp){return Math.floor(Math.sqrt(xp/40))+1;},
 addXP(s,a){s.user.xp+=Math.max(0,a|0);if(a>0)this.toast(`+${a} XP`);},
 touchStreak(s){const today=new Date().toISOString().slice(0,10);if(s.user.lastDay===today)return;const y=new Date(Date.now()-86400000).toISOString().slice(0,10);s.user.streak=(s.user.lastDay===y)?s.user.streak+1:1;s.user.lastDay=today;if(s.user.streak===7)this.addXP(s,100);if(s.user.streak===30)this.addXP(s,500);},
 unlock(s,id){if(!s.user.achievements.find(a=>a.id===id)){s.user.achievements.push({id,title:ACH[id]||id,at:Date.now()});this.toast(`🏆 Yutuq: ${ACH[id]||id}`);this.syncAch(s,id);}},
 async syncAch(s,id){if(!sb)return;try{await sb.from('achievements').upsert({user_id:s.activeId,ach_id:id,title:ACH[id]||id});}catch(e){}},
 haptic(t='light'){try{window.Telegram?.WebApp?.HapticFeedback?.impactOccurred(t);}catch(e){}},
 toast(m){const el=document.createElement('div');el.className='tst';el.textContent=m;document.body.appendChild(el);setTimeout(()=>el.remove(),2200);}
};

/* ================= ADAPTIVE (SM-2 + response time) ================= */
const Adaptive={
 init(s,id){if(!s.skills[id])s.skills[id]={mastery:0,items:{},levelsDone:[]};return s.skills[id];},
 record(s,id,prompt,correct,ms){
   const sk=this.init(s,id);
   const it=sk.items[prompt]||{correct:0,wrong:0,ease:2.5,interval:1,nextReview:0,avgMs:0};
   if(correct){it.correct++;it.ease=Math.min(2.8,it.ease+0.1);it.interval=Math.round(it.interval*it.ease);it.nextReview=Date.now()+it.interval*86400000;s.stats.totalCorrect++;}
   else{it.wrong++;it.ease=Math.max(1.3,it.ease-0.2);it.interval=1;it.nextReview=Date.now()+86400000;s.stats.totalWrong++;}
   if(ms>0)it.avgMs=it.avgMs?Math.round((it.avgMs+ms)/2):ms;
   sk.items[prompt]=it;
   const arr=Object.values(sk.items);
   const total=arr.reduce((a,b)=>a+b.correct+b.wrong,0)||1;
   const corr=arr.reduce((a,b)=>a+b.correct,0);
   sk.mastery=Math.min(1,Math.round((corr/total)*100)/100);
 },
 due(sk){const now=Date.now();return Object.entries(sk.items).filter(([,v])=>v.nextReview<=now).map(([k])=>k);}
};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

// Build multiple-choice options with normalized uniqueness (case/space/Unicode safe).
function normalizeOption(value){
 return String(value??'').normalize('NFKC').trim().replace(/\\s+/g,' ').toLocaleLowerCase();
}
function makeMCOptions(answer,candidates,count=4){
 const correct=String(answer??'').trim();
 if(!correct)return [];
 const seen=new Set([normalizeOption(correct)]),wrong=[];
 for(const candidate of shuffle(candidates.map(v=>String(v??'').trim()))){
   const key=normalizeOption(candidate);
   if(!key||seen.has(key))continue;
   seen.add(key);wrong.push(String(candidate).trim());
   if(wrong.length>=count-1)break;
 }
 if(wrong.length<count-1)return [];
 return shuffle([correct,...wrong]);
}

/* ================= SOUND ================= */
const Sound={
 ctx:null,
 init(){try{this.ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}},
 beep(freq=600,dur=80,type='sine'){if(!this.ctx)this.init();if(!this.ctx)return;try{const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.value=.08;o.connect(g);g.connect(this.ctx.destination);o.start();setTimeout(()=>{try{o.stop();}catch(e){}},dur);}catch(e){}},
 ok(){this.beep(880,70);},
 bad(){this.beep(220,150,'square');},
 win(){this.beep(660,60);setTimeout(()=>this.beep(880,80),90);setTimeout(()=>this.beep(1100,120),200);}
};

/* ================= SYNC (Supabase) ================= */
const Sync={
 async fetchProfile(id){if(!sb)return null;try{const{data,error}=await sb.from('profiles').select('id,name,role,parent_id,age_group,xp,streak,last_day,screen_seconds_today,screen_date,interests').eq('id',id).maybeSingle();if(error)throw error;return data||null;}catch(e){console.warn('Profile fetch failed',e);return null;}},
 async upsertProfile(s){if(!sb)return;try{const u=s.user;const{error}=await sb.from('profiles').upsert({id:s.activeId,name:u.name,role:u.role,parent_id:u.parentId,age_group:u.ageGroup,xp:u.xp,streak:u.streak,last_day:u.lastDay,screen_seconds_today:u.screenSeconds,screen_date:u.screenDate,interests:u.interests||[],updated_at:new Date().toISOString()});if(error)throw error;}catch(e){console.warn('Profile sync failed',e);}},
 async syncSkill(s,id){if(!sb)return;try{const sk=s.skills[id]||{mastery:0,levelsDone:[],items:{}};await sb.from('skill_progress').upsert({user_id:s.activeId,skill_id:id,mastery:sk.mastery,levels_done:sk.levelsDone,items:sk.items,updated_at:new Date().toISOString()});}catch(e){}},
 async loadSkills(id){if(!sb)return{};try{const{data}=await sb.from('skill_progress').select('*').eq('user_id',id);const m={};(data||[]).forEach(r=>{m[r.skill_id]={mastery:Number(r.mastery)||0,levelsDone:r.levels_done||[],items:r.items||{}};});return m;}catch(e){return{};}},
 async log(s,skillId,correct,wrong,dur,meta={}){if(!sb)return;try{await sb.from('activity_log').insert({user_id:s.activeId,skill_id:skillId,action:'session',correct,wrong,duration_sec:dur,meta});}catch(e){}},
 async logMeta(s,type){if(!sb)return;try{await sb.from('activity_log').insert({user_id:s.activeId,action:'metacog',meta:{type}});}catch(e){}},
 async fetchCustom(){if(!sb)return[];try{const{data}=await sb.from('custom_content').select('*').eq('active',true);return data||[];}catch(e){return[];}},
 async fetchDiagHistory(id){if(!sb)return[];try{const{data}=await sb.from('diagnostic_results').select('*').eq('user_id',id).order('created_at',{ascending:false}).limit(10);return data||[];}catch(e){return[];}}
};

/* ================= UI ================= */
const UI={
 state:null,currentAcademyId:'geo',currentGame:null,session:null,

 show(id){
   document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));
   const el=document.getElementById('s-'+id);if(el)el.classList.add('on');
   this.renderHud();
   const nav=document.getElementById('nav');
   const hide=['onb','diag','game'].includes(id);
   nav.style.display=(this.state?.user?.ageGroup && !hide)?'flex':'none';
   document.querySelectorAll('.nb').forEach(b=>b.classList.toggle('on',b.dataset.nav===id));
   window.scrollTo({top:0,behavior:'instant'});
 },

 applyAgeUI(){
   const ag=ageById(this.state.user.ageGroup);
   document.body.classList.remove('ui-kid','ui-sen');
   if(ag.ui==='kid')document.body.classList.add('ui-kid');
   if(ag.ui==='sen')document.body.classList.add('ui-sen');
 },

 renderHud(){
   const s=this.state;if(!s)return;
   const ag=ageById(s.user.ageGroup);
   const mins=Math.round((s.user.screenSeconds||0)/60);
   document.getElementById('hud').innerHTML=`
     <div class="pill">⭐ <b>${s.user.xp}</b> XP</div>
     <div class="pill">🎯 Lv <b>${Game.level(s.user.xp)}</b></div>
     <div class="pill" style="color:var(--w)">🔥 ${s.user.streak}</div>
     ${ag.limit?`<div class="pill">⏱ ${mins}/${ag.limit}m</div>`:''}`;
 },

 /* -------- ONBOARDING -------- */
 renderOnboarding(){
   document.getElementById('s-onb').innerHTML=`
     <div class="card" style="max-width:620px;margin:14px auto">
       <div class="ct" style="font-size:2.6rem">🎓</div>
       <h1 class="ct" style="margin:6px 0">MaxX Edu</h1>
       <p class="ct mu">Learn. Play. Grow.</p>
       <div class="ct mu" style="font-size:.72rem;margin-top:4px">WHO · UNICEF · Harvard · NAEYC · AAP</div>
       <hr>
       <h3>1) Kim uchun foydalanasiz?</h3>
       <div class="grid g2" style="margin-top:8px">
         <button class="btn gh" onclick="UI.onbPurpose('self')">👤 O'zim uchun</button>
         <button class="btn gh" onclick="UI.onbPurpose('child_one')">👶 Farzandim uchun</button>
         <button class="btn gh" onclick="UI.onbPurpose('child_multi')">👨‍👩‍👧 Bir nechta farzand</button>
       </div>
       <p class="mu" style="font-size:.72rem;margin-top:10px">Bolalar uchun ekran vaqti cheklovi va ota-ona nazorati avtomatik yoqiladi. Tibbiy tashxis qo‘yilmaydi.</p>
     </div>`;
   this.show('onb');
 },
 onbPurpose(p){
   if(p==='self'){this.state.user.role='self';this.renderAge(false);}
   else{this.state.user.role='parent';this.renderAge(true,p==='child_multi');}
 },
 renderAge(isChild,multi=false){
   document.getElementById('s-onb').innerHTML=`
     <div class="card" style="max-width:700px;margin:14px auto">
       <h3>${isChild?'Bolaning yoshi':'Yoshingiz'}</h3>
       <p class="mu" style="font-size:.78rem">Yosh bo‘yicha interfeys va murakkablik moslashadi.</p>
       <div class="grid g2" style="margin-top:10px">
         ${AGES.map(a=>`<button class="btn gh" onclick="UI.pickAge('${a.id}',${isChild},${multi})">${a.label}<br><span style="font-size:.7rem;color:var(--mu)">${a.mode}</span></button>`).join('')}
       </div>
       <button class="btn sm gh" style="margin-top:10px" onclick="UI.renderOnboarding()">← Orqaga</button>
     </div>`;
   this.show('onb');
 },
 async pickAge(ageId,isChild,multi){
   const ag=ageById(ageId);
   if(isChild){
     const cid='child_'+this.state.user.parentId+'_'+Math.random().toString(36).slice(2,6);
     const childState=defaultState(cid);
     childState.user.role='child';childState.user.parentId=this.state.activeId;childState.user.ageGroup=ageId;childState.user.name='Farzand';
     this.state.children.push({id:cid,name:'Farzand',ageGroup:ageId,xp:0});
     this.state.activeId=cid;this.state.user=childState.user;this.state.skills={};this.state.diagnosticsDone=false;
     await Sync.upsertProfile(this.state);
   } else {
     this.state.user.ageGroup=ageId;
     await Sync.upsertProfile(this.state);
   }
   this.applyAgeUI();Store.save(this.state);
   this.renderInterests();
 },
 renderInterests(){
   const ag=ageById(this.state.user.ageGroup);
   const rel=ACADEMIES.filter(a=>a.skills.some(sk=>sk.ages.includes(ag.id)));
   document.getElementById('s-onb').innerHTML=`
     <div class="card" style="max-width:700px;margin:14px auto">
       <h3>Qiziqishlar (${ag.label})</h3>
       <div class="grid g2" style="margin-top:10px">
         ${rel.map(a=>`<div class="card ac" id="int_${a.id}" onclick="UI.toggleInt('${a.id}')"><div class="ic">${a.icon}</div><b>${a.name}</b><p>${a.desc}</p></div>`).join('')}
       </div>
       <button class="btn" style="margin-top:12px" onclick="UI.finishOnb()">Davom →</button>
     </div>`;
   this.show('onb');
 },
 toggleInt(id){const arr=this.state.user.interests||[];const i=arr.indexOf(id);if(i>=0)arr.splice(i,1);else arr.push(id);this.state.user.interests=arr;Game.toast(arr.includes(id)?'✓ Tanlandi':'✗ Bekor');document.getElementById('int_'+id).style.borderColor=arr.includes(id)?'var(--ac)':'var(--line)';},
 finishOnb(){Store.save(this.state);const ag=ageById(this.state.user.ageGroup);if(ag.mode==='card'){this.renderDashboard();return;}this.startDiagnostic();},

 /* -------- DIAGNOSTIC -------- */
startDiagnostic(){
  const age=this.state.user.ageGroup;
  const pool=[];
  ACADEMIES.forEach(a=>a.skills.forEach(sk=>{
    if(sk.ages.includes(age) && sk.content && Array.isArray(sk.content[1]) && ['mc','puzzle'].includes(sk.mech)){
      pool.push(sk);
    }
  }));
  if(!pool.length){ this.state.diagnosticsDone=true; this.renderDashboard(); return; }
  const picked=shuffle(pool).slice(0,5);
  const qs=[];
  picked.forEach(sk=>{
    const pairs=sk.content[1];
    if(!pairs||!pairs.length) return;
    const [q,a]=pairs[Math.floor(Math.random()*pairs.length)];
    const options=makeMCOptions(a,pairs.map(x=>x[1]),4);
    if(options.length===4)qs.push({q:String(q),a:String(a),options,skillId:sk.id});
  });
  this.session={idx:0,qs,correct:0};
  this.renderDiagQ(); this.show('diag');
},
 renderDiagQ(){
   const s=this.session;const q=s.qs[s.idx];
   if(!q){this.finishDiag();return;}
   document.getElementById('s-diag').innerHTML=`
     <div class="card ct" style="max-width:640px;margin:8px auto 10px"><h3>🧪 Boshlang'ich diagnostika</h3><p class="mu">${s.idx+1}/${s.qs.length}</p></div>
     <div class="qb"><div class="q">${q.q}</div></div>
     <div class="opts">${q.options.map((o,i)=>`<button class="opt" onclick="UI.diagAns(this,${i})">${o}</button>`).join('')}</div>`;
 },
 diagAns(btn,idx){
   const s=this.session;const q=s.qs[s.idx];const ok=normalizeOption(q.options[idx])===normalizeOption(q.a);
   document.querySelectorAll('.opt').forEach(b=>b.disabled=true);
   if(ok){btn.classList.add('ok');s.correct++;Sound.ok();}else{btn.classList.add('bad');document.querySelectorAll('.opt').forEach(b=>{if(b.textContent===q.a)b.classList.add('ok');});Sound.bad();}
   setTimeout(()=>{s.idx++;this.renderDiagQ();},ok?400:850);
 },
 finishDiag(){
   const acc=Math.round(this.session.correct/this.session.qs.length*100);
   this.state.diagnosticsDone=true;this.state.user.xp+=20;
   this.state.diagHistory=this.state.diagHistory||[];
   this.state.diagHistory.push({at:Date.now(),score:acc});
   if(sb)try{sb.from('diagnostic_results').insert({user_id:this.state.activeId,skill_id:null,score_before:acc,score_after:null});}catch(e){}
   Store.save(this.state);Sync.upsertProfile(this.state);
   this.renderDashboard();Game.toast(`Diagnostika: ${acc}%`);
 },

 /* -------- SCREEN TIME -------- */
 trackScreenTime(sec=10){
   const ag=ageById(this.state.user.ageGroup);
   const today=new Date().toISOString().slice(0,10);
   if(this.state.user.screenDate!==today){this.state.user.screenDate=today;this.state.user.screenSeconds=0;}
   if(ag.limit>0){
     this.state.user.screenSeconds=(this.state.user.screenSeconds||0)+Math.max(0,Math.floor(sec));
     if(this.state.user.screenSeconds>=ag.limit*60){Game.toast('⏱ Ekran vaqti tugadi. Ota-ona bilan real o‘yinga o‘ting.');}
   }
   Store.save(this.state);
 },

 /* -------- DASHBOARD -------- */
 renderDashboard(){
   this.applyAgeUI();
   const s=this.state;const ag=ageById(s.user.ageGroup);
   const today=new Date().toISOString().slice(0,10);
   const dailyDone=s.user.dailyDone===today;
   const rel=ACADEMIES.filter(a=>a.skills.some(sk=>sk.ages.includes(ag.id)));
   const dueCount=Object.entries(s.skills).filter(([id,st])=>Adaptive.due(st).length>0).length;
   const lastSkillId=Object.entries(s.skills).filter(([,st])=>st.mastery>0&&st.mastery<1).sort((a,b)=>b[1].mastery-a[1].mastery)[0]?.[0];
   const nextSkill=Object.values(ACADEMIES).flatMap(a=>a.skills).find(sk=>sk.ages.includes(ag.id)&&!((s.skills[sk.id]?.mastery)||0)&&(!sk.prereq.length||sk.prereq.every(p=>(s.skills[p]?.mastery||0)>=.8)));

   document.getElementById('s-dash').innerHTML=`
     <div class="card" style="margin-bottom:10px">
       <div class="row" style="justify-content:space-between">
         <div><h2>Salom, ${escapeHTML(s.user.name)}! 👋</h2><p class="mu">${Game.rank(s.user.xp)} · ${Game.level(s.user.xp)}-level · ${ag.label}</p></div>
         <div class="ct"><div class="big">${s.user.xp}</div><div class="mu">XP</div></div>
       </div>
       <div class="bar"><i style="width:${Math.min(100,(s.user.xp%200)/2)}%"></i></div>
       <div class="mu" style="font-size:.72rem;margin-top:4px">Keyingi level: ${200-(s.user.xp%200)} XP</div>
     </div>
     ${ag.mode==='card'?`<div class="wb" style="margin-bottom:10px">🧸 ${ag.label}: mustaqil ekran o‘rniga <b>ota-ona kartalari</b> beriladi.</div>`:''}
     ${ag.limit?`<div class="wb" style="margin-bottom:10px">⏱ WHO: kuniga ≤ ${ag.limit} daqiqa. Hozir: ${Math.round((s.user.screenSeconds||0)/60)} daq.</div>`:''}
     ${lastSkillId?`<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><div><b>▶ Davom ettirish</b><p class="mu" style="font-size:.78rem">${this.findSkill(lastSkillId)?.name}</p></div><button class="btn sm" onclick="UI.startSkill('${lastSkillId}')">Davom</button></div></div>`:''}
     ${nextSkill?`<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><div><b>💡 Tavsiya</b><p class="mu" style="font-size:.78rem">${nextSkill.name}</p></div><button class="btn sm gh" onclick="UI.startSkill('${nextSkill.id}')">Boshlash</button></div></div>`:''}
     ${dueCount?`<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><div><b>🔄 Takrorlash</b><p class="mu" style="font-size:.78rem">${dueCount} ko‘nikmada muddati kelgan</p></div><button class="btn sm gh" onclick="UI.startDue()">Boshlash</button></div></div>`:''}
     <div class="card" style="margin-bottom:10px">
       <div class="row" style="justify-content:space-between">
         <div><b>🎯 Kunlik topshiriq</b><p class="mu" style="font-size:.78rem">5 ta aralash · +50 XP</p></div>
         <button class="btn sm" ${dailyDone?'disabled':''} onclick="dailyChallenge()">${dailyDone?'✅ Bajarildi':'Boshlash'}</button>
       </div>
     </div>
     <div class="card" style="margin-bottom:10px">
       <div class="row" style="justify-content:space-between">
         <div><b>📅 Haftalik challenge</b><p class="mu" style="font-size:.78rem">10 ta boss savol · +200 XP</p></div>
         <button class="btn sm gh" ${s.user.weeklyDone===weeklyKey(new Date())?'disabled':''} onclick="UI.startWeekly()">${s.user.weeklyDone===weeklyKey(new Date())?'✅ Bajarildi':'Boshlash'}</button>
       </div>
     </div>
     <h3 style="margin:12px 0 8px">📚 Akademiyalar (${ag.label})</h3>
     <div class="grid g3">
       ${rel.map(a=>{
         const tot=a.skills.filter(sk=>sk.ages.includes(ag.id)).length;
         const done=a.skills.filter(sk=>sk.ages.includes(ag.id)&&(s.skills[sk.id]?.mastery||0)>=.8).length;
         const pct=tot?Math.round(done/tot*100):0;
         return `<div class="card ac" onclick="UI.renderAcademy('${a.id}')"><div class="ic">${a.icon}</div><h3>${a.name}</h3><p>${a.desc}</p><div class="bar"><i style="width:${pct}%"></i></div><div class="mu" style="font-size:.72rem;margin-top:4px">${done}/${tot}</div></div>`;
       }).join('')}
     </div>
     <h3 style="margin:14px 0 8px">🗺 Skill Tree</h3>
     <div class="card"><div class="tree">
       ${rel.flatMap(a=>a.skills.filter(sk=>sk.ages.includes(ag.id))).slice(0,20).map(sk=>{
         const m=Math.round((s.skills[sk.id]?.mastery||0)*100);
         const locked=sk.prereq.length&&!sk.prereq.every(p=>(s.skills[p]?.mastery||0)>=.8);
         return `<div class="node ${m>=80?'done':''} ${locked?'lock':''}">${locked?'🔒 ':''}${sk.name} — <b>${m}%</b></div>`;
       }).join('')}
     </div></div>
     <div class="ct mu" style="font-size:.7rem;margin-top:12px">Ilmiy asos: ${ag.src}</div>`;
   this.show('dash');
 },
 findSkill(id){for(const a of ACADEMIES)for(const sk of a.skills)if(sk.id===id)return sk;return null;},
 openCurrentAcademy(){this.renderAcademy(this.currentAcademyId);},
 isUnlocked(sk){if(!sk.prereq?.length)return true;return sk.prereq.every(id=>(this.state.skills[id]?.mastery||0)>=.8);},

 renderAcademy(id){
   this.currentAcademyId=id;
   const a=ACADEMIES.find(x=>x.id===id);const age=this.state.user.ageGroup;
   const skills=a.skills.filter(sk=>sk.ages.includes(age));
   document.getElementById('s-acad').innerHTML=`
     <button class="btn sm gh" onclick="UI.renderDashboard()">← Orqaga</button>
     <h2 style="margin:10px 0">${a.icon} ${a.name}</h2>
     <div class="grid g2">
       ${skills.map(sk=>{
         const st=this.state.skills[sk.id]||{mastery:0,levelsDone:[]};
         const pct=Math.round(st.mastery*100);
         const unlocked=this.isUnlocked(sk);
         return `<div class="sk ${unlocked?'':'lk'}" onclick="${unlocked?`UI.startSkill('${sk.id}')`:''}">
           <div style="flex:1"><b>${sk.name} ${unlocked?'':'🔒'}</b><div class="mt">${sk.desc}</div><div class="bar" style="width:130px"><i style="width:${pct}%"></i></div></div>
           <div class="ct"><div class="tag">${sk.mech}</div><div class="mt" style="margin-top:4px">${pct}% · ${st.levelsDone.length}/${sk.levels}</div></div>
         </div>`;
       }).join('')}
     </div>`;
   this.show('acad');
 },

 /* -------- BUILD SESSION -------- */
 getPairs(sk,lvl){
   if(sk.content?.gen)return sk.content.gen(lvl);
   const base=(sk.content&&sk.content[lvl])||[];
   const custom=this.state.customContent.filter(c=>c.skill_id===sk.id&&Number(c.level||1)===Number(lvl)).map(c=>[escapeHTML(c.prompt),escapeHTML(c.answer)]);
   return [...base,...custom];
 },
 buildMC(sk,lvl,count=8){
   const sst=Adaptive.init(this.state,sk.id);
   let pairs=this.getPairs(sk,lvl);if(!pairs.length)pairs=this.getPairs(sk,1);if(!pairs.length)return[];
   const due=Adaptive.due(sst);let picked=[];
   if(due.length){const d=pairs.filter(p=>due.includes(p[0]));picked.push(...d.slice(0,3));}
   const rest=shuffle(pairs.filter(p=>!picked.includes(p)));
   while(picked.length<count&&rest.length)picked.push(rest.shift());
   picked=picked.slice(0,count);
   return picked.map(([q,a])=>{const options=makeMCOptions(a,pairs.map(x=>x[1]),4);return options.length===4?{q:String(q),a:String(a),options}:null;}).filter(Boolean);
 },

 startSkill(skillId){
   let sk,ac;for(const a of ACADEMIES)for(const s of a.skills)if(s.id===skillId){sk=s;ac=a;break;}
   if(!sk||!this.isUnlocked(sk))return;
   const ag=ageById(this.state.user.ageGroup);
   if(ag.limit>0&&(this.state.user.screenSeconds||0)>=ag.limit*60){
     Game.toast('⏱ Bugungi ekran vaqti tugadi. Davom etish uchun ota-ona bilan kelishing.');return;
   }
   const st=Adaptive.init(this.state,skillId);
   let lvl=1;for(let i=1;i<=sk.levels;i++){if(!st.levelsDone.includes(i)){lvl=i;break;}}
   if(lvl>sk.levels)lvl=sk.levels;
   const mech=sk.mech||'mc';let session;
   if(mech==='card')session={mech:'card',cards:sk.content.cards||[]};
   else if(mech==='matching'){const pairs=shuffle(this.getPairs(sk,lvl)).slice(0,5);session={mech:'matching',pairs};}
   else if(mech==='memory'){const pairs=shuffle(this.getPairs(sk,lvl)).slice(0,6);const cards=[];pairs.forEach(([a,b],i)=>{cards.push({id:i,label:a});cards.push({id:i,label:b});});session={mech:'memory',cards:shuffle(cards),totalPairs:pairs.length};}
   else if(mech==='sequence'){const pairs=this.getPairs(sk,lvl);const seq=pairs[Math.floor(Math.random()*pairs.length)];session={mech:'sequence',answer:seq,shuffled:shuffle(seq)};}
   else if(mech==='typing'){const qs=shuffle(this.getPairs(sk,lvl)).slice(0,6).map(([q,a])=>({q,a}));session={mech:'typing',questions:qs};}
   else if(mech==='speed')session={mech:'speed',questions:this.buildMC(sk,lvl,8)};
   else if(mech==='audio')session={mech:'audio',questions:this.buildMC(sk,lvl,6)};
   else if(mech==='puzzle')session={mech:'puzzle',questions:this.buildMC(sk,lvl,6)};
   else if(mech==='build'){const ws=sk.content.words||[];session={mech:'build',words:shuffle(ws).slice(0,5)};}
   else if(mech==='simulation'){session={mech:'sim',scenarios:shuffle(sk.content.scenarios||[]) };}
   else session={mech:'mc',questions:this.buildMC(sk,lvl,8)};
   this.currentGame={sk,ac,lvl,session,start:Date.now(),correct:0,wrong:0,idx:0};
   this.renderGame();this.show('game');
 },

 renderGame(){
   const g=this.currentGame;const m=g.session.mech;
   if(m==='card')return this.renderCards();
   if(m==='matching')return this.renderMatching();
   if(m==='memory')return this.renderMemory();
   if(m==='sequence')return this.renderSeq();
   if(m==='typing')return this.renderTyping();
   if(m==='speed')return this.renderSpeed();
   if(m==='audio')return this.renderMC(true);
   if(m==='puzzle')return this.renderPuzzle();
   if(m==='build')return this.renderBuild();
   if(m==='sim')return this.renderSim();
   return this.renderMC(false);
 },

 /* ---- CARD (0-5) ---- */
 renderCards(){
   const g=this.currentGame;const cards=g.session.cards;
   document.getElementById('s-game').innerHTML=`
     <button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">← Chiqish</button>
     <div class="card" style="margin-top:8px"><h2>🧸 Ota-ona bilan kartalar</h2><p class="mu">Har birini bajaring va “Bajardim” ni bosing</p></div>
     <div class="grid" style="margin-top:10px">
       ${cards.map((c,i)=>`<div class="card"><b>${i+1}. ${c.t}</b><p style="margin:6px 0;font-size:.88rem">${c.d}</p><div class="mu" style="font-size:.7rem">Manba: ${c.s||'AAP/NAEYC'}</div><button class="btn sm" style="margin-top:8px" onclick="UI.cardDone(this,${i})">✅ Bajardim (+10 XP)</button></div>`).join('')}
     </div>
     <div class="ct" style="margin-top:12px"><button class="btn gh" onclick="UI.renderDashboard()">Bosh sahifa</button></div>`;
 },
 cardDone(btn,i){btn.disabled=true;btn.textContent='✅ Bajarildi';Game.addXP(this.state,10);Game.touchStreak(this.state);Adaptive.record(this.state,this.currentGame.sk.id,'card_'+i,true,3000);Store.save(this.state);Sync.syncSkill(this.state,this.currentGame.sk.id);Sync.upsertProfile(this.state);Sound.ok();},

 /* ---- MC ---- */
 renderMC(audio=false){
   const g=this.currentGame;const s=g.session;const q=s.questions[g.idx];
   if(!q){this.finishGame();return;}
   const pct=Math.round(g.idx/s.questions.length*100);
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px">
       <button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button>
       <div class="pill">${g.sk.name} · Lv ${g.lvl}</div>
       <div class="pill">${g.idx+1}/${s.questions.length}</div>
     </div>
     <div class="bar" style="margin-bottom:10px"><i style="width:${pct}%"></i></div>
     <div class="qb">${audio?`<button class="btn sm" onclick="UI.speak('${q.q.replace(/'/g,"\\'")}')">🔊 Tinglash</button>`:''}<div class="q">${audio?'🔊 Eshiting':(q.q.includes('<img')?'<div class="mu" style="font-size:.78rem">Bu qaysi davlat bayrog‘i?</div>'+q.q:q.q)}</div></div>
     <div class="opts">${q.options.map((o,i)=>`<button class="opt" onclick="UI.ansMC(this,${i})">${o}</button>`).join('')}</div>`;
   g._qStart=Date.now();
 },
 speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){Game.toast('Ovoz yo‘q');}},
 ansMC(btn,idx){
   const g=this.currentGame;const q=g.session.questions[g.idx];const ms=Date.now()-(g._qStart||Date.now());
   document.querySelectorAll('.opt').forEach(b=>b.disabled=true);
   const ok=normalizeOption(q.options[idx])===normalizeOption(q.a);
   if(ok){btn.classList.add('ok');g.correct++;Game.addXP(this.state,10);Game.haptic();Sound.ok();}
   else{btn.classList.add('bad');g.wrong++;document.querySelectorAll('.opt').forEach(b=>{if(b.textContent===q.a)b.classList.add('ok');});Game.haptic('heavy');Sound.bad();Game.toast('To‘g‘ri: '+q.a);}
   Adaptive.record(this.state,g.sk.id,q.q,ok,ms);Game.touchStreak(this.state);
   Store.save(this.state);Sync.syncSkill(this.state,g.sk.id);Sync.upsertProfile(this.state);
   setTimeout(()=>{g.idx++;this.renderMC(false);},ok?450:950);
 },

 /* ---- SPEED ---- */
 renderSpeed(){
   const g=this.currentGame;const s=g.session;
   if(g.idx>=s.questions.length){this.finishGame();return;}
   const q=s.questions[g.idx];const pct=Math.round(g.idx/s.questions.length*100);
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">⚡ Lv ${g.lvl}</div><div class="pill">${g.idx+1}/${s.questions.length}</div></div>
     <div class="bar" style="margin-bottom:6px"><i style="width:${pct}%"></i></div>
     <div class="tb"><i id="st" style="width:100%"></i></div>
    <div class="qb">${q.q.includes('<img')?'<div class="mu" style="font-size:.76rem">Bu qaysi davlat bayrog‘i?</div>':''}<div class="q">${q.q}</div></div>
     <div class="opts">${q.options.map((o,i)=>`<button class="opt" onclick="UI.ansSpeed(this,${i})">${o}</button>`).join('')}</div>`;
   this.startSpeed();g._qStart=Date.now();
 },
 startSpeed(){clearInterval(this._ti);const el=document.getElementById('st');if(!el)return;let l=100;this._ti=setInterval(()=>{l--;if(el)el.style.width=l+'%';if(l<=0){clearInterval(this._ti);this.speedTO();}},100);},
 ansSpeed(btn,idx){
   clearInterval(this._ti);
   const g=this.currentGame;const q=g.session.questions[g.idx];const ms=Date.now()-(g._qStart||Date.now());
   document.querySelectorAll('.opt').forEach(b=>b.disabled=true);
   const ok=normalizeOption(q.options[idx])===normalizeOption(q.a);
   if(ok){btn.classList.add('ok');g.correct++;Game.addXP(this.state,12);Sound.ok();}else{btn.classList.add('bad');g.wrong++;document.querySelectorAll('.opt').forEach(b=>{if(b.textContent===q.a)b.classList.add('ok');});Sound.bad();}
   Adaptive.record(this.state,g.sk.id,q.q,ok,ms);Game.touchStreak(this.state);Store.save(this.state);Sync.syncSkill(this.state,g.sk.id);
   setTimeout(()=>{g.idx++;this.renderSpeed();},ok?350:800);
 },
 speedTO(){const g=this.currentGame;const q=g.session.questions[g.idx];document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.textContent===q.a)b.classList.add('ok');});g.wrong++;Adaptive.record(this.state,g.sk.id,q.q,false,0);Store.save(this.state);setTimeout(()=>{g.idx++;this.renderSpeed();},800);},

 /* ---- MATCHING ---- */
 renderMatching(){
   const g=this.currentGame;const s=g.session;
   if(!this._ms||this._ms.s!==g.start)this._ms={s:g.start,left:shuffle(s.pairs.map((p,i)=>({id:i,t:p[0]}))),right:shuffle(s.pairs.map((p,i)=>({id:i,t:p[1]}))),selL:null,selR:null,done:0};
   const m=this._ms;
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">🔗 Lv ${g.lvl}</div><div class="pill">${m.done}/${s.pairs.length}</div></div>
     <p class="mu ct" style="margin-bottom:8px">Chapdan tanlang, o‘ngdan mosini</p>
     <div class="mg">
       <div class="grid">${m.left.map(x=>`<div class="mc ${x.done?'ok':''} ${m.selL===x.id?'sel':''}" onclick="UI.pickM('L',${x.id})">${x.t}</div>`).join('')}</div>
       <div class="grid">${m.right.map(x=>`<div class="mc ${x.done?'ok':''} ${m.selR===x.id?'sel':''}" onclick="UI.pickM('R',${x.id})">${x.t}</div>`).join('')}</div>
     </div>`;
 },
 pickM(side,id){
   const m=this._ms;const g=this.currentGame;
   if(side==='L')m.selL=id;else m.selR=id;
   if(m.selL!==null&&m.selR!==null){
     if(m.selL===m.selR){m.left.find(x=>x.id===m.selL).done=true;m.right.find(x=>x.id===m.selR).done=true;m.done++;g.correct++;Game.addXP(this.state,10);Sound.ok();}
     else{g.wrong++;Sound.bad();Game.toast('❌ Mos emas');}
     m.selL=null;m.selR=null;Game.touchStreak(this.state);Store.save(this.state);
     setTimeout(()=>{if(m.done>=g.session.pairs.length)this.finishGame();else this.renderMatching();},350);
   } else this.renderMatching();
 },

 /* ---- MEMORY ---- */
 renderMemory(){
   const g=this.currentGame;const s=g.session;
   if(!this._mem||this._mem.s!==g.start)this._mem={s:g.start,fl:[],m:0,lock:false};
   const m=this._mem;
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">🃏 Lv ${g.lvl}</div><div class="pill">${m.m}/${s.totalPairs}</div></div>
     <div class="mg" style="grid-template-columns:repeat(4,1fr);gap:8px">
       ${s.cards.map((c,i)=>{const f=m.fl.includes(i)||c.matched;return `<div class="mc ${f?'':'hd'} ${f?'fl':''} ${c.matched?'ok':''}" onclick="UI.flip(${i})">${f?c.label:'?'}</div>`;}).join('')}
     </div>`;
 },
 flip(i){
   const m=this._mem;const g=this.currentGame;
   if(m.lock||m.fl.includes(i))return;const c=g.session.cards[i];if(c.matched)return;
   m.fl.push(i);this.renderMemory();
   if(m.fl.length===2){
     const[a,b]=m.fl;const ca=g.session.cards[a],cb=g.session.cards[b];
     if(ca.id===cb.id&&a!==b){ca.matched=true;cb.matched=true;m.m++;g.correct++;Game.addXP(this.state,10);Sound.ok();m.fl=[];Game.touchStreak(this.state);Store.save(this.state);setTimeout(()=>{if(m.m>=g.session.totalPairs)this.finishGame();else this.renderMemory();},350);}
     else{m.lock=true;g.wrong++;Sound.bad();setTimeout(()=>{m.fl=[];m.lock=false;this.renderMemory();},650);}
   }
 },

 /* ---- SEQUENCE ---- */
 renderSeq(){
   const g=this.currentGame;const s=g.session;
   if(!this._sq||this._sq.s!==g.start)this._sq={s:g.start,pk:[],sh:s.shuffled.map((t,i)=>({t,i}))};
   const st=this._sq;
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">🧩 Lv ${g.lvl}</div></div>
     <div class="card" style="margin-bottom:10px"><div class="mu" style="font-size:.74rem">Tanlangan:</div><div class="row" style="min-height:30px">${st.pk.length?st.pk.map(t=>`<span class="tag">${t}</span>`).join(''):'<span class="mu">—</span>'}</div></div>
     <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(85px,1fr))">
       ${st.sh.map((o,i)=>`<div class="sq ${st.pk.includes(o.t)?'pk':''}" onclick="UI.pkSq(${i})" style="${st.pk.includes(o.t)?'opacity:.4;pointer-events:none':''}">${o.t}</div>`).join('')}
     </div>
     ${st.pk.length===s.answer.length?`<div class="ct" style="margin-top:12px"><button class="btn" onclick="UI.ckSq()">Tekshirish</button></div>`:''}`;
 },
 pkSq(i){const st=this._sq;const it=st.sh[i];if(!it||st.pk.includes(it.t))return;st.pk.push(it.t);this.renderSeq();},
 ckSq(){const g=this.currentGame;const st=this._sq;const ok=st.pk.join('|')===g.session.answer.join('|');if(ok){g.correct++;Game.addXP(this.state,15);Sound.ok();Game.toast('✅ To‘g‘ri!');}else{g.wrong++;Sound.bad();Game.toast('❌ To‘g‘ri: '+g.session.answer.join(' '));}Adaptive.record(this.state,g.sk.id,g.session.answer.join(' '),ok,0);Game.touchStreak(this.state);Store.save(this.state);Sync.syncSkill(this.state,g.sk.id);setTimeout(()=>this.finishGame(),800);},

 /* ---- TYPING ---- */
 renderTyping(){
   const g=this.currentGame;const s=g.session;const q=s.questions[g.idx];
   if(!q){this.finishGame();return;}
   const pct=Math.round(g.idx/s.questions.length*100);
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">⌨️ Lv ${g.lvl}</div><div class="pill">${g.idx+1}/${s.questions.length}</div></div>
     <div class="bar" style="margin-bottom:10px"><i style="width:${pct}%"></i></div>
     <div class="qb"><div class="mu">Inglizcha yozing:</div><div class="q">${q.q}</div></div>
     <input class="tx" id="ti" placeholder="Javob..." autocomplete="off" onkeydown="if(event.key==='Enter')UI.ckType()"/>
     <div class="ct" style="margin-top:10px"><button class="btn" onclick="UI.ckType()">Tekshirish</button></div>`;
   setTimeout(()=>document.getElementById('ti')?.focus(),100);g._qStart=Date.now();
 },
 ckType(){
   const g=this.currentGame;const q=g.session.questions[g.idx];const ms=Date.now()-(g._qStart||Date.now());
   const v=(document.getElementById('ti')?.value||'').trim().toLowerCase();
   const ok=v===q.a.toLowerCase();
   if(ok){g.correct++;Game.addXP(this.state,12);Sound.ok();Game.toast('✅');}else{g.wrong++;Sound.bad();Game.toast('❌ To‘g‘ri: '+q.a);}
   Adaptive.record(this.state,g.sk.id,q.q,ok,ms);Game.touchStreak(this.state);Store.save(this.state);
   setTimeout(()=>{g.idx++;this.renderTyping();},ok?450:1000);
 },

 /* ---- PUZZLE ---- */
 renderPuzzle(){
   const g=this.currentGame;const s=g.session;const q=s.questions[g.idx];
   if(!q){this.finishGame();return;}
   const pct=Math.round(g.idx/s.questions.length*100);
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">🧩 Jumboq · Lv ${g.lvl}</div><div class="pill">${g.idx+1}/${s.questions.length}</div></div>
     <div class="bar" style="margin-bottom:10px"><i style="width:${pct}%"></i></div>
     <div class="qb"><div class="mu">Mantiqiy savol</div><div class="q">${q.q}</div></div>
     <div class="opts">${q.options.map((o,i)=>`<button class="opt" onclick="UI.ansPuzzle(this,${i})">${o}</button>`).join('')}</div>`;
   g._qStart=Date.now();
 },
 ansPuzzle(btn,idx){
   const g=this.currentGame;const q=g.session.questions[g.idx];const ms=Date.now()-(g._qStart||Date.now());
   document.querySelectorAll('.opt').forEach(b=>b.disabled=true);
   const ok=normalizeOption(q.options[idx])===normalizeOption(q.a);
   if(ok){btn.classList.add('ok');g.correct++;Game.addXP(this.state,12);Sound.ok();}else{btn.classList.add('bad');g.wrong++;document.querySelectorAll('.opt').forEach(b=>{if(b.textContent===q.a)b.classList.add('ok');});Sound.bad();}
   Adaptive.record(this.state,g.sk.id,q.q,ok,ms);Game.touchStreak(this.state);Store.save(this.state);
   setTimeout(()=>{g.idx++;this.renderPuzzle();},ok?450:1000);
 },

 /* ---- BUILD (word scramble) ---- */
 renderBuild(){
   const g=this.currentGame;const s=g.session;const w=s.words[g.idx];
   if(!w){this.finishGame();return;}
   if(!this._bd||this._bd.s!==g.start||this._bd.i!==g.idx){
     this._bd={s:g.start,i:g.idx,word:w,letters:shuffle(w.split('')).map((l,i)=>({l,i})),picked:[]};
   }
   const b=this._bd;
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">🔤 Lv ${g.lvl}</div><div class="pill">${g.idx+1}/${s.words.length}</div></div>
     <div class="qb"><div class="mu">Harflarni tartibla:</div><div class="q">${b.picked.map(p=>p.l).join('')||'...'}</div></div>
     <div class="ct">${b.letters.map((x,i)=>`<span class="letter ${b.picked.find(p=>p.i===i)?'used':''}" onclick="UI.pkL(${i})">${x.l}</span>`).join('')}</div>
     ${b.picked.length===b.word.length?`<div class="ct" style="margin-top:12px"><button class="btn" onclick="UI.ckBd()">Tekshirish</button></div>`:''}
     <div class="ct" style="margin-top:8px"><button class="btn sm gh" onclick="UI.clrBd()">🔄 Tozalash</button></div>`;
 },
 pkL(i){const b=this._bd;if(b.picked.find(p=>p.i===i))return;b.picked.push(b.letters[i]);this.renderBuild();},
 clrBd(){this._bd.picked=[];this.renderBuild();},
 ckBd(){
   const g=this.currentGame;const b=this._bd;const ok=b.picked.map(p=>p.l).join('').toLowerCase()===b.word.toLowerCase();
   if(ok){g.correct++;Game.addXP(this.state,15);Sound.ok();Game.toast('✅ '+b.word);}else{g.wrong++;Sound.bad();Game.toast('❌ To‘g‘ri: '+b.word);}
   Adaptive.record(this.state,g.sk.id,'word_'+b.word,ok,0);Game.touchStreak(this.state);Store.save(this.state);
   setTimeout(()=>{g.idx++;this.renderBuild();},900);
 },

 /* ---- SIMULATION ---- */
 renderSim(){
   const g=this.currentGame;const s=g.session;const sc=s.scenarios[g.idx];
   if(!sc){this.finishGame();return;}
   document.getElementById('s-game').innerHTML=`
     <div class="row" style="justify-content:space-between;margin-bottom:8px"><button class="btn sm gh" onclick="UI.renderAcademy('${g.ac.id}')">←</button><div class="pill">🎬 Vaziyat · Lv ${g.lvl}</div><div class="pill">${g.idx+1}/${s.scenarios.length}</div></div>
     <div class="sc"><b>${sc.t}</b><p style="margin:8px 0">${sc.d}</p></div>
     <div class="grid" style="margin-top:10px">${sc.c.map((c,i)=>`<button class="btn gh" onclick="UI.ansSim(${i})">${c.x}</button>`).join('')}</div>`;
   g._qStart=Date.now();
 },
 ansSim(idx){
   const g=this.currentGame;const sc=g.session.scenarios[g.idx];const ch=sc.c[idx];
   const ok=!!ch.ok;
   if(ok){g.correct++;Game.addXP(this.state,15);Sound.ok();}else{g.wrong++;Sound.bad();}
   Game.toast((ok?'✅ ':'❌ ')+ch.r);
   Adaptive.record(this.state,g.sk.id,sc.t,ok,Date.now()-(g._qStart||Date.now()));Game.touchStreak(this.state);Store.save(this.state);
   setTimeout(()=>{g.idx++;this.renderSim();},1500);
 },

 /* ---- FINISH ---- */
 finishGame(){
   const g=this.currentGame;const s=this.state;const sk=Adaptive.init(s,g.sk.id);
   const total=g.session.mech==='matching'?g.session.pairs.length:g.session.mech==='memory'?g.session.totalPairs:g.session.mech==='sequence'?1:(g.session.questions?.length||g.session.words?.length||g.session.scenarios?.length||1);
   const acc=Math.round(g.correct/Math.max(1,g.correct+g.wrong)*100);
   const passed=(g.correct+g.wrong)>0&&acc>=80;
   if(!g.daily&&!g.weekly&&passed&&!sk.levelsDone.includes(g.lvl)){sk.levelsDone.push(g.lvl);Game.addXP(s,50);if(sk.levelsDone.length===g.sk.levels)Game.unlock(s,'first_skill');}
   if(g.daily){s.user.dailyDone=new Date().toISOString().slice(0,10);if(passed)Game.addXP(s,50);}
   if(g.weekly){s.user.weeklyDone=weeklyKey(new Date());if(passed)Game.addXP(s,200);}
   if(s.stats.totalCorrect>=50)Game.unlock(s,'c50');
   if(s.stats.totalCorrect>=200)Game.unlock(s,'c200');
   if(s.user.streak>=7)Game.unlock(s,'streak7');
   if(s.user.streak>=30)Game.unlock(s,'streak30');
   if(acc===100)Game.unlock(s,'perfect');
   s.stats.sessions++;
   Store.save(s);if(!g.weekly)Sync.syncSkill(s,g.sk.id);Sync.upsertProfile(s);
   if(!g.weekly)Sync.log(s,g.sk.id,g.correct,g.wrong,Math.round((Date.now()-g.start)/1000),{mech:g.session.mech,acc});
   Sound.win();
   document.getElementById('s-res').innerHTML=`
     <div class="card ct" style="max-width:560px;margin:14px auto">
       <div style="font-size:2.4rem">${passed?'🎉':'💪'}</div>
       <h2>${passed?'Level tugadi!':'Yana urinish'}</h2>
       <p class="mu">${g.sk.name} · Lv ${g.lvl}</p>
       <div class="row" style="justify-content:center;margin:12px 0"><div class="pill">✅ ${g.correct}</div><div class="pill">❌ ${g.wrong}</div><div class="pill">📊 ${acc}%</div></div>
       <div class="bar"><i style="width:${acc}%"></i></div>
       <p class="mu" style="margin-top:8px">Mastery: ${Math.round(sk.mastery*100)}%</p>
       ${passed?'<p style="color:var(--g);margin-top:4px">+50 XP bonus</p>':''}
       <hr>
       <p class="mu" style="font-size:.78rem">🧠 Metacognition: bu sessiya qanday o‘tdi?</p>
       <div class="row" style="justify-content:center;margin-top:8px">
         <button class="chip" onclick="UI.meta('oson')">😊 Oson</button>
         <button class="chip" onclick="UI.meta('qiyin')">🤔 Qiyin</button>
         <button class="chip" onclick="UI.meta('yangi')">💡 Yangi</button>
       </div>
       <div class="row" style="justify-content:center;margin-top:14px">
         <button class="btn" onclick="UI.startSkill('${g.sk.id}')">Yana</button>
         <button class="btn gh" onclick="UI.renderAcademy('${g.ac.id}')">Ko‘nikmalar</button>
         <button class="btn gh" onclick="UI.renderDashboard()">Bosh</button>
       </div>
     </div>`;
   this.show('res');
 },
 meta(type){this.state.metacog=this.state.metacog||[];this.state.metacog.push({type,at:Date.now(),skill:this.currentGame?.sk?.id});Store.save(this.state);Sync.logMeta(this.state,type);Game.toast('Rahmat! Qayd etildi.');},

 startDue(){const id=Object.keys(this.state.skills).find(k=>Adaptive.due(this.state.skills[k]).length>0);if(id)this.startSkill(id);else Game.toast('Hozircha yo‘q');},

 startWeekly(){
   const today=new Date();const weekKey=`${today.getFullYear()}-W${Math.floor(today.getDate()/7)}`;
   if(this.state.user.weeklyDone===weekKey){Game.toast('Bu hafta bajarilgan ✅');return;}
   const ag=ageById(this.state.user.ageGroup);
   const pool=[];ACADEMIES.forEach(a=>a.skills.forEach(sk=>{if(sk.ages.includes(ag.id)&&sk.content&&!sk.content.gen&&sk.content[1])pool.push(sk);}));
   if(!pool.length){Game.toast('Haftalik uchun kontent yo‘q');return;}
   const picked=shuffle(pool).slice(0,3);const qs=[];
   picked.forEach(sk=>{const pairs=sk.content[1];if(!pairs.length)return;const[q,a]=pairs[Math.floor(Math.random()*pairs.length)];const opts=shuffle([...new Set([a,...pairs.map(x=>x[1])])]).slice(0,4);while(opts.length<4)opts.push(String(Math.floor(Math.random()*30)+1));qs.push({q,a,options:shuffle([a,...opts.slice(0,3)])});});
   if(!qs.length){Game.toast('Savollar yo‘q');return;}
   this.currentGame={sk:{id:'weekly',name:'Haftalik challenge'},ac:{id:'geo'},lvl:1,session:{mech:'mc',questions:qs},start:Date.now(),correct:0,wrong:0,idx:0,weekly:true};
   this.renderMC(false);this.show('game');
 },

 /* -------- PARENT PANEL -------- */
 async renderParent(){
   Game.toast('Ota-ona paneli vaqtincha yopiq: alohida ota-ona autentifikatsiyasi hali serverda sozlanmagan.');return;
   const s=this.state;const kids=s.children||[];
   const skills=Object.entries(s.skills).map(([id,st])=>({id,m:Math.round((st.mastery||0)*100),lv:st.levelsDone?.length||0})).sort((a,b)=>a.m-b.m);
   document.getElementById('s-parent').innerHTML=`
     <button class="btn sm gh" onclick="UI.renderProfile()">← Orqaga</button>
     <h2 style="margin:10px 0">👨‍👩‍👧 Ota-ona paneli</h2>
     <div class="card" style="margin-bottom:10px"><b>Faol:</b> ${s.user.name} (${ageById(s.user.ageGroup).label}) · ${s.user.xp} XP · 🔥 ${s.user.streak}<div class="mu" style="font-size:.78rem;margin-top:4px">Ekran vaqti bugun: ${Math.round((s.user.screenSeconds||0)/60)} daq ${ageById(s.user.ageGroup).limit?`(limit ${ageById(s.user.ageGroup).limit} daq)`:''}</div></div>
     <div class="card" style="margin-bottom:10px"><b>Farzand profillari (${kids.length})</b><div class="grid" style="margin-top:8px">
       ${kids.length?kids.map(k=>`<div class="lb"><div>${k.name} · ${ageById(k.ageGroup).label} · ${k.xp} XP</div><button class="btn sm" onclick="UI.swChild('${k.id}')">Tanlash</button></div>`).join(''):'<p class="mu">Farzand profili yo‘q. Onboardingda “Farzandim uchun” ni tanlang.</p>'}
     </div></div>
     <div class="card" style="margin-bottom:10px"><b>📊 O‘zlashtirilgan ko‘nikmalar</b><div class="grid" style="margin-top:8px">
       ${skills.length?skills.map(x=>`<div class="lb"><div>${x.id}</div><div class="tag">${x.m}% · ${x.lv}</div></div>`).join(''):'<p class="mu">Natija yo‘q</p>'}
     </div></div>
     <div class="card"><b>🏠 Uyda bajarish uchun tavsiyalar</b><ul style="margin:8px 0 0 18px;font-size:.86rem;line-height:1.7">
       <li>Har kuni 10–15 daqiqa birgalikda kitob o‘qish</li>
       <li>Real predmetlar bilan sanash va rang ajratish</li>
       <li>Ekrandan keyin harakatli o‘yin / ochiq havoda sayr</li>
       <li>Urinishni maqtash, faqat natijani emas</li>
       <li>Rivojlanish bo‘yicha xavotir bo‘lsa — pediatr/mutaxassis (platforma tibbiy tashxis qo‘ymaydi)</li>
     </ul></div>`;
   this.show('parent');
 },
 swChild(id){
   const k=this.state.children.find(x=>x.id===id);if(!k)return;
   this.state.activeId=id;this.state.user.name=k.name;this.state.user.ageGroup=k.ageGroup;this.state.user.role='child';
   // load skills from Supabase for this child
   Sync.loadSkills(id).then(m=>{this.state.skills=m;Store.save(this.state);this.applyAgeUI();this.renderDashboard();Game.toast('Profil: '+k.name);});
 },

 /* -------- PROFILE -------- */
 renderProfile(){
   const s=this.state;
   const ach=s.user.achievements.length?s.user.achievements.map(a=>`<div class="ach"><span>🏆</span><div><b>${a.title}</b></div></div>`).join(''):'<p class="mu">Hali yutuqlar yo‘q</p>';
   document.getElementById('s-prof').innerHTML=`
     <div class="card">
       <h2>👤 ${escapeHTML(s.user.name)}</h2>
       <p class="mu">${Game.rank(s.user.xp)} · ${Game.level(s.user.xp)}-level · ${s.user.xp} XP</p>
       <p class="mu" style="font-size:.78rem;margin-top:4px">Yosh: ${ageById(s.user.ageGroup).label} · Rol: ${s.user.role}</p>
       <div class="row" style="margin-top:12px"><div class="pill">🔥 ${s.user.streak}</div><div class="pill">✅ ${s.stats.totalCorrect}</div><div class="pill">❌ ${s.stats.totalWrong}</div><div class="pill">🎮 ${s.stats.sessions}</div></div>
       <div class="row" style="margin-top:12px">
         ${s.user.role==='parent'||s.user.role==='child'?`<button class="btn sm" onclick="UI.renderParent()">👨‍👩‍👧 Ota-ona</button>`:''}
         <button class="btn sm gh" onclick="UI.renderAdmin()">🛠 Admin</button>
         <button class="btn sm gh" onclick="UI.renderLeaderboard()">🏆 Reyting</button>
         <button class="btn sm gh" onclick="UI.exportJSON()">💾 Export</button>
         <button class="btn sm gh" onclick="UI.renderAI()">🤖 AI</button>
       </div>
     </div>
     <h3 style="margin:14px 0 8px">🏆 Yutuqlar (${s.user.achievements.length})</h3>
     <div class="grid g2">${ach}</div>
     <h3 style="margin:14px 0 8px">📈 Diagnostika tarixi</h3>
     <div class="card">${(s.diagHistory||[]).length?s.diagHistory.slice(-5).map(d=>`<div class="lb"><div>${new Date(d.at).toLocaleDateString('uz')}</div><div class="tag">${d.score}%</div></div>`).join(''):'<p class="mu">Hali yo‘q</p>'}</div>
     <h3 style="margin:14px 0 8px">🧠 Metacognition jurnali</h3>
     <div class="card">${(s.metacog||[]).slice(-10).reverse().map(m=>`<div class="lb"><div>${m.type}${m.skill?' · '+m.skill:''}</div><div class="mu" style="font-size:.72rem">${new Date(m.at).toLocaleDateString('uz')}</div></div>`).join('')||'<p class="mu">Hali yo‘q</p>'}</div>
     <div class="ct" style="margin-top:16px"><button class="btn sm dg" onclick="UI.reset()">🔄 Progressni tozalash</button></div>`;
   this.show('prof');
 },
 reset(){if(!confirm('Barcha progress o‘chadi. Davom?'))return;Store.clear();location.reload();},
 exportJSON(){const data=JSON.stringify(this.state,null,2);const blob=new Blob([data],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='maxx-edu-backup.json';a.click();URL.revokeObjectURL(url);},

 /* -------- LEADERBOARD -------- */
 async renderLeaderboard(){
   document.getElementById('s-lb').innerHTML='<h2>🏆 Reyting</h2><p class="mu" style="margin-top:8px">Yuklanmoqda...</p>';this.show('lb');
   let list=[];
   if(sb)try{const{data}=await sb.from('leaderboard').select('*');if(data&&data.length)list=data;}catch(e){}
   if(!list.length)list=[{id:'me',name:escapeHTML(this.state.user.name)+' (Siz)',xp:this.state.user.xp,age_group:this.state.user.ageGroup}];
   else if(!list.find(x=>x.id===this.state.activeId)){list.push({id:this.state.activeId,name:escapeHTML(this.state.user.name)+' (Siz)',xp:this.state.user.xp,age_group:this.state.user.ageGroup});list.sort((a,b)=>b.xp-a.xp);}
   document.getElementById('s-lb').innerHTML=`
     <h2 style="margin-bottom:10px">🏆 Reyting</h2>
     <div class="grid">${list.slice(0,50).map((u,i)=>`<div class="lb ${u.id===this.state.activeId?'me':''}"><div><b>#${i+1}</b> · ${escapeHTML(u.name)} <span class="mu" style="font-size:.7rem">${u.age_group?ageById(u.age_group).label:''}</span></div><div class="tag">${u.xp} XP</div></div>`).join('')}</div>
     <p class="mu ct" style="font-size:.72rem;margin-top:12px">Real Supabase ma’lumotlari</p>`;
   this.show('lb');
 },

 /* -------- ADMIN -------- */
 async renderAdmin(){
   Game.toast('Admin panel xavfsiz server autentifikatsiyasi sozlanmaguncha yopiq.');return;
   const allSkills=[];ACADEMIES.forEach(a=>a.skills.forEach(sk=>allSkills.push(sk)));
   document.getElementById('s-admin').innerHTML=`
     <button class="btn sm gh" onclick="UI.renderProfile()">← Orqaga</button>
     <h2 style="margin:10px 0">🛠 Admin / Kontent</h2>
     <div class="card" style="margin-bottom:10px"><p class="mu" style="font-size:.8rem">Savol Supabase <b>custom_content</b> ga yoziladi, hamma foydalanuvchida ko‘rinadi. To‘liq boshqaruv: Supabase → Table Editor.</p></div>
     <div class="card">
       <h3>Savol qo‘shish</h3>
       <div class="grid" style="margin-top:8px">
         <select class="tx" id="admSk">${allSkills.map(sk=>`<option value="${sk.id}">${sk.name} (${sk.id})</option>`).join('')}</select>
         <input class="tx" id="admLv" type="number" value="1" min="1" max="5">
         <input class="tx" id="admQ" placeholder="Savol">
         <input class="tx" id="admA" placeholder="To‘g‘ri javob">
         <input class="tx" id="admE" placeholder="Izoh (ixtiyoriy)">
         <button class="btn" onclick="UI.admAdd()">➕ Qo‘shish</button>
       </div>
     </div>
     <div class="card" style="margin-top:10px"><b>Jadvallar:</b>
       <ul style="margin:6px 0 0 18px;font-size:.82rem;line-height:1.7">
         <li><b>profiles</b> — foydalanuvchi/ota-ona</li>
         <li><b>skill_progress</b> — mastery, SM-2</li>
         <li><b>activity_log</b> — sessiya, metacog</li>
         <li><b>custom_content</b> — admin savollar</li>
         <li><b>achievements</b> — yutuqlar</li>
         <li><b>diagnostic_results</b> — oldin/keyin</li>
       </ul>
     </div>`;
   this.show('admin');
 },
 async admAdd(){
   const sk=document.getElementById('admSk').value;
   const lv=Number(document.getElementById('admLv').value)||1;
   const q=document.getElementById('admQ').value.trim();
   const a=document.getElementById('admA').value.trim();
   const e=document.getElementById('admE').value.trim();
   if(!q||!a){Game.toast('Savol va javob');return;}
   if(!sb){Game.toast('Supabase yo‘q');return;}
   try{const{error}=await sb.from('custom_content').insert({skill_id:sk,level:lv,prompt:q,answer:a,explanation:e,active:true});if(error){Game.toast('Xato: '+error.message);return;}this.state.customContent.push({skill_id:sk,level:lv,prompt:q,answer:a,explanation:e,active:true});Store.save(this.state);Game.toast('✅ Qo‘shildi');['admQ','admA','admE'].forEach(i=>document.getElementById(i).value='');}catch(err){Game.toast('Xato');}
 },

 /* -------- AI (stub + local explanation) -------- */
 renderAI(){
   document.getElementById('s-ai').innerHTML=`
     <button class="btn sm gh" onclick="UI.renderProfile()">← Orqaga</button>
     <h2 style="margin:10px 0">🤖 AI yordamchi</h2>
     <div class="card" style="margin-bottom:10px">
       <p class="mu" style="font-size:.82rem">AI yordamchi xatolarni tushuntiradi, murakkab mavzuni sodda tushuntiradi, savolga javob beradi. Hozir MVP: mahalliy tushuntirish + LLM API uchun tayyor. <b>API kalitni frontendda saqlamaslik kerak</b> — Supabase Edge Function orqali ulanadi (pastdagi qo‘llanma).</p>
     </div>
     <div class="card">
       <h3>Savol bering</h3>
       <textarea class="tx" id="aiQ" rows="3" placeholder="Masalan: Foiz qanday hisoblanadi?"></textarea>
       <button class="btn" style="margin-top:8px" onclick="UI.aiAsk()">Javob</button>
       <div id="aiAns" style="margin-top:10px"></div>
     </div>`;
   this.show('ai');
 },
 aiAsk(){
   const q=document.getElementById('aiQ').value.trim().toLowerCase();
   if(!q){Game.toast('Savol yozing');return;}
   // Local knowledge base (serverless MVP)
   const kb={
     'foiz':"Foizni hisoblash: (qism/butun)*100. Masalan 20% of 50 = (20/100)*50 = 10.",
     'karra':"Karra jadvali — ko'paytirishni eslab qolish. Har kuni 5 daqiqa mashq qiling.",
     'poytaxt':"Poytaxt — davlatning bosh shahri. Masalan: Fransiya-Parij, Italiya-Rim.",
     'ingliz':"Ingliz tili: har kuni 5 ta yangi so'z + takrorlash = eng samarali usul.",
     'sudu':"Sudoku: har qator, ustun va 3x3 blokda 1–9 raqamlari takrorlanmasligi kerak."
   };
   let ans="Bu savol bo‘yicha hozircha mahalliy bilim bazasida javob yo‘q. To‘liq AI yordamchi uchun Supabase Edge Function + LLM API kaliti qo‘shiladi (pastdagi qo‘llanma). Hozircha mavzu bo‘yicha o‘yin o‘ynab ko‘ring.";
   for(const k in kb)if(q.includes(k)){ans=kb[k];break;}
   document.getElementById('aiAns').innerHTML=`<div class="card"><b>🤖 Javob:</b><p style="margin-top:6px">${ans}</p></div>`;
 }
};

/* ================= DAILY / WEEKLY ================= */
function dailyChallenge(){
 const s=UI.state,ageLimit=ageById(s.user.ageGroup);if(ageLimit.limit>0&&(s.user.screenSeconds||0)>=ageLimit.limit*60){Game.toast('Bugungi ekran vaqti tugadi.');return;}const today=new Date().toISOString().slice(0,10);
 if(s.user.dailyDone===today){Game.toast('Bugun bajarildi ✅');return;}
 const ag=ageById(s.user.ageGroup);
 const pool=[];ACADEMIES.forEach(a=>a.skills.forEach(sk=>{if(sk.ages.includes(ag.id)&&['mc','speed','audio','puzzle'].includes(sk.mech)&&!sk.content?.gen&&Array.isArray(sk.content?.[1])&&sk.content[1].length>=5)pool.push({a,sk});}));
 if(!pool.length){Game.toast('Bu yosh uchun 5 savolli topshiriq topilmadi.');return;}
 const{a,sk}=pool[Math.floor(Math.random()*pool.length)];
 const qs=UI.buildMC(sk,1,5);if(qs.length<5){Game.toast('Topshiriq tayyorlanmadi.');return;}
 UI.currentGame={sk,ac:a,lvl:1,session:{mech:'mc',questions:qs},start:Date.now(),correct:0,wrong:0,idx:0,daily:true};
 UI.renderMC(false);UI.show('game');
}

function weeklyKey(date){
 const d=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));
 const day=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-day);
 const yearStart=new Date(Date.UTC(d.getUTCFullYear(),0,1));
 const week=Math.ceil((((d-yearStart)/86400000)+1)/7);
 return d.getUTCFullYear()+'-W'+String(week).padStart(2,'0');
}
UI.startWeekly=function(){
 const s=this.state,ageLimit=ageById(s.user.ageGroup);if(ageLimit.limit>0&&(s.user.screenSeconds||0)>=ageLimit.limit*60){Game.toast('Bugungi ekran vaqti tugadi.');return;}const key=weeklyKey(new Date());
 if(s.user.weeklyDone===key){Game.toast('Bu haftalik topshiriq bajarilgan.');return;}
 const age=ageById(s.user.ageGroup).id,items=[];
 ACADEMIES.forEach(a=>a.skills.forEach(sk=>{
   if(!sk.ages.includes(age)||!['mc','speed','audio','puzzle'].includes(sk.mech)||!Array.isArray(sk.content?.[1]))return;
   const pairs=this.getPairs(sk,1);
   pairs.forEach(([q,answer])=>{
     const options=makeMCOptions(answer,pairs.map(p=>p[1]),4);
     if(options.length===4)items.push({q:String(q),a:String(answer),options});
   });
 }));
 const questions=shuffle(items).slice(0,10);
 if(questions.length<10){Game.toast('Haftalik challenge uchun yetarli savol mavjud emas.');return;}
 const sk={id:'challenge.weekly',name:'Haftalik challenge',levels:1};
 this.currentGame={sk,ac:ACADEMIES[0],lvl:1,session:{mech:'mc',questions},start:Date.now(),correct:0,wrong:0,idx:0,weekly:true};
 this.renderMC(false);this.show('game');
};

/* ================= BOOT ================= */
(async function boot(){
 let s=Store.load();
 let screenTimeLastTick=Date.now();
 setInterval(()=>{const now=Date.now(),elapsed=Math.floor((now-screenTimeLastTick)/1000);screenTimeLastTick=now;const active=document.querySelector('.screen.on');if(document.visibilityState==='visible'&&active&&active.id!=='s-onb'&&elapsed>0&&elapsed<=30)UI.trackScreenTime(elapsed);},10000);
 document.addEventListener('visibilitychange',()=>{screenTimeLastTick=Date.now();});
 const tg=window.Telegram?.WebApp;
 try{if(tg){tg.ready();tg.expand();if(tg.setHeaderColor)tg.setHeaderColor('#0b1020');}}catch(e){}
 let pid, tgName;
const initData = tg?.initData;
if (initData) {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/functions/v1/verify-telegram`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_ANON,
          "Authorization": `Bearer ${SUPABASE_ANON}`
        },
        body: JSON.stringify({ initData })
      }
    );
    if (!res.ok) throw new Error("verify failed: " + res.status);
    const data = await res.json();
    pid = data.userId;
    tgName = data.name;
  } catch (e) {
    console.warn("Telegram verify failed, fallback", e);
    pid = getDeviceId();
    tgName = null;
  }
} else {
  pid = getDeviceId();
  tgName = null;
}
 if(!s||s.activeId!==pid){s=defaultState(pid);if(tgName)s.user.name=tgName;s.user.parentId=pid;}
 if(tgName&&(!s.user.name||s.user.name==="O'quvchi"))s.user.name=tgName;

 if(sb){
   const r=await Sync.fetchProfile(s.activeId);
   if(r){
     s.user.name=r.name||s.user.name;s.user.role=r.role||s.user.role;
     s.user.ageGroup=r.age_group||s.user.ageGroup;
     s.user.xp=Math.max(s.user.xp,Number(r.xp)||0);
     s.user.streak=Number(r.streak)||s.user.streak;
     s.user.lastDay=r.last_day||s.user.lastDay;
     
     s.user.interests=r.interests||[];
     s.user.screenSeconds=Number(r.screen_seconds_today)||0;
     s.user.screenDate=r.screen_date||s.user.screenDate;
   }
   if(s.user.ageGroup){const sk=await Sync.loadSkills(s.activeId);s.skills={...sk,...s.skills};}
   const cc=await Sync.fetchCustom();s.customContent=cc||[];
   const dh=await Sync.fetchDiagHistory(s.activeId);if(dh.length)s.diagHistory=dh.map(d=>({at:new Date(d.created_at).getTime(),score:d.score_before||0}));
 }
 Store.save(s);UI.state=s;UI.applyAgeUI();

 try{tg?.BackButton?.onClick(()=>{const a=document.querySelector('.screen.on')?.id||'';if(a==='s-game')UI.renderAcademy(UI.currentAcademyId);else if(['s-acad','s-res','s-lb','s-parent','s-admin','s-prof','s-ai'].includes(a))UI.renderDashboard();});}catch(e){}

 if(!s.user.ageGroup)UI.renderOnboarding();else UI.renderDashboard();
})();
