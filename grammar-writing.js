// Creative writing tasks, one per grammar topic (keyed by topic id).
// Format: { p: prompt (Ukrainian), min: minimum sentences, checks: [[label, RegExp, minMatches, maxMatches?]], sample: model answer }
// Checks run on the lower-cased text with straight apostrophes. They look for the target structures only;
// they do not catch every grammar mistake, so the student also compares with the sample answer.

var GRAMMAR_WRITING = (function () {
    var R = function (source) { return new RegExp(source, "g"); };
    var V2 = "(went|saw|ate|drank|bought|made|took|got|had|did|came|gave|found|lost|met|ran|swam|wrote|said|told|thought|knew|felt|left|slept|sat|stood|won|flew|drove|rode|sang|began|broke|built|caught|chose|fell|forgot|grew|heard|kept|paid|sold|sent|spent|taught|threw|understood|woke|wore|became|brought|spoke|stole|tore|hid|bit|blew|dug|fed|fought|froze|hung|held|led|lent|lay|lit|meant|rang|rose|shook|shone|shot|sank|stuck|swung|drew|ate)";
    var V3 = "(been|seen|eaten|drunk|bought|made|taken|got|gotten|had|done|come|given|found|lost|met|run|swum|written|read|said|told|thought|known|felt|left|slept|won|flown|driven|ridden|sung|begun|broken|built|caught|chosen|fallen|forgotten|grown|heard|kept|paid|sold|sent|spent|taught|thrown|understood|worn|become|brought|spoken|stolen|gone|put|cut|hurt|\\w+ed)";
    var BE = "(am|is|are|'m|'s|'re)";

    return {
    // ---------- A1 ----------
    "to-be": {
        p: "Напиши про себе і свою сім'ю: 4 речення з am / is / are.",
        min: 4,
        checks: [
            ["I am / I'm — про себе", R("\\bi am\\b|\\bi'm\\b"), 1],
            ["is — про одну людину чи річ", R("\\bis\\b|\\b(he|she|it)'s\\b"), 1],
            ["are — про кількох людей", R("\\bare\\b|\\b(we|they|you)'re\\b"), 1]
        ],
        sample: "My name is Sofia and I am 13. My brother is 16. He is tall and funny. My parents are teachers, and they are very kind."
    },
    "pronouns": {
        p: "Опиши свого друга чи подругу і свою тварину або улюблену річ: 4 речення з he / she / it.",
        min: 4,
        checks: [
            ["he або she", R("\\b(he|she)\\b"), 2],
            ["it — про тварину чи річ", R("\\bit\\b|\\bit's\\b"), 1]
        ],
        sample: "My best friend is Max. He is very funny and he loves skateboarding. I have a cat. It is grey and it likes milk."
    },
    "possessive-adj": {
        p: "Розкажи про свою сім'ю та її речі: 4 речення з my, his, her, our, their.",
        min: 4,
        checks: [
            ["my", R("\\bmy\\b"), 1],
            ["his або her", R("\\b(his|her)\\b"), 1],
            ["our або their", R("\\b(our|their)\\b"), 1]
        ],
        sample: "My mum is a nurse. Her name is Olena. My dad loves his old car. Our flat is small, but my grandparents love their big garden."
    },
    "a-an": {
        p: "Що є у твоєму рюкзаку і в кімнаті? 4 речення з a / an.",
        min: 4,
        checks: [
            ["a + слово на приголосний", R("\\ba [b-df-hj-np-tv-z]"), 2],
            ["an + слово на голосний", R("\\ban [aeiou]"), 1]
        ],
        sample: "In my bag I have a pencil case and a notebook. There is also an apple for lunch. In my room I have a desk. There is an old guitar on the wall."
    },
    "plurals": {
        p: "Що є у твоєму класі чи місті? 4 речення з іменниками в множині.",
        min: 4,
        checks: [
            ["число / many + множина (two books, many shops…)", R("\\b(two|three|four|five|six|ten|twenty|many|some|a lot of|lots of|\\d+) \\w+s\\b"), 2],
            ["неправильна множина (children, people, men…)", R("\\b(children|people|men|women|teeth|feet|mice)\\b"), 1]
        ],
        sample: "There are thirty children in my class. We have two boards and many books. In my town there are a lot of shops and parks. Many people walk their dogs there."
    },
    "this-that": {
        p: "Ти показуєш другу свою кімнату. 4 речення з this / that / these / those.",
        min: 4,
        checks: [
            ["this або that", R("\\b(this|that)\\b"), 1],
            ["these або those", R("\\b(these|those)\\b"), 1]
        ],
        sample: "This is my bed and this is my desk. These posters are from my favourite band. That lamp is new. Those books on the shelf are my sister's."
    },
    "there-is": {
        p: "Опиши свою вулицю або район: 4 речення з there is / there are.",
        min: 4,
        checks: [
            ["there is / there's", R("\\bthere is\\b|\\bthere's\\b"), 1],
            ["there are", R("\\bthere are\\b"), 1],
            ["заперечення: there isn't / aren't / is no", R("\\bthere (isn't|aren't|is no|are no|is not|are not)\\b"), 1]
        ],
        sample: "There is a big park near my house. There are two supermarkets and a pharmacy. There is a school on my street. There isn't a cinema, so we go to the city centre."
    },
    "have-has": {
        p: "Що є у тебе і в членів твоєї сім'ї? 4 речення з have / has.",
        min: 4,
        checks: [
            ["have (I / we / they have)", R("\\bhave\\b|\\b've\\b"), 1],
            ["has (he / she has)", R("\\bhas\\b"), 1]
        ],
        sample: "I have a brother and a sister. My brother has a new bike. We have a dog called Rex. My sister has long brown hair."
    },
    "present-simple": {
        p: "Опиши свій звичайний день: 5 речень у Present Simple — про себе і про когось із сім'ї.",
        min: 5,
        checks: [
            ["I + дієслово (I get up, I go…)", R("\\bi (usually |always |often |sometimes |never )?(get|go|have|wake|eat|walk|play|do|watch|read|study|take|come|like|start|finish|meet|help|brush|ride|listen|leave|make|cook|sleep)\\b"), 2],
            ["he / she + дієслово з -s", R("\\b(he|she|my (mum|dad|mother|father|brother|sister|grandma|grandpa|cat|dog)) (usually |always |often |sometimes |never )?\\w+s\\b"), 1],
            ["слово-підказка (every day, usually, always…)", R("\\b(every|usually|always|often|sometimes|never)\\b"), 1]
        ],
        sample: "I get up at seven every day. I have breakfast and go to school. My mum works in a bank. She usually comes home at six. In the evening I do my homework and play games."
    },
    "present-simple-neg-q": {
        p: "Напиши 2 речення про те, чого ти НЕ робиш, і 2 питання до друга (Do / Does…?).",
        min: 4,
        checks: [
            ["don't / doesn't", R("\\b(don't|doesn't|do not|does not)\\b"), 2],
            ["питання з Do / Does … ?", R("\\b(do|does) (you|he|she|they|your)\\b[^.!?]*\\?"), 2]
        ],
        sample: "I don't like broccoli. My brother doesn't play football. Do you have a pet? Does your sister go to our school?"
    },
    "frequency": {
        p: "Як часто ти це робиш? 5 речень з always, usually, often, sometimes, never.",
        min: 5,
        checks: [
            ["щонайменше 4 слова частотності", R("\\b(always|usually|often|sometimes|rarely|never)\\b"), 4]
        ],
        sample: "I always brush my teeth in the morning. I usually walk to school. I often play games with my friends. I sometimes help my mum in the kitchen. I am never late for lessons."
    },
    "can": {
        p: "Що ти вмієш і не вмієш робити? 3 речення з can / can't і 1 питання до друга.",
        min: 4,
        checks: [
            ["can (вмію)", R("\\bcan (?!not)\\w+"), 1],
            ["can't / cannot (не вмію)", R("\\b(can't|cannot)\\b"), 1],
            ["питання Can you…?", R("\\bcan (you|he|she|they|your)\\b[^.!?]*\\?"), 1]
        ],
        sample: "I can swim and ride a bike. I can speak Ukrainian and a little English. I can't play the piano. Can you dance?"
    },
    "imperatives": {
        p: "Напиши 5 правил для свого класу або кімнати (Do… / Don't…).",
        min: 5,
        checks: [
            ["речення починається з дієслова (Be…, Close…, Listen…)", R("(^|[.!?]\\s+)(please )?(be|close|open|listen|keep|turn|put|take|clean|help|use|wash|switch|bring|say|ask|raise|sit|stand|come|write|read|respect|eat|drink|try|knock|tidy|look|wait|do)\\b"), 2],
            ["заборона Don't…", R("\\bdon't\\b|\\bdo not\\b"), 1]
        ],
        sample: "Knock before you come in. Don't touch my computer. Keep the door closed. Be quiet after ten o'clock. Don't eat on my bed!"
    },
    "question-words": {
        p: "Ти береш інтерв'ю в нового однокласника. Напиши 5 питань з різними питальними словами.",
        min: 5,
        checks: [
            ["щонайменше 5 питань зі знаком ?", R("\\?"), 5],
            ["питальні слова (what, where, when, why, who, how…)", R("\\b(what|where|when|why|who|how|which|whose)\\b"), 4]
        ],
        sample: "What is your name? Where are you from? How old are you? What is your favourite subject? Why do you like it?"
    },
    "object-pronouns": {
        p: "Напиши 4 речення про людей, з якими ти спілкуєшся: me, him, her, us, them.",
        min: 4,
        checks: [
            ["об'єктні займенники (me, him, her, us, them)", R("\\b(me|him|her|us|them)\\b"), 3]
        ],
        sample: "My grandma calls me every Sunday. I love her very much. My cousins live in Lviv and we visit them in summer. My best friend Max always helps me, and I help him too."
    },
    "possessive-s": {
        p: "Напиши 4 речення про речі членів сім'ї та друзів: My brother's phone…",
        min: 4,
        checks: [
            ["присвійний 's (Anna's bag, my dad's car…)", R("\\b(?!(it|he|she|that|what|there|who|let|where|here)'s)\\w+'s? \\w+"), 2]
        ],
        sample: "My brother's phone is new. My dad's car is black. Anna's bag is on my desk. My parents' room is next to mine."
    },
    "prep-place": {
        p: "Опиши свою кімнату: де що стоїть? 5 речень.",
        min: 5,
        checks: [
            ["прийменники місця (in, on, under, next to, between…)", R("\\b(in|on|under|next to|between|behind|in front of|opposite|near|above)\\b"), 4]
        ],
        sample: "My bed is next to the window. There is a desk in front of the bed. My computer is on the desk. My cat sleeps under the bed. There is a poster above my desk."
    },
    "prep-time": {
        p: "Розкажи про свій тиждень і свята: 5 речень з at / on / in.",
        min: 5,
        checks: [
            ["at + час (at 7 o'clock, at night…)", R("\\bat (\\d|night|the weekend|noon|midnight|\\w+ o'clock|lunchtime|breakfast)"), 1],
            ["on + день чи дата (on Monday…)", R("\\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday|my birthday|new year's|christmas day|\\d|the \\d)"), 1],
            ["in + місяць, рік, пора (in May, in summer…)", R("\\bin (january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|winter|the morning|the afternoon|the evening|\\d{4})"), 1]
        ],
        sample: "I get up at seven o'clock. On Monday I have English and maths. On Saturday I play football. My birthday is in May. In summer we go to the sea."
    },
    "present-continuous": {
        p: "Подивись навколо: що зараз відбувається? 5 речень у Present Continuous.",
        min: 5,
        checks: [
            ["am / is / are + -ing", R("\\b" + BE + " (not |now |still )?\\w+ing\\b"), 4]
        ],
        sample: "I am sitting on the sofa. My mum is cooking dinner. My little brother is playing with his cars. It is raining outside. My dog is sleeping next to me."
    },
    "was-were": {
        p: "Де ти був учора і минулих вихідних? 4 речення з was / were.",
        min: 4,
        checks: [
            ["was", R("\\bwas\\b|\\bwasn't\\b"), 1],
            ["were", R("\\bwere\\b|\\bweren't\\b"), 1]
        ],
        sample: "Yesterday I was at school. In the evening I was at home. Last weekend we were in the mountains. The weather was cold, but we were happy."
    },
    "past-simple-regular": {
        p: "Що ти робив учора? 5 речень з правильними дієсловами (-ed).",
        min: 5,
        checks: [
            ["дієслова на -ed", R("\\b\\w{2,}ed\\b"), 3],
            ["слово-підказка минулого (yesterday, last, ago)", R("\\b(yesterday|last|ago)\\b"), 1]
        ],
        sample: "Yesterday I played football after school. Then I walked home with my friend. I helped my dad in the garden. In the evening I watched a film. I talked to my grandma on the phone."
    },
    "adjectives": {
        p: "Опиши свого улюбленого героя з фільму, гри чи книжки: 5 речень з прикметниками.",
        min: 5,
        checks: [
            ["прикметники (brave, funny, tall…)", R("\\b(big|small|tall|short|funny|kind|brave|clever|smart|strong|beautiful|cool|nice|friendly|old|young|fast|happy|good|great|interesting|long|dark|blond|blue|green|brown|black|red|white|crazy|shy|lazy|loud|quiet|serious|famous|rich|amazing|scary|cute|clumsy|polite|honest)\\b"), 4]
        ],
        sample: "My favourite hero is Harry Potter. He is brave and kind. He has dark hair and green eyes. He is not very tall. His friends are clever and funny."
    },

    // ---------- A2 ----------
    "present-simple-vs-continuous": {
        p: "Порівняй, що ти зазвичай робиш у суботу і що робиш саме зараз. 5 речень.",
        min: 5,
        checks: [
            ["звичка: usually, always, every…", R("\\b(usually|always|often|every|sometimes|never)\\b"), 1],
            ["зараз: am / is / are + -ing", R("\\b" + BE + " (not )?\\w+ing\\b"), 2],
            ["слово «зараз» (now, at the moment, today)", R("\\b(now|at the moment|today|right now|this week)\\b"), 1]
        ],
        sample: "On Saturdays I usually sleep late and play football. But today I am studying for a test. My friends are playing outside right now. My mum usually goes shopping. Today she is working."
    },
    "past-simple-irregular": {
        p: "Розкажи про найкращий день минулого літа: 5 речень з неправильними дієсловами.",
        min: 5,
        checks: [
            ["неправильні дієслова в минулому (went, saw, ate…)", R("\\b" + V2 + "\\b"), 3]
        ],
        sample: "Last summer we went to the sea. We swam every morning. I ate a huge ice cream. In the evening we saw beautiful fireworks. I felt really happy."
    },
    "past-simple-neg-q": {
        p: "Чого ти НЕ зробив минулого тижня? 2 заперечення і 2 питання до друга про його вихідні.",
        min: 4,
        checks: [
            ["didn't + дієслово", R("\\b(didn't|did not) \\w+"), 2],
            ["питання Did you…?", R("\\bdid (you|he|she|they|your)\\b[^.!?]*\\?"), 2]
        ],
        sample: "Last week I didn't go to the gym. I didn't finish my book. Did you visit your grandma? Did you watch the match on Sunday?"
    },
    "past-continuous": {
        p: "Опиши, що робили різні люди, коли сталося щось несподіване (наприклад, вимкнули світло). 4 речення.",
        min: 4,
        checks: [
            ["was / were + -ing", R("\\b(was|were) (not )?\\w+ing\\b"), 2],
            ["when або while", R("\\b(when|while)\\b"), 1]
        ],
        sample: "Yesterday the lights went out at 8 pm. I was doing my homework. My dad was cooking dinner and my sister was taking a shower. When the lights went out, our dog started to bark."
    },
    "will": {
        p: "Яким буде світ через 30 років? 5 прогнозів з will / won't.",
        min: 5,
        checks: [
            ["will / 'll", R("\\b(will|'ll)\\b"), 3],
            ["won't", R("\\bwon't\\b|\\bwill not\\b"), 1]
        ],
        sample: "In 30 years people will live on Mars. Cars will drive themselves. Robots will do the housework. We won't use cash. Schools will be online."
    },
    "going-to": {
        p: "Які в тебе плани на канікули? 5 речень з be going to.",
        min: 5,
        checks: [
            ["am / is / are going to", R("\\b" + BE + " (not )?going to\\b"), 3]
        ],
        sample: "This summer I am going to visit my cousins in Odesa. We are going to swim in the sea. My dad is going to teach me to fish. I'm going to read three books. I'm not going to stay at home!"
    },
    "present-perfect": {
        p: "Що ти вже робив у житті, а чого ніколи? 5 речень з ever / never / already / yet.",
        min: 5,
        checks: [
            ["have / has + V3", R("\\b(have|has|'ve|hasn't|haven't) (never |already |just |ever |not )?" + V3 + "\\b"), 3],
            ["ever, never, already, yet, just", R("\\b(never|ever|already|yet|just)\\b"), 2]
        ],
        sample: "I have been to Poland. I have never flown in a plane. I have already read all Harry Potter books. My brother has just bought a new phone. Have you ever eaten sushi?"
    },
    "perfect-vs-past": {
        p: "Напиши про місця, де ти бував (Present Perfect), і коли та що там робив (Past Simple). 5 речень.",
        min: 5,
        checks: [
            ["have / has been", R("\\b(have|has|'ve) (never |ever )?been\\b"), 1],
            ["точний час у минулому (in 2023, last year, ago…)", R("\\b(in \\d{4}|last|ago|yesterday|when i was)\\b"), 1],
            ["дієслово в Past Simple", R("\\b(" + V2.slice(1, -1) + "|\\w+ed)\\b"), 2]
        ],
        sample: "I have been to Lviv three times. I went there last year with my parents. We visited the old town and ate a lot of chocolate. I have never been to Kharkiv. My cousin went there in 2023."
    },
    "irregular-verbs": {
        p: "Напиши 5 речень про минулий місяць, використавши 5 різних неправильних дієслів.",
        min: 5,
        checks: [
            ["неправильні дієслова (V2)", R("\\b" + V2 + "\\b"), 5]
        ],
        sample: "Last month I bought new trainers. I wrote a story for a competition. I won a prize! My friends came to my birthday party. We ate pizza and sang songs."
    },
    "comparatives": {
        p: "Порівняй два міста, два телефони або двох тварин: 4 речення.",
        min: 4,
        checks: [
            ["вищий ступінь + than (bigger than, more … than)", R("\\b(\\w+er|more \\w+|less \\w+|better|worse) than\\b"), 3]
        ],
        sample: "Kyiv is bigger than Lviv. Lviv is older and more romantic than Kyiv. The weather in Odesa is warmer than in Kyiv. For me, Lviv is better than any other city."
    },
    "superlatives": {
        p: "Напиши про найкраще й найгірше у своєму житті чи місті: 4 речення.",
        min: 4,
        checks: [
            ["the + -est / the most / the best", R("\\bthe (\\w+est|most \\w+|best|worst|least \\w+)\\b"), 3]
        ],
        sample: "The best day of my life was my 12th birthday. The most beautiful place in my town is the park. The worst food is cold soup. My grandma is the kindest person I know."
    },
    "as-as": {
        p: "Порівняй себе з другом або родичем: 4 речення з as … as і not as … as.",
        min: 4,
        checks: [
            ["as … as", R("\\bas \\w+ as\\b"), 2],
            ["not as … as", R("\\b(not|isn't|aren't|'m not|am not|wasn't) as \\w+ as\\b"), 1]
        ],
        sample: "I am as tall as my dad now. My sister is as funny as me. I am not as fast as my friend Max. Maths isn't as easy as English for me."
    },
    "adverbs": {
        p: "Як ти робиш різні речі? 4 речення з прислівниками (slowly, well, carefully, fast…).",
        min: 4,
        checks: [
            ["прислівники способу дії", R("\\b(\\w+ly|well|fast|hard|late|early)\\b"), 3]
        ],
        sample: "I speak English quite well. I write very slowly but carefully. My brother runs fast. I always do my homework quickly."
    },
    "much-many": {
        p: "Що є і чого немає у твоєму холодильнику чи кімнаті? 4 речення з much / many / a lot of.",
        min: 4,
        checks: [
            ["much, many, a lot of", R("\\b(much|many|a lot of|lots of)\\b"), 3]
        ],
        sample: "There are a lot of vegetables in our fridge. There isn't much milk. We don't have many eggs. How much cheese do we have?"
    },
    "countable": {
        p: "Склади список покупок для пікніка: 5 речень з незлічуваними словами (water, bread…) і мірами (a bottle of…).",
        min: 5,
        checks: [
            ["міри (a bottle of, a piece of, a loaf of…)", R("\\b(a|an|one|two|three|four|five|some|\\d+) (bottle|piece|slice|loaf|packet|glass|cup|kilo|bag|can|jar|box|bar|carton)s? of\\b"), 2],
            ["незлічувані слова (water, bread, cheese…)", R("\\b(water|bread|cheese|milk|juice|sugar|salt|butter|meat|rice|tea|coffee|chocolate|fruit|money|food|ice cream|ketchup|honey|jam)\\b"), 2]
        ],
        sample: "We need two bottles of water. Let's buy a loaf of bread and some cheese. We also need a packet of crisps. I'll take a bar of chocolate. Do we need any juice?"
    },
    "some-any": {
        p: "Ти готуєш вечірку: що вже є, а чого немає? 4 речення з some / any / no.",
        min: 4,
        checks: [
            ["some", R("\\bsome\\b"), 1],
            ["any", R("\\bany\\b"), 1]
        ],
        sample: "We have some balloons and some candles. We don't have any plates. Are there any cups? There is no cake yet, so let's buy some."
    },
    "articles": {
        p: "Розкажи коротку історію: «Я побачив… The …». 4 речення з a / an і the.",
        min: 4,
        checks: [
            ["a / an (уперше згадуєш)", R("\\ban? \\w+"), 1],
            ["the (уже відоме)", R("\\bthe \\w+"), 2]
        ],
        sample: "Yesterday I saw a dog in the park. The dog was very small and dirty. I gave it an apple, but the dog didn't eat it. Then a woman came and took the dog home."
    },
    "zero-article": {
        p: "Розкажи про свої смаки: що любиш їсти, у що грати, яку музику слухати. 4 речення без зайвих артиклів.",
        min: 4,
        checks: [
            ["like / love / enjoy / hate / play", R("\\b(like|love|enjoy|hate|play|prefer)\\b"), 2],
            ["без the перед спортом, їжею, музикою, предметами", R("\\bthe (football|basketball|tennis|volleyball|chess|music|breakfast|lunch|dinner|english|maths|history|pizza|pasta|sport|art)\\b"), 0, 0]
        ],
        sample: "I love pizza and ice cream. I play football on Sundays. I listen to rock music every day. My favourite subject is English."
    },
    "possessive-pronouns": {
        p: "Ти з другом розбираєте речі після поїздки. 4 речення: чиє що (mine, yours, his, hers…).",
        min: 4,
        checks: [
            ["mine, yours, his, hers, ours, theirs", R("\\b(mine|yours|his|hers|ours|theirs)\\b"), 3]
        ],
        sample: "This blue towel is mine. Is the black cap yours? The red bag is Ira's, so it's hers. These phones aren't ours, they are theirs."
    },
    "reflexive": {
        p: "Що ти зробив сам, без допомоги? 4 речення з myself, herself, ourselves…",
        min: 4,
        checks: [
            ["myself, himself, herself, ourselves…", R("\\b(myself|yourself|himself|herself|itself|ourselves|yourselves|themselves)\\b"), 3]
        ],
        sample: "I made breakfast myself today. My sister cut her hair herself. We painted the room ourselves. My little brother taught himself to swim."
    },
    "must-have-to": {
        p: "Напиши правила своєї школи або дому: 5 речень з must / have to.",
        min: 5,
        checks: [
            ["must, have to, has to, had to", R("\\b(must|have to|has to|had to)\\b"), 4]
        ],
        sample: "At our school we have to wear a uniform. We must be on time. We have to turn off our phones in lessons. My brother has to walk the dog every morning. I must tidy my room on Saturdays."
    },
    "mustnt-dont-have-to": {
        p: "Правила басейну або табору: 2 заборони (mustn't) і 2 речі, які не обов'язкові (don't have to).",
        min: 4,
        checks: [
            ["mustn't — заборона", R("\\bmustn't\\b|\\bmust not\\b"), 2],
            ["don't / doesn't have to — не обов'язково", R("\\b(don't|doesn't|do not|does not) have to\\b"), 2]
        ],
        sample: "You mustn't run near the pool. You mustn't eat in the water. You don't have to bring a towel, we have them. You don't have to swim if you don't want to."
    },
    "should": {
        p: "Твій друг хоче краще вчитися. Дай йому 5 порад з should / shouldn't.",
        min: 5,
        checks: [
            ["should", R("\\bshould\\b"), 3],
            ["shouldn't", R("\\bshouldn't\\b|\\bshould not\\b"), 1]
        ],
        sample: "You should sleep at least eight hours. You should do your homework before dinner. You shouldn't play games late at night. You should ask the teacher if you don't understand. You shouldn't study with music on."
    },
    "can-could": {
        p: "Що ти вмів і не вмів у дитинстві? 3 речення з could / couldn't і 1 ввічливе прохання Could you…?",
        min: 4,
        checks: [
            ["could / couldn't (минуле вміння)", R("\\b(could|couldn't)\\b"), 3],
            ["ввічливе прохання Could you…?", R("\\bcould you\\b[^.!?]*\\?"), 1]
        ],
        sample: "When I was five, I could swim. I couldn't read until I was six. My brother could ride a bike at four. Could you help me with my English homework, please?"
    },
    "may-might": {
        p: "Що може статися на вихідних? 4 речення з may / might — ти ще не впевнений.",
        min: 4,
        checks: [
            ["may / might", R("\\b(may|might)\\b"), 3]
        ],
        sample: "This weekend I might go to the cinema. It may rain on Saturday. My cousins might visit us. We may have a barbecue if it's sunny."
    },
    "prep-movement": {
        p: "Опиши дорогу від дому до школи: 4 речення з прийменниками руху (along, across, past, into…).",
        min: 4,
        checks: [
            ["прийменники руху", R("\\b(along|across|past|into|out of|through|up|down|over|around|towards)\\b"), 3]
        ],
        sample: "I go out of my house and walk along the street. I go across the road at the traffic lights. Then I walk past a big supermarket. I go through the park and into the school."
    },
    "question-forms": {
        p: "Напиши 5 питань до свого улюбленого співака, спортсмена чи блогера.",
        min: 5,
        checks: [
            ["5 питань зі знаком ?", R("\\?"), 5],
            ["допоміжні дієслова (do, did, are, have, can…)", R("\\b(do|does|did|are|is|were|was|have|has|can|will|would)\\b"), 3]
        ],
        sample: "When did you start singing? Who is your favourite musician? How many hours do you practise every day? Have you ever been to Ukraine? What will your next song be about?"
    },
    "word-order": {
        p: "Розкажи про свої вихідні в 5 реченнях за схемою: хто + що робить + що + де + коли.",
        min: 5,
        checks: [
            ["час у кінці речення (on Sunday, every…, at the weekend…)", R("\\b(on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?|every \\w+|at the weekend|on the weekend|in the (morning|afternoon|evening)|yesterday|last \\w+)[.!]"), 2]
        ],
        sample: "I play football in the park on Saturday. My sister reads books in her room every evening. We visit our grandma in the village on Sunday. My dad cooks pancakes in the morning. I watched a film with my friends yesterday."
    },

    // ---------- B1 ----------
    "present-perfect-continuous": {
        p: "Чим ти займаєшся вже довгий час? 4 речення з have been + -ing і for / since.",
        min: 4,
        checks: [
            ["have / has been + -ing", R("\\b(have|has|'ve|'s) been \\w+ing\\b"), 3],
            ["for або since", R("\\b(for|since)\\b"), 2]
        ],
        sample: "I have been learning English for six years. I've been playing the guitar since I was ten. My sister has been dancing for three years. We have been living in this flat since 2020."
    },
    "past-perfect": {
        p: "Розкажи історію про невдалий ранок: що вже сталося до того, як…? 4 речення з had + V3.",
        min: 4,
        checks: [
            ["had + V3", R("\\b(had|'d|hadn't) (already |just |never |not )?" + V3 + "\\b"), 2],
            ["when, before, after або by the time", R("\\b(when|before|after|by the time)\\b"), 1]
        ],
        sample: "When I woke up, my alarm hadn't rung. My brother had already eaten all the cereal. When I got to the bus stop, the bus had left. By the time I arrived at school, the lesson had started."
    },
    "future-continuous": {
        p: "Що ти робитимеш завтра о 8:00, 12:00, 16:00 і 20:00? 4 речення з will be + -ing.",
        min: 4,
        checks: [
            ["will be + -ing", R("\\b(will|'ll|won't) be \\w+ing\\b"), 3]
        ],
        sample: "At 8 am tomorrow I will be having breakfast. At noon I will be sitting in a maths lesson. At 4 pm I'll be playing football. At 8 pm I will be doing my homework."
    },
    "stative-verbs": {
        p: "Напиши 4 речення про свої думки й почуття (know, like, want, need, believe…) — без -ing!",
        min: 4,
        checks: [
            ["дієслова стану", R("\\b(know|knows|like|likes|love|loves|hate|hates|want|wants|need|needs|believe|believes|understand|understands|prefer|prefers|remember|seem|seems|own|belong|belongs|mean|means)\\b"), 3],
            ["без форми -ing у дієсловах стану", R("\\b" + BE + " (knowing|liking|wanting|needing|believing|understanding|loving|hating|preferring|remembering|owning|belonging)\\b"), 0, 0]
        ],
        sample: "I know a lot about space. I want to visit Japan one day. I don't understand chemistry very well. I believe that people are kind."
    },
    "gerund": {
        p: "Що ти любиш і не любиш робити? 5 речень з -ing (I enjoy reading…).",
        min: 5,
        checks: [
            ["дієслово / прийменник + -ing (enjoy reading, good at drawing…)", R("\\b(enjoy|enjoys|like|likes|love|loves|hate|hates|mind|finish|stop|avoid|good at|bad at|interested in|afraid of|keen on|fond of|tired of|instead of|about)\\s+\\w+ing\\b"), 3]
        ],
        sample: "I enjoy drawing comics. I'm good at playing chess. I hate getting up early. I'm interested in learning Japanese. Swimming is my favourite sport."
    },
    "infinitive": {
        p: "Які в тебе цілі? 4 речення з want / hope / plan / decide + to.",
        min: 4,
        checks: [
            ["дієслово + to + дієслово", R("\\b(want|wants|hope|hopes|plan|plans|decided|decide|would like|'d like|need|needs|learn|learning|promise|promised|try|trying|going)\\s+to\\s+\\w+"), 3]
        ],
        sample: "I want to become a programmer. I hope to visit London next year. I've decided to read more books. I'm learning to cook."
    },
    "gerund-vs-infinitive": {
        p: "4 речення: 2 з дієсловами + -ing (enjoy, avoid, finish…) і 2 з дієсловами + to (want, decide, hope…).",
        min: 4,
        checks: [
            ["дієслово + -ing", R("\\b(enjoy|enjoys|avoid|avoids|finish|finished|mind|keep|kept|suggest|suggested|practise|practice|stop|stopped|miss)\\s+\\w+ing\\b"), 2],
            ["дієслово + to", R("\\b(want|wants|decide|decided|hope|hopes|plan|plans|agree|agreed|refuse|refused|promise|promised|forget|forgot|learn|learned|learnt)\\s+to\\s+\\w+"), 2]
        ],
        sample: "I enjoy listening to podcasts. I always avoid eating fast food. Last year I decided to start running. I hope to run a marathon one day."
    },
    "phrasal-verbs": {
        p: "Опиши свій ранок, використавши 4 фразові дієслова (wake up, get up, put on, turn off…).",
        min: 4,
        checks: [
            ["фразові дієслова", R("\\b(wake|woke|get|got|put|turn|turned|switch|switched|pick|picked|look|looked|go|went|come|came|find|found|give|gave|take|took|hurry|calm|set|run|ran|throw|threw|try|tried|hang|hung|sit|sat|stand|stood)( \\w+)? (up|on|off|out|for|after|down|away|back|in)\\b"), 4]
        ],
        sample: "I wake up at seven and get up at once. I put on my school uniform. I turn off the light and pick up my bag. Then I look for my keys."
    },
    "would": {
        p: "Яким був би твій ідеальний день? 4 речення з would.",
        min: 4,
        checks: [
            ["would / 'd", R("\\b(would|'d|wouldn't)\\b"), 3]
        ],
        sample: "On my perfect day I would sleep until ten. I would have pancakes for breakfast. Then I would go to the beach with my friends. In the evening we'd watch a film."
    },
    "modal-deduction": {
        p: "Уяви незнайомця на фото. Хто він? 4 здогадки з must / might / can't.",
        min: 4,
        checks: [
            ["must / might / may / could / can't + be", R("\\b(must|might|may|could|can't) be\\b"), 3],
            ["must (упевнений)", R("\\bmust\\b"), 1],
            ["can't (упевнений, що ні)", R("\\bcan't\\b"), 1]
        ],
        sample: "The man is wearing a white coat, so he must be a doctor. He might be about forty. He can't be poor, because he has an expensive watch. He could be from Italy."
    },
    "few-little": {
        p: "Опиши свій вільний час: 4 речення з a few / few / a little / little.",
        min: 4,
        checks: [
            ["a few, few, a little, little", R("\\b(a few|few|a little|little)\\b"), 3]
        ],
        sample: "I have a few close friends. We have little free time during exams. I usually read a little before bed. Few people in my class like chess."
    },
    "each-every-both": {
        p: "Порівняй двох друзів чи двох вчителів: 4 речення з both / either / neither / each / every.",
        min: 4,
        checks: [
            ["both, either, neither, each, every", R("\\b(both|either|neither|each|every)\\b"), 3]
        ],
        sample: "Both my friends love football. Neither of them likes maths. Each of them has a dog. I see them every day."
    },
    "indefinite-pronouns": {
        p: "Уяви, що ти один удома і нудьгуєш. 4 речення з somebody, nothing, anywhere, everything…",
        min: 4,
        checks: [
            ["some- / any- / no- / every- + body / one / thing / where", R("\\b(some|any|no|every)(body|one|thing|where)\\b"), 4]
        ],
        sample: "Nobody is at home. There is nothing on TV. I can't find anything to eat. I want to go somewhere fun with someone."
    },
    "relative-pronouns": {
        p: "Дай визначення 4 речам або людям за зразком: «A teacher is a person who…».",
        min: 4,
        checks: [
            ["who, which, that, where, whose", R("\\b(who|which|that|where|whose)\\b"), 4]
        ],
        sample: "A teacher is a person who helps students learn. A library is a place where you can read books. A fridge is a machine which keeps food cold. An orphan is a child whose parents have died."
    },
    "relative-clauses": {
        p: "Розкажи про свою родину: 3 речення з додатковою інформацією через кому (My sister, who…, …).",
        min: 3,
        checks: [
            ["кома + who / which / whose / where", R(",\\s*(who|which|whose|where)\\b"), 2]
        ],
        sample: "My sister, who is 17, wants to be a doctor. Our flat, which is on the fifth floor, has a great view. My grandpa, whose dog is called Barsik, lives in a village."
    },
    "too-enough": {
        p: "Чому ти можеш або не можеш щось зробити? 4 речення з too / enough.",
        min: 4,
        checks: [
            ["too + прикметник", R("\\btoo \\w+"), 1],
            ["enough", R("\\benough\\b"), 1]
        ],
        sample: "I'm too young to drive a car. I'm old enough to stay at home alone. This jacket is too small for me. I don't have enough money for a new phone."
    },
    "so-such": {
        p: "Опиши найкращу поїздку чи концерт: 4 речення з so / such.",
        min: 4,
        checks: [
            ["so + прикметник", R("\\bso (\\w+)\\b"), 1],
            ["such (a) + іменник", R("\\bsuch (a |an )?\\w+"), 1]
        ],
        sample: "The concert was so loud! It was such an amazing night. The singer was so good that we danced all evening. They are such talented musicians."
    },
    "ed-ing-adjectives": {
        p: "Опиши фільм, який ти бачив, і свої почуття: 4 речення з прикметниками на -ed та -ing.",
        min: 4,
        checks: [
            ["-ing (яке щось)", R("\\b(boring|interesting|exciting|amazing|surprising|tiring|frightening|confusing|disappointing|relaxing|annoying|embarrassing|shocking|terrifying|fascinating|amusing)\\b"), 1],
            ["-ed (як я почуваюся)", R("\\b(bored|interested|excited|amazed|surprised|tired|frightened|confused|disappointed|relaxed|annoyed|embarrassed|shocked|terrified|fascinated|amused|scared|worried)\\b"), 1]
        ],
        sample: "Last week I watched a horror film. It was really frightening and I was terrified. The ending was surprising. But my sister was bored because she thought it was boring."
    },
    "adjective-order": {
        p: "Опиши 3 речі зі своєї кімнати чи гардероба, використавши 2–3 прикметники перед іменником.",
        min: 3,
        checks: [
            ["2 або більше прикметники перед іменником", R("\\b(a|an|my|the|two|some)( (beautiful|lovely|nice|ugly|cool|funny|cute|comfortable|big|small|little|huge|tiny|long|short|tall|old|new|young|round|square|red|blue|green|yellow|black|white|grey|brown|pink|purple|orange|ukrainian|italian|japanese|american|wooden|leather|cotton|woollen|plastic|metal|soft|warm)){2,}\\b"), 2]
        ],
        sample: "I have a lovely little black cat. My favourite clothes are my old blue jeans. On my desk there is a small round wooden lamp."
    },
    "for-since-during": {
        p: "Розкажи про свої хобі й звички: 4 речення з for / since / during.",
        min: 4,
        checks: [
            ["for + період", R("\\bfor (\\w+ )?(years?|months?|weeks?|days?|hours?|minutes?|a long time|ages)\\b"), 1],
            ["since + точка початку", R("\\bsince\\b"), 1],
            ["during", R("\\bduring\\b"), 1]
        ],
        sample: "I have played tennis for three years. I've known my best friend since first grade. I never use my phone during lessons. I read for an hour every evening."
    },
    "by-until": {
        p: "Твій розклад на тиждень: 4 речення з by / until.",
        min: 4,
        checks: [
            ["by (не пізніше ніж)", R("\\bby (\\d|monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|tonight|the end|then|next)"), 1],
            ["until / till (аж до)", R("\\b(until|till)\\b"), 1]
        ],
        sample: "I must finish my project by Friday. I have lessons until 2 pm. I'll be home by 5 o'clock. On Saturday I'll sleep until ten."
    },
    "adjective-preposition": {
        p: "5 речень про себе з прикметник + прийменник (good at, afraid of, interested in…).",
        min: 5,
        checks: [
            ["прикметник + прийменник", R("\\b(good at|bad at|interested in|afraid of|proud of|tired of|scared of|angry with|angry about|different from|similar to|famous for|married to|keen on|fond of|excited about|worried about|nervous about|bored with|full of|responsible for|kind to)\\b"), 4]
        ],
        sample: "I'm good at maths but bad at drawing. I'm interested in space. I'm afraid of spiders. My parents are proud of me. I'm tired of rainy weather."
    },
    "verb-preposition": {
        p: "Опиши свій вечір: 5 речень з дієслово + прийменник (listen to, wait for, think about…).",
        min: 5,
        checks: [
            ["дієслово + прийменник", R("\\b(listen|listened|listening|wait|waited|waiting|look|looked|looking|think|thought|thinking|dream|dreamt|dreamed|talk|talked|talking|depend|depends|believe|believes|agree|agreed|belong|belongs|pay|paid|ask|asked|worry|worried|laugh|laughed|apply|arrive|arrived) (to|for|at|about|on|in|with|of)\\b"), 4]
        ],
        sample: "In the evening I listen to music. I talk to my friends online. Sometimes I wait for my dad to come home. I think about my plans for tomorrow. Before sleeping I look at the stars."
    },
    "zero-conditional": {
        p: "4 факти про себе або природу за схемою If + Present, Present.",
        min: 4,
        checks: [
            ["if", R("\\bif\\b"), 3],
            ["без will у реченнях з if", R("\\bif\\b[^.!?]*\\b(will|'ll)\\b"), 0, 0]
        ],
        sample: "If I eat too much, I feel sick. If you heat water to 100 degrees, it boils. If it rains, the grass gets wet. If I don't sleep enough, I'm tired at school."
    },
    "first-conditional": {
        p: "Що станеться, якщо…? 4 речення: If + Present Simple, will…",
        min: 4,
        checks: [
            ["if … will / 'll / won't", R("\\bif\\b[^.!?]*\\b(will|'ll|won't)\\b"), 3],
            ["без will відразу після if", R("\\bif \\w+ (will|'ll)\\b"), 0, 0]
        ],
        sample: "If it is sunny tomorrow, we will go to the beach. If I pass the exam, my parents will be happy. If you don't hurry, you'll miss the bus. If we have time, we'll watch a film."
    },
    "second-conditional": {
        p: "Що б ти зробив, якби був невидимим, мільйонером чи директором школи? 4 речення.",
        min: 4,
        checks: [
            ["if … would", R("\\bif\\b[^.!?]*\\b(would|'d|wouldn't|could)\\b"), 3],
            ["без would відразу після if", R("\\bif \\w+ (would|'d)\\b"), 0, 0]
        ],
        sample: "If I were a millionaire, I would buy a house by the sea. If I had a lot of money, I'd help animals. If I were the head teacher, there would be no homework. If I could fly, I would visit every country."
    },
    "third-conditional": {
        p: "Згадай ситуацію з минулого: що було б інакше? 3 речення з If + had + V3, would have + V3.",
        min: 3,
        checks: [
            ["If + had + V3", R("\\bif \\w+ (had|'d) (not )?" + V3), 2],
            ["would have / could have + V3", R("\\b(would|wouldn't|could|might)( not)? have " + V3), 2]
        ],
        sample: "If I had studied more, I would have passed the test. If we had left earlier, we wouldn't have missed the train. If it hadn't rained, we would have played football."
    },
    "unless": {
        p: "4 попередження чи умови з unless.",
        min: 4,
        checks: [
            ["unless", R("\\bunless\\b"), 3]
        ],
        sample: "You won't pass the test unless you study. Don't call me unless it's important. I won't go to the party unless you come. We'll be late unless we leave now."
    },
    "when-if": {
        p: "Твої плани: 2 речення з When… (точно станеться) і 2 з If… (можливо).",
        min: 4,
        checks: [
            ["when", R("\\bwhen\\b"), 2],
            ["if", R("\\bif\\b"), 2],
            ["без will відразу після when / if", R("\\b(when|if) \\w+ (will|'ll)\\b"), 0, 0]
        ],
        sample: "When I finish school, I will study IT. When I get home today, I'll call my grandma. If I win the competition, I will buy a new bike. If it snows tomorrow, we'll go skiing."
    },
    "question-tags": {
        p: "5 речень з розділовими питаннями, ніби ти перевіряєш факти про друга.",
        min: 5,
        checks: [
            ["хвостик: …, isn't he? / …, don't you?", R(", (isn't|aren't|wasn't|weren't|don't|doesn't|didn't|haven't|hasn't|won't|can't|couldn't|shouldn't|is|are|was|were|do|does|did|have|has|will|can|shall) (he|she|it|they|you|we|i|there)\\?"), 4]
        ],
        sample: "You're 14, aren't you? You live near the park, don't you? You didn't go to the party, did you? Your sister can speak French, can't she? You haven't seen this film, have you?"
    },
    "indirect-questions": {
        p: "Ти в новому місті. 4 ввічливі питання: Could you tell me… / Do you know…",
        min: 4,
        checks: [
            ["ввічливий початок (Could you tell me, Do you know…)", R("\\b(could you tell me|can you tell me|do you know|i wonder|would you mind telling me|do you have any idea)\\b"), 3],
            ["прямий порядок слів після вступу (where the station is)", R("\\b(know|tell me|wonder) (where|what|when|how|why|who) (is|are|does|do|did|can)\\b"), 0, 0]
        ],
        sample: "Could you tell me where the station is? Do you know what time the museum opens? Can you tell me how much a ticket costs? Do you know if there is a pharmacy near here?"
    },
    "passive": {
        p: "Опиши, як роблять піцу або як збудували щось відоме. 4 речення в пасиві.",
        min: 4,
        checks: [
            ["be + V3 (is made, was built…)", R("\\b(is|are|was|were|be|been) (\\w+ed|made|built|written|taken|eaten|cut|put|sold|found|given|known|seen|done|spoken|grown|baked|served|mixed|added|painted|invented)\\b"), 3]
        ],
        sample: "First, the dough is made from flour and water. Then tomato sauce is added. The pizza is covered with cheese. Finally, it is baked in a hot oven."
    },
    "reported-speech": {
        p: "Перекажи розмову з другом або вчителем: 4 речення з said / told / asked.",
        min: 4,
        checks: [
            ["said, told, asked", R("\\b(said|told|asked)\\b"), 3],
            ["зсув часу (was, would, could, had…)", R("\\b(was|were|would|could|had|wanted|liked|lived|didn't)\\b"), 2]
        ],
        sample: "My friend said that she was tired. She told me that she had a lot of homework. I asked her if she wanted to go for a walk. She said she would call me later."
    },
    "used-to": {
        p: "Що ти робив у дитинстві, а тепер ні? 4 речення з used to / didn't use to.",
        min: 4,
        checks: [
            ["used to", R("\\bused to\\b"), 2],
            ["didn't use to", R("\\b(didn't|did not) use to\\b"), 1]
        ],
        sample: "When I was little, I used to watch cartoons every day. I used to be afraid of the dark. I didn't use to like vegetables. My brother used to have long hair."
    },
    "be-used-to": {
        p: "До чого ти вже звик, а до чого ще звикаєш? 4 речення з be used to / get used to.",
        min: 4,
        checks: [
            ["be / get used to + -ing або іменник", R("\\b(am|is|are|'m|'s|'re|was|were|get|getting|got|gets)( not)? used to \\w+"), 3]
        ],
        sample: "I'm used to getting up early. I'm not used to the cold weather here. I'm getting used to my new school. My dad got used to driving on the left in England."
    },
    "conjunctions": {
        p: "5 речень про свою школу: з'єднай думки словами and, but, so, because, although.",
        min: 5,
        checks: [
            ["because / although / though", R("\\b(because|although|though)\\b"), 2],
            ["but / so", R("\\b(but|so)\\b"), 2]
        ],
        sample: "I like my school because the teachers are kind. The building is old, but it is very cosy. Although maths is difficult, I try hard. We have a big library, so I read a lot. I'm often tired, but I'm happy."
    },
    "linking-words": {
        p: "Короткий текст «За і проти соцмереж» (5–6 речень) зі словами firstly, however, also, finally, in my opinion.",
        min: 5,
        checks: [
            ["слова-зв'язки", R("\\b(firstly|first of all|secondly|however|moreover|also|finally|in my opinion|on the other hand|in conclusion|therefore|as a result|for example)\\b"), 4]
        ],
        sample: "Social media has advantages and disadvantages. Firstly, it helps us stay in touch with friends. It is also a good place to learn new things. However, people spend too much time online. Moreover, there is a lot of fake news. In my opinion, social media is useful if we use it carefully."
    },
    "both-neither": {
        p: "Порівняй себе і свого друга: 4 речення з both … and / neither … nor / either … or.",
        min: 4,
        checks: [
            ["both … and", R("\\bboth\\b[^.!?]*\\band\\b"), 1],
            ["neither … nor або either … or", R("\\bneither\\b[^.!?]*\\bnor\\b|\\beither\\b[^.!?]*\\bor\\b"), 1]
        ],
        sample: "Both Max and I love basketball. Neither he nor I like early mornings. We usually play either football or video games after school. Both of us want to be programmers."
    },
    "so-do-i": {
        p: "Діалог із 4 реплік: твій друг щось каже — ти відповідаєш So do I / Neither can I…",
        min: 4,
        checks: [
            ["So / Neither + допоміжне + I", R("\\b(so|neither|nor) (am|is|are|do|does|did|have|has|can|was|were|will|would|could) i\\b"), 3]
        ],
        sample: "— I love pizza. — So do I! — I can't swim very well. — Neither can I. — I went to the cinema yesterday. — So did I! — I'm not tired. — Neither am I."
    }
    };
})();

window.GRAMMAR_WRITING = GRAMMAR_WRITING;
