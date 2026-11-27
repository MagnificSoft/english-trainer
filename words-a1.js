// Vocabulary, level A1.
// W(level, topic, "english|ukrainian;english|ukrainian|forms;...")
// The optional third field holds irregular verb forms (V2, V3).

var WORDS = window.WORDS || [];
window.WORDS = WORDS;
window.W = window.W || function (lvl, topic, data) {
    data.split(";").map(s => s.trim()).filter(Boolean).forEach(entry => {
        const [en, uk, forms] = entry.split("|").map(s => s.trim());
        WORDS.push({ en, uk, lvl, topic, forms: forms || "" });
    });
};

W("A1", "Family & people · Сім'я і люди",
"mother|мама, мати;father|тато, батько;parents|батьки;brother|брат;sister|сестра;son|син;daughter|донька;" +
"grandmother|бабуся;grandfather|дідусь;grandparents|бабуся і дідусь;uncle|дядько;aunt|тітка;cousin|двоюрідний брат / сестра;" +
"baby|немовля;child|дитина;children|діти;boy|хлопчик;girl|дівчинка;man|чоловік;woman|жінка;people|люди;person|людина;" +
"friend|друг;best friend|найкращий друг;family|сім'я;husband|чоловік (у шлюбі);wife|дружина;neighbour|сусід;" +
"teenager|підліток;adult|дорослий;name|ім'я;surname|прізвище;birthday|день народження;age|вік;twin|близнюк;" +
"classmate|однокласник;guest|гість;mum|мама (розм.);dad|тато (розм.);kid|дитина (розм.)");

W("A1", "Body · Тіло",
"head|голова;face|обличчя;eye|око;ear|вухо;nose|ніс;mouth|рот;tooth|зуб;teeth|зуби;hair|волосся;lip|губа;" +
"neck|шия;shoulder|плече;arm|рука (від плеча);hand|кисть руки;finger|палець (руки);leg|нога;foot|ступня;feet|ступні;" +
"knee|коліно;toe|палець ноги;back|спина;stomach|живіт, шлунок;body|тіло;heart|серце;skin|шкіра;" +
"tongue|язик;nail|ніготь");

W("A1", "Colours & shapes · Кольори і форми",
"red|червоний;blue|синій;green|зелений;yellow|жовтий;black|чорний;white|білий;grey|сірий;brown|коричневий;" +
"orange|помаранчевий;pink|рожевий;purple|фіолетовий;light blue|блакитний;dark|темний;light|світлий;" +
"circle|коло;square|квадрат;triangle|трикутник;colour|колір");

W("A1", "Numbers · Числа",
"one|один;two|два;three|три;four|чотири;five|п'ять;six|шість;seven|сім;eight|вісім;nine|дев'ять;ten|десять;" +
"eleven|одинадцять;twelve|дванадцять;thirteen|тринадцять;fourteen|чотирнадцять;fifteen|п'ятнадцять;sixteen|шістнадцять;" +
"seventeen|сімнадцять;eighteen|вісімнадцять;nineteen|дев'ятнадцять;twenty|двадцять;thirty|тридцять;forty|сорок;fifty|п'ятдесят;" +
"sixty|шістдесят;seventy|сімдесят;eighty|вісімдесят;ninety|дев'яносто;hundred|сто;thousand|тисяча;million|мільйон;" +
"first|перший;second|другий;third|третій;fourth|четвертий;fifth|п'ятий;last|останній;zero|нуль;half|половина;number|число, номер");

W("A1", "Time & calendar · Час і календар",
"Monday|понеділок;Tuesday|вівторок;Wednesday|середа;Thursday|четвер;Friday|п'ятниця;Saturday|субота;Sunday|неділя;" +
"January|січень;February|лютий;March|березень;April|квітень;May|травень;June|червень;July|липень;August|серпень;" +
"September|вересень;October|жовтень;November|листопад;December|грудень;" +
"day|день;week|тиждень;month|місяць;year|рік;weekend|вихідні;today|сьогодні;tomorrow|завтра;yesterday|учора;" +
"morning|ранок;afternoon|день (після обіду);evening|вечір;night|ніч;hour|година;minute|хвилина;second|секунда;" +
"time|час;o'clock|рівно (про годину);quarter|чверть;now|зараз;later|пізніше;soon|скоро;early|рано;late|пізно;" +
"spring|весна;summer|літо;autumn|осінь;winter|зима;season|пора року;date|дата;calendar|календар;clock|годинник (настінний);watch|годинник (наручний)");

