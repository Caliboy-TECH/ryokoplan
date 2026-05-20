(function(){
  if(window.__ryokoV249MobileFixes) return;
  window.__ryokoV249MobileFixes = true;

  function norm(raw){
    raw = String(raw || '').toLowerCase();
    if(raw.indexOf('ja') === 0 || raw === 'jp') return 'ja';
    if(raw.indexOf('zh') === 0 || raw.indexOf('hant') !== -1 || raw.indexOf('繁') !== -1) return 'zhHant';
    if(raw.indexOf('en') === 0) return 'en';
    return 'ko';
  }
  function lang(){
    try{
      if(window.RyokoApp && window.RyokoApp.lang) return norm(window.RyokoApp.lang);
      return norm(localStorage.getItem('ryoko_lang_v2') || localStorage.getItem('ryoko-lang') || localStorage.getItem('ryokoplan_lang') || document.documentElement.getAttribute('data-lang') || document.documentElement.lang || 'ko');
    }catch(e){ return norm(document.documentElement.lang || 'ko'); }
  }
  var C = {
    ko:{planner:'계획', magazine:'매거진', trips:'보관', loadingTitle:'도시 리듬을 읽는 중이에요', loadingLine:'조금 더 좋은 흐름으로 묶고 있어요.', count:'잠시만 기다려주세요', v206Title:'도시 리듬을 읽는 중이에요', v206Line:'읽기 좋은 도시 노트로 정리하고 있어요.'},
    en:{planner:'Plan', magazine:'Magazine', trips:'Trips', loadingTitle:'Reading the city rhythm', loadingLine:'Shaping it into a cleaner trip flow.', count:'Just a moment', v206Title:'Reading the city rhythm', v206Line:'Turning it into a readable city note.'},
    ja:{planner:'計画', magazine:'Magazine', trips:'保存', loadingTitle:'街のリズムを読んでいます', loadingLine:'読みやすい旅の流れに整えています。', count:'少しお待ちください', v206Title:'街のリズムを読んでいます', v206Line:'読みやすいシティノートに整えています。'},
    zhHant:{planner:'計劃', magazine:'Magazine', trips:'保存', loadingTitle:'正在讀城市節奏', loadingLine:'正在整理成更順的旅行流程。', count:'請稍候', v206Title:'正在讀城市節奏', v206Line:'正在整理成易讀的城市筆記。'}
  };
  function t(k){ return (C[lang()] || C.ko)[k]; }

  function updateDock(){
    document.querySelectorAll('[data-v249-nav="planner"], .v225-bottom-dock a[href$="index.html"] small').forEach(function(el){ if(el.closest('.v225-bottom-dock a') && /index\.html/.test(el.closest('a').getAttribute('href') || '')) el.textContent = t('planner'); });
    document.querySelectorAll('[data-v249-nav="magazine"], .v225-bottom-dock a[href*="magazine"] small').forEach(function(el){ el.textContent = t('magazine'); });
    document.querySelectorAll('[data-v249-nav="trips"], .v225-bottom-dock a[href*="my-trips"] small, .v225-bottom-dock a[href="index.html"].is-active small').forEach(function(el){ if(document.body && document.body.getAttribute('data-page') === 'trips') el.textContent = t('trips'); });
  }
  function updateLegacyOverlays(root){
    root = root || document;
    var o = root.querySelector ? root.querySelector('#v225GenerateOverlay') : null;
    if(o){
      var strong = o.querySelector('strong');
      var p = o.querySelector('p');
      var small = o.querySelector('small');
      if(strong) strong.textContent = t('loadingTitle');
      if(p) p.textContent = t('loadingLine');
      if(small) small.textContent = t('count');
    }
    var v206 = root.querySelector ? root.querySelector('[data-v206-loading-overlay]') : null;
    if(v206){
      var s = v206.querySelector('strong');
      var line = v206.querySelector('[data-v206-loading-line], p');
      if(s) s.textContent = t('v206Title');
      if(line) line.textContent = t('v206Line');
    }
  }
  function cleanOgPreviewSpacing(){
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(function(m){
      if((m.getAttribute('content') || '').length > 36) m.setAttribute('content','City notes before travel plans.');
    });
  }
  function run(){ updateDock(); updateLegacyOverlays(document); cleanOgPreviewSpacing(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  document.addEventListener('click', function(e){ if(e.target && e.target.closest && e.target.closest('.lang-btn,[data-lang-btn],button[data-lang]')) setTimeout(run, 60); }, true);
  window.addEventListener('ryoko:langchange', run);
  try{ new MutationObserver(function(muts){ run(); }).observe(document.documentElement, {childList:true, subtree:true, attributes:true, attributeFilter:['class','data-lang','lang']}); }catch(e){}
})();
