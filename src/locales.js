export const LOCALES = [
  { code: "ru", native: "Русский", group: "cis" },
  { code: "kk", native: "Қазақша", group: "cis" },
  { code: "uk", native: "Українська", group: "cis" },
  { code: "be", native: "Беларуская", group: "cis" },
  { code: "ky", native: "Кыргызча", group: "cis" },
  { code: "uz", native: "Oʻzbekcha", group: "cis" },
  { code: "az", native: "Azərbaycan", group: "cis" },
  { code: "hy", native: "Հայերեն", group: "cis" },
  { code: "ka", native: "ქართული", group: "cis" },
  { code: "tg", native: "Тоҷикӣ", group: "cis" },
  { code: "tk", native: "Türkmençe", group: "cis" },
  { code: "ro", native: "Română", group: "cis" },
  { code: "zh", native: "中文", group: "asia" },
  { code: "ja", native: "日本語", group: "asia" },
  { code: "ko", native: "한국어", group: "asia" },
  { code: "hi", native: "हिन्दी", group: "asia" },
  { code: "id", native: "Indonesia", group: "asia" },
  { code: "vi", native: "Tiếng Việt", group: "asia" },
  { code: "th", native: "ไทย", group: "asia" },
  { code: "en", native: "English", group: "world" },
  { code: "tr", native: "Türkçe", group: "world" },
  { code: "es", native: "Español", group: "world" },
  { code: "pt", native: "Português", group: "world" },
  { code: "fr", native: "Français", group: "world" },
  { code: "de", native: "Deutsch", group: "world" },
  { code: "ar", native: "العربية", group: "world" },
  { code: "pl", native: "Polski", group: "world" }
];

const ru = {
  meta: {
    title: "BeynePlay — фильмы, сериалы и шоу",
    description: "BeynePlay — фильмы, сериалы и шоу. Скачайте приложение по QR и размещайте свой контент на платформе.",
    ogTitle: "BeynePlay — смотрите и размещайте контент",
    ogDescription: "Приложение в App Store и Google Play. Авторам и правообладателям — размещение, аналитика и монетизация."
  },
  aria: {
    brandHome: "BeynePlay, к началу страницы",
    navMain: "Основная навигация",
    navMobile: "Мобильная навигация",
    footerNav: "Навигация в футере",
    openMenu: "Открыть меню",
    close: "Закрыть",
    platform: "BeynePlay, открыть платформу",
    lang: "Язык сайта",
    qr: "Скачать в {store}"
  },
  nav: {
    download: "Скачать",
    catalog: "Каталог",
    creators: "Авторам",
    cabinet: "Кабинет",
    apply: "Заявка",
    contacts: "Контакты",
    watch: "Смотреть",
    watchSite: "Смотреть на сайте"
  },
  hero: {
    kicker: "Приложение BeynePlay",
    title: "Скачайте и смотрите",
    lead: "Наведите камеру на QR — откроется App Store или Google Play. Или просто нажмите на карточку.",
    watchSite: "Смотреть на сайте",
    becomePartner: "Стать партнёром",
    formats: "Фильмы · Сериалы · Шоу · Вертикальные истории",
    downloadOn: "Скачать в"
  },
  rail: { films: "Фильмы", series: "Сериалы", shows: "Шоу", vertical: "Вертикальные" },
  watch: {
    title: "Фильмы, сериалы и шоу",
    lead: "На <a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> каталог горизонтальный: кино, сериалы и шоу. В приложении — тот же мир плюс вертикальные истории."
  },
  catalog: {
    filmTitle: "Фильмы",
    filmDesc: "Полный метр и короткометражки — в горизонтальном каталоге на сайте.",
    seriesTitle: "Сериалы",
    seriesDesc: "Сезоны и серии, которые зритель досматривает в удобном темпе.",
    showTitle: "Шоу",
    showDesc: "Развлекательные и авторские программы рядом с кинокаталогом.",
    verticalTitle: "Вертикальные сериалы",
    verticalDesc: "Короткие истории под телефон — в приложении BeynePlay."
  },
  creators: {
    title: "Если у вас есть права — можно предложить контент",
    p1: "Авторы, студии и правообладатели могут загрузить на BeynePlay фильмы, сериалы, шоу и вертикальные сериалы. Мы помогаем донести каталог до зрителей и выстроить аккуратную модель дохода с просмотров.",
    p2: "Открыты к партнёрам из большинства стран. Участвовать могут юридические лица и совершеннолетние физические лица — после рассмотрения заявки и при наличии прав на материал.",
    n1: "Нужны права на показ, а не «просто ролик из интернета».",
    n2: "Партнёрство подтверждаем индивидуально, без автоматических обещаний дохода.",
    n3: "18+ для физических лиц. Для компаний — по реквизитам организации."
  },
  cabinet: {
    title: "Кабинет партнёра",
    lead: "Не публичная админ-панель сайта, а ваш рабочий кабинет: каталог, цифры и выплаты в одном месте.",
    analyticsTitle: "Аналитика просмотров",
    analyticsDesc: "Видно, что смотрят, где зритель остаётся и какие проекты держат внимание.",
    payoutsTitle: "Прозрачные выплаты",
    payoutsDesc: "Финансовая отчётность по показам — без скрытых «серых» цифр.",
    manageTitle: "Управление каталогом",
    manageDesc: "Загрузка, описания, постеры и порядок релизов — в одном кабинете.",
    moneyTitle: "Монетизация",
    moneyDesc: "Доход строится вокруг просмотров на платформе, а не вокруг разовых размещений."
  },
  apply: {
    title: "Заявка на партнёрство",
    lead: "Расскажите о себе и о контенте. Ответ на email — в течение 3–5 рабочих дней.",
    typeLegend: "Тип партнёрства",
    personTitle: "Физическое лицо",
    personDesc: "Автор или правообладатель, 18+",
    companyTitle: "Юридическое лицо / студия",
    companyDesc: "Компания, продакшн, каталог",
    name: "Контактное лицо (ФИО) *",
    namePh: "Фамилия Имя Отчество",
    email: "Email *",
    phone: "Телефон *",
    studio: "Название бренда / студии",
    city: "Страна / город",
    cityPh: "Казахстан, Алматы",
    portfolio: "Ссылка на портфолио / соцсети",
    desc: "Описание деятельности *",
    descPh: "Какой контент, на какие права, для какой аудитории...",
    note: "Отправляя заявку, вы подтверждаете, что вам есть 18 лет (для физлица) и что указанный контент принадлежит вам или вы вправе им распоряжаться.",
    submit: "Отправить заявку",
    successTitle: "Заявка отправлена",
    successText: "Мы получили данные и ответим на email в течение 3–5 рабочих дней.",
    reset: "Отправить ещё одну",
    benefitsTitle: "Что вы получите",
    b1t: "Размещение на платформе",
    b1d: "Сайт и приложение, где зрители уже смотрят",
    b2t: "Аналитика",
    b2d: "Статистика просмотров в кабинете партнёра",
    b3t: "Монетизация",
    b3d: "Понятная модель дохода с показов",
    b4t: "Сопровождение",
    b4d: "Помогаем с публикацией и продвижением каталога",
    termsTitle: "Сроки рассмотрения",
    termsText: "Каждую заявку смотрим отдельно. Ответ приходит на email в течение <strong>3–5 рабочих дней</strong>.",
    mailSubject: "Заявка партнёра: {name}",
    mailType: "Тип",
    mailName: "ФИО",
    mailPhone: "Телефон",
    mailStudio: "Студия",
    mailCity: "Город",
    mailPortfolio: "Портфолио"
  },
  contact: {
    title: "Контакты",
    lead: "Напишите нам — ответим по почте или в мессенджерах.",
    callback: "Обратный звонок"
  },
  footer: {
    tagline: "Платформа: фильмы, сериалы, микродрамы и шорт-сериалы.",
    product: "Продукт VÉLOMORIS LLP",
    city: "Казахстан, Астана"
  },
  callback: {
    title: "Обратный звонок",
    lead: "Оставьте контакты — мы свяжемся с вами.",
    name: "Имя",
    namePh: "Как к вам обращаться",
    login: "Логин",
    loginPh: "Telegram или другой логин",
    phone: "Тел. номер",
    desc: "Описание",
    descPh: "Коротко о запросе",
    send: "Отправить",
    successTitle: "Заявка отправлена",
    successText: "Мы получили ваши данные и свяжемся с вами.",
    close: "Закрыть"
  },
  lang: { groupCis: "СНГ", groupAsia: "Азия", groupWorld: "Другие страны" }
};