W("A1", "Food & drinks · Їжа і напої",
"food|їжа;bread|хліб;butter|вершкове масло;cheese|сир (твердий);egg|яйце;milk|молоко;water|вода;juice|сік;tea|чай;coffee|кава;" +
"sugar|цукор;salt|сіль;pepper|перець;meat|м'ясо;chicken|курка, курятина;fish|риба;beef|яловичина;pork|свинина;sausage|ковбаска, сосиска;" +
"rice|рис;pasta|макарони;potato|картопля;chips|картопля фрі (брит.);tomato|помідор;cucumber|огірок;carrot|морква;" +
"onion|цибуля;cabbage|капуста;salad|салат;soup|суп;sandwich|бутерброд;pizza|піца;burger|бургер;cake|торт, тістечко;" +
"biscuit|печиво;chocolate|шоколад;sweets|цукерки;ice cream|морозиво;apple|яблуко;banana|банан;orange|апельсин;pear|груша;" +
"grapes|виноград;strawberry|полуниця;lemon|лимон;cherry|вишня, черешня;watermelon|кавун;fruit|фрукти;vegetables|овочі;" +
"breakfast|сніданок;lunch|обід;dinner|вечеря;snack|перекус;meal|прийом їжі;oil|олія;honey|мед;jam|варення, джем;" +
"yoghurt|йогурт;cereal|пластівці;pancake|млинець;nut|горіх;mushroom|гриб;corn|кукурудза;flour|борошно;lemonade|лимонад;" +
"cola|кола;menu|меню;bottle|пляшка;glass|склянка;cup|чашка;plate|тарілка;bowl|миска;fork|виделка;knife|ніж;spoon|ложка");

W("A1", "Home · Дім",
"house|будинок;flat|квартира (брит.);apartment|квартира;home|дім, домівка;room|кімната;bedroom|спальня;bathroom|ванна кімната;" +
"kitchen|кухня;living room|вітальня;hall|передпокій, зал;garden|сад;garage|гараж;balcony|балкон;" +
"floor|підлога, поверх;wall|стіна;roof|дах;door|двері;window|вікно;stairs|сходи;toilet|туалет;" +
"bed|ліжко;table|стіл;chair|стілець;sofa|диван;armchair|крісло;desk|письмовий стіл;shelf|полиця;wardrobe|шафа для одягу;" +
"cupboard|шафка (кухонна);lamp|лампа;mirror|дзеркало;carpet|килим;curtains|штори;picture|картина, малюнок;" +
"fridge|холодильник;cooker|плита;oven|духовка;sink|раковина;shower|душ;bath|ванна;TV|телевізор;computer|комп'ютер;" +
"phone|телефон;key|ключ;box|коробка;bag|сумка, пакет;towel|рушник;pillow|подушка;blanket|ковдра;clock|годинник");

W("A1", "School · Школа",
"school|школа;class|клас, урок;classroom|класна кімната;lesson|урок;teacher|вчитель;student|учень, студент;pupil|учень;" +
"book|книжка;textbook|підручник;notebook|зошит;pen|ручка;pencil|олівець;rubber|гумка;ruler|лінійка;pencil case|пенал;" +
"schoolbag|шкільний рюкзак;backpack|рюкзак;board|дошка;homework|домашнє завдання;test|тест, контрольна;exam|іспит;mark|оцінка;" +
"subject|предмет;maths|математика;English|англійська мова;Ukrainian|українська мова;history|історія;geography|географія;" +
"biology|біологія;chemistry|хімія;physics|фізика;art|мистецтво, малювання;music|музика;PE|фізкультура;IT|інформатика;" +
"break|перерва;timetable|розклад;library|бібліотека;dictionary|словник;word|слово;sentence|речення;page|сторінка;" +
"question|питання;answer|відповідь;example|приклад;mistake|помилка;language|мова;letter|літера, лист;alphabet|абетка;" +
"headteacher|директор школи;canteen|шкільна їдальня;uniform|форма");

