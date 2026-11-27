// Grammar topics, level A2. Format: see grammar-a1.js.

var GRAMMAR = window.GRAMMAR || [];
window.GRAMMAR = GRAMMAR;

GRAMMAR.push(
{
  id: "present-simple-vs-continuous", lvl: "A2", sec: "Часи", t: "Present Simple vs Present Continuous", uk: "Простий чи тривалий теперішній?",
  ex: [
    "r:**Present Simple** — завжди, зазвичай, звички · **Present Continuous** — зараз, у цей момент",
    "e:I usually walk to school, but today I'm taking the bus.|Зазвичай я ходжу пішки, але сьогодні їду автобусом.",
    "e:She speaks French. Now she is speaking English.|Вона говорить французькою. Зараз вона говорить англійською.",
    "t:Підказки Simple: usually, every day, often. Підказки Continuous: now, at the moment, today, Look!"
  ],
  tasks: [
    ["c", "My dad ___ at home today. He's ill.", "is staying|stays|stay"],
    ["c", "We ___ pizza every Friday.", "have|are having|having"],
    ["c", "Listen! Someone ___ the piano.", "is playing|plays|play"],
    ["i", "Water ___ (freeze) at 0 °C.", "freezes"],
    ["o", "Що ти зараз читаєш?", "What are you reading now?"],
    ["e", "I am go to the gym every Monday.", 1, "-", "Звичка → Present Simple: I go."],
    ["e", "Look! It snows outside.", 2, "is snowing"]
  ]
},
{
  id: "past-simple-irregular", lvl: "A2", sec: "Часи", t: "Past Simple: irregular verbs", uk: "Минулий час: неправильні дієслова",
  ex: [
    "p:Багато частих дієслів мають **власну форму** минулого часу — її треба вивчити (V2).",
    "e:go → went · see → saw · eat → ate|йти, бачити, їсти",
    "e:buy → bought · make → made · take → took|купувати, робити, брати",
    "e:I went to the sea last summer.|Минулого літа я їздив на море.",
    "e:We saw a great film.|Ми подивилися класний фільм.",
    "t:У розділі «Слова» є тема «Irregular verbs» з усіма трьома формами."
  ],
  tasks: [
    ["c", "Yesterday I ___ a new hoodie.", "bought|buyed|buy"],
    ["c", "We ___ to the concert last night.", "went|goed|go"],
    ["i", "She ___ (write) a long message.", "wrote"],
    ["i", "They ___ (eat) all the cookies!", "ate"],
    ["o", "Я загубив ключі вчора.", "I lost my keys yesterday."],
    ["e", "Last week we taked a lot of photos.", 3, "took"],
    ["c", "He ___ me the answer.", "told|telled|tells"]
  ]
},
{
  id: "past-simple-neg-q", lvl: "A2", sec: "Часи", t: "Past Simple: negatives & questions (did)", uk: "Минулий час: заперечення і питання",
  ex: [
    "r:I **didn't** go · **Did** you go? — дієслово в **початковій формі**",
    "p:did вже показує минулий час, тому дієслово після нього не змінюється: did go (а не did went).",
    "e:I didn't see him.|Я його не бачив.",
    "e:Did you finish your project?|Ти закінчив проєкт?",
    "e:Where did you buy it?|Де ти це купив?"
  ],
  tasks: [
    ["c", "___ you watch the match yesterday?", "Did|Do|Were"],
    ["c", "She didn't ___ to school on Monday.", "come|came|comes"],
    ["i", "We ___ (not / have) time for breakfast.", "didn't have|did not have"],
    ["o", "Що ви робили на вихідних?", "What did you do at the weekend?||What did you do on the weekend?"],
    ["e", "Did you saw my message?", 2, "see"],
    ["e", "I didn't went to the party.", 2, "go"]
  ]
},
{
  id: "past-continuous", lvl: "A2", sec: "Часи", t: "Past Continuous", uk: "Минулий тривалий час",
  ex: [
    "p:Дія **тривала** в певний момент у минулому, або її **перервала** інша дія.",
    "r:was / were + дієслово-**ing**",
    "e:At 8 pm I was doing my homework.|О 20:00 я робив домашку.",
    "e:I was walking home when it started to rain.|Я йшов додому, коли почався дощ.",
    "t:Довга дія → Past Continuous (was walking). Коротка дія, що перериває → Past Simple (started)."
  ],
  tasks: [
    ["c", "What ___ you doing at 10 o'clock last night?", "were|was|did"],
    ["c", "She was reading when the phone ___.", "rang|was ringing|rings"],
    ["i", "They ___ (play) football when it started to rain.", "were playing"],
    ["o", "Я спав, коли ти подзвонив.", "I was sleeping when you called."],
    ["e", "We was watching a film at 9 pm.", 1, "were"],
    ["c", "While I ___ dinner, I burned my finger.", "was cooking|cooked|am cooking"]
  ]
},
{
  id: "will", lvl: "A2", sec: "Часи", t: "Future Simple (will)", uk: "Майбутній час з will",
  ex: [
    "p:**will** — для прогнозів, обіцянок і рішень, прийнятих **зараз**.",
    "r:will + дієслово · **won't** (= will not) · **Will** you…?",
    "e:I think it will rain tomorrow.|Думаю, завтра буде дощ.",
    "e:I'll help you with maths.|Я допоможу тобі з математикою.",
    "e:I won't tell anyone.|Я нікому не скажу."
  ],
  tasks: [
    ["c", "Don't worry, I ___ call you later.", "will|am|do"],
    ["c", "I think our team ___ win.", "will|wills|is"],
    ["i", "I promise I ___ be late again. (заперечення)", "won't|will not"],
    ["o", "Ти прийдеш на мою вечірку?", "Will you come to my party?"],
    ["e", "She will goes to university.", 2, "go"],
    ["c", "It's cold. — I ___ close the window.", "'ll|am|will to"]
  ]
},
{
  id: "going-to", lvl: "A2", sec: "Часи", t: "Be going to", uk: "Збираюсь щось зробити (going to)",
  ex: [
    "p:**going to** — коли план уже є, або ми бачимо, що щось от-от станеться.",
    "r:am / is / are + going to + дієслово",
    "e:I'm going to visit my grandma this weekend.|Я збираюся відвідати бабусю в ці вихідні.",
    "e:Look at the clouds! It's going to rain.|Глянь на хмари! Буде дощ.",
    "t:will — рішення зараз. going to — план заздалегідь."
  ],
  tasks: [
    ["c", "We ___ going to buy a new TV.", "are|will|do"],
    ["c", "I've bought paint. I ___ paint my room.", "am going to|will|going to"],
    ["i", "She ___ going to learn Spanish next year.", "is|'s"],
    ["o", "Що ти збираєшся робити влітку?", "What are you going to do in the summer?||What are you going to do this summer?"],
    ["e", "They is going to travel to Italy.", 1, "are"],
    ["c", "Be careful! You ___ fall!", "are going to|go to|going"]
  ]
},
{
  id: "present-perfect", lvl: "A2", sec: "Часи", t: "Present Perfect", uk: "Теперішній доконаний час",
  ex: [
    "p:Минула дія, важлива **зараз**, або досвід «колись у житті». Точний час не називаємо.",
    "r:have / has + V3 (третя форма): I have seen · she has finished",
    "e:I have lost my phone.|Я загубив телефон (і досі не знайшов).",
    "e:Have you ever been to London?|Ти колись був у Лондоні?",
    "e:She has already done her homework.|Вона вже зробила домашку.",
    "t:Слова-підказки: ever, never, already, yet, just."
  ],
  tasks: [
    ["c", "I ___ never eaten sushi.", "have|has|am"],
    ["c", "She has ___ this film three times.", "seen|saw|see"],
    ["i", "___ you ever ___ to Paris? (be) — напиши обидва слова через пробіл", "Have been"],
    ["i", "He ___ just ___ (finish) his project. — два слова через пробіл", "has finished"],
    ["o", "Ми вже купили квитки.", "We have already bought the tickets.||We've already bought the tickets."],
    ["e", "My sister has went to the shop.", 3, "gone"],
    ["c", "Have you finished ___?", "yet|already|ever"]
  ]
},
{
  id: "perfect-vs-past", lvl: "A2", sec: "Часи", t: "Present Perfect vs Past Simple", uk: "Present Perfect чи Past Simple?",
  ex: [
    "r:**Past Simple** — є точний минулий час (yesterday, in 2020, last week) · **Present Perfect** — час не важливий або результат зараз",
    "e:I have been to Poland.|Я бував у Польщі (досвід).",
    "e:I went to Poland last year.|Я їздив до Польщі минулого року.",
    "t:Питаєш «коли?» → відповідь у Past Simple: When did you go?"
  ],
  tasks: [
    ["c", "I ___ him yesterday.", "saw|have seen|see"],
    ["c", "___ you ever tried skydiving?", "Have|Did|Do"],
    ["c", "We ___ to Spain in 2023.", "went|have gone|have been"],
    ["i", "She ___ (lose) her keys, so she can't get in now.", "has lost|'s lost"],
    ["e", "I have met her last Monday.", 1, "-", "last Monday → Past Simple: I met."],
    ["o", "Коли ти почав вивчати англійську?", "When did you start learning English?||When did you start to learn English?"]
  ]
},
{
  id: "irregular-verbs", lvl: "A2", sec: "Дієслова", t: "Regular & irregular verbs (V1, V2, V3)", uk: "Три форми дієслова",
  ex: [
    "r:V1 — інфінітив · V2 — Past Simple · V3 — Present Perfect / Passive",
    "e:play → played → played|правильне: -ed у V2 і V3",
    "e:go → went → gone|неправильне",
    "e:see → saw → seen · write → wrote → written|неправильні",
    "p:V2 — для «вчора»: I **saw**. V3 — після have/has: I have **seen**.",
    "t:Тренуй форми в розділі «Слова» → тема «Irregular verbs»."
  ],
  tasks: [
    ["c", "V3 від 'take':", "taken|took|taked"],
    ["c", "V2 від 'drink':", "drank|drunk|drinked"],
    ["i", "V2 від 'begin':", "began"],
    ["i", "V3 від 'write':", "written"],
    ["e", "Have you ever drove a car?", 3, "driven"],
    ["c", "She ___ a letter yesterday.", "wrote|written|writed"]
  ]
},
{
  id: "comparatives", lvl: "A2", sec: "Прикметники та прислівники", t: "Comparative forms", uk: "Вищий ступінь порівняння",
  ex: [
    "r:короткі: + **-er than**: tall → taller than · довгі: **more** + прикм. + than: interesting → more interesting",
    "p:**Правопис:** big → bi**gger**, happy → happ**ier**, nice → nic**er**.",
    "e:My brother is taller than me.|Мій брат вищий за мене.",
    "e:Maths is more difficult than English.|Математика складніша за англійську.",
    "p:**Неправильні:** good → **better**, bad → **worse**, far → **further / farther**."
  ],
  tasks: [
    ["c", "A cheetah is ___ than a lion.", "faster|more fast|fastest"],
    ["c", "This game is ___ than the old one.", "more exciting|excitinger|most exciting"],
    ["i", "My marks are ___ (good) this year.", "better"],
    ["i", "Today is ___ (hot) than yesterday.", "hotter"],
    ["o", "Київ більший за Львів.", "Kyiv is bigger than Lviv."],
    ["e", "My cold is badder today.", 3, "worse", "bad → worse."]
  ]
},
{
  id: "superlatives", lvl: "A2", sec: "Прикметники та прислівники", t: "Superlative forms", uk: "Найвищий ступінь",
  ex: [
    "r:**the** + -est: the tallest · **the most** + довгий прикм.: the most beautiful",
    "e:He is the tallest boy in our class.|Він найвищий хлопець у нашому класі.",
    "e:It's the most popular game in the world.|Це найпопулярніша гра у світі.",
    "p:**Неправильні:** good → **the best**, bad → **the worst**, far → **the furthest**.",
    "t:Не забувай **the**!"
  ],
  tasks: [
    ["c", "It's ___ day of my life!", "the best|the goodest|best"],
    ["c", "Everest is ___ mountain in the world.", "the highest|the most high|higher"],
    ["i", "This is ___ (expensive) phone in the shop. (2 слова + the)", "the most expensive"],
    ["o", "Це найсмішніше відео.", "This is the funniest video."],
    ["e", "She is the most smartest girl I know.", 3, "-", "the smartest — без most."],
    ["i", "That was ___ (bad) film ever.", "the worst"]
  ]
},
{
  id: "as-as", lvl: "A2", sec: "Прикметники та прислівники", t: "As … as", uk: "Такий самий, як (as … as)",
  ex: [
    "r:**as** + прикметник + **as** = такий самий · **not as … as** = не такий, як",
    "e:I'm as tall as my dad.|Я такий самий високий, як тато.",
    "e:This film isn't as good as the book.|Фільм не такий хороший, як книга."
  ],
  tasks: [
    ["c", "My bag is as heavy ___ yours.", "as|than|like"],
    ["c", "Winter here isn't ___ cold as in Canada.", "as|so much|more"],
    ["o", "Мій брат не такий сильний, як я.", "My brother isn't as strong as me.||My brother is not as strong as me.||My brother isn't as strong as I am."],
    ["e", "She is as fast than her sister.", 4, "as"],
    ["i", "Ukrainian is ___ beautiful as Italian.", "as"],
    ["c", "Правильно:", "as good as|as better as|as best as"]
  ]
},
{
  id: "adverbs", lvl: "A2", sec: "Прикметники та прислівники", t: "Adverbs of manner", uk: "Прислівники способу дії",
  ex: [
    "p:Прикметник описує **іменник** (a quick car). Прислівник описує **дію** (he drives quickly).",
    "r:прикметник + **-ly**: slow → slowly, careful → carefully, easy → easily",
    "p:**Неправильні:** good → **well**, fast → **fast**, hard → **hard**, late → **late**.",
    "e:She sings beautifully.|Вона гарно співає.",
    "e:He plays football well.|Він добре грає у футбол."
  ],
  tasks: [
    ["c", "Please speak ___. I can't understand.", "slowly|slow|slowlier"],
    ["c", "You did that ___! Great job!", "well|good|goodly"],
    ["i", "She answered all the questions ___ (easy).", "easily"],
    ["e", "He drives very careful.", 3, "carefully"],
    ["o", "Мій тато дуже швидко працює.", "My dad works very fast.||My dad works very quickly."],
    ["c", "He works ___. (наполегливо)", "hard|hardly|hardy"]
  ]
},
{
  id: "much-many", lvl: "A2", sec: "Іменники та артиклі", t: "Much / Many / A lot of", uk: "Багато: much, many, a lot of",
  ex: [
    "r:**many** + злічувані (friends, books) · **much** + незлічувані (water, time, money) · **a lot of** — з усіма",
    "e:How many friends do you have?|Скільки в тебе друзів?",
    "e:I don't have much time.|У мене небагато часу.",
    "e:She has a lot of books.|У неї багато книжок.",
    "t:У стверджувальних реченнях частіше кажуть **a lot of**, а much / many — у запереченнях і питаннях."
  ],
  tasks: [
    ["c", "How ___ sugar do you want?", "much|many|lot"],
    ["c", "There aren't ___ people here.", "many|much|a lot"],
    ["c", "We have ___ homework today.", "a lot of|many|a lot"],
    ["i", "How ___ brothers and sisters have you got?", "many"],
    ["e", "I don't drink many milk.", 3, "much"],
    ["o", "У нас багато часу.", "We have a lot of time.||We've got a lot of time."]
  ]
},
{
  id: "countable", lvl: "A2", sec: "Іменники та артиклі", t: "Countable and uncountable nouns", uk: "Злічувані й незлічувані іменники",
  ex: [
    "p:**Злічувані** можна порахувати: an apple, two apples. **Незлічувані** — ні: water, money, information.",
    "r:незлічувані: без a / an, без -s, дієслово в однині: The **information is** useful.",
    "e:I need some advice.|Мені потрібна порада.",
    "e:a piece of cake, a bottle of water, a slice of bread|шматок торта, пляшка води, скибка хліба",
    "t:Незлічувані в англійській (хоча в українській злічувані): advice, homework, news, furniture, information."
  ],
  tasks: [
    ["c", "Can you give me some ___?", "advice|advices|an advice"],
    ["c", "The news ___ good today.", "is|are|were"],
    ["c", "I'd like ___ water, please.", "a glass of|a|two"],
    ["i", "Він дав мені багато інформації: He gave me a lot of ___.", "information"],
    ["e", "We bought new furnitures.", 3, "furniture"],
    ["o", "Мені потрібен шматок паперу.", "I need a piece of paper."]
  ]
},
{
  id: "some-any", lvl: "A2", sec: "Іменники та артиклі", t: "Some / Any / No", uk: "Some, any, no",
  ex: [
    "r:**some** — у ствердженнях і проханнях · **any** — у запереченнях і питаннях · **no** = not any",
    "e:I have some money.|У мене є трохи грошей.",
    "e:Do you have any questions?|У вас є якісь питання?",
    "e:There isn't any milk. = There is no milk.|Молока немає.",
    "t:Пропозиція чи прохання → some: Would you like some tea?"
  ],
  tasks: [
    ["c", "Are there ___ apples left?", "any|some|no"],
    ["c", "I'd like ___ juice, please.", "some|any|no"],
    ["c", "There are ___ chairs. We need to buy some.", "no|any|some"],
    ["i", "We don't have ___ bread.", "any"],
    ["e", "I didn't buy some snacks.", 3, "any"],
    ["o", "Хочеш трохи чаю?", "Would you like some tea?||Do you want some tea?"]
  ]
},
{
  id: "articles", lvl: "A2", sec: "Іменники та артиклі", t: "A / An / The", uk: "Артиклі a / an / the",
  ex: [
    "r:**a / an** — один із багатьох, уперше · **the** — конкретний, уже відомий, єдиний",
    "e:I saw a dog. The dog was very cute.|Я побачив собаку. Собака була дуже мила.",
    "e:The sun is hot.|Сонце гаряче (воно одне).",
    "e:Close the door, please.|Зачини двері (ці конкретні).",
    "t:**the** також: the best, the first, the USA, the Dnipro, play the guitar."
  ],
  tasks: [
    ["c", "I have ___ idea!", "an|the|a"],
    ["c", "___ moon is very bright tonight.", "The|A|An"],
    ["c", "She plays ___ violin.", "the|a|-"],
    ["i", "We have a cat and a dog. ___ cat is grey.", "The"],
    ["e", "My dad is the doctor.", 3, "a", "Одна з професій → a."],
    ["o", "Це найкращий день у році.", "It is the best day of the year.||It's the best day of the year.||This is the best day of the year."]
  ]
},
{
  id: "zero-article", lvl: "A2", sec: "Іменники та артиклі", t: "Zero article", uk: "Коли артикль не потрібен",
  ex: [
    "p:Без артикля:",
    "r:загалом про речі в множині або незлічувані: I like **cats**. **Music** is important.",
    "r:імена, більшість країн, міст: Olena, Ukraine, Paris · мови, предмети: English, maths · їжа і спорт: breakfast, football",
    "r:усталені вирази: go **to school**, go **home**, **by bus**, at **night**",
    "e:I go to school by bus.|Я їжджу до школи автобусом.",
    "e:We have lunch at 1 pm.|Ми обідаємо о 13:00."
  ],
  tasks: [
    ["c", "I love ___ pizza.", "-|a|the"],
    ["c", "She lives in ___ Ukraine.", "-|the|a"],
    ["c", "Let's play ___ basketball!", "-|the|a"],
    ["e", "We go to the school at 8 am.", 3, "-", "go to school — без артикля."],
    ["o", "Ми їдемо додому на метро.", "We go home by metro.||We are going home by metro.||We go home by underground."],
    ["c", "___ English is my favourite subject.", "-|The|An"]
  ]
},
{
  id: "possessive-pronouns", lvl: "A2", sec: "Займенники", t: "Possessive pronouns", uk: "Присвійні займенники (mine, yours…)",
  ex: [
    "p:Використовуємо **замість** «присвійний займенник + іменник», щоб не повторювати.",
    "r:my → **mine** · your → **yours** · his → **his** · her → **hers** · our → **ours** · their → **theirs**",
    "e:This book is mine.|Ця книжка моя.",
    "e:Is this pen yours or hers?|Ця ручка твоя чи її?",
    "t:Після mine, yours… іменник **не** ставимо: It's mine (а не mine book)."
  ],
  tasks: [
    ["c", "This isn't my bag. Mine is black. Is it ___?", "yours|your|you"],
    ["c", "The red car is ___. (вони)", "theirs|their|them"],
    ["i", "That phone is ___. (вона)", "hers"],
    ["e", "This seat is our.", 3, "ours"],
    ["o", "Цей рюкзак мій, а не твій.", "This backpack is mine, not yours.||This bag is mine, not yours."],
    ["c", "Whose is this? — It's ___. (він)", "his|him|he's"]
  ]
},
{
  id: "reflexive", lvl: "A2", sec: "Займенники", t: "Reflexive pronouns", uk: "Зворотні займенники (myself…)",
  ex: [
    "p:Коли людина робить дію **сама над собою** або **сама, без допомоги**.",
    "r:myself · yourself · himself · herself · itself · ourselves · yourselves · themselves",
    "e:I cut myself.|Я порізався.",
    "e:She made this cake herself.|Вона спекла цей торт сама.",
    "e:Enjoy yourselves!|Розважайтеся!"
  ],
  tasks: [
    ["c", "He taught ___ to play the guitar.", "himself|hisself|him"],
    ["c", "We did it ___!", "ourselves|ourself|us"],
    ["i", "Be careful! Don't hurt ___ . (ти)", "yourself"],
    ["e", "They built the treehouse themself.", 4, "themselves"],
    ["o", "Я сам пофарбував свою кімнату.", "I painted my room myself."],
    ["c", "The door closes ___.", "itself|himself|itselves"]
  ]
},
{
  id: "must-have-to", lvl: "A2", sec: "Модальні дієслова", t: "Must / Have to", uk: "Повинен: must і have to",
  ex: [
    "r:**must** — я сам вважаю, що треба; правила · **have to / has to** — так склалися обставини, треба через когось",
    "e:I must call my grandma.|Мені треба подзвонити бабусі (я так вирішив).",
    "e:We have to wear a uniform.|Ми мусимо носити форму (такі правила школи).",
    "e:She has to get up at 6.|Їй доводиться вставати о 6.",
    "t:Минулий час — лише **had to**: Yesterday I had to stay at home."
  ],
  tasks: [
    ["c", "My brother ___ to clean his room every Saturday.", "has|have|must"],
    ["c", "Yesterday we ___ wait for an hour.", "had to|must|have to"],
    ["c", "You ___ be quiet in the library.", "must|musts|must to"],
    ["i", "Do you ___ to wear a uniform at your school?", "have"],
    ["e", "He must to finish the project.", 2, "-", "Після must — без to."],
    ["o", "Мені треба вчитися сьогодні ввечері.", "I have to study tonight.||I must study tonight.||I have to study this evening."]
  ]
},
{
  id: "mustnt-dont-have-to", lvl: "A2", sec: "Модальні дієслова", t: "Mustn't / Don't have to", uk: "Не можна vs не обов'язково",
  ex: [
    "r:**mustn't** — НЕ МОЖНА, заборонено · **don't have to** — НЕ ОБОВ'ЯЗКОВО, можна не робити",
    "e:You mustn't use your phone during the test.|Не можна користуватися телефоном на тесті.",
    "e:You don't have to come if you're busy.|Можеш не приходити, якщо зайнятий.",
    "t:Це дуже різні значення — легко помилитися!"
  ],
  tasks: [
    ["c", "It's Saturday! I ___ get up early.", "don't have to|mustn't|must"],
    ["c", "You ___ swim here. It's dangerous!", "mustn't|don't have to|doesn't have to"],
    ["c", "She ___ pay. The museum is free.", "doesn't have to|mustn't|don't have to"],
    ["i", "You ___ touch the cables! (заборона, одне слово)", "mustn't"],
    ["o", "Тобі не обов'язково допомагати мені.", "You don't have to help me."],
    ["e", "You mustn't pay. The museum is free.", 1, "don't have to", "Не заборона, а «не обов'язково»."]
  ]
},
{
  id: "should", lvl: "A2", sec: "Модальні дієслова", t: "Should / Ought to", uk: "Порада: should",
  ex: [
    "p:**should** = варто, слід. Для порад і думок.",
    "r:should / shouldn't + дієслово · ought to (формальніше) = should",
    "e:You should sleep more.|Тобі варто більше спати.",
    "e:You shouldn't eat so many sweets.|Тобі не варто їсти стільки солодкого.",
    "e:What should I do?|Що мені робити?"
  ],
  tasks: [
    ["c", "You look tired. You ___ go to bed.", "should|shouldn't|ought"],
    ["c", "You ___ play games all night.", "shouldn't|should|ought to"],
    ["i", "We ought ___ help them.", "to"],
    ["e", "You should to see a doctor.", 2, "-", "Після should — без to."],
    ["o", "Що мені подарувати мамі?", "What should I give my mum?||What should I give my mom?||What should I buy for my mum?"],
    ["c", "He ___ learn more words for the test.", "should|shoulds|should to"]
  ]
},
{
  id: "can-could", lvl: "A2", sec: "Модальні дієслова", t: "Can / Could", uk: "Can і could",
  ex: [
    "r:**could** — минуле від can (умів) · ввічливе прохання · можливість",
    "e:I could swim when I was five.|Я вмів плавати в п'ять років.",
    "e:Could you help me, please?|Не могли б ви мені допомогти?",
    "e:We could go to the cinema.|Ми могли б піти в кіно.",
    "t:**Could you…?** звучить ввічливіше, ніж Can you…?"
  ],
  tasks: [
    ["c", "When I was 6, I ___ ride a bike.", "could|can|could to"],
    ["c", "___ you pass the salt, please? (ввічливо)", "Could|Should|Must"],
    ["i", "Sorry, I ___ come yesterday. I was ill. (заперечення, минуле)", "couldn't|could not"],
    ["o", "Ми могли б зустрітися завтра.", "We could meet tomorrow."],
    ["e", "Last year I can't speak English.", 3, "couldn't"],
    ["c", "It's sunny. We ___ go to the beach.", "could|cans|coulds"]
  ]
},
{
  id: "may-might", lvl: "A2", sec: "Модальні дієслова", t: "May / Might", uk: "Можливо: may і might",
  ex: [
    "p:**may / might** = можливо, мабуть. **might** — менш упевнено.",
    "r:may / might + дієслово · may not / might not",
    "e:It may rain later.|Пізніше може піти дощ.",
    "e:I might go to the party, I'm not sure.|Може, піду на вечірку, ще не знаю.",
    "e:May I come in?|Можна увійти? (дуже ввічливо)"
  ],
  tasks: [
    ["c", "Take an umbrella. It ___ rain.", "might|must|should"],
    ["c", "___ I use your pen? (ввічливо)", "May|Might|Must"],
    ["i", "He ___ not come today. He's ill. (may/might)", "may|might"],
    ["e", "She might comes tomorrow.", 2, "come"],
    ["o", "Можливо, я куплю нові кросівки.", "I might buy new trainers.||I may buy new trainers.||I might buy new sneakers.||I may buy new sneakers."],
    ["c", "We ___ go to the sea this summer, but we haven't decided.", "might|must|will"]
  ]
},
{
  id: "prep-movement", lvl: "A2", sec: "Прийменники", t: "Prepositions of movement", uk: "Прийменники руху",
  ex: [
    "r:to — до · into — всередину · out of — з, назовні · across — через (поверхню) · through — крізь · along — уздовж · up / down — вгору / вниз · over — над, через · past — повз · around — навколо",
    "e:She walked into the room.|Вона зайшла в кімнату.",
    "e:We ran across the street.|Ми перебігли вулицю.",
    "e:The train goes through a tunnel.|Потяг їде крізь тунель."
  ],
  tasks: [
    ["c", "The cat jumped ___ the box. (всередину)", "into|out|along"],
    ["c", "We walked ___ the river. (уздовж)", "along|across|into"],
    ["c", "He climbed ___ the tree.", "up|down to|into"],
    ["i", "Get ___ of the car, please.", "out"],
    ["o", "Ми пройшли повз школу.", "We walked past the school.||We went past the school."],
    ["e", "The bird flew trough the window.", 3, "through"]
  ]
},
{
  id: "question-forms", lvl: "A2", sec: "Інші теми", t: "Question forms", uk: "Як будувати питання",
  ex: [
    "r:(Питальне слово) + допоміжне + підмет + дієслово: **Where do you** live? · **What did she** say?",
    "p:**Питання до підмета** (хто? що?) — без do / does / did:",
    "e:Who broke the window?|Хто розбив вікно?",
    "e:What happened?|Що сталося?",
    "t:Порівняй: Who **did** you call? (кому ти дзвонив) — Who **called** you? (хто тобі дзвонив)."
  ],
  tasks: [
    ["c", "Where ___ your parents work?", "do|does|are"],
    ["c", "Who ___ this song? (хто написав)", "wrote|did write|did wrote"],
    ["c", "What time ___ the lesson start?", "does|do|is"],
    ["o", "Чому ти не прийшов учора?", "Why didn't you come yesterday?"],
    ["o", "Скільки коштує цей светр?", "How much does this sweater cost?||How much is this sweater?"],
    ["e", "Where does you live?", 1, "do", "you → do."]
  ]
},
{
  id: "word-order", lvl: "A2", sec: "Інші теми", t: "Word order", uk: "Порядок слів у реченні",
  ex: [
    "p:В українській порядок вільний, а в англійській — **суворий**:",
    "r:Підмет → Дієслово → Додаток → Місце → Час",
    "e:I play football in the park on Sundays.|Я граю у футбол у парку по неділях.",
    "e:She bought a present for her mum yesterday.|Вона купила подарунок мамі вчора.",
    "t:Не став прислівник між дієсловом і додатком: I like **very much** pizza ✗ → I like pizza very much ✓."
  ],
  tasks: [
    ["o", "Я дуже люблю музику.", "I like music very much.||I love music very much.||I really love music.||I really like music."],
    ["o", "Ми ходили в кіно вчора ввечері.", "We went to the cinema last night.||We went to the cinema yesterday evening."],
    ["c", "Правильний порядок:", "He speaks English well.|He speaks well English.|He well speaks English."],
    ["c", "Правильний порядок:", "She is always late.|She always is late.|Always she is late."],
    ["o", "Мій брат зазвичай грає в ігри після школи.", "My brother usually plays games after school."],
    ["e", "She speak English very well.", 1, "speaks"]
  ]
}
);