const en = {
  meta: {
    title: "BeynePlay — films, series and shows",
    description: "BeynePlay — films, series and shows. Scan the QR to get the app and publish your content on the platform.",
    ogTitle: "BeynePlay — watch and publish content",
    ogDescription: "Available on the App Store and Google Play. Rights holders can publish, track analytics and monetize."
  },
  aria: {
    brandHome: "BeynePlay, back to top",
    navMain: "Main navigation",
    navMobile: "Mobile navigation",
    footerNav: "Footer navigation",
    openMenu: "Open menu",
    close: "Close",
    platform: "BeynePlay, open the platform",
    lang: "Site language",
    qr: "Download on {store}"
  },
  nav: {
    download: "Download",
    catalog: "Catalog",
    creators: "Creators",
    cabinet: "Dashboard",
    apply: "Apply",
    contacts: "Contacts",
    watch: "Watch",
    watchSite: "Watch on the site"
  },
  hero: {
    kicker: "BeynePlay app",
    title: "Download and watch",
    lead: "Point your camera at the QR code to open the App Store or Google Play. Or just tap the card.",
    watchSite: "Watch on the site",
    becomePartner: "Become a partner",
    formats: "Films · Series · Shows · Vertical stories",
    downloadOn: "Get it on"
  },
  rail: { films: "Films", series: "Series", shows: "Shows", vertical: "Vertical" },
  watch: {
    title: "Films, series and shows",
    lead: "On <a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> the catalog is horizontal: films, series and shows. In the app you also get vertical stories."
  },
  catalog: {
    filmTitle: "Films",
    filmDesc: "Features and shorts in the horizontal catalog on the website.",
    seriesTitle: "Series",
    seriesDesc: "Seasons and episodes viewers can watch at their own pace.",
    showTitle: "Shows",
    showDesc: "Entertainment and original programs next to the film catalog.",
    verticalTitle: "Vertical series",
    verticalDesc: "Short stories for the phone — in the BeynePlay app."
  },
  creators: {
    title: "If you hold the rights, you can submit content",
    p1: "Authors, studios and rights holders can upload films, series, shows and vertical series to BeynePlay. We help bring catalogs to viewers and set up a careful viewing-based revenue model.",
    p2: "We welcome partners from most countries. Legal entities and adults as individuals can take part — after we review the application and confirm rights to the material.",
    n1: "You need exhibition rights, not “a clip from the internet”.",
    n2: "Partnership is confirmed case by case, with no automatic income promises.",
    n3: "18+ for individuals. Companies apply with organization details."
  },
  cabinet: {
    title: "Partner dashboard",
    lead: "Not the public site admin — your workspace: catalog, numbers and payouts in one place.",
    analyticsTitle: "Viewing analytics",
    analyticsDesc: "See what people watch, where they stay and which titles hold attention.",
    payoutsTitle: "Transparent payouts",
    payoutsDesc: "Financial reporting on views — without hidden figures.",
    manageTitle: "Catalog management",
    manageDesc: "Uploads, descriptions, posters and release order in one dashboard.",
    moneyTitle: "Monetization",
    moneyDesc: "Revenue is built around views on the platform, not one-off placements."
  },
  apply: {
    title: "Partnership application",
    lead: "Tell us about yourself and the content. We reply by email within 3–5 business days.",
    typeLegend: "Partnership type",
    personTitle: "Individual",
    personDesc: "Author or rights holder, 18+",
    companyTitle: "Legal entity / studio",
    companyDesc: "Company, production, catalog",
    name: "Contact name *",
    namePh: "Full legal name",
    email: "Email *",
    phone: "Phone *",
    studio: "Brand / studio name",
    city: "Country / city",
    cityPh: "Kazakhstan, Almaty",
    portfolio: "Portfolio / social link",
    desc: "About your work *",
    descPh: "What content, which rights, for which audience...",
    note: "By submitting, you confirm you are 18+ (as an individual) and that you own or are authorized to license the content.",
    submit: "Submit application",
    successTitle: "Application sent",
    successText: "We received your details and will reply by email within 3–5 business days.",
    reset: "Send another",
    benefitsTitle: "What you get",
    b1t: "Placement on the platform",
    b1d: "Website and app where viewers already watch",
    b2t: "Analytics",
    b2d: "Viewing stats in the partner dashboard",
    b3t: "Monetization",
    b3d: "A clear model based on views",
    b4t: "Support",
    b4d: "Help with publishing and promoting the catalog",
    termsTitle: "Review time",
    termsText: "Each application is reviewed individually. We reply by email within <strong>3–5 business days</strong>.",
    mailSubject: "Partner application: {name}",
    mailType: "Type",
    mailName: "Name",
    mailPhone: "Phone",
    mailStudio: "Studio",
    mailCity: "City",
    mailPortfolio: "Portfolio"
  },
  contact: {
    title: "Contacts",
    lead: "Write to us — we reply by email and messengers.",
    callback: "Request a call"
  },
  footer: {
    tagline: "Platform for films, series, microdramas and short series.",
    product: "A product of VÉLOMORIS LLP",
    city: "Kazakhstan, Astana"
  },
  callback: {
    title: "Request a call",
    lead: "Leave your contacts — we will get in touch.",
    name: "Name",
    namePh: "How should we address you",
    login: "Handle",
    loginPh: "Telegram or another login",
    phone: "Phone number",
    desc: "Details",
    descPh: "A short note about your request",
    send: "Send",
    successTitle: "Request sent",
    successText: "We received your details and will contact you.",
    close: "Close"
  },
  lang: { groupCis: "CIS", groupAsia: "Asia", groupWorld: "Other countries" }
};

const pick = (over) => {
  const clone = JSON.parse(JSON.stringify(en));
  const merge = (base, extra) => {
    Object.entries(extra).forEach(([key, value]) => {
      if (value && typeof value === "object" && !Array.isArray(value)) merge(base[key] ??= {}, value);
      else base[key] = value;
    });
  };
  merge(clone, over);
  return clone;
};

