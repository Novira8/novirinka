// Витрина работ «залами».
// На Services — эти работы; на странице Work потом те же залы, но все работы.
// Файлы — site/public/work/ (prep_work.py 10.12 + prep_work_1112.py 11.12, всё «для показа», QR нигде не читается).
// Подписи: без тире, без «Я», без TikTok-языка.
// 18.12.2026: + итальянский (it, на «tu»). Надписи, которые на самой работе по-английски, в alt оставлены по-английски в « ».
//
// «всю галерею подгони под высоту, распредели без пустот»; «обрезанный сертификат потерял красоту».
// → У ВСЕХ рам во всех залах одна высота. Работы не растягиваются и не режутся: если ряд короче зала, рамы расходятся
//   по ширине ровными промежутками (как картины на стене). `crop` — только где разрешено: дашборд чуть с обеих сторон
//   (по центру), Dolcezza — верх страницы (чтобы стала крупнее). `stack` — две работы одна над другой в одной раме-колонке.
export type T = { en: string; ru: string; it: string; uk: string }; // 18.12.2026: + uk
// alt — подпись картинки для Google и незрячих: что ВИДНО на работе (👑 Ирина 14.12), лотос-декор остаётся пустым
export type WorkItem = { file: string; video?: boolean; w: number; h: number; crop?: number; pos?: string; stack?: string[]; tag: T; cap: T; alt?: T };
// dir — направление (16.12, совет куратора): sites — сайты и автоматизация, graphic — графический дизайн, video — видео и открытки
export type Dir = 'sites' | 'graphic' | 'video';
export type Hall = { id: string; dir: Dir; fill?: boolean; tall?: boolean; title: T; story: T; price: T; items: WorkItem[] };

const V = (file: string, tag: T, cap: T, w = 540, h = 960): WorkItem => ({ file, video: true, w, h, tag, cap });
const I = (file: string, w: number, h: number, tag: T, cap: T, o: { crop?: number; pos?: string; stack?: string[]; alt?: T } = {}): WorkItem => ({ file, w, h, tag, cap, ...o });

const tVideo = { en: 'Video', ru: 'Видео', it: 'Video', uk: 'Відео' };
const tCard = { en: 'Musical card', ru: 'Музыкальная открытка', it: 'Biglietto musicale', uk: 'Музична листівка' };

const tNamed = { en: 'Personal video card', ru: 'Именная видео-открытка', it: 'Biglietto video con nome', uk: 'Іменна відеолистівка' };

