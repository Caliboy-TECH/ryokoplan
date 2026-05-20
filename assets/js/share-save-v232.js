(function(){
  if(window.__ryokoV249ShareSave) return;
  window.__ryokoV249ShareSave = true;

  var LEGACY_KEY = 'ryokoplan:savedTrips';
  var APP_KEY = 'ryoko_saved_trips_v2';
  var RECENT_KEY = 'ryoko_recent_trips_v2';

  function id(x){ return document.getElementById(x); }
  function q(s, root){ return (root || document).querySelector(s); }
  function qa(s, root){ return Array.prototype.slice.call((root || document).querySelectorAll(s)); }
  function val(x,f){ var e=id(x); return e && e.value ? e.value : f; }
  function read(key){ try { var v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; } catch(e){ return []; } }
  function write(key, value){ try { localStorage.setItem(key, JSON.stringify(value.slice(0,40))); } catch(e){} }
  function escapeHtml(str){ return String(str || '').replace(/[&<>"]/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]); }); }

  function normalizeLang(raw){
    raw = String(raw || '').toLowerCase();
    if(raw.indexOf('ja') === 0 || raw === 'jp') return 'ja';
    if(raw.indexOf('zh') === 0 || raw.indexOf('hant') !== -1 || raw.indexOf('繁') !== -1) return 'zhHant';
    if(raw.indexOf('en') === 0) return 'en';
    return 'ko';
  }
  function currentLang(){
    try{
      if(window.RyokoApp && window.RyokoApp.lang) return normalizeLang(window.RyokoApp.lang);
      return normalizeLang(localStorage.getItem('ryoko_lang_v2') || localStorage.getItem('ryoko-lang') || localStorage.getItem('ryokoplan_lang') || document.documentElement.getAttribute('data-lang') || document.documentElement.lang || 'ko');
    }catch(e){ return normalizeLang(document.documentElement.lang || 'ko'); }
  }
  function copy(key){
    var lang = currentLang();
    var C = {
      ko:{ share:'공유', save:'보관함에 저장', pdf:'PDF', need:'먼저 여행 흐름을 만들어주세요.', opened:'공유 화면을 열었어요.', copied:'공유 링크를 복사했어요.', canceled:'공유를 취소했어요.', saved:'보관함에 저장했어요.', emptyTitle:'아직 저장된 여행이 없어요', emptyDesc:'플래너에서 도시 리듬을 만든 뒤, 보관함에 저장해보세요.', back:'계획으로 돌아가기', savedTitle:'저장한 여행', savedDesc:'이 브라우저에 저장된 여행 노트입니다. 같은 기기에서는 새로고침해도 유지됩니다.', open:'열기', del:'삭제', local:'현지인 모드', first:'첫 방문 모드', cityNote:'city note', shareText:function(city){ return city + ' city note — 도시를 먼저 읽고, 여행은 가볍게 이어가세요.'; }},
      en:{ share:'Share', save:'Save to My Trips', pdf:'PDF', need:'Create a trip first.', opened:'Share sheet opened.', copied:'Share link copied.', canceled:'Share canceled.', saved:'Saved to My Trips.', emptyTitle:'No saved trips yet', emptyDesc:'Build a city rhythm in Planner, then save it here.', back:'Back to Planner', savedTitle:'Saved trips', savedDesc:'Trips saved in this browser. They stay after refresh on the same device.', open:'Open', del:'Delete', local:'Local mode', first:'First-time mode', cityNote:'city note', shareText:function(city){ return city + ' city note — Read the city first, then shape the trip.'; }},
      ja:{ share:'共有', save:'保存する', pdf:'PDF', need:'先に旅の流れを作成してください。', opened:'共有画面を開きました。', copied:'共有リンクをコピーしました。', canceled:'共有をキャンセルしました。', saved:'保存しました。', emptyTitle:'保存した旅はまだありません', emptyDesc:'Plannerで街の流れを作ったあと、ここに保存できます。', back:'Plannerへ戻る', savedTitle:'保存した旅', savedDesc:'このブラウザに保存された旅ノートです。同じ端末なら再読み込み後も残ります。', open:'開く', del:'削除', local:'ローカルモード', first:'初回向け', cityNote:'city note', shareText:function(city){ return city + ' city note — 街を先に読み、旅を軽く整えます。'; }},
      zhHant:{ share:'分享', save:'存到 My Trips', pdf:'PDF', need:'請先建立一條旅行路線。', opened:'已打開分享面板。', copied:'已複製分享連結。', canceled:'已取消分享。', saved:'已存到 My Trips。', emptyTitle:'還沒有保存的旅行', emptyDesc:'先在 Planner 建立城市節奏，再存到這裡。', back:'回到 Planner', savedTitle:'已保存的旅行', savedDesc:'保存在這個瀏覽器的旅行筆記。同一裝置重新整理後仍會保留。', open:'打開', del:'刪除', local:'在地模式', first:'初訪模式', cityNote:'city note', shareText:function(city){ return city + ' city note — 先讀城市，再自然接成旅程。'; }}
    };
    return (C[lang] || C.ko)[key];
  }

  function normalizeTrip(item, source){
    var city = item.destination || item.city || item.place || 'Tokyo';
    var title = item.title || (city + ' city note');
    return {
      id: item.id || ('trip_' + Date.now() + '_' + Math.random().toString(36).slice(2,7)),
      source: source,
      city: city,
      title: title,
      duration: item.duration || item.tripLength || '',
      companion: item.companion || item.with || '',
      style: item.style || item.vibe || '',
      localMode: !!(item.localMode || item.mode === 'local'),
      text: item.text || item.summary || item.notes || '',
      html: item.html || '',
      createdAt: item.createdAt || item.savedAt || item.viewedAt || new Date().toISOString(),
      raw: item
    };
  }

  function getSaved(){
    var all = [];
    read(APP_KEY).forEach(function(x){ all.push(normalizeTrip(x, APP_KEY)); });
    read(LEGACY_KEY).forEach(function(x){ all.push(normalizeTrip(x, LEGACY_KEY)); });
    var seen = {};
    return all.filter(function(x){
      var k = (x.id || '') + '|' + (x.title || '') + '|' + (x.createdAt || '');
      if(seen[k]) return false;
      seen[k] = true;
      return true;
    }).sort(function(a,b){ return new Date(b.createdAt || 0) - new Date(a.createdAt || 0); });
  }
  function setLegacy(items){ write(LEGACY_KEY, items); }
  function saveToBoth(trip){
    var normalized = normalizeTrip(trip, LEGACY_KEY);
    var appItem = Object.assign({}, normalized.raw || {}, { id: normalized.id, destination: normalized.city, title: normalized.title, savedAt: normalized.createdAt, summary: normalized.text });
    var app = read(APP_KEY).filter(function(x){ return x.id !== appItem.id; });
    app.unshift(appItem);
    write(APP_KEY, app);
    var legacy = read(LEGACY_KEY).filter(function(x){ return x.id !== normalized.id; });
    legacy.unshift(normalized);
    setLegacy(legacy);
    return normalized;
  }

  function plainTextFromResult(result){
    var title = q('.v225-result-cover h2, .result-cover h2, h2', result);
    var lines = [];
    if(title) lines.push(title.textContent.trim());
    qa('.v229-timeline-card, .timeline-card, article', result).slice(0,8).forEach(function(card){
      var time = q('.v229-time, time', card);
      var strong = q('strong, h3', card);
      var p = q('p', card);
      var line = [(time && time.textContent.trim()) || '', (strong && strong.textContent.trim()) || '', (p && p.textContent.trim()) || ''].filter(Boolean).join(' — ');
      if(line) lines.push(line);
    });
    return lines.join('\n');
  }

  function buildTripData(result){
    var city = val('destination', 'Tokyo');
    var titleNode = q('.v225-result-cover h2, .result-cover h2', result);
    var title = titleNode ? titleNode.textContent.trim() : city + ' city note';
    return {
      id: 'trip_' + Date.now(), city: city, destination: city, title: title,
      duration: val('duration', ''), companion: val('companion', ''), style: val('style', ''),
      localMode: !!(id('localMode') && id('localMode').checked),
      text: plainTextFromResult(result), html: result.innerHTML,
      createdAt: new Date().toISOString(), savedAt: new Date().toISOString()
    };
  }

  function toast(msg){
    var t = id('v232Toast');
    if(!t){ t = document.createElement('div'); t.id = 'v232Toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(window.__v232ToastTimer);
    window.__v232ToastTimer = setTimeout(function(){ t.classList.remove('is-visible'); }, 1900);
  }

  function addActions(){
    var result = id('v225Result');
    if(!result || q('.v232-result-actions', result)) return;
    var actions = document.createElement('div');
    actions.className = 'v232-result-actions';
    actions.innerHTML = '<button type="button" data-v232-share></button><button type="button" data-v232-save></button><button type="button" data-v232-print></button>';
    var cover = q('.v225-result-cover', result);
    if(cover) cover.appendChild(actions); else result.prepend(actions);
    updateActionLabels();
  }
  function updateActionLabels(){
    qa('[data-v232-share]').forEach(function(b){ b.textContent = copy('share'); });
    qa('[data-v232-save]').forEach(function(b){ b.textContent = copy('save'); });
    qa('[data-v232-print]').forEach(function(b){ b.textContent = copy('pdf'); });
  }

  async function shareResult(){
    var result = id('v225Result');
    if(!result) return toast(copy('need'));
    var titleNode = q('.v225-result-cover h2', result);
    var rawTitle = (titleNode && titleNode.textContent ? titleNode.textContent.trim() : '');
    var city = val('destination', '').trim() || rawTitle.replace(/\s*여행.*$/, '') || 'Tokyo';
    var title = 'Ryokoplan — ' + city + ' ' + copy('cityNote');
    var text = copy('shareText')(city);
    var url = location.href.split('#')[0];
    try{ var shareUrl = new URL(url); shareUrl.searchParams.set('share','v249'); url = shareUrl.toString(); }catch(_e){}
    try{
      if(navigator.share){ await navigator.share({title:title, text:text, url:url}); toast(copy('opened')); }
      else if(navigator.clipboard){ await navigator.clipboard.writeText(title + '\n' + text + '\n' + url); toast(copy('copied')); }
      else{ window.prompt('Copy this link', title + '\n' + text + '\n' + url); }
    }catch(e){ toast(copy('canceled')); }
  }

  function saveResult(){
    var result = id('v225Result');
    if(!result) return toast(copy('need'));
    saveToBoth(buildTripData(result));
    toast(copy('saved'));
    renderSavedTrips();
  }
  function printResult(){
    var result = id('v225Result');
    if(!result) return toast(copy('need'));
    document.body.classList.add('v232-print-mode');
    setTimeout(function(){ window.print(); }, 120);
    setTimeout(function(){ document.body.classList.remove('v232-print-mode'); }, 1200);
  }

  document.addEventListener('click', function(e){
    var target = e.target && e.target.closest ? e.target.closest('[data-v232-share],[data-v232-save],[data-v232-print]') : null;
    if(!target) return;
    e.preventDefault();
    if(target.hasAttribute('data-v232-share')) shareResult();
    if(target.hasAttribute('data-v232-save')) saveResult();
    if(target.hasAttribute('data-v232-print')) printResult();
  }, true);

  function renderSavedTrips(){
    if(!document.body || document.body.getAttribute('data-page') !== 'trips') return;
    var main = q('main') || document.body;
    var old = id('v232SavedTrips'); if(old) old.remove();
    var placeholder = q('.v249-mytrips-placeholder'); if(placeholder) placeholder.remove();
    var items = getSaved();
    var wrap = document.createElement('section');
    wrap.id = 'v232SavedTrips';
    wrap.className = 'section v232-saved-trips v249-mytrips-section';
    if(!items.length){
      wrap.innerHTML = '<span class="eyebrow">My Trips</span><h1 class="section-title">'+escapeHtml(copy('emptyTitle'))+'</h1><p class="section-desc">'+escapeHtml(copy('emptyDesc'))+'</p><a class="primary-btn" href="../index.html">'+escapeHtml(copy('back'))+'</a>';
      main.prepend(wrap); return;
    }
    wrap.innerHTML = '<span class="eyebrow">My Trips</span><h1 class="section-title">'+escapeHtml(copy('savedTitle'))+'</h1><p class="section-desc">'+escapeHtml(copy('savedDesc'))+'</p><div class="v232-saved-grid"></div>';
    var grid = q('.v232-saved-grid', wrap);
    items.forEach(function(trip){
      var card = document.createElement('article');
      card.className = 'v232-saved-card';
      var date = trip.createdAt ? new Date(trip.createdAt).toLocaleDateString() : '';
      var meta = [trip.city, trip.duration, trip.companion, trip.style, trip.localMode ? copy('local') : copy('first')].filter(Boolean).join(' · ');
      card.innerHTML = '<span>'+escapeHtml(date)+'</span><strong>'+escapeHtml(trip.title || trip.city || 'Saved trip')+'</strong><p>'+escapeHtml(meta)+'</p><div><button type="button" data-v232-open="'+escapeHtml(trip.id)+'">'+escapeHtml(copy('open'))+'</button><button type="button" data-v232-delete="'+escapeHtml(trip.id)+'">'+escapeHtml(copy('del'))+'</button></div>';
      grid.appendChild(card);
    });
    main.prepend(wrap);
  }
  function openSaved(idValue){
    var trip = getSaved().find(function(x){ return x.id === idValue; });
    if(!trip) return;
    var main = q('main') || document.body;
    var old = id('v232SavedDetail'); if(old) old.remove();
    var detail = document.createElement('section');
    detail.id = 'v232SavedDetail';
    detail.className = 'v225-result v229-result-upgraded v232-saved-detail';
    if(trip.html) detail.innerHTML = trip.html;
    else detail.innerHTML = '<div class="v229-result-cover"><span>Saved city note</span><h2>'+escapeHtml(trip.title || trip.city)+'</h2><p>'+escapeHtml(trip.text || trip.raw?.summary || '')+'</p></div>';
    main.prepend(detail);
    detail.scrollIntoView({behavior:'smooth', block:'start'});
  }
  function deleteSaved(idValue){
    write(APP_KEY, read(APP_KEY).filter(function(x){ return x.id !== idValue; }));
    write(LEGACY_KEY, read(LEGACY_KEY).filter(function(x){ return x.id !== idValue; }));
    renderSavedTrips(); toast(copy('del'));
  }
  document.addEventListener('click', function(e){
    var open = e.target && e.target.closest ? e.target.closest('[data-v232-open]') : null;
    var del = e.target && e.target.closest ? e.target.closest('[data-v232-delete]') : null;
    if(open){ e.preventDefault(); openSaved(open.getAttribute('data-v232-open')); }
    if(del){ e.preventDefault(); deleteSaved(del.getAttribute('data-v232-delete')); }
  }, true);

  function observeResult(){ addActions(); try{ new MutationObserver(function(){ addActions(); updateActionLabels(); }).observe(document.body, {childList:true, subtree:true}); }catch(e){} }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ observeResult(); renderSavedTrips(); updateActionLabels(); });
  else { observeResult(); renderSavedTrips(); updateActionLabels(); }
  window.addEventListener('pageshow', renderSavedTrips);
  window.addEventListener('ryoko:langchange', function(){ updateActionLabels(); renderSavedTrips(); });
})();
