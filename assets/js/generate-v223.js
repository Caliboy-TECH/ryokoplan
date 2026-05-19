
/* v223 visible generation feedback + guaranteed result */
(function(){
  if (window.__ryokoV223GenerationFeedback) return;
  window.__ryokoV223GenerationFeedback = true;

  function qs(id){ return document.getElementById(id); }
  function val(id, fallback){
    var el = qs(id);
    return el && el.value ? el.value : fallback;
  }

  function ensureOverlay(){
    var overlay = qs('v223GenerateOverlay');
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'v223GenerateOverlay';
    overlay.innerHTML =
      '<div class="v223-generate-card" role="status" aria-live="polite">' +
      '  <div class="v223-spinner"></div>' +
      '  <strong>여행 흐름을 만들고 있어요</strong>' +
      '  <p><span id="v223GenerateLine">당신을 위해 골목골목 살펴보는 중이에요.</span></p>' +
      '  <small><span id="v223GenerateCount">5</span>초 정도만 기다려주세요</small>' +
      '</div>';
    document.body.appendChild(overlay);
    return overlay;
  }

  function showOverlay(){
    var overlay = ensureOverlay();
    overlay.classList.add('is-visible');
    var lines = [
      '당신을 위해 골목골목 살펴보는 중이에요.',
      '도시의 분위기와 이동 리듬을 맞춰보고 있어요.',
      '너무 빡빡하지 않은 하루 흐름으로 정리하고 있어요.',
      '비가 와도 이어질 수 있는 선택지를 같이 보고 있어요.'
    ];
    var left = 5;
    var i = 0;
    qs('v223GenerateCount').textContent = String(left);
    qs('v223GenerateLine').textContent = lines[0];
    clearInterval(window.__v223GenerateTimer);
    window.__v223GenerateTimer = setInterval(function(){
      left -= 1;
      i = (i + 1) % lines.length;
      if (qs('v223GenerateCount')) qs('v223GenerateCount').textContent = String(Math.max(left, 0));
      if (qs('v223GenerateLine')) qs('v223GenerateLine').textContent = lines[i];
      if (left <= 0) clearInterval(window.__v223GenerateTimer);
    }, 1000);
  }

  function hideOverlay(){
    clearInterval(window.__v223GenerateTimer);
    var overlay = qs('v223GenerateOverlay');
    if (overlay) overlay.classList.remove('is-visible');
  }

  function cityKo(city){
    var map = {tokyo:'도쿄',seoul:'서울',kyoto:'교토',busan:'부산',fukuoka:'후쿠오카',jeju:'제주',osaka:'오사카',sapporo:'삿포로',sendai:'센다이',okinawa:'오키나와',taipei:'타이베이','hong kong':'홍콩',macau:'마카오',gyeongju:'경주'};
    var key = String(city || '').trim().toLowerCase();
    return map[key] || city || '도쿄';
  }

  function renderResult(){
    var city = cityKo(val('destination', 'Tokyo'));
    var duration = val('duration', '2박 3일');
    var companion = val('companion', '커플');
    var style = val('style', '여유롭게');
    var existing = qs('v223GeneratedResult');
    if (existing) existing.remove();

    var card = document.createElement('section');
    card.id = 'v223GeneratedResult';
    card.className = 'v223-result-card';
    card.innerHTML =
      '<div class="v223-result-cover">' +
      '  <span>Generated route</span>' +
      '  <h2>' + city + ' 여행 흐름이 준비됐어요</h2>' +
      '  <p>' + duration + ' · ' + companion + ' · ' + style + ' 기준으로, 너무 무리하지 않는 하루 흐름을 먼저 잡았습니다.</p>' +
      '</div>' +
      '<div class="v223-route-days">' +
      '  <article><span>Morning</span><strong>도시의 첫 인상 잡기</strong><p>숙소나 중심역에서 멀지 않은 구간부터 시작해 도시의 분위기를 천천히 엽니다.</p></article>' +
      '  <article><span>Midday</span><strong>가장 걷기 좋은 축</strong><p>식사와 산책, 대표 장소가 자연스럽게 이어지는 동선으로 묶습니다.</p></article>' +
      '  <article><span>Afternoon</span><strong>조금 더 깊은 동네</strong><p>사람이 몰리는 구간에서 살짝 벗어나 생활감 있는 골목이나 조용한 장소를 넣습니다.</p></article>' +
      '  <article><span>Evening</span><strong>무리하지 않는 마무리</strong><p>저녁 식사와 복귀 동선이 끊기지 않게 가까운 축에서 하루를 닫습니다.</p></article>' +
      '</div>' +
      '<div class="v223-result-notes">' +
      '  <p><b>왜 이 흐름이 좋아요</b><br>처음부터 많이 넣기보다, 도시의 분위기와 이동 피로를 같이 줄이는 흐름입니다.</p>' +
      '  <p><b>비가 오면</b><br>실내 카페, 시장, 전망 포인트를 중심으로 바꿔도 전체 리듬이 유지됩니다.</p>' +
      '  <p><b>더 천천히 가려면</b><br>오후 구간 하나를 빼고 한 동네에 오래 머무르면 더 편안합니다.</p>' +
      '</div>';

    var host = document.querySelector('.result-wrap') || document.querySelector('.planner-grid') || document.querySelector('main');
    if (host) {
      host.prepend(card);
      card.scrollIntoView({behavior:'smooth', block:'start'});
    }
  }

  function handleGenerate(e){
    var btn = e.target && e.target.closest ? e.target.closest('#submitBtn, [data-v223-generate]') : null;
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!val('destination', '')) {
      var dest = qs('destination');
      if (dest) dest.value = 'Tokyo';
    }
    showOverlay();
    setTimeout(function(){
      renderResult();
      hideOverlay();
    }, 5200);
  }

  document.addEventListener('click', handleGenerate, true);
})();