export const work = {
  h2: { en: 'Gallery of work', ru: 'Галерея работ', it: 'Galleria dei lavori', uk: 'Галерея робіт' },
  rail: { en: 'Work', ru: 'Работы', it: 'Lavori', uk: 'Роботи' },
  all: { en: 'See all work →', ru: 'Посмотреть все работы →', it: 'Vedi tutti i lavori →', uk: 'Переглянути всі роботи →' },
  open: { en: 'Open larger', ru: 'Открыть крупно', it: 'Apri in grande', uk: 'Збільшити' },
  close: { en: 'Close', ru: 'Закрыть', it: 'Chiudi', uk: 'Закрити' },
  // кнопки направлений над залами; залы идут в этом порядке — сайты первыми
  dirs: [
    { id: 'all', en: 'All', ru: 'Все', it: 'Tutti', uk: 'Усі' },
    { id: 'sites', en: 'Websites & automation', ru: 'Сайты и автоматизация', it: 'Siti e automazione', uk: 'Сайти й автоматизація' },
    { id: 'graphic', en: 'Graphic design', ru: 'Графический дизайн', it: 'Grafica', uk: 'Графічний дизайн' },
    { id: 'video', en: 'Video & cards', ru: 'Видео и открытки', it: 'Video e biglietti', uk: 'Відео та листівки' },
  ],
  dirsLabel: { en: 'Show work by direction', ru: 'Показать работы по направлению', it: 'Mostra i lavori per categoria', uk: 'Показати роботи за напрямом' },
  halls: [
    {
      id: 'paintings',
      dir: 'video',
      title: { en: 'Paintings', ru: 'Картины', it: 'Quadri', uk: 'Картини' },
      story: { en: 'Italy in oil style. The painting comes alive: the camera gently leads the eye to the heart of it.', ru: 'Италия в стиле масла. Картина оживает: камера плавно ведёт взгляд к главному.', it: 'L’Italia in stile pittura a olio. Il quadro prende vita: la telecamera guida dolcemente lo sguardo verso il cuore della scena.', uk: 'Італія у стилі олійного живопису. Картина оживає: камера плавно веде погляд до головного.' },
      price: { en: 'Video for your product: from €30 →', ru: 'Видео для вашего товара: от 30 € →', it: 'Video per il tuo prodotto: da 30 € →', uk: 'Відео для вашого товару: від 30 € →' },
      items: [
        V('italy-day13', tVideo, { en: 'An old stone bridge at sunset, Rome.', ru: 'Старый каменный мост на закате, Рим.', it: 'Un antico ponte di pietra al tramonto, Roma.', uk: 'Старий кам’яний міст на заході сонця, Рим.' }),
        V('italy-day10', tVideo, { en: 'An Advent window in Tuscany, candles on the sill.', ru: 'Адвентское окно в Тоскане, свечи на подоконнике.', it: 'Una finestra d’Avvento in Toscana, candele sul davanzale.', uk: 'Адвентове вікно в Тоскані, свічки на підвіконні.' }),
        V('italy-day11', tVideo, { en: 'The Spanish Steps in Rome, a Christmas tree at the foot.', ru: 'Испанская лестница в Риме, ёлка у ступеней.', it: 'La scalinata di Trinità dei Monti a Roma, con l’albero di Natale ai piedi.', uk: 'Іспанські сходи в Римі, ялинка біля сходинок.' }),
        V('italy-day2', tVideo, { en: 'The Colosseum in Rome in the evening lights.', ru: 'Колизей в Риме в вечерних огнях.', it: 'Il Colosseo a Roma tra le luci della sera.', uk: 'Вечірній Колізей у вогнях, Рим.' }),
        V('italy-day18', tVideo, { en: 'A narrow canal in Venice and a gondola.', ru: 'Узкий канал в Венеции и гондола.', it: 'Uno stretto canale a Venezia e una gondola.', uk: 'Вузький канал у Венеції та гондола.' }),
      ],
    },
    {
      id: 'character',
      dir: 'video',
      title: { en: 'Character and video', ru: 'Персонаж и видео', it: 'Personaggio e video', uk: 'Персонаж і відео' },
      story: { en: 'One character, many stories. Kiki is recognised in every scene.', ru: 'Один персонаж, много историй. Кики узнают в каждой сцене.', it: 'Un personaggio, tante storie. Kiki si riconosce in ogni scena.', uk: 'Один персонаж, багато історій. Кікі впізнають у кожній сцені.' },
      price: { en: 'Video for social media: from €30 →', ru: 'Видео для соцсетей: от 30 € →', it: 'Video per i social: da 30 € →', uk: 'Відео для соцмереж: від 30 € →' },
      items: [
        V('kiki-red-carpet', tVideo, { en: 'Kiki, our glamorous goat, on the red carpet.', ru: 'Кики, наша гламурная козочка, на красной дорожке.', it: 'Kiki, la nostra capretta glamour, sul red carpet.', uk: 'Кікі, наша гламурна кізочка, на червоній доріжці.' }),
        V('kiki-cabriolet', tVideo, { en: 'Kiki and her pink convertible.', ru: 'Кики и розовый кабриолет.', it: 'Kiki e la sua decappottabile rosa.', uk: 'Кікі та рожевий кабріолет.' }),
        V('kiki-manicure', { en: 'Meme video', ru: 'Видео-мем', it: 'Video meme', uk: 'Відеомем' }, { en: 'Kiki at the nail salon. A short funny video for social media.', ru: 'Кики в маникюрном салоне. Короткое смешное видео для соцсетей.', it: 'Kiki fa la manicure. Un breve video divertente per i social.', uk: 'Кікі в манікюрному салоні. Коротке смішне відео для соцмереж.' }),
        V('kiki-lollipop', { en: 'Meme video', ru: 'Видео-мем', it: 'Video meme', uk: 'Відеомем' }, { en: 'Kiki and a diet that starts on Monday. Which Monday?', ru: 'Кики и диета с понедельника. С какого понедельника?', it: 'Kiki e la dieta che inizia lunedì. Ma quale lunedì?', uk: 'Кікі й дієта з понеділка. З якого понеділка?' }),
        V('kiki-cards', { en: 'Video cards', ru: 'Видео-открытки', it: 'Biglietti video', uk: 'Відеолистівки' }, { en: 'Kiki video cards for the New Year.', ru: 'Видео-открытки с Кики к Новому году.', it: 'Biglietti video con Kiki per Capodanno.', uk: 'Відеолистівки з Кікі до Нового року.' }),
      ],
    },
    {
      // 26.12.2026: валентинки — свой зал со своей высотой (fill): в зале открыток они уменьшили бы рамы всех видео-залов
      id: 'valentines',
      dir: 'video',
      fill: true,
      tall: true,
      title: { en: 'Valentine cards', ru: 'Валентинки', it: 'Biglietti di San Valentino', uk: 'Валентинки' },
      story: { en: 'Cupid’s arrow writes two names in gold, and the painting becomes a card for two.', ru: 'Стрела Амура пишет золотом два имени, и картина становится открыткой для двоих.', it: 'La freccia di Cupido scrive due nomi in oro, e il quadro diventa un biglietto per due.', uk: 'Стріла Амура пише золотом два імені, і картина стає листівкою для двох.' },
      price: { en: 'Prices for visuals and print →', ru: 'Цены на визуал и полиграфию →', it: 'Prezzi per grafica e stampa →', uk: 'Ціни на візуал і поліграфію →' },
      items: [
        V('valentine-venice', tNamed, { en: 'A carnival at sunset, Venice.', ru: 'Карнавал на закате, Венеция.', it: 'Il Carnevale al tramonto, Venezia.', uk: 'Карнавал на заході сонця, Венеція.' }, 600, 928),
        V('valentine-moto', tNamed, { en: 'Two motorcycles and Cupid with hearts.', ru: 'Два мотоцикла и Амур с сердечками.', it: 'Due moto e Cupido con i cuori.', uk: 'Два мотоцикли й Амур із сердечками.' }, 720, 720),
        V('valentine-ball', tNamed, { en: 'A ball by the old portal, Venice.', ru: 'Бал у старинного портала, Венеция.', it: 'Il ballo davanti all’antico portale, Venezia.', uk: 'Бал біля старовинного порталу, Венеція.' }, 600, 928),
      ],
    },
    {
      // сертификаты — НЕ в зале открыток («это не их зал»); здесь только открытки, в том числе именные
      id: 'cards',
      dir: 'video',
      title: { en: 'Cards', ru: 'Открытки', it: 'Biglietti', uk: 'Листівки' },
      story: { en: 'Cards that sing and answer a touch. They can carry a name.', ru: 'Открытки, которые поют и отвечают на касание пальца. Можно с именем.', it: 'Biglietti che cantano e rispondono al tocco. Anche con un nome.', uk: 'Листівки, які співають і відповідають на дотик пальця. Можна з іменем.' },
      price: { en: 'Prices for visuals and print →', ru: 'Цены на визуал и полиграфию →', it: 'Prezzi per grafica e stampa →', uk: 'Ціни на візуал і поліграфію →' },
      items: [
        V('qr-card-cat-finger', tCard, { en: 'Touch the gift, and the card sings. Slide a finger, and sparkles follow it.', ru: 'Коснитесь подарка, и открытка запоёт. Проведите пальцем, и за ним побегут искры.', it: 'Tocca il regalo, e il biglietto canta. Fai scorrere il dito, e le scintille lo seguono.', uk: 'Торкніться подарунка, і листівка заспіває. Проведіть пальцем, і за ним побіжать іскри.' }),
        V('qr-card-named', { en: 'Musical card with a name', ru: 'Именная музыкальная открытка', it: 'Biglietto musicale con nome', uk: 'Іменна музична листівка' }, { en: 'The name appears in the greeting, and the hedgehog answers a touch.', ru: 'Имя в поздравлении, а ёжик отвечает на касание.', it: 'Il nome compare negli auguri, e il riccio risponde al tocco.', uk: 'Ім’я у привітанні, а їжачок відповідає на дотик.' }),
        V('qr-card-capybara-finger', tCard, { en: 'Touch the animal for a surprise.', ru: 'Коснитесь зверька, и будет сюрприз.', it: 'Tocca l’animaletto, e arriva una sorpresa.', uk: 'Торкніться звірятка, і буде сюрприз.' }),
        V('qr-card-lamb-finger', tCard, { en: 'Touch the lamb, and festive confetti falls.', ru: 'Коснитесь барашка, и посыплется праздничное конфетти.', it: 'Tocca l’agnellino, e cadono coriandoli di festa.', uk: 'Торкніться баранчика, і посиплеться святкове конфеті.' }),
        V('sofia-card', { en: 'Personal video card', ru: 'Именная видео-открытка', it: 'Biglietto video con nome', uk: 'Іменна відеолистівка' }, { en: 'The tree lights up, then the greeting with a name appears.', ru: 'Ёлка зажигается, и появляется поздравление с именем.', it: 'L’albero si illumina, poi compaiono gli auguri con il nome.', uk: 'Ялинка засвічується, і з’являється привітання з іменем.' }),
      ],
    },
    {
      // Две широкие работы рядом: у зала своя высота рам (fill), иначе он уменьшил бы все остальные залы
      id: 'certificates',
      dir: 'graphic',
      fill: true,
      title: { en: 'Gift certificates', ru: 'Сертификаты', it: 'Buoni regalo', uk: 'Сертифікати' },
      story: { en: 'Gift certificates with an oil-style painting: for a business and for the holidays.', ru: 'Подарочные сертификаты с картиной в стиле масла: для бизнеса и к праздникам.', it: 'Buoni regalo con un quadro in stile olio: per le aziende e per le feste.', uk: 'Подарункові сертифікати з картиною у стилі олійного живопису: для бізнесу та до свят.' },
      price: { en: 'Gift certificate design: from €25 →', ru: 'Дизайн сертификата: от 25 € →', it: 'Design di un buono regalo: da 25 € →', uk: 'Дизайн сертифіката: від 25 € →' },
      items: [
        I('certificate-m3', 1000, 512, { en: 'For a business', ru: 'Для бизнеса', it: 'Per le aziende', uk: 'Для бізнесу' }, { en: 'Thank partners and clients with a painting of Italy.', ru: 'Благодарность партнёрам и клиентам с картиной Италии.', it: 'Un grazie a partner e clienti con un quadro dell’Italia.', uk: 'Подяка партнерам і клієнтам із картиною Італії.' },
          { alt: { en: 'Gift certificate for business partners: an oil-style painting of an old stone bridge over a river in Rome at sunset, with For, From and Gift lines.', ru: 'Подарочный сертификат для партнёров: картина в стиле масла, старый каменный мост над рекой в Риме на закате, строки «Кому», «От кого», «Подарок».', it: 'Buono regalo per partner commerciali: quadro in stile olio di un antico ponte di pietra su un fiume a Roma al tramonto, con le righe «For», «From» e «Gift».', uk: 'Подарунковий сертифікат для партнерів: картина у стилі олійного живопису, старий кам’яний міст над річкою в Римі на заході сонця, з рядками «For», «From» і «Gift».' } }),
        I('certificate-r07', 1000, 512, { en: 'For Christmas', ru: 'К Рождеству', it: 'Per Natale', uk: 'До Різдва' }, { en: 'A holiday gift with a Christmas tree in Italy.', ru: 'Праздничный подарок с рождественской ёлкой в Италии.', it: 'Un regalo per le feste con un albero di Natale in Italia.', uk: 'Святковий подарунок із різдвяною ялинкою в Італії.' },
          { alt: { en: 'Christmas gift certificate: an oil-style painting of a decorated tree on a piazza in Rome, twin domed churches behind it at sunset.', ru: 'Рождественский сертификат: картина в стиле масла, нарядная ёлка на площади в Риме, за ней две церкви-близнеца с куполами на закате.', it: 'Buono regalo di Natale: quadro in stile olio di un albero addobbato in una piazza di Roma, dietro due chiese gemelle con le cupole al tramonto.', uk: 'Різдвяний сертифікат: картина у стилі олійного живопису, ошатна ялинка на площі в Римі, за нею дві церкви-близнючки з куполами на заході сонця.' } }),
      ],
    },
    {
      id: 'websites',
      dir: 'sites',
      fill: true, // 16.12: своя высота рам, чтобы широкие работы не уменьшали видео-залы
      title: { en: 'Websites, bots and numbers', ru: 'Сайты, боты и цифры', it: 'Siti, bot e numeri', uk: 'Сайти, боти й цифри' },
      story: { en: 'Websites, bots, calculators and dashboards that work for a business.', ru: 'Сайты, боты, калькуляторы и дашборды, которые работают на дело.', it: 'Siti, bot, calcolatori e dashboard che lavorano per un’attività.', uk: 'Сайти, боти, калькулятори й дашборди, які працюють на вашу справу.' },
      price: { en: 'Website for a business: from €125 →', ru: 'Сайт для бизнеса: от 125 € →', it: 'Sito per la tua attività: da 125 € →', uk: 'Сайт для бізнесу: від 125 € →' },
      items: [
        I('dolcezza-laptop', 1400, 875, { en: 'Website', ru: 'Сайт', it: 'Sito', uk: 'Сайт' }, { en: 'Website for a home bakery, with a cake price calculator.', ru: 'Сайт для домашней кондитерской с калькулятором цены торта.', it: 'Sito per una pasticceria casalinga, con il calcolatore del prezzo della torta.', uk: 'Сайт для домашньої кондитерської з калькулятором ціни торта.' },
          { alt: { en: 'Laptop view of the Dolcezza home bakery website: lilac first screen, a cake with purple butterflies and gold rings, cakes made to order in Navelli.', ru: 'Сайт домашней кондитерской Dolcezza на экране ноутбука: сиреневый первый экран, торт с фиолетовыми бабочками и золотыми кольцами, торты на заказ в Навелли.', it: 'Il sito della pasticceria casalinga Dolcezza sullo schermo di un portatile: prima schermata lilla, una torta con farfalle viola e anelli dorati, torte su ordinazione a Navelli.', uk: 'Сайт домашньої кондитерської Dolcezza на екрані ноутбука: бузковий перший екран, торт із фіолетовими метеликами й золотими кільцями, торти на замовлення в Навеллі.' } }),
        I('dolcezza-bot', 1028, 900, { en: 'Telegram bot', ru: 'Telegram-бот', it: 'Bot Telegram', uk: 'Telegram-бот' }, { en: 'Bot for the same bakery: cake catalogue, price and order in Telegram.', ru: 'Бот той же кондитерской: каталог тортов, цена и заказ в Telegram.', it: 'Il bot della stessa pasticceria: catalogo delle torte, prezzo e ordine su Telegram.', uk: 'Бот тієї ж кондитерської: каталог тортів, ціна й замовлення в Telegram.' },
          { alt: { en: 'Two screens of the Dolcezza Torte Telegram bot catalogue: a strawberry cake with hearts and a blue cake with daisies, from 25 euros per kilo.', ru: 'Два экрана каталога Telegram-бота Dolcezza Torte: торт с клубникой и сердечками и голубой торт с ромашками, от 25 € за кг.', it: 'Due schermate del catalogo del bot Telegram Dolcezza Torte: una torta alle fragole con cuoricini e una torta azzurra con margherite, da 25 € al chilo.', uk: 'Два екрани каталогу Telegram-бота Dolcezza Torte: торт із полуницею та сердечками й блакитний торт із ромашками, від 25 € за кг.' } }),
        I('dashboard', 1000, 625, { en: 'Dashboard', ru: 'Дашборд', it: 'Dashboard', uk: 'Дашборд' }, { en: 'Sales dashboard: numbers you can read at a glance.', ru: 'Дашборд продаж: цифры понятны с первого взгляда.', it: 'Dashboard delle vendite: numeri chiari a colpo d’occhio.', uk: 'Дашборд продажів: цифри зрозумілі з першого погляду.' }, { crop: 1.25, pos: 'center top', alt: { en: 'Sales dashboard for a household goods supplier: revenue cards and a monthly bar chart of sales to retail chains, 2017 to 2020.', ru: 'Дашборд продаж поставщика товаров для дома: карточки выручки и столбики продаж в торговые сети по месяцам, 2017–2020.', it: 'Dashboard delle vendite di un fornitore di articoli per la casa: schede del fatturato e grafico a barre mensile delle vendite alle catene, dal 2017 al 2020.', uk: 'Дашборд продажів постачальника товарів для дому: картки виторгу й стовпчики продажів у торговельні мережі за місяцями, 2017–2020.' } }),
      ],
    },
    {
      // 16.12: пост и котики вынесены из «Сайтов» и «Картин» в графический дизайн
      id: 'graphics',
      dir: 'graphic',
      fill: true, // 16.12: своя высота рам, чтобы широкие работы не уменьшали видео-залы
      title: { en: 'Posts and images', ru: 'Посты и картинки', it: 'Post e immagini', uk: 'Пости й картинки' },
      story: { en: 'Visuals for social media and image sets in one style.', ru: 'Визуал для соцсетей и наборы картинок в одном стиле.', it: 'Grafica per i social e set di immagini in un unico stile.', uk: 'Візуал для соцмереж і набори картинок в одному стилі.' },
      price: { en: 'Prices for visuals and print →', ru: 'Цены на визуал и полиграфию →', it: 'Prezzi per grafica e stampa →', uk: 'Ціни на візуал і поліграфію →' },
      items: [
        I('mike-pc-post', 1000, 1000, { en: 'Social post', ru: 'Пост', it: 'Post', uk: 'Пост' }, { en: 'Social media post for a computer repair shop.', ru: 'Пост для соцсетей мастерской по ремонту компьютеров.', it: 'Post per i social di un laboratorio di riparazione computer.', uk: 'Пост для соцмереж майстерні з ремонту комп’ютерів.' },
          { alt: { en: 'Square social media post for a computer repair shop: dark background, orange chip icon, warranty, free diagnostics and a booking button.', ru: 'Квадратный пост для мастерской по ремонту компьютеров: тёмный фон, оранжевый значок микросхемы, гарантия, бесплатная диагностика и кнопка записи.', it: 'Post quadrato per un laboratorio di riparazione computer: sfondo scuro, icona arancione di un chip, garanzia, diagnosi gratuita e un pulsante per prenotare.', uk: 'Квадратний пост для майстерні з ремонту комп’ютерів: темне тло, помаранчевий значок мікросхеми, гарантія, безкоштовна діагностика й кнопка запису.' } }),
        I('mike-pc-stories', 562, 1000, { en: 'Story', ru: 'Сторис', it: 'Storia', uk: 'Сторіс' }, { en: 'A story for the same shop, with a booking button.', ru: 'Сторис для той же мастерской, с кнопкой записи.', it: 'Una storia per lo stesso laboratorio, con un pulsante per prenotare.', uk: 'Сторіс для тієї ж майстерні, з кнопкою запису.' },
          { alt: { en: 'Vertical story for a computer repair shop: dark background, orange accents, warranty and free diagnostics, a message me button.', ru: 'Вертикальная сторис для мастерской по ремонту компьютеров: тёмный фон, оранжевые акценты, гарантия и бесплатная диагностика, кнопка «Написать».', it: 'Storia verticale per un laboratorio di riparazione computer: sfondo scuro, dettagli arancioni, garanzia e diagnosi gratuita, un pulsante «Message me».', uk: 'Вертикальна сторіс для майстерні з ремонту комп’ютерів: темне тло, помаранчеві акценти, гарантія й безкоштовна діагностика, кнопка «Message me».' } }),
        I('pin-how-card', 667, 1000, { en: 'Pinterest pin', ru: 'Пин для Pinterest', it: 'Pin per Pinterest', uk: 'Пін для Pinterest' }, { en: 'A pin that explains in three steps how a musical card works.', ru: 'Пин, который за три шага объясняет, как работает музыкальная открытка.', it: 'Un pin che spiega in tre passi come funziona un biglietto musicale.', uk: 'Пін, який за три кроки пояснює, як працює музична листівка.' },
          { alt: { en: 'Pinterest pin How a Musical Card Works: a printed lamb card, a sample QR sheet and a phone with the animated card, three steps from paper to music.', ru: 'Пин «Как работает музыкальная открытка»: распечатанная открытка с барашком, образец листа с QR и телефон с живой открыткой, три шага от бумаги к музыке.', it: 'Pin di Pinterest «How a Musical Card Works»: un biglietto stampato con l’agnellino, un foglio di esempio con il QR e un telefono con il biglietto animato, tre passi dalla carta alla musica.', uk: 'Пін «How a Musical Card Works»: надрукована листівка з баранчиком, зразок аркуша з QR і телефон із живою листівкою, три кроки від паперу до музики.' } }),
        V('maneki-cats', { en: 'Image set', ru: 'Набор картинок', it: 'Set di immagini', uk: 'Набір картинок' }, { en: 'Lucky Maneki cats. A set of talisman images.', ru: 'Котики Манэки на удачу. Набор картинок-талисманов.', it: 'Gatti Maneki portafortuna. Un set di immagini talismano.', uk: 'Котики Манекі на щастя. Набір картинок-талісманів.' }, 540, 540),
      ],
    },
  ] as Hall[],
};
