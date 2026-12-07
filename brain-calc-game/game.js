(() => {
  "use strict";

  const STORAGE_KEY = "braincalc_save_v5";

  const OP_SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  const PROFILE_AVATARS = ["👦", "👧", "🧒", "🦊", "🐼", "🚀"];

  const LEVEL_DEFS = [
    { level: 1, min: 0, max: 10, questions: 20, hearts: 3, label: "Little Star", rangeText: "0–10", boss: false },
    { level: 2, min: 0, max: 20, questions: 25, hearts: 3, label: "Starter", rangeText: "0–20", boss: false },
    { level: 3, min: 20, max: 50, questions: 30, hearts: 3, label: "Explorer 🐉", rangeText: "20–50", boss: true },
    { level: 4, min: 50, max: 100, questions: 35, hearts: 4, label: "Thinker", rangeText: "50–100", boss: false },
    { level: 5, min: 100, max: 250, questions: 40, hearts: 4, label: "Whiz", rangeText: "100–250", boss: false },
    { level: 6, min: 250, max: 500, questions: 45, hearts: 4, label: "Genius 🐉", rangeText: "250–500", boss: true },
    { level: 7, min: 500, max: 1000, questions: 50, hearts: 5, label: "Master", rangeText: "500–1000", boss: false },
    { level: 8, min: 1000, max: 2500, questions: 60, hearts: 5, label: "Mental Legend 🐉", rangeText: "1000+ Peak", boss: true },
  ];

  const MAX_LEVEL = LEVEL_DEFS.length;

  const SHOP_THEMES = [
    { id: "space", name: "🌌 Space Dark", price: 0 },
    { id: "light", name: "☀️ Clean Light", price: 60 },
    { id: "cafe", name: "☕ Cafe Warm", price: 80 },
    { id: "neon", name: "⚡ Neon Cyber", price: 100 },
  ];

  const SHOP_MASCOTS = [
    { id: "owl", emoji: "🦉", name: "Wise Owl", price: 0 },
    { id: "lion", emoji: "🦁", name: "Brave Lion", price: 40 },
    { id: "robo", emoji: "🤖", name: "Robo Kid", price: 60 },
    { id: "dragon", emoji: "🐉", name: "Math Dragon", price: 90 },
  ];

  const BADGES = [
    { id: "first_win", icon: "🎯", title: "First Victory", desc: "Clear any level or brain mode" },
    { id: "streak_10", icon: "🔥", title: "Streak 10", desc: "10 correct answers in a row" },
    { id: "perfect_lvl", icon: "💎", title: "Perfect Clear", desc: "Finish a Classic Level with 100%" },
    { id: "speed_demon", icon: "⚡", title: "Speed Demon", desc: "Score 250+ in 60s Speed Attack" },
    { id: "daily_3", icon: "📅", title: "Daily Hero", desc: "Reach a 3-day Daily Streak" },
    { id: "explorer", icon: "🧠", title: "Brain Explorer", desc: "Complete Pattern, Compare, or Cafe" },
    { id: "legend", icon: "👑", title: "Mental Legend", desc: "Conquer Classic Level 8" },
  ];

  const I18N = {
    en: {
      parentsBtn: "Parents",
      shopBtn: "Shop",
      installBtn: "Install",
      fullscreenBtn: "Fullscreen",
      heroTag: "8 Levels + 9 Brain Modes • +, −, ×, ÷",
      heroTitle: "Level Up Your Mental Math!",
      heroDesc: "Begin at Level 1 (0–10), beat Boss Waves, challenge a friend in 2-Player Battle, or sharpen skills across Speed, Daily, Memory, Cafe & BODMAS!",
      playLevelBtn: "Play Level",
      proBtn: "PRO Mode",
      battleBtn: "2-Player Battle",
      brainModesTitle: "Brain & Math Modes",
      brainModesHint: "Earn 🪙 Coins & Badges!",
      modeDailyTitle: "Daily Challenge",
      modeSpeedTitle: "60s Speed Attack",
      modeSpeedSub: "Max score in 60 sec",
      modeTablesTitle: "Tables Practice",
      modeTablesSub: "Master 2 to 20 tables",
      modeMissingTitle: "Missing Number",
      modeMissingSub: "Find the hidden digit",
      modePatternTitle: "Memory & Pattern",
      modePatternSub: "Series & recall",
      modeCompareTitle: "Compare Fast",
      modeCompareSub: "Which side is bigger?",
      modeWordTitle: "Cafe & Stories",
      modeWordSub: "Bills & word problems",
      modeAdvTitle: "BODMAS & %",
      modeAdvSub: "Mixed ops, % & fractions",
      chooseLevelTitle: "Classic Levels",
      backHomeBtn: "Home",
      scoreLabel: "Score",
      accuracyLabel: "Accuracy",
      coinsEarnedLabel: "Coins",
      puFreeze: "Freeze",
      puSkip: "Skip",
      hintBtn: "Hint",
      p1Label: "Player 1 Name",
      p2Label: "Player 2 Name",
      battleDiffLabel: "Difficulty Range",
      startBattleBtn: "Start Battle (10 Turns)!",
      parentsTitle: "Parent Corner & Profiles",
      enterPinPrompt: "Enter 4-digit Parent PIN to unlock:",
      unlockBtn: "Unlock",
      profilesLabel: "Kid Profiles",
      reportLabel: "Skill Progress Report",
      adaptiveLabel: "Adaptive Difficulty",
      adaptiveHint: "Focus more on weaker operations automatically",
      pinSetLabel: "Parent PIN Lock (Optional)",
      savePinBtn: "Set PIN",
      clearPinBtn: "Remove",
      printCertBtn: "Print Certificate",
      backupBtn: "Save Backup",
      shopModalTitle: "Shop & Badges",
      themesTitle: "App Themes",
      mascotsTitle: "Mascot Buddies",
      badgesTitle: "Achievements / Badges (+15 🪙 each)",
      tablesModalTitle: "Choose Table (2 to 20)",
      tablesModalHint: "Pick any single table or Mixed 2–20 (20 fresh questions)!",
      settingsTitle: "Game Settings",
      langLabel: "Language / भाषा",
      inputModeLabel: "Answer Input Mode",
      inputModeHint: "Choose how kids answer questions (physical keyboard works in both!)",
      keypadOpt: "🔢 Calculator Keypad",
      optionsOpt: "🎯 4 Options (MCQ)",
      autoCheckLabel: "Auto-Check Answer",
      autoCheckHint: "Accept immediately when correct digits are typed",
      levelFinishLabel: "Level Finish & Next Level Prompt",
      levelFinishHint: "ON: Finish level after 20+ Qs & choose Continue or Next Level. OFF: Unlimited Qs.",
      mistakeRuleLabel: "On Wrong Answer",
      mistakeRuleHint: "Choose what happens when a question is answered wrong",
      mistakeRetryOpt: "🔁 Retry Same Q",
      mistakeExtraOpt: "➕ +1 Extra Q",
      musicLabel: "Background Music",
      musicHint: "Gentle calm melody while playing",
      voiceLabel: "Voice Praise",
      voiceHint: "Speak encouraging words on correct answers",
      timerLabel: "Question Timer",
      timerRelaxed: "🧘 Relaxed",
      opsLabel: "Operations Included",
      resetLabel: "Reset Progress",
      resetHint: "Clear active profile stars, coins, scores, and levels",
      resetBtn: "Reset",
      doneBtn: "Done",
      mistakeTitle: "Practice These Again:",
      levelsBtn: "Home",
      shareBtn: "Share Card",
      promptKeypad: "Tap calculator keys or use keyboard",
      promptOptions: "Pick the right option (or press 1–4)",
      promptCompare: "Tap < , = , or > (keys 1–3)",
      mascotReady: "Ready!",
      mascotGreat: "Awesome!",
      mascotStreak: "On Fire!",
      mascotOops: "Try Next!",
      typeFirst: "Type a number first!",
      timesUp: "Time's up!",
    },
    hinglish: {
      parentsBtn: "Parents",
      shopBtn: "Shop",
      installBtn: "Install",
      fullscreenBtn: "Fullscreen",
      heroTag: "8 Levels + 9 Brain Modes • +, −, ×, ÷",
      heroTitle: "Apna Mental Math Strong Banao!",
      heroDesc: "Level 1 (0–10) se Mental Legend tak jao! Boss Waves, 2-Player Battle, Speed Attack, Daily Challenge, Memory, Cafe Bills aur BODMAS khelo!",
      playLevelBtn: "Khelo Level",
      proBtn: "PRO Mode",
      battleBtn: "2-Player Battle",
      brainModesTitle: "Brain & Math Modes",
      brainModesHint: "🪙 Coins & Badges kamao!",
      modeDailyTitle: "Daily Challenge",
      modeSpeedTitle: "60s Speed Attack",
      modeSpeedSub: "60 sec me max score",
      modeTablesTitle: "Tables (Pahade)",
      modeTablesSub: "2 se 20 tak pahade",
      modeMissingTitle: "Missing Number",
      modeMissingSub: "Chhupa number dhoondo",
      modePatternTitle: "Memory & Pattern",
      modePatternSub: "Series & yaadash",
      modeCompareTitle: "Compare Fast",
      modeCompareSub: "Kaun sa bada hai?",
      modeWordTitle: "Cafe & Stories",
      modeWordSub: "Chai-samosa bill & sawal",
      modeAdvTitle: "BODMAS & %",
      modeAdvSub: "Mixed ops, % & fractions",
      chooseLevelTitle: "Classic Levels",
      backHomeBtn: "Home",
      scoreLabel: "Score",
      accuracyLabel: "Accuracy",
      coinsEarnedLabel: "Coins",
      puFreeze: "Freeze",
      puSkip: "Skip",
      hintBtn: "Hint",
      p1Label: "Player 1 Ka Naam",
      p2Label: "Player 2 Ka Naam",
      battleDiffLabel: "Difficulty Range",
      startBattleBtn: "Battle Shuru Karo (10 Turns)!",
      parentsTitle: "Parent Corner & Profiles",
      enterPinPrompt: "Unlock karne ke liye 4-digit Parent PIN daalo:",
      unlockBtn: "Unlock",
      profilesLabel: "Baccho ke Profiles",
      reportLabel: "Skill Progress Report",
      adaptiveLabel: "Adaptive Difficulty",
      adaptiveHint: "Kamzor operations ke sawal apne aap zyada aayein",
      pinSetLabel: "Parent PIN Lock (Optional)",
      savePinBtn: "PIN Set",
      clearPinBtn: "Hatao",
      printCertBtn: "Certificate Print",
      backupBtn: "Backup Save",
      shopModalTitle: "Shop & Badges",
      themesTitle: "App Themes",
      mascotsTitle: "Mascot Buddies",
      badgesTitle: "Badges (+15 🪙 har badge par)",
      tablesModalTitle: "Table Chuno (2 se 20)",
      tablesModalHint: "Koi ek table chuno ya Mixed 2–20 (20 naye sawal)!",
      settingsTitle: "Game Settings",
      langLabel: "Language / भाषा",
      inputModeLabel: "Jawab Dene ka Tarika",
      inputModeHint: "Keypad ya 4 Options chuno (keyboard dono me chalega!)",
      keypadOpt: "🔢 Calculator Keypad",
      optionsOpt: "🎯 4 Options (MCQ)",
      autoCheckLabel: "Auto-Check Answer",
      autoCheckHint: "Sahi digit type hote hi turant check ho jaye",
      levelFinishLabel: "Level Finish & Next Level Prompt",
      levelFinishHint: "ON: 20+ Qs ke baad Continue ya Next Level pucho. OFF: Unlimited chalta rahe.",
      mistakeRuleLabel: "Galat Jawab Hone Par",
      mistakeRuleHint: "Chuno ki galat jawab par wahi sawal rahe ya extra sawal jude",
      mistakeRetryOpt: "🔁 Sahi Hone Tak Wahi Q",
      mistakeExtraOpt: "➕ +1 Extra Q",
      musicLabel: "Background Music",
      musicHint: "Khelte waqt halka calm music",
      voiceLabel: "Voice Praise",
      voiceHint: "Sahi jawab par Shabaash bole",
      timerLabel: "Question Timer",
      timerRelaxed: "🧘 Bina Timer",
      opsLabel: "Operations Chuno",
      resetLabel: "Progress Reset",
      resetHint: "Active profile ke stars, coins, scores clear karo",
      resetBtn: "Reset",
      doneBtn: "Done",
      mistakeTitle: "Inhe Dobara Practice Karo:",
      levelsBtn: "Home",
      shareBtn: "Share Card",
      promptKeypad: "Keypad dabao ya keyboard se type karo",
      promptOptions: "Sahi option chuno (ya 1–4 dabao)",
      promptCompare: "< , = , ya > chuno (keys 1–3)",
      mascotReady: "Ready!",
      mascotGreat: "Shabaash!",
      mascotStreak: "Zabardast!",
      mascotOops: "Koi baat nahi!",
      typeFirst: "Pehle number type karo!",
      timesUp: "Time khatam!",
    },
    hi: {
      parentsBtn: "अभिभावक",
      shopBtn: "दुकान",
      installBtn: "इंस्टॉल",
      fullscreenBtn: "फुलस्क्रीन",
      heroTag: "8 लेवल + 9 ब्रेन मोड्स • +, −, ×, ÷",
      heroTitle: "अपना दिमागी गणित मज़बूत बनाएं!",
      heroDesc: "लेवल 1 (0–10) से मेंटल लेजेंड तक जाएं! बॉस राउंड, 2-प्लेयर मुकाबला, स्पीड अटैक, डेली चैलेंज, मेमोरी, कैफे बिल और BODMAS खेलें!",
      playLevelBtn: "खेलें लेवल",
      proBtn: "PRO मोड",
      battleBtn: "2-प्लेयर मुकाबला",
      brainModesTitle: "ब्रेन और गणित मोड्स",
      brainModesHint: "🪙 सिक्के व बैज कमाएं!",
      modeDailyTitle: "डेली चैलेंज",
      modeSpeedTitle: "60s स्पीड अटैक",
      modeSpeedSub: "60 सेकंड में अधिकतम स्कोर",
      modeTablesTitle: "पहाड़े अभ्यास",
      modeTablesSub: "2 से 20 तक पहाड़े",
      modeMissingTitle: "मिसिंग नंबर",
      modeMissingSub: "छुपा हुआ अंक खोजें",
      modePatternTitle: "मेमोरी व पैटर्न",
      modePatternSub: "श्रृंखला और याददाश्त",
      modeCompareTitle: "तेज़ तुलना",
      modeCompareSub: "कौन सा पक्ष बड़ा है?",
      modeWordTitle: "कैफे व कहानियाँ",
      modeWordSub: "बिल और व्यावहारिक प्रश्न",
      modeAdvTitle: "BODMAS व %",
      modeAdvSub: "मिश्रित चिह्न, % व भिन्न",
      chooseLevelTitle: "क्लासिक लेवल",
      backHomeBtn: "होम",
      scoreLabel: "स्कोर",
      accuracyLabel: "सटीकता",
      coinsEarnedLabel: "सिक्के",
      puFreeze: "फ्रीज़",
      puSkip: "स्किप",
      hintBtn: "हिंट",
      p1Label: "खिलाड़ी 1 का नाम",
      p2Label: "खिलाड़ी 2 का नाम",
      battleDiffLabel: "कठिनाई स्तर",
      startBattleBtn: "मुकाबला शुरू करें (10 बारी)!",
      parentsTitle: "अभिभावक कोना व प्रोफाइल",
      enterPinPrompt: "अनलॉक करने के लिए 4-अंकीय पिन दर्ज करें:",
      unlockBtn: "अनलॉक",
      profilesLabel: "बच्चों के प्रोफाइल",
      reportLabel: "कौशल प्रगति रिपोर्ट",
      adaptiveLabel: "अनुकूली कठिनाई",
      adaptiveHint: "कमज़ोर विषयों के प्रश्न अपने आप अधिक आएं",
      pinSetLabel: "अभिभावक पिन लॉक (वैकल्पिक)",
      savePinBtn: "पिन सेट",
      clearPinBtn: "हटाएं",
      printCertBtn: "प्रमाणपत्र प्रिंट",
      backupBtn: "बैकअप सेव",
      shopModalTitle: "दुकान और बैज",
      themesTitle: "ऐप थीम",
      mascotsTitle: "मास्कॉट साथी",
      badgesTitle: "उपलब्धियाँ / बैज (प्रत्येक +15 🪙)",
      tablesModalTitle: "पहाड़ा चुनें (2 से 20)",
      tablesModalHint: "कोई एक पहाड़ा या मिक्स 2–20 (20 नए प्रश्न) चुनें!",
      settingsTitle: "सेटिंग्स",
      langLabel: "भाषा / Language",
      inputModeLabel: "उत्तर देने का तरीका",
      inputModeHint: "कीपैड या 4 विकल्प चुनें (कीबोर्ड दोनों में काम करेगा!)",
      keypadOpt: "🔢 कैलकुलेटर कीपैड",
      optionsOpt: "🎯 4 विकल्प (MCQ)",
      autoCheckLabel: "ऑटो-चेक उत्तर",
      autoCheckHint: "सही अंक लिखते ही तुरंत जांच हो जाए",
      levelFinishLabel: "लेवल पूरा व अगला लेवल विकल्प",
      levelFinishHint: "ON: 20+ प्रश्नों के बाद जारी रखें या अगला लेवल। OFF: अनलिमिटेड प्रश्न।",
      mistakeRuleLabel: "गलत उत्तर होने पर",
      mistakeRuleHint: "चुनें कि गलत होने पर वही प्रश्न रहे या नया अतिरिक्त प्रश्न जुड़े",
      mistakeRetryOpt: "🔁 सही होने तक वही प्रश्न",
      mistakeExtraOpt: "➕ +1 अतिरिक्त प्रश्न",
      musicLabel: "बैकग्राउंड म्यूज़िक",
      musicHint: "खेलते समय हल्का मधुर संगीत",
      voiceLabel: "आवाज़ प्रोत्साहन",
      voiceHint: "सही उत्तर पर शाबाश बोलें",
      timerLabel: "प्रश्न टाइमर",
      timerRelaxed: "🧘 बिना टाइमर",
      opsLabel: "गणित चिह्न",
      resetLabel: "प्रगति रीसेट",
      resetHint: "इस प्रोफाइल के स्टार, सिक्के और लेवल साफ करें",
      resetBtn: "रीसेट",
      doneBtn: "हो गया",
      mistakeTitle: "इनका दोबारा अभ्यास करें:",
      levelsBtn: "होम",
      shareBtn: "कार्ड शेयर",
      promptKeypad: "बटन दबाएं या कीबोर्ड से लिखें",
      promptOptions: "सही विकल्प चुनें (या 1–4 दबाएं)",
      promptCompare: "< , = , या > चुनें (की 1–3)",
      mascotReady: "तैयार!",
      mascotGreat: "शाबाश!",
      mascotStreak: "लाजवाब!",
      mascotOops: "कोई बात नहीं!",
      typeFirst: "पहले संख्या लिखें!",
      timesUp: "समय समाप्त!",
    },
  };

  function makeFreshProgress() {
    return {
      unlockedLevel: 1,
      completedAll: false,
      bestScore: 0,
      speedBestScore: 0,
      coins: 60,
      dailyStreak: 0,
      dailyCompletedDate: "",
      starsByLevel: {},
      unlockedThemes: ["space"],
      activeTheme: "space",
      unlockedMascots: ["owl"],
      activeMascot: "owl",
      badges: [],
      opStats: {
        "+": { ok: 0, total: 0, ms: 0 },
        "-": { ok: 0, total: 0, ms: 0 },
        "*": { ok: 0, total: 0, ms: 0 },
        "/": { ok: 0, total: 0, ms: 0 },
      },
    };
  }

  const DEFAULT_STATE = {
    settings: {
      language: "en",
      inputMode: "keypad",
      autoSubmit: false,
      levelFinishEnabled: true,
      mistakeRule: "retry", // "retry" | "extra"
      adaptiveEnabled: true,
      musicEnabled: false,
      voiceEnabled: false,
      timerSeconds: 20,
      operations: ["+", "-", "*", "/"],
      soundEnabled: true,
    },
    parentPin: "",
    activeProfileId: "kid1",
    profiles: [
      { id: "kid1", name: "Kid 1", avatar: "👦", progress: makeFreshProgress() },
    ],
  };

  let appState = loadState();
  let session = null;
  let timerInterval = null;
  let memoryTimeout = null;
  let musicInterval = null;
  let musicStep = 0;
  let audioCtx = null;
  let activeRng = Math.random;
  let battleTier = 2;
  let parentUnlocked = false;
  let questionShownAt = performance.now();
  const recentKeysByLevel = new Map();

  // DOM references
  const el = {
    screenHome: document.getElementById("screen-home"),
    screenGame: document.getElementById("screen-game"),
    activeProfilePill: document.getElementById("active-profile-pill"),
    totalCoins: document.getElementById("total-coins"),
    dailyStreakTop: document.getElementById("daily-streak-top"),
    totalStars: document.getElementById("total-stars"),
    bestScore: document.getElementById("best-score"),
    nextLevelNum: document.getElementById("next-level-num"),
    heroModeLabel: document.getElementById("hero-mode-label"),
    heroFlowLabel: document.getElementById("hero-flow-label"),
    unlockSummary: document.getElementById("unlock-summary"),
    levelsGrid: document.getElementById("levels-grid"),

    dailyStatusPill: document.getElementById("daily-status-pill"),
    dailySubText: document.getElementById("daily-sub-text"),
    speedBestPill: document.getElementById("speed-best-pill"),
    btnModePro: document.getElementById("btn-mode-pro"),
    btnModeBattle: document.getElementById("btn-mode-battle"),
    btnModeDaily: document.getElementById("btn-mode-daily"),
    btnModeSpeed: document.getElementById("btn-mode-speed"),
    btnModeTables: document.getElementById("btn-mode-tables"),
    btnModeMissing: document.getElementById("btn-mode-missing"),
    btnModePattern: document.getElementById("btn-mode-pattern"),
    btnModeCompare: document.getElementById("btn-mode-compare"),
    btnModeWord: document.getElementById("btn-mode-word"),
    btnModeAdvanced: document.getElementById("btn-mode-advanced"),

    btnParents: document.getElementById("btn-parents"),
    btnShop: document.getElementById("btn-shop"),
    btnSound: document.getElementById("btn-sound"),
    btnInstallApp: document.getElementById("btn-install-app"),
    btnSettings: document.getElementById("btn-settings"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    btnPlayNext: document.getElementById("btn-play-next"),
    btnOpenSettingsHero: document.getElementById("btn-open-settings-hero"),
    btnBackHome: document.getElementById("btn-back-home"),

    battleHud: document.getElementById("battle-hud"),
    p1Pill: document.getElementById("p1-pill"),
    p2Pill: document.getElementById("p2-pill"),
    p1NameLbl: document.getElementById("p1-name-lbl"),
    p2NameLbl: document.getElementById("p2-name-lbl"),
    p1ScoreLbl: document.getElementById("p1-score-lbl"),
    p2ScoreLbl: document.getElementById("p2-score-lbl"),

    hudLevelName: document.getElementById("hud-level-name"),
    hudLevelRange: document.getElementById("hud-level-range"),
    progressBar: document.getElementById("progress-bar"),
    hudProgressText: document.getElementById("hud-progress-text"),
    hudHearts: document.getElementById("hud-hearts"),
    hudStreak: document.getElementById("hud-streak"),
    hudCoins: document.getElementById("hud-coins"),
    hudScore: document.getElementById("hud-score"),

    timerStrip: document.getElementById("timer-strip"),
    timerFill: document.getElementById("timer-fill"),
    lcdScreen: document.getElementById("lcd-screen"),
    lcdModePill: document.getElementById("lcd-mode-pill"),
    mascotBadge: document.getElementById("mascot-badge"),
    mascotMood: document.getElementById("mascot-mood"),
    lcdTimerText: document.getElementById("lcd-timer-text"),
    equationRow: document.getElementById("equation-row"),
    eqLeft: document.getElementById("eq-left"),
    eqOp: document.getElementById("eq-op"),
    eqRight: document.getElementById("eq-right"),
    eqEquals: document.getElementById("eq-equals"),
    eqResult: document.getElementById("eq-result"),
    promptDisplay: document.getElementById("prompt-display"),
    promptText: document.getElementById("prompt-text"),
    promptAnswerBox: document.getElementById("prompt-answer-box"),
    lcdFeedback: document.getElementById("lcd-feedback"),

    powerupsBar: document.getElementById("powerups-bar"),
    btnPuFreeze: document.getElementById("btn-pu-freeze"),
    btnPuFifty: document.getElementById("btn-pu-fifty"),
    btnPuSkip: document.getElementById("btn-pu-skip"),

    keypadPanel: document.getElementById("keypad-panel"),
    optionsPanel: document.getElementById("options-panel"),
    comparePanel: document.getElementById("compare-panel"),

    modalBattle: document.getElementById("modal-battle"),
    btnCloseBattle: document.getElementById("btn-close-battle"),
    inputP1Name: document.getElementById("input-p1-name"),
    inputP2Name: document.getElementById("input-p2-name"),
    battleTierSelect: document.getElementById("battle-tier-select"),
    btnStartBattle: document.getElementById("btn-start-battle"),

    modalParents: document.getElementById("modal-parents"),
    btnCloseParents: document.getElementById("btn-close-parents"),
    parentPinGate: document.getElementById("parent-pin-gate"),
    inputPinVerify: document.getElementById("input-pin-verify"),
    btnVerifyPin: document.getElementById("btn-verify-pin"),
    pinErrorMsg: document.getElementById("pin-error-msg"),
    parentBody: document.getElementById("parent-body"),
    profilesList: document.getElementById("profiles-list"),
    inputNewProfile: document.getElementById("input-new-profile"),
    btnAddProfile: document.getElementById("btn-add-profile"),
    weakOpTag: document.getElementById("weak-op-tag"),
    opReportGrid: document.getElementById("op-report-grid"),
    toggleAdaptive: document.getElementById("toggle-adaptive"),
    inputSetPin: document.getElementById("input-set-pin"),
    btnSavePin: document.getElementById("btn-save-pin"),
    btnClearPin: document.getElementById("btn-clear-pin"),
    btnPrintCert: document.getElementById("btn-print-cert"),
    btnExportBackup: document.getElementById("btn-export-backup"),

    modalShop: document.getElementById("modal-shop"),
    btnCloseShop: document.getElementById("btn-close-shop"),
    shopCoinsVal: document.getElementById("shop-coins-val"),
    shopBadgesCount: document.getElementById("shop-badges-count"),
    shopThemesGrid: document.getElementById("shop-themes-grid"),
    shopMascotsGrid: document.getElementById("shop-mascots-grid"),
    badgesGrid: document.getElementById("badges-grid"),

    modalTables: document.getElementById("modal-tables"),
    btnCloseTables: document.getElementById("btn-close-tables"),
    tablesGrid: document.getElementById("tables-grid"),

    modalSettings: document.getElementById("modal-settings"),
    btnCloseSettings: document.getElementById("btn-close-settings"),
    btnSaveSettings: document.getElementById("btn-save-settings"),
    settingLanguage: document.getElementById("setting-language"),
    settingInputMode: document.getElementById("setting-input-mode"),
    autoSubmitRow: document.getElementById("auto-submit-row"),
    toggleAutoSubmit: document.getElementById("toggle-auto-submit"),
    toggleLevelFinish: document.getElementById("toggle-level-finish"),
    settingMistakeRule: document.getElementById("setting-mistake-rule"),
    toggleMusic: document.getElementById("toggle-music"),
    toggleVoice: document.getElementById("toggle-voice"),
    settingTimerMode: document.getElementById("setting-timer-mode"),
    settingOperations: document.getElementById("setting-operations"),
    btnResetProgress: document.getElementById("btn-reset-progress"),

    modalResult: document.getElementById("modal-result"),
    resultStars: document.getElementById("result-stars"),
    resultTitle: document.getElementById("result-title"),
    resultSubtitle: document.getElementById("result-subtitle"),
    resScore: document.getElementById("res-score"),
    resAccuracy: document.getElementById("res-accuracy"),
    resCoins: document.getElementById("res-coins"),
    mistakeReview: document.getElementById("mistake-review"),
    mistakeList: document.getElementById("mistake-list"),
    btnResHome: document.getElementById("btn-res-home"),
    btnResShare: document.getElementById("btn-res-share"),
    btnResContinue: document.getElementById("btn-res-continue"),
    btnResNext: document.getElementById("btn-res-next"),

    certKidName: document.getElementById("cert-kid-name"),
    certLevel: document.getElementById("cert-level"),
    certStars: document.getElementById("cert-stars"),
    certScore: document.getElementById("cert-score"),
    certDate: document.getElementById("cert-date"),

    confettiCanvas: document.getElementById("confetti-canvas"),
  };

  /* -------------------- Profile & State Helpers -------------------- */
  function getActiveProfile() {
    const found = appState.profiles.find((p) => p.id === appState.activeProfileId);
    return found || appState.profiles[0];
  }

  function prog() {
    return getActiveProfile().progress;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const profiles = Array.isArray(parsed.profiles) && parsed.profiles.length
        ? parsed.profiles.map((pr) => ({
            id: pr.id,
            name: pr.name || "Kid",
            avatar: pr.avatar || "👦",
            progress: {
              ...makeFreshProgress(),
              ...(pr.progress || {}),
              starsByLevel: { ...((pr.progress && pr.progress.starsByLevel) || {}) },
              unlockedThemes: [...((pr.progress && pr.progress.unlockedThemes) || ["space"])],
              unlockedMascots: [...((pr.progress && pr.progress.unlockedMascots) || ["owl"])],
              badges: [...((pr.progress && pr.progress.badges) || [])],
              opStats: { ...makeFreshProgress().opStats, ...((pr.progress && pr.progress.opStats) || {}) },
            },
          }))
        : structuredClone(DEFAULT_STATE.profiles);

      return {
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
        parentPin: parsed.parentPin || "",
        activeProfileId: parsed.activeProfileId || profiles[0].id,
        profiles,
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getLevelConfig(level) {
    const idx = Math.max(0, Math.min(MAX_LEVEL - 1, level - 1));
    return LEVEL_DEFS[idx];
  }

  /* -------------------- i18n, Theme & Mascot -------------------- */
  function t(key) {
    const lang = appState.settings.language || "en";
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function applyLanguage() {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
  }

  function applyTheme() {
    document.body.dataset.theme = prog().activeTheme || "space";
  }

  function getActiveMascotEmoji() {
    const found = SHOP_MASCOTS.find((m) => m.id === prog().activeMascot);
    return found ? found.emoji : "🦉";
  }

  /* -------------------- Date & Seeded RNG -------------------- */
  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function createSeededRng(seedStr) {
    let h = 1779033703 ^ seedStr.length;
    for (let i = 0; i < seedStr.length; i++) {
      h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  /* -------------------- Sound, Music & Voice -------------------- */
  function ensureAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  function playTone(type) {
    if (!appState.settings.soundEnabled) return;
    try {
      ensureAudioCtx();
      const now = audioCtx.currentTime;
      if (type === "click") beep(520, 0.045, "triangle", 0.08, now);
      else if (type === "correct") {
        beep(523.25, 0.08, "sine", 0.14, now);
        beep(659.25, 0.1, "sine", 0.14, now + 0.07);
        beep(783.99, 0.14, "sine", 0.14, now + 0.14);
      } else if (type === "wrong") {
        beep(220, 0.14, "sawtooth", 0.1, now);
        beep(170, 0.2, "sawtooth", 0.1, now + 0.12);
      } else if (type === "powerup") {
        beep(660, 0.08, "sine", 0.13, now);
        beep(990, 0.12, "sine", 0.13, now + 0.07);
      } else if (type === "win") {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          beep(freq, 0.16, "triangle", 0.15, now + idx * 0.1);
        });
      }
    } catch {
      // Ignore blocked audio
    }
  }

  function beep(freq, duration, wave, volume, startTime) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  function syncBackgroundMusic() {
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
    const shouldPlay =
      appState.settings.musicEnabled &&
      appState.settings.soundEnabled &&
      session &&
      el.screenGame.classList.contains("active");
    if (!shouldPlay) return;

    const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
    musicInterval = setInterval(() => {
      if (!appState.settings.musicEnabled || !appState.settings.soundEnabled || !session) return;
      try {
        ensureAudioCtx();
        const freq = pentatonic[musicStep % pentatonic.length];
        musicStep++;
        beep(freq, 0.28, "sine", 0.025, audioCtx.currentTime);
      } catch {
        // Ignore
      }
    }, 620);
  }

  function speakPraise(streak) {
    if (!appState.settings.voiceEnabled || !appState.settings.soundEnabled) return;
    if (!("speechSynthesis" in window)) return;
    try {
      const lang = appState.settings.language;
      const phrases =
        lang === "hi"
          ? ["शाबाश", "बहुत बढ़िया", "लाजवाब"]
          : lang === "hinglish"
          ? ["Shabaash", "Bahut badhiya", "Zabardast"]
          : ["Awesome", "Great job", "Brilliant"];
      const line = streak >= 3 ? phrases[2] : phrases[randInt(0, 1)];
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(line);
      utter.lang = lang === "hi" ? "hi-IN" : "en-IN";
      utter.rate = 1.05;
      utter.volume = 0.7;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore
    }
  }

  /* -------------------- Adaptive Difficulty & Stats -------------------- */
  function getWeakestOperation(allowedOps) {
    const stats = prog().opStats || {};
    let weakest = null;
    let lowestAcc = 0.85;
    allowedOps.forEach((op) => {
      const st = stats[op];
      if (st && st.total >= 4) {
        const acc = st.ok / st.total;
        if (acc < lowestAcc) {
          lowestAcc = acc;
          weakest = op;
        }
      }
    });
    return weakest;
  }

  function recordOpStat(op, isCorrect, elapsedMs) {
    if (!op || !OP_SYMBOLS[op]) return;
    const stats = prog().opStats;
    if (!stats[op]) stats[op] = { ok: 0, total: 0, ms: 0 };
    stats[op].total++;
    if (isCorrect) stats[op].ok++;
    stats[op].ms += Math.min(30000, Math.max(200, elapsedMs));
  }

  /* -------------------- Math Question Generators -------------------- */
  function randInt(min, max) {
    return Math.floor(activeRng() * (max - min + 1)) + min;
  }

  function pickOne(arr) {
    return arr[randInt(0, arr.length - 1)];
  }

  function makeQuestionKey(q) {
    if (q.kind === "prompt") return `prompt|${q.prompt}|${q.answer}`;
    if (q.kind === "memory") return `mem|${q.flashText}|${q.answer}`;
    if (q.kind === "compare") return `cmp|${q.left}|${q.right}`;
    if ((q.op === "+" || q.op === "*") && q.missingSlot === "result") {
      return `${Math.min(q.left, q.right)}|${q.op}|${Math.max(q.left, q.right)}|${q.missingSlot}`;
    }
    return `${q.left}|${q.op}|${q.right}|${q.missingSlot || "result"}`;
  }

  function generateMentalLegendCandidate(op) {
    let left = 0, right = 0, result = 0;
    if (op === "+") {
      const m = randInt(1, 3);
      if (m === 1) {
        const baseL = randInt(4, 18) * 100;
        const tailL = randInt(1, 19) * 5;
        left = baseL + tailL;
        right = randInt(2, 9) * 100 + (100 - tailL);
      } else if (m === 2) {
        left = randInt(55, 195) * 10;
        right = randInt(25, 95) * 10;
      } else {
        left = randInt(4, 16) * 100 + randInt(12, 88);
        right = randInt(2, 7) * 100 - randInt(1, 3);
      }
      result = left + right;
    } else if (op === "-") {
      const m = randInt(1, 3);
      if (m === 1) {
        left = pickOne([1000, 1500, 2000, 2500, 3000]);
        right = randInt(25, Math.floor((left - 150) / 5)) * 5;
      } else if (m === 2) {
        left = randInt(90, 240) * 10;
        right = randInt(25, Math.floor(left / 10) - 15) * 10;
      } else {
        left = randInt(8, 22) * 100 + randInt(15, 85);
        right = randInt(2, 6) * 100 - randInt(1, 3);
      }
      result = left - right;
    } else if (op === "*") {
      const m = randInt(1, 4);
      if (m === 1) { left = randInt(14, 89); right = 11; }
      else if (m === 2) {
        const factor = pickOne([15, 25, 50]);
        left = factor === 25 ? randInt(4, 24) * 4 : randInt(6, 28) * 2;
        right = factor;
      } else if (m === 3) { left = randInt(28, 98); right = randInt(6, 9); }
      else { left = randInt(14, 48) * 10; right = randInt(3, 9); }
      result = left * right;
    } else {
      if (randInt(1, 2) === 1) {
        right = pickOne([15, 20, 25, 50]);
        result = right === 15 ? randInt(6, 40) * 2 : randInt(12, 85);
        left = right * result;
      } else {
        right = randInt(4, 12);
        result = randInt(8, 45) * 5;
        left = right * result;
      }
    }
    return { kind: "eq", left, op, right, result, missingSlot: "result", answer: result };
  }

  function generateSingleCandidate(levelConfig, preferredOp) {
    const ops = appState.settings.operations.length ? appState.settings.operations : ["+", "-", "*", "/"];
    const op = preferredOp || pickOne(ops);
    const { min, max, level } = levelConfig;

    if (level === MAX_LEVEL) return generateMentalLegendCandidate(op);

    let left = 0, right = 0, result = 0;
    if (op === "+") {
      left = randInt(min, max);
      right = randInt(min, max);
      if (left === 0 && right === 0) right = randInt(1, Math.max(1, max));
      result = left + right;
    } else if (op === "-") {
      const floorLeft = max - min >= 6 ? min + 2 : Math.max(1, min);
      left = randInt(floorLeft, max);
      right = randInt(min, Math.max(min, left - 1));
      result = left - right;
    } else if (op === "*") {
      if (level === 1) { left = randInt(1, 10); right = randInt(1, 5); }
      else if (level === 2) { left = randInt(1, 12); right = randInt(1, 10); }
      else { left = randInt(min, max); right = randInt(2, 9); }
      result = left * right;
    } else {
      if (level === 1) {
        right = randInt(2, 5);
        result = randInt(1, Math.max(1, Math.floor(10 / right)));
        left = right * result;
      } else if (level === 2) {
        right = randInt(2, 10);
        result = randInt(1, Math.max(1, Math.floor(20 / right)));
        left = right * result;
      } else {
        const sampleEnd = Math.min(max, min + 500);
        const candidates = [];
        for (let n = min; n <= sampleEnd; n++) {
          const divisors = [];
          for (let d = 2; d <= 12; d++) {
            if (n % d === 0 && n / d >= 2) divisors.push(d);
          }
          if (divisors.length) candidates.push({ n, divisors });
        }
        if (candidates.length) {
          const pick = pickOne(candidates);
          left = pick.n;
          right = pickOne(pick.divisors);
          result = left / right;
        } else {
          right = randInt(2, 9);
          result = randInt(2, 12);
          left = right * result;
        }
      }
    }
    return { kind: "eq", left, op, right, result, missingSlot: "result", answer: result };
  }

  function generatePatternOrMemory() {
    const lang = appState.settings.language;
    if (randInt(1, 3) === 1) {
      const count = randInt(3, 4);
      const nums = Array.from({ length: count }, () => randInt(1, 9));
      const flashText = nums.join("   •   ");
      if (randInt(0, 1) === 0) {
        const sum = nums.reduce((a, b) => a + b, 0);
        const qText =
          lang === "hi"
            ? "देखे गए सभी अंकों का जोड़ क्या था?"
            : lang === "hinglish"
            ? "Jo numbers dikhe unka total jod kya tha?"
            : "What was the SUM of all shown numbers?";
        return { kind: "memory", flashText, prompt: qText, answer: sum, hint: `First number was ${nums[0]}.` };
      }
      const pos = randInt(0, count - 1);
      const ordEn = ["1st", "2nd", "3rd", "4th"][pos];
      const ordHi = ["पहला", "दूसरा", "तीसरा", "चौथा"][pos];
      const qText =
        lang === "hi"
          ? `याद करें: ${ordHi} अंक कौन सा था?`
          : lang === "hinglish"
          ? `Yaad karo: ${ordEn} number kaunsa tha?`
          : `Memory check: What was the ${ordEn} number?`;
      return { kind: "memory", flashText, prompt: qText, answer: nums[pos], hint: "It is a 1-digit number." };
    }

    const pType = randInt(1, 4);
    let seq = [], ans = 0, hint = "";
    if (pType === 1) {
      const start = randInt(2, 25), step = randInt(2, 12);
      seq = [start, start + step, start + step * 2, start + step * 3];
      ans = start + step * 4;
      hint = `Each step adds +${step}.`;
    } else if (pType === 2) {
      const step = randInt(3, 12), start = randInt(step * 5, step * 10);
      seq = [start, start - step, start - step * 2, start - step * 3];
      ans = start - step * 4;
      hint = `Each step subtracts −${step}.`;
    } else if (pType === 3) {
      const start = randInt(1, 4);
      seq = [start, start * 2, start * 4, start * 8];
      ans = start * 16;
      hint = "Each number doubles (×2).";
    } else {
      const base = randInt(1, 6);
      seq = [base * base, (base + 1) ** 2, (base + 2) ** 2, (base + 3) ** 2];
      ans = (base + 4) ** 2;
      hint = `Square numbers! Next is ${base + 4} × ${base + 4}.`;
    }
    const prefix = lang === "hi" ? "अगली संख्या बताएं:" : lang === "hinglish" ? "Agla number batao:" : "Next in pattern:";
    return { kind: "prompt", prompt: `${prefix}  ${seq.join(", ")}, ?`, answer: ans, hint };
  }

  function makeSimpleExpr(tier) {
    const op = pickOne(["+", "-", "*"]);
    if (op === "+") { const a = randInt(4, 15 * tier), b = randInt(3, 12 * tier); return { text: `${a} + ${b}`, val: a + b }; }
    if (op === "-") { const a = randInt(12, 20 * tier), b = randInt(2, a - 1); return { text: `${a} − ${b}`, val: a - b }; }
    const a = randInt(2, 6 + tier * 2), b = randInt(2, 9);
    return { text: `${a} × ${b}`, val: a * b };
  }

  function generateCompareQuestion(index) {
    const tier = Math.min(4, 1 + Math.floor(index / 5));
    const leftExpr = makeSimpleExpr(tier);
    let rightExpr = makeSimpleExpr(tier);
    if (randInt(1, 5) === 1) {
      const delta = randInt(1, 6);
      if (leftExpr.val > delta) rightExpr = { text: `${leftExpr.val - delta} + ${delta}`, val: leftExpr.val };
    }
    const ans = leftExpr.val < rightExpr.val ? "<" : leftExpr.val > rightExpr.val ? ">" : "=";
    return { kind: "compare", left: leftExpr.text, right: rightExpr.text, answer: ans, hint: `Left = ${leftExpr.val}, compare with right!` };
  }

  function generateWordCafeQuestion() {
    const lang = appState.settings.language;
    const scenario = randInt(1, 5);
    if (scenario === 1) {
      const cq = randInt(1, 4), cp = pickOne([10, 12, 15, 20]);
      const sq = randInt(1, 3), sp = pickOne([12, 15, 18, 20]);
      const prompt = lang === "hi"
        ? `☕ ${cq} चाय (₹${cp}/कप) + 🥟 ${sq} समोसा (₹${sp}/पीस) = कुल बिल ₹?`
        : lang === "hinglish"
        ? `☕ ${cq} Chai (₹${cp} each) + 🥟 ${sq} Samosa (₹${sp} each) = Total ₹?`
        : `☕ ${cq} Tea (₹${cp} each) + 🥟 ${sq} Samosa (₹${sp} each) = Total ₹?`;
      return { kind: "prompt", prompt, answer: cq * cp + sq * sp, hint: `${cq * cp} + ${sq * sp}` };
    }
    if (scenario === 2) {
      const note = pickOne([50, 100, 200, 500]), bill = randInt(15, note - 12);
      const prompt = lang === "hi"
        ? `🛒 बिल ₹${bill} हुआ। आपने ₹${note} का नोट दिया। कितने रुपये वापस मिलेंगे?`
        : lang === "hinglish"
        ? `🛒 Bill ₹${bill} hua. Tumne ₹${note} ka note diya. Kitne rupaye wapas milenge?`
        : `🛒 Cafe bill is ₹${bill}. You paid a ₹${note} note. How much change back?`;
      return { kind: "prompt", prompt, answer: note - bill, hint: `${note} − ${bill}` };
    }
    if (scenario === 3) {
      const total = randInt(40, 150), spent = randInt(12, total - 10);
      const prompt = lang === "hi"
        ? `💰 राम के पास ₹${total} थे, उसने ₹${spent} की किताब खरीदी। कितने बचे?`
        : lang === "hinglish"
        ? `💰 Ram ke paas ₹${total} the, usne ₹${spent} ki book kharidi. Kitne bache?`
        : `💰 Sam had ₹${total} and spent ₹${spent} on a book. How much is left?`;
      return { kind: "prompt", prompt, answer: total - spent, hint: `${total} − ${spent}` };
    }
    if (scenario === 4) {
      const kids = randInt(3, 9), each = randInt(3, 12), total = kids * each;
      const prompt = lang === "hi"
        ? `🍬 ${total} टॉफियाँ ${kids} बच्चों में बराबर बाँटी गईं। हर बच्चे को कितनी मिलीं?`
        : lang === "hinglish"
        ? `🍬 ${total} chocolates ${kids} baccho me barabar baanti gayi. Har ek ko kitni mili?`
        : `🍬 ${total} candies shared equally among ${kids} kids. How many each?`;
      return { kind: "prompt", prompt, answer: each, hint: `${total} ÷ ${kids}` };
    }
    const packs = randInt(3, 12), items = randInt(4, 12);
    const prompt = lang === "hi"
      ? `📦 ${packs} डिब्बों में हर एक में ${items} पेंसिल हैं। कुल कितनी पेंसिल हुईं?`
      : lang === "hinglish"
      ? `📦 ${packs} packets me har ek me ${items} pencils hain. Total kitni pencils?`
      : `📦 ${packs} boxes have ${items} pencils each. How many pencils in total?`;
    return { kind: "prompt", prompt, answer: packs * items, hint: `${packs} × ${items}` };
  }

  function generateAdvancedQuestion() {
    const type = randInt(1, 4);
    if (type === 1) {
      const a = randInt(4, 30), b = randInt(2, 9), c = randInt(2, 9);
      return { kind: "prompt", prompt: `${a} + ${b} × ${c} = ?`, answer: a + b * c, hint: `BODMAS: Multiply ${b} × ${c} first!` };
    }
    if (type === 2) {
      const c = randInt(2, 9), ans = randInt(3, 15), total = c * ans, a = randInt(4, total - 4);
      return { kind: "prompt", prompt: `(${a} + ${total - a}) ÷ ${c} = ?`, answer: ans, hint: `Solve (${a} + ${total - a} = ${total}) first!` };
    }
    if (type === 3) {
      const pct = pickOne([10, 20, 25, 50]);
      const mult = pct === 25 ? 4 : pct === 20 ? 5 : pct === 50 ? 2 : 10;
      const base = randInt(2, 25) * mult;
      return { kind: "prompt", prompt: `${pct}% of ${base} = ?`, answer: (base * pct) / 100, hint: pct === 50 ? "50% = half!" : `${pct}% = ${pct}/100` };
    }
    const f = pickOne([{ num: 1, den: 2 }, { num: 1, den: 3 }, { num: 1, den: 4 }, { num: 3, den: 4 }]);
    const whole = randInt(2, 15) * f.den;
    return { kind: "prompt", prompt: `${f.num}/${f.den} of ${whole} = ?`, answer: (whole / f.den) * f.num, hint: `Divide ${whole} ÷ ${f.den} = ${whole / f.den}` };
  }

  function generateProQuestion(preferredOp) {
    const roll = randInt(1, 5);
    if (roll <= 2) {
      // Hardest Level 8 Mental Legend arithmetic
      return { ...generateMentalLegendCandidate(preferredOp || pickOne(["+", "-", "*", "/"])), bossWave: true };
    }
    if (roll === 3) {
      // Hard Missing Number
      const base = generateMentalLegendCandidate(preferredOp || pickOne(["+", "-", "*", "/"]));
      const slot = randInt(0, 1) === 0 ? "left" : "right";
      return { ...base, bossWave: true, missingSlot: slot, answer: slot === "left" ? base.left : base.right };
    }
    if (roll === 4) {
      // Hard BODMAS / % / Fraction
      const type = randInt(1, 3);
      if (type === 1) {
        const a = randInt(12, 48), b = randInt(6, 15), c = randInt(4, 12);
        return { kind: "prompt", bossWave: true, prompt: `${a} + ${b} × ${c} = ?`, answer: a + b * c, hint: `Multiply ${b} × ${c} first!` };
      }
      if (type === 2) {
        const pct = pickOne([15, 25, 30, 40, 75]);
        const mult = pct === 25 || pct === 75 ? 4 : 20;
        const base = randInt(4, 24) * mult;
        return { kind: "prompt", bossWave: true, prompt: `${pct}% of ${base} = ?`, answer: (base * pct) / 100, hint: `Break ${pct}% into 10% + 5% or quarter!` };
      }
      const c = randInt(4, 12), ans = randInt(12, 35), total = c * ans, a = randInt(15, total - 15);
      return { kind: "prompt", bossWave: true, prompt: `(${a} + ${total - a}) ÷ ${c} = ?`, answer: ans, hint: `Inside brackets = ${total}` };
    }
    // Hard Compare
    const leftE = makeSimpleExpr(4);
    const rightE = makeSimpleExpr(4);
    const ans = leftE.val < rightE.val ? "<" : leftE.val > rightE.val ? ">" : "=";
    return { kind: "compare", bossWave: true, left: leftE.text, right: rightE.text, answer: ans, hint: `Left = ${leftE.val}` };
  }

  function generateModeCandidate(sess, preferredOp) {
    if (sess.mode === "pro") return generateProQuestion(preferredOp);
    if (sess.mode === "tables") {
      const tableNum = sess.tableChoice === "mix" ? randInt(2, 20) : sess.tableChoice;
      const mult = randInt(1, 20);
      return { kind: "eq", left: tableNum, op: "*", right: mult, result: tableNum * mult, missingSlot: "result", answer: tableNum * mult };
    }
    if (sess.mode === "missing") {
      const tier = Math.min(4, 1 + Math.floor(sess.currentIndex / 5));
      const base = generateSingleCandidate(getLevelConfig(tier), preferredOp);
      const slot = randInt(0, 1) === 0 ? "left" : "right";
      return { ...base, missingSlot: slot, answer: slot === "left" ? base.left : base.right };
    }
    if (sess.mode === "pattern") return generatePatternOrMemory();
    if (sess.mode === "compare") return generateCompareQuestion(sess.currentIndex);
    if (sess.mode === "word") return generateWordCafeQuestion();
    if (sess.mode === "advanced") return generateAdvancedQuestion();
    if (sess.mode === "battle") return generateSingleCandidate(getLevelConfig(sess.battleTier), preferredOp);
    if (sess.mode === "daily") return generateSingleCandidate(getLevelConfig(Math.min(5, 1 + Math.floor(sess.currentIndex / 3))), preferredOp);
    if (sess.mode === "speed") return generateSingleCandidate(getLevelConfig(Math.min(5, 2 + Math.floor(sess.correctCount / 6))), preferredOp);

    const isBossWave = sess.levelConfig.boss && !sess.unlimited && sess.currentIndex >= sess.totalQuestions - 5;
    if (isBossWave) {
      const mix = randInt(1, 3);
      if (mix === 1) {
        const base = generateSingleCandidate(sess.levelConfig, preferredOp);
        const slot = randInt(0, 1) === 0 ? "left" : "right";
        return { ...base, bossWave: true, missingSlot: slot, answer: slot === "left" ? base.left : base.right };
      }
      if (mix === 2 && sess.levelConfig.level >= 6) return { ...generateAdvancedQuestion(), bossWave: true };
    }
    return { ...generateSingleCandidate(sess.levelConfig, preferredOp), bossWave: isBossWave };
  }

  function generateQuestionForSession(sess) {
    const ops = appState.settings.operations.length ? appState.settings.operations : ["+", "-", "*", "/"];
    const weakOp = appState.settings.adaptiveEnabled ? getWeakestOperation(ops) : null;
    const lvlKey = `${sess.mode}:${sess.levelConfig ? sess.levelConfig.level : 0}:${sess.tableChoice || ""}`;
    if (!recentKeysByLevel.has(lvlKey)) recentKeysByLevel.set(lvlKey, new Set());
    const recentSet = recentKeysByLevel.get(lvlKey);

    let chosen = null;
    for (let attempt = 0; attempt < 110; attempt++) {
      let preferredOp = pickOne(ops);
      if (weakOp && attempt < 35 && activeRng() < 0.45 && weakOp !== sess.lastOp) {
        preferredOp = weakOp;
      } else if (sess.mode !== "tables" && ops.length > 1 && attempt < 45 && preferredOp === sess.lastOp) {
        preferredOp = pickOne(ops.filter((o) => o !== sess.lastOp));
      }

      const candidate = generateModeCandidate(sess, preferredOp);
      const key = makeQuestionKey(candidate);
      if (sess.askedKeys.has(key)) continue;
      if (sess.mode !== "daily" && attempt < 75 && recentSet.has(key)) continue;

      chosen = candidate;
      sess.askedKeys.add(key);
      if (sess.mode !== "daily") {
        recentSet.add(key);
        if (recentSet.size > 220) recentSet.delete(recentSet.values().next().value);
      }
      break;
    }

    if (!chosen) {
      for (let attempt = 0; attempt < 60; attempt++) {
        const candidate = generateModeCandidate(sess);
        const key = makeQuestionKey(candidate);
        if (!sess.askedKeys.has(key)) { chosen = candidate; sess.askedKeys.add(key); break; }
      }
      if (!chosen) {
        sess.askedKeys.clear();
        chosen = generateModeCandidate(sess);
        sess.askedKeys.add(makeQuestionKey(chosen));
      }
    }

    return {
      ...chosen,
      options: chosen.kind === "compare" ? ["<", "=", ">"] : buildMcqOptions(chosen.answer),
      hintText: chosen.hint || buildHint(chosen),
    };
  }

  function buildMcqOptions(answer) {
    const set = new Set([answer]);
    const offsets = [-20, -10, -5, -3, -2, -1, 1, 2, 3, 5, 10, 20];
    let guard = 0;
    while (set.size < 4 && guard < 80) {
      guard++;
      const scale = answer > 500 ? randInt(1, 5) : answer > 100 ? randInt(1, 3) : 1;
      const candidate = answer + pickOne(offsets) * scale;
      if (candidate >= 0 && candidate !== answer) set.add(candidate);
    }
    while (set.size < 4) set.add(answer + set.size + 1);
    const arr = Array.from(set);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildHint(q) {
    const strAns = String(q.answer);
    if (q.missingSlot && q.missingSlot !== "result") return `Hint: Reverse check! Answer starts with "${strAns[0]}".`;
    if (q.op === "+") return `Hint: Add tens first! Ends with "${strAns[strAns.length - 1]}".`;
    if (q.op === "-") return `Hint: Count up from ${q.right} to ${q.left}. Starts with "${strAns[0]}".`;
    if (q.op === "*") return `Hint: ${q.left} × ${q.right} ends with "${strAns[strAns.length - 1]}".`;
    return `Hint: What number × ${q.right} = ${q.left}?`;
  }

  /* -------------------- Badges -------------------- */
  function unlockBadge(id) {
    const p = prog();
    if (p.badges.includes(id)) return null;
    p.badges.push(id);
    p.coins += 15;
    saveState();
    return BADGES.find((b) => b.id === id) || null;
  }

  /* -------------------- Home Screen Rendering -------------------- */
  function renderHome() {
    applyTheme();
    applyLanguage();

    const profile = getActiveProfile();
    const { unlockedLevel, completedAll, bestScore, speedBestScore, coins, dailyStreak, dailyCompletedDate, starsByLevel } = profile.progress;
    const totalStars = Object.values(starsByLevel).reduce((sum, s) => sum + s, 0);
    const todayDone = dailyCompletedDate === getTodayKey();

    el.activeProfilePill.textContent = `${profile.avatar} ${profile.name}`;
    el.totalCoins.textContent = coins;
    el.dailyStreakTop.textContent = dailyStreak;
    el.totalStars.textContent = totalStars;
    el.bestScore.textContent = bestScore;
    el.nextLevelNum.textContent = unlockedLevel;
    el.heroModeLabel.textContent = appState.settings.inputMode === "keypad" ? "Calculator" : "4 Options";
    el.heroFlowLabel.textContent = appState.settings.levelFinishEnabled ? "Qualify Mode" : "Unlimited Mode";
    el.unlockSummary.textContent = completedAll ? `All ${MAX_LEVEL} Levels Mastered! 🏆` : `Level ${unlockedLevel} / ${MAX_LEVEL}`;
    el.btnSound.textContent = appState.settings.soundEnabled ? "🔊" : "🔇";

    el.dailyStatusPill.textContent = todayDone ? "✅ Done" : "Today";
    el.dailyStatusPill.classList.toggle("done", todayDone);
    el.dailySubText.textContent = `15 Qs • 🔥 ${dailyStreak}d`;
    el.speedBestPill.textContent = `Best: ${speedBestScore}`;

    el.levelsGrid.innerHTML = "";
    LEVEL_DEFS.forEach((cfg) => {
      const unlocked = cfg.level <= unlockedLevel;
      const stars = starsByLevel[String(cfg.level)] || 0;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "level-card" + (cfg.level === unlockedLevel && !completedAll ? " current" : "");
      card.disabled = !unlocked;
      const starStr = unlocked ? "⭐".repeat(stars) + "☆".repeat(3 - stars) : "🔒 Locked";
      const targetText = appState.settings.levelFinishEnabled ? `${cfg.questions} Qs` : "∞ Unlimited";

      card.innerHTML = `
        <div class="level-card-top">
          <span>Level ${cfg.level}</span>
          <span class="level-badge">${cfg.label}</span>
        </div>
        <div class="level-range-label">${cfg.rangeText}</div>
        <div class="level-ops-label">${targetText} • + − × ÷</div>
        <div class="level-stars">${starStr}</div>
      `;
      if (unlocked) {
        card.addEventListener("click", () => {
          playTone("click");
          startGame({ mode: "classic", levelNumber: cfg.level });
        });
      }
      el.levelsGrid.appendChild(card);
    });
  }

  /* -------------------- Gameplay Flow -------------------- */
  function clearMemoryTimeout() {
    if (memoryTimeout) { clearTimeout(memoryTimeout); memoryTimeout = null; }
  }

  function startGame({ mode, levelNumber = 1, tableChoice = "mix", carrySession = false, battleOpts = null }) {
    stopTimer();
    clearMemoryTimeout();
    activeRng = mode === "daily" ? createSeededRng(`braincalc-${getTodayKey()}`) : Math.random;

    const cfg = getLevelConfig(levelNumber);
    const isSpeed = mode === "speed";
    const isBattle = mode === "battle";
    const isUnlimited = mode === "classic" && !appState.settings.levelFinishEnabled;

    if (carrySession && session) {
      session.currentIndex = 0;
      session.attempts = 0;
      session.wrongCount = 0;
      session.wrongOnCurrent = false;
      session.hearts = session.maxHearts;
      session.mistakes = [];
      session.correctCount = 0;
      session.locked = false;
      session.typedInput = "";
      session.unlimited = isUnlimited;
      session.coinsEarned = 0;
    } else {
      let totalQ = cfg.questions, hearts = cfg.hearts, labelName = `Level ${cfg.level}`, rangeTag = cfg.rangeText;
      if (mode === "pro") { totalQ = 30; hearts = 0; labelName = t("proBtn"); rangeTag = "Hardest 🔥"; }
      else if (mode === "daily") { totalQ = 15; hearts = 3; labelName = t("modeDailyTitle"); rangeTag = getTodayKey(); }
      else if (mode === "speed") { totalQ = 999; hearts = 0; labelName = t("modeSpeedTitle"); rangeTag = "60s"; }
      else if (mode === "tables") { totalQ = 20; hearts = 3; labelName = t("modeTablesTitle"); rangeTag = tableChoice === "mix" ? "2–20 Mix" : `Table ${tableChoice}`; }
      else if (mode === "missing") { totalQ = 20; hearts = 3; labelName = t("modeMissingTitle"); rangeTag = "7×?=56"; }
      else if (mode === "pattern") { totalQ = 15; hearts = 3; labelName = t("modePatternTitle"); rangeTag = "Brain"; }
      else if (mode === "compare") { totalQ = 20; hearts = 3; labelName = t("modeCompareTitle"); rangeTag = "< = >"; }
      else if (mode === "word") { totalQ = 15; hearts = 3; labelName = t("modeWordTitle"); rangeTag = "Cafe"; }
      else if (mode === "advanced") { totalQ = 15; hearts = 3; labelName = t("modeAdvTitle"); rangeTag = "BODMAS"; }
      else if (isBattle) { totalQ = 10; hearts = 0; labelName = t("battleBtn"); rangeTag = getLevelConfig(battleOpts.tier).rangeText; }

      session = {
        mode,
        tableChoice,
        battleTier: battleOpts ? battleOpts.tier : 2,
        battlePlayers: battleOpts
          ? [
              { name: battleOpts.p1 || "Player 1", score: 0, correct: 0 },
              { name: battleOpts.p2 || "Player 2", score: 0, correct: 0 },
            ]
          : null,
        levelConfig: cfg,
        labelName,
        rangeTag,
        totalQuestions: totalQ,
        unlimited: isUnlimited,
        currentIndex: 0,
        attempts: 0,
        wrongCount: 0,
        wrongOnCurrent: false,
        hearts,
        maxHearts: hearts,
        score: 0,
        coinsEarned: 0,
        streak: 0,
        bestStreak: 0,
        correctCount: 0,
        mistakes: [],
        askedKeys: new Set(),
        lastOp: null,
        typedInput: "",
        currentQuestion: null,
        locked: false,
        fiftyUsedOnCurrent: false,
        frozenCurrentQuestion: false,
        timeLeft: isSpeed ? 60 : appState.settings.timerSeconds,
        speedEndsAt: isSpeed ? performance.now() + 60000 : 0,
      };
    }

    el.modalResult.classList.add("hidden");
    el.modalTables.classList.add("hidden");
    el.modalShop.classList.add("hidden");
    el.modalBattle.classList.add("hidden");
    el.modalParents.classList.add("hidden");
    el.screenHome.classList.remove("active");
    el.screenGame.classList.add("active");

    el.battleHud.classList.toggle("hidden", !isBattle);
    el.powerupsBar.classList.toggle("hidden", isBattle);
    if (isBattle) {
      el.p1NameLbl.textContent = session.battlePlayers[0].name;
      el.p2NameLbl.textContent = session.battlePlayers[1].name;
    }

    el.hudLevelName.textContent = session.labelName;
    el.hudLevelRange.textContent = session.rangeTag;
    setMascot(getActiveMascotEmoji(), t("mascotReady"));

    syncInputModeUI();
    syncBackgroundMusic();
    nextQuestion();
    if (isSpeed) startSpeedTimer();
  }

  function setMascot(emoji, text) {
    el.mascotBadge.firstChild.textContent = `${emoji} `;
    el.mascotMood.textContent = text;
  }

  function syncInputModeUI() {
    if (!session) return;
    const isCompare = session.currentQuestion && session.currentQuestion.kind === "compare";
    const isKeypad = !isCompare && appState.settings.inputMode === "keypad";
    const isOptions = !isCompare && appState.settings.inputMode === "options";

    el.keypadPanel.classList.toggle("hidden", !isKeypad);
    el.optionsPanel.classList.toggle("hidden", !isOptions);
    el.comparePanel.classList.toggle("hidden", !isCompare);
    el.lcdModePill.textContent = isCompare ? "COMPARE" : isKeypad ? "KEYPAD" : "OPTIONS";

    if (!session.locked) {
      if (session.mode === "battle") {
        const turnIdx = session.currentIndex % 2;
        el.lcdFeedback.textContent = `${turnIdx === 0 ? "🔵" : "🟠"} ${session.battlePlayers[turnIdx].name}'s Turn!`;
      } else {
        el.lcdFeedback.textContent = isCompare ? t("promptCompare") : isKeypad ? t("promptKeypad") : t("promptOptions");
      }
    }
  }

  function nextQuestion() {
    if (!session) return;
    clearMemoryTimeout();
    if (session.mode === "classic") session.unlimited = !appState.settings.levelFinishEnabled;

    if (
      session.mode !== "speed" &&
      !session.unlimited &&
      session.currentIndex >= session.totalQuestions
    ) {
      finishLevel();
      return;
    }

    session.locked = false;
    session.typedInput = "";
    session.fiftyUsedOnCurrent = false;
    session.frozenCurrentQuestion = false;
    session.wrongOnCurrent = false;
    session.currentQuestion = generateQuestionForSession(session);
    session.lastOp = session.currentQuestion.op || null;
    if (session.mode !== "speed") session.timeLeft = appState.settings.timerSeconds;
    questionShownAt = performance.now();

    const q = session.currentQuestion;
    el.lcdScreen.classList.remove("flash-correct", "flash-wrong");
    el.lcdScreen.classList.toggle("boss-wave", Boolean(q.bossWave));
    if (q.bossWave) setMascot("🐉", "BOSS WAVE!");

    if (q.kind === "memory") {
      stopTimer();
      session.locked = true;
      renderMemoryPreview(q);
      updateHud();
      updatePowerUpButtons();
      syncInputModeUI();
      el.lcdFeedback.textContent = "👀 Remember these numbers...";
      memoryTimeout = setTimeout(() => {
        if (!session) return;
        session.locked = false;
        questionShownAt = performance.now();
        renderQuestionBody();
        updatePowerUpButtons();
        syncInputModeUI();
        startQuestionTimer();
      }, 2200);
      return;
    }

    renderQuestionBody();
    renderOptions(q.options);
    updateHud();
    updatePowerUpButtons();
    syncInputModeUI();
    if (session.mode !== "speed") startQuestionTimer();
  }

  function renderMemoryPreview(q) {
    el.equationRow.classList.add("hidden");
    el.promptDisplay.classList.remove("hidden");
    el.promptText.textContent = q.flashText;
    el.promptAnswerBox.classList.add("hidden");
  }

  function renderQuestionBody() {
    if (!session || !session.currentQuestion) return;
    const q = session.currentQuestion;
    if (q.kind === "prompt" || q.kind === "memory") {
      el.equationRow.classList.add("hidden");
      el.promptDisplay.classList.remove("hidden");
      el.promptAnswerBox.classList.remove("hidden");
      el.promptText.textContent = q.prompt;
      el.promptAnswerBox.textContent = session.typedInput === "" ? "?" : session.typedInput;
      el.promptAnswerBox.classList.toggle("filled", session.typedInput !== "");
      return;
    }

    el.promptDisplay.classList.add("hidden");
    el.equationRow.classList.remove("hidden");
    [el.eqLeft, el.eqRight, el.eqResult].forEach((s) => s.classList.remove("eq-answer", "placeholder"));

    if (q.kind === "compare") {
      el.eqLeft.textContent = q.left;
      el.eqOp.textContent = "";
      el.eqRight.textContent = session.typedInput === "" ? "?" : session.typedInput;
      el.eqRight.classList.add("eq-answer");
      if (session.typedInput === "") el.eqRight.classList.add("placeholder");
      el.eqEquals.textContent = "";
      el.eqResult.textContent = q.right;
      return;
    }

    el.eqEquals.textContent = "=";
    el.eqOp.textContent = OP_SYMBOLS[q.op];
    el.eqLeft.textContent = q.left;
    el.eqRight.textContent = q.right;
    el.eqResult.textContent = q.result;

    const targetSlot = q.missingSlot === "left" ? el.eqLeft : q.missingSlot === "right" ? el.eqRight : el.eqResult;
    targetSlot.classList.add("eq-answer");
    if (session.typedInput === "") {
      targetSlot.textContent = "?";
      targetSlot.classList.add("placeholder");
    } else {
      targetSlot.textContent = session.typedInput;
    }
  }

  function renderOptions(options) {
    el.optionsPanel.innerHTML = "";
    if (!options || options.length < 4) return;
    options.forEach((val, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.value = String(val);
      btn.innerHTML = `<span class="option-key-hint">${idx + 1}</span>${val}`;
      btn.addEventListener("click", () => handleOptionSelect(val, btn));
      el.optionsPanel.appendChild(btn);
    });
  }

  function updateHud() {
    if (!session) return;
    const shownIndex = session.currentIndex + 1;

    if (session.mode === "battle") {
      const turnIdx = session.currentIndex % 2;
      el.p1Pill.classList.toggle("active", turnIdx === 0);
      el.p2Pill.classList.toggle("active", turnIdx === 1);
      el.p1ScoreLbl.textContent = session.battlePlayers[0].score;
      el.p2ScoreLbl.textContent = session.battlePlayers[1].score;
      const clamped = Math.min(shownIndex, session.totalQuestions);
      el.progressBar.style.width = `${(clamped / session.totalQuestions) * 100}%`;
      el.hudProgressText.textContent = `${clamped} / ${session.totalQuestions}`;
      el.hudHearts.textContent = "⚔️ Duel";
    } else if (session.mode === "speed") {
      el.progressBar.style.width = "100%";
      el.hudProgressText.textContent = `Q #${shownIndex}`;
      el.hudHearts.textContent = "⚡ 60s";
    } else if (session.unlimited) {
      el.progressBar.style.width = "100%";
      el.hudProgressText.textContent = `Q #${shownIndex} • ∞`;
      el.hudHearts.textContent = "∞ Endless";
    } else {
      const clamped = Math.min(shownIndex, session.totalQuestions);
      el.progressBar.style.width = `${(clamped / session.totalQuestions) * 100}%`;
      el.hudProgressText.textContent = `${clamped} / ${session.totalQuestions}`;
      el.hudHearts.textContent = session.wrongCount === 0 ? "✨ 0 Err" : `⚠️ ${session.wrongCount} Err`;
    }

    el.hudCoins.textContent = prog().coins;
    el.hudScore.textContent = session.score;

    const mult = getStreakMultiplier(session.streak, session.mode);
    if (session.streak >= 2 && session.mode !== "battle") {
      el.hudStreak.classList.remove("hidden");
      el.hudStreak.textContent = `🔥 ${session.streak} (${mult}x)`;
    } else {
      el.hudStreak.classList.add("hidden");
    }
  }

  function getStreakMultiplier(streak, mode) {
    if (mode === "speed" && streak >= 10) return 4;
    if (streak >= 6) return 3;
    if (streak >= 3) return 2;
    return 1;
  }

  function updatePowerUpButtons() {
    if (!session || session.mode === "battle") return;
    const coins = prog().coins;
    const isCompare = session.currentQuestion && session.currentQuestion.kind === "compare";
    el.btnPuFreeze.disabled = !(
      !session.locked &&
      coins >= 20 &&
      (session.mode === "speed" || (appState.settings.timerSeconds > 0 && !session.frozenCurrentQuestion))
    );
    el.btnPuFifty.disabled = !(!session.locked && !isCompare && coins >= 15 && !session.fiftyUsedOnCurrent);
    el.btnPuSkip.disabled = !(!session.locked && coins >= 25 && session.mode !== "speed");
  }

  /* -------------------- Power-Up Actions -------------------- */
  function useFreeze() {
    if (!session || el.btnPuFreeze.disabled) return;
    prog().coins -= 20;
    saveState();
    playTone("powerup");
    if (session.mode === "speed") {
      session.speedEndsAt += 10000;
      setMascot("❄️", "+10s!");
      el.lcdFeedback.textContent = "❄️ +10 seconds added!";
    } else {
      stopTimer();
      session.frozenCurrentQuestion = true;
      el.lcdTimerText.textContent = "❄️";
      setMascot("❄️", "Frozen!");
      el.lcdFeedback.textContent = "❄️ Timer frozen for this question!";
    }
    updateHud();
    updatePowerUpButtons();
  }

  function useFiftyFifty() {
    if (!session || el.btnPuFifty.disabled) return;
    prog().coins -= 15;
    session.fiftyUsedOnCurrent = true;
    saveState();
    playTone("powerup");
    if (appState.settings.inputMode === "options") {
      const wrongBtns = Array.from(el.optionsPanel.children).filter(
        (b) => Number(b.dataset.value) !== session.currentQuestion.answer && !b.classList.contains("eliminated")
      );
      for (let i = 0; i < Math.min(2, wrongBtns.length); i++) wrongBtns[i].classList.add("eliminated");
      el.lcdFeedback.textContent = "✂️ 2 wrong choices removed!";
    } else {
      const ansStr = String(session.currentQuestion.answer);
      session.typedInput = ansStr[0];
      renderQuestionBody();
      el.lcdFeedback.textContent = `✂️ First digit "${ansStr[0]}" revealed!`;
    }
    setMascot("✂️", "Smart!");
    updateHud();
    updatePowerUpButtons();
  }

  function useSkip() {
    if (!session || el.btnPuSkip.disabled) return;
    prog().coins -= 25;
    session.locked = true;
    stopTimer();
    saveState();
    playTone("powerup");
    const q = session.currentQuestion;
    setMascot("⏭️", "Skipped");
    el.lcdFeedback.textContent = `⏭️ Skipped! Ans: ${q.answer}`;
    session.currentIndex++;
    updateHud();
    updatePowerUpButtons();
    setTimeout(() => {
      if (session) {
        Array.from(el.comparePanel.children).forEach((b) => b.classList.remove("correct", "wrong", "eliminated"));
        nextQuestion();
      }
    }, 750);
  }

  /* -------------------- Timers -------------------- */
  function startQuestionTimer() {
    stopTimer();
    const limit = appState.settings.timerSeconds;
    if (!limit || limit <= 0) {
      el.timerStrip.classList.add("hidden");
      el.lcdTimerText.textContent = "∞";
      return;
    }
    el.timerStrip.classList.remove("hidden");
    const startedAt = performance.now();
    const totalMs = limit * 1000;
    const tick = () => {
      if (!session || session.locked || session.frozenCurrentQuestion) return;
      const remainMs = Math.max(0, totalMs - (performance.now() - startedAt));
      const remainSec = Math.ceil(remainMs / 1000);
      session.timeLeft = remainSec;
      el.lcdTimerText.textContent = `${remainSec}s`;
      el.timerFill.style.width = `${(remainMs / totalMs) * 100}%`;
      if (remainMs <= 0) {
        stopTimer();
        handleAnswerResult(false, null, `⏰ ${t("timesUp")}`);
      }
    };
    tick();
    timerInterval = setInterval(tick, 100);
  }

  function startSpeedTimer() {
    stopTimer();
    el.timerStrip.classList.remove("hidden");
    const tick = () => {
      if (!session || session.mode !== "speed") return;
      const remainMs = Math.max(0, session.speedEndsAt - performance.now());
      const remainSec = Math.ceil(remainMs / 1000);
      session.timeLeft = remainSec;
      el.lcdTimerText.textContent = `${remainSec}s`;
      el.timerFill.style.width = `${Math.min(100, (remainMs / 60000) * 100)}%`;
      if (remainMs <= 0) {
        stopTimer();
        finishLevel();
      }
    };
    tick();
    timerInterval = setInterval(tick, 100);
  }

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }

  /* -------------------- Input Handling -------------------- */
  function handleDigitInput(digit) {
    if (!session || session.locked || appState.settings.inputMode !== "keypad") return;
    if (session.currentQuestion && session.currentQuestion.kind === "compare") return;
    if (session.typedInput.length >= 7) return;
    playTone("click");
    session.typedInput = session.typedInput === "0" ? digit : session.typedInput + digit;
    renderQuestionBody();
    if (appState.settings.autoSubmit && session.typedInput === String(session.currentQuestion.answer)) {
      submitKeypadAnswer();
    }
  }

  function handleBackspace() {
    if (!session || session.locked || appState.settings.inputMode !== "keypad") return;
    if (!session.typedInput.length) return;
    playTone("click");
    session.typedInput = session.typedInput.slice(0, -1);
    renderQuestionBody();
  }

  function handleClear() {
    if (!session || session.locked || appState.settings.inputMode !== "keypad") return;
    playTone("click");
    session.typedInput = "";
    renderQuestionBody();
  }

  function handleHint() {
    if (!session || session.locked) return;
    playTone("click");
    el.lcdFeedback.textContent = session.currentQuestion.hintText;
  }

  function submitKeypadAnswer() {
    if (!session || session.locked || appState.settings.inputMode !== "keypad") return;
    if (session.typedInput === "") { el.lcdFeedback.textContent = t("typeFirst"); return; }
    const given = Number(session.typedInput);
    handleAnswerResult(given === session.currentQuestion.answer, given);
  }

  function handleOptionSelect(value, btnEl) {
    if (!session || session.locked || appState.settings.inputMode !== "options") return;
    const isCorrect = value === session.currentQuestion.answer;
    session.typedInput = String(value);
    renderQuestionBody();
    if (btnEl) btnEl.classList.add(isCorrect ? "correct" : "wrong");
    if (!isCorrect && (appState.settings.mistakeRule === "extra" || session.mode === "speed" || session.mode === "battle")) {
      const rightBtn = Array.from(el.optionsPanel.children).find(
        (b) => Number(b.dataset.value) === session.currentQuestion.answer
      );
      if (rightBtn) rightBtn.classList.add("correct");
    }
    handleAnswerResult(isCorrect, value, null, btnEl);
  }

  function handleCompareSelect(symbol, btnEl) {
    if (!session || session.locked || !session.currentQuestion || session.currentQuestion.kind !== "compare") return;
    const isCorrect = symbol === session.currentQuestion.answer;
    session.typedInput = symbol;
    renderQuestionBody();
    Array.from(el.comparePanel.children).forEach((b) => b.classList.remove("correct", "wrong"));
    if (btnEl) btnEl.classList.add(isCorrect ? "correct" : "wrong");
    if (!isCorrect && (appState.settings.mistakeRule === "extra" || session.mode === "speed" || session.mode === "battle")) {
      const rightBtn = Array.from(el.comparePanel.children).find((b) => b.dataset.cmp === session.currentQuestion.answer);
      if (rightBtn) rightBtn.classList.add("correct");
    }
    handleAnswerResult(isCorrect, symbol, null, btnEl);
  }

  function handleAnswerResult(isCorrect, givenValue, customReason, clickedBtn) {
    if (!session || session.locked) return;
    session.locked = true;
    session.attempts++;
    if (session.mode !== "speed") stopTimer();

    const q = session.currentQuestion;
    const elapsedMs = performance.now() - questionShownAt;
    if (session.mode !== "battle") {
      recordOpStat(q.op, isCorrect, elapsedMs);
    }

    if (isCorrect) {
      playTone("correct");
      session.correctCount++;
      session.streak++;
      session.bestStreak = Math.max(session.bestStreak, session.streak);
      if (session.mode !== "battle" && session.streak >= 10) unlockBadge("streak_10");

      const mult = session.mode === "battle" ? 1 : getStreakMultiplier(session.streak, session.mode);
      const speedBonus = session.mode === "speed" ? 5 : appState.settings.timerSeconds > 0 ? session.timeLeft * 2 : 5;
      const earned = (10 + speedBonus) * mult;

      if (session.mode === "battle") {
        const turnIdx = session.currentIndex % 2;
        session.battlePlayers[turnIdx].score += earned;
        session.battlePlayers[turnIdx].correct++;
        el.lcdFeedback.textContent = `${session.battlePlayers[turnIdx].name}: +${earned} pts!`;
      } else {
        const baseCoins = mult >= 2 ? 3 : 2;
        const coinGain = q.bossWave ? baseCoins * 2 : baseCoins;
        session.score += earned;
        session.coinsEarned += coinGain;
        prog().coins += coinGain;
        el.lcdFeedback.textContent = `${t("mascotGreat")} +${earned} pts • +${coinGain} 🪙`;
      }

      setMascot(session.streak >= 3 ? "🤩" : getActiveMascotEmoji(), session.streak >= 3 ? t("mascotStreak") : t("mascotGreat"));
      el.lcdScreen.classList.add("flash-correct");
      speakPraise(session.streak);

      const p = prog();
      if (session.mode === "speed" && session.score > p.speedBestScore) p.speedBestScore = session.score;
      else if (session.mode !== "battle" && session.score > p.bestScore) p.bestScore = session.score;
      saveState();

      session.currentIndex++;
      updateHud();
      updatePowerUpButtons();

      const delay = session.mode === "speed" ? 320 : 680;
      setTimeout(() => {
        if (session) {
          Array.from(el.comparePanel.children).forEach((b) => b.classList.remove("correct", "wrong", "eliminated"));
          nextQuestion();
        }
      }, delay);
      return;
    }

    // Wrong Answer Handling
    playTone("wrong");
    session.wrongCount++;
    session.streak = 0;

    if (!session.wrongOnCurrent) {
      const exprText =
        q.kind === "compare"
          ? `${q.left} ? ${q.right}`
          : q.kind === "prompt" || q.kind === "memory"
          ? q.prompt
          : `${q.left} ${OP_SYMBOLS[q.op]} ${q.right} = ${q.result}`;
      session.mistakes.push({ expr: exprText, answer: q.answer, given: givenValue });
    }

    setMascot("🐥", t("mascotOops"));
    el.lcdScreen.classList.add("flash-wrong");
    updateHud();
    updatePowerUpButtons();

    // Speed & 2-Player Battle advance normally
    if (session.mode === "speed" || session.mode === "battle") {
      el.lcdFeedback.textContent = `${customReason || t("mascotOops")} Ans: ${q.answer}`;
      session.currentIndex++;
      setTimeout(() => {
        if (session) {
          Array.from(el.comparePanel.children).forEach((b) => b.classList.remove("correct", "wrong", "eliminated"));
          nextQuestion();
        }
      }, session.mode === "speed" ? 600 : 1050);
      return;
    }

    // Solo Modes: Retry Same Q vs +1 Extra Q
    if (appState.settings.mistakeRule === "retry") {
      session.wrongOnCurrent = true;
      el.lcdFeedback.textContent = `${customReason || "Try again!"} 💡 ${q.hintText}`;
      setTimeout(() => {
        if (!session) return;
        session.locked = false;
        session.typedInput = "";
        el.lcdScreen.classList.remove("flash-wrong");
        if (clickedBtn) {
          clickedBtn.classList.remove("wrong");
          clickedBtn.classList.add("eliminated");
        }
        renderQuestionBody();
        updatePowerUpButtons();
        questionShownAt = performance.now();
        if (!session.frozenCurrentQuestion) startQuestionTimer();
      }, 780);
    } else {
      // +1 Extra Q: show answer & load a fresh question WITHOUT advancing currentIndex
      el.lcdFeedback.textContent = `${customReason || t("mascotOops")} Ans: ${q.answer} • (+1 Q)`;
      setTimeout(() => {
        if (session) {
          Array.from(el.comparePanel.children).forEach((b) => b.classList.remove("correct", "wrong", "eliminated"));
          nextQuestion();
        }
      }, 1150);
    }
  }

  /* -------------------- Finish, Summary & Share Card -------------------- */
  function finishLevel() {
    stopTimer();
    clearMemoryTimeout();
    if (!session) return;

    const p = prog();
    const mode = session.mode;
    const lvl = session.levelConfig.level;
    const isFinalLevel = mode === "classic" && lvl >= MAX_LEVEL;
    const passed = mode === "speed" ? session.correctCount > 0 : true;
    const attempted = Math.max(1, session.attempts || session.currentIndex);
    const accuracy = Math.min(100, Math.round((session.correctCount / attempted) * 100));

    let bonusCoins = 0;
    let stars = 0;

    if (passed && mode !== "battle") {
      unlockBadge("first_win");
      if (["pattern", "compare", "word"].includes(mode)) unlockBadge("explorer");
    }

    const starCount = accuracy >= 95 ? 3 : accuracy >= 75 ? 2 : 1;

    if (mode === "classic" && passed) {
      stars = starCount;
      if (accuracy === 100) unlockBadge("perfect_lvl");
      if (isFinalLevel) unlockBadge("legend");
      bonusCoins = 15 + stars * 5;
      p.starsByLevel[String(lvl)] = Math.max(p.starsByLevel[String(lvl)] || 0, stars);
      if (isFinalLevel) p.completedAll = true;
      else if (lvl >= p.unlockedLevel) p.unlockedLevel = lvl + 1;
    } else if (mode === "pro" && passed) {
      stars = starCount;
      bonusCoins = 35;
      if (accuracy === 100) unlockBadge("perfect_lvl");
    } else if (mode === "daily" && passed) {
      stars = starCount;
      const today = getTodayKey();
      if (p.dailyCompletedDate !== today) {
        p.dailyStreak = p.dailyCompletedDate === getYesterdayKey() ? p.dailyStreak + 1 : 1;
        p.dailyCompletedDate = today;
        bonusCoins = 30;
      } else {
        bonusCoins = 10;
      }
      if (p.dailyStreak >= 3) unlockBadge("daily_3");
    } else if (["tables", "missing", "pattern", "compare", "word", "advanced"].includes(mode) && passed) {
      stars = starCount;
      bonusCoins = 20;
    } else if (mode === "speed") {
      bonusCoins = Math.min(35, Math.floor(session.correctCount * 1.5));
      if (session.score >= 250) unlockBadge("speed_demon");
      if (session.score > p.speedBestScore) p.speedBestScore = session.score;
    }

    if (bonusCoins > 0) {
      session.coinsEarned += bonusCoins;
      p.coins += bonusCoins;
    }
    if (session.score > p.bestScore && mode !== "speed" && mode !== "battle") p.bestScore = session.score;
    saveState();
    syncBackgroundMusic();

    if (passed) { playTone("win"); launchConfetti(); }

    if (mode === "battle") {
      const [p1, p2] = session.battlePlayers;
      el.resultStars.textContent = "⚔️🏆⚔️";
      el.resultTitle.textContent =
        p1.score > p2.score ? `${p1.name} Wins!` : p2.score > p1.score ? `${p2.name} Wins!` : "It's a Tie!";
      el.resultSubtitle.textContent = `${p1.name}: ${p1.score} pts (${p1.correct}/5)  •  ${p2.name}: ${p2.score} pts (${p2.correct}/5)`;
      el.resScore.textContent = Math.max(p1.score, p2.score);
      el.resAccuracy.textContent = `${accuracy}%`;
      el.resCoins.textContent = "Duel";
      session.summaryText = el.resultTitle.textContent;
      session.summaryStars = 3;
    } else if (mode === "speed") {
      el.resultStars.textContent = "⚡🏆⚡";
      el.resultTitle.textContent = "Time's Up! Speed Run";
      el.resultSubtitle.textContent = `Solved ${session.correctCount} questions in 60s! Best: ${p.speedBestScore}`;
    } else if (mode === "daily" && passed) {
      el.resultStars.textContent = "🔥⭐⭐⭐🔥";
      el.resultTitle.textContent = "Daily Challenge Clear!";
      el.resultSubtitle.textContent = `Daily Streak: ${p.dailyStreak} day(s)!`;
    } else if (isFinalLevel && passed) {
      el.resultStars.textContent = "🏆⭐⭐⭐🏆";
      el.resultTitle.textContent = "All Levels Mastered!";
      el.resultSubtitle.textContent = `You conquered all ${MAX_LEVEL} classic levels!`;
    } else if (passed) {
      el.resultStars.textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
      el.resultTitle.textContent = `${session.labelName} Complete!`;
      el.resultSubtitle.textContent =
        mode === "classic"
          ? `Solved ${session.totalQuestions} Qs! Continue this level or move to Level ${lvl + 1}?`
          : `Awesome! ${session.correctCount}/${attempted} correct.`;
    } else {
      el.resultStars.textContent = "💪";
      el.resultTitle.textContent = "Out of Hearts!";
      el.resultSubtitle.textContent = "Good try! Review mistakes and go again.";
    }

    if (mode !== "battle") {
      el.resScore.textContent = session.score;
      el.resAccuracy.textContent = `${accuracy}%`;
      el.resCoins.textContent = `+${session.coinsEarned}`;
      session.summaryText = el.resultTitle.textContent;
      session.summaryStars = stars;
    }
    session.summaryAccuracy = accuracy;

    if (session.mistakes.length) {
      el.mistakeReview.classList.remove("hidden");
      el.mistakeList.innerHTML = session.mistakes
        .slice(0, 8)
        .map((m) => `<li><strong>${m.expr}</strong> (${m.given !== null && m.given !== undefined ? `entered ${m.given}, ans ${m.answer}` : `ans ${m.answer}`})</li>`)
        .join("");
    } else {
      el.mistakeReview.classList.add("hidden");
    }

    el.btnResContinue.textContent = passed ? "↻ Continue" : "↻ Try Again";
    const showNext = mode === "classic" && passed && !isFinalLevel;
    el.btnResNext.classList.toggle("hidden", !showNext);
    if (showNext) el.btnResNext.textContent = `Next Level (${lvl + 1}) →`;
    el.modalResult.classList.remove("hidden");
  }

  function shareScoreCard() {
    if (!session) return;
    const profile = getActiveProfile();
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 640, 360);
    grad.addColorStop(0, "#0f172a");
    grad.addColorStop(1, "#312e81");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 640, 360);

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, 612, 332);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 28px Segoe UI, sans-serif";
    ctx.fillText("🧮 BrainCalc Score Card", 40, 66);

    ctx.fillStyle = "#fde047";
    ctx.font = "bold 34px Segoe UI, sans-serif";
    ctx.fillText(session.summaryText || "BrainCalc Challenge", 40, 122);

    ctx.fillStyle = "#bae6fd";
    ctx.font = "bold 22px Segoe UI, sans-serif";
    ctx.fillText(`${profile.avatar} ${profile.name} • ${session.labelName}`, 40, 162);

    const starLine = session.summaryStars ? "⭐".repeat(session.summaryStars) : "⚡";
    ctx.font = "34px Segoe UI, sans-serif";
    ctx.fillText(starLine, 40, 212);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px Segoe UI, sans-serif";
    ctx.fillText(`Score: ${el.resScore.textContent}   |   Accuracy: ${session.summaryAccuracy || 100}%`, 40, 266);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px Segoe UI, sans-serif";
    ctx.fillText(`Play & beat my score on BrainCalc! (${getTodayKey()})`, 40, 316);

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], "BrainCalc-ScoreCard.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: "My BrainCalc Score!",
            text: `I scored ${el.resScore.textContent} in ${session.labelName} on BrainCalc! Can you beat me?`,
          });
          return;
        } catch {
          // Fall back to download if canceled/blocked
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "BrainCalc-ScoreCard.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  }

  /* -------------------- Parent Corner, Profiles & Certificate -------------------- */
  function openParentsModal() {
    el.pinErrorMsg.classList.add("hidden");
    el.inputPinVerify.value = "";
    const needsPin = Boolean(appState.parentPin) && !parentUnlocked;
    el.parentPinGate.classList.toggle("hidden", !needsPin);
    el.parentBody.classList.toggle("hidden", needsPin);
    if (!needsPin) renderParentBody();
    el.modalParents.classList.remove("hidden");
  }

  function renderParentBody() {
    // Profiles
    el.profilesList.innerHTML = "";
    appState.profiles.forEach((pr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `profile-chip${pr.id === appState.activeProfileId ? " active" : ""}`;
      btn.textContent = `${pr.avatar} ${pr.name}`;
      btn.addEventListener("click", () => {
        appState.activeProfileId = pr.id;
        saveState();
        playTone("click");
        renderParentBody();
        renderHome();
      });
      el.profilesList.appendChild(btn);
    });

    // Op Stats
    const stats = prog().opStats;
    const ops = [
      { key: "+", label: "+ Add" },
      { key: "-", label: "− Sub" },
      { key: "*", label: "× Mul" },
      { key: "/", label: "÷ Div" },
    ];
    const weak = getWeakestOperation(["+", "-", "*", "/"]);
    el.weakOpTag.textContent = weak ? `Focus: ${OP_SYMBOLS[weak]}` : "Balanced";

    el.opReportGrid.innerHTML = "";
    ops.forEach((item) => {
      const st = stats[item.key] || { ok: 0, total: 0, ms: 0 };
      const acc = st.total ? Math.round((st.ok / st.total) * 100) : 0;
      const avgSec = st.total ? (st.ms / st.total / 1000).toFixed(1) : "—";
      const isWeak = weak === item.key;

      const row = document.createElement("div");
      row.className = "op-stat-row";
      row.innerHTML = `
        <span>${item.label}</span>
        <div class="op-bar-bg"><div class="op-bar-fill${isWeak ? " weak" : ""}" style="width:${st.total ? acc : 0}%"></div></div>
        <span>${st.total ? `${acc}% (${avgSec}s)` : "No data"}</span>
      `;
      el.opReportGrid.appendChild(row);
    });

    el.toggleAdaptive.checked = appState.settings.adaptiveEnabled;
    el.inputSetPin.value = appState.parentPin || "";
  }

  function printCertificate() {
    const profile = getActiveProfile();
    const p = profile.progress;
    const totalStars = Object.values(p.starsByLevel).reduce((s, n) => s + n, 0);
    el.certKidName.textContent = `${profile.avatar} ${profile.name}`;
    el.certLevel.textContent = `Level ${p.unlockedLevel}`;
    el.certStars.textContent = `${totalStars} ⭐`;
    el.certScore.textContent = String(p.bestScore);
    el.certDate.textContent = `Date: ${getTodayKey()}`;
    window.print();
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BrainCalc-Backup-${getTodayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* -------------------- Shop & Badges Modal -------------------- */
  function openShopModal() {
    renderShopModal();
    el.modalShop.classList.remove("hidden");
  }

  function renderShopModal() {
    const p = prog();
    el.shopCoinsVal.textContent = p.coins;
    el.shopBadgesCount.textContent = `${p.badges.length} / ${BADGES.length} Badges`;

    el.shopThemesGrid.innerHTML = "";
    SHOP_THEMES.forEach((th) => {
      const owned = p.unlockedThemes.includes(th.id);
      const equipped = p.activeTheme === th.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `shop-item${equipped ? " equipped" : ""}`;
      btn.innerHTML = `<span>${th.name}</span><span class="shop-price">${equipped ? "✅ Equipped" : owned ? "Use" : `🪙 ${th.price}`}</span>`;
      btn.addEventListener("click", () => {
        if (owned) { p.activeTheme = th.id; playTone("click"); }
        else if (p.coins >= th.price) {
          p.coins -= th.price; p.unlockedThemes.push(th.id); p.activeTheme = th.id; playTone("powerup");
        } else { playTone("wrong"); return; }
        saveState(); applyTheme(); renderHome(); renderShopModal();
      });
      el.shopThemesGrid.appendChild(btn);
    });

    el.shopMascotsGrid.innerHTML = "";
    SHOP_MASCOTS.forEach((mc) => {
      const owned = p.unlockedMascots.includes(mc.id);
      const equipped = p.activeMascot === mc.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `shop-item${equipped ? " equipped" : ""}`;
      btn.innerHTML = `<span>${mc.emoji} ${mc.name}</span><span class="shop-price">${equipped ? "✅ Active" : owned ? "Use" : `🪙 ${mc.price}`}</span>`;
      btn.addEventListener("click", () => {
        if (owned) { p.activeMascot = mc.id; playTone("click"); }
        else if (p.coins >= mc.price) {
          p.coins -= mc.price; p.unlockedMascots.push(mc.id); p.activeMascot = mc.id; playTone("powerup");
        } else { playTone("wrong"); return; }
        saveState(); renderHome(); renderShopModal();
      });
      el.shopMascotsGrid.appendChild(btn);
    });

    el.badgesGrid.innerHTML = "";
    BADGES.forEach((bd) => {
      const unlocked = p.badges.includes(bd.id);
      const div = document.createElement("div");
      div.className = `badge-card${unlocked ? " unlocked" : ""}`;
      div.innerHTML = `<div class="badge-title">${bd.icon} ${bd.title} ${unlocked ? "✅" : "🔒"}</div><div class="badge-desc">${bd.desc}</div>`;
      el.badgesGrid.appendChild(div);
    });
  }

  /* -------------------- Tables Picker Modal -------------------- */
  function openTablesModal() {
    el.tablesGrid.innerHTML = "";
    const mixBtn = document.createElement("button");
    mixBtn.type = "button";
    mixBtn.className = "table-pick-btn mix-btn";
    mixBtn.textContent = "🎲 All Mixed Tables (2 – 20)";
    mixBtn.addEventListener("click", () => { playTone("click"); startGame({ mode: "tables", tableChoice: "mix" }); });
    el.tablesGrid.appendChild(mixBtn);

    for (let n = 2; n <= 20; n++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "table-pick-btn";
      btn.textContent = `${n}×`;
      btn.addEventListener("click", () => { playTone("click"); startGame({ mode: "tables", tableChoice: n }); });
      el.tablesGrid.appendChild(btn);
    }
    el.modalTables.classList.remove("hidden");
  }

  /* -------------------- Settings Modal -------------------- */
  function openSettings() {
    stopTimer();
    syncSettingsModalUI();
    el.modalSettings.classList.remove("hidden");
  }

  function closeSettings() {
    el.modalSettings.classList.add("hidden");
    renderHome();
    if (session && el.screenGame.classList.contains("active")) {
      if (session.mode === "classic") session.unlimited = !appState.settings.levelFinishEnabled;
      updateHud(); updatePowerUpButtons(); syncInputModeUI(); syncBackgroundMusic();
      if (!session.locked) {
        if (session.mode === "speed") startSpeedTimer();
        else if (!session.frozenCurrentQuestion) startQuestionTimer();
      }
    }
  }

  function syncSettingsModalUI() {
    const s = appState.settings;
    el.settingLanguage.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.value === s.language));
    el.settingInputMode.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.value === s.inputMode));
    el.autoSubmitRow.classList.toggle("hidden", s.inputMode !== "keypad");
    el.toggleAutoSubmit.checked = s.autoSubmit;
    el.toggleLevelFinish.checked = s.levelFinishEnabled;
    el.settingMistakeRule.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.value === s.mistakeRule));
    el.toggleMusic.checked = s.musicEnabled;
    el.toggleVoice.checked = s.voiceEnabled;
    el.settingTimerMode.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.value) === s.timerSeconds));
    el.settingOperations.querySelectorAll(".op-chip").forEach((b) => b.classList.toggle("active", s.operations.includes(b.dataset.op)));
  }

  /* -------------------- Fullscreen & Confetti -------------------- */
  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  function launchConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#38bdf8", "#22c55e", "#facc15", "#f472b6", "#a855f7"];
    const pieces = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width, y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 6, h: 5 + Math.random() * 5,
      vy: 3 + Math.random() * 4, vx: (Math.random() - 0.5) * 4,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    let frames = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      frames++;
      if (frames < 115) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(step);
  }

  /* -------------------- Event Listeners -------------------- */
  function bindEvents() {
    el.btnFullscreen.addEventListener("click", toggleFullscreen);

    el.btnSound.addEventListener("click", () => {
      appState.settings.soundEnabled = !appState.settings.soundEnabled;
      saveState();
      el.btnSound.textContent = appState.settings.soundEnabled ? "🔊" : "🔇";
      syncBackgroundMusic();
      if (appState.settings.soundEnabled) playTone("click");
    });

    el.btnParents.addEventListener("click", openParentsModal);
    el.btnCloseParents.addEventListener("click", () => { parentUnlocked = false; el.modalParents.classList.add("hidden"); });

    el.btnVerifyPin.addEventListener("click", () => {
      if (el.inputPinVerify.value === appState.parentPin) {
        parentUnlocked = true;
        el.parentPinGate.classList.add("hidden");
        el.parentBody.classList.remove("hidden");
        renderParentBody();
      } else {
        el.pinErrorMsg.classList.remove("hidden");
        playTone("wrong");
      }
    });

    el.btnAddProfile.addEventListener("click", () => {
      const name = el.inputNewProfile.value.trim();
      if (!name) return;
      const id = `kid_${Date.now()}`;
      const avatar = PROFILE_AVATARS[appState.profiles.length % PROFILE_AVATARS.length];
      appState.profiles.push({ id, name, avatar, progress: makeFreshProgress() });
      appState.activeProfileId = id;
      el.inputNewProfile.value = "";
      saveState();
      playTone("powerup");
      renderParentBody();
      renderHome();
    });

    el.toggleAdaptive.addEventListener("change", (e) => {
      appState.settings.adaptiveEnabled = e.target.checked;
      saveState();
    });

    el.btnSavePin.addEventListener("click", () => {
      const pin = el.inputSetPin.value.trim();
      if (!/^\d{4}$/.test(pin)) { playTone("wrong"); return; }
      appState.parentPin = pin;
      parentUnlocked = true;
      saveState();
      playTone("powerup");
    });

    el.btnClearPin.addEventListener("click", () => {
      appState.parentPin = "";
      el.inputSetPin.value = "";
      saveState();
      playTone("click");
    });

    el.btnPrintCert.addEventListener("click", printCertificate);
    el.btnExportBackup.addEventListener("click", exportBackup);

    el.btnShop.addEventListener("click", openShopModal);
    el.btnCloseShop.addEventListener("click", () => el.modalShop.classList.add("hidden"));

    el.btnSettings.addEventListener("click", openSettings);
    el.btnOpenSettingsHero.addEventListener("click", openSettings);
    el.btnCloseSettings.addEventListener("click", closeSettings);
    el.btnSaveSettings.addEventListener("click", closeSettings);

    el.btnPlayNext.addEventListener("click", () => {
      playTone("click");
      startGame({ mode: "classic", levelNumber: prog().unlockedLevel });
    });

    el.btnModePro.addEventListener("click", () => { playTone("click"); startGame({ mode: "pro" }); });

    el.btnModeBattle.addEventListener("click", () => { playTone("click"); el.modalBattle.classList.remove("hidden"); });
    el.btnCloseBattle.addEventListener("click", () => el.modalBattle.classList.add("hidden"));
    el.battleTierSelect.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      battleTier = Number(btn.dataset.value);
      el.battleTierSelect.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
    el.btnStartBattle.addEventListener("click", () => {
      playTone("click");
      startGame({
        mode: "battle",
        battleOpts: {
          p1: el.inputP1Name.value.trim() || "Player 1",
          p2: el.inputP2Name.value.trim() || "Player 2",
          tier: battleTier,
        },
      });
    });

    el.btnModeDaily.addEventListener("click", () => { playTone("click"); startGame({ mode: "daily" }); });
    el.btnModeSpeed.addEventListener("click", () => { playTone("click"); startGame({ mode: "speed" }); });
    el.btnModeTables.addEventListener("click", () => { playTone("click"); openTablesModal(); });
    el.btnCloseTables.addEventListener("click", () => el.modalTables.classList.add("hidden"));
    el.btnModeMissing.addEventListener("click", () => { playTone("click"); startGame({ mode: "missing" }); });
    el.btnModePattern.addEventListener("click", () => { playTone("click"); startGame({ mode: "pattern" }); });
    el.btnModeCompare.addEventListener("click", () => { playTone("click"); startGame({ mode: "compare" }); });
    el.btnModeWord.addEventListener("click", () => { playTone("click"); startGame({ mode: "word" }); });
    el.btnModeAdvanced.addEventListener("click", () => { playTone("click"); startGame({ mode: "advanced" }); });

    el.btnBackHome.addEventListener("click", () => {
      stopTimer(); clearMemoryTimeout(); session = null; syncBackgroundMusic();
      el.screenGame.classList.remove("active");
      el.screenHome.classList.add("active");
      renderHome();
    });

    el.btnPuFreeze.addEventListener("click", useFreeze);
    el.btnPuFifty.addEventListener("click", useFiftyFifty);
    el.btnPuSkip.addEventListener("click", useSkip);

    el.comparePanel.querySelectorAll(".compare-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleCompareSelect(btn.dataset.cmp, btn));
    });

    el.keypadPanel.querySelectorAll(".calc-key").forEach((btn) => {
      btn.addEventListener("click", () => {
        const digit = btn.dataset.digit, action = btn.dataset.action;
        if (digit !== undefined) handleDigitInput(digit);
        else if (action === "backspace") handleBackspace();
        else if (action === "clear") handleClear();
        else if (action === "submit") submitKeypadAnswer();
        else if (action === "hint") handleHint();
      });
    });

    el.settingLanguage.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      appState.settings.language = btn.dataset.value;
      saveState(); applyLanguage(); syncSettingsModalUI(); playTone("click");
    });

    el.settingInputMode.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      appState.settings.inputMode = btn.dataset.value;
      saveState(); syncSettingsModalUI(); playTone("click");
    });

    el.toggleAutoSubmit.addEventListener("change", (e) => { appState.settings.autoSubmit = e.target.checked; saveState(); });
    el.toggleLevelFinish.addEventListener("change", (e) => { appState.settings.levelFinishEnabled = e.target.checked; saveState(); playTone("click"); });
    el.settingMistakeRule.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      appState.settings.mistakeRule = btn.dataset.value;
      saveState(); syncSettingsModalUI(); playTone("click");
    });
    el.toggleMusic.addEventListener("change", (e) => { appState.settings.musicEnabled = e.target.checked; saveState(); syncBackgroundMusic(); });
    el.toggleVoice.addEventListener("change", (e) => { appState.settings.voiceEnabled = e.target.checked; saveState(); });

    el.settingTimerMode.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      appState.settings.timerSeconds = Number(btn.dataset.value);
      saveState(); syncSettingsModalUI(); playTone("click");
    });

    el.settingOperations.addEventListener("click", (e) => {
      const chip = e.target.closest(".op-chip");
      if (!chip) return;
      const op = chip.dataset.op, current = appState.settings.operations;
      if (current.includes(op)) {
        if (current.length <= 1) return;
        appState.settings.operations = current.filter((x) => x !== op);
      } else {
        appState.settings.operations = [...current, op];
      }
      saveState(); syncSettingsModalUI(); playTone("click");
    });

    el.btnResetProgress.addEventListener("click", () => {
      if (appState.parentPin && !parentUnlocked) {
        const entered = window.prompt("Enter 4-digit Parent PIN to reset:");
        if (entered !== appState.parentPin) { playTone("wrong"); return; }
      }
      getActiveProfile().progress = makeFreshProgress();
      saveState();
      session = null;
      syncBackgroundMusic();
      el.screenGame.classList.remove("active");
      el.screenHome.classList.add("active");
      renderHome();
      closeSettings();
    });

    el.btnResHome.addEventListener("click", () => {
      el.modalResult.classList.add("hidden");
      session = null; syncBackgroundMusic();
      el.screenGame.classList.remove("active");
      el.screenHome.classList.add("active");
      renderHome();
    });

    el.btnResShare.addEventListener("click", shareScoreCard);

    el.btnResContinue.addEventListener("click", () => {
      if (!session) return;
      if (session.mode === "battle") {
        startGame({
          mode: "battle",
          battleOpts: {
            p1: session.battlePlayers[0].name,
            p2: session.battlePlayers[1].name,
            tier: session.battleTier,
          },
        });
        return;
      }
      const passed = session.mode === "speed" ? true : session.hearts > 0;
      startGame({
        mode: session.mode,
        levelNumber: session.levelConfig.level,
        tableChoice: session.tableChoice,
        carrySession: session.mode === "classic" && passed,
      });
    });

    el.btnResNext.addEventListener("click", () => {
      const next = session ? Math.min(MAX_LEVEL, session.levelConfig.level + 1) : prog().unlockedLevel;
      startGame({ mode: "classic", levelNumber: next });
    });

    document.addEventListener("keydown", (e) => {
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag === "INPUT") return;

      if (e.key === "f" || e.key === "F") {
        if (!el.modalSettings.classList.contains("hidden")) return;
        toggleFullscreen();
        return;
      }
      if (!el.modalSettings.classList.contains("hidden")) { if (e.key === "Escape") closeSettings(); return; }
      if (!el.modalShop.classList.contains("hidden")) { if (e.key === "Escape") el.modalShop.classList.add("hidden"); return; }
      if (!el.modalTables.classList.contains("hidden")) { if (e.key === "Escape") el.modalTables.classList.add("hidden"); return; }
      if (!el.modalBattle.classList.contains("hidden")) { if (e.key === "Escape") el.modalBattle.classList.add("hidden"); return; }
      if (!el.modalParents.classList.contains("hidden")) { if (e.key === "Escape") { parentUnlocked = false; el.modalParents.classList.add("hidden"); } return; }
      if (!session || !el.screenGame.classList.contains("active")) return;

      if (session.currentQuestion && session.currentQuestion.kind === "compare") {
        const map = { "1": "<", "<": "<", ArrowLeft: "<", "2": "=", "=": "=", "3": ">", ">": ">", ArrowRight: ">" };
        if (map[e.key]) {
          e.preventDefault();
          const sym = map[e.key];
          handleCompareSelect(sym, el.comparePanel.querySelector(`[data-cmp="${sym}"]`));
        }
        return;
      }

      if (appState.settings.inputMode === "keypad") {
        if (/^[0-9]$/.test(e.key)) { e.preventDefault(); flashKeyButton(`[data-digit="${e.key}"]`); handleDigitInput(e.key); }
        else if (e.key === "Backspace") { e.preventDefault(); flashKeyButton(`[data-action="backspace"]`); handleBackspace(); }
        else if (e.key === "Escape" || e.key === "c" || e.key === "C") { e.preventDefault(); flashKeyButton(`[data-action="clear"]`); handleClear(); }
        else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); flashKeyButton(`[data-action="submit"]`); submitKeypadAnswer(); }
        else if (e.key === "h" || e.key === "H") { e.preventDefault(); flashKeyButton(`[data-action="hint"]`); handleHint(); }
      } else if (appState.settings.inputMode === "options") {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const btn = el.optionsPanel.children[Number(e.key) - 1];
          if (btn && !btn.classList.contains("eliminated")) {
            e.preventDefault();
            handleOptionSelect(Number(btn.dataset.value), btn);
          }
        }
      }
    });
  }

  function flashKeyButton(selector) {
    const btn = el.keypadPanel.querySelector(selector);
    if (!btn) return;
    btn.classList.add("pressed");
    setTimeout(() => btn.classList.remove("pressed"), 110);
  }

  /* -------------------- PWA Install & Offline -------------------- */
  let deferredInstallPrompt = null;

  function initPWA() {
    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (el.btnInstallApp) el.btnInstallApp.classList.remove("hidden");
    });
    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      if (el.btnInstallApp) el.btnInstallApp.classList.add("hidden");
    });
    if (el.btnInstallApp) {
      el.btnInstallApp.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try { await deferredInstallPrompt.userChoice; }
        finally { deferredInstallPrompt = null; el.btnInstallApp.classList.add("hidden"); }
      });
    }
  }

  /* -------------------- Init -------------------- */
  bindEvents();
  initPWA();
  renderHome();
})();
