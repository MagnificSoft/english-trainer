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
