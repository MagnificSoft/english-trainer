// Grammar topics, level B1. Format: see grammar-a1.js.

var GRAMMAR = window.GRAMMAR || [];
window.GRAMMAR = GRAMMAR;

GRAMMAR.push(
{
  id: "present-perfect-continuous", lvl: "B1", sec: "Часи", t: "Present Perfect Continuous", uk: "Теперішній доконано-тривалий час",
  ex: [
    "p:Дія **почалась у минулому і триває досі** (або щойно закінчилась і видно результат). Важлива **тривалість**.",
    "r:have / has + been + дієслово-**ing**",
    "e:I have been learning English for five years.|Я вчу англійську вже п'ять років.",
    "e:She's been waiting since 3 o'clock.|Вона чекає з третьої години.",
    "e:Why are you wet? — I've been running.|Чому ти мокрий? — Я бігав.",
    "t:Питання: How long have you been…? Слова-підказки: for, since, all day, how long."
  ],
  tasks: [
    ["c", "We ___ for the bus for 20 minutes.", "have been waiting|are waiting|waited"],
    ["c", "How long ___ she been playing the piano?", "has|have|is"],
    ["i", "It ___ (rain) all day. (3 слова)", "has been raining"],
    ["o", "Я роблю цей проєкт з понеділка.", "I have been doing this project since Monday.||I've been doing this project since Monday.||I have been working on this project since Monday.||I've been working on this project since Monday."],
    ["e", "They have been play games for hours.", 3, "playing"],
    ["c", "Your eyes are red. ___ you been crying?", "Have|Did|Are"]
  ]
},
{
  id: "past-perfect", lvl: "B1", sec: "Часи", t: "Past Perfect", uk: "Минулий доконаний час",
  ex: [
    "p:Дія сталася **раніше за іншу дію в минулому** — «передминуле».",
    "r:had + V3",
    "e:When I arrived, the film had already started.|Коли я прийшов, фільм уже почався.",
    "e:She was sad because she had lost her phone.|Вона була сумна, бо загубила телефон (ще раніше).",
    "t:Порівняй: When I arrived, the film **started** (почався, коли я прийшов) — **had started** (почався ще до того)."
  ],
  tasks: [
    ["c", "By the time we got there, the shop ___.", "had closed|closed|has closed"],
    ["c", "I didn't watch the film because I ___ it before.", "had seen|saw|have seen"],
    ["i", "He ___ never ___ (fly) before that trip. — 2 слова через пробіл", "had flown"],
    ["o", "Вона вже поїла, коли я подзвонив.", "She had already eaten when I called.||She had already had dinner when I called."],
    ["e", "After he had finish his homework, he went out.", 3, "finished"],
    ["c", "They were tired because they ___ all day.", "had worked|have worked|work"]
  ]
},
{
  id: "future-continuous", lvl: "B1", sec: "Часи", t: "Future Continuous", uk: "Майбутній тривалий час",
  ex: [
    "p:Дія **триватиме** в певний момент у майбутньому.",
    "r:will be + дієслово-**ing**",
    "e:This time tomorrow I will be flying to Rome.|Завтра в цей час я летітиму до Рима.",
    "e:Don't call at 7 — I'll be having dinner.|Не дзвони о 7 — я вечерятиму."
  ],
  tasks: [
    ["c", "At 10 am tomorrow, I ___ an exam.", "will be writing|will write|am write"],
    ["c", "This time next week we ___ on the beach.", "will be lying|will lying|are lie"],
    ["i", "Don't come at 5. I ___ (sleep). — 3 слова", "will be sleeping|'ll be sleeping"],
    ["o", "Що ти робитимеш завтра о восьмій?", "What will you be doing at eight tomorrow?||What will you be doing tomorrow at eight?"],
    ["e", "In two hours I will be watch the match.", 6, "watching"],
    ["c", "Will you ___ using your laptop tonight?", "be|being|to be"]
  ]
},
{
  id: "stative-verbs", lvl: "B1", sec: "Дієслова", t: "Stative verbs", uk: "Дієслова стану",
  ex: [
    "p:Деякі дієслова описують **стан**, а не дію, тому зазвичай **не** вживаються в -ing.",
    "r:know, understand, believe, like, love, hate, want, need, prefer, belong, seem, own, remember",
    "e:I know the answer. (а не I'm knowing)|Я знаю відповідь.",
    "e:She wants a new phone.|Вона хоче новий телефон.",
    "t:Деякі мають два значення: I **think** it's good (думка) — I'm **thinking** about it (процес)."
  ],
  tasks: [
    ["c", "I ___ what you mean.", "understand|am understanding|understanding"],
    ["c", "This bike ___ to my brother.", "belongs|is belonging|belong"],
    ["c", "Right now I ___ about my holiday.", "am thinking|think|thinks"],
    ["e", "I am needing your help.", [1,2], "=I need your help.", "need не вживаємо в -ing: I need your help."],
    ["i", "She ___ (prefer) tea to coffee.", "prefers"],
    ["o", "Я тобі вірю.", "I believe you."]
  ]
},
{
  id: "gerund", lvl: "B1", sec: "Дієслова", t: "Gerund (verb + -ing)", uk: "Герундій (-ing як іменник)",
  ex: [
    "p:**Герундій** — дієслово з -ing, яке працює як іменник.",
    "r:як підмет: **Swimming** is fun. · після прийменника: good **at drawing** · після деяких дієслів: enjoy, finish, mind, avoid, keep, stop, miss, suggest",
    "e:I enjoy reading.|Я люблю читати.",
    "e:She's interested in learning Japanese.|Вона цікавиться вивченням японської.",
    "e:Stop talking!|Перестань говорити!"
  ],
  tasks: [
    ["c", "I'm good at ___.", "drawing|draw|to draw"],
    ["c", "He finished ___ his homework.", "doing|to do|do"],
    ["c", "___ too much sugar is bad for you.", "Eating|Eat|Eats"],
    ["i", "Do you mind ___ (open) the window?", "opening"],
    ["e", "Thank you for help me.", 3, "helping", "Після прийменника — -ing."],
    ["o", "Мені подобається проводити час з друзями.", "I enjoy spending time with my friends.||I like spending time with my friends.||I love spending time with my friends."]
  ]
},
{
  id: "infinitive", lvl: "B1", sec: "Дієслова", t: "Infinitive (to + verb)", uk: "Інфінітив (to + дієслово)",
  ex: [
    "r:після: want, need, decide, hope, plan, learn, try, forget, promise, would like · після прикметників: easy **to** learn · мета: I came **to** help",
    "e:I want to be a programmer.|Я хочу бути програмістом.",
    "e:It's hard to say.|Важко сказати.",
    "e:She went to the shop to buy milk.|Вона пішла в магазин, щоб купити молоко.",
    "t:Після can, must, should, will, let, make — інфінітив **без to**."
  ],
  tasks: [
    ["c", "I'd like ___ a pizza.", "to order|ordering|order"],
    ["c", "We decided ___ a film.", "to watch|watching|watch"],
    ["c", "My parents let me ___ late on Fridays.", "stay|to stay|staying"],
    ["i", "I'm learning ___ drive.", "to"],
    ["e", "She promised calling me.", 2, "to call"],
    ["o", "Я пішов у парк, щоб погуляти з собакою.", "I went to the park to walk the dog.||I went to the park to walk my dog."]
  ]
},
{
  id: "gerund-vs-infinitive", lvl: "B1", sec: "Дієслова", t: "Gerund vs Infinitive", uk: "-ing чи to?",
  ex: [
    "r:**-ing**: enjoy, finish, avoid, mind, keep, practise, suggest · **to**: want, decide, hope, plan, agree, refuse · **обидва**: like, love, hate, start, begin",
    "p:**Змінюється значення:**",
    "e:I stopped eating sweets.|Я кинув їсти солодке.",
    "e:I stopped to eat.|Я зупинився, щоб поїсти.",
    "e:Remember to lock the door. / I remember locking the door.|Не забудь замкнути. / Пам'ятаю, що замикав."
  ],
  tasks: [
    ["c", "I avoid ___ junk food.", "eating|to eat|eat"],
    ["c", "They agreed ___ us.", "to help|helping|help"],
    ["c", "Don't forget ___ your homework!", "to do|doing|do"],
    ["c", "I'll never forget ___ the Carpathians for the first time.", "seeing|to see|see"],
    ["i", "He keeps ___ (ask) the same question.", "asking"],
    ["e", "I hope seeing you soon.", 2, "to see", "hope + to."]
  ]
},
{
  id: "phrasal-verbs", lvl: "B1", sec: "Дієслова", t: "Phrasal verbs", uk: "Фразові дієслова",
  ex: [
    "p:Дієслово + частка (up, out, off…) = **нове значення**. Їх треба вчити як окремі слова.",
    "e:get up — вставати · wake up — прокидатися|",
    "e:look for — шукати · look after — доглядати|",
    "e:give up — кидати (звичку), здаватися · turn on / off — вмикати / вимикати|",
    "e:find out — дізнатися · put on — одягати · take off — знімати|",
    "e:Turn off the light. = Turn the light off.|Вимкни світло.",
    "t:Якщо додаток — займенник, він стоїть **посередині**: turn **it** off (а не turn off it)."
  ],
  tasks: [
    ["c", "I'm looking ___ my keys. Have you seen them?", "for|after|up"],
    ["c", "Put ___ your jacket. It's cold!", "on|off|up"],
    ["c", "Don't give ___! You can do it!", "up|in|off"],
    ["i", "I need to find ___ what time the train leaves.", "out"],
    ["e", "The music is loud. Turn down it, please.", [5,6], "=The music is loud. Turn it down, please.", "Займенник — посередині: turn it down."],
    ["o", "Хто доглядає за твоїм собакою?", "Who looks after your dog?||Who is looking after your dog?"]
  ]
},
{
  id: "would", lvl: "B1", sec: "Модальні дієслова", t: "Would", uk: "Would: бажання і ввічливість",
  ex: [
    "r:**would like** = хотів би (ввічливо) · **Would you…?** — ввічливе прохання · **would** + дієслово = «б» (умова)",
    "e:I'd like a glass of water, please.|Я б хотів склянку води.",
    "e:Would you open the door, please?|Чи не могли б ви відчинити двері?",
    "e:I would buy a house by the sea.|Я б купив будинок біля моря.",
    "t:I'd = I would. Would you like…? = Хочете…?"
  ],
  tasks: [
    ["c", "___ you like some cake?", "Would|Will|Do"],
    ["c", "I'd like ___ to Japan one day.", "to go|go|going"],
    ["i", "If I had wings, I ___ fly.", "would|'d"],
    ["o", "Я б хотів замовити піцу.", "I would like to order a pizza.||I'd like to order a pizza."],
    ["e", "Would you to help me?", 2, "-", "Would you help me?"],
    ["c", "What ___ you do without your phone?", "would|will|do"]
  ]
},
{
  id: "modal-deduction", lvl: "B1", sec: "Модальні дієслова", t: "Modal verbs of deduction", uk: "Здогадки: must, might, can't",
  ex: [
    "r:**must** — я впевнений, що так · **might / may / could** — можливо · **can't** — я впевнений, що НІ",
    "e:She's been working all day. She must be tired.|Вона працювала весь день. Вона, мабуть, втомилась.",
    "e:He might be at home.|Можливо, він удома.",
    "e:That can't be Tom. He's in London.|Це не може бути Том. Він у Лондоні."
  ],
  tasks: [
    ["c", "Someone is knocking. It ___ be the pizza delivery! We ordered pizza.", "must|can't|mustn't"],
    ["c", "She ___ be 30! She looks 15.", "can't|must|mustn't"],
    ["c", "I'm not sure where Ira is. She ___ be in the library.", "might|must|can't"],
    ["i", "You haven't eaten all day. You ___ be hungry! (впевнений)", "must"],
    ["e", "That mustn't be true! I don't believe it.", 1, "can't", "Упевненість у «ні» → can't."],
    ["o", "Він, мабуть, спить.", "He must be sleeping.||He must be asleep."]
  ]
},
{
  id: "few-little", lvl: "B1", sec: "Іменники та артиклі", t: "Few / A few / Little / A little", uk: "Мало і трохи",
  ex: [
    "r:злічувані: **a few** — кілька (досить) · **few** — мало (недостатньо)",
    "r:незлічувані: **a little** — трохи (досить) · **little** — мало (недостатньо)",
    "e:I have a few friends here.|У мене тут є кілька друзів (і це добре).",
    "e:Few people came.|Прийшло мало людей (погано).",
    "e:There's a little milk left.|Ще трохи молока лишилось."
  ],
  tasks: [
    ["c", "Can I have ___ sugar, please?", "a little|a few|few"],
    ["c", "I've got ___ questions for you.", "a few|a little|little"],
    ["c", "Hurry up! We have very ___ time.", "little|few|a few"],
    ["i", "There are only ___ apples left. Let's buy more. (мало, недостатньо)", "a few|few"],
    ["e", "I need a few help with this.", 3, "little"],
    ["o", "Я знаю кілька слів японською.", "I know a few words in Japanese.||I know a few Japanese words."]
  ]
},
{
  id: "each-every-both", lvl: "B1", sec: "Іменники та артиклі", t: "Each / Every / Both / Either / Neither", uk: "Кожен, обидва, жоден",
  ex: [
    "r:**every** — кожен (усі разом) · **each** — кожен окремо · **both** — обидва · **either** — будь-який з двох · **neither** — жоден з двох",
    "e:Every student has a laptop.|Кожен учень має ноутбук.",
    "e:Both my parents are doctors.|Обоє моїх батьків лікарі.",
    "e:You can take either bus.|Можеш сісти на будь-який із двох автобусів.",
    "e:Neither answer is correct.|Жодна з двох відповідей не правильна.",
    "t:Після every / each / either / neither — однина: Every child **is**…"
  ],
  tasks: [
    ["c", "___ of my brothers play football. (обидва)", "Both|Either|Every"],
    ["c", "I go jogging ___ morning.", "every|both|either"],
    ["c", "Tea or coffee? — ___ is fine. I like both.", "Either|Neither|Both"],
    ["c", "___ of them came. (жоден із двох)", "Neither|Either|Both"],
    ["e", "Every students has a locker.", 1, "student"],
    ["i", "The teacher gave a book to ___ child. (кожному окремо)", "each|every"]
  ]
},
{
  id: "indefinite-pronouns", lvl: "B1", sec: "Займенники", t: "Indefinite pronouns", uk: "Хтось, щось, ніхто…",
  ex: [
    "r:**some-**: somebody, something, somewhere — у ствердженні · **any-**: anybody, anything — у питанні та запереченні · **no-**: nobody, nothing, nowhere · **every-**: everybody, everything",
    "e:Somebody called you.|Тобі хтось дзвонив.",
    "e:Is there anything to eat?|Є щось поїсти?",
    "e:Nobody knows the answer.|Ніхто не знає відповіді.",
    "t:В англійській лише **одне** заперечення: I know nothing = I don't know anything (а не I don't know nothing)."
  ],
  tasks: [
    ["c", "I didn't see ___.", "anybody|nobody|somebody"],
    ["c", "There's ___ in the box. It's empty.", "nothing|anything|something"],
    ["c", "Let's go ___ nice this weekend.", "somewhere|anywhere|nowhere"],
    ["i", "___ loves pizza! (усі)", "Everybody|Everyone"],
    ["e", "I don't want nothing, thanks.", 3, "anything"],
    ["o", "Хтось залишив свою куртку.", "Somebody left their jacket.||Someone left their jacket.||Somebody has left their jacket.||Someone has left their jacket."]
  ]
},
{
  id: "relative-pronouns", lvl: "B1", sec: "Займенники", t: "Relative pronouns (who, which, that)", uk: "Відносні займенники",
  ex: [
    "r:**who** — для людей · **which** — для речей і тварин · **that** — для обох (у розмовній) · **whose** — чий · **where** — де",
    "e:The girl who lives next door is my friend.|Дівчина, яка живе по сусідству, — моя подруга.",
    "e:This is the phone which I bought.|Це телефон, який я купив.",
    "e:That's the boy whose dog bit me.|Це хлопець, чий собака мене вкусив.",
    "e:The town where I was born is small.|Місто, де я народився, маленьке."
  ],
  tasks: [
    ["c", "I have a friend ___ speaks four languages.", "who|which|where"],
    ["c", "The film ___ we watched was boring.", "which|who|whose"],
    ["c", "This is the café ___ we first met.", "where|which|who"],
    ["i", "That's the woman ___ son plays in my team.", "whose"],
    ["e", "The book who you gave me is great.", 2, "which"],
    ["o", "Мені подобаються люди, які багато сміються.", "I like people who laugh a lot.||I like people that laugh a lot."]
  ]
},
{
  id: "relative-clauses", lvl: "B1", sec: "Інші теми", t: "Relative clauses", uk: "Підрядні означальні речення",
  ex: [
    "p:**Defining** (обмежувальні) — без них незрозуміло, про кого мова. Без ком.",
    "e:The boy who sits next to me is funny.|Хлопець, який сидить поруч зі мною, смішний.",
    "p:**Non-defining** (додаткові) — просто додають інформацію. Пишемо **з комами**, і **that** не можна!",
    "e:My mum, who is a nurse, works nights.|Моя мама, яка медсестра, працює ночами.",
    "t:Якщо who / which / that — додаток, його можна пропустити: The film (that) I watched was good."
  ],
  tasks: [
    ["c", "Kyiv, ___ is the capital of Ukraine, is on the Dnipro.", "which|that|who"],
    ["c", "My grandpa, ___ is 80, still rides a bike.", "who|that|which"],
    ["c", "Можна пропустити who/which/that у реченні:", "The game I bought is cool.|The boy lives here is nice.|The dog bit me is big."],
    ["o", "Це пісня, яку я люблю.", "This is the song I love.||This is the song that I love.||This is the song which I love."],
    ["e", "My phone, that is new, is broken.", 2, "which", "Non-defining — that не можна."],
    ["i", "The teacher ___ taught us last year has left. (люди)", "who|that"]
  ]
},
{
  id: "too-enough", lvl: "B1", sec: "Прикметники та прислівники", t: "Too / Enough", uk: "Занадто і достатньо",
  ex: [
    "r:**too** + прикметник = занадто (погано): too hot · прикметник + **enough** = достатньо: old enough · **enough** + іменник: enough money",
    "e:This tea is too hot to drink.|Цей чай занадто гарячий, щоб пити.",
    "e:I'm not tall enough to play basketball.|Я недостатньо високий для баскетболу.",
    "e:We don't have enough chairs.|У нас недостатньо стільців."
  ],
  tasks: [
    ["c", "He is ___ young to drive.", "too|enough|very enough"],
    ["c", "Is the room ___ for all of us?", "big enough|enough big|too enough"],
    ["c", "I don't have ___ for a new phone.", "enough money|money enough|too money"],
    ["i", "The box is ___ heavy. I can't lift it.", "too"],
    ["e", "She isn't enough old to watch this film.", [2,3], "=She isn't old enough to watch this film.", "Прикметник + enough."],
    ["o", "Тут занадто холодно.", "It's too cold here.||It is too cold here."]
  ]
},
{
  id: "so-such", lvl: "B1", sec: "Прикметники та прислівники", t: "So / Such", uk: "Такий, так: so і such",
  ex: [
    "r:**so** + прикметник / прислівник: so beautiful, so fast · **such (a/an)** + (прикметник) + іменник: such a nice day",
    "e:The film was so funny!|Фільм був такий смішний!",
    "e:It was such a funny film!|Це був такий смішний фільм!",
    "e:They are such good friends.|Вони такі хороші друзі.",
    "p:**so … that / such … that** — так…, що: It was so cold that we stayed home."
  ],
  tasks: [
    ["c", "You are ___ kind!", "so|such|such a"],
    ["c", "It was ___ great party!", "such a|so|such"],
    ["c", "They have ___ nice teachers.", "such|so|such a"],
    ["i", "I was ___ tired that I fell asleep on the bus.", "so"],
    ["e", "She is so a good singer.", 2, "such", "such a + іменник."],
    ["o", "Сьогодні такий гарний день!", "It's such a beautiful day today!||It's such a nice day today!||Today is such a beautiful day!||Today is such a nice day!"]
  ]
},
{
  id: "ed-ing-adjectives", lvl: "B1", sec: "Прикметники та прислівники", t: "-ed / -ing adjectives", uk: "Прикметники на -ed та -ing",
  ex: [
    "r:**-ed** — як **я** почуваюся: bored, interested, tired · **-ing** — яке **щось** (викликає відчуття): boring, interesting, tiring",
    "e:I'm bored. This lesson is boring.|Мені нудно. Цей урок нудний.",
    "e:She was surprised. The news was surprising.|Вона була здивована. Новина була несподівана.",
    "t:I'm boring = «я нудна людина» 😅 — будь уважний!"
  ],
  tasks: [
    ["c", "The match was really ___!", "exciting|excited|excite"],
    ["c", "I'm ___ in space and planets.", "interested|interesting|interest"],
    ["c", "After the long trip, we were very ___.", "tired|tiring|tire"],
    ["i", "That horror film was ___. (frighten)", "frightening"],
    ["e", "I'm so boring. Let's do something!", 2, "bored."],
    ["o", "Я був розчарований результатом.", "I was disappointed with the result.||I was disappointed by the result."]
  ]
},
{
  id: "adjective-order", lvl: "B1", sec: "Прикметники та прислівники", t: "Adjective order", uk: "Порядок прикметників",
  ex: [
    "p:Коли кілька прикметників стоять разом, вони йдуть у певному порядку:",
    "r:думка → розмір → вік → форма → колір → походження → матеріал → іменник",
    "e:a beautiful big old house|гарний великий старий будинок",
    "e:a small black leather bag|маленька чорна шкіряна сумка",
    "e:a nice new Italian car|гарна нова італійська машина",
    "t:Запам'ятай скорочено: **O-S-A-S-C-O-M** (Opinion, Size, Age, Shape, Colour, Origin, Material)."
  ],
  tasks: [
    ["c", "Правильно:", "a lovely little cat|a little lovely cat|a cat little lovely"],
    ["c", "Правильно:", "a big red ball|a red big ball|a ball big red"],
    ["c", "Правильно:", "an old wooden table|a wooden old table|an old table wooden"],
    ["o", "Вона купила нову синю сукню.", "She bought a new blue dress."],
    ["o", "У нього смішний маленький собака.", "He has a funny little dog.||He's got a funny little dog."],
    ["c", "Правильно:", "a cool Japanese film|a Japanese cool film|a film cool Japanese"]
  ]
},
{
  id: "for-since-during", lvl: "B1", sec: "Прийменники", t: "For / Since / During", uk: "For, since, during",
  ex: [
    "r:**for** + період (скільки часу): for 2 hours, for a week · **since** + точка початку (з якого часу): since 2020, since Monday · **during** + подія (під час): during the lesson",
    "e:I've lived here for five years.|Я живу тут п'ять років.",
    "e:I've lived here since 2021.|Я живу тут з 2021 року.",
    "e:Don't talk during the film.|Не розмовляй під час фільму."
  ],
  tasks: [
    ["c", "We've known each other ___ first grade.", "since|for|during"],
    ["c", "I slept ___ ten hours!", "for|since|during"],
    ["c", "It rained ___ the night.", "during|for|since"],
    ["i", "She has been ill ___ Tuesday.", "since"],
    ["e", "I haven't seen him since three weeks.", 4, "for"],
    ["o", "Я вчу англійську шість років.", "I have been learning English for six years.||I've been learning English for six years.||I have learned English for six years."]
  ]
},
{
  id: "by-until", lvl: "B1", sec: "Прийменники", t: "By / Until", uk: "By і until",
  ex: [
    "r:**by** — не пізніше ніж, до певного моменту (дедлайн) · **until (till)** — аж до (дія триває до цього моменту)",
    "e:Please finish the project by Friday.|Закінчіть проєкт до п'ятниці (не пізніше).",
    "e:I'll wait until 6 o'clock.|Я чекатиму до шостої (весь час до 6).",
    "e:The shop is open until 9 pm.|Магазин працює до 21:00."
  ],
  tasks: [
    ["c", "You must return the book ___ Monday.", "by|until|since"],
    ["c", "We stayed at the party ___ midnight.", "until|by|for"],
    ["c", "I'll be home ___ 7, I promise.", "by|until|during"],
    ["i", "Let's wait ___ the rain stops.", "until|till"],
    ["e", "I slept by 11 am on Sunday.", 2, "until"],
    ["o", "Ми маємо здати есе до середи.", "We have to hand in the essay by Wednesday.||We must hand in the essay by Wednesday."]
  ]
},
{
  id: "adjective-preposition", lvl: "B1", sec: "Прийменники", t: "Adjective + preposition", uk: "Прикметник + прийменник",
  ex: [
    "p:Ці пари треба запам'ятати — прийменники часто не такі, як в українській.",
    "e:good at · bad at|добре / погано вміти щось",
    "e:interested in · afraid of · proud of|цікавитися, боятися, пишатися",
    "e:angry with (людина) · angry about (щось) · tired of|сердитий на, втомився від",
    "e:different from · similar to · famous for · married to|відрізнятися від, схожий на, відомий чимось, одружений з"
  ],
  tasks: [
    ["c", "I'm really good ___ maths.", "at|in|on"],
    ["c", "My little brother is afraid ___ dogs.", "of|from|at"],
    ["c", "Ukraine is famous ___ its borscht.", "for|of|with"],
    ["i", "Are you interested ___ football?", "in"],
    ["e", "My parents are proud for me.", 4, "of"],
    ["o", "Я втомився від цієї гри.", "I'm tired of this game.||I am tired of this game."]
  ]
},
{
  id: "verb-preposition", lvl: "B1", sec: "Прийменники", t: "Verb + preposition", uk: "Дієслово + прийменник",
  ex: [
    "e:listen to · wait for · look at|слухати, чекати на, дивитися на",
    "e:think about · dream about · talk about|думати про, мріяти про, говорити про",
    "e:depend on · believe in · agree with|залежати від, вірити в, погоджуватися з",
    "e:belong to · pay for · ask for|належати, платити за, просити",
    "t:Після прийменника дієслово — з **-ing**: I'm thinking about **going** abroad."
  ],
  tasks: [
    ["c", "I'm listening ___ music.", "to|-|at"],
    ["c", "It depends ___ the weather.", "on|from|of"],
    ["c", "Who are you waiting ___?", "for|-|on"],
    ["i", "I totally agree ___ you.", "with"],
    ["e", "Look on this photo!", 1, "at"],
    ["o", "Про що ти думаєш?", "What are you thinking about?||What do you think about?"]
  ]
},
{
  id: "zero-conditional", lvl: "B1", sec: "Умовні речення", t: "Zero Conditional", uk: "Умовні речення 0 типу",
  ex: [
    "p:Факти і закони: **завжди**, коли є умова, — є результат.",
    "r:If + Present Simple, Present Simple",
    "e:If you heat ice, it melts.|Якщо нагріти лід, він тане.",
    "e:If I drink coffee at night, I can't sleep.|Якщо я п'ю каву ввечері, то не можу заснути."
  ],
  tasks: [
    ["c", "If you mix red and blue, you ___ purple.", "get|will get|got"],
    ["c", "If it ___, the streets get wet.", "rains|will rain|rained"],
    ["i", "Plants die if they ___ (not / get) water.", "don't get|do not get"],
    ["o", "Якщо я не снідаю, я голодний.", "If I don't have breakfast, I am hungry.||If I don't have breakfast, I'm hungry.||If I don't eat breakfast, I'm hungry.||If I skip breakfast, I'm hungry."],
    ["e", "If you will press this button, the door opens.", 2, "-", "Після if — без will."],
    ["c", "Water ___ if you heat it to 100 °C.", "boils|will boil|boiled"]
  ]
},
{
  id: "first-conditional", lvl: "B1", sec: "Умовні речення", t: "First Conditional", uk: "Умовні речення 1 типу",
  ex: [
    "p:**Реальна** умова в майбутньому.",
    "r:If + Present Simple, **will** + дієслово",
    "e:If it rains tomorrow, we will stay at home.|Якщо завтра буде дощ, ми залишимося вдома.",
    "e:If you study, you'll pass the test.|Якщо вчитимешся, складеш тест.",
    "t:Після **if** — ніколи не will! If it **rains** (а не will rain), хоча українською «якщо піде дощ»."
  ],
  tasks: [
    ["c", "If you ___ now, you will catch the bus.", "leave|will leave|left"],
    ["c", "If I see Max, I ___ him.", "will tell|tell|told"],
    ["i", "If we ___ (not / hurry), we'll be late.", "don't hurry|do not hurry"],
    ["o", "Якщо ти мені допоможеш, я куплю тобі морозиво.", "If you help me, I will buy you an ice cream.||If you help me, I'll buy you an ice cream.||If you help me, I'll buy you ice cream.||If you help me, I will buy you ice cream."],
    ["e", "If it will be sunny, we'll go swimming.", [2,3], "=If it is sunny, we'll go swimming.", "Після if — Present Simple."],
    ["c", "What will you do if you ___ the test?", "fail|will fail|failed"]
  ]
},
{
  id: "second-conditional", lvl: "B1", sec: "Умовні речення", t: "Second Conditional", uk: "Умовні речення 2 типу",
  ex: [
    "p:**Нереальна або уявна** умова зараз чи в майбутньому — «якби».",
    "r:If + Past Simple, **would** + дієслово",
    "e:If I had a million dollars, I would travel the world.|Якби я мав мільйон доларів, я б подорожував світом.",
    "e:If I were you, I'd say sorry.|На твоєму місці я б вибачився.",
    "t:Після if з be часто кажуть **were** для всіх: If I were, if he were."
  ],
  tasks: [
    ["c", "If I ___ a superpower, I would fly.", "had|have|would have"],
    ["c", "If she lived closer, we ___ meet more often.", "would|will|did"],
    ["c", "If I ___ you, I would take the job.", "were|am|be"],
    ["i", "What ___ you do if you won the lottery?", "would"],
    ["e", "If I would know the answer, I would tell you.", [2,3], "=If I knew the answer, I would tell you."],
    ["o", "Якби в мене був собака, я б гуляв з ним щодня.", "If I had a dog, I would walk it every day.||If I had a dog, I'd walk it every day.||If I had a dog, I would walk him every day.||If I had a dog, I'd walk him every day."]
  ]
},
{
  id: "third-conditional", lvl: "B1", sec: "Умовні речення", t: "Third Conditional (intro to B2)", uk: "Умовні речення 3 типу (вступ до B2)",
  ex: [
    "p:Уявна умова **в минулому** — те, що вже не змінити. Часто про жаль.",
    "r:If + had + V3, **would have** + V3",
    "e:If I had studied, I would have passed the exam.|Якби я вчився, то склав би іспит (але не вчився).",
    "e:If we had left earlier, we wouldn't have missed the train.|Якби ми вийшли раніше, не спізнилися б на потяг."
  ],
  tasks: [
    ["c", "If you had told me, I ___ helped you.", "would have|would|will have"],
    ["c", "If she ___ the alarm, she wouldn't have been late.", "had heard|heard|would hear"],
    ["i", "If I had known, I would have ___ (come).", "come"],
    ["e", "If he had ran faster, he would have won.", 3, "run"],
    ["o", "Якби я тебе побачив, я б привітався.", "If I had seen you, I would have said hello.||If I had seen you, I'd have said hello."],
    ["c", "We ___ the match if we had played better.", "would have won|would win|had won"]
  ]
},
{
  id: "unless", lvl: "B1", sec: "Умовні речення", t: "Unless", uk: "Unless = якщо не",
  ex: [
    "r:**unless** = if … not (якщо не)",
    "e:You'll be late unless you hurry. = …if you don't hurry.|Ти запізнишся, якщо не поквапишся.",
    "e:I won't go unless you come with me.|Я не піду, якщо ти не підеш зі мною.",
    "t:Після unless дієслово **стверджувальне**: unless you hurry (а не unless you don't hurry)."
  ],
  tasks: [
    ["c", "You can't go out ___ you finish your homework.", "unless|if|when"],
    ["c", "Unless it ___, we'll have a picnic.", "rains|doesn't rain|will rain"],
    ["c", "= If you don't practise, you won't improve.", "Unless you practise, you won't improve.|Unless you don't practise, you won't improve.|If unless you practise, you won't improve."],
    ["e", "I won't tell her unless you don't want me to.", 6, "-", "unless вже має «не»."],
    ["o", "Не телефонуй, якщо це не терміново.", "Don't call unless it's urgent.||Don't call unless it is urgent."],
    ["i", "We'll miss the bus ___ we run.", "unless"]
  ]
},
{
  id: "when-if", lvl: "B1", sec: "Умовні речення", t: "When / If", uk: "When чи if?",
  ex: [
    "r:**when** — я впевнений, що це станеться · **if** — можливо станеться, а можливо й ні",
    "e:When I get home, I'll call you.|Коли прийду додому, подзвоню (точно прийду).",
    "e:If I see Anna, I'll tell her.|Якщо побачу Анну, скажу їй (може, й не побачу).",
    "t:Після when у майбутньому — теж Present Simple: when I **get** home (а не will get)."
  ],
  tasks: [
    ["c", "___ I finish school, I want to study IT. (точно закінчу)", "When|If|Unless"],
    ["c", "___ it's sunny tomorrow, we'll go to the beach. (невідомо)", "If|When|Until"],
    ["c", "I'll text you when I ___ at the station.", "arrive|will arrive|arrived"],
    ["e", "When I will grow up, I'll be a pilot.", 2, "-", "When I grow up…"],
    ["o", "Коли я буду вдома, я тобі напишу.", "When I am home, I will text you.||When I'm home, I'll text you.||When I get home, I'll text you.||When I get home, I will text you.||When I'm home, I'll write to you."],
    ["i", "Call me ___ you need help. (якщо раптом)", "if"]
  ]
},
{
  id: "question-tags", lvl: "B1", sec: "Інші теми", t: "Question tags", uk: "Розділові питання (…, так?)",
  ex: [
    "p:Маленьке питання в кінці речення: «…, так? / …, правда?»",
    "r:стверджувальне речення → заперечний хвостик: You are 14, **aren't you**? · заперечне → стверджувальний: She isn't here, **is she**?",
    "e:You like pizza, don't you?|Ти любиш піцу, так?",
    "e:He went home, didn't he?|Він пішов додому, правда?",
    "e:They can swim, can't they?|Вони вміють плавати, так?",
    "t:Особливий випадок: I'm right, **aren't I**?"
  ],
  tasks: [
    ["c", "It's cold today, ___?", "isn't it|is it|doesn't it"],
    ["c", "You didn't call me, ___?", "did you|didn't you|do you"],
    ["c", "She plays the piano, ___?", "doesn't she|isn't she|does she"],
    ["i", "We can go now, ___ we?", "can't"],
    ["e", "You have finished, didn't you?", 3, "haven't", "have → haven't you."],
    ["c", "Let's go, ___?", "shall we|will we|don't we"]
  ]
},
{
  id: "indirect-questions", lvl: "B1", sec: "Інші теми", t: "Direct and indirect questions", uk: "Прямі й непрямі питання",
  ex: [
    "p:**Непрямі** питання звучать ввічливіше. Після вступу порядок слів — як у **ствердженні**, без do / does / did.",
    "r:Can you tell me…? · Do you know…? · I wonder… + **where the station is**",
    "e:Where is the station? → Can you tell me where the station is?|Де вокзал? → Скажіть, будь ласка, де вокзал?",
    "e:What time does it start? → Do you know what time it starts?|О котрій починається?",
    "e:Is it open? → Do you know if it is open?|Чи відчинено? (yes/no → if / whether)"
  ],
  tasks: [
    ["c", "Do you know where ___?", "he lives|does he live|lives he"],
    ["c", "Can you tell me what time ___?", "it is|is it|does it"],
    ["c", "I wonder ___ she will come.", "if|that|does"],
    ["o", "Ви не знаєте, де найближча аптека?", "Do you know where the nearest pharmacy is?"],
    ["e", "Could you tell me where is the bus stop?", 5, "=Could you tell me where the bus stop is?", "Порядок як у ствердженні: where the bus stop is."],
    ["o", "Скажіть, будь ласка, скільки це коштує?", "Can you tell me how much it costs?||Could you tell me how much it costs?||Can you tell me how much this costs?||Could you tell me how much this costs?"]
  ]
},
{
  id: "passive", lvl: "B1", sec: "Інші теми", t: "Passive Voice", uk: "Пасивний стан",
  ex: [
    "p:Важливо **що сталося**, а не **хто зробив**.",
    "r:be (am/is/are/was/were) + V3",
    "e:English is spoken all over the world.|Англійською розмовляють у всьому світі.",
    "e:My bike was stolen yesterday.|Мій велосипед учора вкрали.",
    "e:The Mona Lisa was painted by Leonardo da Vinci.|«Мону Лізу» намалював Леонардо да Вінчі.",
    "t:Хто зробив — через **by**."
  ],
  tasks: [
    ["c", "This bridge ___ in 1950.", "was built|built|is build"],
    ["c", "Smartphones ___ in many countries.", "are made|are make|make"],
    ["i", "The window ___ (break) yesterday. — 2 слова", "was broken"],
    ["o", "Цей роман був написаний у 1900 році.", "This novel was written in 1900."],
    ["e", "The homework was check by the teacher.", 3, "checked"],
    ["c", "Our school ___ every evening.", "is cleaned|cleans|is clean"]
  ]
},
{
  id: "reported-speech", lvl: "B1", sec: "Інші теми", t: "Reported Speech", uk: "Непряма мова",
  ex: [
    "p:Переказуємо чужі слова. Час зсувається **на крок назад**:",
    "r:am/is → was · Present Simple → Past Simple · will → would · can → could · Past Simple → Past Perfect",
    "e:\"I am tired.\" → She said (that) she was tired.|«Я втомилась» → Вона сказала, що втомилась.",
    "e:\"I will call you.\" → He said he would call me.|Він сказав, що подзвонить мені.",
    "e:\"Do you like it?\" → She asked if I liked it.|Вона запитала, чи мені подобається.",
    "t:**say** something · **tell** somebody something: He told **me** that…"
  ],
  tasks: [
    ["c", "\"I live in Odesa.\" → He said he ___ in Odesa.", "lived|lives|is living"],
    ["c", "\"I can swim.\" → She said she ___ swim.", "could|can|would"],
    ["c", "He ___ me that he was busy.", "told|said|talked"],
    ["i", "\"I will help.\" → He said he ___ help.", "would"],
    ["e", "She said me that she was ill.", 1, "told"],
    ["o", "Вчитель сказав, що тест буде легким.", "The teacher said that the test would be easy.||The teacher said the test would be easy."]
  ]
},
{
  id: "used-to", lvl: "B1", sec: "Інші теми", t: "Used to", uk: "Used to — бувало раніше",
  ex: [
    "p:Звичка або стан **у минулому, якого вже немає**.",
    "r:used to + дієслово · didn't **use** to · Did you **use** to…?",
    "e:I used to play with dolls.|Раніше я гралася ляльками.",
    "e:He didn't use to like vegetables.|Раніше він не любив овочі.",
    "e:Did you use to live here?|Ти раніше жив тут?"
  ],
  tasks: [
    ["c", "When I was little, I ___ afraid of the dark.", "used to be|use to be|used to being"],
    ["c", "We didn't ___ have a car.", "use to|used to|using to"],
    ["i", "My dad ___ to have long hair.", "used"],
    ["o", "Раніше я їздив до школи на велосипеді.", "I used to ride my bike to school.||I used to go to school by bike.||I used to cycle to school."],
    ["e", "Did you used to play football?", 2, "use"],
    ["c", "There ___ a cinema here, but now it's a shop.", "used to be|use to be|used to"]
  ]
},
{
  id: "be-used-to", lvl: "B1", sec: "Інші теми", t: "Be used to / Get used to", uk: "Звиклий / звикати",
  ex: [
    "r:**be used to** + -ing / іменник = звиклий · **get used to** + -ing / іменник = звикати",
    "e:I'm used to getting up early.|Я звик рано вставати.",
    "e:She is getting used to her new school.|Вона звикає до нової школи.",
    "t:Не плутай з **used to + дієслово** (раніше бувало): I used to get up early ≠ I'm used to getting up early."
  ],
  tasks: [
    ["c", "I'm not used to ___ so much homework.", "having|have|had"],
    ["c", "You'll soon ___ used to the weather here.", "get|be|getting"],
    ["c", "He ___ used to living alone now. (вже звик)", "is|gets|use"],
    ["e", "I can't get used to wake up at 6.", 5, "waking"],
    ["o", "Я звик до шуму.", "I am used to the noise.||I'm used to the noise."],
    ["i", "It took me a month to get used ___ my new phone.", "to"]
  ]
},
{
  id: "conjunctions", lvl: "B1", sec: "Інші теми", t: "Conjunctions", uk: "Сполучники",
  ex: [
    "r:and — і · but — але · or — або · so — тому · because — тому що · although / though — хоча · while — поки, тоді як · as soon as — як тільки",
    "e:I was tired, so I went to bed.|Я втомився, тому пішов спати.",
    "e:I went to bed because I was tired.|Я пішов спати, бо втомився.",
    "e:Although it was cold, we went swimming.|Хоча було холодно, ми пішли плавати."
  ],
  tasks: [
    ["c", "I like tea, ___ I don't like coffee.", "but|so|or"],
    ["c", "It was raining, ___ we stayed inside.", "so|because|although"],
    ["c", "___ he's only 13, he's very tall.", "Although|Because|So"],
    ["i", "I'm happy ___ it's Friday!", "because"],
    ["e", "Because it was late, but we went home.", 4, "-", "because і but разом не вживаємо."],
    ["o", "Я подзвоню тобі, як тільки приїду.", "I will call you as soon as I arrive.||I'll call you as soon as I arrive.||I'll call you as soon as I get there."]
  ]
},
{
  id: "linking-words", lvl: "B1", sec: "Інші теми", t: "Linking words", uk: "Слова-зв'язки для тексту",
  ex: [
    "p:Допомагають логічно поєднувати думки — особливо в есе та листах.",
    "r:**порядок**: first(ly), then, after that, finally · **додати**: also, moreover, in addition · **протиставити**: however, on the other hand · **результат**: therefore, as a result · **приклад**: for example, such as",
    "e:Firstly, we went to the museum. After that, we had lunch.|Спочатку ми пішли в музей. Після цього пообідали.",
    "e:The phone is expensive. However, it's very good.|Телефон дорогий. Однак він дуже хороший.",
    "t:However, therefore, moreover — зазвичай на початку речення і **з комою**."
  ],
  tasks: [
    ["c", "I wanted to go out. ___, it was raining.", "However|Therefore|For example"],
    ["c", "She practised every day. ___, she won the competition.", "As a result|However|Such as"],
    ["c", "I like many sports, ___ tennis and swimming.", "such as|however|finally"],
    ["i", "First, mix the flour and eggs. ___, add the milk. (потім)", "Then|After that|Next"],
    ["e", "The film was long. Therefore, it was really interesting.", 4, "However,", "Протиставлення → However."],
    ["c", "___, I'd like to thank everyone. (на завершення)", "Finally|Firstly|Moreover"]
  ]
},
{
  id: "both-neither", lvl: "B1", sec: "Інші теми", t: "Both … and / Neither … nor / Either … or", uk: "І… і…, ні… ні…, або… або…",
  ex: [
    "r:**both A and B** — і A, і B · **neither A nor B** — ні A, ні B · **either A or B** — або A, або B",
    "e:Both my mum and my dad work.|І мама, і тато працюють.",
    "e:Neither Max nor Ira came.|Ні Макс, ні Іра не прийшли.",
    "e:You can have either juice or water.|Можеш взяти або сік, або воду.",
    "t:neither … nor вже заперечне — без not: Neither he nor I **know**."
  ],
  tasks: [
    ["c", "___ Oleh and Taras play the guitar.", "Both|Neither|Either"],
    ["c", "We can go either today ___ tomorrow.", "or|nor|and"],
    ["c", "Neither my sister ___ I like horror films.", "nor|or|and"],
    ["e", "Neither Tom nor Kate didn't come.", 4, "=Neither Tom nor Kate came.", "neither … nor + стверджувальне дієслово."],
    ["o", "Вона говорить і англійською, і німецькою.", "She speaks both English and German."],
    ["i", "I want ___ pizza or pasta. (або … або)", "either"]
  ]
},
{
  id: "so-do-i", lvl: "B1", sec: "Інші теми", t: "So do I / Neither do I", uk: "Я теж / я теж ні",
  ex: [
    "r:погодитись зі ствердженням: **So + допоміжне + I** · погодитись із запереченням: **Neither + допоміжне + I**",
    "e:I love music. — So do I.|Я люблю музику. — Я теж.",
    "e:I can't swim. — Neither can I.|Я не вмію плавати. — Я теж ні.",
    "e:I was tired. — So was I.|Я втомився. — Я теж.",
    "e:I've never been to Spain. — Neither have I.|Я ніколи не був в Іспанії. — Я теж.",
    "t:Допоміжне дієслово бери з речення співрозмовника: am → am, can → can, like → do, liked → did."
  ],
  tasks: [
    ["c", "I'm hungry. — So ___ I.", "am|do|have"],
    ["c", "I don't like rain. — ___ do I.", "Neither|So|Either"],
    ["c", "I went to the concert. — So ___ I.", "did|went|was"],
    ["c", "I haven't finished. — Neither ___ I.", "have|did|am"],
    ["i", "I can speak Polish. — So ___ I.", "can"],
    ["e", "I love pizza. — So I do.", [5,6], "=I love pizza. — So do I.", "So + do + I."]
  ]
}
);
