// Vocabulary, level B1. Format: see words-a1.js.

var WORDS = window.WORDS || [];
window.WORDS = WORDS;
window.W = window.W || function (lvl, topic, data) {
    data.split(";").map(s => s.trim()).filter(Boolean).forEach(entry => {
        const [en, uk, forms] = entry.split("|").map(s => s.trim());
        WORDS.push({ en, uk, lvl, topic, forms: forms || "" });
    });
};

W("B1", "Education · Освіта",
"education|освіта;knowledge|знання;university|університет;college|коледж;course|курс;" +
"research|дослідження;project|проєкт;essay|есе, твір;grade|оцінка, клас (амер.);result|результат;" +
"certificate|сертифікат;diploma|диплом;skill|навичка;ability|здібність;talent|талант;progress|прогрес;" +
"revise|повторювати (до іспиту);memorise|запам'ятовувати;concentrate|зосереджуватися;attend|відвідувати;" +
"graduate|випускник, закінчувати навчання;" +
"assignment|завдання;presentation|презентація;discussion|обговорення;opinion|думка;argument|аргумент, суперечка;" +
"fact|факт;topic|тема;subject|предмет, тема;vocabulary|словниковий запас;grammar|граматика;" +
"pronunciation|вимова;translate|перекладати;translation|переклад;native speaker|носій мови;fluently|вільно;" +
"cheat|списувати;fail an exam|провалити іспит;pass an exam|скласти іспит;tutor|репетитор;online course|онлайн-курс");

W("B1", "Work & careers · Робота і кар'єра",
"employer|роботодавець;unemployed|безробітний;apply for|подавати заявку;application|заява, застосунок;CV|резюме;" +
"qualification|кваліфікація;responsibility|відповідальність;deadline|дедлайн;task|завдання;goal|мета;achieve|досягати;" +
"achievement|досягнення;succeed|мати успіх;success|успіх;successful|успішний;failure|невдача;promotion|підвищення;" +
"retire|виходити на пенсію;training|навчання, тренування;contract|контракт;customer service|обслуговування клієнтів;" +
"product|продукт;service|послуга;" +
"advertise|рекламувати;advertisement|реклама;team|команда;teamwork|командна робота;leader|лідер;" +
"organise|організовувати;manage|керувати, впоратися;staff|персонал;" +
"workplace|робоче місце;startup|стартап");

W("B1", "Environment · Довкілля",
"environment|довкілля;pollution|забруднення;pollute|забруднювати;climate|клімат;climate change|зміна клімату;" +
"global warming|глобальне потепління;energy|енергія;solar energy|сонячна енергія;" +
"wind power|вітрова енергія;oil|нафта;plastic|пластик;waste|відходи;rubbish|сміття;" +
"recycling|переробка;reuse|повторно використовувати;reduce|зменшувати;protect|захищати;protection|захист;" +
"endangered|під загрозою зникнення;species|вид (тварин);extinct|вимерлий;wildlife|дика природа;" +
"rainforest|тропічний ліс;desert|пустеля;ocean|океан;earth|Земля, земля;planet|планета;flood|повінь;" +
"earthquake|землетрус;volcano|вулкан;natural disaster|стихійне лихо;temperature|температура;" +
"environmentally friendly|екологічний;organic|органічний;nature reserve|заповідник;cut down|вирубувати;" +
"electricity|електрика;save energy|заощаджувати енергію");

W("B1", "Media & news · Медіа і новини",
"media|медіа;news|новини;article|стаття;headline|заголовок;journalist|журналіст;reporter|репортер;interview|інтерв'ю;" +
"programme|програма, передача;channel|канал;advert|реклама (ролик);" +
"subscribe|підписуватися;subscriber|підписник;influencer|інфлюенсер;content|контент;viral|вірусний;trend|тренд;" +
"comment|коментар;review|відгук, рецензія;rumour|чутка;fake news|фейкові новини;source|джерело;information|інформація;" +
"announce|оголошувати;announcement|оголошення;publish|публікувати;event|подія;" +
"celebrity|знаменитість;privacy|приватність;mention|згадувати");

