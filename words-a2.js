// Vocabulary, level A2. Format: see words-a1.js.

var WORDS = window.WORDS || [];
window.WORDS = WORDS;
window.W = window.W || function (lvl, topic, data) {
    data.split(";").map(s => s.trim()).filter(Boolean).forEach(entry => {
        const [en, uk, forms] = entry.split("|").map(s => s.trim());
        WORDS.push({ en, uk, lvl, topic, forms: forms || "" });
    });
};

W("A2", "Irregular verbs · Неправильні дієслова",
"become|ставати|became, become;break|ламати|broke, broken;build|будувати|built, built;burn|горіти, палити|burnt, burnt;" +
"cost|коштувати|cost, cost;cut|різати|cut, cut;dream|мріяти, бачити сни|dreamt, dreamt;fall|падати|fell, fallen;" +
"feed|годувати|fed, fed;fight|битися|fought, fought;freeze|замерзати|froze, frozen;grow|рости|grew, grown;hang|вішати|hung, hung;" +
"hide|ховати(ся)|hid, hidden;hit|вдаряти|hit, hit;hold|тримати|held, held;hurt|поранити, боліти|hurt, hurt;keep|зберігати, тримати|kept, kept;" +
"lead|вести, очолювати|led, led;lend|позичати (комусь)|lent, lent;let|дозволяти|let, let;lie|лежати|lay, lain;light|запалювати|lit, lit;" +
"mean|означати|meant, meant;ring|дзвонити (про дзвінок)|rang, rung;rise|підніматися|rose, risen;" +
"set|встановлювати|set, set;shake|трусити|shook, shaken;shine|сяяти|shone, shone;shoot|стріляти, знімати (відео)|shot, shot;" +
"shut|зачиняти|shut, shut;sink|тонути|sank, sunk;spend|витрачати, проводити (час)|spent, spent;" +
"steal|красти|stole, stolen;stick|приклеювати|stuck, stuck;" +
"tear|рвати|tore, torn;wake|будити|woke, woken;bite|кусати|bit, bitten;blow|дути|blew, blown;" +
"dig|копати|dug, dug;forgive|прощати|forgave, forgiven;" +
"sit down|сідати|sat down, sat down;" +
"stand up|вставати|stood up, stood up;wear out|зношувати|wore out, worn out");

W("A2", "Feelings & character · Почуття і характер",
"feeling|почуття;emotion|емоція;excited|схвильований (радісно);bored|знуджений;worried|стурбований;scared|наляканий;" +
"afraid|що боїться;nervous|нервовий;surprised|здивований;proud|гордий;jealous|ревнивий, заздрісний;lonely|самотній;" +
"upset|засмучений;calm|спокійний;relaxed|розслаблений;glad|радий;cheerful|життєрадісний;shy|сором'язливий;brave|сміливий;" +
"honest|чесний;polite|ввічливий;rude|грубий;lazy|лінивий;hard-working|працьовитий;patient|терплячий;generous|щедрий;" +
"selfish|егоїстичний;helpful|корисний, готовий допомогти;careful|обережний;careless|недбалий;confident|впевнений у собі;" +
"creative|творчий;serious|серйозний;silly|дурнуватий;smart|розумний;stupid|дурний;crazy|божевільний;mood|настрій;" +
"fear|страх;love|кохання;hope|надія;fun|розвага, весело;joy|радість;anger|гнів;stress|стрес;embarrassed|збентежений;" +
"disappointed|розчарований;annoyed|роздратований;pleased|задоволений;satisfied|задоволений (результатом)");

W("A2", "Health · Здоров'я",
"health|здоров'я;healthy|здоровий;illness|хвороба;cold|застуда;flu|грип;cough|кашель;fever|висока температура;" +
"headache|головний біль;toothache|зубний біль;stomachache|біль у животі;sore throat|біль у горлі;pain|біль;" +
"medicine|ліки;pill|пігулка;doctor's|у лікаря;appointment|запис (до лікаря);ambulance|швидка допомога;injury|травма;" +
"broken|зламаний;blood|кров;temperature|температура;sneeze|чхати;rest|відпочинок, відпочивати;diet|дієта;exercise|вправа, займатися спортом;" +
"fit|у формі;weight|вага;allergy|алергія;bandage|бинт;plaster|пластир;patient|пацієнт;operation|операція;" +
"well|здоровий (почуватися);hurt|поранений;cut|поріз;burn|опік;accident|нещасний випадок;emergency|надзвичайна ситуація");

