/*
 * NEMS Lab website — one small script, no build step.
 * Content lives in /data/*.json. Interface text (menus, headings, buttons) lives in UI below.
 * To change lab content, edit the JSON files (see README.md), not this file.
 */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- interface text */
  var UI = {
    en: {
      skip: 'Skip to content',
      'nav.team': 'Team', 'nav.research': 'Research', 'nav.publications': 'Publications',
      'nav.gallery': 'Group Pictures', 'nav.news': 'News', 'nav.contact': 'Contact',
      'nav.label': 'Main navigation', 'news.filters': 'Filter news by type',
      menu: 'Menu', langBtn: '中文', langLabel: 'Switch to Traditional Chinese', themeLabel: 'Switch light / dark mode',
      'home.about': 'About us', 'home.group': 'Research group', 'home.lines': 'Our research', 'home.allResearch': 'Research details →',
      'home.news': 'Latest news', 'home.allNews': 'All news →', 'home.team': 'Meet the team', 'home.contact': 'Contact us',
      'research.title': 'Research', 'research.projects': 'Research projects',
      'research.directions': 'Research directions', 'research.fullFigure': 'View full-size figure',
      'research.details': 'Project details', 'research.team': 'Project team', 'research.alumni': 'Project alumni',
      'research.methods': 'Methods & tools', 'research.funding': 'Funding', 'research.collab': 'Collaborators',
      'pubs.title': 'Publications',
      'pubs.intro': 'Our peer-reviewed publications are listed below, grouped by year, newest first. The complete, up-to-date list is on',
      'pubs.and': 'and', 'pubs.search': 'Search title, author or journal', 'pubs.year': 'Year', 'pubs.allYears': 'All years',
      'pubs.count1': '{n} publication', 'pubs.countN': '{n} publications', 'pubs.none': 'No publications match your search.',
      'pubs.representative': 'Representative work', 'pubs.tags': 'Topics', 'pubs.allTags': 'All', 'pubs.abstract': 'Abstract',
      'ptype.preprint': 'Preprint', 'ptype.dissertation': 'Dissertation', 'ptype.conference': 'Conference', 'ptype.book': 'Book chapter', 'ptype.patent': 'Patent',
      'team.title': 'Team', 'team.pi': 'Principal Investigator', 'team.members': 'Members', 'team.affiliated': 'Affiliated Researchers',
      'team.alumni': 'Alumni', 'team.education': 'Education', 'team.courses': 'Courses', 'team.project': 'Project',
      'team.cosup': 'Co-supervisor', 'team.since': 'Since', 'team.membersSoon': 'Member profiles are coming soon.',
      'team.achievements': 'Student achievements', 'team.join': 'Join us',
      'team.joinText': 'Students interested in nanofluidics, membranes and energy research are welcome to contact Prof. Mai by email.',
      'role.postdoc': 'Postdoctoral Researcher', 'role.phd': 'Ph.D. Student', 'role.ms': 'M.S. Student', 'role.undergrad': 'Undergraduate Researcher',
      'role.affiliated': 'Affiliated Researcher', 'role.alumni': 'Alumni',
      'gallery.title': 'Group Pictures', 'gallery.lead': 'Lab life, conferences and celebrations.', 'gallery.soon': 'Photos are coming soon.',
      'news.title': 'News', 'news.upcoming': 'Upcoming events', 'news.past': 'Past events', 'news.all': 'All', 'news.more': 'Read more →',
      'type.award': 'Award', 'type.grant': 'Grant', 'type.publication': 'Publication', 'type.editorial': 'Editorial',
      'type.people': 'People', 'type.talk': 'Talk', 'type.event': 'Event', 'type.vacancy': 'Vacancy', 'type.other': 'Update',
      'contact.title': 'Contact', 'contact.lead': 'For research collaboration, student enquiries or visits, please get in touch.',
      'contact.person': 'Contact', 'contact.email': 'Email', 'contact.phone': 'Phone', 'contact.address': 'Address',
      'contact.profiles': 'Profiles', 'contact.map': 'Open in Google Maps',
      'notfound.title': 'Page not found', 'notfound.text': 'Sorry, that page does not exist.', 'notfound.home': 'Go to the home page',
      'error.load': 'Sorry, this content could not be loaded. Please refresh the page.',
      'link.email': 'Email', 'link.orcid': 'ORCID', 'link.scholar': 'Google Scholar', 'link.linkedin': 'LinkedIn',
      'link.github': 'GitHub', 'link.website': 'Website', 'link.doi': 'DOI',
      'holiday.label': 'Holiday controls', 'holiday.musicPlay': 'Play Merry Christmas', 'holiday.musicPause': 'Pause music',
      'holiday.musicTitle': 'We Wish You a Merry Christmas', 'holiday.snowOn': 'Snow: On', 'holiday.snowOff': 'Snow: Off',
      'holiday.snowLabel': 'Toggle falling snow'
    },
    zh: {
      skip: '跳至主要內容',
      'nav.team': '團隊成員', 'nav.research': '研究主題', 'nav.publications': '論文發表',
      'nav.gallery': '活動照片', 'nav.news': '最新消息', 'nav.contact': '聯絡我們',
      'nav.label': '主要導覽', 'news.filters': '依類別篩選消息',
      'topic.aerodynamics': '空氣動力學', 'topic.biomedical modelling': '生醫建模',
      'topic.droplet energy harvesting': '液滴能量擷取', 'topic.evaporation & capillary power': '蒸發與毛細發電',
      'topic.heat transfer & cloaking': '熱傳與隱形控制', 'topic.hydrogen storage': '儲氫',
      'topic.microfluidics & sensing': '微流體與感測', 'topic.osmotic energy': '滲透能',
      menu: '選單', langBtn: 'EN', langLabel: 'Switch to English', themeLabel: '切換淺色／深色模式',
      'home.about': '關於我們', 'home.group': '研究團隊', 'home.lines': '研究方向', 'home.allResearch': '研究詳情 →',
      'home.news': '最新消息', 'home.allNews': '所有消息 →', 'home.team': '認識團隊', 'home.contact': '聯絡我們',
      'research.title': '研究主題', 'research.projects': '研究計畫',
      'research.directions': '研究方向', 'research.fullFigure': '檢視原尺寸圖片',
      'research.details': '計畫內容', 'research.team': '計畫成員', 'research.alumni': '計畫校友',
      'research.methods': '研究方法與工具', 'research.funding': '研究計畫補助', 'research.collab': '合作學者',
      'pubs.title': '論文發表',
      'pubs.intro': '以下為本實驗室經同儕審查之論文，依年份由新至舊排列。完整且最新的著作列表請見',
      'pubs.and': '及', 'pubs.search': '搜尋標題、作者或期刊', 'pubs.year': '年份', 'pubs.allYears': '全部年份',
      'pubs.count1': '共 {n} 篇', 'pubs.countN': '共 {n} 篇', 'pubs.none': '沒有符合搜尋條件的論文。',
      'pubs.representative': '代表作', 'pubs.tags': '主題', 'pubs.allTags': '全部', 'pubs.abstract': '摘要',
      'ptype.preprint': '預印本', 'ptype.dissertation': '學位論文', 'ptype.conference': '研討會論文', 'ptype.book': '專書章節', 'ptype.patent': '專利',
      'team.title': '團隊成員', 'team.pi': '實驗室主持人', 'team.members': '成員', 'team.affiliated': '合作研究人員',
      'team.alumni': '畢業校友', 'team.education': '學歷', 'team.courses': '授課課程', 'team.project': '研究題目',
      'team.cosup': '共同指導', 'team.since': '加入', 'team.membersSoon': '成員介紹即將更新。',
      'team.achievements': '學生獲獎', 'team.join': '加入我們',
      'team.joinText': '對奈米流體、薄膜與能源研究有興趣的同學，歡迎來信與梅老師聯繫。',
      'role.postdoc': '博士後研究員', 'role.phd': '博士生', 'role.ms': '碩士生', 'role.undergrad': '大學部專題生',
      'role.affiliated': '合作研究人員', 'role.alumni': '校友',
      'gallery.title': '活動照片', 'gallery.lead': '實驗室生活、研討會與慶祝活動。', 'gallery.soon': '照片即將更新。',
      'news.title': '最新消息', 'news.upcoming': '近期活動', 'news.past': '過往消息', 'news.all': '全部', 'news.more': '閱讀更多 →',
      'type.award': '獲獎', 'type.grant': '研究計畫', 'type.publication': '論文', 'type.editorial': '編輯',
      'type.people': '成員', 'type.talk': '演講', 'type.event': '活動', 'type.vacancy': '招生', 'type.other': '消息',
      'contact.title': '聯絡我們', 'contact.lead': '研究合作、學生諮詢或參訪，歡迎與我們聯繫。',
      'contact.person': '聯絡人', 'contact.email': '電子郵件', 'contact.phone': '電話', 'contact.address': '地址',
      'contact.profiles': '學術檔案', 'contact.map': '在 Google 地圖開啟',
      'notfound.title': '找不到頁面', 'notfound.text': '抱歉，您要找的頁面不存在。', 'notfound.home': '回到首頁',
      'error.load': '抱歉，內容無法載入，請重新整理頁面。',
      'link.email': 'Email', 'link.orcid': 'ORCID', 'link.scholar': 'Google Scholar', 'link.linkedin': 'LinkedIn',
      'link.github': 'GitHub', 'link.website': '個人網站', 'link.doi': 'DOI',
      'holiday.label': '節慶效果控制', 'holiday.musicPlay': '播放聖誕歌', 'holiday.musicPause': '暫停音樂',
      'holiday.musicTitle': '祝你聖誕快樂', 'holiday.snowOn': '下雪：開', 'holiday.snowOff': '下雪：關',
      'holiday.snowLabel': '切換飄雪效果'
    }
  };

  var NAV = [
    ['/team.html', 'nav.team', 'team'],
    ['/research.html', 'nav.research', 'research'],
    ['/publications.html', 'nav.publications', 'publications'],
    ['/gallery.html', 'nav.gallery', 'gallery'],
    ['/news.html', 'nav.news', 'news'],
    ['/contact.html', 'nav.contact', 'contact']
  ];
  var MEMBER_GROUPS = ['postdoc', 'phd', 'ms', 'undergrad'];
  var PLACEHOLDER = '/assets/img/people/placeholder.svg';

  var ICONS = {
    membrane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="10.5" width="18" height="3" rx="1.5"/><circle cx="7" cy="6" r="1.6"/><circle cx="12" cy="4.5" r="1.6"/><circle cx="17" cy="6" r="1.6"/><path d="M7 17v3M12 16v4M17 17v3"/></svg>',
    nano: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    h2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="12" r="4.5"/><circle cx="16" cy="12" r="4.5"/><path d="M6.5 10v4M9.5 10v4M6.5 12h3M14.5 10v4M17.5 10v4M14.5 12h3"/></svg>',
    flow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 16c3-3 6 3 9 0s6 3 9 0"/></svg>'
  };
  var SVG_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var SVG_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SVG_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var SVG_MUSIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
  var SVG_PAUSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
  var SVG_SNOW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M4.93 7.5l14.14 9M19.07 7.5l-14.14 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>';

  /* ---------------------------------------------------------------- state */
  var root = document.documentElement;
  var page = document.body.getAttribute('data-page') || 'home';
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  var lang = root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
  var data = {};
  var pubFilter = { q: '', year: '', tag: '' };
  var newsFilter = '';

  /* ---------------------------------------------------------------- helpers */
  function ui(key) { return (UI[lang] && UI[lang][key]) || UI.en[key] || key; }
  function topicLabel(tag) { return (UI[lang] && UI[lang]['topic.' + tag]) || tag; }
  function tr(v) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    return v[lang] || v.en || '';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) {
    u = String(u || '').trim();
    return /^(https?:|mailto:|tel:|\/)/i.test(u) ? esc(u) : '';
  }
  function doiUrl(d) {
    d = String(d || '').trim();
    if (!d) return '';
    return /^https?:/i.test(d) ? d : 'https://doi.org/' + d.replace(/^doi:\s*/i, '');
  }
  function flag(cc) {
    cc = String(cc || '').toUpperCase();
    if (!/^[A-Z]{2}$/.test(cc)) return '';
    return '<span class="flag" role="img" aria-label="' + cc + '">' +
      String.fromCodePoint(0x1F1E6 + cc.charCodeAt(0) - 65, 0x1F1E6 + cc.charCodeAt(1) - 65) + '</span>';
  }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDate(s) {
    var p = String(s || '').split('-');
    var y = p[0], m = p[1] ? parseInt(p[1], 10) : 0, d = p[2] ? parseInt(p[2], 10) : 0;
    if (!y) return '';
    if (lang === 'zh') return y + ' 年' + (m ? ' ' + m + ' 月' : '') + (d ? ' ' + d + ' 日' : '');
    return (d ? d + ' ' : '') + (m ? MONTHS[m - 1] + ' ' : '') + y;
  }
  // "2026-12" sorts as the end of December; "2026" (no month) sorts below everything else dated 2026.
  function dateKey(s) {
    var p = String(s || '').split('-');
    if (!p[1]) return (p[0] || '0000') + '-00-00';
    return p[0] + '-' + p[1] + '-' + (p[2] || '99');
  }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function byDateDesc(a, b) { return dateKey(b.date).localeCompare(dateKey(a.date)); }
  function loadJSON(name) {
    if (data[name]) return Promise.resolve(data[name]);
    return fetch('/data/' + name + '.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' for /data/' + name + '.json');
      return r.json();
    }).then(function (j) { data[name] = j; return j; });
  }
  function content() { return document.getElementById('content'); }
  function img(src, alt, cls) {
    var s = safeUrl(src) || PLACEHOLDER;
    var sizes = { 'pi-photo': [192, 192], avatar: [88, 88], mini: [32, 32], 'news-img': [192, 144], 'pub-thumb': [128, 96] };
    var size = sizes[cls];
    var dimensions = size ? ' width="' + size[0] + '" height="' + size[1] + '"' : '';
    return '<img src="' + s + '" alt="' + esc(alt || '') + '" loading="lazy"' + dimensions + (cls ? ' class="' + cls + '"' : '') +
      ' onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">';
  }
  function pageHead(titleKey, leadHtml) {
    return '<section class="page-head"><div class="wrap">' +
      '<h1>' + esc(ui(titleKey)) + '</h1>' + (leadHtml ? '<p class="lead">' + leadHtml + '</p>' : '') +
      '</div></section>';
  }

  /* ---------------------------------------------------------------- header / footer */
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function renderHeader() {
    var links = NAV.map(function (n) {
      var cur = n[2] === page ? ' aria-current="page"' : '';
      return '<li><a href="' + n[0] + '"' + cur + '>' + esc(ui(n[1])) + '</a></li>';
    }).join('');
    var site = data.site || {};
    document.getElementById('site-header').innerHTML =
      '<a class="skip-link" href="#content">' + esc(ui('skip')) + '</a>' +
      '<header class="site-header"><div class="wrap">' +
        '<a class="brand" href="/"' + (page === 'home' ? ' aria-current="page"' : '') + '>' +
          '<img src="/assets/img/logo.png" alt="" width="40" height="40">' +
          '<span class="brand-text"><strong>NEMS Lab</strong><span>' + esc(tr(site.name)) + '</span></span></a>' +
        '<nav class="site-nav" id="site-nav" aria-label="' + esc(ui('nav.label')) + '"><ul>' + links + '</ul></nav>' +
        '<div class="header-tools">' +
          '<button type="button" class="icon-btn" id="lang-btn" lang="' + (lang === 'en' ? 'zh-Hant' : 'en') + '" aria-label="' + esc(ui('langLabel')) + '">' + esc(ui('langBtn')) + '</button>' +
          '<button type="button" class="icon-btn" id="theme-btn" aria-label="' + esc(ui('themeLabel')) + '" title="' + esc(ui('themeLabel')) + '">' + (isDark() ? SVG_SUN : SVG_MOON) + '</button>' +
          '<button type="button" class="icon-btn menu-btn" id="menu-btn" aria-controls="site-nav" aria-expanded="false" aria-label="' + esc(ui('menu')) + '">' + SVG_MENU + '</button>' +
        '</div>' +
      '</div></header>';

    document.getElementById('lang-btn').addEventListener('click', function () { setLang(lang === 'en' ? 'zh' : 'en'); });
    document.getElementById('theme-btn').addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store.set('nems-theme', next);
      this.innerHTML = next === 'dark' ? SVG_SUN : SVG_MOON;
    });
    var menuBtn = document.getElementById('menu-btn');
    var nav = document.getElementById('site-nav');
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.addEventListener('keydown', function (e) {
    var nav = document.getElementById('site-nav');
    var menuBtn = document.getElementById('menu-btn');
    if (e.key === 'Escape' && nav && nav.classList.contains('open')) {
      nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus();
    }
  });

  function renderFooter() {
    var s = data.site || {};
    var c = s.contact || {};
    var l = s.links || {};
    var profiles = [];
    if (l.orcid) profiles.push('<a href="' + safeUrl(l.orcid) + '">ORCID</a>');
    if (l.scholar) profiles.push('<a href="' + safeUrl(l.scholar) + '">Google Scholar</a>');
    if (l.linkedin) profiles.push('<a href="' + safeUrl(l.linkedin) + '">LinkedIn</a>');
    if (l.github) profiles.push('<a href="' + safeUrl(l.github) + '">GitHub</a>');
    document.getElementById('site-footer').innerHTML =
      '<footer class="site-footer"><div class="wrap">' +
        '<div><strong>' + esc(tr(s.name) || 'NEMS Lab') + '</strong>' +
          '<p>' + esc(tr(s.department)) + ' · ' + esc(tr(s.university)) + '</p>' +
          '<p>© ' + new Date().getFullYear() + ' ' + esc(tr(c.person)) + ' · NEMS Lab, YunTech</p></div>' +
        '<div>' + (c.email ? '<p><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></p>' : '') +
          (profiles.length ? '<p>' + profiles.join(' · ') + '</p>' : '') + '</div>' +
      '</div></footer>';
  }

  /* ---------------------------------------------------------------- shared blocks */
  function linesOverview(lines, linkBase) {
    return '<ul class="lines-overview">' + lines.map(function (l) {
      return '<li><a href="' + linkBase + '#' + esc(l.id) + '">' +
        '<span class="icon" aria-hidden="true">' + (ICONS[l.icon] || ICONS.nano) + '</span>' +
        '<span class="label">' + esc(tr(l.title)) + '</span></a></li>';
    }).join('') + '</ul>';
  }

  function newsRow(n) {
    var type = n.type || 'other';
    var title = tr(n.title) || tr(n.text);
    var link = safeUrl(n.link);
    return '<li class="news-item"><time datetime="' + esc(n.date) + '">' + esc(fmtDate(n.date)) + '</time>' +
      '<div><span class="tag ' + esc(type) + '">' + esc(ui('type.' + type)) + '</span>' +
      (link ? '<a href="' + link + '">' + esc(title) + '</a>' : esc(title)) + '</div></li>';
  }

  function newsCard(n) {
    var type = n.type || 'other';
    var link = safeUrl(n.link);
    var meta = [esc(fmtDate(n.date))];
    if (tr(n.location)) meta.push(esc(tr(n.location)));
    return '<article class="news-card' + (n.image ? ' has-image' : '') + '">' +
      (n.image ? img(n.image, tr(n.title), 'news-img') : '') +
      '<div class="news-body">' +
        '<p class="news-meta"><span class="tag ' + esc(type) + '">' + esc(ui('type.' + type)) + '</span>' +
          '<time datetime="' + esc(n.date) + '">' + meta.join(' · ') + '</time></p>' +
        (tr(n.title) ? '<h3>' + esc(tr(n.title)) + '</h3>' : '') +
        '<p>' + esc(tr(n.text)) + '</p>' +
        (link ? '<p><a href="' + link + '">' + esc(ui('news.more')) + '</a></p>' : '') +
      '</div></article>';
  }

  function personLinks(m) {
    var l = m.links || {};
    var out = [];
    if (l.email) out.push('<a href="mailto:' + esc(l.email) + '">' + esc(ui('link.email')) + '</a>');
    ['orcid', 'scholar', 'linkedin', 'github', 'website'].forEach(function (k) {
      if (l[k]) out.push('<a href="' + safeUrl(l[k]) + '">' + esc(ui('link.' + k)) + '</a>');
    });
    return out.length ? '<div class="links">' + out.join('') + '</div>' : '';
  }
  function displayName(m) {
    if (lang === 'zh' && m.name_zh) return esc(m.name_zh) + '<span class="name-alt" lang="en">' + esc(m.name) + '</span>';
    return esc(m.name) + (m.name_zh ? '<span class="name-alt" lang="zh-Hant">' + esc(m.name_zh) + '</span>' : '');
  }
  function period(m) {
    if (m.start && m.end) return esc(fmtDate(m.start)) + ' – ' + esc(fmtDate(m.end));
    if (m.start) return esc(ui('team.since')) + ' ' + esc(fmtDate(m.start));
    return '';
  }
  function roleLine(m) {
    var t = tr(m.title) || ui('role.' + m.group);
    var dept = tr(m.department);
    return '<p class="role">' + esc(t) + (dept ? '<span class="dept">' + esc(dept) + '</span>' : '') + '</p>';
  }
  function memberCard(m) {
    var p = period(m);
    return '<article class="card member">' + img(m.photo, m.name, 'avatar') +
      '<div><h3>' + displayName(m) + flag(m.country) + '</h3>' + roleLine(m) +
      (m.cosupervisor ? '<p class="small muted">' + esc(ui('team.cosup')) + ': ' + esc(m.cosupervisor) + '</p>' : '') +
      (p ? '<p class="small muted">' + p + '</p>' : '') +
      (tr(m.project) ? '<p class="focus"><em>' + esc(ui('team.project')) + ':</em> ' + esc(tr(m.project)) + '</p>' : '') +
      personLinks(m) + '</div></article>';
  }
  function piBlock(m) {
    var edu = (m.education || []).map(function (e) { return '<li>' + esc(tr(e)) + '</li>'; }).join('');
    var courses = (m.courses || []).map(function (c) { return '<li>' + esc(tr(c)) + '</li>'; }).join('');
    var p = period(m);
    return '<article class="card pi">' + img(m.photo, m.name, 'pi-photo') +
      '<div><h3>' + displayName(m) + flag(m.country) + '</h3>' + roleLine(m) +
      (p ? '<p class="small muted">' + p + '</p>' : '') +
      (tr(m.project) ? '<p class="focus">' + esc(tr(m.project)) + '</p>' : '') +
      '<div class="pi-lists">' +
        (edu ? '<div><h4>' + esc(ui('team.education')) + '</h4><ul class="plain-list">' + edu + '</ul></div>' : '') +
        (courses ? '<div><h4>' + esc(ui('team.courses')) + '</h4><ul class="plain-list">' + courses + '</ul></div>' : '') +
      '</div>' + personLinks(m) + '</div></article>';
  }

  function findPerson(name) {
    var list = (data.people && data.people.members) || [];
    for (var i = 0; i < list.length; i++) if (list[i].name === name || list[i].name_zh === name) return list[i];
    return null;
  }
  function avatarRow(label, names) {
    if (!names || !names.length) return '';
    return '<div class="avatar-row"><span class="label">' + esc(label) + ':</span><ul>' + names.map(function (n) {
      var p = findPerson(n);
      var shown = p ? (lang === 'zh' && p.name_zh ? p.name_zh : p.name) : n;
      return '<li title="' + esc(shown) + '">' + img(p && p.photo, shown, 'mini') + '<span>' + esc(shown) + '</span></li>';
    }).join('') + '</ul></div>';
  }
  function graphicalAbstract(owner) {
    var figure = owner.graphicalAbstract;
    if (!figure) return '';
    var url = safeUrl(doiUrl(figure.doi));
    var title = esc(tr(figure.caption));
    var credit = url ? '<a href="' + url + '">' + title + '</a>' : title;
    var src = safeUrl(figure.src);
    var alt = tr(figure.alt);
    if (!src || !alt) return '<p class="paper-caption">' + credit + '</p>';
    var dimensions = figure.width && figure.height
      ? ' width="' + esc(figure.width) + '" height="' + esc(figure.height) + '"' : '';
    return '<figure class="paper-figure"><a class="figure-link" href="' + src + '">' +
      '<img src="' + src + '" alt="' + esc(alt) + '"' + dimensions + ' loading="lazy" decoding="async">' +
      '<span class="figure-action">' + esc(ui('research.fullFigure')) + '</span></a>' +
      '<figcaption class="paper-caption">' + credit + '</figcaption></figure>';
  }

  function projectBlock(p) {
    var images = (p.images || []).filter(Boolean);
    var gallery = images.length
      ? '<div class="project-images' + (images.length > 1 ? ' strip' : '') + '">' + images.map(function (s) { return img(s, tr(p.title)); }).join('') + '</div>'
      : '';
    var details = (p.details || []).map(function (d) { return '<p>' + esc(tr(d)) + '</p>'; }).join('');
    var figure = graphicalAbstract(p);
    return '<article class="project' + (figure ? ' project-with-figure' : '') + '">' +
      '<div class="project-copy"><h4>' + esc(tr(p.title)) +
      (p.tag ? ' <span class="tag">' + esc(tr(p.tag)) + '</span>' : '') + '</h4>' +
      gallery + avatarRow(ui('research.team'), p.members) +
      avatarRow(ui('research.alumni'), p.alumni) + details + '</div>' + figure +
      '</article>';
  }
  function projectSection() {
    var r = data.research;
    var projects = r.projects || [];
    if (!projects.length) return '';
    var html = '';
    (r.lines || []).forEach(function (l) {
      var list = projects.filter(function (p) { return p.line === l.id; });
      html += '<section class="line-group" id="' + esc(l.id) + '">' +
        '<div class="line-heading"><h3>' + esc(tr(l.title)) + '</h3>' +
        '<p>' + esc(tr(l.summary)) + '</p></div>' +
        list.map(projectBlock).join('') + graphicalAbstract(l) + '</section>';
    });
    var other = projects.filter(function (p) { return !(r.lines || []).some(function (l) { return l.id === p.line; }); });
    if (other.length) html += '<div class="line-group">' + other.map(projectBlock).join('') + '</div>';
    return '<section class="research-projects" aria-labelledby="projects-title"><div class="wrap">' +
      '<h2 class="visually-hidden" id="projects-title">' + esc(ui('research.projects')) + '</h2>' + html + '</div></section>';
  }

  /* ---------------------------------------------------------------- pages */
  var PAGES = {
    home: {
      needs: ['site', 'research', 'news'],
      render: function () {
        var s = data.site;
        var photo = s.homepagePhoto;
        var photoUrl = photo && safeUrl(photo.src);
        var groupPhoto = photoUrl ? '<figure class="home-photo"><img src="' + photoUrl +
          '" alt="' + esc(tr(photo.alt)) + '" width="' + esc(photo.width) + '" height="' + esc(photo.height) +
          '" loading="lazy" decoding="async">' +
          (tr(photo.caption) ? '<figcaption>' + esc(tr(photo.caption)) + '</figcaption>' : '') + '</figure>' : '';
        var news = data.news.slice().sort(byDateDesc).slice(0, 3).map(newsRow).join('');
        return '<section class="hero"><div class="wrap">' +
            '<h1>' + (lang === 'zh' ? esc(tr(s.name)).replace('與', '與<wbr>') : esc(tr(s.name))) + '</h1>' +
            '<p class="hero-sub">' + esc(tr(s.department)) + '<br>' + esc(tr(s.university)) + '</p>' +
          '</div></section>' +
          '<section class="section"><div class="wrap about">' +
            '<div><span class="eyebrow">' + esc(ui('home.about')) + '</span>' +
              '<h2>' + esc(ui('home.group')) + '</h2>' +
              '<p class="lead"><strong>' + esc(tr(s.tagline)) + '.</strong></p><p>' + esc(tr(s.about)) + '</p>' +
              '<p class="btn-row"><a class="btn" href="/team.html">' + esc(ui('home.team')) + '</a>' +
              '<a class="btn outline" href="/contact.html">' + esc(ui('home.contact')) + '</a></p></div>' +
            groupPhoto +
          '</div></section>' +
          '<section class="section"><div class="wrap">' +
            '<div class="section-head"><h2>' + esc(ui('home.lines')) + '</h2><a href="/research.html">' + esc(ui('home.allResearch')) + '</a></div>' +
            linesOverview(data.research.lines || [], '/research.html') +
          '</div></section>' +
          '<section class="section"><div class="wrap">' +
            '<div class="section-head"><h2>' + esc(ui('home.news')) + '</h2><a href="/news.html">' + esc(ui('home.allNews')) + '</a></div>' +
            '<ul class="news-list">' + news + '</ul>' +
          '</div></section>';
      }
    },

    research: {
      needs: ['site', 'research', 'people'],
      render: function () {
        var r = data.research;
        var lines = r.lines || [];
        var directions = '<nav class="research-topics" aria-label="' + esc(ui('research.directions')) + '"><ul>' +
          lines.map(function (l) {
            return '<li><a href="#' + esc(l.id) + '">' + esc(tr(l.navLabel || l.title)) + '</a></li>';
          }).join('') + '</ul></nav>';
        var overview = r.overviewImage
          ? '<figure class="overview">' + img(r.overviewImage, ui('research.title')) + '</figure>'
          : '';
        var methods = (r.methods || []).map(function (m) { return '<li>' + esc(tr(m)) + '</li>'; }).join('');
        var funding = (r.funding || []).map(function (f) {
          return '<li>' + esc(tr(f.agency)) + (f.id ? ' — <span class="nowrap">' + esc(f.id) + '</span>' : '') +
            (f.role ? ' <span class="muted">(' + esc(tr(f.role)) + ')</span>' : '') + '</li>';
        }).join('');
        var collab = (r.collaborators || []).map(function (c) {
          var aff = tr(c.affiliation);
          return '<li>' + esc(tr(c.name)) + (aff ? ', <span class="muted">' + esc(aff) + '</span>' : '') + '</li>';
        }).join('');
        var headline = tr(r.headline).split('\n').map(esc).join('<br>');
        return '<section class="research-hero"><div class="wrap">' +
          '<h1><span class="research-page-title">' + esc(ui('research.title')) + '</span>' +
          '<span class="research-headline">' + (headline || esc(ui('research.title'))) + '</span></h1>' +
          '<p class="research-intro">' + esc(tr(r.intro)) + '</p></div></section>' +
          '<div class="wrap">' + directions + overview + '</div>' +
          projectSection() +
          (tr(r.closing) ? '<div class="research-closing wrap"><p>' + esc(tr(r.closing)) + '</p></div>' : '') +
          '<section class="section research-resources"><div class="wrap two-col">' +
            (methods ? '<div><h2>' + esc(ui('research.methods')) + '</h2><ul class="plain-list">' + methods + '</ul></div>' : '') +
            (funding ? '<div><h2>' + esc(ui('research.funding')) + '</h2><ul class="plain-list">' + funding + '</ul></div>' : '') +
          '</div></section>' +
          (collab ? '<section class="section research-collaborators"><div class="wrap"><h2>' + esc(ui('research.collab')) + '</h2><ul class="plain-list">' + collab + '</ul></div></section>' : '');
      }
    },

    publications: {
      needs: ['site', 'publications'],
      render: function () {
        var links = data.site.links || {};
        var intro = esc(ui('pubs.intro')) + ' <a href="' + safeUrl(links.scholar) + '">Google Scholar</a> ' +
          esc(ui('pubs.and')) + ' <a href="' + safeUrl(links.orcid) + '">ORCID</a>.';
        var years = {}; var tags = {};
        data.publications.forEach(function (p) {
          if (p.year) years[p.year] = true;
          (p.tags || []).forEach(function (t) { tags[t] = true; });
        });
        var yearOpts = Object.keys(years).sort().reverse().map(function (y) {
          return '<option value="' + esc(y) + '"' + (String(pubFilter.year) === y ? ' selected' : '') + '>' + esc(y) + '</option>';
        }).join('');
        var tagList = Object.keys(tags).sort();
        var chips = tagList.length ? '<div class="chips" role="group" aria-label="' + esc(ui('pubs.tags')) + '">' +
          [''].concat(tagList).map(function (t) {
            return '<button type="button" class="chip" data-tag="' + esc(t) + '" aria-pressed="' + (pubFilter.tag === t) + '">' + esc(t ? topicLabel(t) : ui('pubs.allTags')) + '</button>';
          }).join('') + '</div>' : '';
        return pageHead('pubs.title', intro) +
          '<section class="section page-content"><div class="wrap narrow">' +
            '<div class="filters">' +
              '<label class="field">' + esc(ui('pubs.search')) + '<input type="search" id="pub-q" value="' + esc(pubFilter.q) + '" autocomplete="off"></label>' +
              '<label class="field">' + esc(ui('pubs.year')) + '<select id="pub-year"><option value="">' + esc(ui('pubs.allYears')) + '</option>' + yearOpts + '</select></label>' +
            '</div>' + chips +
            '<p class="result-count" id="pub-count" aria-live="polite"></p>' +
            '<div id="pub-results"></div>' +
          '</div></section>';
      },
      after: function () {
        var q = document.getElementById('pub-q');
        var y = document.getElementById('pub-year');
        q.addEventListener('input', function () { pubFilter.q = q.value; renderPubResults(); });
        y.addEventListener('change', function () { pubFilter.year = y.value; renderPubResults(); });
        Array.prototype.forEach.call(document.querySelectorAll('.chip[data-tag]'), function (b) {
          b.addEventListener('click', function () {
            pubFilter.tag = b.getAttribute('data-tag');
            Array.prototype.forEach.call(document.querySelectorAll('.chip[data-tag]'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
            renderPubResults();
          });
        });
        renderPubResults();
      }
    },

    team: {
      needs: ['site', 'people'],
      render: function () {
        var p = data.people;
        var all = p.members || [];
        var pis = all.filter(function (m) { return m.group === 'pi'; });
        var members = all.filter(function (m) { return MEMBER_GROUPS.indexOf(m.group) >= 0; }).sort(function (a, b) {
          var g = MEMBER_GROUPS.indexOf(a.group) - MEMBER_GROUPS.indexOf(b.group);
          return g || String(a.start || '').localeCompare(String(b.start || ''));
        });
        var affiliated = all.filter(function (m) { return m.group === 'affiliated'; });
        var alumni = all.filter(function (m) { return m.group === 'alumni'; }).sort(function (a, b) {
          return String(b.end || '').localeCompare(String(a.end || ''));
        });
        var ach = (p.achievements || []).map(function (a) { return '<li>' + esc(tr(a)) + '</li>'; }).join('');
        var email = data.site.contact && data.site.contact.email;
        return pageHead('team.title', '') +
          '<section class="section"><div class="wrap"><h2>' + esc(ui('team.pi')) + '</h2>' + pis.map(piBlock).join('') + '</div></section>' +
          '<section class="section"><div class="wrap"><h2>' + esc(ui('team.members')) + '</h2>' +
            (members.length ? '<div class="member-grid">' + members.map(memberCard).join('') + '</div>' : '<p class="empty">' + esc(ui('team.membersSoon')) + '</p>') +
          '</div></section>' +
          (affiliated.length ? '<section class="section"><div class="wrap"><h2>' + esc(ui('team.affiliated')) + '</h2><div class="member-grid">' + affiliated.map(memberCard).join('') + '</div></div></section>' : '') +
          ((alumni.length || p.alumniNote) ? '<section class="section"><div class="wrap"><h2>' + esc(ui('team.alumni')) + '</h2>' +
            (p.alumniNote ? '<p>' + esc(tr(p.alumniNote)) + '</p>' : '') +
            (alumni.length ? '<div class="member-grid">' + alumni.map(memberCard).join('') + '</div>' : '') + '</div></section>' : '') +
          (ach ? '<section class="section"><div class="wrap"><h2>' + esc(ui('team.achievements')) + '</h2><ul class="plain-list">' + ach + '</ul></div></section>' : '') +
          '<section class="section"><div class="wrap"><h2>' + esc(ui('team.join')) + '</h2><p>' + esc(ui('team.joinText')) +
            (email ? ' <a href="mailto:' + esc(email) + '">' + esc(email) + '</a>' : '') + '</p></div></section>';
      }
    },

    gallery: {
      needs: ['site', 'gallery'],
      render: function () {
        var albums = (data.gallery.albums || []).slice().sort(byDateDesc);
        var body = albums.length ? albums.map(function (a) {
          return '<section class="album"><h2>' + esc(tr(a.title)) + '</h2>' +
            '<p class="muted small">' + esc(fmtDate(a.date)) + (tr(a.location) ? ' · ' + esc(tr(a.location)) : '') + '</p>' +
            '<div class="photo-grid">' + (a.images || []).map(function (im) {
              var cap = tr(im.caption);
              return '<figure><a href="' + safeUrl(im.src) + '" target="_blank" rel="noopener">' + img(im.src, cap || tr(a.title)) + '</a>' +
                (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>';
            }).join('') + '</div></section>';
        }).join('') : '<p class="empty">' + esc(ui('gallery.soon')) + '</p>';
        return pageHead('gallery.title', esc(ui('gallery.lead'))) + '<section class="section"><div class="wrap">' + body + '</div></section>';
      }
    },

    news: {
      needs: ['site', 'news'],
      render: function () {
        var types = {};
        data.news.forEach(function (n) { types[n.type || 'other'] = true; });
        var chips = '<div class="chips" role="group" aria-label="' + esc(ui('news.filters')) + '">' + [''].concat(Object.keys(types).sort()).map(function (t) {
          return '<button type="button" class="chip" data-type="' + esc(t) + '" aria-pressed="' + (newsFilter === t) + '">' + esc(t ? ui('type.' + t) : ui('news.all')) + '</button>';
        }).join('') + '</div>';
        return pageHead('news.title', '') +
          '<section class="section page-content"><div class="wrap narrow">' + chips + '<div id="news-results"></div></div></section>';
      },
      after: function () {
        Array.prototype.forEach.call(document.querySelectorAll('.chip[data-type]'), function (b) {
          b.addEventListener('click', function () {
            newsFilter = b.getAttribute('data-type');
            Array.prototype.forEach.call(document.querySelectorAll('.chip[data-type]'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
            renderNewsResults();
          });
        });
        renderNewsResults();
      }
    },

    contact: {
      needs: ['site'],
      render: function () {
        var s = data.site; var c = s.contact || {}; var l = s.links || {};
        return pageHead('contact.title', esc(ui('contact.lead'))) +
          '<section class="section"><div class="wrap narrow"><div class="card"><dl class="contact-list">' +
            '<dt>' + esc(ui('contact.person')) + '</dt><dd>' + esc(tr(c.person)) + '<br><span class="muted">' + esc(tr(s.name)) + '</span></dd>' +
            (c.email ? '<dt>' + esc(ui('contact.email')) + '</dt><dd><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></dd>' : '') +
            (c.phone ? '<dt>' + esc(ui('contact.phone')) + '</dt><dd><a href="' + safeUrl(c.phoneLink) + '">' + esc(c.phone) + '</a></dd>' : '') +
            (c.address ? '<dt>' + esc(ui('contact.address')) + '</dt><dd>' + esc(tr(c.address)) +
              (c.mapUrl ? '<br><a href="' + safeUrl(c.mapUrl) + '" rel="noopener">' + esc(ui('contact.map')) + '</a>' : '') + '</dd>' : '') +
            '<dt>' + esc(ui('contact.profiles')) + '</dt><dd>' +
              (l.orcid ? '<a href="' + safeUrl(l.orcid) + '">ORCID</a>' : '') + (l.orcid && l.scholar ? ' · ' : '') +
              (l.scholar ? '<a href="' + safeUrl(l.scholar) + '">Google Scholar</a>' : '') + '</dd>' +
          '</dl></div></div></section>';
      }
    },

    notfound: {
      needs: ['site'],
      render: function () {
        return pageHead('notfound.title', esc(ui('notfound.text')) + ' <a href="/">' + esc(ui('notfound.home')) + '</a>.');
      }
    }
  };

  /* ---------------------------------------------------------------- publications + news results */
  function pubText(p) {
    return [p.title, p.authors, p.journal, p.volume, p.article, p.year, (p.tags || []).join(' '), p.doi, p.abstract].join(' ').toLowerCase();
  }
  function renderPubResults() {
    // Number every paper once, newest first, so numbers stay stable while filtering.
    var sorted = data.publications.slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
    var total = sorted.length;
    sorted.forEach(function (p, i) { p._n = total - i; });
    var q = pubFilter.q.trim().toLowerCase();
    var list = sorted.filter(function (p) {
      if (pubFilter.year && String(p.year) !== String(pubFilter.year)) return false;
      if (pubFilter.tag && (p.tags || []).indexOf(pubFilter.tag) < 0) return false;
      if (q) { var hay = pubText(p); return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; }); }
      return true;
    });
    var n = list.length;
    document.getElementById('pub-count').textContent = ui(n === 1 ? 'pubs.count1' : 'pubs.countN').replace('{n}', n);
    var box = document.getElementById('pub-results');
    if (!n) { box.innerHTML = '<p class="empty">' + esc(ui('pubs.none')) + '</p>'; return; }
    var groups = {}; var order = [];
    list.forEach(function (p) { var y = p.year || '—'; if (!groups[y]) { groups[y] = []; order.push(y); } groups[y].push(p); });
    box.innerHTML = order.map(function (y) {
      return '<section class="year-group"><h2>' + esc(y) + '</h2><ol class="pub-list">' + groups[y].map(pubEntry).join('') + '</ol></section>';
    }).join('');
  }
  // Bold the lab PI's name in author lists (names listed in site.json → highlightAuthors).
  function authorsHtml(a) {
    var out = esc(a);
    ((data.site && data.site.highlightAuthors) || []).forEach(function (n) {
      out = out.split(esc(n)).join('<strong>' + esc(n) + '</strong>');
    });
    return out;
  }
  function pubEntry(p) {
    var venue = '<em>' + esc(p.journal) + '</em>' + (p.volume ? ' ' + esc(p.volume) : '') +
      (p.year ? ' (' + esc(p.year) + ')' : '') + (p.article ? ' ' + esc(p.article) : '');
    var doi = doiUrl(p.doi);
    var href = safeUrl(p.url) || safeUrl(doi);
    var type = p.type && p.type !== 'article' ? '<span class="tag">' + esc(ui('ptype.' + p.type)) + '</span>' : '';
    var badges = (p.representative ? '<span class="tag award">' + esc(ui('pubs.representative')) + '</span>' : '') +
      (p.tags || []).map(function (t) { return '<span class="tag">' + esc(topicLabel(t)) + '</span>'; }).join('');
    var title = p.title ? '<div class="pub-title">' + (href ? '<a href="' + href + '">' + esc(p.title) + '</a>' : esc(p.title)) + '</div>' : '';
    var abs = tr(p.abstract);
    return '<li class="pub' + (p.thumbnail ? ' has-thumb' : '') + '">' +
      (p.thumbnail ? img(p.thumbnail, p.title || p.journal, 'pub-thumb') : '') +
      '<div class="pub-body">' +
        '<div class="pub-head"><span class="pub-num">[' + p._n + ']</span>' + type + badges + '</div>' +
        (p.authors ? '<div class="pub-authors">' + authorsHtml(p.authors) + '</div>' : '') +
        title +
        '<div class="pub-venue' + (p.title ? '' : ' pub-title') + '">' + (!p.title && href ? '<a href="' + href + '">' + venue + '</a>' : venue) + '</div>' +
        (doi ? '<div class="pub-meta"><a href="' + safeUrl(doi) + '">' + esc(ui('link.doi')) + '</a></div>' : '') +
        (abs ? '<details class="abstract"><summary>' + esc(ui('pubs.abstract')) + '</summary><p>' + esc(abs) + '</p></details>' : '') +
      '</div></li>';
  }

  function renderNewsResults() {
    var list = data.news.filter(function (n) { return !newsFilter || (n.type || 'other') === newsFilter; }).sort(byDateDesc);
    var today = todayKey();
    var upcoming = list.filter(function (n) { return /^\d{4}-\d{2}-\d{2}$/.test(n.date) && n.date > today; }).reverse();
    var past = list.filter(function (n) { return upcoming.indexOf(n) < 0; });
    var byYear = {}; var years = [];
    past.forEach(function (n) { var y = String(n.date).slice(0, 4); if (!byYear[y]) { byYear[y] = []; years.push(y); } byYear[y].push(n); });
    document.getElementById('news-results').innerHTML =
      (upcoming.length ? '<h2 class="news-section">' + esc(ui('news.upcoming')) + '</h2>' + upcoming.map(newsCard).join('') : '') +
      '<h2 class="news-section">' + esc(ui('news.past')) + '</h2>' +
      years.map(function (y) { return '<h3 class="news-year">' + esc(y) + '</h3>' + byYear[y].map(newsCard).join(''); }).join('');
  }

  /* ---------------------------------------------------------------- render cycle */
  function render() {
    var def = PAGES[page] || PAGES.home;
    var el = content();
    return Promise.all(def.needs.map(loadJSON)).then(function () {
      renderHeader();
      renderFooter();
      el.innerHTML = def.render();
      if (def.after) def.after();
      el.removeAttribute('aria-busy');
      if (location.hash) {
        var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView();
      }
    }).catch(function (err) {
      console.error('[NEMS Lab] ' + err.message);
      if (!document.querySelector('.site-header')) renderHeader();
      el.innerHTML = '<section class="section"><div class="wrap"><p class="empty">' + esc(ui('error.load')) + '</p></div></section>';
      el.removeAttribute('aria-busy');
    });
  }

  function applyLangAttrs() {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh' ? 'zh-Hant' : 'en');
  }

  function setLang(next) {
    if (next === lang) return;
    var el = content();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.classList.add('is-switching');
    setTimeout(function () {
      lang = next;
      store.set('nems-lang', lang);
      applyLangAttrs();
      render().then(function () {
        el.classList.remove('is-switching');
        if (holiday && holiday.updateLabels) holiday.updateLabels();
        var btn = document.getElementById('lang-btn');
        if (btn) btn.focus();
      });
    }, reduce ? 0 : 180);
  }

  /* ---------------------------------------------------------------- seasonal holiday snow + Merry Christmas song */
  var holiday = (function () {
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var snowPref = store.get('nems-snow');
    var snowOn = snowPref ? snowPref === 'on' : !reduceMotion;
    var musicPref = store.get('nems-music');
    var musicWanted = musicPref !== 'off';
    var musicPlaying = false;

    var canvas = null;
    var ctx2d = null;
    var flakes = [];
    var rafId = 0;

    var audioCtx = null;
    var masterGain = null;
    var noteTimer = 0;
    var stepIndex = 0;
    var unlockBound = false;

    var NOTES = {
      G3: 196.00, A3: 220.00, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63,
      Fs4: 369.99, G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33
    };
    // "We Wish You a Merry Christmas" (traditional, public domain) in G major: [melody, beats, bass]
    var SCORE = [
      ['D4', 1, 'G3'],
      ['G4', 1, 'G3'], ['G4', 0.5, null], ['A4', 0.5, null], ['G4', 0.5, null], ['Fs4', 0.5, null],
      ['E4', 1, 'C4'], ['E4', 1, null], ['E4', 1, null],
      ['A4', 1, 'A3'], ['A4', 0.5, null], ['B4', 0.5, null], ['A4', 0.5, null], ['G4', 0.5, null],
      ['Fs4', 1, 'D4'], ['D4', 1, null], ['D4', 1, null],
      ['B4', 1, 'B3'], ['B4', 0.5, null], ['C5', 0.5, null], ['B4', 0.5, null], ['A4', 0.5, null],
      ['G4', 1, 'E4'], ['E4', 1, null], ['D4', 0.5, null], ['D4', 0.5, null],
      ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1, null],
      ['G4', 2, 'G3'], [null, 1, null],
      ['D4', 1, 'G3'],
      ['G4', 1, 'G3'], ['G4', 1, null], ['G4', 1, null],
      ['Fs4', 2, 'D4'], ['Fs4', 1, null],
      ['G4', 1, 'E4'], ['Fs4', 1, null], ['E4', 1, null],
      ['D4', 2, 'D4'], ['A4', 1, null],
      ['B4', 1, 'G3'], ['A4', 1, null], ['G4', 1, null],
      ['D5', 1, 'D4'], ['D4', 1, null], ['D4', 0.5, null], ['D4', 0.5, null],
      ['E4', 1, 'C4'], ['A4', 1, 'D4'], ['Fs4', 1, null],
      ['G4', 2.5, 'G3'], [null, 1.5, null]
    ];
    var BEAT_MS = 450;

    function isDarkTheme() {
      var attr = root.getAttribute('data-theme');
      if (attr === 'dark') return true;
      if (attr === 'light') return false;
      return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }

    function sizeCanvas() {
      if (!canvas) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = window.innerWidth;
      var h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = w < 640 ? 34 : 56;
      while (flakes.length < target) {
        flakes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.5 + Math.random() * 2.8,
          vy: 0.45 + Math.random() * 1.05,
          vx: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.35 + Math.random() * 0.45
        });
      }
      if (flakes.length > target) flakes.length = target;
    }

    function drawSnow() {
      if (!snowOn || !ctx2d) { rafId = 0; return; }
      if (document.hidden) { rafId = requestAnimationFrame(drawSnow); return; }
      var w = window.innerWidth;
      var h = window.innerHeight;
      var dark = isDarkTheme();
      ctx2d.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.phase += 0.012;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.35;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;

        ctx2d.beginPath();
        ctx2d.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (dark) {
          ctx2d.fillStyle = 'rgba(232, 245, 255, ' + f.alpha.toFixed(2) + ')';
        } else {
          ctx2d.fillStyle = 'rgba(116, 174, 190, ' + (f.alpha * 0.7).toFixed(2) + ')';
        }
        ctx2d.fill();
      }
      rafId = requestAnimationFrame(drawSnow);
    }

    function startSnow() {
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.className = 'holiday-snow';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        ctx2d = canvas.getContext('2d');
        sizeCanvas();
        window.addEventListener('resize', sizeCanvas, { passive: true });
      }
      canvas.hidden = false;
      if (!rafId) rafId = requestAnimationFrame(drawSnow);
    }

    function stopSnow() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (ctx2d && canvas) ctx2d.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (canvas) canvas.hidden = true;
    }

    function playChime(freq, durSec, gainPeak) {
      if (!audioCtx || !masterGain || !freq) return;
      var now = audioCtx.currentTime;
      var osc1 = audioCtx.createOscillator();
      var osc2 = audioCtx.createOscillator();
      var env = audioCtx.createGain();
      var overtone = audioCtx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      overtone.gain.setValueAtTime(0.16, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durSec * 1.15, 0.25));

      osc1.connect(env);
      osc2.connect(overtone);
      overtone.connect(env);
      env.connect(masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + Math.max(durSec * 1.2, 0.3));
      osc2.stop(now + Math.max(durSec * 1.2, 0.3));
    }

    function scheduleNextNote() {
      if (!musicPlaying || !audioCtx || audioCtx.state !== 'running') return;
      var item = SCORE[stepIndex % SCORE.length];
      stepIndex = (stepIndex + 1) % SCORE.length;
      var durSec = (item[1] * BEAT_MS) / 1000;
      if (item[0] && NOTES[item[0]]) playChime(NOTES[item[0]], durSec, 0.45);
      if (item[2] && NOTES[item[2]]) playChime(NOTES[item[2]], durSec * 1.4, 0.18);
      noteTimer = setTimeout(scheduleNextNote, item[1] * BEAT_MS);
    }

    function ensureAudio() {
      if (audioCtx) return audioCtx;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.16, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
      return audioCtx;
    }

    function startMusic(isAutoAttempt) {
      var ac = ensureAudio();
      if (!ac) return;
      var resumePromise = ac.state === 'suspended' ? ac.resume() : Promise.resolve();
      resumePromise.then(function () {
        if (ac.state !== 'running') {
          if (isAutoAttempt) bindUnlockOnce();
          updateLabels();
          return;
        }
        unbindUnlock();
        if (musicPlaying) return;
        musicPlaying = true;
        updateLabels();
        scheduleNextNote();
      }).catch(function () {
        if (isAutoAttempt) bindUnlockOnce();
        updateLabels();
      });
    }

    function stopMusic() {
      musicPlaying = false;
      if (noteTimer) { clearTimeout(noteTimer); noteTimer = 0; }
      if (audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend().catch(function () {});
      }
      updateLabels();
    }

    function onFirstGesture(e) {
      var target = e && e.target;
      if (target && target.closest && target.closest('#holiday-music-btn, #holiday-snow-btn')) return;
      unbindUnlock();
      if (musicWanted && !musicPlaying) startMusic(false);
    }

    function bindUnlockOnce() {
      if (unlockBound || !musicWanted) return;
      unlockBound = true;
      document.addEventListener('pointerdown', onFirstGesture, { passive: true });
      document.addEventListener('keydown', onFirstGesture, { passive: true });
    }

    function unbindUnlock() {
      if (!unlockBound) return;
      unlockBound = false;
      document.removeEventListener('pointerdown', onFirstGesture);
      document.removeEventListener('keydown', onFirstGesture);
    }

    function updateLabels() {
      var dock = document.getElementById('holiday-dock');
      var mBtn = document.getElementById('holiday-music-btn');
      var sBtn = document.getElementById('holiday-snow-btn');
      if (dock) dock.setAttribute('aria-label', ui('holiday.label'));
      if (mBtn) {
        mBtn.setAttribute('aria-pressed', String(musicPlaying));
        mBtn.setAttribute('title', ui('holiday.musicTitle'));
        mBtn.innerHTML = (musicPlaying ? SVG_PAUSE : SVG_MUSIC) + '<span>' +
          esc(ui(musicPlaying ? 'holiday.musicPause' : 'holiday.musicPlay')) + '</span>';
      }
      if (sBtn) {
        sBtn.setAttribute('aria-pressed', String(snowOn));
        sBtn.setAttribute('aria-label', ui('holiday.snowLabel'));
        sBtn.innerHTML = SVG_SNOW + '<span>' +
          esc(ui(snowOn ? 'holiday.snowOn' : 'holiday.snowOff')) + '</span>';
      }
    }

    function mountDock() {
      if (document.getElementById('holiday-dock')) return;
      var dock = document.createElement('div');
      dock.id = 'holiday-dock';
      dock.className = 'holiday-dock';
      dock.setAttribute('role', 'region');
      dock.innerHTML =
        '<button type="button" class="holiday-btn" id="holiday-music-btn"></button>' +
        '<button type="button" class="holiday-btn" id="holiday-snow-btn"></button>';
      document.body.appendChild(dock);

      document.getElementById('holiday-music-btn').addEventListener('click', function () {
        unbindUnlock();
        if (musicPlaying) {
          musicWanted = false;
          store.set('nems-music', 'off');
          stopMusic();
        } else {
          musicWanted = true;
          store.set('nems-music', 'on');
          startMusic(false);
        }
      });

      document.getElementById('holiday-snow-btn').addEventListener('click', function () {
        snowOn = !snowOn;
        store.set('nems-snow', snowOn ? 'on' : 'off');
        if (snowOn) startSnow(); else stopSnow();
        updateLabels();
      });

      updateLabels();
    }

    function init() {
      mountDock();
      if (snowOn) startSnow();
      if (musicWanted) {
        startMusic(true);
        bindUnlockOnce();
      }
    }

    return { init: init, updateLabels: updateLabels };
  })();

  applyLangAttrs();
  render();
  holiday.init();
})();
