(() => {
  const bank = Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : [];
  const grades = [7, 8, 9];
  const $ = (id) => document.getElementById(id);
  const homeView = $("homeView");
  const quizView = $("quizView");
  const resultView = $("resultView");
  const gradeGrid = $("gradeGrid");
  const setup = $("setup");
  const topicPicker = $("topicPicker");
  const topicDetails = $("topicDetails");
  const topicSummary = $("topicSummary");
  const countSelect = $("countSelect");
  const timerSelect = $("timerSelect");
  const startButton = $("startButton");
  const root = document.documentElement;
  const themeSelect = $("themeSelect");
  const customThemeFields = $("customThemeFields");
  const themeColors = {
    canvas: $("customCanvas"),
    paper: $("customPaper"),
    accent: $("customAccent"),
    text: $("customText")
  };
  const defaultCustomColors = { canvas: "#f1f2f7", paper: "#ffffff", accent: "#6558c7", text: "#202033" };
  const topicNotes = {
    "Turk xoqonligi": "Turk xoqonligi 552-yilda Bumin xoqon boshchiligida vujudga keldi. 603-yilda davlat Sharqiy va G‘arbiy qismlarga ajraldi.",
    "G‘arbiy Turk xoqonligi": "G‘arbiy Turk xoqonligi Yettisuv va Movarounnahrdagi siyosiy jarayonlarda muhim o‘rin tutdi. Uning markazlaridan biri Suyob edi.",
    "Xioniylar va kidariylar": "Xioniylar va kidariylar IV–V asrlarda Markaziy Osiyodagi siyosiy jarayonlarda qatnashgan ko‘chmanchi kuchlar edi.",
    "Eftaliylar": "Eftaliylar V–VI asrlarda Markaziy Osiyoda yirik siyosiy kuchga aylandi. Ular Sosoniylar bilan uzoq vaqt kurash olib bordi.",
    "Turmush tarzi": "Vohalarda dehqonchilik sug‘orish tarmoqlariga tayangan; shaharlar hunarmandchilik va karvon savdosi bilan rivojlangan.",
    "Mahalliy hokimliklar": "Ilk o‘rta asrlarda Sug‘d, Choch, Farg‘ona, Toxariston va Xorazm kabi hududlarda mahalliy hokimliklar mavjud bo‘lgan.",
    "Harbiy san’at": "O‘rta Osiyo qo‘shinlarida otliq askarlar, qal’a mudofaasi va mahalliy qurolsozlik an’analari muhim bo‘lgan.",
    "Arablar davri": "Arab qo‘shinlarining Movarounnahrga yurishlari VIII asrda kuchaydi. Qutayba ibn Muslimning yurishlari hududdagi siyosiy vaziyatni o‘zgartirdi.",
    "Islom dinining yoyilishi": "Islom dini Movarounnahrda VIII asrdan boshlab yoyildi; mahalliy jamiyat va madaniyatga ta’siri uzoq davom etgan jarayon bo‘ldi.",
    "Qarluqlar va o‘g‘uzlar": "Qarluqlar va o‘g‘uzlar IX–X asrlardagi turkiy davlatlar hamda mintaqadagi siyosiy jarayonlarda muhim rol o‘ynadi.",
    "Tohiriylar": "Tohiriylar IX asrda Xurosonda hukmronlik qilgan sulola bo‘lib, xalifalik bilan munosabatlarda keng mustaqillikka ega bo‘lgan.",
    "Somoniylar": "Somoniylar davlati IX–X asrlarda yuksaldi, poytaxti Buxoro bo‘ldi. Ismoil Somoniy markazlashuvni mustahkamlash bilan tanilgan.",
    "G‘aznaviylar": "G‘aznaviylar davlatining markazi G‘azna shahri edi. Mahmud G‘aznaviy davrida davlat hududi va siyosiy ta’siri kengaydi.",
    "Qoraxoniylar": "Qoraxoniylar 999-yilda Buxoroni egallab, Somoniylar hukmronligiga yakun yasadi. Sulola davrida turkiy yozma adabiyot rivojlandi.",
    "Saljuqiylar": "Saljuqiylar XI–XII asrlarda Yaqin va O‘rta Sharqda katta davlat tuzib, Xuroson va unga tutash hududlarga ta’sir ko‘rsatdi.",
    "Ilm-fan va madaniyat": "IX–XII asrlarda yurtimizdan Muhammad al-Xorazmiy, Ahmad Farg‘oniy, Abu Nasr Forobiy, Abu Rayhon Beruniy va Abu Ali ibn Sino kabi allomalar yetishib chiqdi.",
    "Etnik jarayonlar": "O‘zbek xalqining shakllanishi bir necha asr davom etgan etnik jarayonlar, turli qabila va elatlarning o‘zaro yaqinlashuvi bilan bog‘liq.",
    "Ta’lim": "O‘rta asrlarda ta’lim maktab va madrasalarda olib borilgan. Madrasalarda diniy bilimlar bilan birga til, mantiq va boshqa fanlar ham o‘qitilgan.",
    "Xorazmshohlar va mo‘g‘ullar": "O‘tror voqeasidan keyin Chingizxon qo‘shinlari 1219-yilda Xorazmshohlar davlatiga yurish boshladi. Ichki kelishmovchiliklar mudofaani zaiflashtirdi.",
    "Xorazmshohlar": "Anushteginiy Xorazmshohlar davlati XII–XIII asrlar boshida kengaydi. Muhammad Xorazmshoh davrida mo‘g‘ullar bilan ziddiyat urushga olib keldi.",
    "Xorazmshohlar va mo‘g‘ullar": "O‘tror voqeasidan keyin Chingizxon qo‘shinlari 1219-yilda Xorazmshohlar davlatiga yurish boshladi. Ichki kelishmovchiliklar mudofaani zaiflashtirdi.",
    "Jaloliddin Manguberdi": "Jaloliddin Manguberdi mo‘g‘ullarga qarshi kurashni davom ettirdi. Parvon va Sind daryosi bo‘yidagi janglar uning harbiy faoliyatining muhim bosqichlari bo‘ldi.",
    "Chig‘atoy ulusi": "Chig‘atoy ulusi Chingizxon imperiyasi bo‘linishidan keyin tashkil topgan. Keyinchalik ichki kurashlar sababli u parchalandi.",
    "Amir Temur": "Amir Temur 1336-yilda Kesh vohasida tug‘ilgan. 1370-yilda Movarounnahrda hokimiyatni qo‘lga olib, markazlashgan davlat tuzdi.",
    "Temuriylar": "Temuriylar davrida Samarqand va Hirot ilm-fan, adabiyot, me’morchilik va hunarmandchilik markazlariga aylandi.",
    "Navoiy va madaniyat": "Alisher Navoiy 1441-yilda Hirotda tug‘ilgan. U turkiy adabiyotni yuksaltirdi, davlat ishlarida qatnashdi va xayriya inshootlarini qo‘llab-quvvatladi.",
    "Iqtisodiy hayot": "Darslikdagi iqtisodiy mavzular sug‘orish, hunarmandchilik, ichki va tashqi savdo hamda shaharlar taraqqiyotini qamrab oladi.",
    "Shayboniylar": "Shayboniylar XVI asr boshida Movarounnahrda temuriylar o‘rniga hokimiyatga keldi. Muhammad Shayboniyxon 1510-yilda Marv yaqinida halok bo‘ldi.",
    "Ashtarxoniylar": "Ashtarxoniylar XVII asr boshidan Buxoroda hukmronlik qildi. Sulolaning so‘nggi davrida markaziy hokimiyat zaiflashdi.",
    "Buxoro amirligi": "Mang‘itlar davrida Buxoro hukmdori amir unvonini oldi. 1756-yildan Mang‘itlar hokimiyati mustahkamlandi.",
    "Mang‘itlar": "Mang‘itlar Buxoroda 1756-yildan hukmronlik qildi. Ularning davrida davlat boshqaruvi, xo‘jalik va tashqi aloqalarda o‘zgarishlar bo‘ldi.",
    "Xiva xonligi": "Xiva xonligi XVI asr boshida Xorazmda shakllandi. Keyingi davrda Qo‘ng‘irotlar sulolasi xonlikni boshqardi.",
    "Qo‘qon xonligi": "Qo‘qon xonligi 1709-yilda shakllandi. 1876-yilda xonlik tugatilib, hududi Rossiya imperiyasiga qo‘shib olindi.",
    "Qoraqalpoqlar": "Darslikda qoraqalpoq xalqining ko‘chishlari, qo‘shni davlatlar bilan aloqalari, xo‘jaligi va Jiyen Jirov, Ajiniyoz, Berdaq kabi namoyandalari yoritiladi.",
    "Madaniy hayot": "Madaniy hayot bo‘limlarida ta’lim, adabiyot, me’morchilik, hunarmandchilik va tarixiy manbalar haqida so‘z boradi."
  };

  let selectedGrade = null;
  let activeQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let answers = [];
  let startedAt = 0;
  let timeLimitSeconds = null;
  let timerId = null;
  let resultShown = false;
  let selectedTopic = "all";

  function colorContrast(hex) {
    const value = hex.replace("#", "");
    const red = parseInt(value.slice(0, 2), 16) / 255;
    const green = parseInt(value.slice(2, 4), 16) / 255;
    const blue = parseInt(value.slice(4, 6), 16) / 255;
    const linear = [red, green, blue].map((channel) => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
    const luminance = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
    return luminance > 0.42 ? "#17211d" : "#ffffff";
  }

  function saveTheme(themeName) {
    const colors = Object.fromEntries(Object.entries(themeColors).map(([key, input]) => [key, input.value]));
    try { window.localStorage.setItem("tarix-test-theme", JSON.stringify({ theme: themeName, colors })); } catch (_) { /* Storage can be unavailable for local files. */ }
  }

  function applyCustomTheme() {
    const colors = Object.fromEntries(Object.entries(themeColors).map(([key, input]) => [key, input.value]));
    root.style.setProperty("--canvas", colors.canvas);
    root.style.setProperty("--paper", colors.paper);
    root.style.setProperty("--green", colors.accent);
    root.style.setProperty("--green-dark", colors.accent);
    root.style.setProperty("--ink", colors.text);
    root.style.setProperty("--button-text", colorContrast(colors.accent));
    root.style.setProperty("--muted", `color-mix(in srgb, ${colors.text} 65%, ${colors.canvas})`);
    root.style.setProperty("--line", `color-mix(in srgb, ${colors.text} 18%, ${colors.paper})`);
    root.style.setProperty("--green-soft", `color-mix(in srgb, ${colors.accent} 13%, ${colors.paper})`);
    root.style.setProperty("--red-soft", `color-mix(in srgb, #a63d35 10%, ${colors.paper})`);
  }

  function setTheme(themeName, shouldSave = true) {
    const validThemes = ["light", "dark", "blue", "sand", "custom"];
    const theme = validThemes.includes(themeName) ? themeName : "light";
    root.dataset.theme = theme;
    themeSelect.value = theme;
    customThemeFields.hidden = theme !== "custom";
    ["--canvas", "--paper", "--green", "--green-dark", "--green-soft", "--ink", "--muted", "--line", "--button-text", "--red-soft"].forEach((property) => root.style.removeProperty(property));
    if (theme === "custom") applyCustomTheme();
    const themeColor = getComputedStyle(root).getPropertyValue("--canvas").trim();
    document.querySelector('meta[name="theme-color"]').content = themeColor;
    if (shouldSave) saveTheme(theme);
  }

  function initTheme() {
    let saved = null;
    try { saved = JSON.parse(window.localStorage.getItem("tarix-test-theme") || "null"); } catch (_) { saved = null; }
    Object.entries(themeColors).forEach(([key, input]) => {
      const value = saved?.colors?.[key];
      input.value = /^#[0-9a-f]{6}$/i.test(value || "") ? value : defaultCustomColors[key];
    });
    setTheme(saved?.theme || "light", false);
  }

  function questionsForGrade(grade) {
    return bank.filter((item) => Number(item.grade) === Number(grade));
  }

  function topicFor(item) {
    const text = item.question.toLowerCase();
    if (Number(item.grade) === 7) {
      if (item.topic === "Ilm-fan va madaniyat") {
        if (text.includes("xorazmiy")) return "Muhammad al-Xorazmiy";
        if (text.includes("farg‘oniy")) return "Ahmad Farg‘oniy";
        if (text.includes("forobiy")) return "Abu Nasr Forobiy";
        if (text.includes("beruniy")) return "Abu Rayhon Beruniy";
        if (text.includes("ibn sino")) return "Abu Ali ibn Sino";
        return "Ilm-fan va madaniyat";
      }
      if (item.topic === "Xorazmshohlar") {
        if (/boshqar|davlat tizimi|ijtimoiy-iqtisodiy/.test(text)) return "Xorazmshohlar: boshqaruv va jamiyat";
        return "Xorazmshohlar davlati";
      }
    }
    if (Number(item.grade) === 8) {
      if (item.topic === "Temuriylar") {
        if (/ulug‘bek|rasadxona|ziji ko‘ragoniy/.test(text)) return "Mirzo Ulug‘bek";
        if (/husayn boyqaro|sulton husayn/.test(text)) return "Sulton Husayn Mirzo";
        if (/me’mor|me'mor|madrasa|registon/.test(text)) return "Temuriylar me’morchiligi";
        if (/xattot|miniatyura/.test(text)) return "Xattotlik va miniatyura";
        if (/hunarmand/.test(text)) return "Temuriylar hunarmandchiligi";
        return "Temuriylar davri";
      }
      if (item.topic === "Amir Temur") {
        if (/tug‘il|tug'il|1336|kesh|vafot|o‘tror/.test(text)) return "Amir Temurning hayoti";
        if (/qo‘shin|qo'shin|jang|yurish|ankara|boyazid/.test(text)) return "Amir Temurning yurishlari";
        if (/boshqar|markazlash|davlat tuz|hokimiyat/.test(text)) return "Amir Temur davlati va boshqaruvi";
        return "Amir Temur";
      }
      if (item.topic === "Navoiy va madaniyat") {
        if (/navoiy|xamsa/.test(text)) return "Alisher Navoiy";
        if (/bobur/.test(text)) return "Zahiriddin Muhammad Bobur";
        if (/registon|madrasa|me’mor|me'mor/.test(text)) return "Temuriylar davri obidalari";
        return "Temuriylar madaniyati";
      }
      if (item.topic === "Xorazmshohlar va mo‘g‘ullar") {
        if (/o‘tror|o'tror|karvon|inolchiq|g‘oyirxon/.test(text)) return "O‘tror voqeasi";
        if (/muhammad xorazmshoh|mudofaa|samarqand|buxoro|urganch/.test(text)) return "Xorazmshohlar mudofaasi";
        return "Mo‘g‘ullar istilosi";
      }
    }
    if (Number(item.grade) === 9) {
      if (item.topic === "Shayboniylar") {
        if (/qipchoq|dashti|abulxayr|qozoq|kerey|jonibek/.test(text)) return "Qipchoq dashti va Qozoq xonligi";
        if (/bobur/.test(text)) return "Bobur va Shayboniylar";
        if (/boshqar|hokimiyat|oq kigiz|devon/.test(text)) return "Shayboniylar boshqaruvi";
        if (/savdo|soliq|xo‘jalik|xo'jalik|iqtisod/.test(text)) return "Shayboniylar iqtisodiy hayoti";
        if (/madaniyat|ta’lim|ta'lim|ilm|madrasa|me’mor|me'mor/.test(text)) return "Shayboniylar madaniyati";
        return "Shayboniyxon davri";
      }
      if (item.topic === "Ashtarxoniylar") {
        if (/boshqar|hokimiyat|hukmdor/.test(text)) return "Ashtarxoniylar boshqaruvi";
        if (/savdo|soliq|xo‘jalik|xo'jalik|iqtisod|pul/.test(text)) return "Ashtarxoniylar davrida iqtisod";
        if (/tashqi siyosat|rossiya|safaviy|elchi/.test(text)) return "Ashtarxoniylar tashqi aloqalari";
        return "Ashtarxoniylar davri";
      }
      if (item.topic === "Xiva xonligi") {
        if (/qo‘ng‘irot|qo'ng'irot/.test(text)) return "Qo‘ng‘irotlar davri";
        if (/tashqi siyosat|elchi|rossiya|safaviy/.test(text)) return "Xiva xonligining tashqi siyosati";
        return "Xiva xonligi";
      }
      if (item.topic === "Qoraqalpoqlar") {
        if (/jiyen|ajiniyoz|berdaq|qirqqiz/.test(text)) return "Qoraqalpoq adabiyoti";
        if (/ko‘ch|ko'ch|qo‘shni/.test(text)) return "Qoraqalpoqlarning ko‘chishi va qo‘shnilari";
        return "Qoraqalpoqlar turmushi va madaniyati";
      }
      if (item.topic === "Madaniy hayot") return "XVI–XIX asrlarda madaniy hayot";
    }
    return item.topic;
  }

  function show(view) {
    homeView.hidden = view !== "home";
    quizView.hidden = view !== "quiz";
    resultView.hidden = view !== "result";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function drawGrades() {
    gradeGrid.replaceChildren();
    grades.forEach((grade) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "grade-button";
      const gradeName = document.createElement("span");
      gradeName.textContent = `${grade}-sinf`;
      const gradeCount = document.createElement("small");
      gradeCount.textContent = `${questionsForGrade(grade).length} ta savol`;
      button.append(gradeName, gradeCount);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => selectGrade(grade, button));
      gradeGrid.append(button);
    });
  }

  function selectGrade(grade, button) {
    selectedGrade = grade;
    gradeGrid.querySelectorAll("button").forEach((item) => {
      item.classList.toggle("selected", item === button);
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });
    const questions = questionsForGrade(grade);
    $("emptyMessage").hidden = questions.length > 0;
    setup.hidden = questions.length === 0;
    if (!questions.length) return;
    selectedTopic = "all";
    buildTopicPicker(grade);
    updateAvailableCount();
  }

  function buildTopicPicker(grade) {
    const counts = new Map();
    questionsForGrade(grade).forEach((item) => {
      const topic = topicFor(item);
      counts.set(topic, (counts.get(topic) || 0) + 1);
    });
    topicPicker.replaceChildren();
    const topics = [...counts.keys()].sort((a, b) => a.localeCompare(b, "uz"));
    [["all", "Barcha mavzular", questionsForGrade(grade).length], ...topics.map((topic) => [topic, topic, counts.get(topic)])]
      .forEach(([value, label, count]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "topic-pill";
        button.setAttribute("aria-pressed", value === selectedTopic ? "true" : "false");
        const name = document.createElement("span");
        name.textContent = label;
        const amount = document.createElement("small");
        amount.textContent = `${count} ta`;
        button.append(name, amount);
        button.addEventListener("click", () => {
          selectedTopic = value;
          topicDetails.open = false;
          buildTopicPicker(grade);
          updateAvailableCount();
        });
        topicPicker.append(button);
      });
  }

  function selectedQuestions() {
    return questionsForGrade(selectedGrade).filter((item) => selectedTopic === "all" || topicFor(item) === selectedTopic);
  }

  function updateAvailableCount() {
    const count = selectedQuestions().length;
    topicSummary.textContent = `${selectedTopic === "all" ? "Barcha mavzular" : selectedTopic} · ${count} ta savol`;
    $("availableCount").textContent = `${count} ta savol bor. Har bir testda savollar tasodifiy tanlanadi.`;
    startButton.disabled = count === 0;
    [...countSelect.options].forEach((option) => {
      if (option.value === "all") option.textContent = `Barcha savollar (${count} ta)`;
      else if (option.value !== "all") option.disabled = Number(option.value) > count;
    });
    if (countSelect.value !== "all" && Number(countSelect.value) > count) {
      countSelect.value = [100, 50, 30, 20, 10].find((n) => n <= count)?.toString() || "all";
    }
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function questionKind(item) {
    const question = item.question.toLowerCase();
    if (/qachon|qaysi yilda|qaysi yil/.test(question)) return "date";
    if (/kimlar|qaysi guruh|qaysi tabaqa|qanday kasb/.test(question)) return "group";
    if (/\bkim\b|kimlar|muallif|asosch|sarkarda|hukmdor|alloma|shoir|olim/.test(question)) return "person";
    if (/qaysi shahar|qayer|qaysi hudud|qaysi daryo|qaysi viloyat|poytaxt|markazi|qaysi mamlakat/.test(question)) return "place";
    if (/qaysi asar|qaysi kitob|qaysi nom bilan/.test(question)) return "work";
    if (/qaysi davlat|qaysi sulola|qaysi xonlik|qaysi qabila|qaysi xalq/.test(question)) return "entity";
    return "topic";
  }

  function isGiveaway(text) {
    return /\bfaqat\b|okean|dengiz|amerika|avstraliya|skandinaviya|yaponiya|qutb|fabrika|sanoat inqilobi|aeroport|metro bekat|aviats|samolyot|avtomobil|radioelektron|kosmik|kit ov|parlament|temiryo‘l vokzali|elektr stans|qit’alararo havo|zamonaviy transport|bir yilda yakunlangan|bitta jang natijasi|butunlay taqiqlangan|barcha davlatlarning/i.test(text);
  }

  function answerOptions(item) {
    const correct = item.options[Number(item.answerIndex)];
    const kind = questionKind(item);
    const topic = topicFor(item);
    const sameTopic = [];
    bank.forEach((candidate) => {
      if (candidate === item || Number(candidate.grade) !== Number(item.grade) || questionKind(candidate) !== kind) return;
      const answer = candidate.options[Number(candidate.answerIndex)];
      if (!answer || answer === correct || isGiveaway(answer)) return;
      if (topicFor(candidate) === topic) sameTopic.push(answer);
    });
    const handWritten = item.options.filter((option, index) => index !== Number(item.answerIndex));
    const closeHandWritten = handWritten.filter((option) => !isGiveaway(option));
    const distractors = [];
    const addFrom = (pool) => {
      for (const option of shuffle([...new Set(pool)])) {
        if (option === correct || isGiveaway(option) || distractors.includes(option)) continue;
        distractors.push(option);
        if (distractors.length === 3) return;
      }
    };
    const addFallback = (pool) => {
      for (const raw of pool) {
        const option = raw.replace(/\bfaqat\b/gi, "").replace(/\s+/g, " ").trim();
        if (!option || option === correct || /\bfaqat\b/i.test(option) || distractors.includes(option)) continue;
        distractors.push(option);
        if (distractors.length === 3) return;
      }
    };
    addFrom(closeHandWritten);
    addFrom(sameTopic);
    // Preserve four answers even when this topic has too few matching alternatives.
    addFallback(handWritten);
    return shuffle([{ text: correct, correct: true }, ...distractors.slice(0, 3).map((text) => ({ text, correct: false }))]);
  }

  function getTimeLimit() {
    if (timerSelect.value === "none") return null;
    if (timerSelect.value === "custom") {
      const minutes = Math.max(1, Math.min(180, Number($("customMinutes").value) || 45));
      $("customMinutes").value = String(minutes);
      return minutes * 60;
    }
    return Number(timerSelect.value) * 60;
  }

  function beginQuiz() {
    if (timerId) window.clearInterval(timerId);
    const pool = shuffle(selectedQuestions());
    if (!pool.length) return;
    const requested = countSelect.value === "all" ? pool.length : Math.min(Number(countSelect.value), pool.length);
    activeQuestions = pool.slice(0, requested).map((item) => ({
      ...item,
      displayTopic: topicFor(item),
      options: answerOptions(item)
    }));
    currentIndex = 0;
    score = 0;
    answers = [];
    resultShown = false;
    startedAt = Date.now();
    timeLimitSeconds = getTimeLimit();
    $("quizLabel").textContent = `${selectedGrade}-sinf`;
    $("timerBox").classList.remove("timer-urgent");
    show("quiz");
    renderQuestion();
    updateTimer();
    timerId = window.setInterval(updateTimer, 1000);
  }

  function formatTime(seconds) {
    const value = Math.max(0, Math.floor(seconds));
    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    const secondsPart = value % 60;
    if (hours) return `${hours}:${String(minutes).padStart(2, "0")}:${String(secondsPart).padStart(2, "0")}`;
    return `${String(minutes).padStart(2, "0")}:${String(secondsPart).padStart(2, "0")}`;
  }

  function updateTimer() {
    if (!startedAt || resultShown) return;
    const elapsed = Math.floor((Date.now() - startedAt) / 1000);
    const display = $("timerBox");
    if (timeLimitSeconds === null) {
      display.textContent = `⏱ ${formatTime(elapsed)}`;
      display.classList.remove("timer-urgent");
      return;
    }
    const left = timeLimitSeconds - elapsed;
    display.textContent = formatTime(left);
    display.classList.toggle("timer-urgent", left <= 60);
    if (left <= 0) finishQuiz(true);
  }

  function renderQuestion() {
    const question = activeQuestions[currentIndex];
    $("progressText").textContent = `${currentIndex + 1} / ${activeQuestions.length}-savol`;
    $("scoreText").textContent = `To‘g‘ri: ${score}`;
    $("progressBar").style.width = `${(currentIndex / activeQuestions.length) * 100}%`;
    $("topicLabel").textContent = question.displayTopic || topicFor(question);
    $("questionText").textContent = question.question;
    const list = $("answerList");
    list.replaceChildren();
    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;
      button.addEventListener("click", () => chooseAnswer(index));
      list.append(button);
    });
    $("feedback").hidden = true;
    $("nextButton").hidden = true;
    $("nextButton").textContent = currentIndex === activeQuestions.length - 1 ? "Natijani ko‘rish" : "Keyingi savol";
  }

  function chooseAnswer(index) {
    const question = activeQuestions[currentIndex];
    if (answers.some((item) => item.index === currentIndex)) return;
    const option = question.options[index];
    const buttons = [...$("answerList").children];
    buttons.forEach((button) => { button.disabled = true; });
    buttons[index].classList.add(option.correct ? "correct" : "selected-answer");
    if (option.correct) score += 1;
    answers.push({ index: currentIndex, question, chosen: option.text, correct: option.correct });
    $("scoreText").textContent = `To‘g‘ri: ${score}`;
    const feedback = $("feedback");
    feedback.className = `feedback ${option.correct ? "good" : "bad"}`;
    feedback.textContent = option.correct
      ? "Javob qabul qilindi. Batafsil ma’lumot yakuniy natijada ko‘rsatiladi."
      : "Javob noto‘g‘ri belgilandi. To‘g‘ri javob va izoh test yakunida ko‘rsatiladi.";
    feedback.hidden = false;
    $("nextButton").hidden = false;
  }

  function explanationFor(question) {
    const correct = question.options.find((option) => option.correct)?.text || "";
    const detail = String(question.explanation || "").trim();
    const context = topicNotes[question.topic] || `Bu savol ${question.topic} mavzusidagi tarixiy voqea va tushunchalarga taalluqli.`;
    return detail ? `${detail} ${context}` : `To‘g‘ri javob: ${correct}. ${context}`;
  }

  function finishQuiz(timedOut = false) {
    if (resultShown) return;
    resultShown = true;
    if (timerId) window.clearInterval(timerId);
    timerId = null;
    const elapsed = Math.floor((Date.now() - startedAt) / 1000);
    const answered = new Set(answers.map((item) => item.index));
    activeQuestions.forEach((question, index) => {
      if (!answered.has(index)) answers.push({ index, question, chosen: "Javob berilmadi", correct: false, unanswered: true });
    });
    const percent = Math.round((score / activeQuestions.length) * 100);
    $("resultScore").textContent = `${score} / ${activeQuestions.length} · ${percent}%`;
    $("elapsedTime").textContent = timedOut
      ? `Vaqt tugadi. Siz testni ${formatTime(elapsed)} davomida ishladingiz.`
      : `Testni ${formatTime(elapsed)} vaqtda yakunladingiz.`;
    $("resultMessage").textContent = percent >= 80 ? "Ajoyib natija!" : percent >= 50 ? "Yaxshi, yana bir bor mashq qilib ko‘ring." : "Mavzularni takrorlab, qayta urinib ko‘ring.";
    const wrong = answers.filter((item) => !item.correct).sort((a, b) => a.index - b.index);
    const review = $("reviewList");
    review.replaceChildren();
    if (wrong.length) {
      const title = document.createElement("h2");
      title.textContent = `Xato javoblar (${wrong.length})`;
      review.append(title);
      wrong.forEach((item, position) => {
        const box = document.createElement("article");
        box.className = "review-item";
        const topic = document.createElement("p");
        topic.className = "review-topic";
        topic.textContent = `${position + 1}. ${item.question.displayTopic || topicFor(item.question)}`;
        const question = document.createElement("h3");
        question.textContent = item.question.question;
        const chosen = document.createElement("p");
        chosen.textContent = `Sizning javobingiz: ${item.chosen}`;
        const answer = document.createElement("p");
        answer.className = "review-correct";
        answer.textContent = `To‘g‘ri javob: ${item.question.options.find((option) => option.correct)?.text || ""}`;
        const infoLabel = document.createElement("strong");
        infoLabel.textContent = "Tarixiy izoh";
        const info = document.createElement("p");
        info.textContent = explanationFor(item.question);
        box.append(topic, question, chosen, answer, infoLabel, info);
        review.append(box);
      });
    } else {
      const success = document.createElement("p");
      success.className = "all-correct";
      success.textContent = "Xato javob yo‘q — barcha savollar to‘g‘ri!";
      review.append(success);
    }
    $("progressBar").style.width = "100%";
    show("result");
  }

  function next() {
    if (currentIndex >= activeQuestions.length - 1) finishQuiz(false);
    else { currentIndex += 1; renderQuestion(); }
  }

  function goHome() {
    if (timerId) window.clearInterval(timerId);
    timerId = null;
    startedAt = 0;
    show("home");
  }

  initTheme();
  drawGrades();
  themeSelect.addEventListener("change", () => setTheme(themeSelect.value));
  Object.values(themeColors).forEach((input) => input.addEventListener("input", () => {
    if (themeSelect.value === "custom") setTheme("custom");
  }));
  $("resetCustomTheme").addEventListener("click", () => {
    Object.entries(themeColors).forEach(([key, input]) => { input.value = defaultCustomColors[key]; });
    setTheme("custom");
  });
  countSelect.addEventListener("change", updateAvailableCount);
  timerSelect.addEventListener("change", () => { $("customTimeField").hidden = timerSelect.value !== "custom"; });
  startButton.addEventListener("click", beginQuiz);
  $("nextButton").addEventListener("click", next);
  $("exitButton").addEventListener("click", goHome);
  $("homeButton").addEventListener("click", goHome);
  $("homeLink").addEventListener("click", (event) => { event.preventDefault(); goHome(); });
  $("retryButton").addEventListener("click", beginQuiz);
})();