W("A2", "Travel & holidays · Подорожі",
"journey|подорож (поїздка);travel|подорожі;tourist|турист;passport|паспорт;visa|віза;luggage|багаж;suitcase|валіза;" +
"backpack|рюкзак;flight|рейс, політ;airport|аеропорт;gate|вихід (на посадку);seat|місце, сидіння;arrive|прибувати;" +
"departure|відправлення;arrival|прибуття;return|повернення;single ticket|квиток в один бік;return ticket|квиток туди й назад;" +
"timetable|розклад;platform|платформа;delay|затримка;cancel|скасовувати;book|бронювати;booking|бронювання;" +
"reservation|бронювання;reception|рецепція;guidebook|путівник;sightseeing|огляд пам'яток;souvenir|сувенір;postcard|листівка;" +
"abroad|за кордоном;foreign|іноземний;tent|намет;camping|кемпінг;campsite|кемпінг (місце);adventure|пригода;" +
"view|вид, краєвид;coast|узбережжя;sightseeing tour|оглядова екскурсія;excursion|екскурсія;border|кордон;" +
"currency|валюта;pack|пакувати;unpack|розпаковувати;sunbathe|засмагати;sunscreen|сонцезахисний крем;hostel|хостел");

W("A2", "Shopping & money · Покупки і гроші",
"money|гроші;cash|готівка;coin|монета;note|банкнота;card|картка;credit card|кредитна картка;price|ціна;cost|вартість;" +
"change|решта, змінювати;receipt|чек;discount|знижка;sale|розпродаж;customer|покупець;shop assistant|продавець;" +
"cashier|касир;queue|черга;basket|кошик;trolley|візок;size|розмір;try on|приміряти;fitting room|примірочна;" +
"bargain|вигідна покупка;expensive|дорогий;cheap|дешевий;pocket money|кишенькові гроші;save|заощаджувати;spend|витрачати;" +
"waste|марнувати;borrow|позичати (в когось);lend|позичати (комусь);owe|бути винним;wallet|гаманець;purse|гаманець (жін.);" +
"online shopping|онлайн-покупки;order|замовлення, замовляти;deliver|доставляти;delivery|доставка;brand|бренд;" +
"department store|універмаг;mall|торговий центр;shopping list|список покупок;refund|повернення грошів;exchange|обмінювати");

W("A2", "Technology & internet · Технології та інтернет",
"internet|інтернет;website|вебсайт;app|застосунок;smartphone|смартфон;tablet|планшет;laptop|ноутбук;screen|екран;" +
"keyboard|клавіатура;mouse|мишка (комп'ютерна);battery|акумулятор, батарейка;charger|зарядка;password|пароль;" +
"username|ім'я користувача;email|електронна пошта;message|повідомлення;text|текстове повідомлення, писати SMS;" +
"chat|чат, спілкуватися;online|онлайн;offline|офлайн;download|завантажувати;upload|вивантажувати;click|клацати;" +
"type|друкувати (на клавіатурі);search|шукати, пошук;post|допис, публікувати;share|ділитися;like|вподобайка;" +
"follower|підписник;profile|профіль;selfie|селфі;video|відео;stream|стрім, транслювати;blog|блог;podcast|подкаст;" +
"social media|соцмережі;headphones|навушники;speaker|колонка;Wi-Fi|вайфай;file|файл;folder|папка;print|друкувати (на принтері);" +
"printer|принтер;camera|камера;robot|робот;machine|машина, механізм;button|кнопка;turn on|вмикати;turn off|вимикати;" +
"log in|входити (в акаунт);log out|виходити (з акаунта);account|акаунт;update|оновлення, оновлювати;notification|сповіщення");

