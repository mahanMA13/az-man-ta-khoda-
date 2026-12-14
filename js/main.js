/* =====================================================================
   main.js — هسته‌ی سایت «از من تا خدا»
   روتر صفحات (بدون وابستگی به کتابخانه‌ی خارجی)، ناوبری،
   ذخیره‌ی پیشرفت با LocalStorage، ابزارهای مشترک رندر
   ===================================================================== */

window.AMT = (function () {
  'use strict';

  /* ---------- ابزارهای عمومی ---------- */
  const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toFa = (n) => String(n).replace(/\d/g, (d) => FA_DIGITS[+d]);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ---------- آیکون‌های SVG (بدون فایل خارجی) ---------- */
  const ICONS = {
    book: '<path d="M12 5.6C10 4.1 7.6 3.6 4.6 3.9v13.8c3-.3 5.4.2 7.4 1.7 2-1.5 4.4-2 7.4-1.7V3.9C16.4 3.6 14 4.1 12 5.6Z"/><path d="M12 5.6v13.8"/>',
    star: '<path d="M12 3.5l2.5 5.4 5.9.9-4.3 4.2 1.1 5.9-5.2-2.9-5.2 2.9 1.1-5.9L3.6 9.8l5.9-.9z"/>',
    bulb: '<path d="M9.3 17.3a5.8 5.8 0 1 1 5.4 0"/><path d="M9.3 17.3h5.4M10.2 20.3h3.6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.3 5.1-5.1 2.3 2.3-5.1z"/>',
    heart: '<path d="M12 20.2S5 15.8 3.2 11.2A4.9 4.9 0 0 1 12 7.5a4.9 4.9 0 0 1 8.8 3.7C19 15.8 12 20.2 12 20.2Z"/>',
    trophy: '<path d="M8 21h8M12 17.2V21M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4.2a2.9 2.9 0 0 0 2.9 2.9M17 6h2.8a2.9 2.9 0 0 1-2.9 2.9"/>',
    game: '<rect x="3" y="8" width="18" height="10" rx="4.5"/><path d="M8.2 12v2.4M7 13.2h2.4M15.4 12.2h.01M17.6 14.2h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.2V12l3.4 2"/>',
    refresh: '<path d="M19.8 12a7.8 7.8 0 1 1-2.3-5.5"/><path d="M20 3.6v4h-4"/>',
    check: '<path d="M5 12.5l4.4 4.4L19 7.2"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrowL: '<path d="M19 12H5M11.5 5.5L5 12l6.5 6.5"/>',
    arrowR: '<path d="M5 12h14M12.5 5.5L19 12l-6.5 6.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.2 20.2l-4.3-4.3"/>',
    quote: '<path d="M6.2 14.2c0-4 2.4-6.6 6-7.2l.7 1.9c-2.4.7-3.4 1.7-3.8 3.4H12v5.8H6.2v-3.9ZM15 14.2c0-4 2.4-6.6 6-7.2l.7 1.9c-2.4.7-3.4 1.7-3.8 3.4h2.9v5.8H15v-3.9Z" fill="currentColor" stroke="none"/>',
    grad: '<path d="M12 4 2.6 8.6 12 13.2l9.4-4.6L12 4Z"/><path d="M6.6 10.8v4.1c0 1.7 2.4 3.1 5.4 3.1s5.4-1.4 5.4-3.1v-4.1M20.6 9.2v4.6"/>',
    chev: '<path d="M6 9.5l6 6 6-6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
    pen: '<path d="M4.2 19.8l.9-3.8L16.4 4.7a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.4 6.7l2.9 2.9"/>',
    shield: '<path d="M12 3.2l7.3 2.7v5.3c0 4.6-3.1 8.1-7.3 9.6-4.2-1.5-7.3-5-7.3-9.6V5.9L12 3.2Z"/><path d="M9.1 12l2 2 3.8-4"/>',
    users: '<circle cx="9" cy="8.6" r="3.4"/><path d="M2.7 19.8a6.3 6.3 0 0 1 12.6 0"/><path d="M16 5.7a3.4 3.4 0 0 1 0 6.6M17.6 13.9a6.3 6.3 0 0 1 3.7 5.9"/>',
    moon: '<path d="M20 13.6A8.2 8.2 0 1 1 10.4 4a6.6 6.6 0 0 0 9.6 9.6Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11.2v5.4"/>',
    layers: '<path d="M12 3.6l8.8 4.9L12 13.4 3.2 8.5 12 3.6Z"/><path d="M4.4 13.6L12 17.8l7.6-4.2"/>',
    home: '<path d="M4 11l8-7 8 7"/><path d="M6 9.6V20h12V9.6M10 20v-6h4v6"/>'
  };
  function icon(name, size) {
    const s = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.star) + '</svg>';
  }

  /* ---------- ذخیره‌سازی پیشرفت (LocalStorage) ---------- */
  const STORE_KEY = 'amt_progress_v1';
  function defaultProgress() {
    return { read: {}, act: {}, quiz: { best: null, plays: 0 }, games: { g1: null, g2: null, g3: null } };
  }
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultProgress();
      const p = JSON.parse(raw);
      const d = defaultProgress();
      return {
        read: p.read || d.read,
        act: p.act || d.act,
        quiz: Object.assign(d.quiz, p.quiz || {}),
        games: Object.assign(d.games, p.games || {})
      };
    } catch (e) { return defaultProgress(); }
  }
  function saveProgress(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) { /* حالت خصوصی مرورگر */ }
  }
  let PROGRESS = loadProgress();
  function getProgress() { return PROGRESS; }
  function resetProgress() { PROGRESS = defaultProgress(); saveProgress(PROGRESS); }
  function overallPercent() {
    const readCount = Object.keys(PROGRESS.read).length;
    const actCount = Object.keys(PROGRESS.act).length;
    const gamesDone = Object.keys(PROGRESS.games).filter((k) => PROGRESS.games[k] !== null && PROGRESS.games[k] !== undefined).length;
    const quizBest = PROGRESS.quiz.best || 0;
    return Math.round((readCount / 6) * 40 + (actCount / 6) * 20 + quizBest * 0.2 + (gamesDone / 3) * 20);
  }

  /* ---------- ابزار آیات ---------- */
  function verse(ref) { return AMT_VERSES[ref] || null; }
  function ayahBadge(n) { return '<span class="ayah-badge">﴿' + toFa(n) + '﴾</span>'; }
  function refLabel(refs) {
    const vs = refs.map((r) => verse(r)).filter(Boolean);
    if (!vs.length) return '';
    if (vs.length === 1) return 'سوره ' + vs[0].s + '، آیه ' + toFa(vs[0].a);
    return 'سوره ' + vs[0].s + '، آیات ' + vs.map((v) => toFa(v.a)).join(' و ');
  }
  function simpleRefLabel(ref) {
    const v = verse(ref);
    if (!v) return '';
    return 'سوره ' + v.s + '، آیه ' + toFa(v.a);
  }
  /* بلوک کامل آیه برای صفحه‌ی درس‌ها */
  function verseCard(refs, opts) {
    opts = opts || {};
    const v0 = verse(refs[0]);
    if (!v0) return '';
    let label = refs.length === 1
      ? 'سوره ' + v0.s + ' — آیه ' + toFa(v0.a)
      : 'سوره ' + v0.s + ' — آیات ' + refs.map((r) => toFa(verse(r).a)).join(' و ');
    let ar = '';
    refs.forEach((r) => {
      const v = verse(r);
      ar += '<p class="verse-ar">' + v.ar + ayahBadge(v.a) + '</p>';
    });
    return (
      '<article class="verse-block reveal">' +
        '<div class="verse-head"><span class="verse-ref">' + icon('book', 15) + label + '</span></div>' +
        ar +
        '<p class="verse-tr"><b>ترجمه: </b>' + v0.tr + '</p>' +
        (opts.msg ? '<div class="verse-extra">' +
          '<div class="verse-msg"><b>پیام آیه:</b><span>' + opts.msg + '</span></div>' +
          '<div class="verse-life"><b>مثال از زندگی روزمره:</b><span>' + opts.life + '</span></div>' +
          '<div class="verse-link"><b>ارتباط با موضوع درس:</b><span>' + opts.link + '</span></div>' +
        '</div>' : '') +
      '</article>'
    );
  }
  /* آیه‌ی کوتاه برای تایم‌لاین و بنرها */
  function verseMini(ref) {
    const v = verse(ref);
    if (!v) return '';
    return (
      '<div class="tl-verse">' +
        '<div class="t-ar">' + v.ar + ayahBadge(v.a) + '</div>' +
        '<div class="t-tr">' + v.tr + ' <b>(' + simpleRefLabel(ref) + ')</b></div>' +
      '</div>'
    );
  }

  /* ---------- اعلان، اسکرول، افکت‌ها ---------- */
  let toastTimer = null;
  function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  let revealObserver = null;
  function setupReveals() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => revealObserver.observe(el));
  }

  function makeStars(container, n) {
    if (!container) return;
    let html = '';
    for (let i = 0; i < (n || 70); i++) {
      const size = (Math.random() * 2.2 + 0.8).toFixed(1);
      const left = (Math.random() * 100).toFixed(1);
      const top = (Math.random() * 100).toFixed(1);
      const dur = (Math.random() * 3 + 2).toFixed(1);
      const delay = (Math.random() * 3).toFixed(1);
      html += '<span class="star-dot" style="width:' + size + 'px;height:' + size + 'px;left:' + left + '%;top:' + top + '%;--dur:' + dur + 's;--delay:' + delay + 's;"></span>';
    }
    container.innerHTML = html;
  }

  function confetti(count) {
    const colors = ['#E7C86E', '#C9A24B', '#14A79B', '#0E8F86', '#F3DEA6', '#FFFDF7'];
    const box = document.createElement('div');
    box.className = 'confetti-box';
    for (let i = 0; i < (count || 46); i++) {
      const p = document.createElement('i');
      p.className = 'confetti-piece';
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--d', (Math.random() * 1.6 + 2.2) + 's');
      p.style.setProperty('--dl', (Math.random() * 0.9) + 's');
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 4200);
  }

  /* ---------- صفحات (ثبت‌شده توسط ماژول‌ها) ---------- */
  const pages = {};
  function registerPage(name, mod) { pages[name] = mod; }

  /* ---------- روتر ---------- */
  function parseHash() {
    const h = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    if (!parts.length) return { page: 'home', param: null };
    const map = { '': 'home' };
    const page = parts[0];
    const param = parts[1] || null;
    if (pages[page]) return { page: page, param: param };
    if (page === 'lesson' && param && pages['lesson']) return { page: 'lesson', param: param };
    return { page: 'home', param: null };
  }

  function setActiveNav(page) {
    const routeMap = { lesson: 'lessons', home: 'home' };
    const active = routeMap[page] || page;
    document.querySelectorAll('#main-nav a').forEach((a) => {
      a.classList.toggle('active', a.dataset.route === active);
    });
  }

  function render() {
    const { page, param } = parseHash();
    const mod = pages[page];
    const app = document.getElementById('app');
    document.body.classList.remove('nav-open');
    const btn = document.getElementById('nav-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (!mod || !mod.html) {
      app.innerHTML = '<div class="container section text-center"><h2>صفحه‌ی موردنظر یافت نشد</h2><p><a href="#/">بازگشت به خانه</a></p></div>';
      return;
    }
    app.innerHTML = '<div class="page-enter">' + mod.html(param) + '</div>';
    if (mod.bind) mod.bind(app);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveNav(page);
    setupReveals();
  }

  /* ---------- صفحه‌ی خانه ---------- */
  function homeHTML() {
    const p = PROGRESS;
    const readCount = Object.keys(p.read).length;
    const actCount = Object.keys(p.act).length;
    const gamesDone = Object.keys(p.games).filter((k) => p.games[k] !== null).length;
    const quizBest = p.quiz.best;

    const features = [
      { ic: 'star', t: 'گنجینه‌ی نور', d: 'بیش از ۵۰ آیه با ترجمه، دسته‌بندی موضوعی و جست‌وجو', href: '#/verses' },
      { ic: 'compass', t: 'تایم‌لاین داستان', d: 'هشت ایستگاه از حسادت برادران تا پیروزی اخلاقی', href: '#/story' },
      { ic: 'trophy', t: 'آزمون هوشمند', d: AMT.toFa(AMT_QUIZ.length) + ' سؤال مفهومی با زمان‌سنج اختیاری و توضیح پاسخ‌ها', href: '#/quiz' },
      { ic: 'game', t: 'بازی‌های آموزشی', d: 'سه بازی تعاملی با امتیازدهی واقعی', href: '#/games' }
    ];

    const lessonCards = AMT_LESSONS.map((L) => {
      const done = p.read[L.id] ? '<span class="lc-done">' + icon('check', 14) + ' خوانده شد</span>' : '';
      const actDone = p.act[L.id] ? '<span class="lc-done">' + icon('check', 14) + ' فعالیت</span>' : '';
      return (
        '<article class="card lesson-card reveal">' +
          '<div class="lc-top"><span class="badge-num">' + toFa(L.id) + '</span>' +
          '<div><div class="lc-num">درس ' + toFa(L.id) + '</div><h3>' + L.title + '</h3></div></div>' +
          '<p>' + L.tagline + '</p>' +
          '<div class="lc-foot"><a class="lc-link" href="#/lesson/' + L.id + '">ورود به درس ' + icon('arrowL', 15) + '</a>' +
          '<span style="display:flex;gap:10px;">' + actDone + done + '</span></div>' +
        '</article>'
      );
    }).join('');

    return (
      /* ---- هیرو ---- */
      '<section class="hero">' +
        '<div class="stars-layer" id="stars-layer"></div>' +
        '<div class="container hero-inner">' +
          '<div class="hero-kicker">' + icon('star', 15) + ' پروژه‌ی دانش‌آموزی کلاس تربیت دینی — پایه نهم</div>' +
          '<h1>از من تا خدا</h1>' +
          '<p class="hero-slogan">گاهی برای پیدا کردن راه خدا، کافی است کمی عمیق‌تر به خودمان نگاه کنیم.</p>' +
          '<div class="hero-ctas">' +
            '<a class="btn btn-gold btn-lg" href="#/lessons">' + icon('book') + ' شروع سفر آموزشی</a>' +
            '<a class="btn btn-ghost btn-lg" href="#/verses">' + icon('star') + ' ورود به دنیای آیات</a>' +
            '<a class="btn btn-ghost btn-lg" href="#/quiz">' + icon('trophy') + ' شرکت در آزمون</a>' +
          '</div>' +
          '<div class="identity-card">' +
            '<h3>' + icon('info', 17) + ' شناسنامه‌ی پروژه</h3>' +
            '<ul>' +
              '<li><span>نام پروژه:</span> از من تا خدا</li>' +
              '<li><span>زیرعنوان:</span> سفری از شناخت خویشتن تا شناخت پروردگار</li>' +
              '<li><span>سازنده:</span> ماهان شریفی</li>' +
              '<li><span>معلم مربوطه:</span> جناب آقای صحرایی</li>' +
              '<li><span>درس:</span> از من تا خدا (تربیت دینی)</li>' +
              '<li><span>پایه تحصیلی:</span> نهم</li>' +
              '<li><span>محدوده مطالب:</span> درس اول تا پایان درس ششم</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="hero-scroll-cue"><span>به پایین بروید</span>' + icon('chev', 20) + '</div>' +
      '</section>' +

      /* ---- ویژگی‌ها ---- */
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head reveal"><span class="kicker">' + icon('layers', 15) + ' بخش‌های سایت</span>' +
          '<h2>نقشه‌ی سفر شما</h2><p>هیچ بخشی فقط نمایشی نیست؛ همه‌ی منوها و دکمه‌ها واقعاً کار می‌کنند.</p>' +
          '<div class="ornament"><i></i><b></b><i></i></div></div>' +
          '<div class="feature-grid">' +
            features.map((f) => '<a class="card feature-tile reveal" href="' + f.href + '"><span class="ft-icon">' + icon(f.ic, 24) + '</span><h3>' + f.t + '</h3><p>' + f.d + '</p></a>').join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      /* ---- درس‌ها ---- */
      '<section class="section" style="padding-top:14px;">' +
        '<div class="container">' +
          '<div class="section-head reveal"><span class="kicker">' + icon('book', 15) + ' شش درس آموزشی</span>' +
          '<h2>سفر با حضرت یوسف (ع)</h2><p>از آغاز ماجرا تا پیروزی تأمل‌برانگیز؛ هر درس، یک ایستگاه از این مسیر است.</p>' +
          '<div class="ornament"><i></i><b></b><i></i></div></div>' +
          '<div class="lesson-grid">' + lessonCards + '</div>' +
        '</div>' +
      '</section>' +

      /* ---- پیشرفت ---- */
      '<section class="section" style="padding-top:6px;">' +
        '<div class="container"><div class="progress-strip reveal">' +
          '<div><h3>' + icon('compass', 18) + ' مسیر پیشرفت من</h3>' +
          '<div class="progress-bar-wrap"><i class="progress-bar-fill" id="home-progress-fill" style="width:' + overallPercent() + '%"></i></div>' +
          '<div class="progress-meta">' + toFa(readCount) + ' درس از ۶ درس خوانده شده · ' + toFa(actCount) + ' فعالیت انجام شده · ' +
          (quizBest !== null ? 'بهترین نمره‌ی آزمون: ' + toFa(quizBest) + '٪' : 'آزمون هنوز داده نشده') + '</div></div>' +
          '<div class="progress-stats">' +
            '<div class="pstat"><b>' + toFa(readCount) + '/۶</b><span>درس‌های خوانده‌شده</span></div>' +
            '<div class="pstat"><b>' + toFa(gamesDone) + '/۳</b><span>بازی‌های انجام‌شده</span></div>' +
            '<div class="pstat"><b>' + (quizBest !== null ? toFa(quizBest) + '٪' : '—') + '</b><span>بهترین آزمون</span></div>' +
          '</div>' +
        '</div></div>' +
      '</section>'
    );
  }

  const homeMod = { html: homeHTML, bind: function () { makeStars(document.getElementById('stars-layer'), 80); } };
  registerPage('home', homeMod);
  registerPage('about', {
    html: aboutHTML,
    bind: function () {
      const btn = document.getElementById('reset-progress');
      if (btn) btn.addEventListener('click', function () {
        if (confirm('همه‌ی پیشرفت شما (درس‌ها، آزمون و بازی‌ها) پاک شود؟')) {
          resetProgress();
          toast('پیشرفت با موفقیت پاک شد');
          render();
        }
      });
    }
  });

  function aboutHTML() {
    return (
      '<section class="section">' +
        '<div class="container" style="max-width:960px;">' +
          '<div class="section-head reveal"><span class="kicker">' + icon('info', 15) + ' درباره‌ی پروژه</span>' +
          '<h2>این وب‌سایت چگونه ساخته شد؟</h2><div class="ornament"><i></i><b></b><i></i></div></div>' +
          '<div class="about-hero-card reveal">' +
            '<h2>از من تا خدا</h2>' +
            '<p>سفری از شناخت خویشتن تا شناخت پروردگار</p>' +
            '<p>این وب‌سایت با هدف ارائه‌ی خلاقانه و تعاملی مفاهیم شش درس نخست کتاب «از من تا خدا»، پایه‌ی نهم، طراحی و توسعه داده شده است. در این پروژه تلاش شده است مفاهیم تربیتی کتاب با آیات قرآن، داستان حضرت یوسف (ع)، مثال‌های زندگی روزمره و فعالیت‌های آموزشی ترکیب شوند.</p>' +
            '<div class="about-id-grid">' +
              '<div class="about-id-item"><span>سازنده:</span> ماهان شریفی</div>' +
              '<div class="about-id-item"><span>معلم مربوطه:</span> جناب آقای صحرایی</div>' +
              '<div class="about-id-item"><span>درس:</span> از من تا خدا (تربیت دینی)</div>' +
              '<div class="about-id-item"><span>پایه تحصیلی:</span> نهم</div>' +
              '<div class="about-id-item"><span>محدوده مطالب:</span> درس اول تا پایان درس ششم</div>' +
              '<div class="about-id-item"><span>محور محتوا:</span> داستان حضرت یوسف (ع)</div>' +
            '</div>' +
          '</div>' +
          '<div class="about-cols">' +
            '<div class="card about-card reveal">' +
              '<h3>' + icon('book', 20) + ' ویژگی‌های محتوایی</h3>' +
              '<ul>' +
                '<li>پوشش کامل شش درس نخست کتاب؛ هیچ محتوایی از درس هفتم به بعد در سایت وجود ندارد.</li>' +
                '<li>همه‌ی آیات با آدرس دقیق سوره و شماره‌ی آیه و متن عربیِ رسم‌الخط عثمانی درج شده‌اند.</li>' +
                '<li>ترجمه‌ی فارسی آیات از استاد ناصر مکارم شیرازی (تفسیر نمونه) استفاده شده است.</li>' +
                '<li>برای هر آیه، پیام اصلی، ارتباط با درس و مثال زندگی روزمره ارائه شده است.</li>' +
                '<li>تفکیک روشن میان متن قرآن، ترجمه، پیام تربیتی و برداشت آموزشی.</li>' +
              '</ul>' +
            '</div>' +
            '<div class="card about-card reveal">' +
              '<h3>' + icon('layers', 20) + ' ویژگی‌های فنی</h3>' +
              '<ul>' +
                '<li>HTML5 + CSS3 + جاوااسکریپت خام (بدون هیچ فریم‌ورک)</li>' +
                '<li>بدون نیاز به اینترنت؛ فونت‌ها و تصاویر به‌صورت محلی بارگذاری می‌شوند</li>' +
                '<li>طراحی کاملاً واکنش‌گرا برای موبایل، تبلت و رایانه</li>' +
                '<li>ذخیره‌ی پیشرفت کاربر با LocalStorage مرورگر</li>' +
                '<li>مناسب انتشار مستقیم روی GitHub Pages</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="reset-zone reveal"><button id="reset-progress" class="btn btn-ghost-dark">' + icon('refresh', 17) + ' پاک کردن پیشرفت من در سایت</button></div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ---------- راه‌اندازی ---------- */
  function init() {
    /* منوی موبایل */
    const toggle = document.getElementById('nav-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        const open = document.body.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    /* بستن منو با کلیک روی لینک‌ها */
    document.querySelectorAll('#main-nav a, .footer-links a').forEach((a) => {
      a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    });

    /* پیشرفت اسکرول و دکمه‌ی بازگشت به بالا */
    const bar = document.getElementById('scroll-progress');
    const top = document.getElementById('to-top');
    window.addEventListener('scroll', function () {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      if (top) top.classList.toggle('show', y > 600);
    }, { passive: true });
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    /* روتر */
    window.addEventListener('hashchange', render);
    render();
  }

  /* ---------- API عمومی ---------- */
  return {
    init, render, icon, toFa, shuffle, toast, confetti,
    verse, verseCard, verseMini, simpleRefLabel, ayahBadge,
    getProgress, saveProgress, resetProgress, overallPercent,
    pages, registerPage, makeStars
  };
})();