W("A1", "Clothes · Одяг",
"clothes|одяг;T-shirt|футболка;shirt|сорочка;trousers|штани;jeans|джинси;shorts|шорти;skirt|спідниця;dress|сукня;" +
"jacket|куртка, піджак;coat|пальто;sweater|светр;jumper|джемпер;hoodie|худі;hat|капелюх;cap|кепка;scarf|шарф;gloves|рукавички;" +
"socks|шкарпетки;shoes|туфлі, взуття;trainers|кросівки;boots|черевики, чоботи;sandals|сандалі;belt|пасок;tie|краватка;" +
"pyjamas|піжама;swimsuit|купальник;glasses|окуляри;sunglasses|сонцезахисні окуляри;pocket|кишеня;umbrella|парасолька;" +
"watch|наручний годинник;ring|каблучка;earrings|сережки;suit|костюм;size|розмір");

W("A1", "Animals · Тварини",
"animal|тварина;dog|собака;cat|кіт;puppy|цуценя;kitten|кошеня;bird|птах;fish|риба;horse|кінь;cow|корова;pig|свиня;" +
"sheep|вівця;duck|качка;rabbit|кролик;mouse|миша;" +
"lion|лев;tiger|тигр;elephant|слон;monkey|мавпа;bear|ведмідь;wolf|вовк;fox|лисиця;giraffe|жираф;zebra|зебра;" +
"snake|змія;frog|жаба;spider|павук;bee|бджола;butterfly|метелик;fly|муха;shark|акула;dolphin|дельфін;" +
"pet|домашній улюбленець;tail|хвіст;zoo|зоопарк;farm|ферма");

W("A1", "Weather & nature · Погода і природа",
"weather|погода;sun|сонце;sunny|сонячний;rain|дощ;rainy|дощовий;snow|сніг;snowy|сніжний;wind|вітер;windy|вітряний;" +
"cloud|хмара;cloudy|хмарний;hot|спекотний, гарячий;warm|теплий;cold|холодний;cool|прохолодний;ice|лід;storm|буря, гроза;" +
"sky|небо;star|зірка;moon|місяць (на небі);tree|дерево;flower|квітка;grass|трава;leaf|листок;plant|рослина;forest|ліс;" +
"river|річка;lake|озеро;sea|море;beach|пляж;mountain|гора;hill|пагорб;island|острів;field|поле;park|парк;nature|природа;" +
"world|світ;country|країна;city|місто;village|село");

W("A1", "Town & places · Місто і місця",
"street|вулиця;road|дорога;square|площа;shop|магазин;supermarket|супермаркет;market|ринок;bank|банк;post office|пошта;" +
"hospital|лікарня;pharmacy|аптека;police station|поліцейська дільниця;station|вокзал, станція;bus stop|зупинка автобуса;" +
"airport|аеропорт;museum|музей;cinema|кінотеатр;theatre|театр;restaurant|ресторан;café|кафе;hotel|готель;church|церква;" +
"stadium|стадіон;swimming pool|басейн;playground|дитячий майданчик;bridge|міст;building|будівля;office|офіс;" +
"factory|завод, фабрика;centre|центр;corner|ріг, кут;place|місце;map|мапа;address|адреса;bakery|пекарня;" +
"bookshop|книгарня;sports centre|спорткомплекс;shopping centre|торговий центр;car park|парковка;traffic lights|світлофор");

W("A1", "Transport · Транспорт",
"car|машина;bus|автобус;train|потяг;plane|літак;bike|велосипед;bicycle|велосипед;taxi|таксі;tram|трамвай;" +
"underground|метро (брит.);metro|метро;boat|човен;ship|корабель;motorbike|мотоцикл;scooter|самокат, скутер;" +
"ticket|квиток;driver|водій;passenger|пасажир;trip|поїздка");

W("A1", "Jobs · Професії",
"job|робота;doctor|лікар;nurse|медсестра;dentist|стоматолог;teacher|вчитель;farmer|фермер;cook|кухар;chef|шеф-кухар;" +
"waiter|офіціант;shop assistant|продавець;police officer|поліцейський;firefighter|пожежник;pilot|пілот;engineer|інженер;" +
"vet|ветеринар;singer|співак;actor|актор;artist|художник;writer|письменник;builder|будівельник;mechanic|механік;" +
"driver|водій;programmer|програміст;scientist|науковець;journalist|журналіст;photographer|фотограф;" +
"hairdresser|перукар;businessman|бізнесмен;worker|робітник;work|робота, працювати");

