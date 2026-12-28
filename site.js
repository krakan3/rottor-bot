/* РОТТОР-БОТ · design-clean/site.js — общая шапка, футер, меню, FAQ, аудиоплеер, анимации */
(function () {
  var I = function (id, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '"></use></svg>'; };
  window.RBicon = I;

  var MARK = '<img class="logo-mark" src="assets/logo.png" alt="" width="36" height="36" decoding="async">';
  var LOGO = '<a class="logo" href="index.html" aria-label="РОТТОР-БОТ — на главную">' + MARK + '<span>РОТТОР<em>·</em>БОТ</span></a>';

  var SALES = [
    ['proektirovanie-otdela-prodazh', 'i-structure', 'Проектирование отдела продаж', 'Модель отдела продаж и телемаркетинга'],
    ['diagnostika-otdela-prodazh', 'i-search', 'Аудит и диагностика отдела продаж', 'Где теряются заявки и что менять'],
    ['avtomatizatsiya-otdela-prodazh', 'i-flow', 'Автоматизация отдела продаж', 'Воронки, роботы, распределение лидов'],
    ['vnedrenie-bitrix24', 'i-crm', 'Внедрение Битрикс24', 'Настройка, интеграции, поддержка'],
    ['soprovozhdenie-otdela-prodazh', 'i-doc-check', 'Сопровождение отдела продаж', 'Контроль и оптимизация после запуска']
  ];
  var AI = [
    ['golosovye-ii-agenty', 'i-wave', 'Голосовые ИИ-агенты', 'Входящие и исходящие звонки 24/7'],
    ['vhodyashchie-zvonki', 'i-phone-in', 'Входящие звонки', 'Приём звонков и заявок с ИИ'],
    ['obzvon-bazy', 'i-phone-out', 'Обзвон и телемаркетинг', 'Квалификация и реактивация базы'],
    ['avtomatizatsiya-koll-tsentra', 'i-headset', 'Автоматизация колл-центра', 'ИИ на первой линии, операторы на сложном']
  ];
  var PLATFORMS = [['ai-mop', 'АИ МОП'], ['twin', 'TWIN']];
  window.RBservices = { sales: SALES, ai: AI, platforms: PLATFORMS };
  var page = document.body.getAttribute('data-page') || 'index';

  function megaLinks(list) {
    return list.map(function (s) {
      return '<a href="' + s[0] + '.html"' + (page === s[0] ? ' aria-current="page"' : '') + '><span class="ic-tile">' + I(s[1]) + '</span><span><b>' + s[2] + '</b><small>' + s[3] + '</small></span></a>';
    }).join('');
  }
  function navLink(href, label, key) { return '<a href="' + href + '"' + (page === key ? ' aria-current="page"' : '') + '>' + label + '</a>'; }

  var header = '<header class="site-header" id="siteHeader"><div class="container bar">' + LOGO +
    '<nav class="nav" aria-label="Основное меню">' +
      '<div class="dd" id="ddServices"><button type="button" aria-expanded="false" aria-controls="megaServices">Услуги' + I('i-chevron') + '</button>' +
        '<div class="mega" id="megaServices"><div><h4>Отдел и CRM</h4>' + megaLinks(SALES) + '</div><div><h4>ИИ-агенты и коммуникации</h4>' + megaLinks(AI) + '</div><div class="mega-foot"><span>Платформы</span>' + PLATFORMS.map(function (p) { return '<a href="' + p[0] + '.html"' + (page === p[0] ? ' aria-current="page"' : '') + '>' + p[1] + '</a>'; }).join('') + '</div></div></div>' +
      navLink('ceny.html', 'Цены', 'ceny') + navLink('keisy.html', 'Кейсы', 'keisy') + navLink('o-kompanii.html', 'О компании', 'o-kompanii') + navLink('kontakty.html', 'Контакты', 'kontakty') +
    '</nav>' +
    '<div class="header-cta"><a class="header-phone num" href="tel:+74954310547">+7 (495) 431-05-47</a><a class="btn btn-primary btn-sm" href="#zayavka">Обсудить задачу</a>' +
    '<button class="burger" type="button" id="burger" aria-label="Открыть меню">' + I('i-menu') + '</button></div></div></header>' +
    '<div class="drawer" id="drawer" role="dialog" aria-label="Меню"><div class="d-top">' + LOGO + '<button class="burger" type="button" id="drawerClose" aria-label="Закрыть меню" style="display:grid">' + I('i-close') + '</button></div>' +
    '<h4>Отдел и CRM</h4>' + SALES.map(function (s) { return '<a href="' + s[0] + '.html">' + I(s[1]) + s[2].replace(/отдела[\s\u00a0]+продаж/, 'ОП') + '</a>'; }).join('') +
    '<h4>ИИ-агенты</h4>' + AI.map(function (s) { return '<a href="' + s[0] + '.html">' + I(s[1]) + s[2] + '</a>'; }).join('') +
    '<h4>Платформы</h4>' + PLATFORMS.map(function (p) { return '<a href="' + p[0] + '.html">' + p[1] + '</a>'; }).join('') +
    '<h4>Компания</h4><a href="ceny.html">Цены</a><a href="keisy.html">Кейсы</a><a href="o-kompanii.html">О компании</a><a href="kontakty.html">Контакты</a>' +
    '<a class="btn btn-primary" href="#zayavka" id="drawerCta">Обсудить задачу <svg class="arr" aria-hidden="true"><use href="#i-arrow"></use></svg></a></div>';

  var footer = '<footer class="site-footer"><div class="container"><div class="f-grid">' +
    '<div class="f-brand"><div class="stack" style="--g:18px">' + LOGO + '<p>IT-консалтинг для отделов продаж: строим и автоматизируем продажи и коммуникации — люди, процессы, скрипты, CRM и ИИ-агенты.</p></div>' +
      '<div class="f-partners"><span>Интегратор Битрикс24</span><span>Официальный партнёр TWIN</span><span>Официальный партнёр АИ МОП</span></div></div>' +
    '<div><h4>Отдел и CRM</h4><ul>' + SALES.map(function (s) { return '<li><a href="' + s[0] + '.html">' + s[2] + '</a></li>'; }).join('') + '</ul></div>' +
    '<div><h4>ИИ-агенты</h4><ul>' + AI.map(function (s) { return '<li><a href="' + s[0] + '.html">' + s[2] + '</a></li>'; }).join('') + '</ul></div>' +
    '<div><h4>Платформы</h4><ul>' + PLATFORMS.map(function (p) { return '<li><a href="' + p[0] + '.html">' + p[1] + '</a></li>'; }).join('') + '</ul><h4 style="margin-top:28px">Компания</h4><ul><li><a href="ceny.html">Цены</a></li><li><a href="keisy.html">Кейсы</a></li><li><a href="o-kompanii.html">О компании</a></li><li><a href="kontakty.html">Контакты</a></li></ul></div>' +
    '<div class="stack" style="--g:14px"><h4>Контакты</h4><a class="big-phone num" href="tel:+74954310547">+7 (495) 431-05-47</a><span>Пн–Пт, 9:00–18:00 (МСК)</span><a href="mailto:info@rottor-bot.online">info@rottor-bot.online</a></div>' +
    '</div><div class="f-bottom"><span class="f-legal"><span>© 2026 РОТТОР-БОТ</span><a href="privacy.html">Политика конфиденциальности</a></span><a class="dev" href="https://zimmer.su" target="_blank" rel="noopener"><span class="dev-l">Дизайн и разработка</span><span class="dev-n">ZIMMER<i>↗</i></span></a></div></div></footer>';

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  // меню
  var dd = document.getElementById('ddServices'), ddb = dd.querySelector('button');
  ddb.addEventListener('click', function (e) { e.stopPropagation(); var o = dd.classList.toggle('open'); ddb.setAttribute('aria-expanded', o); });
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) { dd.classList.remove('open'); ddb.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dd.classList.remove('open'); drawer.classList.remove('open'); document.body.classList.remove('pop-lock'); } });
  var drawer = document.getElementById('drawer');
  document.getElementById('burger').addEventListener('click', function () { drawer.classList.add('open'); document.body.classList.add('pop-lock'); });
  document.getElementById('drawerClose').addEventListener('click', function () { drawer.classList.remove('open'); document.body.classList.remove('pop-lock'); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('a')) { drawer.classList.remove('open'); document.body.classList.remove('pop-lock'); } });
  var hdr = document.getElementById('siteHeader');
  var onS = function () { hdr.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onS, { passive: true }); onS();

  // FAQ: иконка плюс
  document.querySelectorAll('.faq summary').forEach(function (s) { if (!s.querySelector('.pm')) s.insertAdjacentHTML('beforeend', '<span class="pm">' + I('i-plus') + '</span>'); });
  /* плавное открытие и закрытие вопросов */
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.faq details').forEach(function (d) {
    var sm = d.querySelector('summary'), a = d.querySelector('.a');
    if (!sm || !a || RM) return;
    sm.addEventListener('click', function (e) {
      e.preventDefault();
      if (d.dataset.busy) return; d.dataset.busy = 1;
      if (!d.open) {
        d.open = true;
        var h = a.scrollHeight;
        a.style.height = '0px'; a.style.opacity = '0';
        requestAnimationFrame(function () { a.style.height = h + 'px'; a.style.opacity = '1'; });
      } else {
        a.style.height = a.scrollHeight + 'px';
        requestAnimationFrame(function () { a.style.height = '0px'; a.style.opacity = '0'; });
        d.classList.add('closing');
      }
      a.addEventListener('transitionend', function te(ev) {
        if (ev.propertyName !== 'height') return;
        a.removeEventListener('transitionend', te);
        if (d.classList.contains('closing')) { d.open = false; d.classList.remove('closing'); }
        a.style.height = ''; a.style.opacity = ''; delete d.dataset.busy;
      });
    });
  });

  // кнопки из шапки блока: на телефоне показываем копию в конце блока
  document.querySelectorAll('.sec-head').forEach(function (h) {
    var btns = [].slice.call(h.querySelectorAll('.btn')).filter(function (b) { return !b.closest('h2,p'); });
    if (!btns.length || !h.parentElement) return;
    var more = document.createElement('div'); more.className = 'sec-more';
    btns.forEach(function (b) {
      var c = b.cloneNode(true); c.removeAttribute('id'); more.appendChild(c); b.classList.add('m-move');
      if (b.parentElement !== h) b.parentElement.classList.add('m-move-wrap');
    });
    h.parentElement.appendChild(more);
  });

  // слайдер кейсов на телефоне: точки-индикаторы
  [].slice.call(document.querySelectorAll('.case-set')).concat([].slice.call(document.querySelectorAll('.cols')).filter(function (r) { return !r.closest('.case-set'); })).forEach(function (row) {
    var cards = row.matches('.case-set') ? [].slice.call(row.querySelectorAll('.card.case')) : [].slice.call(row.children).filter(function (c) { return c.matches('.card.case'); });
    if (cards.length < 2) return;
    var dots = document.createElement('div'); dots.className = 'case-dots';
    cards.forEach(function (c, i) {
      var d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Кейс ' + (i + 1));
      d.addEventListener('click', function () { row.scrollTo({ left: c.offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: 'smooth' }); });
      dots.appendChild(d);
    });
    row.after(dots);
    var upd = function () {
      var x = row.scrollLeft, best = 0, bd = 1e9;
      cards.forEach(function (c, i) { var dd = Math.abs(c.offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft) - x); if (dd < bd) { bd = dd; best = i; } });
      [].forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === best ? 'true' : 'false'); });
    };
    row.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true }); upd();
  });

  // табы
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    // картинки скрытых табов грузим заранее, чтобы переключение было без задержки
    var pre = function () { box.querySelectorAll('img[loading="lazy"]').forEach(function (im) { im.loading = 'eager'; }); };
    if (document.readyState === 'complete') pre(); else window.addEventListener('load', pre);
    var tabs = [].slice.call(box.querySelectorAll('[role="tab"]'));
    function show(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t, pn = document.getElementById(x.getAttribute('aria-controls'));
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) x.removeAttribute('tabindex'); else x.setAttribute('tabindex', '-1');
        if (pn) { pn.hidden = !on; pn.classList.toggle('is-in', on); }
      });
      if (focus) t.focus();
      t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (j === null) return;
        e.preventDefault(); show(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
  });

  // ссылки на #zayavka: если на странице нет формы — ведём к футеру контактов
  if (!document.getElementById('zayavka')) document.querySelectorAll('a[href="#zayavka"]').forEach(function (a) { a.href = 'kontakty.html#zayavka'; });

  // ---------- анимации появления ----------
  (function () {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var vh = window.innerHeight;
    var groups = ['.cols', '.sys-grid', '.phases', '.faq', '.metrics', '.hero-sub', '.diag-flow', '.cta-steps', '.f-grid'];
    var singles = ['.sec-head', '.table-wrap', '.panel', '.cta-x', '.note-free', '.grid > .card', '.grid > .stack', '.page-hero + .section .card'];
    var marked = [];
    function mark(el, i, extra) {
      if (el.classList.contains('rv') || el.getBoundingClientRect().top < vh * 0.92) return;
      el.classList.add('rv'); if (extra) el.classList.add(extra);
      el.style.setProperty('--i', i || 0); marked.push(el);
    }
    groups.forEach(function (s) { document.querySelectorAll(s).forEach(function (g) { [].forEach.call(g.children, function (ch, i) { mark(ch, i % 8, 'rv-scale'); }); }); });
    singles.forEach(function (s) { document.querySelectorAll(s).forEach(function (el) { mark(el, 0); }); });
    document.querySelectorAll('.track').forEach(function (t) {
      if (t.getBoundingClientRect().top < vh * 0.92) return;
      t.classList.add('rv-track'); [].forEach.call(t.children, function (li, i) { li.style.setProperty('--i', i); mark(li, i); }); marked.push(t);
    });
    document.querySelectorAll('.phases').forEach(function (p) { marked.push(p); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.classList.contains('metric')) countUp(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    marked.forEach(function (el) { io.observe(el); });
    // счётчик для простых чисел в кейсах: «75%», «13,6%», «≈15 млн ₽»
    function countUp(el) {
      var m = el.textContent.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/); if (!m) return;
      var pre = m[1], num = parseFloat(m[2].replace(',', '.')), post = m[3], dec = (m[2].split(/[.,]/)[1] || '').length, t0 = null, dur = 1200;
      function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / dur), v = num * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + v.toFixed(dec).replace('.', ',') + post; if (k < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    }
    document.querySelectorAll('.case .metric').forEach(function (m) { if (m.getBoundingClientRect().top > vh * 0.92) { m.classList.add('count'); io.observe(m); } });
    window.addEventListener('beforeprint', function () { marked.forEach(function (el) { el.classList.add('in'); }); });
    // лёгкий параллакс иллюстрации героя за курсором
    var art = document.querySelector('.hero-art');
    if (art && window.matchMedia('(pointer:fine)').matches) {
      (art.closest('.hero, .page-hero') || document.body).addEventListener('mousemove', function (e) {
        var r = art.getBoundingClientRect(), x = (e.clientX - (r.left + r.width / 2)) / r.width, y = (e.clientY - (r.top + r.height / 2)) / r.height;
        art.style.transform = 'translate3d(' + (x * -12).toFixed(1) + 'px,' + (y * -10).toFixed(1) + 'px,0)';
      });
      art.style.transition = 'transform .4s var(--ease)';
    }
  })();
})();

