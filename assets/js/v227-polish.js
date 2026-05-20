
(function(){
  if (window.__ryokoV227Polish) return;
  window.__ryokoV227Polish = true;
  var DOCK = {
    ko: ['계획','매거진','보관'],
    en: ['Plan','Magazine','Saved'],
    ja: ['計画','マガジン','保存'],
    zhhant: ['計劃','城市誌','收藏']
  };
  function norm(raw){
    raw = String(raw || '').toLowerCase();
    if (raw === 'kr' || raw === 'ko-kr') return 'ko';
    if (raw === 'jp' || raw === 'ja-jp') return 'ja';
    if (raw === 'zh' || raw === 'zh-tw' || raw.indexOf('繁') >= 0) return 'zhhant';
    return DOCK[raw] ? raw : 'ko';
  }
  function forceDock(lang){
    lang = norm(lang || document.documentElement.getAttribute('data-lang') || 'ko');
    var labels = DOCK[lang] || DOCK.ko;
    document.querySelectorAll('.v225-bottom-dock, .mobile-dock, .bottom-dock').forEach(function(dock){
      Array.prototype.slice.call(dock.querySelectorAll('a')).slice(0,3).forEach(function(a, i){
        var span = a.querySelector('span');
        var small = a.querySelector('small');
        if (span) span.textContent = ['P','M','T'][i];
        if (small) small.textContent = labels[i];
      });
    });
  }
  function activeByPage(){
    var page = document.body ? document.body.getAttribute('data-page') : '';
    document.querySelectorAll('.v225-bottom-dock a, .mobile-dock a, .bottom-dock a').forEach(function(a, i){
      a.classList.remove('is-active');
      if ((page === 'planner' && i === 0) || (page === 'magazine' && i === 1) || ((page === 'trips' || page === 'my-trips') && i === 2)) a.classList.add('is-active');
    });
  }
  function run(){
    var lang = norm(document.documentElement.getAttribute('data-lang') || (localStorage.getItem('ryokoplan:lang') || 'ko'));
    forceDock(lang); activeByPage();
  }
  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if (!btn) return;
    setTimeout(function(){ forceDock(btn.getAttribute('data-lang') || btn.textContent); activeByPage(); }, 0);
    setTimeout(function(){ forceDock(btn.getAttribute('data-lang') || btn.textContent); activeByPage(); }, 250);
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('pageshow', run);
  window.addEventListener('load', run);
  setTimeout(run, 500);
})();
