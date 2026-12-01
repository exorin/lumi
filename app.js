(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* WhatsApp is confirmed only for +7 701 493 90 07 (2GIS card, Горный Гигант).
     Remizovka's +7 775 195 73 24 is listed as a phone only, so both branches write
     to the confirmed number and the message names the branch. Swap rem once confirmed. */
  var WA = { gg: "77014939007", rem: "77014939007" };
  function waLink(num, text) { return "https://wa.me/" + num + "?text=" + encodeURIComponent(text); }

  /* ---------- Kazakh texts (Russian lives in the HTML) ---------- */
  var KZ = {
    "skip": "Мазмұнға өту",
    "brand.label": "LUMI Garden, басты бет",
    "nav.label": "Бөлімдер",
    "nav.lang": "Сайт тілі",
    "nav.ages": "Жас топтары",
    "nav.approach": "Тәсіл",
    "nav.space": "Кеңістік",
    "nav.reviews": "Пікірлер",
    "nav.prices": "Бағалар",
    "nav.houses": "Мекенжайлар",
    "nav.cta": "Экскурсия",
    "story.label": "Lumi Garden жас топтары",
    "hero.title": "Бала зерттеуші бола алатын орын",
    "hero.lead": "Реджио-Эмилия тәсілінен шабыт алған, 1-7 жастағы балаларға арналған толық күндік балабақша: бала ойын, тәжірибе және шығармашылық арқылы үйренеді. Алматыда екі үйіміз бар: Горный Гигант және Ремизовка.",
    "hero.book": "Экскурсияға жазылу",
    "hero.more": "Бала қалай өседі",
    "hero.rating": "2ГИС-те, 19 адам бағалады",
    "hero.hours": "Күн сайын 08:00-18:00",
    "hero.p1": "Шағын топтар", "hero.p2": "Бассейн және тұз бөлмесі", "hero.p3": "Ата-аналарға бейнебақылау", "hero.p4": "Үш тіл",
    "nav.menu": "Сайт бөлімдері",
    "dock.wa": "WhatsApp-қа жазу",
    "age.1": "1-2 жас", "age.2": "2-3 жас", "age.3": "3-5 жас", "age.4": "5-7 жас",
    "unit.12": "жас", "unit.35": "жас",
    "a1.name": "Ана мен бөбек",
    "a1.text": "Алғашқы сабақтар анасының қасында. Ерте даму педагогы топта аптасына 2 немесе 3 рет, 60 минуттан сабақ өткізеді.",
    "b.1": "1-2 жастағы баламен жазылу", "b.2": "2-3 жастағы баламен жазылу", "b.3": "3-5 жастағы баламен жазылу", "b.4": "5-7 жастағы баламен жазылу",
    "a1.c1": "1 жастан", "a1.c2": "Аптасына 2-3 рет", "a1.c3": "60 минут",
    "a1.also": "Ал толық күндік балабақшаға балаларды 1 жастан қабылдаймыз.",
    "a2.name": "3 жасқа дейінгі топтар",
    "a2.text": "Ең кішкентайларға 3 жасқа дейінгі бөлек топтар бар. Таза ауа, қозғалыс және еркін ойынға арналған кеңістік.",
    "a2.c1": "Толық күндік балабақша", "a2.c2": "3 жасқа дейінгі бөлек топтар",
    "a3.name": "Ойын, тәжірибе, шығармашылық",
    "a3.text": "Бала ойын, тәжірибе және шығармашылық арқылы үйренеді. Педагог дайын сценарий бермейді: бақылайды, қолдайды және баланың өз идеяларын дамытуға көмектеседі.",
    "a3.c1": "Серуен және еркін ойын", "a3.c2": "Табиғи материалдар", "a3.c3": "Lumi Studio: кескіндеме және мүсін",
    "a4.name": "Мектепке дайындық",
    "a4.text": "Мектепке дайындық, ойлау қабілеті мен дербестікті дамыту. Логопедпен сабақтар бар.",
    "q.src.rem": "2ГИС, Ремизовка",
    "fin.title": "Төрт жапырақ, бір үй",
    "fin.text": "Анасының қасындағы алғашқы сабақтардан мектепке дайындыққа дейін, бір бақшада.",
    "walk.title": "Тас қазынаға, бұтақ ойынның бір бөлігіне айналады",
    "walk.p1": "Серуенде бала жай ғана ойнамайды. Ол зерттейді, ұсақ-түйекті байқайды, өз оқиғаларын ойлап табады және үлкендер елемей өте шығатын нәрсені көруді үйренеді.",
    "walk.p2": "Біз үшін таза ауа, қозғалыс, табиғи материалдар және еркін ойынға арналған кеңістік маңызды. Ал кейде Алматының Бас ботаникалық бағына барамыз.",
    "find.1": "Тас қазынаға айналады",
    "find.2": "Бұтақ ойынның бір бөлігіне айналады",
    "find.3": "Ойын кешені қарақшылар кемесіне айналады",
    "space.title": "Біздің үйде не бар",
    "space.lead": "Жылжытып көріңіз: әр бұрыштың өз әңгімесі бар.",
    "space.label": "Балабақша кеңістіктері",
    "ui.prev": "Артқа", "ui.next": "Келесі",
    "r1.t": "Бассейн",
    "r1.p": "Lumi Garden-де бассейн бар. Ол 2ГИС-тегі пікірлерде де аталады.",
    "r2.t": "Тұз бөлмесі",
    "r2.p": "Lumi Garden-де тұз бөлмесі бар. Ата-аналар пікірлерде оны ерекше атап өтеді.",
    "r3.p": "Кескіндеме және мүсін. Бала салған суреті мен мүсінін үйге алып кетіп, өзінің кішкентай галереясын жинайды.",
    "r4.t": "Ата-аналарға бейнебақылау",
    "r4.p": "Ата-аналарға арналған онлайн бейнебақылау: баланың күні қалай өтетінін көруге болады.",
    "r5.t": "Үш тіл",
    "r5.p": "Үш тілді орта: қазақша, орысша және ағылшынша.",
    "r6.t": "Логопед",
    "r6.p": "Логопедпен сабақтар. Осындай бір нәтиже туралы 7 жастағы оқушының әкесі жазады.",
    "r7.t": "Алаңдар мен таулар",
    "r7.p": "Ата-аналар пікірлерде ойын алаңдары көп екенін, тау мен таза ауаны жазады.",
    "rev.title": "Ата-аналар не жазады",
    "rev.lead": "2ГИС-те екі филиал бойынша, 19 адам бағалады",
    "rev.label": "Пікірлер",
    "rev.all": "2ГИС-тегі барлық пікірлер:",
    "who.1": "Аксауле, әже",
    "who.3": "Маргарита, ана",
    "who.4": "Зинхор, әке",
    "who.6": "Үш баланың анасы",
    "who.7": "Ата-ана пікірі",
    "pr.title": "Бағалар",
    "pr.lead": "Орталықтың 2ГИС карточкасынан. Толық күндік және демалыс күнгі балабақша бағасын WhatsApp арқылы сұраңыз.",
    "pr.1.t": "Ана мен бөбек",
    "pr.1.p": "1 жастан. Аптасына 2 немесе 3 рет, 60 минуттан, ерте даму педагогымен.",
    "pr.2.p": "3 жастан кескіндеме мен мүсін. Жеке және топпен, жұмыс күндері мен демалыста. Ерекше балалармен де айналысамыз.",
    "pr.3.t": "Толық күндік балабақша",
    "pr.3.p": "Күн сайын 08:00-18:00. 3 жасқа дейінгі топтар және мектепке дайындық.",
    "pr.4.t": "Демалыс күнгі балабақша",
    "pr.4.p": "Баланы тек демалыс күндері әкелуге болады.",
    "pr.ask": "Бағасын WhatsApp-та сұрау",
    "pr.pay": "Карта, қолма-қол ақша, аударым немесе QR арқылы төлеуге болады.",
    "ho.title": "Алматыдағы екі үй",
    "ho.addr": "Мекенжай", "ho.stop": "Аялдама", "ho.hours": "Уақыты", "ho.phone": "Телефон", "ho.near": "Жанында",
    "ho.1.addr": "Карибжанов к-сі, 81, Медеу ауданы",
    "ho.1.stop": "«Затаевича», жаяу 250 м",
    "ho.2.addr": "Ремизовка бағбандық серіктестігі, 6, Бостандық ауданы",
    "ho.2.near": "Кең ойын алаңы, тау мен таза ауа",
    "ho.route": "2ГИС-те бағыт",
    "ho.1.short": "Карибжанов к-сі, 81",
    "ho.2.short": "Ремизовка, 6",
    "map.gg": "Горный Гигант 2ГИС-те",
    "map.rem": "Ремизовка 2ГИС-те",
    "map.cap": "2ГИС координаттары бойынша сызба: Ремизовка тауға жақынырақ, Горный Гигантқа дейін түзу сызықпен шамамен 2,3 км. Бағытты ашу үшін үйшікті басыңыз.",
    "v.title": "Экскурсияға келіңіз",
    "v.lead": "Үйімізді көрсетіп, күніміз қалай өтетінін айтып, бағдарламалар туралы барлық сұраққа жауап береміз. Өзіңізге ыңғайлысын таңдаңыз, хабарлама өзі құралады.",
    "v.branch": "Филиал",
    "v.age": "Баланың жасы",
    "v.when": "Қашан ыңғайлы",
    "w.am": "Жұмыс күндері, таңертең",
    "w.pm": "Жұмыс күндері, түстен кейін",
    "w.we": "Демалыс күндері",
    "v.name": "Баланың аты, қаласаңыз",
    "v.ph": "Әлия",
    "v.preview": "Сіздің хабарламаңыз",
    "v.send": "WhatsApp-қа жіберу",
    "v.note": "WhatsApp ашылады. Жіберер алдында хабарламаны түзетуге болады.",
    "v.fallback": "Ашылмады ма? Қоңырау шалыңыз:",
    "v.agehint": "Баланың жасын таңдаңыз, ол хабарламаға қосылады",
    "dock.book": "Экскурсияға",
    "dock.call": "Қоңырау шалу: +7 701 493 90 07",
    "faq.title": "Жиі қойылатын сұрақтар",
    "faq.q1": "Балаларды қай жастан қабылдайсыздар?",
    "faq.a1": "Балабақшаға 1-7 жастағы балаларды қабылдаймыз. «Ана мен бөбек» тобы 1 жастан, сабақтар анасымен бірге өтеді.",
    "faq.q2": "Балабақша қашан жұмыс істейді?",
    "faq.a2": "Екі филиал да күн сайын 08:00-ден 18:00-ге дейін жұмыс істейді. Баланы тек демалыс күндері де әкелуге болады.",
    "faq.q3": "Балалармен қай тілде сөйлейсіздер?",
    "faq.a3": "Бізде үш тілді орта: қазақ, орыс және ағылшын тілдері.",
    "faq.q4": "Алдымен балабақшаны көруге бола ма?",
    "faq.a4": "Иә, экскурсияға келіңіз: кеңістікті көрсетіп, күніміз қалай өтетінін айтып, бағдарламалар туралы сұрақтарға жауап береміз.",
    "faq.q5": "Қанша тұрады?",
    "faq.a5": "«Ана мен бөбек» 45 000-60 000 ₸, Lumi Studio 6 000-45 000 ₸. Толық күндік және демалыс күнгі балабақша бағасын WhatsApp арқылы айтамыз.",
    "faq.q6": "Қалай төлеуге болады?",
    "faq.a6": "Карта, қолма-қол ақша, аударым немесе QR арқылы.",
    "foot.demo": "Сайттың демо-нұсқасы. Барлық дерек 2ГИС пен орталықтың Instagram парақшасынан алынған."
  };

  /* message parts per language */
  var MSG = {
    ru: {
      branch: { gg: "Горный Гигант", rem: "Ремизовка" },
      age: { 1: "1-2 года", 2: "2-3 года", 3: "3-5 лет", 4: "5-7 лет" },
      when: { am: "в будни утром", pm: "в будни после обеда", we: "в выходные" },
      build: function (b, a, w, n) {
        var kid = a ? (n ? "Ребёнка зовут " + n + ", возраст " + a + ".\n" : "Возраст ребёнка: " + a + ".\n") : (n ? "Ребёнка зовут " + n + ".\n" : "");
        return "Здравствуйте! Хотим прийти на экскурсию в Lumi Garden, филиал " + b + ".\n" + kid + "Нам удобнее " + w + ".";
      }
    },
    kz: {
      branch: { gg: "Горный Гигант", rem: "Ремизовка" },
      age: { 1: "1-2", 2: "2-3", 3: "3-5", 4: "5-7" },
      when: { am: "жұмыс күндері таңертең", pm: "жұмыс күндері түстен кейін", we: "демалыс күндері" },
      build: function (b, a, w, n) {
        var kid = a ? (n ? "Баланың аты " + n + ", " + a + " жаста.\n" : "Бала " + a + " жаста.\n") : (n ? "Баланың аты " + n + ".\n" : "");
        return "Сәлеметсіз бе! Lumi Garden-нің " + b + " филиалына экскурсияға келгіміз келеді.\n" + kid + "Бізге " + w + " ыңғайлы.";
      }
    }
  };

  var META = {
    ru: {
      title: document.title,
      desc: (document.querySelector('meta[name="description"]') || {}).content || ""
    },
    kz: {
      title: "LUMI Garden · Алматыдағы балабақша және ерте даму орталығы",
      desc: "Реджио-Эмилия тәсілінен шабыт алған, 1-7 жастағы балаларға арналған толық күндік балабақша. Горный Гигант және Ремизовка, Алматы. WhatsApp арқылы экскурсияға жазылу."
    }
  };
  var ASK = {
    ru: { full: "Здравствуйте! Сколько стоит сад полного дня в Lumi Garden?", we: "Здравствуйте! Сколько стоит садик выходного дня в Lumi Garden?", hi: "Здравствуйте! Хочу узнать о Lumi Garden." },
    kz: { full: "Сәлеметсіз бе! Lumi Garden-дегі толық күндік балабақша қанша тұрады?", we: "Сәлеметсіз бе! Lumi Garden-дегі демалыс күнгі балабақша қанша тұрады?", hi: "Сәлеметсіз бе! Lumi Garden туралы білгім келеді." }
  };

  /* ---------- i18n ---------- */
  var RU = {};
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (el) { var k = el.getAttribute("data-i18n"); if (!(k in RU)) RU[k] = el.textContent; });
  var attrNodes = document.querySelectorAll("[data-i18n-attr]");
  attrNodes.forEach(function (el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split(":"); var k = p[1];
      if (!(k in RU)) RU[k] = el.getAttribute(p[0]);
    });
  });

  var lang = "ru";
  try { lang = localStorage.getItem("lumi-lang") || "ru"; } catch (e) {}

  function setLang(next) {
    lang = next === "kz" ? "kz" : "ru";
    var dict = lang === "kz" ? KZ : RU;
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = dict[k] != null ? dict[k] : RU[k];
      if (v != null) el.textContent = v;
    });
    attrNodes.forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); var v = dict[p[1]] != null ? dict[p[1]] : RU[p[1]];
        if (v != null) el.setAttribute(p[0], v);
      });
    });
    root.lang = lang === "kz" ? "kk" : "ru";
    document.title = META[lang].title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", META[lang].desc);
    document.querySelectorAll(".wa-ask").forEach(function (a) {
      a.href = waLink(WA.gg, ASK[lang][a.getAttribute("data-ask")]);
    });
    if (live) requestAnimationFrame(function () { measure(); paint(); });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    try { localStorage.setItem("lumi-lang", lang); } catch (e) {}
    root.classList.remove("kz-pending");
    renderLetter();
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ---------- header border ---------- */
  var top = document.querySelector(".top");
  function onScrollHeader() { top.classList.toggle("is-scrolled", window.scrollY > 8); }

  /* ---------- section menu (narrow screens) ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  function setMenu(open) {
    top.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", function () {
    var open = !top.classList.contains("is-open");
    setMenu(open);
    if (open) { var first = document.querySelector(".nav a"); if (first) first.focus(); }
  });
  document.addEventListener("click", function (e) { if (top.classList.contains("is-open") && !top.contains(e.target)) setMenu(false); });
  document.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && top.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); } });

  /* ---------- phone dock: after the hero, hidden once the booking form is on screen ---------- */
  var dock = document.getElementById("dock");
  var heroBeat = document.querySelector(".beat--hero");
  var visitEl = document.getElementById("visit");
  function updateDock() {
    var pastHero = heroBeat.getBoundingClientRect().bottom < 0;
    var vr = visitEl.getBoundingClientRect();
    var atVisit = vr.top < window.innerHeight && vr.bottom > 0;
    var on = pastHero && !atVisit;
    if (dock.classList.contains("is-on") !== on) {
      dock.classList.toggle("is-on", on);
      if (on) dock.removeAttribute("inert"); else dock.setAttribute("inert", "");
    }
  }

  /* ---------- the growing sprout ---------- */
  var story = document.querySelector(".story");
  var art = document.querySelector(".story__art");
  var beats = Array.prototype.slice.call(document.querySelectorAll(".beat"));
  var stem = document.querySelector(".g-stem");
  var leaves = Array.prototype.slice.call(document.querySelectorAll(".g-leaf"));
  var tags = Array.prototype.slice.call(document.querySelectorAll(".g-tag"));
  var heart = document.querySelector(".g-heart");
  var motto = document.querySelector(".g-motto");
  var live = false;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ramp(s, a, b) { return clamp((s - a) / (b - a), 0, 1); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  /* stem keyframes: step -> visible fraction (lower leaves sit at .13, upper at .48, heart at 1) */
  var STEM = [[0, .11], [.55, .15], [2.4, .17], [2.55, .5], [4.4, .52], [4.75, 1]];
  function stemAt(s) {
    for (var i = 1; i < STEM.length; i++) {
      if (s <= STEM[i][0]) {
        var a = STEM[i - 1], b = STEM[i];
        return a[1] + (b[1] - a[1]) * easeOut(ramp(s, a[0], b[0]));
      }
    }
    return 1;
  }

  var centers = [];
  function measure() {
    var y = window.scrollY;
    centers = beats.map(function (b) { var r = b.getBoundingClientRect(); return r.top + y + r.height / 2; });
  }

  function readingLine() {
    var hh = top.offsetHeight;
    var artRect = art.getBoundingClientRect();
    var stacked = artRect.width > window.innerWidth * 0.7;
    var from = stacked ? hh + artRect.height : hh;
    return window.scrollY + from + (window.innerHeight - from) / 2;
  }

  var activeIdx = -1;
  function paint() {
    var vc = readingLine();
    var s = 0;
    if (vc <= centers[0]) s = 0;
    else if (vc >= centers[centers.length - 1]) s = centers.length - 1;
    else {
      for (var i = 0; i < centers.length - 1; i++) {
        if (vc < centers[i + 1]) { s = i + (vc - centers[i]) / (centers[i + 1] - centers[i]); break; }
      }
    }

    var grown = stemAt(s);
    stem.style.strokeDashoffset = String(1 - grown);
    leaves.forEach(function (leaf, i) {
      var t = easeOut(ramp(s, i + .4, i + .95));
      leaf.style.strokeDashoffset = String(1 - t);
      leaf.style.transform = "scale(" + (.35 + .65 * t).toFixed(3) + ")";
      leaf.style.opacity = t > 0 ? "1" : "0";
      leaf.classList.toggle("is-here", Math.round(s) === i + 1);
      tags[i].classList.toggle("is-on", t > .7);
    });
    /* the heart rides the stem tip as a bud and opens on the roof at the end */
    var tipY = 86 - 45 * grown;
    var h = easeOut(ramp(s, 4.45, 4.95));
    var k = .5 + .5 * h;
    heart.style.transform = "translateY(" + (tipY - (37.5 + 3.5 * k)).toFixed(2) + "px) scale(" + k.toFixed(3) + ")";
    motto.classList.toggle("is-on", h > .8);

    var idx = Math.round(s);
    if (idx !== activeIdx) {
      activeIdx = idx;
      beats.forEach(function (b, i) { b.classList.toggle("is-active", i === idx); });
    }
  }

  function enableLive() {
    if (live || reduce.matches) return;
    live = true;
    root.classList.add("live");
    measure();
    paint();
  }
  function disableLive() {
    live = false;
    root.classList.remove("live");
    stem.style.strokeDashoffset = "";
    leaves.forEach(function (el) { el.style.strokeDashoffset = ""; el.style.transform = ""; el.style.opacity = ""; });
    heart.style.transform = "";
    beats.forEach(function (b) { b.classList.remove("is-active"); });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      onScrollHeader();
      if (live && storyNear) paint();
      updateDock();
    });
  }
  /* only drive the drawing while the story is on screen */
  var storyNear = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      storyNear = entries[0].isIntersecting;
      if (storyNear && live) paint();
    }, { rootMargin: "200px 0px" }).observe(story);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { if (live) { measure(); paint(); } }, { passive: true });
  window.addEventListener("load", function () { if (live) { measure(); paint(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (live) { measure(); paint(); } });
  reduce.addEventListener && reduce.addEventListener("change", function () { reduce.matches ? disableLive() : enableLive(); });

  /* ---------- draw on view ---------- */
  var drawables = document.querySelectorAll("[data-draw]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: .25 });
    drawables.forEach(function (d) { io.observe(d); });
  } else {
    drawables.forEach(function (d) { d.classList.add("is-in"); });
  }

  /* ---------- sliders ---------- */
  document.querySelectorAll(".slider-ctrl").forEach(function (ctrl) {
    var track = document.getElementById(ctrl.getAttribute("data-for"));
    var items = track.children;
    var prev = ctrl.querySelector('[data-dir="-1"]');
    var next = ctrl.querySelector('[data-dir="1"]');
    var now = ctrl.querySelector(".count b");
    ctrl.querySelector(".count span").textContent = items.length;

    function step() {
      return items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth;
    }
    function update() {
      /* count only the cards that sit wholly inside the track's visible box */
      var n = items.length;
      var box = track.getBoundingClientRect();
      var first = -1, last = -1;
      for (var k = 0; k < n; k++) {
        var r = items[k].getBoundingClientRect();
        if (r.left >= box.left - 2 && r.right <= box.right + 2) { if (first < 0) first = k; last = k; }
      }
      if (first < 0) { first = last = clamp(Math.round(track.scrollLeft / step()), 0, n - 1); }
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      now.textContent = last > first ? (first + 1) + "-" + (last + 1) : String(first + 1);
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = atEnd;
    }
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: reduce.matches ? "auto" : "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: reduce.matches ? "auto" : "smooth" }); });
    track.addEventListener("scroll", function () { requestAnimationFrame(update); }, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
    });

    /* drag to scroll with a mouse */
    var down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
      track.style.scrollSnapType = "none";
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      var i = Math.round(track.scrollLeft / step());
      track.style.scrollSnapType = "";
      track.scrollTo({ left: i * step(), behavior: reduce.matches ? "auto" : "smooth" });
    });
    track.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    window.addEventListener("resize", function () { requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("load", update);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    update();
  });

  /* ---------- WhatsApp builder ---------- */
  var form = document.getElementById("builder");
  var letter = document.getElementById("letter");
  var vmLeaves = document.querySelectorAll(".vm-leaf");

  function val(name) { var el = form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ""; }
  function compose() {
    var m = MSG[lang];
    var name = form.kid.value.trim().replace(/\s+/g, " ").slice(0, 40);
    return m.build(m.branch[val("branch")], m.age[val("age")], m.when[val("when")], name);
  }
  var send = document.getElementById("send");
  var hint = document.getElementById("age-hint");
  var hintSrc = document.getElementById("age-hint-src");
  var fallbackTel = document.getElementById("fallback-tel");
  var TEL = { gg: ["+77014939007", "+7 701 493 90 07"], rem: ["+77751957324", "+7 775 195 73 24"] };
  function renderLetter() {
    if (!form) return;
    var text = compose();
    letter.textContent = text.replace(/(\d)-(\d)/g, "$1\u2011$2"); /* keep "3-5" on one line */
    /* a real link: works in Instagram/2GIS in-app browsers where popups are blocked */
    send.href = waLink(WA[val("branch")], text);
    var tel = TEL[val("branch")];
    fallbackTel.href = "tel:" + tel[0];
    fallbackTel.textContent = tel[1];
    if (val("age")) hint.textContent = "";
    var a = val("age");
    vmLeaves.forEach(function (l) { l.classList.toggle("is-on", l.getAttribute("data-leaf") === a); });
  }
  form.addEventListener("change", renderLetter);
  form.addEventListener("input", renderLetter);
  /* the age is not preselected: ask for it once, then let the parent send without it if they insist */
  var asked = false;
  function needAge(e) {
    if (val("age") || asked) return false;
    e.preventDefault();
    asked = true;
    hint.textContent = hintSrc.textContent;
    var first = form.querySelector('input[name="age"]');
    first.closest("fieldset").scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "center" });
    first.focus({ preventScroll: true });
    return true;
  }
  send.addEventListener("click", needAge);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (needAge(e)) return;
    renderLetter();
    window.location.href = send.href;
  });

  /* "Записаться с ребёнком 3-5 лет" links preselect that age */
  document.querySelectorAll("[data-age]").forEach(function (a) {
    a.addEventListener("click", function () {
      var r = form.querySelector('input[name="age"][value="' + a.getAttribute("data-age") + '"]');
      if (r) { r.checked = true; renderLetter(); }
    });
  });

  /* ---------- go ---------- */
  setLang(lang);
  onScrollHeader();
  updateDock();
  enableLive();
})();
