(function(){
  if (window.__ryokoV256ShareResultLink) return;
  window.__ryokoV256ShareResultLink = true;

  var VERSION = 'v256';

  function currentLang(){
    var raw = '';
    try { raw = (window.RyokoApp && window.RyokoApp.lang) || localStorage.getItem('ryokoplan:lang') || document.documentElement.lang || 'ko'; } catch(e) { raw = 'ko'; }
    raw = String(raw).toLowerCase();
    if (raw.indexOf('en') === 0) return 'en';
    if (raw.indexOf('ja') === 0 || raw === 'jp') return 'ja';
    if (raw.indexOf('zh') === 0 || raw.indexOf('hant') > -1) return 'zhHant';
    return 'ko';
  }
  function b64UrlEncode(obj){
    var json = JSON.stringify(obj || {});
    var b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  function b64UrlDecode(str){
    if (!str) return null;
    try {
      var b64 = String(str).replace(/-/g,'+').replace(/_/g,'/');
      while (b64.length % 4) b64 += '=';
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch(e) { return null; }
  }
  function cleanText(x){ return String(x == null ? '' : x).replace(/\s+/g,' ').trim(); }
  function slimPlace(p){ return { name: cleanText(p && p.name).slice(0,80), reason: cleanText(p && p.reason).slice(0,180) }; }
  function slimDay(d){
    var places = Array.isArray(d && d.places) ? d.places.slice(0,4).map(slimPlace).filter(function(p){return p.name || p.reason;}) : [];
    return {
      day: d && d.day,
      title: cleanText(d && d.title).slice(0,120),
      intro: cleanText(d && d.intro).slice(0,220),
      places: places,
      localTip: cleanText(d && d.localTip).slice(0,220)
    };
  }
  function slimPlanData(plan){
    plan = plan || {};
    return {
      destination: cleanText(plan.destination).slice(0,40),
      duration: cleanText(plan.duration).slice(0,40),
      companion: cleanText(plan.companion).slice(0,40),
      style: cleanText(plan.style).slice(0,80),
      localMode: !!plan.localMode,
      title: cleanText(plan.title).slice(0,140),
      summary: cleanText(plan.summary).slice(0,360),
      vibe: cleanText(plan.vibe).slice(0,90),
      pace: cleanText(plan.pace).slice(0,90),
      bestFor: cleanText(plan.bestFor).slice(0,140),
      tripMood: cleanText(plan.tripMood).slice(0,90),
      dayDensity: cleanText(plan.dayDensity).slice(0,90),
      budgetMode: cleanText(plan.budgetMode).slice(0,90),
      budgetSummary: cleanText(plan.budgetSummary).slice(0,220),
      budgetBreakdown: plan.budgetBreakdown || {},
      checklist: Array.isArray(plan.checklist) ? plan.checklist.slice(0,4).map(function(x){return cleanText(x).slice(0,120);}) : [],
      localTips: Array.isArray(plan.localTips) ? plan.localTips.slice(0,3).map(function(x){return cleanText(x).slice(0,160);}) : [],
      days: Array.isArray(plan.days) ? plan.days.slice(0,4).map(slimDay) : []
    };
  }
  function readSelect(id){ var el = document.getElementById(id); return el && el.value ? el.value : ''; }
  function buildPayload(){
    var source = window.currentTripPayload || {};
    var plan = source.planData || window.__RYOKO_LAST_RESULT__ || {};
    var city = cleanText(source.destination || plan.destination || readSelect('destination') || 'Tokyo');
    var planData = slimPlanData(Object.assign({}, plan, { destination: plan.destination || city }));
    if (!planData.destination) planData.destination = city;
    return {
      v: VERSION,
      destination: city,
      duration: cleanText(source.duration || plan.duration || readSelect('duration')).slice(0,40),
      companion: cleanText(source.companion || plan.companion || readSelect('companion')).slice(0,40),
      style: cleanText(source.style || plan.style || readSelect('style')).slice(0,80),
      localMode: !!(source.localMode || plan.localMode),
      title: planData.title || (city + ' city note'),
      planData: planData
    };
  }
  function shareText(city){
    var lang = currentLang();
    city = city || 'Tokyo';
    if (lang === 'ko') return city + ' city note — 읽을 만한 도시 노트로 먼저 열어봤어요.';
    if (lang === 'ja') return city + ' city note — 街を先に読み、旅を軽く。';
    if (lang === 'zhHant') return city + ' city note — 先讀城市，再輕鬆出發。';
    return city + ' city note — Read the city first.';
  }
  function encodeTripParam(payload){
    try {
      if (window.RyokoStorage && typeof window.RyokoStorage.encodeShare === 'function') {
        return window.RyokoStorage.encodeShare(payload);
      }
    } catch(e) {}
    return b64UrlEncode(payload);
  }
  function buildShareUrl(payload){
    var base = location.origin + location.pathname;
    var code = encodeURIComponent(encodeTripParam(payload));
    // Use the original ?trip= parameter because the main planner already knows how to restore it.
    // Keep share=v256 only as a cache/version marker; do not rely on it for routing.
    return base + '?trip=' + code + '&share=' + VERSION + '#resultTop';
  }
  function isShareButton(el){
    if (!el || !el.closest) return false;
    var btn = el.closest('button,a,[role="button"]');
    if (!btn) return false;
    if (btn.matches('[data-v232-share],#shareTripBtn,#resultTopShareBtn,#resultPackShareBtn,#stickyShareBtn')) return true;
    var text = (btn.textContent || btn.getAttribute('aria-label') || '').toLowerCase();
    return text.indexOf('share') > -1 || text.indexOf('공유') > -1 || text.indexOf('共有') > -1 || text.indexOf('分享') > -1;
  }
  async function shareNow(){
    var payload = buildPayload();
    var city = payload.destination || (payload.planData && payload.planData.destination) || 'Tokyo';
    var url = buildShareUrl(payload);
    var data = { title: city + ' city note', text: shareText(city), url: url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
    } catch(e) { return; }
    try {
      await navigator.clipboard.writeText(data.text + ' ' + url);
      if (window.RyokoApp && window.RyokoApp.showToast) window.RyokoApp.showToast('Link copied.');
    } catch(e) {
      window.prompt('Copy this link', data.text + ' ' + url);
    }
  }

  window.addEventListener('click', function(e){
    if (!isShareButton(e.target)) return;
    var hasResult = !!(window.currentTripPayload || window.__RYOKO_LAST_RESULT__);
    if (!hasResult) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    shareNow();
  }, true);

  function openSharedPayload(){
    var params = new URLSearchParams(location.search || '');
    var code = params.get('trip') || params.get('r');
    if (!code) return false;
    var payload = null;
    if (window.RyokoStorage && window.RyokoStorage.decodeShare) {
      try { payload = window.RyokoStorage.decodeShare(code); } catch(e) {}
    }
    if (!payload) payload = b64UrlDecode(code);
    if (!payload) return false;
    var plan = payload.planData || payload;
    if (!plan || !plan.destination) return false;
    try {
      window.sharedTripSource = Object.assign({}, payload, { importedFromLink:true });
      window.currentTripPayload = Object.assign({}, payload, { sharedSource:'link', planData:plan });
      var dest = document.getElementById('destination');
      if (dest) dest.value = plan.destination || payload.destination || dest.value;
      if (window.RyokoPlanner && typeof window.RyokoPlanner.renderPlan === 'function') {
        window.RyokoPlanner.renderPlan(plan);
        if (window.RyokoStorage && window.RyokoStorage.addSharedTrip) window.RyokoStorage.addSharedTrip(window.currentTripPayload);
        setTimeout(function(){
          var target = document.getElementById('resultTop') || document.getElementById('plannerResult');
          if (target && target.scrollIntoView) target.scrollIntoView({ behavior:'smooth', block:'start' });
        }, 80);
        return true;
      }
    } catch(e) { console.warn('Ryokoplan shared trip open failed', e); }
    return false;
  }
  function bootShared(){
    var tries = 0;
    var timer = setInterval(function(){
      tries += 1;
      if (openSharedPayload() || tries > 20) clearInterval(timer);
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootShared);
  else bootShared();
})();
