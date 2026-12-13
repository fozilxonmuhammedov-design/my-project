/* ============================================================
   LINKING WORDS DATA — v7.0 (TO'LIQ)
   8 ta kategoriya, 64 ta bog'lovchi
   ============================================================ */

const linkingData = {
  categories: [
    /* ============================================================
       1. ADDITION
       ============================================================ */
    {
      id: "addition",
      title: "Addition",
      titleUz: "Qo'shimcha ma'lumot qo'shish",
      description: "Oldin aytilgan fikrga yangi ma'lumot, sabab, dalil yoki fikr qo'shish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "➕",
      words: [
        {
          id: "LW-001",
          word: "Additionally",
          ipa: "/əˈdɪʃənəli/",
          uz: "Bundan tashqari, qo'shimcha ravishda",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "IELTS Writing Task 2, akademik insholar, rasmiy maqolalar.",
          whereUsed: [
            "IELTS Writing Task 2 — asosiy argumentdan keyin qo'shimcha dalil",
            "Akademik insholar — ilmiy maqolalar, tadqiqot hisobotlari",
            "Rasmiy xatlar — biznes yozishmalar",
            "SAT Essay — akademik yozuv"
          ],
          explanation: "Additionally — eng rasmiy va akademik qo'shimcha bog'lovchi. Gap boshida keladi va undan keyin vergul qo'yiladi. Oldingi fikrga mantiqan bog'liq bo'lgan qo'shimcha dalil yoki sabab keltiradi.",
          examples: [
            { sentence: "Additionally, students need practical experience.", translation: "Bundan tashqari, talabalar amaliy tajribaga muhtoj." },
            { sentence: "Additionally, technology makes communication easier.", translation: "Bundan tashqari, texnologiya muloqotni osonlashtiradi." },
            { sentence: "The university offers free courses. Additionally, it provides accommodation.", translation: "Universitet bepul kurslarni taklif qiladi. Bundan tashqari, turar joy bilan ham ta'minlaydi." },
            { sentence: "Additionally, regular exercise reduces stress levels.", translation: "Bundan tashqari, muntazam mashq stress darajasini pasaytiradi." },
            { sentence: "Additionally, the government should invest in renewable energy.", translation: "Bundan tashqari, hukumat qayta tiklanuvchi energiyaga sarmoya kiritishi kerak." }
          ],
          synonyms: ["Furthermore", "Moreover", "In addition", "What is more"],
          antonyms: [],
          grammar: "Ko'pincha yangi gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ Additionally, I also like reading. (noto'g'ri — 'also' ortiqcha)",
            "✅ Additionally, I like reading. (to'g'ri)",
            "❌ Additionally I like reading. (noto'g'ri — vergul yo'q)",
            "✅ Additionally, I like reading. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da band 6.5+ olish uchun kamida 2-3 marta ishlatish tavsiya etiladi.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-002",
          word: "Also",
          ipa: "/ˈɔːlsoʊ/",
          uz: "Shuningdek, ham, yana",
          level: "A2",
          levelLabel: "Neutral",
          pos: "Adverb (ravish)",
          frequency: "very high",
          usage: "Kundalik suhbatlarda, Writing va Speaking'da.",
          whereUsed: [
            "IELTS Speaking Part 1/2/3",
            "IELTS Writing Task 1",
            "IELTS Writing Task 2 — kamroq rasmiy",
            "Kundalik ingliz tili"
          ],
          explanation: "Also — eng ko'p ishlatiladigan qo'shimcha bog'lovchi. Gap o'rtasida (fe'ldan oldin) yoki gap boshida kelishi mumkin.",
          examples: [
            { sentence: "I also study mathematics.", translation: "Men matematikani ham o'rganaman." },
            { sentence: "She is intelligent and also very hardworking.", translation: "U aqlli va shuningdek, juda mehnatkash." },
            { sentence: "Technology also helps people save time.", translation: "Texnologiya odamlarga vaqtni tejashda ham yordam beradi." },
            { sentence: "He also speaks French and German.", translation: "U fransuz va nemis tillarida ham gapiradi." },
            { sentence: "Also, remember to bring your passport.", translation: "Shuningdek, pasportingizni olib kelishni unutmang." }
          ],
          synonyms: ["Too", "As well", "Additionally", "Besides"],
          antonyms: [],
          grammar: "Also odatda asosiy fe'ldan oldin keladi: I also like reading. 'Be' fe'lidan keyin: He is also a student.",
          commonMistakes: [
            "❌ I like also reading. (noto'g'ri — 'also' noto'g'ri joyda)",
            "✅ I also like reading. (to'g'ri)",
            "❌ He also is a student. (noto'g'ri)",
            "✅ He is also a student. (to'g'ri)"
          ],
          ieltsTip: "Speaking'da tabiiy ishlatish mumkin. Writing Task 2 da 'Additionally' yoki 'Furthermore' ni afzal ko'ring.",
          tags: ["neutral", "speaking", "writing", "common"]
        },
        {
          id: "LW-003",
          word: "As well",
          ipa: "/æz wel/",
          uz: "Ham, shuningdek",
          level: "A2",
          levelLabel: "Neutral",
          pos: "Adverbial phrase",
          frequency: "high",
          usage: "Kundalik suhbatlarda, Speaking'da.",
          whereUsed: [
            "IELTS Speaking Part 1/2/3",
            "Kundalik ingliz tili",
            "IELTS Writing Task 1 — kamdan-kam",
            "Rasmiy bo'lmagan xatlar"
          ],
          explanation: "As well — gap oxirida ishlatiladigan qo'shimcha bog'lovchi. 'Too' bilan sinonim, lekin biroz rasmiyroq.",
          examples: [
            { sentence: "I speak English as well.", translation: "Men ingliz tilida ham gaplashaman." },
            { sentence: "She plays football as well.", translation: "U futbol ham o'ynaydi." },
            { sentence: "We need books as well as computers.", translation: "Bizga kompyuterlar bilan bir qatorda kitoblar ham kerak." },
            { sentence: "He speaks Spanish, and he knows Italian as well.", translation: "U ispan tilida gapiradi va italyan tilini ham biladi." },
            { sentence: "You should bring a jacket as well.", translation: "Siz kurtka ham olib kelishingiz kerak." }
          ],
          synonyms: ["Also", "Too", "In addition", "Besides"],
          antonyms: [],
          grammar: "'As well' ko'pincha gap oxirida ishlatiladi.",
          commonMistakes: [
            "❌ I as well speak English. (noto'g'ri)",
            "✅ I speak English as well. (to'g'ri)",
            "❌ As well, I speak English. (noto'g'ri)",
            "✅ I speak English as well. (to'g'ri)"
          ],
          ieltsTip: "Speaking'da tabiiy ishlatish mumkin. Writing'da 'Additionally' afzal.",
          tags: ["neutral", "speaking", "informal"]
        },
        {
          id: "LW-004",
          word: "Furthermore",
          ipa: "/ˌfɜːrðərˈmɔːr/",
          uz: "Bundan tashqari, buning ustiga",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Akademik insholarda, IELTS Writing Task 2.",
          whereUsed: [
            "IELTS Writing Task 2 — asosiy argumentdan keyin kuchli dalil",
            "Akademik insholar",
            "Rasmiy hisobotlar",
            "SAT Essay"
          ],
          explanation: "Furthermore — 'Additionally' dan ham rasmiyroq. Oldingi fikrni nafaqat qo'shadi, balki kuchaytiradi ham. Band 7+ uchun juda muhim.",
          examples: [
            { sentence: "Education improves people's knowledge. Furthermore, it creates better career opportunities.", translation: "Ta'lim odamlarning bilimini oshiradi. Bundan tashqari, yaxshiroq kasbiy imkoniyatlar yaratadi." },
            { sentence: "Exercise improves physical health. Furthermore, it can improve mental well-being.", translation: "Jismoniy mashqlar salomatlikni yaxshilaydi. Bundan tashqari, ruhiy farovonlikka ham ijobiy ta'sir qilishi mumkin." },
            { sentence: "The project is affordable. Furthermore, it is environmentally friendly.", translation: "Loyiha hamyonbop. Buning ustiga, u ekologik jihatdan ham foydali." },
            { sentence: "Furthermore, research shows that bilingual children perform better academically.", translation: "Bundan tashqari, tadqiqotlar ikki tilli bolalar akademik jihatdan yaxshiroq natijalarga erishishini ko'rsatadi." },
            { sentence: "Furthermore, social media has changed the way people communicate.", translation: "Bundan tashqari, ijtimoiy tarmoqlar odamlarning muloqot qilish uslubini o'zgartirdi." }
          ],
          synonyms: ["Moreover", "Additionally", "In addition", "What is more", "Besides"],
          antonyms: [],
          grammar: "Yangi gap boshida kelganda undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ Furthermore, I also like reading. (noto'g'ri)",
            "✅ Furthermore, I like reading. (to'g'ri)",
            "❌ Furthermore I like reading. (noto'g'ri)",
            "✅ Furthermore, I like reading. (to'g'ri)"
          ],
          ieltsTip: "Band 7+ uchun kamida 1-2 marta ishlatish tavsiya etiladi.",
          tags: ["formal", "academic", "writing", "task2", "band7"]
        },
        {
          id: "LW-005",
          word: "Moreover",
          ipa: "/mɔːrˈoʊvər/",
          uz: "Bundan tashqari, buning ustiga, qolaversa",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Kuchli argumentlar keltirishda, IELTS Writing.",
          whereUsed: [
            "IELTS Writing Task 2 — eng kuchli argumentlar",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Moreover — 'Furthermore' bilan deyarli bir xil, lekin yanada kuchliroq dalil keltiradi. 'Moreover' dan keyingi fikr oldingisidan muhimroq bo'lishi kerak.",
          examples: [
            { sentence: "Learning languages improves communication. Moreover, it helps people understand different cultures.", translation: "Tillarni o'rganish muloqotni yaxshilaydi. Bundan tashqari, odamlarga turli madaniyatlarni tushunishga yordam beradi." },
            { sentence: "The city is beautiful. Moreover, it has excellent educational institutions.", translation: "Shahar go'zal. Qolaversa, unda ajoyib ta'lim muassasalari mavjud." },
            { sentence: "This method is effective. Moreover, it saves time and money.", translation: "Bu usul samarali. Buning ustiga, vaqt va pulni tejaydi." },
            { sentence: "Moreover, the study found that regular reading improves vocabulary significantly.", translation: "Bundan tashqari, tadqiqot muntazam o'qish so'z boyligini sezilarli darajada yaxshilashini aniqladi." },
            { sentence: "Moreover, the benefits of exercise extend beyond physical health.", translation: "Bundan tashqari, mashqning foydalari jismoniy salomatlikdan tashqariga ham tarqaladi." }
          ],
          synonyms: ["Furthermore", "Additionally", "In addition", "What is more", "Besides"],
          antonyms: [],
          grammar: "Yangi gap boshida kelganda undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ Moreover, I also like reading. (noto'g'ri)",
            "✅ Moreover, I like reading. (to'g'ri)",
            "❌ Moreover I like reading. (noto'g'ri)",
            "✅ Moreover, I like reading. (to'g'ri)"
          ],
          ieltsTip: "Eng kuchli argumentlaringizni 'Moreover' bilan boshlang. Band 7.5+ uchun foydali.",
          tags: ["formal", "academic", "writing", "task2", "band7-8"]
        },
        {
          id: "LW-006",
          word: "In addition",
          ipa: "/ɪn əˈdɪʃən/",
          uz: "Bundan tashqari, qo'shimcha ravishda",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Prepositional phrase",
          frequency: "high",
          usage: "Writing, Speaking, akademik va rasmiy matnlarda.",
          whereUsed: [
            "IELTS Writing Task 1",
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik matnlar"
          ],
          explanation: "In addition — 'Additionally' bilan deyarli bir xil. 'In addition to' esa undan keyin ot yoki gerund (-ing) keladi.",
          examples: [
            { sentence: "In addition, students should develop critical thinking skills.", translation: "Bundan tashqari, talabalar tanqidiy fikrlash ko'nikmalarini rivojlantirishlari kerak." },
            { sentence: "In addition to English, I am learning mathematics.", translation: "Ingliz tilidan tashqari, men matematikani ham o'rganyapman." },
            { sentence: "In addition, the government should invest in education.", translation: "Bundan tashqari, hukumat ta'limga sarmoya kiritishi kerak." },
            { sentence: "In addition, regular exercise improves sleep quality.", translation: "Bundan tashqari, muntazam mashq uyqu sifatini yaxshilaydi." },
            { sentence: "In addition, online courses offer flexibility for students with jobs.", translation: "Bundan tashqari, onlayn kurslar ish bilan band talabalar uchun moslashuvchanlikni taklif qiladi." }
          ],
          synonyms: ["Additionally", "Furthermore", "Moreover", "What is more"],
          antonyms: [],
          grammar: "'In addition' gap boshida vergul bilan keladi. 'In addition to' dan keyin ot yoki gerund (-ing) keladi.",
          commonMistakes: [
            "❌ In addition to, I study physics. (noto'g'ri)",
            "✅ In addition, I study physics. (to'g'ri)",
            "❌ In addition I study physics. (noto'g'ri — vergul yo'q)",
            "✅ In addition, I study physics. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 1 da 'In addition' juda foydali.",
          tags: ["neutral", "formal", "writing", "task1", "task2"]
        },
        {
          id: "LW-007",
          word: "What is more",
          ipa: "/wɒt ɪz mɔːr/",
          uz: "Bundan tashqari, buning ustiga, qolaversa",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Writing, Speaking.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Rasmiy nutqlar",
            "Akademik matnlar"
          ],
          explanation: "What is more — 'Moreover' ga o'xshash, lekin biroz norasmiyroq. Ko'pincha kutilmagan yoki ahamiyatli dalil keltiradi.",
          examples: [
            { sentence: "The internet provides access to information. What is more, it allows people to communicate globally.", translation: "Internet ma'lumotlarga kirish imkonini beradi. Bundan tashqari, odamlarga butun dunyo bo'ylab muloqot qilish imkonini yaratadi." },
            { sentence: "He is intelligent. What is more, he is extremely hardworking.", translation: "U aqlli. Qolaversa, u nihoyatda mehnatkash." },
            { sentence: "The course is affordable. What is more, it offers high-quality lessons.", translation: "Kurs hamyonbop. Bundan tashqari, u yuqori sifatli darslarni taklif qiladi." },
            { sentence: "What is more, the new policy will benefit low-income families.", translation: "Bundan tashqari, yangi siyosat kam ta'minlangan oilalarga foyda keltiradi." },
            { sentence: "What is more, this approach is both cost-effective and environmentally friendly.", translation: "Bundan tashqari, bu yondashuv ham tejamkor, ham ekologik jihatdan foydali." }
          ],
          synonyms: ["Moreover", "Furthermore", "Additionally", "In addition"],
          antonyms: [],
          grammar: "Yangi gap boshida kelganda undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ What is more, I also like reading. (noto'g'ri)",
            "✅ What is more, I like reading. (to'g'ri)",
            "❌ What is more I like reading. (noto'g'ri)",
            "✅ What is more, I like reading. (to'g'ri)"
          ],
          ieltsTip: "'What is more' ni 'Moreover' bilan almashtirib turing.",
          tags: ["neutral", "formal", "writing", "speaking"]
        }
      ]
    },

    /* ============================================================
       2. EXAMPLES
       ============================================================ */
    {
      id: "examples",
      title: "Examples",
      titleUz: "Misol keltirish va fikrni aniqlashtirish",
      description: "Biror umumiy fikrni tushuntirish, unga misol keltirish yoki aniq ma'lumot berish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "📋",
      words: [
        {
          id: "LW-008",
          word: "For example",
          ipa: "/fɔːr ɪɡˈzæmpəl/",
          uz: "Masalan, misol uchun",
          level: "A2",
          levelLabel: "Neutral",
          pos: "Linking expression",
          frequency: "very high",
          usage: "Umumiy fikrga misol keltirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 1/2/3",
            "Kundalik ingliz tili",
            "SAT Essay"
          ],
          explanation: "For example — eng ko'p ishlatiladigan misol keltirish bog'lovchisi. Gap boshida yoki gap o'rtasida kelishi mumkin.",
          examples: [
            { sentence: "Many countries have beautiful natural places. For example, Indonesia has numerous tropical islands.", translation: "Ko'plab mamlakatlarda go'zal tabiiy joylar mavjud. Masalan, Indoneziyada juda ko'p tropik orollar bor." },
            { sentence: "Technology makes our lives easier. For example, people can communicate through the internet.", translation: "Texnologiya hayotimizni osonlashtiradi. Masalan, odamlar internet orqali muloqot qilishlari mumkin." },
            { sentence: "Some animals are highly intelligent. For example, dolphins can learn complex behaviours.", translation: "Ayrim hayvonlar juda aqlli. Masalan, delfinlar murakkab xatti-harakatlarni o'rganishi mumkin." }
          ],
          synonyms: ["For instance", "As an example", "To illustrate", "Such as"],
          antonyms: [],
          grammar: "Gap boshida kelganda undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ For example students need experience. (noto'g'ri)",
            "✅ For example, students need experience. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da kamida 1-2 marta ishlatish tavsiya etiladi.",
          tags: ["neutral", "writing", "speaking", "common"]
        },
        {
          id: "LW-009",
          word: "For instance",
          ipa: "/fɔːr ˈɪnstəns/",
          uz: "Masalan, misol uchun",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Linking expression",
          frequency: "high",
          usage: "Akademik insholarda, Speaking'da.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik maqolalar",
            "SAT Essay"
          ],
          explanation: "For instance — 'for example' bilan deyarli bir xil. Biroz akademikroq va rasmiyroq tuyuladi.",
          examples: [
            { sentence: "Some students prefer studying independently. For instance, they use online courses.", translation: "Ba'zi talabalar mustaqil o'qishni afzal ko'rishadi. Masalan, ular onlayn kurslardan foydalanishadi." },
            { sentence: "Exercise has many benefits. For instance, walking can improve physical health.", translation: "Jismoniy mashqlarning ko'plab foydalari bor. Masalan, piyoda yurish jismoniy salomatlikni yaxshilashi mumkin." },
            { sentence: "Many countries depend on tourism. For instance, Thailand attracts millions of visitors.", translation: "Ko'plab mamlakatlar turizmga tayanadi. Masalan, Tailand millionlab sayyohlarni jalb qiladi." }
          ],
          synonyms: ["For example", "As an illustration", "To illustrate", "Such as"],
          antonyms: [],
          grammar: "Gap boshida kelganda vergul qo'yiladi.",
          commonMistakes: [
            "❌ For instance students prefer online courses. (noto'g'ri)",
            "✅ For instance, students prefer online courses. (to'g'ri)"
          ],
          ieltsTip: "'For example' bilan almashtirib turing.",
          tags: ["neutral", "academic", "writing", "speaking"]
        },
        {
          id: "LW-010",
          word: "Namely",
          ipa: "/ˈneɪmli/",
          uz: "Ya'ni, aniqrog'i, xususan",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "medium",
          usage: "Oldin aytilgan umumiy ma'lumotni aniqlashtirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hisobotlar",
            "SAT Essay"
          ],
          explanation: "Namely — oddiy misol keltirishdan farq qiladi. U umumiy ma'lumotni aniqlashtiradi va aynan qaysi narsa yoki odam nazarda tutilayotganini ko'rsatadi.",
          examples: [
            { sentence: "I have two main goals, namely, improving my English and mathematics.", translation: "Mening ikkita asosiy maqsadim bor, ya'ni ingliz tili va matematikamni yaxshilash." },
            { sentence: "Three countries participated in the project, namely, Japan, Germany and Canada.", translation: "Loyihada uchta mamlakat ishtirok etdi, ya'ni Yaponiya, Germaniya va Kanada." },
            { sentence: "There are two problems, namely, cost and quality.", translation: "Ikkita muammo bor, ya'ni narx va sifat." }
          ],
          synonyms: ["Specifically", "That is", "In particular", "More precisely"],
          antonyms: [],
          grammar: "Namely ko'pincha oldingi umumiy fikrdan keyin keladi va vergul bilan ajratiladi.",
          commonMistakes: [
            "❌ I have two goals namely English and math. (noto'g'ri)",
            "✅ I have two goals, namely, English and math. (to'g'ri)"
          ],
          ieltsTip: "'Namely' ni aniq ro'yxat yoki tushuntirish kerak bo'lganda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-011",
          word: "Specifically",
          ipa: "/spəˈsɪfɪkli/",
          uz: "Xususan, aniqrog'i, aynan",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Umumiy fikrni aniqlashtirishda, muayyan narsani ajratib ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hisobotlar",
            "SAT Essay"
          ],
          explanation: "Specifically — umumiy fikrni aniqlashtiradi va aynan qaysi narsa yoki odam nazarda tutilayotganini ko'rsatadi.",
          examples: [
            { sentence: "I am interested in science, specifically, physics and biology.", translation: "Men ilm-fanga qiziqaman, xususan, fizika va biologiyaga." },
            { sentence: "This course is designed specifically for beginners.", translation: "Bu kurs aynan boshlovchilar uchun ishlab chiqilgan." },
            { sentence: "Specifically, I want to study theoretical physics.", translation: "Xususan, men nazariy fizikani o'rganishni xohlayman." }
          ],
          synonyms: ["Particularly", "Especially", "In particular", "Precisely", "Namely"],
          antonyms: [],
          grammar: "Specifically turli joylarda kelishi mumkin: gap boshida, o'rtasida, fe'ldan keyin.",
          commonMistakes: [
            "❌ Specifically I want to study physics. (noto'g'ri)",
            "✅ Specifically, I want to study physics. (to'g'ri)"
          ],
          ieltsTip: "Aniq fikr yoki ma'lumot berganda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        }
      ]
    },

    /* ============================================================
       3. DEFINING / CLARIFYING
       ============================================================ */
    {
      id: "defining-clarifying",
      title: "Defining / Clarifying",
      titleUz: "Fikrni aniqlashtirish va boshqacha tushuntirish",
      description: "Biror fikrni yanada tushunarli qilish, qayta izohlash yoki aniqlik kiritish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "🔍",
      words: [
        {
          id: "LW-012",
          word: "In other words",
          ipa: "/ɪn ˈʌðər wɜːrdz/",
          uz: "Boshqacha aytganda, boshqa so'zlar bilan aytganda, ya'ni",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Linking expression",
          frequency: "high",
          usage: "Murakkab fikrni sodda tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "In other words — murakkab fikrni sodda tushuntirishda ishlatiladi. Oldingi gapni boshqa so'zlar bilan takrorlaydi.",
          examples: [
            { sentence: "Success requires hard work. In other words, you cannot achieve great things without effort.", translation: "Muvaffaqiyat qattiq mehnatni talab qiladi. Boshqacha aytganda, harakat qilmasdan katta yutuqlarga erisha olmaysiz." },
            { sentence: "He is financially independent. In other words, he earns enough money to support himself.", translation: "U moliyaviy jihatdan mustaqil. Boshqacha aytganda, o'zini ta'minlash uchun yetarli pul topadi." },
            { sentence: "Learning a language takes time. In other words, you should not expect immediate results.", translation: "Til o'rganish vaqt talab qiladi. Boshqacha aytganda, darhol natija kutmasligingiz kerak." }
          ],
          synonyms: ["Put differently", "To put it another way", "In simple terms", "That is to say", "Simply put"],
          antonyms: [],
          grammar: "Ko'pincha yangi gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ In other words you need to study. (noto'g'ri)",
            "✅ In other words, you need to study. (to'g'ri)"
          ],
          ieltsTip: "Murakkab fikrni tushuntirishda ishlating.",
          tags: ["neutral", "academic", "writing", "speaking"]
        },
        {
          id: "LW-013",
          word: "That is",
          ipa: "/ðæt ɪz/",
          uz: "Ya'ni, aniqrog'i, boshqacha aytganda",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Linking expression",
          frequency: "high",
          usage: "Oldingi fikrga aniqlik kiritishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Rasmiy xatlar",
            "Kundalik muloqot"
          ],
          explanation: "That is — oldingi fikrga aniq izoh yoki ta'rif berish uchun ishlatiladi. 'That is,' (vergul bilan) = ya'ni/aniqrog'i.",
          examples: [
            { sentence: "I work remotely, that is, I work from home.", translation: "Men masofadan ishlayman, ya'ni uydan ishlayman." },
            { sentence: "He is bilingual, that is, he can speak two languages.", translation: "U ikki tilli, ya'ni ikkita tilda gaplasha oladi." },
            { sentence: "The exam is optional, that is, students do not have to take it.", translation: "Imtihon ixtiyoriy, ya'ni talabalar uni topshirishlari shart emas." }
          ],
          synonyms: ["In other words", "Namely", "That is to say", "Specifically"],
          antonyms: [],
          grammar: "'That is,' (vergul bilan) = ya'ni/aniqrog'i.",
          commonMistakes: [
            "❌ He is bilingual that is he speaks two languages. (noto'g'ri)",
            "✅ He is bilingual, that is, he speaks two languages. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da atamalarni tushuntirishda ishlating.",
          tags: ["neutral", "formal", "writing", "academic"]
        },
        {
          id: "LW-014",
          word: "Essentially",
          ipa: "/ɪˈsenʃəli/",
          uz: "Aslida, mohiyatan, eng asosiy jihatdan",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "medium",
          usage: "Biror narsaning eng muhim, asosiy yoki tub mohiyatini tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Essentially — biror narsaning eng muhim, asosiy yoki tub mohiyatini tushuntirish uchun ishlatiladi.",
          examples: [
            { sentence: "Essentially, education is a process of developing knowledge and skills.", translation: "Mohiyatan, ta'lim bilim va ko'nikmalarni rivojlantirish jarayonidir." },
            { sentence: "The two methods are essentially the same.", translation: "Bu ikki usul mohiyatan bir xil." },
            { sentence: "A computer is essentially a machine that processes information.", translation: "Kompyuter mohiyatan ma'lumotlarni qayta ishlaydigan qurilmadir." }
          ],
          synonyms: ["Basically", "Fundamentally", "At its core", "In essence", "Primarily"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida yoki gap o'rtasida keladi.",
          commonMistakes: [
            "❌ Essentially education is important. (noto'g'ri)",
            "✅ Essentially, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da murakkab mavzuni asosiy fikrga keltirishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-015",
          word: "Effectively",
          ipa: "/ɪˈfektɪvli/",
          uz: "Samarali ravishda, amalda, aslida",
          level: "B2",
          levelLabel: "Neutral / Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Ish yoki o'qish samaradorligini tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Biznes matnlari",
            "Rasmiy hisobotlar"
          ],
          explanation: "Effectively — ikki ma'noda ishlatiladi: 1) samarali ravishda, 2) amalda/natijada.",
          examples: [
            { sentence: "Students should learn how to manage their time effectively.", translation: "Talabalar vaqtlarini samarali boshqarishni o'rganishlari kerak." },
            { sentence: "This method effectively reduces unnecessary expenses.", translation: "Bu usul keraksiz xarajatlarni samarali ravishda kamaytiradi." },
            { sentence: "The new law effectively changed the education system.", translation: "Yangi qonun amalda ta'lim tizimini o'zgartirdi." }
          ],
          synonyms: ["Efficiently", "Successfully", "Productively", "In practice", "In effect"],
          antonyms: [],
          grammar: "Odatda fe'ldan keyin yoki gap oxirida keladi.",
          commonMistakes: [
            "❌ The method is effectively. (noto'g'ri)",
            "✅ The method is effective. (to'g'ri — sifat)"
          ],
          ieltsTip: "Samaradorlik yoki amaliy natijani ko'rsatishda ishlating.",
          tags: ["neutral", "formal", "academic", "writing", "task2"]
        }
      ]
    },

    /* ============================================================
       4. EMPHASIZING
       ============================================================ */
    {
      id: "emphasizing",
      title: "Emphasizing",
      titleUz: "Fikrni ta'kidlash va kuchaytirish",
      description: "Biror fikrning muhimligini ko'rsatish, aytilgan ma'lumotni kuchaytirish yoki uning haqiqat ekanini alohida ta'kidlash uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "💪",
      words: [
        {
          id: "LW-016",
          word: "In fact",
          ipa: "/ɪn fækt/",
          uz: "Aslida, darhaqiqat, haqiqatda",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Linking adverb / discourse marker",
          frequency: "very high",
          usage: "Biror fikrni kuchaytirishda, noto'g'ri tushunchani tuzatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik maqolalar",
            "Kundalik muloqot"
          ],
          explanation: "In fact — haqiqatni ochib beradi yoki oldingi fikrni tuzatadi. Uchta holatda ishlatiladi: 1) fikrni kuchaytirish, 2) noto'g'ri tushunchani tuzatish, 3) kutilmagan haqiqatni ko'rsatish.",
          examples: [
            { sentence: "In fact, I enjoy reading.", translation: "Aslida, men kitob o'qishni yoqtiraman." },
            { sentence: "She is very intelligent. In fact, she is one of the best students.", translation: "U juda aqlli. Darhaqiqat, u eng yaxshi o'quvchilardan biri." },
            { sentence: "He doesn't dislike mathematics. In fact, he loves it.", translation: "U matematikani yoqtirmaydi emas. Aksincha, uni juda yaxshi ko'radi." },
            { sentence: "I thought the city was small. In fact, it is enormous.", translation: "Men shaharni kichik deb o'ylagandim. Aslida, u juda katta." }
          ],
          synonyms: ["Actually", "Indeed", "As a matter of fact", "In reality", "Certainly", "Truly"],
          antonyms: [],
          grammar: "Gap boshida yoki o'rtasida keladi: 'In fact, I know him.' Gap boshida ishlatilganda vergul qo'yiladi.",
          commonMistakes: [
            "❌ In fact I know him. (noto'g'ri)",
            "✅ In fact, I know him. (to'g'ri)"
          ],
          ieltsTip: "Noto'g'ri tushunchani tuzatishda yoki fikrni kuchaytirishda ishlating.",
          tags: ["neutral", "academic", "writing", "speaking"]
        },
        {
          id: "LW-017",
          word: "Indeed",
          ipa: "/ɪnˈdiːd/",
          uz: "Darhaqiqat, haqiqatan ham, rostdan ham, chindan ham",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Biror fikrni kuchli tasdiqlashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3 — rozilik bildirishda",
            "Akademik maqolalar",
            "Rasmiy nutqlar"
          ],
          explanation: "Indeed — fikrni kuchli tasdiqlaydi va ta'kidlaydi. 'In fact' dan farqi — 'indeed' ko'proq tasdiqlash va kuchaytirish uchun.",
          examples: [
            { sentence: "She is indeed talented.", translation: "U haqiqatan ham iste'dodli." },
            { sentence: "Indeed, education changes lives.", translation: "Darhaqiqat, ta'lim hayotni o'zgartiradi." },
            { sentence: "This is indeed a serious problem.", translation: "Bu haqiqatan ham jiddiy muammo." },
            { sentence: "It is indeed possible to learn a language independently.", translation: "Tilni mustaqil ravishda o'rganish haqiqatan ham mumkin." }
          ],
          synonyms: ["Certainly", "Truly", "Really", "Definitely", "Undoubtedly", "In fact"],
          antonyms: [],
          grammar: "Gap boshida yoki fe'ldan keyin keladi.",
          commonMistakes: [
            "❌ Indeed she is talented. (noto'g'ri)",
            "✅ Indeed, she is talented. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da fikrni kuchli tasdiqlashda ishlating.",
          tags: ["formal", "academic", "writing", "speaking"]
        }
      ]
    },

    /* ============================================================
       5. CAUSE & EFFECT
       ============================================================ */
    {
      id: "cause-effect",
      title: "Cause & Effect",
      titleUz: "Sabab va natija",
      description: "Biror hodisa nima sababdan sodir bo'lganini va uning natijasida nima yuz berganini tushuntirish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "🎯",
      words: [
        {
          id: "LW-018",
          word: "Accordingly",
          ipa: "/əˈkɔːrdɪŋli/",
          uz: "Shunga muvofiq, shunga yarasha, shu sababli",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "medium",
          usage: "Biror vaziyat yoki yangi ma'lumotga mos ravishda qaror, harakat yoki o'zgarish amalga oshirilganda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hisobotlar",
            "Biznes matnlari"
          ],
          explanation: "Accordingly — har doim oddiy sabab-natijani emas, balki vaziyatga mos ravishda qilingan harakatni ham anglatadi.",
          examples: [
            { sentence: "The weather has changed. Accordingly, we have changed our plans.", translation: "Ob-havo o'zgardi. Shunga muvofiq, rejalarimizni ham o'zgartirdik." },
            { sentence: "Students have different abilities. Teachers should act accordingly.", translation: "Talabalarning qobiliyatlari turlicha. O'qituvchilar shunga mos ravishda harakat qilishlari kerak." },
            { sentence: "The demand for the product increased. Accordingly, the company expanded its production.", translation: "Mahsulotga talab oshdi. Shunga muvofiq, kompaniya ishlab chiqarishni kengaytirdi." }
          ],
          synonyms: ["Consequently", "Therefore", "Appropriately", "In response", "As a result"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida yoki gap oxirida keladi.",
          commonMistakes: [
            "❌ Accordingly, I changed my plans. (to'g'ri)",
            "✅ I changed my plans accordingly. (to'g'ri)"
          ],
          ieltsTip: "Vaziyatga mos harakatni ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-019",
          word: "As a result",
          ipa: "/æz ə rɪˈzʌlt/",
          uz: "Natijada, oqibatda, shu sababli",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Linking expression",
          frequency: "very high",
          usage: "Biror sabab tufayli yuzaga kelgan natijani tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "As a result — eng ko'p ishlatiladigan natija bog'lovchisi. 'As a result of' esa undan keyin ot yoki otli birikma keladi.",
          examples: [
            { sentence: "He studied hard. As a result, he passed the examination.", translation: "U qattiq o'qidi. Natijada, imtihondan o'tdi." },
            { sentence: "Many forests are being destroyed. As a result, some animal species are losing their habitats.", translation: "Ko'plab o'rmonlar yo'q qilinmoqda. Natijada, ayrim hayvon turlari yashash joylarini yo'qotmoqda." },
            { sentence: "The company invested in technology. As a result, its productivity increased.", translation: "Kompaniya texnologiyaga sarmoya kiritdi. Natijada, uning unumdorligi oshdi." }
          ],
          synonyms: ["Consequently", "Therefore", "Hence", "Thus", "For that reason"],
          antonyms: [],
          grammar: "'As a result' gap boshida vergul bilan keladi. 'As a result of' dan keyin ot keladi.",
          commonMistakes: [
            "❌ As a result of, he passed. (noto'g'ri)",
            "✅ As a result, he passed. (to'g'ri)",
            "✅ As a result of hard work, he passed. (to'g'ri — ot bilan)"
          ],
          ieltsTip: "IELTS Writing Task 2 da natijani ko'rsatishda ishlating.",
          tags: ["neutral", "academic", "writing", "task2"]
        },
        {
          id: "LW-020",
          word: "As such",
          ipa: "/æz sʌtʃ/",
          uz: "Shu sababli, shunday ekan, shu tariqa",
          level: "B2",
          levelLabel: "Formal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Oldingi gapdagi holat yoki xususiyatdan mantiqiy xulosa chiqarishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hisobotlar",
            "SAT Essay"
          ],
          explanation: "As such — oldingi gapdagi maqom yoki xususiyatdan kelib chiqadigan mantiqiy xulosa. 'As a result' bilan har doim bir xil emas.",
          examples: [
            { sentence: "He is the team leader. As such, he is responsible for making important decisions.", translation: "U jamoa rahbari. Shunday ekan, muhim qarorlar qabul qilish uchun mas'uldir." },
            { sentence: "Education is a fundamental human right. As such, it should be accessible to everyone.", translation: "Ta'lim insonning asosiy huquqidir. Shu sababli, u hamma uchun ochiq bo'lishi kerak." },
            { sentence: "This is a scientific experiment. As such, it must follow specific procedures.", translation: "Bu ilmiy tajriba. Shunday ekan, u muayyan tartiblarga amal qilishi kerak." }
          ],
          synonyms: ["Therefore", "Consequently", "For this reason", "In that capacity"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida keladi.",
          commonMistakes: [
            "❌ As such, he is a leader. (to'g'ri, lekin kontekst muhim)",
            "✅ He is a leader. As such, he must decide. (to'g'ri)"
          ],
          ieltsTip: "Maqom yoki xususiyatdan xulosa chiqarishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-021",
          word: "Because",
          ipa: "/bɪˈkɔːz/",
          uz: "Chunki, sababi, ... sababli",
          level: "A2",
          levelLabel: "Neutral",
          pos: "Subordinating conjunction (ergashtiruvchi bog'lovchi)",
          frequency: "very high",
          usage: "Biror hodisaning sababini tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Kundalik ingliz tili",
            "Akademik matnlar"
          ],
          explanation: "Because — eng ko'p ishlatiladigan sabab bog'lovchisi. Undan keyin to'liq ega va kesimga ega gap keladi.",
          examples: [
            { sentence: "I study English because I want to study abroad.", translation: "Men chet elda o'qishni xohlaganim uchun ingliz tilini o'rganaman." },
            { sentence: "Many animals are endangered because their habitats are being destroyed.", translation: "Ko'plab hayvonlar yashash joylari yo'q qilinayotgani sababli yo'qolib ketish xavfi ostida." },
            { sentence: "Education is important because it develops critical thinking.", translation: "Ta'lim muhim, chunki u tanqidiy fikrlashni rivojlantiradi." }
          ],
          synonyms: ["Since", "As", "Given that", "Due to the fact that"],
          antonyms: [],
          grammar: "Because + subject + verb. Gap boshida yoki o'rtasida keladi.",
          commonMistakes: [
            "❌ Because he was tired, so he slept. (noto'g'ri — 'so' ortiqcha)",
            "✅ Because he was tired, he slept. (to'g'ri)",
            "✅ He was tired, so he slept. (to'g'ri)"
          ],
          ieltsTip: "Sababni tushuntirishda ishlating. 'Because' va 'so' ni bir gapda ishlatmang.",
          tags: ["neutral", "writing", "speaking", "common"]
        },
        {
          id: "LW-022",
          word: "For",
          ipa: "/fɔːr/",
          uz: "Chunki, negaki, sababi",
          level: "B2",
          levelLabel: "Formal / Literary",
          pos: "Coordinating conjunction (teng bog'lovchi)",
          frequency: "medium",
          usage: "Biror fikrning sababini tushuntirishda. Rasmiy va adabiy uslubda.",
          whereUsed: [
            "Akademik matnlar",
            "Adabiy matnlar",
            "Rasmiy nutqlar"
          ],
          explanation: "For — sabab ma'nosida 'because' ga qaraganda rasmiyroq va adabiyroq eshitiladi. Ko'proq yozma ingliz tilida uchraydi.",
          examples: [
            { sentence: "We should protect nature, for it is essential to human survival.", translation: "Biz tabiatni himoya qilishimiz kerak, chunki u insoniyatning yashab qolishi uchun juda muhim." },
            { sentence: "He could not attend the meeting, for he was ill.", translation: "U yig'ilishga qatnasha olmadi, chunki kasal edi." },
            { sentence: "People respect her, for she is honest and hardworking.", translation: "Odamlar uni hurmat qilishadi, chunki u halol va mehnatkash." }
          ],
          synonyms: ["Because", "Since", "As", "Given that"],
          antonyms: [],
          grammar: "For odatda ikkita mustaqil gapni bog'laydi: 'He stayed home, for he was tired.'",
          commonMistakes: [
            "❌ For he was tired, he stayed home. (noto'g'ri — 'for' gap boshida kamdan-kam)",
            "✅ He stayed home, for he was tired. (to'g'ri)"
          ],
          ieltsTip: "Adabiy va rasmiy uslubda ishlating.",
          tags: ["formal", "literary", "writing"]
        },
        {
          id: "LW-023",
          word: "Since",
          ipa: "/sɪns/",
          uz: "Chunki, sababi, ... sababli",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Subordinating conjunction (sabab ma'nosida)",
          frequency: "high",
          usage: "Biror hodisaning sababini tushuntirishda. Ayniqsa, sabab tinglovchiga ma'lum bo'lsa.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "Kundalik muloqot"
          ],
          explanation: "Since — sabab ma'nosida 'because' ga o'xshash. Lekin 'since' ikki xil ma'noda ishlatiladi: 1) sabab, 2) vaqt. Kontekstdan ajratish kerak.",
          examples: [
            { sentence: "Since it was raining, we stayed at home.", translation: "Yomg'ir yog'ayotgani sababli, biz uyda qoldik." },
            { sentence: "Since education is important, governments should invest more in schools.", translation: "Ta'lim muhim bo'lgani sababli, hukumatlar maktablarga ko'proq sarmoya kiritishlari kerak." },
            { sentence: "Since he had no experience, he found the task difficult.", translation: "Uning tajribasi bo'lmagani sababli, vazifani qiyin deb topdi." }
          ],
          synonyms: ["Because", "As", "Given that", "Seeing that", "Inasmuch as"],
          antonyms: [],
          grammar: "Since + subject + verb. Sabab yoki vaqt ma'nosida kelishi mumkin.",
          commonMistakes: [
            "❌ Since it was raining, so we stayed. (noto'g'ri — 'so' ortiqcha)",
            "✅ Since it was raining, we stayed. (to'g'ri)"
          ],
          ieltsTip: "Ma'lum sababni tushuntirishda ishlating.",
          tags: ["neutral", "academic", "writing"]
        },
        {
          id: "LW-024",
          word: "So",
          ipa: "/soʊ/",
          uz: "Shuning uchun, shu sababli, natijada, demak",
          level: "A2",
          levelLabel: "Neutral / Everyday",
          pos: "Coordinating conjunction (natija ma'nosida)",
          frequency: "very high",
          usage: "Biror sababdan kelib chiqqan natijani ifodalashda. Kundalik suhbatlarda juda ko'p ishlatiladi.",
          whereUsed: [
            "IELTS Speaking",
            "Kundalik ingliz tili",
            "Norasmiy yozuv",
            "IELTS Writing Task 1"
          ],
          explanation: "So — eng ko'p ishlatiladigan natija bog'lovchisi. Cause + so + Effect. 'Because' va 'so' ni bir gapda ishlatmang.",
          examples: [
            { sentence: "I was tired, so I went to bed early.", translation: "Men charchagan edim, shuning uchun erta uxladim." },
            { sentence: "He studied hard, so he passed the exam.", translation: "U qattiq o'qidi, shuning uchun imtihondan o'tdi." },
            { sentence: "It was getting dark, so we decided to return home.", translation: "Qorong'i tushayotgan edi, shuning uchun uyga qaytishga qaror qildik." }
          ],
          synonyms: ["Therefore", "Consequently", "Thus", "As a result", "Hence"],
          antonyms: [],
          grammar: "Cause + so + Effect.",
          commonMistakes: [
            "❌ Because I was tired, so I slept. (noto'g'ri)",
            "✅ Because I was tired, I slept. (to'g'ri)",
            "✅ I was tired, so I slept. (to'g'ri)"
          ],
          ieltsTip: "Kundalik suhbatlarda tabiiy ishlatish mumkin. Writing'da 'Therefore' yoki 'Consequently' afzal.",
          tags: ["neutral", "everyday", "speaking", "writing"]
        },
        {
          id: "LW-025",
          word: "Consequently",
          ipa: "/ˈkɑːnsɪkwentli/",
          uz: "Natijada, oqibatda, shu sababli",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Biror sabab yoki hodisadan keyin yuzaga kelgan natijani rasmiy va akademik usulda ifodalashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hisobotlar",
            "SAT Essay"
          ],
          explanation: "Consequently — 'as a result' ning rasmiy varianti. IELTS Writing Task 2 uchun juda foydali.",
          examples: [
            { sentence: "Many people do not exercise regularly. Consequently, they may experience health problems.", translation: "Ko'plab odamlar muntazam jismoniy mashq qilishmaydi. Natijada, ularda sog'liq bilan bog'liq muammolar yuzaga kelishi mumkin." },
            { sentence: "The company invested in research. Consequently, it developed new products.", translation: "Kompaniya tadqiqotga sarmoya kiritdi. Natijada, yangi mahsulotlarni ishlab chiqdi." },
            { sentence: "Deforestation destroys natural habitats. Consequently, some species face extinction.", translation: "O'rmonlarning kesilishi tabiiy yashash joylarini yo'q qiladi. Natijada, ayrim turlar yo'qolib ketish xavfiga duch keladi." }
          ],
          synonyms: ["As a result", "Therefore", "Hence", "Thus", "Accordingly"],
          antonyms: [],
          grammar: "Odatda gap boshida kelganda undan keyin vergul ishlatiladi.",
          commonMistakes: [
            "❌ Consequently the situation improved. (noto'g'ri)",
            "✅ Consequently, the situation improved. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da natijani rasmiy usulda ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-026",
          word: "For that reason",
          ipa: "/fɔːr ðæt ˈriːzən/",
          uz: "Shu sababli, ana shu sababdan, shuning uchun",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Oldingi gapda aytilgan sababga qaytib, uning natijasini tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Rasmiy xatlar",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "For that reason — oldingi sababga ishora qiladi. 'For this reason' bilan deyarli bir xil.",
          examples: [
            { sentence: "Education is essential for development. For that reason, governments should invest in it.", translation: "Ta'lim rivojlanish uchun muhim. Shu sababli, hukumatlar unga sarmoya kiritishlari kerak." },
            { sentence: "The weather was dangerous. For that reason, the flight was cancelled.", translation: "Ob-havo xavfli edi. Shu sababli, parvoz bekor qilindi." },
            { sentence: "I want to improve my English. For that reason, I practise every day.", translation: "Men ingliz tilimni yaxshilamoqchiman. Shu sababli, har kuni mashq qilaman." }
          ],
          synonyms: ["Therefore", "Consequently", "As a result", "Hence", "For this reason"],
          antonyms: [],
          grammar: "Ko'pincha mustaqil gap boshida ishlatiladi.",
          commonMistakes: [
            "❌ For that reason I practise. (noto'g'ri)",
            "✅ For that reason, I practise. (to'g'ri)"
          ],
          ieltsTip: "Oldingi sababga ishora qilishda ishlating.",
          tags: ["neutral", "formal", "writing"]
        },
        {
          id: "LW-027",
          word: "Hence",
          ipa: "/hens/",
          uz: "Shu sababli, demak, shundan kelib chiqib, natijada",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "medium",
          usage: "Akademik maqolalarda, ilmiy izohlarda, mantiqiy xulosalarda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Ilmiy matnlar",
            "SAT Essay"
          ],
          explanation: "Hence — qisqa va rasmiy xulosa. Ko'pincha otli birikma bilan ham keladi: 'He was inexperienced, hence the mistake.'",
          examples: [
            { sentence: "The demand for energy is increasing; hence, more renewable sources are needed.", translation: "Energiyaga talab ortib bormoqda; shu sababli, ko'proq qayta tiklanadigan manbalar kerak." },
            { sentence: "Water is essential for life; hence, its conservation is important.", translation: "Suv hayot uchun zarur; shu sababli, uni tejash muhim." },
            { sentence: "The evidence was insufficient; hence, no final decision was made.", translation: "Dalillar yetarli emas edi; shu sababli, yakuniy qaror qabul qilinmadi." }
          ],
          synonyms: ["Therefore", "Thus", "Consequently", "Accordingly", "As a result"],
          antonyms: [],
          grammar: "Ko'pincha nuqtali vergul yoki nuqtadan keyin keladi.",
          commonMistakes: [
            "❌ He was inexperienced, hence the mistake. (to'g'ri, lekin norasmiy)",
            "✅ He was inexperienced; hence, he made a mistake. (to'g'ri)"
          ],
          ieltsTip: "Qisqa va akademik xulosa uchun ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-028",
          word: "Therefore",
          ipa: "/ˈðerfɔːr/",
          uz: "Shuning uchun, demak, shu sababli, binobarin",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "very high",
          usage: "Biror fakt, sabab yoki dalildan mantiqiy xulosa chiqarishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "SAT Reading",
            "Akademik maqolalar",
            "Rasmiy nutqlar"
          ],
          explanation: "Therefore — eng ko'p ishlatiladigan mantiqiy xulosa bog'lovchisi. IELTS Writing va SAT Reading uchun juda muhim.",
          examples: [
            { sentence: "Education improves people's knowledge. Therefore, it is essential for society.", translation: "Ta'lim insonlarning bilimini oshiradi. Shuning uchun, u jamiyat uchun juda muhim." },
            { sentence: "The company lost a large amount of money. Therefore, it had to reduce its expenses.", translation: "Kompaniya katta miqdordagi pulni yo'qotdi. Shuning uchun, xarajatlarini kamaytirishga majbur bo'ldi." },
            { sentence: "All humans need clean water. Therefore, protecting water resources is essential.", translation: "Barcha insonlarga toza suv kerak. Shuning uchun, suv resurslarini himoya qilish juda muhim." }
          ],
          synonyms: ["Consequently", "Hence", "Thus", "As a result", "Accordingly"],
          antonyms: [],
          grammar: "Nuqta yoki nuqtali verguldan keyin keladi: 'He was ill; therefore, he stayed home.'",
          commonMistakes: [
            "❌ He was tired, therefore he slept. (noto'g'ri — vergul)",
            "✅ He was tired; therefore, he slept. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da mantiqiy xulosa chiqarishda ishlating.",
          tags: ["formal", "academic", "writing", "task2", "band7"]
        },
        {
          id: "LW-029",
          word: "Thus",
          ipa: "/ðʌs/",
          uz: "Shu tariqa, shunday qilib, natijada, demak",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Biror jarayon natijasini ko'rsatishda, mantiqiy xulosa chiqarishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Ilmiy yozuvlar",
            "SAT Essay"
          ],
          explanation: "Thus — ikki xil holatda: 1) natija bildiradi, 2) usul yoki jarayon natijasini bildiradi.",
          examples: [
            { sentence: "Regular practice improves skills, thus increasing confidence.", translation: "Muntazam mashq ko'nikmalarni yaxshilaydi va shu orqali ishonchni oshiradi." },
            { sentence: "The company reduced its expenses, thus improving its financial position.", translation: "Kompaniya xarajatlarini kamaytirdi va shu tariqa moliyaviy holatini yaxshiladi." },
            { sentence: "People need clean energy. Thus, renewable energy sources are becoming increasingly important.", translation: "Odamlarga toza energiya kerak. Shu sababli, qayta tiklanadigan energiya manbalari tobora muhimlashmoqda." }
          ],
          synonyms: ["Therefore", "Hence", "Consequently", "In this way", "As a result"],
          antonyms: [],
          grammar: "Thus + V-ing (natija) yoki Thus, + mustaqil gap.",
          commonMistakes: [
            "❌ Thus, he succeeded. (to'g'ri, lekin ko'pincha nuqtali vergul bilan)",
            "✅ He was well-prepared; thus, he succeeded. (to'g'ri)"
          ],
          ieltsTip: "Akademik va ilmiy yozuvlarda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-030",
          word: "To this end",
          ipa: "/tə ðɪs end/",
          uz: "Shu maqsadda, bu maqsadga erishish uchun, shu yo'lda",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Muayyan maqsadga erishish uchun qilinadigan harakatni ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "To this end — oddiy sabab yoki natijani emas, balki muayyan maqsadga erishish uchun qilinadigan harakatni ko'rsatadi. 'Therefore' dan farqi — 'to this end' maqsadga ishora qiladi.",
          examples: [
            { sentence: "Education should be accessible to everyone. To this end, governments must build more schools.", translation: "Ta'lim hamma uchun ochiq bo'lishi kerak. Shu maqsadda, hukumatlar ko'proq maktablar qurishlari kerak." },
            { sentence: "We want to improve environmental protection. To this end, we have introduced several new policies.", translation: "Biz atrof-muhitni muhofaza qilishni yaxshilamoqchimiz. Shu maqsadda, bir nechta yangi siyosatlarni joriy qildik." },
            { sentence: "I want to achieve a high SAT score. To this end, I practise mathematics and reading regularly.", translation: "Men SAT'dan yuqori ball olishni xohlayman. Shu maqsadda, matematika va Reading'ni muntazam mashq qilaman." }
          ],
          synonyms: ["For this purpose", "With this aim", "In order to achieve this", "With this objective", "For that purpose"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ To this end, I study. (to'g'ri)",
            "✅ To this end, I practise every day. (to'g'ri)"
          ],
          ieltsTip: "Maqsadga erishish harakatini ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        }
      ]
    },

    /* ============================================================
       6. COMPARING — Taqqoslash
       ============================================================ */
    {
      id: "comparing",
      title: "Comparing",
      titleUz: "Taqqoslash va o'xshashlikni ifodalash",
      description: "Ikki odam, narsa, hodisa yoki fikr o'rtasidagi o'xshashlikni ko'rsatish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "⚖️",
      words: [
        {
          id: "LW-031",
          word: "Likewise",
          ipa: "/ˈlaɪkwaɪz/",
          uz: "Xuddi shunday, shuningdek, shu singari",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Adverb (ravish)",
          frequency: "medium",
          usage: "Biror fikrga o'xshash ikkinchi fikr qo'shishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik maqolalar",
            "Rasmiy nutqlar"
          ],
          explanation: "Likewise — birinchi fikrga o'xshash ikkinchi fikrni qo'shadi. 'Similarly' bilan deyarli bir xil.",
          examples: [
            { sentence: "Education improves knowledge. Likewise, experience develops practical skills.", translation: "Ta'lim bilimni oshiradi. Xuddi shuningdek, tajriba amaliy ko'nikmalarni rivojlantiradi." },
            { sentence: "My brother enjoys reading. Likewise, I love books.", translation: "Akam kitob o'qishni yoqtiradi. Xuddi shuningdek, men ham kitoblarni yaxshi ko'raman." },
            { sentence: "Technology has changed communication. Likewise, it has transformed education.", translation: "Texnologiya muloqotni o'zgartirdi. Xuddi shuningdek, ta'limni ham o'zgartirdi." }
          ],
          synonyms: ["Similarly", "In the same way", "Equally", "Correspondingly", "In a similar manner"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ Likewise I love books. (noto'g'ri)",
            "✅ Likewise, I love books. (to'g'ri)"
          ],
          ieltsTip: "O'xshash fikr qo'shishda ishlating.",
          tags: ["neutral", "formal", "writing", "speaking"]
        },
        {
          id: "LW-032",
          word: "Similarly",
          ipa: "/ˈsɪmələrli/",
          uz: "Xuddi shunday, shunga o'xshash tarzda, o'xshash ravishda",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Ikki hodisani taqqoslashda, o'xshash xususiyatlarni ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 1",
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Ilmiy maqolalar"
          ],
          explanation: "Similarly — ikki narsa yoki hodisaning o'xshashligini ko'rsatadi. 'Likewise' bilan deyarli bir xil, lekin akademikroq.",
          examples: [
            { sentence: "Japan has a highly developed economy. Similarly, South Korea has a strong industrial sector.", translation: "Yaponiyaning iqtisodiyoti juda rivojlangan. Xuddi shunday, Janubiy Koreya ham kuchli sanoat sektoriga ega." },
            { sentence: "Exercise improves physical health. Similarly, meditation can support mental well-being.", translation: "Jismoniy mashqlar jismoniy salomatlikni yaxshilaydi. Xuddi shunday, meditatsiya ham ruhiy farovonlikni qo'llab-quvvatlashi mumkin." },
            { sentence: "Children learn languages through interaction. Similarly, adults can improve their language skills by communicating regularly.", translation: "Bolalar tillarni muloqot orqali o'rganishadi. Xuddi shunday, kattalar ham muntazam muloqot qilish orqali til ko'nikmalarini yaxshilashlari mumkin." }
          ],
          synonyms: ["Likewise", "In the same way", "Analogously", "Comparably", "In a similar fashion"],
          antonyms: [],
          grammar: "Gap boshida yoki o'rtasida keladi.",
          commonMistakes: [
            "❌ Similarly the second country is successful. (noto'g'ri)",
            "✅ Similarly, the second country is successful. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 1 va Task 2 da taqqoslashda ishlating.",
          tags: ["neutral", "academic", "writing", "task1", "task2"]
        },
        {
          id: "LW-033",
          word: "In the same way",
          ipa: "/ɪn ðə seɪm weɪ/",
          uz: "Xuddi shu tarzda, xuddi shunday usulda, bir xil yo'l bilan",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Prepositional phrase / linking expression",
          frequency: "medium",
          usage: "Ikki jarayonning bir xil usulda bajarilishini tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "In the same way — ikki harakat yoki jarayon qanday o'xshash tarzda bajarilishini ko'rsatadi. Gap boshida ham, oxirida ham kelishi mumkin.",
          examples: [
            { sentence: "Students learn mathematics through practice. In the same way, they improve their English through regular exercises.", translation: "Talabalar matematikani mashq orqali o'rganishadi. Xuddi shu tarzda, ular muntazam mashqlar orqali ingliz tilini yaxshilashadi." },
            { sentence: "Plants need sunlight to grow. In the same way, humans need essential nutrients to stay healthy.", translation: "O'simliklar o'sishi uchun quyosh nuriga muhtoj. Xuddi shunday, insonlar sog'lom bo'lish uchun zarur oziq moddalarga muhtoj." },
            { sentence: "We should protect forests. In the same way, we must preserve oceans and rivers.", translation: "Biz o'rmonlarni himoya qilishimiz kerak. Xuddi shu tarzda, okeanlar va daryolarni ham asrashimiz zarur." }
          ],
          synonyms: ["Similarly", "Likewise", "In a similar way", "By the same method", "In a similar manner"],
          antonyms: [],
          grammar: "Gap boshida yoki gap oxirida kelishi mumkin.",
          commonMistakes: [
            "❌ In the same way people learn. (noto'g'ri)",
            "✅ In the same way, people learn. (to'g'ri)"
          ],
          ieltsTip: "Bir xil usul yoki jarayonni ko'rsatishda ishlating.",
          tags: ["neutral", "writing", "speaking"]
        }
      ]
    },

    /* ============================================================
       7. CONTRASTERS — Qarama-qarshilik
       ============================================================ */
    {
      id: "contrasters",
      title: "Contrasters",
      titleUz: "Qarama-qarshilikni ifodalash",
      description: "Ikki xil fikr, holat, vaziyat yoki dalil o'rtasidagi farqni ko'rsatish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "⚔️",
      words: [
        {
          id: "LW-034",
          word: "Although",
          ipa: "/ɔːlˈðoʊ/",
          uz: "Garchi, ... bo'lsa-da, shunga qaramay",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Subordinating conjunction",
          frequency: "very high",
          usage: "Biror holat mavjud bo'lishiga qaramay, unga zid bo'lgan boshqa holatni ifodalash uchun.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "Although + Subject + Verb. 'Although' va 'but' ni bir gapda ishlatmang.",
          examples: [
            { sentence: "Although it was raining, we went outside.", translation: "Yomg'ir yog'ayotgan bo'lsa-da, biz tashqariga chiqdik." },
            { sentence: "Although he is young, he is very responsible.", translation: "U yosh bo'lsa-da, juda mas'uliyatli." },
            { sentence: "Although learning English is difficult, it is worth the effort.", translation: "Ingliz tilini o'rganish qiyin bo'lsa-da, bunga sarflangan mehnat arziydi." }
          ],
          synonyms: ["Even though", "Though", "Despite the fact that", "While"],
          antonyms: [],
          grammar: "Although + Subject + Verb. 'Although' va 'but' ni bir gapda ishlatmang.",
          commonMistakes: [
            "❌ Although he was tired, but he continued. (noto'g'ri)",
            "✅ Although he was tired, he continued. (to'g'ri)",
            "✅ He was tired, but he continued. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da qarama-qarshilikni ko'rsatishda ishlating.",
          tags: ["neutral", "academic", "writing", "task2"]
        },
        {
          id: "LW-035",
          word: "However",
          ipa: "/haʊˈevər/",
          uz: "Biroq, ammo, shunga qaramay, lekin",
          level: "B1",
          levelLabel: "Formal / Academic",
          pos: "Conjunctive adverb",
          frequency: "very high",
          usage: "Oldingi fikrga zid yoki undan farq qiladigan yangi fikrni boshlashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "However — oldingi fikrga qarama-qarshi yangi fikr kiritadi. Gap boshida, o'rtasida yoki oxirida kelishi mumkin.",
          examples: [
            { sentence: "The book is interesting. However, it is difficult to understand.", translation: "Kitob qiziqarli. Biroq, uni tushunish qiyin." },
            { sentence: "Many people want to study abroad. However, not everyone can afford it.", translation: "Ko'pchilik chet elda o'qishni xohlaydi. Biroq, hammaning ham bunga qurbi yetmaydi." },
            { sentence: "Technology makes life easier. However, it may reduce face-to-face communication.", translation: "Texnologiya hayotni osonlashtiradi. Biroq, yuzma-yuz muloqotni kamaytirishi mumkin." }
          ],
          synonyms: ["Nevertheless", "Nonetheless", "Still", "Yet", "Even so"],
          antonyms: [],
          grammar: "Gap boshida vergul bilan: 'However, we completed it.' Nuqtali vergul bilan: 'It was difficult; however, we completed it.'",
          commonMistakes: [
            "❌ The task was difficult, however we completed it. (noto'g'ri — vergul)",
            "✅ The task was difficult. However, we completed it. (to'g'ri)",
            "✅ The task was difficult; however, we completed it. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da eng ko'p ishlatiladigan qarama-qarshilik bog'lovchisi.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-036",
          word: "But",
          ipa: "/bʌt/",
          uz: "Lekin, ammo, biroq",
          level: "A2",
          levelLabel: "Everyday / Neutral",
          pos: "Coordinating conjunction",
          frequency: "very high",
          usage: "Ikki qarama-qarshi fikrni oddiy va tabiiy tarzda bog'lashda.",
          whereUsed: [
            "Kundalik ingliz tili",
            "IELTS Speaking",
            "Norasmiy yozuv",
            "IELTS Writing Task 1"
          ],
          explanation: "But — eng oddiy qarama-qarshilik bog'lovchisi. Ikkita fikrni bevosita bog'laydi.",
          examples: [
            { sentence: "I wanted to go out, but it was raining.", translation: "Tashqariga chiqmoqchi edim, lekin yomg'ir yog'ayotgan edi." },
            { sentence: "He is intelligent, but he does not study regularly.", translation: "U aqlli, lekin muntazam o'qimaydi." },
            { sentence: "The exam was difficult, but I managed to finish it.", translation: "Imtihon qiyin edi, lekin uni tugatishga muvaffaq bo'ldim." }
          ],
          synonyms: ["However", "Yet", "Nevertheless", "Although"],
          antonyms: [],
          grammar: "Sentence + but + sentence.",
          commonMistakes: [
            "❌ Although he was tired, but he continued. (noto'g'ri — 'but' ortiqcha)",
            "✅ He was tired, but he continued. (to'g'ri)"
          ],
          ieltsTip: "Kundalik suhbatlarda tabiiy. Writing'da 'However' afzal.",
          tags: ["everyday", "neutral", "speaking", "writing"]
        },
        {
          id: "LW-037",
          word: "By contrast",
          ipa: "/baɪ ˈkɑːntræst/",
          uz: "Aksincha, taqqoslaganda esa, bunga qarama-qarshi ravishda",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "high",
          usage: "Ikki inson, narsa, hodisa yoki vaziyat o'rtasidagi sezilarli farqni ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 1",
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "SAT Essay"
          ],
          explanation: "By contrast — ikki narsani taqqoslashda ishlatiladi. Farqni ko'rsatadi.",
          examples: [
            { sentence: "City life is often noisy. By contrast, life in the countryside is usually quieter.", translation: "Shahar hayoti ko'pincha shovqinli. Taqqoslaganda, qishloq hayoti odatda tinchroq." },
            { sentence: "Some students prefer studying alone. By contrast, others learn better in groups.", translation: "Ayrim talabalar yolg'iz o'qishni afzal ko'rishadi. Boshqalar esa guruhda yaxshiroq o'rganishadi." },
            { sentence: "The first country has a large population. By contrast, the second has a relatively small population.", translation: "Birinchi davlatning aholisi ko'p. Bunga qarama-qarshi ravishda, ikkinchisining aholisi nisbatan kam." }
          ],
          synonyms: ["In contrast", "Conversely", "On the other hand", "Unlike"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ By contrast city life is noisy. (noto'g'ri)",
            "✅ By contrast, city life is noisy. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 1 da taqqoslashda ishlating.",
          tags: ["formal", "academic", "writing", "task1", "task2"]
        },
        {
          id: "LW-038",
          word: "Conversely",
          ipa: "/kənˈvɜːrsli/",
          uz: "Aksincha, buning teskarisi, qarama-qarshi ravishda",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb",
          frequency: "medium",
          usage: "Biror fikr yoki vaziyatning teskarisini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Conversely — teskari munosabatni bildiradi. 'By contrast' dan farqi — 'conversely' aniq teskari munosabatni ko'rsatadi.",
          examples: [
            { sentence: "Some people enjoy working in teams. Conversely, others prefer working independently.", translation: "Ba'zi odamlar jamoada ishlashni yoqtirishadi. Aksincha, boshqalar mustaqil ishlashni afzal ko'rishadi." },
            { sentence: "High demand can increase prices. Conversely, low demand may cause prices to fall.", translation: "Yuqori talab narxlarni oshirishi mumkin. Aksincha, past talab narxlarning tushishiga sabab bo'lishi mumkin." },
            { sentence: "Some countries import more goods than they export. Conversely, others export more than they import.", translation: "Ayrim davlatlar eksport qilganidan ko'ra ko'proq mahsulot import qiladi. Aksincha, boshqalari import qilganidan ko'ra ko'proq eksport qiladi." }
          ],
          synonyms: ["In contrast", "By contrast", "On the contrary", "The opposite is true"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ Conversely the opposite is true. (noto'g'ri)",
            "✅ Conversely, the opposite is true. (to'g'ri)"
          ],
          ieltsTip: "Teskari munosabatni ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-039",
          word: "Despite",
          ipa: "/dɪˈspaɪt/",
          uz: "...ga qaramay, ... bo'lishiga qaramasdan",
          level: "B1",
          levelLabel: "Formal / Neutral",
          pos: "Preposition",
          frequency: "very high",
          usage: "Biror to'siq yoki qiyinchilik mavjud bo'lsa ham, boshqa hodisa yuz berganini ifodalashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Rasmiy nutqlar",
            "Kundalik muloqot"
          ],
          explanation: "Despite + noun / V-ing. 'Despite' va 'although' ni aralashtirmang.",
          examples: [
            { sentence: "Despite the rain, we went outside.", translation: "Yomg'irga qaramay, tashqariga chiqdik." },
            { sentence: "Despite his age, he is very active.", translation: "Yoshiga qaramay, u juda faol." },
            { sentence: "Despite having little experience, he performed well.", translation: "Tajribasi kam bo'lishiga qaramay, u yaxshi natija ko'rsatdi." }
          ],
          synonyms: ["In spite of", "Regardless of", "Notwithstanding"],
          antonyms: [],
          grammar: "Despite + noun / pronoun / V-ing.",
          commonMistakes: [
            "❌ Despite it was raining, we went outside. (noto'g'ri)",
            "✅ Despite the rain, we went outside. (to'g'ri)",
            "✅ Although it was raining, we went outside. (to'g'ri)"
          ],
          ieltsTip: "Qiyinchilikka qaramay natijani ko'rsatishda ishlating.",
          tags: ["formal", "neutral", "writing", "task2"]
        },
        {
          id: "LW-040",
          word: "In spite of",
          ipa: "/ɪn ˈspaɪt əv/",
          uz: "...ga qaramay, ... bo'lishiga qaramasdan",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Prepositional phrase",
          frequency: "high",
          usage: "Biror qiyinchilikka qaramay, natija yuz berganini ifodalashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Rasmiy nutqlar",
            "Kundalik muloqot"
          ],
          explanation: "In spite of — 'despite' bilan deyarli bir xil. 'Of' ni unutmang.",
          examples: [
            { sentence: "In spite of the cold weather, they went swimming.", translation: "Sovuq ob-havoga qaramay, ular suzishga borishdi." },
            { sentence: "In spite of his mistakes, he passed the test.", translation: "Xatolariga qaramay, u testdan o'tdi." },
            { sentence: "In spite of being nervous, she gave a good presentation.", translation: "Hayajonlanganiga qaramay, u yaxshi taqdimot qildi." }
          ],
          synonyms: ["Despite", "Regardless of", "Notwithstanding"],
          antonyms: [],
          grammar: "In spite of + noun / V-ing. 'Of' ni unutmang.",
          commonMistakes: [
            "❌ In spite the rain, we went out. (noto'g'ri — 'of' yo'q)",
            "✅ In spite of the rain, we went out. (to'g'ri)"
          ],
          ieltsTip: "Qiyinchilikka qaramay natijani ko'rsatishda ishlating.",
          tags: ["neutral", "formal", "writing", "task2"]
        },
        {
          id: "LW-041",
          word: "Instead",
          ipa: "/ɪnˈsted/",
          uz: "Buning o'rniga, o'rniga, aksincha boshqa narsani tanlab",
          level: "A2",
          levelLabel: "Neutral",
          pos: "Adverb (ravish)",
          frequency: "very high",
          usage: "Biror ish yoki narsani qilmasdan, uning o'rniga boshqa ish yoki narsani tanlaganda.",
          whereUsed: [
            "IELTS Speaking",
            "Kundalik ingliz tili",
            "IELTS Writing Task 2",
            "Norasmiy yozuv"
          ],
          explanation: "Instead — ikki shaklda: 'Instead, + sentence' yoki 'Instead of + noun / V-ing'.",
          examples: [
            { sentence: "I didn't watch television. Instead, I read a book.", translation: "Men televizor ko'rmadim. Buning o'rniga kitob o'qidim." },
            { sentence: "We decided to walk instead of taking a taxi.", translation: "Taksi olish o'rniga piyoda yurishga qaror qildik." },
            { sentence: "You should focus on understanding instead of memorising everything.", translation: "Hamma narsani yodlash o'rniga, tushunishga e'tibor qaratishing kerak." }
          ],
          synonyms: ["Rather", "Alternatively", "In place of", "As an alternative"],
          antonyms: [],
          grammar: "'Instead, + sentence' yoki 'Instead of + noun / V-ing'.",
          commonMistakes: [
            "❌ Instead of, I read a book. (noto'g'ri)",
            "✅ Instead, I read a book. (to'g'ri)",
            "✅ Instead of watching TV, I read a book. (to'g'ri)"
          ],
          ieltsTip: "Bir narsaning o'rniga boshqasini tanlashda ishlating.",
          tags: ["neutral", "writing", "speaking"]
        },
        {
          id: "LW-042",
          word: "Even so",
          ipa: "/ˌiːvən ˈsoʊ/",
          uz: "Shunday bo'lsa-da, shunga qaramay, bunga qaramasdan",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Oldingi gapdagi vaziyat yoki muammo mavjud bo'lsa ham, kutilganidan farqli natija yuz berganini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Rasmiy nutqlar"
          ],
          explanation: "Even so — oldingi vaziyatni tan oladi, lekin unga qaramay boshqa natijani ko'rsatadi.",
          examples: [
            { sentence: "The exam was extremely difficult. Even so, she passed it.", translation: "Imtihon juda qiyin edi. Shunday bo'lsa-da, u undan o'tdi." },
            { sentence: "The weather was cold. Even so, the children continued playing outside.", translation: "Havo sovuq edi. Shunga qaramay, bolalar tashqarida o'ynashda davom etishdi." },
            { sentence: "He had very little time. Even so, he completed the project.", translation: "Uning vaqti juda kam edi. Shunday bo'lsa-da, u loyihani tugatdi." }
          ],
          synonyms: ["Nevertheless", "Nonetheless", "Still", "However", "Despite that"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ Even so she passed it. (noto'g'ri)",
            "✅ Even so, she passed it. (to'g'ri)"
          ],
          ieltsTip: "Oldingi vaziyatga qaramay natijani ko'rsatishda ishlating.",
          tags: ["neutral", "formal", "writing", "speaking"]
        },
        {
          id: "LW-043",
          word: "Even though",
          ipa: "/ˌiːvən ˈðoʊ/",
          uz: "Garchi, ... bo'lsa ham, ... bo'lishiga qaramay",
          level: "B1",
          levelLabel: "Neutral / Emphatic",
          pos: "Subordinating conjunction",
          frequency: "high",
          usage: "Although ga o'xshash, lekin qarama-qarshilikni kuchliroq ta'kidlaydi.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "Even though + Subject + Verb. 'Although' ga qaraganda kuchliroq ta'kid.",
          examples: [
            { sentence: "Even though he was tired, he continued studying.", translation: "U juda charchagan bo'lsa ham, o'qishni davom ettirdi." },
            { sentence: "Even though the task was difficult, they completed it.", translation: "Vazifa qiyin bo'lsa ham, ular uni tugatishdi." },
            { sentence: "She went to work even though she was feeling unwell.", translation: "O'zini yaxshi his qilmayotgan bo'lsa ham, u ishga bordi." }
          ],
          synonyms: ["Although", "Though", "Despite the fact that"],
          antonyms: [],
          grammar: "Even though + Subject + Verb.",
          commonMistakes: [
            "❌ Even though he was tired, but he continued. (noto'g'ri)",
            "✅ Even though he was tired, he continued. (to'g'ri)"
          ],
          ieltsTip: "Kuchli ta'kidlash kerak bo'lganda 'although' o'rniga ishlating.",
          tags: ["neutral", "emphatic", "writing", "speaking"]
        },
        {
          id: "LW-044",
          word: "Meanwhile",
          ipa: "/ˈmiːnwaɪl/",
          uz: "Shu vaqt ichida, ayni paytda, bu orada",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Adverb",
          frequency: "high",
          usage: "Ikki hodisa bir vaqtning o'zida sodir bo'layotganini yoki bir vaziyat davom etayotgan paytda boshqa vaziyat yuz berayotganini ifodalashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "Meanwhile — 'bilan bir vaqtda' ma'nosini beradi. Har doim haqiqiy qarama-qarshilikni bildirmaydi.",
          examples: [
            { sentence: "I was studying. Meanwhile, my brother was watching television.", translation: "Men o'qiyotgan edim. Shu vaqt ichida ukam televizor ko'rayotgan edi." },
            { sentence: "The government is improving public transport. Meanwhile, private companies are developing electric vehicles.", translation: "Hukumat jamoat transportini yaxshilamoqda. Ayni paytda xususiy kompaniyalar elektromobillarni rivojlantirmoqda." },
            { sentence: "She prepared dinner. Meanwhile, her children did their homework.", translation: "U kechki ovqat tayyorladi. Bu orada bolalari uy vazifalarini bajarishdi." }
          ],
          synonyms: ["At the same time", "In the meantime", "Simultaneously"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ Meanwhile my brother was watching TV. (noto'g'ri)",
            "✅ Meanwhile, my brother was watching TV. (to'g'ri)"
          ],
          ieltsTip: "Bir vaqtda sodir bo'layotgan voqealarni ko'rsatishda ishlating.",
          tags: ["neutral", "formal", "writing", "speaking"]
        },
        {
          id: "LW-045",
          word: "Nevertheless",
          ipa: "/ˌnevərðəˈles/",
          uz: "Shunga qaramay, shunday bo'lsa-da, bunga qaramasdan",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb",
          frequency: "high",
          usage: "Oldingi gapdagi qiyinchilik, muammo yoki salbiy vaziyatga qaramay, boshqa natija yuz berganini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Nevertheless — oldingi muammo mavjud bo'lsa ham, keyingi natija yuz berganini ta'kidlaydi.",
          examples: [
            { sentence: "The task was challenging. Nevertheless, we completed it.", translation: "Vazifa qiyin edi. Shunga qaramay, biz uni tugatdik." },
            { sentence: "The cost of education is high. Nevertheless, many families consider it a priority.", translation: "Ta'lim xarajatlari yuqori. Shunga qaramay, ko'plab oilalar uni ustuvor deb bilishadi." },
            { sentence: "He made several mistakes. Nevertheless, he learned from the experience.", translation: "U bir nechta xatoga yo'l qo'ydi. Shunga qaramay, tajribadan saboq oldi." }
          ],
          synonyms: ["Nonetheless", "Even so", "However", "Still", "Despite that"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ Nevertheless we completed it. (noto'g'ri)",
            "✅ Nevertheless, we completed it. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da kuchli qarama-qarshilik uchun ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-046",
          word: "On the contrary",
          ipa: "/ɑːn ðə ˈkɑːntreri/",
          uz: "Aksincha, aksincha unday emas, buning teskarisi",
          level: "B2",
          levelLabel: "Formal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Oldingi fikrni inkor qilish yoki uning teskarisi to'g'ri ekanini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik maqolalar",
            "SAT Essay"
          ],
          explanation: "On the contrary — oldingi fikrni inkor qiladi. 'On the other hand' bilan bir xil emas.",
          examples: [
            { sentence: "Some people think that exercise is a waste of time. On the contrary, it improves both physical and mental health.", translation: "Ba'zi odamlar jismoniy mashqlarni vaqtni behuda sarflash deb hisoblashadi. Aksincha, u jismoniy va ruhiy salomatlikni yaxshilaydi." },
            { sentence: "The new policy did not reduce costs. On the contrary, it increased them.", translation: "Yangi siyosat xarajatlarni kamaytirmadi. Aksincha, ularni oshirdi." },
            { sentence: "He is not lazy. On the contrary, he works extremely hard.", translation: "U dangasa emas. Aksincha, juda qattiq ishlaydi." }
          ],
          synonyms: ["Quite the opposite", "Quite the reverse", "In fact, the opposite is true"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ On the contrary the opposite is true. (noto'g'ri)",
            "✅ On the contrary, the opposite is true. (to'g'ri)"
          ],
          ieltsTip: "Oldingi fikrni inkor qilishda ishlating.",
          tags: ["formal", "writing", "speaking"]
        },
        {
          id: "LW-047",
          word: "On the other hand",
          ipa: "/ɑːn ði ˈʌðər hænd/",
          uz: "Boshqa tomondan, boshqa nuqtayi nazardan, ikkinchi tarafdan",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Linking expression",
          frequency: "very high",
          usage: "Biror masalaning ikkinchi tomonini, boshqa fikrni yoki muqobil nuqtayi nazarni ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik matnlar",
            "SAT Essay"
          ],
          explanation: "On the other hand — boshqa nuqtayi nazarni ko'rsatadi. 'On the one hand ... On the other hand ...' juftligi ikki qarama-qarshi tomonni ko'rsatish uchun ishlatiladi.",
          examples: [
            { sentence: "Living in a city offers many opportunities. On the other hand, it can be stressful.", translation: "Shaharda yashash ko'plab imkoniyatlarni taqdim etadi. Boshqa tomondan, u stressli bo'lishi mumkin." },
            { sentence: "Online education is convenient. On the other hand, it may limit face-to-face interaction.", translation: "Onlayn ta'lim qulay. Boshqa tomondan, u yuzma-yuz muloqotni cheklashi mumkin." },
            { sentence: "Working from home saves commuting time. On the other hand, some people may find it difficult to concentrate.", translation: "Uydan ishlash yo'lga ketadigan vaqtni tejaydi. Boshqa tomondan, ayrim odamlar diqqatni jamlashda qiynalishi mumkin." }
          ],
          synonyms: ["By contrast", "Conversely", "From another perspective", "On the flip side"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ On the other hand city life is stressful. (noto'g'ri)",
            "✅ On the other hand, city life is stressful. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da ikki tomonlama muhokama uchun ishlating.",
          tags: ["neutral", "academic", "writing", "task2"]
        },
        {
          id: "LW-048",
          word: "Rather",
          ipa: "/ˈræðər/",
          uz: "Aksincha, balki, yaxshisi, ... o'rniga",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Adverb",
          frequency: "high",
          usage: "Biror fikrni tuzatish, boshqa variantni afzal ko'rish yoki aniqroq ifoda bilan almashtirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Rather — fikrni tuzatish yoki bir narsani afzal ko'rish. 'Rather than' = 'o'rniga, ko'ra'.",
          examples: [
            { sentence: "The problem is not a lack of money, but rather a lack of planning.", translation: "Muammo pul yetishmasligi emas, balki rejalashtirish yetishmasligidir." },
            { sentence: "We should focus on understanding rather than memorising.", translation: "Yodlashdan ko'ra tushunishga e'tibor qaratishimiz kerak." },
            { sentence: "He is not angry. Rather, he is disappointed.", translation: "U jahli chiqqan emas. Aksincha, uning hafsalasi pir bo'lgan." }
          ],
          synonyms: ["Instead", "Instead of", "Preferably", "More precisely"],
          antonyms: [],
          grammar: "Rather than + noun / V-ing / verb. Would rather + base verb.",
          commonMistakes: [
            "❌ I would rather to read. (noto'g'ri)",
            "✅ I would rather read. (to'g'ri)"
          ],
          ieltsTip: "Fikrni tuzatish yoki afzal ko'rishda ishlating.",
          tags: ["neutral", "formal", "writing"]
        },
        {
          id: "LW-049",
          word: "Regardless",
          ipa: "/rɪˈɡɑːrdləs/",
          uz: "...dan qat'i nazar, ...ga qaramasdan, har qanday holatda ham",
          level: "B2",
          levelLabel: "Formal / Neutral",
          pos: "Adverb yoki preposition tarkibida",
          frequency: "medium",
          usage: "Biror shart, holat yoki omil natijani o'zgartirmasligini ifodalashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Regardless of + noun / pronoun / V-ing. 'Regardless from' emas, 'regardless of'.",
          examples: [
            { sentence: "Everyone should have access to education, regardless of their background.", translation: "Kelib chiqishidan qat'i nazar, hamma ta'lim olish imkoniyatiga ega bo'lishi kerak." },
            { sentence: "You should keep learning regardless of the difficulties.", translation: "Qiyinchiliklardan qat'i nazar, o'rganishni davom ettirishing kerak." },
            { sentence: "The event will take place regardless of the weather.", translation: "Ob-havodan qat'i nazar, tadbir bo'lib o'tadi." }
          ],
          synonyms: ["Irrespective of", "No matter", "Despite", "Without considering"],
          antonyms: [],
          grammar: "Regardless of + noun / pronoun / V-ing.",
          commonMistakes: [
            "❌ Regardless from the weather. (noto'g'ri)",
            "✅ Regardless of the weather. (to'g'ri)"
          ],
          ieltsTip: "Shartdan qat'i nazar natijani ko'rsatishda ishlating.",
          tags: ["formal", "neutral", "writing"]
        },
        {
          id: "LW-050",
          word: "Yet",
          ipa: "/jet/",
          uz: "Ammo, biroq, shunga qaramay, hali",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Coordinating conjunction yoki adverb",
          frequency: "high",
          usage: "Biror fikrga zid bo'lgan, kutilmagan yoki qarama-qarshi holatni ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Kundalik muloqot",
            "SAT Essay"
          ],
          explanation: "Yet — qarama-qarshilik yoki vaqt ma'nosida. 'He is young, yet he is very responsible.'",
          examples: [
            { sentence: "He is young, yet he is very responsible.", translation: "U yosh, ammo juda mas'uliyatli." },
            { sentence: "The task was difficult, yet she completed it successfully.", translation: "Vazifa qiyin edi, shunga qaramay, u uni muvaffaqiyatli tugatdi." },
            { sentence: "She was tired, yet she continued working.", translation: "U charchagan edi, biroq ishlashda davom etdi." }
          ],
          synonyms: ["But", "However", "Nevertheless", "Still"],
          antonyms: [],
          grammar: "Qarama-qarshilik ma'nosida: 'Sentence + yet + sentence'. Boshqa ma'noda: 'I haven't finished yet.'",
          commonMistakes: [
            "❌ He is young, yet but responsible. (noto'g'ri)",
            "✅ He is young, yet he is very responsible. (to'g'ri)"
          ],
          ieltsTip: "Kutilmagan natijani ko'rsatishda ishlating.",
          tags: ["neutral", "writing", "speaking"]
        },
        {
          id: "LW-051",
          word: "Still",
          ipa: "/stɪl/",
          uz: "Shunday bo'lsa-da, baribir, hali ham, shunga qaramay",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Adverb",
          frequency: "high",
          usage: "Oldingi vaziyatga qaramay, biror holat davom etayotganini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Kundalik ingliz tili",
            "Akademik matnlar"
          ],
          explanation: "Still — ikki ma'noda: 1) qarama-qarshilik, 2) davomiylik.",
          examples: [
            { sentence: "The task was difficult. Still, we managed to finish it.", translation: "Vazifa qiyin edi. Shunday bo'lsa-da, uni tugatishga muvaffaq bo'ldik." },
            { sentence: "He had little experience. Still, he performed well.", translation: "Uning tajribasi kam edi. Shunga qaramay, u yaxshi natija ko'rsatdi." },
            { sentence: "She has been studying for years, and she still enjoys learning.", translation: "U yillar davomida o'qib kelmoqda va hanuz o'rganishdan zavqlanadi." }
          ],
          synonyms: ["Nevertheless", "Even so", "Yet", "Nonetheless"],
          antonyms: [],
          grammar: "Qarama-qarshilik yoki davomiylik ma'nosida.",
          commonMistakes: [
            "❌ Still we managed. (noto'g'ri — vergul)",
            "✅ Still, we managed. (to'g'ri)"
          ],
          ieltsTip: "Qarama-qarshilik yoki davomiylikni ko'rsatishda ishlating.",
          tags: ["neutral", "writing", "speaking"]
        },
        {
          id: "LW-052",
          word: "That being said",
          ipa: "/ðæt ˈbiːɪŋ sed/",
          uz: "Shunday bo'lsa-da, shuni aytgan holda, buni hisobga olgan holda",
          level: "B2",
          levelLabel: "Formal / Neutral",
          pos: "Discourse marker",
          frequency: "medium",
          usage: "Oldingi fikrni tan olgan holda, unga qarama-qarshi yoki uni cheklovchi boshqa fikrni kiritishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "That being said — oldingi fikrni butunlay rad etmaydi, ko'pincha muvozanatli fikr bildirishga yordam beradi.",
          examples: [
            { sentence: "Online education is convenient. That being said, it cannot completely replace classroom interaction.", translation: "Onlayn ta'lim qulay. Shunday bo'lsa-da, u sinfdagi muloqotning o'rnini to'liq bosa olmaydi." },
            { sentence: "The project was expensive. That being said, it provided long-term benefits.", translation: "Loyiha qimmatga tushdi. Shunga qaramay, u uzoq muddatli foyda berdi." },
            { sentence: "Social media helps people communicate. That being said, excessive use may cause problems.", translation: "Ijtimoiy tarmoqlar odamlarning muloqot qilishiga yordam beradi. Shunday bo'lsa-da, ulardan ortiqcha foydalanish muammolar keltirib chiqarishi mumkin." }
          ],
          synonyms: ["Having said that", "Nevertheless", "Even so", "Nonetheless"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ That being said it cannot replace. (noto'g'ri)",
            "✅ That being said, it cannot replace. (to'g'ri)"
          ],
          ieltsTip: "Muvozanatli fikr bildirishda ishlating.",
          tags: ["formal", "neutral", "writing", "task2"]
        },
        {
          id: "LW-053",
          word: "Alternately",
          ipa: "/ˈɔːltərnətli/",
          uz: "Navbatma-navbat, galma-gal",
          level: "B2",
          levelLabel: "Formal / Neutral",
          pos: "Adverb",
          frequency: "low",
          usage: "Ikki yoki undan ortiq harakatning navbat bilan bajarilishini ifodalashda.",
          whereUsed: [
            "Akademik matnlar",
            "Rasmiy nutqlar",
            "Ilmiy matnlar"
          ],
          explanation: "Alternately — navbatma-navbat. 'Alternatively' bilan bir xil emas.",
          examples: [
            { sentence: "The two students spoke alternately.", translation: "Ikki talaba navbatma-navbat gapirishdi." },
            { sentence: "The lights flashed alternately.", translation: "Chiroqlar galma-gal yondi." },
            { sentence: "They worked alternately on the two projects.", translation: "Ular ikkita loyiha ustida navbatma-navbat ishlashdi." }
          ],
          synonyms: ["In turn", "In rotation", "By turns", "One after another"],
          antonyms: [],
          grammar: "Odatda fe'ldan keyin keladi.",
          commonMistakes: [
            "❌ Alternately, we could travel by train. (noto'g'ri — 'alternatively' kerak)",
            "✅ Alternatively, we could travel by train. (to'g'ri)"
          ],
          ieltsTip: "Navbatma-navbat harakatni ko'rsatishda ishlating.",
          tags: ["formal", "neutral", "writing"]
        },
        {
          id: "LW-054",
          word: "Alternatively",
          ipa: "/ɔːlˈtɜːrnətɪvli/",
          uz: "Muqobil ravishda, boshqa variant sifatida, yoki buning o'rniga",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb",
          frequency: "high",
          usage: "Biror narsani amalga oshirishning boshqa usuli yoki variantini taklif qilishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "Kundalik muloqot"
          ],
          explanation: "Alternatively — boshqa variant taklif qiladi. 'Alternately' (navbatma-navbat) bilan bir xil emas.",
          examples: [
            { sentence: "You can travel by train. Alternatively, you can take a bus.", translation: "Poyezdda sayohat qilishingiz mumkin. Muqobil ravishda, avtobusga chiqishingiz mumkin." },
            { sentence: "Students can study independently. Alternatively, they can join a study group.", translation: "Talabalar mustaqil o'qishlari mumkin. Yoki ular o'quv guruhiga qo'shilishlari mumkin." },
            { sentence: "You can save your work online. Alternatively, you can store it on your computer.", translation: "Ishingizni internetda saqlashingiz mumkin. Yoki uni kompyuteringizda saqlashingiz mumkin." }
          ],
          synonyms: ["Instead", "As another option", "As an alternative", "Otherwise"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ Alternatively we could travel. (noto'g'ri)",
            "✅ Alternatively, we could travel. (to'g'ri)"
          ],
          ieltsTip: "Boshqa variant taklif qilishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-055",
          word: "Granted",
          ipa: "/ˈɡræntɪd/",
          uz: "Tan olish kerakki, to'g'ri ..., ha ... bo'lsa-da",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Discourse marker",
          frequency: "medium",
          usage: "Biror fikrning to'g'ri tomonini tan olgan holda, keyin unga qarama-qarshi fikr yoki cheklov kiritishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Granted — argumentative essay yozishda juda foydali. Qarama-qarshi argumentni boshlash uchun ishlatiladi.",
          examples: [
            { sentence: "Granted, online education is convenient, but it may reduce social interaction.", translation: "Tan olish kerakki, onlayn ta'lim qulay, lekin u ijtimoiy muloqotni kamaytirishi mumkin." },
            { sentence: "Granted, the project is expensive. Nevertheless, its long-term benefits are significant.", translation: "To'g'ri, loyiha qimmat. Shunga qaramay, uning uzoq muddatli foydasi katta." },
            { sentence: "Granted, technology has some disadvantages. However, its benefits should not be ignored.", translation: "To'g'ri, texnologiyaning ayrim kamchiliklari bor. Biroq, uning afzalliklarini e'tiborsiz qoldirmaslik kerak." }
          ],
          synonyms: ["Admittedly", "Certainly", "It is true that", "To be fair"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ Granted online education is convenient. (noto'g'ri)",
            "✅ Granted, online education is convenient. (to'g'ri)"
          ],
          ieltsTip: "Muvozanatli fikr yozishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        }
      ]
    },

    /* ============================================================
       8. SEQUENCE OF EVENTS — Voqealar ketma-ketligi
       ============================================================ */
    {
      id: "sequence-of-events",
      title: "Sequence of Events",
      titleUz: "Voqealar ketma-ketligi",
      description: "Vaqt, voqealar tartibi, yakunlash va qisqacha xulosa qilishni ifodalovchi bog'lovchi so'zlar.",
      icon: "⏱️",
      words: [
        {
          id: "LW-056",
          word: "Previously",
          ipa: "/ˈpriːviəsli/",
          uz: "Avval, avvalroq, ilgari, bundan oldin",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Hozirgi voqeadan oldin sodir bo'lgan hodisa yoki mavjud bo'lgan vaziyat haqida gapirganda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Tarixiy matnlar",
            "Ilmiy tadqiqotlar",
            "Yangiliklar"
          ],
          explanation: "Previously — oldingi vaqtga ishora qiladi. 'Formerly' — ilgari shunday bo'lgan, hozir o'zgargan holatni ko'rsatadi.",
          examples: [
            { sentence: "I had previously studied mathematics.", translation: "Men avval matematikani o'rgangan edim." },
            { sentence: "The building was previously used as a hospital.", translation: "Bu bino ilgari shifoxona sifatida ishlatilgan." },
            { sentence: "Scientists had previously discovered similar species.", translation: "Olimlar avvalroq shunga o'xshash turlarni kashf etishgan edi." }
          ],
          synonyms: ["Before", "Earlier", "Formerly", "In the past"],
          antonyms: [],
          grammar: "Gap boshida, o'rtasida yoki oxirida kelishi mumkin.",
          commonMistakes: [
            "❌ Previously, I study mathematics. (noto'g'ri — tense)",
            "✅ Previously, I had studied mathematics. (to'g'ri)"
          ],
          ieltsTip: "Tarixiy va ilmiy matnlarda ishlating.",
          tags: ["neutral", "formal", "writing"]
        },
        {
          id: "LW-057",
          word: "Meanwhile",
          ipa: "/ˈmiːnwaɪl/",
          uz: "Shu vaqt ichida, ayni paytda, bu orada, bir vaqtning o'zida",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Adverb",
          frequency: "high",
          usage: "Biror voqea sodir bo'layotgan vaqtda boshqa voqea ham parallel ravishda sodir bo'layotganini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Tarixiy matnlar",
            "Ilmiy tadqiqotlar",
            "Yangiliklar"
          ],
          explanation: "Meanwhile — 'bir vaqtda' ma'nosini beradi. 'Subsequently' (undan keyin) bilan adashtirmang.",
          examples: [
            { sentence: "I was studying. Meanwhile, my brother was playing football.", translation: "Men o'qiyotgan edim. Shu vaqt ichida ukam futbol o'ynayotgan edi." },
            { sentence: "The scientists were conducting experiments. Meanwhile, other researchers were collecting data.", translation: "Olimlar tajribalar o'tkazayotgan edi. Bu orada boshqa tadqiqotchilar ma'lumot yig'ayotgan edi." },
            { sentence: "She prepared dinner. Meanwhile, her children were doing their homework.", translation: "U kechki ovqat tayyorladi. Shu vaqt ichida bolalari uy vazifalarini bajarishayotgan edi." }
          ],
          synonyms: ["In the meantime", "At the same time", "Simultaneously", "During this time"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ Meanwhile my brother was playing. (noto'g'ri)",
            "✅ Meanwhile, my brother was playing. (to'g'ri)"
          ],
          ieltsTip: "Bir vaqtda sodir bo'layotgan voqealarni ko'rsatishda ishlating.",
          tags: ["neutral", "academic", "writing"]
        },
        {
          id: "LW-058",
          word: "In conclusion",
          ipa: "/ɪn kənˈkluːʒən/",
          uz: "Xulosa qilib aytganda, xulosa o'rnida, yakuniy xulosa sifatida",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "very high",
          usage: "Biror maqola, insho, nutq yoki muhokamaning yakuniy xulosasini boshlashda.",
          whereUsed: [
            "IELTS Writing Task 2 — Conclusion qismida",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "In conclusion — fikr yoki muhokamaning yakuniy xulosasini bildiradi.",
          examples: [
            { sentence: "In conclusion, education plays an essential role in society.", translation: "Xulosa qilib aytganda, ta'lim jamiyatda muhim rol o'ynaydi." },
            { sentence: "In conclusion, governments should invest more in renewable energy.", translation: "Xulosa qilib aytganda, hukumatlar qayta tiklanadigan energiyaga ko'proq sarmoya kiritishlari kerak." },
            { sentence: "In conclusion, technology offers both advantages and disadvantages.", translation: "Xulosa qilib aytganda, texnologiya ham afzalliklar, ham kamchiliklarni taqdim etadi." }
          ],
          synonyms: ["To conclude", "In summary", "To sum up", "Overall", "In closing"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ In conclusion education is important. (noto'g'ri)",
            "✅ In conclusion, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da Conclusion qismida ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-059",
          word: "Subsequently",
          ipa: "/ˈsʌbsɪkwəntli/",
          uz: "Keyinchalik, shundan so'ng, undan keyin, keyingi bosqichda",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Biror hodisadan keyin boshqa hodisa sodir bo'lganini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Tarixiy matnlar",
            "Ilmiy tadqiqotlar",
            "Rasmiy hisobotlar"
          ],
          explanation: "Subsequently — voqealar ketma-ketligida 'undan keyin' ma'nosini beradi.",
          examples: [
            { sentence: "He graduated from university and subsequently found a job.", translation: "U universitetni tamomladi va keyinchalik ish topdi." },
            { sentence: "The scientists discovered a new substance. Subsequently, they conducted further experiments.", translation: "Olimlar yangi moddani kashf etishdi. Shundan so'ng, ular qo'shimcha tajribalar o'tkazishdi." },
            { sentence: "The company introduced a new product. Subsequently, its sales increased.", translation: "Kompaniya yangi mahsulotni taqdim etdi. Keyinchalik uning savdosi oshdi." }
          ],
          synonyms: ["Afterwards", "Thereafter", "Later", "Following that", "After that"],
          antonyms: [],
          grammar: "Gap boshida yoki o'rtasida keladi.",
          commonMistakes: [
            "❌ Subsequently, the company expanded. (to'g'ri)",
            "✅ The company subsequently expanded. (to'g'ri)"
          ],
          ieltsTip: "Voqealar ketma-ketligini ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing"]
        },
        {
          id: "LW-060",
          word: "Briefly",
          ipa: "/ˈbriːfli/",
          uz: "Qisqacha, qisqa qilib, ko'p tafsilotlarsiz",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Biror voqea, mavzu yoki fikrni ko'p tafsilotga kirmasdan tushuntirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "Kundalik muloqot"
          ],
          explanation: "Briefly — ikki ma'noda: 1) qisqa tushuntirish, 2) qisqa vaqt davomida.",
          examples: [
            { sentence: "I will briefly explain the main idea.", translation: "Men asosiy fikrni qisqacha tushuntiraman." },
            { sentence: "The teacher briefly discussed the history of Indonesia.", translation: "O'qituvchi Indoneziya tarixini qisqacha muhokama qildi." },
            { sentence: "Let me briefly describe the process.", translation: "Jarayonni qisqacha tasvirlab berishga ruxsat bering." }
          ],
          synonyms: ["Shortly", "Concisely", "In brief", "In a few words", "Summarily"],
          antonyms: [],
          grammar: "Odatda fe'ldan oldin yoki keyin keladi.",
          commonMistakes: [
            "❌ Briefly, the problem is serious. (to'g'ri, lekin ko'pincha 'in short' yaxshiroq)",
            "✅ Let me briefly explain. (to'g'ri)"
          ],
          ieltsTip: "'Briefly explain', 'briefly describe', 'briefly discuss' kabi birikmalarda ishlating.",
          tags: ["neutral", "academic", "writing"]
        },
        {
          id: "LW-061",
          word: "In short",
          ipa: "/ɪn ʃɔːrt/",
          uz: "Qisqasi, xullas, qisqacha aytganda, umumlashtirib aytganda",
          level: "B1",
          levelLabel: "Neutral / Formal / Informal",
          pos: "Linking expression",
          frequency: "high",
          usage: "Oldin aytilgan uzunroq fikrni qisqa va tushunarli shaklda umumlashtirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "In short — oldingi ma'lumotlarni qisqa xulosaga keltiradi. 'Briefly' dan farqi — 'in short' umumlashtiradi.",
          examples: [
            { sentence: "In short, regular practice is the key to improvement.", translation: "Qisqasi, muntazam mashq rivojlanishning kalitidir." },
            { sentence: "The journey was long, expensive and exhausting. In short, it was a challenging experience.", translation: "Sayohat uzoq, qimmat va charchatadigan bo'ldi. Xullas, bu qiyin tajriba edi." },
            { sentence: "In short, the company needs a new strategy.", translation: "Xullas, kompaniyaga yangi strategiya kerak." }
          ],
          synonyms: ["In brief", "To sum up", "In summary", "Put simply", "Basically"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi.",
          commonMistakes: [
            "❌ In short the problem is serious. (noto'g'ri)",
            "✅ In short, the problem is serious. (to'g'ri)"
          ],
          ieltsTip: "Fikrlarni umumlashtirishda ishlating.",
          tags: ["neutral", "formal", "informal", "writing", "speaking"]
        },
        {
          id: "LW-062",
          word: "After all",
          ipa: "/ˈæftər ɔːl/",
          uz: "Axir, baribir, oxir-oqibat, axir shunday-ku",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Linking expression / adverbial expression",
          frequency: "high",
          usage: "Biror fikrni sabab yoki dalil bilan izohlashda yoki kutilganidan farqli holatni ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Kundalik ingliz tili",
            "Akademik matnlar"
          ],
          explanation: "After all — ikki ma'noda: 1) 'axir' (sabab), 2) 'oxir-oqibat' (kutilmagan yakun). 'Ultimately' bilan bir xil emas.",
          examples: [
            { sentence: "You should be patient. After all, learning a language takes time.", translation: "Sabrli bo'lishing kerak. Axir, til o'rganish vaqt talab qiladi." },
            { sentence: "I decided to accept the offer. After all, it was a good opportunity.", translation: "Taklifni qabul qilishga qaror qildim. Axir, bu yaxshi imkoniyat edi." },
            { sentence: "They thought the project would fail, but it succeeded after all.", translation: "Ular loyiha muvaffaqiyatsiz bo'ladi deb o'ylashdi, lekin u oxir-oqibat muvaffaqiyatli bo'ldi." }
          ],
          synonyms: ["When you think about it", "In fact", "Ultimately", "Eventually"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida yoki oxirida keladi.",
          commonMistakes: [
            "❌ After all, I accept. (to'g'ri, lekin kontekst muhim)",
            "✅ After all, it was a good opportunity. (to'g'ri)"
          ],
          ieltsTip: "Sabab yoki kutilmagan yakunni ko'rsatishda ishlating.",
          tags: ["neutral", "writing", "speaking"]
        },
        {
          id: "LW-063",
          word: "Finally",
          ipa: "/ˈfaɪnəli/",
          uz: "Nihoyat, oxiri, va nihoyat, oxirgi bosqichda",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Adverb (ravish)",
          frequency: "very high",
          usage: "Voqealar ketma-ketligidagi oxirgi hodisani yoki uzoq kutilgan natijaning yuzaga kelishini ifodalashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "Finally — uch ma'noda: 1) ketma-ketlik, 2) uzoq kutishdan keyingi natija, 3) nutqning oxirgi bandi.",
          examples: [
            { sentence: "First, we collected the data. Then, we analysed it. Finally, we published the results.", translation: "Avval ma'lumotlarni to'pladik. Keyin ularni tahlil qildik. Nihoyat, natijalarni nashr qildik." },
            { sentence: "After several hours of discussion, they finally reached an agreement.", translation: "Bir necha soatlik muhokamadan so'ng, ular nihoyat kelishuvga erishishdi." },
            { sentence: "Finally, the students presented their projects.", translation: "Va nihoyat, talabalar loyihalarini taqdim etishdi." }
          ],
          synonyms: ["At last", "Eventually", "In the end", "Ultimately", "Lastly"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida yoki fe'ldan oldin keladi.",
          commonMistakes: [
            "❌ Finally, the students presented. (to'g'ri)",
            "✅ Finally, the students presented their projects. (to'g'ri)"
          ],
          ieltsTip: "Voqealar ketma-ketligida oxirgi qadamni ko'rsatishda ishlating.",
          tags: ["neutral", "academic", "writing", "speaking"]
        },
        {
          id: "LW-064",
          word: "Ultimately",
          ipa: "/ˈʌltɪmətli/",
          uz: "Oxir-oqibat, pirovardida, yakuniy natijada",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb (ravish)",
          frequency: "high",
          usage: "Biror jarayon, qaror yoki vaziyatning eng yakuniy natijasini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Ultimately — yakuniy natija yoki eng muhim xulosa. 'Finally' dan farqi — 'ultimately' jarayonning yakuniy natijasini ko'rsatadi.",
          examples: [
            { sentence: "He faced many difficulties but ultimately achieved his goal.", translation: "U ko'plab qiyinchiliklarga duch keldi, lekin oxir-oqibat maqsadiga erishdi." },
            { sentence: "Education ultimately determines many opportunities in life.", translation: "Ta'lim oxir-oqibat hayotdagi ko'plab imkoniyatlarga ta'sir qiladi." },
            { sentence: "The success of the project ultimately depends on teamwork.", translation: "Loyihaning muvaffaqiyati pirovardida jamoaviy ishlashga bog'liq." }
          ],
          synonyms: ["Eventually", "In the end", "In the long run", "At the end of the day", "In the final analysis"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida yoki fe'ldan oldin keladi.",
          commonMistakes: [
            "❌ Ultimately, the report changed policy. (to'g'ri)",
            "✅ Ultimately, the report changed public policy. (to'g'ri)"
          ],
          ieltsTip: "Yakuniy natija yoki eng muhim xulosani ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        }
      ]
    },
        /* ============================================================
       9. OPINION / STANCE — Fikr bildirish
       ============================================================ */
    {
      id: "opinion",
      title: "Opinion / Stance",
      titleUz: "Fikr bildirish va shaxsiy nuqtai nazar",
      description: "O'z fikringizni bildirish, shaxsiy nuqtai nazarni ifodalash yoki biror masalaga munosabat bildirish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "🤔",
      words: [
        {
          id: "LW-065",
          word: "In my opinion",
          ipa: "/ɪn maɪ əˈpɪnjən/",
          uz: "Mening fikrimcha, mening nazarimda",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Linking expression",
          frequency: "very high",
          usage: "Shaxsiy fikrni bildirishda, ayniqsa IELTS Writing Task 2 va Speaking Part 3 da.",
          whereUsed: [
            "IELTS Writing Task 2 — shaxsiy fikr bildirishda",
            "IELTS Speaking Part 3 — fikr bildirishda",
            "Akademik matnlar — argument boshlashda",
            "Kundalik muloqot"
          ],
          explanation: "In my opinion — eng ko'p ishlatiladigan fikr bildirish iborasi. Gap boshida keladi va undan keyin vergul qo'yiladi. Shaxsiy nuqtai nazarni bildiradi. 'I think' dan ko'ra rasmiyroq va akademikroq.",
          examples: [
            { sentence: "In my opinion, education is the most important investment a country can make.", translation: "Mening fikrimcha, ta'lim — bu mamlakat kiritishi mumkin bo'lgan eng muhim sarmoya." },
            { sentence: "In my opinion, technology has made our lives easier but also more complicated.", translation: "Mening fikrimcha, texnologiya hayotimizni osonlashtirdi, lekin ayni paytda murakkablashtirdi ham." },
            { sentence: "In my opinion, governments should invest more in renewable energy.", translation: "Mening fikrimcha, hukumatlar qayta tiklanuvchi energiyaga ko'proq sarmoya kiritishlari kerak." },
            { sentence: "In my opinion, students should be allowed to choose their own subjects.", translation: "Mening fikrimcha, talabalarga o'z fanlarini tanlashga ruxsat berilishi kerak." },
            { sentence: "In my opinion, the benefits of exercise far outweigh the disadvantages.", translation: "Mening fikrimcha, mashqning foydalari kamchiliklaridan ancha ustun." }
          ],
          synonyms: ["I believe", "From my perspective", "It seems to me", "As far as I'm concerned", "Personally, I think"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi: 'In my opinion, education is important.' Gap o'rtasida yoki oxirida ham kelishi mumkin, lekin kamdan-kam.",
          commonMistakes: [
            "❌ In my opinion education is important. (noto'g'ri — vergul yo'q)",
            "✅ In my opinion, education is important. (to'g'ri)",
            "❌ In my opinion, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ In my opinion, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da har bir asosiy fikrni 'In my opinion' bilan boshlash shart emas — bu overuse bo'ladi. Bitta essay'da 1-2 marta yetarli. Speaking'da ko'proq ishlatish mumkin.",
          tags: ["neutral", "academic", "writing", "speaking", "task2"]
        },
        {
          id: "LW-066",
          word: "I believe",
          ipa: "/aɪ bɪˈliːv/",
          uz: "Men ishonaman, menimcha",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Linking expression",
          frequency: "very high",
          usage: "Shaxsiy fikr yoki e'tiqodni bildirishda.",
          whereUsed: [
            "IELTS Writing Task 2 — shaxsiy fikr bildirishda",
            "IELTS Speaking Part 1/2/3",
            "Kundalik muloqot",
            "Norasmiy yozuv"
          ],
          explanation: "I believe — 'In my opinion' ga qaraganda biroz norasmiyroq, lekin kuchliroq ishonchni bildiradi. Ko'pincha shaxsiy e'tiqod yoki chuqur ishonchni ifodalashda ishlatiladi.",
          examples: [
            { sentence: "I believe that education is the key to success.", translation: "Men ta'lim muvaffaqiyat kaliti ekanligiga ishonaman." },
            { sentence: "I believe everyone should have access to clean water.", translation: "Men har bir inson toza suvga ega bo'lishi kerakligiga ishonaman." },
            { sentence: "I believe technology will continue to shape our future.", translation: "Men texnologiya kelajagimizni shakllantirishda davom etishiga ishonaman." },
            { sentence: "I believe that learning a foreign language opens many doors.", translation: "Men chet tilini o'rganish ko'plab eshiklarni ochishiga ishonaman." },
            { sentence: "I believe governments should prioritize healthcare over defense spending.", translation: "Men hukumatlar sog'liqni saqlashni mudofaa xarajatlaridan ustun qo'yishlari kerakligiga ishonaman." }
          ],
          synonyms: ["In my opinion", "From my perspective", "It seems to me", "As far as I'm concerned", "I think"],
          antonyms: [],
          grammar: "'I believe' dan keyin ko'pincha 'that' qo'shimchasi keladi: 'I believe that education is important.' 'That' ni tushirib qoldirish ham mumkin.",
          commonMistakes: [
            "❌ I believe that, education is important. (noto'g'ri — vergul 'that' dan keyin kerak emas)",
            "✅ I believe that education is important. (to'g'ri)",
            "❌ I am believe education is important. (noto'g'ri — 'am' ortiqcha)",
            "✅ I believe education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'I believe' dan foydalanganda, keyingi gapda albatta dalil yoki misol keltiring. Shunchaki fikr bildirish yetarli emas.",
          tags: ["neutral", "writing", "speaking", "common"]
        },
        {
          id: "LW-067",
          word: "From my perspective",
          ipa: "/frəm maɪ pərˈspektɪv/",
          uz: "Mening nuqtai nazarimdan, mening qarashimcha",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Rasmiy va akademik matnlarda shaxsiy nuqtai nazarni bildirishda.",
          whereUsed: [
            "IELTS Writing Task 2 — akademik fikr bildirishda",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "From my perspective — 'In my opinion' ga qaraganda akademikroq va rasmiyroq. Ko'pincha murakkab masalalarda shaxsiy qarashni bildirishda ishlatiladi.",
          examples: [
            { sentence: "From my perspective, the advantages of online learning outweigh its disadvantages.", translation: "Mening nuqtai nazarimdan, onlayn ta'limning afzalliklari kamchiliklaridan ustun." },
            { sentence: "From my perspective, economic growth should not come at the expense of the environment.", translation: "Mening qarashimcha, iqtisodiy o'sish atrof-muhit hisobidan bo'lmasligi kerak." },
            { sentence: "From my perspective, the government's role is to support, not control.", translation: "Mening nuqtai nazarimdan, hukumatning roli — qo'llab-quvvatlash, nazorat qilish emas." },
            { sentence: "From my perspective, the education system needs fundamental reform.", translation: "Mening qarashimcha, ta'lim tizimi tub islohotga muhtoj." },
            { sentence: "From my perspective, individual actions matter as much as government policies.", translation: "Mening nuqtai nazarimdan, shaxsiy harakatlar hukumat siyosati kabi muhim." }
          ],
          synonyms: ["In my opinion", "From my point of view", "As I see it", "In my view", "To my mind"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ From my perspective education is important. (noto'g'ri — vergul yo'q)",
            "✅ From my perspective, education is important. (to'g'ri)",
            "❌ From my perspective, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ From my perspective, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'From my perspective' ni 'In my opinion' bilan almashtirib turing — xilma-xillik uchun foydali. Band 7+ uchun yaxshi.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-068",
          word: "It seems to me",
          ipa: "/ɪt siːmz tə miː/",
          uz: "Menga shunday tuyuladi, menimcha",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Shaxsiy taassurot yoki kuzatuvni bildirishda.",
          whereUsed: [
            "IELTS Speaking Part 3",
            "Kundalik muloqot",
            "Norasmiy yozuv",
            "IELTS Writing Task 2 — kamdan-kam"
          ],
          explanation: "It seems to me — 'In my opinion' ga qaraganda yumshoqroq va shubhaliroq. Ko'pincha to'liq ishonch bildirmasdan, shaxsiy taassurotni ifodalashda ishlatiladi.",
          examples: [
            { sentence: "It seems to me that the current education system is too focused on exams.", translation: "Menga shunday tuyuladiki, hozirgi ta'lim tizimi imtihonlarga juda ko'p e'tibor qaratadi." },
            { sentence: "It seems to me that people are becoming more aware of environmental issues.", translation: "Menga shunday tuyuladiki, odamlar ekologik muammolardan tobora ko'proq xabardor bo'lib bormoqda." },
            { sentence: "It seems to me that technology has made us less patient.", translation: "Menga shunday tuyuladiki, texnologiya bizni sabrsizroq qilib qo'ydi." },
            { sentence: "It seems to me that the government should do more to help small businesses.", translation: "Menga shunday tuyuladiki, hukumat kichik biznesga yordam berish uchun ko'proq harakat qilishi kerak." },
            { sentence: "It seems to me that both sides have valid arguments.", translation: "Menga shunday tuyuladiki, ikkala tomonning ham asosli dalillari bor." }
          ],
          synonyms: ["In my opinion", "I think", "It appears to me", "To me", "As I see it"],
          antonyms: [],
          grammar: "'It seems to me' dan keyin ko'pincha 'that' qo'shimchasi keladi: 'It seems to me that...' 'That' ni tushirib qoldirish ham mumkin.",
          commonMistakes: [
            "❌ It seems to me, the system is flawed. (noto'g'ri — vergul)",
            "✅ It seems to me that the system is flawed. (to'g'ri)",
            "❌ It seems me the system is flawed. (noto'g'ri — 'to' yo'q)",
            "✅ It seems to me the system is flawed. (to'g'ri)"
          ],
          ieltsTip: "Speaking'da tabiiy ishlatish mumkin. Writing Task 2 da kamroq ishlatiladi — 'In my opinion' yoki 'From my perspective' afzal.",
          tags: ["neutral", "speaking", "informal"]
        },
        {
          id: "LW-069",
          word: "As far as I'm concerned",
          ipa: "/æz fɑːr æz aɪm kənˈsɜːrnd/",
          uz: "Menga kelsak, mening fikrimcha",
          level: "B2",
          levelLabel: "Neutral / Formal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Shaxsiy nuqtai nazarni bildirishda, ayniqsa munozarali mavzularda.",
          whereUsed: [
            "IELTS Speaking Part 3",
            "IELTS Writing Task 2 — kamdan-kam",
            "Rasmiy nutqlar",
            "Munozarali mavzular"
          ],
          explanation: "As far as I'm concerned — 'In my opinion' ga o'xshash, lekin ko'pincha munozarali yoki shaxsiy mavzularda ishlatiladi. Ba'zan 'menga kelsak' ma'nosini beradi.",
          examples: [
            { sentence: "As far as I'm concerned, the most important thing is to stay healthy.", translation: "Menga kelsak, eng muhim narsa — sog'lom qolish." },
            { sentence: "As far as I'm concerned, the government is not doing enough to address climate change.", translation: "Mening fikrimcha, hukumat iqlim o'zgarishini hal qilish uchun yetarlicha harakat qilmayapti." },
            { sentence: "As far as I'm concerned, both options have their advantages and disadvantages.", translation: "Menga kelsak, ikkala variantning ham afzalliklari va kamchiliklari bor." },
            { sentence: "As far as I'm concerned, freedom of speech is a fundamental right.", translation: "Mening fikrimcha, so'z erkinligi asosiy huquqdir." },
            { sentence: "As far as I'm concerned, the decision was the right one.", translation: "Menga kelsak, qaror to'g'ri edi." }
          ],
          synonyms: ["In my opinion", "As far as I can see", "To my mind", "Personally", "From my point of view"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ As far as I concerned, education is important. (noto'g'ri — 'I'm' kerak)",
            "✅ As far as I'm concerned, education is important. (to'g'ri)",
            "❌ As far as I'm concerned education is important. (noto'g'ri — vergul yo'q)",
            "✅ As far as I'm concerned, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Speaking Part 3 da fikr bildirishda ishlatish mumkin. Writing Task 2 da kamroq ishlatiladi.",
          tags: ["neutral", "formal", "speaking", "writing"]
        }
      ]
    },

    /* ============================================================
       10. CONDITION — Shart
       ============================================================ */
    {
      id: "condition",
      title: "Condition",
      titleUz: "Shart va shartli holatlar",
      description: "Biror shartni ifodalash, shartga bog'liq natijani ko'rsatish yoki shartli holatlarni tushuntirish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "🔀",
      words: [
        {
          id: "LW-070",
          word: "If",
          ipa: "/ɪf/",
          uz: "Agar, ...sa/...se",
          level: "A2",
          levelLabel: "Neutral / Everyday",
          pos: "Subordinating conjunction",
          frequency: "very high",
          usage: "Shartni ifodalashda — biror narsa sodir bo'lsa, boshqa narsa sodir bo'ladi.",
          whereUsed: [
            "IELTS Writing Task 2 — shartli dalillar",
            "IELTS Speaking — faraziy savollarda",
            "Kundalik ingliz tili",
            "Akademik matnlar"
          ],
          explanation: "If — eng ko'p ishlatiladigan shart bog'lovchisi. Turli xil shartli gaplarda ishlatiladi: zero conditional, first conditional, second conditional, third conditional. Har birining o'z grammatik qoidasi bor.",
          examples: [
            { sentence: "If you study regularly, you will improve your English.", translation: "Agar muntazam o'qisangiz, ingliz tilini yaxshilaysiz." },
            { sentence: "If the government invests in education, the economy will grow.", translation: "Agar hukumat ta'limga sarmoya kiritsa, iqtisodiyot o'sadi." },
            { sentence: "If I were rich, I would travel around the world.", translation: "Agar boy bo'lganimda, dunyo bo'ylab sayohat qilgan bo'lardim." },
            { sentence: "If people exercise regularly, they can reduce the risk of many diseases.", translation: "Agar odamlar muntazam mashq qilsalar, ko'plab kasalliklar xavfini kamaytirishlari mumkin." },
            { sentence: "If we do not protect the environment, future generations will suffer.", translation: "Agar atrof-muhitni himoya qilmasak, kelajak avlodlar azob chekadi." }
          ],
          synonyms: ["Unless (negative)", "Provided that", "As long as", "On condition that"],
          antonyms: [],
          grammar: "If + subject + verb, subject + verb. First conditional: If + present, will + verb. Second conditional: If + past, would + verb. Third conditional: If + past perfect, would have + past participle.",
          commonMistakes: [
            "❌ If I will study, I will pass. (noto'g'ri — 'if' dan keyin 'will' ishlatilmaydi)",
            "✅ If I study, I will pass. (to'g'ri)",
            "❌ If I would study, I would pass. (noto'g'ri — second conditional)",
            "✅ If I studied, I would pass. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da shartli dalillar keltirishda ishlating. 'If' dan keyin 'will' ishlatmang — bu eng ko'p uchraydigan xato.",
          tags: ["neutral", "everyday", "writing", "speaking", "common"]
        },
        {
          id: "LW-071",
          word: "Unless",
          ipa: "/ənˈles/",
          uz: "Agar ...masa, ...maguncha",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Subordinating conjunction",
          frequency: "high",
          usage: "Salbiy shartni ifodalashda — 'if not' ma'nosida.",
          whereUsed: [
            "IELTS Writing Task 2 — salbiy shartli dalillar",
            "IELTS Speaking — faraziy savollarda",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "Unless — 'if not' ma'nosini beradi. Agar biror narsa sodir bo'lmasa, boshqa narsa sodir bo'lmaydi. Ko'pincha 'if...not' o'rniga ishlatiladi.",
          examples: [
            { sentence: "Unless you study regularly, you will not improve your English.", translation: "Agar muntazam o'qimasangiz, ingliz tilini yaxshilamaysiz." },
            { sentence: "Unless the government invests in education, the economy will not grow.", translation: "Agar hukumat ta'limga sarmoya kiritmasa, iqtisodiyot o'smaydi." },
            { sentence: "Unless we protect the environment, future generations will suffer.", translation: "Agar atrof-muhitni himoya qilmasak, kelajak avlodlar azob chekadi." },
            { sentence: "You cannot succeed unless you work hard.", translation: "Agar qattiq ishlamasangiz, muvaffaqiyatga erisha olmaysiz." },
            { sentence: "Unless the weather improves, the event will be cancelled.", translation: "Agar ob-havo yaxshilanmasa, tadbir bekor qilinadi." }
          ],
          synonyms: ["If not", "Except if", "Provided that... not"],
          antonyms: [],
          grammar: "Unless + subject + verb (positive form, negative meaning). 'Unless' dan keyin 'not' ishlatilmaydi.",
          commonMistakes: [
            "❌ Unless you don't study, you will fail. (noto'g'ri — 'don't' ortiqcha)",
            "✅ Unless you study, you will fail. (to'g'ri)",
            "❌ Unless you will study, you will fail. (noto'g'ri — 'will' kerak emas)",
            "✅ Unless you study, you will fail. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'if...not' o'rniga 'unless' ishlatib, xilma-xillik yarating. Band 7+ uchun foydali.",
          tags: ["neutral", "academic", "writing", "task2"]
        },
        {
          id: "LW-072",
          word: "Provided that",
          ipa: "/prəˈvaɪdɪd ðæt/",
          uz: "Sharti bilan, ...shart bilan",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Subordinating conjunction",
          frequency: "medium",
          usage: "Rasmiy shartni ifodalashda — biror narsa faqat ma'lum shart bajarilganda sodir bo'ladi.",
          whereUsed: [
            "IELTS Writing Task 2 — rasmiy shartli dalillar",
            "Akademik maqolalar",
            "Rasmiy xatlar",
            "SAT Essay"
          ],
          explanation: "Provided that — 'if' ga qaraganda rasmiyroq va kuchliroq. Ko'pincha rasmiy shartnomalarda, akademik matnlarda va rasmiy nutqlarda ishlatiladi.",
          examples: [
            { sentence: "Students can pass the exam provided that they study regularly.", translation: "Talabalar imtihondan o'tishlari mumkin, sharti bilan muntazam o'qishsa." },
            { sentence: "The project will succeed provided that we have enough funding.", translation: "Loyiha muvaffaqiyatli bo'ladi, sharti bilan yetarli mablag'imiz bo'lsa." },
            { sentence: "You can borrow my car provided that you drive carefully.", translation: "Mashinamni qarzga olishingiz mumkin, sharti bilan ehtiyotkorlik bilan haydasangiz." },
            { sentence: "The government will support the plan provided that it benefits local communities.", translation: "Hukumat rejani qo'llab-quvvatlaydi, sharti bilan u mahalliy jamoalarga foyda keltirsa." },
            { sentence: "Provided that all conditions are met, the contract will be signed.", translation: "Agar barcha shartlar bajarilsa, shartnoma imzolanadi." }
          ],
          synonyms: ["If", "On condition that", "As long as", "Only if"],
          antonyms: [],
          grammar: "Provided that + subject + verb. Gap boshida yoki o'rtasida keladi.",
          commonMistakes: [
            "❌ Provided that you will study, you will pass. (noto'g'ri — 'will' kerak emas)",
            "✅ Provided that you study, you will pass. (to'g'ri)",
            "❌ Provided you study, you will pass. (to'g'ri, lekin 'that' ko'pincha kerak)",
            "✅ Provided that you study, you will pass. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da rasmiy shartli dalillar keltirishda ishlating. 'If' dan ko'ra kuchliroq va akademikroq.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-073",
          word: "As long as",
          ipa: "/æz lɒŋ æz/",
          uz: "...gacha, ...shart bilan, ...davomida",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Subordinating conjunction",
          frequency: "high",
          usage: "Shartni ifodalashda — biror narsa ma'lum shart bajarilguncha davom etadi.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Kundalik muloqot",
            "Norasmiy yozuv"
          ],
          explanation: "As long as — 'provided that' ga o'xshash, lekin norasmiyroq. Ko'pincha kundalik suhbatlarda va norasmiy yozuvda ishlatiladi.",
          examples: [
            { sentence: "You can stay here as long as you want.", translation: "Xohlaganingizcha bu yerda qolishingiz mumkin." },
            { sentence: "As long as you study regularly, you will improve.", translation: "Muntazam o'qisangiz, yaxshilanasiz." },
            { sentence: "The project will continue as long as there is funding.", translation: "Loyiha mablag' bor ekan, davom etadi." },
            { sentence: "As long as we work together, we can overcome any challenge.", translation: "Birgalikda ishlasak, har qanday qiyinchilikni yengamiz." },
            { sentence: "You can use my laptop as long as you return it by evening.", translation: "Noutbukimdan foydalanishingiz mumkin, sharti bilan kechqurungacha qaytarsangiz." }
          ],
          synonyms: ["Provided that", "If", "On condition that", "So long as"],
          antonyms: [],
          grammar: "As long as + subject + verb. Gap boshida yoki o'rtasida keladi.",
          commonMistakes: [
            "❌ As long as you will study, you will pass. (noto'g'ri — 'will' kerak emas)",
            "✅ As long as you study, you will pass. (to'g'ri)",
            "❌ As long as you study, so you will pass. (noto'g'ri — 'so' ortiqcha)",
            "✅ As long as you study, you will pass. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'provided that' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["neutral", "writing", "speaking"]
        },
        {
          id: "LW-074",
          word: "Otherwise",
          ipa: "/ˈʌðərwaɪz/",
          uz: "Aks holda, aksincha, bo'lmasa",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Adverb",
          frequency: "high",
          usage: "Salbiy natijani ko'rsatishda — agar biror narsa sodir bo'lmasa, boshqa narsa sodir bo'ladi.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Rasmiy xatlar",
            "Kundalik muloqot"
          ],
          explanation: "Otherwise — 'if not' yoki 'in another way' ma'nosini beradi. Ko'pincha oldingi gapdagi shart bajarilmasa, nima bo'lishini ko'rsatishda ishlatiladi.",
          examples: [
            { sentence: "You should study regularly. Otherwise, you will fail the exam.", translation: "Muntazam o'qishingiz kerak. Aks holda, imtihondan yiqilasiz." },
            { sentence: "We need to protect the environment. Otherwise, future generations will suffer.", translation: "Atrof-muhitni himoya qilishimiz kerak. Aks holda, kelajak avlodlar azob chekadi." },
            { sentence: "The government must invest in education. Otherwise, the economy will stagnate.", translation: "Hukumat ta'limga sarmoya kiritishi kerak. Aks holda, iqtisodiyot turg'unlashadi." },
            { sentence: "You should leave now. Otherwise, you will miss the train.", translation: "Hozir ketishingiz kerak. Aks holda, poyezdga kechikasiz." },
            { sentence: "We must reduce pollution. Otherwise, the health of millions will be at risk.", translation: "Ifloslanishni kamaytirishimiz kerak. Aks holda, millionlab odamlarning salomatligi xavf ostida qoladi." }
          ],
          synonyms: ["If not", "Or else", "Alternatively", "In another case"],
          antonyms: [],
          grammar: "Ko'pincha gap boshida vergul bilan keladi: 'Otherwise, you will fail.' Gap o'rtasida ham kelishi mumkin.",
          commonMistakes: [
            "❌ Otherwise you will fail. (noto'g'ri — vergul yo'q)",
            "✅ Otherwise, you will fail. (to'g'ri)",
            "❌ Otherwise, if you don't study, you will fail. (noto'g'ri — ikki marta shart)",
            "✅ Otherwise, you will fail. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da salbiy natijani ko'rsatishda ishlating. 'If...not' o'rniga 'otherwise' ishlatib, xilma-xillik yarating.",
          tags: ["neutral", "formal", "writing", "speaking"]
        }
      ]
    },
        /* ============================================================
       11. CONCLUSION / SUMMARY — Xulosa
       ============================================================ */
    {
      id: "conclusion",
      title: "Conclusion / Summary",
      titleUz: "Xulosa qilish va umumlashtirish",
      description: "Biror fikr, muhokama yoki inshoni yakunlash, xulosa chiqarish va asosiy fikrlarni umumlashtirish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "➡️",
      words: [
        {
          id: "LW-075",
          word: "To sum up",
          ipa: "/tə sʌm ʌp/",
          uz: "Xulosa qilib aytganda, qisqacha aytganda",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "high",
          usage: "Biror muhokama yoki inshoning asosiy fikrlarini qisqacha umumlashtirishda.",
          whereUsed: [
            "IELTS Writing Task 2 — Conclusion qismida",
            "Akademik maqolalar — xulosa",
            "Rasmiy nutqlar — yakuniy so'z",
            "SAT Essay — xulosa"
          ],
          explanation: "To sum up — 'In conclusion' ga o'xshash, lekin biroz norasmiyroq va qisqaroq. Ko'pincha asosiy fikrlarni sanab o'tgandan keyin ishlatiladi.",
          examples: [
            { sentence: "To sum up, education is essential for both personal and national development.", translation: "Xulosa qilib aytganda, ta'lim ham shaxsiy, ham milliy rivojlanish uchun zarur." },
            { sentence: "To sum up, technology has both advantages and disadvantages.", translation: "Xulosa qilib aytganda, texnologiya ham afzalliklar, ham kamchiliklarga ega." },
            { sentence: "To sum up, the government should invest more in renewable energy.", translation: "Xulosa qilib aytganda, hukumat qayta tiklanuvchi energiyaga ko'proq sarmoya kiritishi kerak." },
            { sentence: "To sum up, regular exercise improves both physical and mental health.", translation: "Xulosa qilib aytganda, muntazam mashq ham jismoniy, ham ruhiy salomatlikni yaxshilaydi." },
            { sentence: "To sum up, both approaches have their own strengths and weaknesses.", translation: "Xulosa qilib aytganda, ikkala yondashuvning ham o'z kuchli va zaif tomonlari bor." }
          ],
          synonyms: ["In conclusion", "In summary", "To conclude", "Overall", "All in all"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ To sum up education is important. (noto'g'ri — vergul yo'q)",
            "✅ To sum up, education is important. (to'g'ri)",
            "❌ To sum up, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ To sum up, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da Conclusion qismini 'To sum up' bilan boshlang. 'In conclusion' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-076",
          word: "In summary",
          ipa: "/ɪn ˈsʌməri/",
          uz: "Umumlashtirib aytganda, qisqacha xulosa qilib",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "high",
          usage: "Asosiy fikrlarni qisqa va aniq shaklda umumlashtirishda.",
          whereUsed: [
            "IELTS Writing Task 2 — Conclusion qismida",
            "Akademik maqolalar — xulosa",
            "Rasmiy hisobotlar — yakuniy xulosa",
            "SAT Essay"
          ],
          explanation: "In summary — 'To sum up' ga o'xshash, lekin biroz rasmiyroq. Ko'pincha uzoqroq muhokamadan keyin asosiy fikrlarni jamlashda ishlatiladi.",
          examples: [
            { sentence: "In summary, the benefits of exercise far outweigh the risks.", translation: "Umumlashtirib aytganda, mashqning foydalari xavflardan ancha ustun." },
            { sentence: "In summary, both education and technology play crucial roles in modern society.", translation: "Umumlashtirib aytganda, ham ta'lim, ham texnologiya zamonaviy jamiyatda muhim rol o'ynaydi." },
            { sentence: "In summary, the government must take immediate action to address climate change.", translation: "Umumlashtirib aytganda, hukumat iqlim o'zgarishini hal qilish uchun zudlik bilan chora ko'rishi kerak." },
            { sentence: "In summary, the study found that bilingual children perform better academically.", translation: "Umumlashtirib aytganda, tadqiqot ikki tilli bolalar akademik jihatdan yaxshiroq natijalarga erishishini aniqladi." },
            { sentence: "In summary, individual actions can make a significant difference.", translation: "Umumlashtirib aytganda, shaxsiy harakatlar sezilarli farq yaratishi mumkin." }
          ],
          synonyms: ["In conclusion", "To sum up", "To conclude", "Overall", "In brief"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ In summary education is important. (noto'g'ri — vergul yo'q)",
            "✅ In summary, education is important. (to'g'ri)",
            "❌ In summary, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ In summary, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da xulosa uchun 'In summary' ishlating. Bu band 7+ uchun yaxshi.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-077",
          word: "To conclude",
          ipa: "/tə kənˈkluːd/",
          uz: "Xulosa qilib aytganda, yakunlab aytganda",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "high",
          usage: "Biror muhokama yoki inshoni yakunlashda.",
          whereUsed: [
            "IELTS Writing Task 2 — Conclusion qismida",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "To conclude — 'In conclusion' bilan deyarli bir xil. Ko'pincha rasmiy va akademik matnlarda ishlatiladi.",
          examples: [
            { sentence: "To conclude, education is the foundation of a prosperous society.", translation: "Xulosa qilib aytganda, ta'lim farovon jamiyatning asosidir." },
            { sentence: "To conclude, both arguments have valid points, but the evidence favors the first.", translation: "Xulosa qilib aytganda, ikkala argumentning ham asosli tomonlari bor, lekin dalillar birinchisini qo'llab-quvvatlaydi." },
            { sentence: "To conclude, governments must prioritize environmental protection.", translation: "Xulosa qilib aytganda, hukumatlar atrof-muhitni himoya qilishni ustuvor vazifa qilib qo'yishlari kerak." },
            { sentence: "To conclude, technology should be used to enhance, not replace, human interaction.", translation: "Xulosa qilib aytganda, texnologiya inson muloqotini yaxshilash uchun ishlatilishi kerak, almashtirish uchun emas." },
            { sentence: "To conclude, the research confirms the importance of early childhood education.", translation: "Xulosa qilib aytganda, tadqiqot erta bolalik ta'limining muhimligini tasdiqlaydi." }
          ],
          synonyms: ["In conclusion", "To sum up", "In summary", "Overall", "In closing"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ To conclude education is important. (noto'g'ri — vergul yo'q)",
            "✅ To conclude, education is important. (to'g'ri)",
            "❌ To conclude, in conclusion, education is important. (noto'g'ri — ikki marta xulosa)",
            "✅ To conclude, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'In conclusion' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-078",
          word: "Overall",
          ipa: "/ˈoʊvərɔːl/",
          uz: "Umuman olganda, umumiy hisobda",
          level: "B1",
          levelLabel: "Neutral / Academic",
          pos: "Adverb",
          frequency: "very high",
          usage: "Umumiy xulosa yoki umumiy baho berishda.",
          whereUsed: [
            "IELTS Writing Task 1 — umumiy tendentsiya",
            "IELTS Writing Task 2 — xulosa",
            "IELTS Speaking Part 3 — umumiy fikr",
            "Akademik matnlar"
          ],
          explanation: "Overall — umumiy xulosa yoki baho berishda ishlatiladi. IELTS Writing Task 1 da grafikning umumiy tendentsiyasini ko'rsatish uchun juda foydali.",
          examples: [
            { sentence: "Overall, the graph shows a steady increase in population.", translation: "Umuman olganda, grafik aholining barqaror o'sishini ko'rsatadi." },
            { sentence: "Overall, the benefits of online learning outweigh the disadvantages.", translation: "Umuman olganda, onlayn ta'limning afzalliklari kamchiliklaridan ustun." },
            { sentence: "Overall, both countries experienced similar economic growth.", translation: "Umuman olganda, ikkala mamlakat ham o'xshash iqtisodiy o'sishni boshdan kechirdi." },
            { sentence: "Overall, the survey indicates that most people support the new policy.", translation: "Umuman olganda, so'rov shuni ko'rsatadiki, ko'pchilik yangi siyosatni qo'llab-quvvatlaydi." },
            { sentence: "Overall, technology has transformed the way we communicate.", translation: "Umuman olganda, texnologiya muloqot qilish uslubimizni o'zgartirdi." }
          ],
          synonyms: ["In general", "Generally", "On the whole", "All in all", "Broadly speaking"],
          antonyms: [],
          grammar: "Gap boshida yoki gap o'rtasida keladi.",
          commonMistakes: [
            "❌ Overall education is important. (noto'g'ri — vergul yo'q)",
            "✅ Overall, education is important. (to'g'ri)",
            "❌ Overall, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ Overall, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 1 da 'Overall' ni grafikning umumiy tendentsiyasini ko'rsatish uchun ishlating. Bu Task 1 uchun juda muhim.",
          tags: ["neutral", "academic", "writing", "task1", "task2"]
        },
        {
          id: "LW-079",
          word: "All in all",
          ipa: "/ɔːl ɪn ɔːl/",
          uz: "Umuman, qisqasi, hamma narsani hisobga olganda",
          level: "B1",
          levelLabel: "Neutral / Informal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Umumiy xulosa yoki baho berishda, ko'pincha norasmiy kontekstda.",
          whereUsed: [
            "IELTS Speaking Part 3 — umumiy fikr",
            "Kundalik muloqot",
            "Norasmiy yozuv",
            "IELTS Writing Task 2 — kamdan-kam"
          ],
          explanation: "All in all — 'Overall' ga o'xshash, lekin norasmiyroq. Ko'pincha kundalik suhbatlarda va norasmiy yozuvda ishlatiladi.",
          examples: [
            { sentence: "All in all, it was a great experience.", translation: "Umuman, bu ajoyib tajriba edi." },
            { sentence: "All in all, the project was a success despite some challenges.", translation: "Umuman, ba'zi qiyinchiliklarga qaramay, loyiha muvaffaqiyatli bo'ldi." },
            { sentence: "All in all, I believe the advantages outweigh the disadvantages.", translation: "Umuman, men afzalliklar kamchiliklardan ustun deb ishonaman." },
            { sentence: "All in all, the government's response was appropriate.", translation: "Umuman, hukumatning javobi o'rinli edi." },
            { sentence: "All in all, both approaches have their merits.", translation: "Umuman, ikkala yondashuvning ham o'z afzalliklari bor." }
          ],
          synonyms: ["Overall", "In general", "On the whole", "Generally", "Broadly speaking"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ All in all education is important. (noto'g'ri — vergul yo'q)",
            "✅ All in all, education is important. (to'g'ri)",
            "❌ All in all, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ All in all, education is important. (to'g'ri)"
          ],
          ieltsTip: "Speaking'da tabiiy ishlatish mumkin. Writing Task 2 da kamroq ishlatiladi — 'Overall' yoki 'In conclusion' afzal.",
          tags: ["neutral", "informal", "speaking", "writing"]
        }
      ]
    },
        /* ============================================================
       12. PURPOSE / INTENTION — Maqsad
       ============================================================ */
    {
      id: "purpose",
      title: "Purpose / Intention",
      titleUz: "Maqsad va niyatni ifodalash",
      description: "Biror harakatning maqsadini, niyatini yoki sababini ko'rsatish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "🎯",
      words: [
        {
          id: "LW-080",
          word: "In order to",
          ipa: "/ɪn ˈɔːrdər tə/",
          uz: "...ish uchun, maqsadida",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Prepositional phrase",
          frequency: "very high",
          usage: "Biror harakatning maqsadini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2 — maqsadni ko'rsatishda",
            "Akademik matnlar",
            "Rasmiy xatlar",
            "Kundalik muloqot"
          ],
          explanation: "In order to — 'to' dan ko'ra rasmiyroq va aniqroq. Undan keyin fe'lning infinitiv shakli (base form) keladi. Maqsadni ko'rsatishda ishlatiladi.",
          examples: [
            { sentence: "Governments should invest in education in order to improve economic growth.", translation: "Hukumatlar iqtisodiy o'sishni yaxshilash uchun ta'limga sarmoya kiritishlari kerak." },
            { sentence: "Students study regularly in order to pass their exams.", translation: "Talabalar imtihonlaridan o'tish uchun muntazam o'qishadi." },
            { sentence: "In order to reduce pollution, we must use cleaner energy sources.", translation: "Ifloslanishni kamaytirish uchun tozaroq energiya manbalaridan foydalanishimiz kerak." },
            { sentence: "She works hard in order to achieve her goals.", translation: "U maqsadlariga erishish uchun qattiq ishlaydi." },
            { sentence: "In order to stay healthy, people should exercise regularly.", translation: "Sog'lom qolish uchun odamlar muntazam mashq qilishlari kerak." }
          ],
          synonyms: ["To", "So as to", "With the aim of", "For the purpose of"],
          antonyms: [],
          grammar: "In order to + base verb. Gap boshida yoki o'rtasida keladi.",
          commonMistakes: [
            "❌ In order to improving education, we must invest. (noto'g'ri — 'improving' emas, 'improve')",
            "✅ In order to improve education, we must invest. (to'g'ri)",
            "❌ In order to, we must invest. (noto'g'ri — fe'l kerak)",
            "✅ In order to improve, we must invest. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da maqsadni ko'rsatishda ishlating. 'To' dan ko'ra rasmiyroq va akademikroq.",
          tags: ["neutral", "formal", "writing", "task2"]
        },
        {
          id: "LW-081",
          word: "So that",
          ipa: "/soʊ ðæt/",
          uz: "...ishi uchun, ...sin deb",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Subordinating conjunction",
          frequency: "high",
          usage: "Biror harakatning maqsadini ko'rsatishda, ko'pincha natija yoki maqsadga ishora qiladi.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Kundalik muloqot",
            "Norasmiy yozuv"
          ],
          explanation: "So that — 'in order to' ga o'xshash, lekin undan keyin to'liq gap keladi (subject + verb). Ko'pincha maqsadni ko'rsatishda ishlatiladi.",
          examples: [
            { sentence: "Governments should invest in education so that more people can access quality learning.", translation: "Hukumatlar ta'limga sarmoya kiritishlari kerak, shunda ko'proq odamlar sifatli ta'lim olishlari mumkin." },
            { sentence: "Students study regularly so that they can pass their exams.", translation: "Talabalar imtihonlaridan o'tishlari uchun muntazam o'qishadi." },
            { sentence: "We must reduce pollution so that future generations can live in a healthy environment.", translation: "Kelajak avlodlar sog'lom muhitda yashashlari uchun ifloslanishni kamaytirishimiz kerak." },
            { sentence: "She works hard so that she can achieve her goals.", translation: "U maqsadlariga erishishi uchun qattiq ishlaydi." },
            { sentence: "People should exercise regularly so that they can stay healthy.", translation: "Odamlar sog'lom qolishlari uchun muntazam mashq qilishlari kerak." }
          ],
          synonyms: ["In order to", "In order that", "So as to", "With the aim of"],
          antonyms: [],
          grammar: "So that + subject + verb (often with modal verbs: can, could, will, would).",
          commonMistakes: [
            "❌ So that to improve education, we must invest. (noto'g'ri — 'to' ortiqcha)",
            "✅ So that we can improve education, we must invest. (to'g'ri)",
            "❌ So that improve education, we must invest. (noto'g'ri — subject kerak)",
            "✅ So that education improves, we must invest. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'in order to' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["neutral", "writing", "speaking"]
        },
        {
          id: "LW-082",
          word: "With the aim of",
          ipa: "/wɪð ði eɪm ɒv/",
          uz: "...maqsadida, ...ni maqsad qilib",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Prepositional phrase",
          frequency: "medium",
          usage: "Rasmiy maqsadni ko'rsatishda, ko'pincha akademik va rasmiy matnlarda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hisobotlar",
            "SAT Essay"
          ],
          explanation: "With the aim of — 'in order to' ga o'xshash, lekin rasmiyroq. Undan keyin ot yoki gerund (-ing) keladi.",
          examples: [
            { sentence: "The government introduced new policies with the aim of reducing pollution.", translation: "Hukumat ifloslanishni kamaytirish maqsadida yangi siyosatlarni joriy qildi." },
            { sentence: "The company invested in research with the aim of developing new products.", translation: "Kompaniya yangi mahsulotlarni ishlab chiqish maqsadida tadqiqotga sarmoya kiritdi." },
            { sentence: "The university launched a new program with the aim of improving student skills.", translation: "Universitet talabalar ko'nikmalarini yaxshilash maqsadida yangi dasturni ishga tushirdi." },
            { sentence: "The organization was founded with the aim of protecting human rights.", translation: "Tashkilot inson huquqlarini himoya qilish maqsadida tashkil etilgan." },
            { sentence: "The campaign was launched with the aim of raising public awareness.", translation: "Kampaniya jamoatchilik xabardorligini oshirish maqsadida boshlangan." }
          ],
          synonyms: ["In order to", "So that", "For the purpose of", "With the intention of"],
          antonyms: [],
          grammar: "With the aim of + noun / V-ing.",
          commonMistakes: [
            "❌ With the aim of to reduce pollution. (noto'g'ri — 'to' ortiqcha)",
            "✅ With the aim of reducing pollution. (to'g'ri)",
            "❌ With the aim to reduce pollution. (noto'g'ri — 'of' kerak)",
            "✅ With the aim of reducing pollution. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da rasmiy maqsadni ko'rsatishda ishlating. Band 7+ uchun yaxshi.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-083",
          word: "For the purpose of",
          ipa: "/fɔːr ðə ˈpɜːrpəs ɒv/",
          uz: "...maqsadida, ...maqsadi bilan",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Prepositional phrase",
          frequency: "medium",
          usage: "Rasmiy maqsadni ko'rsatishda, ko'pincha akademik va rasmiy matnlarda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hujjatlar",
            "SAT Essay"
          ],
          explanation: "For the purpose of — 'with the aim of' ga o'xshash, lekin undan keyin ot yoki gerund (-ing) keladi. Ko'pincha rasmiy va akademik matnlarda ishlatiladi.",
          examples: [
            { sentence: "The government introduced new policies for the purpose of reducing pollution.", translation: "Hukumat ifloslanishni kamaytirish maqsadida yangi siyosatlarni joriy qildi." },
            { sentence: "The company invested in research for the purpose of developing new products.", translation: "Kompaniya yangi mahsulotlarni ishlab chiqish maqsadida tadqiqotga sarmoya kiritdi." },
            { sentence: "The survey was conducted for the purpose of understanding public opinion.", translation: "So'rov jamoatchilik fikrini tushunish maqsadida o'tkazildi." },
            { sentence: "For the purpose of this study, we will focus on three main factors.", translation: "Ushbu tadqiqot maqsadida biz uchta asosiy omilga e'tibor qaratamiz." },
            { sentence: "The funds were allocated for the purpose of improving education.", translation: "Mablag'lar ta'limni yaxshilash maqsadida ajratildi." }
          ],
          synonyms: ["In order to", "So that", "With the aim of", "With the intention of"],
          antonyms: [],
          grammar: "For the purpose of + noun / V-ing.",
          commonMistakes: [
            "❌ For the purpose of to reduce pollution. (noto'g'ri — 'to' ortiqcha)",
            "✅ For the purpose of reducing pollution. (to'g'ri)",
            "❌ For purpose of reducing pollution. (noto'g'ri — 'the' kerak)",
            "✅ For the purpose of reducing pollution. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da rasmiy maqsadni ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing", "task2"]
        }
      ]
    },
        /* ============================================================
       13. ADVANCED ADDITION — Kengaytirilgan qo'shish
       ============================================================ */
    {
      id: "advanced-addition",
      title: "Advanced Addition",
      titleUz: "Kengaytirilgan qo'shish va biriktirish",
      description: "Oldingi fikrga qo'shimcha ma'lumot qo'shishning ilg'or usullari, akademik va rasmiy yozuvda xilma-xillik uchun.",
      icon: "➕",
      words: [
        {
          id: "LW-084",
          word: "Not only... but also",
          ipa: "/nɒt ˈoʊnli bʌt ˈɔːlsoʊ/",
          uz: "Nafaqat... balki",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Correlative conjunction",
          frequency: "high",
          usage: "Ikki fikrni kuchaytirishda, ayniqsa ikkinchi fikr muhimroq bo'lganda.",
          whereUsed: [
            "IELTS Writing Task 2 — kuchli dalillar",
            "Akademik maqolalar",
            "Rasmiy nutqlar",
            "SAT Essay"
          ],
          explanation: "Not only... but also — ikki fikrni bog'laydi, ikkinchisini kuchaytiradi. 'Not only' gap boshida kelganda, undan keyin inversiya (fe'l + subject) bo'ladi.",
          examples: [
            { sentence: "Education not only improves knowledge but also develops critical thinking.", translation: "Ta'lim nafaqat bilimni oshiradi, balki tanqidiy fikrlashni ham rivojlantiradi." },
            { sentence: "Technology not only saves time but also increases productivity.", translation: "Texnologiya nafaqat vaqtni tejaydi, balki unumdorlikni ham oshiradi." },
            { sentence: "Not only does exercise improve physical health, but it also supports mental well-being.", translation: "Mashq nafaqat jismoniy salomatlikni yaxshilaydi, balki ruhiy farovonlikni ham qo'llab-quvvatlaydi." },
            { sentence: "The new policy not only reduces pollution but also creates new jobs.", translation: "Yangi siyosat nafaqat ifloslanishni kamaytiradi, balki yangi ish o'rinlarini ham yaratadi." },
            { sentence: "Not only is education important for individuals, but it is also essential for society.", translation: "Ta'lim nafaqat shaxslar uchun muhim, balki jamiyat uchun ham zarur." }
          ],
          synonyms: ["Besides", "Moreover", "Furthermore", "In addition"],
          antonyms: [],
          grammar: "Not only + auxiliary + subject + verb + but also + verb. Gap boshida 'Not only' kelganda inversiya bo'ladi.",
          commonMistakes: [
            "❌ Not only education improves knowledge, but also develops thinking. (noto'g'ri — inversiya kerak)",
            "✅ Not only does education improve knowledge, but it also develops thinking. (to'g'ri)",
            "❌ Not only education improves knowledge but also develops thinking. (noto'g'ri — 'but' dan keyin 'it' kerak)",
            "✅ Education not only improves knowledge but also develops thinking. (to'g'ri — gap o'rtasida)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'Not only... but also' ni ishlatib, band 7+ uchun murakkab grammatik tuzilma yarating. Lekin haddan tashqari ko'p ishlatmang.",
          tags: ["formal", "academic", "writing", "task2", "band7"]
        },
        {
          id: "LW-085",
          word: "Besides",
          ipa: "/bɪˈsaɪdz/",
          uz: "Bundan tashqari, qolaversa, ustiga ustak",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Adverb yoki preposition",
          frequency: "high",
          usage: "Qo'shimcha ma'lumot qo'shishda, ko'pincha kutilmagan yoki kuchliroq dalil keltirishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "Besides — 'Moreover' ga o'xshash, lekin ko'pincha kutilmagan yoki kuchliroq dalil keltiradi. Gap boshida kelganda vergul qo'yiladi.",
          examples: [
            { sentence: "Besides, the government should invest in renewable energy.", translation: "Bundan tashqari, hukumat qayta tiklanuvchi energiyaga sarmoya kiritishi kerak." },
            { sentence: "Besides, regular exercise can improve mental health.", translation: "Bundan tashqari, muntazam mashq ruhiy salomatlikni yaxshilashi mumkin." },
            { sentence: "Besides English, she also speaks French and German.", translation: "Ingliz tilidan tashqari, u frantsuz va nemis tillarida ham gapiradi." },
            { sentence: "The project is expensive. Besides, it may not be effective.", translation: "Loyiha qimmat. Bundan tashqari, u samarali bo'lmasligi mumkin." },
            { sentence: "Besides being a great scientist, he was also a talented writer.", translation: "U buyuk olim bo'lishdan tashqari, iste'dodli yozuvchi ham edi." }
          ],
          synonyms: ["Moreover", "Furthermore", "Additionally", "In addition", "What is more"],
          antonyms: [],
          grammar: "Gap boshida yoki o'rtasida keladi. 'Besides + noun / V-ing' ham mumkin.",
          commonMistakes: [
            "❌ Besides, I also like reading. (noto'g'ri — 'also' ortiqcha)",
            "✅ Besides, I like reading. (to'g'ri)",
            "❌ Besides I like reading. (noto'g'ri — vergul yo'q)",
            "✅ Besides, I like reading. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'Moreover' yoki 'Furthermore' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["neutral", "formal", "writing", "speaking"]
        },
        {
          id: "LW-086",
          word: "In addition to",
          ipa: "/ɪn əˈdɪʃən tə/",
          uz: "...dan tashqari, ...ga qo'shimcha ravishda",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Prepositional phrase",
          frequency: "high",
          usage: "Oldingi fikrga qo'shimcha ma'lumot qo'shishda, ko'pincha ot yoki gerund bilan.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik matnlar",
            "Rasmiy xatlar",
            "Kundalik muloqot"
          ],
          explanation: "In addition to — 'In addition' dan farqli, undan keyin ot yoki gerund (-ing) keladi. Gap o'rtasida yoki boshida ishlatiladi.",
          examples: [
            { sentence: "In addition to English, she is learning French and German.", translation: "Ingliz tilidan tashqari, u frantsuz va nemis tillarini ham o'rganyapman." },
            { sentence: "In addition to its economic benefits, tourism creates cultural exchange.", translation: "Iqtisodiy foydalaridan tashqari, turizm madaniy almashinuvni ham yaratadi." },
            { sentence: "In addition to reducing pollution, the new policy creates jobs.", translation: "Ifloslanishni kamaytirishdan tashqari, yangi siyosat ish o'rinlarini ham yaratadi." },
            { sentence: "In addition to studying, students should also develop practical skills.", translation: "O'qishdan tashqari, talabalar amaliy ko'nikmalarni ham rivojlantirishlari kerak." },
            { sentence: "In addition to being a great scientist, he was also a talented writer.", translation: "U buyuk olim bo'lishdan tashqari, iste'dodli yozuvchi ham edi." }
          ],
          synonyms: ["Besides", "Apart from", "Along with", "As well as"],
          antonyms: [],
          grammar: "In addition to + noun / V-ing.",
          commonMistakes: [
            "❌ In addition to, I study physics. (noto'g'ri — ot kerak)",
            "✅ In addition to physics, I study biology. (to'g'ri)",
            "❌ In addition to study physics, I study biology. (noto'g'ri — 'study' emas, 'studying')",
            "✅ In addition to studying physics, I study biology. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'In addition' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["neutral", "formal", "writing", "task2"]
        },
        {
          id: "LW-087",
          word: "Coupled with",
          ipa: "/ˈkʌpəld wɪð/",
          uz: "...bilan birgalikda, ...bilan qo'shilib",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Prepositional phrase",
          frequency: "medium",
          usage: "Ikki omilning birgalikda ta'sirini ko'rsatishda, ko'pincha akademik va rasmiy matnlarda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy hisobotlar",
            "SAT Essay"
          ],
          explanation: "Coupled with — ikki omilning birgalikda ta'sirini ko'rsatadi. Ko'pincha rasmiy va akademik matnlarda ishlatiladi.",
          examples: [
            { sentence: "The economic crisis, coupled with the pandemic, created unprecedented challenges.", translation: "Iqtisodiy inqiroz, pandemiya bilan birgalikda, misli ko'rilmagan qiyinchiliklar yaratdi." },
            { sentence: "The new policy, coupled with technological innovation, transformed the industry.", translation: "Yangi siyosat, texnologik innovatsiya bilan birgalikda, sanoatni o'zgartirdi." },
            { sentence: "Rising temperatures, coupled with deforestation, pose a serious threat to biodiversity.", translation: "Haroratning ko'tarilishi, o'rmonlarning kesilishi bilan birgalikda, bioxilma-xillikka jiddiy xavf tug'diradi." },
            { sentence: "Education, coupled with experience, is essential for career success.", translation: "Ta'lim, tajriba bilan birgalikda, karyera muvaffaqiyati uchun zarur." },
            { sentence: "The government's investment in infrastructure, coupled with private sector growth, boosted the economy.", translation: "Hukumatning infratuzilmaga sarmoyasi, xususiy sektor o'sishi bilan birgalikda, iqtisodiyotni rivojlantirdi." }
          ],
          synonyms: ["Together with", "Along with", "Combined with", "In conjunction with"],
          antonyms: [],
          grammar: "Coupled with + noun / V-ing. Ko'pincha gap o'rtasida keladi.",
          commonMistakes: [
            "❌ Coupled with the pandemic, it created challenges. (noto'g'ri — kontekst)",
            "✅ The crisis, coupled with the pandemic, created challenges. (to'g'ri)",
            "❌ Coupled with, the pandemic created challenges. (noto'g'ri — ot kerak)",
            "✅ Coupled with the pandemic, the crisis created challenges. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da ikki omilning birgalikda ta'sirini ko'rsatishda ishlating. Band 7+ uchun yaxshi.",
          tags: ["formal", "academic", "writing", "task2", "band7"]
        }
      ]
    },    /* ============================================================
       14. TIME / SEQUENCE (ADVANCED) — Vaqt va ketma-ketlik
       ============================================================ */
    {
      id: "time-sequence",
      title: "Time / Sequence",
      titleUz: "Vaqt va voqealar ketma-ketligi",
      description: "Voqealar tartibini, vaqt munosabatlarini va jarayon bosqichlarini ifodalash uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "⏰",
      words: [
        {
          id: "LW-088",
          word: "Initially",
          ipa: "/ɪˈnɪʃəli/",
          uz: "Dastlab, boshida, avvaliga",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Adverb",
          frequency: "high",
          usage: "Biror jarayon yoki voqeaning boshida sodir bo'lgan narsani ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Tarixiy matnlar",
            "Rasmiy hisobotlar"
          ],
          explanation: "Initially — 'at first' ga o'xshash, lekin rasmiyroq. Ko'pincha jarayon yoki voqeaning boshini ko'rsatishda ishlatiladi.",
          examples: [
            { sentence: "Initially, the project faced many challenges, but eventually it succeeded.", translation: "Dastlab, loyiha ko'plab qiyinchiliklarga duch keldi, lekin oxir-oqibat muvaffaqiyatli bo'ldi." },
            { sentence: "Initially, the government did not support the plan.", translation: "Dastlab, hukumat rejani qo'llab-quvvatlamadi." },
            { sentence: "Initially, I found the subject difficult, but later I understood it.", translation: "Avvaliga, mavzuni qiyin deb topdim, lekin keyin tushundim." },
            { sentence: "Initially, the research focused on a small sample, but it was later expanded.", translation: "Dastlab, tadqiqot kichik namunaga qaratilgan edi, lekin keyin kengaytirildi." },
            { sentence: "Initially, the company was small, but it grew rapidly.", translation: "Dastlab, kompaniya kichik edi, lekin tez o'sdi." }
          ],
          synonyms: ["At first", "In the beginning", "Originally", "To begin with"],
          antonyms: ["Finally", "Ultimately", "Eventually"],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ Initially the project faced challenges. (noto'g'ri — vergul yo'q)",
            "✅ Initially, the project faced challenges. (to'g'ri)",
            "❌ Initially, I think the project was difficult. (noto'g'ri — 'I think' ortiqcha)",
            "✅ Initially, the project was difficult. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da jarayon yoki voqeaning boshini ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing"]
        },
        {
          id: "LW-089",
          word: "First of all",
          ipa: "/fɜːrst ɒv ɔːl/",
          uz: "Avvalo, birinchi navbatda, eng avvalo",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Linking expression",
          frequency: "very high",
          usage: "Biror ro'yxat yoki muhokamaning birinchi bandini boshlashda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Akademik matnlar",
            "Kundalik muloqot"
          ],
          explanation: "First of all — 'firstly' ga o'xshash, lekin ko'pincha birinchi va eng muhim fikrni boshlashda ishlatiladi.",
          examples: [
            { sentence: "First of all, education is essential for personal development.", translation: "Avvalo, ta'lim shaxsiy rivojlanish uchun zarur." },
            { sentence: "First of all, we need to identify the main problem.", translation: "Avvalo, asosiy muammoni aniqlashimiz kerak." },
            { sentence: "First of all, the government should invest in renewable energy.", translation: "Birinchi navbatda, hukumat qayta tiklanuvchi energiyaga sarmoya kiritishi kerak." },
            { sentence: "First of all, I would like to thank everyone for coming.", translation: "Avvalo, kelganingiz uchun barchangizga minnatdorchilik bildirmoqchiman." },
            { sentence: "First of all, students need to develop critical thinking skills.", translation: "Avvalo, talabalar tanqidiy fikrlash ko'nikmalarini rivojlantirishlari kerak." }
          ],
          synonyms: ["Firstly", "First", "To begin with", "In the first place"],
          antonyms: ["Finally", "Lastly"],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ First of all education is important. (noto'g'ri — vergul yo'q)",
            "✅ First of all, education is important. (to'g'ri)",
            "❌ First of all, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ First of all, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da ro'yxat yoki muhokamani boshlashda ishlating.",
          tags: ["neutral", "formal", "writing", "speaking"]
        },
        {
          id: "LW-090",
          word: "Afterwards",
          ipa: "/ˈæftərwərdz/",
          uz: "Shundan keyin, keyinchalik, keyin",
          level: "B1",
          levelLabel: "Neutral",
          pos: "Adverb",
          frequency: "high",
          usage: "Biror hodisadan keyin sodir bo'lgan narsani ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking",
            "Kundalik muloqot",
            "Norasmiy yozuv"
          ],
          explanation: "Afterwards — 'subsequently' ga o'xshash, lekin norasmiyroq. Ko'pincha kundalik suhbatlarda ishlatiladi.",
          examples: [
            { sentence: "We had dinner. Afterwards, we watched a movie.", translation: "Biz kechki ovqat yedik. Shundan keyin kino ko'rdik." },
            { sentence: "The scientists conducted the experiment. Afterwards, they analysed the results.", translation: "Olimlar tajriba o'tkazdilar. Shundan keyin natijalarni tahlil qildilar." },
            { sentence: "She finished her homework. Afterwards, she went to play with her friends.", translation: "U uy vazifasini tugatdi. Shundan keyin do'stlari bilan o'ynashga ketdi." },
            { sentence: "The meeting ended. Afterwards, everyone left the room.", translation: "Yig'ilish tugadi. Shundan keyin hamma xonadan chiqdi." },
            { sentence: "He graduated from university. Afterwards, he found a job in a large company.", translation: "U universitetni tamomladi. Shundan keyin katta kompaniyada ish topdi." }
          ],
          synonyms: ["Subsequently", "Later", "After that", "Following that", "Thereafter"],
          antonyms: ["Before", "Previously", "Earlier"],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ Afterwards we watched a movie. (noto'g'ri — vergul yo'q)",
            "✅ Afterwards, we watched a movie. (to'g'ri)",
            "❌ Afterwards, then we watched a movie. (noto'g'ri — 'then' ortiqcha)",
            "✅ Afterwards, we watched a movie. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'Subsequently' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["neutral", "writing", "speaking"]
        },
        {
          id: "LW-091",
          word: "Eventually",
          ipa: "/ɪˈventʃuəli/",
          uz: "Oxir-oqibat, vaqt o'tib, nihoyat",
          level: "B2",
          levelLabel: "Neutral / Academic",
          pos: "Adverb",
          frequency: "high",
          usage: "Vaqt o'tib sodir bo'lgan natija yoki hodisani ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Tarixiy matnlar",
            "Kundalik muloqot"
          ],
          explanation: "Eventually — 'finally' va 'ultimately' bilan o'xshash, lekin 'vaqt o'tib' ma'nosini beradi. Ko'pincha uzoq jarayondan keyin sodir bo'lgan natijani ko'rsatishda ishlatiladi.",
          examples: [
            { sentence: "He practised every day and eventually became a skilled programmer.", translation: "U har kuni mashq qildi va oxir-oqibat mohir dasturchiga aylandi." },
            { sentence: "The project faced many challenges, but it eventually succeeded.", translation: "Loyiha ko'plab qiyinchiliklarga duch keldi, lekin oxir-oqibat muvaffaqiyatli bo'ldi." },
            { sentence: "She eventually found the book she was looking for.", translation: "U oxir-oqibat izlagan kitobini topdi." },
            { sentence: "The company eventually expanded to international markets.", translation: "Kompaniya oxir-oqibat xalqaro bozorlarga chiqdi." },
            { sentence: "Eventually, the government introduced new policies to address the problem.", translation: "Oxir-oqibat, hukumat muammoni hal qilish uchun yangi siyosatlarni joriy qildi." }
          ],
          synonyms: ["Finally", "Ultimately", "In the end", "At last", "Over time"],
          antonyms: ["Initially", "At first"],
          grammar: "Gap boshida yoki o'rtasida keladi.",
          commonMistakes: [
            "❌ Eventually, I think the project will succeed. (noto'g'ri — 'I think' ortiqcha)",
            "✅ Eventually, the project succeeded. (to'g'ri)",
            "❌ Eventually the project succeeded. (noto'g'ri — vergul yo'q)",
            "✅ Eventually, the project succeeded. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'Finally' yoki 'Ultimately' bilan almashtirib turing — xilma-xillik uchun. Lekin 'eventually' vaqt o'tib sodir bo'lgan natijani ko'rsatadi.",
          tags: ["neutral", "academic", "writing"]
        },
        {
          id: "LW-092",
          word: "In the meantime",
          ipa: "/ɪn ðə ˈmiːntaɪm/",
          uz: "Shu vaqt ichida, bu orada, ayni paytda",
          level: "B2",
          levelLabel: "Neutral / Formal",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Biror hodisa sodir bo'layotgan vaqtda boshqa hodisa ham parallel ravishda sodir bo'layotganini ko'rsatishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy xatlar",
            "Kundalik muloqot"
          ],
          explanation: "In the meantime — 'meanwhile' ga o'xshash, lekin ko'pincha 'shu vaqt ichida' ma'nosini beradi.",
          examples: [
            { sentence: "The government is building new schools. In the meantime, teachers are receiving additional training.", translation: "Hukumat yangi maktablar qurmoqda. Shu vaqt ichida o'qituvchilar qo'shimcha ta'lim olmoqda." },
            { sentence: "The scientists are conducting research. In the meantime, the public is waiting for results.", translation: "Olimlar tadqiqot o'tkazmoqda. Shu vaqt ichida jamoatchilik natijalarni kutmoqda." },
            { sentence: "The company is developing new products. In the meantime, it continues to sell its existing products.", translation: "Kompaniya yangi mahsulotlarni ishlab chiqmoqda. Shu vaqt ichida u mavjud mahsulotlarini sotishda davom etmoqda." },
            { sentence: "You can start preparing for the exam. In the meantime, I will gather more information.", translation: "Imtihonga tayyorlanishni boshlashingiz mumkin. Shu vaqt ichida men ko'proq ma'lumot to'playman." },
            { sentence: "The city is improving its public transport system. In the meantime, residents are encouraged to use bicycles.", translation: "Shahar jamoat transporti tizimini yaxshilamoqda. Shu vaqt ichida aholi velosipedlardan foydalanishga rag'batlantirilmoqda." }
          ],
          synonyms: ["Meanwhile", "At the same time", "Simultaneously", "During this time"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ In the meantime we are waiting. (noto'g'ri — vergul yo'q)",
            "✅ In the meantime, we are waiting. (to'g'ri)",
            "❌ In the meantime, meanwhile, we are waiting. (noto'g'ri — ikki marta)",
            "✅ In the meantime, we are waiting. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da 'Meanwhile' bilan almashtirib turing — xilma-xillik uchun.",
          tags: ["neutral", "formal", "writing"]
        }
      ]
    },
        /* ============================================================
       15. REFERENCE / RELATION — Bog'lanish va munosabat
       ============================================================ */
    {
      id: "reference-relation",
      title: "Reference / Relation",
      titleUz: "Bog'lanish va munosabatni ifodalash",
      description: "Oldingi fikrga bog'lanish, munosabat bildirish yoki muayyan jihatni ko'rsatish uchun ishlatiladigan bog'lovchi so'zlar.",
      icon: "🔗",
      words: [
        {
          id: "LW-093",
          word: "In this regard",
          ipa: "/ɪn ðɪs rɪˈɡɑːrd/",
          uz: "Shu munosabat bilan, bu borada",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Linking expression",
          frequency: "medium",
          usage: "Oldingi fikrga bog'lab, shu mavzu bo'yicha qo'shimcha ma'lumot berishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy xatlar",
            "SAT Essay"
          ],
          explanation: "In this regard — oldingi fikrga bog'lanadi va shu mavzu bo'yicha qo'shimcha ma'lumot beradi. Ko'pincha rasmiy va akademik matnlarda ishlatiladi.",
          examples: [
            { sentence: "Education is essential for development. In this regard, governments should invest more in schools.", translation: "Ta'lim rivojlanish uchun zarur. Shu munosabat bilan, hukumatlar maktablarga ko'proq sarmoya kiritishlari kerak." },
            { sentence: "Technology has changed our lives. In this regard, the internet has played a crucial role.", translation: "Texnologiya hayotimizni o'zgartirdi. Shu munosabat bilan, internet hal qiluvchi rol o'ynadi." },
            { sentence: "Environmental protection is a global issue. In this regard, international cooperation is essential.", translation: "Atrof-muhitni himoya qilish global muammodir. Shu munosabat bilan, xalqaro hamkorlik zarur." },
            { sentence: "The government has introduced new policies. In this regard, education and healthcare are top priorities.", translation: "Hukumat yangi siyosatlarni joriy qildi. Shu munosabat bilan, ta'lim va sog'liqni saqlash ustuvor vazifalardir." },
            { sentence: "The study found significant results. In this regard, further research is needed.", translation: "Tadqiqot muhim natijalarni aniqladi. Shu munosabat bilan, qo'shimcha tadqiqotlar zarur." }
          ],
          synonyms: ["In this respect", "In this context", "On this matter", "Regarding this"],
          antonyms: [],
          grammar: "Gap boshida keladi va undan keyin vergul qo'yiladi.",
          commonMistakes: [
            "❌ In this regard education is important. (noto'g'ri — vergul yo'q)",
            "✅ In this regard, education is important. (to'g'ri)",
            "❌ In this regard, I think education is important. (noto'g'ri — 'I think' ortiqcha)",
            "✅ In this regard, education is important. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da oldingi fikrga bog'lanishda ishlating. Band 7+ uchun yaxshi.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-094",
          word: "In terms of",
          ipa: "/ɪn tɜːrmz ɒv/",
          uz: "...jihatidan, ...nuqtai nazaridan, ...bo'yicha",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Prepositional phrase",
          frequency: "very high",
          usage: "Biror narsani muayyan jihatdan ko'rib chiqishda.",
          whereUsed: [
            "IELTS Writing Task 1 — grafik tahlili",
            "IELTS Writing Task 2 — jihatni ko'rsatishda",
            "Akademik maqolalar",
            "Rasmiy hisobotlar"
          ],
          explanation: "In terms of — biror narsani muayyan jihatdan ko'rib chiqishda ishlatiladi. IELTS Writing Task 1 da grafikni tahlil qilishda juda foydali.",
          examples: [
            { sentence: "In terms of economic development, the country has made significant progress.", translation: "Iqtisodiy rivojlanish jihatidan, mamlakat sezilarli yutuqlarga erishdi." },
            { sentence: "In terms of population, China is the largest country in the world.", translation: "Aholi jihatidan, Xitoy dunyodagi eng katta mamlakatdir." },
            { sentence: "In terms of education, both countries have similar systems.", translation: "Ta'lim jihatidan, ikkala mamlakat ham o'xshash tizimlarga ega." },
            { sentence: "In terms of environmental protection, the government has introduced new policies.", translation: "Atrof-muhitni himoya qilish jihatidan, hukumat yangi siyosatlarni joriy qildi." },
            { sentence: "In terms of cost, the first option is more affordable.", translation: "Narx jihatidan, birinchi variant hamyonboproq." }
          ],
          synonyms: ["Regarding", "With regard to", "As for", "Concerning"],
          antonyms: [],
          grammar: "In terms of + noun / V-ing.",
          commonMistakes: [
            "❌ In terms of, the country has made progress. (noto'g'ri — ot kerak)",
            "✅ In terms of economic development, the country has made progress. (to'g'ri)",
            "❌ In terms of develop, the country has made progress. (noto'g'ri — 'development' kerak)",
            "✅ In terms of development, the country has made progress. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 1 da grafikni tahlil qilishda 'In terms of' juda foydali. Task 2 da ham jihatni ko'rsatishda ishlating.",
          tags: ["formal", "academic", "writing", "task1", "task2"]
        },
        {
          id: "LW-095",
          word: "With regard to",
          ipa: "/wɪð rɪˈɡɑːrd tə/",
          uz: "...ga kelsak, ...bo'yicha, ...munosabati bilan",
          level: "B2",
          levelLabel: "Formal / Academic",
          pos: "Prepositional phrase",
          frequency: "medium",
          usage: "Biror mavzu yoki masalaga o'tishda, ko'pincha rasmiy va akademik matnlarda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "Akademik maqolalar",
            "Rasmiy xatlar",
            "SAT Essay"
          ],
          explanation: "With regard to — biror mavzuga o'tishda ishlatiladi. 'Regarding' yoki 'As for' bilan o'xshash, lekin rasmiyroq.",
          examples: [
            { sentence: "With regard to education, the government has introduced new policies.", translation: "Ta'limga kelsak, hukumat yangi siyosatlarni joriy qildi." },
            { sentence: "With regard to environmental protection, international cooperation is essential.", translation: "Atrof-muhitni himoya qilishga kelsak, xalqaro hamkorlik zarur." },
            { sentence: "With regard to the economy, the country has experienced steady growth.", translation: "Iqtisodiyotga kelsak, mamlakat barqaror o'sishni boshdan kechirdi." },
            { sentence: "With regard to your question, I would like to provide more details.", translation: "Savolingizga kelsak, men ko'proq tafsilotlarni taqdim etmoqchiman." },
            { sentence: "With regard to the new policy, there are both advantages and disadvantages.", translation: "Yangi siyosatga kelsak, ham afzalliklar, ham kamchiliklar bor." }
          ],
          synonyms: ["Regarding", "In terms of", "As for", "Concerning", "On the subject of"],
          antonyms: [],
          grammar: "With regard to + noun / V-ing.",
          commonMistakes: [
            "❌ With regard to, the government has introduced policies. (noto'g'ri — ot kerak)",
            "✅ With regard to education, the government has introduced policies. (to'g'ri)",
            "❌ With regards to education, the government has introduced policies. (noto'g'ri — 'regards' emas, 'regard')",
            "✅ With regard to education, the government has introduced policies. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da mavzuga o'tishda ishlating. 'With regard to' va 'With regards to' ni aralashtirmang — faqat 'with regard to' to'g'ri.",
          tags: ["formal", "academic", "writing", "task2"]
        },
        {
          id: "LW-096",
          word: "As for",
          ipa: "/æz fɔːr/",
          uz: "...ga kelsak, ...bo'yicha, ...ga kelganda",
          level: "B1",
          levelLabel: "Neutral / Formal",
          pos: "Prepositional phrase",
          frequency: "high",
          usage: "Biror mavzuga o'tishda yoki boshqa mavzuga e'tiborni qaratishda.",
          whereUsed: [
            "IELTS Writing Task 2",
            "IELTS Speaking Part 3",
            "Kundalik muloqot",
            "Rasmiy xatlar"
          ],
          explanation: "As for — biror mavzuga o'tishda ishlatiladi. 'With regard to' ga o'xshash, lekin norasmiyroq.",
          examples: [
            { sentence: "As for education, the government has introduced new policies.", translation: "Ta'limga kelsak, hukumat yangi siyosatlarni joriy qildi." },
            { sentence: "As for the environment, international cooperation is essential.", translation: "Atrof-muhitga kelsak, xalqaro hamkorlik zarur." },
            { sentence: "As for me, I prefer studying in the morning.", translation: "Menga kelsak, men ertalab o'qishni afzal ko'raman." },
            { sentence: "As for the economy, the country has experienced steady growth.", translation: "Iqtisodiyotga kelsak, mamlakat barqaror o'sishni boshdan kechirdi." },
            { sentence: "As for your question, I would like to provide more details.", translation: "Savolingizga kelsak, men ko'proq tafsilotlarni taqdim etmoqchiman." }
          ],
          synonyms: ["Regarding", "In terms of", "With regard to", "Concerning"],
          antonyms: [],
          grammar: "As for + noun / pronoun.",
          commonMistakes: [
            "❌ As for, the government has introduced policies. (noto'g'ri — ot kerak)",
            "✅ As for education, the government has introduced policies. (to'g'ri)",
            "❌ As for me, I think I prefer morning. (noto'g'ri — 'I think' ortiqcha)",
            "✅ As for me, I prefer morning. (to'g'ri)"
          ],
          ieltsTip: "IELTS Writing Task 2 da mavzuga o'tishda ishlating. Speaking'da ham tabiiy ishlatish mumkin.",
          tags: ["neutral", "formal", "writing", "speaking"]
        }
      ]
    }
  ]
};

window.linkingData = linkingData;