(() => {
  const STORAGE_KEY = "nightshot.site.lang";
  const SHOTS_DIR = { ru: "ru-RU", uk: "uk-UA", en: "en-US" };
  let activeShot = "01-overlay.png";

  function detectLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ru" || saved === "uk" || saved === "en") return saved;
    } catch { /* ignore */ }
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (const tag of langs) {
      const base = String(tag || "").toLowerCase().split(/[-_]/)[0];
      if (base === "uk") return "uk";
      if (base === "ru") return "ru";
    }
    return "en";
  }

  const I18N = {
    ru: {
      title: "NightShot Screenshot — скриншоты, аннотации и локальный OCR для Windows",
      skip: "Перейти к содержимому",
      navScreens: "Скриншоты",
      navFeatures: "Возможности",
      navKeys: "Клавиши",
      navPrivacy: "Приватность",
      kicker: "Windows 10 / 11 · Бесплатно · Без аккаунта",
      heroTitle: "Скриншоты, аннотации и локальный OCR без облака",
      heroLead: "Лёгкая утилита в трее Windows: выделите область, добавьте стрелки или размытие, скопируйте текст прямо со снимка на вашем устройстве или снимите длинную страницу целиком.",
      ctaStore: "Скачать в Microsoft Store",
      ctaApp: "Открыть в приложении Store",
      fact1: "~37 МБ",
      fact2: "Локальный OCR (Windows + PaddleOCR)",
      fact3: "10 языков интерфейса",
      showTitle: "Всё под рукой в одном захвате",
      showLead: "Переключайте сценарии и смотрите реальный интерфейс на выбранном языке.",
      tab1: "1. Снимок и пометки",
      tab2: "2. Живой текст (OCR)",
      tab3: "3. Длинный снимок",
      tab4: "4. История (40)",
      tab5: "5. Настройки",
      captions: {
        "01-overlay.png": "Быстрое выделение области с лупой 13×13, стрелками, текстом, размытием и мозаикой.",
        "02-live-text.png": "Живой текст: выделение букв, слов и строк прямо на снимке с локальным распознаванием.",
        "03-longshot.png": "Длинный скролл-снимок страницы с предпросмотром и точной обрезкой перед сохранением.",
        "04-history.png": "Локальная история последних 40 снимков — всё под рукой в окне настроек.",
        "05-settings.png": "Настройки горячей клавиши, темы Aero, размера панелей, OCR-наборов и 10 языков.",
      },
      featTitle: "Ключевые возможности",
      featLead: "Без регистрации, рекламы и отправки ваших снимков на сторонние серверы распознавания.",
      f1Title: "Распознавание текста на устройстве",
      f1Body: "Выделяйте отдельные буквы, слова и строки на снимке через Ctrl+T. Работает на базе Windows OCR или опциональных офлайн-моделей PaddleOCR (RU, UK, EN + латиница).",
      f2Title: "Аннотации и скрытие лишнего",
      f2Body: "Стрелки, линии, фигуры, маркер, нумерация шагов, редактируемый текст, а также размытие и мозаика для скрытия токенов, паролей и личных данных.",
      f3Title: "Длинные скриншоты с кропом",
      f3Body: "Захват прокручиваемых окон и страниц с предпросмотром склейки и точной обрезкой по координатам до сохранения или копирования в буфер.",
      f4Title: "Локальная история и темы",
      f4Body: "Хранение до 40 последних снимков локально на ПК, светлая/тёмная/авто тема Aero, три размера панелей и настраиваемая папка автосохранения.",
      keyTitle: "Главные горячие клавиши",
      keyLead: "Всё управление доступно с клавиатуры в любой раскладке (по физическим кодам клавиш).",
      k1: "Вызов снимка (настраивается в Настройках)",
      k2: "Скопировать снимок или выделенный текст в буфер",
      k3: "Включить Live Text (распознавание текста)",
      k4: "Запустить длинный скролл-снимок",
      k5: "Сохранить PNG в файл или отправить на печать",
      k6: "Публичная ссылка (с подтверждением) · Справка",
      p1Title: "Приватность и контроль отправки",
      p1Body: "Снимки, история и распознавание текста остаются на вашем ПК. Загрузка на x0.at — строго опциональная и защищена подтверждением (или отключается в настройках).",
      p1Link: "Политика конфиденциальности →",
      p2Title: "Требования и поддержка",
      p2Body: "Работает на Windows 10 (19041+) и Windows 11 x64. Требует Microsoft Edge WebView2 Runtime (обычно уже встроен в систему).",
      p2Link: "Написать в поддержку (studymishaforever@aol.com) →",
      footCopy: "NightShot Screenshot · Разработчик socialmediamisha",
    },
    uk: {
      title: "NightShot Screenshot — знімки екрана, позначки й локальний OCR для Windows",
      skip: "Перейти до вмісту",
      navScreens: "Скриншоти",
      navFeatures: "Можливості",
      navKeys: "Клавіші",
      navPrivacy: "Приватність",
      kicker: "Windows 10 / 11 · Безкоштовно · Без облікового запису",
      heroTitle: "Знімки екрана, позначки та локальний OCR без хмари",
      heroLead: "Легка утиліта в треї Windows: виділіть ділянку, додайте стрілки чи розмиття, скопіюйте текст просто зі знімка на пристрої або зробіть довгий знімок сторінки.",
      ctaStore: "Завантажити в Microsoft Store",
      ctaApp: "Відкрити у додатку Store",
      fact1: "~37 МБ",
      fact2: "Локальний OCR (Windows + PaddleOCR)",
      fact3: "10 мов інтерфейсу",
      showTitle: "Усе під рукою в одному захопленні",
      showLead: "Перемикайте сценарії та дивіться реальний інтерфейс вибраною мовою.",
      tab1: "1. Знімок і позначки",
      tab2: "2. Живий текст (OCR)",
      tab3: "3. Довгий знімок",
      tab4: "4. Історія (40)",
      tab5: "5. Налаштування",
      captions: {
        "01-overlay.png": "Швидке виділення ділянки з лупою 13×13, стрілками, текстом, розмиттям і мозаїкою.",
        "02-live-text.png": "Живий текст: виділення літер, слів і рядків просто на знімку з локальним розпізнаванням.",
        "03-longshot.png": "Довгий знімок сторінки з прокручуванням, попереднім переглядом і точним обрізанням.",
        "04-history.png": "Локальна історія останніх 40 знімків — усе під рукою у вікні налаштувань.",
        "05-settings.png": "Налаштування гарячої клавіші, теми Aero, розміру панелей, OCR-наборів і 10 мов.",
      },
      featTitle: "Ключові можливості",
      featLead: "Без реєстрації, реклами та надсилання ваших знімків на сторонні сервери розпізнавання.",
      f1Title: "Розпізнавання тексту на пристрої",
      f1Body: "Виділяйте окремі літери, слова й рядки на знімку через Ctrl+T. Працює на базі Windows OCR або опціональних офлайн-моделей PaddleOCR (UK, RU, EN + латиниця).",
      f2Title: "Позначки й приховування зайвого",
      f2Body: "Стрілки, лінії, фігури, маркер, нумерація кроків, редагований текст, а також розмиття й мозаїка для приховування токенів, паролів і приватних даних.",
      f3Title: "Довгі скриншоти з обрізанням",
      f3Body: "Захоплення вікон і сторінок із прокручуванням, переглядом склейки та точним обрізанням за координатами перед збереженням чи копіюванням.",
      f4Title: "Локальна історія й теми",
      f4Body: "Зберігання до 40 останніх знімків локально на ПК, світла/темна/авто тема Aero, три розміри панелей і вибір папки автозбереження.",
      keyTitle: "Головні гарячі клавіші",
      keyLead: "Усе керування доступне з клавіатури в будь-якій розкладці (за фізичними кодами клавіш).",
      k1: "Виклик знімка (налаштовується в Налаштуваннях)",
      k2: "Скопіювати знімок або виділений текст у буфер",
      k3: "Увімкнути Live Text (розпізнавання тексту)",
      k4: "Запустити довгий скролл-знімок",
      k5: "Зберегти PNG у файл або надіслати на друк",
      k6: "Публічне посилання (з підтвердженням) · Довідка",
      p1Title: "Приватність і контроль надсилання",
      p1Body: "Знімки, історія й розпізнавання тексту залишаються на вашому ПК. Завантаження на x0.at — суворо опціональне й захищене підтвердженням (або вимикається в налаштуваннях).",
      p1Link: "Політика конфіденційності →",
      p2Title: "Вимоги й підтримка",
      p2Body: "Працює на Windows 10 (19041+) і Windows 11 x64. Потребує Microsoft Edge WebView2 Runtime (зазвичай уже вбудований у систему).",
      p2Link: "Написати в підтримку (studymishaforever@aol.com) →",
      footCopy: "NightShot Screenshot · Розробник socialmediamisha",
    },
    en: {
      title: "NightShot Screenshot — Screenshots, Annotations & Local OCR for Windows",
      skip: "Skip to content",
      navScreens: "Screenshots",
      navFeatures: "Features",
      navKeys: "Shortcuts",
      navPrivacy: "Privacy",
      kicker: "Windows 10 / 11 · Free · No Account",
      heroTitle: "Screenshots, annotations, and on-device OCR without the cloud",
      heroLead: "Lightweight Windows system-tray utility: capture a region, add arrows or blur sensitive tokens, select text directly on your device, or capture scrolling pages with pixel crop.",
      ctaStore: "Get from Microsoft Store",
      ctaApp: "Open Microsoft Store app",
      fact1: "~37 MB",
      fact2: "On-device OCR (Windows + PaddleOCR)",
      fact3: "10 UI languages",
      showTitle: "Everything in one quick capture",
      showLead: "Switch workflows and inspect the real UI in your language.",
      tab1: "1. Capture & Annotate",
      tab2: "2. Live Text (OCR)",
      tab3: "3. Scrolling Capture",
      tab4: "4. History (40)",
      tab5: "5. Settings",
      captions: {
        "01-overlay.png": "Fast region selection with 13×13 pixel loupe, arrows, text, blur, and mosaic.",
        "02-live-text.png": "Live Text: select characters, words, or lines right on the capture using local OCR.",
        "03-longshot.png": "Scrolling page capture with stitch preview and pixel-accurate cropping before saving.",
        "04-history.png": "Local history of your 40 most recent screenshots right inside Settings.",
        "05-settings.png": "Configure global shortcut, Aero theme, panel size, OCR packs, and 10 languages.",
      },
      featTitle: "Key Capabilities",
      featLead: "No accounts, no ads, and no cloud OCR servers ever see your screenshots.",
      f1Title: "On-device text recognition",
      f1Body: "Select individual letters, words, or lines via Ctrl+T. Powered by Windows OCR or optional downloadable PaddleOCR models (EN, RU, UK + Latin script).",
      f2Title: "Annotations & sensitive redaction",
      f2Body: "Arrows, lines, shapes, highlighter, step numbers, editable text, plus blur and pixelation to mask tokens, passwords, and private data.",
      f3Title: "Scrolling capture with crop",
      f3Body: "Capture scrolling pages and windows, preview the stitched result, and crop precisely before copying or saving.",
      f4Title: "Local history & Aero themes",
      f4Body: "Keeps your last 40 PNGs locally on disk with Light/Dark/Auto Aero themes, 3 panel sizes, and optional auto-save folder.",
      keyTitle: "Essential Keyboard Shortcuts",
      keyLead: "Every shortcut works consistently regardless of your active keyboard layout.",
      k1: "Start capture (customizable in Settings)",
      k2: "Copy capture or selected OCR text to clipboard",
      k3: "Activate Live Text (on-device OCR)",
      k4: "Start scrolling capture",
      k5: "Save PNG to file or print",
      k6: "Public upload (with confirmation) · Help",
      p1Title: "Privacy & Upload Safeguards",
      p1Body: "Captures, history, and OCR stay on your PC. Optional x0.at upload requires explicit confirmation by default and can be disabled completely in Settings.",
      p1Link: "Privacy Policy →",
      p2Title: "Requirements & Support",
      p2Body: "Runs on Windows 10 (19041+) and Windows 11 x64. Requires Microsoft Edge WebView2 Runtime (already included on most Windows 10/11 PCs).",
      p2Link: "Contact support (studymishaforever@aol.com) →",
      footCopy: "NightShot Screenshot · Published by socialmediamisha",
    },
  };

  let currentLang = detectLang();

  function updateShots() {
    const folder = SHOTS_DIR[currentLang] || "en-US";
    const hero = document.getElementById("heroShot");
    const stage = document.getElementById("stageShot");
    const caption = document.getElementById("shotCaption");
    if (hero) hero.src = `./assets/shots/${folder}/01-overlay.png`;
    if (stage) stage.src = `./assets/shots/${folder}/${activeShot}`;
    if (caption) {
      const dict = I18N[currentLang] || I18N.en;
      caption.textContent = dict.captions[activeShot] || "";
    }
    document.querySelectorAll("[data-shot-tab]").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.getAttribute("data-shot-tab") === activeShot ? "true" : "false");
    });
  }

  function applyLang(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.title = dict.title;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === lang ? "true" : "false");
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && typeof dict[key] === "string") el.textContent = dict[key];
    });
    updateShots();
  }

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lang-btn");
      if (target === "ru" || target === "uk" || target === "en") applyLang(target);
    });
  });

  document.querySelectorAll("[data-shot-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const shot = btn.getAttribute("data-shot-tab");
      if (shot) {
        activeShot = shot;
        updateShots();
      }
    });
  });

  applyLang(currentLang);
})();
