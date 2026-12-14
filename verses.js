/* =====================================================================
   verses.js — «گنجینه نور»: جست‌وجو و دسته‌بندی موضوعی آیات
   آیات درسی از data-lessons.js و آیات تکمیلی از این فایل
   ===================================================================== */

(function () {
  'use strict';

  /* دسته‌بندی موضوعی آیاتی که در درس‌ها هم آمده‌اند (با استفاده مجدد از پیام‌های درس) */
  const LESSON_CATS = {
    '12:8': ['حسادت'], '12:9': ['حسادت'], '76:3': ['انتخاب درست'],
    '12:11': ['صداقت'], '12:12': ['صداقت'], '12:15': ['امید', 'توکل'],
    '12:17': ['صداقت'], '12:18': ['صبر'], '12:19': ['امید', 'توکل'],
    '12:23': ['پاکدامنی'], '12:24': ['پاکدامنی'], '12:25': ['انتخاب درست'],
    '12:26': ['صداقت', 'انتخاب درست'], '12:27': ['صداقت', 'انتخاب درست'],
    '12:28': ['بخشش'], '12:29': ['بخشش'], '12:30': ['صداقت'],
    '12:33': ['پاکدامنی', 'انتخاب درست'], '12:34': ['امید'],
    '12:50': ['انتخاب درست'], '12:51': ['صداقت', 'بخشش']
  };

  /* آیات گنجینه از سوره‌های دیگر */
  const EXTRA = [
    { ref: '2:153', cats: ['صبر'], msg: 'صبر و نماز، دو ستونِ کمک‌گرفتن از خداست؛ خدا با صابران است.', life: 'قبل از شروعِ هفته‌ی امتحانی، یک نمازِ آرام و یک نقشه‌ی مطالعه بچین؛ خدا گفت کمکش را در صبر و نماز جست‌وجو کن.' },
    { ref: '39:10', cats: ['صبر'], msg: 'پاداشِ صابران، بی‌حساب است؛ صبرِ در مسیرِ نیکی، سرمایه‌ای بی‌محدود است.', life: 'تمرینِ هر روزِ ورزش یا خطاطی، صبر است؛ هیچ‌کس ورزشکار را یک‌شبه نمی‌سازد، اما پاداشِ تمرینِ پیوسته، بی‌حساب است.' },
    { ref: '14:7', cats: ['شکرگزاری'], msg: 'خداوند وعده داده اگر شکر کنید، نعمت را می‌افزاید.', life: 'اگر از تبلورِ دفترِ خوش‌خطی‌ات خوشحالی، با نگهداریِ درست از آن شکرش را به‌جا آور؛ نعمت‌ها با شکر رشد می‌کنند.' },
    { ref: '2:152', cats: ['شکرگزاری'], msg: 'شکر، رابطه‌ی دوطرفه است: یادِ خدا، در برابرِ یادِ ما؛ شکرگزاری، نیمه‌ی سفرِ ایمان است.', life: 'روزی که صبح‌ها یک «الحمدلله» به‌خاطرِ بینایی‌ات می‌گویی، همان روز قهوه‌خانه‌ی دلِ تو روشن‌تر است.' },
    { ref: '65:3', cols: '', cats: ['توکل'], msg: 'هر کس بر خدا توکل کند، کفایتِ امورش را می‌کند؛ خدا از جایی که حساب نمی‌کنی روزی می‌دهد.', life: 'توکل یعنی بعد از تلاشِ کامل برای آزمون، نتیجه را به خدا بسپاری و آرام بخوابی؛ توکلِ بی‌تلاش، خیال است.' },
    { ref: '3:159', cats: ['توکل', 'بخشش'], msg: 'بعد از تصمیم و مشورت، توکل کن؛ خدا متوکلان را دوست دارد.', life: 'وقتی برای پروژه‌ی گروهی تصمیم گرفتی و مسئولیتش را قبول کردی، بقیه‌اش را با دعوت به خدا ادامه بده؛ استرسِ اضافه، کار را خراب می‌کند.' },
    { ref: '7:56', cats: ['امید'], msg: 'خدا را با بیم و امید بخوان؛ رحمتِ خدا به نیکوکاران نزدیک است.', life: 'وقتی برای نتیجه‌ی آزمونی می‌ترسی و امید داری، دعای «خدایا با آرامش به من کمک کن» همان دعای بیم و امید است.' },
    { ref: '24:30', cats: ['پاکدامنی'], msg: 'فروگیریِ نگاه و حفظِ عفاف، برای انسان پاکیزه‌تر است؛ کنترلِ نگاه، اولین قدمِ پاکدامنی.', life: 'اسکرولِ بی‌هدفِ شبانه، دروازه‌ی بسیاری از وسوسه‌هاست؛ وقتِ خواب، گوشی را دور از دست بگذار.' },
    { ref: '9:119', cats: ['صداقت'], msg: 'تقوا و همراهیِ همیشگی با صادقان؛ صداقت، جاده‌ی ایمان است.', life: 'دوستانِ راستگو را در گروهِ پروژه انتخاب کن؛ صداقت مثلِ هوای تازه، مسری است.' },
    { ref: '33:70', cats: ['صداقت'], msg: 'سخنِ سدید بگو؛ یعنی کلامی درست، روشن و بی‌پوششِ دروغ.', life: 'وقتی دیر به خانه رسیدی، به‌جای تعریفِ داستانِ سینمایی، بگو دقیقاً چه شد؛ کلامِ سدید، اعتماد می‌سازد.' },
    { ref: '113:4', cats: ['حسادت'], msg: 'از شرِّ کسانی که با حسادت و وسوسه، تصمیم‌ها و روابط را گره می‌زنند، به خدا پناه می‌بریم.', life: 'وقتی حس می‌کنی دوستیِ دو نفر را کسی عمداً سرد کرده، یادِ این آیه بیفت: پناه به خدا و شفاف‌گویی.' },
    { ref: '113:5', cats: ['حسادت'], msg: 'حسادت، شرِّ خزانی است که هنگامِ حسد می‌ورزد؛ پناهِ ما خداست.', life: 'اگر دیدی درِ قلبت نسبت به موفقیتِ دوستت بسته می‌شود، همان لحظه «معوذتک» بگو و برایش دعا کن.' },
    { ref: '4:32', cats: ['حسادت'], msg: 'برتری‌هایی که خدا به بعضی داده، آرزو نکنید؛ از فضلِ خدا بخواهید؛ هر کس به تلاشِ خودش می‌رسد.', life: 'به‌جای حساسیت به گوشیِ نوِ هم‌کلاسی، ببین خودت چه چیزِ مؤثری داری و از فضلِ خدا برای مسیرِ خودت بخواه.' },
    { ref: '42:40', cats: ['بخشش'], msg: 'عفو و اصلاح، پاداشش با خداست؛ بخشش، قدرتِ بزرگ‌ترهاست.', life: 'وقتی دوستی بی‌قصد آزارت داد، بخششِ سریع، دوستیِ عمیق‌تر می‌سازد؛ و پاداشِ آن با خداست.' },
    { ref: '3:134', cats: ['بخشش'], msg: 'خشم را فرو ببر و از خطای مردم درگذر؛ خدا محسنین را دوست دارد.', life: 'وسطِ بحثِ داغ، جمله‌ی تند را نگه دار و آهسته صادقانه بگو؛ همین کلمه‌ی «کاظمین» یعنی مهارتِ ابرقهرمانی.' },
    { ref: '39:53', cats: ['امید', 'بخشش'], msg: 'از رحمتِ خدا نومید نشوید؛ خدا همه‌ی گناهان را می‌آمرزد؛ او آمرزنده و مهربان است.', life: 'اگر خطایی کردی، دعوای درونیِ «من بد شدم» را با «توبه و بازگشت» تعویض کن؛ درِ رحمت باز است.' },
    { ref: '90:10', cats: ['انتخاب درست'], msg: 'خدا دو راهِ صعود و سقوط را نشان داده؛ انتخابِ مسیر، با انسان است.', life: 'سرِ هر چهارراهِ اخلاقی (تقلب یا صداقت)، تابلوی دو راه را خدا نصب کرده؛ راننده تو هستی.' },
    { ref: '91:9', cats: ['انتخاب درست'], msg: 'هر کس نفسش را پاک کرد، رستگار شد؛ پاکدامنی، ترجیحِ دائمیِ راهِ تزکیه است.', life: 'هر «نهِ» کوچکِ روزانه به وسوسه، یک قدمِ تزکیه است؛ رستگاری، مجموعه‌ی همین قدم‌هاست.' }
  ];

  const STATE = { q: '', cat: 'همه' };

  function buildList() {
    const list = [];
    const used = {};
    AMT_LESSONS.forEach(function (L) {
      L.verses.forEach(function (g) {
        g.refs.forEach(function (r) {
          const cats = LESSON_CATS[r];
          if (cats && !used[r]) {
            used[r] = true;
            list.push({ ref: r, cats: cats, lesson: L.id, msg: g.msg, life: g.life, link: g.link });
          }
        });
      });
    });
    EXTRA.forEach(function (e) {
      if (!used[e.ref]) {
        used[e.ref] = true;
        list.push({ ref: e.ref, cats: e.cats, lesson: null, msg: e.msg, life: e.life, link: null });
      }
    });
    return list.sort(function (a, b) {
      const as = +a.ref.split(':')[0], bs = +b.ref.split(':')[0];
      const aa = +a.ref.split(':')[1], ba = +b.ref.split(':')[1];
      return as - bs || aa - ba;
    });
  }

  function matches(item, q, cat) {
    const v = AMT.verse(item.ref);
    const hay = (v.tr + ' ' + v.ar + ' ' + item.msg + ' ' + v.s + ' ' + item.cats.join(' ')).toLowerCase();
    const okQ = !q || hay.indexOf(q.toLowerCase()) !== -1;
    const okC = cat === 'همه' || item.cats.indexOf(cat) !== -1;
    return okQ && okC;
  }

  function cardHTML(item) {
    const v = AMT.verse(item.ref);
    const lessonChip = item.lesson
      ? '<a class="chip chip-teal" href="#/lesson/' + item.lesson + '">' + AMT.icon('book', 13) + ' درس ' + AMT.toFa(item.lesson) + '</a>'
      : '';
    return (
      '<article class="verse-block reveal in">' +
        '<div class="verse-head">' +
          '<span class="verse-ref">' + AMT.icon('book', 15) + 'سوره ' + v.s + ' — آیه ' + AMT.toFa(v.a) + '</span>' +
          item.cats.map(function (c) { return '<span class="chip chip-navy">' + c + '</span>'; }).join('') +
        '</div>' +
        '<p class="verse-ar">' + v.ar + AMT.ayahBadge(v.a) + '</p>' +
        '<p class="verse-tr"><b>ترجمه: </b>' + v.tr + '</p>' +
        '<details class="verse-details treasury-more"><summary>پیام آیه، مثال زندگی' + (item.link ? ' و پیوند با درس' : '') + '</summary>' +
          '<div class="verse-extra">' +
            '<div class="verse-msg"><b>پیام آیه:</b><span>' + item.msg + '</span></div>' +
            '<div class="verse-life"><b>مثال از زندگی:</b><span>' + item.life + '</span></div>' +
            (item.link ? '<div class="verse-link"><b>ارتباط با درس:</b><span>' + item.link + '</span></div>' : '') +
            (item.lesson ? '<div style="margin-top:4px;">' + lessonChip + '</div>' : '') +
          '</div>' +
        '</details>' +
      '</article>'
    );
  }

  function listHTML() {
    const LIST = buildList();
    const shown = LIST.filter(function (it) { return matches(it, STATE.q, STATE.cat); });
    return shown.map(cardHTML).join('') ||
      '<div class="empty-state">' + AMT.icon('search', 34) + '<h3>آیه‌ای با این موضوع پیدا نشد</h3><p>عبارت جست‌وجو را کوتاه‌تر کن یا دسته‌بندی را تغییر بده.</p></div>';
  }

  function chipsHTML() {
    const LIST = buildList();
    const cats = ['همه'].concat(window.AMT_TOPICS);
    return cats.map(function (c) {
      const count = c === 'همه' ? LIST.length : LIST.filter(function (it) { return it.cats.indexOf(c) !== -1; }).length;
      const active = STATE.cat === c ? ' active' : '';
      return '<button class="cat-chip' + active + '" data-cat="' + c + '">' + c + ' (' + AMT.toFa(count) + ')</button>';
    }).join('');
  }

  function html() {
    return (
      '<section class="lesson-hero">' +
        '<div class="container">' +
          '<div class="crumbs" style="color:rgba(255,255,255,.6);"><a href="#/">خانه</a> / گنجینه‌ی آیات</div>' +
          '<div class="lh-kicker"><span class="lh-badge">' + AMT.icon('star', 15) + ' گنجینه‌ی نور</span></div>' +
          '<h1>دنیای آیات قرآن</h1>' +
          '<p class="lh-tagline">بیش از ۳۰ آیه با متن عربیِ رسم‌الخط عثمانی، ترجمه‌ی استاد مکارم شیرازی، پیام آموزشی، مثال زندگی و پیوند با درس‌ها؛ با جست‌وجو و فیلترِ موضوعی.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section" style="padding-top:34px;">' +
        '<div class="container">' +
          '<div class="verse-toolbar reveal">' +
            '<div class="verse-search">' +
              '<span class="vs-icon">' + AMT.icon('search', 17) + '</span>' +
              '<input id="verse-q" type="text" placeholder="جست‌وجو در متن آیه، ترجمه و پیام‌ها… (مثلاً: صبر)" autocomplete="off">' +
            '</div>' +
            '<div class="cat-chips" id="cat-chips">' + chipsHTML() + '</div>' +
            '<span class="verse-count" id="verse-count"></span>' +
          '</div>' +
          '<div class="treasury-grid" id="treasury-grid">' + listHTML() + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function updateCount() {
    const LIST = buildList();
    const n = LIST.filter(function (it) { return matches(it, STATE.q, STATE.cat); }).length;
    const el = document.getElementById('verse-count');
    if (el) el.textContent = AMT.toFa(n) + ' آیه';
  }

  function bind() {
    const input = document.getElementById('verse-q');
    if (input) {
      input.addEventListener('input', function () {
        STATE.q = input.value.trim();
        document.getElementById('treasury-grid').innerHTML = listHTML();
        updateCount();
      });
    }
    const chips = document.getElementById('cat-chips');
    if (chips) {
      chips.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        STATE.cat = btn.dataset.cat;
        chips.querySelectorAll('.cat-chip').forEach(function (c) { c.classList.toggle('active', c === btn); });
        document.getElementById('treasury-grid').innerHTML = listHTML();
        updateCount();
      });
    }
    updateCount();
  }

  AMT.registerPage('verses', { html: html, bind: bind });
})();