W("B1", "Science & technology · Наука і технології",
"science|наука;scientist|науковець;experiment|експеримент;laboratory|лабораторія;invent|винаходити;invention|винахід;" +
"inventor|винахідник;discover|відкривати;discovery|відкриття;technology|технологія;device|пристрій;gadget|ґаджет;" +
"software|програмне забезпечення;program|програма, програмувати;code|код;" +
"artificial intelligence|штучний інтелект;data|дані;virtual reality|віртуальна реальність;space|космос;rocket|ракета;" +
"astronaut|астронавт;electronic|електронний;network|мережа;" +
"connection|з'єднання;develop|розробляти, розвивати;development|розвиток;improve|покращувати;" +
"improvement|покращення;" +
"medicine|медицина;cure|ліки, вилікувати;vaccine|вакцина;" +
"security|безпека;hacker|хакер;virus|вірус;online safety|безпека в інтернеті;screen time|час біля екрана");

W("B1", "Relationships · Стосунки",
"relationship|стосунки;friendship|дружба;relative|родич;partner|партнер;boyfriend|хлопець (стосунки);girlfriend|дівчина (стосунки);" +
"couple|пара;wedding|весілля;marry|одружуватися;married|одружений;divorced|розлучений;single|неодружений, самотній;" +
"date|побачення;fall in love|закохатися;break up|розійтися;get on with|ладнати з;argue|сваритися;quarrel|сварка;" +
"apologise|вибачатися;forgive|пробачати;trust|довіра, довіряти;respect|повага, поважати;support|підтримка, підтримувати;" +
"advice|порада;advise|радити;share|ділитися;secret|таємниця;promise|обіцянка;gossip|плітки;bully|кривдник, цькувати;" +
"bullying|цькування, булінг;peer pressure|тиск однолітків;get to know|познайомитися ближче;keep in touch|підтримувати зв'язок;" +
"make friends|заводити друзів;generation|покоління;childhood|дитинство;adulthood|дорослість;teenage|підлітковий");

W("B1", "Health & lifestyle · Здоров'я і спосіб життя",
"lifestyle|спосіб життя;habit|звичка;balanced diet|збалансоване харчування;vitamin|вітамін;" +
"calorie|калорія;sleep|сон;stressful|стресовий;mental health|психічне здоров'я;physical|фізичний;" +
"energy|енергія;active|активний;workout|тренування;recover|одужувати;recovery|одужання;treatment|лікування;" +
"disease|хвороба;infection|інфекція;check-up|медогляд;" +
"hospital|лікарня;clinic|клініка;dentist|стоматолог;sore|що болить;bruise|синець;" +
"smoke|курити;smoking|куріння;alcohol|алкоголь;addicted|залежний;harmful|шкідливий;benefit|користь;" +
"relax|розслаблятися;meditation|медитація;breathe|дихати;breath|дихання");

W("B1", "Travel & places · Подорожі і місця",
"destination|пункт призначення;accommodation|житло (на час подорожі);tour|тур;" +
"guide|гід;landscape|ландшафт;scenery|краєвид;culture|культура;tradition|традиція;custom|звичай;local|місцевий;" +
"foreigner|іноземець;language barrier|мовний бар'єр;homesick|що сумує за домом;explore|досліджувати;" +
"journey|подорож;route|маршрут;transport|транспорт;public transport|громадський транспорт;connection|пересадка;" +
"customs|митниця;check in|реєструватися;check out|виписуватися;boarding pass|посадковий талон;jet lag|джетлаг;" +
"travel agent|турагент;historic|історичний;sights|пам'ятки;" +
"attraction|визначна пам'ятка;crowd|натовп;peaceful|спокійний;remote|віддалений;exotic|екзотичний");

