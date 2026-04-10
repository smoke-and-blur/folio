// Edit this file to manage the demo portfolio content.

const portfolioData = {
  profile: {
    name: "Keep The Lights On",
    tagline: "Мультидисциплінарна студія звуку та світла",
    bio: "Ми створюємо звукові переживання — від кіносаундтреків до ігрових, від озвучення до живих подій. А коли сідає сонце — програмуємо світло.",
    avatar: "KTLO",
    avatarImage: "media/avatar-square.jpg",
    links: [
      { label: "Telegram", url: "#", iconName: "telegram" },
      { label: "Instagram", url: "#", iconName: "instagram" },
      { label: "SoundCloud", url: "#", iconName: "soundcloud" },
      { label: "YouTube", url: "#", iconName: "youtube" },
    ],
    contact: {
      email: "hello@ktlo.studio",
      telegram: "@ktlo_studio",
      phone: "+380 67 108 09 42",
      location: "Одеса, Україна",
    },
  },
  categories: ["Всі", "Аудіо", "Зображення", "Кліп", "Подія"],
  contactGalleryIds: [
    "neon-cathedral",
    "pulse-ep",
    "frequencies-live",
    "the-last-signal",
  ],
  projects: [
    {
      id: "echoes-in-the-dark",
      title: "Відлуння у темряві",

      year: "2026",
      featured: true,
      description: "Оригінальний саундтрек до незалежного психологічного трилера. 47 хвилин напруги, тиші та катарсису. Записано з 12-струнним ансамблем та авторськими синтезаторними патчами.",
      details: "Режисер хотів щось між тишею та шумом. Ми провели три тижні, експериментуючи з підготовленим піаніно, смичковим металом і гранулярним синтезом, перш ніж знайти потрібну звукову палітру. Головна тема використовує перевернений мотив віолончелі, який з'являється в кожному переході між сценами й стає дедалі спотвореніщим у міру розгортання сюжету.",
      role: "Композитор, Звуковий дизайнер, Зведення",
      client: "Volya Films",
      action: { label: "Відкрити реліз", url: "#" },
      content: {
        type: "audio",
        image: "media/echoes-in-the-dark-square.jpg",
        audioSrc: "media/veil-threshold-cue3.mp3",
        audioTitle: "Відлуння у темряві",
        audioNote: "Оригінальний саундтрек до незалежного психологічного трилера. 47 хвилин напруги, тиші та катарсису. Записано з 12-струнним ансамблем та авторськими синтезаторними патчами.",
      },
    },
    {
      id: "neon-cathedral",
      title: "Неоновий собор",

      year: "2025",
      featured: false,
      description: "64-канальна RGB LED інсталяція для Kyiv Art Week.",
      details: "Синхронізований аудіореактивний лайтшоу на фасаді 40 м. Кастомне DMX-програмування з аналізом FFT у реальному часі для 64 адресованих RGB LED-світильників. Інсталяція реагувала на звуки міста вдень і відтворювала авторську композицію після заходу сонця.",
      role: "Програміст світла, Технічний директор",
      client: "Kyiv Art Week",
      action: { label: "Переглянути роботу", url: "#" },
      content: {
        type: "pic",
        image: "media/neon-cathedral-square.jpg",
        caption: "Ніч відкриття. Фасад 40 м у розпал аудіореактивної сесії — місто само стає частиною перформансу.",
      },
    },
    {
      id: "voice-of-tomorrow",
      title: "Голос завтрашнього дня",

      year: "2025",
      featured: false,
      description: "Режисура озвучення та виробництво для запуску продукту технологічного стартапу.",
      details: "3 мови, 12 сценаріїв, повний постпродакшн: шумозаглушення, еквалізація, компресія та просторова обробка. Ми залучили акторів озвучення з Києва, Берліна та Сан-Паулу, керуючи сесіями дистанційно за допомогою студійного зв'язку.",
      role: "Режисер озвучення, Звуковий інженер",
      client: "NovaTech",
      content: {
        type: "clip",
        image: "media/voice-of-tomorrow-square.jpg",
        videoUrl: "",
      },
    },
    {
      id: "pulse-ep",
      title: "Пульс",

      year: "2024",
      featured: false,
      description: "Дебютний EP. Чотири треки на перетині аналогової теплоти та цифрової точності.",
      details: "Незалежний реліз. Записано протягом шести місяців з використанням апаратних синтезаторів (Moog Subsequent 37, Roland Juno-106) та програмної обробки. Мастеровано для стрімінг-платформ.",
      role: "Артист, Продюсер, Зведення",
      client: "Самовидав",
      action: { label: "Відкрити реліз", url: "#" },
      content: {
        type: "audio",
        image: "media/pulse-square.jpg",
        audioSrc: "media/veil-threshold-cue3.mp3",
        audioTitle: "Семпл треку",
        audioNote: "Фрагмент «Пульс №1» — відкривальний трек EP. Moog Subsequent 37, живий дубль.",
      },
    },
    {
      id: "frequencies-live",
      title: "Frequencies Live",

      year: "2025",
      featured: false,
      description: "Технічне виробництво для шоукейсу електронної музики.",
      details: "Звуковий дизайн, живе зведення на Allen & Heath dLive та синхронізоване LED-програмування для 800+ глядачів. 8-годинна подія з 6 артистами, плавні переходи, нульовий простій. Кастомні візуальні петлі, запущені через Ableton Link.",
      role: "Звуковий інженер, Програміст світла",
      client: "Frequencies Collective",
      action: { label: "Сторінка події", url: "#" },
      content: {
        type: "event",
        image: "media/frequencies-live-square.jpg",
        dateLabel: "18 жовтня 2026",
        venue: "Frequencies Hall",
        city: "Київ, Україна",
        status: "Тільки за запрошеннями",
        eventNote: "8 годин суцільної електроніки. 6 резидентів, повна технічна підтримка KTLO — звук і світло.",
      },
    },
    {
      id: "the-last-signal",
      title: "Останній сигнал",

      year: "2024",
      featured: false,
      description: "Саундтрек до науково-фантастичного короткометражного фільму. Амбієнтні дрони, гранулярні текстури та незабутній мотив віолончелі.",
      details: "15-хвилинний короткометражний фільм, відібраний на Одеський міжнародний кінофестиваль. Саундтрек побудований повністю з одного 30-секундного запису віолончелі, обробленого через гранулярний синтез, спектральне заморожування та конволюційну реверберацію з імпульсними відповідями з покинутого підводного човна.",
      role: "Композитор, Звуковий дизайнер",
      client: "Режисер: R. Maren",
      action: { label: "Переглянути роботу", url: "#" },
      content: {
        type: "pic",
        image: "media/the-last-signal-square.jpg",
        caption: "Кадр з фільму. Відібрано на Одеський міжнародний кінофестиваль 2024.",
      },
    },
  ],
};

window.PORTFOLIO_DATA = portfolioData;
