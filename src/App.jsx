import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Shield,
  Calculator,
  FileText,
  Scale,
  AlertTriangle,
  ExternalLink,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  X,
  CheckCircle2,
  Check,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
  Eye,
  Copy,
  Download,
  CreditCard,
  Clock,
  Briefcase,
  Lock,
  HelpCircle,
  Bell,
  Palette,
  RotateCcw
} from 'lucide-react';

// Допустимые разделы приложения и защищённые инструменты (требуют принятия Политики конфиденциальности)
const VALID_TABS = new Set([
  'overview',
  'calculator',
  'documents',
  'radar',
  'traps',
  'resources',
  'privacy',
  '404'
]);
const PROTECTED_TABS = new Set(['calculator', 'documents', 'radar', 'traps']);
const CHECKLIST_STORAGE_KEY = 'pravopodrostka_checklist_v1';
const THEME_STORAGE_KEY = 'pravopodrostka_theme_v1';
const PRIVACY_ACCEPTED_STORAGE_KEY = 'pravopodrostka_privacy_accepted_v1';
const SUPPORT_EMAIL = 'spartaksarkisyan22@gmail.com';

// Надёжное копирование текста в буфер обмена (работает в том числе внутри iframe)
function copyTextToClipboard(text) {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (_e) {
    return false;
  }
}

// SEO-метаданные для автоматического обновления заголовков и описаний при переходе между вкладками
const SEO_BY_TAB = {
  overview: {
    title: 'ПравоПодростка 14–17 — Трудовые и гражданские права подростков (ТК РФ и ГК РФ)',
    description:
      'Бесплатный навигатор по правам подростков 14, 15, 16 и 17 лет: калькулятор часов подработки по ТК РФ, конструктор согласия родителей, разбор уловок работодателей и правила банковских карт с 14 лет.',
    keywords:
      'право подростка, права подростков 14 17, подработка для подростков, работа с 14 лет, согласие родителей на работу образец, глава 42 ТК РФ, статья 26 ГК РФ'
  },
  calculator: {
    title: 'Калькулятор подработки для подростков 14–17 лет по ТК РФ — ПравоПодростка',
    description:
      'Проверьте законность графика работы несовершеннолетнего: максимальная смена в каникулы и учебное время по ст. 92 и 94 ТК РФ, запрет испытательного срока и ночных смен.',
    keywords:
      'калькулятор подработки подростка, сколько часов может работать подросток 14 15 16 17 лет, ст 94 ТК РФ, испытательный срок несовершеннолетним'
  },
  documents: {
    title: 'Конструктор документов для подработки 14–17 лет (согласие родителей, заявления) — ПравоПодростка',
    description:
      'Бесплатно соберите согласие родителей на работу с 14 лет по ст. 63 ТК РФ, заявление о приёме на работу или требование об оплате отработанной стажировки.',
    keywords:
      'согласие родителей на работу подростка образец скачать, ст 63 ТК РФ, заявление на работу 16 лет, требование оплаты стажировки'
  },
  radar: {
    title: 'Шкала прав 14–18 лет и банковские карты с 14 лет (ст. 26 ГК РФ) — ПравоПодростка',
    description:
      'Что разрешено в 14, 15, 16, 17 и 18 лет по ТК РФ и ГК РФ: оформление банковской карты с 14 лет, распоряжение зарплатой и защита от мошенников.',
    keywords:
      'права с 14 лет в России, банковская карта с 14 лет закон, статья 26 ГК РФ, права с 16 лет, эмансипация с 16 лет'
  },
  traps: {
    title: 'Ловушки работодателей при приеме подростков на работу — Как защитить права',
    description:
      'Разбор 5 незаконных уловок при найме подростков: бесплатная стажировка, штрафы за опоздания, испытательный срок и работа без договора.',
    keywords:
      'бесплатная стажировка законно ли, штрафы на работе для подростков, обман подростков на подработке, увольнение несовершеннолетнего ст 269 ТК РФ'
  },
  resources: {
    title: 'Полезные официальные источники РФ — ПравоПодростка 14–17',
    description:
      'Прямые ссылки на официальный сайт Президента РФ, Онлайнинспекцию.рф, Уполномоченного по правам ребёнка, Госуслуги, портал Банка России и базу законов.',
    keywords:
      'сайт президента РФ, онлайнинспекция рф, уполномоченный по правам ребенка, финкульт, госуслуги, право гов ру'
  },
  privacy: {
    title: 'Политика конфиденциальности — ПравоПодростка 14–17',
    description:
      'Условия обработки локальных данных в браузере и правила безопасного использования сервиса «ПравоПодростка 14–17».',
    keywords: 'политика конфиденциальности право подростка'
  },
  '404': {
    title: 'Страница не найдена — ПравоПодростка 14–17',
    description: 'Запрошенный раздел не найден. Вернитесь на главную страницу навигатора.',
    keywords: 'право подростка 14 17'
  }
};

// История обновлений проекта для виджета «Что нового»
const CHANGELOG_ITEMS = [
  {
    date: 'Обновление 2.1',
    title: 'Согласие с Политикой и раздел «Источники»',
    desc: 'Перед первым использованием инструментов показывается окно Политики конфиденциальности, а полезные государственные порталы вынесены в отдельный раздел.'
  },
  {
    date: 'Обновление 2.0',
    title: 'Каталог официальных источников РФ',
    desc: 'Добавлены прямые ссылки на сайт Президента РФ, Онлайнинспекцию.рф, Госуслуги, портал Банка России и официальную базу законов.'
  },
  {
    date: 'Обновление 1.9',
    title: 'Светлая, тёмная и цветобезопасная темы',
    desc: 'Добавлен переключатель тем оформления в левом нижнем углу, включая режим для дальтоников на базе палитры Okabe–Ito.'
  },
  {
    date: 'Обновление 1.8',
    title: 'Быстрый интерактивный обзор сайта',
    desc: 'На главном экране появилась компактная анимированная демонстрация всех ключевых разделов проекта.'
  }
];

// Интерактивные сценарии для быстрого обзора на главной странице
const TOUR_SCENARIOS = [
  {
    id: 'start',
    badge: '01 • Навигатор',
    path: 'pravo-podrostka / obzor',
    title: 'Все права 14–17 лет в одном месте',
    subtitle: 'Трудовой и Гражданский кодексы РФ простым и понятным языком без сложных терминов.',
    targetTab: 'overview',
    cta: 'К инструментам'
  },
  {
    id: 'calculator',
    badge: '02 • Калькулятор ТК РФ',
    path: 'pravo-podrostka / kalkulyator',
    title: 'Проверка графика и условий за 10 секунд',
    subtitle: 'Мгновенно выявляет переработки, ночные смены и незаконный испытательный срок.',
    targetTab: 'calculator',
    cta: 'Открыть калькулятор'
  },
  {
    id: 'documents',
    badge: '03 • Документы',
    path: 'pravo-podrostka / dokumenty',
    title: 'Готовые бланки и заявления в один клик',
    subtitle: 'Согласие родителей по ст. 63 ТК РФ или требование оплаты отработанной смены.',
    targetTab: 'documents',
    cta: 'Собрать документ'
  },
  {
    id: 'radar',
    badge: '04 • Шкала и карты',
    path: 'pravo-podrostka / shkala-prav',
    title: 'Рубежи 14, 16, 18 лет и своя карта',
    subtitle: 'Как открыть молодёжную карту с 14 лет по ст. 26 ГК РФ и защитить свои деньги.',
    targetTab: 'radar',
    cta: 'Смотреть шкалу'
  },
  {
    id: 'traps',
    badge: '05 • Анти-обман',
    path: 'pravo-podrostka / lovushki',
    title: 'Защита от 5 главных уловок работодателей',
    subtitle: 'Вежливые ответы со ссылками на статьи ТК РФ против штрафов и бесплатных стажировок.',
    targetTab: 'traps',
    cta: 'Изучить ловушки'
  }
];

// Карточки 3D-карусели на главной странице
const CAROUSEL_ITEMS = [
  {
    id: 'calculator',
    tag: 'Глава 42 ТК РФ',
    title: 'Калькулятор подработки',
    desc: 'Проверьте максимальную длину смены в учёбу и каникулы, запрет испытательного срока и ночных смен.',
    accent: 'Проверка за 1 минуту'
  },
  {
    id: 'documents',
    tag: 'Ст. 63, 67 ТК РФ',
    title: 'Конструктор документов',
    desc: 'Соберите согласие родителей на работу с 14 лет, заявление о приёме или требование оплаты стажировки.',
    accent: 'Копирование и .txt'
  },
  {
    id: 'radar',
    tag: 'Ст. 26 ГК РФ',
    title: 'Шкала прав и карты',
    desc: 'Что разрешено в 14, 15, 16, 17 и 18 лет: банковская карта, распоряжение зарплатой и эмансипация.',
    accent: 'Рубежи 14 → 18'
  },
  {
    id: 'traps',
    tag: 'Защита прав',
    title: 'Ловушки работодателей',
    desc: '5 типичных схем обмана подростков: бесплатная стажировка, штрафы, работа без договора и их разбор.',
    accent: 'Готовые ответы'
  },
  {
    id: 'resources',
    tag: 'Госпорталы РФ',
    title: 'Официальные источники',
    desc: 'Прямые ссылки на сайт Президента РФ, Онлайнинспекцию.рф, Госуслуги и портал Банка России.',
    accent: '6 проверенных сайтов'
  }
];

// Пункты чек-листа перед устройством на первую подработку
const SAFETY_CHECKLIST_ITEMS = [
  'Проверил работодателя: знаю официальное название юрлица или ИП, а не только вывеску или ник в чате.',
  'Убедился, что с первого дня заключают письменный трудовой договор (ст. 67 ТК РФ), а не «бесплатную стажировку».',
  'Сверил длительность смены и недели с нормами моего возраста по ст. 92 и 94 ТК РФ.',
  'Убедился, что в договоре нет испытательного срока (запрещён до 18 лет по ст. 70 ТК РФ) и материальной ответственности.',
  'Для 14–15 лет подготовил письменное согласие одного из родителей (ст. 63 ТК РФ).'
];

// Частые вопросы (FAQ) на главной странице
const FAQ_ITEMS = [
  {
    q: 'С какого возраста можно официально устроиться на подработку в России?',
    a: 'По общему правилу заключать трудовой договор можно с 16 лет самостоятельно (ст. 63 ТК РФ). С 15 лет — для лёгкого труда, если получено основное общее образование или учёба совмещается без ущерба. С 14 лет — с письменного согласия одного из родителей (попечителя) на лёгкий труд в свободное от учёбы время.'
  },
  {
    q: 'Законна ли «бесплатная стажировка» на 3–5 дней перед оформлением?',
    a: 'Нет. В Трудовом кодексе РФ нет понятия неоплачиваемой стажировки для проверки кандидата. Если вы с согласия работодателя приступили к работе, трудовой договор считается заключённым с первого дня (ст. 16 и 67 ТК РФ), и каждую смену обязаны оплатить.'
  },
  {
    q: 'Могут ли подростку назначить испытательный срок или штраф за опоздание?',
    a: 'Оба требования незаконны. Лицам младше 18 лет испытательный срок при приёме на работу запрещён полностью (ст. 70 ТК РФ). А денежные штрафы в трудовых отношениях запрещены вообще — закон допускает только замечание, выговор или увольнение по основаниям ТК РФ (ст. 192 ТК РФ).'
  },
  {
    q: 'Можно ли в 14 лет завести собственную банковскую карту без родителей?',
    a: 'Да. С 14 лет после получения паспорта подросток вправе самостоятельно открыть банковский счёт и дебетовую карту, а также свободно распоряжаться своей зарплатой, стипендией и иными доходами (п. 2 ст. 26 ГК РФ). Никогда не передавайте карту третьим лицам («дропперство»).'
  },
  {
    q: 'Сохраняет ли сайт мои личные данные, когда я заполняю документы?',
    a: 'Нет. Сайт работает полностью локально в вашем браузере: не требует регистрации и не отправляет введённые данные на серверы. Мы также рекомендуем не вводить паспортные данные в черновики и дописывать их при необходимости уже после скачивания.'
  }
];