W("A1", "Hobbies & sport · Хобі і спорт",
"hobby|хобі;sport|спорт;football|футбол;basketball|баскетбол;volleyball|волейбол;tennis|теніс;swimming|плавання;" +
"running|біг;cycling|їзда на велосипеді;skating|катання на ковзанах;skiing|катання на лижах;dancing|танці;" +
"reading|читання;drawing|малювання;painting|живопис;singing|спів;cooking|кулінарія;game|гра;video game|відеогра;" +
"computer game|комп'ютерна гра;chess|шахи;guitar|гітара;piano|фортепіано;drums|барабани;song|пісня;film|фільм;movie|фільм (амер.);" +
"cartoon|мультфільм;photo|фото;camera|камера;ball|м'яч;team|команда;player|гравець;match|матч;party|вечірка;" +
"holiday|свято, канікули;toy|іграшка;doll|лялька");

W("A1", "Common verbs · Основні дієслова",
"be|бути|was/were, been;have|мати|had, had;do|робити|did, done;go|йти, їхати|went, gone;come|приходити|came, come;" +
"get|отримувати, діставатися|got, got;make|робити, створювати|made, made;see|бачити|saw, seen;look|дивитися;watch|дивитися (стежити);" +
"listen|слухати;hear|чути|heard, heard;say|казати|said, said;tell|розповідати, казати комусь|told, told;speak|розмовляти|spoke, spoken;" +
"talk|говорити;read|читати|read, read;write|писати|wrote, written;eat|їсти|ate, eaten;drink|пити|drank, drunk;" +
"sleep|спати|slept, slept;wake up|прокидатися|woke up, woken up;get up|вставати|got up, got up;sit|сидіти|sat, sat;stand|стояти|stood, stood;" +
"walk|ходити пішки;run|бігти|ran, run;jump|стрибати;swim|плавати|swam, swum;fly|літати|flew, flown;drive|керувати авто|drove, driven;" +
"ride|їздити верхи / на велосипеді|rode, ridden;play|грати;work|працювати;study|вчитися;learn|вивчати|learnt/learned;" +
"teach|навчати|taught, taught;know|знати|knew, known;think|думати|thought, thought;like|подобатися;love|любити;hate|ненавидіти;" +
"want|хотіти;need|потребувати;have to|мусити;can|могти, вміти|could;open|відкривати;close|закривати;" +
"buy|купувати|bought, bought;sell|продавати|sold, sold;pay|платити|paid, paid;give|давати|gave, given;take|брати|took, taken;" +
"bring|приносити|brought, brought;put|класти|put, put;find|знаходити|found, found;lose|губити|lost, lost;" +
"help|допомагати;ask|питати;answer|відповідати;call|дзвонити, називати;live|жити;stay|залишатися;leave|йти, залишати|left, left;" +
"start|починати;begin|починати|began, begun;finish|закінчувати;stop|зупиняти(ся);wait|чекати;cook|готувати їжу;" +
"wash|мити;clean|прибирати;draw|малювати олівцем|drew, drawn;paint|малювати фарбами;sing|співати|sang, sung;dance|танцювати;" +
"meet|зустрічати|met, met;visit|відвідувати;travel|подорожувати;send|надсилати|sent, sent;use|використовувати;try|пробувати;" +
"show|показувати;feel|відчувати|felt, felt;smile|посміхатися;laugh|сміятися;cry|плакати;wear|носити (одяг)|wore, worn;" +
"carry|нести;catch|ловити|caught, caught;throw|кидати|threw, thrown;climb|лазити, підніматися;understand|розуміти|understood, understood;" +
"remember|пам'ятати;forget|забувати|forgot, forgotten;choose|обирати|chose, chosen;win|вигравати|won, won;spell|писати по літерах");