W("B1", "Society & law · Суспільство і закон",
"society|суспільство;government|уряд;president|президент;politics|політика;election|вибори;vote|голосувати;" +
"citizen|громадянин;law|закон;rule|правило;rights|права;freedom|свобода;peace|мир;war|війна;army|армія;" +
"crime|злочин;criminal|злочинець;thief|злодій;steal|красти;police officer|поліцейський;" +
"fine|штраф;" +
"charity|благодійність;donate|жертвувати;" +
"poverty|бідність;homeless|безпритульний;equal|рівний;equality|рівність;community|громада;volunteer|волонтер;" +
"protest|протест;problem|проблема;solution|рішення;situation|ситуація;issue|питання, проблема");

W("B1", "Feelings & thinking · Почуття і мислення",
"amazed|вражений;anxious|тривожний;ashamed|що соромиться;confused|розгублений;delighted|у захваті;depressed|пригнічений;" +
"desperate|у відчаї;frightened|наляканий;furious|розлючений;grateful|вдячний;" +
"impressed|вражений;miserable|нещасний;stressed|у стресі;thrilled|у захваті;curious|допитливий;" +
"sensitive|чутливий;sensible|розсудливий;reliable|надійний;responsible|відповідальний;ambitious|амбітний;" +
"independent|незалежний;mature|зрілий;immature|незрілий;stubborn|упертий;modest|скромний;arrogant|зарозумілий;" +
"optimistic|оптимістичний;pessimistic|песимістичний;thoughtful|уважний, турботливий;determined|рішучий;" +
"emotional|емоційний;attitude|ставлення;personality|особистість;behaviour|поведінка;memory|пам'ять, спогад;" +
"idea|ідея;thought|думка;reason|причина;decision|рішення;choice|вибір;mind|розум;imagination|уява;" +
"realise|усвідомлювати;recognise|впізнавати;consider|розглядати;expect|очікувати;doubt|сумнів, сумніватися;" +
"suppose|припускати;intend|мати намір;wonder|цікавитися;regret|шкодувати;appreciate|цінувати");

W("B1", "Phrasal verbs · Фразові дієслова",
"give up|кидати (звичку), здаватися;find out|дізнаватися;look forward to|з нетерпінням чекати;put on|одягати;take off|знімати, злітати;" +
"turn up|робити гучніше, з'являтися;turn down|робити тихіше, відхиляти;set up|створювати, налаштовувати;carry on|продовжувати;" +
"go on|продовжувати, відбуватися;come back|повертатися;go out|виходити, гуляти;get back|повертатися;run out of|закінчуватися (запаси);" +
"look up|шукати (у словнику);make up|вигадувати, миритися;put off|відкладати;call back|передзвонити;fill in|заповнювати;" +
"grow up|дорослішати;hang out|тусуватися;show off|хизуватися;calm down|заспокоюватися;cheer up|підбадьорювати;" +
"come up with|придумати;get over|оговтатися;deal with|мати справу з;take part in|брати участь;work out|тренуватися, з'ясувати;" +
"throw away|викидати;put away|прибирати на місце;tidy up|прибирати;sort out|розібратися;go ahead|давай, починай;" +
"look out|обережно!;slow down|сповільнитися;speed up|прискорити;pick up|забрати, підвезти;drop off|висадити;" +
"break down|зламатися;get on|сідати (в транспорт);get off|виходити (з транспорту);hold on|зачекай;" +
"switch on|вмикати;switch off|вимикати;try on|приміряти;eat out|їсти поза домом;stay up|не лягати спати;wake up|прокидатися");

