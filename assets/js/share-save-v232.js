
(function(){
  if(window.__ryokoV232ShareSave) return;
  window.__ryokoV232ShareSave = true;

  var KEY = 'ryokoplan:savedTrips';

  function id(x){ return document.getElementById(x); }
  function q(s, root){ return (root || document).querySelector(s); }
  function qa(s, root){ return Array.prototype.slice.call((root || document).querySelectorAll(s)); }
  function val(x,f){ var e=id(x); return e && e.value ? e.value : f; }


  function currentLang(){
    try{
      var raw = localStorage.getItem('ryokoplan:lang') || document.documentElement.getAttribute('data-lang') || (document.body && document.body.getAttribute('data-lang')) || document.documentElement.lang || 'ko';
      raw = String(raw).toLowerCase();
      if(raw.indexOf('en') === 0) return 'en';
      if(raw.indexOf('ja') === 0 || raw === 'jp') return 'ja';
      if(raw.indexOf('zh') === 0 || raw.indexOf('hant') > -1 || raw === 'zhhant') return 'zhHant';
      return 'ko';
    }catch(e){ return 'ko'; }
  }

  function shareCopy(city){
    var lang = currentLang();
    var name = city || 'Tokyo';
    var copy = {
      ko: {
        title: name + ' city note',
        text: name + ' city note — 읽을 만한 도시 노트로 먼저 열어봤어요.'
      },
      en: {
        title: name + ' city note',
        text: name + ' city note — Read the city first, then shape the trip.'
      },
      ja: {
        title: name + ' city note',
        text: name + ' city note — 街の空気を読んでから、旅を軽く組み立てる。'
      },
      zhHant: {
        title: name + ' city note',
        text: name + ' city note — 先讀懂城市，再輕盈地安排旅程。'
      }
    };
    return copy[lang] || copy.ko;
  }


  function getSaved(){
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e){ return []; }
  }
  function setSaved(items){
    try { localStorage.setItem(KEY, JSON.stringify(items.slice(0,30))); } catch(e){}
  }

  function plainTextFromResult(result){
    var title = q('.v225-result-cover h2', result);
    var lines = [];
    if(title) lines.push(title.textContent.trim());
    qa('.v229-timeline-card', result).forEach(function(card){
      var time = q('.v229-time', card);
      var strong = q('strong', card);
      var p = q('p', card);
      lines.push([(time && time.textContent.trim()) || '', (strong && strong.textContent.trim()) || '', (p && p.textContent.trim()) || ''].filter(Boolean).join(' — '));
    });
    qa('.v229-editorial-notes article', result).forEach(function(card){
      var strong = q('strong', card);
      var p = q('p', card);
      lines.push([(strong && strong.textContent.trim()) || '', (p && p.textContent.trim()) || ''].filter(Boolean).join(': '));
    });
    lines.push('Created with Ryokoplan');
    return lines.join('\\n');
  }

  function buildTripData(result){
    var city = val('destination', 'Tokyo');
    var titleNode = q('.v225-result-cover h2', result);
    var title = titleNode ? titleNode.textContent.trim() : city + ' 여행 흐름';
    return {
      id: 'trip_' + Date.now(),
      city: city,
      title: title,
      duration: val('duration', ''),
      companion: val('companion', ''),
      style: val('style', ''),
      localMode: !!(id('localMode') && id('localMode').checked),
      text: plainTextFromResult(result),
      html: result.innerHTML,
      createdAt: new Date().toISOString()
    };
  }

  function toast(msg){
    var t = id('v232Toast');
    if(!t){
      t = document.createElement('div');
      t.id = 'v232Toast';
      document.body.appendChild(t);
    }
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
    actions.innerHTML =
      '<button type="button" data-v232-share>친구에게 공유</button>' +
      '<button type="button" data-v232-save>보관함에 저장</button>' +
      '<button type="button" data-v232-print>PDF로 저장</button>';

    var cover = q('.v225-result-cover', result);
    if(cover) cover.appendChild(actions);
    else result.prepend(actions);
  }

  async function shareResult(){
    var result = id('v225Result');
    if(!result) return toast('먼저 여행 흐름을 만들어주세요.');
    var titleNode = q('.v225-result-cover h2', result);
    var rawTitle = (titleNode && titleNode.textContent ? titleNode.textContent.trim() : '');
    var city = val('destination', '').trim() || rawTitle.replace(/\s*여행.*$/, '') || '이 도시';
    var copy = shareCopy(city);
    var title = copy.title;
    var text = copy.text;
    var url = location.href.split('#')[0];
    try{
      var payload = window.currentTripPayload || null;
      var plan = (payload && payload.planData) || window.__RYOKO_LAST_RESULT__ || {};
      var cityForUrl = (payload && payload.destination) || plan.destination || city || val('destination', 'Tokyo');
      var shareUrl = new URL(location.origin + location.pathname);
      // v258: short deep link only. Avoid long encoded payloads because messenger apps may strip them.
      shareUrl.searchParams.set('open', 'result');
      shareUrl.searchParams.set('destination', cityForUrl || 'Tokyo');
      shareUrl.searchParams.set('duration', (payload && payload.duration) || plan.duration || val('duration', '2n3d') || '2n3d');
      shareUrl.searchParams.set('companion', (payload && payload.companion) || plan.companion || val('companion', 'solo') || 'solo');
      shareUrl.searchParams.set('share', 'v258');
      shareUrl.hash = 'resultTop';
      url = shareUrl.toString();
    }catch(_e){}
    try{
      if(navigator.share){
        await navigator.share({title:title, text:text, url:url});
        toast('공유 화면을 열었어요.');
      }else if(navigator.clipboard){
        await navigator.clipboard.writeText(text + '\n' + url);
        toast('공유용 링크를 복사했어요.');
      }else{
        window.prompt('친구에게 보낼 내용을 복사하세요', text + '\n' + url);
      }
    }catch(e){
      toast('공유를 취소했어요.');
    }
  }

  function saveResult(){
    var result = id('v225Result');
    if(!result) return toast('먼저 여행 흐름을 만들어주세요.');
    var trip = buildTripData(result);
    var items = getSaved();
    items.unshift(trip);
    setSaved(items);
    toast('보관함에 저장했어요.');
  }

  function printResult(){
    var result = id('v225Result');
    if(!result) return toast('먼저 여행 흐름을 만들어주세요.');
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
    var old = id('v232SavedTrips');
    if(old) old.remove();

    var items = getSaved();
    var wrap = document.createElement('section');
    wrap.id = 'v232SavedTrips';
    wrap.className = 'section v232-saved-trips';

    if(!items.length){
      wrap.innerHTML = '<span class="eyebrow">Saved trips</span><h2 class="section-title">아직 저장된 여행이 없어요</h2><p class="section-desc">플래너에서 여행 흐름을 만든 뒤, “보관함에 저장”을 눌러보세요.</p><a class="primary-btn" href="../index.html">계획으로 돌아가기</a>';
      main.prepend(wrap);
      return;
    }

    wrap.innerHTML = '<span class="eyebrow">Saved trips</span><h2 class="section-title">저장한 여행</h2><p class="section-desc">이 기기 브라우저에 저장된 여행 흐름입니다.</p><div class="v232-saved-grid"></div>';
    var grid = q('.v232-saved-grid', wrap);
    items.forEach(function(trip){
      var card = document.createElement('article');
      card.className = 'v232-saved-card';
      var date = trip.createdAt ? new Date(trip.createdAt).toLocaleDateString() : '';
      card.innerHTML =
        '<span>' + date + '</span>' +
        '<strong>' + (trip.title || trip.city || 'Saved trip') + '</strong>' +
        '<p>' + [trip.duration, trip.companion, trip.style, trip.localMode ? '현지인 모드' : '첫 방문 모드'].filter(Boolean).join(' · ') + '</p>' +
        '<div><button type="button" data-v232-open="' + trip.id + '">열기</button><button type="button" data-v232-delete="' + trip.id + '">삭제</button></div>';
      grid.appendChild(card);
    });
    main.prepend(wrap);
  }

  function openSaved(idValue){
    var trip = getSaved().find(function(x){ return x.id === idValue; });
    if(!trip) return;
    var main = q('main') || document.body;
    var old = id('v232SavedDetail');
    if(old) old.remove();
    var detail = document.createElement('section');
    detail.id = 'v232SavedDetail';
    detail.className = 'v225-result v229-result-upgraded v232-saved-detail';
    detail.innerHTML = trip.html || '<pre>' + (trip.text || '') + '</pre>';
    main.prepend(detail);
    detail.scrollIntoView({behavior:'smooth', block:'start'});
  }

  function deleteSaved(idValue){
    setSaved(getSaved().filter(function(x){ return x.id !== idValue; }));
    renderSavedTrips();
    toast('삭제했어요.');
  }

  document.addEventListener('click', function(e){
    var open = e.target && e.target.closest ? e.target.closest('[data-v232-open]') : null;
    var del = e.target && e.target.closest ? e.target.closest('[data-v232-delete]') : null;
    if(open){ e.preventDefault(); openSaved(open.getAttribute('data-v232-open')); }
    if(del){ e.preventDefault(); deleteSaved(del.getAttribute('data-v232-delete')); }
  }, true);

  function observeResult(){
    addActions();
    try{
      new MutationObserver(function(){ addActions(); }).observe(document.body, {childList:true, subtree:true});
    }catch(e){}
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ observeResult(); renderSavedTrips(); });
  }else{
    observeResult(); renderSavedTrips();
  }
  window.addEventListener('pageshow', renderSavedTrips);
})();