export const messages = {
  ru,
  en,
  kk: pick({
    meta: { title: "BeynePlay — фильмдер, сериалдар және шоу", description: "BeynePlay — фильмдер, сериалдар және шоу. QR арқылы қосымшаны жүктеп, контентіңізді платформаға орналастырыңыз." },
    nav: { download: "Жүктеу", catalog: "Каталог", creators: "Авторларға", cabinet: "Кабинет", apply: "Өтінім", contacts: "Байланыс", watch: "Көру", watchSite: "Сайтта көру" },
    hero: { kicker: "BeynePlay қосымшасы", title: "Жүктеп, көріңіз", lead: "Камераны QR-ға бағыттаңыз — App Store немесе Google Play ашылады. Немесе карточканы басыңыз.", watchSite: "Сайтта көру", becomePartner: "Серіктес болу", formats: "Фильмдер · Сериалдар · Шоу · Вертикалды хикаялар", downloadOn: "Жүктеу" },
    rail: { films: "Фильмдер", series: "Сериалдар", shows: "Шоу", vertical: "Вертикалды" },
    watch: { title: "Фильмдер, сериалдар және шоу", lead: "<a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> сайтында каталог көлденең: кино, сериалдар және шоу. Қосымшада вертикалды хикаялар да бар." },
    catalog: { filmTitle: "Фильмдер", filmDesc: "Толықметрлі және қысқаметрлі фильмдер — сайттағы көлденең каталогта.", seriesTitle: "Сериалдар", seriesDesc: "Көрермен өз қарқынымен көретін маусымдар мен сериялар.", showTitle: "Шоу", showDesc: "Кинокаталог жанындағы ойын-сауық және авторлық бағдарламалар.", verticalTitle: "Вертикалды сериалдар", verticalDesc: "Телефонға арналған қысқа хикаялар — BeynePlay қосымшасында." },
    creators: { title: "Құқығыңыз болса — контент ұсынуға болады", p1: "Авторлар, студиялар және құқық иелері BeynePlay-ге фильм, сериал, шоу және вертикалды сериал жүктей алады. Каталогты көрерменге жеткізіп, көрілімнен түсетін табыс моделін ұқыпты құруға көмектесеміз.", p2: "Көптеген елдерден серіктестерге ашықпыз. Заңды тұлғалар мен кәмелетке толған жеке тұлғалар өтінім қаралғаннан және материалға құқық расталғаннан кейін қатыса алады.", n1: "Көрсету құқығы керек, «интернеттегі ролик» емес.", n2: "Серіктестікті жеке қараймыз, автоматты табыс уәде етпейміз.", n3: "Жеке тұлғаларға 18+. Компаниялар ұйым деректемесімен." },
    cabinet: { title: "Серіктес кабинеті", lead: "Сайттың жария админкасы емес — сіздің жұмыс кабинетіңіз: каталог, көрсеткіштер және төлемдер бір жерде.", analyticsTitle: "Көрілім аналитикасы", analyticsDesc: "Не көретіні, қайда қалатыны және қай жоба назар ұстайтыны көрінеді.", payoutsTitle: "Ашық төлемдер", payoutsDesc: "Көрсетілім бойынша қаржылық есеп — жасырын цифрсыз.", manageTitle: "Каталогты басқару", manageDesc: "Жүктеу, сипаттама, постер және релиз тәртібі — бір кабинетте.", moneyTitle: "Монетизация", moneyDesc: "Табыс платформадағы көрілімге негізделеді, бір реттік орналастыруға емес." },
    apply: { title: "Серіктестік өтінімі", lead: "Өзіңіз және контент туралы айтыңыз. Жауап email-ге 3–5 жұмыс күнінде келеді.", typeLegend: "Серіктестік түрі", personTitle: "Жеке тұлға", personDesc: "Автор немесе құқық иесі, 18+", companyTitle: "Заңды тұлға / студия", companyDesc: "Компания, продакшн, каталог", name: "Байланыс тұлғасы (Аты-жөні) *", namePh: "Тегі Аты Әкесінің аты", email: "Email *", phone: "Телефон *", studio: "Бренд / студия атауы", city: "Ел / қала", cityPh: "Қазақстан, Алматы", portfolio: "Портфолио / әлеуметтік желі сілтемесі", desc: "Қызмет сипаттамасы *", descPh: "Қандай контент, қандай құқық, қандай аудитория...", note: "Өтінім жібере отырып, 18 жасқа толғаныңызды (жеке тұлға үшін) және көрсетілген контентке құқығыңыз бар екенін растайсыз.", submit: "Өтінім жіберу", successTitle: "Өтінім жіберілді", successText: "Деректерді алдық, 3–5 жұмыс күнінде email-ге жауап береміз.", reset: "Тағы бір өтінім", benefitsTitle: "Не аласыз", b1t: "Платформада орналастыру", b1d: "Көрермен бар сайт пен қосымша", b2t: "Аналитика", b2d: "Серіктес кабинетіндегі көрілім статистикасы", b3t: "Монетизация", b3d: "Көрсетілімнен түсетін түсінікті табыс моделі", b4t: "Қолдау", b4d: "Жариялау мен каталогты ілгерілетуге көмектесеміз", termsTitle: "Қарау мерзімі", termsText: "Әр өтінімді жеке қараймыз. Жауап email-ге <strong>3–5 жұмыс күнінде</strong> келеді.", mailSubject: "Серіктес өтінімі: {name}", mailType: "Түрі", mailName: "Аты-жөні", mailPhone: "Телефон", mailStudio: "Студия", mailCity: "Қала", mailPortfolio: "Портфолио" },
    contact: { title: "Байланыс", lead: "Жазыңыз — пошта немесе мессенджер арқылы жауап береміз.", callback: "Кері қоңырау" },
    footer: { tagline: "Платформа: фильмдер, сериалдар, микродрама және шорт-сериалдар.", product: "VÉLOMORIS LLP өнімі", city: "Қазақстан, Астана" },
    callback: { title: "Кері қоңырау", lead: "Байланыс қалдырыңыз — хабарласамыз.", name: "Аты", namePh: "Қалай жонданайық", login: "Логин", loginPh: "Telegram немесе басқа логин", phone: "Телефон", desc: "Сипаттама", descPh: "Сұраныс туралы қысқаша", send: "Жіберу", successTitle: "Өтінім жіберілді", successText: "Деректерді алдық, хабарласамыз.", close: "Жабу" },
    lang: { groupCis: "ТМД", groupAsia: "Азия", groupWorld: "Басқа елдер" },
    aria: { brandHome: "BeynePlay, бет басына", navMain: "Негізгі навигация", navMobile: "Мобильді мәзір", footerNav: "Төменгі навигация", openMenu: "Мәзірді ашу", close: "Жабу", platform: "BeynePlay, платформаны ашу", lang: "Сайт тілі", qr: "{store} ішінен жүктеу" }
  }),
  uk: pick({
    meta: { title: "BeynePlay — фільми, серіали та шоу", description: "BeynePlay — фільми, серіали та шоу. Завантажте застосунок за QR і розміщуйте контент на платформі." },
    nav: { download: "Завантажити", catalog: "Каталог", creators: "Авторам", cabinet: "Кабінет", apply: "Заявка", contacts: "Контакти", watch: "Дивитися", watchSite: "Дивитися на сайті" },
    hero: { kicker: "Застосунок BeynePlay", title: "Завантажте і дивіться", lead: "Наведіть камеру на QR — відкриється App Store або Google Play. Або просто натисніть картку.", watchSite: "Дивитися на сайті", becomePartner: "Стати партнером", formats: "Фільми · Серіали · Шоу · Вертикальні історії", downloadOn: "Завантажити в" },
    rail: { films: "Фільми", series: "Серіали", shows: "Шоу", vertical: "Вертикальні" },
    watch: { title: "Фільми, серіали та шоу", lead: "На <a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> каталог горизонтальний: кіно, серіали та шоу. У застосунку — ще й вертикальні історії." },
    catalog: { filmTitle: "Фільми", filmDesc: "Повний метр і короткометражки — в горизонтальному каталозі на сайті.", seriesTitle: "Серіали", seriesDesc: "Сезони й серії, які глядач дивиться у зручному темпі.", showTitle: "Шоу", showDesc: "Розважальні та авторські програми поруч із кінокаталогом.", verticalTitle: "Вертикальні серіали", verticalDesc: "Короткі історії під телефон — у застосунку BeynePlay." },
    creators: { title: "Якщо є права — можна запропонувати контент", p1: "Автори, студії та правовласники можуть завантажити на BeynePlay фільми, серіали, шоу та вертикальні серіали. Ми допомагаємо донести каталог до глядачів і вибудувати акуратну модель доходу з переглядів.", p2: "Відкриті до партнерів із більшості країн. Брати участь можуть юридичні особи та повнолітні фізичні особи — після розгляду заявки та за наявності прав на матеріал.", n1: "Потрібні права на показ, а не «просто ролик з інтернету».", n2: "Партнерство підтверджуємо індивідуально, без автоматичних обіцянок доходу.", n3: "18+ для фізичних осіб. Для компаній — за реквізитами організації." },
    cabinet: { title: "Кабінет партнера", lead: "Не публічна адмінка сайту, а ваш робочий кабінет: каталог, цифри й виплати в одному місці.", analyticsTitle: "Аналітика переглядів", analyticsDesc: "Видно, що дивляться, де глядач лишається і які проєкти тримають увагу.", payoutsTitle: "Прозорі виплати", payoutsDesc: "Фінансова звітність за показами — без прихованих цифр.", manageTitle: "Керування каталогом", manageDesc: "Завантаження, описи, постери й порядок релізів — в одному кабінеті.", moneyTitle: "Монетизація", moneyDesc: "Дохід будується навколо переглядів на платформі, а не разових розміщень." },
    apply: { title: "Заявка на партнерство", lead: "Розкажіть про себе і контент. Відповідь на email — протягом 3–5 робочих днів.", typeLegend: "Тип партнерства", personTitle: "Фізична особа", personDesc: "Автор або правовласник, 18+", companyTitle: "Юридична особа / студія", companyDesc: "Компанія, продакшн, каталог", name: "Контактна особа (ПІБ) *", namePh: "Прізвище Ім'я По батькові", phone: "Телефон *", studio: "Назва бренду / студії", city: "Країна / місто", cityPh: "Казахстан, Алмати", portfolio: "Посилання на портфоліо / соцмережі", desc: "Опис діяльності *", descPh: "Який контент, на які права, для якої аудиторії...", note: "Надсилаючи заявку, ви підтверджуєте, що вам є 18 років (для фізособи) і що вказаний контент належить вам або ви маєте право ним розпоряджатися.", submit: "Надіслати заявку", successTitle: "Заявку надіслано", successText: "Ми отримали дані й відповімо на email протягом 3–5 робочих днів.", reset: "Надіслати ще одну", benefitsTitle: "Що ви отримаєте", b1t: "Розміщення на платформі", b1d: "Сайт і застосунок, де вже дивляться", b2t: "Аналітика", b2d: "Статистика переглядів у кабінеті партнера", b3t: "Монетизація", b3d: "Зрозуміла модель доходу з показів", b4t: "Супровід", b4d: "Допомагаємо з публікацією та просуванням каталогу", termsTitle: "Строки розгляду", termsText: "Кожну заявку розглядаємо окремо. Відповідь на email протягом <strong>3–5 робочих днів</strong>.", mailSubject: "Заявка партнера: {name}", mailType: "Тип", mailName: "ПІБ", mailPhone: "Телефон", mailStudio: "Студія", mailCity: "Місто", mailPortfolio: "Портфоліо" },
    contact: { title: "Контакти", lead: "Напишіть нам — відповімо поштою або в месенджерах.", callback: "Зворотний дзвінок" },
    footer: { tagline: "Платформа: фільми, серіали, мікродрами та шорт-серіали.", product: "Продукт VÉLOMORIS LLP", city: "Казахстан, Астана" },
    callback: { title: "Зворотний дзвінок", lead: "Залиште контакти — ми зв'яжемося з вами.", name: "Ім'я", namePh: "Як до вас звертатися", login: "Логін", loginPh: "Telegram або інший логін", phone: "Тел. номер", desc: "Опис", descPh: "Коротко про запит", send: "Надіслати", successTitle: "Заявку надіслано", successText: "Ми отримали ваші дані і зв'яжемося з вами.", close: "Закрити" },
    lang: { groupCis: "СНД", groupAsia: "Азія", groupWorld: "Інші країни" },
    aria: { brandHome: "BeynePlay, на початок сторінки", openMenu: "Відкрити меню", close: "Закрити", lang: "Мова сайту", qr: "Завантажити в {store}" }
  }),
  zh: pick({
    meta: { title: "BeynePlay — 电影、剧集与综艺", description: "BeynePlay — 电影、剧集与综艺。扫描二维码下载应用，并在平台发布您的内容。" },
    nav: { download: "下载", catalog: "片库", creators: "创作者", cabinet: "后台", apply: "申请", contacts: "联系", watch: "观看", watchSite: "在网站观看" },
    hero: { kicker: "BeynePlay 应用", title: "下载并观看", lead: "用相机扫描二维码即可打开 App Store 或 Google Play。也可以直接点击卡片。", watchSite: "在网站观看", becomePartner: "成为合作伙伴", formats: "电影 · 剧集 · 综艺 · 竖屏故事", downloadOn: "下载自" },
    rail: { films: "电影", series: "剧集", shows: "综艺", vertical: "竖屏" },
    watch: { title: "电影、剧集与综艺", lead: "在 <a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a>，片库为横屏：电影、剧集和综艺。应用内还有竖屏故事。" },
    catalog: { filmTitle: "电影", filmDesc: "长片与短片，位于网站横屏片库。", seriesTitle: "剧集", seriesDesc: "观众可按自己节奏观看的季与集。", showTitle: "综艺", showDesc: "与电影片库并列的娱乐与原创节目。", verticalTitle: "竖屏剧", verticalDesc: "适合手机的短故事 — 在 BeynePlay 应用中。" },
    creators: { title: "如果您拥有版权，可以提交内容", p1: "作者、制片公司和版权方可在 BeynePlay 上传电影、剧集、综艺和竖屏剧。我们帮助把片库送到观众面前，并建立谨慎的按播放分成模式。", p2: "我们面向大多数国家的合作伙伴。法人和年满 18 岁的自然人可在审核申请并确认版权后参与。", n1: "需要放映权，而不是“网上随手找的片段”。", n2: "合作逐案确认，不自动承诺收入。", n3: "自然人须满 18 岁。公司请提供机构信息。" },
    cabinet: { title: "合作伙伴后台", lead: "不是网站公开管理后台，而是您的工作台：片库、数据和结算集中一处。", analyticsTitle: "播放分析", analyticsDesc: "看清观众在看什么、停在哪里、哪些项目留得住注意力。", payoutsTitle: "透明结算", payoutsDesc: "按播放的财务报告 — 没有隐藏数字。", manageTitle: "片库管理", manageDesc: "上传、简介、海报和上线顺序都在一个后台。", moneyTitle: "变现", moneyDesc: "收入围绕平台播放，而不是一次性投放。" },
    apply: { title: "合作申请", lead: "介绍您自己和内容。我们将在 3–5 个工作日内通过邮件回复。", typeLegend: "合作类型", personTitle: "自然人", personDesc: "作者或版权方，18+", companyTitle: "法人 / 制片公司", companyDesc: "公司、制作、片库", name: "联系人（姓名） *", namePh: "法定全名", phone: "电话 *", studio: "品牌 / 公司名称", city: "国家 / 城市", cityPh: "哈萨克斯坦，阿拉木图", portfolio: "作品集 / 社交链接", desc: "业务说明 *", descPh: "什么内容、哪些权利、面向谁...", note: "提交即表示您确认已满 18 岁（自然人）且拥有或有权授权所述内容。", submit: "提交申请", successTitle: "申请已发送", successText: "我们已收到资料，将在 3–5 个工作日内邮件回复。", reset: "再发一份", benefitsTitle: "您将获得", b1t: "平台上架", b1d: "观众已经在看的网站和应用", b2t: "数据分析", b2d: "合作后台中的播放统计", b3t: "变现", b3d: "基于播放的清晰模式", b4t: "支持", b4d: "协助发布和推广片库", termsTitle: "审核周期", termsText: "每份申请单独审核。邮件回复在 <strong>3–5 个工作日</strong>内。", mailSubject: "合作申请：{name}", mailType: "类型", mailName: "姓名", mailPhone: "电话", mailStudio: "公司", mailCity: "城市", mailPortfolio: "作品集" },
    contact: { title: "联系我们", lead: "来信即可 — 我们通过邮件和即时通讯回复。", callback: "预约回电" },
    footer: { tagline: "电影、剧集、微短剧与竖屏剧平台。", product: "VÉLOMORIS LLP 产品", city: "哈萨克斯坦，阿斯塔纳" },
    callback: { title: "预约回电", lead: "留下联系方式 — 我们会与您联系。", name: "姓名", namePh: "如何称呼您", login: "账号", loginPh: "Telegram 或其他账号", phone: "电话", desc: "说明", descPh: "简要说明需求", send: "发送", successTitle: "已提交", successText: "我们已收到资料，会与您联系。", close: "关闭" },
    lang: { groupCis: "独联体", groupAsia: "亚洲", groupWorld: "其他国家" },
    aria: { openMenu: "打开菜单", close: "关闭", lang: "网站语言", qr: "在 {store} 下载" }
  }),
  ja: pick({
    meta: { title: "BeynePlay — 映画・ドラマ・番組", description: "BeynePlay — 映画、ドラマ、番組。QRでアプリを入手し、作品を掲載できます。" },
    nav: { download: "ダウンロード", catalog: "カタログ", creators: "クリエイター", cabinet: "ダッシュボード", apply: "申請", contacts: "連絡先", watch: "視聴", watchSite: "サイトで見る" },
    hero: { kicker: "BeynePlayアプリ", title: "ダウンロードして視聴", lead: "QRにカメラを向けると App Store または Google Play が開きます。カードをタップしても構いません。", watchSite: "サイトで見る", becomePartner: "パートナーになる", formats: "映画 · ドラマ · 番組 · 縦型ストーリー", downloadOn: "入手" },
    rail: { films: "映画", series: "ドラマ", shows: "番組", vertical: "縦型" },
    watch: { title: "映画・ドラマ・番組", lead: "<a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> のカタログは横型：映画、ドラマ、番組。アプリでは縦型作品も視聴できます。" },
    catalog: { filmTitle: "映画", filmDesc: "長編と短編はサイトの横型カタログにあります。", seriesTitle: "ドラマ", seriesDesc: "自分のペースで観られるシーズンとエピソード。", showTitle: "番組", showDesc: "映画カタログと並ぶエンタメとオリジナル番組。", verticalTitle: "縦型ドラマ", verticalDesc: "スマホ向けの短い物語 — BeynePlayアプリで。" },
    creators: { title: "権利をお持ちなら、作品を提案できます", p1: "作者、スタジオ、権利者は BeynePlay に映画、ドラマ、番組、縦型ドラマをアップロードできます。カタログを視聴者に届け、視聴に基づく慎重な収益モデルづくりを支援します。", p2: "多くの国のパートナーを歓迎します。法人と成年の個人は、申請審査と権利確認の後に参加できます。", n1: "インターネット上のクリップではなく、上映権が必要です。", n2: "提携は個別に確認し、自動的な収入を約束しません。", n3: "個人は18歳以上。法人は組織情報で申請します。" },
    cabinet: { title: "パートナーダッシュボード", lead: "公開サイトの管理画面ではなく、あなたの作業スペース。カタログ、数字、支払いが一つに。", analyticsTitle: "視聴分析", analyticsDesc: "何が観られ、どこで止まり、どの作品が注目を集めるかが分かります。", payoutsTitle: "透明な支払い", payoutsDesc: "視聴に基づく財務報告 — 隠れた数字はありません。", manageTitle: "カタログ管理", manageDesc: "アップロード、説明、ポスター、公開順を一つの画面で。", moneyTitle: "収益化", moneyDesc: "収益は単発掲載ではなく、プラットフォーム上の視聴を軸にします。" },
    apply: { title: "パートナー申請", lead: "ご自身と作品についてお知らせください。3〜5営業日以内にメールで返信します。", typeLegend: "パートナー種別", personTitle: "個人", personDesc: "作者または権利者、18歳以上", companyTitle: "法人 / スタジオ", companyDesc: "会社、制作、カタログ", name: "担当者名 *", namePh: "正式な氏名", phone: "電話 *", studio: "ブランド / スタジオ名", city: "国 / 都市", cityPh: "カザフスタン、アルマトイ", portfolio: "ポートフォリオ / SNS", desc: "活動内容 *", descPh: "どんな作品、どの権利、どの視聴者向けか...", note: "送信により、個人の場合は18歳以上であること、記載の作品を所有またはライセンスできることを確認します。", submit: "申請を送る", successTitle: "申請を送信しました", successText: "内容を受領しました。3〜5営業日以内にメールで返信します。", reset: "もう一件送る", benefitsTitle: "得られること", b1t: "プラットフォーム掲載", b1d: "視聴者がすでにいるサイトとアプリ", b2t: "分析", b2d: "パートナー画面の視聴統計", b3t: "収益化", b3d: "視聴に基づく明確なモデル", b4t: "サポート", b4d: "公開とカタログの周知を支援", termsTitle: "審査期間", termsText: "申請は一件ずつ確認します。メール返信は<strong>3〜5営業日</strong>以内です。", mailSubject: "パートナー申請: {name}", mailType: "種別", mailName: "氏名", mailPhone: "電話", mailStudio: "スタジオ", mailCity: "都市", mailPortfolio: "ポートフォリオ" },
    contact: { title: "お問い合わせ", lead: "メールまたはメッセンジャーでご連絡ください。", callback: "折り返し電話" },
    footer: { tagline: "映画、ドラマ、マイクロドラマ、短編シリーズのプラットフォーム。", product: "VÉLOMORIS LLPの製品", city: "カザフスタン、アスタナ" },
    callback: { title: "折り返し電話", lead: "連絡先を残してください。こちらからご連絡します。", name: "お名前", namePh: "呼び名", login: "ID", loginPh: "Telegramなど", phone: "電話番号", desc: "内容", descPh: "ご用件を短く", send: "送信", successTitle: "送信しました", successText: "内容を受領しました。ご連絡します。", close: "閉じる" },
    lang: { groupCis: "CIS", groupAsia: "アジア", groupWorld: "その他" },
    aria: { openMenu: "メニューを開く", close: "閉じる", lang: "サイトの言語", qr: "{store}で入手" }
  }),
  ko: pick({
    meta: { title: "BeynePlay — 영화, 시리즈, 쇼", description: "BeynePlay — 영화, 시리즈, 쇼. QR로 앱을 받고 플랫폼에 콘텐츠를 올리세요." },
    nav: { download: "다운로드", catalog: "카탈로그", creators: "창작자", cabinet: "대시보드", apply: "신청", contacts: "연락처", watch: "시청", watchSite: "사이트에서 보기" },
    hero: { kicker: "BeynePlay 앱", title: "다운로드하고 시청하세요", lead: "카메라로 QR을 비추면 App Store 또는 Google Play가 열립니다. 카드를 눌러도 됩니다.", watchSite: "사이트에서 보기", becomePartner: "파트너 되기", formats: "영화 · 시리즈 · 쇼 · 세로형 스토리", downloadOn: "다운로드" },
    rail: { films: "영화", series: "시리즈", shows: "쇼", vertical: "세로형" },
    watch: { title: "영화, 시리즈, 쇼", lead: "<a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> 카탈로그는 가로형입니다: 영화, 시리즈, 쇼. 앱에서는 세로형 스토리도 볼 수 있습니다." },
    catalog: { filmTitle: "영화", filmDesc: "장편과 단편은 웹사이트 가로 카탈로그에 있습니다.", seriesTitle: "시리즈", seriesDesc: "시청자가 편한 속도로 보는 시즌과 에피소드.", showTitle: "쇼", showDesc: "영화 카탈로그 옆의 엔터테인먼트와 오리지널 프로그램.", verticalTitle: "세로형 시리즈", verticalDesc: "휴대폰용 짧은 이야기 — BeynePlay 앱에서." },
    creators: { title: "권리가 있다면 콘텐츠를 제안할 수 있습니다", p1: "작가, 스튜디오, 권리자는 BeynePlay에 영화, 시리즈, 쇼, 세로형 시리즈를 올릴 수 있습니다. 카탈로그를 시청자에게 전하고 신중한 시청 기반 수익 모델을 돕습니다.", p2: "대부분의 국가 파트너를 환영합니다. 법인과 성인 개인은 신청 검토와 권리 확인 후 참여할 수 있습니다.", n1: "인터넷 영상이 아니라 상영권이 필요합니다.", n2: "파트너십은 건별로 확인하며 자동 수익을 약속하지 않습니다.", n3: "개인은 만 18세 이상. 회사는 조직 정보로 신청합니다." },
    cabinet: { title: "파트너 대시보드", lead: "공개 사이트 관리자가 아니라 작업 공간입니다. 카탈로그, 수치, 정산이 한곳에.", analyticsTitle: "시청 분석", analyticsDesc: "무엇을 보고, 어디에 머물며, 어떤 작품이 관심을 끄는지 보입니다.", payoutsTitle: "투명한 정산", payoutsDesc: "조회 기반 재무 보고 — 숨은 숫자 없이.", manageTitle: "카탈로그 관리", manageDesc: "업로드, 설명, 포스터, 공개 순서를 한 화면에서.", moneyTitle: "수익화", moneyDesc: "수익은 일회성 게재가 아니라 플랫폼 시청을 중심으로 합니다." },
    apply: { title: "파트너 신청", lead: "본인과 콘텐츠를 알려 주세요. 영업일 3–5일 안에 이메일로 답합니다.", typeLegend: "파트너 유형", personTitle: "개인", personDesc: "작가 또는 권리자, 18+", companyTitle: "법인 / 스튜디오", companyDesc: "회사, 제작, 카탈로그", name: "담당자 이름 *", namePh: "법적 성명", phone: "전화 *", studio: "브랜드 / 스튜디오명", city: "국가 / 도시", cityPh: "카자흐스탄, 알마티", portfolio: "포트폴리오 / SNS", desc: "활동 설명 *", descPh: "어떤 콘텐츠, 어떤 권리, 어떤 시청자...", note: "제출하면 개인인 경우 만 18세 이상이며 해당 콘텐츠를 소유하거나 라이선스할 권한이 있음을 확인합니다.", submit: "신청 보내기", successTitle: "신청이 전송되었습니다", successText: "내용을 받았으며 영업일 3–5일 안에 이메일로 답합니다.", reset: "하나 더 보내기", benefitsTitle: "제공 내용", b1t: "플랫폼 게재", b1d: "시청자가 이미 있는 사이트와 앱", b2t: "분석", b2d: "파트너 화면의 시청 통계", b3t: "수익화", b3d: "조회 기반의 명확한 모델", b4t: "지원", b4d: "공개와 카탈로그 홍보를 돕습니다", termsTitle: "검토 기간", termsText: "각 신청을 개별 검토합니다. 이메일은 <strong>영업일 3–5일</strong> 안에 드립니다.", mailSubject: "파트너 신청: {name}", mailType: "유형", mailName: "이름", mailPhone: "전화", mailStudio: "스튜디오", mailCity: "도시", mailPortfolio: "포트폴리오" },
    contact: { title: "연락처", lead: "이메일이나 메신저로 문의하세요.", callback: "전화 요청" },
    footer: { tagline: "영화, 시리즈, 마이크로드라마, 숏폼 시리즈 플랫폼.", product: "VÉLOMORIS LLP 제품", city: "카자흐스탄, 아스타나" },
    callback: { title: "전화 요청", lead: "연락처를 남겨 주세요. 연락드리겠습니다.", name: "이름", namePh: "호칭", login: "아이디", loginPh: "텔레그램 등", phone: "전화번호", desc: "내용", descPh: "요청을 짧게", send: "보내기", successTitle: "전송됨", successText: "내용을 받았으며 연락드리겠습니다.", close: "닫기" },
    lang: { groupCis: "CIS", groupAsia: "아시아", groupWorld: "기타 국가" },
    aria: { openMenu: "메뉴 열기", close: "닫기", lang: "사이트 언어", qr: "{store}에서 받기" }
  }),
  hi: pick({
    meta: { title: "BeynePlay — फ़िल्में, सीरीज़ और शो", description: "BeynePlay — फ़िल्में, सीरीज़ और शो। QR से ऐप डाउनलोड करें और प्लेटफ़ॉर्म पर सामग्री प्रकाशित करें।" },
    nav: { download: "डाउनलोड", catalog: "कैटलॉग", creators: "रचनाकार", cabinet: "डैशबोर्ड", apply: "आवेदन", contacts: "संपर्क", watch: "देखें", watchSite: "साइट पर देखें" },
    hero: { kicker: "BeynePlay ऐप", title: "डाउनलोड करें और देखें", lead: "कैमरा QR पर लगाएँ — App Store या Google Play खुलेगा। या कार्ड पर टैप करें।", watchSite: "साइट पर देखें", becomePartner: "पार्टनर बनें", formats: "फ़िल्में · सीरीज़ · शो · वर्टिकल कहानियाँ", downloadOn: "डाउनलोड" },
    rail: { films: "फ़िल्में", series: "सीरीज़", shows: "शो", vertical: "वर्टिकल" },
    watch: { title: "फ़िल्में, सीरीज़ और शो", lead: "<a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> पर कैटलॉग हॉरिज़ॉन्टल है: फ़िल्में, सीरीज़ और शो। ऐप में वर्टिकल कहानियाँ भी हैं।" },
    catalog: { filmTitle: "फ़िल्में", filmDesc: "फ़ीचर और शॉर्ट — वेबसाइट के हॉरिज़ॉन्टल कैटलॉग में।", seriesTitle: "सीरीज़", seriesDesc: "सीज़न और एपिसोड जिन्हें दर्शक अपनी गति से देखें।", showTitle: "शो", showDesc: "फ़िल्म कैटलॉग के साथ मनोरंजन और ओरिजिनल कार्यक्रम।", verticalTitle: "वर्टिकल सीरीज़", verticalDesc: "फ़ोन के लिए छोटी कहानियाँ — BeynePlay ऐप में।" },
    creators: { title: "अगर अधिकार आपके हैं, सामग्री भेज सकते हैं", p1: "लेखक, स्टूडियो और अधिकार धारक BeynePlay पर फ़िल्में, सीरीज़, शो और वर्टिकल सीरीज़ अपलोड कर सकते हैं। हम कैटलॉग दर्शकों तक पहुँचाने और सावधानी से व्यू-आधारित आय मॉडल बनाने में मदद करते हैं।", p2: "अधिकांश देशों के पार्टनर का स्वागत है। कानूनी संस्थाएँ और वयस्क व्यक्ति आवेदन की समीक्षा और अधिकार की पुष्टि के बाद भाग ले सकते हैं।", n1: "इंटरनेट क्लिप नहीं, प्रदर्शन अधिकार चाहिए।", n2: "साझेदारी मामले-दर-मामले पुष्टि होती है, स्वचालित आय का वादा नहीं।", n3: "व्यक्तियों के लिए 18+। कंपनियाँ संगठन विवरण से आवेदन करें।" },
    cabinet: { title: "पार्टनर डैशबोर्ड", lead: "सार्वजनिक साइट एडमिन नहीं — आपका कार्यक्षेत्र: कैटलॉग, आँकड़े और भुगतान एक जगह।", analyticsTitle: "व्यू एनालिटिक्स", analyticsDesc: "क्या देखा जा रहा है, कहाँ रुकते हैं और कौन से प्रोजेक्ट ध्यान रखते हैं।", payoutsTitle: "पारदर्शी भुगतान", payoutsDesc: "व्यू पर वित्तीय रिपोर्ट — छिपे आँकड़ों के बिना।", manageTitle: "कैटलॉग प्रबंधन", manageDesc: "अपलोड, विवरण, पोस्टर और रिलीज़ क्रम एक डैशबोर्ड में।", moneyTitle: "मोनेटाइज़ेशन", moneyDesc: "आय प्लेटफ़ॉर्म व्यू के इर्द-गिर्द है, एकबारगी प्लेसमेंट के नहीं।" },
    apply: { title: "पार्टनरशिप आवेदन", lead: "अपने और सामग्री के बारे में बताएँ। 3–5 कार्य दिवसों में ईमेल से जवाब देंगे।", typeLegend: "पार्टनरशिप प्रकार", personTitle: "व्यक्ति", personDesc: "लेखक या अधिकार धारक, 18+", companyTitle: "कंपनी / स्टूडियो", companyDesc: "कंपनी, प्रोडक्शन, कैटलॉग", name: "संपर्क नाम *", namePh: "पूरा कानूनी नाम", phone: "फ़ोन *", studio: "ब्रांड / स्टूडियो नाम", city: "देश / शहर", cityPh: "कज़ाखस्तान, अल्माटी", portfolio: "पोर्टफ़ोलियो / सोशल लिंक", desc: "कार्य का विवरण *", descPh: "कौन सी सामग्री, कौन से अधिकार, किस दर्शक के लिए...", note: "भेजकर आप पुष्टि करते हैं कि व्यक्ति के रूप में आपकी आयु 18+ है और दी गई सामग्री आपके पास है या लाइसेंस का अधिकार है।", submit: "आवेदन भेजें", successTitle: "आवेदन भेजा गया", successText: "विवरण मिल गया। 3–5 कार्य दिवसों में ईमेल से जवाब देंगे।", reset: "एक और भेजें", benefitsTitle: "आपको क्या मिलेगा", b1t: "प्लेटफ़ॉर्म पर प्रकाशन", b1d: "साइट और ऐप जहाँ दर्शक पहले से देख रहे हैं", b2t: "एनालिटिक्स", b2d: "पार्टनर डैशबोर्ड में व्यू आँकड़े", b3t: "मोनेटाइज़ेशन", b3d: "व्यू पर आधारित स्पष्ट मॉडल", b4t: "सहायता", b4d: "प्रकाशन और कैटलॉग प्रचार में मदद", termsTitle: "समीक्षा समय", termsText: "हर आवेदन अलग देखा जाता है। ईमेल जवाब <strong>3–5 कार्य दिवसों</strong> में।", mailSubject: "पार्टनर आवेदन: {name}", mailType: "प्रकार", mailName: "नाम", mailPhone: "फ़ोन", mailStudio: "स्टूडियो", mailCity: "शहर", mailPortfolio: "पोर्टफ़ोलियो" },
    contact: { title: "संपर्क", lead: "लिखें — ईमेल और मैसेजर से जवाब देंगे।", callback: "कॉल का अनुरोध" },
    footer: { tagline: "फ़िल्म, सीरीज़, माइक्रोड्रामा और शॉर्ट सीरीज़ का प्लेटफ़ॉर्म।", product: "VÉLOMORIS LLP का उत्पाद", city: "कज़ाखस्तान, अस्ताना" },
    callback: { title: "कॉल का अनुरोध", lead: "संपर्क छोड़ें — हम संपर्क करेंगे।", name: "नाम", namePh: "कैसे संबोधित करें", login: "लॉगिन", loginPh: "Telegram या अन्य", phone: "फ़ोन नंबर", desc: "विवरण", descPh: "अनुरोध संक्षेप में", send: "भेजें", successTitle: "भेजा गया", successText: "विवरण मिल गया, संपर्क करेंगे।", close: "बंद करें" },
    lang: { groupCis: "CIS", groupAsia: "एशिया", groupWorld: "अन्य देश" },
    aria: { openMenu: "मेनू खोलें", close: "बंद करें", lang: "साइट भाषा", qr: "{store} पर डाउनलोड" }
  }),
  tr: pick({
    meta: { title: "BeynePlay — filmler, diziler ve şovlar", description: "BeynePlay — filmler, diziler ve şovlar. QR ile uygulamayı indirin ve içeriğinizi platforma yükleyin." },
    nav: { download: "İndir", catalog: "Katalog", creators: "Üreticiler", cabinet: "Panel", apply: "Başvuru", contacts: "İletişim", watch: "İzle", watchSite: "Sitede izle" },
    hero: { kicker: "BeynePlay uygulaması", title: "İndirin ve izleyin", lead: "Kamerayı QR’a tutun — App Store veya Google Play açılır. Ya da karta dokunun.", watchSite: "Sitede izle", becomePartner: "Partner olun", formats: "Filmler · Diziler · Şovlar · Dikey hikâyeler", downloadOn: "İndir" },
    rail: { films: "Filmler", series: "Diziler", shows: "Şovlar", vertical: "Dikey" },
    watch: { title: "Filmler, diziler ve şovlar", lead: "<a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> kataloğu yataydır: film, dizi ve şov. Uygulamada dikey hikâyeler de vardır." },
    catalog: { filmTitle: "Filmler", filmDesc: "Uzun ve kısa metraj — sitedeki yatay katalogda.", seriesTitle: "Diziler", seriesDesc: "İzleyicinin kendi temposunda izlediği sezon ve bölümler.", showTitle: "Şovlar", showDesc: "Film kataloğunun yanındaki eğlence ve özgün programlar.", verticalTitle: "Dikey diziler", verticalDesc: "Telefon için kısa hikâyeler — BeynePlay uygulamasında." },
    creators: { title: "Haklarınız varsa içerik önerebilirsiniz", p1: "Yazarlar, stüdyolar ve hak sahipleri BeynePlay’e film, dizi, şov ve dikey dizi yükleyebilir. Kataloğu izleyiciye ulaştırmaya ve izlenmeye dayalı dikkatli bir gelir modeli kurmaya yardımcı oluruz.", p2: "Çoğu ülkeden partnerlere açığız. Tüzel kişiler ve reşit gerçek kişiler, başvuru incelendikten ve haklar doğrulandıktan sonra katılabilir.", n1: "İnternetten bir klip değil, gösterim hakkı gerekir.", n2: "Ortaklık tek tek onaylanır; otomatik gelir vaadi yoktur.", n3: "Gerçek kişiler için 18+. Şirketler kurum bilgileriyle başvurur." },
    cabinet: { title: "Partner paneli", lead: "Sitenin genel yönetim paneli değil — çalışma alanınız: katalog, rakamlar ve ödemeler bir arada.", analyticsTitle: "İzlenme analitiği", analyticsDesc: "Ne izlendiği, nerede kalındığı ve hangi işlerin ilgi tuttuğu görünür.", payoutsTitle: "Şeffaf ödemeler", payoutsDesc: "Gösterimlere göre mali rapor — gizli rakam yok.", manageTitle: "Katalog yönetimi", manageDesc: "Yükleme, açıklama, poster ve yayın sırası tek panelde.", moneyTitle: "Gelir modeli", moneyDesc: "Gelir tek seferlik yerleştirmeye değil, platform izlenmesine dayanır." },
    apply: { title: "Ortaklık başvurusu", lead: "Kendiniz ve içerik hakkında yazın. 3–5 iş günü içinde e-posta ile dönüş yaparız.", typeLegend: "Ortaklık türü", personTitle: "Gerçek kişi", personDesc: "Yazar veya hak sahibi, 18+", companyTitle: "Tüzel kişi / stüdyo", companyDesc: "Şirket, prodüksiyon, katalog", name: "İletişim kişisi *", namePh: "Tam yasal ad", phone: "Telefon *", studio: "Marka / stüdyo adı", city: "Ülke / şehir", cityPh: "Kazakistan, Almatı", portfolio: "Portföy / sosyal bağlantı", desc: "Faaliyet açıklaması *", descPh: "Hangi içerik, hangi haklar, hangi izleyici...", note: "Göndererek 18 yaşından büyük olduğunuzu (gerçek kişi) ve belirtilen içeriğe sahip olduğunuzu veya lisans yetkiniz olduğunu onaylarsınız.", submit: "Başvuruyu gönder", successTitle: "Başvuru gönderildi", successText: "Bilgileri aldık, 3–5 iş günü içinde e-posta ile dönüş yapacağız.", reset: "Bir tane daha gönder", benefitsTitle: "Neler sunulur", b1t: "Platformda yayın", b1d: "İzleyicinin zaten olduğu site ve uygulama", b2t: "Analitik", b2d: "Partner panelindeki izlenme istatistikleri", b3t: "Gelir", b3d: "İzlenmeye dayalı net model", b4t: "Destek", b4d: "Yayın ve katalog tanıtımında yardım", termsTitle: "İnceleme süresi", termsText: "Her başvuru ayrı incelenir. E-posta yanıtı <strong>3–5 iş günü</strong> içinde gelir.", mailSubject: "Partner başvurusu: {name}", mailType: "Tür", mailName: "Ad", mailPhone: "Telefon", mailStudio: "Stüdyo", mailCity: "Şehir", mailPortfolio: "Portföy" },
    contact: { title: "İletişim", lead: "Yazın — e-posta ve mesajlaşmadan yanıtlarız.", callback: "Geri arama" },
    footer: { tagline: "Film, dizi, mikrodram ve kısa dizi platformu.", product: "VÉLOMORIS LLP ürünü", city: "Kazakistan, Astana" },
    callback: { title: "Geri arama", lead: "İletişim bilgisi bırakın — size ulaşırız.", name: "Ad", namePh: "Nasıl hitap edelim", login: "Kullanıcı adı", loginPh: "Telegram veya başka", phone: "Telefon", desc: "Açıklama", descPh: "Talebi kısaca yazın", send: "Gönder", successTitle: "Gönderildi", successText: "Bilgileri aldık, sizinle iletişime geçeceğiz.", close: "Kapat" },
    lang: { groupCis: "BDT", groupAsia: "Asya", groupWorld: "Diğer ülkeler" },
    aria: { openMenu: "Menüyü aç", close: "Kapat", lang: "Site dili", qr: "{store} üzerinden indir" }
  }),
  be: pick({
    meta: { title: "BeynePlay — фільмы, серыялы і шоу" },
    nav: { download: "Спампаваць", catalog: "Каталог", creators: "Аўтарам", cabinet: "Кабінет", apply: "Заяўка", contacts: "Кантакты", watch: "Глядзець", watchSite: "Глядзець на сайце" },
    hero: { kicker: "Дадатак BeynePlay", title: "Спампуйце і глядзіце", lead: "Накіруйце камеру на QR — адкрыецца App Store або Google Play. Або проста націсніце картку.", watchSite: "Глядзець на сайце", becomePartner: "Стаць партнёрам", formats: "Фільмы · Серыялы · Шоу · Вертыкальныя гісторыі" },
    rail: { films: "Фільмы", series: "Серыялы", shows: "Шоу", vertical: "Вертыкальныя" },
    watch: { title: "Фільмы, серыялы і шоу", lead: "На <a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> каталог гарызантальны: кіно, серыялы і шоу. У дадатку — яшчэ і вертыкальныя гісторыі." },
    creators: { title: "Калі ёсць правы — можна прапанаваць кантэнт", p1: "Аўтары, студыі і праваўладальнікі могуць загрузіць на BeynePlay фільмы, серыялы, шоу і вертыкальныя серыялы.", p2: "Адкрытыя да партнёраў з большасці краін. Юрыдычныя асобы і паўналетнія фізічныя асобы — пасля разгляду заяўкі і пры наяўнасці правоў.", n1: "Патрэбныя правы на паказ, а не «ролік з інтэрнэту».", n2: "Партнёрства пацвярджаем індывідуальна, без аўтаматычных абяцанняў даходу.", n3: "18+ для фізічных асоб. Для кампаній — па рэквізітах арганізацыі." },
    apply: { title: "Заяўка на партнёрства", personTitle: "Фізічная асоба", companyTitle: "Юрыдычная асоба / студыя", submit: "Адправіць заяўку" },
    contact: { title: "Кантакты", callback: "Зваротны званок" },
    lang: { groupCis: "СНД", groupAsia: "Азія", groupWorld: "Іншыя краіны" }
  }),
  ky: pick({
    meta: { title: "BeynePlay — фильмдер, сериалдар жана шоу" },
    nav: { download: "Жүктөө", catalog: "Каталог", creators: "Авторлорго", cabinet: "Кабинет", apply: "Арыз", contacts: "Байланыш", watch: "Көрүү", watchSite: "Сайттан көрүү" },
    hero: { kicker: "BeynePlay колдонмосу", title: "Жүктөп көрүңүз", lead: "Камераны QR’га буруңуз — App Store же Google Play ачылат.", watchSite: "Сайттан көрүү", becomePartner: "Өнөктөш болуу" },
    rail: { films: "Фильмдер", series: "Сериалдар", shows: "Шоу", vertical: "Вертикалдуу" },
    creators: { title: "Укугуңуз болсо — контент сунуштай аласыз", n3: "Жеке жактарга 18+. Компаниялар уюмдун реквизиттери менен." },
    apply: { title: "Өнөктөштүк арызы", personTitle: "Жеке жак", companyTitle: "Юридикалык жак / студия", submit: "Арыз жөнөтүү" },
    contact: { title: "Байланыш" },
    lang: { groupCis: "КМШ", groupAsia: "Азия", groupWorld: "Башка өлкөлөр" }
  }),
  uz: pick({
    meta: { title: "BeynePlay — filmlar, seriallar va shou" },
    nav: { download: "Yuklab olish", catalog: "Katalog", creators: "Mualliflarga", cabinet: "Kabinet", apply: "Ariza", contacts: "Aloqa", watch: "Tomosha", watchSite: "Saytda ko‘rish" },
    hero: { kicker: "BeynePlay ilovasi", title: "Yuklab oling va tomosha qiling", lead: "Kamerani QR ga tuting — App Store yoki Google Play ochiladi.", watchSite: "Saytda ko‘rish", becomePartner: "Hamkor bo‘lish" },
    rail: { films: "Filmlar", series: "Seriallar", shows: "Shou", vertical: "Vertikal" },
    creators: { title: "Huquqingiz bo‘lsa — kontent taklif qilishingiz mumkin", n3: "Jismoniy shaxslar uchun 18+. Kompaniyalar tashkilot rekvizitlari bilan." },
    apply: { title: "Hamkorlik arizasi", personTitle: "Jismoniy shaxs", companyTitle: "Yuridik shaxs / studiya", submit: "Ariza yuborish" },
    contact: { title: "Aloqa" },
    lang: { groupCis: "MDH", groupAsia: "Osiyo", groupWorld: "Boshqa mamlakatlar" }
  }),
  az: pick({
    meta: { title: "BeynePlay — filmlər, seriallar və şoular" },
    nav: { download: "Yüklə", catalog: "Kataloq", creators: "Müəlliflər", cabinet: "Kabinet", apply: "Müraciət", contacts: "Əlaqə", watch: "İzlə", watchSite: "Saytda izlə" },
    hero: { kicker: "BeynePlay tətbiqi", title: "Yükləyin və izləyin", lead: "Kameranı QR-ə tutun — App Store və ya Google Play açılacaq.", watchSite: "Saytda izlə", becomePartner: "Tərəfdaş olun" },
    rail: { films: "Filmlər", series: "Seriallar", shows: "Şoular", vertical: "Şaquli" },
    creators: { title: "Hüququnuz varsa, kontent təklif edə bilərsiniz" },
    apply: { title: "Tərəfdaşlıq müraciəti", personTitle: "Fiziki şəxs", companyTitle: "Hüquqi şəxs / studiya", submit: "Müraciəti göndər" },
    contact: { title: "Əlaqə" },
    lang: { groupCis: "MDB", groupAsia: "Asiya", groupWorld: "Digər ölkələr" }
  }),
  hy: pick({
    meta: { title: "BeynePlay — ֆիլմեր, սերիալներ և շոուներ" },
    nav: { download: "Ներբեռնել", catalog: "Կատալոգ", creators: "Հեղինակներին", cabinet: "Կաբինետ", apply: "Հայտ", contacts: "Կապ", watch: "Դիտել", watchSite: "Դիտել կայքում" },
    hero: { kicker: "BeynePlay հավելված", title: "Ներբեռնեք և դիտեք", becomePartner: "Դառնալ գործընկեր" },
    rail: { films: "Ֆիլմեր", series: "Սերիալներ", shows: "Շոուներ", vertical: "Ուղղահայաց" },
    apply: { title: "Գործընկերության հայտ", personTitle: "Ֆիզիկական անձ", companyTitle: "Իրավաբանական անձ / ստուդիա", submit: "Ուղարկել հայտը" },
    contact: { title: "Կապ" },
    lang: { groupCis: "ԱՊՀ", groupAsia: "Ասիա", groupWorld: "Այլ երկրներ" }
  }),
  ka: pick({
    meta: { title: "BeynePlay — ფილმები, სერიალები და შოუები" },
    nav: { download: "ჩამოტვირთვა", catalog: "კატალოგი", creators: "ავტორებს", cabinet: "კაბინეტი", apply: "განაცხადი", contacts: "კონტაქტი", watch: "ყურება", watchSite: "ნახვა საიტზე" },
    hero: { kicker: "BeynePlay აპი", title: "ჩამოტვირთეთ და უყურეთ", becomePartner: "გახდით პარტნიორი" },
    rail: { films: "ფილმები", series: "სერიალები", shows: "შოუები", vertical: "ვერტიკალური" },
    apply: { title: "პარტნიორობის განაცხადი", personTitle: "ფიზიკური პირი", companyTitle: "იურიდიული პირი / სტუდია", submit: "გაგზავნა" },
    contact: { title: "კონტაქტი" },
    lang: { groupCis: "დსთ", groupAsia: "აზია", groupWorld: "სხვა ქვეყნები" }
  }),
  tg: pick({
    meta: { title: "BeynePlay — филмҳо, сериалҳо ва шоуҳо" },
    nav: { download: "Боргирӣ", catalog: "Каталог", creators: "Ба муаллифон", cabinet: "Кабинет", apply: "Дархост", contacts: "Тамос", watch: "Тамошо", watchSite: "Дар сайт бинед" },
    hero: { title: "Боргирӣ кунед ва тамошо кунед", becomePartner: "Шарик шудан" },
    apply: { title: "Дархости шарикӣ", personTitle: "Шахси воқеӣ", companyTitle: "Шахси ҳуқуқӣ / студия", submit: "Фиристодани дархост" },
    contact: { title: "Тамос" }
  }),
  tk: pick({
    meta: { title: "BeynePlay — filmler, seriallar we şoular" },
    nav: { download: "Göçürip al", catalog: "Katalog", creators: "Awtorlara", cabinet: "Kabinet", apply: "Ýüz tutma", contacts: "Habarlaşmak", watch: "Gör", watchSite: "Saýtda gör" },
    hero: { title: "Göçürip alyň we görüň", becomePartner: "Hyzmatdaş boluň" },
    apply: { title: "Hyzmatdaşlyk ýüzlenmesi", personTitle: "Fiziki şahs", companyTitle: "Ýuridiki şahs / studiýa", submit: "Ýüzlenmäni iber" },
    contact: { title: "Habarlaşmak" }
  }),
  ro: pick({
    meta: { title: "BeynePlay — filme, seriale și show-uri" },
    nav: { download: "Descarcă", catalog: "Catalog", creators: "Creatori", cabinet: "Panou", apply: "Cerere", contacts: "Contact", watch: "Vizionează", watchSite: "Pe site" },
    hero: { kicker: "Aplicația BeynePlay", title: "Descarcă și vizionează", lead: "Îndreaptă camera spre QR — se deschide App Store sau Google Play.", watchSite: "Pe site", becomePartner: "Devino partener" },
    rail: { films: "Filme", series: "Seriale", shows: "Show-uri", vertical: "Vertical" },
    creators: { title: "Dacă dețineți drepturile, puteți propune conținut" },
    apply: { title: "Cerere de parteneriat", personTitle: "Persoană fizică", companyTitle: "Persoană juridică / studio", submit: "Trimite cererea" },
    contact: { title: "Contact" },
    lang: { groupCis: "CSI", groupAsia: "Asia", groupWorld: "Alte țări" }
  }),
  es: pick({
    meta: { title: "BeynePlay — películas, series y programas" },
    nav: { download: "Descargar", catalog: "Catálogo", creators: "Creadores", cabinet: "Panel", apply: "Solicitud", contacts: "Contacto", watch: "Ver", watchSite: "Ver en el sitio" },
    hero: { kicker: "App BeynePlay", title: "Descarga y mira", lead: "Apunta la cámara al QR para abrir App Store o Google Play. O toca la tarjeta.", watchSite: "Ver en el sitio", becomePartner: "Hazte partner", formats: "Películas · Series · Programas · Historias verticales" },
    rail: { films: "Películas", series: "Series", shows: "Programas", vertical: "Vertical" },
    watch: { title: "Películas, series y programas", lead: "En <a href=\"https://beyneplay.com\" target=\"_blank\" rel=\"noopener noreferrer\">beyneplay.com</a> el catálogo es horizontal: cine, series y programas. En la app también hay historias verticales." },
    creators: { title: "Si tienes los derechos, puedes proponer contenido", p2: "Damos la bienvenida a partners de la mayoría de países. Personas jurídicas y mayores de edad pueden participar tras revisar la solicitud y confirmar los derechos.", n3: "18+ para personas físicas. Las empresas solicitan con datos de la organización." },
    cabinet: { title: "Panel de partner" },
    apply: { title: "Solicitud de partnership", personTitle: "Persona física", personDesc: "Autor o titular de derechos, 18+", companyTitle: "Persona jurídica / estudio", submit: "Enviar solicitud", name: "Nombre de contacto *", namePh: "Nombre legal completo" },
    contact: { title: "Contacto", callback: "Solicitar llamada" },
    lang: { groupCis: "CEI", groupAsia: "Asia", groupWorld: "Otros países" }
  }),
  pt: pick({
    meta: { title: "BeynePlay — filmes, séries e programas" },
    nav: { download: "Baixar", catalog: "Catálogo", creators: "Criadores", cabinet: "Painel", apply: "Pedido", contacts: "Contacto", watch: "Assistir", watchSite: "Ver no site" },
    hero: { kicker: "App BeynePlay", title: "Baixe e assista", lead: "Aponte a câmara para o QR — abre a App Store ou o Google Play.", watchSite: "Ver no site", becomePartner: "Tornar-se parceiro" },
    rail: { films: "Filmes", series: "Séries", shows: "Programas", vertical: "Vertical" },
    creators: { title: "Se tem os direitos, pode propor conteúdo" },
    apply: { title: "Pedido de parceria", personTitle: "Pessoa singular", companyTitle: "Pessoa coletiva / estúdio", submit: "Enviar pedido" },
    contact: { title: "Contacto" },
    lang: { groupCis: "CEI", groupAsia: "Ásia", groupWorld: "Outros países" }
  }),
  fr: pick({
    meta: { title: "BeynePlay — films, séries et émissions" },
    nav: { download: "Télécharger", catalog: "Catalogue", creators: "Créateurs", cabinet: "Espace", apply: "Candidature", contacts: "Contact", watch: "Regarder", watchSite: "Voir sur le site" },
    hero: { kicker: "Application BeynePlay", title: "Téléchargez et regardez", lead: "Pointez la caméra vers le QR — l’App Store ou Google Play s’ouvre. Ou touchez la carte.", watchSite: "Voir sur le site", becomePartner: "Devenir partenaire" },
    rail: { films: "Films", series: "Séries", shows: "Émissions", vertical: "Vertical" },
    creators: { title: "Si vous détenez les droits, vous pouvez proposer du contenu" },
    apply: { title: "Candidature partenaire", personTitle: "Personne physique", companyTitle: "Personne morale / studio", submit: "Envoyer" },
    contact: { title: "Contact" },
    lang: { groupCis: "CEI", groupAsia: "Asie", groupWorld: "Autres pays" }
  }),
  de: pick({
    meta: { title: "BeynePlay — Filme, Serien und Shows" },
    nav: { download: "Laden", catalog: "Katalog", creators: "Creator", cabinet: "Konto", apply: "Antrag", contacts: "Kontakt", watch: "Ansehen", watchSite: "Auf der Website" },
    hero: { kicker: "BeynePlay-App", title: "Laden und ansehen", lead: "Kamera auf den QR richten — App Store oder Google Play öffnet sich.", watchSite: "Auf der Website", becomePartner: "Partner werden" },
    rail: { films: "Filme", series: "Serien", shows: "Shows", vertical: "Vertikal" },
    creators: { title: "Wenn Sie die Rechte haben, können Sie Inhalte vorschlagen" },
    apply: { title: "Partnerantrag", personTitle: "Natürliche Person", companyTitle: "Juristische Person / Studio", submit: "Antrag senden" },
    contact: { title: "Kontakt" },
    lang: { groupCis: "GUS", groupAsia: "Asien", groupWorld: "Weitere Länder" }
  }),
  ar: pick({
    meta: { title: "BeynePlay — أفلام ومسلسلات وعروض" },
    nav: { download: "تنزيل", catalog: "الكتالوج", creators: "للمبدعين", cabinet: "لوحة الشريك", apply: "طلب", contacts: "تواصل", watch: "مشاهدة", watchSite: "المشاهدة على الموقع" },
    hero: { kicker: "تطبيق BeynePlay", title: "نزّل وشاهد", lead: "وجّه الكاميرا إلى رمز QR لفتح App Store أو Google Play. أو اضغط البطاقة.", watchSite: "المشاهدة على الموقع", becomePartner: "كن شريكًا" },
    rail: { films: "أفلام", series: "مسلسلات", shows: "عروض", vertical: "عمودي" },
    creators: { title: "إذا كانت لديك الحقوق يمكنك اقتراح محتوى", n3: "18+ للأفراد. الشركات تتقدم ببيانات المؤسسة." },
    apply: { title: "طلب الشراكة", personTitle: "فرد", companyTitle: "كيان قانوني / استوديو", submit: "إرسال الطلب" },
    contact: { title: "تواصل" },
    lang: { groupCis: "رابطة الدول المستقلة", groupAsia: "آسيا", groupWorld: "دول أخرى" }
  }),
  id: pick({
    meta: { title: "BeynePlay — film, serial, dan acara" },
    nav: { download: "Unduh", catalog: "Katalog", creators: "Kreator", cabinet: "Dasbor", apply: "Ajukan", contacts: "Kontak", watch: "Tonton", watchSite: "Tonton di situs" },
    hero: { kicker: "Aplikasi BeynePlay", title: "Unduh dan tonton", becomePartner: "Menjadi mitra" },
    rail: { films: "Film", series: "Serial", shows: "Acara", vertical: "Vertikal" },
    apply: { title: "Pengajuan kemitraan", personTitle: "Perorangan", companyTitle: "Badan hukum / studio", submit: "Kirim pengajuan" },
    contact: { title: "Kontak" },
    lang: { groupCis: "CIS", groupAsia: "Asia", groupWorld: "Negara lain" }
  }),
  vi: pick({
    meta: { title: "BeynePlay — phim, series và chương trình" },
    nav: { download: "Tải", catalog: "Danh mục", creators: "Tác giả", cabinet: "Bảng điều khiển", apply: "Đăng ký", contacts: "Liên hệ", watch: "Xem", watchSite: "Xem trên trang" },
    hero: { kicker: "Ứng dụng BeynePlay", title: "Tải và xem", becomePartner: "Trở thành đối tác" },
    rail: { films: "Phim", series: "Series", shows: "Chương trình", vertical: "Dọc" },
    apply: { title: "Đăng ký hợp tác", personTitle: "Cá nhân", companyTitle: "Pháp nhân / studio", submit: "Gửi đăng ký" },
    contact: { title: "Liên hệ" },
    lang: { groupCis: "SNG", groupAsia: "Châu Á", groupWorld: "Quốc gia khác" }
  }),
  th: pick({
    meta: { title: "BeynePlay — ภาพยนตร์ ซีรีส์ และรายการ" },
    nav: { download: "ดาวน์โหลด", catalog: "แคตตาล็อก", creators: "ครีเอเตอร์", cabinet: "แดชบอร์ด", apply: "สมัคร", contacts: "ติดต่อ", watch: "รับชม", watchSite: "ดูบนเว็บไซต์" },
    hero: { kicker: "แอป BeynePlay", title: "ดาวน์โหลดแล้วรับชม", becomePartner: "เป็นพาร์ทเนอร์" },
    rail: { films: "ภาพยนตร์", series: "ซีรีส์", shows: "รายการ", vertical: "แนวตั้ง" },
    apply: { title: "ใบสมัครพาร์ทเนอร์", personTitle: "บุคคลธรรมดา", companyTitle: "นิติบุคคล / สตูดิโอ", submit: "ส่งใบสมัคร" },
    contact: { title: "ติดต่อ" },
    lang: { groupCis: "CIS", groupAsia: "เอเชีย", groupWorld: "ประเทศอื่น" }
  }),
  pl: pick({
    meta: { title: "BeynePlay — filmy, seriale i programy" },
    nav: { download: "Pobierz", catalog: "Katalog", creators: "Twórcy", cabinet: "Panel", apply: "Wniosek", contacts: "Kontakt", watch: "Oglądaj", watchSite: "Na stronie" },
    hero: { kicker: "Aplikacja BeynePlay", title: "Pobierz i oglądaj", becomePartner: "Zostań partnerem" },
    rail: { films: "Filmy", series: "Seriale", shows: "Programy", vertical: "Pionowe" },
    apply: { title: "Wniosek partnerski", personTitle: "Osoba fizyczna", companyTitle: "Osoba prawna / studio", submit: "Wyślij wniosek" },
    contact: { title: "Kontakt" },
    lang: { groupCis: "WNP", groupAsia: "Azja", groupWorld: "Inne kraje" }
  })
};

