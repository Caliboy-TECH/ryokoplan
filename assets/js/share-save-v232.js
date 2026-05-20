
(function(){
  if(window.__ryokoV232ShareSave) return;
  window.__ryokoV232ShareSave = true;

  var KEY = 'ryokoplan:savedTrips';

  function id(x){ return document.getElementById(x); }
  function q(s, root){ return (root || document).querySelector(s); }
  function qa(s, root){ return Array.prototype.slice.call((root || document).querySelectorAll(s)); }
  function val(x,f){ var e=id(x); return e && e.value ? e.value : f; }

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
    var text = plainTextFromResult(result);
    var title = (q('.v225-result-cover h2', result) || {}).textContent || 'Ryokoplan trip';
    var url = location.href.split('#')[0];
    try{
      if(navigator.share){
        await navigator.share({title:title, text:text, url:url});
        toast('공유 화면을 열었어요.');
      }else if(navigator.clipboard){
        await navigator.clipboard.writeText(text + '\\n' + url);
        toast('공유용 텍스트를 복사했어요.');
      }else{
        window.prompt('친구에게 보낼 내용을 복사하세요', text + '\\n' + url);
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
    var result = id('v225Result') || id('plannerResult') || q('.v225-result') || q('.v229-result-upgraded');
    if(!result) return toast('먼저 여행 흐름을 만들어주세요.');

    var printable = result.cloneNode(true);
    qa('.v232-result-actions,.hero-actions,.top-actions,.v225-bottom-dock,nav,button,[data-v232-share],[data-v232-save],[data-v232-print]', printable).forEach(function(n){
      try{ n.remove(); }catch(e){}
    });

    var city = val('destination', 'Tokyo');
    var titleNode = q('.v225-result-cover h2', printable) || q('h2', printable) || q('h1', printable);
    var title = titleNode ? titleNode.textContent.trim() : city + ' city note';

    var w = window.open('', '_blank');
    if(!w){
      toast('팝업이 차단됐어요. ryokoplan.com 팝업을 허용해 주세요.');
      return;
    }

    var cssHref = new URL('assets/css/styles.css?v=277', location.origin + location.pathname).href;

    var html =
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + title.replace(/[<>&"]/g,'') + ' — Ryokoplan PDF</title>' +
      '<link rel="stylesheet" href="' + cssHref + '">' +
      '<style>' +
      '@page{margin:12mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      'body{margin:0;background:#f5efe8;color:#172331;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;line-height:1.55}' +
      '.sheet{max-width:840px;margin:0 auto;padding:24px 20px 42px}' +
      '.print-actions{position:sticky;top:0;z-index:50;display:flex;justify-content:flex-end;padding:10px 0 14px;background:rgba(245,239,232,.94);backdrop-filter:blur(10px)}' +
      '.print-actions button{border:0;border-radius:999px;background:#ef7447;color:#fff;font-weight:900;padding:12px 18px;box-shadow:0 10px 24px rgba(239,116,71,.22)}' +
      '.pdf-head{margin-bottom:18px;padding:28px;border-radius:30px;background:linear-gradient(135deg,#122235,#203f5d);color:#fff;box-shadow:0 20px 50px rgba(21,39,58,.16)}' +
      '.pdf-head span{display:block;color:#ffb28f;font-size:12px;font-weight:900;letter-spacing:.16em;text-transform:uppercase;margin-bottom:10px}' +
      '.pdf-head h1{margin:0;font-size:42px;line-height:1.05;letter-spacing:-.055em}' +
      '.pdf-head p{margin:12px 0 0;color:rgba(255,255,255,.78)}' +
      '.v232-result-actions,.top-bar,.v225-bottom-dock,nav,button,.hero-actions{display:none!important}' +
      '.v225-result,.v229-result-upgraded,.v225-result-host{box-shadow:none!important;background:transparent!important;padding:0!important;margin:0!important;border:0!important}' +
      '.v225-result-cover,.result-cover{break-inside:avoid}' +
      '.v275-depth-wrap,.v274-depth-wrap,.v229-editorial-notes,.v229-timeline-card,.v241-affiliate-bottom,.v241-affiliate-grid,.v232-saved-detail{break-inside:avoid}' +
      '.v275-depth-hero,.v274-depth-hero{break-inside:avoid}' +
      'a{color:inherit;text-decoration:none}' +
      '@media print{.print-actions{display:none!important}.sheet{padding:0}.v225-bottom-dock,nav,.top-bar{display:none!important}}' +
      '</style></head><body><main class="sheet">' +
      '<div class="print-actions"><button onclick="window.print()">Save / Print PDF</button></div>' +
      '<section class="pdf-head"><span>RYOKOPLAN · CITY NOTE</span><h1>' + title.replace(/[<>&"]/g,'') + '</h1><p>Read the city first. Then keep the route as a clean travel note.</p></section>' +
      printable.innerHTML +
      '<p style="margin-top:26px;text-align:center;color:#7d8792;font-size:12px">Ryokoplan · Read the city. Then build the trip.</p>' +
      '</main></body></html>';

    w.document.open();
    w.document.write(html);
    w.document.close();
    toast('정리된 PDF 화면을 열었어요.');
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


/* v274 — Planner result content depth expansion */
(function(){
  if(window.__ryokoV274PlannerResultDepth) return;
  window.__ryokoV274PlannerResultDepth = true;

  var CITY = {
    Tokyo:{
      mood:'도쿄는 하나의 도시처럼 움직이지 않습니다. 시부야의 밀도, 오모테산도의 정돈감, 다이칸야마의 느린 골목을 한 번에 다 소비하지 말고 하나의 축으로 읽는 편이 좋습니다.',
      works:'처음부터 멀리 흩어지는 대신, 강한 장면 하나와 조용한 동네 하나를 번갈아 놓으면 도시가 피곤하지 않고 오래 남습니다.',
      district:'Shibuya / Omotesando / Daikanyama',
      food:'점심은 라멘·돈카츠처럼 줄이 생기는 메뉴를 먼저 고정하고, 저녁은 에비스나 나카메구로처럼 숙소 복귀가 쉬운 권역에서 잡는 편이 좋습니다.',
      cafe:'오모테산도 로스터리, 다이칸야마 조용한 카페, 나카메구로 강변 카페가 루트를 부드럽게 끊어줍니다.',
      rain:'비가 오면 시부야·오모테산도 실내 상점, 백화점 식품관, 카페 중심으로 압축하세요.',
      night:'밤은 신주쿠를 크게 쓰기보다 에비스·나카메구로처럼 작은 저녁 축으로 끝내면 더 세련됩니다.',
      swap:'피곤하면 전망대를 빼고 카페/서점/디자인숍을 늘리세요.',
      save:'도쿄는 한 동네를 먼저 읽고, 다음 동네로 넘어갈 때 가장 선명해집니다.',
      times:[['09:30','City opening','전망 또는 대표 교차로처럼 도쿄가 바로 읽히는 장면으로 시작'],['12:00','Food anchor','줄이 생기기 쉬운 점심 메뉴를 먼저 고정'],['14:30','Neighborhood reset','오모테산도·다이칸야마 쪽으로 템포 낮추기'],['17:00','Cafe / shop pocket','카페·서점·작은 숍으로 체력 회복'],['19:00','Soft night close','에비스·나카메구로 쪽에서 저녁 마감']]
    },
    Seoul:{
      mood:'서울은 같은 도시 안에서도 동네별 속도가 크게 다릅니다. 서촌의 낮은 골목, 성수의 현재성, 을지로의 밤 밀도를 한꺼번에 밀어 넣기보다 흐름을 나눠야 합니다.',
      works:'낮에는 걷기 좋은 동네를 두고, 밤에는 하나의 강한 구역만 선택해야 서울의 대비가 과해지지 않습니다.',
      district:'Seochon / Seongsu / Euljiro',
      food:'점심은 한식 백반·칼국수처럼 동네 리듬과 맞는 메뉴가 좋고, 저녁은 을지로 노포나 성수 식당처럼 밤 분위기와 가까운 곳이 좋습니다.',
      cafe:'서촌 한옥 카페, 성수 로스터리, 광화문 조용한 카페가 이동 피로를 줄여줍니다.',
      rain:'비가 오면 궁궐 산책을 줄이고 미술관, 광화문 실내 공간, 카페 중심으로 바꾸세요.',
      night:'을지로, 한강, 성수 중 하나만 밤 축으로 고르면 이동이 덜 피곤합니다.',
      swap:'사진보다 체력이 중요하면 북촌 대신 서촌·광화문 실내축으로 바꾸세요.',
      save:'서울은 도시 전체보다 오늘 걸을 동네의 속도를 먼저 정해야 합니다.',
      times:[['10:00','Neighborhood opening','서촌·성수처럼 걷기 쉬운 동네로 시작'],['12:30','Local lunch','한식 점심으로 동네 흐름 고정'],['15:00','Culture / cafe reset','미술관·카페·골목으로 오후 템포 조절'],['18:30','Dinner district','을지로·성수·한남 중 하나로 저녁 축 선택'],['21:00','Short night view','긴 이동 대신 가까운 밤 장면 하나만 남기기']]
    },
    Kyoto:{
      mood:'교토는 많이 넣을수록 좋아지는 도시가 아닙니다. 기온, 난젠지, 가모강처럼 시간대가 중요한 장소를 덜 넣고 천천히 읽을 때 더 오래 남습니다.',
      works:'오전에는 상징적인 골목을 보고, 오후에는 찻집이나 작은 미술관으로 낮추고, 저녁에는 강변으로 마무리하는 흐름이 가장 안정적입니다.',
      district:'Gion / Nanzenji / Kamo River',
      food:'점심은 소바·우동·오반자이처럼 가볍게 잡고, 저녁은 오래 걷지 않아도 되는 강변이나 역 근처가 좋습니다.',
      cafe:'말차 찻집, 가모강 주변 카페, 히가시야마 조용한 카페를 중간 쉼표로 넣으세요.',
      rain:'비가 오면 사원 이동을 줄이고 찻집, 작은 미술관, 백화점 식품관을 섞으세요.',
      night:'가모강 주변에서 긴 이동 없이 산책과 저녁을 마무리하는 편이 좋습니다.',
      swap:'유명 사원을 하나 더 넣기보다 오후 여백을 남기는 편이 교토답습니다.',
      save:'교토는 덜 넣을수록 더 오래 남습니다.',
      times:[['08:30','Early temple / lane','사람이 많아지기 전 상징적인 골목 먼저 보기'],['11:30','Light lunch','소바·우동·오반자이로 가볍게 고정'],['14:00','Tea / museum pocket','찻집이나 작은 미술관으로 속도 낮추기'],['17:00','River edge','가모강 주변으로 저녁 전 여백 만들기'],['19:00','Quiet dinner','긴 이동 없이 조용한 저녁으로 마감']]
    },
    Osaka:{
      mood:'오사카는 먹는 순서가 곧 여행 리듬입니다. 난바와 도톤보리를 크게 쓰되, 우메다·나카자키초 같은 완충 구간을 넣어야 덜 지칩니다.',
      works:'먹거리 중심 도시는 장소를 많이 늘리기보다 식사 타이밍을 정확히 잡을 때 만족도가 올라갑니다.',
      district:'Namba / Dotonbori / Nakazakicho',
      food:'오코노미야키, 쿠시카츠, 타코야키처럼 무거운 메뉴는 점심과 저녁에 나눠 넣는 편이 좋습니다.',
      cafe:'호리에 카페, 나카자키초 카페, 난바 디저트 카페가 식사 사이를 가볍게 이어줍니다.',
      rain:'비가 오면 난바 파크스, 지하상가, 백화점 중심으로 바꾸세요.',
      night:'도톤보리보다 호젠지요코초나 텐마처럼 작게 이어지는 밤이 덜 피곤합니다.',
      swap:'교토·나라 당일치기를 억지로 넣기보다 오사카 안에서 먹는 흐름을 완성하세요.',
      save:'오사카는 많이 보는 도시보다 잘 먹는 도시입니다.',
      times:[['10:30','Slow start','난바 주변에서 가볍게 시작'],['12:30','Food anchor','오코노미야키나 라멘처럼 핵심 식사 먼저'],['15:00','Cafe / arcade reset','카페나 아케이드로 날씨 영향 줄이기'],['18:30','Dinner lane','호젠지요코초·텐마 쪽으로 저녁 축 잡기'],['20:30','Short night walk','도톤보리 밤 장면은 짧고 선명하게']]
    },
    Fukuoka:{
      mood:'후쿠오카는 작아서 좋은 도시입니다. 하카타, 텐진, 오호리, 나카스를 너무 크게 벌리지 않으면 음식과 산책이 자연스럽게 이어집니다.',
      works:'짧은 이동 반경 안에서 점심, 카페, 야타이 분위기를 순서대로 놓으면 2박 3일 만족도가 높습니다.',
      district:'Hakata / Tenjin / Ohori',
      food:'하카타 라멘, 모츠나베, 멘타이코는 식사 시간대에 맞춰 하나씩 나누는 편이 좋습니다.',
      cafe:'다이묘 카페, 텐진 카페, 오호리공원 카페가 짧은 일정에 잘 맞습니다.',
      rain:'비가 오면 텐진 지하상가와 백화점, 카페 중심으로 잡으세요.',
      night:'나카스는 분위기만 보고 숙소 복귀가 쉬운 시간에 끝내는 편이 좋습니다.',
      swap:'도시가 작다고 체크리스트를 늘리기보다 식사 리듬을 지키세요.',
      save:'후쿠오카는 작게 움직일수록 만족도가 올라갑니다.',
      times:[['10:00','Hakata start','역 주변에서 가볍게 시작'],['12:00','Ramen / lunch','첫 식사를 확실히 고정'],['14:00','Ohori reset','공원이나 카페로 템포 낮추기'],['17:30','Tenjin pocket','쇼핑·카페·짧은 산책 연결'],['20:00','Nakasu mood','야타이 분위기는 짧게 경험']]
    },
    Sapporo:{
      mood:'삿포로는 날씨와 음식이 일정을 결정하는 도시입니다. 추운 날에는 긴 야외 이동보다 따뜻한 식사와 짧은 전망을 중심에 둬야 합니다.',
      works:'오도리, 스스키노, 마루야마, 모이와산을 날씨에 따라 접고 펼칠 수 있게 구성하면 안정적입니다.',
      district:'Odori / Susukino / Maruyama',
      food:'스프카레, 징기스칸, 해산물 덮밥은 추운 날의 핵심 쉼표입니다.',
      cafe:'마루야마 카페, 오도리 카페, 삿포로역 카페가 날씨 변동에 좋습니다.',
      rain:'눈이나 비가 오면 지하도, 백화점, 카페, 수프카레 식사 중심으로 접습니다.',
      night:'모이와산 전망은 날씨가 좋을 때만 고정하고, 아니면 스스키노 저녁으로 바꾸세요.',
      swap:'겨울에는 야외 동선을 길게 붙이지 말고 실내 이동축을 먼저 보세요.',
      save:'삿포로는 음식과 날씨를 먼저 읽어야 편합니다.',
      times:[['10:00','Station / Odori','역과 오도리 주변에서 짧게 시작'],['12:30','Warm lunch','스프카레나 라멘으로 몸을 데우기'],['15:00','Maruyama reset','카페·공원·짧은 산책 선택'],['18:00','Susukino dinner','징기스칸이나 해산물 저녁'],['20:00','View or indoor close','날씨 좋으면 전망, 아니면 실내 마감']]
    },
    Okinawa:{
      mood:'오키나와는 바다보다 이동 피로를 먼저 계산해야 하는 섬입니다. 한 방향을 정하고 그 안에서 바다, 카페, 저녁을 끝내는 편이 좋습니다.',
      works:'남부·중부·북부를 하루에 모두 섞지 않고 한 해안 축만 고르면 훨씬 여유로운 섬 리듬이 생깁니다.',
      district:'Naha / Coastal road / Sunset beach',
      food:'오키나와 소바, 타코라이스, 아구 돼지는 이동 동선 안에서 고르는 게 좋습니다.',
      cafe:'오션뷰 카페, 나하 커피숍, 항구 근처 카페가 일정 사이를 잘 끊어줍니다.',
      rain:'비가 오면 긴 해안 이동을 줄이고 카페, 시장, 호텔 근처 식사로 접습니다.',
      night:'밤 운전은 줄이고 숙소 근처나 나하 중심에서 끝내는 편이 안전합니다.',
      swap:'날씨가 흐리면 전망보다 카페/시장/호텔 주변 식사로 바꾸세요.',
      save:'오키나와는 덜 움직일수록 더 섬처럼 느껴집니다.',
      times:[['10:00','Naha or coast start','숙소 위치에 맞춰 한 방향만 선택'],['12:30','Local lunch','오키나와 소바나 타코라이스'],['15:00','Ocean cafe','해안 카페에서 긴 쉼표 만들기'],['17:30','Sunset window','선셋 시간에 맞춰 이동 최소화'],['19:30','Near-stay dinner','숙소 복귀 쉬운 저녁']]
    },
    Busan:{
      mood:'부산은 바다 하나를 고정해야 덜 흩어집니다. 광안리, 영도, 해운대 중 하나가 하루의 중심이 되면 시장과 카페가 자연스럽게 붙습니다.',
      works:'해안 전망과 식사, 카페를 같은 권역에 묶으면 부산의 이동 피로가 크게 줄어듭니다.',
      district:'Gwangalli / Yeongdo / Nampo',
      food:'돼지국밥, 밀면, 해산물은 동선 안에서 가까운 곳을 고르는 편이 좋습니다.',
      cafe:'영도 오션뷰 카페, 광안리 카페, 전포 카페가 각기 다른 부산의 결을 보여줍니다.',
      rain:'비가 오면 카페, 시장, 센텀 실내 공간 중심으로 접는 게 좋습니다.',
      night:'광안리 야경은 강하지만 영도나 남포까지 밤에 무리하게 잇지 않는 편이 좋습니다.',
      swap:'해운대·광안리·영도를 하루에 다 넣지 말고 바다 축 하나만 남기세요.',
      save:'부산은 바다 하나를 고정하고 움직여야 덜 흩어집니다.',
      times:[['10:00','Coast opening','광안리나 해운대로 바다 먼저 고정'],['12:30','Local lunch','밀면·국밥·해산물 중 하나 선택'],['15:00','Cafe reset','영도나 전포 카페로 오후 쉼표'],['18:30','Dinner district','남포·광안리·영도 중 하나만 저녁 축'],['20:30','Night view','밤바다는 짧고 선명하게']]
    },
    Jeju:{
      mood:'제주는 동서남북을 한 번에 섞으면 금방 피곤해집니다. 하루에 한 방향만 고르고, 바다와 카페 시간을 길게 두는 편이 좋습니다.',
      works:'렌터카 이동 시간이 길기 때문에 장소 수보다 방향 선택이 먼저입니다.',
      district:'Aewol / Seongsan / Seogwipo',
      food:'고기국수, 흑돼지, 갈치/해산물은 숙소와 같은 방향에서 잡는 게 좋습니다.',
      cafe:'애월 오션뷰 카페, 서귀포 카페, 숲 카페가 운전 피로를 줄여줍니다.',
      rain:'비가 오면 오름과 해안도로를 줄이고 숲 카페, 시장, 실내 전시로 접습니다.',
      night:'밤에는 장거리 운전을 줄이고 숙소 근처 식사로 마무리하세요.',
      swap:'애월, 성산, 서귀포를 하루에 모두 넣는 렌터카 루트는 피하세요.',
      save:'제주는 한 방향을 포기할 때 여행이 좋아집니다.',
      times:[['09:30','Choose one side','동쪽/서쪽/남쪽 중 하루 방향 선택'],['12:00','Local lunch','고기국수·해산물·흑돼지 중 하나'],['14:30','Scenic stop','오름·해안·숲길 중 하나만 선택'],['16:30','Long cafe break','카페에서 운전 피로 회복'],['19:00','Near-stay dinner','숙소 가까운 저녁으로 마무리']]
    },
    Gyeongju:{
      mood:'경주는 낮과 밤의 속도가 다른 도시입니다. 황리단길과 첨성대를 낮에 보고, 동궁과 월지는 밤에 남겨야 기억이 선명합니다.',
      works:'유적을 많이 찍는 것보다 걷는 리듬과 밤 산책을 남기는 쪽이 더 좋습니다.',
      district:'Hwangnidan-gil / Cheomseongdae / Wolji',
      food:'경주 한정식, 쌈밥, 교리김밥/황남빵은 걷는 동선 사이에 넣기 좋습니다.',
      cafe:'황리단길 카페, 보문 카페, 한옥 카페가 유적 사이의 쉼표가 됩니다.',
      rain:'비가 오면 박물관, 한옥 카페, 짧은 식사 동선으로 접습니다.',
      night:'동궁과 월지는 밤에 강하므로 낮 일정은 과하게 채우지 않는 편이 좋습니다.',
      swap:'불국사와 시내 야경을 한 번에 다 넣기보다 하루 축을 나누세요.',
      save:'경주는 밤 산책까지 남겨야 완성됩니다.',
      times:[['10:00','Heritage opening','첨성대·대릉원 쪽으로 천천히 시작'],['12:30','Local lunch','쌈밥·한정식·간단한 로컬 식사'],['15:00','Hanok cafe reset','황리단길 카페로 쉬기'],['18:00','Dinner pocket','이동 적은 저녁'],['20:00','Wolji night','동궁과 월지 야경으로 마감']]
    }
  };

  function id(x){ return document.getElementById(x); }
  function q(s, root){ return (root || document).querySelector(s); }
  function esc(s){ return String(s || '').replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }
  function formVal(x, f){ var el = id(x); return el && el.value ? el.value : f; }
  function currentCity(){
    var payload = window.currentTripPayload || {};
    var plan = payload.planData || window.__RYOKO_LAST_RESULT__ || {};
    var city = payload.destination || plan.destination || formVal('destination','Tokyo');
    return String(city || 'Tokyo').trim();
  }
  function cityNote(city){
    var key = Object.keys(CITY).find(function(k){ return k.toLowerCase() === String(city||'').toLowerCase(); });
    return CITY[key] || CITY.Tokyo;
  }
  function injectStyle(){
    if(id('v274-planner-depth-style')) return;
    var style = document.createElement('style');
    style.id = 'v274-planner-depth-style';
    style.textContent = `
      .v274-depth-wrap{margin:18px 0;display:grid;gap:14px}
      .v274-depth-hero{padding:20px;border-radius:28px;background:linear-gradient(135deg,#122235,#213f5c);color:#fff;box-shadow:0 24px 60px rgba(21,39,58,.16)}
      .v274-depth-hero span,.v274-card span,.v274-time span{display:inline-flex;margin-bottom:8px;color:#ffb28f;font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}
      .v274-depth-hero h3{margin:0 0 10px;font-size:clamp(28px,6vw,42px);line-height:1.06;letter-spacing:-.055em}
      .v274-depth-hero p{margin:0;color:rgba(255,255,255,.82);line-height:1.68}
      .v274-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .v274-card,.v274-time{padding:17px;border-radius:22px;background:#fffaf3;border:1px solid rgba(225,214,199,.92);box-shadow:0 12px 34px rgba(21,39,58,.06)}
      .v274-card strong,.v274-time strong{display:block;margin:0 0 7px;color:#142334;font-size:18px;letter-spacing:-.035em}
      .v274-card p,.v274-time p{margin:0;color:#5f6b78;line-height:1.62}
      .v274-timeline{display:grid;gap:10px}
      .v274-time{display:grid;grid-template-columns:74px 1fr;align-items:start;gap:12px}
      .v274-time b{display:inline-flex;align-items:center;justify-content:center;min-height:38px;border-radius:999px;background:#17283b;color:#fff;font-size:13px;letter-spacing:-.01em}
      .v274-chip-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .v274-chip-row em{display:inline-flex;padding:8px 10px;border-radius:999px;background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.13);font-style:normal;font-size:12px;font-weight:800;color:#fff}
      .v274-save-line{padding:18px;border-radius:24px;background:linear-gradient(135deg,#fff7ed,#fffdf8);border:1px solid rgba(225,214,199,.95)}
      .v274-save-line strong{display:block;margin-bottom:6px;color:#142334;font-size:20px;letter-spacing:-.04em}
      .v274-save-line p{margin:0;color:#5f6b78;line-height:1.65}
      @media(max-width:760px){
        .v274-depth-wrap{gap:12px;margin:15px 0}
        .v274-depth-hero{padding:17px;border-radius:24px}
        .v274-depth-hero h3{font-size:clamp(24px,7.4vw,34px)}
        .v274-depth-hero p,.v274-card p,.v274-time p,.v274-save-line p{font-size:14px}
        .v274-grid{grid-template-columns:1fr;gap:10px}
        .v274-card,.v274-time,.v274-save-line{padding:15px;border-radius:20px}
        .v274-time{grid-template-columns:64px 1fr;gap:10px}
        .v274-time b{min-height:34px;font-size:12px}
      }
    `;
    document.head.appendChild(style);
  }
  function buildDepth(city, note){
    return `
      <section class="v274-depth-wrap" data-v274-depth>
        <article class="v274-depth-hero">
          <span>Planner depth note</span>
          <h3>${esc(city)} 흐름을 더 깊게 읽기</h3>
          <p>${esc(note.mood)}</p>
          <div class="v274-chip-row"><em>${esc(note.district)}</em><em>Rain option</em><em>Night rhythm</em><em>One thing to swap</em></div>
        </article>
        <div class="v274-grid">
          <article class="v274-card"><span>Why this flow works</span><strong>이 동선이 좋은 이유</strong><p>${esc(note.works)}</p></article>
          <article class="v274-card"><span>Food rhythm</span><strong>식사는 먼저 고정</strong><p>${esc(note.food)}</p></article>
          <article class="v274-card"><span>Cafe / walk</span><strong>중간 쉼표</strong><p>${esc(note.cafe)}</p></article>
          <article class="v274-card"><span>Rainy-day option</span><strong>비가 오면 이렇게 접기</strong><p>${esc(note.rain)}</p></article>
          <article class="v274-card"><span>Night rhythm</span><strong>밤은 하나만 선명하게</strong><p>${esc(note.night)}</p></article>
          <article class="v274-card"><span>One thing to swap</span><strong>바꿔도 되는 것</strong><p>${esc(note.swap)}</p></article>
        </div>
        <section class="v274-timeline">
          ${note.times.map(function(t){ return `<article class="v274-time"><b>${esc(t[0])}</b><div><span>${esc(t[1])}</span><strong>${esc(t[1])}</strong><p>${esc(t[2])}</p></div></article>`; }).join('')}
        </section>
        <article class="v274-save-line"><strong>One thing to save</strong><p>${esc(note.save)}</p></article>
      </section>
    `;
  }
  function enhanceResult(){
    injectStyle();
    var result = id('v225Result') || id('plannerResult');
    if(!result) return;
    var actual = id('v225Result') || q('.v225-result', result) || result;
    if(!actual || q('[data-v274-depth]', actual)) return;
    var city = currentCity();
    var note = cityNote(city);
    var html = buildDepth(city, note);
    var target = q('.v225-result-cover', actual) || q('.result-cover', actual) || actual.firstElementChild;
    if(target && target.insertAdjacentHTML) target.insertAdjacentHTML('afterend', html);
    else actual.insertAdjacentHTML('afterbegin', html);
  }
  function init(){
    injectStyle();
    enhanceResult();
    try{
      new MutationObserver(function(){ enhanceResult(); }).observe(document.body,{childList:true,subtree:true});
    }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(enhanceResult,500);
  setTimeout(enhanceResult,1500);
})();


/* v275 — hard attach Planner depth note to any planner result */
(function(){
  if(window.__ryokoV275PlannerDepthHardAttach) return;
  window.__ryokoV275PlannerDepthHardAttach = true;

  var CITY = {
    Tokyo:{mood:'도쿄는 하나의 도시처럼 움직이지 않습니다. 시부야의 밀도, 오모테산도의 정돈감, 다이칸야마의 느린 골목을 하나의 축으로 읽는 편이 좋습니다.',works:'강한 장면 하나와 조용한 동네 하나를 번갈아 놓으면 도시가 피곤하지 않고 오래 남습니다.',food:'점심은 라멘·돈카츠처럼 줄이 생기는 메뉴를 먼저 고정하고, 저녁은 에비스나 나카메구로처럼 복귀가 쉬운 권역에서 잡으세요.',cafe:'오모테산도 로스터리, 다이칸야마 조용한 카페, 나카메구로 강변 카페가 루트를 부드럽게 끊어줍니다.',rain:'비가 오면 시부야·오모테산도 실내 상점, 백화점 식품관, 카페 중심으로 압축하세요.',night:'밤은 신주쿠를 크게 쓰기보다 에비스·나카메구로처럼 작은 저녁 축으로 끝내면 더 세련됩니다.',swap:'피곤하면 전망대를 빼고 카페/서점/디자인숍을 늘리세요.',save:'도쿄는 한 동네를 먼저 읽고, 다음 동네로 넘어갈 때 가장 선명해집니다.',times:[['09:30','City opening','도쿄가 바로 읽히는 장면으로 시작'],['12:00','Food anchor','줄이 생기기 쉬운 점심 메뉴를 먼저 고정'],['14:30','Neighborhood reset','오모테산도·다이칸야마로 템포 낮추기'],['17:00','Cafe pocket','카페·서점·작은 숍으로 체력 회복'],['19:00','Soft night close','에비스·나카메구로 쪽에서 저녁 마감']]},
    Seoul:{mood:'서울은 동네별 속도가 크게 다릅니다. 서촌의 낮은 골목, 성수의 현재성, 을지로의 밤 밀도를 나눠 읽어야 합니다.',works:'낮에는 걷기 좋은 동네를 두고, 밤에는 하나의 강한 구역만 선택해야 서울의 대비가 과해지지 않습니다.',food:'점심은 한식 백반·칼국수처럼 동네 리듬과 맞는 메뉴가 좋고, 저녁은 을지로 노포나 성수 식당처럼 밤 분위기와 가까운 곳이 좋습니다.',cafe:'서촌 한옥 카페, 성수 로스터리, 광화문 조용한 카페가 이동 피로를 줄여줍니다.',rain:'비가 오면 궁궐 산책을 줄이고 미술관, 광화문 실내 공간, 카페 중심으로 바꾸세요.',night:'을지로, 한강, 성수 중 하나만 밤 축으로 고르면 이동이 덜 피곤합니다.',swap:'사진보다 체력이 중요하면 북촌 대신 서촌·광화문 실내축으로 바꾸세요.',save:'서울은 도시 전체보다 오늘 걸을 동네의 속도를 먼저 정해야 합니다.',times:[['10:00','Neighborhood opening','서촌·성수처럼 걷기 쉬운 동네로 시작'],['12:30','Local lunch','한식 점심으로 동네 흐름 고정'],['15:00','Culture reset','미술관·카페·골목으로 오후 템포 조절'],['18:30','Dinner district','을지로·성수·한남 중 하나 선택'],['21:00','Short night view','가까운 밤 장면 하나만 남기기']]},
    Kyoto:{mood:'교토는 많이 넣을수록 좋아지는 도시가 아닙니다. 기온, 난젠지, 가모강처럼 시간대가 중요한 장소를 덜 넣고 천천히 읽을 때 더 오래 남습니다.',works:'오전에는 상징적인 골목을 보고, 오후에는 찻집이나 작은 미술관으로 낮추고, 저녁에는 강변으로 마무리하는 흐름이 안정적입니다.',food:'점심은 소바·우동·오반자이처럼 가볍게 잡고, 저녁은 오래 걷지 않아도 되는 강변이나 역 근처가 좋습니다.',cafe:'말차 찻집, 가모강 주변 카페, 히가시야마 조용한 카페를 중간 쉼표로 넣으세요.',rain:'비가 오면 사원 이동을 줄이고 찻집, 작은 미술관, 백화점 식품관을 섞으세요.',night:'가모강 주변에서 긴 이동 없이 산책과 저녁을 마무리하는 편이 좋습니다.',swap:'유명 사원을 하나 더 넣기보다 오후 여백을 남기는 편이 교토답습니다.',save:'교토는 덜 넣을수록 더 오래 남습니다.',times:[['08:30','Early lane','사람이 많아지기 전 골목 먼저 보기'],['11:30','Light lunch','소바·우동·오반자이로 가볍게'],['14:00','Tea pocket','찻집이나 작은 미술관으로 속도 낮추기'],['17:00','River edge','가모강 주변으로 저녁 전 여백 만들기'],['19:00','Quiet dinner','긴 이동 없이 조용한 저녁으로 마감']]},
    Osaka:{mood:'오사카는 먹는 순서가 곧 여행 리듬입니다. 난바와 도톤보리를 크게 쓰되 완충 구간을 넣어야 덜 지칩니다.',works:'먹거리 중심 도시는 장소를 많이 늘리기보다 식사 타이밍을 정확히 잡을 때 만족도가 올라갑니다.',food:'오코노미야키, 쿠시카츠, 타코야키처럼 무거운 메뉴는 점심과 저녁에 나눠 넣으세요.',cafe:'호리에 카페, 나카자키초 카페, 난바 디저트 카페가 식사 사이를 가볍게 이어줍니다.',rain:'비가 오면 난바 파크스, 지하상가, 백화점 중심으로 바꾸세요.',night:'도톤보리보다 호젠지요코초나 텐마처럼 작게 이어지는 밤이 덜 피곤합니다.',swap:'교토·나라 당일치기를 억지로 넣기보다 오사카 안에서 먹는 흐름을 완성하세요.',save:'오사카는 많이 보는 도시보다 잘 먹는 도시입니다.',times:[['10:30','Slow start','난바 주변에서 가볍게 시작'],['12:30','Food anchor','오코노미야키나 라멘 먼저'],['15:00','Arcade reset','카페나 아케이드로 날씨 영향 줄이기'],['18:30','Dinner lane','호젠지요코초·텐마 쪽 저녁'],['20:30','Short night walk','도톤보리 밤 장면은 짧고 선명하게']]},
    Fukuoka:{mood:'후쿠오카는 작아서 좋은 도시입니다. 하카타, 텐진, 오호리, 나카스를 크게 벌리지 않으면 음식과 산책이 자연스럽게 이어집니다.',works:'짧은 이동 반경 안에서 점심, 카페, 야타이 분위기를 순서대로 놓으면 만족도가 높습니다.',food:'하카타 라멘, 모츠나베, 멘타이코는 식사 시간대에 맞춰 하나씩 나누는 편이 좋습니다.',cafe:'다이묘 카페, 텐진 카페, 오호리공원 카페가 짧은 일정에 잘 맞습니다.',rain:'비가 오면 텐진 지하상가와 백화점, 카페 중심으로 잡으세요.',night:'나카스는 분위기만 보고 숙소 복귀가 쉬운 시간에 끝내는 편이 좋습니다.',swap:'도시가 작다고 체크리스트를 늘리기보다 식사 리듬을 지키세요.',save:'후쿠오카는 작게 움직일수록 만족도가 올라갑니다.',times:[['10:00','Hakata start','역 주변에서 가볍게 시작'],['12:00','Ramen lunch','첫 식사를 확실히 고정'],['14:00','Ohori reset','공원이나 카페로 템포 낮추기'],['17:30','Tenjin pocket','쇼핑·카페·짧은 산책'],['20:00','Nakasu mood','야타이 분위기는 짧게 경험']]},
    Busan:{mood:'부산은 바다 하나를 고정해야 덜 흩어집니다. 광안리, 영도, 해운대 중 하나가 하루의 중심이 되면 시장과 카페가 자연스럽게 붙습니다.',works:'해안 전망과 식사, 카페를 같은 권역에 묶으면 부산의 이동 피로가 크게 줄어듭니다.',food:'돼지국밥, 밀면, 해산물은 동선 안에서 가까운 곳을 고르는 편이 좋습니다.',cafe:'영도 오션뷰 카페, 광안리 카페, 전포 카페가 각기 다른 부산의 결을 보여줍니다.',rain:'비가 오면 카페, 시장, 센텀 실내 공간 중심으로 접는 게 좋습니다.',night:'광안리 야경은 강하지만 영도나 남포까지 밤에 무리하게 잇지 않는 편이 좋습니다.',swap:'해운대·광안리·영도를 하루에 다 넣지 말고 바다 축 하나만 남기세요.',save:'부산은 바다 하나를 고정하고 움직여야 덜 흩어집니다.',times:[['10:00','Coast opening','광안리나 해운대로 바다 먼저 고정'],['12:30','Local lunch','밀면·국밥·해산물 중 하나'],['15:00','Cafe reset','영도나 전포 카페로 오후 쉼표'],['18:30','Dinner district','한 권역만 저녁 축으로 선택'],['20:30','Night view','밤바다는 짧고 선명하게']]},
    Jeju:{mood:'제주는 동서남북을 한 번에 섞으면 금방 피곤해집니다. 하루에 한 방향만 고르고, 바다와 카페 시간을 길게 두는 편이 좋습니다.',works:'렌터카 이동 시간이 길기 때문에 장소 수보다 방향 선택이 먼저입니다.',food:'고기국수, 흑돼지, 갈치/해산물은 숙소와 같은 방향에서 잡는 게 좋습니다.',cafe:'애월 오션뷰 카페, 서귀포 카페, 숲 카페가 운전 피로를 줄여줍니다.',rain:'비가 오면 오름과 해안도로를 줄이고 숲 카페, 시장, 실내 전시로 접습니다.',night:'밤에는 장거리 운전을 줄이고 숙소 근처 식사로 마무리하세요.',swap:'애월, 성산, 서귀포를 하루에 모두 넣는 렌터카 루트는 피하세요.',save:'제주는 한 방향을 포기할 때 여행이 좋아집니다.',times:[['09:30','Choose one side','동쪽/서쪽/남쪽 중 하루 방향 선택'],['12:00','Local lunch','고기국수·해산물·흑돼지'],['14:30','Scenic stop','오름·해안·숲길 중 하나만'],['16:30','Long cafe break','카페에서 운전 피로 회복'],['19:00','Near-stay dinner','숙소 가까운 저녁으로 마무리']]},
    Gyeongju:{mood:'경주는 낮과 밤의 속도가 다른 도시입니다. 황리단길과 첨성대를 낮에 보고, 동궁과 월지는 밤에 남겨야 기억이 선명합니다.',works:'유적을 많이 찍는 것보다 걷는 리듬과 밤 산책을 남기는 쪽이 더 좋습니다.',food:'경주 한정식, 쌈밥, 교리김밥/황남빵은 걷는 동선 사이에 넣기 좋습니다.',cafe:'황리단길 카페, 보문 카페, 한옥 카페가 유적 사이의 쉼표가 됩니다.',rain:'비가 오면 박물관, 한옥 카페, 짧은 식사 동선으로 접습니다.',night:'동궁과 월지는 밤에 강하므로 낮 일정은 과하게 채우지 않는 편이 좋습니다.',swap:'불국사와 시내 야경을 한 번에 다 넣기보다 하루 축을 나누세요.',save:'경주는 밤 산책까지 남겨야 완성됩니다.',times:[['10:00','Heritage opening','첨성대·대릉원 쪽으로 시작'],['12:30','Local lunch','쌈밥·한정식·간단한 로컬 식사'],['15:00','Hanok cafe reset','황리단길 카페로 쉬기'],['18:00','Dinner pocket','이동 적은 저녁'],['20:00','Wolji night','동궁과 월지 야경으로 마감']]}
  };

  function id(x){return document.getElementById(x);}
  function q(s,r){return (r||document).querySelector(s);}
  function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];});}
  function val(x,f){var e=id(x); return e && e.value ? e.value : f;}
  function cityName(){
    var candidates = [
      window.currentTripPayload && window.currentTripPayload.destination,
      window.currentTripPayload && window.currentTripPayload.planData && window.currentTripPayload.planData.destination,
      window.__RYOKO_LAST_RESULT__ && window.__RYOKO_LAST_RESULT__.destination,
      val('destination','Tokyo')
    ];
    for(var i=0;i<candidates.length;i++){ if(candidates[i]) return String(candidates[i]).trim(); }
    return 'Tokyo';
  }
  function noteFor(city){
    var key = Object.keys(CITY).find(function(k){return k.toLowerCase()===String(city||'').toLowerCase();});
    return CITY[key] || CITY.Tokyo;
  }
  function style(){
    if(id('v275-planner-depth-style')) return;
    var s=document.createElement('style');
    s.id='v275-planner-depth-style';
    s.textContent=`
      .v275-depth-wrap{margin:18px 0;display:grid;gap:14px;width:100%;box-sizing:border-box}
      .v275-depth-hero{padding:20px;border-radius:28px;background:linear-gradient(135deg,#122235,#213f5c);color:#fff;box-shadow:0 24px 60px rgba(21,39,58,.16)}
      .v275-depth-hero span,.v275-card span,.v275-time span{display:inline-flex;margin-bottom:8px;color:#ffb28f;font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}
      .v275-depth-hero h3{margin:0 0 10px;font-size:clamp(28px,6vw,42px);line-height:1.06;letter-spacing:-.055em}
      .v275-depth-hero p{margin:0;color:rgba(255,255,255,.82);line-height:1.68}
      .v275-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .v275-card,.v275-time{padding:17px;border-radius:22px;background:#fffaf3;border:1px solid rgba(225,214,199,.92);box-shadow:0 12px 34px rgba(21,39,58,.06);box-sizing:border-box}
      .v275-card strong,.v275-time strong{display:block;margin:0 0 7px;color:#142334;font-size:18px;letter-spacing:-.035em}
      .v275-card p,.v275-time p{margin:0;color:#5f6b78;line-height:1.62}
      .v275-timeline{display:grid;gap:10px}
      .v275-time{display:grid;grid-template-columns:74px 1fr;align-items:start;gap:12px}
      .v275-time b{display:inline-flex;align-items:center;justify-content:center;min-height:38px;border-radius:999px;background:#17283b;color:#fff;font-size:13px;letter-spacing:-.01em}
      .v275-chip-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .v275-chip-row em{display:inline-flex;padding:8px 10px;border-radius:999px;background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.13);font-style:normal;font-size:12px;font-weight:800;color:#fff}
      .v275-save-line{padding:18px;border-radius:24px;background:linear-gradient(135deg,#fff7ed,#fffdf8);border:1px solid rgba(225,214,199,.95)}
      .v275-save-line strong{display:block;margin-bottom:6px;color:#142334;font-size:20px;letter-spacing:-.04em}
      .v275-save-line p{margin:0;color:#5f6b78;line-height:1.65}
      @media(max-width:760px){.v275-depth-wrap{gap:12px;margin:15px 0}.v275-depth-hero{padding:17px;border-radius:24px}.v275-depth-hero h3{font-size:clamp(24px,7.4vw,34px)}.v275-depth-hero p,.v275-card p,.v275-time p,.v275-save-line p{font-size:14px}.v275-grid{grid-template-columns:1fr;gap:10px}.v275-card,.v275-time,.v275-save-line{padding:15px;border-radius:20px}.v275-time{grid-template-columns:64px 1fr;gap:10px}.v275-time b{min-height:34px;font-size:12px}}
    `;
    document.head.appendChild(s);
  }
  function html(city,n){
    return `<section class="v275-depth-wrap" data-v275-planner-depth>
      <article class="v275-depth-hero"><span>Planner depth note</span><h3>${esc(city)} 흐름을 더 깊게 읽기</h3><p>${esc(n.mood)}</p><div class="v275-chip-row"><em>City rhythm</em><em>Food</em><em>Rain</em><em>Night</em></div></article>
      <div class="v275-grid">
        <article class="v275-card"><span>Why this flow works</span><strong>이 동선이 좋은 이유</strong><p>${esc(n.works)}</p></article>
        <article class="v275-card"><span>Food rhythm</span><strong>식사는 먼저 고정</strong><p>${esc(n.food)}</p></article>
        <article class="v275-card"><span>Cafe / walk</span><strong>중간 쉼표</strong><p>${esc(n.cafe)}</p></article>
        <article class="v275-card"><span>Rainy-day option</span><strong>비가 오면 이렇게 접기</strong><p>${esc(n.rain)}</p></article>
        <article class="v275-card"><span>Night rhythm</span><strong>밤은 하나만 선명하게</strong><p>${esc(n.night)}</p></article>
        <article class="v275-card"><span>One thing to swap</span><strong>바꿔도 되는 것</strong><p>${esc(n.swap)}</p></article>
      </div>
      <section class="v275-timeline">${n.times.map(function(t){return `<article class="v275-time"><b>${esc(t[0])}</b><div><span>${esc(t[1])}</span><strong>${esc(t[1])}</strong><p>${esc(t[2])}</p></div></article>`}).join('')}</section>
      <article class="v275-save-line"><strong>One thing to save</strong><p>${esc(n.save)}</p></article>
    </section>`;
  }
  function findResult(){
    var host=id('plannerResult') || id('v225Result') || q('.v225-result-host');
    if(!host) return null;
    var result = id('v225Result') || q('.v225-result', host) || q('.v229-result-upgraded', host) || q('[class*="result"]', host) || host;
    if(!result) return null;
    var text=(result.textContent||'').trim();
    if(text.length < 20 && !q('.v225-result-cover,.result-cover,h2', result)) return null;
    return result;
  }
  function attach(){
    style();
    var result=findResult();
    if(!result || q('[data-v275-planner-depth]', result) || q('[data-v274-depth]', result)) return;
    var city=cityName();
    var n=noteFor(city);
    var cover=q('.v225-result-cover',result) || q('.result-cover',result) || q('article,section,div',result);
    if(cover && cover.insertAdjacentHTML) cover.insertAdjacentHTML('afterend', html(city,n));
    else result.insertAdjacentHTML('afterbegin', html(city,n));
  }
  function init(){
    style(); attach();
    var host=id('plannerResult') || document.body;
    try{ new MutationObserver(function(){ setTimeout(attach,50); }).observe(host,{childList:true,subtree:true}); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  document.addEventListener('click',function(){setTimeout(attach,250); setTimeout(attach,1000);},true);
  setInterval(attach,1500);
})();


/* v278 — planner depth note mobile frame fix */
(function(){
  if(window.__ryokoV278PlannerDepthFrameFix) return;
  window.__ryokoV278PlannerDepthFrameFix = true;

  function inject(){
    if(document.getElementById('v278-planner-depth-frame-fix-style')) return;
    var s = document.createElement('style');
    s.id = 'v278-planner-depth-frame-fix-style';
    s.textContent = `
      body[data-page="planner"] #plannerResult,
      body[data-page="planner"] .v225-result-host,
      body[data-page="planner"] .v225-result,
      body[data-page="planner"] #v225Result{
        width:100%!important;
        max-width:100%!important;
        overflow:hidden!important;
        box-sizing:border-box!important;
      }

      body[data-page="planner"] [data-v274-depth],
      body[data-page="planner"] [data-v275-planner-depth]{
        display:grid!important;
        gap:14px!important;
        width:100%!important;
        max-width:100%!important;
        margin:18px 0 0!important;
        padding:0!important;
        box-sizing:border-box!important;
        overflow:hidden!important;
        color:#142334!important;
      }

      body[data-page="planner"] [data-v274-depth] *,
      body[data-page="planner"] [data-v275-planner-depth] *{
        box-sizing:border-box!important;
        max-width:100%!important;
      }

      body[data-page="planner"] .v274-depth-hero,
      body[data-page="planner"] .v275-depth-hero{
        display:block!important;
        width:100%!important;
        padding:18px!important;
        border-radius:26px!important;
        background:linear-gradient(135deg,#122235,#213f5c)!important;
        color:#fff!important;
        box-shadow:0 20px 48px rgba(21,39,58,.14)!important;
        overflow:hidden!important;
      }

      body[data-page="planner"] .v274-depth-hero span,
      body[data-page="planner"] .v275-depth-hero span{
        display:block!important;
        margin:0 0 9px!important;
        color:#ffb28f!important;
        font-size:11px!important;
        font-weight:900!important;
        letter-spacing:.12em!important;
        text-transform:uppercase!important;
        white-space:normal!important;
      }

      body[data-page="planner"] .v274-depth-hero h3,
      body[data-page="planner"] .v275-depth-hero h3{
        display:block!important;
        margin:0 0 10px!important;
        color:#fff!important;
        font-size:clamp(24px,7.4vw,34px)!important;
        line-height:1.08!important;
        letter-spacing:-.055em!important;
        white-space:normal!important;
        word-break:keep-all!important;
      }

      body[data-page="planner"] .v274-depth-hero p,
      body[data-page="planner"] .v275-depth-hero p{
        display:block!important;
        margin:0!important;
        color:rgba(255,255,255,.82)!important;
        font-size:14px!important;
        line-height:1.65!important;
        white-space:normal!important;
        word-break:keep-all!important;
      }

      body[data-page="planner"] .v274-chip-row,
      body[data-page="planner"] .v275-chip-row{
        display:flex!important;
        flex-wrap:wrap!important;
        gap:8px!important;
        margin-top:12px!important;
        width:100%!important;
      }

      body[data-page="planner"] .v274-chip-row em,
      body[data-page="planner"] .v275-chip-row em{
        display:inline-flex!important;
        align-items:center!important;
        max-width:100%!important;
        padding:8px 10px!important;
        border-radius:999px!important;
        background:rgba(255,255,255,.11)!important;
        border:1px solid rgba(255,255,255,.14)!important;
        color:#fff!important;
        font-style:normal!important;
        font-size:12px!important;
        font-weight:800!important;
        line-height:1.15!important;
        white-space:normal!important;
      }

      body[data-page="planner"] .v274-grid,
      body[data-page="planner"] .v275-grid{
        display:grid!important;
        grid-template-columns:1fr!important;
        gap:10px!important;
        width:100%!important;
      }

      body[data-page="planner"] .v274-card,
      body[data-page="planner"] .v275-card,
      body[data-page="planner"] .v274-time,
      body[data-page="planner"] .v275-time,
      body[data-page="planner"] .v274-save-line,
      body[data-page="planner"] .v275-save-line{
        display:block!important;
        width:100%!important;
        padding:15px!important;
        border-radius:21px!important;
        background:#fffaf3!important;
        border:1px solid rgba(225,214,199,.92)!important;
        box-shadow:0 10px 28px rgba(21,39,58,.055)!important;
        overflow:hidden!important;
      }

      body[data-page="planner"] .v274-card span,
      body[data-page="planner"] .v275-card span,
      body[data-page="planner"] .v274-time span,
      body[data-page="planner"] .v275-time span{
        display:block!important;
        margin:0 0 7px!important;
        color:#a66643!important;
        font-size:11px!important;
        font-weight:900!important;
        letter-spacing:.11em!important;
        text-transform:uppercase!important;
        line-height:1.25!important;
        white-space:normal!important;
      }

      body[data-page="planner"] .v274-card strong,
      body[data-page="planner"] .v275-card strong,
      body[data-page="planner"] .v274-time strong,
      body[data-page="planner"] .v275-time strong,
      body[data-page="planner"] .v274-save-line strong,
      body[data-page="planner"] .v275-save-line strong{
        display:block!important;
        margin:0 0 8px!important;
        color:#142334!important;
        font-size:18px!important;
        line-height:1.24!important;
        letter-spacing:-.035em!important;
        white-space:normal!important;
        word-break:keep-all!important;
      }

      body[data-page="planner"] .v274-card p,
      body[data-page="planner"] .v275-card p,
      body[data-page="planner"] .v274-time p,
      body[data-page="planner"] .v275-time p,
      body[data-page="planner"] .v274-save-line p,
      body[data-page="planner"] .v275-save-line p{
        display:block!important;
        margin:0!important;
        color:#5f6b78!important;
        font-size:14px!important;
        line-height:1.62!important;
        white-space:normal!important;
        word-break:keep-all!important;
      }

      body[data-page="planner"] .v274-timeline,
      body[data-page="planner"] .v275-timeline{
        display:grid!important;
        grid-template-columns:1fr!important;
        gap:10px!important;
        width:100%!important;
      }

      body[data-page="planner"] .v274-time,
      body[data-page="planner"] .v275-time{
        display:grid!important;
        grid-template-columns:60px minmax(0,1fr)!important;
        gap:10px!important;
        align-items:start!important;
      }

      body[data-page="planner"] .v274-time b,
      body[data-page="planner"] .v275-time b{
        display:inline-flex!important;
        align-items:center!important;
        justify-content:center!important;
        width:60px!important;
        min-height:34px!important;
        padding:7px 8px!important;
        border-radius:999px!important;
        background:#17283b!important;
        color:#fff!important;
        font-size:12px!important;
        font-weight:900!important;
        line-height:1!important;
        white-space:nowrap!important;
      }

      body[data-page="planner"] .v274-save-line,
      body[data-page="planner"] .v275-save-line{
        background:linear-gradient(135deg,#fff7ed,#fffdf8)!important;
      }

      @media(max-width:760px){
        body[data-page="planner"] [data-v274-depth],
        body[data-page="planner"] [data-v275-planner-depth]{
          gap:11px!important;
          margin-top:14px!important;
        }

        body[data-page="planner"] .v274-depth-hero,
        body[data-page="planner"] .v275-depth-hero{
          padding:16px!important;
          border-radius:23px!important;
        }

        body[data-page="planner"] .v274-depth-hero h3,
        body[data-page="planner"] .v275-depth-hero h3{
          font-size:clamp(22px,7vw,31px)!important;
        }

        body[data-page="planner"] .v274-card,
        body[data-page="planner"] .v275-card,
        body[data-page="planner"] .v274-time,
        body[data-page="planner"] .v275-time,
        body[data-page="planner"] .v274-save-line,
        body[data-page="planner"] .v275-save-line{
          padding:14px!important;
          border-radius:19px!important;
        }

        body[data-page="planner"] .v274-time,
        body[data-page="planner"] .v275-time{
          grid-template-columns:54px minmax(0,1fr)!important;
          gap:9px!important;
        }

        body[data-page="planner"] .v274-time b,
        body[data-page="planner"] .v275-time b{
          width:54px!important;
          font-size:11px!important;
        }
      }
    `;
    document.head.appendChild(s);
  }

  function cleanLabels(){
    document.querySelectorAll('body[data-page="planner"] [data-v274-depth] .v274-depth-hero span, body[data-page="planner"] [data-v275-planner-depth] .v275-depth-hero span').forEach(function(el){
      if((el.textContent||'').trim()==='Planner depth note') el.textContent='Route depth note';
    });
  }

  function init(){ inject(); cleanLabels(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 300);
  setTimeout(init, 1200);
  try{
    new MutationObserver(function(){ cleanLabels(); }).observe(document.body,{childList:true,subtree:true});
  }catch(e){}
})();


/* v280 — planner result preparation links */
(function(){
  if(window.__ryokoV280PlannerPrepLinks) return;
  window.__ryokoV280PlannerPrepLinks = true;

  var CITY_KIND = {
    Tokyo:'japan', Kyoto:'japan', Osaka:'japan', Fukuoka:'japan', Sapporo:'japan', Okinawa:'japan',
    Seoul:'korea', Busan:'korea', Jeju:'korea', Gyeongju:'korea'
  };

  function id(x){return document.getElementById(x);}
  function q(s,r){return (r||document).querySelector(s);}
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];});}
  function enc(s){return encodeURIComponent(String(s||''));}
  function city(){
    var raw = '';
    var dest = id('destination');
    if(dest && dest.value) raw = dest.value;
    if(!raw){
      var result = id('v225Result') || id('plannerResult');
      var txt = result ? (result.textContent||'') : '';
      var m = txt.match(/(Tokyo|Kyoto|Osaka|Fukuoka|Sapporo|Okinawa|Seoul|Busan|Jeju|Gyeongju|Taipei|Hong Kong|Macau)/i);
      raw = m ? m[1] : 'Tokyo';
    }
    return raw || 'Tokyo';
  }
  function cityLabel(c){
    var map = {Tokyo:'도쿄',Kyoto:'교토',Osaka:'오사카',Fukuoka:'후쿠오카',Sapporo:'삿포로',Okinawa:'오키나와',Seoul:'서울',Busan:'부산',Jeju:'제주',Gyeongju:'경주'};
    return map[c] || c;
  }
  function countryHint(c){
    return CITY_KIND[c] === 'korea' ? 'Korea' : CITY_KIND[c] === 'japan' ? 'Japan' : 'City';
  }
  function injectStyle(){
    if(id('v280PlannerPrepStyle')) return;
    var s=document.createElement('style');
    s.id='v280PlannerPrepStyle';
    s.textContent=`
      body[data-page="planner"] .v280-prep-wrap{
        width:100%;max-width:100%;box-sizing:border-box;margin:16px 0 0;padding:0;display:grid;gap:12px;overflow:hidden;
      }
      body[data-page="planner"] .v280-prep-hero{
        position:relative;overflow:hidden;padding:18px;border-radius:26px;
        background:linear-gradient(135deg,#fffaf3,#fffdf8);border:1px solid rgba(225,214,199,.95);
        box-shadow:0 14px 38px rgba(21,39,58,.06);
      }
      body[data-page="planner"] .v280-prep-hero span,
      body[data-page="planner"] .v280-prep-card span{
        display:block;margin:0 0 8px;color:#a66643;font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;
      }
      body[data-page="planner"] .v280-prep-hero h3{
        margin:0 0 8px;color:#142334;font-size:clamp(24px,6vw,34px);line-height:1.08;letter-spacing:-.055em;
      }
      body[data-page="planner"] .v280-prep-hero p{
        margin:0;color:#5f6b78;font-size:14px;line-height:1.65;word-break:keep-all;
      }
      body[data-page="planner"] .v280-prep-grid{
        display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;
      }
      body[data-page="planner"] .v280-prep-card{
        display:block;width:100%;box-sizing:border-box;padding:15px;border-radius:21px;background:#fff;border:1px solid rgba(225,214,199,.92);
        box-shadow:0 10px 28px rgba(21,39,58,.045);text-decoration:none;overflow:hidden;
      }
      body[data-page="planner"] .v280-prep-card strong{
        display:block;margin:0 0 7px;color:#142334;font-size:18px;line-height:1.22;letter-spacing:-.035em;
      }
      body[data-page="planner"] .v280-prep-card p{
        margin:0;color:#5f6b78;font-size:13.5px;line-height:1.56;word-break:keep-all;
      }
      body[data-page="planner"] .v280-prep-card em{
        display:inline-flex;margin-top:10px;padding:7px 9px;border-radius:999px;background:#f6f1e9;color:#69523b;font-style:normal;font-size:12px;font-weight:850;
      }
      body[data-page="planner"] .v280-prep-card.is-primary{
        background:linear-gradient(135deg,#122235,#213f5c);border-color:rgba(255,255,255,.12);
      }
      body[data-page="planner"] .v280-prep-card.is-primary span{color:#ffb28f}
      body[data-page="planner"] .v280-prep-card.is-primary strong{color:#fff}
      body[data-page="planner"] .v280-prep-card.is-primary p{color:rgba(255,255,255,.78)}
      body[data-page="planner"] .v280-prep-card.is-primary em{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.12);color:#fff}
      @media(max-width:760px){
        body[data-page="planner"] .v280-prep-wrap{gap:10px;margin-top:14px}
        body[data-page="planner"] .v280-prep-hero{padding:16px;border-radius:23px}
        body[data-page="planner"] .v280-prep-grid{grid-template-columns:1fr;gap:9px}
        body[data-page="planner"] .v280-prep-card{padding:14px;border-radius:19px}
        body[data-page="planner"] .v280-prep-card strong{font-size:17px}
      }
    `;
    document.head.appendChild(s);
  }

  function linkSet(c){
    var lower = String(c||'city').toLowerCase();
    var q = enc(c + ' ' + countryHint(c));
    return [
      {type:'Activities', title:'액티비티·입장권', desc:'전망대, 투어, 체험처럼 일정에 바로 붙일 수 있는 후보를 확인합니다.', label:'Klook', href:'https://klook.tpx.lu/bu9IjVkI?utm_source=ryokoplan&utm_medium=planner_result&utm_campaign=klook_'+enc(lower), primary:true},
      {type:'eSIM', title:'eSIM 준비', desc:'도착 전에 데이터 연결을 먼저 준비하면 첫 이동이 훨씬 편해집니다.', label:'Yesim', href:'https://yesim.tpx.lu/YNhcLPhP?utm_source=ryokoplan&utm_medium=planner_result&utm_campaign=yesim_'+enc(lower)},
      {type:'Airport', title:'공항 이동', desc:'늦은 도착이나 가족 여행이면 공항 픽업을 먼저 확인하는 편이 안정적입니다.', label:'Kiwitaxi', href:'https://kiwitaxi.tpx.lu/9awuodNT?utm_source=ryokoplan&utm_medium=planner_result&utm_campaign=kiwitaxi_'+enc(lower)},
      {type:'Flights', title:'항공권 비교', desc:'도시를 정했다면 출발일 기준 항공권 흐름을 바로 확인합니다.', label:'Aviasales', href:'https://aviasales.tpx.lu/hY8yglmr?utm_source=ryokoplan&utm_medium=planner_result&utm_campaign=aviasales_'+enc(lower)},
      {type:'Map', title:'지도에서 도시 읽기', desc:'저장 전 실제 이동감을 지도로 한 번 확인합니다.', label:'Google Maps', href:'https://www.google.com/maps/search/'+q}
    ];
  }

  function html(c){
    var label = cityLabel(c);
    var cards = linkSet(c).map(function(x){
      return '<a class="v280-prep-card '+(x.primary?'is-primary':'')+'" href="'+x.href+'" target="_blank" rel="noopener"><span>'+esc(x.type)+'</span><strong>'+esc(x.title)+'</strong><p>'+esc(x.desc)+'</p><em>'+esc(x.label)+' 열기</em></a>';
    }).join('');
    return '<section class="v280-prep-wrap" data-v280-prep-links><article class="v280-prep-hero"><span>Prepare this route</span><h3>'+esc(label)+' 여행 준비 이어가기</h3><p>루트를 정했다면 이제 필요한 준비만 가볍게 확인하세요. 공유와 장기 보관은 PDF city note가 가장 안정적입니다.</p></article><div class="v280-prep-grid">'+cards+'</div></section>';
  }

  function attach(){
    injectStyle();
    var result = id('v225Result') || id('plannerResult');
    if(!result) return;
    var actual = id('v225Result') || q('.v225-result', result) || result;
    if(!actual || q('[data-v280-prep-links]', actual)) return;

    var depth = q('[data-v275-planner-depth]', actual) || q('[data-v274-depth]', actual);
    var saveLine = depth && (q('.v275-save-line', depth) || q('.v274-save-line', depth));
    var target = saveLine || depth || q('.v225-result-cover', actual) || actual.lastElementChild || actual;

    if(target && target.insertAdjacentHTML) target.insertAdjacentHTML('afterend', html(city()));
  }

  function init(){
    injectStyle();
    attach();
    try{ new MutationObserver(function(){ attach(); }).observe(document.body,{childList:true,subtree:true}); }catch(e){}
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(attach,500);
  setTimeout(attach,1500);
  setTimeout(attach,3000);
})();
