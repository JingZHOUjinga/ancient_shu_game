/* 古蜀神谕：碎片之章 - 入口（自托管版） */
(function (global) {
  'use strict';

  function showFatal(msg) {
    var app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = '<div class="boot"><div><div class="ring"></div>'+
      '<div style="margin-top:1rem;color:#f0e6d2;letter-spacing:0.18em;font-size:0.9rem">'+
      msg + '</div></div></div>';
  }

  function bootstrap() {
    if (!global.GAME || typeof global.GAME.home !== 'function') {
      showFatal('载入失败，请刷新重试。');
      return;
    }
    try {
      global.GAME.home();
    } catch (e) {
      console.error('[boot] failed to render home', e);
      showFatal('载入异常：' + (e && e.message ? e.message : '未知错误'));
    }
  }

  /* ----------------- Share (clipboard-based) ----------------- */
  global.openShareModal = function openShareModal() {
    var st = (global.GAME && global.GAME.state && global.GAME.state()) || { fragments: {}, cleared: {} };
    var fragments = (global.GAME && global.GAME.DATA && global.GAME.DATA.fragments) || [];
    var fragHeld = fragments.filter(function (f) { return st.fragments[f.id]; }).length;
    var totalCases = (global.GAME && global.GAME.totalCases && global.GAME.totalCases()) || 13;
    var cleared = (global.GAME && global.GAME.clearedCount && global.GAME.clearedCount()) || 0;

    var titleSub = '';
    if (fragHeld === 7) titleSub = '神树重生·全章已破';
    else if (fragHeld >= 4) titleSub = '微光已显·四片在握';
    else if (fragHeld >= 1) titleSub = '初见微光·调查中';
    else titleSub = '神殿封禁·调查启程';

    var text = '【古蜀神谕：碎片之章】' + titleSub +
      '；已破 ' + cleared + '/' + totalCases + ' 案，碎片 ' + fragHeld + '/7。' +
      '来加入这场祭坛迷案 → ' + window.location.href;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('分享文案已复制到剪贴板！');
      }).catch(function () {
        prompt('复制以下文字分享：', text);
      });
    } else {
      prompt('复制以下文字分享：', text);
    }
  };

  function showToast(msg) {
    var t = document.createElement('div');
    t.className = 'app-toast show';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2400);
  }

  /* DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