W("A2", "Sport & free time · Спорт і дозвілля",
"athlete|спортсмен;coach|тренер;champion|чемпіон;competition|змагання;race|перегони, забіг;score|рахунок, забивати;" +
"goal|гол, мета;win|перемога;lose|програвати;draw|нічия;prize|приз;medal|медаль;fan|фанат;gym|спортзал;" +
"training|тренування;practise|тренуватися;skateboarding|скейтбординг;climbing|скелелазіння;hiking|піший туризм;" +
"fishing|риболовля;sailing|вітрильний спорт;boxing|бокс;karate|карате;gymnastics|гімнастика;yoga|йога;surfing|серфінг;" +
"snowboarding|сноубординг;ice hockey|хокей;baseball|бейсбол;rugby|регбі;table tennis|настільний теніс;badminton|бадмінтон;" +
"pitch|футбольне поле;court|корт;net|сітка;racket|ракетка;helmet|шолом;referee|суддя (у спорті);" +
"board game|настільна гра;puzzle|пазл, головоломка;collect|колекціонувати;club|клуб, гурток;member|учасник, член");

W("A2", "Music, films & books · Музика, кіно і книжки",
"band|гурт;concert|концерт;musician|музикант;album|альбом;lyrics|текст пісні;rap|реп;rock|рок;pop|поп-музика;" +
"classical music|класична музика;violin|скрипка;instrument|інструмент;stage|сцена;audience|глядачі;ticket|квиток;" +
"comedy|комедія;horror film|фільм жахів;action film|бойовик;cartoon|мультфільм;documentary|документальний фільм;" +
"science fiction|наукова фантастика;fantasy|фентезі;series|серіал;episode|серія, епізод;character|персонаж;hero|герой;" +
"star|зірка (знаменитість);director|режисер;novel|роман;story|історія, оповідання;fairy tale|казка;poem|вірш;" +
"magazine|журнал;newspaper|газета;comic|комікс;author|автор;title|назва;chapter|розділ;ending|кінцівка;" +
"plot|сюжет;scene|сцена (у фільмі)");

W("A2", "Food & cooking · Їжа і готування",
"recipe|рецепт;ingredient|інгредієнт;boil|варити, кип'ятити;fry|смажити;bake|пекти;roast|запікати;mix|змішувати;" +
"chop|нарізати;slice|скибка, нарізати скибками;pour|наливати;add|додавати;taste|смак, куштувати;sweet|солодкий;" +
"salty|солоний;sour|кислий;spicy|гострий;bitter|гіркий;raw|сирий (не варений);frying pan|сковорода;saucepan|каструля;" +
"kettle|чайник;microwave|мікрохвильовка;tin|бляшанка;jar|банка;packet|пачка;piece|шматок;loaf|буханка;" +
"bean|квасоля, біб;pea|горох;garlic|часник;peach|персик;plum|слива;pineapple|ананас;lettuce|листовий салат;" +
"pie|пиріг;dessert|десерт;steak|стейк;seafood|морепродукти;vegetarian|вегетаріанець, вегетаріанський;" +
"fast food|фастфуд;takeaway|їжа на виніс;dish|страва;portion|порція;bill|рахунок (у кафе);tip|чайові;waiter|офіціант;" +
"order|замовляти;hungry|голодний;full|ситий");

W("A2", "House & chores · Дім і хатні справи",
"housework|хатня робота;chores|хатні справи;tidy|прибирати, охайний;make the bed|застеляти ліжко;do the washing-up|мити посуд;" +
"do the laundry|прати;iron|прасувати, праска;hoover|пилососити;vacuum cleaner|пилосос;dust|пил, витирати пил;" +
"sweep|підмітати|swept, swept;rubbish|сміття;bin|смітник;recycle|переробляти;feed the cat|годувати кота;water the plants|поливати рослини;" +
"washing machine|пральна машина;dishwasher|посудомийка;furniture|меблі;heating|опалення;light|світло;" +
"neighbourhood|район, околиця;upstairs|нагорі;downstairs|внизу;lift|ліфт;gate|хвіртка, ворота;fence|паркан;" +
"rent|оренда, орендувати;move|переїжджати, рухати(ся);own|власний, володіти;share|ділити(ся);mess|безлад;messy|безладний");