W("B1", "Verbs B1 · Дієслова B1",
"accept|приймати;achieve|досягати;affect|впливати;afford|могти собі дозволити;announce|оголошувати;appear|з'являтися;" +
"apply|подавати заявку, застосовувати;arrange|влаштовувати, домовлятися;attack|нападати;avoid|уникати;" +
"behave|поводитися;belong|належати;blame|звинувачувати;cause|спричиняти;celebrate|святкувати;" +
"communicate|спілкуватися;compete|змагатися;create|створювати;damage|пошкоджувати;" +
"defend|захищати;depend|залежати;deserve|заслуговувати;destroy|руйнувати;" +
"disappear|зникати;encourage|заохочувати;escape|втікати;" +
"experience|переживати, досвід;express|висловлювати;focus|зосереджуватися;" +
"ignore|ігнорувати;include|включати;increase|збільшувати;" +
"influence|впливати, вплив;inspire|надихати;" +
"mention|згадувати;" +
"own|володіти;persuade|переконувати;predict|передбачати;pretend|прикидатися;prevent|запобігати;" +
"publish|публікувати;quit|кидати, звільнятися;react|реагувати;" +
"refuse|відмовлятися;remind|нагадувати;remove|видаляти;replace|замінювати;" +
"respond|відповідати, реагувати;risk|ризикувати;scream|кричати (верещати);" +
"solve|розв'язувати;struggle|боротися, мати труднощі;suffer|страждати;" +
"survive|виживати;warn|попереджати;whisper|шепотіти");

W("B1", "Adjectives B1 · Прикметники B1",
"actual|справжній, фактичний;anxious|тривожний;" +
"available|доступний;aware|обізнаний;basic|базовий;brilliant|блискучий;complicated|складний;" +
"confident|впевнений;convenient|зручний;" +
"elderly|літній;" +
"familiar|знайомий;" +
"gentle|ніжний, лагідний;grateful|вдячний;" +
"independent|незалежний;intelligent|розумний;" +
"likely|ймовірний;" +
"negative|негативний;obvious|очевидний;ordinary|звичайний;original|оригінальний;" +
"personal|особистий;physical|фізичний;positive|позитивний;" +
"practical|практичний;professional|професійний;rare|рідкісний;reasonable|розумний (обґрунтований);" +
"recent|недавній;scary|страшний;" +
"suitable|придатний;typical|типовий;unique|унікальний;valuable|цінний;" +
"violent|жорстокий;whole|цілий;worth|вартий");

W("B1", "Linking & useful phrases · Зв'язки і корисні фрази",
"therefore|тому;moreover|крім того;in addition|до того ж;on the other hand|з іншого боку;" +
"despite|незважаючи на;in spite of|попри;" +
"as a result|у результаті;due to|через (завдяки);in conclusion|на завершення;to sum up|підсумовуючи;" +
"in my opinion|на мою думку;as far as I know|наскільки я знаю;apart from|окрім;according to|згідно з;" +
"in fact|насправді;such as|такий як;firstly|по-перше;secondly|по-друге;lastly|нарешті;" +
"eventually|зрештою;whether|чи;either|будь-який з двох;neither|жоден з двох;" +
"completely|повністю;definitely|безперечно;extremely|надзвичайно;" +
"hardly|ледве;mostly|здебільшого;obviously|очевидно;particularly|особливо;surprisingly|на диво;" +
"totally|цілком;absolutely|абсолютно;on purpose|навмисно;by accident|випадково;at least|принаймні;" +
"in general|загалом;in the end|зрештою;as soon as|щойно;as well|також;so far|поки що");

// --- Extra B1 topics (added later) ---

W("B1", "Make & do · Make і do",
"make a mistake|зробити помилку;make a decision|ухвалити рішення;make friends|заводити друзів;make money|заробляти гроші;" +
"make a noise|шуміти;make a plan|скласти план;make a phone call|зателефонувати;make an effort|докласти зусиль;" +
"make progress|робити прогрес;make sure|переконатися;make fun of|насміхатися;make up your mind|вирішити;" +
"make a difference|змінити ситуацію на краще;make an excuse|вигадати відмовку;make a wish|загадати бажання;" +
"do homework|робити домашку;do the shopping|робити покупки;do the dishes|мити посуд;do your best|старатися щосили;" +
"do sport|займатися спортом;do a favour|зробити послугу;do business|вести бізнес;do research|проводити дослідження;" +
"do well|досягати успіху;do badly|мати погані результати;do exercise|робити вправи;do nothing|нічого не робити;" +
"do harm|шкодити;do good|приносити користь;do your hair|робити зачіску");

