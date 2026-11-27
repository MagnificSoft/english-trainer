// Extra exercises added to existing grammar topics (keyed by topic id).
// Task formats: see grammar-a1.js.

var GRAMMAR_EXTRA = {
  // ---------- A1 ----------
  "to-be": [
    ["c", "Where ___ my keys?", "are|is|am"],
    ["i", "She ___ not at home now. (to be)", "is"],
    ["o", "Ти готовий?", "Are you ready?"],
    ["e", "We is good friends.", 1, "are"]
  ],
  "pronouns": [
    ["c", "Look at the birds! ___ are so beautiful.", "They|It|We"],
    ["i", "Oleh and I are cousins. ___ are 13. (ми)", "We"],
    ["o", "Вона моя вчителька.", "She is my teacher.||She's my teacher."],
    ["e", "My mum is a doctor. He works at a hospital.", 5, "She"]
  ],
  "possessive-adj": [
    ["c", "We love ___ dog. (наш)", "our|us|ours"],
    ["i", "Is this ___ phone? (твій)", "your"],
    ["o", "Їхній будинок дуже великий.", "Their house is very big."],
    ["e", "I can't find me pen.", 3, "my"]
  ],
  "a-an": [
    ["c", "She has ___ old car.", "an|a|-"],
    ["c", "It's ___ useful app.", "a|an|-", "useful читається «ю» → a."],
    ["i", "I saw ___ elephant at the zoo.", "an"],
    ["e", "He is an good boy.", 2, "a"]
  ],
  "plurals": [
    ["c", "Three ___ are playing outside.", "women|womans|woman"],
    ["i", "One knife, two ___.", "knives"],
    ["i", "One bus, two ___.", "buses"],
    ["e", "I have two little brother.", 4, "brothers."]
  ],
  "this-that": [
    ["c", "___ are my new trainers. (тримаю в руках)", "These|Those|This"],
    ["i", "Look at ___ plane in the sky! (далеко, одна)", "that"],
    ["o", "Ті книжки на полиці мої.", "Those books on the shelf are mine."],
    ["e", "That dogs are very loud.", 0, "Those"]
  ],
  "there-is": [
    ["c", "___ a lot of people at the concert.", "There were|There was|It was"],
    ["i", "___ there a bank near here? (питання)", "Is"],
    ["o", "У моїй кімнаті немає телевізора.", "There isn't a TV in my room.||There is no TV in my room."],
    ["e", "There are a supermarket near my school.", 1, "is"]
  ],
  "have-has": [
    ["c", "Do you ___ any brothers?", "have|has|having"],
    ["i", "My cat ___ green eyes.", "has"],
    ["o", "У нас є новий вчитель.", "We have a new teacher.||We've got a new teacher."],
    ["e", "She doesn't has a bike.", 2, "have"]
  ],
  "present-simple": [
    ["c", "My grandma ___ in a village.", "lives|live|living"],
    ["i", "He ___ (wash) the dishes every evening.", "washes"],
    ["o", "Ми зазвичай снідаємо о сьомій.", "We usually have breakfast at seven.||We usually eat breakfast at seven."],
    ["e", "The shop open at 9 am.", 2, "opens"]
  ],
  "present-simple-neg-q": [
    ["c", "What time ___ your brother get up?", "does|do|is"],
    ["i", "I ___ like horror films. (заперечення)", "don't|do not"],
    ["o", "Ти розмовляєш німецькою?", "Do you speak German?"],
    ["e", "She don't play tennis.", 1, "doesn't"]
  ],
  "frequency": [
    ["c", "We ___ go swimming in winter. (0%)", "never|always|often"],
    ["c", "Правильний порядок:", "They are usually happy.|They usually are happy.|Usually they happy are."],
    ["i", "I ___ brush my teeth before bed. (100%)", "always"],
    ["e", "She goes often to the cinema.", [1,2], "=She often goes to the cinema."]
  ],
  "can": [
    ["c", "___ I go to the toilet, please?", "Can|Do|Am"],
    ["i", "Fish ___ walk. (заперечення)", "can't|cannot"],
    ["o", "Ти вмієш грати в шахи?", "Can you play chess?"],
    ["e", "He can speaks English well.", 2, "speak"]
  ],
  "imperatives": [
    ["c", "___ late for school!", "Don't be|Not be|Don't"],
    ["i", "___ the window, please. It's cold. (зачини)", "Close|Shut"],
    ["o", "Не забудь свій телефон!", "Don't forget your phone!"],
    ["e", "Please to sit down.", 1, "-"]
  ],
  "question-words": [
    ["c", "___ is this bag? — It's mine.", "Whose|Who|Who's"],
    ["c", "___ do you like better, cats or dogs?", "Which|Who|Where"],
    ["i", "___ is the weather like today?", "What|How"],
    ["e", "What old are you?", 0, "How"]
  ],
  "object-pronouns": [
    ["c", "This present is for ___. (ти)", "you|your|yours"],
    ["i", "We have a new teacher. We like ___ a lot. (вона)", "her"],
    ["o", "Подзвони нам завтра.", "Call us tomorrow."],
    ["e", "My parents help I with homework.", 3, "me"]
  ],
  "possessive-s": [
    ["c", "The ___ names are Ira and Max.", "children's|childrens|children"],
    ["i", "It's my ___ car. (тато)", "dad's"],
    ["o", "Де куртка твого брата?", "Where is your brother's jacket?||Where's your brother's jacket?"],
    ["e", "This is my friends house.", 3, "friend's"]
  ],
  "prep-place": [
    ["c", "The picture is ___ the sofa. (над)", "above|under|next"],
    ["i", "The school is ___ the bank and the park. (між)", "between"],
    ["o", "Мій кіт спить під ліжком.", "My cat is sleeping under the bed.||My cat sleeps under the bed."],
    ["e", "My sister is in school now.", 3, "at"]
  ],
  "prep-time": [
    ["c", "We go skiing ___ January.", "in|on|at"],
    ["i", "The party is ___ Saturday evening.", "on"],
    ["o", "Я прокидаюся о сьомій ранку.", "I wake up at seven in the morning.||I wake up at 7 in the morning."],
    ["e", "My birthday is at 15 March.", 3, "on"]
  ],
  "present-continuous": [
    ["c", "Why ___ you laughing?", "are|do|is"],
    ["i", "Mum ___ (cook) dinner now.", "is cooking|'s cooking"],
    ["o", "Вони зараз грають у футбол.", "They are playing football now.||They're playing football now."],
    ["e", "I'm write a message right now.", 1, "writing"]
  ],
  "was-were": [
    ["c", "Where ___ you last night?", "were|was|are"],
    ["i", "It ___ very hot yesterday.", "was"],
    ["o", "Ми не були вдома.", "We weren't at home.||We were not at home."],
    ["e", "Was your parents at the meeting?", 0, "Were"]
  ],
  "past-simple-regular": [
    ["c", "I ___ my grandma yesterday.", "called|call|calls"],
    ["i", "The baby ___ (cry) all night.", "cried"],
    ["o", "Ми дивилися матч учора.", "We watched the match yesterday."],
    ["e", "She dance at the party last night.", 1, "danced"]
  ],
  "adjectives": [
    ["c", "These shoes are very ___.", "comfortable|comfortables|comfort"],
    ["c", "Правильно:", "an interesting story|a story interesting|an story interesting"],
    ["o", "У мене новий синій рюкзак.", "I have a new blue backpack.||I've got a new blue backpack.||I have a new blue bag."],
    ["e", "We saw two bigs elephants.", 3, "big"]
  ],

  // ---------- A2 ----------
  "present-simple-vs-continuous": [
    ["c", "She usually ___ jeans, but today she's wearing a dress.", "wears|is wearing|wear"],
    ["c", "I ___ what you mean.", "know|am knowing|knowing"],
    ["i", "Be quiet! The baby ___ (sleep). — 2 слова", "is sleeping"],
    ["e", "Every summer we are going to the sea.", [3,4], "=Every summer we go to the sea.", "Звичка → Present Simple."]
  ],
  "past-simple-irregular": [
    ["c", "She ___ her phone on the bus.", "left|leaved|leave"],
    ["i", "We ___ (swim) in the lake last summer.", "swam"],
    ["o", "Він знайшов мій гаманець.", "He found my wallet."],
    ["e", "I catched a big fish!", 1, "caught"]
  ],
  "past-simple-neg-q": [
    ["c", "Why ___ you call me?", "didn't|don't|weren't"],
    ["i", "___ she like the film? (питання)", "Did"],
    ["o", "Я не зробив домашку.", "I didn't do my homework.||I did not do my homework."],
    ["e", "We didn't saw the sea.", 2, "see"]
  ],
  "past-continuous": [
    ["c", "I ___ TV when the lights went out.", "was watching|watched|were watching"],
    ["i", "What ___ you doing at 8 pm?", "were"],
    ["o", "Йшов сніг, коли ми вийшли.", "It was snowing when we went out.||It was snowing when we left."],
    ["e", "I was walk home when I saw him.", 2, "walking"]
  ],
  "will": [
    ["c", "I'm sure you ___ love this game.", "will|are|do"],
    ["i", "Maybe it ___ snow tomorrow.", "will"],
    ["o", "Я думаю, вона прийде.", "I think she will come.||I think she'll come."],
    ["e", "He won't to help us.", 2, "-"]
  ],
  "going-to": [
    ["c", "Look at that car! It ___ crash!", "is going to|will to|goes to"],
    ["i", "I ___ going to visit my cousin on Sunday.", "am|'m"],
    ["o", "Ми збираємося дивитися фільм.", "We are going to watch a film.||We're going to watch a film.||We are going to watch a movie.||We're going to watch a movie."],
    ["e", "She going to buy a dress.", 1, "is going", "She is going to…"]
  ],
  "present-perfect": [
    ["c", "I can't find my keys. I ___ them.", "have lost|lost|am losing"],
    ["c", "He ___ just woken up.", "has|have|is"],
    ["i", "Have you finished your project ___? (вже, у питанні)", "yet"],
    ["e", "I have saw this film before.", 2, "seen"]
  ],
  "perfect-vs-past": [
    ["c", "I ___ my homework. Can I go out now?", "have done|did|do"],
    ["c", "When ___ you buy this phone?", "did|have|has"],
    ["o", "Я ніколи не був у Франції.", "I have never been to France.||I've never been to France."],
    ["e", "We have watched a great film yesterday.", 1, "-", "yesterday → Past Simple: We watched…"]
  ],
  "irregular-verbs": [
    ["c", "V2 від 'think':", "thought|thinked|thank"],
    ["c", "V3 від 'eat':", "eaten|ate|eated"],
    ["i", "V2 від 'teach':", "taught"],
    ["e", "She has wrote three books.", 2, "written"]
  ],
  "comparatives": [
    ["c", "This test is ___ than the last one.", "easier|more easy|easyer"],
    ["c", "My room is ___ than yours.", "smaller|more small|smallest"],
    ["i", "Your idea is ___ (interesting) than mine. — 2 слова", "more interesting"],
    ["e", "Today is more cold than yesterday.", [2,3], "=Today is colder than yesterday.", "cold → colder"]
  ],
  "superlatives": [
    ["c", "She is ___ student in our class.", "the cleverest|cleverest|the more clever"],
    ["i", "It was ___ (happy) day of my life. (the + …)", "the happiest"],
    ["o", "Це найдовша річка в Україні.", "This is the longest river in Ukraine.||It is the longest river in Ukraine.||It's the longest river in Ukraine."],
    ["e", "He is the most fast runner in school.", [3,4], "=He is the fastest runner in school.", "fast → the fastest"]
  ],
  "as-as": [
    ["c", "My phone is ___ old as yours.", "as|so|more"],
    ["o", "Я така ж висока, як моя мама.", "I am as tall as my mum.||I'm as tall as my mum.||I am as tall as my mom.||I'm as tall as my mom."],
    ["i", "This film isn't as funny ___ the first one.", "as"],
    ["e", "Our team isn't as good like theirs.", 5, "as"]
  ],
  "adverbs": [
    ["c", "She sang ___ at the concert.", "beautifully|beautiful|beauty"],
    ["c", "He arrived ___ again.", "late|lately|later as"],
    ["i", "Please close the door ___ (quiet).", "quietly"],
    ["e", "You speak English very good!", 4, "well!"]
  ],
  "much-many": [
    ["c", "How ___ does it cost?", "much|many|lot"],
    ["c", "I don't have ___ friends here yet.", "many|much|a lot"],
    ["i", "There isn't ___ juice left.", "much"],
    ["e", "She has much toys.", 2, "many"]
  ],
  "countable": [
    ["c", "I need ___ information about the trip.", "some|a|an"],
    ["c", "How much ___ do you have?", "money|moneys|coins"],
    ["i", "Can I have a ___ of pizza? (шматок)", "piece|slice"],
    ["e", "She gave me a good advice.", 3, "-", "advice незлічуване: some good advice."]
  ],
  "some-any": [
    ["c", "Is there ___ bread left?", "any|some|no"],
    ["c", "Can I have ___ water, please?", "some|any|no"],
    ["i", "There are ___ eggs. We need to buy some. (жодних)", "no"],
    ["e", "We haven't got some milk.", 3, "any"]
  ],
  "articles": [
    ["c", "Can you pass me ___ salt, please?", "the|a|an"],
    ["c", "My sister wants to be ___ actress.", "an|a|the"],
    ["i", "I bought a dress and a hat. ___ dress is red.", "The"],
    ["e", "She plays a piano very well.", 2, "the"]
  ],
  "zero-article": [
    ["c", "___ dogs are friendly animals. (загалом)", "-|The|A"],
    ["c", "We have ___ breakfast at 7.", "-|a|the"],
    ["i", "I go to school ___ bus. (прийменник)", "by"],
    ["e", "I love the music.", 2, "-", "Загалом про музику — без артикля."]
  ],
  "possessive-pronouns": [
    ["c", "Is this your pen? — Yes, it's ___.", "mine|my|me"],
    ["c", "Our house is big, but ___ is bigger. (їхній)", "theirs|their|them"],
    ["i", "This isn't my bag. It's ___. (ти)", "yours"],
    ["e", "That bike is her.", 3, "hers"]
  ],
  "reflexive": [
    ["c", "She looked at ___ in the mirror.", "herself|her|hers"],
    ["c", "Help ___ to some cake!", "yourself|you|yours"],
    ["i", "We enjoyed ___ at the party.", "ourselves"],
    ["e", "He hurt hisself playing football.", 2, "himself"]
  ],
  "must-have-to": [
    ["c", "Does she ___ wear glasses?", "have to|has to|must"],
    ["c", "I ___ go now. My mum is waiting.", "must|musts|must to"],
    ["i", "Last week I ___ to stay late at school. (минуле)", "had"],
    ["e", "We musted leave early.", 1, "had to"]
  ],
  "mustnt-dont-have-to": [
    ["c", "You ___ run in the corridor! It's dangerous.", "mustn't|don't have to|doesn't have to"],
    ["c", "We ___ wear a uniform. Our school has no rules about clothes.", "don't have to|mustn't|must"],
    ["i", "You ___ be rude to teachers. (заборона, одне слово)", "mustn't"],
    ["o", "Тобі не обов'язково платити.", "You don't have to pay."]
  ],
  "should": [
    ["c", "It's late. You ___ go home.", "should|shouldn't|should to"],
    ["c", "___ I tell her the truth?", "Should|Must to|Ought"],
    ["i", "You ___ eat so much fast food. (заперечення)", "shouldn't|should not"],
    ["e", "You shouldn't to drink cold water.", 2, "-"]
  ],
  "can-could": [
    ["c", "___ you speak more slowly, please? (ввічливо)", "Could|Can't|Should"],
    ["c", "I ___ find my keys yesterday.", "couldn't|can't|could not to"],
    ["i", "When she was five, she ___ swim.", "could"],
    ["e", "Could you to help me?", 2, "-"]
  ],
  "may-might": [
    ["c", "I'm not sure. I ___ go to the party.", "might|must|have to"],
    ["c", "We ___ not have time to visit them.", "may|must|can"],
    ["o", "Можливо, завтра буде сніг.", "It might snow tomorrow.||It may snow tomorrow."],
    ["e", "They might to come later.", 2, "-"]
  ],
  "prep-movement": [
    ["c", "We swam ___ the river. (на той бік)", "across|along|into"],
    ["c", "The car went ___ the tunnel.", "through|across|over"],
    ["i", "She ran ___ the stairs. (вниз)", "down"],
    ["e", "He walked in the room and sat down.", 2, "into"]
  ],
  "question-forms": [
    ["c", "Who ___ the window? (хто відчинив)", "opened|did open|did opened"],
    ["c", "What ___ you do last weekend?", "did|do|were"],
    ["o", "Як довго ти чекав?", "How long did you wait?||How long have you waited?||How long have you been waiting?"],
    ["e", "What you want for dinner?", 1, "do you", "What do you want…?"]
  ],
  "word-order": [
    ["c", "Правильний порядок:", "I bought a new phone yesterday.|I bought yesterday a new phone.|Yesterday I a new phone bought."],
    ["o", "Вона часто читає книжки ввечері.", "She often reads books in the evening."],
    ["o", "Ми граємо у футбол у парку щонеділі.", "We play football in the park every Sunday."],
    ["e", "He plays very well the guitar.", [2,3], "=He plays the guitar very well."]
  ],

  // ---------- B1 ----------
  "present-perfect-continuous": [
    ["c", "I'm tired. I ___ all morning.", "have been cleaning|am cleaning|cleaned"],
    ["i", "How long have you ___ waiting?", "been"],
    ["o", "Вона вчиться грати на гітарі з літа.", "She has been learning the guitar since the summer.||She's been learning the guitar since the summer.||She has been learning to play the guitar since the summer."],
    ["e", "We have been know each other for years.", [2,3], "=We have known each other for years.", "know — дієслово стану, без -ing."]
  ],
  "past-perfect": [
    ["c", "When I got to school, the lesson ___.", "had already started|already started|has already started"],
    ["i", "She was hungry because she ___ (not / eat) all day. — 2 слова", "hadn't eaten|had not eaten"],
    ["o", "Я ніколи раніше не бачив моря.", "I had never seen the sea before.||I'd never seen the sea before."],
    ["e", "They had went home before we arrived.", 2, "gone"]
  ],
  "future-continuous": [
    ["c", "Call me at 6. I ___ anything important.", "won't be doing|won't do|am not do"],
    ["i", "At midnight we ___ be celebrating New Year.", "will"],
    ["o", "Завтра о цій порі я буду в дорозі.", "This time tomorrow I will be travelling.||This time tomorrow I'll be travelling.||This time tomorrow I will be traveling.||This time tomorrow I'll be traveling."],
    ["e", "She will being working late tonight.", 2, "be"]
  ],
  "stative-verbs": [
    ["c", "This cake ___ delicious!", "tastes|is tasting|taste"],
    ["c", "We ___ a new car at the moment.", "don't own|aren't owning|not own"],
    ["i", "I ___ (not / remember) his name. — 2 слова", "don't remember|do not remember"],
    ["e", "Are you knowing the answer?", 0, "=Do you know the answer?"]
  ],
  "gerund": [
    ["c", "She's afraid of ___ alone.", "being|be|to be"],
    ["c", "I can't imagine ___ without music.", "living|to live|live"],
    ["i", "___ (read) helps you learn new words.", "Reading"],
    ["e", "He is interested in learn Spanish.", 4, "learning"]
  ],
  "infinitive": [
    ["c", "It's important ___ water every day.", "to drink|drinking|drink"],
    ["c", "They refused ___ the room.", "to leave|leaving|leave"],
    ["i", "I saved money ___ buy a bike. (мета)", "to"],
    ["e", "She made me to laugh.", 3, "-", "make + дієслово без to."]
  ],
  "gerund-vs-infinitive": [
    ["c", "Would you like ___ a walk?", "to go for|going for|go for"],
    ["c", "He suggested ___ a taxi.", "taking|to take|take"],
    ["c", "I stopped ___ to my friend. (зупинився, щоб поговорити)", "to talk|talking|talk"],
    ["e", "She enjoys to play the piano.", [2,3], "=She enjoys playing the piano."]
  ],
  "phrasal-verbs": [
    ["c", "Please turn ___ the TV. I'm trying to sleep.", "off|on|up"],
    ["c", "I need to look ___ this word in the dictionary.", "up|for|after"],
    ["i", "My alarm didn't go off, so I woke ___ late.", "up"],
    ["o", "Я дізнався правду вчора.", "I found out the truth yesterday."]
  ],
  "would": [
    ["c", "I ___ love to visit Japan.", "would|will|did"],
    ["c", "___ you mind closing the door?", "Would|Will|Do"],
    ["o", "Що б ти зробив на моєму місці?", "What would you do in my place?||What would you do if you were me?"],
    ["e", "I would to like a coffee.", 2, "-", "I would like…"]
  ],
  "modal-deduction": [
    ["c", "Ira isn't answering. She ___ be busy.", "might|can't|mustn't"],
    ["c", "He lives in a huge house. He ___ be rich.", "must|can't|mustn't"],
    ["i", "That ___ be our bus. It's the wrong number. (впевнений, що ні)", "can't|cannot"],
    ["e", "She must to be at home now.", 2, "-"]
  ],
  "few-little": [
    ["c", "I speak ___ French — just enough to order food.", "a little|a few|few"],
    ["c", "Very ___ students passed the test. It was really hard.", "few|little|a little"],
    ["i", "Let's wait ___ more minutes. (кілька)", "a few"],
    ["e", "We have a little apples left.", 3, "few"]
  ],
  "each-every-both": [
    ["c", "___ day is a new chance.", "Every|Both|Either"],
    ["c", "I like ___ of these songs. (обидві)", "both|either|neither"],
    ["c", "There are shops on ___ side of the street. (з будь-якого боку)", "either|both|neither"],
    ["e", "Both of my sister are older than me.", 3, "sisters"]
  ],
  "indefinite-pronouns": [
    ["c", "Is ___ home? (хтось)", "anybody|nobody|somebody"],
    ["c", "I'm bored. There's ___ to do.", "nothing|anything|something"],
    ["i", "I've looked ___ for my keys! (всюди)", "everywhere"],
    ["e", "Nobody didn't help me.", 1, "=Nobody helped me.", "Nobody вже заперечення."]
  ],
  "relative-pronouns": [
    ["c", "That's the girl ___ won the competition.", "who|which|whose"],
    ["c", "I lost the ring ___ my grandma gave me.", "that|who|where"],
    ["i", "Lviv is the city ___ my grandparents live.", "where"],
    ["e", "The man which lives next door is a pilot.", 2, "who"]
  ],
  "relative-clauses": [
    ["c", "My best friend, ___ lives in Kharkiv, is visiting me.", "who|that|which"],
    ["c", "Правильно:", "The phone I bought is broken.|The phone, I bought, is broken.|The phone who I bought is broken."],
    ["o", "Хлопець, який сидить біля вікна, — мій брат.", "The boy who is sitting by the window is my brother.||The boy who sits by the window is my brother.||The boy sitting by the window is my brother."],
    ["e", "Paris, that is the capital of France, is beautiful.", 1, "which"]
  ],
  "too-enough": [
    ["c", "The music is ___ loud. I can't hear you.", "too|enough|very enough"],
    ["c", "We don't have ___ to finish the game.", "enough time|time enough|too time"],
    ["i", "He isn't old ___ to drive.", "enough"],
    ["e", "This shirt is enough big for me.", [3,4], "=This shirt is big enough for me."]
  ],
  "so-such": [
    ["c", "The weather was ___ bad that we stayed home.", "so|such|such a"],
    ["c", "We had ___ fun at the party!", "such|so|such a"],
    ["i", "He's ___ a funny person!", "such"],
    ["e", "It was so a long day.", 2, "such"]
  ],
  "ed-ing-adjectives": [
    ["c", "This book is so ___. I can't stop reading.", "interesting|interested|interest"],
    ["c", "We were ___ by the news.", "shocked|shocking|shock"],
    ["i", "I'm ___ (confuse). Can you explain again?", "confused"],
    ["e", "The trip was very tired.", 4, "tiring."]
  ],
  "adjective-order": [
    ["c", "Правильно:", "a beautiful long dress|a long beautiful dress|a dress beautiful long"],
    ["c", "Правильно:", "two big brown dogs|two brown big dogs|big two brown dogs"],
    ["o", "Мені подобається твоя нова червона куртка.", "I like your new red jacket."],
    ["c", "Правильно:", "a small round mirror|a round small mirror|a mirror small round"]
  ],
  "for-since-during": [
    ["c", "He has been ill ___ last week.", "since|for|during"],
    ["c", "I fell asleep ___ the film.", "during|for|since"],
    ["i", "We waited ___ two hours!", "for"],
    ["e", "She has lived here during 2019.", 4, "since"]
  ],
  "by-until": [
    ["c", "The library is open ___ 8 pm.", "until|by|since"],
    ["c", "Send me the photos ___ tomorrow, please.", "by|until|for"],
    ["i", "Don't open the box ___ your birthday.", "until|till"],
    ["e", "You must be home until 10 pm.", 4, "by", "Не пізніше 10 → by."]
  ],
  "adjective-preposition": [
    ["c", "I'm really bad ___ drawing.", "at|in|on"],
    ["c", "Your phone is similar ___ mine.", "to|with|as"],
    ["i", "Why are you angry ___ me?", "with"],
    ["e", "She is married with a doctor.", 3, "to"]
  ],
  "verb-preposition": [
    ["c", "Can I pay ___ card?", "by|with|on"],
    ["c", "This phone belongs ___ my sister.", "to|at|for"],
    ["i", "I dream ___ visiting Australia.", "about|of"],
    ["e", "We arrived to London at night.", 2, "in"]
  ],
  "zero-conditional": [
    ["c", "If you don't water plants, they ___.", "die|will die|died"],
    ["c", "If I ___ late, my mum gets worried.", "come home|will come home|came home"],
    ["o", "Якщо мені холодно, я одягаю светр.", "If I am cold, I put on a sweater.||If I'm cold, I put on a sweater.||If I'm cold, I wear a sweater."],
    ["e", "If you heat ice, it will melts.", [5,6], "=If you heat ice, it melts.", "Нульовий тип — без will."]
  ],
  "first-conditional": [
    ["c", "If we miss the bus, we ___ walk.", "will have to|have to will|would have to"],
    ["c", "If she ___ the test, she'll be happy.", "passes|will pass|passed"],
    ["i", "I ___ go to the party if you go too.", "will|'ll"],
    ["e", "If you will eat all that, you'll feel sick.", 2, "-"]
  ],
  "second-conditional": [
    ["c", "If I ___ more time, I would learn to play the drums.", "had|have|would have"],
    ["c", "What would you do if you ___ a ghost?", "saw|see|would see"],
    ["o", "Якби я був багатим, я б купив острів.", "If I were rich, I would buy an island.||If I was rich, I would buy an island.||If I were rich, I'd buy an island.||If I was rich, I'd buy an island."],
    ["e", "If she knows his number, she would call him.", 2, "knew"]
  ],
  "third-conditional": [
    ["c", "If I had woken up earlier, I ___ the bus.", "wouldn't have missed|wouldn't miss|didn't miss"],
    ["i", "If you ___ (ask) me, I would have helped you. — 2 слова", "had asked"],
    ["c", "We would have won if we ___ harder.", "had tried|tried|would try"],
    ["e", "If I had know, I would have come.", 3, "known"]
  ],
  "unless": [
    ["c", "I won't come ___ you invite me.", "unless|if|when"],
    ["c", "Unless you ___ now, you'll be late.", "leave|don't leave|will leave"],
    ["i", "You can't watch TV ___ you finish your homework.", "unless"],
    ["o", "Ми підемо гуляти, якщо не піде дощ.", "We will go for a walk unless it rains.||We'll go for a walk unless it rains."]
  ],
  "when-if": [
    ["c", "I'll call you ___ I land. (точно приземлюсь)", "when|if|unless"],
    ["c", "___ you have any questions, ask me.", "If|When|Until"],
    ["i", "When the film ___ (finish), we'll go home.", "finishes|ends"],
    ["e", "When she will arrive, we'll start.", 2, "=When she arrives, we'll start."]
  ],
  "question-tags": [
    ["c", "You can't swim, ___?", "can you|can't you|do you"],
    ["c", "They were at home, ___?", "weren't they|wasn't they|were they"],
    ["i", "She won't tell anyone, ___ she?", "will"],
    ["e", "He likes football, isn't he?", 3, "doesn't"]
  ],
  "indirect-questions": [
    ["c", "Do you know why ___?", "she left|did she leave|left she"],
    ["c", "Can you tell me ___ the museum opens?", "when|when does|does when"],
    ["o", "Ви не знаєте, котра година?", "Do you know what time it is?"],
    ["e", "I wonder where does he live.", 3, "=I wonder where he lives."]
  ],
  "passive": [
    ["c", "The thief ___ by the police yesterday.", "was caught|caught|is caught"],
    ["c", "Breakfast ___ from 7 to 10.", "is served|serves|is serving"],
    ["i", "These photos ___ (take) in 2020. — 2 слова", "were taken"],
    ["e", "The letter was send last week.", 3, "sent"]
  ],
  "reported-speech": [
    ["c", "\"I'm hungry.\" → She said she ___ hungry.", "was|is|has been"],
    ["c", "\"Where do you live?\" → He asked me where I ___.", "lived|live|did live"],
    ["i", "\"I like pizza.\" → Tom said he ___ pizza.", "liked"],
    ["e", "She told that she was tired.", 1, "said"]
  ],
  "used-to": [
    ["c", "I ___ like spinach, but now I love it.", "didn't use to|didn't used to|don't used to"],
    ["c", "___ you use to play with toy cars?", "Did|Do|Were"],
    ["o", "Ми раніше жили в Харкові.", "We used to live in Kharkiv."],
    ["e", "She use to have long hair.", 1, "used"]
  ],
  "be-used-to": [
    ["c", "She ___ used to the cold weather yet. (ще не звикла)", "isn't|doesn't|didn't"],
    ["c", "I'm used to ___ in a big city.", "living|live|lived"],
    ["i", "It's hard to get ___ to a new school.", "used"],
    ["e", "He is used to get up early.", 4, "getting"]
  ],
  "conjunctions": [
    ["c", "I wanted to go out, ___ it was raining.", "but|so|because"],
    ["c", "She was ill, ___ she didn't go to school.", "so|but|although"],
    ["i", "We stayed inside ___ it was cold. (тому що)", "because"],
    ["o", "Хоча я втомився, я закінчив проєкт.", "Although I was tired, I finished the project.||Although I was tired, I finished my project.||Though I was tired, I finished the project."]
  ],
  "linking-words": [
    ["c", "There are many ways to save energy. ___, you can turn off the lights.", "For example|However|Finally"],
    ["c", "The bus was late. ___, I missed the first lesson.", "As a result|However|Such as"],
    ["i", "___, I'd like to talk about the problem. (по-перше)", "Firstly|First"],
    ["e", "It was raining. Therefore, we went to the beach.", 3, "However,", "Тут протиставлення → However."]
  ],
  "both-neither": [
    ["c", "___ my brother nor my sister likes fish.", "Neither|Both|Either"],
    ["c", "You can call me either today ___ tomorrow.", "or|nor|and"],
    ["i", "___ Max and Ira passed the exam. (обидва)", "Both"],
    ["e", "Neither Anna or Kate came.", 2, "nor"]
  ],
  "so-do-i": [
    ["c", "I can't dance. — Neither ___ I.", "can|do|am"],
    ["c", "I've seen this film. — So ___ I.", "have|did|do"],
    ["i", "I didn't like the soup. — Neither ___ I.", "did"],
    ["e", "I'm tired. — So do I.", 4, "am"]
  ]
};

// Merge extra tasks into the topics
(function () {
    var list = window.GRAMMAR || [];
    for (var i = 0; i < list.length; i++) {
        var extra = GRAMMAR_EXTRA[list[i].id];
        if (extra) list[i].tasks = list[i].tasks.concat(extra);
    }
})();