W("A2", "City & directions · Місто і напрямки",
"direction|напрямок;straight on|прямо;turn left|повернути ліворуч;turn right|повернути праворуч;opposite|навпроти;" +
"between|між;next to|поруч з;in front of|перед;behind|позаду;on the corner|на розі;crossroads|перехрестя;" +
"roundabout|кільце (на дорозі);pavement|тротуар;crossing|пішохідний перехід;traffic|рух, трафік;traffic jam|затор;" +
"underground station|станція метро;town hall|ратуша;police|поліція;fire station|пожежна частина;gallery|галерея;" +
"tower|вежа;castle|замок;palace|палац;monument|пам'ятник;fountain|фонтан;sign|знак, табличка;entrance|вхід;exit|вихід;" +
"area|район, площа;centre|центр;suburbs|передмістя;capital|столиця;population|населення;local|місцевий;crowded|людний;" +
"lost|загублений, заблукав;far from|далеко від;close to|близько до;get to|дістатися до");

W("A2", "Work & jobs · Робота",
"office|офіс;boss|начальник;colleague|колега;company|компанія;business|бізнес;meeting|зустріч, нарада;" +
"salary|зарплата;career|кар'єра;interview|співбесіда;experience|досвід;skill|навичка;part-time|неповний робочий день;" +
"full-time|повний робочий день;employee|працівник;manager|менеджер;secretary|секретар;receptionist|адміністратор;" +
"lawyer|юрист;architect|архітектор;designer|дизайнер;accountant|бухгалтер;cleaner|прибиральник;" +
"electrician|електрик;plumber|сантехнік;soldier|військовий;tour guide|гід;babysitter|няня;volunteer|волонтер;" +
"uniform|уніформа;earn|заробляти;job interview|співбесіда на роботу");

W("A2", "Verbs A2 · Дієслова A2",
"agree|погоджуватися;allow|дозволяти;arrive|прибувати;believe|вірити;borrow|позичати;check|перевіряти;compare|порівнювати;" +
"complain|скаржитися;continue|продовжувати;cross|переходити;decide|вирішувати;describe|описувати;disagree|не погоджуватися;" +
"discover|відкривати (для себе);enjoy|насолоджуватися;explain|пояснювати;fail|провалити;fill|наповнювати;follow|слідувати;" +
"guess|вгадувати;happen|траплятися;hate|ненавидіти;imagine|уявляти;improve|покращувати;invite|запрошувати;join|приєднуватися;" +
"kick|бити ногою;kiss|цілувати;knock|стукати;land|приземлятися;lie|брехати;lift|піднімати;mind|заперечувати (проти);" +
"miss|сумувати, пропускати;mix|змішувати;move|рухати(ся);notice|помічати;offer|пропонувати;order|замовляти;" +
"pass|передавати, складати (іспит);pick up|піднімати, забирати;plan|планувати;practise|тренуватися;prefer|віддавати перевагу;" +
"prepare|готувати(ся);promise|обіцяти;protect|захищати;pull|тягнути;push|штовхати;receive|отримувати;relax|розслаблятися;" +
"repair|ремонтувати;repeat|повторювати;reply|відповідати;report|повідомляти;rescue|рятувати;save|рятувати, зберігати;" +
"shout|кричати;smell|пахнути, нюхати;solve|розв'язувати;sound|звучати;succeed|досягати успіху;suggest|пропонувати (ідею);" +
"surprise|дивувати;taste|куштувати;thank|дякувати;touch|торкатися;train|тренуватися;turn|повертати;wish|бажати;wonder|цікавитися, дивуватися;" +
"worry|хвилюватися;hope|сподіватися;change|змінювати;count|рахувати;cover|накривати;dress|одягатися;enter|входити;" +
"explore|досліджувати;fix|лагодити;greet|вітатися;hug|обіймати;hurry up|поквапитися;introduce|знайомити, представляти;" +
"look for|шукати;look after|доглядати;plant|садити;post|відправляти поштою;print|друкувати;share|ділитися");