W("B1", "Digital life · Цифрове життя",
"screenshot|знімок екрана;link|посилання;browser|браузер;settings|налаштування;cyberbullying|кібербулінг;" +
"block|блокувати;mute|вимикати звук;scroll|гортати;swipe|свайпати;hashtag|хештег;emoji|емодзі;meme|мем;" +
"streamer|стрімер;gamer|геймер;avatar|аватар;livestream|пряма трансляція;voice message|голосове повідомлення;" +
"group chat|груповий чат;spam|спам;scam|шахрайство;fake account|фейковий акаунт;two-factor authentication|двофакторна автентифікація;" +
"storage|пам'ять, сховище;cloud|хмара;device|пристрій;charge|заряджати;crash|зависати, падати (про програму);" +
"install|встановлювати;delete|видаляти;edit|редагувати;filter|фільтр;screen name|нікнейм;online friend|онлайн-друг;" +
"digital footprint|цифровий слід;tag|позначати (на фото);trending|популярний зараз;algorithm|алгоритм;video call|відеодзвінок");

W("B1", "Money & finance · Гроші та фінанси",
"budget|бюджет;debt|борг;loan|позика, кредит;tax|податок;bank account|банківський рахунок;savings|заощадження;" +
"invest|інвестувати;investment|інвестиція;interest|відсотки;cash machine|банкомат;pay back|повертати (гроші);" +
"withdraw|знімати (гроші);deposit|вносити, депозит;transfer|переказ;bill|рахунок (до сплати);fee|плата, внесок;" +
"rent|орендна плата;afford|дозволити собі;wealthy|заможний;value for money|вигідно за ціною;pocket|кишеня;" +
"income|дохід;profit|прибуток;expense|витрата;economy|економіка");

W("B1", "Housing · Житло",
"landlord|орендодавець;tenant|орендар;furnished|мебльований;unfurnished|без меблів;estate agent|рієлтор;" +
"block of flats|багатоквартирний будинок;detached house|окремий будинок;semi-detached house|будинок на дві сім'ї;" +
"studio flat|квартира-студія;property|нерухомість;mortgage|іпотека;move in|в'їжджати;move out|виїжджати;" +
"renovate|ремонтувати;decorate|оздоблювати;spacious|просторий;cramped|тісний;outskirts|околиці;view|вид з вікна;" +
"housewarming|новосілля");

W("B1", "Transport & roads · Транспорт і дороги",
"motorway|автомагістраль;petrol|бензин;petrol station|АЗС;speed limit|обмеження швидкості;seat belt|пасок безпеки;" +
"driving licence|посвідчення водія;rush hour|година пік;commute|їздити на роботу;commuter|той, хто їздить на роботу;" +
"fare|вартість проїзду;one-way street|вулиця з одностороннім рухом;pedestrian|пішохід;cyclist|велосипедист;" +
"bike lane|велодоріжка;parking ticket|штраф за паркування;breakdown|поломка;flat tyre|спущене колесо;" +
"overtake|обганяти;crash into|врізатися;vehicle|транспортний засіб;electric car|електромобіль;" +
"carriage|вагон;express train|експрес;sleeper train|нічний потяг;ferry|пором");

W("B1", "Idioms for teens · Ідіоми",
"piece of cake|дуже легко;break the ice|розрядити атмосферу;hit the books|сісти за навчання;under the weather|почуватися зле;" +
"once in a blue moon|дуже рідко;cost an arm and a leg|коштувати шалені гроші;over the moon|на сьомому небі;" +
"in a nutshell|коротко кажучи;on cloud nine|на сьомому небі від щастя;spill the beans|вибовкати секрет;" +
"call it a day|на сьогодні досить;better late than never|краще пізно, ніж ніколи;break a leg|ні пуху ні пера;" +
"get cold feet|злякатися в останню мить;hang in there|тримайся;it's raining cats and dogs|ллє як з відра;" +
"keep an eye on|наглядати за;let the cat out of the bag|видати таємницю;no pain, no gain|без праці нема й калачів;" +
"the last straw|остання крапля;time flies|час летить;bite off more than you can chew|братися за непосильне;" +
"see eye to eye|сходитися в думках;get the hang of|набити руку;on the same page|на одній хвилі");