/* аудиоплеер записей звонков: .rec[data-src] */
(function () {
  var all = [];
  function fmt(s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  document.querySelectorAll('.rec[data-src]').forEach(function (el) {
    var a = new Audio(); a.preload = 'metadata'; a.src = el.getAttribute('data-src'); all.push(a);
    var btn = el.querySelector('.rec-btn'), bar = el.querySelector('.rec-bar'), fill = bar.querySelector('i'), t = el.querySelector('.rec-time');
    a.addEventListener('loadedmetadata', function () { t.textContent = fmt(a.duration); });
    a.addEventListener('timeupdate', function () { if (a.duration) { fill.style.width = (a.currentTime / a.duration * 100) + '%'; t.textContent = fmt(a.duration - a.currentTime); } });
    a.addEventListener('ended', function () { el.classList.remove('playing'); fill.style.width = '0'; t.textContent = fmt(a.duration); btn.setAttribute('aria-label', 'Слушать запись'); });
    btn.addEventListener('click', function () {
      if (a.paused) { all.forEach(function (o) { if (o !== a && !o.paused) o.pause(); }); a.play(); } else a.pause();
    });
    a.addEventListener('play', function () { el.classList.add('playing'); btn.setAttribute('aria-label', 'Пауза'); });
    a.addEventListener('pause', function () { el.classList.remove('playing'); btn.setAttribute('aria-label', 'Слушать запись'); });
    bar.addEventListener('click', function (e) { if (!a.duration) return; var r = bar.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * a.duration; });
  });
})();