W("A2", "Adjectives A2 · Прикметники A2",
"amazing|дивовижний;awful|жахливий;terrible|жахливий;wonderful|чудовий;fantastic|фантастичний;excellent|відмінний;" +
"perfect|ідеальний;horrible|огидний;strange|дивний;usual|звичайний;unusual|незвичайний;normal|нормальний;" +
"possible|можливий;impossible|неможливий;necessary|необхідний;useful|корисний;useless|некорисний;popular|популярний;" +
"modern|сучасний;traditional|традиційний;comfortable|зручний;uncomfortable|незручний;" +
"wide|широкий;soft|м'який;hard|твердий;sharp|гострий;round|круглий;" +
"huge|величезний;tiny|крихітний;bright|яскравий;noisy|галасливий;peaceful|мирний, спокійний;" +
"safe|безпечний;crowded|переповнений;lucky|щасливий (везучий);unlucky|невезучий;fair|справедливий;unfair|несправедливий;" +
"healthy|здоровий;unhealthy|нездоровий;asleep|сплячий;dead|мертвий;" +
"public|громадський;private|приватний;special|особливий;similar|схожий;" +
"correct|правильний;simple|простий;fluent|вільний (про мову);foreign|іноземний;" +
"online|онлайн;wild|дикий");

W("A2", "Time & linking words · Час і слова-зв'язки",
"ago|тому (назад);since|з (якогось часу);for|протягом;during|під час;until|до (якогось часу);while|поки;" +
"before|до, перед;after|після;then|потім;next|наступний, далі;finally|нарешті;at first|спочатку;at last|нарешті;" +
"once|один раз, колись;twice|двічі;at the moment|на даний момент;nowadays|нині;recently|нещодавно;lately|останнім часом;" +
"immediately|негайно;suddenly|раптом;yet|ще (не), вже (у питанні);ever|колись;forever|назавжди;on time|вчасно;" +
"in time|вчасно (заздалегідь);however|однак;although|хоча;so that|щоб;unless|якщо не;instead|замість;" +
"probably|ймовірно;perhaps|можливо;certainly|звичайно;actually|насправді;especially|особливо;quite|досить;" +
"rather|скоріше;enough|достатньо;even|навіть;else|ще, інший;anyway|у всякому разі;besides|крім того;" +
"luckily|на щастя;unfortunately|на жаль;of course|звичайно;by the way|до речі;for example|наприклад");

W("A2", "Appearance · Зовнішність",
"appearance|зовнішність;look like|бути схожим;curly|кучерявий;straight|прямий;wavy|хвилястий;blond|білявий;" +
"dark-haired|темноволосий;bald|лисий;beard|борода;moustache|вуса;freckles|веснянки;slim|стрункий;overweight|з зайвою вагою;" +
"medium height|середнього зросту;good-looking|гарний (на вигляд);handsome|вродливий (чоловік);cute|милий;" +
"attractive|привабливий;smile|посмішка;tattoo|татуювання;make-up|макіяж;hairstyle|зачіска;fashion|мода;" +
"fashionable|модний;style|стиль;casual|повсякденний;smart|охайний, елегантний;striped|смугастий;spotted|у горошок;" +
"checked|у клітинку;plain|однотонний;cotton|бавовна;wool|вовна;leather|шкіра (матеріал);silk|шовк");

// --- Extra A2 topics (added later) ---

W("A2", "Body & health extra · Тіло і здоров'я",
"wrist|зап'ясток;ankle|щиколотка;elbow|лікоть;thumb|великий палець;hip|стегно;chest|груди;throat|горло;lungs|легені;" +
"brain|мозок;bone|кістка;muscle|м'яз;forehead|лоб;eyelash|вія;jaw|щелепа;waist|талія;palm|долоня;" +
"heel|п'ятка;spine|хребет;rash|висип;scar|шрам;dizzy|запаморочений;swollen|набряклий;itchy|що свербить;" +
"bleed|кровоточити;faint|непритомніти;vomit|блювати;runny nose|нежить;earache|біль у вусі;backache|біль у спині;" +
"chemist's|аптека;tablet|таблетка;cream|крем, мазь;drops|краплі;thermometer|термометр");

W("A2", "Home extra · Дім детальніше",
"hallway|коридор;attic|горище;basement|підвал;cellar|льох;doorbell|дверний дзвінок;fireplace|камін;radiator|батарея;" +
"bookcase|книжкова шафа;drawer|шухляда;duvet|ковдра;sheet|простирадло;socket|розетка;switch|вимикач;tap|кран;" +
"sofa bed|диван-ліжко;bunk bed|двоярусне ліжко;cushion|диванна подушка;rug|килимок;blind|жалюзі;shelf unit|стелаж;" +
"lock|замок;doormat|килимок біля дверей;chimney|димар;terrace|тераса;lawn|газон;hedge|живопліт;shed|сарай;" +
"pond|ставок;path|стежка;mailbox|поштова скринька;neighbour's house|сусідський будинок;flatmate|сусід по квартирі");