W("B1", "Phrasal verbs extra · Ще фразові дієслова",
"bring up|виховувати, піднімати тему;catch up|наздоганяти;check in|реєструватися;come across|натрапити;count on|розраховувати на;" +
"cut down on|скорочувати;fall out|посваритися;fill up|наповнювати;get along|ладнати;get away|втекти;get through|пройти, впоратися;" +
"give back|повертати;go off|спрацювати (про будильник), зіпсуватися;go over|переглядати;hand out|роздавати;" +
"keep up with|встигати за;let down|підвести;look into|розслідувати;look through|переглядати;pass out|знепритомніти;" +
"point out|вказувати;put up with|терпіти;run into|випадково зустріти;set off|вирушати;stand out|вирізнятися;" +
"take after|бути схожим (на родича);take up|почати займатися;turn into|перетворюватися;turn out|виявлятися;" +
"warm up|розминатися;write down|записувати;zoom in|наближати");

W("B1", "Abstract nouns · Абстрактні іменники",
"advantage|перевага;disadvantage|недолік;aim|мета;amount|кількість;approach|підхід;aspect|аспект;balance|баланс;" +
"belief|переконання;challenge|виклик;chance|шанс;condition|умова, стан;consequence|наслідок;difference|різниця;" +
"difficulty|труднощі;effect|ефект;effort|зусилля;explanation|пояснення;feature|особливість;future|майбутнє;" +
"growth|зростання;importance|важливість;intention|намір;lack|брак, нестача;level|рівень;majority|більшість;" +
"minority|меншість;need|потреба;opportunity|можливість;past|минуле;pattern|візерунок, шаблон;possibility|можливість;" +
"pressure|тиск;purpose|мета, призначення;quality|якість;quantity|кількість;range|діапазон;rate|темп, рівень;" +
"role|роль;safety|безпека;sense|відчуття, сенс;strength|сила;structure|структура;truth|правда;value|цінність;" +
"variety|різноманітність;weakness|слабкість;wealth|багатство");

W("B1", "Verbs B1 extra · Ще дієслова B1",
"contain|містити;deny|заперечувати;divide|ділити;exist|існувати;expand|розширювати;gain|набирати, здобувати;" +
"identify|визначати;involve|залучати;maintain|підтримувати;obey|слухатися;obtain|отримувати;occur|траплятися;" +
"require|вимагати;reveal|розкривати;satisfy|задовольняти;select|обирати;separate|розділяти;supply|постачати;" +
"threaten|погрожувати;tolerate|терпіти;limit|обмежувати;handle|впоратися;force|змушувати;provide|надавати;" +
"produce|виробляти;adapt|пристосовуватися;admit|визнавати;approve|схвалювати;assume|припускати;attract|приваблювати;" +
"bother|турбувати;combine|поєднувати;confirm|підтверджувати;convince|переконувати;delay|затримувати;" +
"design|проєктувати;estimate|оцінювати;examine|оглядати;exchange|обмінюватися;hesitate|вагатися;" +
"interrupt|перебивати;investigate|розслідувати;organise|організовувати;overcome|долати|overcame, overcome;" +
"participate|брати участь;perform|виступати;postpone|відкладати;rely on|покладатися на;stress|наголошувати;" +
"forbid|забороняти|forbade, forbidden;swear|клястися|swore, sworn;undertake|братися|undertook, undertaken");