// Разбор 5 ловушек работодателей
const EMPLOYER_TRAPS = [
  {
    id: 'free-internship',
    tag: 'Схема № 1 • Самая частая',
    title: '«Первые 3–5 смен — бесплатная стажировка, посмотрим на тебя»',
    shortDesc: 'Работодатель просит поработать бесплатно несколько дней, а затем говорит, что вы не подошли.',
    lawRef: 'Статьи 16, 61, 67 и 132 ТК РФ',
    whyIllegal:
      'Трудовой кодекс РФ не разрешает неоплачиваемую «пробную» работу. Как только вы с ведома работодателя приступили к обязанностям, трудовые отношения возникли автоматически. Работодатель обязан оформить договор в течение 3 рабочих дней и оплатить все отработанные часы.',
    politeReply:
      '«Я готов(а) выйти на первую смену, но по ст. 16 и 67 ТК РФ фактический допуск к работе означает заключение трудового договора, поэтому стажировка должна быть оформлена и оплачена. Давайте сразу подпишем договор или учтём эти часы в оплате».',
    steps: [
      'Сделайте скриншоты переписки с графиком смен и адресом точки.',
      'Сфотографируйте себя на рабочем месте или бейдж/форму в начале смены.',
      'Если отказываются платить — направьте письменное требование из нашего Конструктора документов.'
    ]
  },
  {
    id: 'fines',
    tag: 'Схема № 2 • Вычеты из зарплаты',
    title: '«Опоздал на 5 минут или разбил стакан — штраф 1 000 ₽ из зарплаты»',
    shortDesc: 'Удержание произвольных денежных штрафов из заработка за мелкие промахи или недостачу.',
    lawRef: 'Статьи 192, 242 и 244 ТК РФ',
    whyIllegal:
      'Система денежных штрафов для работников в России прямо запрещена: по ст. 192 ТК РФ работодатель может применить только замечание, выговор или увольнение. Кроме того, с несовершеннолетними запрещено заключать договоры о полной материальной ответственности (ст. 244 ТК РФ).',
    politeReply:
      '«По ст. 192 ТК РФ денежные штрафы как мера взыскания запрещены, а полная материальная ответственность до 18 лет не применяется (ст. 244 ТК РФ). Прошу рассчитать оплату строго по отработанным часам».',
    steps: [
      'Не подписывайте «правила штрафов» и договор о полной материальной ответственности.',
      'Фиксируйте отработанные часы каждый день в заметках или фото графика.',
      'При незаконном удержании обратитесь в Государственную инспекцию труда через Онлайнинспекцию.рф.'
    ]
  },
  {
    id: 'probation',
    tag: 'Схема № 3 • Незаконный фильтр',
    title: '«Оформим с испытательным сроком на 2 месяца на полставки»',
    shortDesc: 'В договор добавляют условие об испытании, чтобы в любой момент уволить упрощённым порядком.',
    lawRef: 'Статья 70 ТК РФ',
    whyIllegal:
      'Статья 70 Трудового кодекса РФ прямо запрещает устанавливать испытательный срок при приёме на работу для лиц, не достигших возраста 18 лет. Даже если такое условие включили в текст договора, оно юридически ничтожно.',
    politeReply:
      '«Обратите внимание: согласно ч. 4 ст. 70 ТК РФ, испытательный срок для работников младше 18 лет не устанавливается. Пожалуйста, исключите этот пункт из трудового договора».',
    steps: [
      'Внимательно прочитайте трудовой договор до подписания.',
      'Попросите убрать пункт об испытательном сроке.',
      'Обязательно заберите свой второй экземпляр договора с подписью и печатью работодателя.'
    ]
  },
  {
    id: 'no-contract',
    tag: 'Схема № 4 • Работа «вчёрную»',
    title: '«Оформлять не будем, в конце месяца переведём на карту на честном слове»',
    shortDesc: 'Работа полностью без договора и приказов — в день выплаты работодатель перестаёт отвечать.',
    lawRef: 'Статьи 63, 67 и 68 ТК РФ',
    whyIllegal:
      'Без письменного трудового договора подросток остаётся без гарантий оплаты, отпуска и защиты при травме на работе. Работодатель обязан заключить договор в двух экземплярах и выдать один на руки.',
    politeReply:
      '«Мне важно официальное оформление по трудовому договору с первого дня (ст. 67 ТК РФ). Для 14–15 лет у меня готово письменное согласие родителей, а с 16 лет я могу подписать договор самостоятельно».',
    steps: [
      'Заранее уточните ИНН/ОГРН работодателя и проверьте компанию в открытом реестре ФНС.',
      'Настаивайте на подписании трудового договора в первый рабочий день.',
      'Если договор не выдают дольше 3 рабочих дней — это повод сразу прекратить работу и подать жалобу в ГИТ.'
    ]
  },
  {
    id: 'instant-firing',
    tag: 'Схема № 5 • Давление при увольнении',
    title: '«Ты нам больше не нужен, завтра не приходи, расчёт не жди»',
    shortDesc: 'Попытка уволить несовершеннолетнего одним днём без согласия трудовой инспекции и выплат.',
    lawRef: 'Статьи 84.1, 140 и 269 ТК РФ',
    whyIllegal:
      'Расторжение трудового договора с работником до 18 лет по инициативе работодателя (кроме ликвидации организации) допускается только с предварительного согласия Государственной инспекции труда и комиссии по делам несовершеннолетних (ст. 269 ТК РФ). В день увольнения обязаны выплатить все заработанные деньги и компенсацию за неиспользованный отпуск.',
    politeReply:
      '«По ст. 269 ТК РФ увольнение несовершеннолетнего по инициативе работодателя возможно только с согласия ГИТ и комиссии по делам несовершеннолетних, а полный расчёт обязаны выдать в день увольнения (ст. 140 ТК РФ)».',
    steps: [
      'Не пишите заявление «по собственному желанию» под давлением, если уходить не планировали.',
      'Запросите копию приказа об увольнении и расчётный листок.',
      'При задержке выплаты подайте обращение на портале Онлайнинспекция.рф.'
    ]
  }
];

// Возрастные рубежи 14–18 лет (ТК РФ + ГК РФ)
const AGE_MILESTONES = {
  14: {
    ageLabel: '14 лет',
    badge: 'Получение паспорта • Старт прав',
    headline: 'Первая подработка с согласия родителей и своя банковская карта',
    labor: [
      'Лёгкий труд, не причиняющий вреда здоровью и не мешающий учёбе (ст. 63 ТК РФ).',
      'Обязательно письменное согласие одного из родителей (попечителя).',
      'Смена: не более 4 часов в день на каникулах и не более 2,5 часов в учебное время (ст. 94 ТК РФ).',
      'Неделя: до 24 часов на каникулах и до 12 часов в учебное время (ст. 92 ТК РФ).'
    ],
    civil: [
      'Самостоятельное оформление паспорта РФ и открытие банковской дебетовой карты (ст. 26 ГК РФ).',
      'Свободное распоряжение своей зарплатой, стипендией и иными доходами без разрешения родителей.',
      'Осуществление авторских прав на свои рисунки, музыку, код и тексты.',
      'Внесение вкладов в банки и распоряжение ими.'
    ]
  },
  15: {
    ageLabel: '15 лет',
    badge: 'Самостоятельный договор на лёгкий труд',
    headline: 'Можно устроиться на лёгкий труд уже без согласия родителей',
    labor: [
      'Трудовой договор заключается самостоятельно для выполнения лёгкого труда (ст. 63 ТК РФ).',
      'Если школа ещё не окончена — работа возможна только в свободное от учёбы время без ущерба освоению программы.',
      'Смена: до 5 часов в день на каникулах и до 2,5 часов в день в учебное время (ст. 94 ТК РФ).',
      'Неделя: до 24 часов на каникулах и до 12 часов в учебное время (ст. 92 ТК РФ).'
    ],
    civil: [
      'Все права 14-летнего возраста сохраняются в полном объёме (ст. 26 ГК РФ).',
      'Крупные сделки (например, покупка дорогой техники не на свой заработок) совершаются с письменного согласия родителей.',
      'Подросток уже несёт имущественную ответственность за вред, причинённый его действиями (ст. 1074 ГК РФ).'
    ]
  },
  16: {
    ageLabel: '16 лет',
    badge: 'Общий возраст трудоустройства',
    headline: 'Полноценное трудоустройство по ТК РФ и право на эмансипацию',
    labor: [
      'Общий возраст, с которого разрешено заключать трудовой договор самостоятельно (ст. 63 ТК РФ).',
      'Смена: до 7 часов в день на каникулах и до 4 часов в день при совмещении с учёбой (ст. 94 ТК РФ).',
      'Неделя: до 35 часов на каникулах и до 17,5 часов в учебное время (ст. 92 ТК РФ).',
      'Сохраняются все льготы несовершеннолетних: отпуск 31 день в удобное время, запрет ночных смен и испытательного срока.'
    ],
    civil: [
      'Право быть членом кооператива (ст. 26 ГК РФ).',
      'Возможность объявления полностью дееспособным (эмансипация по ст. 27 ГК РФ), если подросток работает по трудовому договору или занимается предпринимательством с согласия родителей.',
      'С 16 лет наступает административная ответственность (ст. 2.3 КоАП РФ).'
    ]
  },
  17: {
    ageLabel: '17 лет',
    badge: 'Предвыпускной рубеж',
    headline: 'Максимум трудовых гарантий перед совершеннолетием',
    labor: [
      'Действуют те же сокращённые нормы времени, что и в 16 лет: до 7 часов в день / 35 часов в неделю (и до 4 часов / 17,5 часов во время учёбы).',
      'Обязательный предварительный медосмотр при приёме на работу полностью за счёт работодателя (ст. 266 ТК РФ).',
      'Запрет на командировки, сверхурочную работу, работу в выходные и ночные смены (ст. 268 ТК РФ).'
    ],
    civil: [
      'Полная свобода распоряжения заработком, стипендией и банковскими счетами (ст. 26 ГК РФ).',
      'Защита от навязывания платных подписок и кредитных продуктов — банки не вправе выдавать кредиты несовершеннолетним без законных оснований.'
    ]
  },
  18: {
    ageLabel: '18 лет',
    badge: 'Полная дееспособность',
    headline: 'Полная гражданская и трудовая самостоятельность',
    labor: [
      'Стандартная рабочая неделя — 40 часов (ст. 91 ТК РФ), 8-часовой рабочий день.',
      'Снимаются возрастные ограничения на ночные смены, сверхурочную работу, командировки и материальную ответственность.',
      'Работодатель может устанавливать испытательный срок при приёме на работу на общих основаниях.'
    ],
    civil: [
      'Наступает полная гражданская дееспособность (ст. 21 ГК РФ) — любые сделки совершаются самостоятельно.',
      'Полная самостоятельная ответственность по всем обязательствам.'
    ]
  }
};

// Полезные официальные государственные источники РФ
const USEFUL_RESOURCES = [
  {
    category: 'Высшая государственная власть',
    title: 'Официальный сайт Президента РФ',
    desc: 'Федеральные законы, указы, инициативы по поддержке молодёжи и официальная интернет-приёмная.',
    domain: 'kremlin.ru',
    url: 'http://kremlin.ru/'
  },
  {
    category: 'Защита трудовых прав',
    title: 'Онлайнинспекция.рф (Роструд)',
    desc: 'Официальный сервис Федеральной службы по труду и занятости: подача жалобы на работодателя и бесплатные консультации.',
    domain: 'онлайнинспекция.рф',
    url: 'https://xn--80akibcicpdbetz7e2g.xn--p1ai/'
  },
  {
    category: 'Права несовершеннолетних',
    title: 'Уполномоченный при Президенте РФ по правам ребёнка',
    desc: 'Правовая помощь подросткам и родителям, защита прав в школе, семье и при трудоустройстве.',
    domain: 'deti.gov.ru',
    url: 'http://deti.gov.ru/'
  },
  {
    category: 'Государственные сервисы',
    title: 'Портал Госуслуг РФ',
    desc: 'Оформление паспорта с 14 лет, СНИЛС, ИНН, справки для трудоустройства и цифровые сервисы для школьников.',
    domain: 'gosuslugi.ru',
    url: 'https://www.gosuslugi.ru/'
  },
  {
    category: 'Финансовая безопасность',
    title: 'Финансовая культура (Банк России)',
    desc: 'Официальный просветительский портал ЦБ РФ: правила безопасности с банковской картой и защита от мошенников.',
    domain: 'fincult.info',
    url: 'https://fincult.info/'
  },
  {
    category: 'Официальные тексты законов',
    title: 'Официальный интернет-портал правовой информации',
    desc: 'Государственная эталонная база актуальных редакций Трудового и Гражданского кодексов РФ.',
    domain: 'pravo.gov.ru',
    url: 'http://pravo.gov.ru/'
  }
];

// Логотип сайта в стиле Apple / минималистичный щит
const BrandLogo = React.memo(function BrandLogo({ theme }) {
  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';
  const badgeBg = isCB ? '#005AB5' : '#0071E3';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className="w-9 h-9 rounded-[11px] flex items-center justify-center text-white shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-105"
        style={{ backgroundColor: badgeBg }}
      >
        <Shield className="w-5 h-5 stroke-[2.3]" />
      </div>
      <div className="leading-tight text-left">
        <div
          className={`text-[15px] font-semibold tracking-tight ${
            isDark ? 'text-white' : 'text-[#1D1D1F]'
          }`}
        >
          ПравоПодростка <span className={isCB ? 'text-[#005AB5]' : 'text-[#0071E3]'}>14–17</span>
        </div>
        <div
          className={`text-[11px] font-medium ${
            isDark ? 'text-slate-400' : 'text-[#6E6E73]'
          }`}
        >
          Навигатор по ТК и ГК РФ
        </div>
      </div>
    </div>
  );
});