W("A2", "School supplies · Шкільне приладдя",
"highlighter|текстовиділювач;sharpener|стругачка;calculator|калькулятор;glue stick|клей-олівець;stapler|степлер;" +
"compass|циркуль, компас;protractor|транспортир;eraser|гумка;crayon|воскова крейда;marker|маркер;felt-tip pen|фломастер;" +
"locker|шафка;staffroom|учительська;principal|директор школи;register|журнал відвідування;report|табель, звіт;" +
"term|чверть;school year|навчальний рік;graduation|випускний;club|гурток;science lab|лабораторія;" +
"gymnasium|спортзал;field trip|шкільна екскурсія;detention|покарання (після уроків);hand in|здавати (роботу);" +
"copy|списувати, копіювати;rule|правило;explain|пояснювати;learn by heart|вчити напам'ять;revise|повторювати");

W("A2", "Weather extra · Погода детальніше",
"thunder|грім;lightning|блискавка;fog|туман;foggy|туманний;frost|мороз (іній);rainbow|веселка;hail|град;breeze|легкий вітер;" +
"heatwave|спека (хвиля);forecast|прогноз;degree|градус;shower (rain)|злива;freezing|морозний;boiling|дуже спекотний;" +
"humid|вологий;stormy|штормовий;mild|м'який (про погоду);umbrella stand|підставка для парасольок;snowman|сніговик;snowball|сніжка");

W("A2", "Nature extra · Природа детальніше",
"valley|долина;cliff|скеля, урвище;cave|печера;waterfall|водоспад;stream|струмок;rock|скеля, камінь;stone|камінь;" +
"sand|пісок;wave|хвиля;shore|берег;sunrise|схід сонця;sunset|захід сонця;soil|ґрунт;mud|бруд, багнюка;branch|гілка;" +
"root|корінь;seed|насіння;bush|кущ;rose|троянда;tulip|тюльпан;sunflower|соняшник;oak|дуб;pine|сосна;birch|береза;" +
"countryside|сільська місцевість;meadow|луг;jungle|джунглі;wood|ліс (невеликий), деревина;nest|гніздо;insect|комаха");

W("A2", "Music & instruments · Музика й інструменти",
"flute|флейта;trumpet|труба;saxophone|саксофон;cello|віолончель;harp|арфа;accordion|акордеон;choir|хор;orchestra|оркестр;" +
"conductor|диригент;tune|мелодія;rhythm|ритм;note|нота;composer|композитор;singer-songwriter|автор-виконавець;" +
"festival|фестиваль;headphones|навушники;playlist|плейлист;hit|хіт;record|записувати;rehearsal|репетиція");

W("A2", "Kitchen · Кухня",
"grater|тертка;peeler|овочечистка;cutting board|обробна дошка;whisk|вінчик;ladle|черпак;oven glove|прихватка;" +
"teapot|заварник;mug|кухоль;jug|глечик;lid|кришка;sieve|сито;rolling pin|качалка;blender|блендер;toaster|тостер;" +
"freezer|морозилка;dishcloth|ганчірка для посуду;washing-up liquid|засіб для миття посуду;foil|фольга;scales|ваги;timer|таймер");