W("B1", "Adjectives B1 extra · Ще прикметники B1",
"accurate|точний;additional|додатковий;appropriate|доречний;broad|широкий;constant|постійний;crucial|вирішальний;" +
"current|поточний;efficient|ефективний;essential|суттєвий;evil|злий;exact|точний;extreme|екстремальний;" +
"financial|фінансовий;flexible|гнучкий;former|колишній;frequent|частий;general|загальний;genuine|справжній;" +
"global|глобальний;illegal|незаконний;immediate|негайний;individual|індивідуальний;legal|законний;limited|обмежений;" +
"logical|логічний;major|головний;minor|незначний;official|офіційний;particular|конкретний;permanent|постійний;" +
"previous|попередній;relevant|доречний;secure|захищений;severe|суворий;significant|значущий;temporary|тимчасовий;" +
"various|різноманітний;visible|видимий;awkward|незграбний, незручний;bizarre|дивний;cautious|обережний;" +
"competitive|конкурентний;consistent|послідовний;decent|пристойний;eager|що прагне;fragile|крихкий;" +
"impressive|вражаючий;inevitable|неминучий;outstanding|видатний;precise|точний;remarkable|видатний;" +
"rude|грубий;sustainable|сталий, екологічний;tense|напружений;thrilling|захопливий;tricky|каверзний");

W("B1", "Society & law extra · Суспільство і закон",
"rob|грабувати;robbery|пограбування;arrest|заарештувати;court|суд;judge|суддя;prison|в'язниця;punishment|покарання;" +
"witness|свідок;victim|потерпілий;guilty|винний;innocent|невинний;evidence|докази;neighbourhood watch|сусідська варта;" +
"human rights|права людини;democracy|демократія;parliament|парламент;mayor|мер;tax payer|платник податків;" +
"immigrant|іммігрант;refugee|біженець;tolerance|толерантність;discrimination|дискримінація;campaign|кампанія;" +
"petition|петиція;independence|незалежність;nation|нація;flag day|день прапора");

W("B1", "Science & nature extra · Наука і природа",
"hardware|апаратне забезпечення;theory|теорія;prove|доводити;measure|вимірювати;calculate|обчислювати;microscope|мікроскоп;" +
"chemical|хімічна речовина;satellite|супутник;engine|двигун;system|система;signal|сигнал;method|метод;" +
"greenhouse effect|парниковий ефект;coal|вугілля;gas|газ;fuel|паливо;habitat|середовище існування;drought|посуха;" +
"hurricane|ураган;carbon footprint|вуглецевий слід;resource|ресурс;atom|атом;cell|клітина;gravity|гравітація;" +
"oxygen|кисень;solar system|Сонячна система;galaxy|галактика;evolution|еволюція;fossil|скам'янілість;climate crisis|кліматична криза");

W("B1", "Linking extra · Ще слова-зв'язки",
"furthermore|більше того;nevertheless|проте;whereas|тоді як;approximately|приблизно;gradually|поступово;slightly|трохи;" +
"in contrast|на противагу;meanwhile|тим часом;afterwards|згодом;otherwise|інакше;consequently|отже;" +
"for instance|наприклад;in other words|іншими словами;as long as|за умови що;even though|хоча;" +
"on the whole|загалом;to be honest|чесно кажучи;in addition to|на додаток до;regardless of|незалежно від;thanks to|завдяки");

W("B1", "Food & eating out · Їжа і ресторани",
"flavour|смак;starter|закуска;main course|основна страва;side dish|гарнір;vegan|веган, веганський;gluten-free|без глютену;" +
"homemade|домашній;well-done|добре просмажений;rare|з кров'ю;medium|середньої просмаженості;sauce|соус;herbs|зелень, трави;" +
"spices|спеції;crunchy|хрусткий;creamy|вершковий;greasy|жирний;bland|прісний;mouth-watering|апетитний;" +
"book a table|забронювати столик;service charge|плата за обслуговування;leftovers|залишки їжі;" +
"street food|вулична їжа;food delivery|доставка їжі;nutritious|поживний;snack bar|закусочна");

