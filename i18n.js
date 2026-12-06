export const LANGUAGES = ["kk", "ru", "en"];
export const DEFAULT_LANGUAGE = "en";
const STORAGE_KEY = "site-lang";

const titles = {
  kk: "Абильда Азамат — Бағдарламалық инженерия студенті",
  ru: "Абильда Азамат — студент программной инженерии",
  en: "Abilda Azamat — Software Engineering Student",
};

const descriptions = {
  kk: "Абильда Азаматтың жеке веб-сайты — ҚБМЖ (KBTU) ақпараттық жүйелер студенті.",
  ru: "Личный сайт Абильды Азамата — студент информационных систем КБТУ (KBTU).",
  en: "Personal website of Abilda Azamat, software engineering student at KBTU.",
};

const translations = {
  kk: {
    "skipLink": "Негізгі мазмұнға өту",
    "brand": "Абильда Азамат",
    "menu.toggle": "Мәзірді ашыңыз",
    "nav.education": "Білім",
    "nav.subjects": "Пәндер",
    "nav.activities": "Белсенділік",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",

    "intro.eyebrow": "Бағдарламалық инженерия студенті",
    "intro.heading": "Сәлеметсіз бе, мен Абильда Азамат",
    "intro.lead":
      "ҚБМЖ (KBTU) ақпараттық жүйелер бөлімінің үшінші курс студентімін. " +
      "Идеяларды жұмыс істейтін бағдарламалық қамтамасыз етуге айналдыруды ұнатамын — " +
      "деректер қорынан веб-интерфейсіне дейін.",
    "intro.ctaProjects": "Жобаларымды көріңіз",
    "intro.ctaContact": "Байланысыңыз",
    "intro.note":
      "Бұл сайт қазақ, орыс және ағылшын тілдерінде қолжетімді — " +
      "кез келген уақытта тақырыптағы ауыстырып қосқышты қолданыңыз.",

    "education.heading": "Білім",
    "education.universityTag": "Университет",
    "education.universityBody":
      "Ақпараттық жүйелер мамандығы бойынша бакалавриат, 2024 жылы оқуға түстім, " +
      "қазір үшінші курста оқимын.",
    "education.schoolTag": "Алдыңғы мектеп",
    "education.schoolTitle": "Жалпы орта білім",
    "education.schoolBody":
      "ҚБМЖ-ге түсер алдында жалпы орта білімді алдым, сол кезде " +
      "программалау мен математикаға қызығушылық пайда болды.",

    "subjects.heading": "Аяқтаған пәндерім",
    "subjects.lead":
      "Ақпараттық жүйелер бағдарламасының шеңберінде осы уақытқа дейін аяқтаған " +
      "университет пәндерім.",
    "subjects.s1": "Алгоритмдер және деректер құрылымдары",
    "subjects.s2": "Деректер қоры және SQL",
    "subjects.s3": "Объектіге бағытталған программалау",
    "subjects.s4": "Компьютерлік желілер",
    "subjects.s5": "Веб және бағдарламалық инженерия",

    "activities.heading": "Белсенділік және қызығушылықтар",
    "activities.h1Title": "Хакатондар мен кездесулер",
    "activities.h1Body":
      "Топпен жұмыс істеуге және қысқа мерзімде кішігірім жобалар жасауға " +
      "жаттығу үшін студенттік хакатондар мен технологиялық кездесулерге қатысамын.",
    "activities.h2Title": "Өз бетінше оқу",
    "activities.h2Body":
      "Университеттен тыс уақытта веб-әзірлеуді құжаттама, тегін онлайн " +
      "курстар және ашық бастапқы код арқылы оқимын.",
    "activities.h3Title": "Қызығушылықтар",
    "activities.h3Body":
      "Бос уақытымда фотосурет, шахмат және ұзақ серуенді ұнатамын — " +
      "бұл басымды анық ұстауға көмектеседі.",

    "projects.heading": "Таңдалған жобалар",
    "projects.lead":
      "Оқу және жеке жобалардың шағын таңдауы. Жарияланған кезде " +
      "қоғамдық сілтемелер қосылады.",
    "projects.p1Title": "Университет кестесінің веб-қосымшасы",
    "projects.p1Body":
      "Сабақ кестесін көруге және сүзгілеуге арналған веб-прототип, HTML, CSS " +
      "және JavaScript көмегімен жасалған, деректер жергілікті қорда сақталады.",
    "projects.p1Meta": "Веб · JavaScript · SQL",
    "projects.p2Title": "Кітапхана деректер қоры жобасы",
    "projects.p2Body":
      "Кішкене кітапхана үшін реляциялық деректер қорының жобасы: схема, SQL " +
      "сұраулары және пәндік жоба үшін қарапайым команд-жол интерфейсі.",
    "projects.p2Meta": "Деректер қоры · SQL",
    "projects.p3Title": "Жеке веб-сайт",
    "projects.p3Body":
      "Осы сайттың өзі — таза HTML, CSS және JavaScript көмегімен жасалған, " +
      "үш тілді, серверді қажет етпейтін статикалық жеке парақ.",
    "projects.p3Meta": "Веб · HTML · CSS · JS",

    "plans.heading": "Болашақ жоспарлар",
    "plans.p1":
      "ҚБМЖ-де оқуымды аяқтаған кезде бағдарламалық әзірлеу саласындағы " +
      "тәжірибе (стажировка) арқылы шеберлігімді тереңдету.",
    "plans.p2":
      "Нақты өнімдермен жұмыс істеу — мен серверлік әзірлеу, жүйелерді " +
      "жобалау және болашақта өз өнімімді жасауға қызығушылық танытамын.",
    "plans.p3":
      "Үздіксіз оқу — қосымша білім болсын, ашық бастапқы кодқа және " +
      "жергілікті технологиялық қауымдастыққа үлес қосу болсын.",

    "contact.heading": "Байланыс",
    "contact.lead":
      "Менімен байланысудың ең ыңғайлы жолы — электрондық пошта. " +
      "Кәсіби желілерде де байланысуға қуаныштымын.",

    "privacy.heading": "Құпиялық",
    "privacy.body":
      "Бұл сайт толығымен статикалық: ол ешқандай жеке деректерді жинамайды, " +
      "сақтамайды және таратпайды. Мұнда cookie файлдары, аналитикалық скрипттер " +
      "және кіру формалары жоқ. Таңдалған тіл тек сіздің браузеріңізде " +
      "(localStorage) сақталады және құрылғыңыздан шықпайды. Сыртқы сілтемелер " +
      "өз құпиялық саясаты бар үшінші тарап ресурстарына апарады, олар үшін " +
      "мен жауапкершілік көтермеймін.",

    "footer.line": "© 2026 Абильда Азамат. Таза HTML, CSS және JavaScript көмегімен жасалған.",
    "footer.top": "Жоғары",
  },

  ru: {
    "skipLink": "Перейти к основному содержанию",
    "brand": "Абильда Азамат",
    "menu.toggle": "Открыть меню",
    "nav.education": "Образование",
    "nav.subjects": "Предметы",
    "nav.activities": "Активности",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",

    "intro.eyebrow": "Студент программной инженерии",
    "intro.heading": "Привет, я Абильда Азамат",
    "intro.lead":
      "Студент третьего курса информационных систем в КБТУ (KBTU). Мне нравится " +
      "превращать идеи в работающее программное обеспечение — от баз данных " +
      "до веб-интерфейсов.",
    "intro.ctaProjects": "Мои проекты",
    "intro.ctaContact": "Связаться",
    "intro.note":
      "Сайт доступен на казахском, русском и английском языках — " +
      "переключатель всегда в шапке сайта.",

    "education.heading": "Образование",
    "education.universityTag": "Университет",
    "education.universityBody":
      "Бакалавриат по специальности «Информационные системы», поступил в 2024 году, " +
      "сейчас учусь на третьем курсе.",
    "education.schoolTag": "Прежняя школа",
    "education.schoolTitle": "Среднее образование",
    "education.schoolBody":
      "До поступления в КБТУ получил среднее образование, тогда же появился интерес " +
      "к программированию и математике.",

    "subjects.heading": "Пройденные предметы",
    "subjects.lead":
      "Университетские курсы, которые я уже завершил в рамках программы " +
      "«Информационные системы».",
    "subjects.s1": "Алгоритмы и структуры данных",
    "subjects.s2": "Базы данных и SQL",
    "subjects.s3": "Объектно-ориентированное программирование",
    "subjects.s4": "Компьютерные сети",
    "subjects.s5": "Веб- и программная инженерия",

    "activities.heading": "Активности и увлечения",
    "activities.h1Title": "Хакатоны и митапы",
    "activities.h1Body":
      "Участвую в студенческих хакатонах и IT-митапах, чтобы тренироваться " +
      "работать в команде и быстро делать небольшие проекты.",
    "activities.h2Title": "Самостоятельное обучение",
    "activities.h2Body":
      "Помимо университета изучаю веб-разработку по документации, бесплатным " +
      "онлайн-курсам и открытому исходному коду.",
    "activities.h3Title": "Увлечения",
    "activities.h3Body":
      "В свободное время занимаюсь фотографией, играю в шахматы и люблю долгие " +
      "прогулки — это помогает сохранять ясную голову.",

    "projects.heading": "Избранные проекты",
    "projects.lead":
      "Небольшая подборка учебных и личных проектов. Публичные ссылки будут " +
      "добавлены по мере публикации.",
    "projects.p1Title": "Веб-приложение расписания",
    "projects.p1Body":
      "Веб-прототип для просмотра и фильтрации расписания занятий на HTML, CSS " +
      "и JavaScript, данные хранятся в локальной базе данных.",
    "projects.p1Meta": "Веб · JavaScript · SQL",
    "projects.p2Title": "База данных библиотеки",
    "projects.p2Body":
      "Проект реляционной базы данных для небольшой библиотеки: схема, SQL-запросы " +
      "и простой интерфейс командной строки для курсового проекта.",
    "projects.p2Meta": "Базы данных · SQL",
    "projects.p3Title": "Личный сайт",
    "projects.p3Body":
      "Этот сайт — статичная трёхъязычная личная страница на чистых HTML, CSS " +
      "и JavaScript, без необходимости в серверной части.",
    "projects.p3Meta": "Веб · HTML · CSS · JS",

    "plans.heading": "Планы на будущее",
    "plans.p1":
      "Углубить инженерные навыки через стажировки в разработке программного " +
      "обеспечения, заканчивая обучение в КБТУ.",
    "plans.p2":
      "Работать над реальными продуктами — интересна серверная разработка, " +
      "проектирование систем и со временем создание собственного продукта.",
    "plans.p3":
      "Продолжать учиться — будь то дальнейшее обучение или вклад в проекты " +
      "с открытым кодом и местное IT-сообщество.",

    "contact.heading": "Контакты",
    "contact.lead":
      "Лучший способ связаться со мной — электронная почта. Также буду рад " +
      "общению в профессиональных сетях.",

    "privacy.heading": "Конфиденциальность",
    "privacy.body":
      "Этот сайт полностью статический: он не собирает, не хранит и не передаёт " +
      "персональные данные. Здесь нет cookie, аналитических скриптов и форм " +
      "входа. Выбранный язык интерфейса сохраняется только в вашем браузере " +
      "(localStorage) и не покидает ваше устройство. Ссылки на внешние сайты " +
      "ведут к сторонним ресурсам с их собственными политиками " +
      "конфиденциальности, за которые я не отвечаю.",

    "footer.line": "© 2026 Абильда Азамат. Сделано на чистых HTML, CSS и JavaScript.",
    "footer.top": "Наверх",
  },

  en: {
    "skipLink": "Skip to main content",
    "brand": "Abilda Azamat",
    "menu.toggle": "Toggle menu",
    "nav.education": "Education",
    "nav.subjects": "Subjects",
    "nav.activities": "Activities",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "nav.contact": "Contact",

    "intro.eyebrow": "Software engineering student",
    "intro.heading": "Hi, I'm Abilda Azamat",
    "intro.lead":
      "A third-year Information Systems student at KBTU. I enjoy turning ideas " +
      "into working software — from databases to web interfaces.",
    "intro.ctaProjects": "See my projects",
    "intro.ctaContact": "Get in touch",
    "intro.note":
      "This site is available in Kazakh, Russian, and English — use the " +
      "switcher in the header at any time.",

    "education.heading": "Education",
    "education.universityTag": "University",
    "education.universityBody":
      "Bachelor's degree in Information Systems, enrolled in 2024 and currently " +
      "in my third year of study.",
    "education.schoolTag": "Previous school",
    "education.schoolTitle": "Secondary education",
    "education.schoolBody":
      "I completed my secondary education before enrolling at KBTU, where I " +
      "first became interested in programming and mathematics.",

    "subjects.heading": "Completed subjects",
    "subjects.lead":
      "University courses I have completed so far, as part of the Information " +
      "Systems program.",
    "subjects.s1": "Algorithms and Data Structures",
    "subjects.s2": "Databases and SQL",
    "subjects.s3": "Object-Oriented Programming",
    "subjects.s4": "Computer Networks",
    "subjects.s5": "Web and Software Engineering",

    "activities.heading": "Activities and hobbies",
    "activities.h1Title": "Hackathons and meetups",
    "activities.h1Body":
      "I take part in student hackathons and tech meetups to practice teamwork " +
      "and build small projects under time pressure.",
    "activities.h2Title": "Self-learning",
    "activities.h2Body":
      "Outside of university I study web development through documentation, " +
      "free online courses, and open-source code.",
    "activities.h3Title": "Hobbies",
    "activities.h3Body":
      "In my free time I enjoy photography, chess, and long walks — things that " +
      "help me keep a clear head.",

    "projects.heading": "Selected projects",
    "projects.lead":
      "A small selection of study and personal projects. Public links will be " +
      "added as these projects are published.",
    "projects.p1Title": "University schedule web app",
    "projects.p1Body":
      "A web prototype for viewing and filtering a class schedule, built with " +
      "HTML, CSS, and JavaScript, with data stored in a local database.",
    "projects.p1Meta": "Web · JavaScript · SQL",
    "projects.p2Title": "Library database project",
    "projects.p2Body":
      "A relational database design for a small library: schema, SQL queries, " +
      "and a simple command-line interface for the course project in databases.",
    "projects.p2Meta": "Databases · SQL",
    "projects.p3Title": "Personal website",
    "projects.p3Body":
      "This website itself — a static, trilingual personal page built with plain " +
      "HTML, CSS, and JavaScript, with no backend required.",
    "projects.p3Meta": "Web · HTML · CSS · JS",

    "plans.heading": "Future plans",
    "plans.p1":
      "Deepen my engineering skills through internships in software development " +
      "while finishing my degree at KBTU.",
    "plans.p2":
      "Work on real products — I am interested in backend development, system " +
      "design, and eventually building a product of my own.",
    "plans.p3":
      "Continue learning, whether through further study or by contributing to " +
      "open-source projects and the local tech community.",

    "contact.heading": "Contact",
    "contact.lead":
      "The best way to reach me is by email. I am also happy to connect on " +
      "professional networks.",

    "privacy.heading": "Privacy",
    "privacy.body":
      "This website is fully static: it does not collect, store, or share any " +
      "personal data. There are no cookies, analytics scripts, or login forms. " +
      "Your chosen interface language is saved only in your own browser " +
      "(localStorage) and never leaves your device. Links to external websites " +
      "and services lead to third-party resources with their own privacy " +
      "policies, for which I am not responsible.",

    "footer.line": "© 2026 Abilda Azamat. Built with plain HTML, CSS, and JavaScript.",
    "footer.top": "Back to top",
  },
};

export function normalizeLanguage(value) {
  const lang = String(value || "").slice(0, 2).toLowerCase();
  return LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
}

export function getSavedLanguage() {
  try {
    return normalizeLanguage(localStorage.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, normalizeLanguage(lang));
  } catch {
    // localStorage unavailable (private mode) — language simply won't persist
  }
}

export function translate(lang, key) {
  return translations[lang][key];
}

export function pageTitle(lang) {
  return titles[lang];
}

export function pageDescription(lang) {
  return descriptions[lang];
}
