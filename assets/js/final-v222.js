
/* v222 final DOM repair: remove stale visual blocks, restore selects, clear old SW caches */
(function(){
  if (window.__ryokoV222FinalDomRepair) return;
  window.__ryokoV222FinalDomRepair = true;

  var selectDefaults = {
    duration: [['1박 2일','1박 2일'],['2박 3일','2박 3일'],['3박 4일','3박 4일'],['4박 5일','4박 5일']],
    companion: [['혼자','혼자'],['커플','커플'],['가족','가족'],['친구','친구']],
    style: [['관광 위주','관광 위주'],['맛집 위주','맛집 위주'],['감성/사진','감성/사진'],['여유롭게','여유롭게'],['쇼핑','쇼핑'],['숨은 장소','숨은 장소']]
  };

  function killOldVisuals(){
    document.querySelectorAll(
      'body[data-page="planner"] .cover-visual-column,' +
      'body[data-page="planner"] .hero-visual-grid,' +
      'body[data-page="planner"] .hero-visual-main,' +
      'body[data-page="planner"] .hero-visual-sub,' +
      'body[data-page="planner"] .route-card.editorial-badge,' +
      'body[data-page="planner"] .home-cover-desk,' +
      'body[data-page="planner"] .top-story-ribbon'
    ).forEach(function(el){ try { el.remove(); } catch(e) { el.style.display = 'none'; } });
  }

  function fillSelect(id, options, defaultIndex){
    var el = document.getElementById(id);
    if (!el) return;
    if (!el.options || el.options.length < 2) {
      el.innerHTML = options.map(function(pair, i){
        var selected = i === defaultIndex ? ' selected' : '';
        return '<option value="' + pair[0] + '"' + selected + '>' + pair[1] + '</option>';
      }).join('');
    }
    el.disabled = false;
    el.hidden = false;
    el.removeAttribute('aria-hidden');
    el.style.display = 'block';
    el.style.visibility = 'visible';
    el.style.opacity = '1';
    el.style.pointerEvents = 'auto';
    el.style.position = 'relative';
    el.style.zIndex = '20';
  }

  function repairSelects(){
    fillSelect('duration', selectDefaults.duration, 1);
    fillSelect('companion', selectDefaults.companion, 1);
    fillSelect('style', selectDefaults.style, 3);
  }

  function clearOldCachesOnce(){
    if (window.__ryokoV222CachesCleared) return;
    window.__ryokoV222CachesCleared = true;
    try {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(function(regs){
          regs.forEach(function(reg){ reg.unregister(); });
        }).catch(function(){});
      }
      if (window.caches && caches.keys) {
        caches.keys().then(function(keys){ keys.forEach(function(key){ caches.delete(key); }); }).catch(function(){});
      }
    } catch(e){}
  }

  function apply(){
    clearOldCachesOnce();
    killOldVisuals();
    repairSelects();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();

  window.addEventListener('load', apply);
  window.addEventListener('pageshow', apply);
  window.addEventListener('ryokoplan:languagechange', function(){ setTimeout(apply, 0); });

  setTimeout(apply, 100);
  setTimeout(apply, 600);
  setTimeout(apply, 1500);

  try {
    new MutationObserver(function(){ apply(); }).observe(document.documentElement, { childList:true, subtree:true });
  } catch(e){}
})();