W("A2", "Verbs A2 extra · Ще дієслова A2",
"accept|приймати;act|діяти, грати роль;admire|захоплюватися;answer back|грубити;attach|прикріпляти;bark|гавкати;" +
"beat|перемагати, бити;bend down|нахилятися;bounce|відскакувати;breathe in|вдихати;brush|чистити щіткою;" +
"chase|ганятися;cheer|вболівати;chew|жувати;clap|плескати;collect|збирати;connect|з'єднувати;copy|копіювати;" +
"crash|розбиватися;create|створювати;cycle|їздити на велосипеді;dive|пірнати;download|завантажувати;drop|упускати;" +
"earn|заробляти;enter|входити;fetch|приносити;float|плавати (на поверхні);fold|складати (папір);hang up|класти слухавку;" +
"hike|ходити в похід;hunt|полювати;invent|винаходити;knit|в'язати;lock|замикати;marry|одружуватися;measure|вимірювати;" +
"mend|лагодити;nod|кивати;pack|пакувати;paint|фарбувати;pray|молитися;press|натискати;queue|стояти в черзі;" +
"race|змагатися в перегонах;rain|йти (про дощ);rent|орендувати;rush|поспішати;scream|верещати;sew|шити;shake hands|тиснути руку;" +
"shop|робити покупки;skate|кататися на ковзанах;ski|кататися на лижах;snow|йти (про сніг);sneeze|чхати;stir|помішувати;" +
"stretch|потягуватися;switch|перемикати;tap|постукувати;tidy up|прибирати;wave|махати;whistle|свистіти;wink|підморгувати;yawn|позіхати");

W("A2", "Adjectives A2 extra · Ще прикметники A2",
"ancient|стародавній;awake|що не спить;alive|живий;certain|певний;cosy|затишний;crispy|хрусткий;curious|допитливий;" +
"deep|глибокий;digital|цифровий;electric|електричний;elegant|елегантний;enormous|величезний;fair-haired|світловолосий;" +
"flat|плаский;fluffy|пухнастий;frozen|заморожений;furry|пухнастий (хутряний);gorgeous|чудовий;greedy|жадібний;" +
"grumpy|буркотливий;guilty|винний;hilarious|дуже смішний;homemade|домашній;international|міжнародний;juicy|соковитий;" +
"keen|що захоплюється;loose|вільний (про одяг);main|головний;mysterious|таємничий;narrow|вузький;national|національний;" +
"naughty|неслухняний;neat|охайний;nervous|нервовий;old-fashioned|старомодний;plastic|пластиковий;proper|належний;" +
"rough|шорсткий;rusty|іржавий;scary|страшний;several|кілька;shiny|блискучий;smooth|гладкий;spare|запасний;" +
"sticky|липкий;tight|тісний;tough|міцний, складний;unknown|невідомий;whole|цілий;wooden|дерев'яний;woollen|вовняний");

W("A2", "Jobs extra · Ще професії",
"baker|пекар;butcher|м'ясник;carpenter|тесля;gardener|садівник;librarian|бібліотекар;pharmacist|фармацевт;" +
"postman|листоноша;cashier|касир;dancer|танцівник;model|модель;painter|художник, маляр;surgeon|хірург;" +
"astronaut|астронавт;sailor|моряк;guard|охоронець;tailor|кравець;flight attendant|бортпровідник;" +
"web designer|вебдизайнер;game developer|розробник ігор;YouTuber|ютубер;blogger|блогер;athlete|спортсмен;" +
"coach|тренер;translator|перекладач;psychologist|психолог");

W("A2", "Sport extra · Ще спорт",
"tournament|турнір;league|ліга;season|сезон;stadium|стадіон;goalkeeper|воротар;striker|нападник;defender|захисник;" +
"captain|капітан;whistle|свисток;foul|порушення;penalty|пенальті;kick off|починати гру;half-time|перерва між таймами;" +
"extra time|додатковий час;trophy|кубок;finish line|фініш;sprint|спринт;marathon|марафон;lap|коло;" +
"warm-up|розминка;stretching|розтяжка;fitness|фітнес;cheerleader|чирлідер;spectator|глядач;skateboard|скейтборд");

W("A2", "Shopping extra · Ще покупки",
"shopping bag|пакет для покупок;price tag|цінник;checkout|каса;self-service|самообслуговування;special offer|спеціальна пропозиція;" +
"buy one get one free|акція «1+1»;sold out|розпродано;in stock|в наявності;out of stock|немає в наявності;" +
"second-hand|вживаний;window shopping|розглядати вітрини;customer service|служба підтримки;loyalty card|картка постійного клієнта;" +
"exchange|обмін;guarantee|гарантія;complaint|скарга;faulty|несправний;online store|інтернет-магазин;cart|кошик (онлайн);" +
"wishlist|список бажань");
