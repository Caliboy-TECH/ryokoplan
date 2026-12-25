/* Ryokoplan v290: fix share/save/PDF buttons + clickable cafe/food/sight candidates.
   Why it was broken: share-save-v232 appended #v232Toast with no CSS anywhere,
   so feedback landed unstyled at the end of <body> (off-screen) and every
   button looked dead. Candidate lists (.rp-alt-box li) were plain text. */
(function () {
  'use strict';
  if (window.__rpV290) return;
  window.__rpV290 = true;

  var style = document.createElement('style');
  style.textContent =
    '#v290Toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(16px);' +
    'background:#1c1917;color:#fff;padding:13px 22px;border-radius:999px;font-size:15px;font-weight:600;' +
    'box-shadow:0 10px 32px rgba(0,0,0,.35);z-index:99999;opacity:0;pointer-events:none;' +
    'transition:opacity .25s,transform .25s;max-width:92vw;text-align:center}' +
    '#v290Toast.show{opacity:1;transform:translateX(-50%) translateY(0)}' +
    '.rp-alt-box li{margin:4px 0}' +
    'a.v290-cand{color:#b45309;font-weight:700;text-decoration:underline;' +
    'text-underline-offset:3px;cursor:pointer}' +
    'a.v290-cand:hover{color:#92400e}' +
    'a.v290-cand::after{content:" \2197";font-size:.85em}' +
    '@media print{body *{visibility:hidden!important}' +
    '#plannerResult,#plannerResult *,#result,#result *{visibility:visible!important}' +
    '#plannerResult,#result{position:absolute!important;left:0;top:0;width:100%;padding:24px}' +
    '.v232-bar,#v290Toast{display:none!important}' +
    'a.v290-cand{color:#000;text-decoration:none}}';
  document.head.appendChild(style);

  function $(id) { return document.getElementById(id); }
  function resultEl() { return $('plannerResult'); }
  function resultText() {
    var r = resultEl();
    return r ? (r.innerText || '').trim() : '';
  }
  function hasPlan() { return resultText().length > 40; }

  var toastTimer = null;
  function toast(msg) {
    var t = $('v290Toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'v290Toast';
      t.setAttribute('role', 'status');
      t.setAttribute('aria-live', 'polite');
      document.body.appendChild(t);
    }
    t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add('show'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  function cityLabel() {
    var sel = $('citySelect');
    if (sel && sel.selectedIndex >= 0 && sel.options[sel.selectedIndex]) {
      return sel.options[sel.selectedIndex].textContent.split('\u00b7')[0].trim();
    }
    var custom = $('customCity');
    return custom && custom.value ? custom.value.trim() : '';
  }

  function shareUrl() {
    var url = new URL(location.origin + location.pathname);
    ['citySelect', 'customCity'].forEach(function (id) {
      var el = $(id);
      if (el && el.value) url.searchParams.set(id, el.value);
    });
    document.querySelectorAll('main select[id], main input[id]').forEach(function (el) {
      if (el.value && !url.searchParams.has(el.id) && el.type !== 'password') {
        url.searchParams.set(el.id, el.value);
      }
    });
    url.searchParams.set('shared', '1');
    return url.toString();
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; },
        function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  function doShare() {
    if (!hasPlan()) { toast('\uba3c\uc800 \uc77c\uc815\uc744 \ub9cc\ub4e4\uc5b4 \uc8fc\uc138\uc694'); return; }
    var url = shareUrl();
    var title = 'Ryokoplan ' + cityLabel();
    function copied() {
      copyText(url).then(function (ok) {
        toast(ok ? '\uacf5\uc720 \ub9c1\ud06c\uac00 \ubcf5\uc0ac\ub410\uc5b4\uc694. \uce5c\uad6c\uc5d0\uac8c \ubd99\uc5ec\ub123\uc5b4 \ubcf4\ub0b4\uc138\uc694'
                 : url);
      });
    }
    if (navigator.share) {
      navigator.share({ title: title, text: title, url: url }).then(function () {
        toast('\uacf5\uc720\ub410\uc5b4\uc694');
      }, function (err) {
        if (err && err.name === 'AbortError') toast('\uacf5\uc720\ub97c \ucde8\uc18c\ud588\uc5b4\uc694');
        else copied();
      });
    } else {
      copied();
    }
  }

  function doSave(btn) {
    if (!hasPlan()) { toast('\uba3c\uc800 \uc77c\uc815\uc744 \ub9cc\ub4e4\uc5b4 \uc8fc\uc138\uc694'); return; }
    var entry = {
      at: new Date().toISOString(),
      city: cityLabel(),
      url: shareUrl(),
      text: resultText().slice(0, 8000)
    };
    try {
      var list = JSON.parse(localStorage.getItem('ryokoplan-saved-v290') || '[]');
      if (!Array.isArray(list)) list = [];
      list.unshift(entry);
      localStorage.setItem('ryokoplan-saved-v290', JSON.stringify(list.slice(0, 20)));
      localStorage.setItem('ryokoplan-last-plan', entry.text);
    } catch (e) {
      toast('\uc800\uc7a5\uc5d0 \uc2e4\ud328\ud588\uc5b4\uc694. \ube0c\ub77c\uc6b0\uc800 \uc800\uc7a5\uacf5\uac04\uc744 \ud655\uc778\ud574 \uc8fc\uc138\uc694');
      return;
    }
    if (btn) btn.textContent = '\u2713 \ubcf4\uad00\ud568\uc5d0 \uc800\uc7a5\ub428';
    toast('\ubcf4\uad00\ud568\uc5d0 \uc800\uc7a5\ub410\uc5b4\uc694');
  }

  function doPdf() {
    if (!hasPlan()) { toast('\uba3c\uc800 \uc77c\uc815\uc744 \ub9cc\ub4e4\uc5b4 \uc8fc\uc138\uc694'); return; }
    toast('\uc778\uc1c4 \ucc3d\uc5d0\uc11c PDF\ub85c \uc800\uc7a5\ud574 \uc8fc\uc138\uc694');
    setTimeout(function () { window.print(); }, 350);
  }

  /* Capture phase: run before the v232 handlers and stop them, so each
     click does exactly one thing and always shows visible feedback. */
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest ? ev.target.closest('#v232Share,#v232Save,#v232Pdf') : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (btn.id === 'v232Share') doShare();
    else if (btn.id === 'v232Save') doSave(btn);
    else doPdf();
  }, true);

  function ensureButtons() {
    var r = resultEl();
    if (!r || !hasPlan() || $('v232Share')) return;
    var bar = document.createElement('div');
    bar.className = 'v232-bar';
    bar.innerHTML =
      '<button type="button" id="v232Share">\uce5c\uad6c\uc5d0\uac8c \uacf5\uc720</button>' +
      '<button type="button" id="v232Save">\ubcf4\uad00\ud568\uc5d0 \uc800\uc7a5</button>' +
      '<button type="button" id="v232Pdf">PDF \uc800\uc7a5</button>';
    r.insertBefore(bar, r.firstChild);
  }

  /* Candidates: cafe/food -> Tabelog search, sights -> web search. */
  function linkifyCandidates() {
    document.querySelectorAll('.v229-pick-card, .rp-alt-box, #plannerResult article').forEach(function (box) {
      var head = box.querySelector('span,h3,h4,h5');
      var label = head ? head.textContent : '';
      if (!/\ud6c4\ubcf4|candidates|\u5019\u88dc/.test(label) && !box.classList.contains('v229-pick-card')) return; var isFood = /\uce74\ud398|\uc74c\uc2dd|\ub9db\uc9d1|cafe|food|\u30ab\u30d5\u30a7|\u30b0\u30eb\u30e1|\u98df\u4e8b/i.test(label);
      box.querySelectorAll('li').forEach(function (li) {
        if (li.querySelector('a.v290-cand')) return;
        var raw = (li.textContent || '').trim();
        if (!raw) return;
        var parts = raw.split(/\s+[\u2014\u2013-]\s+/);
        var name = parts[0].trim();
        var rest = parts.slice(1).join(' \u2014 ');
        if (!name) return;
        var href = isFood
          ? 'https://tabelog.com/rstLst/?sw=' + encodeURIComponent(name)
          : 'https://www.google.com/search?q=' +
            encodeURIComponent(name + (cityLabel() ? ' ' + cityLabel() : ''));
        var a = document.createElement('a');
        a.className = 'v290-cand';
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.title = isFood ? name + ' \u00b7 Tabelog\uc5d0\uc11c \ubcf4\uae30'
                         : name + ' \u00b7 \uac80\uc0c9\ud558\uae30';
        a.textContent = name;
        li.textContent = '';
        li.appendChild(a);
        if (rest) li.appendChild(document.createTextNode(' \u2014 ' + rest));
      });
    });
  }

  function refresh() { ensureButtons(); linkifyCandidates(); }

  /* Opening a shared link restores the form and rebuilds the plan. */
  function restoreShared() {
    var params = new URLSearchParams(location.search);
    if (!params.has('shared')) return;
    params.forEach(function (value, key) {
      if (key === 'shared') return;
      var el = $(key);
      if (el && 'value' in el) {
        el.value = value;
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    setTimeout(function () {
      var btn = $('submitBtn') || Array.prototype.find.call(
        document.querySelectorAll('button'),
        function (b) { return /\uc77c\uc815 \ub9cc\ub4e4\uae30|Generate|\u4f5c\u6210/.test(b.textContent); });
      if (btn) btn.click();
    }, 700);
  }

  function init() {
    refresh();
    restoreShared();
    var r = resultEl();
    if (r && window.MutationObserver) {
      new MutationObserver(function () { refresh(); })
        .observe(r, { childList: true, subtree: true });
    }
    setInterval(refresh, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
