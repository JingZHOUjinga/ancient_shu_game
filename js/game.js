/* 古蜀神谕：碎片之章 - 游戏核心逻辑 */
(function (global) {
  'use strict';

  var SAVE_KEY = 'gushu-oracle-save-v1';
  var BG_KEY   = 'gushu-oracle-bg-v1';

  var DATA = {
    fragments: global.GAME_FRAGMENTS,
    skills: global.GAME_SKILLS,
    chapters: global.GAME_CHAPTERS
  };
  var V = global.GAME_VISUALS;

  /* ------------------- helpers ------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'style' && typeof attrs[k] === 'object') {
          Object.assign(node.style, attrs[k]);
        } else if (k.indexOf('on') === 0 && typeof attrs[k] === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        } else if (k === 'data' && typeof attrs[k] === 'object') {
          Object.keys(attrs[k]).forEach(function (dk) { node.dataset[dk] = attrs[k][dk]; });
        } else if (k === 'html') {
          node.innerHTML = attrs[k];
        } else if (k === 'text') {
          node.textContent = attrs[k];
        } else {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (children) {
      var arr = Array.isArray(children) ? children : [children];
      arr.forEach(function (c) {
        if (c == null || c === false) return;
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else node.appendChild(c);
      });
    }
    return node;
  }

  function escapeText(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
    });
  }

  function emitEvent(name, payload) {
    if (global.AppInsight && typeof global.AppInsight.trackEvent === 'function') {
      try { global.AppInsight.trackEvent(name, payload || {}); } catch (e) { /* ignore */ }
    }
  }

  /* ------------------- save/load ------------------- */
  function loadSave() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var save = JSON.parse(raw);
      if (!save || typeof save !== 'object') return null;
      return save;
    } catch (e) { return null; }
  }
  function defaultSave() {
    return {
      cleared: {},   // caseId -> true
      fragments: {}, // fragmentId -> true
      currentChapter: 'ch1',
      currentCase: null,
      timestamp: Date.now()
    };
  }
  function saveGame(state) {
    state.timestamp = Date.now();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  }

  /* ------------------- state ------------------- */
  var state = loadSave() || defaultSave();

  function clearedCount() {
    var caseIds = [];
    DATA.chapters.forEach(function (ch) { ch.cases.forEach(function (cs) { caseIds.push(cs.id); }); });
    return caseIds.filter(function (id) { return state.cleared[id]; }).length;
  }
  function totalCases() {
    return DATA.chapters.reduce(function (sum, ch) { return sum + ch.cases.length; }, 0);
  }
  function fragmentsHeld() {
    return DATA.fragments.filter(function (f) { return state.fragments[f.id]; });
  }
  function chapterUnlocked(chapter) {
    var idx = DATA.chapters.indexOf(chapter);
    if (idx === 0) return true;
    var prev = DATA.chapters[idx - 1];
    return prev.cases.every(function (cs) { return state.cleared[cs.id]; });
  }
  function chapterCleared(chapter) {
    return chapter.cases.every(function (cs) { return state.cleared[cs.id]; });
  }
  function caseUnlocked(chapter, caseObj) {
    if (!chapterUnlocked(chapter)) return false;
    var idx = chapter.cases.indexOf(caseObj);
    if (idx === 0) return true;
    var prev = chapter.cases[idx - 1];
    return !!state.cleared[prev.id];
  }
  function activeSkillIds() {
    var set = {};
    DATA.chapters.forEach(function (ch) {
      ch.cases.forEach(function (cs) {
        if (state.cleared[cs.id] || state.currentCase === cs.id) {
          (cs.activeSkills || []).forEach(function (sid) { set[sid] = true; });
        }
      });
    });
    return set;
  }

  /* ------------------- toast ------------------- */
  var toastTimer = null;
  function toast(msg, kind) {
    var t = $('.app-toast');
    if (!t) {
      t = el('div', { class: 'app-toast', role: 'status', 'aria-live': 'polite' });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.remove('danger', 'success');
    if (kind === 'danger') t.classList.add('danger');
    if (kind === 'success') t.classList.add('success');
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  /* ------------------- modal ------------------- */
  function openModal(content, opts) {
    opts = opts || {};
    var modal = $('#shu-modal');
    if (!modal) {
      modal = el('div', { id: 'shu-modal', class: 'app-modal', role: 'dialog' });
      document.body.appendChild(modal);
    }
    modal.innerHTML = '';
    var box = el('div', { class: 'box ' + (opts.className || '') });
    box.appendChild(el('span', { class: 'shu-corner tl' }));
    box.appendChild(el('span', { class: 'shu-corner tr' }));
    box.appendChild(el('span', { class: 'shu-corner bl' }));
    box.appendChild(el('span', { class: 'shu-corner br' }));
    var closeBtn = el('button', { class: 'close', 'aria-label': '关闭', type: 'button' }, '×');
    closeBtn.addEventListener('click', closeModal);
    box.appendChild(closeBtn);
    if (typeof content === 'string') box.insertAdjacentHTML('beforeend', content);
    else box.appendChild(content);
    modal.appendChild(box);
    modal.dataset.open = '1';
    if (opts.onClose) modal._onClose = opts.onClose;
  }
  function closeModal() {
    var modal = $('#shu-modal');
    if (!modal) return;
    modal.dataset.open = '0';
    if (typeof modal._onClose === 'function') {
      var fn = modal._onClose; modal._onClose = null; setTimeout(fn, 50);
    }
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ------------------- particle burst ------------------- */
  function burst(opts) {
    opts = opts || {};
    var count = opts.count || 80;
    var x = opts.x == null ? window.innerWidth / 2 : opts.x;
    var y = opts.y == null ? window.innerHeight / 2 : opts.y;
    var layer = el('div', { class: 'burst' });
    document.body.appendChild(layer);
    for (var i = 0; i < count; i++) {
      var s = el('span', { class: i % 3 === 0 ? 'tri' : '' });
      var ang = Math.random() * Math.PI * 2;
      var dist = 60 + Math.random() * 320;
      var dx = Math.cos(ang) * dist;
      var dy = Math.sin(ang) * dist;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.transition = 'transform 1100ms cubic-bezier(0.22,1,0.36,1), opacity 1100ms ease';
      s.style.opacity = '1';
      s.style.transform = 'translate(0,0)';
      layer.appendChild(s);
      // animate
      (function (sp, dx2, dy2) {
        requestAnimationFrame(function () {
          sp.style.transform = 'translate(' + dx2 + 'px,' + dy2 + 'px) scale(0.3)';
          sp.style.opacity = '0';
        });
      })(s, dx, dy);
    }
    setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1300);
  }

  function flashRed() {
    var f = $('.flash-red');
    if (!f) {
      f = el('div', { class: 'flash-red' });
      document.body.appendChild(f);
    }
    f.classList.remove('show');
    void f.offsetWidth;
    f.classList.add('show');
    setTimeout(function () { f.classList.remove('show'); }, 600);
    var app = $('#app');
    if (app) {
      app.classList.remove('shake');
      void app.offsetWidth;
      app.classList.add('shake');
      setTimeout(function () { app.classList.remove('shake'); }, 600);
    }
  }

  /* ------------------- shared chrome ------------------- */
  function buildHomeStripe() {
    var grid = el('div', { class: 'home-stripe' });
    DATA.chapters.forEach(function (ch, i) {
      var frag = DATA.fragments.find(function (f) { return f.id === ch.fragmentId; });
      var has = state.fragments[ch.fragmentId];
      var cell = el('div', { class: 'frag-cell' + (has ? ' lit' : '') });
      cell.appendChild(el('div', { class: 'glyph' }));
      cell.appendChild(el('div', { text: (frag ? frag.name : ('碎片' + (i + 1))) }));
      grid.appendChild(cell);
    });
    return grid;
  }

  /* ============================================================
   *   HOME PAGE
   * ============================================================ */
  function renderHome() {
    var app = $('#app');
    app.innerHTML = '';
    var home = el('div', { class: 'home' });

    var bg = el('div', { class: 'home-bg' });
    var bgImg = el('div', { class: 'home-bg-img', id: 'home-bg-img' });
    var mask = el('div', { class: 'home-bg-mask' });
    var particles = el('div', { class: 'home-particles' });
    /* deterministic particle seeds */
    var presets = [
      { type: 'diamond', l: 8,  t: 105, dl: 6,  dt: 4,  dur: 38, delay: -2 },
      { type: 'tri',     l: 18, t: 110, dl: 4,  dt: 6,  dur: 44, delay: -10 },
      { type: 'diamond', l: 28, t: 120, dl: 5,  dt: 5,  dur: 30, delay: -6 },
      { type: 'dot',     l: 38, t: 130, dl: 6,  dt: 4,  dur: 50, delay: -18 },
      { type: 'diamond', l: 48, t: 110, dl: 4,  dt: 5,  dur: 36, delay: -12 },
      { type: 'tri',     l: 58, t: 115, dl: 5,  dt: 4,  dur: 42, delay: -22 },
      { type: 'diamond', l: 68, t: 122, dl: 4,  dt: 6,  dur: 32, delay: -8 },
      { type: 'dot',     l: 78, t: 105, dl: 5,  dt: 5,  dur: 46, delay: -26 },
      { type: 'tri',     l: 88, t: 130, dl: 4,  dt: 4,  dur: 38, delay: -16 },
      { type: 'diamond', l: 12, t: 140, dl: 6,  dt: 5,  dur: 34, delay: -4 },
      { type: 'dot',     l: 32, t: 105, dl: 5,  dt: 4,  dur: 40, delay: -14 },
      { type: 'tri',     l: 52, t: 130, dl: 4,  dt: 6,  dur: 48, delay: -20 },
      { type: 'diamond', l: 72, t: 110, dl: 5,  dt: 5,  dur: 36, delay: -28 },
      { type: 'dot',     l: 92, t: 138, dl: 6,  dt: 4,  dur: 32, delay: -10 },
      { type: 'diamond', l: 22, t: 130, dl: 4,  dt: 5,  dur: 50, delay: -24 },
      { type: 'tri',     l: 42, t: 110, dl: 5,  dt: 4,  dur: 38, delay: -6 },
      { type: 'dot',     l: 62, t: 122, dl: 4,  dt: 5,  dur: 44, delay: -32 },
      { type: 'diamond', l: 82, t: 110, dl: 6,  dt: 4,  dur: 40, delay: -12 },
      { type: 'tri',     l: 4,  t: 134, dl: 5,  dt: 5,  dur: 36, delay: -22 },
      { type: 'dot',     l: 96, t: 116, dl: 4,  dt: 4,  dur: 48, delay: -2  }
    ];
    presets.forEach(function (p, i) {
      var s = el('span', { class: p.type });
      s.style.left = p.l + 'vw';
      s.style.top = p.t + 'vh';
      s.style.width = (p.dl + 6) + 'px';
      s.style.height = (p.dt + 6) + 'px';
      s.style.animationDuration = p.dur + 's';
      s.style.animationDelay = p.delay + 's';
      s.style.opacity = (0.3 + (i % 5) * 0.08).toFixed(2);
      particles.appendChild(s);
    });

    home.appendChild(bg);
    home.appendChild(bgImg);
    home.appendChild(mask);
    home.appendChild(particles);

    var header = el('div', { class: 'home-header' });
    header.appendChild(el('div', { class: 'home-brand' }, [
      el('div', { class: 'seal', text: '蜀' }),
      el('div', { class: 'home-meta', text: '古蜀 · 金沙 · 通天神树' })
    ]));
    var clearedNum = clearedCount();
    var fragNum = fragmentsHeld().length;
    header.appendChild(el('div', { class: 'home-meta', text: '已破 ' + clearedNum + ' / ' + totalCases() + ' 案 · 碎片 ' + fragNum + ' / 7' }));
    home.appendChild(header);

    var hero = el('div', { class: 'home-hero' });
    var title = el('div', { class: 'home-title' });
    var deco = el('div', { class: 'deco-tree', html: V.titleTreeSvg() });
    title.appendChild(deco);
    title.appendChild(el('div', { class: 'sub-en', text: 'ORACLE OF GUSHU' }));
    title.appendChild(el('div', { class: 'main', text: '古蜀神谕' }));
    title.appendChild(el('div', { class: 'sub-cn', text: '碎片之章' }));
    hero.appendChild(title);
    hero.appendChild(el('div', { class: 'home-tagline', html:
      '一柄<em>蛇形短剑</em>插入祭司长胸口；一夜之间，<em>祭坛封禁</em>。<br/>'+
      '神殿长老递来一枚青玉信物——这是预言的开始。<br/>'+
      '十三项秘术，七片青铜碎片，一棵将再次开花的<em>通天神树</em>。'
    }));
    var actions = el('div', { class: 'home-actions' });
    if (clearedNum > 0 || fragNum > 0) {
      var btnContinue = el('button', { class: 'btn-shu btn-shu-primary', type: 'button' }, '继续游戏');
      btnContinue.addEventListener('click', function () {
        emitEvent('button_click', { buttonName: 'continue', page: '/home' });
        goToCurrentOrMap();
      });
      actions.appendChild(btnContinue);
    }
    var btnNew = el('button', { class: 'btn-shu', type: 'button' }, clearedNum > 0 ? '重新开始' : '开始调查');
    btnNew.addEventListener('click', function () {
      emitEvent('button_click', { buttonName: clearedNum > 0 ? 'restart' : 'start', page: '/home' });
      if (clearedNum > 0) {
        if (!confirm('开始新游戏将清除当前所有进度，继续吗？')) return;
        state = defaultSave(); saveGame(state);
      }
      renderChapterIntro(DATA.chapters[0]);
    });
    actions.appendChild(btnNew);
    var btnMap = el('button', { class: 'btn-shu btn-shu-ghost', type: 'button' }, '章节图谱');
    btnMap.addEventListener('click', function () {
      emitEvent('button_click', { buttonName: 'open_map', page: '/home' });
      renderMap();
    });
    actions.appendChild(btnMap);
    var btnShare = el('button', {
      id: 'btn-share-home',
      class: 'btn-shu btn-shu-ghost',
      type: 'button',
      'data-share-trigger': 'true',
      'data-runtime-share-ignore': 'true'
    }, '分享调查');
    btnShare.addEventListener('click', function () {
      if (typeof global.openShareModal === 'function') global.openShareModal('/home');
    });
    actions.appendChild(btnShare);
    hero.appendChild(actions);
    home.appendChild(hero);

    home.appendChild(buildHomeStripe());
    app.appendChild(home);

    /* lazy load background image */
    loadHeroBackground();
  }

  function goToCurrentOrMap() {
    if (state.currentCase && !state.cleared[state.currentCase]) {
      var found = locateCase(state.currentCase);
      if (found) { renderCase(found.chapter, found.caseObj); return; }
    }
    if (state.currentChapter) {
      var ch = DATA.chapters.find(function (c) { return c.id === state.currentChapter; });
      if (ch && !chapterCleared(ch)) { renderMap(ch); return; }
    }
    renderMap();
  }

  function locateCase(caseId) {
    for (var i = 0; i < DATA.chapters.length; i++) {
      var ch = DATA.chapters[i];
      for (var j = 0; j < ch.cases.length; j++) {
        if (ch.cases[j].id === caseId) return { chapter: ch, caseObj: ch.cases[j] };
      }
    }
    return null;
  }

  /* ------ Hero background image generation ------ */
  function loadHeroBackground() {
    var node = document.getElementById('home-bg-img');
    if (!node) return;
    var cached = null;
    try { cached = localStorage.getItem(BG_KEY); } catch (e) {}
    if (cached) { applyHeroBg(cached); return; }
    if (!global.runtimeApiClient || typeof global.runtimeApiClient.imageGenerate !== 'function') return;
    var prompt = 'An abstract, mysterious atmosphere of ancient Shu civilization, dark blue dusk haze, '+
      'silhouette of a great bronze tree with seven shard-shaped leaves, geometric Sanxingdui-style bronze patterns '+
      'emerging from deep green mist, scattered golden particles like falling embers, '+
      'solemn ritual mood, abstract symbolism digital art, painterly, no text, no characters.';
    emitEvent('image_generate_start', { module: 'home_bg' });
    global.runtimeApiClient.imageGenerate(prompt, { size: '1024x1024' }).then(function (resp) {
      if (resp && resp.images && resp.images[0] && resp.images[0].url) {
        var url = resp.images[0].url;
        try { localStorage.setItem(BG_KEY, url); } catch (e) {}
        applyHeroBg(url);
        emitEvent('image_generate_success', { module: 'home_bg' });
      } else {
        emitEvent('image_generate_failure', { module: 'home_bg', reason: 'no_image' });
      }
    }).catch(function (err) {
      console.error('[hero-bg] imageGenerate failed', err);
      emitEvent('image_generate_failure', { module: 'home_bg', reason: 'network' });
    });
  }
  function applyHeroBg(url) {
    var node = document.getElementById('home-bg-img');
    if (!node) return;
    node.style.backgroundImage = 'url("' + url + '")';
    requestAnimationFrame(function () { node.classList.add('loaded'); });
  }

  /* ============================================================
   *   CHAPTER INTRO
   * ============================================================ */
  function renderChapterIntro(chapter) {
    state.currentChapter = chapter.id;
    state.currentCase = null;
    saveGame(state);
    emitEvent('chapter_intro_view', { chapter: chapter.id });

    var app = $('#app');
    app.innerHTML = '';
    var wrap = el('div', { class: 'home', style: { background: 'radial-gradient(ellipse at 50% 30%, rgba(212,175,55,0.10), transparent 55%), linear-gradient(180deg,#0a0a14,#1a1a2e)' } });
    wrap.appendChild(buildTopBar({ title: '章节序言', back: 'home' }));
    var intro = el('div', { class: 'chapter-intro' });
    intro.appendChild(el('div', { class: 'roman', text: chapter.en }));
    intro.appendChild(el('h2', { text: chapter.title }));
    intro.appendChild(el('div', { class: 'desc', text: chapter.desc }));
    var btnGo = el('button', { class: 'btn-shu btn-shu-primary', type: 'button' }, '进入章节');
    btnGo.addEventListener('click', function () {
      emitEvent('chapter_enter', { chapter: chapter.id });
      renderMap(chapter);
    });
    var btnBack = el('button', { class: 'btn-shu btn-shu-ghost', type: 'button' }, '返回首页');
    btnBack.addEventListener('click', renderHome);
    intro.appendChild(el('div', { class: 'actions' }, [btnGo, btnBack]));
    wrap.appendChild(intro);
    app.appendChild(wrap);
  }

  /* ============================================================
   *   CHAPTER MAP
   * ============================================================ */
  function renderMap(targetChapter) {
    state.currentCase = null;
    saveGame(state);
    var app = $('#app');
    app.innerHTML = '';
    var wrap = el('div', { class: 'game' });
    wrap.appendChild(buildTopBar({ title: '章节图谱', back: 'home' }));
    var bar = el('div', { class: 'case-banner' });
    var clr = clearedCount();
    var pct = totalCases() ? Math.round(clr / totalCases() * 100) : 0;
    var hL = el('div');
    hL.appendChild(el('h2', { text: '调查图谱', html: '调查图谱<small>SEVEN CHAPTERS · THIRTEEN CASES</small>' }));
    hL.appendChild(el('p', { text: '七大章节、十三案、十三秘术。每破一案，神器之间的微光便又浮出一分。' }));
    bar.appendChild(hL);
    var prog = el('div', { class: 'progress' });
    prog.appendChild(el('div', { text: '进度 ' + clr + ' / ' + totalCases() + ' · 碎片 ' + fragmentsHeld().length + ' / 7' }));
    var pbar = el('div', { class: 'bar' });
    pbar.style.setProperty('--p', pct + '%');
    prog.appendChild(pbar);
    bar.appendChild(prog);
    wrap.appendChild(bar);

    var grid = el('div', { class: 'map-grid' });
    DATA.chapters.forEach(function (ch, idx) {
      var unlocked = chapterUnlocked(ch);
      var cleared = chapterCleared(ch);
      var fragName = (DATA.fragments.find(function (f) { return f.id === ch.fragmentId; }) || {}).name || '';
      ch.cases.forEach(function (cs, j) {
        var caseUnlock = unlocked && caseUnlocked(ch, cs);
        var caseClr = !!state.cleared[cs.id];
        var card = el('div', {
          class: 'map-card ' + (caseClr ? 'cleared ' : '') + (caseUnlock ? 'unlocked' : 'locked')
        });
        card.appendChild(el('div', { class: 'num', text: ch.number + ' · 关 ' + (j + 1) }));
        card.appendChild(el('h4', { text: cs.title }));
        card.appendChild(el('div', { class: 'meta', text: cs.subtitle + ' · 难度 ' + ch.difficulty + (j === ch.cases.length - 1 ? ' · ' + fragName : '') }));
        var skillsRow = el('div', { class: 'skills' });
        (cs.activeSkills || []).forEach(function (sid) {
          var sk = DATA.skills.find(function (x) { return x.id === sid; });
          if (sk) skillsRow.appendChild(el('span', { class: 'tag', text: sk.short }));
        });
        card.appendChild(skillsRow);
        if (caseUnlock) {
          card.addEventListener('click', function () {
            emitEvent('case_open', { chapter: ch.id, caseId: cs.id });
            renderCase(ch, cs);
          });
        }
        grid.appendChild(card);
      });
    });
    wrap.appendChild(grid);
    app.appendChild(wrap);

    if (targetChapter) {
      // scroll to first case of that chapter
      var firstCase = grid.querySelector('.map-card.unlocked');
      if (firstCase) firstCase.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ============================================================
   *   CASE PLAY
   * ============================================================ */
  function renderCase(chapter, caseObj) {
    state.currentChapter = chapter.id;
    state.currentCase = caseObj.id;
    saveGame(state);
    emitEvent('case_play_start', { caseId: caseObj.id });

    var app = $('#app');
    app.innerHTML = '';
    var wrap = el('div', { class: 'game', 'data-share-fragment': 'gameroot' });

    /* Per-case dynamic state */
    var caseState = {
      collected: {},      // clueId -> true
      analysesDone: {},   // analysisId -> true
      keyAnalysisDone: false,
      clueOnSkill: {},    // analysisId -> set of clueId placed
      indictmentDone: false,
      hotspotsCleared: {}, // hotspotId -> true
      selectedClue: null   // for tap-to-apply fallback (touch / accessibility)
    };

    function setSelectedClue(clueId) {
      caseState.selectedClue = clueId;
      $$('.clue-card').forEach(function (c) {
        if (c.dataset.clueId === clueId) c.classList.add('selected');
        else c.classList.remove('selected');
      });
      $$('.skill-icon[data-active="1"]').forEach(function (s) {
        if (clueId) s.classList.add('hint-active');
        else s.classList.remove('hint-active');
      });
    }

    var totalSteps = (caseObj.hotspots || []).length + (caseObj.analyses || []).filter(function (a) { return a.skillId; }).length + 1;
    function progressPct() {
      var done = Object.keys(caseState.hotspotsCleared).length
        + Object.keys(caseState.analysesDone).length
        + (caseState.indictmentDone ? 1 : 0);
      return Math.min(100, Math.round(done / Math.max(1, totalSteps) * 100));
    }
    function refreshProgress() {
      var bar = $('.case-banner .progress .bar');
      if (bar) bar.style.setProperty('--p', progressPct() + '%');
    }

    wrap.appendChild(buildTopBar({ title: chapter.title + ' · ' + caseObj.title, back: 'map' }));

    var banner = el('div', { class: 'case-banner' });
    var hL = el('div');
    hL.appendChild(el('h2', {
      html: escapeText(caseObj.title) + '<small>' + escapeText(caseObj.subtitle || '') + '</small>'
    }));
    var p = el('p', { text: caseObj.intro });
    hL.appendChild(p);
    banner.appendChild(hL);
    var prog = el('div', { class: 'progress' });
    prog.appendChild(el('div', { text: '案件进度' }));
    var pbar = el('div', { class: 'bar' });
    pbar.style.setProperty('--p', '0%');
    prog.appendChild(pbar);
    banner.appendChild(prog);
    wrap.appendChild(banner);

    var stage = el('div', { class: 'stage' });

    /* Scene */
    var scene = el('div', { class: 'scene', id: 'scene' });
    var bgKey = caseObj.backdrop || 'sealed-room';
    var bgFn = (V.backdrops || {})[bgKey] || V.backdrops['sealed-room'];
    scene.insertAdjacentHTML('beforeend',
      '<svg class="scene-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">'+
      bgFn() + '</svg>');
    var ovl = el('div', { class: 'scene-overlay' });
    if (caseObj.id === 'c7-1') ovl.classList.add('resonating');
    scene.appendChild(ovl);

    /* Hotspots */
    (caseObj.hotspots || []).forEach(function (h) {
      var node = el('button', {
        class: 'hotspot',
        type: 'button',
        title: h.label,
        'aria-label': h.label
      });
      node.style.left = h.x + '%';
      node.style.top = h.y + '%';
      node.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
      node.addEventListener('click', function () {
        if (caseState.hotspotsCleared[h.id]) return;
        var clueObj = (caseObj.clues || []).find(function (c) { return c.id === h.clueId; });
        if (!clueObj) return;
        caseState.collected[clueObj.id] = true;
        caseState.hotspotsCleared[h.id] = true;
        node.classList.add('found');
        emitEvent('clue_collect', { caseId: caseObj.id, clueId: clueObj.id });
        toast('收得线索：' + clueObj.title, 'success');
        refreshClues();
        refreshProgress();
      });
      scene.appendChild(node);
    });

    /* NPCs */
    (caseObj.npcs || []).forEach(function (n) {
      var node = el('div', { class: 'npc', title: n.name, role: 'button', tabindex: '0' });
      node.style.left = n.x + '%';
      node.style.top = n.y + '%';
      node.innerHTML = V.npcSvg(n.kind);
      var label = el('div', { class: 'label', text: n.name });
      node.appendChild(label);
      node.addEventListener('click', function () {
        openDialogue(caseObj, n, function (clueId) {
          if (clueId && !caseState.collected[clueId]) {
            caseState.collected[clueId] = true;
            emitEvent('clue_collect', { caseId: caseObj.id, clueId: clueId });
            toast('得到证词：' + ((caseObj.clues || []).find(function (c) { return c.id === clueId; }) || {}).title, 'success');
            refreshClues();
            refreshProgress();
          }
        });
      });
      node.addEventListener('keypress', function (e) {
        if (e.key === 'Enter' || e.key === ' ') node.click();
      });
      scene.appendChild(node);
    });

    stage.appendChild(scene);

    /* Clue panel */
    var cluePanel = el('div', { class: 'cluepanel', id: 'cluepanel', 'data-share-fragment': 'clues' });
    var cphead = el('header');
    cphead.appendChild(el('h3', { text: '线索卷宗' }));
    cphead.appendChild(el('div', { class: 'count', id: 'clue-count', text: '0 / ' + (caseObj.clues || []).length }));
    cluePanel.appendChild(cphead);
    var scroll = el('div', { class: 'scroll', id: 'clue-scroll' });
    cluePanel.appendChild(scroll);
    var indictRow = el('div', { class: 'indict' });
    var btnIndict = el('button', { class: 'btn-shu btn-shu-primary', type: 'button', id: 'btn-indict', disabled: 'disabled' }, '指认真相');
    btnIndict.addEventListener('click', function () { openIndictment(caseObj, caseState, finishCase); });
    indictRow.appendChild(btnIndict);
    var btnHint = el('button', { class: 'btn-shu btn-shu-ghost', type: 'button' }, '案件提示');
    btnHint.addEventListener('click', function () {
      var hint = buildHint(caseObj, caseState);
      openModal('<h3>调查参谋</h3><div class="body">' + escapeText(hint) + '</div><div class="actions"><button class="btn-shu btn-shu-ghost" type="button" data-close>了然</button></div>');
      var btn = $('#shu-modal [data-close]'); if (btn) btn.addEventListener('click', closeModal);
    });
    indictRow.appendChild(btnHint);
    cluePanel.appendChild(indictRow);
    stage.appendChild(cluePanel);

    wrap.appendChild(stage);

    /* Skill ring */
    var ring = el('div', { class: 'skillring' });
    ring.appendChild(el('div', { class: 'ring-title', text: 'SKILL CIRCLE  ·  技能轮盘' }));
    var ringBody = el('div', { class: 'ring' });
    var actSkills = activeSkillIds();
    DATA.skills.forEach(function (skill) {
      var active = !!actSkills[skill.id];
      var node = el('div', {
        class: 'skill-icon',
        'data-skill-id': skill.id,
        'data-active': active ? '1' : '0',
        title: skill.name + (active ? '' : '（尚未通晓）'),
        role: 'button'
      });
      node.innerHTML = '<div class="glyph">'+ (V.skillGlyphs[skill.glyph] || '') +'</div>'+
        '<div class="name">' + escapeText(skill.short) + '</div>';
      if (active) {
        node.addEventListener('dragover', function (e) { e.preventDefault(); node.classList.add('dragover'); });
        node.addEventListener('dragleave', function () { node.classList.remove('dragover'); });
        node.addEventListener('drop', function (e) {
          e.preventDefault();
          node.classList.remove('dragover');
          var clueId = e.dataTransfer && e.dataTransfer.getData('text/plain');
          if (clueId) handleSkillDrop(skill.id, clueId, node);
        });
        node.addEventListener('click', function () {
          if (caseState.selectedClue) {
            var cid = caseState.selectedClue;
            handleSkillDrop(skill.id, cid, node);
            setSelectedClue(null);
          } else {
            toast('技能：' + skill.name + ' — ' + skill.desc);
          }
        });
      }
      ringBody.appendChild(node);
    });
    ring.appendChild(ringBody);
    wrap.appendChild(ring);

    app.appendChild(wrap);
    refreshClues();

    /* ===== inner functions ===== */

    function refreshClues() {
      var sc = $('#clue-scroll'); if (!sc) return;
      sc.innerHTML = '';
      var clues = caseObj.clues || [];
      var n = 0;
      clues.forEach(function (c) {
        if (!caseState.collected[c.id]) return;
        n++;
        var card = el('div', { class: 'clue-card', draggable: 'true', 'data-clue-id': c.id });
        card.innerHTML = '<span class="clue-icon"><span>' + escapeText(c.icon) + '</span></span>'+
          '<span class="title">' + escapeText(c.title) + '</span>'+
          '<span class="desc">' + escapeText(c.desc) + '</span>';
        card.addEventListener('dragstart', function (e) {
          card.classList.add('dragging');
          e.dataTransfer.effectAllowed = 'copy';
          e.dataTransfer.setData('text/plain', c.id);
        });
        card.addEventListener('dragend', function () { card.classList.remove('dragging'); });
        card.addEventListener('click', function () {
          if (caseState.selectedClue === c.id) {
            setSelectedClue(null);
          } else {
            setSelectedClue(c.id);
            toast('已选「' + c.title + '」，请轻点下方对应技能图标');
          }
        });
        sc.appendChild(card);
      });
      var cnt = $('#clue-count'); if (cnt) cnt.textContent = n + ' / ' + clues.length;
      if (n === 0) {
        sc.appendChild(el('div', { class: 'empty', text: '尚未收得线索。\n点击场景中的发光高亮点拾取，点击人形与之对话。' }));
      }
      var btn = $('#btn-indict');
      if (btn) {
        if (caseState.keyAnalysisDone) btn.removeAttribute('disabled');
        else btn.setAttribute('disabled', 'disabled');
      }
    }

    function handleSkillDrop(skillId, clueId, node) {
      var matched = false;
      (caseObj.analyses || []).forEach(function (a) {
        if (caseState.analysesDone[a.id]) return;
        if (a.skillId !== skillId) return;
        if (a.requiredClues.indexOf(clueId) === -1) return;
        var key = a.id;
        if (!caseState.clueOnSkill[key]) caseState.clueOnSkill[key] = {};
        caseState.clueOnSkill[key][clueId] = true;
        var allOnIt = a.requiredClues.every(function (id) { return caseState.clueOnSkill[key][id]; });
        if (allOnIt) {
          caseState.analysesDone[a.id] = true;
          if (a.key) caseState.keyAnalysisDone = true;
          matched = true;
          node.classList.remove('flash-bad');
          void node.offsetWidth;
          node.classList.add('flash-good');
          setTimeout(function () { node.classList.remove('flash-good'); }, 800);
          openModal(buildAnalysisModal(skillId, a), { className: 'analysis-modal' });
          emitEvent('analysis_success', { caseId: caseObj.id, analysisId: a.id, skillId: skillId });
        } else {
          matched = true;
          node.classList.remove('flash-good');
          void node.offsetWidth;
          node.classList.add('flash-good');
          setTimeout(function () { node.classList.remove('flash-good'); }, 600);
          var stillNeed = a.requiredClues.filter(function (id) { return !caseState.clueOnSkill[key][id]; })
            .map(function (id) { return ((caseObj.clues || []).find(function (cc) { return cc.id === id; }) || {}).title || id; });
          toast('已合一；尚需：' + stillNeed.join('、'), 'success');
        }
      });
      if (!matched) {
        node.classList.remove('flash-good');
        void node.offsetWidth;
        node.classList.add('flash-bad');
        setTimeout(function () { node.classList.remove('flash-bad'); }, 500);
        toast('此线索与此技能不合', 'danger');
        emitEvent('analysis_mismatch', { caseId: caseObj.id, skillId: skillId, clueId: clueId });
      }
      refreshClues();
      refreshProgress();
    }

    function finishCase(success) {
      if (!success) return;
      caseState.indictmentDone = true;
      state.cleared[caseObj.id] = true;
      var lastCase = chapter.cases[chapter.cases.length - 1];
      var grantsFragment = (lastCase.id === caseObj.id);
      if (grantsFragment) {
        state.fragments[chapter.fragmentId] = true;
      }
      saveGame(state);
      refreshProgress();
      emitEvent('case_clear', { caseId: caseObj.id, fragment: grantsFragment ? chapter.fragmentId : null });

      if (grantsFragment) {
        showFragmentReveal(chapter, function () {
          if (chapter.id === 'ch7') {
            renderEnding();
          } else {
            renderMap();
          }
        });
      } else {
        // advance to next case in chapter
        var idx = chapter.cases.indexOf(caseObj);
        var next = chapter.cases[idx + 1];
        showCaseClearReveal(caseObj, function () {
          if (next) renderCase(chapter, next);
          else renderMap();
        });
      }
    }
  }

  function buildHint(caseObj, caseState) {
    var hint = '';
    var pendingHotspots = (caseObj.hotspots || []).filter(function (h) { return !caseState.hotspotsCleared[h.id]; });
    if (pendingHotspots.length) {
      hint += '尚有 ' + pendingHotspots.length + ' 处可勘查的高亮点。';
    } else {
      hint += '现场已勘查完毕。';
    }
    var pendingAnalyses = (caseObj.analyses || []).filter(function (a) { return !caseState.analysesDone[a.id]; });
    if (pendingAnalyses.length === 0) {
      hint += '\n所有推理已完成，可以指认真相了。';
    } else {
      var key = pendingAnalyses.find(function (a) { return a.key; }) || pendingAnalyses[0];
      var skill = DATA.skills.find(function (s) { return s.id === key.skillId; });
      hint += '\n下一步：将以下线索同时拖到「' + (skill ? skill.short : key.skillId) + '」上：';
      key.requiredClues.forEach(function (cid) {
        var c = (caseObj.clues || []).find(function (cc) { return cc.id === cid; });
        if (!c) return;
        var got = caseState.collected[cid];
        hint += '\n  · ' + c.title + (got ? '' : '（尚未收得）');
      });
    }
    return hint;
  }

  function buildAnalysisModal(skillId, analysis) {
    var skill = DATA.skills.find(function (s) { return s.id === skillId; });
    var title = skill ? skill.name : skillId;
    var box = el('div');
    box.appendChild(el('h3', { text: '推理 · ' + title }));
    box.appendChild(el('div', { class: 'body', text: analysis.output }));
    var actions = el('div', { class: 'actions' });
    var ok = el('button', { class: 'btn-shu btn-shu-primary', type: 'button' }, '继续');
    ok.addEventListener('click', closeModal);
    actions.appendChild(ok);
    box.appendChild(actions);
    return box;
  }

  function openDialogue(caseObj, npcObj, onClue) {
    var idx = 0;
    var lines = npcObj.dialogue || [];
    var box = el('div', { class: 'dialogue' });
    var speaker = el('div', { class: 'speaker' });
    var spk = V.npcSvg(npcObj.kind).replace(/width="64"/, 'width="36"').replace(/height="96"/, 'height="54"');
    speaker.innerHTML = spk + '<span>' + escapeText(npcObj.name) + '</span>';
    box.appendChild(speaker);
    var linesEl = el('div', { class: 'lines', id: 'dlg-lines' });
    box.appendChild(linesEl);
    var optsEl = el('div', { class: 'options' });
    box.appendChild(optsEl);
    function renderTurn() {
      var line = lines[idx];
      if (!line) {
        closeModal();
        return;
      }
      linesEl.textContent = line.line;
      if (line.clueId) onClue(line.clueId);
      optsEl.innerHTML = '';
      var nextBtn = el('button', { type: 'button' }, idx === lines.length - 1 ? '退出对话' : '继续追问');
      nextBtn.addEventListener('click', function () { idx++; renderTurn(); });
      optsEl.appendChild(nextBtn);
    }
    var titleNode = el('h3', { text: '对话 · ' + npcObj.name });
    var wrap = el('div');
    wrap.appendChild(titleNode);
    wrap.appendChild(box);
    openModal(wrap);
    renderTurn();
  }

  function openIndictment(caseObj, caseState, onDone) {
    var box = el('div', { class: 'indict-modal' });
    box.appendChild(el('h3', { text: '指认真相 · ' + caseObj.title }));
    box.appendChild(el('div', { class: 'body', text: caseObj.indictment.question }));
    var opts = el('div', { class: 'options' });
    caseObj.indictment.options.forEach(function (opt, i) {
      var btn = el('button', { type: 'button' }, opt.text);
      btn.addEventListener('click', function () {
        if (opt.correct) {
          emitEvent('indict_success', { caseId: caseObj.id, choice: i });
          var rect = btn.getBoundingClientRect();
          burst({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, count: 60 });
          closeModal();
          setTimeout(function () { onDone(true); }, 220);
        } else {
          emitEvent('indict_failure', { caseId: caseObj.id, choice: i });
          btn.classList.add('wrong');
          flashRed();
          var fb = el('div', { class: 'body', style: { color: '#ff9999', marginTop: '0.4rem' }, text: opt.feedback });
          if (!box.querySelector('.fb')) {
            fb.classList.add('fb');
            box.appendChild(fb);
          } else {
            box.querySelector('.fb').textContent = opt.feedback;
          }
        }
      });
      opts.appendChild(btn);
    });
    box.appendChild(opts);
    var actions = el('div', { class: 'actions', style: { marginTop: '0.8rem' } });
    var cancel = el('button', { class: 'btn-shu btn-shu-ghost', type: 'button' }, '再思虑' );
    cancel.addEventListener('click', closeModal);
    actions.appendChild(cancel);
    box.appendChild(actions);
    openModal(box);
  }

  /* ============================================================
   *   Reveals
   * ============================================================ */
  function showCaseClearReveal(caseObj, cb) {
    var rev = ensureReveal();
    rev.querySelector('.panel').innerHTML =
      '<div style="font-family:Cinzel,serif;letter-spacing:0.4em;color:#d4af37">CASE CLEARED</div>'+
      '<h3>' + escapeText(caseObj.title) + ' · 真相已显</h3>'+
      '<p>下一道锁，已为你而开。</p>'+
      '<div class="frag-shape"></div>';
    rev.querySelector('.frag-shape').innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%">'+
      '<polygon points="50,8 92,50 50,92 8,50" fill="none" stroke="#d4af37" stroke-width="1.5"/>'+
      '<polygon points="50,22 78,50 50,78 22,50" fill="none" stroke="#ffd700" stroke-width="1"/>'+
      '<circle cx="50" cy="50" r="6" fill="#ffd700"/>'+
      '</svg>';
    rev.dataset.open = '1';
    burst({ count: 90, x: window.innerWidth / 2, y: window.innerHeight / 2 });
    setTimeout(function () {
      rev.dataset.open = '0';
      if (cb) cb();
    }, 2400);
  }

  function showFragmentReveal(chapter, cb) {
    var frag = DATA.fragments.find(function (f) { return f.id === chapter.fragmentId; });
    if (!frag) { if (cb) cb(); return; }
    var rev = ensureReveal();
    rev.querySelector('.panel').innerHTML =
      '<div style="font-family:Cinzel,serif;letter-spacing:0.4em;color:#ffd700">FRAGMENT GAINED</div>'+
      '<h3>' + escapeText(frag.name) + '</h3>'+
      '<p>' + escapeText(frag.desc) + '</p>'+
      '<div class="frag-shape"></div>'+
      '<p style="font-style:italic;color:rgba(212,175,55,0.85);letter-spacing:0.2em;margin-top:0.4rem">' +
        escapeText(chapter.title + '·' + frag.power + ' 之力归位') +
      '</p>';
    rev.querySelector('.frag-shape').innerHTML = V.fragmentBigSvg(frag.glyph, '#d4af37');
    rev.dataset.open = '1';
    burst({ count: 140, x: window.innerWidth / 2, y: window.innerHeight / 2 });
    setTimeout(function () {
      rev.dataset.open = '0';
      if (cb) cb();
    }, 3400);
  }

  function ensureReveal() {
    var rev = $('#shu-reveal');
    if (!rev) {
      rev = el('div', { class: 'reveal', id: 'shu-reveal' });
      var panel = el('div', { class: 'panel' });
      rev.appendChild(panel);
      document.body.appendChild(rev);
    }
    return rev;
  }

  /* ============================================================
   *   ENDING
   * ============================================================ */
  function renderEnding() {
    state.currentCase = null;
    saveGame(state);
    emitEvent('game_complete', { fragments: 7 });
    var app = $('#app');
    app.innerHTML = '';
    var wrap = el('div', { class: 'endgame' });
    wrap.appendChild(el('div', { class: 'crown', text: 'ECHOES OF THE BRONZE TREE' }));
    wrap.appendChild(el('h1', { text: '神树重生' }));
    wrap.appendChild(el('div', { class: 'tree', html: V.shenshuSvg() }));
    wrap.appendChild(el('p', { html:
      '七片青铜碎片俱归其位——' +
      '<br/>占卜知国运，祈雨润苍生，镇灾安九州，通灵话亡人，定命勘错命，聚财丰五谷，统御一律——' +
      '<br/>而你，外来者，被命中所选；微光自始即在你掌中，今日才显于人前。' +
      '<br/><br/>柏灌伏诛、鱼凫流放、紫姑被遣返开明国。古蜀王立。' +
      '<br/>通天神树发新芽，长老低声道——「真相是开启一切锁的钥匙，你已用过它七次。」'
    }));
    var actions = el('div', { class: 'actions' });
    var btnHome = el('button', { class: 'btn-shu', type: 'button' }, '返回神殿');
    btnHome.addEventListener('click', renderHome);
    var btnAgain = el('button', { class: 'btn-shu btn-shu-primary', type: 'button' }, '另启新章');
    btnAgain.addEventListener('click', function () {
      if (!confirm('开始新游戏将清除当前所有进度，继续吗？')) return;
      state = defaultSave(); saveGame(state); renderHome();
    });
    var btnShare = el('button', {
      class: 'btn-shu btn-shu-ghost',
      type: 'button',
      'data-share-trigger': 'true',
      'data-runtime-share-ignore': 'true'
    }, '分享真相');
    btnShare.addEventListener('click', function () {
      if (typeof global.openShareModal === 'function') global.openShareModal('/end');
    });
    actions.appendChild(btnHome);
    actions.appendChild(btnAgain);
    actions.appendChild(btnShare);
    wrap.appendChild(actions);
    app.appendChild(wrap);
    burst({ count: 200, x: window.innerWidth / 2, y: window.innerHeight * 0.4 });
  }

  /* ============================================================
   *   Top bar
   * ============================================================ */
  function buildTopBar(opts) {
    opts = opts || {};
    var bar = el('div', { class: 'topbar', 'data-share-fragment': 'topbar' });
    var crumb = el('div', { class: 'crumb' });
    crumb.appendChild(el('div', { class: 'dot' }));
    crumb.appendChild(el('b', { text: '古蜀神谕' }));
    crumb.appendChild(el('span', { text: '·' }));
    crumb.appendChild(el('span', { text: opts.title || '调查' }));
    bar.appendChild(crumb);

    var frags = el('div', { class: 'frags', title: '已得碎片' });
    DATA.chapters.forEach(function (ch) {
      var pip = el('div', {
        class: 'pip' + (state.fragments[ch.fragmentId] ? ' on' : ''),
        title: (DATA.fragments.find(function (f) { return f.id === ch.fragmentId; }) || {}).name || ''
      });
      frags.appendChild(pip);
    });
    bar.appendChild(frags);

    var actions = el('div', { class: 'actions' });
    var btnBack = el('button', { class: 'btn-shu', type: 'button' }, opts.back === 'home' ? '回首页' : '回图谱');
    btnBack.addEventListener('click', function () {
      emitEvent('button_click', { buttonName: 'back-' + (opts.back || 'home') });
      if (opts.back === 'map') renderMap();
      else renderHome();
    });
    actions.appendChild(btnBack);
    var btnShare = el('button', {
      class: 'btn-shu btn-shu-ghost',
      type: 'button',
      'data-share-trigger': 'true',
      'data-runtime-share-ignore': 'true'
    }, '分享');
    btnShare.addEventListener('click', function () {
      if (typeof global.openShareModal === 'function') global.openShareModal('/' + (opts.back === 'map' ? 'case' : 'map'));
    });
    actions.appendChild(btnShare);
    bar.appendChild(actions);
    return bar;
  }

  /* ============================================================
   *   Public API
   * ============================================================ */
  global.GAME = {
    state: function () { return state; },
    save: function () { saveGame(state); },
    reset: function () { state = defaultSave(); saveGame(state); },
    home: renderHome,
    map: renderMap,
    play: function (caseId) {
      var loc = locateCase(caseId);
      if (loc) renderCase(loc.chapter, loc.caseObj);
    },
    fragmentsHeld: fragmentsHeld,
    clearedCount: clearedCount,
    totalCases: totalCases,
    DATA: DATA,
    V: V
  };
})(window);