W("A1", "Common adjectives · Основні прикметники",
"good|добрий, хороший;bad|поганий;big|великий;small|маленький;little|маленький;long|довгий;short|короткий, низький;" +
"tall|високий (про людину);high|високий;low|низький;old|старий;young|молодий;new|новий;fast|швидкий;slow|повільний;" +
"happy|щасливий;sad|сумний;angry|сердитий;tired|втомлений;hungry|голодний;thirsty|спраглий;ill|хворий;sick|хворий;" +
"beautiful|гарний;pretty|гарненький;ugly|потворний;nice|приємний, гарний;great|чудовий;cool|класний;funny|смішний;" +
"interesting|цікавий;boring|нудний;easy|легкий (нескладний);difficult|складний;hard|важкий, твердий;heavy|важкий (вагою);" +
"clean|чистий;dirty|брудний;cheap|дешевий;expensive|дорогий;rich|багатий;poor|бідний;full|повний;empty|порожній;" +
"right|правильний, правий;wrong|неправильний;left|лівий;open|відкритий;closed|закритий;quiet|тихий;loud|гучний;" +
"busy|зайнятий;free|вільний, безкоштовний;favourite|улюблений;different|різний, інший;same|такий самий;" +
"best|найкращий;better|кращий;kind|добрий (людина);friendly|дружній;clever|розумний;strong|сильний;weak|слабкий;" +
"fat|товстий;thin|худий, тонкий;delicious|смачний;tasty|смачний;fresh|свіжий;wet|мокрий;dry|сухий;ready|готовий;" +
"sure|впевнений;real|справжній;important|важливий;famous|відомий;dangerous|небезпечний;lovely|чарівний");

W("A1", "Useful words · Корисні слова",
"yes|так;no|ні;please|будь ласка;thank you|дякую;sorry|вибач;hello|привіт;goodbye|до побачення;hi|привіт;bye|бувай;" +
"OK|гаразд;and|і;but|але;or|або;because|тому що;so|тому, так;very|дуже;too|теж, занадто;also|також;only|тільки;" +
"again|знову;always|завжди;usually|зазвичай;often|часто;sometimes|іноді;never|ніколи;here|тут;there|там;" +
"everywhere|всюди;with|з;without|без;about|про;near|біля;far|далеко;up|вгору;down|вниз;inside|всередині;outside|надворі, ззовні;" +
"what|що;who|хто;where|де, куди;when|коли;why|чому;how|як;which|котрий;whose|чий;how much|скільки (незлічувані);how many|скільки (злічувані);" +
"all|всі, все;every|кожен;many|багато;much|багато;some|деякі, трохи;any|будь-який;more|більше;less|менше;thing|річ;" +
"something|щось;everything|все;nothing|нічого;someone|хтось;everyone|всі;nobody|ніхто;together|разом;maybe|можливо;" +
"really|дійсно;well|добре;still|досі;already|вже;just|щойно, просто;almost|майже");

// --- Extra A1 topics (added later) ---

W("A1", "Daily routine · Розпорядок дня",
"have breakfast|снідати;have lunch|обідати;have dinner|вечеряти;brush your teeth|чистити зуби;wash your face|вмиватися;" +
"take a shower|приймати душ;have a bath|приймати ванну;get dressed|одягатися;comb your hair|розчісуватися;go to school|йти до школи;" +
"go home|йти додому;do homework|робити домашнє завдання;go to bed|лягати спати;fall asleep|засинати;set the alarm|ставити будильник;" +
"catch the bus|встигнути на автобус;walk the dog|вигулювати собаку;make the bed|застеляти ліжко;watch TV|дивитися телевізор;" +
"play games|грати в ігри;go shopping|ходити по магазинах;go for a walk|йти на прогулянку;meet friends|зустрічатися з друзями;" +
"tidy your room|прибирати в кімнаті;lay the table|накривати на стіл;take out the rubbish|виносити сміття;" +
"alarm clock|будильник;routine|розпорядок;every day|щодня;in the morning|вранці;in the evening|увечері;at night|вночі");

W("A1", "Everyday objects · Речі навколо",
"thing|річ;scissors|ножиці;glue|клей;tape|скотч;paper|папір;envelope|конверт;stamp|марка;card|листівка, картка;" +
"toothbrush|зубна щітка;toothpaste|зубна паста;soap|мило;shampoo|шампунь;comb|гребінець;brush|щітка;hairdryer|фен;" +
"tissue|паперова серветка;napkin|серветка;bucket|відро;candle|свічка;light bulb|лампочка;torch|ліхтарик;" +
"remote control|пульт;plug|вилка (електр.);bottle opener|відкривачка;tray|тацю, піднос;vase|ваза;basket|кошик;" +
"rope|мотузка;string|нитка, шнурок;hook|гачок;nail|цвях;hammer|молоток;ladder|драбина;newspaper|газета;" +
"magazine|журнал;present|подарунок;gift|подарунок;balloon|повітряна кулька;flag|прапор;keyring|брелок;" +
"wallet|гаманець;purse|гаманець;sticker|наліпка;poster|постер;photo frame|фоторамка");