W("B1", "Feelings & reactions · Почуття і реакції",
"I can't stand it|я цього терпіти не можу;I don't mind|я не проти;fed up with|набридло;keen on|захоплюватися;" +
"fond of|любити (когось/щось);scared to death|дуже наляканий;in a good mood|у гарному настрої;in a bad mood|у поганому настрої;" +
"lose your temper|втратити самовладання;cheer someone up|підбадьорити когось;burst into tears|розплакатися;" +
"burst out laughing|розреготатися;blush|червоніти;sigh|зітхати;panic|панікувати;relief|полегшення;" +
"sympathy|співчуття;empathy|емпатія;self-confidence|впевненість у собі;loneliness|самотність;" +
"envy|заздрість;excitement|хвилювання (радісне);frustration|розчарування, роздратування;gratitude|вдячність;happiness|щастя");

W("B1", "Free time & culture · Дозвілля і культура",
"exhibition|виставка;gallery|галерея;sculpture|скульптура;performance|виступ;audience|публіка;applause|оплески;" +
"rehearse|репетирувати;script|сценарій;subtitles|субтитри;sequel|продовження (фільму);bestseller|бестселер;" +
"fan fiction|фанфік;cosplay|косплей;escape room|квест-кімната;theme park|парк розваг;roller coaster|американські гірки;" +
"aquarium|акваріум;bowling|боулінг;karaoke|караоке;sleepover|ночівля в друзів;picnic|пікнік;campfire|вогнище;" +
"hobby group|гурток за інтересами;craft|ремесло;DIY|зроби сам");

// Teen slang and mildly rude expressions; no swear words, nothing sexual (audience is 13–15).
W("B1", "Slang & spicy words · Сленг і гострі слівця",
"awesome|офігенний, крутий;epic|епічний;lit|вогонь (дуже круто);dope|кльовий;sick|крутезний (сленг);legit|справжній, чесно;" +
"no way!|та ну! не може бути!;for real?|серйозно?;my bad|моя помилка, сорі;no worries|без проблем;whatever|байдуже, як скажеш;" +
"dude|чувак;bro|бро, братан;mate|друже (брит.);buddy|друзяка;chill out|заспокойся, розслабся;freak out|психувати, панікувати;" +
"mess up|накосячити;screw up|облажатися;it sucks|це відстій;lame|відстійний;cringe|крінж;cringy|кринжовий;gross|гидота, фу;" +
"yuck|фу, бе;weird|дивний;creepy|моторошний;nerd|ботан;geek|гік, задрот;loser|невдаха, лузер;show-off|хвалько;bossy|командирка, командир;" +
"crush|симпатія (закоханість);have a crush on|бути закоханим у;ghost|раптово зникнути, ігнорувати;flex|хизуватися;vibe|атмосфера, вайб;" +
"salty|ображений, кислий;sus|підозрілий;bruh|ну ти даєш;OMG|о боже;LOL|ржу;BRB|зараз повернусь;IDK|не знаю;TBH|чесно кажучи;" +
"BTW|до речі;GOAT|найкращий усіх часів;noob|нуб, новачок;spill the tea|розповідай плітки;no cap|без брехні, чесно;slay|розірвати (зробити круто);" +
"low-key|трохи, потай;FOMO|страх щось пропустити;binge-watch|дивитися серіал запоєм;hangry|злий від голоду;couch potato|лежень на дивані;" +
"party animal|тусовщик;buzzkill|той, хто псує настрій;shut up!|замовкни! / та ну!;get lost!|відчепися!;knock it off!|припини!;" +
"give me a break!|дай спокій!;you're kidding!|жартуєш!;big deal|велике діло;zone out|відключитися, замислитися;stressed out|на нервах;" +
"broke|на мілі (без грошей);wanna|хочу (want to);gonna|збираюся (going to);gotta|мушу (got to);kinda|якось, трохи;" +
"dumb|тупий;idiot|ідіот;jerk|придурок, нахаба;moody|примхливий;snob|сноб;drama queen|королева драми;" +
"lazybones|ледацюга;know-it-all|всезнайко;chatterbox|балакун;copycat|повторюшка;scaredy-cat|боягуз;teacher's pet|улюбленець учителя;" +
"awesome sauce|суперово;hype|ажіотаж, хайп;troll|троль;rage quit|кинути гру зі злості;clapback|гостра відповідь;roast|підколювати, жорстко жартувати");
