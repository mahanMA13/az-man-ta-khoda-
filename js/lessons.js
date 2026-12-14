/* =====================================================================
   lessons.js — فهرست درس‌ها، صفحه‌ی هر درس و موتور فعالیت تعاملی
   ===================================================================== */

(function () {
  'use strict';

  const ORD = ['اول', 'دوم', 'سوم', 'چهارم', 'پنجم', 'ششم'];

  /* ================= فهرست درس‌ها ================= */
  function lessonsIndexHTML() {
    const cards = AMT_LESSONS.map(function (L) {
      const p = AMT.getProgress();
      const read = p.read[L.id];
      const act = p.act[L.id];
      return (
        '<article class="card lesson-card reveal">' +
          '<div class="lc-top"><span class="badge-num">' + AMT.toFa(L.id) + '</span>' +
          '<div><div class="lc-num">درس ' + ORD[L.id - 1] + '</div><h3>' + L.title + '</h3></div></div>' +
          '<p>' + L.tagline + '</p>' +
          '<div class="lc-foot"><a class="lc-link" href="#/lesson/' + L.id + '">ورود به درس ' + AMT.icon('arrowL', 15) + '</a>' +
          '<span style="display:flex;gap:10px;">' +
          (act ? '<span class="lc-done">' + AMT.icon('check', 14) + ' فعالیت</span>' : '') +
          (read ? '<span class="lc-done">' + AMT.icon('check', 14) + ' خوانده شد</span>' : '') +
          '</span></div>' +
        '</article>'
      );
    }).join('');

    return (
      '<section class="lesson-hero">' +
        '<div class="container">' +
          '<div class="crumbs" style="color:rgba(255,255,255,.6);"><a href="#/">خانه</a> / درس‌ها</div>' +
          '<div class="lh-kicker"><span class="lh-badge">' + AMT.icon('book', 15) + ' شش درس آموزشی</span></div>' +
          '<h1>شش ایستگاه از سفر یوسف (ع)</h1>' +
          '<p class="lh-tagline">هر درس، بخشی از یک داستان بزرگ است؛ از حسادت برادران تا پیروزی تأمل‌برانگیز. با ترتیب پیش برو تا داستان را کامل بفهمی.</p>' +
          '<div class="lh-meta">' +
            '<span class="chip">۶ درس کامل</span>' +
            '<span class="chip">' + AMT.icon('star', 14) + ' آیات با پیام و مثال</span>' +
            '<span class="chip">' + AMT.icon('game', 14) + ' فعالیت تعاملی هر درس</span>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="section"><div class="container">' +
        '<div class="lesson-grid">' + cards + '</div>' +
        '<div class="text-center" style="margin-top:34px;">' +
          '<a class="btn btn-gold" href="#/quiz">' + AMT.icon('trophy') + ' همه را خواندم؛ برویم سراغ آزمون!</a>' +
        '</div>' +
      '</div></section>'
    );
  }

  /* ================= صفحه‌ی درس ================= */
  function lessonHTML(id) {
    const L = AMT_LESSONS.find((x) => x.id === +id);
    if (!L) return '<div class="container section text-center"><h2>درس یافت نشد</h2><p><a href="#/lessons">بازگشت به فهرست درس‌ها</a></p></div>';

    const p = AMT.getProgress();
    const prev = AMT_LESSONS.find((x) => x.id === L.id - 1);
    const next = AMT_LESSONS.find((x) => x.id === L.id + 1);

    const introParas = L.intro.map((t) => '<p>' + t + '</p>').join('');
    const storyParas = L.story.paras.map((t) => '<p>' + t + '</p>').join('');
    const storyVerses = (L.story.verses || []).map((r) => AMT.verseMini(r)).join('');

    const verseCards = L.verses.map((v) => AMT.verseCard(v.refs, v)).join('');
    const messages = L.messages.map((m, i) =>
      '<div class="msg-item reveal"><span class="mi-num">' + AMT.toFa(i + 1) + '</span>' +
      '<div><h4>' + m.t + '</h4><p>' + m.d + '</p></div></div>'
    ).join('');
    const lifeCards = L.life.map((c) =>
      '<article class="card life-card reveal">' +
        '<span class="lc-scene">' + AMT.icon('heart', 15) + c.scene + '</span>' +
        '<h4>' + c.t + '</h4><p>' + c.d + '</p>' +
        '<span class="lc-lesson">' + AMT.icon('book', 13) + ' ' + c.lesson + '</span>' +
      '</article>'
    ).join('');
    const thinks = L.think.map((t, i) =>
      '<div class="think-item"><span class="ti-icon">' + AMT.icon('bulb', 18) + '</span><p><b>سؤال ' + AMT.toFa(i + 1) + ': </b>' + t + '</p></div>'
    ).join('');

    return (
      /* سربرگ درس */
      '<section class="lesson-hero">' +
        '<div class="container">' +
          '<div class="crumbs" style="color:rgba(255,255,255,.6);"><a href="#/">خانه</a> / <a href="#/lessons">درس‌ها</a> / ' + L.title + '</div>' +
          '<div class="lh-kicker"><span class="lh-badge">درس ' + ORD[L.id - 1] + ' از شش</span></div>' +
          '<h1>' + L.title + '</h1>' +
          '<p class="lh-tagline">' + L.tagline + '</p>' +
          '<div class="lh-meta"><span class="chip">' + AMT.icon('book', 14) + ' داستان حضرت یوسف (ع)</span>' +
          '<span class="chip">' + AMT.icon('star', 14) + ' ' + AMT.toFa(L.verses.length) + ' آیه با پیام آموزشی</span></div>' +
        '</div>' +
      '</section>' +

      '<div class="container" style="margin-top:-34px; position:relative; z-index:5;">' +
        '<div class="meta-grid">' +
          '<div class="card meta-card reveal"><span class="mc-icon">' + AMT.icon('pen', 21) + '</span>' +
            '<div><h3>موضوع اصلی</h3><p>' + L.topic + '</p></div></div>' +
          '<div class="card meta-card reveal"><span class="mc-icon">' + AMT.icon('target', 21) + '</span>' +
            '<div><h3>هدف آموزشی</h3><p>' + L.goal + '</p></div></div>' +
        '</div>' +
      '</div>' +

      /* مقدمه */
      '<section class="section" style="padding-top:34px;"><div class="container" style="max-width:860px;">' +
        '<div class="section-head reveal"><span class="kicker">' + AMT.icon('info', 15) + ' معرفی درس</span><h2>بیا آغاز کنیم</h2></div>' +
        '<div class="card reveal" style="padding:28px 32px;">' + introParas + '</div>' +
      '</div></section>' +

      /* داستان و روایت */
      '<section class="section" style="padding-top:8px;"><div class="container" style="max-width:860px;">' +
        '<div class="section-head reveal"><span class="kicker">' + AMT.icon('compass', 15) + ' داستان و روایت</span><h2>' + L.story.title + '</h2></div>' +
        '<div class="story-panel reveal">' +
          storyParas +
          (storyVerses
            ? '<details class="verse-details" style="margin-top:16px;"><summary>' + AMT.icon('book', 15) + ' دیدن آیات این بخش از داستان</summary>' + storyVerses + '</details>'
            : '') +
        '</div>' +
      '</div></section>' +

      /* آیات قرآن */
      '<section class="section" style="padding-top:8px;"><div class="container" style="max-width:860px;">' +
        '<div class="section-head reveal"><span class="kicker">' + AMT.icon('star', 15) + ' آیات قرآن این درس</span>' +
        '<h2>گنجِ نورِ این ایستگاه</h2><p>متن عربی، ترجمه‌ی معتبر، پیام آیه، ارتباط با درس و یک مثال واقعی از زندگی روزمره.</p></div>' +
        '<div class="reveal" style="display:grid;gap:20px;">' + verseCards + '</div>' +
      '</div></section>' +

      /* پیام‌های تربیتی */
      '<section class="section" style="padding-top:8px;"><div class="container" style="max-width:860px;">' +
        '<div class="section-head reveal"><span class="kicker">' + AMT.icon('bulb', 15) + ' پیام‌های تربیتی</span><h2>چه چیزی یاد گرفتیم؟</h2></div>' +
        '<div class="msg-list">' + messages + '</div>' +
      '</div></section>' +

      /* ارتباط با زندگی امروز */
      '<section class="section" style="padding-top:8px;"><div class="container">' +
        '<div class="section-head reveal"><span class="kicker">' + AMT.icon('heart', 15) + ' ارتباط با زندگی امروز</span><h2>این درس در زندگیِ من</h2><p>موقعیت‌های واقعی نوجوانان در مدرسه، خانه و دوستی‌ها</p></div>' +
        '<div class="life-grid">' + lifeCards + '</div>' +
      '</div></section>' +

      /* فعالیت تعاملی */
      '<section class="section" style="padding-top:8px;"><div class="container">' +
        '<div class="activity-wrap reveal" id="activity-wrap">' + activityIntroHTML(L) + '</div>' +
      '</div></section>' +

      /* بخش تفکر */
      '<section class="section" style="padding-top:8px;"><div class="container" style="max-width:860px;">' +
        '<div class="think-box reveal">' +
          '<h3>' + AMT.icon('bulb', 20) + ' بخش تفکر</h3>' +
          '<div style="margin-top:12px;">' + thinks + '</div>' +
          '<p style="margin:14px 0 0; font-size:.8rem; color:var(--muted);">پاسخ این سؤال‌ها را با دقت فکر کن؛ در کلاس با دوستان و معلمت گفت‌وگو کن.</p>' +
        '</div>' +
      '</div></section>' +

      /* جمع‌بندی */
      '<section class="section" style="padding-top:8px; padding-bottom:40px;"><div class="container" style="max-width:860px;">' +
        '<div class="summary-panel reveal">' +
          '<div class="sp-quote">' + AMT.icon('quote', 22) + ' ' + L.summary.quote + '</div>' +
          '<p class="sp-text"><b>جمع‌بندی درس: </b>' + L.summary.text + '</p>' +
        '</div>' +
        '<div class="lesson-end-nav" style="margin-top:26px;">' +
          '<button id="mark-read" class="btn btn-sm ' + (p.read[L.id] ? 'read-done-btn done' : 'btn-teal') + '">' +
            AMT.icon(p.read[L.id] ? 'check' : 'book', 16) + (p.read[L.id] ? ' این درس را خوانده‌ام' : ' درس را خواندم؛ ثبت کن') +
          '</button>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            (prev ? '<a class="btn btn-sm btn-ghost-dark" href="#/lesson/' + prev.id + '">' + AMT.icon('arrowR', 15) + ' درس ' + ORD[prev.id - 1] + '</a>' : '') +
            (next ? '<a class="btn btn-sm btn-navy" href="#/lesson/' + next.id + '">درس ' + ORD[next.id - 1] + ' ' + AMT.icon('arrowL', 15) + '</a>'
                  : '<a class="btn btn-sm btn-gold" href="#/quiz">' + AMT.icon('trophy', 15) + ' آزمون پایانی</a>') +
          '</div>' +
        '</div>' +
      '</div></section>'
    );
  }

  /* ================= موتور فعالیت تعاملی ================= */
  let ACT = null; /* وضعیت فعالیت جاری */

  function activityIntroHTML(L) {
    const done = AMT.getProgress().act[L.id];
    return (
      '<div class="activity-head">' +
        '<h3>' + AMT.icon('game', 22) + L.activity.title + '</h3>' +
        '<span class="chip">' + L.activity.chip + '</span>' +
        (done ? '<span class="chip">' + AMT.icon('check', 14) + ' بهترین نتیجه: ' + AMT.toFa(done) + '٪</span>' : '') +
      '</div>' +
      '<p class="activity-intro">' + L.activity.intro + '</p>' +
      ((L.activity.evidence || []).length
        ? '<div class="evidence-grid">' + L.activity.evidence.map(function (e) {
            return '<div class="evidence-card"><b>شواهد</b><span>' + e + '</span></div>';
          }).join('') + '</div>'
        : '') +
      '<div id="act-body">' +
        '<div class="text-center" style="margin-top:20px;">' +
          '<button class="btn btn-gold" data-act-start>' + AMT.icon('game', 17) + (done ? ' تلاش دوباره' : ' شروع فعالیت') + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function fbClass(s) { return s >= 2 ? 'good' : (s === 1 ? 'mid' : 'bad'); }
  function fbIcon(s) { return s >= 2 ? 'check' : (s === 1 ? 'info' : 'x'); }

  function actStepHTML() {
    const a = ACT.lesson.activity;
    const st = a.steps[ACT.i];
    const n = a.steps.length;
    const pct = Math.round((ACT.i / n) * 100);
    let opts = st.opts.map(function (o, oi) {
      let cls = 'act-opt';
      if (ACT.answered) {
        if (oi === ACT.chosen) cls += (o.s >= 2 ? ' correct' : ' wrong');
        else if (o.s >= 2) cls += ' correct';
      }
      return '<button class="' + cls + '" data-act-opt="' + oi + '" ' + (ACT.answered ? 'disabled' : '') + '>' +
        '<span style="font-weight:900; color:var(--gold-300); margin-inline-end:8px;">' + AMT.toFa(oi + 1) + '.</span>' + o.t + '</button>';
    }).join('');
    let fb = '';
    if (ACT.answered) {
      const o = st.opts[ACT.chosen];
      fb = '<div class="act-fb ' + fbClass(o.s) + '">' + AMT.icon(fbIcon(o.s), 16) + ' <b>' + o.fb + '</b></div>';
    }
    const btnLabel = ACT.i === n - 1 ? 'دیدن نتیجه' : 'گام بعدی';
    return (
      '<div class="act-step">' +
        '<div class="act-progress"><span>گام ' + AMT.toFa(ACT.i + 1) + ' از ' + AMT.toFa(n) + '</span>' +
        '<span class="apb"><i style="width:' + pct + '%"></i></span>' +
        '<span>امتیاز: ' + AMT.toFa(ACT.score) + '</span></div>' +
        '<div class="act-q"><h4>' + AMT.icon('bulb', 17) + ' ' + st.q + '</h4>' + (st.text ? '<p>' + st.text + '</p>' : '') + '</div>' +
        '<div class="act-opts">' + opts + '</div>' +
        fb +
        (ACT.answered
          ? '<div class="act-actions"><button class="btn btn-gold btn-sm" data-act-next>' + btnLabel + ' ' + AMT.icon('arrowL', 15) + '</button></div>'
          : '') +
      '</div>'
    );
  }

  function actResultHTML() {
    const a = ACT.lesson.activity;
    const n = a.steps.length;
    const max = n * 2;
    const pct = Math.round((ACT.score / max) * 100);
    let msg;
    if (pct >= 90) msg = 'فوق‌العاده! درس‌های این ایستگاه را کاملاً درونی کرده‌ای.';
    else if (pct >= 70) msg = 'خیلی خوب بود؛ فقط چند نکته را دوباره مرور کن.';
    else if (pct >= 40) msg = 'خوب شروع کردی؛ یک مرور دیگر روی آیات و پیام‌ها کمک می‌کند.';
    else msg = 'نگران نباش؛ دوباره متن درس را بخوان و برگرد. یادگیری یک مسیر است!';

    return (
      '<div class="act-step">' +
        '<div class="act-score">' +
          '<b>' + AMT.toFa(ACT.score) + ' / ' + AMT.toFa(max) + '</b>' +
          '<p>' + msg + ' (امتیاز: ' + AMT.toFa(pct) + '٪)</p>' +
        '</div>' +
        '<p style="margin-top:16px; font-size:.9rem; color:rgba(255,255,255,.85); line-height:2;">' + a.outro + '</p>' +
        '<div class="act-actions">' +
          '<button class="btn btn-ghost btn-sm" data-act-retry>' + AMT.icon('refresh', 15) + ' تلاش دوباره</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderActBody() {
    const body = document.getElementById('act-body');
    if (!body) return;
    body.innerHTML = ACT.done ? actResultHTML() : actStepHTML();
  }

  function startActivity(L) {
    ACT = { lesson: L, i: 0, score: 0, chosen: 0, answered: false, done: false };
    renderActBody();
  }

  function finishActivity() {
    ACT.done = true;
    const a = ACT.lesson.activity;
    const pct = Math.round((ACT.score / (a.steps.length * 2)) * 100);
    const p = AMT.getProgress();
    const prevBest = p.act[ACT.lesson.id] || 0;
    p.act[ACT.lesson.id] = Math.max(prevBest, pct);
    AMT.saveProgress(p);
    if (pct >= 80) AMT.confetti(30);
    AMT.toast('فعالیت ثبت شد — نتیجه: ' + AMT.toFa(pct) + '٪');
    renderActBody();
  }

  function bindActivity(L) {
    const wrap = document.getElementById('activity-wrap');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      const start = e.target.closest('[data-act-start]');
      const opt = e.target.closest('[data-act-opt]');
      const next = e.target.closest('[data-act-next]');
      const retry = e.target.closest('[data-act-retry]');
      if (start) { startActivity(L); return; }
      if (opt && !ACT.done && !ACT.answered) {
        const oi = +opt.dataset.actOpt;
        const st = ACT.lesson.activity.steps[ACT.i];
        ACT.chosen = oi;
        ACT.answered = true;
        ACT.score += st.opts[oi].s;
        renderActBody();
        return;
      }
      if (next && ACT.answered) {
        if (ACT.i === ACT.lesson.activity.steps.length - 1) { finishActivity(); }
        else { ACT.i++; ACT.answered = false; renderActBody(); }
        return;
      }
      if (retry) { startRetry(); }
    });

    function startRetry() {
      ACT = { lesson: L, i: 0, score: 0, chosen: 0, answered: false, done: false };
      renderActBody();
    }
  }

  /* ================= اتصال صفحه‌ی درس ================= */
  function lessonBind() {
    const L = currentLesson;
    if (!L) return;
    const markBtn = document.getElementById('mark-read');
    if (markBtn) {
      markBtn.addEventListener('click', function () {
        const p = AMT.getProgress();
        const wasRead = !!p.read[L.id];
        if (wasRead) { delete p.read[L.id]; AMT.toast('علامتِ «خوانده شد» برداشته شد'); }
        else { p.read[L.id] = true; AMT.toast('درس ' + ORD[L.id - 1] + ' به پیشرفت شما اضافه شد'); }
        AMT.saveProgress(p);
        AMT.render();
      });
    }
    bindActivity(L);
  }

  let currentLesson = null;

  AMT.registerPage('lessons', { html: lessonsIndexHTML, bind: function () { AMT.setupReveals && AMT.setupReveals(); } });
  AMT.registerPage('lesson', {
    html: function (id) { currentLesson = AMT_LESSONS.find((x) => x.id === +id) || null; return lessonHTML(id); },
    bind: lessonBind
  });

  /* دسترسی برای روتر (برای اطمینان از اجرای reveal) */
  window.AMT.setupReveals = window.AMT.setupReveals || function () {};
})();
