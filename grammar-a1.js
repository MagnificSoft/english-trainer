// Grammar topics, level A1.
// Topic format: { id, lvl, sec, t, uk, ex: [lines], tasks: [tasks] }
// Explanation lines: "p:" paragraph, "r:" rule/formula box, "e:" example "English|Ukrainian", "t:" tip. **bold** is supported.
// Task formats:
//   ["c", question, "correct|wrong|wrong", note]        multiple choice (first option is correct, shuffled at runtime)
//   ["i", question, "answer|alternative", note]         type the answer
//   ["o", ukrainian prompt, "English sentence.", note]  build the sentence (alternatives separated by "||")
//   ["e", sentence, wrongWordIndex, "fix", note]        find the mistake (0-based word index; fix "-" = remove the word)

var GRAMMAR = window.GRAMMAR || [];
window.GRAMMAR = GRAMMAR;

GRAMMAR.push(
{
  id: "to-be", lvl: "A1", sec: "Дієслова", t: "Verb to be (am / is / are)", uk: "Дієслово «бути»",
  ex: [
    "p:В українській ми часто пропускаємо «є»: «Я учень». В англійській дієслово **to be** обов'язкове!",
    "r:I **am** · he / she / it **is** · we / you / they **are**",
    "e:I am a student.|Я учень.",
    "e:She is 14.|Їй 14 років.",
    "e:They are at home.|Вони вдома.",
    "p:**Заперечення:** додаємо **not** → I am not, he is not (isn't), they are not (aren't).",
    "p:**Питання:** ставимо am / is / are на початок → **Are** you ready? **Is** he your brother?",
    "t:Скорочення: I'm, you're, he's, she's, it's, we're, they're."
  ],
  tasks: [
    ["c", "My brother ___ 15 years old.", "is|am|are", "My brother = he → is."],
    ["c", "___ you hungry?", "Are|Is|Am", "З you завжди are."],
    ["i", "I ___ from Ukraine.", "am|'m", "I → am."],
    ["i", "They ___ not at school today. (to be)", "are", "They → are."],
    ["o", "Ми в одному класі.", "We are in the same class."],
    ["e", "My friends is very funny.", 2, "are", "My friends = they → are."],
    ["c", "It ___ cold today.", "is|are|am"],
    ["e", "I is not tired.", 1, "am", "З I тільки am."]
  ]
},
{
  id: "pronouns", lvl: "A1", sec: "Займенники", t: "Personal pronouns", uk: "Особові займенники",
  ex: [
    "p:Займенники замінюють іменник, щоб не повторювати його.",
    "r:I — я · you — ти / ви · he — він · she — вона · it — воно (речі, тварини) · we — ми · they — вони",
    "e:Tom is my friend. He is cool.|Том мій друг. Він крутий.",
    "e:I have a cat. It is black.|У мене є кіт. Він чорний.",
    "t:**I** завжди пишеться з великої літери. Для речей і тварин використовуй **it**, навіть якщо українською «він» чи «вона»."
  ],
  tasks: [
    ["c", "Anna is my sister. ___ is 12.", "She|He|It"],
    ["c", "This is my phone. ___ is new.", "It|He|She", "Річ → it."],
    ["c", "Max and I are friends. ___ play football together.", "We|They|You"],
    ["i", "My parents are teachers. ___ work at a school.", "They"],
    ["o", "Він мій однокласник.", "He is my classmate."],
    ["e", "My dog is big. He is brown and it likes balls.", 4, "It", "Тварина → it (обидва рази однаково)."]
  ]
},
{
  id: "possessive-adj", lvl: "A1", sec: "Займенники", t: "Possessive adjectives", uk: "Присвійні займенники (my, your…)",
  ex: [
    "p:Вони показують, **чиє** щось. Ставляться перед іменником.",
    "r:I → **my** · you → **your** · he → **his** · she → **her** · it → **its** · we → **our** · they → **their**",
    "e:This is my bag.|Це моя сумка.",
    "e:Her name is Olha.|Її звати Ольга.",
    "e:The cat is eating its food.|Кіт їсть свою їжу.",
    "t:Не плутай **its** (його, для речей/тварин) та **it's** (= it is). І **their** (їхній) з **there** (там)."
  ],
  tasks: [
    ["c", "Oleh has a new bike. ___ bike is red.", "His|Her|Its"],
    ["c", "We love ___ school.", "our|we|us"],
    ["c", "The dog wags ___ tail.", "its|it's|his"],
    ["i", "Kate and Tom live here. This is ___ house.", "their"],
    ["o", "Як тебе звати?", "What is your name?||What's your name?"],
    ["e", "This is my aunt. His name is Iryna.", 4, "Her", "aunt = she → her."]
  ]
},
{
  id: "a-an", lvl: "A1", sec: "Іменники та артиклі", t: "A / An", uk: "Артиклі a / an",
  ex: [
    "p:**a / an** = «один, якийсь». Ставимо перед іменником в однині, коли говоримо про нього вперше.",
    "r:**a** + приголосний **звук**: a cat, a book, a university · **an** + голосний **звук**: an apple, an egg, an hour",
    "e:I have a brother.|У мене є брат.",
    "e:She eats an orange.|Вона їсть апельсин.",
    "t:Важливий **звук**, а не літера: an **h**our (h не читається), a **u**niform (читається «ю»)."
  ],
  tasks: [
    ["c", "I want ___ ice cream.", "an|a", "ice починається з голосного звуку."],
    ["c", "He is ___ good student.", "a|an", "Дивимось на наступне слово: good."],
    ["c", "We waited for ___ hour.", "an|a", "h в hour не читається."],
    ["i", "My mum is ___ engineer.", "an"],
    ["o", "Це цікава книжка.", "This is an interesting book."],
    ["e", "I have a umbrella.", 2, "an", "umbrella починається з голосного звуку."]
  ]
},
{
  id: "plurals", lvl: "A1", sec: "Іменники та артиклі", t: "Singular and plural nouns", uk: "Однина і множина",
  ex: [
    "r:Зазвичай + **s**: book → books · після s, sh, ch, x + **es**: box → boxes · приголосний + y → **ies**: city → cities",
    "p:**Неправильна множина** — треба запам'ятати:",
    "e:man → men, woman → women|чоловік, жінка",
    "e:child → children, person → people|дитина, людина",
    "e:foot → feet, tooth → teeth, mouse → mice|стопа, зуб, миша",
    "t:Після **a / an** — лише однина: a book, але two books."
  ],
  tasks: [
    ["c", "There are three ___ in the class.", "children|childs|child"],
    ["c", "I need two new ___.", "boxes|boxs|box"],
    ["i", "One baby, two ___.", "babies"],
    ["i", "One tooth, many ___.", "teeth"],
    ["o", "Ці люди мої сусіди.", "These people are my neighbours.||These people are my neighbors."],
    ["e", "We visited many citys last summer.", 3, "cities", "Приголосний + y → ies."]
  ]
},
{
  id: "this-that", lvl: "A1", sec: "Займенники", t: "This / That / These / Those", uk: "Вказівні займенники",
  ex: [
    "r:**this** — це (близько, однина) · **these** — ці (близько, множина) · **that** — те (далеко, однина) · **those** — ті (далеко, множина)",
    "e:This is my room.|Це моя кімната.",
    "e:These shoes are new.|Ці кросівки нові.",
    "e:Look at that bird!|Подивись на ту пташку!",
    "e:Those boys are from 8-B.|Ті хлопці з 8-Б."
  ],
  tasks: [
    ["c", "___ apples here are sweet.", "These|This|That"],
    ["c", "Who is ___ girl over there?", "that|these|this"],
    ["i", "Look at ___ stars in the sky! (далеко, множина)", "those"],
    ["o", "Цей телефон дуже дорогий.", "This phone is very expensive."],
    ["e", "This books are mine.", 0, "These", "books — множина."],
    ["c", "___ is my best friend, Ira. (стоїть поруч)", "This|Those|These"]
  ]
},
{
  id: "there-is", lvl: "A1", sec: "Інші теми", t: "There is / There are", uk: "Є, знаходиться (there is / are)",
  ex: [
    "p:Використовуємо, щоб сказати, що **щось є десь**.",
    "r:**There is** + однина · **There are** + множина",
    "e:There is a park near my house.|Біля мого будинку є парк.",
    "e:There are 30 students in our class.|У нашому класі 30 учнів.",
    "p:**Заперечення:** There isn't / There aren't any… **Питання:** Is there…? Are there…?",
    "e:Are there any shops here?|Тут є магазини?"
  ],
  tasks: [
    ["c", "___ a cat on the sofa.", "There is|There are|It is"],
    ["c", "___ any milk in the fridge?", "Is there|Are there|There is"],
    ["i", "There ___ many trees in the park.", "are"],
    ["o", "На столі дві чашки.", "There are two cups on the table."],
    ["e", "There is five apples in the bag.", 1, "are", "five apples — множина."],
    ["c", "There ___ any students in the classroom now.", "aren't|isn't|not"]
  ]
},
{
  id: "have-has", lvl: "A1", sec: "Дієслова", t: "Have / Has (have got)", uk: "Мати: have / has",
  ex: [
    "p:**have** = мати, «у мене є».",
    "r:I / you / we / they **have** · he / she / it **has**",
    "e:I have a sister.|У мене є сестра.",
    "e:He has blue eyes.|У нього блакитні очі.",
    "p:У британській розмовній часто кажуть **have got / has got**: I've got a dog.",
    "p:**Заперечення і питання** — через do / does: I **don't have**… **Does** she **have**…? (після does — знову have!)"
  ],
  tasks: [
    ["c", "My friend ___ a new laptop.", "has|have|haves"],
    ["c", "We ___ English on Monday.", "have|has|are"],
    ["c", "Does your sister ___ a phone?", "have|has|having", "Після does — have."],
    ["i", "She ___ long hair.", "has"],
    ["o", "У мене немає домашнього улюбленця.", "I don't have a pet.||I do not have a pet.||I haven't got a pet."],
    ["e", "My brother have a cool skateboard.", 2, "has", "brother = he → has."]
  ]
},
{
  id: "present-simple", lvl: "A1", sec: "Часи", t: "Present Simple", uk: "Теперішній простий час",
  ex: [
    "p:Говоримо про **звички, розклад, факти** — те, що буває завжди або регулярно.",
    "r:I / you / we / they + **play** · he / she / it + **plays** (+s!)",
    "e:I go to school every day.|Я ходжу до школи щодня.",
    "e:My dad works in a bank.|Мій тато працює в банку.",
    "e:Water boils at 100 °C.|Вода кипить при 100 °C.",
    "p:**Як додати -s:** watch → watch**es**, go → go**es**, study → stud**ies**, have → **has**.",
    "t:Слова-підказки: every day, usually, always, often, on Mondays."
  ],
  tasks: [
    ["c", "She ___ TikTok every evening.", "watches|watch|watchs"],
    ["c", "My parents ___ coffee in the morning.", "drink|drinks|drinking"],
    ["i", "Tom ___ (study) in the 8th grade.", "studies"],
    ["i", "The lesson ___ (start) at 8:30.", "starts"],
    ["o", "Мій брат грає на гітарі.", "My brother plays the guitar."],
    ["e", "He go to the gym on Fridays.", 1, "goes", "he → goes."],
    ["c", "We ___ near the school.", "live|lives|living"]
  ]
},
{
  id: "present-simple-neg-q", lvl: "A1", sec: "Часи", t: "Present Simple: negatives & questions (do / does)", uk: "Заперечення і питання з do / does",
  ex: [
    "r:I / you / we / they **don't** play · he / she / it **doesn't** play",
    "r:**Do** you play? · **Does** she play?",
    "p:Увага! Після **doesn't / does** дієслово **без -s**: She doesn't like**✗s** — правильно: She doesn't **like**.",
    "e:I don't like broccoli.|Я не люблю броколі.",
    "e:Does your brother play games?|Твій брат грає в ігри?",
    "e:Where do you live?|Де ти живеш?",
    "p:Короткі відповіді: Yes, I do. / No, she doesn't."
  ],
  tasks: [
    ["c", "___ your mum work on Saturdays?", "Does|Do|Is"],
    ["c", "He doesn't ___ spicy food.", "like|likes|liking", "Після doesn't — без -s."],
    ["c", "We ___ have lessons on Sunday.", "don't|doesn't|aren't"],
    ["i", "___ they speak English? (питання)", "Do"],
    ["o", "Вона не їсть м'яса.", "She doesn't eat meat.||She does not eat meat."],
    ["e", "Does he plays basketball?", 2, "play", "Після does — без -s."],
    ["i", "My cat ___ like water. (заперечення)", "doesn't|does not"]
  ]
},
{
  id: "frequency", lvl: "A1", sec: "Прикметники та прислівники", t: "Adverbs of frequency", uk: "Як часто: always, never…",
  ex: [
    "r:always (завжди) 100% → usually → often → sometimes → rarely → never (ніколи) 0%",
    "p:Місце: **перед** звичайним дієсловом, але **після** am / is / are.",
    "e:I always do my homework.|Я завжди роблю домашку.",
    "e:She is never late.|Вона ніколи не спізнюється.",
    "t:**never** вже означає «ні», тому не додавай don't: I never eat fish (а не I don't never…)."
  ],
  tasks: [
    ["c", "Правильний порядок:", "I often play chess.|I play often chess.|Often I chess play."],
    ["c", "He is ___ tired after school.", "usually|use|usual"],
    ["o", "Ми іноді ходимо в кіно.", "We sometimes go to the cinema."],
    ["o", "Мій брат завжди голодний.", "My brother is always hungry."],
    ["e", "I don't never drink coffee.", 1, "-", "never уже заперечення, don't зайве."],
    ["i", "0% — I ___ eat fast food.", "never"]
  ]
},
{
  id: "can", lvl: "A1", sec: "Модальні дієслова", t: "Can / Can't", uk: "Вміти, могти: can",
  ex: [
    "p:**can** = вміти / могти. Однакове для всіх осіб, після нього — дієслово **без to**.",
    "r:I / he / they **can** swim · **can't** (cannot) swim · **Can** you swim?",
    "e:I can speak three languages.|Я вмію говорити трьома мовами.",
    "e:She can't come today.|Вона не може прийти сьогодні.",
    "e:Can I open the window?|Можна відчинити вікно?",
    "t:Ніколи не кажи he cans або can to swim."
  ],
  tasks: [
    ["c", "My little sister ___ read yet.", "can't|don't can|not can"],
    ["c", "___ you help me, please?", "Can|Do|Are"],
    ["c", "He can ___ really fast.", "run|runs|to run"],
    ["o", "Я вмію кататися на скейті.", "I can ride a skateboard."],
    ["e", "She cans play the piano.", 1, "can", "can однакове для всіх."],
    ["e", "We can to go home now.", 2, "-", "Після can — без to."]
  ]
},
{
  id: "imperatives", lvl: "A1", sec: "Інші теми", t: "Imperatives", uk: "Наказовий спосіб",
  ex: [
    "p:Щоб попросити, порадити або наказати, просто почни з дієслова.",
    "r:Open the door. · **Don't** run! · **Let's** go!",
    "e:Sit down, please.|Сідай, будь ласка.",
    "e:Don't forget your keys.|Не забудь ключі.",
    "e:Let's play a game!|Давай пограємо!"
  ],
  tasks: [
    ["c", "___ talk during the test!", "Don't|Not|No"],
    ["c", "___ go to the park after school!", "Let's|Let|Lets we"],
    ["o", "Відкрийте ваші підручники.", "Open your books.||Open your textbooks."],
    ["e", "Not touch the screen!", 0, "Don't"],
    ["i", "___ careful! The floor is wet. (be)", "Be"],
    ["c", "Please ___ quiet in the library.", "be|are|is"]
  ]
},
{
  id: "question-words", lvl: "A1", sec: "Інші теми", t: "Question words", uk: "Питальні слова",
  ex: [
    "r:what — що · who — хто · where — де / куди · when — коли · why — чому · how — як · which — котрий · whose — чий",
    "r:how much — скільки (незлічувані) · how many — скільки (злічувані) · how old — скільки років",
    "e:Where do you live?|Де ти живеш?",
    "e:How old is your brother?|Скільки років твоєму братові?",
    "e:Why are you sad?|Чому ти сумний?"
  ],
  tasks: [
    ["c", "___ is your birthday? — In May.", "When|Where|Who"],
    ["c", "___ brothers do you have?", "How many|How much|How old"],
    ["c", "___ is your favourite teacher? — Mrs Koval.", "Who|What|Which"],
    ["i", "___ are you late? — Because I missed the bus.", "Why"],
    ["o", "Що ти робиш у вихідні?", "What do you do at the weekend?||What do you do on weekends?||What do you do at weekends?"],
    ["e", "How many money do you have?", 1, "much", "money незлічуване → much."]
  ]
},
{
  id: "object-pronouns", lvl: "A1", sec: "Займенники", t: "Object pronouns", uk: "Займенники в об'єктному відмінку",
  ex: [
    "p:Після дієслова або прийменника використовуємо **об'єктні** займенники.",
    "r:I → **me** · you → **you** · he → **him** · she → **her** · it → **it** · we → **us** · they → **them**",
    "e:Call me later.|Подзвони мені пізніше.",
    "e:I like her.|Вона мені подобається.",
    "e:Come with us!|Ходи з нами!"
  ],
  tasks: [
    ["c", "Can you help ___? (я)", "me|I|my"],
    ["c", "I know Oleh. I see ___ every day.", "him|he|his"],
    ["c", "These are my cousins. I love ___.", "them|they|their"],
    ["i", "Where is my phone? I can't find ___.", "it"],
    ["o", "Вона пише нам кожного дня.", "She writes to us every day.||She texts us every day."],
    ["e", "Please give the ball to I.", 5, "me", "Після to → me."]
  ]
},
{
  id: "possessive-s", lvl: "A1", sec: "Іменники та артиклі", t: "Possessive 's", uk: "Присвійний відмінок ('s)",
  ex: [
    "p:Щоб сказати «чий», додаємо **'s** до того, кому належить.",
    "r:Anna**'s** phone — телефон Анни · my parents**'** car — машина моїх батьків (множина на -s → лише ')",
    "e:This is Tom's room.|Це кімната Тома.",
    "e:The children's toys are everywhere.|Дитячі іграшки всюди.",
    "t:Порядок слів: **хто** + 's + **що**. Українською навпаки!"
  ],
  tasks: [
    ["c", "Це велосипед мого брата.", "This is my brother's bike.|This is my bike's brother.|This is bike my brother's."],
    ["c", "The ___ room is on the second floor. (вчителі, багато)", "teachers'|teacher's|teachers"],
    ["i", "That is ___ jacket. (Max)", "Max's"],
    ["o", "Мамин день народження в червні.", "My mum's birthday is in June.||My mom's birthday is in June."],
    ["e", "Where is Kate bag?", 2, "Kate's"],
    ["c", "The ___ playground is new.", "children's|childrens'|childs'"]
  ]
},
{
  id: "prep-place", lvl: "A1", sec: "Прийменники", t: "Prepositions of place", uk: "Прийменники місця",
  ex: [
    "r:in — в, всередині · on — на · under — під · next to — поруч з · between — між · behind — позаду · in front of — перед · opposite — навпроти",
    "e:The phone is on the table.|Телефон на столі.",
    "e:My bag is under the chair.|Мій рюкзак під стільцем.",
    "e:The bank is between the café and the school.|Банк між кафе і школою.",
    "t:**at** — для точки / місця події: at school, at home, at the bus stop."
  ],
  tasks: [
    ["c", "The cat is sleeping ___ the bed. (під)", "under|on|in"],
    ["c", "I'm waiting ___ the bus stop.", "at|in|on"],
    ["c", "Sit ___ me! (поруч)", "next to|between|behind"],
    ["i", "The keys are ___ my pocket.", "in"],
    ["o", "Аптека навпроти школи.", "The pharmacy is opposite the school."],
    ["e", "There is a picture in the wall.", 4, "on", "Картина НА стіні → on."]
  ]
},
{
  id: "prep-time", lvl: "A1", sec: "Прийменники", t: "At / In / On (time)", uk: "Прийменники часу at / in / on",
  ex: [
    "r:**at** + годинник: at 7 o'clock, at night, at the weekend",
    "r:**on** + дні й дати: on Monday, on 5 May, on my birthday",
    "r:**in** + місяці, роки, пори: in July, in 2025, in winter, in the morning",
    "e:The film starts at 8 pm.|Фільм починається о 20:00.",
    "e:We have PE on Tuesday.|У нас фізра у вівторок.",
    "e:I was born in 2012.|Я народився у 2012 році."
  ],
  tasks: [
    ["c", "My birthday is ___ October.", "in|on|at"],
    ["c", "See you ___ Friday!", "on|in|at"],
    ["c", "I go to bed ___ 10 o'clock.", "at|on|in"],
    ["i", "It's cold ___ winter.", "in"],
    ["o", "Ми зустрічаємось у суботу вранці.", "We meet on Saturday morning."],
    ["e", "I usually read in night.", 3, "at", "at night."]
  ]
},
{
  id: "present-continuous", lvl: "A1", sec: "Часи", t: "Present Continuous", uk: "Теперішній тривалий час",
  ex: [
    "p:Дія відбувається **прямо зараз** або в цей період.",
    "r:am / is / are + дієслово**-ing**",
    "e:I am doing my homework now.|Я зараз роблю домашку.",
    "e:Look! It's raining.|Дивись! Йде дощ.",
    "e:They aren't watching TV.|Вони не дивляться телевізор.",
    "p:**Правопис:** make → mak**ing**, swim → swi**mming**, lie → l**ying**.",
    "t:Слова-підказки: now, right now, at the moment, Look!, Listen!"
  ],
  tasks: [
    ["c", "Shh! The baby ___.", "is sleeping|sleeps|sleeping"],
    ["c", "What ___ you doing right now?", "are|do|is"],
    ["i", "We ___ (swim) in the lake at the moment.", "are swimming|'re swimming"],
    ["i", "She ___ (not / listen) to me now.", "isn't listening|is not listening|'s not listening"],
    ["o", "Я зараз пишу повідомлення.", "I am writing a message now.||I'm writing a message now."],
    ["e", "Look! The boys is playing football.", 3, "are"],
    ["e", "He is runing very fast.", 2, "running"]
  ]
},
{
  id: "was-were", lvl: "A1", sec: "Часи", t: "Past Simple: was / were", uk: "Минулий час дієслова «бути»",
  ex: [
    "r:I / he / she / it **was** · we / you / they **were**",
    "e:I was at home yesterday.|Я був удома вчора.",
    "e:They were happy.|Вони були щасливі.",
    "p:**Заперечення:** wasn't / weren't. **Питання:** Was she…? Were you…?",
    "e:Were you at the party?|Ти був на вечірці?",
    "t:Слова-підказки: yesterday, last week, ago, in 2020."
  ],
  tasks: [
    ["c", "We ___ in Lviv last summer.", "were|was|are"],
    ["c", "___ the test difficult?", "Was|Were|Did"],
    ["i", "I ___ ill yesterday, so I stayed at home.", "was"],
    ["i", "My friends ___ at school on Monday. (заперечення)", "weren't|were not"],
    ["o", "Де ти був учора?", "Where were you yesterday?"],
    ["e", "The weather were great last weekend.", 2, "was"]
  ]
},
{
  id: "past-simple-regular", lvl: "A1", sec: "Часи", t: "Past Simple: regular verbs", uk: "Минулий час: правильні дієслова",
  ex: [
    "p:Дія **завершилась у минулому** (вчора, минулого тижня, у 2020).",
    "r:Правильні дієслова + **-ed**: play → play**ed**, watch → watch**ed**",
    "p:**Правопис:** live → liv**ed**, study → stud**ied**, stop → sto**pped**.",
    "e:I watched a film yesterday.|Я дивився фільм учора.",
    "e:She played tennis last week.|Вона грала в теніс минулого тижня.",
    "t:Форма однакова для всіх осіб: I / he / they worked."
  ],
  tasks: [
    ["c", "We ___ the museum last Saturday.", "visited|visit|visiting"],
    ["i", "She ___ (study) for the test all evening.", "studied"],
    ["i", "The bus ___ (stop) near the school.", "stopped"],
    ["o", "Ми чекали на тебе годину.", "We waited for you for an hour."],
    ["e", "Yesterday I clean my room.", 2, "cleaned"],
    ["c", "They ___ in Kyiv two years ago.", "lived|live|lives"]
  ]
},
{
  id: "adjectives", lvl: "A1", sec: "Прикметники та прислівники", t: "Adjectives", uk: "Прикметники",
  ex: [
    "p:Прикметник стоїть **перед іменником** або **після be**.",
    "e:a big house|великий будинок",
    "e:The house is big.|Будинок великий.",
    "p:Прикметники **не змінюються** за родом і числом: a fast car — fast cars (а не fasts!).",
    "t:Щоб підсилити: very, really, quite → really good, very tired."
  ],
  tasks: [
    ["c", "I have two ___ dogs.", "small|smalls|smalles"],
    ["c", "Правильний порядок:", "She has a new phone.|She has a phone new.|She has new a phone."],
    ["o", "Це дуже смачна піца.", "This is a very tasty pizza.||This pizza is very tasty."],
    ["e", "They are friendlys people.", 2, "friendly", "Прикметник без -s."],
    ["i", "Протилежне до 'old' (про речі): ___", "new"],
    ["c", "The film was ___ .", "boring|bore|bores"]
  ]
}
);
