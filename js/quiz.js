/* =====================================================================
   quiz.js — آزمون تعاملی هوشمند
   ۲۴ سؤال مفهومی، ترتیب تصادفی، زمان‌سنج اختیاری،
   نتیجه با درصد، توضیح پاسخ‌ها و امکان تلاش مجدد
   ===================================================================== */

(function () {
  'use strict';

  const QUIZ_SECONDS = 15 * 60; /* زمان‌سنج اختیاری: ۱۵ دقیقه */
  let S = null; /* وضعیت آزمون جاری */

  function bestScore() { return AMT.getProgress().quiz.best; }

  /* ---------- صفحه‌ی شروع ---------- */
  function startHTML() {
    const best = bestScore();
    const plays = AMT.getProgress().quiz.plays || 0;
    return (
      '<div class="card quiz-start">' +
        '<div class="text-center">' + AMT.icon('trophy', 44) + '</div>' +
        '<h2>آزمون تعاملی شش درس</h2>' +
        '<p>' + AMT.toFa(AMT_QUIZ.length) + ' سؤال مفهومی از هر شش درس؛ ترتیب سؤال‌ها و گزینه‌ها در هر بارِ آزمون تصادفی است. پاسخ‌ها همراه با توضیحِ درستی و نادرستیِ گزینه‌ها نمایش داده می‌شوند.</p>' +
        '<div class="quiz-info-row">' +
          '<span class="chip chip-teal">' + AMT.icon('book', 14) + ' پوشش کامل شش درس</span>' +
          '<span class="chip chip-navy">' + AMT.icon('bulb', 14) + ' سؤال‌های مفهومی، نه حفظی</span>' +
          (best !== null ? '<span class="chip">' + AMT.icon('star', 14) + ' بهترین نتیجه تاکنون: ' + AMT.toFa(best) + '٪</span>' : '') +
          (plays ? '<span class="chip chip-teal">تعداد آزمون‌های داده‌شده: ' + AMT.toFa(plays) + '</span>' : '') +
        '</div>' +
        '<div class="quiz-info-row" id="timer-toggle-row">' +
          '<button class="quiz-opt-toggle" data-timer="free">' + AMT.icon('clock', 16) + ' بدون زمان‌سنج (آرام و بدون استرس)</button>' +
          '<button class="quiz-opt-toggle active" data-timer="timer">' + AMT.icon('clock', 16) + ' با زمان‌سنج ۱۵ دقیقه‌ای</button>' +
        '</div>' +
        '<button class="btn btn-gold btn-lg" id="quiz-start-btn">' + AMT.icon('target', 18) + ' شروع آزمون</button>' +
        '<p style="font-size:.8rem; margin-top:14px; color:var(--muted);">بهترین نتیجه‌ی تو در سایت ذخیره می‌شود و در صفحه‌ی اصلی نمایش داده می‌شود.</p>' +
      '</div>'
    );
  }

  /* ---------- نمای سؤال ---------- */
  function questionHTML() {
    const q = S.list[S.i];
    const pct = Math.round((S.i / S.list.length) * 100);
    const low = S.tLeft !== null && S.tLeft < 120;
    const timerBox = S.tLeft !== null
      ? '<span class="quiz-timer' + (low ? ' low' : '') + '">' + AMT.icon('clock', 15) + ' ' + fmtTime(S.tLeft) + '</span>'
      : '';
    let opts = q.view.map(function (o, oi) {
      let cls = 'quiz-opt';
      if (S.picked === oi) cls += ' selected';
      if (S.revealed) {
        if (o.correct) cls += ' is-correct';
        else if (oi === S.picked) cls += ' is-wrong';
      }
      return '<button class="' + cls + '" data-quiz-opt="' + oi + '" ' + (S.revealed ? 'disabled' : '') + '>' +
        '<span class="qo-letter">' + AMT.toFa(oi + 1) + '</span><span>' + o.t + '</span></button>';
    }).join('');
    const fb = S.revealed ? '<div class="act-fb good" style="margin-top:14px; color:#33445C; background:rgba(20,167,155,.08); border-color:rgba(20,167,155,.35);">' +
      AMT.icon('bulb', 16) + ' <b style="color:var(--teal-600);">توضیح: </b>' + q.why + '</div>' : '';
    const nextLabel = S.i === S.list.length - 1 ? 'پایان آزمون و دیدن نتیجه' : 'سؤال بعدی';
    return (
      '<div class="card quiz-qcard">' +
        '<div class="quiz-qtop">' +
          '<span class="quiz-qlabel">درس ' + AMT.toFa(q.lesson) + ' — سؤال ' + AMT.toFa(S.i + 1) + ' از ' + AMT.toFa(S.list.length) + '</span>' +
          timerBox +
        '</div>' +
        '<div class="quiz-progress"><i style="width:' + pct + '%"></i></div>' +
        '<div class="quiz-question"><h3>' + q.q + '</h3><div class="quiz-opts">' + opts + '</div></div>' +
        fb +
        '<div class="quiz-actions">' +
          '<button class="btn btn-ghost-dark btn-sm" data-quiz-quit>' + AMT.icon('x', 15) + ' انصراف از آزمون</button>' +
          (S.revealed
            ? '<button class="btn btn-gold" data-quiz-next>' + nextLabel + ' ' + AMT.icon('arrowL', 16) + '</button>'
            : '<button class="btn btn-teal" data-quiz-reveal' + (S.picked === null ? ' disabled' : '') + '>' + AMT.icon('check', 16) + ' بررسی پاسخ</button>') +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- نمای نتیجه ---------- */
  function resultHTML() {
    const correct = S.list.filter(function (q, i) { return S.answerIdx[i] === q.correctIdx; }).length;
    const total = S.list.length;
    const pct = Math.round((correct / total) * 100);
    let msg;
    if (pct >= 90) msg = 'فوق‌العاده! تو سفیرِ واقعیِ این شش درس هستی.';
    else if (pct >= 75) msg = 'آفرین! تسلطت خیلی خوب است؛ فقط چند نکته را مرور کن.';
    else if (pct >= 50) msg = 'خوب پیش رفتی؛ درس‌هایی که اشتباه داشتی را دوباره بخوان.';
    else msg = 'نمایش خوبی برای شروع بود؛ درس‌ها را با آرامش بخوان و دوباره بیا. یادگیری، سفر است!';

    const review = S.list.map(function (q, i) {
      const picked = S.answerIdx[i];
      const ok = picked === q.correctIdx;
      const wrongList = q.view
        .filter(function (o) { return !o.correct; })
        .map(function (o) { return '<div class="ri-line ri-wrong">' + AMT.icon('x', 13) + ' ' + o.t + ' <b>— ' + o.reason + '</b></div>'; })
        .join('');
      return (
        '<div class="card review-item">' +
          '<div class="ri-q">' + AMT.toFa(i + 1) + '. ' + q.q + ' <span class="chip chip-navy" style="margin-inline-start:6px;">درس ' + AMT.toFa(q.lesson) + '</span></div>' +
          '<div class="ri-line ' + (ok ? 'ri-correct' : 'ri-wrong') + '">' + (ok ? AMT.icon('check', 13) + ' پاسخِ درستِ تو: ' : AMT.icon('x', 13) + ' پاسخِ تو: ') + (picked !== null ? q.view[picked].t : 'بدون پاسخ') + '</div>' +
          (ok ? '' : '<div class="ri-line ri-correct">' + AMT.icon('check', 13) + ' پاسخِ درست: ' + q.view[q.correctIdx].t + '</div>') +
          '<div class="ri-why"><b>توضیح: </b>' + q.why + '</div>' +
          '<details class="verse-details" style="margin-top:10px;"><summary>چرا گزینه‌های دیگر نادرست‌اند؟</summary>' +
          '<div style="margin-top:10px; display:grid; gap:8px;">' + wrongList + '</div></details>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="card quiz-result">' +
        '<div class="quiz-result-score" style="--p:' + pct + '"><b>' + AMT.toFa(pct) + '٪</b><span>' + AMT.toFa(correct) + ' پاسخ درست از ' + AMT.toFa(total) + '</span></div>' +
        '<div class="result-msg">' + msg + '</div>' +
        '<p style="margin-top:8px;">' + (S.tLeft !== null ? 'زمان‌سنج: باقی‌مانده ' + fmtTime(S.tLeft) : 'حالتِ بدون زمان‌سنج') + '</p>' +
        '<div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top:20px;">' +
          '<button class="btn btn-teal" data-quiz-retry>' + AMT.icon('refresh', 16) + ' شرکت مجدد در آزمون</button>' +
          '<a class="btn btn-ghost-dark" href="#/lessons">' + AMT.icon('book', 16) + ' مرور درس‌ها</a>' +
        '</div>' +
        '<div class="section-divider"></div>' +
        '<h3 style="text-align:center;">بازبینی پاسخ‌ها</h3>' +
        '<div class="review-list">' + review + '</div>' +
      '</div>'
    );
  }

  /* ---------- زمان‌سنج ---------- */
  function fmtTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return AMT.toFa(m) + ':' + AMT.toFa(String(s).padStart(2, '0'));
  }
  function startTimer() {
    stopTimer();
    if (S.tLeft === null) return;
    S.timerId = setInterval(function () {
      S.tLeft--;
      const el = document.querySelector('.quiz-timer');
      if (el) {
        el.classList.toggle('low', S.tLeft < 120);
        el.innerHTML = AMT.icon('clock', 15) + ' ' + fmtTime(S.tLeft);
      }
      if (S.tLeft <= 0) { stopTimer(); finish(); }
    }, 1000);
  }
  function stopTimer() { if (S && S.timerId) { clearInterval(S.timerId); S.timerId = null; } }

  /* ---------- جریان آزمون ---------- */
  function start(withTimer) {
    const pool = AMT_QUIZ.map(function (q, idx) {
      /* ترتیب تصادفی گزینه‌ها با حفظ پاسخِ درست */
      const pairs = q.opts.map(function (t, oi) { return { t: t, correct: oi === q.c, reason: q.wrong[oi < q.c ? oi : oi - 1] || '' }; });
      const view = AMT.shuffle(pairs);
      return {
        lesson: q.lesson, q: q.q, why: q.why, view: view,
        correctIdx: view.findIndex(function (o) { return o.correct; })
      };
    });
    S = { list: AMT.shuffle(pool), i: 0, picked: null, revealed: false, answerIdx: [], finished: false,
          tLeft: withTimer ? QUIZ_SECONDS : null, timerId: null };
    if (withTimer) startTimer();
    paint();
  }

  function paint() {
    const shell = document.getElementById('quiz-shell');
    if (!shell) { stopTimer(); return; } /* خروج از صفحه آزمون، تایم‌سنج متوقف شود */
    shell.innerHTML = S.finished ? resultHTML() : questionHTML();
    window.scrollTo({ top: shell.offsetTop - 90, behavior: 'smooth' });
  }

  function finish() {
    stopTimer();
    S.finished = true;
    const correct = S.list.filter(function (q, i) { return S.answerIdx[i] === q.correctIdx; }).length;
    const pct = Math.round((correct / S.list.length) * 100);
    const p = AMT.getProgress();
    p.quiz.plays = (p.quiz.plays || 0) + 1;
    if (p.quiz.best === null || pct > p.quiz.best) p.quiz.best = pct;
    AMT.saveProgress(p);
    if (pct >= 80) AMT.confetti(50);
    AMT.toast('نتیجه‌ی آزمون ذخیره شد: ' + AMT.toFa(pct) + '٪');
    paint();
  }

  function backToStart() {
    stopTimer();
    S = null;
    const shell = document.getElementById('quiz-shell');
    if (shell) shell.innerHTML = startHTML();
    bindShell();
  }

  /* ---------- اتصال رویدادها ---------- */
  function bindShell() {
    const shell = document.getElementById('quiz-shell');
    if (!shell || shell.dataset.qzBound) return;
    shell.dataset.qzBound = '1';
    shell.addEventListener('click', function (e) {
      const t = e.target.closest('[data-timer]');
      if (t) {
        shell.querySelectorAll('[data-timer]').forEach(function (b) { b.classList.toggle('active', b === t); });
        return;
      }
      if (e.target.closest('#quiz-start-btn')) {
        const withTimer = shell.querySelector('[data-timer="timer"]').classList.contains('active');
        start(withTimer);
        return;
      }
      const opt = e.target.closest('[data-quiz-opt]');
      if (opt && !S.revealed) {
        S.picked = +opt.dataset.quizOpt;
        paint();
        return;
      }
      if (e.target.closest('[data-quiz-reveal]')) {
        if (S.picked === null) return;
        S.revealed = true;
        S.answerIdx[S.i] = S.picked;
        paint();
        return;
      }
      if (e.target.closest('[data-quiz-next]')) {
        if (S.i === S.list.length - 1) { finish(); }
        else { S.i++; S.picked = null; S.revealed = false; paint(); }
        return;
      }
      if (e.target.closest('[data-quiz-quit]')) { backToStart(); return; }
      if (e.target.closest('[data-quiz-retry]')) { backToStart(); return; }
    });
  }

  /* ---------- ثبت صفحه ---------- */
  AMT.registerPage('quiz', {
    html: function () {
      return (
        '<section class="lesson-hero">' +
          '<div class="container">' +
            '<div class="crumbs" style="color:rgba(255,255,255,.6);"><a href="#/">خانه</a> / آزمون تعاملی</div>' +
            '<div class="lh-kicker"><span class="lh-badge">' + AMT.icon('trophy', 15) + ' آزمون تعاملی</span></div>' +
            '<h1>میزان یادگیریِ خود را بسنج</h1>' +
            '<p class="lh-tagline">سؤال‌ها مفهومی‌اند؛ اگر داستان را فهمیده باشی، جواب‌ها را می‌دانی. نتیجه با درصد ذخیره می‌شود و می‌توانی هر بار دوباره آزمون بدهی.</p>' +
          '</div>' +
        '</section>' +
        '<section class="section" style="padding-top:34px;"><div class="container"><div class="quiz-shell" id="quiz-shell">' + startHTML() + '</div></div></section>'
      );
    },
    bind: bindShell
  });
})();
