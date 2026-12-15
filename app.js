(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const chapters = [
    '全部章节',
    '绪论',
    '线性表',
    '栈、队列和数组',
    '串',
    '树与二叉树',
    '图',
    '查找',
    '排序',
  ];
  const icons = {
    star: 'M12 3 14.9 8.85 21.5 9.8 16.7 14.4 17.9 21 12 17.9 6.1 21 7.3 14.4 2.5 9.8 9.1 8.85Z',
    review: 'M3 6a3 3 0 0 1 3-3h13v18H6a3 3 0 0 1-3-3Zm0 12a3 3 0 0 1 3-3h13M8 7h6M8 11h4',
    book: 'M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 1v15',
    moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    upload: 'M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5',
    pdf: 'M14 2H5v20h14V7zm0 0v6h5m-7 3v7m-3-3 3 3 3-3',
    data: 'M20 6c0 4-16 4-16 0s16-4 16 0ZM4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
    play: 'M6 4.7q0-1.7 1.6-.8L20 11q1.6 1 0 2L7.6 20.1Q6 21 6 19.3Z',
    shuffle: 'M3 6h2q3 0 5 4l4 6q1.4 2 4 2h3M18 15l3 3-3 3M3 18h2q2 0 4-3M14 8q1-2 4-2h3m-3-3 3 3-3 3',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
    list: 'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    back: 'M20 12H4m6-7-7 7 7 7',
    prev: 'm15 6-6 6 6 6',
    next: 'm9 6 6 6-6 6',
    down: 'm6 9 6 6 6-6',
    tick: 'm5 12 5 5 9-10',
    close: 'M5 5l14 14M5 19 19 5',
    edit: 'm4 16 12-12q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4',
    answer: 'M9 18h6M10 21h4M9 15c0-3-4-3-4-7a7 7 0 0 1 14 0c0 4-4 4-4 7Z',
    code: 'm7 7-5 5 5 5m10 0 5-5-5-5m-3-3-4 16',
    undo: 'M3 5v7h7M3 12a9 9 0 1 1 2 6',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    full: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    pause: 'M8 5v14M16 5v14',
    repeat: 'M3 6v5h5M3 11a9 9 0 1 1 2 7',
    clear: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
    filter:
      'M4 7h9m4 0h3m-3 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M4 17h3m4 0h9m-9 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    check: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 12l3 3 5-6',
  };
  function icon(name, size = 18, fill = false) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
  }
  const btn = (doit, content, cls = '', label = '', disabled = false) =>
    `<button type="button" data-cmd="${doit}" class="${cls}" ${label ? 'aria-label="' + label + '" title="' + label + '"' : ''} ${disabled ? 'disabled' : ''}>${content}</button>`;
  const tool = (act, key, label, extra = '') => btn(act, icon(key), 'tool ' + extra, label);
  const byId = (id) => QUESTIONS.find((q) => q.id === id);
  const digits = (n) => String(n).padStart(3, '0');
  const page = ([a, b]) => (a === b ? a : a + '–' + b);
  const dbKey = 'tizhan.ds.v1';
  const states = { all: '全部状态', new: '未开始', active: '作答中', review: '待复习', done: '已掌握' };
  let records = {},
    last = '',
    dark = false,
    saved = true,
    noteTimeout;
  try {
    for (const q of QUESTIONS) {
      const value = localStorage.getItem(dbKey + '.' + q.id);
      if (value) records[q.id] = JSON.parse(value);
    }
    last = localStorage.getItem(dbKey + '.last') || '';
    dark = localStorage.getItem(dbKey + '.dark') === '1';
  } catch {
    saved = false;
  }
  function say(text) {
    $('#toast').textContent = text;
    $('#toast').classList.add('show');
    clearTimeout(noteTimeout);
    noteTimeout = setTimeout(() => $('#toast').classList.remove('show'), 2600);
  }
  function persist(ids = current ? [current.id] : []) {
    try {
      for (const id of ids) {
        if (records[id]) localStorage.setItem(dbKey + '.' + id, JSON.stringify(records[id]));
      }
      localStorage.setItem(dbKey + '.last', last);
      localStorage.setItem(dbKey + '.dark', dark ? '1' : '0');
      saved = true;
    } catch {
      if (saved) say('本地存储不可用或已满，请导出学习数据');
      saved = false;
    }
    if ($('#save')) $('#save').textContent = saved ? '已自动保存' : '未保存，请导出备份';
  }
  const info = (q) => records[q.id] || {};
  const status = (q) => info(q).state || 'new';
  const count = (arr, test) => arr.filter(test).length;
  const star = (q) =>
    btn(
      'star:' + q.id,
      icon('star', 18, info(q).fav),
      'tool favorite ' + (info(q).fav ? 'lit' : ''),
      info(q).fav ? '取消收藏' : '收藏本题',
    );
  const stateIcon = (q) =>
    `<span class="dot ${status(q)}" title="${states[status(q)]}" aria-label="${states[status(q)]}">${status(q) === 'done' ? icon('tick', 14) : status(q) === 'review' ? icon('repeat', 14) : ''}</span>`;
  let view = 'bank',
    part = byId(last)?.year ? 1 : 0,
    chapter = 0,
    query = '',
    filter = 'all',
    year = '',
    current = null,
    queue = [],
    scrollAt = 0,
    timer;
  const group = (n) => QUESTIONS.filter((q) => Number(!!q.year) === n);
  function base() {
    if (view === 'stars') return QUESTIONS.filter((q) => info(q).fav);
    if (view === 'reviews') return QUESTIONS.filter((q) => status(q) === 'review');
    return group(part);
  }
  function filtered() {
    const words = query.trim().toLowerCase().split(/\s+/);
    return base().filter(
      (q) =>
        (!chapter || q.section.startsWith(chapter + '.')) &&
        (!year || q.year === year) &&
        (filter === 'all' || status(q) === filter) &&
        words.every((w) =>
          [q.id, q.title, q.topic, q.year || '', chapters[+q.id[0]], digits(q.num)]
            .join(' ')
            .toLowerCase()
            .includes(w),
        ),
    );
  }
  function renderHeader() {
    document.documentElement.classList.toggle('dark', dark);
    const logo = btn(
      'home',
      '<img src="logo.svg" width="34" height="34" alt="">题栈',
      'brand',
      '返回题库',
    );
    const themes = tool('theme', dark ? 'sun' : 'moon', dark ? '浅色模式' : '深色模式');
    const storage = btn('backup', icon('data', 17) + '<span>学习数据</span>', 'storage', '学习数据');
    const nav = [
      ['bank', '题库'],
      ['stars', '我的收藏'],
      ['reviews', '复习本'],
    ]
      .map(([k, t]) => btn('nav:' + k, t, view === k ? 'chosen' : ''))
      .join('');
    const print = `<a class="print" href="数据结构综合应用题单.pdf" target="_blank" rel="noopener" title="打开可打印的 PDF 题单">${icon('pdf', 17)}<span>打印题单</span></a>`;
    const controls = current
      ? `${btn('return', icon('back', 16) + '返回题单', 'return')}<i class="split"></i>${btn('prev', icon('prev'), 'tool', '上一题', queue.indexOf(current) <= 0)}${btn('jump', icon('list', 17) + '<span>' + (queue.indexOf(current) + 1) + ' / ' + queue.length + '</span>', 'jump', '切换题目')}${btn('next', icon('next'), 'tool', '下一题', queue.indexOf(current) === queue.length - 1)}`
      : `<nav>${nav}</nav>`;
    $('#bar').innerHTML =
      `<div class="top">${logo}${controls}<div class="spacer"></div>${current ? '' : print}${storage}<i class="split"></i>${themes}</div>`;
  }
  function hero() {
    const done = count(QUESTIONS, (q) => status(q) === 'done');
    const reviews = count(QUESTIONS, (q) => status(q) === 'review');
    const active = count(QUESTIONS, (q) => status(q) === 'active');
    const ratio = Math.round((done / QUESTIONS.length) * 100);
    const pending = QUESTIONS.length - done - reviews - active;
    return `<section class="hero panel">
 <div class="heroText"><div class="eyebrow"><strong>2027 王道</strong>考研 408</div>
 <h1>数据结构<span>综合应用题</span></h1>
 <p>8 章 <b>·</b> 27 个小节 <b>·</b> 164 道解答题</p>
 <div class="actions">${btn('start', icon('play', 14, true) + (byId(last) ? '继续刷题' : '开始刷题'), 'primary')}${btn('random', icon('shuffle', 17) + '随机一题', 'secondary')}</div></div>
 <img src="cover.svg" alt="" class="cover"></section>
 <section class="progress panel"><div class="panelTitle">学习进度<small>共 164 题</small></div>
 <div class="meter"><div class="ring" style="--angle:${(done * 360) / 164}deg"><div><strong>${ratio}<small>%</small></strong><span>掌握率</span></div></div>
 <div class="legend">${[
   [done, '已掌握', 'green'],
   [reviews, '待复习', 'gold'],
   [active, '作答中', 'blue'],
   [pending, '未开始', 'gray'],
 ]
   .map(([n, t, k]) => `<div><i class="${k}"></i>${t}<b>${n}</b></div>`)
   .join('')}</div></div></section>`;
  }
  function selectMenu(id, label, options, value) {
    return `<label class="select">${id === 'filter' ? icon('filter', 16) : ''}<select aria-label="${label}" id="${id}">${Object.entries(
      options,
    )
      .map(([key, l]) => `<option value="${key}" ${key === value ? 'selected' : ''}>${l}</option>`)
      .join('')}</select>${icon('down', 14)}</label>`;
  }
  function library() {
    current = null;
    clearInterval(timer);
    renderHeader();
    document.body.className = 'library';
    document.title = '题栈 · 数据结构综合应用题';
    let pool = base();
    const items = chapters
      .map((name, n) => {
        const total = count(pool, (q) => n === 0 || Number(q.id[0]) === n);
        const mark = n ? `<span class="idx">${String(n).padStart(2, '0')}</span>` : icon('grid', 16);
        return btn(
          'chapter:' + n,
          mark + '<span>' + name + '</span><em>' + total + '</em>',
          chapter === n ? 'selected' : '',
          '',
          !total && n > 0,
        );
      })
      .join('');
    const tabs =
      view === 'bank'
        ? ['非真题', '统考真题']
            .map((name, n) =>
              btn(
                'part:' + n,
                `<small>第${n ? '二' : '一'}部分</small>${name}<em>${group(n).length}</em>`,
                part === n ? 'chosen' : '',
              ),
            )
            .join('')
        : `<h2>${view === 'stars' ? '我的收藏' : '复习本'}<em>${pool.length}</em></h2>`;
    const years = Object.fromEntries(
      [...new Set(QUESTIONS.filter((q) => q.year).map((q) => q.year))].map((y) => [y, y + ' 年']),
    );
    $('#app').innerHTML = `<div class="wrap">
 <div class="overview">${hero()}</div>
 ${saved ? '' : '<div role="alert" class="warning">浏览器存储不可用。请使用“学习数据”导出进度。</div>'}
 <div class="catalog">
  <aside class="panel"><div class="panelTitle">${icon('list', 18)}章节导航</div><div class="chapters">${items}</div></aside>
  <section class="panel problems">
   <div class="tabs">${tabs}</div>
   <div class="tools">
    <label class="search">${icon('search', 17)}<input id="search" type="search" aria-label="搜索题目" placeholder="搜索题名、小节或题号" autocomplete="off"></label>
    ${view === 'bank' && part ? selectMenu('year', '真题年份', { '': '全部年份', ...years }, year) : ''}
    ${view !== 'reviews' ? selectMenu('filter', '做题状态', states, filter) : ''}
    <span id="total"></span>
   </div>
   <div class="head columns"><span>状态</span><span>题目</span><span>所属小节</span><span>原书页码</span><span>收藏</span></div>
   <div id="rows"></div>
  </section>
 </div></div>`;
    const nav = $('.chapters'),
      selected = $('.chapters .selected');
    if (nav.scrollWidth > nav.clientWidth)
      nav.scrollLeft = selected.offsetLeft - (nav.clientWidth - selected.offsetWidth) / 2;
    $('#search').value = query;
    $('#search').addEventListener('input', (e) => {
      query = e.target.value;
      rows();
    });
    $('#filter')?.addEventListener('change', (e) => {
      filter = e.target.value;
      rows();
    });
    $('#year')?.addEventListener('change', (e) => {
      year = e.target.value;
      rows();
    });
    rows();
  }
  function rows() {
    let results = filtered();
    $('#total').textContent = `共 ${results.length} 题`;
    $('#rows').innerHTML =
      results
        .map(
          (q) => `<div class="row columns" data-open="${q.id}">
 ${stateIcon(q)}
 <a href="#q/${q.id}" class="name"><span class="num">${digits(q.num)}</span><span>${q.year ? '<b class="year">' + q.year + '</b>' : ''}${q.title}</span></a>
 <span class="topic" title="${q.section} ${q.topic}">${q.section} ${q.topic}</span>
 <span class="pages">P${page(q.q)}</span>
 ${star(q)}</div>`,
        )
        .join('') ||
      `<div class="empty">${icon('book', 32)}<h3>${base().length ? '没有找到符合条件的题目' : view === 'stars' ? '还没有收藏题目' : '没有待复习的题目'}</h3>${base().length ? btn('reset', '清除筛选', 'secondary') : btn('home', '浏览题库', 'secondary')}</div>`;
  }
  function reset() {
    chapter = 0;
    query = '';
    year = '';
    filter = 'all';
  }
  function go(q, list) {
    if (!q) {
      say('当前没有可练习的题目，请调整筛选条件');
      return;
    }
    if (!current) scrollAt = window.scrollY;
    if (list) queue = list;
    if (!queue.includes(q)) queue = group(Number(!!q.year));
    let url = '#q/' + q.id;
    if (current) history.replaceState(null, '', url);
    else history.pushState(null, '', url);
    practice(q);
  }
  function route() {
    if ($('#popup').open) $('#popup').close();
    const q = byId(location.hash.slice(3));
    if (q) {
      if (!queue.includes(q)) {
        part = Number(!!q.year);
        queue = group(part);
      }
      practice(q);
    } else {
      library();
      window.scrollTo(0, scrollAt);
    }
  }
  function leave() {
    history.replaceState(null, '', location.pathname + location.search + '#list');
    route();
  }
  function choose(random) {
    let pool = filtered();
    if (current) pool = queue;
    if (random) {
      go(pool[Math.floor(Math.random() * pool.length)], pool);
      return;
    }
    const recent = byId(last);
    if (recent && pool.includes(recent) && status(recent) !== 'done') go(recent, pool);
    else {
      const i = pool.indexOf(recent);
      const next = i < 0 ? pool : [...pool.slice(i + 1), ...pool.slice(0, i + 1)];
      go(next.find((q) => status(q) !== 'done') || pool[0], pool);
    }
  }
  let mode, reading, zoom, running, elapsed, started, inkColor, stroke;
  function rec() {
    return (records[current.id] ??= {});
  }
  function practice(q) {
    clearInterval(timer);
    current = q;
    last = q.id;
    persist();
    document.body.className = 'practice';
    document.title = digits(q.num) + ' · ' + q.title + ' - 题栈';
    renderHeader();
    zoom = 100;
    mode = info(q).mode || 'text';
    reading = 'q';
    running = false;
    elapsed = 0;
    inkColor = 0;
    stroke = null;
    $('#app').innerHTML = `<div class="workspace">
 <section class="paper panel">
  <div class="switches">${btn('read:q', icon('book', 17) + '题目描述')}${btn('read:a', icon('answer', 18) + '参考解析')}
  <div class="spacer"></div>${tool('shrink', 'minus', '缩小')}<span id="percent">100%</span>${tool('enlarge', 'plus', '放大')}${tool('full', 'full', '查看大图')}</div>
  <div class="reader">
   <div class="record"><span id="state"></span><div class="spacer"></div><span id="pin">${star(q)}</span></div>
   <h1>${digits(q.num)}. ${q.title}</h1>
   <div class="meta">${q.year ? '<b>' + q.year + ' 统考真题</b>' : '<b>非真题</b>'}<span>${q.section}  ${q.topic}</span><span>原题 ${q.id.slice(-2)}</span></div>
   <div class="question"><div class="label" id="label"></div>
    <div class="scan"><img id="scan" data-cmd="full" alt=""></div>
   </div>
  </div>
 </section>
 <section class="editor panel">
  <div class="switches">
  ${btn('mode:text', icon('edit', 16) + '文字')}${btn('mode:code', icon('code', 18) + '代码')}${btn('mode:draw', icon('edit', 16) + '草稿纸')}
  <div class="spacer"></div>${btn('timer', icon('clock', 16) + '<span id="time">00:00</span><span id="toggle">' + icon('play', 11, true) + '</span>', 'timer', '开始或暂停计时')}</div>
  <div id="answerArea">
   <div class="writing">
    <div class="ruler"></div>
    <textarea id="response" spellcheck="false" autocapitalize="off"></textarea>
   </div>
   <div class="sketch"><div class="pens">
    ${['黑', '蓝', '红'].map((n, i) => btn('pen:' + i, `<i class="swatch color${i}"></i>`, 'tool', n + '色笔')).join('')}
    <div class="spacer"></div>${tool('undo', 'undo', '撤销上一笔')}${tool('wipe', 'clear', '清空草稿纸')}
   </div><div class="board"><canvas width="1500" height="1600" aria-label="用鼠标或触控笔绘制草稿"></canvas></div></div>
  </div>
  <div class="saved"><span id="save">${saved ? '自动保存在本机' : '未保存，请导出备份'}</span><span id="length"></span></div>
  <div class="grade">
   ${btn('compare', '对照解析', 'secondary')}
   <div class="spacer"></div>
   ${btn('grade:review', icon('repeat', 16) + '待复习', 'reviewBtn')}
   ${btn('grade:done', icon('tick', 17) + '已掌握', 'primary')}
  </div>
 </section></div>`;
    readPaper('q');
    setMode(mode);
    paintState();
    initSketch();
    $('#response').addEventListener('input', updateDraft);
    $('#response').addEventListener('scroll', () => {
      $('.ruler').scrollTop = $('#response').scrollTop;
    });
    $('#response').addEventListener('keydown', (e) => {
      if (mode === 'code' && e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        const el = e.target;
        el.setRangeText('    ', el.selectionStart, el.selectionEnd, 'end');
        updateDraft();
      }
    });
    window.scrollTo(0, 0);
  }
  function updateDraft() {
    const val = $('#response').value;
    rec()[mode] = val;
    markActive();
    lengthLabel();
  }
  function markActive() {
    if (status(current) === 'new') {
      rec().state = 'active';
      paintState();
    }
    persist();
  }
  function lengthLabel() {
    const r = info(current);
    let val = r[mode] || '';
    $('#length').textContent =
      mode === 'draw'
        ? (r.lines?.length || 0) + ' 笔'
        : mode === 'text'
          ? val.length + ' 字'
          : val.split('\n').length + ' 行';
    if (mode === 'code') {
      let count = val.split('\n').length;
      $('.ruler').textContent = Array.from({ length: count }, (_, i) => i + 1).join('\n');
      $('.ruler').scrollTop = $('#response').scrollTop;
    }
  }
  function paintState() {
    const s = status(current);
    $('#state').innerHTML = stateIcon(current) + states[s];
    for (const k of ['review', 'done']) {
      let b = $('[data-cmd="grade:' + k + '"]');
      b.classList.toggle('selected', s === k);
      b.setAttribute('aria-pressed', s === k);
      b.title = s === k ? '再次点击取消标记' : '按原书解析自评';
    }
  }
  function readPaper(k) {
    reading = k;
    zoom = 100;
    for (const t of ['q', 'a']) $('[data-cmd="read:' + t + '"]').classList.toggle('chosen', k === t);
    const label = k === 'q' ? '原书题目' : '原书解析';
    $('#label').textContent = label + '   ·   第 ' + page(current[k]) + ' 页';
    $('#scan').src = 'assets/' + current.id + '-' + k + '.webp';
    $('#scan').alt = label + ' · ' + current.title;
    $('#scan').title = '点击查看原尺寸图片';
    $('.scan').scrollLeft = 0;
    $('.reader').scrollTop = 0;
    $('[data-cmd="compare"]').textContent = k === 'q' ? '对照解析' : '返回题目';
    scale(0);
  }
  function scale(delta) {
    zoom = Math.min(250, Math.max(70, zoom + delta));
    $('#scan').style.width = zoom + '%';
    $('#percent').textContent = zoom + '%';
  }
  function setMode(m) {
    mode = m;
    const r = rec();
    r.mode = m;
    for (const k of ['text', 'code', 'draw'])
      $('[data-cmd="mode:' + k + '"]').classList.toggle('chosen', k === m);
    $('#answerArea').className = m;
    const el = $('#response');
    el.setAttribute('aria-label', m === 'text' ? '文字答案' : '代码答案');
    el.value = r[m] || '';
    el.wrap = m === 'code' ? 'off' : 'soft';
    el.placeholder =
      m === 'text'
        ? '在这里写下解题思路和答案…\n\n需要画图时，切换到草稿纸。'
        : '// 输入代码或伪代码，对照原书解析自评\n// 支持 Tab 缩进，不运行代码';
    el.scrollTop = 0;
    lengthLabel();
    if (m === 'draw') renderSketch();
    persist();
  }
  function tick() {
    const t = Math.floor((elapsed + (running ? Date.now() - started : 0)) / 1000);
    $('#time').textContent = [Math.floor(t / 60), t % 60]
      .map((x) => String(x).padStart(2, '0'))
      .join(':');
  }
  function toggleTimer() {
    if (running) {
      elapsed += Date.now() - started;
      clearInterval(timer);
    } else {
      started = Date.now();
      timer = setInterval(tick, 300);
    }
    running = !running;
    tick();
    $('#toggle').innerHTML = icon(running ? 'pause' : 'play', 11, !running);
  }
  function choosePen(n) {
    inkColor = n;
    $$('.pens .swatch').forEach((el, i) => el.parentElement.classList.toggle('selected', i === n));
  }
  function initSketch() {
    const canvas = $('canvas');
    choosePen(0);
    function point(e) {
      const r = canvas.getBoundingClientRect();
      return [
        Math.round(((e.clientX - r.left) * 1500) / r.width),
        Math.round(((e.clientY - r.top) * 1600) / r.height),
      ];
    }
    canvas.onpointerdown = (e) => {
      if (e.button !== 0 || stroke) return;
      canvas.setPointerCapture(e.pointerId);
      stroke = [inkColor, ...point(e)];
      renderSketch();
    };
    canvas.onpointermove = (e) => {
      if (!stroke || !canvas.hasPointerCapture(e.pointerId)) return;
      const [x, y] = point(e);
      if (Math.hypot(x - stroke.at(-2), y - stroke.at(-1)) < 3) return;
      stroke.push(x, y);
      drawLine([inkColor, ...stroke.slice(-4)]);
    };
    canvas.onlostpointercapture = () => {
      if (!stroke) return;
      (rec().lines ??= []).push(stroke);
      stroke = null;
      lengthLabel();
      markActive();
    };
  }
  function drawLine(line) {
    const ctx = $('canvas').getContext('2d');
    ctx.strokeStyle = ['#252c3a', '#346ce4', '#db402f'][line[0]];
    ctx.lineWidth = 4.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(line[1], line[2]);
    for (let j = 3; j < line.length; j += 2) ctx.lineTo(line[j], line[j + 1]);
    if (line.length === 3) ctx.lineTo(line[1] + 0.1, line[2]);
    ctx.stroke();
  }
  function renderSketch() {
    $('canvas').getContext('2d').clearRect(0, 0, 1500, 1600);
    (info(current).lines || []).forEach(drawLine);
    if (stroke) drawLine(stroke);
  }
  function showDialog(title, content, cls = '') {
    const modal = $('#popup');
    modal.className = cls;
    modal.innerHTML = `<div class="dialogTitle">${title}<div class="spacer"></div>${tool('close', 'close', '关闭')}</div>${content}`;
    modal.showModal();
  }
  function backup() {
    showDialog(
      '学习数据',
      `<div class="dialogBody"><h3>进度保存在当前浏览器</h3>
 <p>答案、草稿、收藏和复习记录保存在当前浏览器。在线版和离线版各自保存进度。切换版本、更换设备或清理浏览数据前，请先导出备份。</p>
 <div class="actions">${btn('download', icon('download', 17) + '导出备份', 'primary')}${btn('restore', icon('upload', 17) + '导入备份', 'secondary')}</div></div>`,
    );
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify({ format: dbKey, records, last })], { type: 'application/json' }),
    );
    let a = document.createElement('a');
    a.href = url;
    a.download = '题栈-学习进度-' + new Date().toISOString().split('T')[0] + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  $('#file').onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      if (file.size > 32 * 1024 * 1024) throw Error();
      const obj = JSON.parse(await file.text());
      if (obj.format !== dbKey || !obj.records || typeof obj.records !== 'object') throw Error();
      const clean = {};
      for (const [id, r] of Object.entries(obj.records)) {
        if (!byId(id)) throw Error();
        if (
          r.lines &&
          (!Array.isArray(r.lines) ||
            !r.lines.every(
              (v) =>
                Array.isArray(v) &&
                v.length % 2 === 1 &&
                v.length >= 3 &&
                v.every(Number.isFinite) &&
                [0, 1, 2].includes(v[0]),
            ))
        )
          throw Error();
        clean[id] = {
          fav: !!r.fav,
          state: ['active', 'review', 'done'].includes(r.state) ? r.state : 'new',
          text: typeof r.text === 'string' ? r.text : '',
          code: typeof r.code === 'string' ? r.code : '',
          mode: ['draw', 'code'].includes(r.mode) ? r.mode : 'text',
          lines: r.lines || [],
        };
      }
      if (!confirm('导入将替换本机同一题目的记录，其他题目保持不变。继续导入？')) return;
      records = { ...records, ...clean };
      last = byId(obj.last) ? obj.last : last;
      persist(Object.keys(clean));
      $('#popup').close();
      if (current) practice(current);
      else library();
      say(saved ? '已导入学习记录' : '已导入内存，浏览器空间不足，请导出备份');
    } catch {
      say('无法读取备份，请选择题栈导出的 JSON 文件');
    }
  };
  document.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-cmd]');
    if (!hit) {
      const row = e.target.closest('[data-open]');
      if (row && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        e.preventDefault();
        go(byId(row.dataset.open), filtered());
      }
      if (e.target === $('#popup')) $('#popup').close();
      return;
    }
    const [cmd, k] = hit.dataset.cmd.split(':');
    switch (cmd) {
      case 'nav':
      case 'home':
        view = k || 'bank';
        part = 0;
        reset();
        scrollAt = 0;
        if (current) leave();
        else {
          library();
          scrollTo(0, 0);
        }
        break;
      case 'part':
        if (part === +k) break;
        part = +k;
        year = '';
        if (!base().some((q) => +q.id[0] === chapter)) chapter = 0;
        library();
        break;
      case 'chapter':
        chapter = +k;
        library();
        if ($('.problems').getBoundingClientRect().top < 0)
          $('.problems').scrollIntoView({ block: 'start' });
        break;
      case 'reset':
        reset();
        library();
        break;
      case 'random':
        choose(true);
        break;
      case 'start':
        choose(false);
        break;
      case 'star': {
        const r = (records[k] ??= {});
        r.fav = !r.fav;
        persist([k]);
        if (current) $('#pin').innerHTML = star(current);
        else if (view === 'stars') library();
        else hit.outerHTML = star(byId(k));
        say(r.fav ? '已加入我的收藏' : '已取消收藏');
        break;
      }
      case 'theme':
        dark = !dark;
        renderHeader();
        persist();
        break;
      case 'backup':
        backup();
        break;
      case 'download':
        download();
        break;
      case 'restore':
        $('#file').click();
        break;
      case 'return':
        leave();
        break;
      case 'next':
      case 'prev':
        go(queue[queue.indexOf(current) + (cmd === 'prev' ? -1 : 1)]);
        break;
      case 'jump':
        showDialog(
          '当前题单',
          `<div class="jumpList">${queue.map((q) => btn('open:' + q.id, stateIcon(q) + '<span>' + digits(q.num) + '</span> ' + q.title, q === current ? 'selected' : '')).join('')}</div>`,
          'listModal',
        );
        $('.jumpList .selected')?.scrollIntoView({ block: 'center' });
        break;
      case 'open':
        $('#popup').close();
        go(byId(k));
        break;
      case 'close':
        $('#popup').close();
        break;
      case 'read':
        readPaper(k);
        break;
      case 'enlarge':
        scale(15);
        break;
      case 'shrink':
        scale(-15);
        break;
      case 'full':
        showDialog(
          $('#scan').alt,
          `<div class="bigImg"><img src="${$('#scan').getAttribute('src')}" alt="原书扫描页"></div>`,
          'wide',
        );
        break;
      case 'mode':
        if (mode !== k) setMode(k);
        break;
      case 'timer':
        toggleTimer();
        break;
      case 'compare':
        readPaper(reading === 'q' ? 'a' : 'q');
        $('.paper').scrollIntoView({ block: 'start' });
        break;
      case 'grade': {
        let r = rec();
        r.state = r.state === k ? (r.text || r.code || r.lines?.length ? 'active' : 'new') : k;
        if (running) toggleTimer();
        paintState();
        persist();
        say(r.state === k ? (k === 'done' ? '已标记掌握' : '已加入复习本') : '已取消标记');
        break;
      }
      case 'pen':
        choosePen(+k);
        break;
      case 'undo':
      case 'wipe':
        if (!rec().lines?.length) break;
        if (cmd === 'undo') rec().lines.pop();
        else if (confirm('清空本题的全部手绘草稿？')) rec().lines = [];
        renderSketch();
        lengthLabel();
        persist();
        break;
    }
  });
  history.scrollRestoration = 'manual';
  window.addEventListener('storage', (e) => {
    if (!e.key?.startsWith(dbKey + '.') || !e.newValue) return;
    const id = e.key.slice(dbKey.length + 1);
    if (byId(id) && id !== current?.id) {
      records[id] = JSON.parse(e.newValue);
      if (!current && document.activeElement !== $('#search')) library();
    }
    if (id === 'last') last = e.newValue;
  });
  window.addEventListener('popstate', route);
  route();
})();