// Оптимизированный фоновый ASCII-паттерн (останавливается вне экрана и на слабых устройствах)
const GradientASCII = React.memo(function GradientASCII({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let isVisible = true;
    let lastFrame = 0;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const targetInterval = isMobile ? 55 : 34; // ~18fps на мобильных, ~30fps на ПК
    const chars = ['1', '4', '7', '§', 'Т', 'К', 'Г', '0', '8', '#'];

    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onPointerMove = (e) => {
      if (isMobile) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    if (!isMobile) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    const renderFrame = (now) => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
      if (now - lastFrame < targetInterval && lastFrame !== 0) return;
      lastFrame = now;

      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const step = isMobile ? 30 : 24;
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const t = now * 0.0014;

      ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const isDark = theme === 'dark';
      const isCB = theme === 'colorblind';

      for (let r = 0; r < rows; r++) {
        const y = r * step + step * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * step + step * 0.5;
          const wave = Math.sin(c * 0.28 + t) + Math.cos(r * 0.32 - t * 0.85);
          const waveBoost = (wave + 2) * 0.25;

          let mouseBoost = 0;
          if (!isMobile && pointer.x > -1000) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 19600) {
              mouseBoost = (1 - Math.sqrt(distSq) / 140) * 0.55;
            }
          }

          const alpha = Math.min(0.45, 0.045 + waveBoost * 0.09 + mouseBoost);
          if (isDark) {
            ctx.fillStyle =
              mouseBoost > 0.12
                ? `rgba(77, 163, 255, ${alpha + 0.22})`
                : `rgba(148, 185, 235, ${alpha})`;
          } else if (isCB) {
            ctx.fillStyle =
              mouseBoost > 0.12
                ? `rgba(0, 90, 181, ${alpha + 0.22})`
                : `rgba(0, 90, 181, ${alpha * 0.9})`;
          } else {
            ctx.fillStyle =
              mouseBoost > 0.12
                ? `rgba(0, 113, 227, ${alpha + 0.25})`
                : `rgba(0, 113, 227, ${alpha * 0.85})`;
          }

          const charIdx = (c + r + Math.floor(waveBoost * 4)) % chars.length;
          ctx.fillText(chars[charIdx], x, y);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry && entry.isIntersecting);
        if (isVisible && !animId && !prefersReducedMotion) {
          animId = requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onVisChange = () => {
      if (!document.hidden && isVisible && !animId && !prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener('visibilitychange', onVisChange);

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      animId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('resize', resize);
      if (!isMobile) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
});

// Технологичный крупный заголовок «ПРАВО 14–17»
const TechText = React.memo(function TechText({ text, theme }) {
  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';
  const accent = isCB ? '#005AB5' : isDark ? '#4DA3FF' : '#0071E3';

  return (
    <div className="relative inline-flex items-center justify-center my-2 select-none">
      <h1
        className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none ${
          isDark ? 'text-white' : 'text-[#1D1D1F]'
        }`}
      >
        {text.split('14–17')[0]}
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage: isDark
              ? 'linear-gradient(135deg, #60A5FA 0%, #38BDF8 50%, #818CF8 100%)'
              : isCB
              ? 'linear-gradient(135deg, #005AB5 0%, #0077CC 100%)'
              : 'linear-gradient(135deg, #0071E3 0%, #00A2FF 100%)'
          }}
        >
          14–17
        </span>
      </h1>
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-[3px] w-24 rounded-full opacity-75"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
});

// Интерактивный быстрый обзор сайта (~14 секунд, 5 сцен по 2.8 сек)
const SiteVideoTour = React.memo(function SiteVideoTour({
  onNavigate,
  playSignal,
  theme
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [flashTransition, setFlashTransition] = useState(false);

  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const rafRef = useRef(0);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef(0);
  const isVisibleRef = useRef(true);
  const lastUiTickRef = useRef(0);

  const SCENE_DURATION = 2800; // 2.8 сек на сцену
  const TOTAL_SCENES = TOUR_SCENARIOS.length;
  const TOTAL_DURATION = SCENE_DURATION * TOTAL_SCENES;

  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';

  // Запуск по клику с кнопки в Hero
  useEffect(() => {
    if (playSignal > 0) {
      setHasStarted(true);
      setIsPlaying(true);
    }
  }, [playSignal]);

  const jumpToScene = useCallback(
    (idx) => {
      const clamped = ((idx % TOTAL_SCENES) + TOTAL_SCENES) % TOTAL_SCENES;
      elapsedRef.current = clamped * SCENE_DURATION;
      setSceneIndex(clamped);
      setSceneProgress(0);
      setHasStarted(true);
      setFlashTransition(true);
      setTimeout(() => setFlashTransition(false), 260);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamped / TOTAL_SCENES})`;
      }
    },
    [TOTAL_SCENES]
  );

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      lastTsRef.current = 0;
      return;
    }

    const tick = (ts) => {
      if (!isVisibleRef.current || document.hidden) {
        rafRef.current = 0;
        lastTsRef.current = 0;
        return;
      }

      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = Math.min(100, ts - lastTsRef.current);
      lastTsRef.current = ts;

      elapsedRef.current = (elapsedRef.current + dt) % TOTAL_DURATION;
      const totalRatio = elapsedRef.current / TOTAL_DURATION;

      // Обновляем верхнюю полосу напрямую через GPU без ре-рендера React
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${totalRatio})`;
      }

      // Ограничиваем частоту обновлений React (~18 fps) для плавной работы на телефонах
      if (ts - lastUiTickRef.current >= 55) {
        lastUiTickRef.current = ts;
        const nextIdx = Math.min(
          TOTAL_SCENES - 1,
          Math.floor(elapsedRef.current / SCENE_DURATION)
        );
        const within = (elapsedRef.current % SCENE_DURATION) / SCENE_DURATION;

        setSceneIndex((prev) => {
          if (prev !== nextIdx) {
            setFlashTransition(true);
            setTimeout(() => setFlashTransition(false), 240);
          }
          return nextIdx;
        });
        setSceneProgress(within);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = Boolean(entry && entry.isIntersecting);
        if (isVisibleRef.current && isPlaying && !rafRef.current) {
          lastTsRef.current = 0;
          rafRef.current = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    const onVisChange = () => {
      if (!document.hidden && isVisibleRef.current && isPlaying && !rafRef.current) {
        lastTsRef.current = 0;
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisChange);

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [isPlaying, TOTAL_DURATION, TOTAL_SCENES]);

  const current = TOUR_SCENARIOS[sceneIndex];
  const p = sceneProgress;

  // Цветовые акценты для трёх тем
  const primaryAccent = isCB ? '#005AB5' : '#0071E3';
  const warnColor = isCB ? '#C85000' : '#E11D48';
  const okColor = isCB ? '#005AB5' : '#059669';

  return (
    <section
      ref={containerRef}
      aria-label="Быстрый обзор возможностей сайта"
      className={`relative overflow-hidden rounded-[28px] border transition-colors ${
        isDark
          ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-br from-white via-[#F9FBFD] to-[#F1F6FC] border-black/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.05)]'
      }`}
      style={{ contain: 'layout paint' }}
    >
      {/* Тонкая полоса прогресса сверху (3px, GPU scaleX) */}
      <div
        className={`h-[3px] w-full overflow-hidden ${
          isDark ? 'bg-white/10' : 'bg-black/[0.06]'
        }`}
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left transition-none"
          style={{
            backgroundColor: primaryAccent,
            transform: `scaleX(${sceneIndex / TOTAL_SCENES})`
          }}
        />
      </div>

      {/* Быстрая световая вспышка при смене сцены */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
          flashTransition ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: isDark
            ? 'radial-gradient(circle at 70% 45%, rgba(77,163,255,0.16), transparent 65%)'
            : 'radial-gradient(circle at 70% 45%, rgba(0,113,227,0.10), transparent 65%)'
        }}
      />

      {/* Стеклянный оверлей первого запуска */}
      {!hasStarted && (
        <div
          onClick={() => {
            setHasStarted(true);
            setIsPlaying(true);
          }}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 cursor-pointer backdrop-blur-[3px] transition-opacity ${
            isDark ? 'bg-[#070B14]/45' : 'bg-white/55'
          }`}
        >
          <button
            type="button"
            className="w-16 h-16 rounded-full text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            style={{ backgroundColor: primaryAccent }}
            aria-label="Запустить быстрый обзор"
          >
            <Play className="w-7 h-7 fill-current ml-0.5" />
          </button>
          <span
            className={`text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full border shadow-sm ${
              isDark
                ? 'bg-[#121929]/90 text-white border-white/15'
                : 'bg-white/95 text-[#1D1D1F] border-black/[0.08]'
            }`}
          >
            Запустить быстрый обзор сайта
          </span>
        </div>
      )}

      {/* Основной контент сцены */}
      <div className="p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Левая колонка: описание текущей сцены */}
          <div
            key={current.id}
            className="lg:col-span-5 space-y-3 transition-all duration-300"
          >
            <div
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full"
              style={{
                backgroundColor: isDark ? 'rgba(77,163,255,0.15)' : 'rgba(0,113,227,0.09)',
                color: isDark ? '#60A5FA' : primaryAccent
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{current.badge}</span>
            </div>

            <h2
              className={`text-xl sm:text-3xl font-semibold tracking-tight leading-snug ${
                isDark ? 'text-white' : 'text-[#1D1D1F]'
              }`}
            >
              {current.title}
            </h2>

            <p
              className={`text-sm sm:text-base leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-[#6E6E73]'
              }`}
            >
              {current.subtitle}
            </p>
          </div>

          {/* Правая колонка: мини-окно приложения в стиле macOS */}
          <div className="lg:col-span-7">
            <div
              className={`rounded-2xl border overflow-hidden shadow-md transition-colors ${
                isDark
                  ? 'bg-[#131B2E] border-white/10'
                  : 'bg-white border-black/[0.08]'
              }`}
            >
              {/* Верхняя панель мини-окна */}
              <div
                className={`px-4 py-2.5 border-b flex items-center justify-between gap-2 text-xs ${
                  isDark
                    ? 'bg-[#0C1220] border-white/10 text-slate-400'
                    : 'bg-[#F5F5F7] border-black/[0.06] text-[#6E6E73]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div
                  className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] truncate ${
                    isDark ? 'bg-white/5 text-slate-300' : 'bg-white text-[#1D1D1F]/80'
                  }`}
                >
                  {current.path}
                </div>
                <span
                  className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.18)' : 'rgba(0,113,227,0.1)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  DEMO
                </span>
              </div>

              {/* Интерактивная анимация внутри окна */}
              <div className="p-4 sm:p-6 min-h-[215px] flex flex-col justify-center">
                {/* СЦЕНА 1: ОБЗОР РАЗДЕЛОВ */}
                {sceneIndex === 0 && (
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    {[
                      { label: 'Калькулятор ТК РФ', sub: 'Нормы часов', active: p < 0.35 },
                      { label: 'Конструктор', sub: 'Согласие 14+', active: p >= 0.35 && p < 0.65 },
                      { label: 'Шкала 14–18', sub: 'Карты и права', active: p >= 0.65 && p < 0.85 },
                      { label: 'Ловушки', sub: 'Защита от штрафов', active: p >= 0.85 }
                    ].map((card, i) => (
                      <div
                        key={i}
                        className={`rounded-xl p-3 sm:p-3.5 border transition-all duration-200 ${
                          card.active
                            ? 'scale-[1.02] shadow-sm'
                            : isDark
                            ? 'bg-white/[0.03] border-white/10'
                            : 'bg-[#F5F5F7]/80 border-black/[0.05]'
                        }`}
                        style={
                          card.active
                            ? {
                                borderColor: primaryAccent,
                                backgroundColor: isDark
                                  ? 'rgba(77,163,255,0.14)'
                                  : 'rgba(0,113,227,0.07)'
                              }
                            : undefined
                        }
                      >
                        <div
                          className={`text-xs sm:text-sm font-semibold ${
                            isDark ? 'text-white' : 'text-[#1D1D1F]'
                          }`}
                        >
                          {card.label}
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 ${
                            isDark ? 'text-slate-400' : 'text-[#6E6E73]'
                          }`}
                        >
                          {card.sub}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* СЦЕНА 2: КАЛЬКУЛЯТОР */}
                {sceneIndex === 1 && (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className={isDark ? 'text-slate-300' : 'text-[#6E6E73]'}>
                        Возраст: <strong className={isDark ? 'text-white' : 'text-[#1D1D1F]'}>16 лет</strong> (учебное время)
                      </span>
                      <span
                        className="font-bold"
                        style={{ color: p > 0.35 ? warnColor : okColor }}
                      >
                        {p < 0.35 ? '4 ч / день' : '6 ч / день'}
                      </span>
                    </div>

                    {/* Анимированный ползунок часов */}
                    <div
                      className={`h-2.5 rounded-full overflow-hidden ${
                        isDark ? 'bg-white/10' : 'bg-[#F5F5F7]'
                      }`}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-150"
                        style={{
                          width: `${Math.min(82, 42 + p * 50)}%`,
                          backgroundColor: p > 0.35 ? warnColor : primaryAccent
                        }}
                      />
                    </div>

                    {/* Переключатель испытательного срока */}
                    <div
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 border text-xs ${
                        isDark
                          ? 'bg-white/[0.03] border-white/10 text-slate-200'
                          : 'bg-[#F5F5F7] border-black/[0.05] text-[#1D1D1F]'
                      }`}
                    >
                      <span>Назначен испытательный срок</span>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
                        style={{ backgroundColor: p > 0.25 ? warnColor : '#94A3B8' }}
                      >
                        {p > 0.25 ? 'ЗАПРЕЩЕНО • ст. 70 ТК РФ' : 'Проверка...'}
                      </span>
                    </div>
                  </div>
                )}

                {/* СЦЕНА 3: КОНСТРУКТОР ДОКУМЕНТОВ */}
                {sceneIndex === 2 && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div
                        className={`rounded-xl px-3 py-2 border text-xs ${
                          isDark
                            ? 'bg-white/[0.03] border-white/10 text-slate-200'
                            : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F]'
                        }`}
                      >
                        <div className="text-[10px] opacity-60">Тип бланка</div>
                        <div className="font-semibold truncate">Согласие родителей (14+)</div>
                      </div>
                      <div
                        className={`rounded-xl px-3 py-2 border text-xs ${
                          isDark
                            ? 'bg-white/[0.03] border-white/10 text-slate-200'
                            : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F]'
                        }`}
                      >
                        <div className="text-[10px] opacity-60">Должность</div>
                        <div className="font-semibold truncate">
                          {'Курьер / Помощник'.slice(0, Math.max(4, Math.floor(p * 24)))}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`rounded-xl p-3 border flex items-center justify-between gap-3 ${
                        isDark
                          ? 'bg-white/[0.04] border-white/10'
                          : 'bg-[#F9FBFD] border-black/[0.07]'
                      }`}
                    >
                      <div className="text-xs">
                        <div className={`font-semibold ${isDark ? 'text-white' : 'text-[#1D1D1F]'}`}>
                          Согласие по ст. 63 ТК РФ
                        </div>
                        <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#6E6E73]'}`}>
                          Сформировано локально в браузере
                        </div>
                      </div>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold text-white shrink-0 transition-transform"
                        style={{
                          backgroundColor: okColor,
                          transform: p > 0.45 ? 'scale(1)' : 'scale(0.9)'
                        }}
                      >
                        {p > 0.45 ? 'ГОТОВО ✓' : 'Сборка...'}
                      </span>
                    </div>
                  </div>
                )}

                {/* СЦЕНА 4: ШКАЛА ПРАВ И КАРТА */}
                {sceneIndex === 3 && (
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-2">
                      {['14 лет', '16 лет', '18 лет'].map((yr, idx) => {
                        const active =
                          (idx === 0 && p < 0.35) ||
                          (idx === 1 && p >= 0.35 && p < 0.7) ||
                          (idx === 2 && p >= 0.7);
                        return (
                          <span
                            key={yr}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                              active
                                ? 'text-white shadow-sm'
                                : isDark
                                ? 'bg-white/10 text-slate-300'
                                : 'bg-[#F5F5F7] text-[#6E6E73]'
                            }`}
                            style={active ? { backgroundColor: primaryAccent } : undefined}
                          >
                            {yr}
                          </span>
                        );
                      })}
                    </div>

                    <div
                      className="rounded-2xl p-4 text-white flex items-center justify-between shadow-md"
                      style={{
                        background: isCB
                          ? 'linear-gradient(135deg, #005AB5 0%, #003E80 100%)'
                          : 'linear-gradient(135deg, #0071E3 0%, #0284C7 100%)'
                      }}
                    >
                      <div>
                        <div className="text-[11px] uppercase tracking-wider opacity-80">
                          Молодёжная карта • ст. 26 ГК РФ
                        </div>
                        <div className="text-lg sm:text-xl font-bold mt-0.5">
                          +{Math.round(Math.min(1, p * 1.4) * 18500).toLocaleString('ru-RU')} ₽
                        </div>
                      </div>
                      <CreditCard className="w-8 h-8 opacity-90" />
                    </div>
                  </div>
                )}

                {/* СЦЕНА 5: ЛОВУШКИ РАБОТОДАТЕЛЕЙ */}
                {sceneIndex === 4 && (
                  <div className="space-y-2.5">
                    {[
                      { text: 'Бесплатная стажировка 5 дней', threshold: 0.2 },
                      { text: 'Штраф 1 000 ₽ за опоздание', threshold: 0.48 },
                      { text: 'Испытательный срок 2 месяца', threshold: 0.72 }
                    ].map((trap, i) => {
                      const blocked = p >= trap.threshold;
                      return (
                        <div
                          key={i}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2 border text-xs transition-all ${
                            isDark
                              ? 'bg-white/[0.03] border-white/10'
                              : 'bg-[#F5F5F7]/90 border-black/[0.05]'
                          }`}
                        >
                          <span
                            className={
                              blocked
                                ? 'line-through opacity-60'
                                : isDark
                                ? 'text-white font-medium'
                                : 'text-[#1D1D1F] font-medium'
                            }
                          >
                            {trap.text}
                          </span>
                          <span
                            className="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white shrink-0"
                            style={{ backgroundColor: blocked ? okColor : warnColor }}
                          >
                            {blocked ? 'Защищено ✓' : 'Уловка'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Нижний док-переключатель сцен */}
        <div
          className={`mt-6 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isDark ? 'border-white/10' : 'border-black/[0.06]'
          }`}
        >
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setHasStarted(true);
                setIsPlaying((prev) => !prev);
              }}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-white/10 border-white/15 text-white hover:bg-white/15'
                  : 'bg-white border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.04]'
              }`}
              aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            <div className="flex items-center gap-1.5 flex-wrap">
              {TOUR_SCENARIOS.map((sc, idx) => {
                const active = idx === sceneIndex;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    className={`h-8 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                      active
                        ? 'px-3.5 text-white shadow-sm'
                        : isDark
                        ? 'px-2.5 bg-white/10 text-slate-300 hover:bg-white/15'
                        : 'px-2.5 bg-black/[0.05] text-[#6E6E73] hover:bg-black/[0.09]'
                    }`}
                    style={active ? { backgroundColor: primaryAccent } : undefined}
                  >
                    <span>0{idx + 1}</span>
                    {active && <span className="truncate max-w-[120px]">{sc.id === 'start' ? 'Обзор' : sc.badge.split('• ')[1]}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(current.targetTab === 'overview' ? 'calculator' : current.targetTab)}
            className="pp-btn inline-flex items-center justify-center gap-1.5 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full cursor-pointer shadow-sm w-full sm:w-auto"
            style={{ backgroundColor: primaryAccent }}
          >
            <span>{current.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
});

// Интерактивная 3D-карусель разделов
const FlexCarousel = React.memo(function FlexCarousel({ onSelectTab, theme }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';
  const primaryAccent = isCB ? '#005AB5' : '#0071E3';
  const total = CAROUSEL_ITEMS.length;

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
  }, [total]);

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section
      className={`pp-cv-auto rounded-[28px] border p-6 sm:p-10 transition-colors ${
        isDark
          ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
          : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
            style={{
              backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
              color: isDark ? '#60A5FA' : primaryAccent
            }}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Инструменты навигатора</span>
          </div>
          <h2
            className={`text-2xl sm:text-4xl font-semibold tracking-tight ${
              isDark ? 'text-white' : 'text-[#1D1D1F]'
            }`}
          >
            Выберите нужный раздел
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F] hover:bg-black/10'
            }`}
            aria-label="Предыдущая карточка"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F] hover:bg-black/10'
            }`}
            aria-label="Следующая карточка"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {[-1, 0, 1].map((offset) => {
          const idx = (activeIndex + offset + total) % total;
          const item = CAROUSEL_ITEMS[idx];
          const isCenter = offset === 0;

          return (
            <div
              key={`${item.id}-${offset}`}
              onClick={() => (isCenter ? onSelectTab(item.id) : setActiveIndex(idx))}
              className={`rounded-3xl p-6 border flex flex-col justify-between gap-5 cursor-pointer transition-all duration-300 ${
                offset !== 0 ? 'hidden md:flex opacity-75 hover:opacity-100' : 'shadow-md'
              } ${
                isDark
                  ? isCenter
                    ? 'bg-[#141D31] border-[#4DA3FF]/50'
                    : 'bg-white/[0.03] border-white/10'
                  : isCenter
                  ? 'bg-white border-[#0071E3]/40'
                  : 'bg-[#F5F5F7]/90 border-black/[0.06]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: isDark ? 'rgba(77,163,255,0.16)' : 'rgba(0,113,227,0.09)',
                      color: isDark ? '#60A5FA' : primaryAccent
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      isDark ? 'text-slate-400' : 'text-[#6E6E73]'
                    }`}
                  >
                    {item.accent}
                  </span>
                </div>

                <h3
                  className={`text-lg sm:text-xl font-semibold tracking-tight mb-2 ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  {item.desc}
                </p>
              </div>

              <div
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
                style={{ color: isDark ? '#60A5FA' : primaryAccent }}
              >
                <span>{isCenter ? 'Открыть раздел' : 'Выбрать'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
});

// Анимированный радар-щит для вкладки «Ловушки работодателей»
const EmployerTrapsCrowdHero = React.memo(function EmployerTrapsCrowdHero({ theme }) {
  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';
  const primaryAccent = isCB ? '#005AB5' : '#0071E3';
  const warnColor = isCB ? '#C85000' : '#E11D48';

  return (
    <div
      className={`rounded-[28px] border p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 ${
        isDark
          ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
          : 'bg-gradient-to-r from-white via-[#F8FAFD] to-[#EEF5FC] border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
      }`}
    >
      <div className="space-y-2.5 max-w-2xl">
        <div
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
          style={{
            backgroundColor: isDark ? 'rgba(77,163,255,0.15)' : 'rgba(0,113,227,0.09)',
            color: isDark ? '#60A5FA' : primaryAccent
          }}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Анти-обман при устройстве на работу</span>
        </div>
        <h1
          className={`text-2xl sm:text-4xl font-semibold tracking-tight ${
            isDark ? 'text-white' : 'text-[#1D1D1F]'
          }`}
        >
          5 главных ловушек работодателей
        </h1>
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-[#6E6E73]'
          }`}
        >
          Нажмите на любую карточку ниже, чтобы увидеть точные статьи Трудового кодекса РФ,
          пошаговый план действий и готовый вежливый ответ, который можно скопировать в чат.
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div
          className={`rounded-2xl px-4 py-3 border text-center ${
            isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-black/[0.06] shadow-sm'
          }`}
        >
          <div className="text-2xl font-bold" style={{ color: warnColor }}>
            0 ₽
          </div>
          <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-[#6E6E73]'}`}>
            Законных штрафов
          </div>
        </div>
        <div
          className={`rounded-2xl px-4 py-3 border text-center ${
            isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-black/[0.06] shadow-sm'
          }`}
        >
          <div className="text-2xl font-bold" style={{ color: primaryAccent }}>
            1-й день
          </div>
          <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-[#6E6E73]'}`}>
            Оплата и договор
          </div>
        </div>
      </div>
    </div>
  );
});

export default function App() {
  const [activeTab, setActiveTab] = useState(() => {
    try {
      const hash = window.location.hash.replace('#', '').trim();
      if (!hash) return 'overview';
      return VALID_TABS.has(hash) ? hash : '404';
    } catch (_e) {
      return 'overview';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'colorblind' || saved === 'light') return saved;
    } catch (_e) {
      // ignore
    }
    return 'light';
  });

  // Состояние калькулятора подработки
  const [calcAge, setCalcAge] = useState(16);
  const [calcIsSchoolTime, setCalcIsSchoolTime] = useState(true);
  const [calcShiftHours, setCalcShiftHours] = useState(4);
  const [calcWeekHours, setCalcWeekHours] = useState(16);
  const [calcHasProbation, setCalcHasProbation] = useState(false);
  const [calcHasNightWork, setCalcHasNightWork] = useState(false);
  const [calcNoContract, setCalcNoContract] = useState(false);
  const [calcHazardousWork, setCalcHazardousWork] = useState(false);

  // Состояние конструктора документов
  const [docType, setDocType] = useState('parent_consent');
  const [docParentName, setDocParentName] = useState('');
  const [docTeenName, setDocTeenName] = useState('');
  const [docTeenAge, setDocTeenAge] = useState('14');
  const [docEmployerName, setDocEmployerName] = useState('');
  const [docPosition, setDocPosition] = useState('');
  const [docDetails, setDocDetails] = useState('');

  // Состояние шкалы прав 14–18
  const [selectedMilestoneAge, setSelectedMilestoneAge] = useState(14);

  // Состояние модального окна ловушек работодателей
  const [activeTrap, setActiveTrap] = useState(null);

  // Чек-лист безопасности (сохраняется локально в браузере)
  const [checklist, setChecklist] = useState(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === 5) return parsed;
      }
    } catch (_e) {
      // ignore
    }
    return [false, false, false, false, false];
  });

  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showChangelog, setShowChangelog] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [privacyAccepted, setPrivacyAccepted] = useState(() => {
    try {
      return localStorage.getItem(PRIVACY_ACCEPTED_STORAGE_KEY) === '1';
    } catch (_e) {
      return false;
    }
  });
  const [pendingConsentAction, setPendingConsentAction] = useState(null);

  const financeSectionRef = useRef(null);
  const videoTourRef = useRef(null);
  const [tourPlaySignal, setTourPlaySignal] = useState(0);
  const toastTimerRef = useRef(null);
  const logoClickRef = useRef({ count: 0, timer: null });
  const secretScenarioIdxRef = useRef(0);

  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';
  const primaryAccent = isCB ? '#005AB5' : '#0071E3';
  const warnColor = isCB ? '#C85000' : '#E11D48';
  const okColor = isCB ? '#005AB5' : '#059669';

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  // Сохранение темы и обновление системного theme-color
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_e) {
      // ignore
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#070B14' : '#F5F5F7');
    }
  }, [theme]);

  // Сохранение чек-листа в localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklist));
    } catch (_e) {
      // ignore
    }
  }, [checklist]);

  // Обновление SEO-заголовка и метатегов при переключении разделов
  useEffect(() => {
    const seo = SEO_BY_TAB[activeTab] || SEO_BY_TAB.overview;
    document.title = seo.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', seo.description);
    const kwTag = document.querySelector('meta[name="keywords"]');
    if (kwTag) kwTag.setAttribute('content', seo.keywords);
  }, [activeTab]);

  const performNavigation = useCallback((tabId, options = {}) => {
    const nextTab = VALID_TABS.has(tabId) ? tabId : '404';
    setActiveTab(nextTab);
    try {
      if (window.location.hash !== `#${nextTab}`) {
        window.history.replaceState(null, '', `#${nextTab}`);
      }
    } catch (_e) {
      // ignore in sandboxed iframes
    }
    if (options.scrollToFinance) {
      setTimeout(() => {
        if (financeSectionRef.current) {
          financeSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateTo = useCallback(
    (tabId, options = {}) => {
      const nextTab = VALID_TABS.has(tabId) ? tabId : '404';
      if (PROTECTED_TABS.has(nextTab) && !privacyAccepted && !options.bypassPrivacy) {
        setPendingConsentAction({ type: 'tab', tabId: nextTab, options });
        return;
      }
      performNavigation(nextTab, options);
    },
    [privacyAccepted, performNavigation]
  );

  // Если пользователь открыл защищённый инструмент напрямую по ссылке без согласия
  useEffect(() => {
    if (PROTECTED_TABS.has(activeTab) && !privacyAccepted) {
      setPendingConsentAction({ type: 'tab', tabId: activeTab, options: {} });
      performNavigation('overview');
    }
  }, [activeTab, privacyAccepted, performNavigation]);

  // Закрытие всплывающих меню тем, обновлений и модалок по клавише Escape
  useEffect(() => {
    if (!showThemeMenu && !showChangelog && !pendingConsentAction && !activeTrap) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowThemeMenu(false);
        setShowChangelog(false);
        setPendingConsentAction(null);
        setActiveTrap(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showThemeMenu, showChangelog, pendingConsentAction, activeTrap]);

  const navItems = useMemo(
    () => [
      { id: 'overview', label: 'Обзор', icon: Shield },
      { id: 'calculator', label: 'Калькулятор подработки', icon: Calculator },
      { id: 'documents', label: 'Конструктор документов', icon: FileText },
      { id: 'radar', label: 'Шкала прав и финансы', icon: Scale },
      { id: 'traps', label: 'Ловушки работодателей', icon: AlertTriangle },
      { id: 'resources', label: 'Источники', icon: ExternalLink }
    ],
    []
  );

  // Секретная пасхалка при тройном клике по логотипу
  const handleLogoSecretClick = useCallback(() => {
    navigateTo('overview');
    const tracker = logoClickRef.current;
    tracker.count += 1;
    if (tracker.timer) clearTimeout(tracker.timer);
    tracker.timer = setTimeout(() => {
      tracker.count = 0;
    }, 900);

    if (tracker.count >= 3) {
      tracker.count = 0;
      const tips = [
        'Совет по ТК РФ: отпуск несовершеннолетнего — 31 календарный день в любое удобное время (ст. 267 ТК РФ).',
        'Совет по ГК РФ: с 14 лет вы вправе самостоятельно распоряжаться своей зарплатой и стипендией (ст. 26 ГК РФ).',
        'Совет по ТК РФ: медосмотр при приёме на работу до 18 лет оплачивает только работодатель (ст. 266 ТК РФ).'
      ];
      const msg = tips[secretScenarioIdxRef.current % tips.length];
      secretScenarioIdxRef.current += 1;
      showToast(msg);
    }
  }, [navigateTo, showToast]);

  const clearLocalStorageData = useCallback(() => {
    try {
      localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    } catch (_e) {
      // ignore
    }
    setChecklist([false, false, false, false, false]);
    showToast('Локальные данные чек-листа очищены');
  }, [showToast]);

  const handleAcceptPrivacy = useCallback(() => {
    setPrivacyAccepted(true);
    try {
      localStorage.setItem(PRIVACY_ACCEPTED_STORAGE_KEY, '1');
    } catch (_e) {
      // ignore
    }
    const action = pendingConsentAction;
    setPendingConsentAction(null);
    if (!action) {
      showToast('Согласие с Политикой конфиденциальности сохранено');
      return;
    }

    if (action.type === 'tab') {
      performNavigation(action.tabId, action.options);
    } else if (action.type === 'checklist') {
      setChecklist((prev) => {
        const next = [...prev];
        next[action.index] = !next[action.index];
        return next;
      });
    }
  }, [pendingConsentAction, performNavigation, showToast]);

  const handleRevokePrivacy = useCallback(() => {
    setPrivacyAccepted(false);
    try {
      localStorage.removeItem(PRIVACY_ACCEPTED_STORAGE_KEY);
    } catch (_e) {
      // ignore
    }
    showToast('Согласие сброшено — окно Политики снова появится при открытии инструментов');
  }, [showToast]);

  // Расчёт лимитов рабочего времени и нарушений в калькуляторе (ст. 92, 94 ТК РФ)
  const calcResult = useMemo(() => {
    let maxShift = 4;
    let maxWeek = 24;

    if (calcAge === 14) {
      maxShift = calcIsSchoolTime ? 2.5 : 4;
      maxWeek = calcIsSchoolTime ? 12 : 24;
    } else if (calcAge === 15) {
      maxShift = calcIsSchoolTime ? 2.5 : 5;
      maxWeek = calcIsSchoolTime ? 12 : 24;
    } else {
      // 16 и 17 лет
      maxShift = calcIsSchoolTime ? 4 : 7;
      maxWeek = calcIsSchoolTime ? 17.5 : 35;
    }

    const violations = [];
    if (calcShiftHours > maxShift) {
      violations.push({
        title: `Превышена длительность смены: ${calcShiftHours} ч вместо максимум ${maxShift} ч`,
        article: 'Ст. 94 ТК РФ'
      });
    }
    if (calcWeekHours > maxWeek) {
      violations.push({
        title: `Превышена норма часов в неделю: ${calcWeekHours} ч вместо максимум ${maxWeek} ч`,
        article: 'Ст. 92 ТК РФ'
      });
    }
    if (calcHasProbation) {
      violations.push({
        title: 'Испытательный срок для работников младше 18 лет строго запрещён',
        article: 'Ст. 70 ТК РФ'
      });
    }
    if (calcHasNightWork) {
      violations.push({
        title: 'Ночные смены (22:00–06:00) и сверхурочная работа до 18 лет запрещены',
        article: 'Ст. 96, 99, 268 ТК РФ'
      });
    }
    if (calcNoContract) {
      violations.push({
        title: 'Допуск к работе без письменного трудового договора («на словах») незаконен',
        article: 'Ст. 16 и 67 ТК РФ'
      });
    }
    if (calcHazardousWork) {
      violations.push({
        title: 'Вредные условия, полная матответственность и торговля алкоголем/табаком запрещены',
        article: 'Ст. 244 и 265 ТК РФ'
      });
    }

    return {
      maxShift,
      maxWeek,
      violations,
      isValid: violations.length === 0
    };
  }, [
    calcAge,
    calcIsSchoolTime,
    calcShiftHours,
    calcWeekHours,
    calcHasProbation,
    calcHasNightWork,
    calcNoContract,
    calcHazardousWork
  ]);

  // Генерация текста документа в конструкторе
  const generatedDocText = useMemo(() => {
    const parent = docParentName.trim() || '[ФИО родителя / законного представителя]';
    const teen = docTeenName.trim() || '[ФИО несовершеннолетнего]';
    const age = docTeenAge || '14';
    const employer = docEmployerName.trim() || '[Наименование организации / ИП]';
    const position = docPosition.trim() || '[Название должности / вида лёгкого труда]';
    const extra = docDetails.trim() || 'в свободное от учёбы время без ущерба для освоения образовательной программы';
    const today = new Date().toLocaleDateString('ru-RU');

    if (docType === 'parent_consent') {
      return `Руководителю ${employer}
от ${parent}

ПИСЬМЕННОЕ СОГЛАСИЕ РОДИТЕЛЯ
на заключение трудового договора с несовершеннолетним (ст. 63 ТК РФ)

Я, ${parent}, являясь родителем (законным представителем) несовершеннолетнего(ей) ${teen} (${age} лет), в соответствии со статьёй 63 Трудового кодекса Российской Федерации даю своё письменное согласие на заключение трудового договора с ${employer} для выполнения лёгкого труда в должности «${position}» (${extra}).

Подтверждаю, что характер предполагаемой работы не причинит вреда здоровью и нравственному развитию ребёнка и не нарушит процесс обучения.

Дата: ${today} г.
Подпись родителя: _______________ / ${parent} /`;
    }

    if (docType === 'job_application') {
      return `Руководителю ${employer}
от ${teen} (${age} лет)

ЗАЯВЛЕНИЕ О ПРИЁМЕ НА РАБОТУ

Прошу принять меня на работу в ${employer} на должность «${position}» (${extra}) с соблюдением гарантий, установленных главой 42 Трудового кодекса Российской Федерации для работников в возрасте до 18 лет (сокращённая продолжительность рабочего времени по ст. 92, 94 ТК РФ, отсутствие испытательного срока по ст. 70 ТК РФ).

Дата: ${today} г.
Подпись: _______________ / ${teen} /`;
    }

    if (docType === 'internship_pay') {
      return `Руководителю ${employer}
от ${teen} (${age} лет)

ЗАЯВЛЕНИЕ ОБ ОПЛАТЕ ФАКТИЧЕСКИ ОТРАБОТАННОГО ВРЕМЕНИ («СТАЖИРОВКИ»)

Я, ${teen}, с вашего ведома и поручения был(а) допущен(а) к выполнению трудовых обязанностей в должности «${position}» (${extra}).

Напоминаю, что согласно статьям 16 и 67 Трудового кодекса Российской Федерации трудовой договор, не оформленный в письменной форме, считается заключённым, если работник приступил к работе с ведома или по поручению работодателя. Понятие неоплачиваемой стажировки действующим трудовым законодательством не предусмотрено (ст. 132 ТК РФ).

На основании изложенного прошу:
1. Произвести полный расчёт и выплатить заработную плату за все фактически отработанные мной часы.
2. Оформить трудовые отношения в соответствии с требованиями ТК РФ.

Дата: ${today} г.
Подпись: _______________ / ${teen} /`;
    }

    return `Руководителю ${employer}
от ${teen} (${age} лет), должность: ${position}

ЗАЯВЛЕНИЕ О ПРЕДОСТАВЛЕНИИ ЕЖЕГОДНОГО ОПЛАЧИВАЕМОГО ОТПУСКА

На основании статьи 267 Трудового кодекса Российской Федерации прошу предоставить мне ежегодный основной оплачиваемый отпуск продолжительностью 31 календарный день в удобное для меня время (${extra}).

Дата: ${today} г.
Подпись: _______________ / ${teen} /`;
  }, [docType, docParentName, docTeenName, docTeenAge, docEmployerName, docPosition, docDetails]);

  const handleCopyDoc = useCallback(() => {
    if (copyTextToClipboard(generatedDocText)) {
      showToast('Текст документа скопирован в буфер обмена');
    } else {
      showToast('Выделите текст документа и скопируйте вручную (Ctrl+C)');
    }
  }, [generatedDocText, showToast]);

  const handleDownloadDoc = useCallback(() => {
    try {
      const blob = new Blob([generatedDocText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pravopodrostka_${docType}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Файл документа скачан (.txt)');
    } catch (_e) {
      showToast('Не удалось скачать файл — воспользуйтесь кнопкой копирования');
    }
  }, [generatedDocText, docType, showToast]);

  const completedChecks = checklist.filter(Boolean).length;
  const activeMilestone = AGE_MILESTONES[selectedMilestoneAge] || AGE_MILESTONES[14];

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDark ? 'bg-[#070B14] text-slate-100' : 'bg-[#F5F5F7] text-[#1D1D1F]'
      }`}
    >
      {/* Глобальные стили для плавных анимаций, скрытия скроллбара в меню и адаптации под темы */}
      <style>{String.raw`
        .pp-no-scrollbar::-webkit-scrollbar { display: none; }
        .pp-no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .pp-btn {
          transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, box-shadow 0.2s ease;
          touch-action: manipulation;
        }
        .pp-btn:hover { transform: translateY(-1px); }
        .pp-btn:active { transform: scale(0.97); }
        .pp-tab-enter {
          animation: ppFadeUp 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .pp-cv-auto {
          content-visibility: auto;
          contain-intrinsic-size: 1px 420px;
        }
        @keyframes ppFadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ВЕРХНЯЯ НАВИГАЦИОННАЯ ПАНЕЛЬ */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${
          isDark
            ? 'bg-[#070B14]/85 border-white/10'
            : 'bg-white/85 border-black/[0.06]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleLogoSecretClick}
            className="group cursor-pointer shrink-0 focus:outline-none"
            aria-label="На главную страницу ПравоПодростка 14–17"
          >
            <BrandLogo theme={theme} />
          </button>

          <nav
            aria-label="Основная навигация"
            className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pp-no-scrollbar py-1"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`pp-btn inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'text-white shadow-sm'
                      : isDark
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-[#1D1D1F]/80 hover:bg-black/[0.05] hover:text-[#1D1D1F]'
                  }`}
                  style={isActive ? { backgroundColor: primaryAccent } : undefined}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <main key={activeTab} className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 pp-tab-enter">
        {/* ВКЛАДКА 1: ОБЗОР (ГЛАВНАЯ) */}
        {activeTab === 'overview' && (
          <div className="space-y-8 sm:space-y-10">
            {/* HERO-БЛОК */}
            <section
              className={`relative overflow-hidden rounded-[32px] border px-6 py-12 sm:px-12 sm:py-16 text-center transition-colors ${
                isDark
                  ? 'bg-gradient-to-b from-[#0D1526] via-[#0B1120] to-[#080D18] border-white/10 shadow-[0_14px_48px_rgba(0,0,0,0.45)]'
                  : 'bg-gradient-to-b from-white via-[#F9FBFD] to-[#EEF4FB] border-black/[0.06] shadow-[0_8px_36px_rgba(0,0,0,0.04)]'
              }`}
            >
              <GradientASCII theme={theme} />

              <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                <TechText text="ПРАВО 14–17" theme={theme} />

                <div
                  className={`mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border shadow-sm ${
                    isDark
                      ? 'bg-white/[0.07] border-white/15 text-[#60A5FA] backdrop-blur-md'
                      : 'bg-white/95 border-black/[0.07] text-[#0071E3]'
                  }`}
                  style={isCB && !isDark ? { color: '#005AB5' } : undefined}
                >
                  <span>Глава 42 ТК РФ</span>
                  <span className="opacity-40">•</span>
                  <span>Статья 26 ГК РФ</span>
                </div>

                <h2
                  className={`mt-5 text-2xl sm:text-4xl font-semibold tracking-tight leading-tight ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Трудовые и гражданские права подростков понятным языком.
                </h2>

                <p
                  className={`mt-3.5 text-sm sm:text-lg leading-relaxed max-w-2xl ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  Проверьте законность графика первой подработки за одну минуту, соберите готовое
                  согласие родителей или заявление работодателю и разберитесь с банковскими картами с
                  14 лет.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => navigateTo('calculator')}
                    className="pp-btn inline-flex items-center justify-center gap-2 text-white text-sm sm:text-base font-semibold px-6 py-3.5 rounded-full cursor-pointer shadow-md w-full sm:w-auto"
                    style={{ backgroundColor: primaryAccent }}
                  >
                    <span>Проверить вакансию</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('documents')}
                    className={`pp-btn inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold px-6 py-3.5 rounded-full border cursor-pointer w-full sm:w-auto ${
                      isDark
                        ? 'bg-white/[0.08] hover:bg-white/[0.14] text-white border-white/15 backdrop-blur-md'
                        : 'bg-white hover:bg-black/[0.03] text-[#1D1D1F] border-black/[0.08] shadow-sm'
                    }`}
                  >
                    <span>Собрать документ</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTourPlaySignal((s) => s + 1);
                      if (videoTourRef.current) {
                        videoTourRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className={`pp-btn inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold px-5 py-3.5 rounded-full border cursor-pointer w-full sm:w-auto ${
                      isDark
                        ? 'bg-[#4DA3FF]/15 hover:bg-[#4DA3FF]/25 text-[#60A5FA] border-[#4DA3FF]/30'
                        : 'bg-[#0071E3]/[0.08] hover:bg-[#0071E3]/[0.14] text-[#0071E3] border-[#0071E3]/20'
                    }`}
                    style={isCB && !isDark ? { color: '#005AB5' } : undefined}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Быстрый обзор</span>
                  </button>
                </div>
              </div>
            </section>

            {/* БЫСТРЫЙ ОБЗОР САЙТА */}
            <div ref={videoTourRef}>
              <SiteVideoTour
                onNavigate={navigateTo}
                playSignal={tourPlaySignal}
                theme={theme}
              />
            </div>

            {/* 3D-КАРУСЕЛЬ РАЗДЕЛОВ */}
            <FlexCarousel onSelectTab={navigateTo} theme={theme} />

            {/* ЧЕК-ЛИСТ БЕЗОПАСНОСТИ */}
            <section
              className={`pp-cv-auto rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
                    style={{
                      backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                      color: isDark ? '#60A5FA' : primaryAccent
                    }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Самопроверка перед выходом на смену</span>
                  </div>
                  <h2
                    className={`text-2xl sm:text-4xl font-semibold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#1D1D1F]'
                    }`}
                  >
                    Чек-лист безопасной подработки
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs sm:text-sm font-semibold ${
                      isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                    }`}
                  >
                    Готово: {completedChecks} из {SAFETY_CHECKLIST_ITEMS.length}
                  </span>
                  {completedChecks > 0 && (
                    <button
                      type="button"
                      onClick={clearLocalStorageData}
                      className={`text-xs font-medium px-3 py-1.5 rounded-full border cursor-pointer ${
                        isDark
                          ? 'border-white/15 text-slate-300 hover:bg-white/10'
                          : 'border-black/[0.08] text-[#6E6E73] hover:bg-black/[0.04]'
                      }`}
                    >
                      Сбросить
                    </button>
                  )}
                </div>
              </div>

              <div
                className={`h-2 w-full rounded-full overflow-hidden mb-6 ${
                  isDark ? 'bg-white/10' : 'bg-[#F5F5F7]'
                }`}
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${(completedChecks / SAFETY_CHECKLIST_ITEMS.length) * 100}%`,
                    backgroundColor: primaryAccent
                  }}
                />
              </div>

              <div className="space-y-3">
                {SAFETY_CHECKLIST_ITEMS.map((itemText, index) => (
                  <label
                    key={index}
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-colors ${
                      isDark
                        ? checklist[index]
                          ? 'bg-[#4DA3FF]/10 border-[#4DA3FF]/35'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                        : checklist[index]
                        ? 'bg-[#0071E3]/[0.06] border-[#0071E3]/30'
                        : 'bg-[#F5F5F7]/80 border-black/[0.05] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checklist[index]}
                      onChange={() => {
                        if (!privacyAccepted) {
                          setPendingConsentAction({ type: 'checklist', index });
                          return;
                        }
                        const next = [...checklist];
                        next[index] = !next[index];
                        setChecklist(next);
                      }}
                      className="mt-1 w-4 h-4 accent-[#0071E3] cursor-pointer shrink-0"
                    />
                    <span
                      className={`text-sm sm:text-base leading-relaxed ${
                        checklist[index]
                          ? isDark
                            ? 'text-slate-400 line-through'
                            : 'text-[#6E6E73] line-through'
                          : isDark
                          ? 'text-slate-100'
                          : 'text-[#1D1D1F]'
                      }`}
                    >
                      {itemText}
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* ЧАСТЫЕ ВОПРОСЫ (FAQ) */}
            <section
              className={`pp-cv-auto rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="max-w-3xl mb-6">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Ответы на главные вопросы</span>
                </div>
                <h2
                  className={`text-2xl sm:text-4xl font-semibold tracking-tight ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Частые вопросы подростков и родителей
                </h2>
              </div>

              <div className="space-y-3">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border overflow-hidden transition-colors ${
                        isDark
                          ? 'bg-white/[0.03] border-white/10'
                          : 'bg-[#F5F5F7]/80 border-black/[0.05]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span
                          className={`text-sm sm:text-base font-semibold ${
                            isDark ? 'text-white' : 'text-[#1D1D1F]'
                          }`}
                        >
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          } ${isDark ? 'text-slate-400' : 'text-[#6E6E73]'}`}
                        />
                      </button>
                      {isOpen && (
                        <div
                          className={`px-5 pb-4 text-xs sm:text-sm leading-relaxed border-t pt-3 ${
                            isDark
                              ? 'border-white/10 text-slate-300'
                              : 'border-black/[0.05] text-[#6E6E73]'
                          }`}
                        >
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ЧТО МЫ ХОТИМ ДОБАВИТЬ */}
            <section
              className={`pp-cv-auto rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="max-w-3xl mb-7">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>План развития проекта</span>
                </div>
                <h2
                  className={`text-2xl sm:text-4xl font-semibold tracking-tight mb-2.5 ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Что мы хотим добавить в будущих обновлениях
                </h2>
                <p
                  className={`text-base sm:text-lg leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  Мы продолжаем развивать «ПравоПодростка 14–17» с полным соблюдением нашей
                  Политики конфиденциальности.
                </p>
              </div>

              <div
                className={`rounded-3xl border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
                  isDark
                    ? 'bg-white/[0.03] border-[#4DA3FF]/30'
                    : 'bg-[#F5F5F7]/90 border-[#0071E3]/20'
                }`}
              >
                <div className="space-y-2.5 max-w-3xl">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-11 h-11 rounded-2xl text-white shadow-sm flex items-center justify-center shrink-0"
                      style={{ backgroundColor: primaryAccent }}
                    >
                      <Shield className="w-5 h-5" />
                    </div>
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: isDark ? 'rgba(77,163,255,0.15)' : 'rgba(0,113,227,0.1)',
                        color: isDark ? '#60A5FA' : primaryAccent
                      }}
                    >
                      В разработке
                    </span>
                  </div>
                  <h3
                    className={`text-lg sm:text-2xl font-semibold tracking-tight leading-snug ${
                      isDark ? 'text-white' : 'text-[#1D1D1F]'
                    }`}
                  >
                    Конструктор жалобы в трудовую инспекцию
                  </h3>
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                    }`}
                  >
                    Если работодатель отказывается оплачивать отработанные смены даже после
                    письменной претензии, сервис поможет пошагово сформировать официальное
                    обращение в Государственную инспекцию труда (ГИТ) прямо в браузере.
                  </p>
                  <div
                    className="pt-1 text-xs font-medium"
                    style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                  >
                    Пошаговый алгоритм защиты при невыплате зарплаты
                  </div>
                </div>
              </div>
            </section>

            {/* ФИНАЛЬНЫЙ СИНИЙ БЛОК */}
            <section
              className="rounded-[28px] p-8 sm:p-12 text-white text-center shadow-lg"
              style={{
                background: isCB
                  ? 'linear-gradient(135deg, #005AB5 0%, #003A75 100%)'
                  : 'linear-gradient(135deg, #0071E3 0%, #005BB5 100%)'
              }}
            >
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight max-w-2xl mx-auto">
                Готовы проверить свою первую подработку по закону?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/85 max-w-xl mx-auto leading-relaxed">
                Узнайте максимальную длину смены за 10 секунд или соберите готовое согласие
                родителей без регистрации и сбора данных.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo('calculator')}
                  className="pp-btn bg-white text-[#1D1D1F] hover:bg-white/90 text-sm sm:text-base font-semibold px-6 py-3 rounded-full cursor-pointer shadow-sm"
                >
                  Открыть калькулятор
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('traps')}
                  className="pp-btn bg-white/15 hover:bg-white/25 text-white border border-white/25 text-sm sm:text-base font-semibold px-6 py-3 rounded-full cursor-pointer"
                >
                  Ловушки работодателей
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ВКЛАДКА 2: КАЛЬКУЛЯТОР ПОДРАБОТКИ */}
        {activeTab === 'calculator' && (
          <div className="space-y-6">
            <section
              className={`rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="max-w-3xl mb-8">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Статьи 70, 92, 94, 265, 268 ТК РФ</span>
                </div>
                <h1
                  className={`text-2xl sm:text-4xl font-semibold tracking-tight mb-2 ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Калькулятор законности подработки
                </h1>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  Укажите ваш возраст, период работы и условия, которые предлагает работодатель.
                  Калькулятор сразу покажет нормы часов и выявит скрытые нарушения закона.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Параметры ввода */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <label
                      className={`block text-xs sm:text-sm font-semibold mb-2.5 ${
                        isDark ? 'text-slate-200' : 'text-[#1D1D1F]'
                      }`}
                    >
                      1. Ваш возраст
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {[14, 15, 16, 17].map((age) => {
                        const active = calcAge === age;
                        return (
                          <button
                            key={age}
                            type="button"
                            onClick={() => setCalcAge(age)}
                            className={`pp-btn py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                              active
                                ? 'text-white border-transparent shadow-sm'
                                : isDark
                                ? 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
                                : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F] hover:bg-black/[0.06]'
                            }`}
                            style={active ? { backgroundColor: primaryAccent } : undefined}
                          >
                            {age} лет
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      className={`block text-xs sm:text-sm font-semibold mb-2.5 ${
                        isDark ? 'text-slate-200' : 'text-[#1D1D1F]'
                      }`}
                    >
                      2. Период работы
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        { val: true, label: 'Учебное время (после уроков/пар)' },
                        { val: false, label: 'Каникулы (свободное от учёбы время)' }
                      ].map((opt) => {
                        const active = calcIsSchoolTime === opt.val;
                        return (
                          <button
                            key={String(opt.val)}
                            type="button"
                            onClick={() => setCalcIsSchoolTime(opt.val)}
                            className={`pp-btn px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold border text-left cursor-pointer ${
                              active
                                ? 'text-white border-transparent shadow-sm'
                                : isDark
                                ? 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
                                : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F] hover:bg-black/[0.06]'
                            }`}
                            style={active ? { backgroundColor: primaryAccent } : undefined}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div
                      className={`p-4 rounded-2xl border ${
                        isDark ? 'bg-white/[0.03] border-white/10' : 'bg-[#F5F5F7]/80 border-black/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
                        <span>Длина смены в день</span>
                        <span style={{ color: isDark ? '#60A5FA' : primaryAccent }}>
                          {calcShiftHours} ч
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="12"
                        step="0.5"
                        value={calcShiftHours}
                        onChange={(e) => setCalcShiftHours(Number(e.target.value))}
                        className="w-full accent-[#0071E3] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] opacity-60 mt-1">
                        <span>1 ч</span>
                        <span>Норма: до {calcResult.maxShift} ч</span>
                        <span>12 ч</span>
                      </div>
                    </div>

                    <div
                      className={`p-4 rounded-2xl border ${
                        isDark ? 'bg-white/[0.03] border-white/10' : 'bg-[#F5F5F7]/80 border-black/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
                        <span>Часов в неделю</span>
                        <span style={{ color: isDark ? '#60A5FA' : primaryAccent }}>
                          {calcWeekHours} ч
                        </span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="40"
                        step="0.5"
                        value={calcWeekHours}
                        onChange={(e) => setCalcWeekHours(Number(e.target.value))}
                        className="w-full accent-[#0071E3] cursor-pointer"
                      />
                      <div className="flex justify-between text-[11px] opacity-60 mt-1">
                        <span>2 ч</span>
                        <span>Норма: до {calcResult.maxWeek} ч</span>
                        <span>40 ч</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div
                      className={`text-xs sm:text-sm font-semibold ${
                        isDark ? 'text-slate-200' : 'text-[#1D1D1F]'
                      }`}
                    >
                      3. Дополнительные условия работодателя (отметьте, если есть):
                    </div>
                    {[
                      {
                        checked: calcHasProbation,
                        setter: setCalcHasProbation,
                        label: 'Назначают испытательный срок'
                      },
                      {
                        checked: calcHasNightWork,
                        setter: setCalcHasNightWork,
                        label: 'Есть ночные смены (после 22:00) или сверхурочные'
                      },
                      {
                        checked: calcNoContract,
                        setter: setCalcNoContract,
                        label: 'Предлагают работать без трудового договора («стажировка на словах»)'
                      },
                      {
                        checked: calcHazardousWork,
                        setter: setCalcHazardousWork,
                        label: 'Вредные условия, полная матответственность или продажа алкоголя/табака'
                      }
                    ].map((cond, i) => (
                      <label
                        key={i}
                        className={`flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer ${
                          isDark
                            ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                            : 'bg-[#F5F5F7]/80 border-black/[0.05] hover:bg-[#F5F5F7]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={cond.checked}
                          onChange={(e) => cond.setter(e.target.checked)}
                          className="w-4 h-4 accent-[#0071E3] cursor-pointer shrink-0"
                        />
                        <span className="text-xs sm:text-sm">{cond.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Карточка результата */}
                <div className="lg:col-span-5">
                  <div
                    className={`rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between gap-6 border-2 ${
                      isCB ? (calcResult.isValid ? 'border-solid' : 'border-dashed') : 'border-solid'
                    }`}
                    style={{
                      borderColor: calcResult.isValid ? okColor : warnColor,
                      backgroundColor: isDark
                        ? calcResult.isValid
                          ? 'rgba(0,113,227,0.10)'
                          : 'rgba(225,29,72,0.10)'
                        : calcResult.isValid
                        ? 'rgba(0,113,227,0.04)'
                        : 'rgba(225,29,72,0.04)'
                    }}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
                          style={{ backgroundColor: calcResult.isValid ? okColor : warnColor }}
                        >
                          {calcResult.isValid
                            ? 'Соответствует ТК РФ'
                            : `Нарушений: ${calcResult.violations.length}`}
                        </span>
                      </div>

                      <h2
                        className={`text-xl sm:text-2xl font-semibold tracking-tight ${
                          isDark ? 'text-white' : 'text-[#1D1D1F]'
                        }`}
                      >
                        {calcResult.isValid
                          ? 'График и условия соответствуют закону'
                          : 'Обнаружены нарушения Трудового кодекса РФ'}
                      </h2>

                      <div
                        className={`grid grid-cols-2 gap-3 p-3.5 rounded-2xl border ${
                          isDark ? 'bg-[#0B1120] border-white/10' : 'bg-white border-black/[0.06]'
                        }`}
                      >
                        <div>
                          <div className="text-[11px] opacity-65">Макс. смена</div>
                          <div className="text-lg font-bold">{calcResult.maxShift} ч / день</div>
                        </div>
                        <div>
                          <div className="text-[11px] opacity-65">Макс. неделя</div>
                          <div className="text-lg font-bold">{calcResult.maxWeek} ч / нед</div>
                        </div>
                      </div>

                      {calcResult.isValid ? (
                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                          }`}
                        >
                          Для возраста {calcAge} лет выбранный график не превышает нормы ст. 92 и 94
                          ТК РФ. Не забудьте подписать письменный трудовой договор в первый день
                          работы{calcAge === 14 ? ' и приложить согласие родителей (ст. 63 ТК РФ)' : ''}.
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {calcResult.violations.map((v, idx) => (
                            <div
                              key={idx}
                              className={`p-3 rounded-2xl border text-xs sm:text-sm ${
                                isDark
                                  ? 'bg-[#0B1120]/90 border-white/10 text-slate-200'
                                  : 'bg-white border-black/[0.06] text-[#1D1D1F]'
                              }`}
                            >
                              <div className="font-semibold">{v.title}</div>
                              <div
                                className="text-[11px] font-bold mt-1"
                                style={{ color: warnColor }}
                              >
                                {v.article}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => navigateTo('documents')}
                      className="pp-btn w-full inline-flex items-center justify-center gap-2 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full cursor-pointer shadow-sm"
                      style={{ backgroundColor: primaryAccent }}
                    >
                      <span>Перейти в конструктор документов</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ВКЛАДКА 3: КОНСТРУКТОР ДОКУМЕНТОВ */}
        {activeTab === 'documents' && (
          <div className="space-y-6">
            <section
              className={`rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="max-w-3xl mb-8">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Локальная генерация в браузере</span>
                </div>
                <h1
                  className={`text-2xl sm:text-4xl font-semibold tracking-tight mb-2 ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Конструктор документов
                </h1>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  Выберите нужный шаблон, заполните поля и скачайте готовый текст. Данные никуда
                  не отправляются — не вводите серию и номер паспорта, впишите их вручную при
                  необходимости.
                </p>
              </div>

              {/* Выбор шаблона */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8">
                {[
                  { id: 'parent_consent', title: 'Согласие родителей', sub: 'Для 14–15 лет • ст. 63 ТК' },
                  { id: 'job_application', title: 'Заявление на работу', sub: 'Приём • 14–17 лет' },
                  { id: 'internship_pay', title: 'Оплата стажировки', sub: 'Требование • ст. 16, 67 ТК' },
                  { id: 'vacation_request', title: 'Заявление на отпуск', sub: '31 день • ст. 267 ТК' }
                ].map((tpl) => {
                  const active = docType === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setDocType(tpl.id)}
                      className={`pp-btn p-4 rounded-2xl border text-left cursor-pointer ${
                        active
                          ? 'text-white border-transparent shadow-sm'
                          : isDark
                          ? 'bg-white/[0.04] border-white/10 text-slate-200 hover:bg-white/10'
                          : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F] hover:bg-black/[0.05]'
                      }`}
                      style={active ? { backgroundColor: primaryAccent } : undefined}
                    >
                      <div className="text-xs sm:text-sm font-semibold">{tpl.title}</div>
                      <div className={`text-[11px] mt-0.5 ${active ? 'text-white/85' : 'opacity-65'}`}>
                        {tpl.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Поля ввода */}
                <div className="lg:col-span-5 space-y-4">
                  {docType === 'parent_consent' && (
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        ФИО родителя (законного представителя)
                      </label>
                      <input
                        type="text"
                        value={docParentName}
                        onChange={(e) => setDocParentName(e.target.value)}
                        placeholder="Например: Иванова Елена Сергеевна"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                          isDark
                            ? 'bg-white/[0.05] border-white/15 text-white placeholder:text-slate-500'
                            : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F]'
                        }`}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold mb-1.5">ФИО подростка</label>
                      <input
                        type="text"
                        value={docTeenName}
                        onChange={(e) => setDocTeenName(e.target.value)}
                        placeholder="Иванов Артём Алексеевич"
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                          isDark
                            ? 'bg-white/[0.05] border-white/15 text-white placeholder:text-slate-500'
                            : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F]'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Возраст</label>
                      <select
                        value={docTeenAge}
                        onChange={(e) => setDocTeenAge(e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none ${
                          isDark
                            ? 'bg-[#131B2E] border-white/15 text-white'
                            : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F]'
                        }`}
                      >
                        <option value="14">14 лет</option>
                        <option value="15">15 лет</option>
                        <option value="16">16 лет</option>
                        <option value="17">17 лет</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Организация или ИП работодателя
                    </label>
                    <input
                      type="text"
                      value={docEmployerName}
                      onChange={(e) => setDocEmployerName(e.target.value)}
                      placeholder="ООО «Городской парк» / ИП Петров А.В."
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                        isDark
                          ? 'bg-white/[0.05] border-white/15 text-white placeholder:text-slate-500'
                          : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Должность / характер работы
                    </label>
                    <input
                      type="text"
                      value={docPosition}
                      onChange={(e) => setDocPosition(e.target.value)}
                      placeholder="Помощник библиотекаря / промоутер / бариста"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                        isDark
                          ? 'bg-white/[0.05] border-white/15 text-white placeholder:text-slate-500'
                          : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Уточнение графика / дат (необязательно)
                    </label>
                    <input
                      type="text"
                      value={docDetails}
                      onChange={(e) => setDocDetails(e.target.value)}
                      placeholder="Например: с 10 по 25 июля по 4 часа в день"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                        isDark
                          ? 'bg-white/[0.05] border-white/15 text-white placeholder:text-slate-500'
                          : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F]'
                      }`}
                    />
                  </div>
                </div>

                {/* Предпросмотр документа */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                  <div
                    className={`flex-1 rounded-3xl border p-5 sm:p-7 font-mono text-xs sm:text-[13px] whitespace-pre-wrap leading-relaxed ${
                      isDark
                        ? 'bg-[#090E1A] border-white/10 text-slate-200'
                        : 'bg-[#F9FBFD] border-black/[0.08] text-[#1D1D1F]'
                    }`}
                  >
                    {generatedDocText}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyDoc}
                      className="pp-btn inline-flex items-center gap-2 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full cursor-pointer shadow-sm"
                      style={{ backgroundColor: primaryAccent }}
                    >
                      <Copy className="w-4 h-4" />
                      <span>Скопировать текст</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadDoc}
                      className={`pp-btn inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-5 py-3 rounded-full border cursor-pointer ${
                        isDark
                          ? 'bg-white/[0.06] hover:bg-white/[0.12] text-white border-white/15'
                          : 'bg-white hover:bg-black/[0.04] text-[#1D1D1F] border-black/[0.08]'
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>Скачать .txt</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ВКЛАДКА 4: ШКАЛА ПРАВ И ФИНАНСЫ */}
        {activeTab === 'radar' && (
          <div className="space-y-6">
            <section
              className={`rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="max-w-3xl mb-7">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Возрастная шкала 14 → 18 лет</span>
                </div>
                <h1
                  className={`text-2xl sm:text-4xl font-semibold tracking-tight mb-2 ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Что разрешено по закону в каждом возрасте
                </h1>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  Переключайте возрастные рубежи, чтобы сравнить трудовые возможности по ТК РФ и
                  финансово-гражданские права по ГК РФ.
                </p>
              </div>

              {/* Переключатель возрастов */}
              <div className="flex items-center gap-2 overflow-x-auto pp-no-scrollbar pb-2 mb-6">
                {[14, 15, 16, 17, 18].map((age) => {
                  const active = selectedMilestoneAge === age;
                  return (
                    <button
                      key={age}
                      type="button"
                      onClick={() => setSelectedMilestoneAge(age)}
                      className={`pp-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap border cursor-pointer ${
                        active
                          ? 'text-white border-transparent shadow-sm'
                          : isDark
                          ? 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10'
                          : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F] hover:bg-black/[0.05]'
                      }`}
                      style={active ? { backgroundColor: primaryAccent } : undefined}
                    >
                      {age} лет
                    </button>
                  );
                })}
              </div>

              {/* Карточка выбранного рубежа */}
              <div
                className={`rounded-3xl border p-6 sm:p-8 space-y-6 ${
                  isDark ? 'bg-white/[0.03] border-white/10' : 'bg-[#F5F5F7]/85 border-black/[0.05]'
                }`}
              >
                <div>
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: isDark ? 'rgba(77,163,255,0.16)' : 'rgba(0,113,227,0.1)',
                      color: isDark ? '#60A5FA' : primaryAccent
                    }}
                  >
                    {activeMilestone.badge}
                  </span>
                  <h2
                    className={`mt-3 text-xl sm:text-3xl font-semibold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#1D1D1F]'
                    }`}
                  >
                    {activeMilestone.ageLabel}: {activeMilestone.headline}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div
                    className={`rounded-2xl p-5 border ${
                      isDark ? 'bg-[#0B1120] border-white/10' : 'bg-white border-black/[0.06]'
                    }`}
                  >
                    <h3 className="text-sm sm:text-base font-semibold mb-3 flex items-center gap-2">
                      <Briefcase className="w-4 h-4" style={{ color: primaryAccent }} />
                      <span>Трудовые права (ТК РФ)</span>
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                      {activeMilestone.labor.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: primaryAccent }}
                          />
                          <span className={isDark ? 'text-slate-300' : 'text-[#1D1D1F]/85'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`rounded-2xl p-5 border ${
                      isDark ? 'bg-[#0B1120] border-white/10' : 'bg-white border-black/[0.06]'
                    }`}
                  >
                    <h3 className="text-sm sm:text-base font-semibold mb-3 flex items-center gap-2">
                      <CreditCard className="w-4 h-4" style={{ color: primaryAccent }} />
                      <span>Гражданские права и финансы (ГК РФ)</span>
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                      {activeMilestone.civil.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: primaryAccent }}
                          />
                          <span className={isDark ? 'text-slate-300' : 'text-[#1D1D1F]/85'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* СЕКЦИЯ ПРО БАНКОВСКИЕ КАРТЫ С 14 ЛЕТ */}
            <section
              ref={financeSectionRef}
              className={`rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="max-w-3xl mb-6">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Статья 26 ГК РФ</span>
                </div>
                <h2
                  className={`text-2xl sm:text-3xl font-semibold tracking-tight mb-2 ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Своя банковская карта и безопасность денег с 14 лет
                </h2>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  После получения паспорта подросток может открыть дебетовую карту на своё имя для
                  получения зарплаты. Важно соблюдать три правила финансовой безопасности:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: 'Только дебетовая карта',
                    desc: 'Банки не имеют права выдавать кредитные карты и овердрафты несовершеннолетним. Вы тратите только свои средства.'
                  },
                  {
                    title: 'Зарплата — полностью ваша',
                    desc: 'По п. 2 ст. 26 ГК РФ вы распоряжаетесь своим заработком и стипендией самостоятельно, без разрешения взрослых.'
                  },
                  {
                    title: 'Никакого «дропперства»',
                    desc: 'Никогда не продавайте и не сдавайте свою карту «в аренду» за процент — это соучастие в мошенничестве и блокировка по 115-ФЗ.'
                  }
                ].map((card, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl p-5 border ${
                      isDark
                        ? 'bg-white/[0.03] border-white/10'
                        : 'bg-[#F5F5F7]/85 border-black/[0.05]'
                    }`}
                  >
                    <h3 className="text-base font-semibold mb-1.5">{card.title}</h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                      }`}
                    >
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ВКЛАДКА 5: ЛОВУШКИ РАБОТОДАТЕЛЕЙ */}
        {activeTab === 'traps' && (
          <div className="space-y-6">
            <EmployerTrapsCrowdHero theme={theme} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EMPLOYER_TRAPS.map((trap) => (
                <button
                  key={trap.id}
                  type="button"
                  onClick={() => setActiveTrap(trap)}
                  className={`pp-btn rounded-3xl border p-6 text-left flex flex-col justify-between gap-4 cursor-pointer ${
                    isDark
                      ? 'bg-[#0E1422]/95 border-white/10 hover:border-[#4DA3FF]/45 shadow-[0_8px_28px_rgba(0,0,0,0.35)]'
                      : 'bg-white/95 border-black/[0.06] hover:border-[#0071E3]/40 shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="text-[11px] font-bold px-2.5 py-1 rounded-full text-white"
                        style={{ backgroundColor: warnColor }}
                      >
                        {trap.tag}
                      </span>
                      <span
                        className="text-xs font-semibold"
                        style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                      >
                        {trap.lawRef}
                      </span>
                    </div>

                    <h2
                      className={`text-base sm:text-lg font-semibold leading-snug mb-2 ${
                        isDark ? 'text-white' : 'text-[#1D1D1F]'
                      }`}
                    >
                      {trap.title}
                    </h2>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                      }`}
                    >
                      {trap.shortDesc}
                    </p>
                  </div>

                  <div
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold pt-2"
                    style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                  >
                    <span>Открыть разбор и готовый ответ</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ВКЛАДКА 6: ПОЛЕЗНЫЕ ОФИЦИАЛЬНЫЕ ИСТОЧНИКИ */}
        {activeTab === 'resources' && (
          <div className="space-y-6">
            <section
              className={`rounded-[28px] border p-6 sm:p-10 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className="max-w-3xl mb-7">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Проверенные государственные ресурсы</span>
                </div>
                <h1
                  className={`text-2xl sm:text-4xl font-semibold tracking-tight mb-2 ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Полезные официальные источники
                </h1>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                  }`}
                >
                  Прямые ссылки на государственные порталы РФ, где можно проверить актуальные тексты
                  законов, получить бесплатную консультацию или подать официальное обращение для
                  защиты своих прав.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {USEFUL_RESOURCES.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group rounded-3xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                      isDark
                        ? 'bg-white/[0.03] border-white/10 hover:border-[#4DA3FF]/45'
                        : 'bg-[#F5F5F7]/90 border-black/[0.06] hover:border-[#0071E3]/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: isDark
                              ? 'rgba(77,163,255,0.16)'
                              : 'rgba(0,113,227,0.09)',
                            color: isDark ? '#60A5FA' : primaryAccent
                          }}
                        >
                          {res.category}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors shrink-0 ${
                            isDark
                              ? 'bg-white/10 text-slate-300 group-hover:bg-[#4DA3FF] group-hover:text-white'
                              : 'bg-white text-[#6E6E73] group-hover:bg-[#0071E3] group-hover:text-white'
                          }`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <h2
                        className={`text-base sm:text-lg font-semibold tracking-tight transition-colors leading-snug mb-1.5 ${
                          isDark
                            ? 'text-white group-hover:text-[#60A5FA]'
                            : 'text-[#1D1D1F] group-hover:text-[#0071E3]'
                        }`}
                      >
                        {res.title}
                      </h2>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                        }`}
                      >
                        {res.desc}
                      </p>
                    </div>

                    <div
                      className={`pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                        isDark ? 'border-white/10 text-[#60A5FA]' : 'border-black/[0.06]'
                      }`}
                      style={!isDark ? { color: primaryAccent } : undefined}
                    >
                      <span className="truncate">{res.domain}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ВКЛАДКА 7: ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <section
              className={`rounded-[28px] border p-6 sm:p-10 space-y-6 transition-colors ${
                isDark
                  ? 'bg-[#0E1422]/95 border-white/10 shadow-[0_10px_34px_rgba(0,0,0,0.4)]'
                  : 'bg-white/95 border-black/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              <div>
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.14)' : 'rgba(0,113,227,0.08)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Защита информации пользователей</span>
                </div>
                <h1
                  className={`text-2xl sm:text-4xl font-semibold tracking-tight ${
                    isDark ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  Политика конфиденциальности
                </h1>
              </div>

              <div
                className={`space-y-4 text-sm sm:text-base leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                }`}
              >
                <p>
                  <strong className={isDark ? 'text-white' : 'text-[#1D1D1F]'}>
                    1. Локальная работа без передачи данных на сервер.
                  </strong>{' '}
                  Информационно-просветительский навигатор «ПравоПодростка 14–17» не имеет серверной
                  базы данных, не требует регистрации и не собирает, не передаёт и не продаёт
                  персональные данные пользователей третьим лицам.
                </p>
                <p>
                  <strong className={isDark ? 'text-white' : 'text-[#1D1D1F]'}>
                    2. Конструктор документов.
                  </strong>{' '}
                  Все поля в конструкторе документов обрабатываются исключительно в оперативной
                  памяти вашего браузера (клиентский JavaScript) и очищаются при закрытии или
                  обновлении вкладки. Мы настоятельно рекомендуем не вводить паспортные данные в
                  онлайн-формы.
                </p>
                <p>
                  <strong className={isDark ? 'text-white' : 'text-[#1D1D1F]'}>
                    3. Локальное хранилище браузера (localStorage).
                  </strong>{' '}
                  Для вашего удобства в <code>localStorage</code> браузера сохраняются только:
                  выбранная тема оформления, отметка об ознакомлении с настоящей Политикой и
                  прогресс чек-листа безопасности.
                </p>
                <p>
                  <strong className={isDark ? 'text-white' : 'text-[#1D1D1F]'}>
                    4. Обратная связь.
                  </strong>{' '}
                  По вопросам работы проекта и предложениям можно написать на электронную почту:{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-semibold underline"
                    style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {!privacyAccepted ? (
                  <button
                    type="button"
                    onClick={handleAcceptPrivacy}
                    className="pp-btn inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer shadow-sm"
                    style={{ backgroundColor: primaryAccent }}
                  >
                    <Check className="w-4 h-4" />
                    <span>Принять условия Политики</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRevokePrivacy}
                    className={`pp-btn inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full border cursor-pointer ${
                      isDark
                        ? 'bg-white/[0.06] border-white/15 text-slate-200 hover:bg-white/10'
                        : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.06]'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Сбросить согласие с Политикой</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearLocalStorageData}
                  className={`pp-btn inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full border cursor-pointer ${
                    isDark
                      ? 'bg-white/[0.06] border-white/15 text-slate-200 hover:bg-white/10'
                      : 'bg-[#F5F5F7] border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.06]'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Очистить данные чек-листа</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ВКЛАДКА 8: 404 */}
        {activeTab === '404' && (
          <section
            className={`rounded-[28px] border p-10 text-center space-y-4 ${
              isDark
                ? 'bg-[#0E1422]/95 border-white/10'
                : 'bg-white/95 border-black/[0.06]'
            }`}
          >
            <div className="text-5xl font-bold" style={{ color: primaryAccent }}>
              404
            </div>
            <h1 className="text-2xl font-semibold">Раздел не найден</h1>
            <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-[#6E6E73]'}`}>
              Возможно, ссылка устарела. Вернитесь на главную страницу навигатора.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('overview')}
              className="pp-btn text-white text-sm font-semibold px-6 py-3 rounded-full cursor-pointer"
              style={{ backgroundColor: primaryAccent }}
            >
              На главную
            </button>
          </section>
        )}
      </main>

      {/* ПОДВАЛ САЙТА */}
      <footer
        className={`border-t mt-12 py-8 transition-colors ${
          isDark
            ? 'bg-[#060911] border-white/10 text-slate-400'
            : 'bg-white/80 border-black/[0.06] text-[#6E6E73]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <div className={`font-semibold ${isDark ? 'text-slate-200' : 'text-[#1D1D1F]'}`}>
              ПравоПодростка 14–17 • Информационно-правовой навигатор
            </div>
            <div>
              Материалы носят справочно-просветительский характер на основе ТК РФ и ГК РФ.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('resources')}
              className="hover:underline cursor-pointer font-medium"
            >
              Полезные источники
            </button>
            <button
              type="button"
              onClick={() => navigateTo('privacy')}
              className="hover:underline cursor-pointer font-medium"
            >
              Политика конфиденциальности
            </button>
          </div>
        </div>
      </footer>

      {/* ПЛАВАЮЩИЙ ПЕРЕКЛЮЧАТЕЛЬ ТЕМ (ЛЕВЫЙ НИЖНИЙ УГОЛ) */}
      <div className="fixed bottom-4 left-4 z-40">
        {showThemeMenu && (
          <div
            className={`mb-2 w-56 rounded-2xl border p-2 shadow-xl ${
              isDark
                ? 'bg-[#121929] border-white/15 text-white'
                : 'bg-white border-black/[0.08] text-[#1D1D1F]'
            }`}
          >
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider opacity-60">
              Оформление сайта
            </div>
            {[
              { id: 'light', label: 'Светлая', icon: Sun },
              { id: 'dark', label: 'Тёмная', icon: Moon },
              { id: 'colorblind', label: 'Для дальтоников', icon: Eye }
            ].map((tItem) => {
              const TIcon = tItem.icon;
              const active = theme === tItem.id;
              return (
                <button
                  key={tItem.id}
                  type="button"
                  onClick={() => {
                    setTheme(tItem.id);
                    setShowThemeMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                    active
                      ? 'text-white'
                      : isDark
                      ? 'hover:bg-white/10 text-slate-200'
                      : 'hover:bg-black/[0.05] text-[#1D1D1F]'
                  }`}
                  style={active ? { backgroundColor: primaryAccent } : undefined}
                >
                  <span className="flex items-center gap-2">
                    <TIcon className="w-3.5 h-3.5" />
                    <span>{tItem.label}</span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setShowThemeMenu((prev) => !prev);
            setShowChangelog(false);
          }}
          className={`pp-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border shadow-md cursor-pointer ${
            isDark
              ? 'bg-[#121929]/95 border-white/15 text-white hover:bg-[#192338]'
              : 'bg-white/95 border-black/[0.08] text-[#1D1D1F] hover:bg-white'
          }`}
        >
          <Palette className="w-3.5 h-3.5" style={{ color: isDark ? '#60A5FA' : primaryAccent }} />
          <span>Темы</span>
        </button>
      </div>

      {/* ПЛАВАЮЩИЙ ВИДЖЕТ «ЧТО НОВОГО» (ПРАВЫЙ НИЖНИЙ УГОЛ) */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end">
        {showChangelog && (
          <div
            className={`mb-2 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border p-4 shadow-xl space-y-3 ${
              isDark
                ? 'bg-[#121929] border-white/15 text-white'
                : 'bg-white border-black/[0.08] text-[#1D1D1F]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                История обновлений
              </span>
              <button
                type="button"
                onClick={() => setShowChangelog(false)}
                className="p-1 rounded-full opacity-70 hover:opacity-100 cursor-pointer"
                aria-label="Закрыть список обновлений"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {CHANGELOG_ITEMS.map((item, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl border text-xs ${
                    isDark
                      ? 'bg-white/[0.04] border-white/10'
                      : 'bg-[#F5F5F7] border-black/[0.05]'
                  }`}
                >
                  <div
                    className="font-bold text-[11px]"
                    style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                  >
                    {item.date}
                  </div>
                  <div className="font-semibold mt-0.5">{item.title}</div>
                  <div className={`mt-1 leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#6E6E73]'}`}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setShowChangelog((prev) => !prev);
            setShowThemeMenu(false);
          }}
          className={`pp-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border shadow-md cursor-pointer ${
            isDark
              ? 'bg-[#121929]/95 border-white/15 text-white hover:bg-[#192338]'
              : 'bg-white/95 border-black/[0.08] text-[#1D1D1F] hover:bg-white'
          }`}
        >
          <Bell className="w-3.5 h-3.5" style={{ color: isDark ? '#60A5FA' : primaryAccent }} />
          <span>Что нового</span>
        </button>
      </div>

      {/* ВСПЛЫВАЮЩЕЕ УВЕДОМЛЕНИЕ (TOAST) */}
      {toastMessage && (
        <div
          className={`fixed bottom-16 left-4 z-50 max-w-xs sm:max-w-sm rounded-2xl border px-4 py-3 text-xs sm:text-sm font-medium shadow-xl ${
            isDark
              ? 'bg-[#162036] border-[#4DA3FF]/40 text-white'
              : 'bg-[#1D1D1F] border-black/10 text-white'
          }`}
        >
          {toastMessage}
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО СОГЛАСИЯ С ПОЛИТИКОЙ КОНФИДЕНЦИАЛЬНОСТИ */}
      {pendingConsentAction && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPendingConsentAction(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Политика конфиденциальности"
        >
          <div
            className={`w-full max-w-lg rounded-[28px] border shadow-2xl p-6 sm:p-8 space-y-4 ${
              isDark
                ? 'bg-[#111827] border-white/15 text-white'
                : 'bg-white border-black/[0.08] text-[#1D1D1F]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full mb-2"
                  style={{
                    backgroundColor: isDark ? 'rgba(77,163,255,0.16)' : 'rgba(0,113,227,0.09)',
                    color: isDark ? '#60A5FA' : primaryAccent
                  }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Перед началом работы</span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug">
                  Политика конфиденциальности
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPendingConsentAction(null)}
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/20 text-white'
                    : 'bg-[#F5F5F7] hover:bg-black/10 text-[#1D1D1F]'
                }`}
                aria-label="Закрыть окно"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#6E6E73]'}`}>
              Чтобы воспользоваться калькулятором, конструктором документов и другими инструментами
              сайта «ПравоПодростка 14–17», ознакомьтесь с ключевыми правилами:
            </p>

            <div
              className={`rounded-2xl border p-4 space-y-2 text-xs sm:text-sm ${
                isDark
                  ? 'bg-white/[0.04] border-white/10 text-slate-200'
                  : 'bg-[#F5F5F7] border-black/[0.05] text-[#1D1D1F]/90'
              }`}
            >
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                />
                <span>
                  Сайт не требует регистрации и <strong>не отправляет</strong> введённые данные на
                  сторонние серверы — все расчёты и документы формируются локально в браузере.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                />
                <span>
                  Рекомендуем не вводить паспортные данные и использовать условные сведения в
                  образцах документов.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                />
                <span>
                  Отметки чек-листа и выбранная тема сохраняются только в вашем браузере
                  (localStorage) и могут быть очищены в любой момент.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setPendingConsentAction(null);
                  performNavigation('privacy');
                }}
                className="text-xs sm:text-sm font-semibold hover:underline cursor-pointer"
                style={{ color: isDark ? '#60A5FA' : primaryAccent }}
              >
                Читать полный текст Политики
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPendingConsentAction(null)}
                  className={`pp-btn text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full cursor-pointer ${
                    isDark
                      ? 'bg-white/10 hover:bg-white/15 text-white'
                      : 'bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F]'
                  }`}
                >
                  Отмена
                </button>
                <button
                  type="button"
                  onClick={handleAcceptPrivacy}
                  className="pp-btn inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer shadow-sm"
                  style={{ backgroundColor: primaryAccent }}
                >
                  <Check className="w-4 h-4" />
                  <span>Принимаю и продолжить</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО РАЗБОРА ЛОВУШКИ РАБОТОДАТЕЛЯ */}
      {activeTrap && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveTrap(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeTrap.title}
        >
          <div
            className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] border shadow-2xl p-6 sm:p-8 space-y-5 ${
              isDark
                ? 'bg-[#111827] border-white/15 text-white'
                : 'bg-white border-black/[0.08] text-[#1D1D1F]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: warnColor }}
                >
                  {activeTrap.lawRef}
                </span>
                <h3 className="mt-2.5 text-lg sm:text-2xl font-semibold leading-snug">
                  {activeTrap.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTrap(null)}
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/20 text-white'
                    : 'bg-[#F5F5F7] hover:bg-black/10 text-[#1D1D1F]'
                }`}
                aria-label="Закрыть разбор"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider opacity-65">
                Почему это незаконно
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-[#6E6E73]'
                }`}
              >
                {activeTrap.whyIllegal}
              </p>
            </div>

            <div
              className={`rounded-2xl border p-4 space-y-2.5 ${
                isDark
                  ? 'bg-white/[0.04] border-white/10'
                  : 'bg-[#F5F5F7] border-black/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                >
                  Вежливый ответ работодателю
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (copyTextToClipboard(activeTrap.politeReply)) {
                      showToast('Ответ скопирован в буфер обмена');
                    } else {
                      showToast('Скопируйте текст вручную');
                    }
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
                  style={{ color: isDark ? '#60A5FA' : primaryAccent }}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Скопировать</span>
                </button>
              </div>
              <p className="text-xs sm:text-sm italic leading-relaxed">{activeTrap.politeReply}</p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider opacity-65">
                Пошаговый план защиты
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                {activeTrap.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: okColor }}
                    />
                    <span className={isDark ? 'text-slate-200' : 'text-[#1D1D1F]'}>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
