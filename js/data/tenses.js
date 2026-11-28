const tenses = [
/* ================= T1. PRESENT SIMPLE ================= */
{
  id: "T1", name: "Present Simple", uzName: "Hozirgi oddiy zamon",
  level: "B1", color: "#10b981", icon: "🌱",
  difficulty: 1, frequency: "juda yuqori",
  shortDesc: "Odatlar, doimiy harakatlar, o'zgarmas haqiqatlar, his-tuyg'ular (state verbs) va aniq jadvallar uchun",
  timeline: "O'tmish ←——— [ DOIMIY / TAKRORIY ] ———→ Kelajak (vaqt chegarasi yo'q)",
  formula: {
    positive: "I/You/We/They + V1  |  He/She/It + V1(-s/-es)",
    negative: "I/You/We/They + don't + V1  |  He/She/It + doesn't + V1",
    question: "Do + I/you/we/they + V1?  |  Does + he/she/it + V1?",
    shortForm: "do not = don't | does not = doesn't",
    structure: "Darak gapda yordamchi fe'l bo'lmaydi. Faqat He/She/It da fe'lga -s/-es qo'shiladi. Savol va inkorda 'do/does' paydo bo'lishi bilan asosiy fe'ldagi -s/-es tushib qoladi!"
  },
  signalWords: [
    "always (har doim)", "usually (odatda)", "often (tez-tez)", "sometimes (ba'zan)", 
    "rarely / seldom (kamdan-kam)", "never (hech qachon)", "every day/week/month/year", 
    "on Mondays (dushanba kunlari)", "once/twice a week", "generally / normally", "as a rule"
  ],
  useCases: [
    {
      number: 1, title: "Doimiy harakatlar, odatlar va hayot tarzi",
      subtitle: "Muntazam takrorlanadigan ishlar va kundalik rejim",
      icon: "🔁", color: "#10b981",
      description: "Biror ish kecha ham, bugun ham, ertaga ham odat tusiga kirgan bo'lsa yoki insonning doimiy holatini (qayerda yashashi, ishlashi) bildirsa, Present Simple ishlatiladi. E'tibor bering: gap aynan hozirgi soniya haqida emas, balki umumiy davriylik haqida ketadi.",
      keyWords: ["always", "usually", "often", "sometimes", "never", "every day", "on Mondays", "rarely", "seldom"],
      examples: [
        { level: "B1", sentence: "I usually wake up at 7 am.", translation: "Men odatda ertalab soat 7 da uyg'onaman.", note: "'Usually' — kundalik odat", highlight: "wake up" },
        { level: "B1", sentence: "She goes to the gym every Monday and Wednesday.", translation: "U har dushanba va chorshanba sport zaliga boradi.", note: "He/She/It bo'lgani uchun 'go' ga '-es' qo'shildi", highlight: "goes" },
        { level: "B2", sentence: "My father never drinks coffee after 6 pm.", translation: "Otam kechki 6 dan keyin hech qachon kofe ichmaydi.", note: "'Never' o'zi inkor ma'nosini beradi, shuning uchun 'doesn't' ishlatilmaydi", highlight: "drinks" },
        { level: "B2", sentence: "They live in Tashkent, but they work in Chirchik.", translation: "Ular Toshkentda yashashadi, lekin Chirchiqda ishlashadi.", note: "Doimiy yashash va ish joyi", highlight: "live / work" },
        { level: "C1", sentence: "The committee meets every second Tuesday to review the progress.", translation: "Qo'mita taraqqiyotni ko'rib chiqish uchun har ikkinchi seshanba yig'iladi.", note: "Muntazam rasmiy jarayon", highlight: "meets" },
        { level: "C1", sentence: "As a rule, the board does not approve proposals without a financial analysis.", translation: "Qoida tariqasida, kengash moliyaviy tahlilsiz takliflarni tasdiqlamaydi.", note: "'As a rule' — o'rnatilgan tartib", highlight: "does not approve" }
      ]
    },
    {
      number: 2, title: "Ilmiy faktlar va o'zgarmas haqiqatlar",
      subtitle: "Fan, tabiat qonunlari va hammaga ma'lum haqiqatlar",
      icon: "🔬", color: "#3b82f6",
      description: "Ilm-fan isbotlagan qonuniyatlar, geografik va biologik faktlar hamda hech qachon o'zgarmaydigan umumiy haqiqatlar faqat Present Simple da aytiladi.",
      keyWords: ["scientifically", "proven", "in reality", "fact", "nature", "always true"],
      examples: [
        { level: "B1", sentence: "Water boils at 100 degrees Celsius.", translation: "Suv 100 daraja Selsiyda qaynaydi.", note: "Fizika qonuni — har doim o'rinli", highlight: "boils" },
        { level: "B1", sentence: "The sun rises in the east and sets in the west.", translation: "Quyosh sharqdan chiqadi va g'arbdan botadi.", note: "Tabiatning o'zgarmas qonuni", highlight: "rises / sets" },
        { level: "B2", sentence: "Light travels much faster than sound.", translation: "Yorug'lik tovushdan ancha tezroq tarqaladi.", note: "Ilmiy fakt", highlight: "travels" },
        { level: "B2", sentence: "Leaves fall from trees in autumn.", translation: "Kuzda daraxtlardan barglar to'kiladi.", note: "Mavsumiy tabiiy jarayon", highlight: "fall" },
        { level: "C1", sentence: "The human body requires roughly eight hours of sleep to function optimally.", translation: "Inson tanasi optimal ishlashi uchun taxminan sakkiz soat uyqu talab qiladi.", note: "Tibbiy haqiqat", highlight: "requires" },
        { level: "C1", sentence: "Research consistently demonstrates that regular exercise improves cognitive function.", translation: "Tadqiqotlar muntazam mashq qilish miya faoliyatini yaxshilashini izchil ko'rsatadi.", note: "Ilmiy xulosa", highlight: "demonstrates / improves" }
      ]
    },
    {
      number: 3, title: "Holat fe'llari (State Verbs — his-tuyg'u, fikr, egalik)",
      subtitle: "Harakat emas, balki ichki holatni bildiruvchi fe'llar",
      icon: "🧠", color: "#f59e0b",
      description: "Ingliz tilida shunday fe'llar borki, ular jismoniy harakatni emas, insonning fikri, hissiyoti yoki egaligini bildiradi (know, like, want, love, hate, understand, believe, have, need). Ular aynan hozir sodir bo'layotgan bo'lsa ham, Present Continuous da EMAS, faqat Present Simple da ishlatiladi!",
      keyWords: ["know", "want", "need", "like", "love", "hate", "understand", "believe", "remember", "belong"],
      examples: [
        { level: "B1", sentence: "I understand what you mean right now.", translation: "Men hozir nimani nazarda tutayotganingni tushunyapman.", note: "'Hozir' bo'lsa ham 'am understanding' deyilmaydi!", highlight: "understand / mean" },
        { level: "B1", sentence: "She wants a cup of hot tea at the moment.", translation: "U ayni damda bir piyola issiq choy xohlayapti.", note: "'Want' — holat fe'li, -ing olmaydi", highlight: "wants" },
        { level: "B2", sentence: "This expensive car belongs to my uncle.", translation: "Bu qimmatbaho mashina amakimga tegishli.", note: "Egalikni bildiruvchi holat fe'li", highlight: "belongs" },
        { level: "B2", sentence: "Do you remember his phone number?", translation: "Uning telefon raqamini eslaysizmi?", note: "Aqliy holat fe'li", highlight: "remember" },
        { level: "C1", sentence: "Many economists believe that inflation depends heavily on supply chains.", translation: "Ko'pgina iqtisodchilar inflyatsiya ta'minot zanjirlariga kuchli bog'liq deb hisoblashadi.", note: "Fikr va bog'liqlikni bildiruvchi fe'llar", highlight: "believe / depends" },
        { level: "C1", sentence: "The success of this project relies entirely on effective communication.", translation: "Ushbu loyihaning muvaffaqiyati butunlay samarali muloqotga tayanadi.", note: "'Rely' — holat fe'li", highlight: "relies" }
      ]
    },
    {
      number: 4, title: "Aniq jadvallar va kelajakdagi rasmiy tartiblar",
      subtitle: "Transport, dars, kino, samolyot va tadbir jadvallari",
      icon: "📅", color: "#8b5cf6",
      description: "Garchi ish-harakat kelajakda (ertaga, keyingi hafta) sodir bo'lsa ham, agar u shaxsiy reja emas, balki umumiy jadval (timetable), dastur yoki rasmiy tartib asosida belgilangan bo'lsa, Present Simple ishlatiladi.",
      keyWords: ["timetable", "schedule", "tomorrow", "next week", "at 6 pm", "starts", "leaves", "arrives", "opens"],
      examples: [
        { level: "B1", sentence: "The train leaves at 6 pm tomorrow.", translation: "Poyezd ertaga kechki soat 6 da jo'naydi.", note: "Temiryo'l jadvali — kelajak bo'lsa ham Present Simple", highlight: "leaves" },
        { level: "B1", sentence: "Our English lesson starts at 9:00 am on Monday.", translation: "Ingliz tili darsimiz dushanba kuni ertalab 9:00 da boshlanadi.", note: "Dars jadvali", highlight: "starts" },
        { level: "B2", sentence: "The flight from Tashkent to London arrives at 14:30.", translation: "Toshkentdan Londonga uchadigan reys soat 14:30 da yetib keladi.", note: "Aviakompaniya jadvali", highlight: "arrives" },
        { level: "B2", sentence: "What time does the supermarket close tonight?", translation: "Supermarket bugun kechqurun soat nechada yopiladi?", note: "Ish tartibi jadvali", highlight: "does ... close" },
        { level: "C1", sentence: "According to the academic calendar, the new semester commences on September 1st.", translation: "Akademik taqvimga ko'ra, yangi semestr 1-sentabrda boshlanadi.", note: "Rasmiy taqvim sanasi", highlight: "commences" },
        { level: "C1", sentence: "The summit concludes on Friday afternoon with a joint press conference.", translation: "Sammit juma kuni tushdan keyin qo'shma matbuot anjumani bilan yakunlanadi.", note: "Rasmiy tadbir dasturi", highlight: "concludes" }
      ]
    }
  ],
  explanation: "Present Simple — ingliz tilining poydevori. Uni tushunishning eng oson yo'li: u AYNAN HOZIR ko'z o'ngingizda bo'layotgan harakatni emas, balki DOIMIY (odat, fakt, jadval) va ICHKI HOLAT (bilish, xohlash, yoqtirish) harakatlarini ifodalaydi.",
  proTips: [
    "💡 'S' qoidasi: Faqat darak gapda va faqat He/She/It (yoki birlikdagi ot: my friend, the dog) kelganda fe'lga -s/-es qo'shing.",
    "💡 Magnitcha 'DOES': Savol (Does) va inkor (doesn't) gaplarda 'does' paydo bo'lishi bilan asosiy fe'ldagi '-s' ni o'ziga tortib oladi (Does she work? — 'works' EMAS!).",
    "💡 Chastota ravishlari (always, usually, often, never) odatda asosiy fe'ldan OLDIN (I always drink), lekin 'to be' (am/is/are) dan KEYIN keladi (He is always late).",
    "💡 Imlo qoidasi: Fe'l -o, -ch, -sh, -ss, -x bilan tugasa '-es' qo'shiladi (go → goes, watch → watches). Undosh + y bilan tugasa 'y' → 'i' ga aylanadi (study → studies)."
  ],
  commonMistakes: [
    { wrong: "She work in a hospital.", correct: "She works in a hospital.", reason: "3-shaxs birlik (She) — darak gapda fe'lga -s qo'shilishi shart." },
    { wrong: "He don't like coffee.", correct: "He doesn't like coffee.", reason: "He/She/It uchun 'don't' emas, 'doesn't' ishlatiladi." },
    { wrong: "Does she works here?", correct: "Does she work here?", reason: "'Does' bor joyda asosiy fe'lga -s qo'shilmaydi (V1 asl holida qoladi)." },
    { wrong: "I am know the answer.", correct: "I know the answer.", reason: "'Know' (bilmoq) — holat fe'li (state verb), Continuous (-ing) da ishlatilmaydi." },
    { wrong: "He plays always football.", correct: "He always plays football.", reason: "'Always' kabi so'zlar asosiy fe'ldan oldin qo'yiladi." },
    { wrong: "She studys English every day.", correct: "She studies English every day.", reason: "Undosh + y bilan tugagan fe'llarda 'y' tushib, '-ies' qo'shiladi." }
  ],
  compareWith: { 
    tense: "Present Continuous", 
    difference: "Present Simple — doimiy odat va fakt (videokamera emas, fotosurat kabi umumiy holat). Present Continuous — aynan hozirgi daqiqada davom etayotgan jarayon.", 
    example: "I drink tea every morning (Odat - Present Simple) vs I am drinking tea right now (Aynan hozir - Present Continuous)" 
  },
  relatedTenses: ["Present Continuous", "Past Simple", "Future Simple"],
  miniTest: [
    { question: "She ___ (work) in an international bank.", options: ["work", "works", "working", "is work"], correct: 1, explanation: "Ega 'She' (3-shaxs birlik) bo'lgani uchun darak gapda fe'lga -s qo'shiladi: works." },
    { question: "They ___ (not/like) spicy food.", options: ["don't like", "doesn't like", "not like", "aren't liking"], correct: 0, explanation: "Ega 'They' (ko'plik) uchun 'don't + V1' ishlatiladi. 'Like' holat fe'li bo'lgani uchun -ing olmaydi." },
    { question: "___ your brother ___ (speak) German?", options: ["Do / speak", "Does / speaks", "Does / speak", "Is / speaking"], correct: 2, explanation: "'Your brother' = He. Savolda 'Does' ishlatiladi va asosiy fe'l -s siz (speak) yoziladi." },
    { question: "The train to Samarkand ___ (leave) at 7:30 am tomorrow.", options: ["leave", "leaves", "is leave", "left"], correct: 1, explanation: "Poyezd jadvali (timetable) bo'lgani uchun kelajak vaqtga nisbatan ham Present Simple (leaves) ishlatiladi." },
    { question: "I ___ (not/understand) this rule right now.", options: ["am not understanding", "doesn't understand", "don't understand", "not understand"], correct: 2, explanation: "'Understand' — holat fe'li (state verb), shuning uchun 'right now' bo'lsa ham Present Simple (don't understand) ishlatiladi." },
    { question: "My friends ___ (always / be) on time for meetings.", options: ["always are", "are always", "is always", "always be"], correct: 1, explanation: "'Always' so'zi 'to be' (are) fe'lidan KEYIN keladi: are always." }
  ]
},
/* ================= T2. PRESENT CONTINUOUS ================= */
{
  id: "T2", name: "Present Continuous", uzName: "Hozirgi davomiy zamon",
  level: "B1", color: "#3b82f6", icon: "🏃",
  difficulty: 1, frequency: "juda yuqori",
  shortDesc: "Ayni damda davom etayotgan harakatlar, vaqtinchalik holatlar, o'zgarayotgan jarayonlar va aniq kelajak rejalari uchun",
  timeline: "O'tmish ···· [ HOZIRGI DAQIQADA DAVOM ETMOQDA ] ····→ Kelajak (vaqtinchalik jarayon)",
  formula: {
    positive: "I + am + V-ing  |  He/She/It + is + V-ing  |  We/You/They + are + V-ing",
    negative: "I + am not + V-ing  |  He/She/It + isn't + V-ing  |  We/You/They + aren't + V-ing",
    question: "Am + I + V-ing?  |  Is + he/she/it + V-ing?  |  Are + we/you/they + V-ing?",
    shortForm: "I am = I'm | is not = isn't | are not = aren't (Eslatma: 'amn't' degan shakl YO'Q!)",
    structure: "Har doim ikkita qism shart: yordamchi fe'l (am/is/are) + asosiy fe'l (-ing). Ulardan biri tushib qolsa, gap xato bo'ladi!"
  },
  signalWords: [
    "now (hozir)", "right now (aynan hozir)", "at the moment (shu damda)", "currently (hozirda)", 
    "Look! / Listen! (Qara! / Eshit!)", "at present (hozirgi vaqtda)", "this week/month/year", 
    "these days (shu kunlarda)", "temporarily (vaqtincha)", "increasingly / gradually"
  ],
  useCases: [
    {
      number: 1, title: "Ayni damda (nutq paytida) sodir bo'layotgan harakatlar",
      subtitle: "Ko'z o'ngimizda boshlangan va hali tugamagan jarayonlar",
      icon: "⏱️", color: "#3b82f6",
      description: "Gapirayotgan soniyangizda aynan nima sodir bo'layotganini aytish uchun ishlatiladi. Ko'pincha diqqatni tortuvchi 'Look!', 'Listen!', 'Be quiet!' kabi undov so'zlar bilan birga keladi.",
      keyWords: ["now", "right now", "at the moment", "Look!", "Listen!", "Be quiet!", "at present"],
      examples: [
        { level: "B1", sentence: "I am reading a very interesting book right now.", translation: "Men aynan hozir juda qiziqarli kitob o'qiyapman.", note: "Gapirilayotgan paytdagi harakat", highlight: "am reading" },
        { level: "B1", sentence: "Look! It is snowing heavily outside.", translation: "Qara! Tashqarida qattiq qor yog'yapti.", note: "'Look!' — ko'z o'ngimizdagi jarayon", highlight: "is snowing" },
        { level: "B2", sentence: "Be quiet! The baby is sleeping in the next room.", translation: "Tinchlaning! Chaqaloq qo'shni xonada uxlayapti.", note: "Hozirgi daqiqada davom etayotgan holat", highlight: "is sleeping" },
        { level: "B2", sentence: "Listen! Someone is playing the piano upstairs.", translation: "Eshit! Kimdir yuqori qavatda pianino chalyapti.", note: "'Listen!' — eshitilayotgan jarayon", highlight: "is playing" },
        { level: "C1", sentence: "At present, the committee is reviewing the proposed amendments to the legislation.", translation: "Hozirda qo'mita qonunchilikka taklif etilgan o'zgartirishlarni ko'rib chiqmoqda.", note: "Rasmiy joriy jarayon", highlight: "is reviewing" },
        { level: "C1", sentence: "Negotiators are currently drafting a compromise to avert a nationwide strike.", translation: "Muzokarachilar hozirda umummilliy ish tashlashning oldini olish uchun kelishuv loyihasini tuzmoqdalar.", note: "Ayni paytda kechayotgan siyosiy jarayon", highlight: "are ... drafting" }
      ]
    },
    {
      number: 2, title: "Vaqtinchalik holatlar va 'atrofimizdagi' jarayonlar",
      subtitle: "Aynan shu soniyada bo'lmasa ham, shu hafta/oyda davom etayotgan ishlar",
      icon: "⏳", color: "#06b6d4",
      description: "Harakat aynan gapirayotgan daqiqada emas, balki 'shu kunlarda' davom etayotgan bo'lishi mumkin (masalan, kafeda choy ichib o'tirib: 'Men hozir ingliz tilini o'rganyapman' deyish). Asosiy sharti — bu holat VAQTINCHALIK, doimiy emas.",
      keyWords: ["this week", "this month", "these days", "temporarily", "for now", "until"],
      examples: [
        { level: "B1", sentence: "She is living with her aunt this month.", translation: "U bu oy xolasinikida yashamoqda.", note: "Vaqtinchalik yashash joyi (doimiy emas)", highlight: "is living" },
        { level: "B1", sentence: "I am learning Spanish these days.", translation: "Men shu kunlarda ispan tilini o'rganyapman.", note: "Aynan shu soniyada dars qilmayotgan bo'lsa ham, jarayon davom etmoqda", highlight: "am learning" },
        { level: "B2", sentence: "I am staying at a hotel while my apartment is being renovated.", translation: "Kvartiram ta'mirlanayotgan paytda mehmonxonada turibman.", note: "Ta'mir tugaguncha davom etadigan vaqtinchalik holat", highlight: "am staying" },
        { level: "B2", sentence: "He is temporarily working as a barista until he finds a job in IT.", translation: "U IT sohasida ish topmaguncha vaqtincha barista bo'lib ishlamoqda.", note: "'Temporarily' — vaqtinchalik ish", highlight: "is ... working" },
        { level: "C1", sentence: "The company is operating with a reduced workforce due to the ongoing restructuring.", translation: "Kompaniya davom etayotgan qayta qurish tufayli qisqartirilgan ishchi kuchi bilan ishlamoqda.", note: "Vaqtinchalik korporativ holat", highlight: "is operating" },
        { level: "C1", sentence: "For now, the department is functioning under interim leadership pending a permanent appointment.", translation: "Hozircha bo'lim doimiy rahbar tayinlangunga qadar vaqtinchalik boshqaruv ostida faoliyat yuritmoqda.", note: "'For now / interim' — vaqtinchalik tartib", highlight: "is functioning" }
      ]
    },
    {
      number: 3, title: "O'zgarayotgan tendensiyalar va rivojlanayotgan jarayonlar",
      subtitle: "To'xtab turmagan, tobora o'sib yoki o'zgarib borayotgan holatlar",
      icon: "📈", color: "#8b5cf6",
      description: "Jamiyat, texnologiya, narx-navo, ob-havo yoki inson qobiliyatlari asta-sekin o'zgarayotganini ko'rsatish uchun ishlatiladi. Ko'pincha 'get', 'become', 'grow', 'increase', 'change' kabi fe'llar bilan keladi.",
      keyWords: ["increasingly", "gradually", "more and more", "rapidly", "steadily", "getting", "becoming"],
      examples: [
        { level: "B1", sentence: "Your English is getting much better!", translation: "Ingliz tilingiz ancha yaxshilanib bormoqda!", note: "Ijobiy o'zgarish jarayoni", highlight: "is getting" },
        { level: "B2", sentence: "The world's population is increasing rapidly.", translation: "Dunyo aholisi tez sur'atda o'sib bormoqda.", note: "Global o'sish tendensiyasi", highlight: "is increasing" },
        { level: "B2", sentence: "The cost of living is rising steadily in major cities.", translation: "Yirik shaharlarda yashash narxi barqaror o'sib bormoqda.", note: "Iqtisodiy tendensiya", highlight: "is rising" },
        { level: "B2", sentence: "More and more people are shopping online these days.", translation: "Shu kunlarda tobora ko'proq odamlar onlayn xarid qilishmoqda.", note: "'More and more' — o'suvchi tendensiya", highlight: "are shopping" },
        { level: "C1", sentence: "Public attitudes towards renewable energy are gradually shifting.", translation: "Qayta tiklanuvchi energiyaga nisbatan jamoatchilik munosabati asta-sekin o'zgarib bormoqda.", note: "Ijtimoiy siljish", highlight: "are ... shifting" },
        { level: "C1", sentence: "Traditional media are losing ground as consumers are turning to digital platforms.", translation: "Iste'molchilar raqamli platformalarga yuzlanar ekan, an'anaviy OAV o'z mavqeini yo'qotib bormoqda.", note: "Zamonaviy tendensiya", highlight: "are losing / are turning" }
      ]
    },
    {
      number: 4, title: "Aniq kelajak rejalari va 'always' bilan shikoyatlar",
      subtitle: "100% kelishilgan rejalar hamda asabga tegadigan odatlar",
      icon: "📅", color: "#ec4899",
      description: "Bu bo'lim ikkita muhim vazifani bajaradi: (A) Chipta olingan, vaqti va joyi aniq kelishilgan kelajak rejalari (Personal Arrangements); (B) 'Always / constantly' so'zlari bilan kimningdir asabga tegadigan, takroriy odatidan shikoyat qilish.",
      keyWords: ["tomorrow", "tonight", "next week", "this weekend", "always (shikoyat)", "constantly", "forever"],
      examples: [
        { level: "B1", sentence: "I am meeting my dentist tomorrow at 10 am.", translation: "Men ertaga soat 10 da tish shifokori bilan uchrashaman (yozilib qo'yganman).", note: "Oldindan kelishilgan aniq reja", highlight: "am meeting" },
        { level: "B2", sentence: "We are flying to Istanbul next Friday — we already have the tickets.", translation: "Biz kelasi juma Istanbulga uchamiz — chiptalarni olib bo'lganmiz.", note: "100% tayyorgarlik ko'rilgan kelajak", highlight: "are flying" },
        { level: "B2", sentence: "He is always losing his keys!", translation: "U doim kalitlarini yo'qotib yuradi (jonimga tegdi)!", note: "'Always' + Continuous = norozilik va shikoyat", highlight: "is always losing" },
        { level: "B2", sentence: "Why are you constantly interrupting me when I speak?", translation: "Nega gapirayotganimda doim gapimni bo'laverasan?", note: "Asabiylashish va shikoyat ohangi", highlight: "are constantly interrupting" },
        { level: "C1", sentence: "The company is launching its flagship product next quarter.", translation: "Kompaniya kelasi chorakda o'zining asosiy mahsulotini bozorga chiqarmoqda.", note: "Tasdiqlangan korporativ reja", highlight: "is launching" },
        { level: "C1", sentence: "They are continually disputing minor details, which is undermining team morale.", translation: "Ular doimiy ravishda mayda tafsilotlar ustida bahslashaverishadi, bu esa jamoa ruhiyatiga putur yetkazmoqda.", note: "Rasmiy tanqidiy shikoyat", highlight: "are continually disputing" }
      ]
    }
  ],
  explanation: "Present Continuous — harakatning 'jarayon' (process) ekanligini ko'rsatadi. Uni tushunish kaliti: harakat hozir boshlangan, davom etmoqda va hali yakuniga yetmagan (vaqtinchalik). Bundan tashqari, aniq belgilangan shaxsiy kelajak rejalari uchun ham eng tabiiy zamon hisoblanadi.",
  proTips: [
    "🚫 State Verbs taqiqi: His-tuyg'u, fikr va egalik fe'llari (know, want, love, hate, understand, need, believe, belong) '-ing' OLMAYDI ('I am wanting' — XATO!).",
    "🔄 Ikki ma'noli fe'llar (Diqqat!): Ba'zi fe'llar holatni bildirsa Simple, harakatni bildirsa Continuous bo'ladi: 'I think you are right' (Fikrimcha — holat) vs 'I am thinking about my future' (O'ylayapman — aqliy jarayon). 'I have a car' (Egalik) vs 'I am having lunch' (Tushlik qilyapman — harakat).",
    "✍️ Imlo 1 (-e tushishi): Fe'l unlisiz '-e' bilan tugasa, '-e' tushib '-ing' qo'shiladi: make → making, write → writing (Lekin: see → seeing).",
    "✍️ Imlo 2 (Undosh ikkilanishi): Qisqa 1 bo'g'inli fe'l 'undosh + unli + undosh' (CVC) bilan tugasa, oxirgi harf ikkilanadi: run → running, sit → sitting, swim → swimming (w, x, y ikkilanmaydi: snowing, playing).",
    "✍️ Imlo 3 (-ie o'zgarishi): '-ie' bilan tugagan fe'llarda '-ie' → '-y' ga aylanadi: lie → lying, die → dying, tie → tying."
  ],
  commonMistakes: [
    { wrong: "She working in the office now.", correct: "She is working in the office now.", reason: "'am/is/are' yordamchi fe'lini tushirib qoldirish — eng ko'p uchraydigan xato!" },
    { wrong: "I am not understanding this topic.", correct: "I don't understand this topic.", reason: "'Understand' — holat fe'li (state verb), Continuous da ishlatilmaydi." },
    { wrong: "Look! He is runing very fast.", correct: "Look! He is running very fast.", reason: "'Run' (undosh-unli-undosh) fe'lida '-ing' qo'shilganda 'n' harfi ikkilanadi." },
    { wrong: "They are makeing a cake.", correct: "They are making a cake.", reason: "Oxiridagi talaffuz qilinmaydigan '-e' harfi tushib qolishi kerak." },
    { wrong: "He is lieing on the sofa.", correct: "He is lying on the sofa.", reason: "'-ie' bilan tugagan fe'llar '-ying' shakliga o'tadi." },
    { wrong: "I have a meeting, so I go to Tashkent tomorrow.", correct: "I have a meeting, so I am going to Tashkent tomorrow.", reason: "Shaxsiy aniq reja (kelishuv) uchun Present Simple emas, Present Continuous ishlatiladi." }
  ],
  compareWith: { 
    tense: "Present Simple", 
    difference: "Present Simple — doimiy odat, jadval va holat fe'llari. Present Continuous — vaqtinchalik jarayon, ayni damdagi harakat va shaxsiy kelajak rejasi.", 
    example: "I live in Samarkand (Doimiy yashash joyim) vs I am living in Tashkent this month (Vaqtincha shu oyda yashayapman)" 
  },
  relatedTenses: ["Present Simple", "Past Continuous", "Future Continuous"],
  miniTest: [
    { question: "Be quiet! The students ___ (take) an important exam right now.", options: ["take", "are taking", "is taking", "taking"], correct: 1, explanation: "'Right now' va 'students' (ko'plik) bo'lgani uchun: are taking." },
    { question: "I ___ (think) about moving to another city these days.", options: ["think", "am thinking", "thinks", "is thinking"], correct: 1, explanation: "Bu yerda 'think' fikr bildirish emas, balki 'o'ylab yurish jarayoni' (harakat) ma'nosida kelgani uchun Continuous (am thinking) ishlatiladi." },
    { question: "Look at the dog! It ___ (lie) under the tree.", options: ["is lieing", "is lying", "lies", "lying"], correct: 1, explanation: "'Lie' fe'liga -ing qo'shilganda '-ie' harflari '-y' ga aylanadi: is lying." },
    { question: "We ___ (have) dinner with our partners tonight at 8 pm.", options: ["have", "are having", "has", "having"], correct: 1, explanation: "Oldindan kelishilgan shaxsiy reja ('tonight at 8 pm') uchun Present Continuous ishlatiladi." },
    { question: "Why ___ you always ___ (complain) about the weather?", options: ["do / complain", "are / complaining", "is / complaining", "are / complain"], correct: 1, explanation: "'Always' bilan birga kimningdir odatidan shikoyat qilish uchun Present Continuous (are ... complaining) qo'llaniladi." },
    { question: "This expensive watch ___ (belong) to my grandfather.", options: ["is belonging", "belongs", "belong", "are belonging"], correct: 1, explanation: "'Belong' (tegishli bo'lmoq) — sof holat fe'li (state verb), shuning uchun Present Simple (belongs) ishlatiladi." }
  ]
},
/* ================= T3. PRESENT PERFECT ================= */
{
  id: "T3", name: "Present Perfect", uzName: "Hozirgi tugallangan zamon",
  level: "B2", color: "#8b5cf6", icon: "✅",
  difficulty: 3, frequency: "juda yuqori",
  shortDesc: "O'tmishda sodir bo'lgan, lekin natijasi hozirga bog'liq harakatlar, hayotiy tajriba, tugamagan vaqt va 'for/since' bilan davom etayotgan holatlar uchun",
  timeline: "O'tmish (aniq vaqti noma'lum/muhim emas) ══════► [ HOZIRGI NATIJA / TA'SIR ]",
  formula: {
    positive: "I/You/We/They + have + V3(-ed)  |  He/She/It + has + V3(-ed)",
    negative: "I/You/We/They + haven't + V3(-ed)  |  He/She/It + hasn't + V3(-ed)",
    question: "Have + I/you/we/they + V3(-ed)?  |  Has + he/she/it + V3(-ed)?",
    shortForm: "have not = haven't | has not = hasn't | I have = I've | He has = He's (Eslatma: 'He's gone' = He has gone, 'He's going' = He is going)",
    structure: "O'zbek tiliga ko'pincha o'tgan zamon ('qildim', 'ko'rganman') kabi tarjima qilinsa-da, ingliz tilida bu HOZIRGI zamon guruhiga kiradi — chunki u hozirgi holatni tushuntiradi!"
  },
  signalWords: [
    "just (hozirgina)", "already (allaqachon)", "yet (hali / allaqachon - savol va inkorda)", 
    "ever (qachondir)", "never (hech qachon)", "recently / lately (yaqinda / shu kunlarda)", 
    "so far / up to now (hozirgacha)", "for (davomida)", "since (-dan beri)", 
    "today / this week / this year (hali tugamagan vaqt)", "before (ilgari)"
  ],
  useCases: [
    {
      number: 1, title: "Natijasi hozir ko'rinib turgan yangi harakatlar",
      subtitle: "O'tmishdagi ish + Hozirgi natija (Qachon bo'lgani muhim emas!)",
      icon: "🎯", color: "#8b5cf6",
      description: "Ish-harakat o'tmishda tugagan, lekin uning oqibati yoki natijasi aynan HOZIR muhim. Bu yerda vaqtni ('kecha', 'soat 5 da') aytish TAQIQLANADI — faqat natija va 'just, already, yet' so'zlari ishlatiladi.",
      keyWords: ["just", "already", "yet", "recently", "lately"],
      examples: [
        { level: "B1", sentence: "I have lost my keys, so I can't open the door now.", translation: "Men kalitlarimni yo'qotib qo'ydim, shuning uchun hozir eshikni ocha olmayapman.", note: "Natija hozirgi muammoni keltirib chiqardi", highlight: "have lost" },
        { level: "B1", sentence: "She has just finished her homework.", translation: "U hozirgina uy vazifasini tugatdi.", note: "'Just' (hozirgina) — have/has va V3 o'rtasida keladi", highlight: "has just finished" },
        { level: "B2", sentence: "Have you booked the flight tickets yet? — No, I haven't booked them yet.", translation: "Samolyot chiptalarini allaqachon band qildingizmi? — Yo'q, hali band qilmadim.", note: "'Yet' faqat savol va inkor gapning OXIRIDA keladi", highlight: "Have ... booked ... yet / haven't booked ... yet" },
        { level: "B2", sentence: "The government has introduced new measures to tackle inflation.", translation: "Hukumat inflyatsiyani jilovlash uchun yangi choralar joriy etdi.", note: "Yangiliklar va natija hozir amalda", highlight: "has introduced" },
        { level: "C1", sentence: "The audit has uncovered several discrepancies in the annual financial report.", translation: "Audit yillik moliyaviy hisobotda bir qancha nomuvofiqliklarni aniqladi.", note: "Natija hozir ma'lum va muhokamada", highlight: "has uncovered" },
        { level: "C1", sentence: "Recent technological breakthroughs have fundamentally reshaped global communication.", translation: "So'nggi texnologik yutuqlar global muloqotni tubdan o'zgartirib yubordi.", note: "'Recent' — hozirga ta'sir qilayotgan o'zgarish", highlight: "have ... reshaped" }
      ]
    },
    {
      number: 2, title: "Hayotiy tajriba (Life Experience)",
      subtitle: "Hayotingiz davomida biror ishni qilganmisiz yoki yo'qmi?",
      icon: "🌟", color: "#ec4899",
      description: "Inson tug'ilganidan to bugungi kungacha bo'lgan davrdagi tajribalari haqida gapirganda ishlatiladi. Qachon sodir bo'lgani aytilmaydi, chunki inson hali hayot va tajriba davom etmoqda. Ko'pincha 'ever', 'never', 'once/twice' va orttirma daraja (the best...) bilan keladi.",
      keyWords: ["ever", "never", "before", "once", "twice", "many times", "the best ... I have ever"],
      examples: [
        { level: "B1", sentence: "I have never been to Japan, but I really want to go.", translation: "Men hech qachon Yaponiyada bo'lmaganman, lekin borishni juda xohlayman.", note: "Hayotiy tajriba yo'qligi ('never' inkor ma'nosini beradi)", highlight: "have never been" },
        { level: "B1", sentence: "Have you ever tried traditional Uzbek plov?", translation: "Siz hech qachon an'anaviy o'zbek palovini tatib ko'rganmisiz?", note: "'Ever' (qachondir) — savol gaplarda ishlatiladi", highlight: "Have ... ever tried" },
        { level: "B2", sentence: "She has visited more than twenty countries in her life.", translation: "U hayoti davomida yigirmadan ortiq mamlakatga tashrif buyurgan.", note: "Umumiy tajriba soni", highlight: "has visited" },
        { level: "B2", sentence: "This is the most interesting book I have ever read.", translation: "Bu men hayotimda o'qigan eng qiziqarli kitob.", note: "'The most ... + Present Perfect' — oltin qoida!", highlight: "have ever read" },
        { level: "C1", sentence: "Few scholars have examined the long-term psychological impact of remote work.", translation: "Kam sonli olimlar masofaviy ishning uzoq muddatli psixologik ta'sirini o'rganishgan.", note: "Ilmiy sohadagi umumiy tajriba", highlight: "have examined" },
        { level: "C1", sentence: "It is by far the most compelling argument I have encountered on this issue.", translation: "Bu ushbu masala bo'yicha men duch kelgan eng ishonchli dalildir.", note: "Orttirma daraja bilan tajriba ifodasi", highlight: "have encountered" }
      ]
    },
    {
      number: 3, title: "Hali tugamagan vaqt davri (Unfinished Time)",
      subtitle: "Bugun, shu hafta, shu oy, shu yil — hali yakunlanmagan vaqt bo'laklari",
      icon: "📆", color: "#06b6d4",
      description: "Agar siz aytayotgan vaqt bo'lagi (today, this morning, this week, this year) gapirayotgan paytingizda HALI TUGAMAGAN bo'lsa, Present Perfect ishlatiladi. Agar u tugab bo'lgan bo'lsa (masalan, kechqurun turib ertalab haqida gapirsangiz), Past Simple ishlatiladi!",
      keyWords: ["today", "this week", "this month", "this year", "so far", "up to now", "until now"],
      examples: [
        { level: "B1", sentence: "I have drunk three cups of coffee today.", translation: "Men bugun uch piyola kofe ichdim (bugun hali tugamadi, yana ichishim mumkin).", note: "Tugamagan vaqt davri", highlight: "have drunk" },
        { level: "B1", sentence: "We haven't had any rain this week.", translation: "Bu hafta bizda umuman yomg'ir yog'madi.", note: "Hafta hali davom etmoqda", highlight: "haven't had" },
        { level: "B2", sentence: "She has read four books this month.", translation: "U bu oy to'rtta kitob o'qidi.", note: "Oy hali yakunlanmagan", highlight: "has read" },
        { level: "B2", sentence: "We have received over a hundred job applications so far.", translation: "Hozirgacha yuzdan ortiq ishga ariza qabul qildik.", note: "'So far' — hozirgi daqiqagacha bo'lgan natija", highlight: "have received" },
        { level: "C1", sentence: "The company has launched five new products this year, exceeding all projections.", translation: "Kompaniya bu yil barcha prognozlardan oshib, beshta yangi mahsulotni taqdim etdi.", note: "Joriy yil yakunlari", highlight: "has launched" },
        { level: "C1", sentence: "Up to now, the inquiry has failed to establish a conclusive link.", translation: "Hozirgacha surishtiruv ishonchli bog'liqlikni aniqlay olmadi.", note: "'Up to now' — hozirgacha davom etayotgan natija", highlight: "has failed" }
      ]
    },
    {
      number: 4, title: "O'tmishda boshlanib, hozirgacha davom etayotgan holatlar (For / Since)",
      subtitle: "'Qancha vaqtdan beri?' (How long?) savoliga javob",
      icon: "⏳", color: "#f59e0b",
      description: "Biror holat o'tmishda boshlangan va HOZIR HAM davom etmoqda (ayniqsa 'live, work, study, know, have, be' fe'llari bilan). 'FOR' — vaqt oralig'i (5 yil, 2 soat) uchun, 'SINCE' — boshlanish nuqtasi (2018-yil, dushanba, bolalik) uchun ishlatiladi.",
      keyWords: ["for", "since", "how long", "all my life", "for ages"],
      examples: [
        { level: "B1", sentence: "She has lived in Tashkent for five years.", translation: "U Toshkentda besh yildan beri yashaydi (va hozir ham shu yerda yashayapti).", note: "'For' + vaqt miqdori (5 years)", highlight: "has lived" },
        { level: "B1", sentence: "I have had this phone since 2023.", translation: "Bu telefon menda 2023-yildan beri bor.", note: "'Since' + aniq boshlanish yili (2023)", highlight: "have had" },
        { level: "B2", sentence: "I have known him since we were at university together.", translation: "Men uni universitetda birga o'qigan paytimizdan beri bilaman.", note: "'Since' dan keyin o'tgan zamon gapi (Past Simple) kelishi mumkin!", highlight: "have known ... were" },
        { level: "B2", sentence: "How long have you worked at this company?", translation: "Bu kompaniyada qancha vaqtdan beri ishlaysiz?", note: "Davomiylikni so'rash uchun 'How long + Present Perfect'", highlight: "have ... worked" },
        { level: "C1", sentence: "The organization has advocated for human rights since its inception in 1985.", translation: "Tashkilot 1985-yilda tashkil topganidan beri inson huquqlarini himoya qilib kelmoqda.", note: "Rasmiy davomiylik ifodasi", highlight: "has advocated" },
        { level: "C1", sentence: "For decades, economists have debated the root causes of systemic inequality.", translation: "O'n yillar davomida iqtisodchilar tizimli tengsizlikning tub sabablari ustida bahslashib kelishmoqda.", note: "'For decades' — ko'p yillik jarayon", highlight: "have debated" }
      ]
    }
  ],
  explanation: "Present Perfect — o'tmishdagi voqeani HOZIRGI ZAMON bilan bog'laydigan ko'prik. Ingliz tilida gapiruvchi odam uchun bu zamonni tanlashning bitta oltin qoidasi bor: agar gapda 'QACHON?' (kecha, o'tgan yili, soat 3 da) degan savolga javob bo'lmasa va natija hozirga ta'sir qilsa — Present Perfect ishlatiladi.",
  proTips: [
    "🚫 Vaqt taqiqi: 'yesterday, last week, two days ago, in 2015, when I was a child' kabi TUGAGAN vaqt ko'rsatkichlari bilan Present Perfect ISHLATILMAYDI (faqat Past Simple!).",
    "✈️ 'Been' vs 'Gone' tuzog'i: 'He has been to Dubai' = Dubayga borib, QAYTIB KELGAN (tajriba). 'He has gone to Dubai' = Dubayga ketgan va HOZIR O'SHA YERDA (hali qaytmagan).",
    "⏳ 'For' vs 'Since' formulasi: FOR + davomiylik (for 3 days, for 10 years, for a long time) | SINCE + boshlanish nuqtasi (since Monday, since 9 am, since 2020, since I met you).",
    "📍 So'z tartibi: 'just, already, ever, never' yordamchi fe'l (have/has) va asosiy fe'l (V3) O'RTASIDA keladi (I have already done it). 'Yet' esa har doim gap OXIRIDA turadi."
  ],
  commonMistakes: [
    { wrong: "I have seen him yesterday.", correct: "I saw him yesterday.", reason: "'Yesterday' — tugagan o'tmish vaqt, shuning uchun faqat Past Simple (saw) ishlatiladi." },
    { wrong: "She has went to the market.", correct: "She has gone to the market.", reason: "Present Perfect da V2 (went) emas, V3 (gone) ishlatilishi shart." },
    { wrong: "I am living here since 2019.", correct: "I have lived here since 2019.", reason: "O'tmishda boshlanib hozirgacha davom etayotgan holat uchun Present Continuous emas, Present Perfect ishlatiladi." },
    { wrong: "I have known him for 2018.", correct: "I have known him since 2018.", reason: "2018 — bu vaqt oralig'i emas, boshlanish nuqtasi, shuning uchun 'since' kerak." },
    { wrong: "Have you finished your work already? (oddiy savolda)", correct: "Have you finished your work yet?", reason: "Oddiy savol va inkor gaplarda 'already' o'rniga gap oxirida 'yet' ishlatiladi ('already' savolda faqat hayratni bildiradi)." },
    { wrong: "When have you arrived in London?", correct: "When did you arrive in London?", reason: "'When' (qachon?) savoli aniq o'tmish vaqtni so'raydi, shuning uchun har doim Past Simple ishlatiladi!" }
  ],
  compareWith: { 
    tense: "Past Simple", 
    difference: "Present Perfect — natija hozir muhim, vaqt ko'rsatilmaydi (yoki vaqt hali tugamagan). Past Simple — ish-harakat o'tmishda tugagan va vaqti aniq (yesterday, in 2020).", 
    example: "I have broken my leg (Oyog'im singan — hozir gipsda yuribman) vs I broke my leg last winter (O'tgan qishda sindirgan edim — hozir tuzalib ketgan)" 
  },
  relatedTenses: ["Past Simple", "Present Perfect Continuous", "Past Perfect"],
  miniTest: [
    { question: "I ___ (never / see) such a beautiful sunset before.", options: ["never saw", "have never seen", "am never seeing", "had never saw"], correct: 1, explanation: "Hayotiy tajriba ('never ... before') bo'lgani uchun Present Perfect: have never seen." },
    { question: "We ___ (buy) this house three years ago.", options: ["have bought", "bought", "has bought", "buy"], correct: 1, explanation: "'Three years ago' — tugagan aniq o'tmish vaqt, shuning uchun Past Simple (bought) ishlatiladi!" },
    { question: "Sarah isn't at home right now. She ___ to the supermarket.", options: ["has been", "has gone", "went", "is gone"], correct: 1, explanation: "U ketgan va hali qaytib kelmagan ('isn't at home right now'), shuning uchun 'has gone' to'g'ri." },
    { question: "They have been married ___ fifteen years.", options: ["since", "for", "from", "ago"], correct: 1, explanation: "'Fifteen years' — vaqt oralig'i (davomiylik), shuning uchun 'for' ishlatiladi." },
    { question: "___ you ___ (finish) reading the report yet?", options: ["Did / finish", "Have / finished", "Has / finished", "Do / finish"], correct: 1, explanation: "Gap oxirida 'yet' kelgani va ega 'you' bo'lgani uchun: Have you finished." },
    { question: "When ___ the company ___ (launch) its first smartphone?", options: ["has / launched", "did / launch", "have / launched", "was / launch"], correct: 1, explanation: "'When' so'roq so'zi aniq o'tmish vaqtni so'ragani uchun har doim Past Simple (did ... launch) ishlatiladi." }
  ]
},
/* ================= T4. PRESENT PERFECT CONTINUOUS ================= */
{
  id: "T4", name: "Present Perfect Continuous", uzName: "Hozirgi tugallangan davomiy zamon",
  level: "C1", color: "#ec4899", icon: "⏳",
  difficulty: 5, frequency: "o'rta",
  shortDesc: "O'tmishda boshlanib aynan hozirgacha davom etayotgan harakatlarning davomiyligi (How long?) hamda hozirgina to'xtab, izi ko'rinib turgan jarayonlar uchun",
  timeline: "O'tmish (boshlangan) 〰️〰️〰️〰️► [ HOZIRGI DAQIQAGACHA DAVOM ETMOQDA / HOZIRGINA TO'XTADI ]",
  formula: {
    positive: "I/You/We/They + have been + V-ing  |  He/She/It + has been + V-ing",
    negative: "I/You/We/They + haven't been + V-ing  |  He/She/It + hasn't been + V-ing",
    question: "Have + I/you/we/they + been + V-ing?  |  Has + he/she/it + been + V-ing?",
    shortForm: "have not been = haven't been | has not been = hasn't been | I have been = I've been | He has been = He's been",
    structure: "Har doim UCHTA qism bo'lishi shart: (1) have/has + (2) been + (3) V-ing. Bu zamon 'natija sonini' emas, balki 'vaqt va jarayonning uzunligini' ko'rsatadi!"
  },
  signalWords: [
    "for (davomida — for 2 hours)", "since (-dan beri — since morning)", "how long (qancha vaqtdan beri)", 
    "all day / all morning / all week (kun bo'yi / ertalabdan beri)", "lately / recently (shu kunlarda / yaqinda)", 
    "for ages (ancha vaqtdan beri)", "constantly / repeatedly (doimiy ravishda)"
  ],
  useCases: [
    {
      number: 1, title: "O'tmishda boshlanib, hozirgacha davom etayotgan harakatlar",
      subtitle: "Asosiy urg'u harakatning QANCHA VAQT davom etayotganiga qaratiladi",
      icon: "⏱️", color: "#ec4899",
      description: "Ish-harakat o'tmishda boshlangan va gapirilayotgan daqiqada HAM davom etmoqda (yoki kelajakda ham davom etishi mumkin). Bu yerda natija emas, aynan jarayonning davomiyligi ('for 3 hours', 'since 9 am', 'all day') muhim.",
      keyWords: ["for", "since", "all day", "all morning", "how long", "for ages"],
      examples: [
        { level: "B2", sentence: "I have been studying English for three years.", translation: "Men uch yildan beri ingliz tilini o'rganyapman (va hali ham o'rganishda davom etyapman).", note: "Davomiylik va uzluksiz jarayon", highlight: "have been studying" },
        { level: "B2", sentence: "How long have you been waiting for the bus?", translation: "Avtobusni qancha vaqtdan beri kutyapsiz?", note: "'How long' savoli bilan harakat fe'llari doim Continuous da keladi", highlight: "have ... been waiting" },
        { level: "C1", sentence: "She has been working on this research paper since early January.", translation: "U yanvar oyining boshidan beri ushbu ilmiy maqola ustida ishlamoqda.", note: "'Since' + boshlanish nuqtasi", highlight: "has been working" },
        { level: "C1", sentence: "The researchers have been investigating the causes of the disease for over a decade.", translation: "Tadqiqotchilar o'n yildan ortiq vaqt davomida kasallikning sabablarini o'rganib kelishmoqda.", note: "Uzoq muddatli ilmiy jarayon", highlight: "have been investigating" },
        { level: "C1", sentence: "They have been negotiating the terms for weeks, yet no consensus has been reached.", translation: "Ular haftalardan beri shartlarni muzokara qilishmoqda, ammo hali bir to'xtamga kelinmadi.", note: "Davom etayotgan jarayon vs tugallanmagan natija", highlight: "have been negotiating" }
      ]
    },
    {
      number: 2, title: "Hozirgina to'xtagan, lekin izi (natijasi) ko'rinib turgan harakatlar",
      subtitle: "Harakat tugagan bo'lsa ham, uning belgisi hozir ko'z o'ngimizda",
      icon: "💧", color: "#06b6d4",
      description: "Bu holatda ko'pincha 'for' yoki 'since' ishlatilmaydi! Harakat bir necha daqiqa oldin tugagan, lekin biz hozirgi vaziyatga qarab ('Yer ho'l', 'Qo'llaring kir', 'Nafas olishing og'ir') nima sodir bo'lganini tushunamiz.",
      keyWords: ["lately", "recently", "look at...", "why are you..."],
      examples: [
        { level: "B2", sentence: "Look! The ground is completely wet. It has been raining.", translation: "Qara! Yer butunlay ho'l. Yomg'ir yog'ibdi (hozirgina to'xtagan, izi ko'rinib turibdi).", note: "Ko'rinib turgan jismoniy iz", highlight: "has been raining" },
        { level: "B2", sentence: "Her eyes are red and swollen. She has been crying.", translation: "Uning ko'zlari qizargan va shishgan. U yig'labdi.", note: "Hozirgi tashqi ko'rinishning sababi", highlight: "has been crying" },
        { level: "B2", sentence: "Why are your clothes covered in paint? — I have been painting the kitchen.", translation: "Nega kiyimlaring bo'yoqqa belangan? — Oshxonani bo'yayotgan edim.", note: "Hozirgina tugagan jarayon izi", highlight: "have been painting" },
        { level: "C1", sentence: "The room smells strongly of fresh paint because they have been redecorating all weekend.", translation: "Xonadan yangi bo'yoq hidi anqib turibdi, chunki ular dam olish kunlari ta'mirlash ishlarini olib borishdi.", note: "Hissiy natija (hid) orqali jarayonni tushuntirish", highlight: "have been redecorating" },
        { level: "C1", sentence: "The athletes look utterly exhausted; they have been training intensively for the championship.", translation: "Sportchilar nihoyatda charchagan ko'rinadi; ular chempionat uchun qattiq mashq qilishgan.", note: "Hozirgi charchoqning sababi", highlight: "have been training" }
      ]
    },
    {
      number: 3, title: "Vaqtinchalik va o'zgaruvchan takroriy harakatlar (Lately / Recently)",
      subtitle: "Shu kunlarda odat tusiga kirgan vaqtinchalik jarayonlar",
      icon: "🔄", color: "#8b5cf6",
      description: "Doimiy odat (Present Simple) emas, balki aynan 'so'nggi kunlarda/haftalarda' takrorlanib turgan vaqtinchalik harakatlarni tasvirlash uchun ishlatiladi.",
      keyWords: ["lately", "recently", "this month", "these past few weeks"],
      examples: [
        { level: "B2", sentence: "I haven't been sleeping very well lately due to stress.", translation: "Stress tufayli shu kunlarda unchalik yaxshi uxlay olmayapman.", note: "'Lately' bilan vaqtinchalik o'zgarish", highlight: "haven't been sleeping" },
        { level: "B2", sentence: "She has been going to the gym every morning this month.", translation: "U bu oy har kuni ertalab sport zaliga qatnamoqda.", note: "Shu oy davomidagi takroriy jarayon", highlight: "has been going" },
        { level: "C1", sentence: "More consumers have been switching to electric vehicles in recent months.", translation: "So'nggi oylarda ko'proq iste'molchilar elektromobillarga o'tmoqdalar.", note: "Yaqin o'tmishdan hozirgacha davom etayotgan tendensiya", highlight: "have been switching" },
        { level: "C1", sentence: "The central bank has been gradually raising interest rates to curb inflation.", translation: "Markaziy bank inflyatsiyani jilovlash uchun foiz stavkalarini bosqichma-bosqich oshirib kelmoqda.", note: "Takrorlanuvchi iqtisodiy jarayon", highlight: "has been ... raising" }
      ]
    },
    {
      number: 4, title: "Asabga tegadigan takroriy holatlar (Tanqid va shikoyat)",
      subtitle: "Uzoq vaqtdan beri davom etib, sabr kosasini to'ldirgan harakatlar",
      icon: "😤", color: "#f59e0b",
      description: "Kimningdir o'tmishdan hozirgacha tinmay takrorlayotgan va asabga tegadigan harakatidan shikoyat qilish yoki tanqid bildirish uchun ishlatiladi.",
      keyWords: ["constantly", "repeatedly", "continually", "always", "for months"],
      examples: [
        { level: "B2", sentence: "He has been constantly interrupting me during every single meeting!", translation: "U har bir yig'ilishda doimiy ravishda gapimni bo'lib kelyapti!", note: "Norozilik va shikoyat ohangi", highlight: "has been constantly interrupting" },
        { level: "C1", sentence: "He has been repeatedly missing deadlines, which is undermining the team's credibility.", translation: "U doimiy ravishda muddatlarni o'tkazib yubormoqda, bu esa jamoaning ishonchliligiga putur yetkazmoqda.", note: "Rasmiy tanqidiy shikoyat", highlight: "has been repeatedly missing" },
        { level: "C1", sentence: "Employees have been complaining about the outdated software for months without any response.", translation: "Xodimlar oylar davomida eskirgan dasturiy ta'minotdan shikoyat qilib kelishmoqda, ammo javob yo'q.", note: "Uzoq muddatli shikoyat", highlight: "have been complaining" },
        { level: "C1", sentence: "Critics have been arguing for years that the policy is fundamentally flawed.", translation: "Tanqidchilar yillar davomida ushbu siyosat tubdan nuqsonli ekanligini ta'kidlab kelmoqdalar.", note: "Davomli tanqid", highlight: "have been arguing" }
      ]
    }
  ],
  explanation: "Present Perfect Continuous — bu 'VAQT + JARAYON' zamoni. Agar siz ishning necha marta bajarilganini yoki tayyor natijasini (3 ta xat yozdim) emas, balki u ish bilan QANCHA VAQT band bo'lganingizni (2 soatdan beri xat yozyapman) yoki hozirgi charchoq/izning sababini aytmoqchi bo'lsangiz, aynan shu zamonni tanlang.",
  proTips: [
    "🚫 State Verbs taqiqi: 'know, have (egalik), be, like, want, understand, believe' kabi holat fe'llari Present Perfect Continuous da HECH QACHON ishlatilmaydi! Ularning o'rniga Present Perfect ishlatiladi: 'I have known him for 5 years' ('have been knowing' — XATO!).",
    "🔢 Miqdor (How many/much) vs Davomiylik (How long): Agar gapda 'nechta / qancha' (3 ta kitob, 5 km, 10 marta) soni kelsa, faqat Present Perfect ishlatiladi: 'I have read 3 books' (Tugagan natija). Agar 'qancha vaqt' kelsa — Present Perfect Continuous: 'I have been reading for 3 hours' (Jarayon).",
    "🔄 'Live' va 'Work' istisnosi: 'live' (yashamoq) va 'work' (ishlamoq) fe'llarini 'for/since' bilan ikkala zamonda ham deyarli bir xil ma'noda ishlatish mumkin: 'I have lived here for 5 years' = 'I have been living here for 5 years'.",
    "⚠️ 'Been' ni unutmang: Ko'p o'quvchilar 'I have working' deb 'been' so'zini tushirib qoldirishadi — 'been' bu zamonning yuragi!"
  ],
  commonMistakes: [
    { wrong: "I have been knowing my best friend since 2015.", correct: "I have known my best friend since 2015.", reason: "'Know' — holat fe'li (state verb), '-ing' olmaydi, shuning uchun Present Perfect kerak." },
    { wrong: "She has been writing five emails this morning.", correct: "She has written five emails this morning.", reason: "Aniq son/miqdor ('five emails') tugagan natijani bildiradi — Present Perfect ishlatiladi." },
    { wrong: "They have working in this company for two years.", correct: "They have been working in this company for two years.", reason: "'have/has' dan keyin albatta 'been' qo'yilishi shart!" },
    { wrong: "I am studying English for three years.", correct: "I have been studying English for three years.", reason: "O'tmishda boshlanib hozirgacha davom etayotgan harakat ('for 3 years') uchun Present Continuous emas, Present Perfect Continuous kerak." },
    { wrong: "How long have you been having this car?", correct: "How long have you had this car?", reason: "'Have' (egalik ma'nosida) holat fe'li hisoblanadi va '-ing' olmaydi." }
  ],
  compareWith: { 
    tense: "Present Perfect", 
    difference: "Present Perfect Continuous — JARAYON va DAVOMIYLIK (How long? — Qancha vaqtdan beri?). Present Perfect — NATIJA va MIQDOR (How many/much? — Nechta/qancha bajarildi?).", 
    example: "I have been painting the room all morning (Jarayon — qo'llarim bo'yoq, hali tugamadi) vs I have painted two walls (Natija — ikkita devor tayyor bo'ldi)" 
  },
  relatedTenses: ["Present Perfect", "Past Perfect Continuous", "Present Continuous"],
  miniTest: [
    { question: "She is out of breath because she ___ (run) in the park.", options: ["has run", "has been running", "is running", "ran"], correct: 1, explanation: "Hozirgi jismoniy holatning ('out of breath') sababi yaqinda tugagan jarayon bo'lgani uchun: has been running." },
    { question: "I ___ (read) forty pages of this novel so far.", options: ["have been reading", "have read", "am reading", "read"], correct: 1, explanation: "Gapda aniq miqdor ('forty pages') va tugagan natija berilgani uchun Present Perfect (have read) ishlatiladi!" },
    { question: "How long ___ they ___ (own) this restaurant?", options: ["have / been owning", "have / owned", "did / own", "are / owning"], correct: 1, explanation: "'Own' (egalik qilmoq) — holat fe'li (state verb), shuning uchun 'How long' bo'lsa ham Present Perfect (have owned) ishlatiladi." },
    { question: "My hands are dirty because I ___ (repair) my bicycle all afternoon.", options: ["repaired", "have been repairing", "am repairing", "have repaired"], correct: 1, explanation: "'All afternoon' (davomiylik) va qo'llarning kirligi (ko'rinib turgan iz) — Present Perfect Continuous: have been repairing." },
    { question: "We ___ (wait) for the manager since 9 o'clock, and he still isn't here.", options: ["are waiting", "waited", "have been waiting", "have waited"], correct: 2, explanation: "O'tmishda ('since 9 o'clock') boshlanib hozirgacha davom etayotgan harakat fe'li: have been waiting." },
    { question: "It ___ (snow) non-stop for three days now!", options: ["is snowing", "snowed", "has been snowing", "snows"], correct: 2, explanation: "Uzluksiz davomiylik ('non-stop for three days') uchun Present Perfect Continuous: has been snowing." }
  ]
},
/* ================= T5. PAST SIMPLE ================= */
{
  id: "T5", name: "Past Simple", uzName: "O'tgan oddiy zamon",
  level: "B1", color: "#f59e0b", icon: "📜",
  difficulty: 2, frequency: "juda yuqori",
  shortDesc: "O'tmishda aniq vaqtda tugagan tugallangan harakatlar, ketma-ket sodir bo'lgan voqealar zanjiri va o'tmishdagi takroriy odatlar uchun",
  timeline: "O'tmish (aniq vaqtda sodir bo'lgan va TUGAGAN) ───●─── [ TUGALLANGAN ]",
  formula: {
    positive: "S + V2 (To'g'ri fe'llarga -ed, noto'g'ri fe'llarga 2-ustun - irregular verbs)",
    negative: "S + didn't (did not) + V1 (Asosiy fe'l o'zining 1-shakliga qaytadi!)",
    question: "Did + S + V1? (Savolda ham fe'l doim 1-shaklda bo'ladi!)",
    shortForm: "did not = didn't (Eslatma: 'didn't' barcha shaxslar — I, you, he, she, we, they uchun bir xil ishlatiladi)",
    structure: "O'tmishdagi vaqt nuqtasi aniq ko'rsatilgan yoki gap kontekstidan tushunarli bo'lgan holatlarda ishlatiladigan asosiy zamon."
  },
  signalWords: [
    "yesterday (kecha)", "last week/month/year (o'tgan hafta/oy/yil)", "ago (-dan oldin — 3 days ago)", 
    "in 2010 / in the 1990s (aniq o'tmish yillari)", "then (keyin / o'sha paytda)", 
    "when I was a child (bolaligimda)", "just now / a moment ago (ozgina oldin)"
  ],
  useCases: [
    {
      number: 1, title: "O'tmishda aniq vaqtda sodir bo'lib tugagan harakatlar",
      subtitle: "Qachon sodir bo'lgani aniq ko'rsatilgan voqealar",
      icon: "📅", color: "#f59e0b",
      description: "Harakat o'tmishda boshlangan, o'sha o'tmishning o'zida to'laqonli tugagan va uning vaqti aniq ko'rsatilgan (yesterday, last week, 2015, etc.). Hozirgi zamon bilan hech qanday aloqasi yo'q.",
      keyWords: ["yesterday", "last night", "in 2015", "two days ago", "when"],
      examples: [
        { level: "B1", sentence: "I visited my grandmother yesterday afternoon.", translation: "Men kecha tushdan keyin buvimnikiga bordim.", note: "Aniq o'tmish vaqt — yesterday", highlight: "visited" },
        { level: "B1", sentence: "She didn't come to the office last Monday.", translation: "U o'tgan dushanba kuni idoraga kelmadi.", note: "Inkor shakl: didn't + V1 (come)", highlight: "didn't come" },
        { level: "B2", sentence: "The company was founded in 1995 and expanded rapidly.", translation: "Kompaniya 1995-yilda tashkil topdi va tez sur'atda kengaydi.", note: "Tarixiy aniq sana — 1995", highlight: "was founded / expanded" },
        { level: "C1", sentence: "The administration introduced the policy in response to mounting pressure, though it ultimately failed.", translation: "Ma'muriyat kuchayib borayotgan bosimga javoban siyosatni joriy qildi, garchi u oxir-oqibat muvaffaqiyatsizlikka uchragan bo'lsa ham.", note: "O'tmishda yuz berib yakunlangan rasmiy jarayon", highlight: "introduced / failed" }
      ]
    },
    {
      number: 2, title: "O'tmishdagi ketma-ket voqealar zanjiri (Storytelling)",
      subtitle: "Bir-birining ortidan sodir bo'lgan voqealar",
      icon: "🔗", color: "#06b6d4",
      description: "Hikoya qilganda, ertak aytganda yoki sodir bo'lgan voqeani ketma-ket tasvirlaganda faqat Past Simple ishlatiladi: 'U keldi, eshikni ochdi, o'tirdi va gapira boshladi'.",
      keyWords: ["first", "then", "after that", "suddenly", "next", "finally"],
      examples: [
        { level: "B1", sentence: "He woke up, took a quick shower, and left the house.", translation: "U uyg'ondi, tezda dush qabul qildi va uydan chiqib ketdi.", note: "Uchta ketma-ket o'tmish harakati", highlight: "woke up / took / left" },
        { level: "B2", sentence: "She opened the envelope, read the letter, and smiled.", translation: "U konvertni ochdi, xatni o'qidi va jilmaydi.", note: "Voqealar zanjiri", highlight: "opened / read / smiled" },
        { level: "C1", sentence: "The detective entered the room, examined the clues, and immediately identified the suspect.", translation: "Detektiv xonaga kirdi, dalillarni ko'zdan kechirdi va darhol gumonlanuvchini aniqladi.", note: "Ketma-ket professional harakatlar", highlight: "entered / examined / identified" },
        { level: "C1", sentence: "The committee reviewed the proposal, debated the budget, and ultimately rejected the motion.", translation: "Qo'mita taklifni ko'rib chiqdi, budjetni muhokama qildi va oxir-oqibat loyihani rad etdi.", note: "Rasmiy voqealarketma-ketligi", highlight: "reviewed / debated / rejected" }
      ]
    },
    {
      number: 3, title: "O'tmishdagi takroriy odatlar va holatlar",
      subtitle: "O'tmishda doimiy bo'lgan, lekin hozir mavjud bo'lmagan odatlar",
      icon: "🔁", color: "#8b5cf6",
      description: "O'tmishda ma'lum bir davr mobaynida muntazam ravishda takrorlanib turgan odatlar (often, always, every day bilan yoki 'used to' ma'nosida) uchun ishlatiladi.",
      keyWords: ["when I was young", "in those days", "always", "often", "used to"],
      examples: [
        { level: "B1", sentence: "When I was a child, I played football every single day.", translation: "Bolaligimda men har kuni tinmay futbol o'ynardim.", note: "O'tmishdagi bolalik odati", highlight: "played" },
        { level: "B2", sentence: "In those days, people wrote handwritten letters instead of emails.", translation: "O'sha paytlarda odamlar elektron pochta o'rniga qo'lda yozilgan xatlar yozishardi.", note: "O'tmishdagi turmush tarzi", highlight: "wrote" },
        { level: "B2", sentence: "She always walked to school when she lived in the village.", translation: "U qishloqda yashagan paytida maktabga doim piyoda borardi.", note: "O'tmishdagi doimiy holat", highlight: "walked" },
        { level: "C1", sentence: "Before the digital era, researchers relied primarily on physical archives for data collection.", translation: "Raqamli davrdan oldin tadqiqotchilar ma'lumot to'plash uchun asosan jismoniy arxivlarga tayanardilar.", note: "Tarixiy odat / yondashuv", highlight: "relied" }
      ]
    },
    {
      number: 4, title: "Tarixiy faktlar va olamshumul voqealar",
      subtitle: "Insoniyat tarixidagi o'zgarmas o'tmish sanalari",
      icon: "🏛️", color: "#ef4444",
      description: "Vafot etgan shaxslar haqida gapirganda yoki insoniyat tarixida sodir bo'lgan o'zgarmas tarixiy voqealarni bayon qilishda Past Simple qonuniyat sifatida ishlatiladi.",
      keyWords: ["in 1945", "centuries ago", "historically", "born", "died"],
      examples: [
        { level: "B1", sentence: "The Second World War ended in 1945.", translation: "Ikkinchi jahon urushi 1945-yilda tugadi.", note: "Tarixiy fakt", highlight: "ended" },
        { level: "B2", sentence: "Albert Einstein developed the theory of relativity.", translation: "Albert Eynshteyn nisbiylik nazariyasini ishlab chiqqan.", note: "Tarixiy shaxs va uning ishi (u vafot etgan)", highlight: "developed" },
        { level: "B2", sentence: "The Berlin Wall fell in 1989, reshaping European history.", translation: "Berlin devori 1989-yilda qulab, Yevropa tarixini o'zgartirib yubordi.", note: "Tarixiy burilish nuqtasi", highlight: "fell / reshaping" },
        { level: "C1", sentence: "The Industrial Revolution fundamentally transformed global economic structures in the 19th century.", translation: "Sanoat inqilobi 19-asrda global iqtisodiy tuzilmalarni tubdan o'zgartirib yubordi.", note: "Tarixiy global davr", highlight: "transformed" }
      ]
    }
  ],
  explanation: "Past Simple — bu 'TUGAGAN O'TMISH' zamoni. Uni tanlashning asosiy mezoni: voqea o'tmishda sodir bo'ldi, o'sha yerda qoldi va uning aniq vaqti (yoki kontekstdagi vaqti) mavjud. Hozirgi zamon bilan hech qanday bog'liqligi yo'q.",
  proTips: [
    "🧠 Noto'g'ri fe'llar jadvali (Irregular Verbs): Past Simple'da muvaffaqiyat qozonish uchun eng ko'p ishlatiladigan 100 ta noto'g'ri fe'lning V2 shaklini (go→went, see→saw, buy→bought) yod bilish shart!",
    "⚠️ 'DID' tuzog'i: Inkor (didn't) va so'roq (Did...) gaplarda 'did' yordamchi fe'li kelishi bilan asosiy fe'l darhol o'zining boshlang'ich 1-shakliga (V1) qaytadi: 'Did you went?' — XATO! 'Did you go?' — TO'G'RI!",
    "🆚 Past Simple vs Present Perfect: Agar gapda 'yesterday, last year, in 2010' kabi aniq o'tmish vaqt kelsa, u yerda PRESENT PERFECT HECH QACHON ISHLATILMAYDI — faqat Past Simple!",
    "✍️ Imlo qoidasi (To'g'ri fe'llar): Oxiri '-e' bilan tugagan fe'lga faqat '-d' qo'shiladi (love → loved). Undosh + 'y' bilan tugasa, 'y' tushib '-ied' bo'ladi (study → studied)."
  ],
  commonMistakes: [
    { wrong: "I did went to the museum yesterday.", correct: "I went to the museum yesterday.", reason: "'did' va V2 (went) bir gapda ikkita o'tmish ko'rsatkichi sifatida birga KELMAYDI. Faqat 'I went' yoki 'I didn't go'." },
    { wrong: "She didn't came to the meeting.", correct: "She didn't come to the meeting.", reason: "Inkor gapda 'didn't' dan keyin fe'l 1-shaklda (come) turishi kerak." },
    { wrong: "Did you saw that movie last night?", correct: "Did you see that movie last night?", reason: "Savol gapda 'Did' kelgani uchun asosiy fe'l 'see' bo'lishi shart ('saw' emas)." },
    { wrong: "I have bought this car two years ago.", correct: "I bought this car two years ago.", reason: "'Two years ago' aniq o'tmish vaqtni ko'rsatadi, shuning uchun Present Perfect emas, Past Simple (bought) kerak." },
    { wrong: "Shakespeare has written many famous plays.", correct: "Shakespeare wrote many famous plays.", reason: "Shekspir vafot etgan (tarixiy shaxs), shuning uchun uning harakatlari faqat Past Simple da beriladi." }
  ],
  compareWith: { 
    tense: "Present Perfect", 
    difference: "Past Simple — o'tmishdagi aniq vaqt va tugagan harakat (Vaqt muhim). Present Perfect — hozirgi kundagi natija va tajriba (Vaqt noma'lum/muhim emas).", 
    example: "I lost my keys yesterday (Kecha yo'qotgan edim — Past Simple) vs I have lost my keys (Kalitni yo'qotib qo'yganman, shuning uchun hozir uyga kira olmayapman — Present Perfect)" 
  },
  relatedTenses: ["Present Perfect", "Past Continuous", "Past Perfect"],
  miniTest: [
    { question: "I ___ (buy) a new smartphone last weekend.", options: ["have bought", "bought", "buy", "did bought"], correct: 1, explanation: "'Last weekend' aniq o'tmish vaqtini ko'rsatgani uchun V2 shaklidagi 'bought' ishlatiladi." },
    { question: "Why ___ you ___ (not / attend) the conference yesterday?", options: ["did / not attend", "do / not attend", "were / not attend", "did / not attended"], correct: 0, explanation: "O'tgan zamon inkor savoli: 'Did + S + not + V1' → Did you not attend (didn't attend)." },
    { question: "Mozart ___ (compose) more than 600 pieces of music.", options: ["has composed", "composed", "composes", "was composing"], correct: 1, explanation: "Motsart tarixiy shaxs va uning ijodi o'tmishda tugagan, shuning uchun Past Simple (composed) to'g'ri." },
    { question: "When I was young, we ___ (live) in a small wooden house.", options: ["have lived", "lived", "are living", "live"], correct: 1, explanation: "O'tmishdagi holat va davr ('When I was young') uchun Past Simple (lived) ishlatiladi." },
    { question: "She ___ (finish) her university degree two years ago.", options: ["has finished", "finishes", "finished", "is finishing"], correct: 1, explanation: "'Two years ago' so'zi aniq o'tmishni bildiradi: finished." },
    { question: "___ she ___ (lock) the front door before leaving?", options: ["Did / lock", "Has / locked", "Does / lock", "Was / locking"], correct: 0, explanation: "O'tmishdagi bir martalik harakatni so'rash uchun 'Did' yordamchi fe'li va V1 (lock) qo'llanadi." }
  ]
},
/* ================= T6. PAST CONTINUOUS ================= */
{
  id: "T6", name: "Past Continuous", uzName: "O'tgan davomiy zamon",
  level: "B2", color: "#06b6d4", icon: "🎬",
  difficulty: 2, frequency: "yuqori",
  shortDesc: "O'tmishda ma'lum bir aniq daqiqada davom etayotgan jarayonlar, Past Simple to'satdan buzib kirgan 'fon' harakatlari va parallel sodir bo'lgan voqealar uchun",
  timeline: "O'tmish (o'sha paytda davom etayotgan jarayon) 〰️〰️⏱️〰️〰️ [ O'TMISHDA ]",
  formula: {
    positive: "I/He/She/It + was + V-ing  |  We/You/They + were + V-ing",
    negative: "I/He/She/It + wasn't + V-ing  |  We/You/They + weren't + V-ing",
    question: "Was + I/he/she/it + V-ing?  |  Were + we/you/they + V-ing?",
    shortForm: "was not = wasn't | were not = weren't",
    structure: "Har doim ikkita asosiy qismdan iborat: (1) was / were yordamchi fe'li + (2) asosiy fe'lga qo'shilgan '-ing'. O'tmishdagi zamonaviy 'kadrlarni' jonlantirib ko'rsatish uchun xizmat qiladi."
  },
  signalWords: [
    "at 8 pm yesterday (kecha soat 8 da)", "at that time (o'sha paytda)", "this time last week (o'tgan hafta shu vaqtda)", 
    "all day yesterday (kecha kun bo'yi)", "while (paytida / -guncha)", "when (qachonki)", "as (chog'ida / -ayotganda)"
  ],
  useCases: [
    {
      number: 1, title: "O'tmishda ma'lum bir aniq vaqtda davom etayotgan jarayon",
      subtitle: "Kecha soat 19:00 da yoki kun bo'yi to'xtamay davom etgan ishlar",
      icon: "⏰", color: "#06b6d4",
      description: "Harakat o'tmishda boshlangan va ko'rsatilgan aniq vaqt nuqtasida (masalan, 'at 5 pm yesterday' yoki 'all night long') hali tugamay, jarayonda bo'lgan.",
      keyWords: ["at 8 pm yesterday", "at that time", "this time yesterday", "all morning"],
      examples: [
        { level: "B1", sentence: "At 8 pm yesterday, I was watching an exciting movie.", translation: "Kecha soat 20:00 da men qiziqarli kino ko'rayotgan edim.", note: "O'tmishdagi aniq daqiqadagi jarayon", highlight: "was watching" },
        { level: "B2", sentence: "This time last week, we were lying on a sunny beach in Dubai.", translation: "O'tgan hafta shu vaqtda biz Dubaydagi quyoshli plyajda yotgan edik.", note: "O'tmishdagi muayyan vaqt manzarasi", highlight: "were lying" },
        { level: "B2", sentence: "She was studying in the library all day yesterday.", translation: "U kecha kun bo'yi kutubxonada dars tayyorlayotgan edi.", note: "'All day yesterday' — o'tmishdagi uzoq davomiy jarayon", highlight: "was studying" },
        { level: "C1", sentence: "At a time when the global economy was contracting, the government was cutting public spending.", translation: "Jahon iqtisodiyoti qisqarayotgan bir paytda hukumat davlat xarajatlarini qisqartirayotgan edi.", note: "Rasmiy o'tmish fon jarayoni", highlight: "was contracting / was cutting" }
      ]
    },
    {
      number: 2, title: "Fon harakati (Past Continuous) va to'satdan sodir bo'lgan voqea (Past Simple)",
      subtitle: "Katta jarayon ketayotganda to'satdan sodir bo'lgan to'qnashuv",
      icon: "🎭", color: "#8b5cf6",
      description: "Bu o'zbek tilidagi eng mashhur qoliplardan biri: 'Men ovqat qilib tursam (fon), telefon jiringlab qoldi (to'satdan)'. Uzun, davom etayotgan fon harakat — Past Continuous, uni to'satdan to'xtatib yuborgan qisqa harakat — Past Simple.",
      keyWords: ["when", "while", "as", "suddenly"],
      examples: [
        { level: "B1", sentence: "I was watching TV when my friend called me.", translation: "Do'stim qo'ng'iroq qilganida (to'satdan) men televizor ko'rayotgan edim (fon).", note: "Fon harakat (was watching) + qisqa voqea (called)", highlight: "was watching / called" },
        { level: "B2", sentence: "While I was walking in the park, it suddenly started to rain.", translation: "Parkda sayr qilib yurgan vaqtimda (fon), to'satdan yomg'ir yog'a boshladi (to'satdan).", note: "'While' doimiy ravishda Past Continuous bilan keladi", highlight: "was walking / started" },
        { level: "B2", sentence: "She was cooking dinner when the lights went out.", translation: "U kechki ovqat pishirayotganda chiroqlar o'chib qoldi.", note: "Jarayonni to'satdan to'xtatgan voqea", highlight: "was cooking / went out" },
        { level: "C1", sentence: "The committee was discussing the draft proposal when the chairman unexpectedly resigned.", translation: "Qo'mita loyihani muhokama qilayotgan paytda rais kutilmaganda iste'foga chiqdi.", note: "Rasmiy fon jarayoni va keskin o'zgarish", highlight: "was discussing / resigned" }
      ]
    },
    {
      number: 3, title: "Ikkita parallel harakat (Parallel Actions)",
      subtitle: "Bir vaqtning o'zida ikkita alohida jarayon davom etganda",
      icon: "🔀", color: "#ec4899",
      description: "Agar o'tmishda bir vaqtning o'zida ikkita yoki undan ortiq jarayon bir-biriga xalaqit bermasdan parallel ravishda davom etgan bo'lsa, ikkala tomon ham Past Continuous'da yoziladi (odatda 'while' yoki 'as' yordamida).",
      keyWords: ["while", "meanwhile", "at the same time", "as"],
      examples: [
        { level: "B1", sentence: "While I was studying hard, my brother was playing video games.", translation: "Men qattiq dars qilib o'tirganimda, akam video o'yin o'ynayotgan edi.", note: "Ikkita mustaqil parallel jarayon", highlight: "was studying / was playing" },
        { level: "B2", sentence: "She was reading a novel while her husband was cooking dinner.", translation: "Eri kechki ovqat pishirayotgan paytda u roman o'qib o'tirgan edi.", note: "Parallel o'tmish manzarasi", highlight: "was reading / was cooking" },
        { level: "B2", sentence: "The children were playing in the garden while their parents were talking.", translation: "Ota-onalari suhbatlashib o'tirishganda bolalar bog'da o'ynashayotgan edi.", note: "Ikki jamoaviy parallel jarayon", highlight: "were playing / were talking" },
        { level: "C1", sentence: "While the researchers were collecting field data, their colleagues were analyzing samples in the lab.", translation: "Tadqiqotchilar dalada ma'lumot to'playotganda, ularning hamkasblari laboratoriyada namunalarni tahlil qilishayotgan edi.", note: "Ilmiy parallel jarayonlar", highlight: "were collecting / were analyzing" }
      ]
    },
    {
      number: 4, title: "O'tmishdagi vaqtinchalik holatlar",
      subtitle: "O'tmishning ma'lum bir davrida vaqtincha amalga oshgan ishlar",
      icon: "⏳", color: "#f59e0b",
      description: "O'tmishdagi muayyan davr mobaynida doimiy emas, balki vaqtincha davom etgan turmush tarzi yoki holatni ko'rsatish uchun ishlatiladi.",
      keyWords: ["that year", "during that period", "for a few months"],
      examples: [
        { level: "B2", sentence: "She was living in Paris during that difficult year.", translation: "U o'sha qiyin yili Parijda yashab turgan edi.", note: "O'tmishdagi vaqtinchalik yashash joyi", highlight: "was living" },
        { level: "B2", sentence: "I was working at a local café while I was looking for a permanent job.", translation: "Doimiy ish qidirib yurgan paytimda mahalliy kafeda ishlab turgan edim.", note: "O'tmishdagi vaqtinchalik bandlik", highlight: "was working / was looking" },
        { level: "C1", sentence: "The enterprise was operating under severe financial constraints during the restructuring phase.", translation: "Qayta qurish bosqichida korxona jiddiy moliyaviy cheklovlar ostida faoliyat yuritayotgan edi.", note: "Rasmiy vaqtinchalik o'tmish holati", highlight: "was operating" },
        { level: "C1", sentence: "At that juncture, the administration was struggling to contain the escalating crisis.", translation: "O'sha pallada ma'muriyat kuchayib borayotgan inqirozni jilovlashga qiynalayotgan edi.", note: "O'tmishdagi vaqtinchalik qiyin jarayon", highlight: "was struggling" }
      ]
    }
  ],
  explanation: "Past Continuous — o'tmishdagi 'kadrlar va videolavhalar' zamonidir. Uni tanlashning kaliti: harakat o'tmishda oddiygina sodir bo'lib qolmagan, balki ma'lum bir vaqt oralig'ida davom etib turgan (fon vazifasini bajargan).",
  proTips: [
    "🎬 'When' vs 'While' qoidasi: Odatda 'While' so'zidan keyin davomiy zamon (Past Continuous: While I was walking) keladi. 'When' so'zidan keyin esa ko'pincha qisqa harakat (Past Simple: when it started) keladi.",
    "🚫 State Verbs taqiqi: Barcha davomiy zamonlarda bo'lgani kabi, Past Continuous'da ham holat fe'llari (know, want, like, love, belong) '-ing' olmaydi!",
    "🆚 Past Simple vs Past Continuous: Past Simple voqealar zanjirini ('bajarildi, qilindi') ko'rsatsa, Past Continuous o'sha voqealar sodir bo'layotgan muhitni ('qilinayotgan edi') tasvirlaydi.",
    "⚠️ 'Was' va 'Were' tanlovi: Ega birlikda bo'lsa (I, he, she, it) — 'was', ko'plikda bo'lsa (we, you, they) — 'were' ishlatilishini unutmang."
  ],
  commonMistakes: [
    { wrong: "While I walked home, it started to rain.", correct: "While I was walking home, it started to rain.", reason: "'While' (paytida) so'zidan keyingi fon harakati doim Past Continuous (was walking) bo'lishi kerak." },
    { wrong: "They was playing football at 4 pm yesterday.", correct: "They were playing football at 4 pm yesterday.", reason: "'They' — ko'plik olmosh, shuning uchun 'was' emas, 'were' ishlatiladi." },
    { wrong: "I was knowing the answer when you asked.", correct: "I knew the answer when you asked.", reason: "'Know' — holat fe'li (state verb), uni Continuous zamonlarda ishlatib bo'lmaydi." },
    { wrong: "What did you do at 8 pm last night?", correct: "What were you doing at 8 pm last night?", reason: "Aniq bir vaqtda ('at 8 pm') davom etayotgan ish so'ralayotgani uchun Past Continuous kerak." }
  ],
  compareWith: { 
    tense: "Past Simple", 
    difference: "Past Simple — o'tmishdagi tugallangan qisqa harakat yoki ketma-ketlik. Past Continuous — o'tmishda ma'lum vaqtda davom etayotgan fon jarayoni.", 
    example: "I read a book yesterday (Kecha kitobni o'qib tugatdim — Past Simple) vs I was reading a book at 5 pm yesterday (Kecha soat 5 da kitob o'qib o'tirgan edim, jarayon edi — Past Continuous)" 
  },
  relatedTenses: ["Past Simple", "Present Continuous", "Past Perfect Continuous"],
  miniTest: [
    { question: "While she ___ (prepare) dinner, the children were playing outside.", options: ["prepared", "was preparing", "is preparing", "prepares"], correct: 1, explanation: "'While' bilan kelgan fon harakati Past Continuous (was preparing) bo'ladi." },
    { question: "What ___ you ___ (do) at 10 pm last night?", options: ["did / do", "were / doing", "are / doing", "was / doing"], correct: 1, explanation: "O'tmishdagi aniq vaqtdagi jarayonni so'rash uchun: Were + you + doing." },
    { question: "I ___ (not / sleep) when you knocked on my door.", options: ["didn't sleep", "wasn't sleeping", "weren't sleeping", "am not sleeping"], correct: 1, explanation: "Ega 'I' uchun o'tmishdagi inkor davomiy shakl: wasn't sleeping." },
    { question: "As I ___ (walk) down the street, I met an old school friend.", options: ["walked", "was walking", "had walked", "walk"], correct: 1, explanation: "Fon harakati ('As I was walking') va uni kesib o'tgan to'satdan voqea ('met')." },
    { question: "They ___ (rehearse) the play all afternoon yesterday.", options: ["rehearsed", "were rehearsing", "have rehearsed", "are rehearsing"], correct: 1, explanation: "'All afternoon yesterday' — o'tmishda uzoq davom etgan jarayon (were rehearsing)." },
    { question: "While my mother ___ (clean) the house, I ___ (do) my homework.", options: ["cleaned / did", "was cleaning / was doing", "is cleaning / am doing", "cleaned / was doing"], correct: 1, explanation: "Ikkita parallel davomiy harakat: was cleaning / was doing." }
  ]
},
/* ================= T7. PAST PERFECT ================= */
{
  id: "T7", name: "Past Perfect", uzName: "O'tgan tugallangan zamon",
  level: "B2", color: "#84cc16", icon: "🔙",
  difficulty: 3, frequency: "yuqori",
  shortDesc: "O'tmishdagi boshqa bir aniq vaqtdan yoki harakatdan HAM OLDIN sodir bo'lib tugagan ish-harakatlarni ifodalash uchun",
  timeline: "O'tmishdagi 1-harakat (HAD + V3) ──► O'tmishdagi 2-harakat (V2 / Past Simple) ──► Hozir",
  formula: {
    positive: "S + had + V3 (-ed) (Barcha shaxslar — I, you, he, she, we, they uchun bir xil 'had' ishlatiladi)",
    negative: "S + hadn't (had not) + V3 (-ed)",
    question: "Had + S + V3 (-ed)?",
    shortForm: "had not = hadn't | I had = I'd | She had = She'd (Eslatma: 'She'd' = She had ham, She would ham bo'lishi mumkin)",
    structure: "Ingliz tilidagi 'o'tmishdagi o'tmish' (Past of the Past) zamoni. Agar o'tmishda ikkita voqea sodir bo'lgan bo'lsa va ulardan qaysi biri OLDIN bo'lganini ko'rsatish kerak bo'lsa, oldingisi Past Perfect da aytiladi."
  },
  signalWords: [
    "already (allaqachon)", "by the time (... gachon)", "before (-dan oldin)", 
    "after (-dan keyin)", "when (qachonki)", "never before (ilgari hech qachon)", 
    "by 2010 (2010-yilga kelib)", "until then (o'sha paytgacha)"
  ],
  useCases: [
    {
      number: 1, title: "O'tmishdagi boshqa bir harakatdan oldin sodir bo'lgan voqea",
      subtitle: "Ikki o'tmish voqeasi: O'tmishning o'tmishi (had + V3) va oddiy o'tmish (V2)",
      icon: "⏪", color: "#84cc16",
      description: "Tasavvur qiling: ikkita ish kecha sodir bo'lgan. Ulardan biri ikkinchisidan HAM OLDIN tugagan. Ana shu eng birinchi bo'lgan ish Past Perfect (had + V3) bilan, keyin sodir bo'lgani Past Simple (V2) bilan belgilanadi.",
      keyWords: ["by the time", "before", "after", "when", "already"],
      examples: [
        { level: "B1", sentence: "I had finished my dinner by the time my friend called me.", translation: "Do'stim qo'ng'iroq qilganiga qadar (o'sha paytga kelib) men kechki ovqatimni allaqachon tugatgan edim.", note: "Ovqat tugashi (1-harakat) do'st qo'ng'irog'idan (2-harakat) oldin bo'lgan", highlight: "had finished" },
        { level: "B2", sentence: "When we arrived at the station, the train had already left.", translation: "Biz vokzalga yetib borganimizda, poyezd allaqachon jo'nab ketgan edi.", note: "Poyezd ketishi (1) bizning kelishimizdan (2) oldin sodir bo'lgan", highlight: "had already left" },
        { level: "B2", sentence: "She passed the exam easily because she had studied hard for months.", translation: "U imtihondan osongina o'tdi, chunki oylar davomida qattiq tayyorgarlik ko'rgan edi.", note: "O'qish (sabab) imtihondan oldin yuz bergan", highlight: "had studied" },
        { level: "C1", sentence: "By the time the authorities introduced new regulations, the crisis had already escalated.", translation: "Rasmiylar yangi qoidalarni joriy etganlariga qadar, inqiroz allaqachon avj olib ketgan edi.", note: "Rasmiy o'tmishdagi ketma-ketlik", highlight: "had already escalated" }
      ]
    },
    {
      number: 2, title: "O'tmishdagi ma'lum bir vaqt chegarasi (By a certain time)",
      subtitle: "O'tmishdagi aniq bir muddatgacha bajarilib bo'lgan ishlar",
      icon: "🎯", color: "#06b6d4",
      description: "Agar gapda o'tmishdagi aniq bir vaqt ko'rsatilsa (masalan, 'by 2010', 'by midnight yesterday') va o'sha paytgacha biror ish yakunlangan bo'lsa, Past Perfect ishlatiladi.",
      keyWords: ["by 5 pm", "by the end of the year", "by that time", "until then"],
      examples: [
        { level: "B2", sentence: "By midnight, the rescue team had evacuated all the villagers.", translation: "Tun yarmigacha qutquv guruhi barcha qishloq aholisini evakuatsiya qilib bo'lgan edi.", note: "Aniq vaqt chegarasi ('by midnight')", highlight: "had evacuated" },
        { level: "B2", sentence: "He had read five books by the end of last month.", translation: "U o'tgan oyning oxirigacha beshta kitob o'qib chiqqan edi.", note: "O'tmishdagi muayyan muddatgacha bajarilgan ish", highlight: "had read" },
        { level: "C1", sentence: "By 2020, the company had expanded its operations across three continents.", translation: "2020-yilga kelib kompaniya o'z faoliyatini uchta qit'aga kengaytirib ulgurgan edi.", note: "Tarixiy o'tmishdagi chegaralangan natija", highlight: "had expanded" },
        { level: "C1", sentence: "Until the merger, the two firms had operated as fierce competitors.", translation: "Birlashishga qadar ikkala firma shiddatli raqiblar sifatida faoliyat yuritib kelgan edi.", note: "'Until' + o'tmishdagi chegara", highlight: "had operated" }
      ]
    },
    {
      number: 3, title: "O'zlashtirma gaplar (Reported Speech - O'tmishdagi nutq)",
      subtitle: "Birovning o'tmishda aytgan гаpini boshqasiga yetkazish",
      icon: "💬", color: "#ec4899",
      description: "Agar asosiy gap o'tgan zamonda bo'lsa ('He said', 'She told me'), uning ichidagi to'g'ri nutq o'zlashtirma nutqqa aylanganda bir zinapoya ortga — ya'ni Past Simple / Present Perfect zamonidan Past Perfect (had + V3) ga o'zgaradi.",
      keyWords: ["said that", "told me that", "explained that", "realized that"],
      examples: [
        { level: "B2", sentence: "He told me that he had visited London twice before.", translation: "U menga ilgari Londonda ikki marta bo'lganini aytdi.", note: "To'g'ri nutq: 'I have visited London twice'", highlight: "had visited" },
        { level: "B2", sentence: "She realized that she had left her wallet at home.", translation: "U hamyonini uyda unutib qoldirganini tushundi.", note: "Unutish (had left) tushunishdan (realized) oldin sodir bo'lgan", highlight: "had left" },
        { level: "C1", sentence: "The witness stated that she had never encountered the defendant prior to the incident.", translation: "Guvoh hodisadan oldin u ayblanuvchi bilan hech qachon duch kelmaganini bayon qildi.", note: "Rasmiy o'zlashtirma nutq", highlight: "had never encountered" },
        { level: "C1", sentence: "Management confirmed that all safety protocols had been strictly followed.", translation: "Rahbariyat barcha xavfsizlik protokollariga qat'iy rioya qilinganini tasdiqladi.", note: "Majhul nisbatdagi Past Perfect (had been + V3)", highlight: "had been ... followed" }
      ]
    },
    {
      number: 4, title: "Uchinchi Shart Ergash Gap (Third Conditional) va Afsuslar",
      subtitle: "O'tmishda amalga oshmagan ishlar uchun afsuslanish",
      icon: "💭", color: "#f59e0b",
      description: "O'tmishda boshqacha bo'lishi mumkin bo'lgan, lekin afsuski sodir bo'lmagan voqealar haqida gapirganda (Third Conditional: If + Past Perfect, would have + V3) hamda 'I wish / If only' qoliplarida ishlatiladi.",
      keyWords: ["If + had + V3", "I wish ... had", "If only ... had"],
      examples: [
        { level: "B2", sentence: "If I had known about the traffic, I would have taken another route.", translation: "Agar tirbandlik haqida bilganimda edi (lekin bilmagandim), boshqa yo'ldan ketgan bo'lar edim.", note: "Third Conditional shart qismi", highlight: "had known" },
        { level: "B2", sentence: "I wish I hadn't said those harsh words to her.", translation: "Qaniydi unga o'sha qattiq so'zlarni aytmagan bo'lsam edi (lekin afsuski aytdim).", note: "'I wish + Past Perfect' — o'tmishdagi afsus", highlight: "hadn't said" },
        { level: "C1", sentence: "Had the government invested earlier in green energy, the current shortage could have been avoided.", translation: "Agar hukumat yashil energiyaga ertaroq sarmoya kiritganida edi, hozirgi tanqislikning oldini olish mumkin bo'lar edi.", note: "Inversiya shaklidagi uchinchi shart (If so'zisiz: Had + S + V3)", highlight: "Had ... invested" },
        { level: "C1", sentence: "If only we had anticipated market fluctuations, we wouldn't have suffered such heavy losses.", translation: "Qaniydi bozor tebranishlarini oldindan ko'ra olganimizda edi, bunchalik og'ir zarlarga duchor bo'lmas edik.", note: "'If only' bilan o'tmishdagi afsus", highlight: "had anticipated" }
      ]
    }
  ],
  explanation: "Past Perfect — bu o'tmishning ichidagi 'vaqt mashinasi'. Agar siz o'tmishdagi voqea haqida gapirayotib, undan ham oldinroq bo'lib o'tgan ishni eslatmoqchi bo'lsangiz, ikkilanmasdan Past Perfect (had + V3) ni tanlang.",
  proTips: [
    "⏱️ Oddiy qoida: Agar gapda 'before' yoki 'after' so'zlari aniq ketma-ketlikni ko'rsatib tursa, vaqtni chalkashtirmaslik uchun ikkala tomonni ham Past Simple da berish mumkin ('After he arrived, we ate'). Lekin 100% aniqlik va urg'u uchun 'After he had arrived, we ate' to'g'riroq.",
    "⚠️ Past Simple bilan farqi: 'When I arrived, they ate' (Men keldim va ular ovqat yeyishdi — bir vaqtda yoki ketma-ket). 'When I arrived, they had eaten' (Men kelganimda ular allaqachon ovqatlanib bo'lishgan edi — men kelguncha tugagan). Farqni sezdingizmi?",
    "🔄 Inversiya (C1 daraja): Rasmiy uslubda 'If I had known' deyish o'rniga 'If' so'zini tushirib qoldirib, 'Had I known' deb yozish mumkin. Bu juda chiroyli chiqadi!",
    "✍️ Unirovka: 'had' yordamchi fe'lidan keyin fe'lning doim 3-shakli (V3 / past participle) kelishini unutmang: had gone, had seen, had done."
  ],
  commonMistakes: [
    { wrong: "I had went to the store before he came.", correct: "I had gone to the store before he came.", reason: "Past Perfect da fe'lning 2-shakli (went) emas, 3-shakli (gone) ishlatilishi shart." },
    { wrong: "When I woke up, my parents already left.", correct: "When I woke up, my parents had already left.", reason: "Ota-onaning ketishi uyg'onishdan oldin bo'lgani uchun 'had left' bo'lishi kerak." },
    { wrong: "He said that he saw that movie last year.", correct: "He said that he had seen that movie before.", reason: "O'zlashtirma nutqda o'tmishdagi voqea Past Simple'dan Past Perfect'ga o'zgaradi." },
    { wrong: "If I would know the truth, I told you.", correct: "If I had known the truth, I would have told you.", reason: "Uchinchi conditional shart qismida 'would' emas, Past Perfect (had known) ishlatiladi." }
  ],
  compareWith: { 
    tense: "Past Simple", 
    difference: "Past Simple — o'tmishdagi oddiy voqea yoki ketma-ketlik. Past Perfect — o'tmishdagi boshqa voqeadan oldin sodir bo'lib, tugab bo'lgan harakat.", 
    example: "I washed the car when he arrived (U kelganda mashinani yuvdim — bir vaqtda/ketma-ket) vs I had washed the car when he arrived (U kelganida men mashinani allaqachon yuvib bo'lgan edim — u kelguncha ish tugagandi)" 
  },
  relatedTenses: ["Past Simple", "Past Perfect Continuous", "Present Perfect"],
  miniTest: [
    { question: "By the time we got to the cinema, the film ___ (already / start).", options: ["already started", "had already started", "has already started", "was already starting"], correct: 1, explanation: "Biz borganimizgacha kino boshlanib bo'lgandi (o'tmishdagi 1-harakat) — had already started." },
    { question: "She told me that she ___ (never / be) to Paris before.", options: ["has never been", "was never", "had never been", "never was"], correct: 2, explanation: "O'zlashtirma nutqda ('She told me that...') o'tmishdagi tajriba Past Perfect (had never been) ga o'zgaradi." },
    { question: "If I ___ (study) harder, I would have passed the exam.", options: ["studied", "had studied", "would study", "have studied"], correct: 1, explanation: "Uchinchi conditional shart qolipi: If + Past Perfect (had studied), would have + V3." },
    { question: "The garden looked dead because it ___ (not / rain) all summer.", options: ["didn't rain", "hadn't rained", "hasn't rained", "wasn't raining"], correct: 1, explanation: "Bog'ning qurib qolishidan oldin butun yoz davomida yomg'ir yog'magani uchun: hadn't rained." },
    { question: "When the police arrived, the burglar ___ (escape).", options: ["escaped", "had escaped", "escapes", "has escaped"], correct: 1, explanation: "O'g'ri politsiya kelguncha allaqachon qochib ketgandi: had escaped." },
    { question: "I wish I ___ (not / spend) all my money on that useless gadget.", options: ["didn't spend", "hadn't spent", "haven't spent", "wouldn't spend"], correct: 1, explanation: "'I wish + Past Perfect' o'tmishdagi afsusni bildiradi: hadn't spent." }
  ]
},
/* ================= T8. PAST PERFECT CONTINUOUS ================= */
{
  id: "T8", name: "Past Perfect Continuous", uzName: "O'tgan tugallangan davomiy zamon",
  level: "C1", color: "#a855f7", icon: "⏪",
  difficulty: 5, frequency: "past",
  shortDesc: "O'tmishdagi muayyan vaqt yoki ikkinchi bir harakat boshlangunga qadar uzluksiz davom etib kelgan jarayonlar uchun",
  timeline: "O'tmishdagi jarayon boshlanishi 〰️〰️〰️ (had been V-ing) ──► O'tmishdagi 2-voqea (V2) ──► Hozir",
  formula: {
    positive: "S + had been + V-ing (Barcha shaxslar — I, you, he, she, we, they uchun bir xil 'had been' ishlatiladi)",
    negative: "S + hadn't been (had not been) + V-ing",
    question: "Had + S + been + V-ing?",
    shortForm: "had not been = hadn't been | I had been = I'd been | They had been = They'd been",
    structure: "Uchta bo'lakdan iborat kuchli C1 darajasidagi zamon: (1) had + (2) been + (3) asosiy fe'lga -ing qo'shilishi. O'tmishdagi biror voqeadan oldin qancha vaqt davomida uzluksiz bajarilgan ishni ko'rsatadi."
  },
  signalWords: [
    "for (davomida — for 3 hours)", "since (-dan beri — since morning)", "how long (qancha vaqtdan beri)", 
    "all day / all night (kun bo'yi / tun bo'yi)", "before (ilgari / -gacha)", "by the time (... paytga kelib)"
  ],
  useCases: [
    {
      number: 1, title: "O'tmishdagi boshqa voqeadan oldin davom etib kelgan jarayon",
      subtitle: "Ikkinchi voqea sodir bo'lgunga qadar qancha vaqt davom etgani",
      icon: "⏳", color: "#a855f7",
      description: "O'tmishda ikkita ish bo'lgan. Ulardan biri boshlangunga qadar ikkinchisi allaqachon bir necha soat/kun davom etib turgandi. Urg'u harakatning qancha vaqt davom etganiga (davomiylikka) qaratiladi.",
      keyWords: ["for", "since", "before", "when", "by the time"],
      examples: [
        { level: "B2", sentence: "I had been waiting for two hours when the bus finally arrived.", translation: "Avtobus nihoyat kelganida (2-voqea) men ikki soatdan beri kutayotgan edim (1-uzluksiz jarayon).", note: "O'tmishdagi davomiy fon jarayoni", highlight: "had been waiting" },
        { level: "C1", sentence: "She had been working on the report for weeks before she realized the data was flawed.", translation: "U ma'lumotlar xato ekanligini tushunishidan oldin (2) hisobot ustida haftalab ishlab kelayotgan edi (1).", note: "Uzoq davom etgan tayyorgarlik jarayoni", highlight: "had been working" },
        { level: "C1", sentence: "The company had been losing market share for years before management decided to restructure.", translation: "Rahbariyat qayta qurishga qaror qilishidan oldin kompaniya yillar davomida bozor ulushini yo'qotib kelayotgan edi.", note: "Uzoq muddatli o'tmish tendensiyasi", highlight: "had been losing" }
      ]
    },
    {
      number: 2, title: "O'tmishdagi jismoniy holatning sababi (Cause & Effect)",
      subtitle: "O'tmishda charchagan yoki ho'l bo'lganining sababini tushuntirish",
      icon: "🔗", color: "#06b6d4",
      description: "Agar gap o'tmish zamonda bo'lsa ('He was tired', 'The ground was wet') va biz o'sha paytdagi ahvolning sababini ('chunki u yugurayotgandi', 'tinmay yomg'ir yog'ayotgandi') tushuntirmoqchi bo'lsak, Past Perfect Continuous ishlatiladi.",
      keyWords: ["because", "so", "as"],
      examples: [
        { level: "B2", sentence: "He was completely out of breath because he had been running uphill.", translation: "Uning nafasi qisib qolgandi, chunki qiyalikka qarab yugurib kelayotgandi.", note: "O'tmishdagi holat (was) + uning sababi (had been running)", highlight: "had been running" },
        { level: "C1", sentence: "The rescue team was exhausted because they had been searching for survivors without a break.", translation: "Qutquv guruhi holdan toygan edi, chunki ular tanaffussiz omon qolganlarni qidirib kelishayotgan edi.", note: "O'tmishdagi charchoqning davomiy sababi", highlight: "had been searching" }
      ]
    },
    {
      number: 3, title: "O'tmishdagi takroriy shikoyat va asabga tegadigan odatlar",
      subtitle: "O'sha paytda jonni kegazgan tinimsiz takrorlanuvchi ishlar",
      icon: "🔁", color: "#ec4899",
      description: "Xuddi Present Perfect Continuous'dagi kabi, lekin o'tmishda qolib ketgan zerikarli yoki g'azablantiruvchi takroriy odatlar haqida gapirganda qo'llaniladi.",
      keyWords: ["constantly", "repeatedly", "continually", "all the time"],
      examples: [
        { level: "C1", sentence: "She had been constantly complaining about the office noise before she finally requested a transfer.", translation: "U oxir-oqibat boshqa bo'limga o'tkazishni so'rashidan oldin idoradagi shovqindan tinmay shikoyat qilib kelayotgan edi.", note: "O'tmishdagi takroriy norozilik", highlight: "had been constantly complaining" },
        { level: "C1", sentence: "The employees had been demanding better safety protocols for months before the strike occurred.", translation: "Ish tashlash sodir bo'lgunga qadar xodimlar oylar davomida yaxshiroq xavfsizlik qoidalarini talab qilib kelishayotgan edi.", note: "Uzoq davom etgan o'tmishdagi talab", highlight: "had been demanding" }
      ]
    },
    {
      number: 4, title: "O'tmishdagi uzoq muddatli fon jarayonlari (Tendensiyalar)",
      subtitle: "Tarixiy yoki muayyan o'tmish davrida davom etib kelgan holatlar",
      icon: "📈", color: "#f59e0b",
      description: "Tarixiy yoki shaxsiy xotiralarda muayyan burilish nuqtasigacha uzoq vaqt davomida o'zgarmasdan ishlab kelgan global jarayonlarni tasvirlash uchun xizmat qiladi.",
      keyWords: ["for decades", "for centuries", "all through the winter"],
      examples: [
        { level: "C1", sentence: "The local economy had been declining for decades before the new industrial zone was established.", translation: "Yangi sanoat zonasi tashkil etilgunga qadar mahalliy iqtisodiyot o'n yillar davomida tushkunlikka uchrab kelayotgan edi.", note: "O'tmishdagi uzoq yillik pasayish", highlight: "had been declining" },
        { level: "C1", sentence: "The researchers had been studying the ancient manuscript for months before they deciphered the code.", translation: "Tadqiqotchilar kodni yechishdan oldin qadimiy qo'lyozmani oylar davomida o'rganib kelishayotgan edi.", note: "Tarixiy/ilmiy uzoq muddatli jarayon", highlight: "had been studying" }
      ]
    }
  ],
  explanation: "Past Perfect Continuous — bu Past Perfect'ning 'davomiy' ukasidir. Agar o'tmishdagi voqea sodir bo'lgunga qadar biror ish shunchaki bajarilib qo'yilmagan, balki ma'lum bir vaqt davomida uzluksiz 'jarayon' sifatida davom etib kelgan bo'lsa, aynan shu zamon ishlatiladi.",
  proTips: [
    "🚫 State Verbs taqiqi: Boshqa barcha davomiy zamonlarda bo'lgani kabi, bu zamonda ham holat fe'llari (know, want, have, belong) '-ing' olmaydi. Agar shunday ma'lumot kelsa, oddiy Past Perfect (had known) ishlatiladi!",
    "🆚 Past Perfect vs Past Perfect Continuous: Past Perfect natijani ko'rsatadi ('I had written the letter' — xatni yozib tugatganman). Past Perfect Continuous esa davomiylikni ko'rsatadi ('I had been writing the letter for 2 hours' — 2 soatdan beri yozayotgan edim, balki hali ham tugatmagandim).",
    "⚠️ Unutmang: Barcha shaxslar uchun bir xil 'had been' ishlatiladi, shuning uchun 'has' yoki 'was' deb adashib ketmang.",
    "✍️ Yozma nutq: Bu zamon asosan badiiy adabiyotlarda, murakkab hikoyalarda va rasmiy hisobotlarda o'tmishdagi fonni chuqur ochib berish uchun ishlatiladi."
  ],
  commonMistakes: [
    { wrong: "I had been wait for the train for an hour.", correct: "I had been waiting for the train for an hour.", reason: "Asosiy fe'lga albatta '-ing' qo'shilishi shart: waiting." },
    { wrong: "She had been work there before she moved.", correct: "She had been working there before she moved.", reason: "work → working shaklida bo'lishi kerak." },
    { wrong: "They had been knowing each other for years when they got married.", correct: "They had known each other for years when they got married.", reason: "'Know' — holat fe'li, shuning uchun Continuous zamonlarda ishlatilmaydi (Past Perfect ishlatiladi)." },
    { wrong: "How long you had been driving before the accident?", correct: "How long had you been driving before the accident?", reason: "Savol tuzishda 'had' egadan oldinga chiqishi shart." }
  ],
  compareWith: { 
    tense: "Past Perfect", 
    difference: "Past Perfect — o'tmishdagi aniq bir natija va tugallangan ish. Past Perfect Continuous — o'tmishdagi aniq vaqtgacha tinimsiz davom etgan jarayon va vaqt uzunligi.", 
    example: "I had read the book (Kitobni o'qib tugatgan edim — Past Perfect) vs I had been reading the book for 3 hours (Kitobni 3 soatdan beri o'qib kelayotgan edim — Past Perfect Continuous)" 
  },
  relatedTenses: ["Past Perfect", "Present Perfect Continuous", "Past Continuous"],
  miniTest: [
    { question: "He was completely exhausted because he ___ (work) in the garden all day.", options: ["worked", "had been working", "was working", "has worked"], correct: 1, explanation: "O'tmishdagi charchoqning sababi — kun bo'yi tinmay ishlagani (had been working)." },
    { question: "They ___ (wait) for the manager for over an hour before he finally showed up.", options: ["waited", "had been waiting", "were waiting", "have been waiting"], correct: 1, explanation: "O'tmishdagi ikkinchi voqeadan oldin davom etgan uzun jarayon: had been waiting." },
    { question: "She ___ (not / study) very long when the fire alarm went off.", options: ["didn't study", "hadn't been studying", "wasn't studying", "hasn't been studying"], correct: 1, explanation: "O'tmishdagi inkor davomiy holat: hadn't been studying." },
    { question: "The scientists ___ (research) the virus for months before they found a vaccine.", options: ["researched", "had been researching", "were researching", "have researched"], qcorrect: 1, explanation: "Vaksina topilgunga qadar oylar davomida davom etgan ilmiy jarayon: had been researching." },
    { question: "How long ___ you ___ (stand) in the rain before she opened the door?", options: ["did / stand", "had / been standing", "were / standing", "have / been standing"], correct: 1, explanation: "O'tmishdagi davomiylikni so'rash uchun: Had + S + been + V-ing." },
    { question: "I knew him well because we ___ (collaborate) on various projects for years.", options: ["collaborated", "had been collaborating", "were collaborating", "have collaborated"], correct: 1, explanation: "O'tmishdagi ikkinchi ishdan oldin yillar davomida davom etib kelgan hamkorlik: had been collaborating." }
  ]
},
/* ================= T9. FUTURE SIMPLE ================= */
{
  id: "T9", name: "Future Simple (Will)", uzName: "Kelasi oddiy zamon",
  level: "B1", color: "#ef4444", icon: "🚀",
  difficulty: 1, frequency: "juda yuqori",
  shortDesc: "Gapirilayotgan paytda to'satdan qabul qilingan qarorlar (spontan), va'dalar, taxminlar va kelajakdagi bashoratlar uchun",
  timeline: "Hozir (qaror qabul qilindi) ────────────────────────► Kelajakda bajariladi (will + V1)",
  formula: {
    positive: "S + will + V1 (Barcha shaxslar — I, you, he, she, we, they uchun bir xil 'will' ishlatiladi)",
    negative: "S + won't (will not) + V1",
    question: "Will + S + V1?",
    shortForm: "will not = won't | I will = I'll | He will = He'll",
    structure: "'Will' — bu modal fe'l. Shuning uchun undan keyin keladigan asosiy fe'l HECH QACHON o'zgarmaydi va oldiga 'to' kelmaydi (will go, will do — 'will to go' XATO!)."
  },
  signalWords: [
    "tomorrow (ertaga)", "next week/month/year (kelasi hafta/oy/yil)", "in the future (kelajakda)", 
    "soon (tez orada)", "I think / I believe (menimcha / ishonaman)", "probably (ehtimol)", 
    "I promise (va'da beraman)", "I expect (kutaman)"
  ],
  useCases: [
    {
      number: 1, title: "Spontan qarorlar (Gap paytida qabul qilingan)",
      subtitle: "Oldindan rejalashtirilmagan, o'sha soniyada o'ylab topilgan ishlar",
      icon: "⚡", color: "#ef4444",
      description: "Agar siz kelajakdagi ish haqida oldindan o'ylab qo'ymagan bo'lsangiz va qarorni aynan hozir, gaplashib turganda qabul qilsangiz (masalan, telefon jiringlaganda 'I'll answer it!' deyish), Future Simple ishlatiladi.",
      keyWords: ["I'll", "I will", "let me", "right now"],
      examples: [
        { level: "B1", sentence: "The phone is ringing. — Don't worry, I'll answer it!", translation: "Telefon jiringlayapti. — Xavotir olmang, men javob beraman!", note: "Hozirgi soniyada qabul qilingan spontan qaror", highlight: "I'll answer" },
        { level: "B1", sentence: "I'm cold. — I'll close the window.", translation: "Sovqotdim. — Derazani yopib qo'yaman.", note: "Vaziyatga qarab darhol qilingan qaror", highlight: "I'll close" },
        { level: "B2", sentence: "We've run out of milk. — Really? I'll go to the supermarket and buy some.", translation: "Sutimiz tugab qolibdi. — Rostdanmi? Supermarketga borib olib kelaman.", note: "To'satdan kelgan fikr / harakat", highlight: "I'll go" },
        { level: "C1", sentence: "Since nobody else has volunteered, I will take responsibility for organizing the event.", translation: "Boshqa hech kim ko'ngilli bo'lmagani uchun, tadbirni tashkil qilish mas'uliyatini o'z zimmamga olaman.", note: "Jadvaldan tashqari to'satdan qilingan tanlov", highlight: "will take" }
      ]
    },
    {
      number: 2, title: "Va'dalar, tahdidlar va iltimoslar",
      subtitle: "Birovga so'z berish yoki kafolat taqdim etish",
      icon: "🤝", color: "#06b6d4",
      description: "Biror narsani bajarishga va'da berganda ('I promise I will...'), shuningdek, 'Will you...?' tarzida ikkinchi shaxsdan yordam so'raganda ishlatiladi.",
      keyWords: ["I promise", "I swear", "I won't", "Will you...?"],
      examples: [
        { level: "B1", sentence: "I promise I will help you with your homework tomorrow.", translation: "Va'da beraman, ertaga uy vazifangizni bajarishga yordam beraman.", note: "Qat'iy va'da", highlight: "will help" },
        { level: "B1", sentence: "Don't worry, I won't tell anyone your secret.", translation: "Xavotir olmang, siringizni hech kimga aytmayman.", note: "Inkor va'da (won't = will not)", highlight: "won't tell" },
        { level: "B2", sentence: "Will you please be quiet? I'm trying to concentrate.", translation: "Iltimos, jim tura olasizmi? Diqqatimni jamlashga harakat qilyapman.", note: "Iltimos / so'rov (Will you...?)", highlight: "Will you" },
        { level: "C1", sentence: "I give you my word that the company will honor all its financial commitments.", translation: "Kompaniya o'zining barcha moliyaviy majburiyatlarini bajarishiga so'z beraman.", note: "Rasmiy va'da bayonoti", highlight: "will honor" }
      ]
    },
    {
      number: 3, title: "Bashoratlar va shaxsiy fikrlar (Predictions)",
      subtitle: "Kelajakda nima bo'lishi haqidagi taxminlar",
      icon: "🔮", color: "#8b5cf6",
      description: "Kelajakni oldindan ko'ra olmasak ham, o'zimizning shaxsiy fikrimiz, tajribamiz yoki taxminimizga tayanib bashorat qilganda ishlatiladi. Ko'pincha 'I think, I believe, probably, I expect, I hope' so'zlari bilan keladi.",
      keyWords: ["I think", "probably", "I expect", "I believe", "forecast", "predict"],
      examples: [
        { level: "B1", sentence: "I think it will rain later this evening, so take an umbrella.", translation: "Menimcha, bugun kechqurun yomg'ir yog'adi, shuning uchun soyabon oling.", note: "Shaxsiy taxmin / bashorat", highlight: "will rain" },
        { level: "B2", sentence: "She will probably pass the exam because she has worked very hard.", translation: "U ehtimol imtihondan o'tadi, chunki u juda qattiq ishladi.", note: "'Probably' bilan kelgan ehtimollik", highlight: "will probably pass" },
        { level: "B2", sentence: "Experts predict that electric cars will dominate the market by 2030.", translation: "Mutaxassislar 2030-yilga borib elektromobillar bozorda ustunlik qilishini bashorat qilmoqdalar.", note: "Ilmiy/rasmiy bashorat", highlight: "will dominate" },
        { level: "C1", sentence: "Unless urgent environmental measures are implemented, the ecological consequences will be irreversible.", translation: "Agar shoshilinch ekologik choralar ko'rilmasa, ekologik oqibatlar qaytarilmas bo'ladi.", note: "Shart ergash gapli keskin bashorat", highlight: "will be" }
      ]
    },
    {
      number: 4, title: "Takliflar va ko'maklashish (Shall / Will)",
      subtitle: "Yordam taklif qilish yoki o'z xizmatini ko'rsatish",
      icon: "🙋", color: "#f59e0b",
      description: "Birovga yordam taklif qilayotganda 'Shall I...?' (men ... qilaymi?) yoki biror ishni birgalikda qilishni taklif qilganda 'Shall we...?' qoliplari qo'llaniladi.",
      keyWords: ["Shall I...?", "Shall we...?", "Let's"],
      examples: [
        { level: "B1", sentence: "It's quite heavy. Shall I carry your bag for you?", translation: "Bu ancha og'ir ekan. Sumkangizni ko'tarib yuboraymi?", note: "Yordam taklif qilish", highlight: "Shall I carry" },
        { level: "B1", sentence: "Shall we go for a walk in the park this afternoon?", translation: "Bugun tushdan keyin parkda sayr qilgani chiqamizmi?", note: "Birgalikda harakat qilishni taklif qilish", highlight: "Shall we go" },
        { level: "B2", sentence: "Where shall we meet tomorrow morning?", translation: "Ertaga ertalab qayerda uchrashamiz?", note: "Birgalikdagi reja bo'yicha maslahatlashish", highlight: "shall we meet" }
      ]
    }
  ],
  explanation: "Future Simple (will) — bu 'ishonch va spontanlik' zamoni. Uni tanlashning asosiy qoidasi: agar reja oldindan tuzilmagan bo'lib, hozirgina xayolingizga kelgan bo'lsa yoki kelajakni shunchaki taxmin qilayotgan bo'lsangiz, 'will' ni tanlang.",
  proTips: [
    "🚫 'To' taqiqi: 'will' so'zidan keyin fe'lga aslo 'to' qo'shmang ('I will to go' — XATO! 'I will go' — TO'G'RI).",
    "🆚 Will vs Be going to (Muhim farq!): 'Will' = Hozirgi soniyada qilingan qaror ('I'll help you!'). 'Be going to' = Oldindan pishitib qo'yilgan reja ('I am going to buy a car next month — pulini yig'ib qo'yganman').",
    "☁️ Bashoratda farq: Agar kelajakdagi voizi hozirgi ko'rinib turgan dalillar tasdiqlasa 'be going to' ishlatiladi ('Look at those dark clouds! It's going to rain'). Agar dalil yo'q, shunchaki shaxsiy o'y-fikr bo'lsa 'will' ishlatiladi ('I think it will rain tomorrow').",
    "🙋 'Shall' qoidasi: 'Shall' faqatgina I va We olmoshlari bilan birga savol shaklida taklif bildirish uchun ishlatiladi ('Shall I open the door?')."
  ],
  commonMistakes: [
    { wrong: "I will to visit my grandparents next weekend.", correct: "I will visit my grandparents next weekend.", reason: "'Will' modal fe'lidan keyin fe'l to'g'ridan-to'g'ri (to'siz) keladi." },
    { wrong: "She will goes to the party tomorrow.", correct: "She will go to the party tomorrow.", reason: "He/she/it bo'lishidan qat'i nazar, 'will' dan keyin fe'l o'zining boshlang'ich shaklida (V1) qoladi (-s/-es olmaydi)." },
    { wrong: "I bought tickets, I will fly to London tomorrow.", correct: "I bought tickets, I am flying to London tomorrow.", reason: "Chipta olingan va 100% rejalashtirilgan ishlar uchun 'will' emas, Present Continuous ishlatiladi." },
    { wrong: "Will I help you with the dishes?", correct: "Shall I help you with the dishes?", reason: "Birovga yordam taklif qilishda 'Will I' emas, 'Shall I' ishlatiladi." }
  ],
  compareWith: { 
    tense: "Be going to", 
    difference: "Future Simple (Will) — o'sha soniyada qabul qilingan spontan qaror va shaxsiy bashorat. Be going to — oldindan rejalashtirilgan maqsad va ko'rinib turgan dalillarga asoslangan bashorat.", 
    example: "I'll buy this dress! (Do'konda ko'rib yoqtirib qoldim, hozir qaror qildim — Will) vs I am going to buy a car (Oylardir pul yig'ib yuribman, niyatim aniq — Be going to)" 
  },
  relatedTenses: ["Future Continuous", "Future Perfect", "Present Continuous (kelajak uchun)"],
  miniTest: [
    { question: "Look at the dark clouds in the sky! It ___ (rain) soon.", options: ["will rain", "is going to rain", "rains", "rained"], correct: 1, explanation: "Osondagi qora bulutlar (ko'rinib turgan dalil) sababli bashorat qilinganda 'is going to rain' ishlatiladi." },
    { question: "I haven't got any money. — Don't worry, I ___ (lend) you some.", options: ["am lending", "will lend", "lend", "lent"], correct: 1, explanation: "Muammoni eshitiboq o'sha soniyada yordam berishga qaror qilish (spontan qaror) — will lend." },
    { question: "___ I open the window for you? It's stuffy in here.", options: ["Will", "Shall", "Do", "Would"], correct: 1, explanation: "Yordam taklif qilish uchun savol boshida 'Shall I' ishlatiladi." },
    { question: "Scientists predict that global temperatures ___ continue to rise in the coming decades.", options: ["are going to", "will", "are", "shall"], correct: 1, explanation: "Kelajakdagi ilmiy bashorat va umumiy taxminlar uchun standart zamon — will." },
    { question: "I promise I ___ (not / tell) your secret to anyone.", options: ["won't tell", "don't tell", "am not telling", "didn't tell"], correct: 0, explanation: "Va'da berish uchun inkor shakldagi Future Simple (won't tell) ishlatiladi." },
    { question: "What are your plans for the weekend? — I ___ (visit) my relatives.", options: ["will visit", "am visiting", "visit", "have visited"], correct: 1, explanation: "Oldindan tuzilgan shaxsiy reja uchun Present Continuous (am visiting) ishlatiladi." }
  ]
},
/* ================= T10. FUTURE CONTINUOUS ================= */
{
  id: "T10", name: "Future Continuous", uzName: "Kelasi davomiy zamon",
  level: "B2", color: "#f97316", icon: "🛸",
  difficulty: 4, frequency: "o'rta",
  shortDesc: "Kelajakdagi muayyan bir aniq daqiqada (masalan, ertaga kechki soat 8 da) jarayonda bo'ladigan ish-harakatlar hamda muloyim so'rovlar uchun",
  timeline: "Hozir ──────────────────────► Kelajakdagi aniq vaqt ⏱️〰️〰️ (will be V-ing) 〰️〰️",
  formula: {
    positive: "S + will be + V-ing (Barcha shaxslar — I, you, he, she, we, they uchun bir xil 'will be' ishlatiladi)",
    negative: "S + won't be (will not be) + V-ing",
    question: "Will + S + be + V-ing?",
    shortForm: "will not be = won't be | I will be = I'll be",
    structure: "Uchta bo'lakdan iborat: (1) will + (2) be + (3) asosiy fe'lga -ing qo'shilishi. Kelajakdagi zamonaviy 'kadrlarni' vaqt nuqtasi bilan bog'lab ko'rsatadi."
  },
  signalWords: [
    "at 8 pm tomorrow (ertaga soat 8 da)", "this time next week (kelasi hafta shu vaqtda)", 
    "all day tomorrow (ertaga kun bo'yi)", "at that moment in the future (kelajakdagi o'sha paytda)"
  ],
  useCases: [
    {
      number: 1, title: "Kelajakdagi aniq bir vaqtda davom etib turadigan harakat",
      subtitle: "Ertaga soat 8 da yoki kelasi hafta shu paytda nima bilan band bo'lasiz?",
      icon: "⏰", color: "#f97316",
      description: "Agar harakat kelajakda boshlansa-da, lekin ko'rsatilgan aniq vaqt nuqtasida (masalan, 'at 10 am tomorrow') to'xtab qolmasdan, balki JARAYONDA bo'lsa, Future Continuous ishlatiladi.",
      keyWords: ["at 8 pm tomorrow", "this time next week", "at noon tomorrow"],
      examples: [
        { level: "B2", sentence: "At 8 pm tomorrow, I will be watching my favorite TV show.", translation: "Ertaga kechki soat 8 da men o'zimning sevimli ko'rsatuvimni ko'rayotgan bo'laman.", note: "Kelajakdagi aniq daqiqadagi jarayon", highlight: "will be watching" },
        { level: "B2", sentence: "This time next week, we will be relaxing on a sunny beach.", translation: "Kelasi hafta shu vaqtda biz quyoshli plyajda hordiq chiqarib yotgan bo'lamiz.", note: "Kelajakdagi aniq vaqt manzarasi", highlight: "will be relaxing" },
        { level: "C1", sentence: "This time next week, she will be presenting her ground-breaking research at the global summit.", translation: "Kelasi hafta shu vaqtda u global sammitda o'zining tub burilish yasovchi tadqiqotini taqdim etayotgan bo'ladi.", note: "Rasmiy rejalashtirilgan kelajak jarayoni", highlight: "will be presenting" },
        { level: "C1", sentence: "By the time you arrive, the team will be working on the final revisions.", translation: "Siz yetib kelganingizda, jamoa yakuniy tuzatishlar ustida ishlab o'tirgan bo'ladi.", note: "Kelajakdagi fon jarayoni", highlight: "will be working" }
      ]
    },
    {
      number: 2, title: "T tabiiy ravishda sodir bo'ladigan kelajakdagi odatiy holatlar",
      subtitle: "Maxsus reja emas, balki tabiiy ravishda takrorlanib turadigan jarayonlar",
      icon: "📅", color: "#06b6d4",
      description: "Biz oldindan maxsus reja tuzmagan bo'lsak ham, kundalik hayotimizdagi odatiy tartibimizga ko'ra kelajakda bajariladigan ishlar (masalan, 'ertalab ishga ketayotgan bo'laman').",
      keyWords: ["automatically", "normally", "as usual"],
      examples: [
        { level: "B2", sentence: "Don't call me at 7 am tomorrow; I will be sleeping.", translation: "Ertaga ertalab soat 7 da menga qo'ng'iroq qilmang; men uxlab yotgan bo'laman.", note: "Odatdagi kundalik holat", highlight: "will be sleeping" },
        { level: "B2", sentence: "I'll see you at the office. I will be working there all day.", translation: "Sizni ofisda ko'raman. Men u yerda kun bo'yi ishlab o'tirgan bo'laman.", note: "Odatdagi ish tartibi", highlight: "will be working" },
        { level: "C1", sentence: "At this time next month, the students will be preparing intensively for their final exams.", translation: "Kelasi oy shu vaqtda talabalar yakuniy imtihonlariga jadal tayyorgarlik ko'rayotgan bo'ladilar.", note: "Muayyan davrdagi odatiy jarayon", highlight: "will be preparing" }
      ]
    },
    {
      number: 3, title: "Muloyim so'rovlar (Polite Inquiries)",
      subtitle: "Birovning kelajakdagi rejasiga xalaqit bermasdan, odob bilan so'rash",
      icon: "🙏", color: "#8b5cf6",
      description: "Biror narsani so'ramoqchi bo'lsangiz ('Will you use the car?'), to'g'ridan-to'g'ri so'rash o'rniga Future Continuous ('Will you be using the car?') orqali so'rasangiz, bu juda muloyim chiqadi va boshqalarga bosim o'tkazmagandek tuyuladi.",
      keyWords: ["Will you be using...?", "Will you be attending...?"],
      examples: [
        { level: "B2", sentence: "Will you be using your laptop this evening? I need to check something.", translation: "Bugun kechqurun noutbukingizdan foydalanasizmi (kerak emasmi)? Men bir narsani tekshirib olishim kerak edi.", note: "Muloyim va odobli so'rov", highlight: "Will you be using" },
        { level: "B2", sentence: "Will you be staying for dinner tonight?", translation: "Bugun kechqurun kechki ovqatga qolasizmi?", note: "Mehmondo'stlikdagi muloyim savol", highlight: "Will you be staying" },
        { level: "C1", sentence: "Will you be attending the board meeting tomorrow afternoon?", translation: "Ertaga tushdan keyin kengash yig'ilishida qatnashasizmi?", note: "Rasmiy ishbilarmonlikdagi muloyim so'rov", highlight: "Will you be attending" }
      ]
    },
    {
      number: 4, title: "Kelajakdagi ikki parallel jarayon",
      subtitle: "Kelajakda bir vaqtning o'zida ikkita ish davom etishi",
      icon: "🔀", color: "#f59e0b",
      description: "Kelajakda ma'lum bir vaqtda ikkita mustaqil jarayon bir vaqtning o'zida parallel ravishda yuz berayotgan bo'lsa, ikkala tomon ham Future Continuous'da beriladi.",
      keyWords: ["while", "meanwhile", "at the same time"],
      examples: [
        { level: "B2", sentence: "While I will be cooking dinner, my husband will be cleaning the house.", translation: "Men kechki ovqat pishirayotgan bo'lsam, erim uyni tozalab yotgan bo'ladi.", note: "Ikkita parallel kelajak jarayoni", highlight: "will be cooking / will be cleaning" },
        { level: "C1", sentence: "While the CEO will be giving his keynote speech, the marketing team will be launching the new campaign online.", translation: "Bosh direktor o'ning asosiy nutqini so'zlab turgan paytda, marketing jamoasi onlayn tarzda yangi kampaniyani ishga tushirayotgan bo'ladi.", note: "Rasmiy parallel kelajak manzarasi", highlight: "will be giving / will be launching" }
      ]
    }
  ],
  explanation: "Future Continuous — bu kelajakdagi 'videolavha' zamonidir. Agar siz kelajakda aniq bir daqiqada nima ish bilan mashg'ul bo'lishingizni yoki boshqalarning rejasiga noqulaylik tug'dirmasdan muloyim so'rashni istasangiz, aynan 'will be + V-ing' qolipini tanlang.",
  proTips: [
    "⚠️ 'Be' tushib qolmasin: Ko'pchilik o'quvchilar 'I will watching' deb 'be' so'zini unutib qo'yishadi — 'will be' bu zamonning asosiy o'zagidir!",
    "🚫 State Verbs taqiqi: Boshqa davomiy zamonlarda bo'lgani kabi, holat fe'llari (know, want, belong, like) bu zamonda ham '-ing' olmaydi ('I will be knowing' — XATO!).",
    "🆚 Future Simple vs Future Continuous: Future Simple kelajakdagi oddiy fakt yoki spontan qarorni bildirsa ('I will read a book'), Future Continuous kelajakdagi muayyan vaqtda davom etib turadigan jarayonni bildiradi ('At 8 pm I will be reading a book').",
    "🙏 Muloyimlik siri: Birovdan mashinasini yoki buyumini so'rashda 'Will you use...?' deyish biroz dag'al eshitilishi mumkin, shuning uchun 'Will you be using...?' deyish ingliz tilida juda madaniyatli hisoblanadi."
  ],
  commonMistakes: [
    { wrong: "At this time tomorrow, I will watch TV.", correct: "At this time tomorrow, I will be watching TV.", reason: "Aniq bir vaqtda davom etayotgan jarayon uchun 'will watch' emas, 'will be watching' kerak." },
    { wrong: "She will be works in the office all day long.", correct: "She will be working in the office all day long.", reason: "'will be' dan keyingi fe'lga doim '-ing' qo'shilishi shart." },
    { wrong: "Will you be know the answer tomorrow?", correct: "Will you know the answer tomorrow?", reason: "'Know' — holat fe'li, shuning uchun Continuous zamonlarda ishlatilmaydi." },
    { wrong: "If you call me at 9, I will sleep.", correct: "If you call me at 9, I will be sleeping.", reason: "Soat 9 da uxlash jarayoni ketayotgan bo'lishini bildirish uchun Future Continuous ishlatiladi." }
  ],
  compareWith: { 
    tense: "Future Simple", 
    difference: "Future Simple — kelajakdagi oddiy bir martalik ish yoki qaror. Future Continuous — kelajakdagi aniq bir daqiqada jarayonda bo'ladigan uzunroq ish.", 
    example: "I will clean my room tomorrow (Ertaga xonamni yig'ishtiraman — Future Simple) vs I will be cleaning my room at 10 am tomorrow (Ertaga soat 10 da xonamni yig'ishtirib o'tirgan bo'laman — Future Continuous)" 
  },
  relatedTenses: ["Future Simple", "Future Perfect Continuous", "Present Continuous (kelajak uchun)"],
  miniTest: [
    { question: "Don't phone me between 2 and 4 pm because I ___ (have) an important meeting.", options: ["will have", "will be having", "have", "am having"], correct: 1, explanation: "Aniq vaqt oralig'ida ('between 2 and 4') davom etadigan jarayon: will be having." },
    { question: "This time next week, we ___ (ski) down the mountains in Switzerland.", options: ["will ski", "will be skiing", "ski", "are skiing"], correct: 1, explanation: "'This time next week' — kelajakdagi aniq paytdagi jarayon (will be skiing)." },
    { question: "___ you ___ (use) your printer this afternoon? Can I print a few pages?", options: ["Will / use", "Will / be using", "Do / use", "Are / use"], correct: 1, explanation: "Birovning buyumidan foydalanishni muloyim so'rash uchun: Will you be using...?" },
    { question: "At midnight tonight, most people ___ (sleep) soundly.", options: ["will sleep", "will be sleeping", "sleep", "are sleeping"], correct: 1, explanation: "Tun yarmida odamlar uxlab yotgan bo'lishadi (jarayon): will be sleeping." },
    { question: "While I ___ (study) in the library, my friends will be playing football.", options: ["will study", "will be studying", "study", "studied"], correct: 1, explanation: "Kelajakdagi parallel jarayonning birinchi qismi: will be studying." },
    { question: "She ___ (not / work) at the clinic this time tomorrow; she'll be on holiday.", options: ["won't work", "won't be working", "doesn't work", "isn't working"], correct: 1, explanation: "Kelajakdagi aniq vaqtdagi inkor davomiy holat: won't be working." }
  ]
},
/* ================= T11. FUTURE PERFECT ================= */
{
  id: "T11", name: "Future Perfect", uzName: "Kelasi tugallangan zamon",
  level: "C1", color: "#14b8a6", icon: "🏁",
  difficulty: 4, frequency: "past",
  shortDesc: "Kelajakdagi muayyan bir vaqt chegarasiga yoki boshqa bir voqeaga qadar to'la-to'kis bajarilib, tugallanadigan ish-harakatlar uchun",
  timeline: "Hozir ──────────────────────► Kelajakdagi aniq chegara (by 2030 / by the time) 🏁 [ TUGALLANADI ]",
  formula: {
    positive: "S + will have + V3 (-ed) (Barcha shaxslar — I, you, he, she, we, they uchun bir xil 'will have' ishlatiladi)",
    negative: "S + won't have (will not have) + V3 (-ed)",
    question: "Will + S + have + V3 (-ed)?",
    shortForm: "will not have = won't have | I will have = I'll have",
    structure: "Uchta tarkibiy qismdan iborat: (1) will + (2) have + (3) fe'lning 3-shakli (V3). Kelajak nuqtasidan turib o'tmishga nazar tashlagandek — 'o'sha paytga kelib bu ish qilingan bo'ladi' degan ma'noni beradi."
  },
  signalWords: [
    "by tomorrow / by 2030 (ertagacha / 2030-yilga kelib)", "by the time (... paytga kelib)", 
    "by the end of the year (yil oxirigacha)", "before (ilgari / -gacha)", "by then (o'sha vaqtga kelib)"
  ],
  useCases: [
    {
      number: 1, title: "Kelajakdagi muayyan vaqt chegarasigacha tugallanadigan ishlar",
      subtitle: "Ertalabga qadar, kelasi yilga kelib yoki 2030-yilgacha bajarib bo'linadigan harakatlar",
      icon: "🏁", color: "#14b8a6",
      description: "Agar ish kelajakda boshlanib, ko'rsatilgan aniq bir vaqt chegarasidan (masalan, 'by next Friday' yoki 'by the end of the month') oldin yakunlangan bo'lishini ta'kidlamoqchi bo'lsak, Future Perfect ishlatiladi.",
      keyWords: ["by next year", "by 2030", "by the end of", "by then"],
      examples: [
        { level: "B2", sentence: "By next year, I will have completed my university degree.", translation: "Kelasi yilga kelib men universitet diplomimni to'liq qo'lga kiritgan (o'qishni tugatgan) bo'laman.", note: "Kelajakdagi aniq muddatgacha bajarilgan ish", highlight: "will have completed" },
        { level: "B2", sentence: "By the end of this month, we will have saved enough money for the trip.", translation: "Shu oyning oxirigacha biz safar uchun yetarli pul yig'ib bo'lgan bo'lamiz.", note: "Kelajakdagi moliyaviy natija", highlight: "will have saved" },
        { level: "C1", sentence: "By 2030, the corporation will have invested over two billion dollars in green energy technologies.", translation: "2030-yilga kelib korporatsiya yashil energiya texnologiyalariga ikki milliard dollardan ortiq sarmoya kiritgan bo'ladi.", note: "Yirik miqyosdagi kelajak natijasi", highlight: "will have invested" },
        { level: "C1", sentence: "By the time the audit concludes, the financial team will have reviewed all the transactions.", translation: "Audit yakunlangunga qadar moliyaviy jamoa barcha tranzaksiyalarni ko'rib chiqib ulgurgan bo'ladi.", note: "Ikkinchi kelajak voqeasigacha tugallangan ish", highlight: "will have reviewed" }
      ]
    },
    {
      number: 2, title: "Kelajakdagi qaytarilmas oqibatlar va shartli yakunlar",
      subtitle: "Biror voqea sodir bo'lgunga qadar zarar yoki o'zgarish sodir bo'lib bo'lishi",
      icon: "⚠️", color: "#ef4444",
      description: "Boshqa bir jarayon kelib ulgurmasdan turib, boshqa bir narsa qilib bo'lingan va uning natijasi muqarrar bo'lib qolishini ko'rsatish uchun qo'llaniladi.",
      keyWords: ["by the time", "before"],
      examples: [
        { level: "C1", sentence: "By the time the authorities introduce new regulations, the environmental damage will have already been done.", translation: "Rasmiylar yangi qoidalarni joriy etgunlariga qadar ekologik zarar allaqachon yetkazilib bo'lingan bo'ladi.", note: "Qaytarilmas oqibat (majhul nisbatda: will have been done)", highlight: "will have already been done" },
        { level: "C1", sentence: "Before the government takes action, the crisis will have spiraled out of control.", translation: "Hukumat chora ko'rgunga qadar inqiroz nazoratdan chiqib ketgan bo'ladi.", note: "Oldindan sodir bo'lib ulguradigan muqarrar holat", highlight: "will have spiraled" }
      ]
    },
    {
      number: 3, title: "Kelajakdagi tajriba va muddatlar (How long / State verbs)",
      subtitle: "Kelajakdagi ma'lum bir sanaga kelib 'necha yildan beri' bajarilayotgan bo'lishi",
      icon: "⏳", color: "#06b6d4",
      description: "Holat fe'llari (live, work, know, be) Continuous zamonlarni yoqtirmagani uchun, kelajakda 'necha yildan beri shartnomada ishlagan bo'laman' degan ma'noni berishda Future Perfect ishlatiladi.",
      keyWords: ["by next year", "for ten years", "since"],
      examples: [
        { level: "B2", sentence: "By next month, I will have lived in this city for five years.", translation: "Kelasi oyga kelib men bu shaharda besh yildan beri yashayotgan bo'laman.", note: "Holat fe'li bilan muddat hisobi", highlight: "will have lived" },
        { level: "C1", sentence: "By the time he retires, my father will have worked at the factory for over forty years.", translation: "Dadam nafaqaga chiqqunlarigacha ushbu zavodda qirq yildan ortiq vaqt davomida ishlab kelgan bo'ladilar.", note: "Uzoq muddatli kelajakdagi staj", highlight: "will have worked" }
      ]
    },
    {
      number: 4, title: "Future Perfect vs Future Continuous Farqi",
      subtitle: "Natija va tugallanish (By) vs Uzluksiz jarayon (At)",
      icon: "🔀", color: "#8b5cf6",
      description: "Bu ikki zamonni solishtirish imtihonlarda eng ko'p tushadigan tuzoqlardan biridir. Future Perfect — ishning TUGASHINI, Future Continuous esa o'sha paytda JARAYONDA bo'lishini bildiradi.",
      keyWords: ["by 8 pm (tugagan)", "at 8 pm (jarayonda)"],
      examples: [
        { level: "B2", sentence: "By 8 pm tomorrow, I will have finished writing the report.", translation: "Ertaga kechki soat 8 ga qadar men hisobotni yozib TUGATGAN BO'LAMAN.", note: "Future Perfect — Natija va tugallanish", highlight: "will have finished" },
        { level: "B2", sentence: "At 8 pm tomorrow, I will be writing the report.", translation: "Ertaga kechki soat 8 da men hisobotni YOZIB O'TIRGAN BO'LAMAN (hali tugatmaganman).", note: "Future Continuous — O'sha paytdagi jarayon", highlight: "will be writing" }
      ]
    }
  ],
  explanation: "Future Perfect — bu kelajakdagi 'finish liniyasi'. Agar siz kelajakda aniq bir vaqt kelguncha biror ish qilinib, yakuniga yetkazilgan bo'lishini urg'ulamoqchi bo'lsangiz, 'will have + V3' qolipini tanlang.",
  proTips: [
    "⏱️ 'By' so'zining siri: 'By' yuklamasi '...gacha / ...ga kelib' degan ma'noni beradi va u kelajakdagi muddatni chegaralab, Future Perfect talab qiladi ('by tomorrow', 'by next week').",
    "⚠️ 'Have' tushib qolmasin: 'I will completed' emas, doim 'I will have completed' bo'lishi shart — 'have' bu zamonning majburiy qismidir.",
    "🆚 Future Simple bilan farqi: 'I will finish the book tomorrow' (Ertaga kitobni o'qiyman — shunchaki oddiy ish) vs 'I will have finished the book by tomorrow evening' (Ertaga kechki paytgacha kitobni o'qib TUGATGAN BO'LAMAN — natija muhim).",
    "✍️ V3 shaklini unutmang: 'will have' dan keyin fe'lning doim 3-shakli (past participle: done, gone, written, completed) ishlatiladi."
  ],
  commonMistakes: [
    { wrong: "By next year, I will finish my university degree.", correct: "By next year, I will have finished my university degree.", reason: "'By next year' chegarasi kelganida ish tugallangan bo'lishini ko'rsatish uchun Future Perfect (will have finished) kerak." },
    { wrong: "She will have wrote the essay by 5 pm.", correct: "She will have written the essay by 5 pm.", reason: "Write fe'lining 3-shakli 'wrote' emas, 'written' bo'ladi." },
    { wrong: "By the time you will arrive, we will eat.", correct: "By the time you arrive, we will have eaten.", reason: "'By the time' bog'lovchisidan keyingi zamon Present Simple bo'ladi, asosiy gapda esa Future Perfect ishlatiladi." },
    { wrong: "At 10 am tomorrow, I will have slept.", correct: "At 10 am tomorrow, I will be sleeping.", reason: "Ertaga soat 10 da uxlash jarayoni ketayotgan bo'ladi, shuning uchun Future Continuous to'g'riroq." }
  ],
  compareWith: { 
    tense: "Future Continuous", 
    difference: "Future Perfect — kelajakdagi muayyan vaqtgacha ish bajarilib tugallanadi (Natija). Future Continuous — kelajakdagi muayyan vaqtda ish hali davom etayotgan jarayonda bo'ladi (Jarayon).", 
    example: "By 6 pm I will have cooked dinner (Soat 6 gacha kechki ovqatni pishirib tugatgan bo'laman — Future Perfect) vs At 6 pm I will be cooking dinner (Soat 6 da men kechki ovqat pishirib o'tirgan bo'laman — Future Continuous)" 
  },
  relatedTenses: ["Future Simple", "Future Continuous", "Future Perfect Continuous"],
  miniTest: [
    { question: "By the end of this decade, scientists ___ (find) a cure for many currently fatal diseases.", options: ["will find", "will have found", "are finding", "find"], correct: 1, explanation: "Kelajakdagi ma'lum bir muddatgacha ('By the end of this decade') bajarilib tugallanadigan ish: will have found." },
    { question: "Don't call me at 8 pm because I ___ (not / finish) my work yet.", options: ["won't finish", "won't have finished", "haven't finished", "am not finishing"], correct: 1, explanation: "Soat 8 ga qadar ish hali yakunlanmagan bo'lishini bildirish uchun: won't have finished." },
    { question: "By the time the manager arrives, we ___ (prepare) all the documents.", options: ["will prepare", "will have prepared", "are preparing", "prepared"], correct: 1, explanation: "Ikkinchi kelajak voqeasigacha tugallanadigan harakat: will have prepared." },
    { question: "She ___ (write) her third novel by next summer.", options: ["will write", "will have written", "is writing", "wrote"], correct: 1, explanation: "Kelasi yozgacha kitob yozilib tugallanishi: will have written." },
    { question: "How many countries ___ you ___ (visit) by the time you turn thirty?", options: ["will / visit", "will / have visited", "did / visit", "have / visited"], correct: 1, explanation: "Kelajakdagi ma'lum yoshga / vaqtga qadar bajarilgan ishni so'rash: Will you have visited." },
    { question: "By 2030, this city ___ (transform) completely into a smart hub.", options: ["will transform", "will have been transformed", "will have transformed", "transforms"], correct: 2, explanation: "Shahar o'zini o'zi o'zgartirishi yoki majhul nisbatda bo'lishi mumkin; faol ma'noda kelajakdagi yakuniy natija: will have transformed." }
  ]
},
/* ================= T12. FUTURE PERFECT CONTINUOUS ================= */
{
  id: "T12", name: "Future Perfect Continuous", uzName: "Kelasi tugallangan davomiy zamon",
  level: "C1", color: "#7c3aed", icon: "⏱️",
  difficulty: 5, frequency: "juda past",
  shortDesc: "Kelajakdagi muayyan vaqt chegarasiga qadar qancha vaqtdan beri uzluksiz davom etib kelayotgan bo'ladigan jarayonlar uchun",
  timeline: "Kelajakdagi jarayon boshlanishi 〰️〰️〰️ (will have been V-ing) ──► Kelajakdagi aniq chegara (by 2050)",
  formula: {
    positive: "S + will have been + V-ing (Barcha shaxslar — I, you, he, she, we, they uchun bir xil 'will have been' ishlatiladi)",
    negative: "S + won't have been (will not have been) + V-ing",
    question: "Will + S + have + been + V-ing?",
    shortForm: "will not have been = won't have been",
    structure: "Ingliz tilidagi eng uzun va murakkab fe'l shakli: (1) will + (2) have + (3) been + (4) V-ing. Kelajakdagi biror nuqtadan turib o'tmishdagi boshlanish nuqtasiga nazar tashlab, o'sha paytgacha jarayon qancha vaqt davom etganini ko'rsatadi."
  },
  signalWords: [
    "by next year (... yilga kelib)", "for 5 years (... yildan beri)", 
    "by the time (... paytga kelib)", "for decades (o'n yillar davomida)"
  ],
  useCases: [
    {
      number: 1, title: "Kelajakdagi ma'lum vaqtgacha davom etib kelayotgan uzoq muddatli jarayonlar",
      subtitle: "Kelasi oyga kelib 5 yildan beri ishlab kelayotgan bo'lishim",
      icon: "⏱️", color: "#7c3aed",
      description: "Agar ish kelajakdagi aniq bir muddatgacha to'xtamasdan davom etishini va o'sha paytgacha uning davomiyligi (masalan, 10 yil, 40 yil) qancha bo'lishini ta'kidlash kerak bo'lsa, Future Perfect Continuous ishlatiladi. Kundalik nutqda juda kam qo'llaniladi.",
      keyWords: ["by next month", "for five years", "by the time", "retire"],
      examples: [
        { level: "C1", sentence: "By next month, I will have been working at this company for five years.", translation: "Kelasi oyga kelib men bu kompaniyada besh yildan beri ishlab kelayotgan bo'laman.", note: "Kelajakdagi staj va davomiylik", highlight: "will have been working" },
        { level: "C1", sentence: "By the time she retires, she will have been teaching for over forty years.", translation: "U nafaqaga chiqqanida, qirq yildan ortiq vaqt davomida dars berib kelayotgan bo'ladi.", note: "Kelajakdagi uzoq muddatli kasbiy jarayon", highlight: "will have been teaching" },
        { level: "C1", sentence: "By 2050, researchers will have been studying the effects of climate change for nearly a century.", translation: "2050-yilga kelib tadqiqotchilar iqlim o'zgarishi ta'sirini qariyb bir asr davomida o'rganib kelayotgan bo'ladilar.", note: "Juda uzoq davom etgan ilmiy jarayon", highlight: "will have been studying" }
      ]
    },
    {
      number: 2, title: "Kelajakdagi uzoq muddatli tendensiyalar va jarayonlar",
      subtitle: "Kelajakdagi muayyan vaqtga kelib o'n yillar davomida rivojlanib kelayotgan holatlar",
      icon: "📈", color: "#06b6d4",
      description: "Global miqyosdagi yoki jamiyatdagi jarayonlarning kelajakdagi muayyan marraga yetganda qancha vaqtdan beri davom etib kelayotganini ilmiy yoki rasmiy tilda tasvirlash uchun xizmat qiladi.",
      keyWords: ["by 2050", "for decades", "for years"],
      examples: [
        { level: "C1", sentence: "By 2050, the country will have been experiencing rapid urbanization for over half a century.", translation: "2050-yilga kelib mamlakat yarim asrdan ko'proq vaqt davomida jadal urbanizatsiyani boshdan kechirib kelayotgan bo'ladi.", note: "Uzoq muddatli ijtimoiy tendensiya", highlight: "will have been experiencing" },
        { level: "C1", sentence: "By the end of the decade, scientists will have been warning about the ecological crisis for over fifty years.", translation: "O'n yillik oxiriga qadar olimlar ellik yildan ortiq vaqt davomida ekologik inqiroz haqida ogohlantirib kelayotgan bo'ladilar.", note: "Uzoq muddatli ilmiy ogohlantirish jarayoni", highlight: "will have been warning" }
      ]
    }
  ],
  explanation: "Future Perfect Continuous — ingliz tilidagi grammatik jihatdan eng og'ir va eng kam ishlatiladigan zamondir. U kelajakdagi ma'lum bir vaqt chegarasigacha davomiylik qancha bo'lishini (masalan, '10 yildan beri o'qiyotgan bo'laman') ko'rsatish uchun kerak.",
  proTips: [
    "🧠 Amaliyot siri: Bu zamon og'zaki nutqda deyarli ishlatilmaydi. Uni o'rniga ko'pchilik oddiyroq Future Perfect zamonini ishlatib ketadi. Shuning uchun imtihonlar uchun faqat nazariyasini bilishning o'zi yetarli.",
    "🚫 State Verbs taqiqi: Barcha davomiy zamonlarda bo'lgani kabi, holat fe'llari (know, have, belong) bu yerda ham '-ing' olmaydi. Agar shunday ma'lumot kelsa, Future Perfect zamoni ishlatiladi ('By next year I will have known him for 5 years').",
    "🔢 Miqdor vs Davomiylik: Agar kelajakdagi aniq muddatgacha bajarilgan N NATIJA muhim bo'lsa (2 ta kitob yozdim — Future Perfect), agar o'sha paytgacha davom etgan VAQT uzunligi muhim bo'lsa — Future Perfect Continuous ishlatiladi.",
    "⚠️ Unutmang: Shakl juda uzun ('will have been V-ing'), shuning uchun yozishda birorta bo'lakni (masalan, 'been' ni) tushirib qoldirmaslikka e'tibor bering."
  ],
  commonMistakes: [
    { wrong: "By next month, I will have been work here for five years.", correct: "By next month, I will have been working here for five years.", reason: "Asosiy fe'lga albatta '-ing' qo'shilishi shart: working." },
    { wrong: "By next year, I will have been knowing him for a decade.", correct: "By next year, I will have known him for a decade.", reason: "'Know' — holat fe'li, shuning uchun Continuous shaklda ishlatilmaydi (Future Perfect ishlatiladi)." },
    { wrong: "She will have been study English for 3 years by June.", correct: "She will have been studying English for 3 years by June.", reason: "study → studying shaklida bo'lishi kerak." }
  ],
  compareWith: { 
    tense: "Future Perfect", 
    difference: "Future Perfect — kelajakdagi muayyan vaqtgacha ishning BAJARILIB TUGALLANISHI (Natija). Future Perfect Continuous — kelajakdagi muayyan vaqtgacha ishning QANCHA VAQT DAVOM ETIB KELAYOTGANLIGI (Davomiylik).", 
    example: "By next year I will have built my house (Kelasi yilga kelib uyimni qurib tugatgan bo'laman — Future Perfect) vs By next year I will have been building my house for 2 years (Kelasi yilga kelib uyimni qurayotganimga 2 yil bo'lgan bo'ladi — Future Perfect Continuous)" 
  },
  relatedTenses: ["Future Perfect", "Present Perfect Continuous", "Past Perfect Continuous"],
  miniTest: [
    { question: "By June, they ___ (live) in this neighborhood for 10 years.", options: ["will live", "will have been living", "are living", "live"], correct: 1, explanation: "Kelajakdagi ma'lum muddatgacha davom etib keladigan staj/davomiylik: will have been living." },
    { question: "By the time he retires next year, he ___ (drive) buses for 40 years.", options: ["will drive", "will have been driving", "is driving", "drives"], correct: 1, explanation: "Nafaqaga chiqqan paytdagi uzoq davomiy faoliyat: will have been driving." },
    { question: "She ___ (not / work) here very long when she gets promoted next month.", options: ["won't work", "won't have been working", "isn't working", "doesn't work"], correct: 1, explanation: "Kelajakdagi muayyan vaqtga qadar davom etgan qisqa davomiylikning inkor shakli: won't have been working." },
    { question: "By 2050, scientists ___ (research) renewable energy solutions for half a century.", options: ["will research", "will have been researching", "are researching", "researched"], correct: 1, explanation: "2050-yilga kelib yarim asr davomida davom etib keladigan ilmiy jarayon: will have been researching." },
    { question: "By next month, I ___ (manage) this department for exactly five years.", options: ["will manage", "will have been managing", "am managing", "managed"], correct: 1, explanation: "Kelasi oyga kelib 5 yillik boshqaruv davomiyligiga yetish: will have been managing." }
  ]
}
];