W("A1", "Fruit & vegetables · Фрукти й овочі",
"melon|диня;apricot|абрикос;raspberry|малина;blueberry|чорниця;kiwi|ківі;mango|манго;avocado|авокадо;coconut|кокос;" +
"lime|лайм;grapefruit|грейпфрут;pumpkin|гарбуз;beetroot|буряк;radish|редиска;broccoli|броколі;cauliflower|цвітна капуста;" +
"spinach|шпинат;courgette|кабачок;aubergine|баклажан;olive|оливка;pepper (vegetable)|болгарський перець;" +
"berry|ягода;fig|інжир;date (fruit)|фінік;nectarine|нектарин;tangerine|мандарин;dill|кріп;parsley|петрушка");

W("A1", "More animals · Ще тварини",
"squirrel|білка;hedgehog|їжак;owl|сова;eagle|орел;deer|олень;camel|верблюд;kangaroo|кенгуру;penguin|пінгвін;" +
"crocodile|крокодил;turtle|черепаха (морська);ant|мураха;mosquito|комар;ladybird|сонечко;worm|черв'як;snail|равлик;" +
"octopus|восьминіг;crab|краб;swan|лебідь;pigeon|голуб;chicken|курча, курка;donkey|віслюк;goose|гуска;" +
"panda|панда;koala|коала;polar bear|білий ведмідь;seal|тюлень;bat|кажан;beetle|жук;wing|крило;fur|хутро;paw|лапа");

W("A1", "More clothes · Ще одяг",
"vest|майка;cardigan|кардиган;blouse|блузка;raincoat|дощовик;slippers|капці;tracksuit|спортивний костюм;" +
"underwear|білизна;leggings|легінси;sweatshirt|світшот;mittens|рукавиці;tights|колготки;bag|сумка;" +
"handbag|жіноча сумочка;button|ґудзик;zip|блискавка (застібка);sleeve|рукав;collar|комір;shoelace|шнурок;" +
"bracelet|браслет;necklace|намисто");

W("A1", "Feelings & states · Стани",
"fine|добре (почуватися);great|чудово;okay|нормально;bored|нудно;scared|страшно;cold|холодно;hot|жарко;sleepy|сонний;" +
"excited|у захваті;surprised|здивований;sorry|шкода;worried|стурбований;calm|спокійний;proud|гордий;shy|сором'язливий");

W("A1", "Countries & nationalities · Країни",
"Ukraine|Україна;Ukrainian|український, українець;Poland|Польща;Polish|польський;Germany|Німеччина;German|німецький;" +
"France|Франція;French|французький;Italy|Італія;Italian|італійський;Spain|Іспанія;Spanish|іспанський;" +
"the UK|Велика Британія;British|британський;England|Англія;the USA|США;American|американський;Canada|Канада;" +
"Canadian|канадський;China|Китай;Chinese|китайський;Japan|Японія;Japanese|японський;Turkey|Туреччина;" +
"Turkish|турецький;Greece|Греція;Greek|грецький;Ireland|Ірландія;Irish|ірландський;Australia|Австралія;" +
"Australian|австралійський;Brazil|Бразилія;Mexico|Мексика;India|Індія;Europe|Європа;Asia|Азія;Africa|Африка;" +
"nationality|громадянство, національність;flag|прапор;capital city|столиця");

W("A1", "Holidays & celebrations · Свята",
"Christmas|Різдво;New Year|Новий рік;Easter|Великдень;Halloween|Гелловін;Valentine's Day|День святого Валентина;" +
"Independence Day|День Незалежності;celebrate|святкувати;celebration|святкування;present|подарунок;wrap|загортати;" +
"candles|свічки;fireworks|феєрверк;decorations|прикраси;Christmas tree|ялинка;Santa Claus|Санта-Клаус;" +
"invitation|запрошення;card|листівка;wish|бажання;Happy birthday!|З днем народження!;Merry Christmas!|Веселого Різдва!;" +
"congratulations|вітаю;costume|костюм;mask|маска;holiday|свято, канікули;festival|фестиваль");
