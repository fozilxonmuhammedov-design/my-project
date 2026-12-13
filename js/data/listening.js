/* ============================================================
   LISTENING DATA — CEFR Part 1 (Audio 1-10)
   Har bir gap: inglizcha + o'zbekcha
   Har bir audio: so'zlar ro'yxati (yodlash uchun)
   ============================================================ */

const listeningData = {
  CEFR: {
    "Part 1": [
      {
        id: "CEFR-P1-A1",
        title: "Part 1 — Audio 1",
        level: "A1",
        description: "Simple questions and answers. Each sentence is said twice.",
        descriptionUz: "Oddiy savol-javoblar. Har bir gap ikki marta aytiladi.",
        audioUrl: "audios/cefr/part1/audio1.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "How are you?", uz: "Qalaysiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "Did you do your homework?", uz: "Uy vazifangizni bajardingizmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "How can I go to the train station?", uz: "Poyezd bekatiga qanday borsam bo'ladi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Would you like a cup of tea?", uz: "Bir piyola choy ichasizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "What is the time now?", uz: "Hozir soat necha?", repeat: 2 },
          { speaker: "Speaker 6", text: "Shall I retell the text?", uz: "Matnni qayta aytib beraymi?", repeat: 2 },
          { speaker: "Speaker 7", text: "What did you think of the film?", uz: "Film haqida nima deb o'ylaysiz?", repeat: 2 },
          { speaker: "Speaker 8", text: "We went to Berlin last weekend.", uz: "O'tgan hafta oxirida Berlinga bordik.", repeat: 2 }
        ],
        words: [
          { en: "how", uz: "qanday" },
          { en: "are", uz: "bo'lmoq (siz)" },
          { en: "you", uz: "siz" },
          { en: "did", uz: "bajarmoq (o'tgan zamon)" },
          { en: "do", uz: "bajarmoq" },
          { en: "your", uz: "sizning" },
          { en: "homework", uz: "uy vazifasi" },
          { en: "can", uz: "imkoniyat" },
          { en: "go", uz: "bormoq" },
          { en: "train", uz: "poyezd" },
          { en: "station", uz: "bekat" },
          { en: "would", uz: "xohlamoq (shart mayli)" },
          { en: "like", uz: "yaxshi ko'rmoq" },
          { en: "cup", uz: "piyola" },
          { en: "tea", uz: "choy" },
          { en: "what", uz: "nima" },
          { en: "time", uz: "vaqt" },
          { en: "now", uz: "hozir" },
          { en: "shall", uz: "-aymi?" },
          { en: "retell", uz: "qayta aytib bermoq" },
          { en: "text", uz: "matn" },
          { en: "think", uz: "o'ylamoq" },
          { en: "film", uz: "film" },
          { en: "went", uz: "bordik (o'tgan zamon)" },
          { en: "last", uz: "o'tgan" },
          { en: "weekend", uz: "hafta oxiri" }
        ],
        questions: [
          { id: "p1a1q1", question: "", options: [
            { text: "I'm 15 years old.", correct: false },
            { text: "Today is Friday.", correct: false },
            { text: "I'm fine, thank you.", correct: true },
            { text: "In Tashkent.", correct: false }
          ]},
          { id: "p1a1q2", question: "", options: [
            { text: "Yes, I did.", correct: true },
            { text: "At 5 o'clock.", correct: false },
            { text: "By train.", correct: false },
            { text: "My name is Ali.", correct: false }
          ]},
          { id: "p1a1q3", question: "", options: [
            { text: "It's sunny today.", correct: false },
            { text: "You can go by bus.", correct: true },
            { text: "Two brothers.", correct: false },
            { text: "In December.", correct: false }
          ]},
          { id: "p1a1q4", question: "", options: [
            { text: "Monday.", correct: false },
            { text: "Because I'm tired.", correct: false },
            { text: "Yes, please.", correct: true },
            { text: "120 som.", correct: false }
          ]},
          { id: "p1a1q5", question: "", options: [
            { text: "It's ten o'clock.", correct: true },
            { text: "Blue.", correct: false },
            { text: "On the table.", correct: false },
            { text: "Tomorrow.", correct: false }
          ]},
          { id: "p1a1q6", question: "", options: [
            { text: "No, it's raining.", correct: false },
            { text: "Yes, please.", correct: true },
            { text: "Fifteen kilos.", correct: false },
            { text: "At school.", correct: false }
          ]},
          { id: "p1a1q7", question: "", options: [
            { text: "It was great!", correct: true },
            { text: "April 3rd.", correct: false },
            { text: "Three apples.", correct: false },
            { text: "Turn left.", correct: false }
          ]},
          { id: "p1a1q8", question: "", options: [
            { text: "I'm ten years old.", correct: false },
            { text: "That sounds nice!", correct: true },
            { text: "Half past seven.", correct: false },
            { text: "A cup of coffee.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A2",
        title: "Part 1 — Audio 2",
        level: "A2",
        description: "Exercise two. Sentences in different situations. Each sentence is said twice.",
        descriptionUz: "Ikkinchi mashq. Turli vaziyatlardagi gaplar. Har bir gap ikki marta aytiladi.",
        audioUrl: "audios/cefr/part1/audio2.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "He's copying someone's homework cheating.", uz: "U birovning uy vazifasini ko'chirmoqda — bu aldash.", repeat: 2 },
          { speaker: "Speaker 2", text: "Why, Ann, are you reading without light? Turn on the lamp, please.", uz: "Nega, Enn, yorug'liksiz o'qiyapsan? Iltimos, chiroqni yoq.", repeat: 2 },
          { speaker: "Speaker 3", text: "Look, Gill, the rain has stopped.", uz: "Qara, Gill, yomg'ir to'xtadi.", repeat: 2 },
          { speaker: "Speaker 4", text: "I was told an interesting story yesterday.", uz: "Kecha menga qiziqarli hikoya aytib berishdi.", repeat: 2 },
          { speaker: "Speaker 5", text: "How many times have you been in South Africa?", uz: "Janubiy Afrikada necha marta bo'lgansiz?", repeat: 2 },
          { speaker: "Speaker 6", text: "Will you cook sumalak this year?", uz: "Bu yil sumalak pishirasizmi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Mary is out now.", uz: "Meri hozir tashqarida (uyda emas).", repeat: 2 },
          { speaker: "Speaker 8", text: "I think Nick will let us go to the park.", uz: "Menimcha, Nik bizni parkga qo'yib yuboradi.", repeat: 2 }
        ],
        words: [
          { en: "he", uz: "u (erkak)" },
          { en: "copying", uz: "ko'chirmoq" },
          { en: "someone", uz: "birov" },
          { en: "homework", uz: "uy vazifasi" },
          { en: "cheating", uz: "aldash" },
          { en: "why", uz: "nega" },
          { en: "reading", uz: "o'qimoq" },
          { en: "without", uz: "-siz" },
          { en: "light", uz: "yorug'lik" },
          { en: "turn on", uz: "yoqmoq" },
          { en: "lamp", uz: "chiroq" },
          { en: "look", uz: "qaramoq" },
          { en: "rain", uz: "yomg'ir" },
          { en: "stopped", uz: "to'xtadi" },
          { en: "told", uz: "aytib berdi" },
          { en: "interesting", uz: "qiziqarli" },
          { en: "story", uz: "hikoya" },
          { en: "yesterday", uz: "kecha" },
          { en: "many", uz: "ko'p" },
          { en: "times", uz: "marta" },
          { en: "been", uz: "bo'lgan" },
          { en: "South Africa", uz: "Janubiy Afrika" },
          { en: "will", uz: "-adi (kelasi zamon)" },
          { en: "cook", uz: "pishirmoq" },
          { en: "sumalak", uz: "sumalak" },
          { en: "year", uz: "yil" },
          { en: "out", uz: "tashqarida" },
          { en: "think", uz: "o'ylamoq" },
          { en: "let", uz: "ruxsat bermoq" },
          { en: "us", uz: "bizni" },
          { en: "park", uz: "park" }
        ],
        questions: [
          { id: "p1a2q1", question: "", options: [
            { text: "He is doing his homework himself.", correct: false },
            { text: "He is copying someone's homework — that is cheating.", correct: true },
            { text: "He has finished his homework.", correct: false },
            { text: "He has lost his homework.", correct: false }
          ]},
          { id: "p1a2q2", question: "", options: [
            { text: "She is turning off the light.", correct: false },
            { text: "She is reading without light.", correct: true },
            { text: "She is sleeping.", correct: false },
            { text: "She is cooking food.", correct: false }
          ]},
          { id: "p1a2q3", question: "", options: [
            { text: "It is raining.", correct: false },
            { text: "The rain has stopped.", correct: true },
            { text: "It is snowing.", correct: false },
            { text: "The wind is blowing.", correct: false }
          ]},
          { id: "p1a2q4", question: "", options: [
            { text: "Present Simple", correct: false },
            { text: "Past Simple (passive)", correct: true },
            { text: "Future Simple", correct: false },
            { text: "Present Perfect", correct: false }
          ]},
          { id: "p1a2q5", question: "", options: [
            { text: "When you went to South Africa", correct: false },
            { text: "How many times you have been to South Africa", correct: true },
            { text: "How long you stayed in South Africa", correct: false },
            { text: "Who you went to South Africa with", correct: false }
          ]},
          { id: "p1a2q6", question: "", options: [
            { text: "Did you cook sumalak last year?", correct: false },
            { text: "Will you cook sumalak this year?", correct: true },
            { text: "Is sumalak delicious?", correct: false },
            { text: "Who cooks sumalak?", correct: false }
          ]},
          { id: "p1a2q7", question: "", options: [
            { text: "At home", correct: false },
            { text: "Outside (not at home)", correct: true },
            { text: "At work", correct: false },
            { text: "At school", correct: false }
          ]},
          { id: "p1a2q8", question: "", options: [
            { text: "Nick will not let us go to the park.", correct: false },
            { text: "I think Nick will let us go to the park.", correct: true },
            { text: "Nick will go to the park himself.", correct: false },
            { text: "We will not go to the park.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A3",
        title: "Part 1 — Audio 3",
        level: "A2",
        description: "Exercise three. Sentences in different situations.",
        descriptionUz: "Uchinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio3.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "May I watch what you are doing?", uz: "Nima qilayotganingizni ko'rsam maylimi?", repeat: 2 },
          { speaker: "Speaker 2", text: "Oh, I must water the plants.", uz: "Oh, men o'simliklarni sug'orishim kerak.", repeat: 2 },
          { speaker: "Speaker 3", text: "I'm sorry for keeping you waiting for such a long time.", uz: "Sizni shuncha vaqt kutdirganim uchun uzr so'rayman.", repeat: 2 },
          { speaker: "Speaker 4", text: "Where is the smoking room?", uz: "Chekish xonasi qayerda?", repeat: 2 },
          { speaker: "Speaker 5", text: "Have you got any books by Furqat?", uz: "Sizda Furqatning kitoblari bormi?", repeat: 2 },
          { speaker: "Speaker 6", text: "Bread is not taken with fork, is it?", uz: "Non sanchqi bilan olinmaydi, to'g'rimi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Who had an exam last week?", uz: "O'tgan hafta kim imtihon topshirdi?", repeat: 2 },
          { speaker: "Speaker 8", text: "Where did you stay when you went to the Fergana?", uz: "Farg'onaga borganingizda qayerda qoldingiz?", repeat: 2 }
        ],
        words: [
          { en: "may", uz: "mumkin" },
          { en: "watch", uz: "kuzatmoq" },
          { en: "doing", uz: "qilmoq" },
          { en: "must", uz: "kerak" },
          { en: "water", uz: "sug'ormoq" },
          { en: "plants", uz: "o'simliklar" },
          { en: "sorry", uz: "uzr" },
          { en: "keeping", uz: "kutdirmoq" },
          { en: "waiting", uz: "kutmoq" },
          { en: "long time", uz: "uzoq vaqt" },
          { en: "where", uz: "qayerda" },
          { en: "smoking room", uz: "chekish xonasi" },
          { en: "have got", uz: "ega bo'lmoq" },
          { en: "any", uz: "biror" },
          { en: "books", uz: "kitoblar" },
          { en: "bread", uz: "non" },
          { en: "taken", uz: "olinmoq" },
          { en: "fork", uz: "sanchqi" },
          { en: "who", uz: "kim" },
          { en: "had", uz: "bor edi" },
          { en: "exam", uz: "imtihon" },
          { en: "last week", uz: "o'tgan hafta" },
          { en: "stay", uz: "qolmoq" },
          { en: "went", uz: "bordi" },
          { en: "Fergana", uz: "Farg'ona" }
        ],
        questions: [
          { id: "p1a3q1", question: "", options: [
            { text: "Yes, you may watch.", correct: true },
            { text: "No, I am sleeping.", correct: false },
            { text: "I am cooking dinner.", correct: false },
            { text: "The book is on the table.", correct: false }
          ]},
          { id: "p1a3q2", question: "", options: [
            { text: "I must water the plants.", correct: true },
            { text: "I must clean the room.", correct: false },
            { text: "I must cook dinner.", correct: false },
            { text: "I must go to school.", correct: false }
          ]},
          { id: "p1a3q3", question: "", options: [
            { text: "It's OK, don't worry.", correct: true },
            { text: "You are late again.", correct: false },
            { text: "I don't know you.", correct: false },
            { text: "Please close the door.", correct: false }
          ]},
          { id: "p1a3q4", question: "", options: [
            { text: "It's on the second floor.", correct: true },
            { text: "It's in the garden.", correct: false },
            { text: "It's near the school.", correct: false },
            { text: "It's under the table.", correct: false }
          ]},
          { id: "p1a3q5", question: "", options: [
            { text: "Yes, we have some.", correct: true },
            { text: "No, we don't sell bread.", correct: false },
            { text: "The books are expensive.", correct: false },
            { text: "I don't like reading.", correct: false }
          ]},
          { id: "p1a3q6", question: "", options: [
            { text: "No, it isn't. We eat it with our hands.", correct: true },
            { text: "Yes, it is.", correct: false },
            { text: "I don't eat bread.", correct: false },
            { text: "The fork is on the table.", correct: false }
          ]},
          { id: "p1a3q7", question: "", options: [
            { text: "My brother had an exam last week.", correct: true },
            { text: "I am going to school.", correct: false },
            { text: "The exam was difficult.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a3q8", question: "", options: [
            { text: "We stayed in a hotel.", correct: true },
            { text: "We went by train.", correct: false },
            { text: "We stayed for a week.", correct: false },
            { text: "We went with friends.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A4",
        title: "Part 1 — Audio 4",
        level: "A2",
        description: "Exercise four. Sentences in different situations.",
        descriptionUz: "To'rtinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio4.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Who fell ill?", uz: "Kim kasal bo'ldi?", repeat: 2 },
          { speaker: "Speaker 2", text: "My parents want to speak to you.", uz: "Ota-onam siz bilan gaplashmoqchi.", repeat: 2 },
          { speaker: "Speaker 3", text: "Excuse me, sir.", uz: "Kechirasiz, janob.", repeat: 2 },
          { speaker: "Speaker 4", text: "Could you pass me the salt, please?", uz: "Iltimos, tuzni uzata olasizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Coffee, sir.", uz: "Qahva, janob.", repeat: 2 },
          { speaker: "Speaker 6", text: "How long has she been with you?", uz: "U siz bilan qancha vaqtdan beri?", repeat: 2 },
          { speaker: "Speaker 7", text: "You go in for sports, don't you?", uz: "Siz sport bilan shug'ullanasiz, to'g'rimi?", repeat: 2 },
          { speaker: "Speaker 8", text: "Can I borrow your map of Khiva?", uz: "Xiva xaritangizni qarzga olsam maylimi?", repeat: 2 }
        ],
        words: [
          { en: "who", uz: "kim" },
          { en: "fell ill", uz: "kasal bo'ldi" },
          { en: "parents", uz: "ota-ona" },
          { en: "want", uz: "xohlamoq" },
          { en: "speak", uz: "gapirmoq" },
          { en: "excuse me", uz: "kechirasiz" },
          { en: "sir", uz: "janob" },
          { en: "could", uz: "mumkin (iltimos)" },
          { en: "pass", uz: "uzatmoq" },
          { en: "salt", uz: "tuz" },
          { en: "coffee", uz: "qahva" },
          { en: "how long", uz: "qancha vaqt" },
          { en: "been", uz: "bo'lgan" },
          { en: "with", uz: "bilan" },
          { en: "go in for", uz: "shug'ullanmoq" },
          { en: "sports", uz: "sport" },
          { en: "borrow", uz: "qarzga olmoq" },
          { en: "map", uz: "xarita" },
          { en: "Khiva", uz: "Xiva" }
        ],
        questions: [
          { id: "p1a4q1", question: "", options: [
            { text: "My brother fell ill.", correct: true },
            { text: "I am going to school.", correct: false },
            { text: "The weather is nice.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a4q2", question: "", options: [
            { text: "OK, I will come.", correct: true },
            { text: "I am busy now.", correct: false },
            { text: "They are at home.", correct: false },
            { text: "I don't know them.", correct: false }
          ]},
          { id: "p1a4q3", question: "", options: [
            { text: "Yes, how can I help you?", correct: true },
            { text: "No, thank you.", correct: false },
            { text: "I am fine.", correct: false },
            { text: "Goodbye.", correct: false }
          ]},
          { id: "p1a4q4", question: "", options: [
            { text: "Here you are.", correct: true },
            { text: "I don't like salt.", correct: false },
            { text: "The salt is expensive.", correct: false },
            { text: "No, I can't.", correct: false }
          ]},
          { id: "p1a4q5", question: "", options: [
            { text: "Here is your coffee, sir.", correct: true },
            { text: "I don't drink coffee.", correct: false },
            { text: "The coffee is cold.", correct: false },
            { text: "Coffee is bad for health.", correct: false }
          ]},
          { id: "p1a4q6", question: "", options: [
            { text: "She has been with us for two years.", correct: true },
            { text: "She is at home.", correct: false },
            { text: "She is my sister.", correct: false },
            { text: "She is a teacher.", correct: false }
          ]},
          { id: "p1a4q7", question: "", options: [
            { text: "Yes, I do. I love football.", correct: true },
            { text: "No, I don't like sports.", correct: false },
            { text: "I am a student.", correct: false },
            { text: "I am from Tashkent.", correct: false }
          ]},
          { id: "p1a4q8", question: "", options: [
            { text: "Sure, here it is.", correct: true },
            { text: "No, it's mine.", correct: false },
            { text: "Khiva is far away.", correct: false },
            { text: "I don't have a map.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A5",
        title: "Part 1 — Audio 5",
        level: "A2",
        description: "Exercise five. Sentences in different situations.",
        descriptionUz: "Beshinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio5.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Do you think we'll have good weather?", uz: "Sizningcha, ob-havo yaxshi bo'ladimi?", repeat: 2 },
          { speaker: "Speaker 2", text: "Who is a sailor?", uz: "Kim dengizchi?", repeat: 2 },
          { speaker: "Speaker 3", text: "It's time for lunch.", uz: "Tushlik vaqti bo'ldi.", repeat: 2 },
          { speaker: "Speaker 4", text: "Would you like a drink?", uz: "Ichimlik xohlaysizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "How much was your new shirt?", uz: "Yangi ko'ylagingiz qancha edi?", repeat: 2 },
          { speaker: "Speaker 6", text: "I'm very sorry.", uz: "Men juda uzr so'rayman.", repeat: 2 },
          { speaker: "Speaker 7", text: "Do you speak English?", uz: "Siz ingliz tilida gapirasizmi?", repeat: 2 },
          { speaker: "Speaker 8", text: "John's broken this plate.", uz: "Jon bu tarelkani sindirdi.", repeat: 2 }
        ],
        words: [
          { en: "think", uz: "o'ylamoq" },
          { en: "good", uz: "yaxshi" },
          { en: "weather", uz: "ob-havo" },
          { en: "sailor", uz: "dengizchi" },
          { en: "time", uz: "vaqt" },
          { en: "lunch", uz: "tushlik" },
          { en: "drink", uz: "ichimlik" },
          { en: "how much", uz: "qancha" },
          { en: "new", uz: "yangi" },
          { en: "shirt", uz: "ko'ylak" },
          { en: "very", uz: "juda" },
          { en: "sorry", uz: "uzr" },
          { en: "speak", uz: "gapirmoq" },
          { en: "English", uz: "ingliz tili" },
          { en: "broken", uz: "sindirilgan" },
          { en: "plate", uz: "tarelka" }
        ],
        questions: [
          { id: "p1a5q1", question: "", options: [
            { text: "Yes, I think so. It looks sunny.", correct: true },
            { text: "No, I am busy.", correct: false },
            { text: "I am going home.", correct: false },
            { text: "The weather is cold.", correct: false }
          ]},
          { id: "p1a5q2", question: "", options: [
            { text: "My uncle is a sailor.", correct: true },
            { text: "I am a teacher.", correct: false },
            { text: "She is a doctor.", correct: false },
            { text: "He is a student.", correct: false }
          ]},
          { id: "p1a5q3", question: "", options: [
            { text: "Yes, let's eat. I'm hungry.", correct: true },
            { text: "I don't like food.", correct: false },
            { text: "It's time to sleep.", correct: false },
            { text: "I am not hungry.", correct: false }
          ]},
          { id: "p1a5q4", question: "", options: [
            { text: "Yes, please. I'd like some juice.", correct: true },
            { text: "No, I am sleeping.", correct: false },
            { text: "The drink is cold.", correct: false },
            { text: "I don't know you.", correct: false }
          ]},
          { id: "p1a5q5", question: "", options: [
            { text: "It was twenty dollars.", correct: true },
            { text: "It is blue.", correct: false },
            { text: "It is very big.", correct: false },
            { text: "I like this shirt.", correct: false }
          ]},
          { id: "p1a5q6", question: "", options: [
            { text: "It's OK. Don't worry.", correct: true },
            { text: "You are late.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "Please close the door.", correct: false }
          ]},
          { id: "p1a5q7", question: "", options: [
            { text: "Yes, I do. A little.", correct: true },
            { text: "No, I am from Tashkent.", correct: false },
            { text: "I am a student.", correct: false },
            { text: "The book is on the table.", correct: false }
          ]},
          { id: "p1a5q8", question: "", options: [
            { text: "It's OK. We can buy a new one.", correct: true },
            { text: "John is at school.", correct: false },
            { text: "The plate is blue.", correct: false },
            { text: "I don't know John.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A6",
        title: "Part 1 — Audio 6",
        level: "A2",
        description: "Exercise six. Sentences in different situations.",
        descriptionUz: "Oltinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio6.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Is this your watch?", uz: "Bu sizning soatingizmi?", repeat: 2 },
          { speaker: "Speaker 2", text: "Can I have a sandwich?", uz: "Sendvich olsam maylimi?", repeat: 2 },
          { speaker: "Speaker 3", text: "How many people were in the cafe?", uz: "Kafeda nechta odam bor edi?", repeat: 2 },
          { speaker: "Speaker 4", text: "We're from London.", uz: "Biz Londondanmiz.", repeat: 2 },
          { speaker: "Speaker 5", text: "Who's that man with the green sweater?", uz: "Yashil sviterli o'sha erkak kim?", repeat: 2 },
          { speaker: "Speaker 6", text: "Where's Amanda gone?", uz: "Amanda qayerga ketdi?", repeat: 2 },
          { speaker: "Speaker 7", text: "I hate shopping.", uz: "Men xarid qilishni yomon ko'raman.", repeat: 2 },
          { speaker: "Speaker 8", text: "How long did the journey take?", uz: "Sayohat qancha vaqt oldi?", repeat: 2 }
        ],
        words: [
          { en: "this", uz: "bu" },
          { en: "your", uz: "sizning" },
          { en: "watch", uz: "qo'l soati" },
          { en: "sandwich", uz: "sendvich" },
          { en: "how many", uz: "nechta" },
          { en: "people", uz: "odamlar" },
          { en: "cafe", uz: "kafe" },
          { en: "from", uz: "-dan" },
          { en: "London", uz: "London" },
          { en: "man", uz: "erkak" },
          { en: "green", uz: "yashil" },
          { en: "sweater", uz: "sviter" },
          { en: "gone", uz: "ketgan" },
          { en: "hate", uz: "yomon ko'rmoq" },
          { en: "shopping", uz: "xarid qilish" },
          { en: "journey", uz: "sayohat" },
          { en: "take", uz: "olmoq (vaqt)" }
        ],
        questions: [
          { id: "p1a6q1", question: "", options: [
            { text: "Yes, it is mine. Thank you.", correct: true },
            { text: "No, I don't like watches.", correct: false },
            { text: "The watch is expensive.", correct: false },
            { text: "I am late.", correct: false }
          ]},
          { id: "p1a6q2", question: "", options: [
            { text: "Yes, of course. Here you are.", correct: true },
            { text: "No, I am not hungry.", correct: false },
            { text: "The sandwich is cold.", correct: false },
            { text: "I don't like sandwiches.", correct: false }
          ]},
          { id: "p1a6q3", question: "", options: [
            { text: "There were about ten people.", correct: true },
            { text: "The cafe is closed.", correct: false },
            { text: "I like coffee.", correct: false },
            { text: "The cafe is near the park.", correct: false }
          ]},
          { id: "p1a6q4", question: "", options: [
            { text: "Oh, London is a beautiful city.", correct: true },
            { text: "I am from Tashkent.", correct: false },
            { text: "London is far away.", correct: false },
            { text: "I don't know London.", correct: false }
          ]},
          { id: "p1a6q5", question: "", options: [
            { text: "That's my brother.", correct: true },
            { text: "The sweater is green.", correct: false },
            { text: "I don't like green.", correct: false },
            { text: "The man is tall.", correct: false }
          ]},
          { id: "p1a6q6", question: "", options: [
            { text: "She has gone to the shop.", correct: true },
            { text: "She is at home.", correct: false },
            { text: "She is my sister.", correct: false },
            { text: "She is a teacher.", correct: false }
          ]},
          { id: "p1a6q7", question: "", options: [
            { text: "Really? Why? I love shopping.", correct: true },
            { text: "I hate shopping too.", correct: false },
            { text: "Shopping is expensive.", correct: false },
            { text: "I am going shopping.", correct: false }
          ]},
          { id: "p1a6q8", question: "", options: [
            { text: "It took about two hours.", correct: true },
            { text: "The journey was long.", correct: false },
            { text: "I went by train.", correct: false },
            { text: "The journey was boring.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A7",
        title: "Part 1 — Audio 7",
        level: "A2",
        description: "Exercise seven. Sentences in different situations.",
        descriptionUz: "Yettinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio7.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "The room costs $55 a night.", uz: "Xona bir kechaga 55 dollar turadi.", repeat: 2 },
          { speaker: "Speaker 2", text: "Are you sure the match starts at two?", uz: "O'yin soat ikkida boshlanishiga ishonchingiz komilmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "I saw the new Spielberg film last night.", uz: "Kecha kechqurun Spilbergning yangi filmini ko'rdim.", repeat: 2 },
          { speaker: "Speaker 4", text: "How did the accident happen?", uz: "Baxtsiz hodisa qanday yuz berdi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Hello, I'd like to speak to Mr. Green, please.", uz: "Salom, janob Grin bilan gaplashmoqchi edim.", repeat: 2 },
          { speaker: "Speaker 6", text: "May I leave now?", uz: "Hozir ketsam maylimi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Let's listen to this new CD.", uz: "Keling, bu yangi diskni tinglaymiz.", repeat: 2 },
          { speaker: "Speaker 8", text: "I'd like two tickets for tonight.", uz: "Bugun kechqurun uchun ikkita chipta olmoqchi edim.", repeat: 2 }
        ],
        words: [
          { en: "room", uz: "xona" },
          { en: "costs", uz: "turadi" },
          { en: "night", uz: "kecha" },
          { en: "sure", uz: "ishonchli" },
          { en: "match", uz: "o'yin" },
          { en: "starts", uz: "boshlanadi" },
          { en: "saw", uz: "ko'rdim" },
          { en: "film", uz: "film" },
          { en: "last night", uz: "kecha kechqurun" },
          { en: "accident", uz: "baxtsiz hodisa" },
          { en: "happen", uz: "yuz bermoq" },
          { en: "hello", uz: "salom" },
          { en: "speak to", uz: "gaplashmoq" },
          { en: "leave", uz: "ketmoq" },
          { en: "listen", uz: "tinglamoq" },
          { en: "new", uz: "yangi" },
          { en: "tickets", uz: "chiptalar" },
          { en: "tonight", uz: "bugun kechqurun" }
        ],
        questions: [
          { id: "p1a7q1", question: "", options: [
            { text: "That's quite expensive.", correct: true },
            { text: "The room is very big.", correct: false },
            { text: "I don't need a room.", correct: false },
            { text: "The hotel is far away.", correct: false }
          ]},
          { id: "p1a7q2", question: "", options: [
            { text: "Yes, I'm sure. It starts at two.", correct: true },
            { text: "No, I don't like football.", correct: false },
            { text: "The match is boring.", correct: false },
            { text: "I am busy now.", correct: false }
          ]},
          { id: "p1a7q3", question: "", options: [
            { text: "Really? Was it good?", correct: true },
            { text: "I don't like films.", correct: false },
            { text: "The film is long.", correct: false },
            { text: "Spielberg is a director.", correct: false }
          ]},
          { id: "p1a7q4", question: "", options: [
            { text: "A car hit a tree.", correct: true },
            { text: "The accident was terrible.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The road is closed.", correct: false }
          ]},
          { id: "p1a7q5", question: "", options: [
            { text: "Hold on, please. I'll check.", correct: true },
            { text: "Mr. Green is not here.", correct: false },
            { text: "I don't know Mr. Green.", correct: false },
            { text: "Please call later.", correct: false }
          ]},
          { id: "p1a7q6", question: "", options: [
            { text: "Yes, you may go now.", correct: true },
            { text: "No, you must stay.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "Where are you going?", correct: false }
          ]},
          { id: "p1a7q7", question: "", options: [
            { text: "Good idea. I love music.", correct: true },
            { text: "I don't like CDs.", correct: false },
            { text: "The CD is expensive.", correct: false },
            { text: "I am busy now.", correct: false }
          ]},
          { id: "p1a7q8", question: "", options: [
            { text: "Here you are. Enjoy the show.", correct: true },
            { text: "The tickets are sold out.", correct: false },
            { text: "I don't like the theatre.", correct: false },
            { text: "The show is boring.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A8",
        title: "Part 1 — Audio 8",
        level: "A2",
        description: "Exercise eight. Sentences in different situations.",
        descriptionUz: "Sakkizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio8.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What time did the meeting end?", uz: "Yig'ilish qachon tugadi?", repeat: 2 },
          { speaker: "Speaker 2", text: "I can't do this maths problem.", uz: "Men bu matematika masalasini yecha olmayman.", repeat: 2 },
          { speaker: "Speaker 3", text: "Do you like Jane's new flat?", uz: "Sizga Jeynning yangi kvartirasi yoqdimi?", repeat: 2 },
          { speaker: "Speaker 4", text: "How did you go to Madrid?", uz: "Madridga qanday bordingiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "I really must go now.", uz: "Men haqiqatan hozir ketishim kerak.", repeat: 2 },
          { speaker: "Speaker 6", text: "Is Mike still doing this homework?", uz: "Mayk hali ham uy vazifasini qilyaptimi?", repeat: 2 },
          { speaker: "Speaker 7", text: "I can't understand this letter.", uz: "Men bu xatni tushunmayapman.", repeat: 2 },
          { speaker: "Speaker 8", text: "Are you sure the film starts at ten?", uz: "Film soat o'nda boshlanishiga ishonchingiz komilmi?", repeat: 2 }
        ],
        words: [
          { en: "what time", uz: "qachon" },
          { en: "meeting", uz: "yig'ilish" },
          { en: "end", uz: "tugamoq" },
          { en: "maths", uz: "matematika" },
          { en: "problem", uz: "masala" },
          { en: "like", uz: "yoqtirmoq" },
          { en: "new", uz: "yangi" },
          { en: "flat", uz: "kvartira" },
          { en: "how", uz: "qanday" },
          { en: "go", uz: "bormoq" },
          { en: "Madrid", uz: "Madrid" },
          { en: "really", uz: "haqiqatan" },
          { en: "must", uz: "kerak" },
          { en: "still", uz: "hali ham" },
          { en: "understand", uz: "tushunmoq" },
          { en: "letter", uz: "xat" },
          { en: "sure", uz: "ishonchli" },
          { en: "starts", uz: "boshlanadi" }
        ],
        questions: [
          { id: "p1a8q1", question: "", options: [
            { text: "It ended at five o'clock.", correct: true },
            { text: "The meeting was boring.", correct: false },
            { text: "I was at the meeting.", correct: false },
            { text: "The meeting was long.", correct: false }
          ]},
          { id: "p1a8q2", question: "", options: [
            { text: "Don't worry. I can help you.", correct: true },
            { text: "Maths is easy.", correct: false },
            { text: "I don't like maths.", correct: false },
            { text: "The problem is difficult.", correct: false }
          ]},
          { id: "p1a8q3", question: "", options: [
            { text: "Yes, it's very nice and modern.", correct: true },
            { text: "No, I don't know Jane.", correct: false },
            { text: "The flat is expensive.", correct: false },
            { text: "Jane is my sister.", correct: false }
          ]},
          { id: "p1a8q4", question: "", options: [
            { text: "I went by plane.", correct: true },
            { text: "Madrid is a big city.", correct: false },
            { text: "I like Madrid.", correct: false },
            { text: "I went with my friends.", correct: false }
          ]},
          { id: "p1a8q5", question: "", options: [
            { text: "OK, see you later.", correct: true },
            { text: "No, stay here.", correct: false },
            { text: "Where are you going?", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a8q6", question: "", options: [
            { text: "Yes, he is still doing it.", correct: true },
            { text: "No, he finished it.", correct: false },
            { text: "Mike is at school.", correct: false },
            { text: "Mike is my brother.", correct: false }
          ]},
          { id: "p1a8q7", question: "", options: [
            { text: "Let me read it for you.", correct: true },
            { text: "The letter is long.", correct: false },
            { text: "I don't like letters.", correct: false },
            { text: "Who wrote the letter?", correct: false }
          ]},
          { id: "p1a8q8", question: "", options: [
            { text: "Yes, I'm sure. It starts at ten.", correct: true },
            { text: "No, the film is boring.", correct: false },
            { text: "I don't like films.", correct: false },
            { text: "The cinema is far away.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A9",
        title: "Part 1 — Audio 9",
        level: "A2",
        description: "Exercise nine. Sentences in different situations.",
        descriptionUz: "To'qqizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio9.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "I don't think I can come to the concert.", uz: "Menimcha, konsertga kela olmayman.", repeat: 2 },
          { speaker: "Speaker 2", text: "Let's have supper now.", uz: "Keling, hozir kechki ovqat qilamiz.", repeat: 2 },
          { speaker: "Speaker 3", text: "Have you shut the windows?", uz: "Derazalarni yopdingizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "My street is too noisy.", uz: "Mening ko'cham juda shovqinli.", repeat: 2 },
          { speaker: "Speaker 5", text: "Can I speak to John, please?", uz: "Jon bilan gaplashsam maylimi?", repeat: 2 },
          { speaker: "Speaker 6", text: "$500 is too expensive.", uz: "500 dollar juda qimmat.", repeat: 2 },
          { speaker: "Speaker 7", text: "I've got an appointment with my doctor today.", uz: "Bugun shifokorim bilan uchrashuvim bor.", repeat: 2 },
          { speaker: "Speaker 8", text: "Would you like anything else?", uz: "Yana biror narsa xohlaysizmi?", repeat: 2 }
        ],
        words: [
          { en: "think", uz: "o'ylamoq" },
          { en: "come", uz: "kelmoq" },
          { en: "concert", uz: "konsert" },
          { en: "supper", uz: "kechki ovqat" },
          { en: "shut", uz: "yopmoq" },
          { en: "windows", uz: "derazalar" },
          { en: "street", uz: "ko'cha" },
          { en: "noisy", uz: "shovqinli" },
          { en: "speak to", uz: "gaplashmoq" },
          { en: "expensive", uz: "qimmat" },
          { en: "appointment", uz: "uchrashuv" },
          { en: "doctor", uz: "shifokor" },
          { en: "today", uz: "bugun" },
          { en: "anything else", uz: "yana biror narsa" }
        ],
        questions: [
          { id: "p1a9q1", question: "", options: [
            { text: "That's a pity. Maybe next time.", correct: true },
            { text: "The concert is great.", correct: false },
            { text: "I love concerts.", correct: false },
            { text: "The concert is tonight.", correct: false }
          ]},
          { id: "p1a9q2", question: "", options: [
            { text: "Good idea. I'm hungry.", correct: true },
            { text: "I don't like supper.", correct: false },
            { text: "It's too early.", correct: false },
            { text: "I am not hungry.", correct: false }
          ]},
          { id: "p1a9q3", question: "", options: [
            { text: "Yes, I have. All of them.", correct: true },
            { text: "No, the windows are open.", correct: false },
            { text: "The windows are broken.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a9q4", question: "", options: [
            { text: "Maybe you should move to a quieter place.", correct: true },
            { text: "I like noisy streets.", correct: false },
            { text: "The street is very long.", correct: false },
            { text: "My street is clean.", correct: false }
          ]},
          { id: "p1a9q5", question: "", options: [
            { text: "Hold on, please. I'll call him.", correct: true },
            { text: "John is not here.", correct: false },
            { text: "I don't know John.", correct: false },
            { text: "Please call later.", correct: false }
          ]},
          { id: "p1a9q6", question: "", options: [
            { text: "I agree. That's too much.", correct: true },
            { text: "That's cheap.", correct: false },
            { text: "I have $500.", correct: false },
            { text: "The price is good.", correct: false }
          ]},
          { id: "p1a9q7", question: "", options: [
            { text: "I hope everything is OK.", correct: true },
            { text: "I don't like doctors.", correct: false },
            { text: "The doctor is busy.", correct: false },
            { text: "I am healthy.", correct: false }
          ]},
          { id: "p1a9q8", question: "", options: [
            { text: "No, thank you. That's all.", correct: true },
            { text: "Yes, I want more.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The food is cold.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P1-A10",
        title: "Part 1 — Audio 10",
        level: "A2",
        description: "Exercise ten. Sentences in different situations.",
        descriptionUz: "O'ninchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio10.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "When is your mother's birthday?", uz: "Onangizning tug'ilgan kuni qachon?", repeat: 2 },
          { speaker: "Speaker 2", text: "Shall we go to the shops now?", uz: "Hozir do'konlarga boramizmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "It's my sister's birthday tomorrow.", uz: "Ertaga singlimning tug'ilgan kuni.", repeat: 2 },
          { speaker: "Speaker 4", text: "Mary will help the teacher.", uz: "Meri o'qituvchiga yordam beradi.", repeat: 2 },
          { speaker: "Speaker 5", text: "I would like to see the doctor.", uz: "Men shifokorga ko'rinmoqchiman.", repeat: 2 },
          { speaker: "Speaker 6", text: "Shall we leave now?", uz: "Hozir ketamizmi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Anything else?", uz: "Yana biror narsa?", repeat: 2 },
          { speaker: "Speaker 8", text: "When will lunch be ready?", uz: "Tushlik qachon tayyor bo'ladi?", repeat: 2 }
        ],
        words: [
          { en: "when", uz: "qachon" },
          { en: "mother", uz: "ona" },
          { en: "birthday", uz: "tug'ilgan kun" },
          { en: "shops", uz: "do'konlar" },
          { en: "sister", uz: "singil/opa" },
          { en: "tomorrow", uz: "ertaga" },
          { en: "help", uz: "yordam bermoq" },
          { en: "teacher", uz: "o'qituvchi" },
          { en: "see", uz: "ko'rmoq" },
          { en: "doctor", uz: "shifokor" },
          { en: "leave", uz: "ketmoq" },
          { en: "anything else", uz: "yana biror narsa" },
          { en: "lunch", uz: "tushlik" },
          { en: "ready", uz: "tayyor" }
        ],
        questions: [
          { id: "p1a10q1", question: "", options: [
            { text: "It's on the 5th of May.", correct: true },
            { text: "My mother is at home.", correct: false },
            { text: "I don't like birthdays.", correct: false },
            { text: "She is a teacher.", correct: false }
          ]},
          { id: "p1a10q2", question: "", options: [
            { text: "Yes, let's go. I need some things.", correct: true },
            { text: "The shops are closed.", correct: false },
            { text: "I don't like shopping.", correct: false },
            { text: "I am busy now.", correct: false }
          ]},
          { id: "p1a10q3", question: "", options: [
            { text: "Oh, we should buy her a present.", correct: true },
            { text: "My sister is at school.", correct: false },
            { text: "I don't have a sister.", correct: false },
            { text: "Birthdays are boring.", correct: false }
          ]},
          { id: "p1a10q4", question: "", options: [
            { text: "That's very kind of her.", correct: true },
            { text: "Mary is a student.", correct: false },
            { text: "The teacher is strict.", correct: false },
            { text: "Mary is at home.", correct: false }
          ]},
          { id: "p1a10q5", question: "", options: [
            { text: "OK, I will make an appointment for you.", correct: true },
            { text: "The doctor is busy.", correct: false },
            { text: "I don't like doctors.", correct: false },
            { text: "You are healthy.", correct: false }
          ]},
          { id: "p1a10q6", question: "", options: [
            { text: "Yes, let's leave now. It's late.", correct: true },
            { text: "No, stay a little longer.", correct: false },
            { text: "Where are we going?", correct: false },
            { text: "I am not ready.", correct: false }
          ]},
          { id: "p1a10q7", question: "", options: [
            { text: "No, that's all. Thank you.", correct: true },
            { text: "Yes, I want more.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The food is cold.", correct: false }
          ]},
          { id: "p1a10q8", question: "", options: [
            { text: "In about half an hour.", correct: true },
            { text: "I don't like lunch.", correct: false },
            { text: "The lunch is delicious.", correct: false },
            { text: "I am not hungry.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A11",
        title: "Part 1 — Audio 11",
        level: "A2",
        description: "Exercise eleven. Sentences in different situations.",
        descriptionUz: "O'n birinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio11.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "It's very hot in here.", uz: "Bu yerda juda issiq.", repeat: 2 },
          { speaker: "Speaker 2", text: "Have you met Henry before?", uz: "Genri bilan avval uchrashganmisiz?", repeat: 2 },
          { speaker: "Speaker 3", text: "Do you like visiting museums?", uz: "Muzeylarga borishni yoqtirasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "I've broken my glasses.", uz: "Men ko'zoynagimni sindirib qo'ydim.", repeat: 2 },
          { speaker: "Speaker 5", text: "John's going to London.", uz: "Jon Londonga ketyapti.", repeat: 2 },
          { speaker: "Speaker 6", text: "When do you study?", uz: "Qachon o'qiysiz?", repeat: 2 },
          { speaker: "Speaker 7", text: "Do you like my new shoes?", uz: "Yangi tuflilarimni yoqtirasizmi?", repeat: 2 },
          { speaker: "Speaker 8", text: "Be careful.", uz: "Ehtiyot bo'ling.", repeat: 2 }
        ],
        words: [
          { en: "very", uz: "juda" },
          { en: "hot", uz: "issiq" },
          { en: "in here", uz: "bu yerda" },
          { en: "met", uz: "uchrashgan" },
          { en: "before", uz: "avval" },
          { en: "like", uz: "yoqtirmoq" },
          { en: "visiting", uz: "borish" },
          { en: "museums", uz: "muzeylar" },
          { en: "broken", uz: "sindirilgan" },
          { en: "glasses", uz: "ko'zoynak" },
          { en: "going", uz: "ketyapti" },
          { en: "London", uz: "London" },
          { en: "when", uz: "qachon" },
          { en: "study", uz: "o'qimoq" },
          { en: "new", uz: "yangi" },
          { en: "shoes", uz: "tuflilar" },
          { en: "careful", uz: "ehtiyotkor" }
        ],
        questions: [
          { id: "p1a11q1", question: "", options: [
            { text: "Yes, it's very hot. Let's open the window.", correct: true },
            { text: "No, I am cold.", correct: false },
            { text: "The weather is nice.", correct: false },
            { text: "I like hot weather.", correct: false }
          ]},
          { id: "p1a11q2", question: "", options: [
            { text: "No, I haven't. Nice to meet you, Henry.", correct: true },
            { text: "Yes, I met him yesterday.", correct: false },
            { text: "Henry is my brother.", correct: false },
            { text: "I don't know Henry.", correct: false }
          ]},
          { id: "p1a11q3", question: "", options: [
            { text: "Yes, I love museums. They are interesting.", correct: true },
            { text: "No, I don't like museums.", correct: false },
            { text: "Museums are expensive.", correct: false },
            { text: "I don't know any museums.", correct: false }
          ]},
          { id: "p1a11q4", question: "", options: [
            { text: "Oh no! You should buy new ones.", correct: true },
            { text: "Your glasses are nice.", correct: false },
            { text: "I don't wear glasses.", correct: false },
            { text: "The glasses are expensive.", correct: false }
          ]},
          { id: "p1a11q5", question: "", options: [
            { text: "Really? When is he going?", correct: true },
            { text: "London is a big city.", correct: false },
            { text: "I like London.", correct: false },
            { text: "John is my brother.", correct: false }
          ]},
          { id: "p1a11q6", question: "", options: [
            { text: "I study in the evening.", correct: true },
            { text: "I study at school.", correct: false },
            { text: "I don't like studying.", correct: false },
            { text: "I study English.", correct: false }
          ]},
          { id: "p1a11q7", question: "", options: [
            { text: "Yes, they are very nice. I like them.", correct: true },
            { text: "No, I don't like shoes.", correct: false },
            { text: "The shoes are expensive.", correct: false },
            { text: "I have new shoes too.", correct: false }
          ]},
          { id: "p1a11q8", question: "", options: [
            { text: "OK, I will be careful.", correct: true },
            { text: "I am not afraid.", correct: false },
            { text: "Why should I be careful?", correct: false },
            { text: "I don't understand.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A12",
        title: "Part 1 — Audio 12",
        level: "A2",
        description: "Exercise twelve. Sentences in different situations.",
        descriptionUz: "O'n ikkinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio12.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "I hate basketball.", uz: "Men basketbolni yomon ko'raman.", repeat: 2 },
          { speaker: "Speaker 2", text: "Can you give me some money?", uz: "Menga biroz pul bera olasizmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "Let's walk to the park.", uz: "Keling, parkka piyoda boramiz.", repeat: 2 },
          { speaker: "Speaker 4", text: "When did you arrive?", uz: "Qachon yetib keldingiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "Shall I open the door?", uz: "Eshikni ochaymi?", repeat: 2 },
          { speaker: "Speaker 6", text: "I got a letter from Paul this morning.", uz: "Bugun ertalab Poldan xat oldim.", repeat: 2 },
          { speaker: "Speaker 7", text: "How's your sister?", uz: "Singlingiz qalay?", repeat: 2 },
          { speaker: "Speaker 8", text: "How far is it to Manchester?", uz: "Manchestergacha qancha masofa?", repeat: 2 }
        ],
        words: [
          { en: "hate", uz: "yomon ko'rmoq" },
          { en: "basketball", uz: "basketbol" },
          { en: "give", uz: "bermoq" },
          { en: "money", uz: "pul" },
          { en: "walk", uz: "piyoda yurmoq" },
          { en: "park", uz: "park" },
          { en: "when", uz: "qachon" },
          { en: "arrive", uz: "yetib kelmoq" },
          { en: "open", uz: "ochmoq" },
          { en: "door", uz: "eshik" },
          { en: "got", uz: "oldim" },
          { en: "letter", uz: "xat" },
          { en: "from", uz: "-dan" },
          { en: "this morning", uz: "bugun ertalab" },
          { en: "how", uz: "qanday" },
          { en: "sister", uz: "singil/opa" },
          { en: "how far", uz: "qancha masofa" },
          { en: "Manchester", uz: "Manchester" }
        ],
        questions: [
          { id: "p1a12q1", question: "", options: [
            { text: "Really? Why? Basketball is a great game.", correct: true },
            { text: "I hate basketball too.", correct: false },
            { text: "Basketball is boring.", correct: false },
            { text: "I like football.", correct: false }
          ]},
          { id: "p1a12q2", question: "", options: [
            { text: "How much do you need?", correct: true },
            { text: "No, I don't have money.", correct: false },
            { text: "Money is important.", correct: false },
            { text: "I don't know you.", correct: false }
          ]},
          { id: "p1a12q3", question: "", options: [
            { text: "Good idea. Let's go.", correct: true },
            { text: "The park is far away.", correct: false },
            { text: "I don't like parks.", correct: false },
            { text: "I am tired.", correct: false }
          ]},
          { id: "p1a12q4", question: "", options: [
            { text: "I arrived yesterday.", correct: true },
            { text: "I am going home.", correct: false },
            { text: "The train was late.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a12q5", question: "", options: [
            { text: "Yes, please. It's hot in here.", correct: true },
            { text: "No, don't open it.", correct: false },
            { text: "The door is closed.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a12q6", question: "", options: [
            { text: "Really? What does he say?", correct: true },
            { text: "Paul is my friend.", correct: false },
            { text: "I don't know Paul.", correct: false },
            { text: "Letters are old-fashioned.", correct: false }
          ]},
          { id: "p1a12q7", question: "", options: [
            { text: "She is fine, thank you.", correct: true },
            { text: "My sister is at home.", correct: false },
            { text: "I don't have a sister.", correct: false },
            { text: "She is a teacher.", correct: false }
          ]},
          { id: "p1a12q8", question: "", options: [
            { text: "It's about thirty miles.", correct: true },
            { text: "Manchester is a big city.", correct: false },
            { text: "I like Manchester.", correct: false },
            { text: "I don't know.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A13",
        title: "Part 1 — Audio 13",
        level: "A2",
        description: "Exercise thirteen. Sentences in different situations.",
        descriptionUz: "O'n uchinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio13.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Could you give me the butter?", uz: "Menga sariyog' bera olasizmi?", repeat: 2 },
          { speaker: "Speaker 2", text: "John hates shopping.", uz: "Jon xarid qilishni yomon ko'radi.", repeat: 2 },
          { speaker: "Speaker 3", text: "I've already done my homework.", uz: "Men allaqachon uy vazifamni bajardim.", repeat: 2 },
          { speaker: "Speaker 4", text: "What's the date today?", uz: "Bugun qaysi sana?", repeat: 2 },
          { speaker: "Speaker 5", text: "Nick, have you got anything special for tonight?", uz: "Nik, bugun kechqurun uchun maxsus biror narsangiz bormi?", repeat: 2 },
          { speaker: "Speaker 6", text: "Doctor, do you think she is better?", uz: "Doktor, sizningcha u yaxshilanib bormoqda?", repeat: 2 },
          { speaker: "Speaker 7", text: "Shall we have a snack lunch in a pub for a change?", uz: "O'zgarish uchun pabda yengil tushlik qilamizmi?", repeat: 2 },
          { speaker: "Speaker 8", text: "Would you like a cup of tea?", uz: "Bir piyola choy ichasizmi?", repeat: 2 }
        ],
        words: [
          { en: "could", uz: "mumkin (iltimos)" },
          { en: "give", uz: "bermoq" },
          { en: "butter", uz: "sariyog'" },
          { en: "hates", uz: "yomon ko'radi" },
          { en: "shopping", uz: "xarid qilish" },
          { en: "already", uz: "allaqachon" },
          { en: "done", uz: "bajardim" },
          { en: "homework", uz: "uy vazifasi" },
          { en: "what's", uz: "nima" },
          { en: "date", uz: "sana" },
          { en: "today", uz: "bugun" },
          { en: "anything", uz: "biror narsa" },
          { en: "special", uz: "maxsus" },
          { en: "tonight", uz: "bugun kechqurun" },
          { en: "doctor", uz: "shifokor" },
          { en: "think", uz: "o'ylamoq" },
          { en: "better", uz: "yaxshiroq" },
          { en: "snack", uz: "yengil taom" },
          { en: "lunch", uz: "tushlik" },
          { en: "pub", uz: "pab" },
          { en: "for a change", uz: "o'zgarish uchun" },
          { en: "would like", uz: "xohlamoq" },
          { en: "cup", uz: "piyola" },
          { en: "tea", uz: "choy" }
        ],
        questions: [
          { id: "p1a13q1", question: "", options: [
            { text: "Yes, of course. Here you are.", correct: true },
            { text: "No, I don't like butter.", correct: false },
            { text: "The butter is in the fridge.", correct: false },
            { text: "I don't have any.", correct: false }
          ]},
          { id: "p1a13q2", question: "", options: [
            { text: "Really? I love shopping.", correct: true },
            { text: "I hate shopping too.", correct: false },
            { text: "John is at home.", correct: false },
            { text: "Shopping is fun.", correct: false }
          ]},
          { id: "p1a13q3", question: "", options: [
            { text: "Great! You can relax now.", correct: true },
            { text: "You should do your homework.", correct: false },
            { text: "The homework is easy.", correct: false },
            { text: "I don't have homework.", correct: false }
          ]},
          { id: "p1a13q4", question: "", options: [
            { text: "It's the 5th of May.", correct: true },
            { text: "Today is Friday.", correct: false },
            { text: "It's morning.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a13q5", question: "", options: [
            { text: "Nothing special. Just stay at home.", correct: true },
            { text: "I have a party tonight.", correct: false },
            { text: "I am going to London.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a13q6", question: "", options: [
            { text: "Yes, she is getting better.", correct: true },
            { text: "No, she is still ill.", correct: false },
            { text: "She is at home.", correct: false },
            { text: "She is my sister.", correct: false }
          ]},
          { id: "p1a13q7", question: "", options: [
            { text: "That's a good idea. I'm hungry.", correct: true },
            { text: "No, I don't like pubs.", correct: false },
            { text: "I prefer a restaurant.", correct: false },
            { text: "I am not hungry.", correct: false }
          ]},
          { id: "p1a13q8", question: "", options: [
            { text: "Yes, please. I'd love one.", correct: true },
            { text: "No, I don't like tea.", correct: false },
            { text: "The tea is cold.", correct: false },
            { text: "I prefer coffee.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A14",
        title: "Part 1 — Audio 14",
        level: "A2",
        description: "Exercise fourteen. Sentences in different situations.",
        descriptionUz: "O'n to'rtinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio14.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Can I have tickets for the early morning train to Michigan tomorrow?", uz: "Ertaga ertalabki Michigan poyezdiga chipta olsam maylimi?", repeat: 2 },
          { speaker: "Speaker 2", text: "I will tell you a story.", uz: "Men sizga bir hikoya aytib beraman.", repeat: 2 },
          { speaker: "Speaker 3", text: "Could you tell me how to get to Independence Square?", uz: "Mustaqillik maydoniga qanday borishni ayta olasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Father, please let me go skiing with my friends.", uz: "Dada, iltimos, do'stlarim bilan chang'i uchgani borishga ruxsat bering.", repeat: 2 },
          { speaker: "Speaker 5", text: "I'm sorry for keeping you waiting for such a long time.", uz: "Sizni shuncha vaqt kutdirganim uchun uzr so'rayman.", repeat: 2 },
          { speaker: "Speaker 6", text: "What do you usually do at your schoolyard?", uz: "Maktab hovlisida odatda nima qilasiz?", repeat: 2 },
          { speaker: "Speaker 7", text: "Where did you see the New Year in?", uz: "Yangi yilni qayerda kutib oldingiz?", repeat: 2 },
          { speaker: "Speaker 8", text: "Oh, it's raining heavily.", uz: "Oh, qattiq yomg'ir yog'ayapti.", repeat: 2 }
        ],
        words: [
          { en: "tickets", uz: "chiptalar" },
          { en: "early morning", uz: "erta tong" },
          { en: "train", uz: "poyezd" },
          { en: "tomorrow", uz: "ertaga" },
          { en: "tell", uz: "aytib bermoq" },
          { en: "story", uz: "hikoya" },
          { en: "how to get", uz: "qanday bormoq" },
          { en: "Independence Square", uz: "Mustaqillik maydoni" },
          { en: "father", uz: "ota" },
          { en: "let me", uz: "ruxsat bering" },
          { en: "skiing", uz: "chang'i uchish" },
          { en: "friends", uz: "do'stlar" },
          { en: "sorry", uz: "uzr" },
          { en: "keeping", uz: "kutdirmoq" },
          { en: "waiting", uz: "kutmoq" },
          { en: "long time", uz: "uzoq vaqt" },
          { en: "usually", uz: "odatda" },
          { en: "schoolyard", uz: "maktab hovlisi" },
          { en: "New Year", uz: "Yangi yil" },
          { en: "see in", uz: "kutib olmoq" },
          { en: "raining", uz: "yomg'ir yog'moq" },
          { en: "heavily", uz: "qattiq" }
        ],
        questions: [
          { id: "p1a14q1", question: "", options: [
            { text: "Yes, of course. How many tickets do you need?", correct: true },
            { text: "The train is late.", correct: false },
            { text: "Michigan is far away.", correct: false },
            { text: "I don't like trains.", correct: false }
          ]},
          { id: "p1a14q2", question: "", options: [
            { text: "Really? What is the story about?", correct: true },
            { text: "I don't like stories.", correct: false },
            { text: "The story is boring.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a14q3", question: "", options: [
            { text: "Go straight and turn left at the lights.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The square is far away.", correct: false },
            { text: "Take a taxi.", correct: false }
          ]},
          { id: "p1a14q4", question: "", options: [
            { text: "OK, but be careful and come back early.", correct: true },
            { text: "No, you can't go.", correct: false },
            { text: "Skiing is dangerous.", correct: false },
            { text: "I don't like skiing.", correct: false }
          ]},
          { id: "p1a14q5", question: "", options: [
            { text: "It's OK, don't worry.", correct: true },
            { text: "You are late again.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "Please close the door.", correct: false }
          ]},
          { id: "p1a14q6", question: "", options: [
            { text: "We usually play football there.", correct: true },
            { text: "The schoolyard is big.", correct: false },
            { text: "I don't like school.", correct: false },
            { text: "I am a student.", correct: false }
          ]},
          { id: "p1a14q7", question: "", options: [
            { text: "We saw the New Year in at home with family.", correct: true },
            { text: "The New Year is fun.", correct: false },
            { text: "I don't like New Year.", correct: false },
            { text: "The New Year is in December.", correct: false }
          ]},
          { id: "p1a14q8", question: "", options: [
            { text: "Yes, we should stay at home.", correct: true },
            { text: "I like rain.", correct: false },
            { text: "The rain is nice.", correct: false },
            { text: "Let's go for a walk.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A15",
        title: "Part 1 — Audio 15",
        level: "A2",
        description: "Exercise fifteen. Sentences in different situations.",
        descriptionUz: "O'n beshinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio15.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Who will you go to the country with?", uz: "Qishloqqa kim bilan borasiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "She goes in for sports. She is a very good swimmer and very pretty at that.", uz: "U sport bilan shug'ullanadi. U juda yaxshi suzuvchi va shu bilan birga juda chiroyli.", repeat: 2 },
          { speaker: "Speaker 3", text: "Your dress is so nice.", uz: "Ko'ylagingiz juda chiroyli.", repeat: 2 },
          { speaker: "Speaker 4", text: "I see you are talking again. What do the women always talk about?", uz: "Ko'ryapmanki, siz yana gaplashyapsiz. Ayollar doim nima haqida gaplashadi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Why did the team not win the game?", uz: "Nega jamoa o'yinda g'olib chiqmadi?", repeat: 2 },
          { speaker: "Speaker 6", text: "Would you like some more cake?", uz: "Yana bir oz tort xohlaysizmi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Who is the best reader in your class?", uz: "Sinfingizda eng yaxshi o'quvchi kim?", repeat: 2 },
          { speaker: "Speaker 8", text: "What can I help you with?", uz: "Sizga nima bilan yordam bera olaman?", repeat: 2 }
        ],
        words: [
          { en: "who", uz: "kim" },
          { en: "country", uz: "qishloq" },
          { en: "goes in for", uz: "shug'ullanadi" },
          { en: "sports", uz: "sport" },
          { en: "good", uz: "yaxshi" },
          { en: "swimmer", uz: "suzuvchi" },
          { en: "pretty", uz: "chiroyli" },
          { en: "at that", uz: "shu bilan birga" },
          { en: "dress", uz: "ko'ylak" },
          { en: "nice", uz: "chiroyli" },
          { en: "talking", uz: "gaplashmoq" },
          { en: "again", uz: "yana" },
          { en: "women", uz: "ayollar" },
          { en: "always", uz: "doim" },
          { en: "talk about", uz: "haqida gaplashmoq" },
          { en: "why", uz: "nega" },
          { en: "team", uz: "jamoa" },
          { en: "win", uz: "yutmoq" },
          { en: "game", uz: "o'yin" },
          { en: "more", uz: "yana" },
          { en: "cake", uz: "tort" },
          { en: "best", uz: "eng yaxshi" },
          { en: "reader", uz: "o'quvchi" },
          { en: "class", uz: "sinf" },
          { en: "help", uz: "yordam bermoq" }
        ],
        questions: [
          { id: "p1a15q1", question: "", options: [
            { text: "I will go with my friends.", correct: true },
            { text: "The country is nice.", correct: false },
            { text: "I like the country.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a15q2", question: "", options: [
            { text: "She is a very good swimmer.", correct: true },
            { text: "She is a teacher.", correct: false },
            { text: "She is at home.", correct: false },
            { text: "She is my sister.", correct: false }
          ]},
          { id: "p1a15q3", question: "", options: [
            { text: "Thank you. I like it too.", correct: true },
            { text: "The dress is expensive.", correct: false },
            { text: "I don't like dresses.", correct: false },
            { text: "It's old.", correct: false }
          ]},
          { id: "p1a15q4", question: "", options: [
            { text: "They always talk about clothes and children.", correct: true },
            { text: "They talk about sports.", correct: false },
            { text: "They talk about work.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a15q5", question: "", options: [
            { text: "Because they didn't play well.", correct: true },
            { text: "The team is good.", correct: false },
            { text: "I don't like games.", correct: false },
            { text: "The game was boring.", correct: false }
          ]},
          { id: "p1a15q6", question: "", options: [
            { text: "Yes, please. It's delicious.", correct: true },
            { text: "No, I don't like cake.", correct: false },
            { text: "The cake is cold.", correct: false },
            { text: "I am not hungry.", correct: false }
          ]},
          { id: "p1a15q7", question: "", options: [
            { text: "Mary is the best reader in our class.", correct: true },
            { text: "I am a student.", correct: false },
            { text: "The class is big.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a15q8", question: "", options: [
            { text: "I need help with my homework.", correct: true },
            { text: "I don't need help.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "Thank you.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A16",
        title: "Part 1 — Audio 16",
        level: "A2",
        description: "Exercise sixteen. Sentences in different situations.",
        descriptionUz: "O'n oltinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio16.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Where are you from?", uz: "Siz qayerdansiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "What brings you to London?", uz: "Sizni Londonga nima olib keldi?", repeat: 2 },
          { speaker: "Speaker 3", text: "My parents don't give me enough pocket money.", uz: "Ota-onam menga yetarli cho'ntak puli bermaydi.", repeat: 2 },
          { speaker: "Speaker 4", text: "When did you last go to a football match?", uz: "Oxirgi marta qachon futbol o'yiniga borgansiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "There were a big chocolate cake at Jack's birthday.", uz: "Jekning tug'ilgan kunida katta shokoladli tort bor edi.", repeat: 2 },
          { speaker: "Speaker 6", text: "Do you have to wear school uniform?", uz: "Maktab formasi kiyishingiz shartmi?", repeat: 2 },
          { speaker: "Speaker 7", text: "What will you wear for the party tonight?", uz: "Bugun kechqurun ziyofatga nima kiyasiz?", repeat: 2 },
          { speaker: "Speaker 8", text: "How did you find the computer you bought last week?", uz: "O'tgan hafta sotib olgan kompyuteringiz qanday topildi?", repeat: 2 }
        ],
        words: [
          { en: "where", uz: "qayerda" },
          { en: "from", uz: "-dan" },
          { en: "what brings", uz: "nima olib keldi" },
          { en: "London", uz: "London" },
          { en: "parents", uz: "ota-ona" },
          { en: "enough", uz: "yetarli" },
          { en: "pocket money", uz: "cho'ntak puli" },
          { en: "last", uz: "oxirgi" },
          { en: "football match", uz: "futbol o'yini" },
          { en: "big", uz: "katta" },
          { en: "chocolate cake", uz: "shokoladli tort" },
          { en: "birthday", uz: "tug'ilgan kun" },
          { en: "wear", uz: "kiymoq" },
          { en: "school uniform", uz: "maktab formasi" },
          { en: "party", uz: "ziyofat" },
          { en: "tonight", uz: "bugun kechqurun" },
          { en: "find", uz: "topmoq" },
          { en: "computer", uz: "kompyuter" },
          { en: "bought", uz: "sotib oldi" },
          { en: "last week", uz: "o'tgan hafta" }
        ],
        questions: [
          { id: "p1a16q1", question: "", options: [
            { text: "I am from Uzbekistan.", correct: true },
            { text: "I am a student.", correct: false },
            { text: "London is a big city.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a16q2", question: "", options: [
            { text: "I came here to study English.", correct: true },
            { text: "London is beautiful.", correct: false },
            { text: "I like London.", correct: false },
            { text: "I am from Tashkent.", correct: false }
          ]},
          { id: "p1a16q3", question: "", options: [
            { text: "You should ask your parents for more.", correct: true },
            { text: "Pocket money is important.", correct: false },
            { text: "I don't have money.", correct: false },
            { text: "Money is not important.", correct: false }
          ]},
          { id: "p1a16q4", question: "", options: [
            { text: "I went last month.", correct: true },
            { text: "Football is boring.", correct: false },
            { text: "I don't like football.", correct: false },
            { text: "The match was good.", correct: false }
          ]},
          { id: "p1a16q5", question: "", options: [
            { text: "That sounds delicious.", correct: true },
            { text: "I don't like cake.", correct: false },
            { text: "Jack is my friend.", correct: false },
            { text: "The cake was small.", correct: false }
          ]},
          { id: "p1a16q6", question: "", options: [
            { text: "Yes, we have to wear it every day.", correct: true },
            { text: "No, we can wear anything.", correct: false },
            { text: "The uniform is nice.", correct: false },
            { text: "I don't like uniforms.", correct: false }
          ]},
          { id: "p1a16q7", question: "", options: [
            { text: "I will wear a black dress.", correct: true },
            { text: "The party is boring.", correct: false },
            { text: "I don't like parties.", correct: false },
            { text: "I am not going.", correct: false }
          ]},
          { id: "p1a16q8", question: "", options: [
            { text: "It's very fast and modern.", correct: true },
            { text: "The computer is expensive.", correct: false },
            { text: "I don't like computers.", correct: false },
            { text: "I bought it online.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A17",
        title: "Part 1 — Audio 17",
        level: "A2",
        description: "Exercise seventeen. Sentences in different situations.",
        descriptionUz: "O'n yettinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio17.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Why are you studying English?", uz: "Nega ingliz tilini o'rganyapsiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "What do you do in your free time?", uz: "Bo'sh vaqtingizda nima qilasiz?", repeat: 2 },
          { speaker: "Speaker 3", text: "What's the weather like?", uz: "Ob-havo qanday?", repeat: 2 },
          { speaker: "Speaker 4", text: "How are you feeling?", uz: "O'zingizni qanday his qilyapsiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "Can you give me a hand?", uz: "Menga yordam bera olasizmi?", repeat: 2 },
          { speaker: "Speaker 6", text: "What have you been up to lately?", uz: "So'nggi paytlarda nima qilyapsiz?", repeat: 2 },
          { speaker: "Speaker 7", text: "Are you ready to order?", uz: "Buyurtma berishga tayyormisiz?", repeat: 2 },
          { speaker: "Speaker 8", text: "What line of work are you in?", uz: "Qanday ish bilan shug'ullanasiz?", repeat: 2 }
        ],
        words: [
          { en: "why", uz: "nega" },
          { en: "studying", uz: "o'rganmoq" },
          { en: "English", uz: "ingliz tili" },
          { en: "free time", uz: "bo'sh vaqt" },
          { en: "weather", uz: "ob-havo" },
          { en: "like", uz: "qanday" },
          { en: "feeling", uz: "his qilmoq" },
          { en: "give a hand", uz: "yordam bermoq" },
          { en: "lately", uz: "so'nggi paytlarda" },
          { en: "ready", uz: "tayyor" },
          { en: "order", uz: "buyurtma bermoq" },
          { en: "line of work", uz: "ish turi" },
          { en: "in", uz: "-da" }
        ],
        questions: [
          { id: "p1a17q1", question: "", options: [
            { text: "Because I want to study abroad.", correct: true },
            { text: "English is easy.", correct: false },
            { text: "I don't like English.", correct: false },
            { text: "I am a student.", correct: false }
          ]},
          { id: "p1a17q2", question: "", options: [
            { text: "I usually read books and watch films.", correct: true },
            { text: "I am busy.", correct: false },
            { text: "I don't have free time.", correct: false },
            { text: "I like sports.", correct: false }
          ]},
          { id: "p1a17q3", question: "", options: [
            { text: "It's sunny and warm.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The weather is bad.", correct: false },
            { text: "I like snow.", correct: false }
          ]},
          { id: "p1a17q4", question: "", options: [
            { text: "I am feeling much better, thank you.", correct: true },
            { text: "I am tired.", correct: false },
            { text: "I am at home.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a17q5", question: "", options: [
            { text: "Sure, what do you need?", correct: true },
            { text: "No, I am busy.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I can't help you.", correct: false }
          ]},
          { id: "p1a17q6", question: "", options: [
            { text: "Not much, just working and studying.", correct: true },
            { text: "I am fine.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a17q7", question: "", options: [
            { text: "Yes, I would like a coffee, please.", correct: true },
            { text: "No, I don't want anything.", correct: false },
            { text: "The food is cold.", correct: false },
            { text: "I am not hungry.", correct: false }
          ]},
          { id: "p1a17q8", question: "", options: [
            { text: "I am a teacher.", correct: true },
            { text: "I am from Tashkent.", correct: false },
            { text: "I am a student.", correct: false },
            { text: "I like my job.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A18",
        title: "Part 1 — Audio 18",
        level: "A2",
        description: "Exercise eighteen. Sentences in different situations.",
        descriptionUz: "O'n sakkizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio18.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What kinds of films do you like?", uz: "Qanday filmlarni yoqtirasiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "What do you want to do after you graduate?", uz: "O'qishni tugatgandan keyin nima qilmoqchisiz?", repeat: 2 },
          { speaker: "Speaker 3", text: "Will you join me for coffee tonight?", uz: "Bugun kechqurun men bilan qahva ichishga qo'shilasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Is it close to the subway station?", uz: "Bu metro bekatiga yaqinmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Could you tell me how to get to the police station?", uz: "Politsiya bo'limiga qanday borishni ayta olasizmi?", repeat: 2 },
          { speaker: "Speaker 6", text: "How long have you been working here?", uz: "Bu yerda qancha vaqtdan beri ishlaysiz?", repeat: 2 },
          { speaker: "Speaker 7", text: "May I have your passport, please?", uz: "Pasportingizni bera olasizmi?", repeat: 2 },
          { speaker: "Speaker 8", text: "Could you tell me where the meat is?", uz: "Go'sht qayerda ekanligini ayta olasizmi?", repeat: 2 }
        ],
        words: [
          { en: "kinds", uz: "turlar" },
          { en: "films", uz: "filmlar" },
          { en: "want", uz: "xohlamoq" },
          { en: "after", uz: "-dan keyin" },
          { en: "graduate", uz: "bitirmoq" },
          { en: "join", uz: "qo'shilmoq" },
          { en: "coffee", uz: "qahva" },
          { en: "close", uz: "yaqin" },
          { en: "subway", uz: "metro" },
          { en: "station", uz: "bekat" },
          { en: "how to get", uz: "qanday bormoq" },
          { en: "police station", uz: "politsiya bo'limi" },
          { en: "how long", uz: "qancha vaqt" },
          { en: "working", uz: "ishlamoq" },
          { en: "here", uz: "bu yerda" },
          { en: "passport", uz: "pasport" },
          { en: "where", uz: "qayerda" },
          { en: "meat", uz: "go'sht" }
        ],
        questions: [
          { id: "p1a18q1", question: "", options: [
            { text: "I like comedy and action films.", correct: true },
            { text: "I don't like films.", correct: false },
            { text: "Films are boring.", correct: false },
            { text: "I like books.", correct: false }
          ]},
          { id: "p1a18q2", question: "", options: [
            { text: "I want to find a good job.", correct: true },
            { text: "I am a student.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I like studying.", correct: false }
          ]},
          { id: "p1a18q3", question: "", options: [
            { text: "Yes, I'd love to. Thank you.", correct: true },
            { text: "No, I am busy.", correct: false },
            { text: "I don't like coffee.", correct: false },
            { text: "Coffee is bad for health.", correct: false }
          ]},
          { id: "p1a18q4", question: "", options: [
            { text: "Yes, it's very close. Just five minutes' walk.", correct: true },
            { text: "No, it's far away.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The subway is new.", correct: false }
          ]},
          { id: "p1a18q5", question: "", options: [
            { text: "Go straight and turn right at the corner.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The police station is far.", correct: false },
            { text: "Take a taxi.", correct: false }
          ]},
          { id: "p1a18q6", question: "", options: [
            { text: "I have been working here for three years.", correct: true },
            { text: "I am a teacher.", correct: false },
            { text: "I like my job.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a18q7", question: "", options: [
            { text: "Yes, of course. Here it is.", correct: true },
            { text: "No, I don't have it.", correct: false },
            { text: "The passport is at home.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a18q8", question: "", options: [
            { text: "Yes, it's in the meat section.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "I don't like meat.", correct: false },
            { text: "The meat is expensive.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A19",
        title: "Part 1 — Audio 19",
        level: "A2",
        description: "Exercise nineteen. Sentences in different situations.",
        descriptionUz: "O'n to'qqizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio19.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Do you like sharing a bedroom with your sister?", uz: "Singlingiz bilan bitta xonani bo'lishishni yoqtirasizmi?", repeat: 2 },
          { speaker: "Speaker 2", text: "When can we practice together for the concert?", uz: "Konsertga qachon birga mashq qilamiz?", repeat: 2 },
          { speaker: "Speaker 3", text: "We'd like some chips with our burgers, please.", uz: "Burgerlarimiz bilan kartoshka fri xohlaymiz, iltimos.", repeat: 2 },
          { speaker: "Speaker 4", text: "Are you coming to tennis club with us on Friday?", uz: "Juma kuni biz bilan tennis klubiga kelasizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Let's go swimming as soon as we get to the lake.", uz: "Ko'lga yetib borishimiz bilan suzishga boramiz.", repeat: 2 },
          { speaker: "Speaker 6", text: "What's the matter?", uz: "Nima bo'ldi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Has she seen the doctor?", uz: "U shifokorga ko'rindimi?", repeat: 2 },
          { speaker: "Speaker 8", text: "I have got a temperature and a headache.", uz: "Menda harorat va bosh og'rig'i bor.", repeat: 2 }
        ],
        words: [
          { en: "sharing", uz: "bo'lishish" },
          { en: "bedroom", uz: "yotoqxona" },
          { en: "sister", uz: "singil/opa" },
          { en: "practice", uz: "mashq qilmoq" },
          { en: "together", uz: "birga" },
          { en: "concert", uz: "konsert" },
          { en: "chips", uz: "kartoshka fri" },
          { en: "burgers", uz: "burgerlar" },
          { en: "tennis club", uz: "tennis klubi" },
          { en: "Friday", uz: "juma" },
          { en: "swimming", uz: "suzish" },
          { en: "as soon as", uz: "bilan birga" },
          { en: "lake", uz: "ko'l" },
          { en: "matter", uz: "masala" },
          { en: "seen", uz: "ko'rgan" },
          { en: "doctor", uz: "shifokor" },
          { en: "temperature", uz: "harorat" },
          { en: "headache", uz: "bosh og'rig'i" }
        ],
        questions: [
          { id: "p1a19q1", question: "", options: [
            { text: "Yes, I like sharing with her. We are close.", correct: true },
            { text: "No, I want my own room.", correct: false },
            { text: "My sister is small.", correct: false },
            { text: "I don't have a sister.", correct: false }
          ]},
          { id: "p1a19q2", question: "", options: [
            { text: "We can practice on Saturday morning.", correct: true },
            { text: "I don't like concerts.", correct: false },
            { text: "The concert is boring.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a19q3", question: "", options: [
            { text: "Sure, anything else?", correct: true },
            { text: "We don't have chips.", correct: false },
            { text: "The burgers are cold.", correct: false },
            { text: "I don't like burgers.", correct: false }
          ]},
          { id: "p1a19q4", question: "", options: [
            { text: "Yes, I'd love to come.", correct: true },
            { text: "No, I don't like tennis.", correct: false },
            { text: "Friday is busy.", correct: false },
            { text: "I am not good at tennis.", correct: false }
          ]},
          { id: "p1a19q5", question: "", options: [
            { text: "Great idea! I love swimming.", correct: true },
            { text: "The lake is cold.", correct: false },
            { text: "I don't like swimming.", correct: false },
            { text: "I am tired.", correct: false }
          ]},
          { id: "p1a19q6", question: "", options: [
            { text: "I have a headache.", correct: true },
            { text: "I am fine.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a19q7", question: "", options: [
            { text: "Yes, she has. She is feeling better.", correct: true },
            { text: "No, she hasn't.", correct: false },
            { text: "She is at home.", correct: false },
            { text: "She is my sister.", correct: false }
          ]},
          { id: "p1a19q8", question: "", options: [
            { text: "You should see a doctor.", correct: true },
            { text: "That's great.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "You are healthy.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A20",
        title: "Part 1 — Audio 20",
        level: "A2",
        description: "Exercise twenty. Sentences in different situations.",
        descriptionUz: "Yigirmanchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio20.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "How did Kate break her arm?", uz: "Kate qo'lini qanday sindirdi?", repeat: 2 },
          { speaker: "Speaker 2", text: "Thanks for looking after me when I was ill.", uz: "Kasal bo'lganimda menga qaraganingiz uchun rahmat.", repeat: 2 },
          { speaker: "Speaker 3", text: "Do you like taking photos?", uz: "Suratga olishni yoqtirasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "I would like to join the music club.", uz: "Men musiqa klubiga qo'shilmoqchiman.", repeat: 2 },
          { speaker: "Speaker 5", text: "Do you ever draw pictures?", uz: "Hech qachon rasm chizganmisiz?", repeat: 2 },
          { speaker: "Speaker 6", text: "I love making friends.", uz: "Men do'stlar orttirishni yaxshi ko'raman.", repeat: 2 },
          { speaker: "Speaker 7", text: "Would you like to go camping this weekend?", uz: "Bu hafta oxirida campingga bormoqchimisiz?", repeat: 2 },
          { speaker: "Speaker 8", text: "Would you like to go to the cinema?", uz: "Kinoga bormoqchimisiz?", repeat: 2 }
        ],
        words: [
          { en: "how", uz: "qanday" },
          { en: "break", uz: "sindirmoq" },
          { en: "arm", uz: "qo'l" },
          { en: "thanks", uz: "rahmat" },
          { en: "looking after", uz: "qaramoq" },
          { en: "ill", uz: "kasal" },
          { en: "taking photos", uz: "suratga olmoq" },
          { en: "join", uz: "qo'shilmoq" },
          { en: "music club", uz: "musiqa klubi" },
          { en: "ever", uz: "hech qachon" },
          { en: "draw", uz: "chizmoq" },
          { en: "pictures", uz: "rasmlar" },
          { en: "making friends", uz: "do'stlar orttirmoq" },
          { en: "camping", uz: "camping" },
          { en: "weekend", uz: "hafta oxiri" },
          { en: "cinema", uz: "kino" }
        ],
        questions: [
          { id: "p1a20q1", question: "", options: [
            { text: "She fell off her bike.", correct: true },
            { text: "She broke her leg.", correct: false },
            { text: "She is at home.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a20q2", question: "", options: [
            { text: "You're welcome. I'm glad you're better.", correct: true },
            { text: "I don't like looking after people.", correct: false },
            { text: "You were very ill.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a20q3", question: "", options: [
            { text: "Yes, I love taking photos.", correct: true },
            { text: "No, I don't like photos.", correct: false },
            { text: "Photos are boring.", correct: false },
            { text: "I don't have a camera.", correct: false }
          ]},
          { id: "p1a20q4", question: "", options: [
            { text: "That's a great idea! You love music.", correct: true },
            { text: "The music club is boring.", correct: false },
            { text: "I don't like music.", correct: false },
            { text: "The club is expensive.", correct: false }
          ]},
          { id: "p1a20q5", question: "", options: [
            { text: "Yes, I sometimes draw pictures.", correct: true },
            { text: "No, I can't draw.", correct: false },
            { text: "Drawing is boring.", correct: false },
            { text: "I don't like art.", correct: false }
          ]},
          { id: "p1a20q6", question: "", options: [
            { text: "That's a good quality. Friends are important.", correct: true },
            { text: "Making friends is difficult.", correct: false },
            { text: "I don't have friends.", correct: false },
            { text: "Friends are not important.", correct: false }
          ]},
          { id: "p1a20q7", question: "", options: [
            { text: "Yes, I'd love to go camping.", correct: true },
            { text: "No, I don't like camping.", correct: false },
            { text: "The weather is bad.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a20q8", question: "", options: [
            { text: "Yes, I'd love to. What film is on?", correct: true },
            { text: "No, I don't like films.", correct: false },
            { text: "The cinema is far away.", correct: false },
            { text: "I am busy.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A21",
        title: "Part 1 — Audio 21",
        level: "A2",
        description: "Exercise twenty-one. Sentences in different situations.",
        descriptionUz: "Yigirma birinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio21.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Have you got another pencil?", uz: "Sizda boshqa qalam bormi?", repeat: 2 },
          { speaker: "Speaker 2", text: "What's the new student like?", uz: "Yangi o'quvchi qanday?", repeat: 2 },
          { speaker: "Speaker 3", text: "I can't open the window.", uz: "Men derazani ocha olmayman.", repeat: 2 },
          { speaker: "Speaker 4", text: "I like playing tennis at the weekend.", uz: "Men hafta oxirida tennis o'ynashni yaxshi ko'raman.", repeat: 2 },
          { speaker: "Speaker 5", text: "Be careful on that skateboard.", uz: "O'sha skeytbordda ehtiyot bo'ling.", repeat: 2 },
          { speaker: "Speaker 6", text: "Have you washed your hands?", uz: "Qo'llaringizni yuvdingizmi?", repeat: 2 },
          { speaker: "Speaker 7", text: "I've just burnt my foot.", uz: "Men hozirgina oyog'imni kuydirib oldim.", repeat: 2 },
          { speaker: "Speaker 8", text: "Can I drink this water?", uz: "Bu suvni ichsam maylimi?", repeat: 2 }
        ],
        words: [
          { en: "another", uz: "boshqa" },
          { en: "pencil", uz: "qalam" },
          { en: "new", uz: "yangi" },
          { en: "student", uz: "o'quvchi" },
          { en: "open", uz: "ochmoq" },
          { en: "window", uz: "deraza" },
          { en: "playing", uz: "o'ynamoq" },
          { en: "tennis", uz: "tennis" },
          { en: "weekend", uz: "hafta oxiri" },
          { en: "careful", uz: "ehtiyotkor" },
          { en: "skateboard", uz: "skeytbord" },
          { en: "washed", uz: "yuvdim" },
          { en: "hands", uz: "qo'llar" },
          { en: "burnt", uz: "kuydirdim" },
          { en: "foot", uz: "oyoq" },
          { en: "drink", uz: "ichmoq" },
          { en: "water", uz: "suv" }
        ],
        questions: [
          { id: "p1a21q1", question: "", options: [
            { text: "Yes, here you are.", correct: true },
            { text: "No, I don't have a pencil.", correct: false },
            { text: "The pencil is broken.", correct: false },
            { text: "I need a pen.", correct: false }
          ]},
          { id: "p1a21q2", question: "", options: [
            { text: "He is very friendly and smart.", correct: true },
            { text: "The student is at home.", correct: false },
            { text: "I don't know him.", correct: false },
            { text: "He is a new student.", correct: false }
          ]},
          { id: "p1a21q3", question: "", options: [
            { text: "Let me help you.", correct: true },
            { text: "The window is closed.", correct: false },
            { text: "It's hot today.", correct: false },
            { text: "I can't open it either.", correct: false }
          ]},
          { id: "p1a21q4", question: "", options: [
            { text: "That's great. I like tennis too.", correct: true },
            { text: "I don't like tennis.", correct: false },
            { text: "Tennis is boring.", correct: false },
            { text: "I am busy at the weekend.", correct: false }
          ]},
          { id: "p1a21q5", question: "", options: [
            { text: "Don't worry, I will be careful.", correct: true },
            { text: "I don't have a skateboard.", correct: false },
            { text: "Skateboarding is fun.", correct: false },
            { text: "I am not afraid.", correct: false }
          ]},
          { id: "p1a21q6", question: "", options: [
            { text: "Yes, I have. Look, they are clean.", correct: true },
            { text: "No, I haven't.", correct: false },
            { text: "I will wash them later.", correct: false },
            { text: "My hands are dirty.", correct: false }
          ]},
          { id: "p1a21q7", question: "", options: [
            { text: "Oh no! You should put some cold water on it.", correct: true },
            { text: "That's great.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "Your foot is fine.", correct: false }
          ]},
          { id: "p1a21q8", question: "", options: [
            { text: "Yes, of course. It's fresh.", correct: true },
            { text: "No, the water is dirty.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The water is cold.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A22",
        title: "Part 1 — Audio 22",
        level: "A2",
        description: "Exercise twenty-two. Sentences in different situations.",
        descriptionUz: "Yigirma ikkinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio22.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "We've already cleaned the kitchen.", uz: "Biz allaqachon oshxonani tozaladik.", repeat: 2 },
          { speaker: "Speaker 2", text: "Where are the coffee mugs?", uz: "Qahva krujkalari qayerda?", repeat: 2 },
          { speaker: "Speaker 3", text: "How much is it?", uz: "Bu qancha turadi?", repeat: 2 },
          { speaker: "Speaker 4", text: "It's warm today, isn't it?", uz: "Bugun iliq, to'g'rimi?", repeat: 2 },
          { speaker: "Speaker 5", text: "I've got a bad headache.", uz: "Menda qattiq bosh og'rig'i bor.", repeat: 2 },
          { speaker: "Speaker 6", text: "When are you coming back?", uz: "Qachon qaytasiz?", repeat: 2 },
          { speaker: "Speaker 7", text: "Let's meet at the cinema at half past seven.", uz: "Keling, kinoda yetti yarimda uchrashamiz.", repeat: 2 },
          { speaker: "Speaker 8", text: "How will you get there?", uz: "U yerga qanday borasiz?", repeat: 2 }
        ],
        words: [
          { en: "already", uz: "allaqachon" },
          { en: "cleaned", uz: "tozaladik" },
          { en: "kitchen", uz: "oshxona" },
          { en: "coffee mugs", uz: "qahva krujkalari" },
          { en: "how much", uz: "qancha" },
          { en: "warm", uz: "iliq" },
          { en: "today", uz: "bugun" },
          { en: "bad", uz: "qattiq" },
          { en: "headache", uz: "bosh og'rig'i" },
          { en: "coming back", uz: "qaytmoq" },
          { en: "meet", uz: "uchrashmoq" },
          { en: "cinema", uz: "kino" },
          { en: "half past seven", uz: "yetti yarim" },
          { en: "how", uz: "qanday" },
          { en: "get there", uz: "u yerga bormoq" }
        ],
        questions: [
          { id: "p1a22q1", question: "", options: [
            { text: "Great! The kitchen looks clean.", correct: true },
            { text: "The kitchen is dirty.", correct: false },
            { text: "I will clean it later.", correct: false },
            { text: "I don't like cleaning.", correct: false }
          ]},
          { id: "p1a22q2", question: "", options: [
            { text: "They are in the cupboard.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The mugs are dirty.", correct: false },
            { text: "I don't like coffee.", correct: false }
          ]},
          { id: "p1a22q3", question: "", options: [
            { text: "It's ten dollars.", correct: true },
            { text: "It's expensive.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "It's cheap.", correct: false }
          ]},
          { id: "p1a22q4", question: "", options: [
            { text: "Yes, it is. Let's go for a walk.", correct: true },
            { text: "No, it's cold.", correct: false },
            { text: "I like warm weather.", correct: false },
            { text: "The weather is bad.", correct: false }
          ]},
          { id: "p1a22q5", question: "", options: [
            { text: "You should take an aspirin.", correct: true },
            { text: "That's great.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "You are healthy.", correct: false }
          ]},
          { id: "p1a22q6", question: "", options: [
            { text: "I am coming back tomorrow.", correct: true },
            { text: "I am not coming back.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a22q7", question: "", options: [
            { text: "OK, see you there at half past seven.", correct: true },
            { text: "I don't like cinema.", correct: false },
            { text: "The cinema is far.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a22q8", question: "", options: [
            { text: "I will go by bus.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The cinema is far.", correct: false },
            { text: "I don't have a car.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A23",
        title: "Part 1 — Audio 23",
        level: "A2",
        description: "Exercise twenty-three. Sentences in different situations.",
        descriptionUz: "Yigirma uchinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio23.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What do you do on Sundays?", uz: "Yakshanba kunlari nima qilasiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "These shoes are too big.", uz: "Bu tuflilar juda katta.", repeat: 2 },
          { speaker: "Speaker 3", text: "How do you turn on this calculator?", uz: "Bu kalkulyatorni qanday yoqasiz?", repeat: 2 },
          { speaker: "Speaker 4", text: "How often do you do the shopping?", uz: "Qanchalik tez-tez xarid qilasiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "Why do you want to learn German?", uz: "Nega nemis tilini o'rganmoqchisiz?", repeat: 2 },
          { speaker: "Speaker 6", text: "Can I use your pen?", uz: "Qalamingizdan foydalansam maylimi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Would you like to go to the theatre?", uz: "Teatrga bormoqchimisiz?", repeat: 2 },
          { speaker: "Speaker 8", text: "When is the office open in the evening?", uz: "Ofis kechqurun qachon ochiq?", repeat: 2 }
        ],
        words: [
          { en: "Sundays", uz: "yakshanba kunlari" },
          { en: "shoes", uz: "tuflilar" },
          { en: "too big", uz: "juda katta" },
          { en: "turn on", uz: "yoqmoq" },
          { en: "calculator", uz: "kalkulyator" },
          { en: "how often", uz: "qanchalik tez-tez" },
          { en: "shopping", uz: "xarid qilish" },
          { en: "why", uz: "nega" },
          { en: "learn", uz: "o'rganmoq" },
          { en: "German", uz: "nemis tili" },
          { en: "use", uz: "foydalanmoq" },
          { en: "pen", uz: "qalam" },
          { en: "theatre", uz: "teatr" },
          { en: "office", uz: "ofis" },
          { en: "open", uz: "ochiq" },
          { en: "evening", uz: "kechqurun" }
        ],
        questions: [
          { id: "p1a23q1", question: "", options: [
            { text: "I usually relax and read books.", correct: true },
            { text: "I work on Sundays.", correct: false },
            { text: "I don't like Sundays.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a23q2", question: "", options: [
            { text: "You should try a smaller size.", correct: true },
            { text: "The shoes are nice.", correct: false },
            { text: "I like big shoes.", correct: false },
            { text: "The shoes are expensive.", correct: false }
          ]},
          { id: "p1a23q3", question: "", options: [
            { text: "Press the ON button.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The calculator is broken.", correct: false },
            { text: "Read the instructions.", correct: false }
          ]},
          { id: "p1a23q4", question: "", options: [
            { text: "I do the shopping once a week.", correct: true },
            { text: "I don't like shopping.", correct: false },
            { text: "I shop every day.", correct: false },
            { text: "Shopping is expensive.", correct: false }
          ]},
          { id: "p1a23q5", question: "", options: [
            { text: "Because I want to work in Germany.", correct: true },
            { text: "German is easy.", correct: false },
            { text: "I like languages.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a23q6", question: "", options: [
            { text: "Yes, of course. Here you are.", correct: true },
            { text: "No, I don't have a pen.", correct: false },
            { text: "The pen is broken.", correct: false },
            { text: "I need my pen.", correct: false }
          ]},
          { id: "p1a23q7", question: "", options: [
            { text: "Yes, I'd love to. What's on?", correct: true },
            { text: "No, I don't like theatre.", correct: false },
            { text: "The theatre is far.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a23q8", question: "", options: [
            { text: "It's open until 8 pm.", correct: true },
            { text: "The office is closed.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The office is far.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A24",
        title: "Part 1 — Audio 24",
        level: "A2",
        description: "Exercise twenty-four. Sentences in different situations.",
        descriptionUz: "Yigirma to'rtinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio24.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Good morning. Can I help you?", uz: "Xayrli tong. Yordam bera olamanmi?", repeat: 2 },
          { speaker: "Speaker 2", text: "What's the matter with Julie?", uz: "Juliyaga nima bo'ldi?", repeat: 2 },
          { speaker: "Speaker 3", text: "I've already made dinner.", uz: "Men allaqachon kechki ovqat tayyorladim.", repeat: 2 },
          { speaker: "Speaker 4", text: "That's $68, please. How are you paying?", uz: "68 dollar, iltimos. Qanday to'laysiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "What's your new jacket like?", uz: "Yangi kurtkangiz qanday?", repeat: 2 },
          { speaker: "Speaker 6", text: "How is your mother?", uz: "Onangiz qalay?", repeat: 2 },
          { speaker: "Speaker 7", text: "Tom, this is my wife, Penny.", uz: "Tom, bu mening xotinim Penni.", repeat: 2 },
          { speaker: "Speaker 8", text: "When can we go shopping?", uz: "Qachon xarid qilishga boramiz?", repeat: 2 }
        ],
        words: [
          { en: "good morning", uz: "xayrli tong" },
          { en: "help", uz: "yordam bermoq" },
          { en: "matter", uz: "masala" },
          { en: "already", uz: "allaqachon" },
          { en: "made", uz: "tayyorladim" },
          { en: "dinner", uz: "kechki ovqat" },
          { en: "paying", uz: "to'lamoq" },
          { en: "new", uz: "yangi" },
          { en: "jacket", uz: "kurtka" },
          { en: "mother", uz: "ona" },
          { en: "wife", uz: "xotin" },
          { en: "shopping", uz: "xarid qilish" }
        ],
        questions: [
          { id: "p1a24q1", question: "", options: [
            { text: "Yes, I'm looking for a jacket.", correct: true },
            { text: "No, I don't need help.", correct: false },
            { text: "I am just looking.", correct: false },
            { text: "Goodbye.", correct: false }
          ]},
          { id: "p1a24q2", question: "", options: [
            { text: "She is not feeling well.", correct: true },
            { text: "Julie is at home.", correct: false },
            { text: "I don't know Julie.", correct: false },
            { text: "Julie is my sister.", correct: false }
          ]},
          { id: "p1a24q3", question: "", options: [
            { text: "Great! Let's eat.", correct: true },
            { text: "I don't like dinner.", correct: false },
            { text: "I am not hungry.", correct: false },
            { text: "The dinner is cold.", correct: false }
          ]},
          { id: "p1a24q4", question: "", options: [
            { text: "I will pay by card.", correct: true },
            { text: "I don't have money.", correct: false },
            { text: "That's expensive.", correct: false },
            { text: "I will pay cash.", correct: false }
          ]},
          { id: "p1a24q5", question: "", options: [
            { text: "It's very nice. I like the colour.", correct: true },
            { text: "The jacket is expensive.", correct: false },
            { text: "I don't like jackets.", correct: false },
            { text: "It's old.", correct: false }
          ]},
          { id: "p1a24q6", question: "", options: [
            { text: "She is fine, thank you.", correct: true },
            { text: "My mother is at home.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "She is a teacher.", correct: false }
          ]},
          { id: "p1a24q7", question: "", options: [
            { text: "Nice to meet you, Penny.", correct: true },
            { text: "I don't know Penny.", correct: false },
            { text: "Penny is my sister.", correct: false },
            { text: "Hello, Tom.", correct: false }
          ]},
          { id: "p1a24q8", question: "", options: [
            { text: "We can go on Saturday.", correct: true },
            { text: "I don't like shopping.", correct: false },
            { text: "The shops are closed.", correct: false },
            { text: "I am busy.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A25",
        title: "Part 1 — Audio 25",
        level: "A2",
        description: "Exercise twenty-five. Sentences in different situations.",
        descriptionUz: "Yigirma beshinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio25.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Let's have a cup of coffee.", uz: "Keling, bir piyola qahva ichamiz.", repeat: 2 },
          { speaker: "Speaker 2", text: "Do you like jazz music?", uz: "Jazz musiqasini yoqtirasizmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "I'm sorry I'm late.", uz: "Kechikkanim uchun uzr.", repeat: 2 },
          { speaker: "Speaker 4", text: "Will the plane arrive soon?", uz: "Samolyot tez orada yetib keladimi?", repeat: 2 },
          { speaker: "Speaker 5", text: "That's really kind of you.", uz: "Bu sizdan juda mehribonlik.", repeat: 2 },
          { speaker: "Speaker 6", text: "What does that mean?", uz: "Bu nima degani?", repeat: 2 },
          { speaker: "Speaker 7", text: "I can't lend you any money.", uz: "Men sizga pul bera olmayman.", repeat: 2 },
          { speaker: "Speaker 8", text: "Did you enjoy the film?", uz: "Film sizga yoqdimi?", repeat: 2 }
        ],
        words: [
          { en: "cup of coffee", uz: "bir piyola qahva" },
          { en: "jazz", uz: "jazz" },
          { en: "music", uz: "musiqa" },
          { en: "sorry", uz: "uzr" },
          { en: "late", uz: "kech" },
          { en: "plane", uz: "samolyot" },
          { en: "arrive", uz: "yetib kelmoq" },
          { en: "soon", uz: "tez orada" },
          { en: "kind", uz: "mehribon" },
          { en: "mean", uz: "anglatmoq" },
          { en: "lend", uz: "qarz bermoq" },
          { en: "money", uz: "pul" },
          { en: "enjoy", uz: "zavqlanmoq" },
          { en: "film", uz: "film" }
        ],
        questions: [
          { id: "p1a25q1", question: "", options: [
            { text: "Good idea. I'd love some coffee.", correct: true },
            { text: "I don't like coffee.", correct: false },
            { text: "Coffee is bad for health.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a25q2", question: "", options: [
            { text: "Yes, I love jazz. It's relaxing.", correct: true },
            { text: "No, I don't like music.", correct: false },
            { text: "Jazz is boring.", correct: false },
            { text: "I prefer rock.", correct: false }
          ]},
          { id: "p1a25q3", question: "", options: [
            { text: "That's OK. Don't worry.", correct: true },
            { text: "You are always late.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "Please be on time.", correct: false }
          ]},
          { id: "p1a25q4", question: "", options: [
            { text: "Yes, it will arrive in ten minutes.", correct: true },
            { text: "The plane is late.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The plane is cancelled.", correct: false }
          ]},
          { id: "p1a25q5", question: "", options: [
            { text: "You're welcome. It's my pleasure.", correct: true },
            { text: "I don't like helping.", correct: false },
            { text: "It's nothing.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a25q6", question: "", options: [
            { text: "It means 'hello' in English.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "It's a difficult word.", correct: false },
            { text: "It's not important.", correct: false }
          ]},
          { id: "p1a25q7", question: "", options: [
            { text: "That's OK. I understand.", correct: true },
            { text: "You should lend me money.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "I don't need money.", correct: false }
          ]},
          { id: "p1a25q8", question: "", options: [
            { text: "Yes, I really enjoyed it.", correct: true },
            { text: "No, the film was boring.", correct: false },
            { text: "I didn't watch it.", correct: false },
            { text: "The film was long.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A26",
        title: "Part 1 — Audio 26",
        level: "A2",
        description: "Exercise twenty-six. Sentences in different situations.",
        descriptionUz: "Yigirma oltinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio26.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Nice to see you again.", uz: "Sizni yana ko'rganimdan xursandman.", repeat: 2 },
          { speaker: "Speaker 2", text: "Hurry up or we'll be late.", uz: "Shoshiling, aks holda kechikamiz.", repeat: 2 },
          { speaker: "Speaker 3", text: "Dinner is ready.", uz: "Kechki ovqat tayyor.", repeat: 2 },
          { speaker: "Speaker 4", text: "I've lost my wallet.", uz: "Men hamyonimni yo'qotib qo'ydim.", repeat: 2 },
          { speaker: "Speaker 5", text: "Hello, this is 245-6780.", uz: "Salom, bu 245-6780.", repeat: 2 },
          { speaker: "Speaker 6", text: "I'm going to have a party on Saturday.", uz: "Men shanba kuni ziyofat o'tkazmoqchiman.", repeat: 2 },
          { speaker: "Speaker 7", text: "What do I do at the traffic lights?", uz: "Svetoforda nima qilishim kerak?", repeat: 2 },
          { speaker: "Speaker 8", text: "I'll take these grapes, please.", uz: "Men bu uzumlarni olaman, iltimos.", repeat: 2 }
        ],
        words: [
          { en: "nice", uz: "yoqimli" },
          { en: "see", uz: "ko'rmoq" },
          { en: "again", uz: "yana" },
          { en: "hurry up", uz: "shoshilmoq" },
          { en: "late", uz: "kech" },
          { en: "dinner", uz: "kechki ovqat" },
          { en: "ready", uz: "tayyor" },
          { en: "lost", uz: "yo'qotdim" },
          { en: "wallet", uz: "hamyon" },
          { en: "hello", uz: "salom" },
          { en: "party", uz: "ziyofat" },
          { en: "Saturday", uz: "shanba" },
          { en: "traffic lights", uz: "svetofor" },
          { en: "grapes", uz: "uzumlar" }
        ],
        questions: [
          { id: "p1a26q1", question: "", options: [
            { text: "Nice to see you too!", correct: true },
            { text: "I don't know you.", correct: false },
            { text: "Goodbye.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a26q2", question: "", options: [
            { text: "OK, I'm coming.", correct: true },
            { text: "I am not ready.", correct: false },
            { text: "We are not late.", correct: false },
            { text: "I don't want to go.", correct: false }
          ]},
          { id: "p1a26q3", question: "", options: [
            { text: "Great! I'm hungry.", correct: true },
            { text: "I don't like dinner.", correct: false },
            { text: "I am not hungry.", correct: false },
            { text: "The dinner is cold.", correct: false }
          ]},
          { id: "p1a26q4", question: "", options: [
            { text: "Oh no! You should look for it.", correct: true },
            { text: "That's great.", correct: false },
            { text: "I don't have a wallet.", correct: false },
            { text: "You are careless.", correct: false }
          ]},
          { id: "p1a26q5", question: "", options: [
            { text: "Hello, who is speaking?", correct: true },
            { text: "I don't know this number.", correct: false },
            { text: "Wrong number.", correct: false },
            { text: "I will call later.", correct: false }
          ]},
          { id: "p1a26q6", question: "", options: [
            { text: "That sounds great! I'll be there.", correct: true },
            { text: "I don't like parties.", correct: false },
            { text: "Saturday is busy.", correct: false },
            { text: "I am not coming.", correct: false }
          ]},
          { id: "p1a26q7", question: "", options: [
            { text: "You should stop at the red light.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The traffic lights are broken.", correct: false },
            { text: "You should go fast.", correct: false }
          ]},
          { id: "p1a26q8", question: "", options: [
            { text: "Here you are. That's $2.", correct: true },
            { text: "The grapes are expensive.", correct: false },
            { text: "I don't like grapes.", correct: false },
            { text: "We don't have grapes.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A27",
        title: "Part 1 — Audio 27",
        level: "A2",
        description: "Exercise twenty-seven. Sentences in different situations.",
        descriptionUz: "Yigirma yettinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio27.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What colour will you paint the room?", uz: "Xonani qanday rangga bo'yaysiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "Please answer the phone.", uz: "Iltimos, telefonga javob bering.", repeat: 2 },
          { speaker: "Speaker 3", text: "Would you prefer lemonade or orange juice?", uz: "Limonad yoki apelsin sharbatini afzal ko'rasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "The 9.15 train's late again.", uz: "9:15 poyezdi yana kechikmoqda.", repeat: 2 },
          { speaker: "Speaker 5", text: "Can you help me with my homework?", uz: "Uy vazifamda yordam bera olasizmi?", repeat: 2 },
          { speaker: "Speaker 6", text: "I thought the play was very boring.", uz: "Menimcha, spektakl juda zerikarli edi.", repeat: 2 },
          { speaker: "Speaker 7", text: "Whose CD are they playing?", uz: "Ular kimning diskini qo'yishyapti?", repeat: 2 },
          { speaker: "Speaker 8", text: "Did you enjoy that pizza?", uz: "O'sha pitsa sizga yoqdimi?", repeat: 2 }
        ],
        words: [
          { en: "what colour", uz: "qanday rang" },
          { en: "paint", uz: "bo'yamoq" },
          { en: "room", uz: "xona" },
          { en: "answer", uz: "javob bermoq" },
          { en: "phone", uz: "telefon" },
          { en: "prefer", uz: "afzal ko'rmoq" },
          { en: "lemonade", uz: "limonad" },
          { en: "orange juice", uz: "apelsin sharbati" },
          { en: "train", uz: "poyezd" },
          { en: "late", uz: "kech" },
          { en: "again", uz: "yana" },
          { en: "help", uz: "yordam bermoq" },
          { en: "homework", uz: "uy vazifasi" },
          { en: "thought", uz: "o'yladim" },
          { en: "play", uz: "spektakl" },
          { en: "boring", uz: "zerikarli" },
          { en: "whose", uz: "kimning" },
          { en: "CD", uz: "disk" },
          { en: "playing", uz: "qo'ymoq" },
          { en: "enjoy", uz: "zavqlanmoq" },
          { en: "pizza", uz: "pitsa" }
        ],
        questions: [
          { id: "p1a27q1", question: "", options: [
            { text: "I will paint it light blue.", correct: true },
            { text: "I don't like painting.", correct: false },
            { text: "The room is big.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a27q2", question: "", options: [
            { text: "OK, I'll answer it.", correct: true },
            { text: "The phone is broken.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I don't want to.", correct: false }
          ]},
          { id: "p1a27q3", question: "", options: [
            { text: "I'd prefer orange juice, please.", correct: true },
            { text: "I don't like drinks.", correct: false },
            { text: "Both are bad.", correct: false },
            { text: "I am not thirsty.", correct: false }
          ]},
          { id: "p1a27q4", question: "", options: [
            { text: "Again? That's terrible.", correct: true },
            { text: "The train is on time.", correct: false },
            { text: "I don't take trains.", correct: false },
            { text: "The train is fast.", correct: false }
          ]},
          { id: "p1a27q5", question: "", options: [
            { text: "Sure, what do you need help with?", correct: true },
            { text: "No, I am busy.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "Do it yourself.", correct: false }
          ]},
          { id: "p1a27q6", question: "", options: [
            { text: "I agree. It was very boring.", correct: true },
            { text: "The play was great.", correct: false },
            { text: "I don't like plays.", correct: false },
            { text: "I didn't watch it.", correct: false }
          ]},
          { id: "p1a27q7", question: "", options: [
            { text: "They are playing my CD.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The CD is new.", correct: false },
            { text: "I don't like this music.", correct: false }
          ]},
          { id: "p1a27q8", question: "", options: [
            { text: "Yes, it was delicious.", correct: true },
            { text: "No, the pizza was cold.", correct: false },
            { text: "I don't like pizza.", correct: false },
            { text: "I didn't eat it.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A28",
        title: "Part 1 — Audio 28",
        level: "A2",
        description: "Exercise twenty-eight. Sentences in different situations.",
        descriptionUz: "Yigirma sakkizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio28.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Who's that boy over there?", uz: "Ana u yerdagi bola kim?", repeat: 2 },
          { speaker: "Speaker 2", text: "Those girls are very good at dancing.", uz: "O'sha qizlar raqs tushishda juda yaxshi.", repeat: 2 },
          { speaker: "Speaker 3", text: "When's Monica arriving?", uz: "Monika qachon yetib keladi?", repeat: 2 },
          { speaker: "Speaker 4", text: "What was the dinosaur film like?", uz: "Dinozavr haqidagi film qanday edi?", repeat: 2 },
          { speaker: "Speaker 5", text: "I don't know your email address.", uz: "Men sizning elektron pochta manzilingizni bilmayman.", repeat: 2 },
          { speaker: "Speaker 6", text: "Why don't we go windsurfing today?", uz: "Nega bugun windsurfingga bormaymiz?", repeat: 2 },
          { speaker: "Speaker 7", text: "Shall we buy these earrings for mum?", uz: "Onamga bu ziraklarni sotib olamizmi?", repeat: 2 },
          { speaker: "Speaker 8", text: "Sorry, I can't play volleyball with you.", uz: "Kechirasiz, siz bilan voleybol o'ynay olmayman.", repeat: 2 }
        ],
        words: [
          { en: "who", uz: "kim" },
          { en: "boy", uz: "bola" },
          { en: "over there", uz: "ana u yerda" },
          { en: "girls", uz: "qizlar" },
          { en: "good at", uz: "yaxshi" },
          { en: "dancing", uz: "raqs tushish" },
          { en: "arriving", uz: "yetib kelmoq" },
          { en: "dinosaur", uz: "dinozavr" },
          { en: "film", uz: "film" },
          { en: "email address", uz: "elektron pochta manzili" },
          { en: "windsurfing", uz: "windsurfing" },
          { en: "buy", uz: "sotib olmoq" },
          { en: "earrings", uz: "ziraklar" },
          { en: "mum", uz: "ona" },
          { en: "play", uz: "o'ynamoq" },
          { en: "volleyball", uz: "voleybol" }
        ],
        questions: [
          { id: "p1a28q1", question: "", options: [
            { text: "That's my brother, Tom.", correct: true },
            { text: "I don't know him.", correct: false },
            { text: "He is a student.", correct: false },
            { text: "He is my friend.", correct: false }
          ]},
          { id: "p1a28q2", question: "", options: [
            { text: "Yes, they are excellent dancers.", correct: true },
            { text: "No, they are bad at dancing.", correct: false },
            { text: "I don't know them.", correct: false },
            { text: "They are my sisters.", correct: false }
          ]},
          { id: "p1a28q3", question: "", options: [
            { text: "She is arriving tomorrow morning.", correct: true },
            { text: "Monica is at home.", correct: false },
            { text: "I don't know Monica.", correct: false },
            { text: "She is not coming.", correct: false }
          ]},
          { id: "p1a28q4", question: "", options: [
            { text: "It was really exciting.", correct: true },
            { text: "The film was boring.", correct: false },
            { text: "I don't like films.", correct: false },
            { text: "I didn't watch it.", correct: false }
          ]},
          { id: "p1a28q5", question: "", options: [
            { text: "It's john@email.com.", correct: true },
            { text: "I don't have an email.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "Email is not important.", correct: false }
          ]},
          { id: "p1a28q6", question: "", options: [
            { text: "That's a great idea! Let's go.", correct: true },
            { text: "I don't like windsurfing.", correct: false },
            { text: "The weather is bad.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a28q7", question: "", options: [
            { text: "Yes, she will love them.", correct: true },
            { text: "No, she doesn't like earrings.", correct: false },
            { text: "The earrings are expensive.", correct: false },
            { text: "I don't like shopping.", correct: false }
          ]},
          { id: "p1a28q8", question: "", options: [
            { text: "That's OK. Maybe next time.", correct: true },
            { text: "You are lazy.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "You don't like me.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A29",
        title: "Part 1 — Audio 29",
        level: "A2",
        description: "Exercise twenty-nine. Sentences in different situations.",
        descriptionUz: "Yigirma to'qqizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio29.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "It's June 20th today.", uz: "Bugun 20-iyun.", repeat: 2 },
          { speaker: "Speaker 2", text: "The film was so funny.", uz: "Film juda kulgili edi.", repeat: 2 },
          { speaker: "Speaker 3", text: "What's in Lisa's hand?", uz: "Lizaning qo'lida nima bor?", repeat: 2 },
          { speaker: "Speaker 4", text: "What's happened to Martin?", uz: "Martinga nima bo'ldi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Can we go fishing this weekend?", uz: "Bu hafta oxirida baliq ovlashga borsak bo'ladimi?", repeat: 2 },
          { speaker: "Speaker 6", text: "Did you enjoy doing the school quiz?", uz: "Maktab viktorinasida qatnashish sizga yoqdimi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Let's buy this pink purse for mum.", uz: "Keling, onamga bu pushti hamyonni sotib olamiz.", repeat: 2 },
          { speaker: "Speaker 8", text: "How much are those socks, please?", uz: "O'sha paypoqlar qancha turadi, iltimos?", repeat: 2 }
        ],
        words: [
          { en: "June", uz: "iyun" },
          { en: "today", uz: "bugun" },
          { en: "film", uz: "film" },
          { en: "funny", uz: "kulgili" },
          { en: "hand", uz: "qo'l" },
          { en: "happened", uz: "bo'ldi" },
          { en: "fishing", uz: "baliq ovlash" },
          { en: "weekend", uz: "hafta oxiri" },
          { en: "enjoy", uz: "zavqlanmoq" },
          { en: "school quiz", uz: "maktab viktorinasi" },
          { en: "buy", uz: "sotib olmoq" },
          { en: "pink", uz: "pushti" },
          { en: "purse", uz: "hamyon" },
          { en: "mum", uz: "ona" },
          { en: "how much", uz: "qancha" },
          { en: "socks", uz: "paypoqlar" }
        ],
        questions: [
          { id: "p1a29q1", question: "", options: [
            { text: "Oh, it's my birthday today!", correct: true },
            { text: "June is a summer month.", correct: false },
            { text: "I don't know the date.", correct: false },
            { text: "Today is Monday.", correct: false }
          ]},
          { id: "p1a29q2", question: "", options: [
            { text: "Yes, I laughed a lot.", correct: true },
            { text: "No, the film was boring.", correct: false },
            { text: "I don't like films.", correct: false },
            { text: "I didn't watch it.", correct: false }
          ]},
          { id: "p1a29q3", question: "", options: [
            { text: "She is holding a book.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "Her hand is empty.", correct: false },
            { text: "She is holding a pen.", correct: false }
          ]},
          { id: "p1a29q4", question: "", options: [
            { text: "He broke his leg.", correct: true },
            { text: "Martin is at home.", correct: false },
            { text: "I don't know Martin.", correct: false },
            { text: "Martin is my brother.", correct: false }
          ]},
          { id: "p1a29q5", question: "", options: [
            { text: "Yes, that's a great idea.", correct: true },
            { text: "No, I don't like fishing.", correct: false },
            { text: "The weather is bad.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a29q6", question: "", options: [
            { text: "Yes, it was fun.", correct: true },
            { text: "No, it was boring.", correct: false },
            { text: "I didn't participate.", correct: false },
            { text: "The quiz was difficult.", correct: false }
          ]},
          { id: "p1a29q7", question: "", options: [
            { text: "Good idea. She will love it.", correct: true },
            { text: "No, she doesn't like purses.", correct: false },
            { text: "The purse is expensive.", correct: false },
            { text: "I don't like shopping.", correct: false }
          ]},
          { id: "p1a29q8", question: "", options: [
            { text: "They are $5 a pair.", correct: true },
            { text: "The socks are expensive.", correct: false },
            { text: "We don't have socks.", correct: false },
            { text: "I don't like socks.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A30",
        title: "Part 1 — Audio 30",
        level: "A2",
        description: "Exercise thirty. Sentences in different situations.",
        descriptionUz: "O'ttizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio30.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What was Irene's party like?", uz: "Irenaning ziyofati qanday edi?", repeat: 2 },
          { speaker: "Speaker 2", text: "Send me a text message tomorrow.", uz: "Ertaga menga xabar yuboring.", repeat: 2 },
          { speaker: "Speaker 3", text: "Whose pencil case is this?", uz: "Bu kimning qalamdonasi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Have you ever been to America?", uz: "Amerikada hech bo'lganmisiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "I've got to tidy up my room.", uz: "Men xonamni yig'ishtirishim kerak.", repeat: 2 },
          { speaker: "Speaker 6", text: "I'm very interested in motorbikes.", uz: "Men mototsikllarga juda qiziqaman.", repeat: 2 },
          { speaker: "Speaker 7", text: "Can I watch my new laptop now?", uz: "Hozir yangi noutbukimni ko'rsam maylimi?", repeat: 2 },
          { speaker: "Speaker 8", text: "We have to go home now.", uz: "Biz hozir uyga ketishimiz kerak.", repeat: 2 }
        ],
        words: [
          { en: "party", uz: "ziyofat" },
          { en: "send", uz: "yubormoq" },
          { en: "text message", uz: "xabar" },
          { en: "tomorrow", uz: "ertaga" },
          { en: "whose", uz: "kimning" },
          { en: "pencil case", uz: "qalamdon" },
          { en: "ever", uz: "hech qachon" },
          { en: "America", uz: "Amerika" },
          { en: "tidy up", uz: "yig'ishtirmoq" },
          { en: "room", uz: "xona" },
          { en: "interested in", uz: "qiziqmoq" },
          { en: "motorbikes", uz: "mototsikllar" },
          { en: "watch", uz: "ko'rmoq" },
          { en: "new", uz: "yangi" },
          { en: "laptop", uz: "noutbuk" },
          { en: "go home", uz: "uyga ketmoq" }
        ],
        questions: [
          { id: "p1a30q1", question: "", options: [
            { text: "It was fantastic! Everyone had fun.", correct: true },
            { text: "The party was boring.", correct: false },
            { text: "I didn't go to the party.", correct: false },
            { text: "I don't know Irene.", correct: false }
          ]},
          { id: "p1a30q2", question: "", options: [
            { text: "OK, I will send it tomorrow.", correct: true },
            { text: "I don't have a phone.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a30q3", question: "", options: [
            { text: "It's my pencil case.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The pencil case is new.", correct: false },
            { text: "It's not mine.", correct: false }
          ]},
          { id: "p1a30q4", question: "", options: [
            { text: "Yes, I have been there twice.", correct: true },
            { text: "No, I have never been there.", correct: false },
            { text: "I don't like America.", correct: false },
            { text: "America is far away.", correct: false }
          ]},
          { id: "p1a30q5", question: "", options: [
            { text: "OK, I will help you.", correct: true },
            { text: "Your room is clean.", correct: false },
            { text: "I don't like cleaning.", correct: false },
            { text: "You are lazy.", correct: false }
          ]},
          { id: "p1a30q6", question: "", options: [
            { text: "Really? That's interesting.", correct: true },
            { text: "I don't like motorbikes.", correct: false },
            { text: "Motorbikes are dangerous.", correct: false },
            { text: "I prefer cars.", correct: false }
          ]},
          { id: "p1a30q7", question: "", options: [
            { text: "Yes, of course. It's yours.", correct: true },
            { text: "No, you can't.", correct: false },
            { text: "The laptop is broken.", correct: false },
            { text: "I am using it.", correct: false }
          ]},
          { id: "p1a30q8", question: "", options: [
            { text: "OK, let's go. It's late.", correct: true },
            { text: "No, stay a little longer.", correct: false },
            { text: "I am not ready.", correct: false },
            { text: "Where are we going?", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A31",
        title: "Part 1 — Audio 31",
        level: "A2",
        description: "Exercise thirty-one. Sentences in different situations.",
        descriptionUz: "O'ttiz birinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio31.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "I'm sorry for saying that, Mick.", uz: "Buni aytganim uchun uzr, Mik.", repeat: 2 },
          { speaker: "Speaker 2", text: "Would you like to walk down to the river?", uz: "Daryo bo'ylab sayr qilishni xohlaysizmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "What do you think about the new science teacher?", uz: "Yangi fan o'qituvchisi haqida nima deb o'ylaysiz?", repeat: 2 },
          { speaker: "Speaker 4", text: "Look at this picture of an electric guitar.", uz: "Bu elektr gitara rasmini qarang.", repeat: 2 },
          { speaker: "Speaker 5", text: "What did you think of the film?", uz: "Film haqida nima deb o'ylaysiz?", repeat: 2 },
          { speaker: "Speaker 6", text: "Have you got another pencil?", uz: "Sizda boshqa qalam bormi?", repeat: 2 },
          { speaker: "Speaker 7", text: "What's the new student like?", uz: "Yangi o'quvchi qanday?", repeat: 2 },
          { speaker: "Speaker 8", text: "I can't open the window.", uz: "Men derazani ocha olmayman.", repeat: 2 }
        ],
        words: [
          { en: "sorry", uz: "uzr" },
          { en: "saying", uz: "aytmoq" },
          { en: "walk down", uz: "sayr qilmoq" },
          { en: "river", uz: "daryo" },
          { en: "think about", uz: "haqida o'ylamoq" },
          { en: "new", uz: "yangi" },
          { en: "science", uz: "fan" },
          { en: "teacher", uz: "o'qituvchi" },
          { en: "look at", uz: "qaramoq" },
          { en: "picture", uz: "rasm" },
          { en: "electric guitar", uz: "elektr gitara" },
          { en: "film", uz: "film" },
          { en: "another", uz: "boshqa" },
          { en: "pencil", uz: "qalam" },
          { en: "student", uz: "o'quvchi" },
          { en: "open", uz: "ochmoq" },
          { en: "window", uz: "deraza" }
        ],
        questions: [
          { id: "p1a31q1", question: "", options: [
            { text: "That's OK, don't worry.", correct: true },
            { text: "I am angry.", correct: false },
            { text: "You are always rude.", correct: false },
            { text: "I don't know you.", correct: false }
          ]},
          { id: "p1a31q2", question: "", options: [
            { text: "Yes, that's a great idea.", correct: true },
            { text: "No, it's cold.", correct: false },
            { text: "I don't like walking.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a31q3", question: "", options: [
            { text: "I think he is very good.", correct: true },
            { text: "I don't know him.", correct: false },
            { text: "He is too strict.", correct: false },
            { text: "I don't like science.", correct: false }
          ]},
          { id: "p1a31q4", question: "", options: [
            { text: "That's a beautiful guitar.", correct: true },
            { text: "I don't like guitars.", correct: false },
            { text: "The picture is old.", correct: false },
            { text: "I can't play guitar.", correct: false }
          ]},
          { id: "p1a31q5", question: "", options: [
            { text: "It was great!", correct: true },
            { text: "It was boring.", correct: false },
            { text: "I didn't watch it.", correct: false },
            { text: "I don't like films.", correct: false }
          ]},
          { id: "p1a31q6", question: "", options: [
            { text: "Yes, here you are.", correct: true },
            { text: "No, I don't have any.", correct: false },
            { text: "The pencil is broken.", correct: false },
            { text: "I need a pen.", correct: false }
          ]},
          { id: "p1a31q7", question: "", options: [
            { text: "He is very friendly and smart.", correct: true },
            { text: "The student is at home.", correct: false },
            { text: "I don't know him.", correct: false },
            { text: "He is a new student.", correct: false }
          ]},
          { id: "p1a31q8", question: "", options: [
            { text: "Let me help you.", correct: true },
            { text: "The window is closed.", correct: false },
            { text: "It's hot today.", correct: false },
            { text: "I can't open it either.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A32",
        title: "Part 1 — Audio 32",
        level: "A2",
        description: "Exercise thirty-two. Sentences in different situations.",
        descriptionUz: "O'ttiz ikkinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio32.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Did all children take part in the competition?", uz: "Barcha bolalar musobaqada qatnashdimi?", repeat: 2 },
          { speaker: "Speaker 2", text: "What is your plan for tonight?", uz: "Bugun kechqurun uchun rejangiz nima?", repeat: 2 },
          { speaker: "Speaker 3", text: "Would you like cake?", uz: "Tort xohlaysizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Who is the best reader in your class?", uz: "Sinfingizda eng yaxshi o'quvchi kim?", repeat: 2 },
          { speaker: "Speaker 5", text: "I'm sorry for keeping you waiting for such a long time.", uz: "Sizni shuncha vaqt kutdirganim uchun uzr so'rayman.", repeat: 2 },
          { speaker: "Speaker 6", text: "Susan, why didn't you go to the cinema with us?", uz: "Syuzan, nega biz bilan kinoga bormadingiz?", repeat: 2 },
          { speaker: "Speaker 7", text: "When are you leaving?", uz: "Qachon ketyapsiz?", repeat: 2 },
          { speaker: "Speaker 8", text: "I'm flying to New York tomorrow.", uz: "Men ertaga Nyu-Yorkka uchyapman.", repeat: 2 }
        ],
        words: [
          { en: "all", uz: "barcha" },
          { en: "children", uz: "bolalar" },
          { en: "take part", uz: "qatnashmoq" },
          { en: "competition", uz: "musobaqa" },
          { en: "plan", uz: "reja" },
          { en: "tonight", uz: "bugun kechqurun" },
          { en: "cake", uz: "tort" },
          { en: "best", uz: "eng yaxshi" },
          { en: "reader", uz: "o'quvchi" },
          { en: "class", uz: "sinf" },
          { en: "sorry", uz: "uzr" },
          { en: "keeping", uz: "kutdirmoq" },
          { en: "waiting", uz: "kutmoq" },
          { en: "long time", uz: "uzoq vaqt" },
          { en: "why", uz: "nega" },
          { en: "cinema", uz: "kino" },
          { en: "leaving", uz: "ketmoq" },
          { en: "flying", uz: "uchmoq" },
          { en: "New York", uz: "Nyu-York" },
          { en: "tomorrow", uz: "ertaga" }
        ],
        questions: [
          { id: "p1a32q1", question: "", options: [
            { text: "Yes, all children took part.", correct: true },
            { text: "No, only some children.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The competition was boring.", correct: false }
          ]},
          { id: "p1a32q2", question: "", options: [
            { text: "I am going to the cinema.", correct: true },
            { text: "I don't have plans.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I am staying at home.", correct: false }
          ]},
          { id: "p1a32q3", question: "", options: [
            { text: "Yes, please. I love cake.", correct: true },
            { text: "No, I don't like cake.", correct: false },
            { text: "The cake is cold.", correct: false },
            { text: "I am not hungry.", correct: false }
          ]},
          { id: "p1a32q4", question: "", options: [
            { text: "Mary is the best reader in our class.", correct: true },
            { text: "I am a student.", correct: false },
            { text: "The class is big.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a32q5", question: "", options: [
            { text: "It's OK, don't worry.", correct: true },
            { text: "You are late again.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "Please close the door.", correct: false }
          ]},
          { id: "p1a32q6", question: "", options: [
            { text: "I was busy with my homework.", correct: true },
            { text: "I don't like cinema.", correct: false },
            { text: "The film was boring.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a32q7", question: "", options: [
            { text: "I am leaving tomorrow.", correct: true },
            { text: "I am not leaving.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a32q8", question: "", options: [
            { text: "Have a good flight!", correct: true },
            { text: "That's great.", correct: false },
            { text: "I don't like flying.", correct: false },
            { text: "New York is far.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A33",
        title: "Part 1 — Audio 33",
        level: "A2",
        description: "Exercise thirty-three. Sentences in different situations.",
        descriptionUz: "O'ttiz uchinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio33.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What are John and Mary like?", uz: "Jon va Meri qanday odamlar?", repeat: 2 },
          { speaker: "Speaker 2", text: "Why are you learning English?", uz: "Nega ingliz tilini o'rganyapsiz?", repeat: 2 },
          { speaker: "Speaker 3", text: "Why is he always late for the first lesson?", uz: "Nega u doim birinchi darsga kechikadi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Here is your pen. Thank you.", uz: "Mana qalamingiz. Rahmat.", repeat: 2 },
          { speaker: "Speaker 5", text: "Do you think we'll have good weather?", uz: "Sizningcha, ob-havo yaxshi bo'ladimi?", repeat: 2 },
          { speaker: "Speaker 6", text: "How did you find the play?", uz: "Spektakl sizga qanday tuyuldi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Can I borrow your map of London?", uz: "London xaritangizni qarzga olsam maylimi?", repeat: 2 },
          { speaker: "Speaker 8", text: "He passed his exam with excellent marks, didn't he?", uz: "U imtihonni a'lo baholar bilan topshirdi, to'g'rimi?", repeat: 2 }
        ],
        words: [
          { en: "what are ... like", uz: "qanday" },
          { en: "why", uz: "nega" },
          { en: "learning", uz: "o'rganmoq" },
          { en: "always", uz: "doim" },
          { en: "late", uz: "kech" },
          { en: "first lesson", uz: "birinchi dars" },
          { en: "pen", uz: "qalam" },
          { en: "think", uz: "o'ylamoq" },
          { en: "good", uz: "yaxshi" },
          { en: "weather", uz: "ob-havo" },
          { en: "how did you find", uz: "qanday tuyuldi" },
          { en: "play", uz: "spektakl" },
          { en: "borrow", uz: "qarzga olmoq" },
          { en: "map", uz: "xarita" },
          { en: "passed", uz: "topshirdi" },
          { en: "exam", uz: "imtihon" },
          { en: "excellent", uz: "a'lo" },
          { en: "marks", uz: "baholar" }
        ],
        questions: [
          { id: "p1a33q1", question: "", options: [
            { text: "They are very friendly and kind.", correct: true },
            { text: "They are at home.", correct: false },
            { text: "I don't know them.", correct: false },
            { text: "They are my friends.", correct: false }
          ]},
          { id: "p1a33q2", question: "", options: [
            { text: "Because I want to study abroad.", correct: true },
            { text: "English is easy.", correct: false },
            { text: "I don't like English.", correct: false },
            { text: "I am a student.", correct: false }
          ]},
          { id: "p1a33q3", question: "", options: [
            { text: "Because he wakes up late.", correct: true },
            { text: "He doesn't like the lesson.", correct: false },
            { text: "He is lazy.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a33q4", question: "", options: [
            { text: "You're welcome.", correct: true },
            { text: "The pen is mine.", correct: false },
            { text: "I don't need it.", correct: false },
            { text: "It's broken.", correct: false }
          ]},
          { id: "p1a33q5", question: "", options: [
            { text: "Yes, I think so. It looks sunny.", correct: true },
            { text: "No, I am busy.", correct: false },
            { text: "I am going home.", correct: false },
            { text: "The weather is cold.", correct: false }
          ]},
          { id: "p1a33q6", question: "", options: [
            { text: "It was very interesting.", correct: true },
            { text: "The play was boring.", correct: false },
            { text: "I don't like plays.", correct: false },
            { text: "I didn't watch it.", correct: false }
          ]},
          { id: "p1a33q7", question: "", options: [
            { text: "Sure, here it is.", correct: true },
            { text: "No, it's mine.", correct: false },
            { text: "London is far away.", correct: false },
            { text: "I don't have a map.", correct: false }
          ]},
          { id: "p1a33q8", question: "", options: [
            { text: "Yes, he did. He is very smart.", correct: true },
            { text: "No, he failed.", correct: false },
            { text: "The exam was difficult.", correct: false },
            { text: "I don't know.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A34",
        title: "Part 1 — Audio 34",
        level: "A2",
        description: "Exercise thirty-four. Sentences in different situations.",
        descriptionUz: "O'ttiz to'rtinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio34.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "I'm selling a computer. I would like one.", uz: "Men kompyuter sotyapman. Men bittasini xohlayman.", repeat: 2 },
          { speaker: "Speaker 2", text: "Can I speak to Mary?", uz: "Meri bilan gaplashsam maylimi?", repeat: 2 },
          { speaker: "Speaker 3", text: "What will we have for dinner?", uz: "Kechki ovqatga nima yeymiz?", repeat: 2 },
          { speaker: "Speaker 4", text: "Would you like anything more, sir?", uz: "Yana biror narsa xohlaysizmi, janob?", repeat: 2 },
          { speaker: "Speaker 5", text: "What is her favourite dessert?", uz: "Uning sevimli deserti nima?", repeat: 2 },
          { speaker: "Speaker 6", text: "How old is your father?", uz: "Otangiz necha yoshda?", repeat: 2 },
          { speaker: "Speaker 7", text: "It is nice of you to help me. Thank you very much.", uz: "Menga yordam berganingiz juda yaxshi. Katta rahmat.", repeat: 2 },
          { speaker: "Speaker 8", text: "Shall I carry your bag to your room?", uz: "Sumkangizni xonangizga olib boraymi?", repeat: 2 }
        ],
        words: [
          { en: "selling", uz: "sotmoq" },
          { en: "computer", uz: "kompyuter" },
          { en: "would like", uz: "xohlamoq" },
          { en: "speak to", uz: "gaplashmoq" },
          { en: "dinner", uz: "kechki ovqat" },
          { en: "anything more", uz: "yana biror narsa" },
          { en: "favourite", uz: "sevimli" },
          { en: "dessert", uz: "desert" },
          { en: "how old", uz: "necha yosh" },
          { en: "father", uz: "ota" },
          { en: "nice of you", uz: "yaxshiligingiz" },
          { en: "help", uz: "yordam bermoq" },
          { en: "carry", uz: "olib bormoq" },
          { en: "bag", uz: "sumka" },
          { en: "room", uz: "xona" }
        ],
        questions: [
          { id: "p1a34q1", question: "", options: [
            { text: "How much is it?", correct: true },
            { text: "I don't need a computer.", correct: false },
            { text: "Computers are expensive.", correct: false },
            { text: "I have a computer.", correct: false }
          ]},
          { id: "p1a34q2", question: "", options: [
            { text: "Hold on, please. I'll call her.", correct: true },
            { text: "Mary is not here.", correct: false },
            { text: "I don't know Mary.", correct: false },
            { text: "Please call later.", correct: false }
          ]},
          { id: "p1a34q3", question: "", options: [
            { text: "We will have soup and salad.", correct: true },
            { text: "I don't like dinner.", correct: false },
            { text: "I am not hungry.", correct: false },
            { text: "The dinner is cold.", correct: false }
          ]},
          { id: "p1a34q4", question: "", options: [
            { text: "No, thank you. That's all.", correct: true },
            { text: "Yes, I want more.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The food is cold.", correct: false }
          ]},
          { id: "p1a34q5", question: "", options: [
            { text: "Her favourite dessert is chocolate cake.", correct: true },
            { text: "She doesn't like desserts.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "Desserts are unhealthy.", correct: false }
          ]},
          { id: "p1a34q6", question: "", options: [
            { text: "He is sixty years old.", correct: true },
            { text: "My father is at home.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "He is a teacher.", correct: false }
          ]},
          { id: "p1a34q7", question: "", options: [
            { text: "You're welcome. It's my pleasure.", correct: true },
            { text: "I don't like helping.", correct: false },
            { text: "It's nothing.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a34q8", question: "", options: [
            { text: "Yes, please. That's very kind of you.", correct: true },
            { text: "No, I can carry it myself.", correct: false },
            { text: "The bag is heavy.", correct: false },
            { text: "I don't need help.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A35",
        title: "Part 1 — Audio 35",
        level: "A2",
        description: "Exercise thirty-five. Sentences in different situations.",
        descriptionUz: "O'ttiz beshinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio35.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Will we meet John at the party tonight?", uz: "Bugun kechqurun ziyofatda Jon bilan uchrashamizmi?", repeat: 2 },
          { speaker: "Speaker 2", text: "I like jazz music.", uz: "Men jazz musiqasini yaxshi ko'raman.", repeat: 2 },
          { speaker: "Speaker 3", text: "You see, Mary is putting on her coat.", uz: "Ko'ryapsizmi, Meri paltosini kiyyapti.", repeat: 2 },
          { speaker: "Speaker 4", text: "What was the dinosaur like?", uz: "Dinozavr qanday edi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Where do your parents live?", uz: "Ota-onangiz qayerda yashaydilar?", repeat: 2 },
          { speaker: "Speaker 6", text: "Shall I give you a lift?", uz: "Sizni mashinada olib qo'yaymi?", repeat: 2 },
          { speaker: "Speaker 7", text: "I work at weekends.", uz: "Men hafta oxirlarida ishlayman.", repeat: 2 },
          { speaker: "Speaker 8", text: "Finally, you have arrived.", uz: "Nihoyat, siz yetib keldingiz.", repeat: 2 }
        ],
        words: [
          { en: "meet", uz: "uchrashmoq" },
          { en: "party", uz: "ziyofat" },
          { en: "tonight", uz: "bugun kechqurun" },
          { en: "jazz", uz: "jazz" },
          { en: "music", uz: "musiqa" },
          { en: "putting on", uz: "kiymoq" },
          { en: "coat", uz: "palto" },
          { en: "dinosaur", uz: "dinozavr" },
          { en: "parents", uz: "ota-ona" },
          { en: "live", uz: "yashamoq" },
          { en: "give a lift", uz: "mashinada olib qo'ymoq" },
          { en: "work", uz: "ishlamoq" },
          { en: "weekends", uz: "hafta oxirlari" },
          { en: "finally", uz: "nihoyat" },
          { en: "arrived", uz: "yetib keldi" }
        ],
        questions: [
          { id: "p1a35q1", question: "", options: [
            { text: "Yes, I think he will be there.", correct: true },
            { text: "No, John is not coming.", correct: false },
            { text: "I don't know John.", correct: false },
            { text: "The party is boring.", correct: false }
          ]},
          { id: "p1a35q2", question: "", options: [
            { text: "Really? I like jazz too.", correct: true },
            { text: "I don't like music.", correct: false },
            { text: "Jazz is boring.", correct: false },
            { text: "I prefer rock.", correct: false }
          ]},
          { id: "p1a35q3", question: "", options: [
            { text: "She is getting ready to go out.", correct: true },
            { text: "She is cold.", correct: false },
            { text: "She is at home.", correct: false },
            { text: "The coat is new.", correct: false }
          ]},
          { id: "p1a35q4", question: "", options: [
            { text: "It was very big and scary.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The dinosaur is extinct.", correct: false },
            { text: "I don't like dinosaurs.", correct: false }
          ]},
          { id: "p1a35q5", question: "", options: [
            { text: "They live in Tashkent.", correct: true },
            { text: "My parents are at home.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "They are teachers.", correct: false }
          ]},
          { id: "p1a35q6", question: "", options: [
            { text: "Yes, please. That would be great.", correct: true },
            { text: "No, I prefer walking.", correct: false },
            { text: "I don't need a lift.", correct: false },
            { text: "I have a car.", correct: false }
          ]},
          { id: "p1a35q7", question: "", options: [
            { text: "That's hard. You should rest more.", correct: true },
            { text: "I work at weekends too.", correct: false },
            { text: "Work is important.", correct: false },
            { text: "I don't like working.", correct: false }
          ]},
          { id: "p1a35q8", question: "", options: [
            { text: "Sorry, the traffic was terrible.", correct: true },
            { text: "I am not late.", correct: false },
            { text: "I don't care.", correct: false },
            { text: "The train was late.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A36",
        title: "Part 1 — Audio 36",
        level: "A2",
        description: "Exercise thirty-six. Sentences in different situations.",
        descriptionUz: "O'ttiz oltinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio36.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "How often do you visit your grandparents?", uz: "Bobongiz va buvingizni qanchalik tez-tez ziyorat qilasiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "Do you remember that I lent you money last week?", uz: "O'tgan hafta sizga pul qarz berganimni eslaysizmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "Shall we go to stadium or watch the football match on TV?", uz: "Stadionga boramizmi yoki televizorda futbol o'yinini ko'ramizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "How can I get to the city centre?", uz: "Shahar markaziga qanday borsam bo'ladi?", repeat: 2 },
          { speaker: "Speaker 5", text: "I will keep my promise and bring you chocolate.", uz: "Men va'damda turaman va sizga shokolad olib kelaman.", repeat: 2 },
          { speaker: "Speaker 6", text: "Do you have anything to sign with?", uz: "Imzo qo'yish uchun biror narsangiz bormi?", repeat: 2 },
          { speaker: "Speaker 7", text: "Do you like chocolate cake?", uz: "Shokoladli tortni yoqtirasizmi?", repeat: 2 },
          { speaker: "Speaker 8", text: "When is the office open in the evening?", uz: "Ofis kechqurun qachon ochiq?", repeat: 2 }
        ],
        words: [
          { en: "how often", uz: "qanchalik tez-tez" },
          { en: "visit", uz: "ziyorat qilmoq" },
          { en: "grandparents", uz: "bobo va buvi" },
          { en: "remember", uz: "eslamoq" },
          { en: "lent", uz: "qarz berdi" },
          { en: "money", uz: "pul" },
          { en: "stadium", uz: "stadion" },
          { en: "watch", uz: "tomosha qilmoq" },
          { en: "football match", uz: "futbol o'yini" },
          { en: "TV", uz: "televizor" },
          { en: "how can I get", uz: "qanday borsam bo'ladi" },
          { en: "city centre", uz: "shahar markazi" },
          { en: "keep", uz: "bajarmoq" },
          { en: "promise", uz: "va'da" },
          { en: "bring", uz: "olib kelmoq" },
          { en: "chocolate", uz: "shokolad" },
          { en: "sign", uz: "imzo qo'ymoq" },
          { en: "chocolate cake", uz: "shokoladli tort" },
          { en: "office", uz: "ofis" },
          { en: "open", uz: "ochiq" },
          { en: "evening", uz: "kechqurun" }
        ],
        questions: [
          { id: "p1a36q1", question: "", options: [
            { text: "I visit them every weekend.", correct: true },
            { text: "I don't have grandparents.", correct: false },
            { text: "They live far away.", correct: false },
            { text: "I don't visit them.", correct: false }
          ]},
          { id: "p1a36q2", question: "", options: [
            { text: "Yes, I remember. I will pay you back.", correct: true },
            { text: "No, I don't remember.", correct: false },
            { text: "I don't need money.", correct: false },
            { text: "You didn't lend me money.", correct: false }
          ]},
          { id: "p1a36q3", question: "", options: [
            { text: "Let's watch on TV. It's more comfortable.", correct: true },
            { text: "I don't like football.", correct: false },
            { text: "The stadium is far.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a36q4", question: "", options: [
            { text: "Go straight and turn left.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "The city centre is far.", correct: false },
            { text: "Take a taxi.", correct: false }
          ]},
          { id: "p1a36q5", question: "", options: [
            { text: "That's very kind of you.", correct: true },
            { text: "I don't like chocolate.", correct: false },
            { text: "You don't keep promises.", correct: false },
            { text: "I am on a diet.", correct: false }
          ]},
          { id: "p1a36q6", question: "", options: [
            { text: "Yes, here is my pen.", correct: true },
            { text: "No, I don't have a pen.", correct: false },
            { text: "I don't need to sign.", correct: false },
            { text: "The pen is broken.", correct: false }
          ]},
          { id: "p1a36q7", question: "", options: [
            { text: "Yes, I love it.", correct: true },
            { text: "No, I don't like sweets.", correct: false },
            { text: "The cake is too sweet.", correct: false },
            { text: "I don't eat cake.", correct: false }
          ]},
          { id: "p1a36q8", question: "", options: [
            { text: "It's open until 8 pm.", correct: true },
            { text: "The office is closed.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The office is far.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A37",
        title: "Part 1 — Audio 37",
        level: "A2",
        description: "Exercise thirty-seven. Sentences in different situations.",
        descriptionUz: "O'ttiz yettinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio37.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "That's your favourite restaurant, isn't it?", uz: "Bu sizning sevimli restoraningiz, to'g'rimi?", repeat: 2 },
          { speaker: "Speaker 2", text: "No, this isn't my book.", uz: "Yo'q, bu mening kitobim emas.", repeat: 2 },
          { speaker: "Speaker 3", text: "Two cups of coffee, please.", uz: "Ikki piyola qahva, iltimos.", repeat: 2 },
          { speaker: "Speaker 4", text: "This is my teacher, Mr. Jones.", uz: "Bu mening o'qituvchim, janob Jons.", repeat: 2 },
          { speaker: "Speaker 5", text: "Did you say he's your neighbour?", uz: "U sizning qo'shni ekanligini aytdingizmi?", repeat: 2 },
          { speaker: "Speaker 6", text: "So, 6 pounds and 3 pounds — that's 9 altogether.", uz: "Shunday qilib, 6 funt va 3 funt — jami 9 funt.", repeat: 2 },
          { speaker: "Speaker 7", text: "Excuse me, is this train going to London?", uz: "Kechirasiz, bu poyezd Londonga ketyaptimi?", repeat: 2 }
        ],
        words: [
          { en: "favourite", uz: "sevimli" },
          { en: "restaurant", uz: "restoran" },
          { en: "book", uz: "kitob" },
          { en: "cups of coffee", uz: "piyola qahva" },
          { en: "teacher", uz: "o'qituvchi" },
          { en: "neighbour", uz: "qo'shni" },
          { en: "pounds", uz: "funt" },
          { en: "altogether", uz: "jami" },
          { en: "excuse me", uz: "kechirasiz" },
          { en: "train", uz: "poyezd" },
          { en: "London", uz: "London" }
        ],
        questions: [
          { id: "p1a37q1", question: "", options: [
            { text: "Yes, it is. I love this place.", correct: true },
            { text: "No, it's not my favourite.", correct: false },
            { text: "I don't like restaurants.", correct: false },
            { text: "The restaurant is expensive.", correct: false }
          ]},
          { id: "p1a37q2", question: "", options: [
            { text: "Whose book is it, then?", correct: true },
            { text: "It's mine.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The book is new.", correct: false }
          ]},
          { id: "p1a37q3", question: "", options: [
            { text: "Anything else, sir?", correct: true },
            { text: "We don't have coffee.", correct: false },
            { text: "The coffee is cold.", correct: false },
            { text: "I don't like coffee.", correct: false }
          ]},
          { id: "p1a37q4", question: "", options: [
            { text: "Nice to meet you, Mr. Jones.", correct: true },
            { text: "I don't know him.", correct: false },
            { text: "The teacher is strict.", correct: false },
            { text: "He is a good teacher.", correct: false }
          ]},
          { id: "p1a37q5", question: "", options: [
            { text: "Yes, he is my neighbour.", correct: true },
            { text: "No, he is not my neighbour.", correct: false },
            { text: "I don't know him.", correct: false },
            { text: "He is my brother.", correct: false }
          ]},
          { id: "p1a37q6", question: "", options: [
            { text: "Here you are. That's 9 pounds.", correct: true },
            { text: "That's expensive.", correct: false },
            { text: "I don't have money.", correct: false },
            { text: "The price is wrong.", correct: false }
          ]},
          { id: "p1a37q7", question: "", options: [
            { text: "Yes, it is. It leaves in ten minutes.", correct: true },
            { text: "No, this train goes to Manchester.", correct: false },
            { text: "The train is late.", correct: false },
            { text: "I don't know.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A38",
        title: "Part 1 — Audio 38",
        level: "A2",
        description: "Exercise thirty-eight. Sentences in different situations.",
        descriptionUz: "O'ttiz sakkizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio38.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Your new bag's better than mine.", uz: "Sizning yangi sumkangiz menikidan yaxshiroq.", repeat: 2 },
          { speaker: "Speaker 2", text: "When's the party?", uz: "Ziyofat qachon?", repeat: 2 },
          { speaker: "Speaker 3", text: "Oh, I just can't understand this homework.", uz: "Oh, men bu uy vazifasini tushunolmayapman.", repeat: 2 },
          { speaker: "Speaker 4", text: "May I speak to Mr. Smith?", uz: "Janob Smit bilan gaplashsam maylimi?", repeat: 2 },
          { speaker: "Speaker 5", text: "You've got a new job! Well done.", uz: "Siz yangi ish topdingiz! Barakalla.", repeat: 2 },
          { speaker: "Speaker 6", text: "Er, what did he say?", uz: "Erm, u nima dedi?", repeat: 2 },
          { speaker: "Speaker 7", text: "What does Peter look like?", uz: "Piter qanday ko'rinishda?", repeat: 2 }
        ],
        words: [
          { en: "new", uz: "yangi" },
          { en: "bag", uz: "sumka" },
          { en: "better", uz: "yaxshiroq" },
          { en: "than", uz: "-dan ko'ra" },
          { en: "party", uz: "ziyofat" },
          { en: "understand", uz: "tushunmoq" },
          { en: "homework", uz: "uy vazifasi" },
          { en: "speak to", uz: "gaplashmoq" },
          { en: "new job", uz: "yangi ish" },
          { en: "well done", uz: "barakalla" },
          { en: "say", uz: "aytmoq" },
          { en: "look like", uz: "ko'rinishda" }
        ],
        questions: [
          { id: "p1a38q1", question: "", options: [
            { text: "Thanks! I like it too.", correct: true },
            { text: "My bag is old.", correct: false },
            { text: "The bag is expensive.", correct: false },
            { text: "I don't like bags.", correct: false }
          ]},
          { id: "p1a38q2", question: "", options: [
            { text: "It's on Saturday at 8 pm.", correct: true },
            { text: "The party is boring.", correct: false },
            { text: "I don't like parties.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a38q3", question: "", options: [
            { text: "Don't worry. I can help you.", correct: true },
            { text: "The homework is easy.", correct: false },
            { text: "I don't like homework.", correct: false },
            { text: "You should study more.", correct: false }
          ]},
          { id: "p1a38q4", question: "", options: [
            { text: "Hold on, please. I'll check.", correct: true },
            { text: "Mr. Smith is not here.", correct: false },
            { text: "I don't know Mr. Smith.", correct: false },
            { text: "Please call later.", correct: false }
          ]},
          { id: "p1a38q5", question: "", options: [
            { text: "Thank you! I'm very happy.", correct: true },
            { text: "I don't like my job.", correct: false },
            { text: "The job is difficult.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a38q6", question: "", options: [
            { text: "He said he will come tomorrow.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "He didn't say anything.", correct: false },
            { text: "He is busy.", correct: false }
          ]},
          { id: "p1a38q7", question: "", options: [
            { text: "He is tall and has dark hair.", correct: true },
            { text: "Peter is at home.", correct: false },
            { text: "I don't know Peter.", correct: false },
            { text: "Peter is my brother.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A39",
        title: "Part 1 — Audio 39",
        level: "A2",
        description: "Exercise thirty-nine. Sentences in different situations.",
        descriptionUz: "O'ttiz to'qqizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio39.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Would you mind looking after my suitcase?", uz: "Sumkamga qarab tursangiz maylimi?", repeat: 2 },
          { speaker: "Speaker 2", text: "What's your new teacher like?", uz: "Yangi o'qituvchingiz qanday?", repeat: 2 },
          { speaker: "Speaker 3", text: "I'm busy at the moment, so can you call back later?", uz: "Men hozir bandman, keyinroq qo'ng'iroq qila olasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Please let me know when you're on the train.", uz: "Poyezdda bo'lganingizda iltimos menga xabar bering.", repeat: 2 },
          { speaker: "Speaker 5", text: "When was the last time you saw her?", uz: "Uni oxirgi marta qachon ko'rdingiz?", repeat: 2 },
          { speaker: "Speaker 6", text: "You don't know where I can buy bus tickets, do you?", uz: "Avtobus chiptalarini qayerdan olsam bo'lishini bilmaysizmi?", repeat: 2 },
          { speaker: "Speaker 7", text: "I'm so sorry I couldn't come to your party.", uz: "Ziyofatingizga kela olmaganim uchun juda uzr.", repeat: 2 }
        ],
        words: [
          { en: "would you mind", uz: "maylimi" },
          { en: "looking after", uz: "qaramoq" },
          { en: "suitcase", uz: "jomadon" },
          { en: "new", uz: "yangi" },
          { en: "teacher", uz: "o'qituvchi" },
          { en: "busy", uz: "band" },
          { en: "at the moment", uz: "hozir" },
          { en: "call back", uz: "qayta qo'ng'iroq qilmoq" },
          { en: "let me know", uz: "xabar bering" },
          { en: "train", uz: "poyezd" },
          { en: "last time", uz: "oxirgi marta" },
          { en: "saw", uz: "ko'rdim" },
          { en: "bus tickets", uz: "avtobus chiptalari" },
          { en: "sorry", uz: "uzr" },
          { en: "couldn't come", uz: "kela olmadim" },
          { en: "party", uz: "ziyofat" }
        ],
        questions: [
          { id: "p1a39q1", question: "", options: [
            { text: "Of course, no problem.", correct: true },
            { text: "No, I can't.", correct: false },
            { text: "The suitcase is heavy.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a39q2", question: "", options: [
            { text: "He is very kind and patient.", correct: true },
            { text: "The teacher is at school.", correct: false },
            { text: "I don't know him.", correct: false },
            { text: "He is a new teacher.", correct: false }
          ]},
          { id: "p1a39q3", question: "", options: [
            { text: "Sure, I'll call you later.", correct: true },
            { text: "No, I can't call.", correct: false },
            { text: "I am busy too.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a39q4", question: "", options: [
            { text: "OK, I will send you a message.", correct: true },
            { text: "I don't have a phone.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a39q5", question: "", options: [
            { text: "I saw her last week.", correct: true },
            { text: "I don't know her.", correct: false },
            { text: "She is at home.", correct: false },
            { text: "I don't remember.", correct: false }
          ]},
          { id: "p1a39q6", question: "", options: [
            { text: "Yes, there is a ticket office over there.", correct: true },
            { text: "No, I don't know.", correct: false },
            { text: "The bus station is far.", correct: false },
            { text: "You can buy online.", correct: false }
          ]},
          { id: "p1a39q7", question: "", options: [
            { text: "That's OK. Maybe next time.", correct: true },
            { text: "You are a bad friend.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "You should come.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A40",
        title: "Part 1 — Audio 40",
        level: "A2",
        description: "Exercise forty. Sentences in different situations.",
        descriptionUz: "O'ttizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio40.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Hello, Mrs. Collins. It's Amy. Is Joe there, please?", uz: "Salom, Kollinz xonim. Bu Emi. Jonni uydami?", repeat: 2 },
          { speaker: "Speaker 2", text: "Hi. Did you sleep well? You look much better now.", uz: "Salom. Yaxshi uxladingizmi? Hozir ancha yaxshi ko'rinasiz.", repeat: 2 },
          { speaker: "Speaker 3", text: "Sorry, it'll cost more than 20 pounds to mend that.", uz: "Kechirasiz, buni tuzatish uchun 20 funtdan ko'proq ketadi.", repeat: 2 },
          { speaker: "Speaker 4", text: "Do you think you can finish by Monday, Miss Marwin?", uz: "Duyshanbagacha tugata olasizmi, Marwin xonim?", repeat: 2 },
          { speaker: "Speaker 5", text: "So, why would you like a job with our company?", uz: "Xo'sh, nega bizning kompaniyada ishlashni xohlaysiz?", repeat: 2 },
          { speaker: "Speaker 6", text: "I think you should wear something stylish but comfortable.", uz: "Menimcha, siz zamonaviy lekin qulay narsa kiyishingiz kerak.", repeat: 2 },
          { speaker: "Speaker 7", text: "Excuse me. Do you have this in another colour?", uz: "Kechirasiz. Bu boshqa rangda bormi?", repeat: 2 }
        ],
        words: [
          { en: "hello", uz: "salom" },
          { en: "is ... there", uz: "uydami" },
          { en: "sleep well", uz: "yaxshi uxlamoq" },
          { en: "look", uz: "ko'rinmoq" },
          { en: "much better", uz: "ancha yaxshi" },
          { en: "cost", uz: "turmoq" },
          { en: "more than", uz: "-dan ko'proq" },
          { en: "mend", uz: "tuzatmoq" },
          { en: "finish", uz: "tugatmoq" },
          { en: "by Monday", uz: "dushanbagacha" },
          { en: "job", uz: "ish" },
          { en: "company", uz: "kompaniya" },
          { en: "wear", uz: "kiymoq" },
          { en: "stylish", uz: "zamonaviy" },
          { en: "comfortable", uz: "qulay" },
          { en: "excuse me", uz: "kechirasiz" },
          { en: "another colour", uz: "boshqa rang" }
        ],
        questions: [
          { id: "p1a40q1", question: "", options: [
            { text: "Yes, he is here. Hold on, please.", correct: true },
            { text: "No, Joe is not here.", correct: false },
            { text: "I don't know Joe.", correct: false },
            { text: "Who is calling?", correct: false }
          ]},
          { id: "p1a40q2", question: "", options: [
            { text: "Yes, I slept very well. Thank you.", correct: true },
            { text: "No, I didn't sleep.", correct: false },
            { text: "I am tired.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a40q3", question: "", options: [
            { text: "That's too expensive. I'll think about it.", correct: true },
            { text: "OK, I will pay.", correct: false },
            { text: "That's cheap.", correct: false },
            { text: "I don't need it.", correct: false }
          ]},
          { id: "p1a40q4", question: "", options: [
            { text: "Yes, I can finish by Monday.", correct: true },
            { text: "No, I need more time.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "The task is difficult.", correct: false }
          ]},
          { id: "p1a40q5", question: "", options: [
            { text: "Because I want to grow professionally.", correct: true },
            { text: "I need money.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I like your company.", correct: false }
          ]},
          { id: "p1a40q6", question: "", options: [
            { text: "That's a good idea. Thank you.", correct: true },
            { text: "I don't like stylish clothes.", correct: false },
            { text: "I will wear jeans.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a40q7", question: "", options: [
            { text: "Yes, we have it in blue and green.", correct: true },
            { text: "No, we don't have it.", correct: false },
            { text: "This is the only colour.", correct: false },
            { text: "The colour is nice.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A41",
        title: "Part 1 — Audio 41",
        level: "A2",
        description: "Exercise forty-one. Sentences in different situations.",
        descriptionUz: "O'ttiz birinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio41.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "That was a lovely meal. Thank you.", uz: "Bu ajoyib taom edi. Rahmat.", repeat: 2 },
          { speaker: "Speaker 2", text: "Are you certain she's not coming?", uz: "U kelmasligiga ishonchingiz komilmi?", repeat: 2 },
          { speaker: "Speaker 3", text: "I'm afraid I can't stay any longer.", uz: "Qo'rqaman, boshqa qola olmayman.", repeat: 2 },
          { speaker: "Speaker 4", text: "Could you help me with this table?", uz: "Bu stol bilan yordam bera olasizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Can I give you a lift?", uz: "Sizni mashinada olib qo'yaymi?", repeat: 2 },
          { speaker: "Speaker 6", text: "I've got that new job I went for.", uz: "Men izlagan o'sha yangi ishga ega bo'ldim.", repeat: 2 },
          { speaker: "Speaker 7", text: "How would you like your tea?", uz: "Choyingiz qanday bo'lsin?", repeat: 2 }
        ],
        words: [
          { en: "lovely", uz: "ajoyib" },
          { en: "meal", uz: "taom" },
          { en: "certain", uz: "ishonchli" },
          { en: "coming", uz: "kelmoq" },
          { en: "afraid", uz: "qo'rqaman" },
          { en: "stay", uz: "qolmoq" },
          { en: "any longer", uz: "boshqa" },
          { en: "help", uz: "yordam bermoq" },
          { en: "table", uz: "stol" },
          { en: "give a lift", uz: "mashinada olib qo'ymoq" },
          { en: "new job", uz: "yangi ish" },
          { en: "went for", uz: "izlagan" },
          { en: "how would you like", uz: "qanday xohlaysiz" },
          { en: "tea", uz: "choy" }
        ],
        questions: [
          { id: "p1a41q1", question: "", options: [
            { text: "I'm glad you enjoyed it.", correct: true },
            { text: "The meal was bad.", correct: false },
            { text: "I don't like cooking.", correct: false },
            { text: "You're welcome.", correct: false }
          ]},
          { id: "p1a41q2", question: "", options: [
            { text: "Yes, she told me she can't come.", correct: true },
            { text: "No, I'm not sure.", correct: false },
            { text: "She is coming.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a41q3", question: "", options: [
            { text: "That's OK. Thank you for coming.", correct: true },
            { text: "You must stay.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "Please don't go.", correct: false }
          ]},
          { id: "p1a41q4", question: "", options: [
            { text: "Of course. Let me help you.", correct: true },
            { text: "No, I am busy.", correct: false },
            { text: "The table is heavy.", correct: false },
            { text: "I can't help.", correct: false }
          ]},
          { id: "p1a41q5", question: "", options: [
            { text: "Yes, please. That would be great.", correct: true },
            { text: "No, I prefer walking.", correct: false },
            { text: "I have a car.", correct: false },
            { text: "I don't need a lift.", correct: false }
          ]},
          { id: "p1a41q6", question: "", options: [
            { text: "Congratulations! That's great news.", correct: true },
            { text: "I don't like your job.", correct: false },
            { text: "The job is difficult.", correct: false },
            { text: "You are lucky.", correct: false }
          ]},
          { id: "p1a41q7", question: "", options: [
            { text: "With milk and sugar, please.", correct: true },
            { text: "I don't like tea.", correct: false },
            { text: "The tea is cold.", correct: false },
            { text: "I prefer coffee.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A42",
        title: "Part 1 — Audio 42",
        level: "A2",
        description: "Exercise forty-two. Sentences in different situations.",
        descriptionUz: "O'ttiz ikkinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio42.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Could you come back a little later?", uz: "Biroz keyinroq kela olasizmi?", repeat: 2 },
          { speaker: "Speaker 2", text: "Here's that DVD I borrowed from you.", uz: "Mana sizdan qarzga olgan DVD.", repeat: 2 },
          { speaker: "Speaker 3", text: "What did you think about the film?", uz: "Film haqida nima deb o'ylaysiz?", repeat: 2 },
          { speaker: "Speaker 4", text: "You don't know where I can get batteries, do you?", uz: "Batareyalarni qayerdan olsam bo'lishini bilmaysizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "I'm so glad that we finally met in person.", uz: "Nihoyat shaxsan uchrashganimizdan juda xursandman.", repeat: 2 },
          { speaker: "Speaker 6", text: "How did your maths test go?", uz: "Matematika testingiz qanday o'tdi?", repeat: 2 },
          { speaker: "Speaker 7", text: "I'm so sorry I didn't call last night.", uz: "Kecha qo'ng'iroq qilmaganim uchun juda uzr.", repeat: 2 }
        ],
        words: [
          { en: "come back", uz: "qaytmoq" },
          { en: "a little later", uz: "biroz keyinroq" },
          { en: "borrowed", uz: "qarzga olgan" },
          { en: "film", uz: "film" },
          { en: "batteries", uz: "batareyalar" },
          { en: "glad", uz: "xursand" },
          { en: "finally", uz: "nihoyat" },
          { en: "met in person", uz: "shaxsan uchrashmoq" },
          { en: "maths test", uz: "matematika testi" },
          { en: "call", uz: "qo'ng'iroq qilmoq" },
          { en: "last night", uz: "kecha" }
        ],
        questions: [
          { id: "p1a42q1", question: "", options: [
            { text: "Sure, I'll come back in an hour.", correct: true },
            { text: "No, I can't come back.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a42q2", question: "", options: [
            { text: "Thanks for returning it.", correct: true },
            { text: "I don't need it.", correct: false },
            { text: "The DVD is broken.", correct: false },
            { text: "I forgot about it.", correct: false }
          ]},
          { id: "p1a42q3", question: "", options: [
            { text: "I thought it was really good.", correct: true },
            { text: "The film was boring.", correct: false },
            { text: "I didn't watch it.", correct: false },
            { text: "I don't like films.", correct: false }
          ]},
          { id: "p1a42q4", question: "", options: [
            { text: "Yes, there's a shop over there.", correct: true },
            { text: "No, I don't know.", correct: false },
            { text: "Batteries are expensive.", correct: false },
            { text: "You can buy online.", correct: false }
          ]},
          { id: "p1a42q5", question: "", options: [
            { text: "It's great to finally meet you too.", correct: true },
            { text: "I don't like meeting people.", correct: false },
            { text: "We met before.", correct: false },
            { text: "I am busy.", correct: false }
          ]},
          { id: "p1a42q6", question: "", options: [
            { text: "It went really well, thank you.", correct: true },
            { text: "The test was difficult.", correct: false },
            { text: "I failed the test.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a42q7", question: "", options: [
            { text: "That's OK. Don't worry about it.", correct: true },
            { text: "You are a bad friend.", correct: false },
            { text: "I am angry.", correct: false },
            { text: "You should call more often.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A43",
        title: "Part 1 — Audio 43",
        level: "A2",
        description: "Exercise forty-three. Sentences in different situations.",
        descriptionUz: "O'ttiz uchinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio43.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Can you pass that chair, please?", uz: "O'sha stulni uzata olasizmi, iltimos?", repeat: 2 },
          { speaker: "Speaker 2", text: "I'm very tired today.", uz: "Men bugun juda charchadim.", repeat: 2 },
          { speaker: "Speaker 3", text: "Do you know where Mr. Bell is?", uz: "Janob Bell qayerda ekanligini bilasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Shall we discuss this some other time?", uz: "Buni boshqa vaqt muhokama qilamizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Nelly's work is getting much better, isn't it?", uz: "Nellyning ishi ancha yaxshilanmoqda, to'g'rimi?", repeat: 2 },
          { speaker: "Speaker 6", text: "That coffee's too strong for me.", uz: "Bu qahva men uchun juda kuchli.", repeat: 2 }
        ],
        words: [
          { en: "pass", uz: "uzatmoq" },
          { en: "chair", uz: "stul" },
          { en: "tired", uz: "charchagan" },
          { en: "today", uz: "bugun" },
          { en: "where", uz: "qayerda" },
          { en: "discuss", uz: "muhokama qilmoq" },
          { en: "some other time", uz: "boshqa vaqt" },
          { en: "work", uz: "ish" },
          { en: "getting better", uz: "yaxshilanmoq" },
          { en: "coffee", uz: "qahva" },
          { en: "too strong", uz: "juda kuchli" }
        ],
        questions: [
          { id: "p1a43q1", question: "", options: [
            { text: "Here you are.", correct: true },
            { text: "I can't reach it.", correct: false },
            { text: "The chair is broken.", correct: false },
            { text: "No, I can't.", correct: false }
          ]},
          { id: "p1a43q2", question: "", options: [
            { text: "You should rest.", correct: true },
            { text: "I am tired too.", correct: false },
            { text: "Tiredness is normal.", correct: false },
            { text: "I don't care.", correct: false }
          ]},
          { id: "p1a43q3", question: "", options: [
            { text: "Yes, he is in his office.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "Mr. Bell is at home.", correct: false },
            { text: "He is busy.", correct: false }
          ]},
          { id: "p1a43q4", question: "", options: [
            { text: "Yes, let's talk later.", correct: true },
            { text: "No, we must discuss now.", correct: false },
            { text: "I don't want to discuss.", correct: false },
            { text: "The topic is boring.", correct: false }
          ]},
          { id: "p1a43q5", question: "", options: [
            { text: "Yes, she's improving a lot.", correct: true },
            { text: "No, her work is bad.", correct: false },
            { text: "Nelly is lazy.", correct: false },
            { text: "I don't know Nelly.", correct: false }
          ]},
          { id: "p1a43q6", question: "", options: [
            { text: "Would you like some milk in it?", correct: true },
            { text: "The coffee is cold.", correct: false },
            { text: "I don't like coffee.", correct: false },
            { text: "You should drink tea.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A44",
        title: "Part 1 — Audio 44",
        level: "A2",
        description: "Exercise forty-four. Sentences in different situations.",
        descriptionUz: "O'ttiz to'rtinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio44.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What do you think of Pete?", uz: "Pit haqida nima deb o'ylaysiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "Excuse me, is this the sales office?", uz: "Kechirasiz, bu savdo bo'limimi?", repeat: 2 },
          { speaker: "Speaker 3", text: "Is it too late if I tell you tomorrow?", uz: "Ertaga aytsam juda kechmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "I've asked Dawn to help me with my report.", uz: "Men Donga hisobotimda yordam berishni so'radim.", repeat: 2 },
          { speaker: "Speaker 5", text: "Can I have my pen back when you've finished with it?", uz: "Ishlatib bo'lganingizda qalamimni qaytarib olsam maylimi?", repeat: 2 }
        ],
        words: [
          { en: "what do you think of", uz: "haqida nima deb o'ylaysiz" },
          { en: "Pete", uz: "Pit" },
          { en: "excuse me", uz: "kechirasiz" },
          { en: "sales office", uz: "savdo bo'limi" },
          { en: "too late", uz: "juda kech" },
          { en: "tell", uz: "aytmoq" },
          { en: "tomorrow", uz: "ertaga" },
          { en: "asked", uz: "so'radim" },
          { en: "help", uz: "yordam bermoq" },
          { en: "report", uz: "hisobot" },
          { en: "pen", uz: "qalam" },
          { en: "back", uz: "qaytarib" },
          { en: "finished", uz: "tugatgan" }
        ],
        questions: [
          { id: "p1a44q1", question: "", options: [
            { text: "I think he's very friendly and hard-working.", correct: true },
            { text: "I don't know Pete.", correct: false },
            { text: "Pete is lazy.", correct: false },
            { text: "Pete is my brother.", correct: false }
          ]},
          { id: "p1a44q2", question: "", options: [
            { text: "Yes, it is. How can I help you?", correct: true },
            { text: "No, it's the HR office.", correct: false },
            { text: "The sales office is closed.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a44q3", question: "", options: [
            { text: "No, tomorrow is fine.", correct: true },
            { text: "Yes, it's too late.", correct: false },
            { text: "I need it now.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a44q4", question: "", options: [
            { text: "That's good. She's very helpful.", correct: true },
            { text: "Dawn is busy.", correct: false },
            { text: "I don't know Dawn.", correct: false },
            { text: "You should do it yourself.", correct: false }
          ]},
          { id: "p1a44q5", question: "", options: [
            { text: "Yes, of course. Here it is.", correct: true },
            { text: "No, I need it longer.", correct: false },
            { text: "I lost your pen.", correct: false },
            { text: "The pen is broken.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A45",
        title: "Part 1 — Audio 45",
        level: "B1",
        description: "Exercise forty-five. Dialogues in different situations.",
        descriptionUz: "O'ttiz beshinchi mashq. Turli vaziyatlardagi suhbatlar.",
        audioUrl: "audios/cefr/part1/audio45.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Jeff seemed happy at the meeting this morning. Well, he's moving to the sales department next week. Really? He's been with us for seven years.", uz: "Jeff bugun ertalab yig'ilishda xursand ko'rindi. U keyingi hafta savdo bo'limiga o'tmoqda. Rostdanmi? U biz bilan yetti yildan beri.", repeat: 2 },
          { speaker: "Speaker 2", text: "I'm not sure what to do with the old paper files. Can't you just put them in the recycling bin? But won't they still be needed?", uz: "Eski qog'oz fayllar bilan nima qilishni bilmayman. Ularni qayta ishlash qutisiga tashlamaysizmi? Lekin ular hali kerak bo'lmaydimi?", repeat: 2 },
          { speaker: "Speaker 3", text: "Did you contact IT about that software issue? Yes, they gave me instructions on how to fix it. So, can you tell me what they said?", uz: "Dasturiy ta'minot muammosi haqida IT bo'limiga murojaat qildingizmi? Ha, ular qanday tuzatish bo'yicha ko'rsatmalar berishdi. Xo'sh, ular nima deganini ayta olasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "My contract for the work with PRP has arrived. Are you going to show it to your lawyer friend? I'm not sure I need to. What do you think?", uz: "PRP bilan ishlash bo'yicha shartnomam keldi. Uni advokat do'stingizga ko'rsatmoqchimisiz? Kerakmi deb o'ylamayman. Nima deb o'ylaysiz?", repeat: 2 },
          { speaker: "Speaker 5", text: "There are some seats left on the 17:20 flight to Dublin. Mm. I'd prefer a later one if possible. I'll have another check, but I don't think there was anything.", uz: "Dublinga 17:20 parvozida bir nechta joy qolgan. Men iloji bo'lsa keyinroq parvozni afzal ko'raman. Yana tekshiraman, lekin boshqa hech narsa yo'q deb o'ylayman.", repeat: 2 },
          { speaker: "Speaker 6", text: "I hope you're not still worried about giving your presentation. I'm feeling better now because I've done lots of preparation. That's good. I'm sure you'll do a great job.", uz: "Umid qilamanki, taqdimot qilish haqida hali ham xavotirda emassiz. Hozir o'zimni yaxshiroq his qilyapman, chunki ko'p tayyorgarlik ko'rdim. Bu yaxshi. Ishonchim komil, siz ajoyib ish qilasiz.", repeat: 2 },
          { speaker: "Speaker 7", text: "Do you think John will make a good team leader? Well, I'm very pleased for him that he's been made one. I'm not convinced he's got what it takes, though.", uz: "Sizningcha, Jon yaxshi jamoa rahbari bo'ladimi? Uning rahbar bo'lganidan juda xursandman. Lekin u bunga layoqatli ekanligiga ishonchim komil emas.", repeat: 2 },
          { speaker: "Speaker 8", text: "Do you know if James is in a meeting or something? Uh, no, he's out on a dental appointment. Oh, okay. In that case, I'll maybe try someone else.", uz: "James yig'ilishdami yoki boshqa narsadami? Yo'q, u tish shifokoriga ketgan. Oh, yaxshi. Unda boshqa birov bilan gaplashaman.", repeat: 2 },
          { speaker: "Speaker 9", text: "Do you know who's taking Derek's place at the conference? I'm pretty sure it's Linda, but I may be wrong. She won't have the easiest of tasks standing in for Derek.", uz: "Konferentsiyada Derekning o'rnini kim egallashini bilasizmi? Ishonchim komil, bu Linda, lekin xato qilishim mumkin. Derekning o'rnini bosish oson ish emas.", repeat: 2 },
          { speaker: "Speaker 10", text: "Oh, there you are, Jim. Your visitor's waiting for you at reception. Okay, thanks. It's Martin Farrell. He's our external consultant on my GTO project team. I told them you were probably on your way down to pick him up.", uz: "Oh, mana siz, Jim. Mehmoningiz qabulxonada kutmoqda. Yaxshi, rahmat. Bu Martin Farrell. U mening GTO loyiha jamoamdagi tashqi maslahatchi. Men ularga siz uni kutib olish uchun ketayotganingizni aytdim.", repeat: 2 }
        ],
        words: [
          { en: "seemed", uz: "ko'rindi" },
          { en: "happy", uz: "xursand" },
          { en: "meeting", uz: "yig'ilish" },
          { en: "moving", uz: "o'tmoq" },
          { en: "sales department", uz: "savdo bo'limi" },
          { en: "seven years", uz: "yetti yil" },
          { en: "paper files", uz: "qog'oz fayllar" },
          { en: "recycling bin", uz: "qayta ishlash qutisi" },
          { en: "needed", uz: "kerak" },
          { en: "contact", uz: "murojaat qilmoq" },
          { en: "software issue", uz: "dasturiy ta'minot muammosi" },
          { en: "instructions", uz: "ko'rsatmalar" },
          { en: "fix", uz: "tuzatmoq" },
          { en: "contract", uz: "shartnoma" },
          { en: "lawyer", uz: "advokat" },
          { en: "seats", uz: "joylar" },
          { en: "flight", uz: "parvoz" },
          { en: "prefer", uz: "afzal ko'rmoq" },
          { en: "later one", uz: "keyinroq" },
          { en: "check", uz: "tekshirmoq" },
          { en: "worried", uz: "xavotirda" },
          { en: "presentation", uz: "taqdimot" },
          { en: "preparation", uz: "tayyorgarlik" },
          { en: "team leader", uz: "jamoa rahbari" },
          { en: "pleased", uz: "xursand" },
          { en: "convinced", uz: "ishonchli" },
          { en: "meeting", uz: "yig'ilish" },
          { en: "dental appointment", uz: "tish shifokoriga uchrashuv" },
          { en: "conference", uz: "konferentsiya" },
          { en: "taking place", uz: "o'rnini egallamoq" },
          { en: "easier", uz: "osonroq" },
          { en: "external consultant", uz: "tashqi maslahatchi" },
          { en: "reception", uz: "qabulxona" },
          { en: "pick up", uz: "kutib olmoq" }
        ],
        questions: [
          { id: "p1a45q1", question: "", options: [
            { text: "He's moving to the sales department.", correct: true },
            { text: "He's leaving the company.", correct: false },
            { text: "He's been with us for ten years.", correct: false },
            { text: "He's retiring next week.", correct: false }
          ]},
          { id: "p1a45q2", question: "", options: [
            { text: "They should be put in the recycling bin.", correct: true },
            { text: "They should be kept forever.", correct: false },
            { text: "They should be thrown away.", correct: false },
            { text: "They should be given to a colleague.", correct: false }
          ]},
          { id: "p1a45q3", question: "", options: [
            { text: "IT gave instructions on how to fix the software issue.", correct: true },
            { text: "IT said the software cannot be fixed.", correct: false },
            { text: "IT asked to buy new software.", correct: false },
            { text: "IT ignored the request.", correct: false }
          ]},
          { id: "p1a45q4", question: "", options: [
            { text: "He is not sure if he needs to show it to the lawyer.", correct: true },
            { text: "He will definitely show it to the lawyer.", correct: false },
            { text: "He has already shown it to the lawyer.", correct: false },
            { text: "He doesn't have a lawyer friend.", correct: false }
          ]},
          { id: "p1a45q5", question: "", options: [
            { text: "She would prefer a later flight.", correct: true },
            { text: "She wants the 17:20 flight.", correct: false },
            { text: "She doesn't want to go to Dublin.", correct: false },
            { text: "She will drive to Dublin.", correct: false }
          ]},
          { id: "p1a45q6", question: "", options: [
            { text: "She is feeling better because she has prepared a lot.", correct: true },
            { text: "She is still very worried.", correct: false },
            { text: "She doesn't want to give the presentation.", correct: false },
            { text: "She is angry at her colleague.", correct: false }
          ]},
          { id: "p1a45q7", question: "", options: [
            { text: "He is not convinced John has what it takes.", correct: true },
            { text: "He is sure John will be a great team leader.", correct: false },
            { text: "He is angry that John got the job.", correct: false },
            { text: "He doesn't know John.", correct: false }
          ]},
          { id: "p1a45q8", question: "", options: [
            { text: "James is at a dental appointment.", correct: true },
            { text: "James is in a meeting.", correct: false },
            { text: "James is at home.", correct: false },
            { text: "James is on holiday.", correct: false }
          ]},
          { id: "p1a45q9", question: "", options: [
            { text: "Linda will take Derek's place at the conference.", correct: true },
            { text: "Derek will attend the conference himself.", correct: false },
            { text: "The speaker is sure about who is replacing Derek.", correct: false },
            { text: "It will be an easy task for Linda.", correct: false }
          ]},
          { id: "p1a45q10", question: "", options: [
            { text: "Martin Farrell is the external consultant on the GTO project.", correct: true },
            { text: "Martin Farrell is the receptionist.", correct: false },
            { text: "Martin Farrell is Jim's boss.", correct: false },
            { text: "Martin Farrell is a new team member.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A46",
        title: "Part 1 — Audio 46",
        level: "A2",
        description: "Exercise forty-six. Sentences in different situations.",
        descriptionUz: "O'ttiz oltinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio46.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "Have you got that book I lent you last week?", uz: "O'tgan hafta sizga qarz bergan kitobim bormi?", repeat: 2 },
          { speaker: "Speaker 2", text: "Did you enjoy the play?", uz: "Spektakl sizga yoqdimi?", repeat: 2 },
          { speaker: "Speaker 3", text: "You don't know where the bus stop is, do you?", uz: "Avtobus bekati qayerda ekanligini bilmaysizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "How did lunch with your grandparents go?", uz: "Bobongiz va buvingiz bilan tushlik qanday o'tdi?", repeat: 2 },
          { speaker: "Speaker 5", text: "I'm sorry you didn't pass your driving test.", uz: "Haydovchilik imtihonidan o'ta olmaganimni uchun uzr.", repeat: 2 },
          { speaker: "Speaker 6", text: "Could you say that number again, please?", uz: "O'sha raqamni yana bir marta ayta olasizmi, iltimos?", repeat: 2 },
          { speaker: "Speaker 7", text: "I'm so glad to see you again after such a long time.", uz: "Shuncha vaqtdan keyin sizni yana ko'rganimdan juda xursandman.", repeat: 2 }
        ],
        words: [
          { en: "lent", uz: "qarz berdi" },
          { en: "last week", uz: "o'tgan hafta" },
          { en: "enjoy", uz: "zavqlanmoq" },
          { en: "play", uz: "spektakl" },
          { en: "bus stop", uz: "avtobus bekati" },
          { en: "lunch", uz: "tushlik" },
          { en: "grandparents", uz: "bobo va buvi" },
          { en: "sorry", uz: "uzr" },
          { en: "pass", uz: "o'tmoq" },
          { en: "driving test", uz: "haydovchilik imtihoni" },
          { en: "say again", uz: "qayta aytmoq" },
          { en: "glad", uz: "xursand" },
          { en: "long time", uz: "uzoq vaqt" }
        ],
        questions: [
          { id: "p1a46q1", question: "", options: [
            { text: "Yes, I have it. Here you are.", correct: true },
            { text: "No, I lost it.", correct: false },
            { text: "I don't remember.", correct: false },
            { text: "I gave it to someone else.", correct: false }
          ]},
          { id: "p1a46q2", question: "", options: [
            { text: "Yes, I really enjoyed it.", correct: true },
            { text: "No, the play was boring.", correct: false },
            { text: "I didn't watch it.", correct: false },
            { text: "I don't like plays.", correct: false }
          ]},
          { id: "p1a46q3", question: "", options: [
            { text: "Yes, it's just around the corner.", correct: true },
            { text: "No, I don't know.", correct: false },
            { text: "The bus stop is far.", correct: false },
            { text: "You can walk.", correct: false }
          ]},
          { id: "p1a46q4", question: "", options: [
            { text: "It went really well, thank you.", correct: true },
            { text: "I didn't go.", correct: false },
            { text: "The lunch was bad.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a46q5", question: "", options: [
            { text: "Don't worry. You can try again.", correct: true },
            { text: "You are a bad driver.", correct: false },
            { text: "The test was easy.", correct: false },
            { text: "I don't care.", correct: false }
          ]},
          { id: "p1a46q6", question: "", options: [
            { text: "Yes, of course. It's 245-6780.", correct: true },
            { text: "No, I can't remember.", correct: false },
            { text: "The number is wrong.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a46q7", question: "", options: [
            { text: "It's great to see you too.", correct: true },
            { text: "I don't remember you.", correct: false },
            { text: "It's been a long time.", correct: false },
            { text: "I am busy.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A47",
        title: "Part 1 — Audio 47",
        level: "A2",
        description: "Exercise forty-seven. Sentences in different situations.",
        descriptionUz: "O'ttiz yettinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio47.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What a pity the party's over so soon.", uz: "Ziyofat shuncha tez tugagani achinarli.", repeat: 2 },
          { speaker: "Speaker 2", text: "Could I possibly use your computer to check my flight?", uz: "Parvozimni tekshirish uchun kompyuteringizdan foydalansam maylimi?", repeat: 2 },
          { speaker: "Speaker 3", text: "What was her name again?", uz: "Uning ismi nima edi?", repeat: 2 },
          { speaker: "Speaker 4", text: "This is my favourite song of all time.", uz: "Bu mening eng sevimli qo'shig'im.", repeat: 2 },
          { speaker: "Speaker 5", text: "So, what are you doing these days?", uz: "Xo'sh, shu kunlarda nima qilyapsiz?", repeat: 2 },
          { speaker: "Speaker 6", text: "Why is he leaving?", uz: "Nega u ketyapti?", repeat: 2 },
          { speaker: "Speaker 7", text: "Could you come back a little later?", uz: "Biroz keyinroq kela olasizmi?", repeat: 2 }
        ],
        words: [
          { en: "what a pity", uz: "achinarli" },
          { en: "party", uz: "ziyofat" },
          { en: "over", uz: "tugagan" },
          { en: "so soon", uz: "shuncha tez" },
          { en: "possibly", uz: "mumkin" },
          { en: "use", uz: "foydalanmoq" },
          { en: "computer", uz: "kompyuter" },
          { en: "check", uz: "tekshirmoq" },
          { en: "flight", uz: "parvoz" },
          { en: "name", uz: "ism" },
          { en: "again", uz: "yana" },
          { en: "favourite", uz: "sevimli" },
          { en: "song", uz: "qo'shiq" },
          { en: "of all time", uz: "eng" },
          { en: "these days", uz: "shu kunlarda" },
          { en: "why", uz: "nega" },
          { en: "leaving", uz: "ketmoq" },
          { en: "come back", uz: "qaytmoq" },
          { en: "later", uz: "keyinroq" }
        ],
        questions: [
          { id: "p1a47q1", question: "", options: [
            { text: "Yes, it was a wonderful party.", correct: true },
            { text: "The party was boring.", correct: false },
            { text: "I didn't go to the party.", correct: false },
            { text: "I don't like parties.", correct: false }
          ]},
          { id: "p1a47q2", question: "", options: [
            { text: "Of course, go ahead.", correct: true },
            { text: "No, you can't.", correct: false },
            { text: "The computer is broken.", correct: false },
            { text: "I am using it.", correct: false }
          ]},
          { id: "p1a47q3", question: "", options: [
            { text: "Her name is Sarah.", correct: true },
            { text: "I don't know her.", correct: false },
            { text: "I forgot her name.", correct: false },
            { text: "She is my sister.", correct: false }
          ]},
          { id: "p1a47q4", question: "", options: [
            { text: "It's a great song.", correct: true },
            { text: "I don't like this song.", correct: false },
            { text: "The song is old.", correct: false },
            { text: "I prefer other music.", correct: false }
          ]},
          { id: "p1a47q5", question: "", options: [
            { text: "I'm working at a new company.", correct: true },
            { text: "I am busy.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I am at home.", correct: false }
          ]},
          { id: "p1a47q6", question: "", options: [
            { text: "He got a better job offer.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "He is angry.", correct: false },
            { text: "He is tired.", correct: false }
          ]},
          { id: "p1a47q7", question: "", options: [
            { text: "Sure, I'll come back in an hour.", correct: true },
            { text: "No, I can't come back.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I don't know.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A48",
        title: "Part 1 — Audio 48",
        level: "A2",
        description: "Exercise forty-eight. Sentences in different situations.",
        descriptionUz: "O'ttiz sakkizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio48.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What will you do?", uz: "Nima qilasiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "I don't want much to eat, thanks.", uz: "Men ko'p ovqat xohlamayman, rahmat.", repeat: 2 },
          { speaker: "Speaker 3", text: "I can't come to the meeting.", uz: "Men yig'ilishga kela olmayman.", repeat: 2 },
          { speaker: "Speaker 4", text: "It's not a very nice day, is it?", uz: "Bugun ob-havo unchalik yaxshi emas, to'g'rimi?", repeat: 2 },
          { speaker: "Speaker 5", text: "What did the email say?", uz: "Elektron xatda nima deyilgan?", repeat: 2 },
          { speaker: "Speaker 6", text: "I'll tell John when I see him.", uz: "Jonni ko'rganimda aytaman.", repeat: 2 }
        ],
        words: [
          { en: "what will you do", uz: "nima qilasiz" },
          { en: "much", uz: "ko'p" },
          { en: "eat", uz: "yemoq" },
          { en: "come", uz: "kelmoq" },
          { en: "meeting", uz: "yig'ilish" },
          { en: "nice day", uz: "yaxshi kun" },
          { en: "email", uz: "elektron xat" },
          { en: "say", uz: "aytmoq" },
          { en: "tell", uz: "aytmoq" },
          { en: "see", uz: "ko'rmoq" }
        ],
        questions: [
          { id: "p1a48q1", question: "", options: [
            { text: "I will go to the cinema.", correct: true },
            { text: "I don't know.", correct: false },
            { text: "I am busy.", correct: false },
            { text: "I will stay at home.", correct: false }
          ]},
          { id: "p1a48q2", question: "", options: [
            { text: "Just a sandwich, please.", correct: true },
            { text: "I am very hungry.", correct: false },
            { text: "I want a lot of food.", correct: false },
            { text: "I don't like food.", correct: false }
          ]},
          { id: "p1a48q3", question: "", options: [
            { text: "That's OK. I'll tell you what happened.", correct: true },
            { text: "You must come.", correct: false },
            { text: "The meeting is important.", correct: false },
            { text: "I am angry.", correct: false }
          ]},
          { id: "p1a48q4", question: "", options: [
            { text: "No, it's cold and rainy.", correct: true },
            { text: "Yes, it's beautiful.", correct: false },
            { text: "I like this weather.", correct: false },
            { text: "The weather is fine.", correct: false }
          ]},
          { id: "p1a48q5", question: "", options: [
            { text: "It said the meeting is cancelled.", correct: true },
            { text: "I didn't read it.", correct: false },
            { text: "The email was long.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a48q6", question: "", options: [
            { text: "Thanks, that's very kind of you.", correct: true },
            { text: "Don't tell him.", correct: false },
            { text: "John is busy.", correct: false },
            { text: "I will tell him myself.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A49",
        title: "Part 1 — Audio 49",
        level: "A2",
        description: "Exercise forty-nine. Sentences in different situations.",
        descriptionUz: "O'ttiz to'qqizinchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio49.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "What would you like for your leaving present?", uz: "Ketish sovg'angiz uchun nima xohlaysiz?", repeat: 2 },
          { speaker: "Speaker 2", text: "We can meet after lunch.", uz: "Tushlikdan keyin uchrashamiz.", repeat: 2 },
          { speaker: "Speaker 3", text: "Can you call me as soon as he becomes available?", uz: "U bo'sh bo'lishi bilan menga qo'ng'iroq qila olasizmi?", repeat: 2 },
          { speaker: "Speaker 4", text: "Do you have many business contacts in the area?", uz: "Bu hududda ko'p biznes aloqalaringiz bormi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Let me know what you think of the report.", uz: "Hisobot haqida nima deb o'ylayotganingizni menga ayting.", repeat: 2 }
        ],
        words: [
          { en: "would like", uz: "xohlamoq" },
          { en: "leaving present", uz: "ketish sovg'asi" },
          { en: "meet", uz: "uchrashmoq" },
          { en: "after lunch", uz: "tushlikdan keyin" },
          { en: "call", uz: "qo'ng'iroq qilmoq" },
          { en: "as soon as", uz: "bilan birga" },
          { en: "available", uz: "bo'sh" },
          { en: "business contacts", uz: "biznes aloqalar" },
          { en: "area", uz: "hudud" },
          { en: "let me know", uz: "xabar bering" },
          { en: "think of", uz: "haqida o'ylamoq" },
          { en: "report", uz: "hisobot" }
        ],
        questions: [
          { id: "p1a49q1", question: "", options: [
            { text: "A book would be nice, thank you.", correct: true },
            { text: "I don't want anything.", correct: false },
            { text: "I don't like presents.", correct: false },
            { text: "You don't need to give me anything.", correct: false }
          ]},
          { id: "p1a49q2", question: "", options: [
            { text: "OK, let's meet at 2 pm.", correct: true },
            { text: "I am busy after lunch.", correct: false },
            { text: "Lunch is at noon.", correct: false },
            { text: "I don't like lunch.", correct: false }
          ]},
          { id: "p1a49q3", question: "", options: [
            { text: "Yes, of course. I'll call you.", correct: true },
            { text: "No, I can't call.", correct: false },
            { text: "He is busy.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a49q4", question: "", options: [
            { text: "Yes, I have several contacts here.", correct: true },
            { text: "No, I don't have any.", correct: false },
            { text: "I don't know.", correct: false },
            { text: "I don't like business.", correct: false }
          ]},
          { id: "p1a49q5", question: "", options: [
            { text: "Sure, I'll read it and tell you.", correct: true },
            { text: "I don't like reports.", correct: false },
            { text: "The report is long.", correct: false },
            { text: "I am busy.", correct: false }
          ]}
        ]
      }      ,
      {
        id: "CEFR-P1-A50",
        title: "Part 1 — Audio 50",
        level: "A2",
        description: "Exercise fifty. Sentences in different situations.",
        descriptionUz: "Elliginchi mashq. Turli vaziyatlardagi gaplar.",
        audioUrl: "audios/cefr/part1/audio50.mp3",
        speakers: [
          { speaker: "Speaker 1", text: "I'm fed up with mosquitoes.", uz: "Men chivinlardan charchadim.", repeat: 2 },
          { speaker: "Speaker 2", text: "What do you think of going to dentists?", uz: "Tish shifokorlariga borish haqida nima deb o'ylaysiz?", repeat: 2 },
          { speaker: "Speaker 3", text: "Is it faster to take a taxi or walk to school?", uz: "Maktabga taksida bormoq tezroqmi yoki piyoda?", repeat: 2 },
          { speaker: "Speaker 4", text: "Did you finish the test quickly?", uz: "Testni tez tugatdingizmi?", repeat: 2 },
          { speaker: "Speaker 5", text: "Do you think Tom stole the money?", uz: "Sizningcha, Tom pulni o'g'irladimi?", repeat: 2 },
          { speaker: "Speaker 6", text: "Buying expensive books is not good idea, is it?", uz: "Qimmat kitoblar sotib olish yaxshi fikr emas, to'g'rimi?", repeat: 2 },
          { speaker: "Speaker 7", text: "I am very nervous. I don't know what to do.", uz: "Men juda asabiyman. Nima qilishni bilmayman.", repeat: 2 },
          { speaker: "Speaker 8", text: "I'm going to leave school and start working in a shop.", uz: "Men maktabni tashlab, do'konda ishlashni boshlamoqchiman.", repeat: 2 }
        ],
        words: [
          { en: "fed up with", uz: "charchadim" },
          { en: "mosquitoes", uz: "chivinlar" },
          { en: "dentists", uz: "tish shifokorlari" },
          { en: "faster", uz: "tezroq" },
          { en: "take a taxi", uz: "taksi olmoq" },
          { en: "walk", uz: "piyoda yurmoq" },
          { en: "school", uz: "maktab" },
          { en: "finish", uz: "tugatmoq" },
          { en: "test", uz: "test" },
          { en: "quickly", uz: "tez" },
          { en: "stole", uz: "o'g'irladi" },
          { en: "money", uz: "pul" },
          { en: "expensive", uz: "qimmat" },
          { en: "books", uz: "kitoblar" },
          { en: "good idea", uz: "yaxshi fikr" },
          { en: "nervous", uz: "asabiy" },
          { en: "don't know", uz: "bilmayman" },
          { en: "leave school", uz: "maktabni tashlamoq" },
          { en: "start working", uz: "ishlashni boshlamoq" },
          { en: "shop", uz: "do'kon" }
        ],
        questions: [
          { id: "p1a50q1", question: "", options: [
            { text: "Yes, they are really annoying.", correct: true },
            { text: "I like mosquitoes.", correct: false },
            { text: "Mosquitoes are not a problem.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a50q2", question: "", options: [
            { text: "I think it's necessary for our health.", correct: true },
            { text: "I don't like dentists.", correct: false },
            { text: "Dentists are expensive.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a50q3", question: "", options: [
            { text: "It's faster to take a taxi.", correct: true },
            { text: "Walking is faster.", correct: false },
            { text: "Both are the same.", correct: false },
            { text: "I don't know.", correct: false }
          ]},
          { id: "p1a50q4", question: "", options: [
            { text: "Yes, I finished it quickly.", correct: true },
            { text: "No, it took a long time.", correct: false },
            { text: "The test was difficult.", correct: false },
            { text: "I didn't take the test.", correct: false }
          ]},
          { id: "p1a50q5", question: "", options: [
            { text: "I don't think Tom stole the money.", correct: true },
            { text: "Yes, I think Tom stole it.", correct: false },
            { text: "I don't know Tom.", correct: false },
            { text: "Tom is a thief.", correct: false }
          ]},
          { id: "p1a50q6", question: "", options: [
            { text: "I agree. It's better to borrow from the library.", correct: true },
            { text: "I disagree. Expensive books are better.", correct: false },
            { text: "Books are always expensive.", correct: false },
            { text: "I don't like reading.", correct: false }
          ]},
          { id: "p1a50q7", question: "", options: [
            { text: "Take a deep breath and relax.", correct: true },
            { text: "You should be nervous.", correct: false },
            { text: "I don't know what to say.", correct: false },
            { text: "Being nervous is normal.", correct: false }
          ]},
          { id: "p1a50q8", question: "", options: [
            { text: "Are you sure? Education is important.", correct: true },
            { text: "That's a great idea.", correct: false },
            { text: "Working in a shop is boring.", correct: false },
            { text: "You should stay in school.", correct: false }
          ]}
        ]
      }
    ],
        "Part 2": [
      {
        id: "CEFR-P2-A1",
        title: "Part 2 — Audio 1",
        level: "B1",
        description: "A student gives a review of a new video game called Sky Jam.",
        descriptionUz: "Talaba Sky Jam nomli yangi video o'yin haqida sharh beradi.",
        audioUrl: "audios/cefr/part2/audio1.mp3",
        speakers: [
          { speaker: "Speaker", text: "Hi, everyone. I'm going to tell you about a new video game that I've played a lot recently called Sky Jam. It's produced by the same company that made Road Jam a few years ago, which was set in a city, of course. Instead of streets and huge buildings, though, you'll find yourself living in a rainforest in this game.", uz: "Hammaga salom. Men yaqinda ko'p o'ynagan Sky Jam nomli yangi video o'yin haqida aytib bermoqchiman. Uni bir necha yil oldin shahar muhitida bo'lgan Road Jam o'yinini yaratgan kompaniya ishlab chiqargan. Lekin bu o'yinda ko'chalar va ulkan binolar o'rniga o'zingizni yomg'ir o'rmonida yashayotgan holda topasiz.", repeat: 1 },
          { speaker: "Speaker", text: "It's an unusual game because you have to answer questions in order to make progress, as well as by moving through the environment. You'll be asked all sorts of things regarding insects, which you have to learn on the way from the many helpful creatures you meet, such as butterflies and bats.", uz: "Bu g'ayrioddiy o'yin, chunki oldinga siljish uchun muhitda harakatlanish bilan birga savollarga ham javob berishingiz kerak. Sizdan hasharotlar haqida turli savollar so'raladi, ularni yo'lda uchraydigan kapalaklar va ko'rshapalaklar kabi ko'plab yordamchi jonivorlardan o'rganishingiz kerak.", repeat: 1 },
          { speaker: "Speaker", text: "There are 30 levels in the whole game, which are supposed to become more and more challenging as you go on. I found the one called 'The Monkey' almost impossible, even though it comes well before the last level called 'The Frog,' which didn't seem so difficult.", uz: "Butun o'yinda 30 ta bosqich bor, ular davom etgan sari tobora qiyinlashib borishi kerak. 'Maymun' deb nomlangan bosqichni deyarli imkonsiz deb topdim, garchi u 'Qurbaqa' deb nomlangan oxirgi bosqichdan ancha oldin kelsa ham, u unchalik qiyin tuyulmadi.", repeat: 1 },
          { speaker: "Speaker", text: "There are lots of things to love about this game. The story you learn about as you continue through the game is fantastic, second only to the characters you can play, who are lovely and extremely interesting, too. Learning to play the game is easy and fun, too.", uz: "Bu o'yinda sevish mumkin bo'lgan ko'p narsa bor. O'yin davomida o'rganadigan hikoya ajoyib, faqat siz o'ynay oladigan personajlardan keyin turadi, ular ham yoqimli va nihoyatda qiziqarli. O'yinni o'rganish ham oson va qiziqarli.", repeat: 1 },
          { speaker: "Speaker", text: "Unfortunately, unlike the eight players who could play against each other in Road Jam, six people at the most can join in this game at any one time. I've found this to be a few too many, though, and prefer playing in a group of four.", uz: "Afsuski, Road Jam da bir-biriga qarshi o'ynay oladigan sakkiz o'yinchidan farqli o'laroq, bu o'yinga bir vaqtning o'zida ko'pi bilan olti kishi qo'shila oladi. Lekin men buni biroz ko'p deb topdim va to'rt kishilik guruhda o'ynashni afzal ko'raman.", repeat: 1 },
          { speaker: "Speaker", text: "You can find out more about the game online. If you're interested, visit the company's website, www.lombardio.com. I'll spell that for you. It's L-O-M-B-A-R-D-I-O.", uz: "O'yin haqida ko'proq ma'lumotni internetda topishingiz mumkin. Agar qiziqsangiz, kompaniyaning www.lombardio.com veb-saytiga tashrif buyuring. Buni harflab aytaman: L-O-M-B-A-R-D-I-O.", repeat: 1 }
        ],
        words: [
          { en: "video game", uz: "video o'yin" },
          { en: "review", uz: "sharh" },
          { en: "produced", uz: "ishlab chiqarilgan" },
          { en: "company", uz: "kompaniya" },
          { en: "set in", uz: "muhitida bo'lmoq" },
          { en: "rainforest", uz: "yomg'ir o'rmoni" },
          { en: "unusual", uz: "g'ayrioddiy" },
          { en: "answer questions", uz: "savollarga javob bermoq" },
          { en: "make progress", uz: "oldinga siljimoq" },
          { en: "environment", uz: "muhit" },
          { en: "insects", uz: "hasharotlar" },
          { en: "creatures", uz: "jonivorlar" },
          { en: "butterflies", uz: "kapalaklar" },
          { en: "bats", uz: "ko'rshapalaklar" },
          { en: "levels", uz: "bosqichlar" },
          { en: "challenging", uz: "qiyin" },
          { en: "impossible", uz: "imkonsiz" },
          { en: "fantastic", uz: "ajoyib" },
          { en: "characters", uz: "personajlar" },
          { en: "interesting", uz: "qiziqarli" },
          { en: "players", uz: "o'yinchilar" },
          { en: "group", uz: "guruh" },
          { en: "website", uz: "veb-sayt" },
          { en: "spell", uz: "harflab aytmoq" }
        ],
        questions: [
          { id: "p2a1q1", question: "", options: [
            { text: "It is set in a rainforest.", correct: true },
            { text: "It is set in a city.", correct: false },
            { text: "It is set in a desert.", correct: false },
            { text: "It is set in space.", correct: false }
          ]},
          { id: "p2a1q2", question: "", options: [
            { text: "You have to answer questions to make progress.", correct: true },
            { text: "You have to fight enemies.", correct: false },
            { text: "You have to solve puzzles only.", correct: false },
            { text: "You have to collect coins.", correct: false }
          ]},
          { id: "p2a1q3", question: "", options: [
            { text: "The level called 'The Monkey'.", correct: true },
            { text: "The level called 'The Frog'.", correct: false },
            { text: "The first level.", correct: false },
            { text: "The last level.", correct: false }
          ]},
          { id: "p2a1q4", question: "", options: [
            { text: "The characters he can play.", correct: true },
            { text: "The music.", correct: false },
            { text: "The graphics.", correct: false },
            { text: "The price.", correct: false }
          ]},
          { id: "p2a1q5", question: "", options: [
            { text: "Six people at most can join in the game.", correct: true },
            { text: "Eight people can play together.", correct: false },
            { text: "Only one person can play.", correct: false },
            { text: "Ten people can join in.", correct: false }
          ]},
          { id: "p2a1q6", question: "", options: [
            { text: "www.lombardio.com", correct: true },
            { text: "www.lombardia.com", correct: false },
            { text: "www.lombard.com", correct: false },
            { text: "www.lombardo.com", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A2",
        title: "Part 2 — Audio 2",
        level: "B1",
        description: "A teacher gives information about a school photography competition.",
        descriptionUz: "O'qituvchi maktab fotografiya tanlovi haqida ma'lumot beradi.",
        audioUrl: "audios/cefr/part2/audio2.mp3",
        speakers: [
          { speaker: "Speaker", text: "Listen, everyone. I've got some information about this year's school photography competition. As you'll probably remember, last year's competition asked you to focus on the topic of travel, but photos should have something to do with the environment this time.", uz: "Hamma tinglang. Bu yilgi maktab fotografiya tanlovi haqida ma'lumotim bor. Eslagan bo'lsangiz kerak, o'tgan yilgi tanlov sayohat mavzusiga e'tibor qaratishni so'ragan edi, lekin bu safar fotosuratlar atrof-muhit bilan bog'liq bo'lishi kerak.", repeat: 1 },
          { speaker: "Speaker", text: "As in previous years, there are certain things that we want the photographs to include. We want all the pictures to have wildlife in them, so we're not looking for photos that only show landscapes or people.", uz: "Oldingi yillarda bo'lgani kabi, fotosuratlarda bo'lishini istagan ba'zi narsalar bor. Biz barcha suratlarda yovvoyi tabiat bo'lishini xohlaymiz, shuning uchun faqat manzara yoki odamlarni ko'rsatadigan suratlarni qidirmayapmiz.", repeat: 1 },
          { speaker: "Speaker", text: "The headteacher has decided to ask someone from outside the school to judge the competition this year. She was hoping that local artist Sally Graves would be able to judge the entries, but she's actually away at that time. Writer James McKay has agreed to help us instead.", uz: "Direktor bu yil tanlovni baholash uchun maktabdan tashqaridan birovni taklif qilishga qaror qildi. U mahalliy rassam Salli Greyvs tanlov ishlarini baholay oladi deb umid qilgan edi, lekin u aslida o'sha paytda yo'q. Yozuvchi Jeyms Makkey o'rniga bizga yordam berishga rozi bo'ldi.", repeat: 1 },
          { speaker: "Speaker", text: "It was felt that most keen photographers already have the photography books or equipment they need, so the organizers have decided that the winner will receive a photography course run by Central College instead. The college was also hoping to have a small photography exhibition for winners, but their gallery is too busy putting on other shows, I'm afraid.", uz: "Ko'pchilik ishtiyoqmand fotosuratchilar allaqachon kerakli fotografiya kitoblari yoki jihozlariga ega deb hisoblandi, shuning uchun tashkilotchilar g'olib Central College tomonidan o'tkaziladigan fotografiya kursini olishiga qaror qilishdi. Kollej ham g'oliblar uchun kichik fotografiya ko'rgazmasini o'tkazishni umid qilgan edi, lekin afsuski, ularning galereyasi boshqa ko'rgazmalar bilan juda band.", repeat: 1 },
          { speaker: "Speaker", text: "The winner of the competition will be announced on the 11th of March. If you wish to enter, please make sure we receive your photos by the 15th of February, as the judging will take place on the 19th of February.", uz: "Tanlov g'olibi 11-martda e'lon qilinadi. Agar qatnashmoqchi bo'lsangiz, iltimos, fotosuratlaringizni 15-fevralgacha qabul qilishimizga ishonch hosil qiling, chunki baholash 19-fevralda bo'lib o'tadi.", repeat: 1 },
          { speaker: "Speaker", text: "So, if you're interested, send your entry to the school secretary, Mrs. Mitchell, not to me or the headteacher. I'll give you her email address. It's k.mitchell—that's spelled M-I-T-C-H-E-double-L—at school.com. Good luck.", uz: "Xo'sh, agar qiziqsangiz, ishingizni menga yoki direktorga emas, maktab kotibi Mitchel xonimga yuboring. Uning elektron pochta manzilini beraman: k.mitchell — M-I-T-C-H-E-qo'sh-L — school.com da. Omad.", repeat: 1 }
        ],
        words: [
          { en: "photography competition", uz: "fotografiya tanlovi" },
          { en: "focus on", uz: "e'tibor qaratmoq" },
          { en: "topic", uz: "mavzu" },
          { en: "environment", uz: "atrof-muhit" },
          { en: "include", uz: "o'z ichiga olmoq" },
          { en: "wildlife", uz: "yovvoyi tabiat" },
          { en: "landscapes", uz: "manzaralar" },
          { en: "headteacher", uz: "direktor" },
          { en: "judge", uz: "baholamoq" },
          { en: "entries", uz: "tanlov ishlari" },
          { en: "artist", uz: "rassam" },
          { en: "writer", uz: "yozuvchi" },
          { en: "winner", uz: "g'olib" },
          { en: "course", uz: "kurs" },
          { en: "exhibition", uz: "ko'rgazma" },
          { en: "gallery", uz: "galereya" },
          { en: "announced", uz: "e'lon qilindi" },
          { en: "judging", uz: "baholash" },
          { en: "school secretary", uz: "maktab kotibi" },
          { en: "email address", uz: "elektron pochta manzili" }
        ],
        questions: [
          { id: "p2a2q1", question: "", options: [
            { text: "The environment.", correct: true },
            { text: "Travel.", correct: false },
            { text: "People.", correct: false },
            { text: "Landscapes.", correct: false }
          ]},
          { id: "p2a2q2", question: "", options: [
            { text: "They must include wildlife.", correct: true },
            { text: "They must show only landscapes.", correct: false },
            { text: "They must show people.", correct: false },
            { text: "They must be black and white.", correct: false }
          ]},
          { id: "p2a2q3", question: "", options: [
            { text: "Writer James McKay.", correct: true },
            { text: "Local artist Sally Graves.", correct: false },
            { text: "The headteacher.", correct: false },
            { text: "Mrs. Mitchell.", correct: false }
          ]},
          { id: "p2a2q4", question: "", options: [
            { text: "A photography course at Central College.", correct: true },
            { text: "A photography book.", correct: false },
            { text: "New photography equipment.", correct: false },
            { text: "A small exhibition.", correct: false }
          ]},
          { id: "p2a2q5", question: "", options: [
            { text: "By the 15th of February.", correct: true },
            { text: "By the 19th of February.", correct: false },
            { text: "By the 11th of March.", correct: false },
            { text: "By the 1st of March.", correct: false }
          ]},
          { id: "p2a2q6", question: "", options: [
            { text: "Send it to Mrs. Mitchell.", correct: true },
            { text: "Send it to the headteacher.", correct: false },
            { text: "Send it to the teacher.", correct: false },
            { text: "Send it to James McKay.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A3",
        title: "Part 2 — Audio 3",
        level: "B1",
        description: "A teacher gives information about a school trip to a farm.",
        descriptionUz: "O'qituvchi fermaga maktab sayohati haqida ma'lumot beradi.",
        audioUrl: "audios/cefr/part2/audio3.mp3",
        speakers: [
          { speaker: "Speaker", text: "Good morning, everyone. I'm going to tell you about the school trip to the farm tomorrow. As I told you last week, you need to wait for the bus by the school gate. So don't go to the bus stop or come straight into the playground like you usually do.", uz: "Xayrli tong, hammaga. Men sizga ertaga fermaga maktab sayohati haqida aytib bermoqchiman. O'tgan hafta aytganimdek, avtobusni maktab darvozasi yonida kutishingiz kerak. Shuning uchun avtobus bekati tomon bormang yoki odatdagidek to'g'ridan-to'g'ri o'yin maydoniga kirmang.", repeat: 1 },
          { speaker: "Speaker", text: "The farm is providing us all with a nice packed lunch, so there's no need to bring one yourself. It'd be great if you could make sure you've got a drink, though, as it can get quite hot on the bus.", uz: "Ferma barchamizga mazali tayyor tushlik beradi, shuning uchun o'zingiz olib kelishingiz shart emas. Lekin avtobusda juda issiq bo'lishi mumkinligi sababli, ichimlik olishingizga ishonch hosil qilsangiz yaxshi bo'ladi.", repeat: 1 },
          { speaker: "Speaker", text: "There are lots of different animals on the farm. You're all going to have a go at brushing the horses just after we arrive there at about 9:00 a.m. Shortly after this, you'll learn what farmers give lambs to eat, and you'll be able to give them their breakfast, too.", uz: "Fermada juda ko'p turli hayvonlar bor. Biz ertalab soat 9:00 atrofida yetib borganimizdan so'ng, barchangiz otlarni cho'tkalashga urinib ko'rasiz. Biroz vaqt o'tgach, dehqonlar qo'zilarga nima ovqat berishini bilib olasiz va ularga nonushta berishingiz ham mumkin.", repeat: 1 },
          { speaker: "Speaker", text: "As well as the animals, the farm has lots of activities students can take part in. We're going to do some climbing on the special wall they have there after lunch, and maybe next time we can try one of the other activities, like fishing or playing baseball.", uz: "Hayvonlardan tashqari, fermada talabalar qatnashishi mumkin bo'lgan ko'plab tadbirlar bor. Tushlikdan keyin ularning maxsus devorida toqqa chiqish bilan shug'ullanamiz, ehtimol keyingi safar baliq ovlash yoki beysbol o'ynash kabi boshqa tadbirlardan birini sinab ko'ramiz.", repeat: 1 },
          { speaker: "Speaker", text: "We'll be setting off back to school at about 3:30 p.m. and we'll be back here at 4:15—so 45 minutes after the usual school finish time of 3:30. Please could you let your parents know, especially if they usually come to the school to pick you up?", uz: "Biz maktabga qaytish uchun taxminan 15:30 da yo'lga chiqamiz va 16:15 da bu yerda bo'lamiz — ya'ni odatdagi maktab tugash vaqti 15:30 dan 45 daqiqa keyin. Iltimos, ota-onangizga xabar bering, ayniqsa ular odatda sizni olish uchun maktabga kelishsa.", repeat: 1 },
          { speaker: "Speaker", text: "If you or your parents want to find out more about the farm before we go, you can visit their website. I'll give you the website address. It's www.caffertys.farm.com. I'll spell that for you. It's C-A-double-F-E-R-T-Y-S.farm.com.", uz: "Agar siz yoki ota-onangiz biz borishdan oldin ferma haqida ko'proq bilmoqchi bo'lsangiz, ularning veb-saytiga tashrif buyurishingiz mumkin. Veb-sayt manzilini beraman: www.caffertys.farm.com. Buni harflab aytaman: C-A-qo'sh-F-E-R-T-Y-S.farm.com.", repeat: 1 }
        ],
        words: [
          { en: "school trip", uz: "maktab sayohati" },
          { en: "farm", uz: "ferma" },
          { en: "wait for", uz: "kutmoq" },
          { en: "school gate", uz: "maktab darvozasi" },
          { en: "bus stop", uz: "avtobus bekati" },
          { en: "playground", uz: "o'yin maydoni" },
          { en: "packed lunch", uz: "tayyor tushlik" },
          { en: "drink", uz: "ichimlik" },
          { en: "animals", uz: "hayvonlar" },
          { en: "brushing", uz: "cho'tkalamoq" },
          { en: "horses", uz: "otlar" },
          { en: "lambs", uz: "qo'zilar" },
          { en: "breakfast", uz: "nonushta" },
          { en: "activities", uz: "tadbirlar" },
          { en: "climbing", uz: "toqqa chiqish" },
          { en: "fishing", uz: "baliq ovlash" },
          { en: "baseball", uz: "beysbol" },
          { en: "setting off", uz: "yo'lga chiqmoq" },
          { en: "pick up", uz: "olib ketmoq" },
          { en: "website", uz: "veb-sayt" }
        ],
        questions: [
          { id: "p2a3q1", question: "", options: [
            { text: "By the school gate.", correct: true },
            { text: "At the bus stop.", correct: false },
            { text: "In the playground.", correct: false },
            { text: "At the farm.", correct: false }
          ]},
          { id: "p2a3q2", question: "", options: [
            { text: "A drink.", correct: true },
            { text: "A packed lunch.", "correct": false },
            { text: "A hat.", correct: false },
            { text: "Sunglasses.", correct: false }
          ]},
          { id: "p2a3q3", question: "", options: [
            { text: "Brushing the horses.", correct: true },
            { text: "Feeding the lambs.", correct: false },
            { text: "Climbing the wall.", correct: false },
            { text: "Fishing.", correct: false }
          ]},
          { id: "p2a3q4", question: "", options: [
            { text: "After lunch.", correct: true },
            { text: "Before lunch.", correct: false },
            { text: "In the morning.", correct: false },
            { text: "In the evening.", correct: false }
          ]},
          { id: "p2a3q5", question: "", options: [
            { text: "At 4:15 p.m.", correct: true },
            { text: "At 3:30 p.m.", correct: false },
            { text: "At 5:00 p.m.", correct: false },
            { text: "At 4:45 p.m.", correct: false }
          ]},
          { id: "p2a3q6", question: "", options: [
            { text: "www.caffertys.farm.com", correct: true },
            { text: "www.caffertysfarm.com", correct: false },
            { text: "www.cafartys.farm.com", correct: false },
            { text: "www.caffertys.farm.org", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A4",
        title: "Part 2 — Audio 4",
        level: "B1",
        description: "A teacher gives information about Saturday music classes.",
        descriptionUz: "O'qituvchi shanba musiqiy darslari haqida ma'lumot beradi.",
        audioUrl: "audios/cefr/part2/audio4.mp3",
        speakers: [
          { speaker: "Speaker", text: "Listen, everyone. I know some of you are interested in learning to play a musical instrument, so I have some information about Saturday morning music classes that are starting this week.", uz: "Hamma tinglang. Ba'zilaringiz musiqa asbobini chalishni o'rganishga qiziqishingizni bilaman, shuning uchun bu hafta boshlanadigan shanba ertalabki musiqiy darslar haqida ma'lumotim bor.", repeat: 1 },
          { speaker: "Speaker", text: "There are many classes to choose from for a range of different instruments. You can learn anything from the drums to the guitar. The violin teacher the school usually uses can't make it on Saturdays, but why not have a go at the flute if you prefer classical music?", uz: "Turli asboblar uchun ko'plab darslar bor. Barabanlardan tortib gitaragacha o'rganishingiz mumkin. Maktab odatda foydalanadigan skripka o'qituvchisi shanba kunlari kela olmaydi, lekin agar klassik musiqani afzal ko'rsangiz, nega nay chalishni sinab ko'rmaysiz?", repeat: 1 },
          { speaker: "Speaker", text: "When you arrive at the school, you'll need to collect your instruments. You probably know that these are normally kept in the large cupboard next to the technology room, but we'll make sure they're all ready for you in the drama room, so go straight there, please.", uz: "Maktabga yetib kelganingizda, asboblaringizni olishingiz kerak bo'ladi. Ehtimol, ular odatda texnologiya xonasi yonidagi katta shkafda saqlanishini bilasiz, lekin biz ularning hammasi drama xonasida siz uchun tayyor bo'lishini ta'minlaymiz, shuning uchun iltimos, to'g'ridan-to'g'ri u yerga boring.", repeat: 1 },
          { speaker: "Speaker", text: "You'll need to tell your parents about the cost, of course. They can pay in two different ways. If they decide to pay for each individual class, it'll be £7.75, or they can pay per term, in which case it works out a little cheaper at £72.", uz: "Albatta, ota-onangizga xarajat haqida aytishingiz kerak. Ular ikki xil usulda to'lashlari mumkin. Agar har bir dars uchun alohida to'lashga qaror qilsalar, bu £7.75 bo'ladi yoki ular semestr bo'yicha to'lashlari mumkin, bu holda biroz arzonroq — £72.", repeat: 1 },
          { speaker: "Speaker", text: "There'll be an end-of-term concert for all students, which will take place on the 24th of June and not on the 7th of July, as it says on the school website. You'll be able to play solo—that's by yourself—or with others. Last year, there were several students who joined together in a band and they played together at the concert. This year, though, we'd like to include more people and have an orchestra that students can play in. Family and friends are welcome to come and listen.", uz: "Barcha o'quvchilar uchun semestr oxiri konserti bo'ladi, u maktab veb-saytida yozilganidek 7-iyulda emas, 24-iyunda bo'lib o'tadi. Siz yakka — ya'ni o'zingiz — yoki boshqalar bilan birga chala olasiz. O'tgan yili bir nechta o'quvchilar guruhga birlashib, konsertda birga chalishdi. Bu yil esa biz ko'proq odamlarni jalb qilishni va o'quvchilar chala oladigan orkestrga ega bo'lishni xohlaymiz. Oila va do'stlar tinglashga kelishlari mumkin.", repeat: 1 },
          { speaker: "Speaker", text: "If you or your parents want more information, you'll need to email Mr. Driscoll, the music teacher, on driscoll@school.net. I'll spell that for you. It's D-R-I-S-C-O-double-L at school.net.", uz: "Agar siz yoki ota-onangiz ko'proq ma'lumot olishni xohlasangiz, musiqa o'qituvchisi janob Driskolga driscoll@school.net manzili orqali elektron xat yuborishingiz kerak. Buni harflab aytaman: D-R-I-S-C-O-qo'sh-L — school.net da.", repeat: 1 }
        ],
        words: [
          { en: "musical instrument", uz: "musiqa asbobi" },
          { en: "Saturday morning", uz: "shanba ertalab" },
          { en: "classes", uz: "darslar" },
          { en: "choose from", uz: "tanlamoq" },
          { en: "drums", uz: "barabanlar" },
          { en: "guitar", uz: "gitara" },
          { en: "violin", uz: "skripka" },
          { en: "flute", uz: "nay" },
          { en: "classical music", uz: "klassik musiqa" },
          { en: "collect", uz: "olmoq" },
          { en: "instruments", uz: "asboblar" },
          { en: "cupboard", uz: "shkaf" },
          { en: "drama room", uz: "drama xonasi" },
          { en: "cost", uz: "xarajat" },
          { en: "individual class", uz: "alohida dars" },
          { en: "per term", uz: "semestr bo'yicha" },
          { en: "cheaper", uz: "arzonroq" },
          { en: "end-of-term concert", uz: "semestr oxiri konserti" },
          { en: "solo", uz: "yakka" },
          { en: "band", uz: "guruh" },
          { en: "orchestra", uz: "orkestr" },
          { en: "family and friends", uz: "oila va do'stlar" },
          { en: "email", uz: "elektron xat" }
        ],
        questions: [
          { id: "p2a4q1", question: "", options: [
            { text: "The flute.", correct: true },
            { text: "The violin.", correct: false },
            { text: "The drums.", correct: false },
            { text: "The guitar.", correct: false }
          ]},
          { id: "p2a4q2", question: "", options: [
            { text: "In the drama room.", correct: true },
            { text: "In the technology room.", correct: false },
            { text: "In the large cupboard.", correct: false },
            { text: "In the music room.", correct: false }
          ]},
          { id: "p2a4q3", question: "", options: [
            { text: "£72 per term.", correct: true },
            { text: "£7.75 per term.", correct: false },
            { text: "£72 per class.", correct: false },
            { text: "£7.75 per class.", correct: false }
          ]},
          { id: "p2a4q4", question: "", options: [
            { text: "On the 24th of June.", correct: true },
            { text: "On the 7th of July.", correct: false },
            { text: "On the 24th of July.", correct: false },
            { text: "On the 7th of June.", correct: false }
          ]},
          { id: "p2a4q5", question: "", options: [
            { text: "An orchestra.", correct: true },
            { text: "A band.", correct: false },
            { text: "A solo performance.", correct: false },
            { text: "A choir.", correct: false }
          ]},
          { id: "p2a4q6", question: "", options: [
            { text: "driscoll@school.net", correct: true },
            { text: "driscol@school.net", correct: false },
            { text: "driscoll@school.com", correct: false },
            { text: "driskoll@school.net", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A5",
        title: "Part 2 — Audio 5",
        level: "B1",
        description: "A radio presenter called Erica talks about how we can help the environment.",
        descriptionUz: "Radioda boshlovchi Erika atrof-muhitga qanday yordam berishimiz mumkinligi haqida gapiradi.",
        audioUrl: "audios/cefr/part2/audio5.mp3",
        speakers: [
          { speaker: "Speaker", text: "This morning we're continuing to look at environmental problems to see what we can do to help. And we can make a difference if we try. We often forget that as people who go shopping, we have a lot of power. If one company does something we don't like, we can always shop somewhere else.", uz: "Bugun ertalab biz qanday yordam berishimiz mumkinligini ko'rish uchun atrof-muhit muammolarini ko'rib chiqishni davom ettiramiz. Va agar harakat qilsak, o'zgarish qilishimiz mumkin. Biz ko'pincha xarid qiluvchi odamlar sifatida katta kuchga ega ekanligimizni unutamiz. Agar bir kompaniya bizga yoqmaydigan narsa qilsa, biz doim boshqa joydan xarid qilishimiz mumkin.", repeat: 1 },
          { speaker: "Speaker", text: "Then there's the amount of plastic that comes with the goods we buy. Try buying things that aren't wrapped in it. And if you're offered a bag and you don't need one, just say, 'No, thanks.' And any plastic bags you have at home, don't throw them away. Put them away somewhere until your next shopping trip and use them then.", uz: "Keyin biz sotib oladigan tovarlar bilan keladigan plastik miqdori. Plastikka o'ralmagan narsalarni sotib olishga harakat qiling. Va agar sizga paket taklif qilinsa va sizga kerak bo'lmasa, shunchaki 'Yo'q, rahmat' deng. Va uyda bor plastik paketlarni tashlab yubormang. Keyingi xarid sayohatingizgacha ularni bir joyga qo'ying va o'shanda ishlating.", repeat: 1 },
          { speaker: "Speaker", text: "On the subject of throwing stuff away, I try to keep things that other people might be able to use. There are always charity shops which are very happy to help you recycle your old clothes or things in the house. Knowing that someone else is getting pleasure from something you no longer need is a lovely feeling.", uz: "Narsalarni tashlash mavzusida, men boshqalar ishlatishi mumkin bo'lgan narsalarni saqlashga harakat qilaman. Har doim xayriya do'konlari bor, ular sizning eski kiyimlaringizni yoki uydagi narsalarni qayta ishlashga yordam berishdan juda xursand. Sizga endi kerak bo'lmagan narsadan boshqa birov zavqlanayotganini bilish ajoyib tuyg'u.", repeat: 1 },
          { speaker: "Speaker", text: "Pollution is, of course, a big problem, and we often feel that as individuals, we have no power to make any difference. But that's not true. Find out what some of the local environmental problems are and see how you can help. Get together with friends and help to clear the rubbish from local rivers or collect litter from the streets around your home to keep the area looking tidy.", uz: "Ifloslanish, albatta, katta muammo va biz ko'pincha shaxs sifatida hech qanday o'zgarish qilishga kuchimiz yo'qligini his qilamiz. Lekin bu to'g'ri emas. Ba'zi mahalliy ekologik muammolar nimaligini bilib oling va qanday yordam bera olishingizni ko'ring. Do'stlar bilan birlashing va mahalliy daryolardagi axlatni tozalashga yordam bering yoki uyingiz atrofidagi ko'chalardan chiqindilarni yig'ib, hudud toza ko'rinishini saqlang.", repeat: 1 },
          { speaker: "Speaker", text: "Finally, let's turn to energy. Cars are here to stay for the moment, and it would be difficult to ask people not to use them at all. But we should all try to avoid making unnecessary car journeys. Go by bike or public transport sometimes, or if you work in the same area as your neighbor, try car sharing. Take it in turns to drive to work.", uz: "Nihoyat, energiyaga murojaat qilaylik. Mashinalar hozircha shu yerda qoladi va odamlardan ulardan umuman foydalanmaslikni so'rash qiyin bo'ladi. Lekin barchamiz keraksiz mashina sayohatlaridan qochishga harakat qilishimiz kerak. Ba'zan velosiped yoki jamoat transportida boring yoki qo'shningiz bilan bir hududda ishlasangiz, mashinani birgalikda ishlatishga harakat qiling. Ishga navbatma-navbat mashinada boring.", repeat: 1 }
        ],
        words: [
          { en: "environmental problems", uz: "ekologik muammolar" },
          { en: "make a difference", uz: "o'zgarish qilmoq" },
          { en: "shopping", uz: "xarid qilish" },
          { en: "power", uz: "kuch" },
          { en: "company", uz: "kompaniya" },
          { en: "plastic", uz: "plastik" },
          { en: "goods", uz: "tovarlar" },
          { en: "wrapped", uz: "o'ralgan" },
          { en: "bag", uz: "paket" },
          { en: "throw away", uz: "tashlamoq" },
          { en: "charity shops", uz: "xayriya do'konlari" },
          { en: "recycle", uz: "qayta ishlash" },
          { en: "old clothes", uz: "eski kiyimlar" },
          { en: "pleasure", uz: "zavq" },
          { en: "pollution", uz: "ifloslanish" },
          { en: "individuals", uz: "shaxslar" },
          { en: "local", uz: "mahalliy" },
          { en: "clear the rubbish", uz: "axlatni tozalamoq" },
          { en: "rivers", uz: "daryolar" },
          { en: "collect litter", uz: "chiqindi yig'moq" },
          { en: "tidy", uz: "toza" },
          { en: "energy", uz: "energiya" },
          { en: "cars", uz: "mashinalar" },
          { en: "avoid", uz: "qochmoq" },
          { en: "unnecessary", uz: "keraksiz" },
          { en: "public transport", uz: "jamoat transporti" },
          { en: "car sharing", uz: "mashinani birgalikda ishlatish" },
          { en: "take it in turns", uz: "navbatma-navbat" }
        ],
        questions: [
          { id: "p2a5q1", question: "", options: [
            { text: "By shopping somewhere else.", correct: true },
            { text: "By complaining to the company.", correct: false },
            { text: "By writing letters.", correct: false },
            { text: "By calling the manager.", correct: false }
          ]},
          { id: "p2a5q2", question: "", options: [
            { text: "Say 'No, thanks'.", correct: true },
            { text: "Take the bag anyway.", correct: false },
            { text: "Pay for the bag.", correct: false },
            { text: "Ask for a paper bag.", correct: false }
          ]},
          { id: "p2a5q3", question: "", options: [
            { text: "Give them to charity shops.", correct: true },
            { text: "Throw them away.", correct: false },
            { text: "Keep them in the cupboard.", correct: false },
            { text: "Sell them online.", correct: false }
          ]},
          { id: "p2a5q4", question: "", options: [
            { text: "Clear rubbish from local rivers.", correct: true },
            { text: "Write to the government.", correct: false },
            { text: "Join a protest.", correct: false },
            { text: "Donate money.", correct: false }
          ]},
          { id: "p2a5q5", question: "", options: [
            { text: "Use a bike or public transport.", correct: true },
            { text: "Buy an electric car.", correct: false },
            { text: "Never use cars.", correct: false },
            { text: "Walk everywhere.", correct: false }
          ]},
          { id: "p2a5q6", question: "", options: [
            { text: "Car sharing with a neighbour.", correct: true },
            { text: "Taking a taxi to work.", correct: false },
            { text: "Driving alone every day.", correct: false },
            { text: "Buying a new car.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A6",
        title: "Part 2 — Audio 6",
        level: "B1",
        description: "A teacher gives information about a school photography competition.",
        descriptionUz: "O'qituvchi maktab fotografiya tanlovi haqida ma'lumot beradi.",
        audioUrl: "audios/cefr/part2/audio6.mp3",
        speakers: [
          { speaker: "Speaker", text: "Listen, everyone. I've got some information about this year's school photography competition. As you'll probably remember, last year's competition asked you to focus on the topic of travel, but photos should have something to do with the environment this time.", uz: "Hamma tinglang. Bu yilgi maktab fotografiya tanlovi haqida ma'lumotim bor. Eslagan bo'lsangiz kerak, o'tgan yilgi tanlov sayohat mavzusiga e'tibor qaratishni so'ragan edi, lekin bu safar fotosuratlar atrof-muhit bilan bog'liq bo'lishi kerak.", repeat: 1 },
          { speaker: "Speaker", text: "As in previous years, there are certain things that we want the photographs to include. We want all the pictures to have wildlife in them, so we're not looking for photos that only show landscapes or people.", uz: "Oldingi yillarda bo'lgani kabi, fotosuratlarda bo'lishini istagan ba'zi narsalar bor. Biz barcha suratlarda yovvoyi tabiat bo'lishini xohlaymiz, shuning uchun faqat manzara yoki odamlarni ko'rsatadigan suratlarni qidirmayapmiz.", repeat: 1 },
          { speaker: "Speaker", text: "The headteacher has decided to ask someone from outside the school to judge the competition this year. She was hoping that local artist Sally Graves would be able to judge the entries, but she's actually away at that time. Writer James McKay has agreed to help us instead.", uz: "Direktor bu yil tanlovni baholash uchun maktabdan tashqaridan birovni taklif qilishga qaror qildi. U mahalliy rassam Salli Greyvs tanlov ishlarini baholay oladi deb umid qilgan edi, lekin u aslida o'sha paytda yo'q. Yozuvchi Jeyms Makkey o'rniga bizga yordam berishga rozi bo'ldi.", repeat: 1 },
          { speaker: "Speaker", text: "It was felt that most keen photographers already have the photography books or equipment they need, so the organizers have decided that the winner will receive a photography course run by Central College instead. The college was also hoping to have a small photography exhibition for winners, but their gallery is too busy putting on other shows, I'm afraid.", uz: "Ko'pchilik ishtiyoqmand fotosuratchilar allaqachon kerakli fotografiya kitoblari yoki jihozlariga ega deb hisoblandi, shuning uchun tashkilotchilar g'olib Central College tomonidan o'tkaziladigan fotografiya kursini olishiga qaror qilishdi. Kollej ham g'oliblar uchun kichik fotografiya ko'rgazmasini o'tkazishni umid qilgan edi, lekin afsuski, ularning galereyasi boshqa ko'rgazmalar bilan juda band.", repeat: 1 },
          { speaker: "Speaker", text: "The winner of the competition will be announced on the 11th of March. If you wish to enter, please make sure we receive your photos by the 15th of February, as the judging will take place on the 19th of February.", uz: "Tanlov g'olibi 11-martda e'lon qilinadi. Agar qatnashmoqchi bo'lsangiz, iltimos, fotosuratlaringizni 15-fevralgacha qabul qilishimizga ishonch hosil qiling, chunki baholash 19-fevralda bo'lib o'tadi.", repeat: 1 },
          { speaker: "Speaker", text: "So, if you're interested, send your entry to the school secretary, Mrs. Mitchell, not to me or the headteacher. I'll give you her email address. It's k.mitchell—that's spelled M-I-T-C-H-E-double-L—at school.com. Good luck.", uz: "Xo'sh, agar qiziqsangiz, ishingizni menga yoki direktorga emas, maktab kotibi Mitchel xonimga yuboring. Uning elektron pochta manzilini beraman: k.mitchell — M-I-T-C-H-E-qo'sh-L — school.com da. Omad.", repeat: 1 }
        ],
        words: [
          { en: "photography competition", uz: "fotografiya tanlovi" },
          { en: "focus on", uz: "e'tibor qaratmoq" },
          { en: "topic", uz: "mavzu" },
          { en: "environment", uz: "atrof-muhit" },
          { en: "include", uz: "o'z ichiga olmoq" },
          { en: "wildlife", uz: "yovvoyi tabiat" },
          { en: "landscapes", uz: "manzaralar" },
          { en: "headteacher", uz: "direktor" },
          { en: "judge", uz: "baholamoq" },
          { en: "entries", uz: "tanlov ishlari" },
          { en: "artist", uz: "rassam" },
          { en: "writer", uz: "yozuvchi" },
          { en: "winner", uz: "g'olib" },
          { en: "course", uz: "kurs" },
          { en: "exhibition", uz: "ko'rgazma" },
          { en: "gallery", uz: "galereya" },
          { en: "announced", uz: "e'lon qilindi" },
          { en: "judging", uz: "baholash" },
          { en: "school secretary", uz: "maktab kotibi" },
          { en: "email address", uz: "elektron pochta manzili" }
        ],
        questions: [
          { id: "p2a6q1", question: "", options: [
            { text: "The environment.", correct: true },
            { text: "Travel.", correct: false },
            { text: "People.", correct: false },
            { text: "Landscapes.", correct: false }
          ]},
          { id: "p2a6q2", question: "", options: [
            { text: "They must include wildlife.", correct: true },
            { text: "They must show only landscapes.", correct: false },
            { text: "They must show people.", correct: false },
            { text: "They must be black and white.", correct: false }
          ]},
          { id: "p2a6q3", question: "", options: [
            { text: "Writer James McKay.", correct: true },
            { text: "Local artist Sally Graves.", correct: false },
            { text: "The headteacher.", correct: false },
            { text: "Mrs. Mitchell.", correct: false }
          ]},
          { id: "p2a6q4", question: "", options: [
            { text: "A photography course at Central College.", correct: true },
            { text: "A photography book.", correct: false },
            { text: "New photography equipment.", correct: false },
            { text: "A small exhibition.", correct: false }
          ]},
          { id: "p2a6q5", question: "", options: [
            { text: "By the 15th of February.", correct: true },
            { text: "By the 19th of February.", correct: false },
            { text: "By the 11th of March.", correct: false },
            { text: "By the 1st of March.", correct: false }
          ]},
          { id: "p2a6q6", question: "", options: [
            { text: "Send it to Mrs. Mitchell.", correct: true },
            { text: "Send it to the headteacher.", correct: false },
            { text: "Send it to the teacher.", correct: false },
            { text: "Send it to James McKay.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A7",
        title: "Part 2 — Audio 7",
        level: "B1",
        description: "A radio presenter called Erica talks about how we can help the environment.",
        descriptionUz: "Radioda boshlovchi Erika atrof-muhitga qanday yordam berishimiz mumkinligi haqida gapiradi.",
        audioUrl: "audios/cefr/part2/audio7.mp3",
        speakers: [
          { speaker: "Speaker", text: "This morning we're continuing to look at environmental problems to see what we can do to help. And we can make a difference if we try. We often forget that as people who go shopping, we have a lot of power. If one company does something we don't like, we can always shop somewhere else.", uz: "Bugun ertalab biz qanday yordam berishimiz mumkinligini ko'rish uchun atrof-muhit muammolarini ko'rib chiqishni davom ettiramiz. Va agar harakat qilsak, o'zgarish qilishimiz mumkin. Biz ko'pincha xarid qiluvchi odamlar sifatida katta kuchga ega ekanligimizni unutamiz. Agar bir kompaniya bizga yoqmaydigan narsa qilsa, biz doim boshqa joydan xarid qilishimiz mumkin.", repeat: 1 },
          { speaker: "Speaker", text: "Then there's the amount of plastic that comes with the goods we buy. Try buying things that aren't wrapped in it. And if you're offered a bag and you don't need one, just say, 'No, thanks.' And any plastic bags you have at home, don't throw them away. Put them away somewhere until your next shopping trip and use them then.", uz: "Keyin biz sotib oladigan tovarlar bilan keladigan plastik miqdori. Plastikka o'ralmagan narsalarni sotib olishga harakat qiling. Va agar sizga paket taklif qilinsa va sizga kerak bo'lmasa, shunchaki 'Yo'q, rahmat' deng. Va uyda bor plastik paketlarni tashlab yubormang. Keyingi xarid sayohatingizgacha ularni bir joyga qo'ying va o'shanda ishlating.", repeat: 1 },
          { speaker: "Speaker", text: "On the subject of throwing stuff away, I try to keep things that other people might be able to use. There are always charity shops which are very happy to help you recycle your old clothes or things in the house. Knowing that someone else is getting pleasure from something you no longer need is a lovely feeling.", uz: "Narsalarni tashlash mavzusida, men boshqalar ishlatishi mumkin bo'lgan narsalarni saqlashga harakat qilaman. Har doim xayriya do'konlari bor, ular sizning eski kiyimlaringizni yoki uydagi narsalarni qayta ishlashga yordam berishdan juda xursand. Sizga endi kerak bo'lmagan narsadan boshqa birov zavqlanayotganini bilish ajoyib tuyg'u.", repeat: 1 },
          { speaker: "Speaker", text: "Pollution is, of course, a big problem, and we often feel that as individuals, we have no power to make any difference. But that's not true. Find out what some of the local environmental problems are and see how you can help. Get together with friends and help to clear the rubbish from local rivers or collect litter from the streets around your home to keep the area looking tidy.", uz: "Ifloslanish, albatta, katta muammo va biz ko'pincha shaxs sifatida hech qanday o'zgarish qilishga kuchimiz yo'qligini his qilamiz. Lekin bu to'g'ri emas. Ba'zi mahalliy ekologik muammolar nimaligini bilib oling va qanday yordam bera olishingizni ko'ring. Do'stlar bilan birlashing va mahalliy daryolardagi axlatni tozalashga yordam bering yoki uyingiz atrofidagi ko'chalardan chiqindilarni yig'ib, hudud toza ko'rinishini saqlang.", repeat: 1 },
          { speaker: "Speaker", text: "Finally, let's turn to energy. Cars are here to stay for the moment, and it would be difficult to ask people not to use them at all. But we should all try to avoid making unnecessary car journeys. Go by bike or public transport sometimes, or if you work in the same area as your neighbor, try car sharing. Take it in turns to drive to work.", uz: "Nihoyat, energiyaga murojaat qilaylik. Mashinalar hozircha shu yerda qoladi va odamlardan ulardan umuman foydalanmaslikni so'rash qiyin bo'ladi. Lekin barchamiz keraksiz mashina sayohatlaridan qochishga harakat qilishimiz kerak. Ba'zan velosiped yoki jamoat transportida boring yoki qo'shningiz bilan bir hududda ishlasangiz, mashinani birgalikda ishlatishga harakat qiling. Ishga navbatma-navbat mashinada boring.", repeat: 1 }
        ],
        words: [
          { en: "environmental problems", uz: "ekologik muammolar" },
          { en: "make a difference", uz: "o'zgarish qilmoq" },
          { en: "shopping", uz: "xarid qilish" },
          { en: "power", uz: "kuch" },
          { en: "company", uz: "kompaniya" },
          { en: "plastic", uz: "plastik" },
          { en: "goods", uz: "tovarlar" },
          { en: "wrapped", uz: "o'ralgan" },
          { en: "bag", uz: "paket" },
          { en: "throw away", uz: "tashlamoq" },
          { en: "charity shops", uz: "xayriya do'konlari" },
          { en: "recycle", uz: "qayta ishlash" },
          { en: "old clothes", uz: "eski kiyimlar" },
          { en: "pleasure", uz: "zavq" },
          { en: "pollution", uz: "ifloslanish" },
          { en: "individuals", uz: "shaxslar" },
          { en: "local", uz: "mahalliy" },
          { en: "clear the rubbish", uz: "axlatni tozalamoq" },
          { en: "rivers", uz: "daryolar" },
          { en: "collect litter", uz: "chiqindi yig'moq" },
          { en: "tidy", uz: "toza" },
          { en: "energy", uz: "energiya" },
          { en: "cars", uz: "mashinalar" },
          { en: "avoid", uz: "qochmoq" },
          { en: "unnecessary", uz: "keraksiz" },
          { en: "public transport", uz: "jamoat transporti" },
          { en: "car sharing", uz: "mashinani birgalikda ishlatish" },
          { en: "take it in turns", uz: "navbatma-navbat" }
        ],
        questions: [
          { id: "p2a7q1", question: "", options: [
            { text: "By shopping somewhere else.", correct: true },
            { text: "By complaining to the company.", correct: false },
            { text: "By writing letters.", correct: false },
            { text: "By calling the manager.", correct: false }
          ]},
          { id: "p2a7q2", question: "", options: [
            { text: "Say 'No, thanks'.", correct: true },
            { text: "Take the bag anyway.", correct: false },
            { text: "Pay for the bag.", correct: false },
            { text: "Ask for a paper bag.", correct: false }
          ]},
          { id: "p2a7q3", question: "", options: [
            { text: "Give them to charity shops.", correct: true },
            { text: "Throw them away.", correct: false },
            { text: "Keep them in the cupboard.", correct: false },
            { text: "Sell them online.", correct: false }
          ]},
          { id: "p2a7q4", question: "", options: [
            { text: "Clear rubbish from local rivers.", correct: true },
            { text: "Write to the government.", correct: false },
            { text: "Join a protest.", correct: false },
            { text: "Donate money.", correct: false }
          ]},
          { id: "p2a7q5", question: "", options: [
            { text: "Use a bike or public transport.", correct: true },
            { text: "Buy an electric car.", correct: false },
            { text: "Never use cars.", correct: false },
            { text: "Walk everywhere.", correct: false }
          ]},
          { id: "p2a7q6", question: "", options: [
            { text: "Car sharing with a neighbour.", correct: true },
            { text: "Taking a taxi to work.", correct: false },
            { text: "Driving alone every day.", correct: false },
            { text: "Buying a new car.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A8",
        title: "Part 2 — Audio 8",
        level: "B1",
        description: "A radio presenter called Jonathan talks about the programs during the week.",
        descriptionUz: "Radioda boshlovchi Jonatan hafta davomidagi ko'rsatuvlar haqida gapiradi.",
        audioUrl: "audios/cefr/part2/audio8.mp3",
        speakers: [
          { speaker: "Speaker", text: "Before tonight's news, let me tell you about some of the shows we have for you this week so you can make a note of them in your diary. There are a few changes to our regular programs, so listen carefully to make sure you don't miss any of your favorites.", uz: "Bugungi yangiliklardan oldin, bu hafta siz uchun tayyorlagan ba'zi ko'rsatuvlarimiz haqida aytib beraman, shunda ularni kundaligingizga yozib qo'yasiz. Odatiy ko'rsatuvlarimizda bir nechta o'zgarishlar bor, shuning uchun sevimli ko'rsatuvlaringizni o'tkazib yubormaslik uchun diqqat bilan tinglang.", repeat: 1 },
          { speaker: "Speaker", text: "Tonight at 8:30, John Seymour will present this week's wildlife documentary. John entertained us all previously with his trip to the safari park when he went along to meet the elephants. This time, John will be telling us about how we can recognize the wildflowers in our gardens.", uz: "Bugun kechqurun 8:30 da Jon Seymur bu haftaning yovvoyi tabiat hujjatli filmini taqdim etadi. Jon avval safari parkiga filiallar bilan uchrashgani borganida barchamizni xursand qilgan edi. Bu safar Jon bog'larimizdagi yovvoyi gullarni qanday tanishimiz mumkinligi haqida aytib beradi.", repeat: 1 },
          { speaker: "Speaker", text: "Then our first change of schedule. Apologies to listeners looking forward to Writer's World and our interview with Francis Sellhurst on how to get ideas for your next novel. We've had to rearrange this interview for next week as Francis is attending a conference. Instead, we'll be talking with an expert about how you can make use of the internet to get your next book published.", uz: "Keyin birinchi jadval o'zgarishimiz. Writer's World va Frensis Sellxerst bilan keyingi romaningiz uchun g'oyalar qanday olish haqidagi intervyumizni kutayotgan tinglovchilardan uzr so'raymiz. Frensis konferentsiyada qatnashayotgani uchun bu intervyuni keyingi haftaga ko'chirishga majbur bo'ldik. Buning o'rniga, keyingi kitobingizni nashr etish uchun internetdan qanday foydalanish mumkinligi haqida mutaxassis bilan gaplashamiz.", repeat: 1 },
          { speaker: "Speaker", text: "On Thursday at eight, we have Sports Night as usual, with a look at next weekend's football. Most of the games from last Saturday were canceled due to the terrible weather, so there are no reports on those matches. But our experts will be looking forward to seeing some action this Saturday and will be trying to predict results as usual. Join our team at eight.", uz: "Payshanba kuni soat sakkizda, odatdagidek Sports Night — keyingi hafta oxiridagi futbol haqida. O'tgan shanba kungi o'yinlarning ko'pchiligi dahshatli ob-havo tufayli bekor qilindi, shuning uchun o'sha o'yinlar haqida hisobotlar yo'q. Lekin bizning mutaxassislarimiz bu shanba qandaydir harakatni ko'rishni intiqlik bilan kutishmoqda va odatdagidek natijalarni bashorat qilishga harakat qilishadi. Soat sakkizda jamoamizga qo'shiling.", repeat: 1 },
          { speaker: "Speaker", text: "And finally, our reporter Sally Williams will be in town next Friday morning. She'll be interviewing people for our weekly program Money Matters, starting from ten, not the usual nine. If you'd like the chance to speak to her and share your views of your experiences and any problems you may have, meet Sally at the main door of the library, not the normal meeting place at the town hall, which is closed due to building work.", uz: "Va nihoyat, muxbirimiz Salli Uilyams keyingi juma kuni ertalab shaharda bo'ladi. U haftalik Money Matters ko'rsatuvimiz uchun odatdagi to'qqizda emas, o'ndan boshlab odamlar bilan intervyu oladi. Agar u bilan gaplashish va tajribalaringiz haqidagi fikrlaringizni va ehtimoliy muammolaringizni o'rtoqlashish imkoniyatini xohlasangiz, Salli bilan kutubxonaning asosiy eshigi oldida uchrashing, qurilish ishlari tufayli yopilgan shahar hokimiyatidagi odatdagi uchrashuv joyida emas.", repeat: 1 }
        ],
        words: [
          { en: "shows", uz: "ko'rsatuvlar" },
          { en: "make a note", uz: "yozib olmoq" },
          { en: "diary", uz: "kundalik" },
          { en: "changes", uz: "o'zgarishlar" },
          { en: "regular programs", uz: "odatiy ko'rsatuvlar" },
          { en: "miss", uz: "o'tkazib yubormoq" },
          { en: "wildlife documentary", uz: "yovvoyi tabiat hujjatli filmi" },
          { en: "entertained", uz: "xursand qildi" },
          { en: "safari park", uz: "safari parki" },
          { en: "elephants", uz: "fillar" },
          { en: "recognize", uz: "tanimoq" },
          { en: "wildflowers", uz: "yovvoyi gullar" },
          { en: "gardens", uz: "bog'lar" },
          { en: "change of schedule", uz: "jadval o'zgarishi" },
          { en: "apologies", uz: "uzr" },
          { en: "interview", uz: "intervyu" },
          { en: "ideas", uz: "g'oyalar" },
          { en: "novel", uz: "roman" },
          { en: "conference", uz: "konferentsiya" },
          { en: "expert", uz: "mutaxassis" },
          { en: "internet", uz: "internet" },
          { en: "published", uz: "nashr etilgan" },
          { en: "Sports Night", uz: "Sport kechasi" },
          { en: "football", uz: "futbol" },
          { en: "canceled", uz: "bekor qilindi" },
          { en: "terrible weather", uz: "dahshatli ob-havo" },
          { en: "reports", uz: "hisobotlar" },
          { en: "predict", uz: "bashorat qilmoq" },
          { en: "reporter", uz: "muxbir" },
          { en: "Money Matters", uz: "Pul masalalari" },
          { en: "share your views", uz: "fikringizni o'rtoqlashmoq" },
          { en: "experiences", uz: "tajribalar" },
          { en: "main door", uz: "asosiy eshik" },
          { en: "library", uz: "kutubxona" },
          { en: "town hall", uz: "shahar hokimiyati" },
          { en: "building work", uz: "qurilish ishlari" }
        ],
        questions: [
          { id: "p2a8q1", question: "", options: [
            { text: "About wildflowers in our gardens.", correct: true },
            { text: "About elephants in the safari park.", correct: false },
            { text: "About wildlife in Africa.", correct: false },
            { text: "About gardening tips.", correct: false }
          ]},
          { id: "p2a8q2", question: "", options: [
            { text: "It has been rearranged for next week.", correct: true },
            { text: "It has been cancelled.", correct: false },
            { text: "It will be on tonight.", correct: false },
            { text: "It has been moved to another channel.", correct: false }
          ]},
          { id: "p2a8q3", question: "", options: [
            { text: "An expert on publishing books online.", correct: true },
            { text: "Francis Sellhurst.", correct: false },
            { text: "John Seymour.", correct: false },
            { text: "Sally Williams.", correct: false }
          ]},
          { id: "p2a8q4", question: "", options: [
            { text: "Most games were canceled due to bad weather.", correct: true },
            { text: "All games were played.", correct: false },
            { text: "The games were moved to next week.", correct: false },
            { text: "There were no games scheduled.", correct: false }
          ]},
          { id: "p2a8q5", question: "", options: [
            { text: "At ten o'clock.", correct: true },
            { text: "At nine o'clock.", correct: false },
            { text: "At eight o'clock.", correct: false },
            { text: "At eleven o'clock.", correct: false }
          ]},
          { id: "p2a8q6", question: "", options: [
            { text: "At the main door of the library.", correct: true },
            { text: "At the town hall.", correct: false },
            { text: "At the radio station.", correct: false },
            { text: "At the town centre.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A9",
        title: "Part 2 — Audio 9",
        level: "B1",
        description: "A manager called Sandra talks about a company training day.",
        descriptionUz: "Menejer Sandra kompaniya o'quv kuni haqida gapiradi.",
        audioUrl: "audios/cefr/part2/audio9.mp3",
        speakers: [
          { speaker: "Speaker", text: "Can I just say something about the training day next week? You should all receive your program by email shortly. We've had to make changes to rooms and, even now, some of the training sessions may have to be held in a different building, but we'll let you know if this happens.", uz: "Kelasi haftadagi o'quv kuni haqida bir narsa aytishim mumkinmi? Barchangiz tez orada dasturingizni elektron pochta orqali olasiz. Biz xonalarga o'zgartirishlar kiritishga majbur bo'ldik va hozir ham ba'zi mashg'ulotlar boshqa binoda o'tkazilishi mumkin, lekin agar shunday bo'lsa, sizga xabar beramiz.", repeat: 1 },
          { speaker: "Speaker", text: "Some of you have asked about changing to a different session than the one you signed up for. We've tried to do this when it's been possible, but as some training sessions are full, it will sometimes not be possible. We will let you know by email on the 13th of September the full list of names of people going to each session.", uz: "Ba'zilaringiz ro'yxatdan o'tganingizdan boshqa sessiyaga o'tish haqida so'radingiz. Imkon bo'lganda buni qilishga harakat qildik, lekin ba'zi mashg'ulotlar to'la bo'lgani uchun ba'zan imkonsiz bo'ladi. 13-sentabrda har bir sessiyaga boradigan odamlarning to'liq ro'yxatini elektron pochta orqali xabar qilamiz.", repeat: 1 },
          { speaker: "Speaker", text: "The trainers will email you the materials they'll be using during the sessions for you to have a look at before the training day. There are some tasks for you to complete in preparation for your session. Please make sure you print out these materials and complete the exercises before you attend.", uz: "Trenerlar sessiyalar davomida foydalanadigan materiallarni o'quv kunidan oldin ko'rib chiqishingiz uchun elektron pochta orqali yuborishadi. Sessiyangizga tayyorgarlik ko'rish uchun bajarishingiz kerak bo'lgan ba'zi vazifalar bor. Iltimos, ushbu materiallarni chop etib, mashqlarni qatnashishdan oldin bajaring.", repeat: 1 },
          { speaker: "Speaker", text: "At the end of the training day, you will all be given a questionnaire for your comments on each of the sessions you attended. Could you please make sure you complete this and give it to the training manager? We are using a new company for this event and are keen to see how well the day goes.", uz: "O'quv kuni oxirida barchangiz qatnashgan har bir sessiya bo'yicha sharhlaringiz uchun so'rovnoma olasiz. Iltimos, uni to'ldirib, o'quv menejeriga topshirishingizga ishonch hosil qiling. Biz bu tadbir uchun yangi kompaniyadan foydalanmoqdamiz va kun qanday o'tishini ko'rishni istaymiz.", repeat: 1 },
          { speaker: "Speaker", text: "Because staff in the company restaurant will also be attending training sessions, the restaurant will not be open. We are arranging cold food, teas, and coffee for everyone. Could you email the restaurant manager before the end of this week and let him know if you have any special dietary requirements?", uz: "Kompaniya restorani xodimlari ham o'quv mashg'ulotlarida qatnashishlari sababli, restoran ochiq bo'lmaydi. Biz hamma uchun sovuq ovqat, choy va qahva tashkil qilmoqdamiz. Shu hafta oxirigacha restoran menejeriga elektron xat yuborib, agar sizda maxsus ovqatlanish talablari bo'lsa, xabar bera olasizmi?", repeat: 1 },
          { speaker: "Speaker", text: "Finally, can I remind you to check the notice board outside room 134 for any last-minute changes? Yes, we'll email you all important information, but several of you have complained that you haven't received our messages. So, to be absolutely sure you're up to date, check the notice board.", uz: "Nihoyat, har qanday so'nggi daqiqadagi o'zgarishlar uchun 134-xona tashqarisidagi e'lonlar taxtasini tekshirishni eslatib qo'ysam bo'ladimi? Ha, biz barcha muhim ma'lumotlarni elektron pochta orqali yuboramiz, lekin ba'zilaringiz xabarlarimizni olmaganligingizdan shikoyat qildingiz. Shunday qilib, to'liq ishonch hosil qilish uchun e'lonlar taxtasini tekshiring.", repeat: 1 }
        ],
        words: [
          { en: "training day", uz: "o'quv kuni" },
          { en: "program", uz: "dastur" },
          { en: "email", uz: "elektron pochta" },
          { en: "shortly", uz: "tez orada" },
          { en: "changes", uz: "o'zgartirishlar" },
          { en: "rooms", uz: "xonalar" },
          { en: "training sessions", uz: "mashg'ulotlar" },
          { en: "held", uz: "o'tkazilmoq" },
          { en: "different building", uz: "boshqa bino" },
          { en: "changing", uz: "o'zgartirmoq" },
          { en: "signed up", uz: "ro'yxatdan o'tgan" },
          { en: "full", uz: "to'la" },
          { en: "materials", uz: "materiallar" },
          { en: "tasks", uz: "vazifalar" },
          { en: "preparation", uz: "tayyorgarlik" },
          { en: "print out", uz: "chop etmoq" },
          { en: "complete", uz: "bajarmoq" },
          { en: "questionnaire", uz: "so'rovnoma" },
          { en: "comments", uz: "sharhlar" },
          { en: "training manager", uz: "o'quv menejeri" },
          { en: "restaurant", uz: "restoran" },
          { en: "cold food", uz: "sovuq ovqat" },
          { en: "dietary requirements", uz: "ovqatlanish talablari" },
          { en: "notice board", uz: "e'lonlar taxtasi" },
          { en: "last-minute changes", uz: "so'nggi daqiqadagi o'zgarishlar" },
          { en: "up to date", uz: "xabardor" }
        ],
        questions: [
          { id: "p2a9q1", question: "", options: [
            { text: "By email shortly.", correct: true },
            { text: "By post.", correct: false },
            { text: "On the notice board.", correct: false },
            { text: "At the training day.", correct: false }
          ]},
          { id: "p2a9q2", question: "", options: [
            { text: "On the 13th of September.", correct: true },
            { text: "On the 13th of October.", correct: false },
            { text: "On the 30th of September.", correct: false },
            { text: "On the 3rd of September.", correct: false }
          ]},
          { id: "p2a9q3", question: "", options: [
            { text: "Print out the materials and complete the exercises.", correct: true },
            { text: "Bring their own lunch.", correct: false },
            { text: "Arrive early.", correct: false },
            { text: "Wear a uniform.", correct: false }
          ]},
          { id: "p2a9q4", question: "", options: [
            { text: "Give it to the training manager.", correct: true },
            { text: "Send it by email.", correct: false },
            { text: "Put it on the notice board.", correct: false },
            { text: "Give it to their manager.", correct: false }
          ]},
          { id: "p2a9q5", question: "", options: [
            { text: "Email the restaurant manager.", correct: true },
            { text: "Bring their own food.", correct: false },
            { text: "Go to a restaurant nearby.", correct: false },
            { text: "Skip lunch.", correct: false }
          ]},
          { id: "p2a9q6", question: "", options: [
            { text: "Check the notice board outside room 134.", correct: true },
            { text: "Call the training manager.", correct: false },
            { text: "Check their email.", correct: false },
            { text: "Ask their colleagues.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A10",
        title: "Part 2 — Audio 10",
        level: "B1",
        description: "A man called Russell talks about a new club in the community centre.",
        descriptionUz: "Rassell ismli kishi jamoat markazidagi yangi klub haqida gapiradi.",
        audioUrl: "audios/cefr/part2/audio10.mp3",
        speakers: [
          { speaker: "Speaker", text: "And finally, news of an interesting club that started recently and meets here every week. The Speakers Club is aimed at anyone who needs to develop their public speaking skills. Perhaps you have to give talks to colleagues at work or need to practice a presentation you have prepared for a job interview.", uz: "Va nihoyat, yaqinda boshlangan va har hafta shu yerda yig'iladigan qiziqarli klub haqida xabar. The Speakers Club omma oldida nutq so'zlash ko'nikmalarini rivojlantirishi kerak bo'lgan har bir kishiga qaratilgan. Ehtimol siz ishda hamkasblaringizga ma'ruza o'qishingiz kerak yoki ish intervyusi uchun tayyorlagan taqdimotingizni mashq qilishingiz kerak.", repeat: 1 },
          { speaker: "Speaker", text: "The Speakers Club offers a weekly meeting in the main hall, where members can learn from each other, as well as through talks given by highly experienced speakers from the world of business or entertainment. We look at everything from body language and eye contact to storytelling and delivery.", uz: "The Speakers Club asosiy zalda haftalik uchrashuvni taklif qiladi, unda a'zolar bir-biridan o'rganishlari, shuningdek biznes yoki ko'ngilochar dunyosidan tajribali ma'ruzachilar tomonidan o'qilgan ma'ruzalar orqali o'rganishlari mumkin. Biz tana tili va ko'z bilan aloqadan tortib hikoya qilish va yetkazib berishgacha hamma narsani ko'rib chiqamiz.", repeat: 1 },
          { speaker: "Speaker", text: "A typical session starts at seven with tea, coffee, and biscuits before we listen to the speaker and start looking at a particular topic. Members are then given the chance to change a presentation they've prepared before the session so that it includes the ideas presented by the speaker. We also invite you to enter one of our speech competitions each year.", uz: "Odatiy sessiya soat yettida choy, qahva va pechenyelar bilan boshlanadi, so'ngra biz ma'ruzachini tinglaymiz va ma'lum bir mavzuni ko'rib chiqishni boshlaymiz. Keyin a'zolarga sessiyadan oldin tayyorlagan taqdimotini ma'ruzachi tomonidan taqdim etilgan g'oyalarni o'z ichiga olgan holda o'zgartirish imkoniyati beriladi. Shuningdek, har yili nutq tanlovlarimizdan birida qatnashishni taklif qilamiz.", repeat: 1 },
          { speaker: "Speaker", text: "We understand that clubs like ours might not suit everyone, and we like to give you the chance to see for yourself how we operate before you join. So, we invite anyone to attend their first session for free. However, in order for us to manage the numbers of people attending, please make sure you reserve a place first or you may not be able to attend.", uz: "Bizning kabi klublar hammaga mos kelmasligi mumkinligini tushunamiz va qo'shilishdan oldin qanday ishlashimizni o'zingiz ko'rish imkoniyatini berishni xohlaymiz. Shuning uchun biz har kimni birinchi sessiyaga bepul qatnashishga taklif qilamiz. Lekin qatnashuvchilar sonini boshqarishimiz uchun, iltimos, avval joy band qiling, aks holda qatnasha olmaysiz.", repeat: 1 },
          { speaker: "Speaker", text: "If you do decide to join us, annual membership is £170 per year. Arrangements can be made to pay the membership fee once a month. Membership allows you to attend all sessions during the year and gives you access to private areas of the website and the chance to take part in our social events.", uz: "Agar bizga qo'shilishga qaror qilsangiz, yillik a'zolik yiliga £170. A'zolik to'lovini oyiga bir marta to'lash bo'yicha kelishuvlar qilish mumkin. A'zolik yil davomida barcha sessiyalarda qatnashish imkonini beradi va veb-saytning shaxsiy hududlariga kirish va ijtimoiy tadbirlarimizda qatnashish imkoniyatini beradi.", repeat: 1 }
        ],
        words: [
          { en: "club", uz: "klub" },
          { en: "community centre", uz: "jamoat markazi" },
          { en: "public speaking", uz: "omma oldida nutq so'zlash" },
          { en: "skills", uz: "ko'nikmalar" },
          { en: "colleagues", uz: "hamkasblar" },
          { en: "presentation", uz: "taqdimot" },
          { en: "job interview", uz: "ish intervyusi" },
          { en: "weekly meeting", uz: "haftalik uchrashuv" },
          { en: "main hall", uz: "asosiy zal" },
          { en: "members", uz: "a'zolar" },
          { en: "experienced speakers", uz: "tajribali ma'ruzachilar" },
          { en: "business", uz: "biznes" },
          { en: "entertainment", uz: "ko'ngilochar" },
          { en: "body language", uz: "tana tili" },
          { en: "eye contact", uz: "ko'z bilan aloqa" },
          { en: "storytelling", uz: "hikoya qilish" },
          { en: "delivery", uz: "yetkazib berish" },
          { en: "typical session", uz: "odatiy sessiya" },
          { en: "biscuits", uz: "pechenyelar" },
          { en: "topic", uz: "mavzu" },
          { en: "change", uz: "o'zgartirmoq" },
          { en: "speech competitions", uz: "nutq tanlovlari" },
          { en: "suit everyone", uz: "hammaga mos kelmoq" },
          { en: "operate", uz: "ishlamoq" },
          { en: "attend", uz: "qatnashmoq" },
          { en: "reserve a place", uz: "joy band qilmoq" },
          { en: "annual membership", uz: "yillik a'zolik" },
          { en: "membership fee", uz: "a'zolik to'lovi" },
          { en: "private areas", uz: "shaxsiy hududlar" },
          { en: "social events", uz: "ijtimoiy tadbirlar" }
        ],
        questions: [
          { id: "p2a10q1", question: "", options: [
            { text: "People who need to develop their public speaking skills.", correct: true },
            { text: "People who want to learn a musical instrument.", correct: false },
            { text: "People who want to learn a new language.", correct: false },
            { text: "People who enjoy reading books.", correct: false }
          ]},
          { id: "p2a10q2", question: "", options: [
            { text: "In the main hall.", correct: true },
            { text: "In the library.", correct: false },
            { text: "In the community centre garden.", correct: false },
            { text: "In a restaurant.", correct: false }
          ]},
          { id: "p2a10q3", question: "", options: [
            { text: "Body language and eye contact.", correct: true },
            { text: "Writing skills.", correct: false },
            { text: "Grammar.", correct: false },
            { text: "Reading comprehension.", correct: false }
          ]},
          { id: "p2a10q4", question: "", options: [
            { text: "It starts with tea, coffee, and biscuits.", correct: true },
            { text: "It starts with a speech competition.", correct: false },
            { text: "It starts with a presentation.", correct: false },
            { text: "It starts with a group discussion.", correct: false }
          ]},
          { id: "p2a10q5", question: "", options: [
            { text: "First session is free.", correct: true },
            { text: "First session costs £170.", correct: false },
            { text: "First session costs £7.75.", correct: false },
            { text: "First session is only for members.", correct: false }
          ]},
          { id: "p2a10q6", question: "", options: [
            { text: "£170 per year.", correct: true },
            { text: "£170 per month.", correct: false },
            { text: "£17 per month.", correct: false },
            { text: "£72 per year.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A11",
        title: "Part 2 — Audio 11",
        level: "B1",
        description: "A radio presenter called William talks about a photography course he did.",
        descriptionUz: "Radioda boshlovchi Uilyam o'zi o'tgan fotografiya kursi haqida gapiradi.",
        audioUrl: "audios/cefr/part2/audio11.mp3",
        speakers: [
          { speaker: "Speaker", text: "I had a great time away on holiday, and one of the things I did was go on a two-day photography course about taking photos of people. It was for beginners, and I was given quite a few tips, some of which I think are really useful.", uz: "Ta'tilda ajoyib vaqt o'tkazdim va qilgan ishlarimdan biri odamlarni suratga olish bo'yicha ikki kunlik fotografiya kursiga borish edi. Bu boshlovchilar uchun edi va menga bir nechta maslahatlar berildi, ularning ba'zilari menimcha haqiqatan ham foydali.", repeat: 1 },
          { speaker: "Speaker", text: "For example, getting your position correct is really important. They said a common mistake is to stand too far away from the person. You get a much better result if you get close to them, as they take up more of the photo. It's also important to make sure the camera is at the same height as the person, especially if you're taking one of a child.", uz: "Masalan, to'g'ri pozitsiyani egallash juda muhim. Ular keng tarqalgan xato odamdan juda uzoqda turish ekanligini aytishdi. Agar siz ularga yaqinlashsangiz, ancha yaxshi natijaga erishasiz, chunki ular suratning ko'proq qismini egallaydi. Kamera odam bilan bir xil balandlikda bo'lishiga ishonch hosil qilish ham muhim, ayniqsa bolani suratga olayotgan bo'lsangiz.", repeat: 1 },
          { speaker: "Speaker", text: "A really useful tip was to pay attention to the background. The person will stand out much more if the background is as plain as possible. This will help you to focus on the subject of your photo.", uz: "Haqiqatan ham foydali maslahat fonga e'tibor berish edi. Agar fon iloji boricha sodda bo'lsa, odam ancha yaxshi ajralib turadi. Bu suratingiz mavzusiga e'tibor qaratishga yordam beradi.", repeat: 1 },
          { speaker: "Speaker", text: "Although most smartphones come with a flash to provide extra light, they suggested we try to make as much use as possible of daylight. Doing this will make the colors more accurate and the photo will appear more natural.", uz: "Ko'pchilik smartfonlar qo'shimcha yorug'lik berish uchun chirog'i bilan birga kelsa-da, ular iloji boricha kunduzgi yorug'likdan ko'proq foydalanishga harakat qilishni taklif qilishdi. Bu ranglarni aniqroq qiladi va surat tabiiyroq ko'rinadi.", repeat: 1 },
          { speaker: "Speaker", text: "We're all used to asking someone to 'say cheese' when we're about to take their photo. To get a more interesting picture, they recommended taking a photo of the person when they don't know you're about to do it. Perhaps they're reading or looking out of the window.", uz: "Biz hammamiz kimnidir suratga olishdan oldin 'pishloq deng' deb so'rashga o'rganib qolganmiz. Qiziqarliroq surat olish uchun ular odam siz suratga olmoqchi ekanligingizni bilmaganida suratga olishni tavsiya qilishdi. Ehtimol ular kitob o'qiyapti yoki derazadan tashqariga qarayapti.", repeat: 1 },
          { speaker: "Speaker", text: "Finally, they told us to take plenty of photos so we can practice our skills. They said we should aim to take at least three photos of people every day. These can be of friends and family, or even strangers, if you ask their permission.", uz: "Nihoyat, ular ko'nikmalarimizni mashq qilishimiz uchun ko'p suratga olishni aytishdi. Ular har kuni kamida uchta odam suratini olishni maqsad qilishimiz kerakligini aytishdi. Bu do'stlar va oila a'zolari yoki hatto ruxsat so'rasangiz, begonalar ham bo'lishi mumkin.", repeat: 1 }
        ],
        words: [
          { en: "holiday", uz: "ta'til" },
          { en: "photography course", uz: "fotografiya kursi" },
          { en: "taking photos", uz: "suratga olmoq" },
          { en: "beginners", uz: "boshlovchilar" },
          { en: "tips", uz: "maslahatlar" },
          { en: "position", uz: "pozitsiya" },
          { en: "common mistake", uz: "keng tarqalgan xato" },
          { en: "stand too far away", uz: "juda uzoqda turmoq" },
          { en: "better result", uz: "yaxshiroq natija" },
          { en: "get close", uz: "yaqinlashmoq" },
          { en: "height", uz: "balandlik" },
          { en: "child", uz: "bola" },
          { en: "pay attention", uz: "e'tibor bermoq" },
          { en: "background", uz: "fon" },
          { en: "stand out", uz: "ajralib turmoq" },
          { en: "plain", uz: "sodda" },
          { en: "focus on", uz: "e'tibor qaratmoq" },
          { en: "subject", uz: "mavzu" },
          { en: "smartphones", uz: "smartfonlar" },
          { en: "flash", uz: "chiroq" },
          { en: "extra light", uz: "qo'shimcha yorug'lik" },
          { en: "daylight", uz: "kunduzgi yorug'lik" },
          { en: "accurate", uz: "aniq" },
          { en: "natural", uz: "tabiiy" },
          { en: "say cheese", uz: "pishloq deng" },
          { en: "interesting picture", uz: "qiziqarli surat" },
          { en: "recommended", uz: "tavsiya qildi" },
          { en: "reading", uz: "o'qimoq" },
          { en: "looking out of the window", uz: "derazadan qaramoq" },
          { en: "plenty of photos", uz: "ko'p suratlar" },
          { en: "practice", uz: "mashq qilmoq" },
          { en: "aim", uz: "maqsad qilmoq" },
          { en: "at least", uz: "kamida" },
          { en: "friends and family", uz: "do'stlar va oila" },
          { en: "strangers", uz: "begonalar" },
          { en: "permission", uz: "ruxsat" }
        ],
        questions: [
          { id: "p2a11q1", question: "", options: [
            { text: "Taking photos of people.", correct: true },
            { text: "Taking photos of landscapes.", correct: false },
            { text: "Taking photos of animals.", correct: false },
            { text: "Taking photos of buildings.", correct: false }
          ]},
          { id: "p2a11q2", question: "", options: [
            { text: "Standing too far away from the person.", correct: true },
            { text: "Standing too close to the person.", correct: false },
            { text: "Using the wrong camera.", correct: false },
            { text: "Not using a flash.", correct: false }
          ]},
          { id: "p2a11q3", question: "", options: [
            { text: "The camera should be at the same height as the person.", correct: true },
            { text: "The camera should be higher than the person.", correct: false },
            { text: "The camera should be lower than the person.", correct: false },
            { text: "The height of the camera doesn't matter.", correct: false }
          ]},
          { id: "p2a11q4", question: "", options: [
            { text: "A plain background.", correct: true },
            { text: "A busy background.", correct: false },
            { text: "A dark background.", correct: false },
            { text: "A colourful background.", correct: false }
          ]},
          { id: "p2a11q5", question: "", options: [
            { text: "Daylight.", correct: true },
            { text: "The flash.", correct: false },
            { text: "Studio lights.", correct: false },
            { text: "Candlelight.", correct: false }
          ]},
          { id: "p2a11q6", question: "", options: [
            { text: "When they don't know you're taking the photo.", correct: true },
            { text: "When they say 'cheese'.", correct: false },
            { text: "When they are looking at the camera.", correct: false },
            { text: "When they are posing.", correct: false }
          ]},
          { id: "p2a11q7", question: "", options: [
            { text: "At least three photos of people every day.", correct: true },
            { text: "One photo every day.", correct: false },
            { text: "Ten photos every week.", correct: false },
            { text: "Only photos of family.", correct: false }
          ]}
        ]
      },
      {
        id: "CEFR-P2-A12",
        title: "Part 2 — Audio 12",
        level: "B1",
        description: "A radio presenter called Ellen talks about local activities over the summer.",
        descriptionUz: "Radioda boshlovchi Ellen yoz davomida mahalliy tadbirlar haqida gapiradi.",
        audioUrl: "audios/cefr/part2/audio12.mp3",
        speakers: [
          { speaker: "Speaker", text: "If you're looking for things to do over the summer, there's lots going on in the area. I'll give you an idea of what you can do now, but for a full program of events, text 1576 and we'll send you a link to all the information you need.", uz: "Agar yoz davomida qiladigan ishlarni qidirayotgan bo'lsangiz, bu hududda ko'p narsa bo'lib o'tmoqda. Hozir nima qilishingiz mumkinligi haqida tasavvur beraman, lekin tadbirlarning to'liq dasturi uchun 1576 raqamiga xabar yuboring, biz sizga kerakli barcha ma'lumotlarga havola yuboramiz.", repeat: 1 },
          { speaker: "Speaker", text: "To give you a taste of what's on offer, the activity center is running a wide range of activities for all the family. There's climbing for beginners. This is indoors and will be led by experienced teachers. The center has also organized a walk along the coast path for a look at some of the creatures you can find there. The center is open seven days a week, with a special open day on the 13th of June to give you an idea of what else is on offer.", uz: "Taklif etilayotgan narsalardan tatib ko'rish uchun, faoliyat markazi butun oila uchun keng ko'lamli tadbirlarni o'tkazmoqda. Boshlovchilar uchun toqqa chiqish bor. Bu ichki va tajribali o'qituvchilar tomonidan olib boriladi. Markaz shuningdek, u yerda topishingiz mumkin bo'lgan ba'zi jonivorlarni ko'rish uchun qirg'oq yo'li bo'ylab sayrni tashkil qildi. Markaz haftada etti kun ochiq, 13-iyunda yana nima taklif etilayotgani haqida tasavvur berish uchun maxsus ochiq kun.", repeat: 1 },
          { speaker: "Speaker", text: "As you know, our town has a very long history, and those with an interest in the past can sign up for one of the guided walks the history group has organized. Find out where a very well-known celebrity was born and learn about local industry in the past. You can find out more at the history center, which is located in the central library.", uz: "Bilasizmi, bizning shahrimiz juda uzoq tarixga ega va o'tmishga qiziqadiganlar tarix guruhi tashkil qilgan yo'l-yo'riqli sayrlardan biriga yozilishlari mumkin. Juda taniqli mashhur kishi qayerda tug'ilganini bilib oling va o'tmishdagi mahalliy sanoat haqida o'rganing. Ko'proq ma'lumotni markaziy kutubxonada joylashgan tarix markazida bilib olishingiz mumkin.", repeat: 1 },
          { speaker: "Speaker", text: "For film lovers, the art center has a full program of films running throughout the summer months. And the book festival, which starts on the 14th of August, has several speakers on its program, and book readings by some well-known authors. This year, they'll be organizing a question and answer session for anyone interested in writing poetry. The art center expects this to be quite popular, so you should call them first to book a place.", uz: "Kino ishqibozlari uchun san'at markazi yoz oylari davomida to'liq filmlar dasturiga ega. Va 14-avgustda boshlanadigan kitob festivali dasturida bir nechta ma'ruzachilar va taniqli mualliflar tomonidan kitob o'qishlar bor. Bu yil ular she'r yozishga qiziqadigan har bir kishi uchun savol-javob sessiyasini tashkil qiladilar. San'at markazi bu juda mashhur bo'lishini kutmoqda, shuning uchun joy band qilish uchun avval ularga qo'ng'iroq qilishingiz kerak.", repeat: 1 }
        ],
        words: [
          { en: "things to do", uz: "qiladigan ishlar" },
          { en: "summer", uz: "yoz" },
          { en: "full program", uz: "to'liq dastur" },
          { en: "events", uz: "tadbirlar" },
          { en: "text", uz: "xabar yubormoq" },
          { en: "link", uz: "havola" },
          { en: "activity center", uz: "faoliyat markazi" },
          { en: "wide range", uz: "keng ko'lam" },
          { en: "all the family", uz: "butun oila" },
          { en: "climbing", uz: "toqqa chiqish" },
          { en: "beginners", uz: "boshlovchilar" },
          { en: "indoors", uz: "ichki" },
          { en: "experienced teachers", uz: "tajribali o'qituvchilar" },
          { en: "walk", uz: "sayr" },
          { en: "coast path", uz: "qirg'oq yo'li" },
          { en: "creatures", uz: "jonivorlar" },
          { en: "open day", uz: "ochiq kun" },
          { en: "history", uz: "tarix" },
          { en: "guided walks", uz: "yo'l-yo'riqli sayrlar" },
          { en: "history group", uz: "tarix guruhi" },
          { en: "celebrity", uz: "mashhur kishi" },
          { en: "born", uz: "tug'ilgan" },
          { en: "local industry", uz: "mahalliy sanoat" },
          { en: "history center", uz: "tarix markazi" },
          { en: "central library", uz: "markaziy kutubxona" },
          { en: "film lovers", uz: "kino ishqibozlari" },
          { en: "art center", uz: "san'at markazi" },
          { en: "book festival", uz: "kitob festivali" },
          { en: "speakers", uz: "ma'ruzachilar" },
          { en: "book readings", uz: "kitob o'qishlar" },
          { en: "well-known authors", uz: "taniqli mualliflar" },
          { en: "question and answer session", uz: "savol-javob sessiyasi" },
          { en: "writing poetry", uz: "she'r yozish" },
          { en: "popular", uz: "mashhur" },
          { en: "book a place", uz: "joy band qilmoq" }
        ],
        questions: [
          { id: "p2a12q1", question: "", options: [
            { text: "Text 1576 to get a link to all the information.", correct: true },
            { text: "Call the activity center.", correct: false },
            { text: "Visit the library.", correct: false },
            { text: "Go to the town hall.", correct: false }
          ]},
          { id: "p2a12q2", question: "", options: [
            { text: "Climbing for beginners.", correct: true },
            { text: "Swimming lessons.", correct: false },
            { text: "Football training.", correct: false },
            { text: "Dance classes.", correct: false }
          ]},
          { id: "p2a12q3", question: "", options: [
            { text: "On the 13th of June.", correct: true },
            { text: "On the 14th of August.", correct: false },
            { text: "On the 1st of June.", correct: false },
            { text: "On the 30th of June.", correct: false }
          ]},
          { id: "p2a12q4", question: "", options: [
            { text: "In the central library.", correct: true },
            { text: "At the activity center.", correct: false },
            { text: "At the art center.", correct: false },
            { text: "At the town hall.", correct: false }
          ]},
          { id: "p2a12q5", question: "", options: [
            { text: "On the 14th of August.", correct: true },
            { text: "On the 13th of June.", correct: false },
            { text: "On the 1st of July.", correct: false },
            { text: "On the 30th of August.", correct: false }
          ]},
          { id: "p2a12q6", question: "", options: [
            { text: "A question and answer session about writing poetry.", correct: true },
            { text: "A book reading by a famous author.", correct: false },
            { text: "A film screening.", correct: false },
            { text: "A poetry competition.", correct: false }
          ]}
        ]
      }
    ]
  },
  IELTS: {}
};

window.listeningData = listeningData;