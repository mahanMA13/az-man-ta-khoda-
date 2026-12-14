/* =====================================================================
   games.js — سه بازی آموزشی با امتیازدهی واقعی
   ۱) آیه را پیدا کن — اتصال پیامِ آیه به موضوع
   ۲) انتخاب درست — تصمیم‌گیری اخلاقی
   ۳) درست یا نادرست — ارزیابی جملات شش درس
   ===================================================================== */

(function () {
  'use strict';

  let CURRENT = 'g1'; /* بازیِ فعال در تب */
  let S = null; /* وضعیت بازی جاری */

  const META = {
    g1: { title: 'آیه را پیدا کن', icon: 'star', desc: 'پیام هر آیه را به موضوع درستش وصل کن؛ هر پاسخِ درست ۱۰ امتیاز دارد و پاسخ‌های پیاپی، امتیازِ کمکی می‌گیرند.', max: 8 },
    g2: { title: 'انتخاب درست', icon: 'target', desc: 'در موقعیت‌های واقعیِ اخلاقی تصمیم بگیر؛ هر انتخاب، پیامدش را نشان می‌دهد. بیشترین امتیازِ هر موقعیت ۲ است.', max: 6 },
    g3: { title: 'درست یا نادرست', icon: 'check', desc: 'جمله‌های مرتبط با شش درس را بسنج؛ هر پاسخِ درست ۱۰ امتیاز دارد.', max: 10 }
  };

  /* ---------- نمای عمومی ---------- */
  function tabsHTML() {
    return Object.keys(META).map(function (k) {
      const m = META[k];
      return '<button class="game-tab' + (CURRENT === k ? ' active' : '') + '" data-game-tab="' + k + '">' + AMT.icon(m.icon, 17) + ' ' + m.title + '</button>';
    }).join('');
  }

  function bestOf(game) {
    const b = AMT.getProgress().games[game];
    return b === null || b === undefined ? null : b;
  }

  function panelHTML() {
    const m = META[CURRENT];
    const best = bestOf(CURRENT);
    return (
      '<div class="game-panel" id="game-panel">' +
        '<div class="card game-start">' +
          '<div class="text-center">' + AMT.icon(m.icon, 42) + '</div>' +
          '<h3>' + m.title + '</h3>' +
          '<p>' + m.desc + '</p>' +
          (best !== null ? '<div class="g-score-pill">' + AMT.icon('trophy', 16) + ' بهترین امتیازِ تو در این بازی: ' + AMT.toFa(best) + '٪</div>' : '') +
          '<button class="btn btn-gold" data-game-start>' + AMT.icon('game', 17) + ' شروع بازی</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- بازی ۱: آیه را پیدا کن ---------- */
  function g1Start() {
    const rounds = AMT.shuffle(AMT_G1.rounds).slice(0, META.g1.max);
    S = { type: 'g1', list: rounds.map(function (r) {
        const others = AMT.shuffle(AMT_TOPICS.filter(function (t) { return t !== r.topic; })).slice(0, 3);
        const opts = AMT.shuffle(others.concat(r.topic));
        return { ref: r.ref, topic: r.topic, note: r.note, opts: opts };
      }), i: 0, score: 0, streak: 0, picked: null, done: false };
  }

  function g1Round() {
    const r = S.list[S.i];
    const v = AMT.verse(r.ref);
    const opts = r.opts.map(function (t, oi) {
      let cls = 'topic-opt';
      if (S.picked !== null) {
        if (t === r.topic) cls += ' correct';
        else if (oi === S.picked) cls += ' wrong';
      }
      return '<button class="' + cls + '" data-topic-opt="' + oi + '" ' + (S.picked !== null ? 'disabled' : '') + '>' + t + '</button>';
    }).join('');
    const note = S.picked !== null ? '<div class="act-fb ' + (S.list[S.i].topic === r.opts[S.picked] ? 'good' : 'bad') + '" style="color:#33445C; background:rgba(20,167,155,.08); border-color:rgba(20,167,155,.35);">' +
      AMT.icon('bulb', 16) + ' <b style="color:var(--teal-600);">' + r.topic + ' — </b>' + r.note + '</div>' : '';
    const nextBtn = S.picked !== null
      ? '<div class="act-actions"><button class="btn btn-gold btn-sm" data-game-next>' + (S.i === S.list.length - 1 ? 'دیدن نتیجه' : 'آیه بعدی') + ' ' + AMT.icon('arrowL', 15) + '</button></div>'
      : '';
    return (
      '<div class="card">' +
        '<div class="act-progress" style="color:var(--muted); padding:16px 24px 0;"><span>آیه ' + AMT.toFa(S.i + 1) + ' از ' + AMT.toFa(S.list.length) + '</span>' +
        '<span class="apb"><i style="width:' + Math.round((S.i / S.list.length) * 100) + '%"></i></span>' +
        '<span>امتیاز: ' + AMT.toFa(S.score) + '</span></div>' +
        '<div class="g-round-q">' +
          '<div class="gr-ar">' + v.ar + AMT.ayahBadge(v.a) + '</div>' +
          '<div class="gr-tr"><b>(' + AMT.simpleRefLabel(r.ref) + ')</b> ' + v.tr + '</div>' +
          '<h4 style="margin-top:14px;">پیامِ این آیه به کدام موضوع تعلق دارد؟</h4>' +
          '<div class="topic-opts" style="margin-top:14px; text-align:center;">' + opts + '</div>' +
          note + nextBtn +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- بازی ۲: انتخاب درست ---------- */
  function g2Start() {
    S = { type: 'g2', list: AMT.shuffle(AMT_G2.cases), i: 0, score: 0, picked: null, done: false };
  }

  function g2Round() {
    const c = S.list[S.i];
    const opts = c.opts.map(function (o, oi) {
      let cls = 'act-opt';
      let style = 'color:var(--ink); background:var(--warm-white); border-color:var(--line);';
      if (S.picked !== null) {
        if (o.s >= 2) { cls += ' correct'; style = ''; }
        else if (oi === S.picked) { cls += ' wrong'; style = ''; }
      }
      return '<button class="' + cls + '" style="' + style + '" data-g2-opt="' + oi + '" ' + (S.picked !== null ? 'disabled' : '') + '>' + o.t + '</button>';
    }).join('');
    const fb = S.picked !== null ? '<div class="act-fb ' + (c.opts[S.picked].s >= 2 ? 'good' : (c.opts[S.picked].s === 1 ? 'mid' : 'bad')) + '" style="color:#33445C; background:rgba(20,167,155,.08); border-color:rgba(20,167,155,.35);">' +
      AMT.icon(c.opts[S.picked].s >= 2 ? 'check' : 'info', 16) + ' <b style="color:var(--teal-600);">پیامد انتخاب: </b>' + c.opts[S.picked].fb + '</div>' : '';
    const nextBtn = S.picked !== null
      ? '<div class="act-actions"><button class="btn btn-gold btn-sm" data-game-next>' + (S.i === S.list.length - 1 ? 'دیدن نتیجه' : 'موقعیت بعدی') + ' ' + AMT.icon('arrowL', 15) + '</button></div>'
      : '';
    return (
      '<div class="card">' +
        '<div class="act-progress" style="color:var(--muted); padding:16px 24px 0;"><span>موقعیت ' + AMT.toFa(S.i + 1) + ' از ' + AMT.toFa(S.list.length) + '</span>' +
        '<span class="apb"><i style="width:' + Math.round((S.i / S.list.length) * 100) + '%"></i></span>' +
        '<span>امتیاز: ' + AMT.toFa(S.score) + '</span></div>' +
        '<div class="act-q" style="color:var(--ink); background:var(--cream); border:1px solid var(--line);">' +
          '<h4>' + AMT.icon('target', 17) + ' چه انتخابی می‌کنی؟</h4>' +
          '<p style="color:#33445C;">' + c.t + '</p>' +
        '</div>' +
        '<div class="act-opts" style="padding:0 24px 24px;">' + opts + '</div>' +
        '<div style="padding:0 24px 24px;">' + fb + nextBtn + '</div>' +
      '</div>'
    );
  }

  /* ---------- بازی ۳: درست یا نادرست ---------- */
  function g3Start() {
    S = { type: 'g3', list: AMT.shuffle(AMT_G3.items).slice(0, META.g3.max), i: 0, score: 0, picked: null, done: false };
  }

  function g3Round() {
    const it = S.list[S.i];
    const correct = (S.picked !== null) && (S.picked === it.val);
    let fb = '';
    if (S.picked !== null) {
      fb = '<div class="act-fb ' + (correct ? 'good' : 'bad') + '" style="color:#33445C; background:rgba(20,167,155,.08); border-color:rgba(20,167,155,.35);">' +
        AMT.icon(correct ? 'check' : 'x', 16) + ' <b style="color:var(--teal-600);">' + (it.val ? 'پاسخ درست: درست — ' : 'پاسخ درست: نادرست — ') + '</b>' + it.fb + '</div>';
    }
    const nextBtn = S.picked !== null
      ? '<div class="act-actions"><button class="btn btn-gold btn-sm" data-game-next>' + (S.i === S.list.length - 1 ? 'دیدن نتیجه' : 'جمله بعدی') + ' ' + AMT.icon('arrowL', 15) + '</button></div>'
      : '';
    return (
      '<div class="card">' +
        '<div class="act-progress" style="color:var(--muted); padding:16px 24px 0;"><span>جمله ' + AMT.toFa(S.i + 1) + ' از ' + AMT.toFa(S.list.length) + '</span>' +
        '<span class="apb"><i style="width:' + Math.round((S.i / S.list.length) * 100) + '%"></i></span>' +
        '<span>امتیاز: ' + AMT.toFa(S.score) + '</span></div>' +
        '<div class="act-q" style="color:var(--ink); background:var(--cream); border:1px solid var(--line);">' +
          '<h4>' + AMT.icon('info', 17) + ' این جمله را بررسی کن:</h4>' +
          '<p style="color:#33445C; font-size:1rem;">«' + it.t + '»</p>' +
        '</div>' +
        '<div class="tf-opts" style="padding:0 24px 18px;">' +
          '<button class="tf-btn true" data-tf="true" ' + (S.picked !== null ? 'disabled' : '') + '>درست است</button>' +
          '<button class="tf-btn false" data-tf="false" ' + (S.picked !== null ? 'disabled' : '') + '>نادرست است</button>' +
        '</div>' +
        '<div style="padding:0 24px 24px;">' + fb + nextBtn + '</div>' +
      '</div>'
    );
  }

  /* ---------- نتیجه‌ی بازی ---------- */
  function resultHTML() {
    let max, pct, msg;
    if (S.type === 'g1') {
      max = S.list.length * 10;
      pct = Math.round((S.score / max) * 100);
    } else if (S.type === 'g2') {
      max = S.list.length * 2;
      pct = Math.round((S.score / max) * 100);
    } else {
      max = S.list.length * 10;
      pct = Math.round((S.score / max) * 100);
    }
    if (pct >= 90) msg = 'حرفه‌ای! این بازی برای تو دیگر تمرینِ آرامش است.';
    else if (pct >= 70) msg = 'خیلی خوب بود؛ دوباره بازی کن تا امتیازت کامل شود.';
    else msg = 'خوب بود! مرورِ دوباره‌ی درس‌ها و تلاشِ دوباره، امتیازت را بالا می‌برد.';

    return (
      '<div class="card game-done">' +
        '<div class="g-score-pill">' + AMT.icon('trophy', 18) + ' امتیاز نهایی: ' + AMT.toFa(S.score) + ' — ' + AMT.toFa(pct) + '٪</div>' +
        '<h3>' + msg + '</h3>' +
        '<div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">' +
          '<button class="btn btn-teal" data-game-start>' + AMT.icon('refresh', 16) + ' بازی دوباره</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- چرخش صحنه ---------- */
  function paint() {
    const panel = document.getElementById('game-panel');
    if (!panel || !S) return;
    let inner;
    if (S.done) inner = resultHTML();
    else if (S.type === 'g1') inner = g1Round();
    else if (S.type === 'g2') inner = g2Round();
    else inner = g3Round();
    panel.innerHTML = inner;
  }

  function pickGameStart() {
    if (CURRENT === 'g1') g1Start();
    else if (CURRENT === 'g2') g2Start();
    else g3Start();
    paint();
  }

  function pickGameNext() {
    const last = S.i === S.list.length - 1;
    if (last) {
      S.done = true;
      let pct;
      if (S.type === 'g1') pct = Math.round((S.score / (S.list.length * 10)) * 100);
      else if (S.type === 'g2') pct = Math.round((S.score / (S.list.length * 2)) * 100);
      else pct = Math.round((S.score / (S.list.length * 10)) * 100);
      const p = AMT.getProgress();
      const prev = p.games[S.type] === null || p.games[S.type] === undefined ? 0 : p.games[S.type];
      p.games[S.type] = Math.max(prev, pct);
      AMT.saveProgress(p);
      if (pct >= 80) AMT.confetti(30);
      AMT.toast('امتیاز «' + META[S.type].title + '» ذخیره شد: ' + AMT.toFa(pct) + '٪');
    } else {
      S.i++;
      S.picked = null;
    }
    paint();
  }

  /* ---------- اتصال صفحه ---------- */
  function bind(root) {
    root.addEventListener('click', function (e) {
      const tab = e.target.closest('[data-game-tab]');
      if (tab) {
        CURRENT = tab.dataset.gameTab;
        S = null;
        root.querySelectorAll('[data-game-tab]').forEach(function (b) { b.classList.toggle('active', b === tab); });
        document.getElementById('games-body').innerHTML = panelHTML();
        return;
      }
      if (e.target.closest('[data-game-start]')) { pickGameStart(); return; }
      if (!S || S.done) return;

      const tOpt = e.target.closest('[data-topic-opt]');
      if (tOpt && S.type === 'g1' && S.picked === null) {
        S.picked = +tOpt.dataset.topicOpt;
        if (S.list[S.i].opts[S.picked] === S.list[S.i].topic) {
          S.score += 10;
          S.streak++;
          if (S.streak >= 3) S.score += 5;
        } else { S.streak = 0; }
        paint();
        return;
      }
      const g2Opt = e.target.closest('[data-g2-opt]');
      if (g2Opt && S.type === 'g2' && S.picked === null) {
        S.picked = +g2Opt.dataset.g2Opt;
        S.score += S.list[S.i].opts[S.picked].s;
        paint();
        return;
      }
      const tf = e.target.closest('[data-tf]');
      if (tf && S.type === 'g3' && S.picked === null) {
        S.picked = tf.dataset.tf === 'true';
        if (S.picked === S.list[S.i].val) S.score += 10;
        paint();
        return;
      }
      if (e.target.closest('[data-game-next]')) { pickGameNext(); return; }
    });
  }

  AMT.registerPage('games', {
    html: function () {
      const p = AMT.getProgress();
      const gDone = Object.keys(p.games).filter(function (k) { return p.games[k] !== null; }).length;
      return (
        '<section class="lesson-hero">' +
          '<div class="container">' +
            '<div class="crumbs" style="color:rgba(255,255,255,.6);"><a href="#/">خانه</a> / بازی‌های آموزشی</div>' +
            '<div class="lh-kicker"><span class="lh-badge">' + AMT.icon('game', 15) + ' بازی‌های آموزشی</span></div>' +
            '<h1>یادگیری با بازی، عمیق‌تر می‌شود</h1>' +
            '<p class="lh-tagline">سه بازیِ واقعی با امتیازدهی؛ نتیجه‌ی هر مرحله مشخص می‌شود و بهترین امتیازِ تو در سایت ذخیره می‌شود. تاکنون ' + AMT.toFa(gDone) + ' بازی از ۳ بازی را تجربه کرده‌ای.</p>' +
          '</div>' +
        '</section>' +
        '<section class="section"><div class="container">' +
          '<div class="game-tabs">' + tabsHTML() + '</div>' +
          '<div id="games-body">' + panelHTML() + '</div>' +
        '</div></section>'
      );
    },
    bind: bind
  });
})();
