
/* v224 stable mobile restore */
(function(){
  if (window.__ryokoV224StableRestore) return;
  window.__ryokoV224StableRestore = true;

  function $(sel, root){ return (root || document).querySelector(sel); }
  function all(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function cleanMixedCopy(){
    var replacements = {
      'Use this 기준': '이 흐름으로 시작',
      'Use this': '이 흐름으로 시작',
      'Share-ready magazine': '저장하고 공유하기 좋은 매거진',
      'hook': '도시의 첫인상',
      'Hook': '도시의 첫인상',
      'route': '루트',
      'Route': '루트',
      'sample': '샘플',
      'Sample': '샘플'
    };
    all('body *').forEach(function(el){
      if (el.children.length) return;
      var t = el.textContent;
      if (!t) return;
      var next = t;
      Object.keys(replacements).forEach(function(k){
        next = next.split(k).join(replacements[k]);
      });
      if (next !== t) el.textContent = next;
    });
  }

  function ensureTopNav(){
    var nav = $('.nav-actions') || $('.top-actions') || $('.header-actions') || $('.nav-links');
    if (!nav) {
      var header = $('header') || $('.site-header') || $('.topbar');
      if (!header) return;
      nav = document.createElement('div');
      nav.className = 'nav-actions v224-nav-actions';
      header.appendChild(nav);
    }

    if (!nav.querySelector('[href*="magazine"]')) {
      var a = document.createElement('a');
      a.href = './magazine/';
      a.className = 'nav-pill v224-nav-pill';
      a.textContent = 'Magazine';
      nav.appendChild(a);
    }
    if (!nav.querySelector('[href*="my-trips"], [href*="trips"], [href*="보관"]')) {
      var b = document.createElement('a');
      b.href = './my-trips/';
      b.className = 'nav-pill v224-nav-pill';
      b.textContent = '보관함';
      nav.appendChild(b);
    }
  }

  function ensureBottomDock(){
    var dock = $('.mobile-dock') || $('.bottom-dock') || $('.app-dock');
    if (!dock) {
      dock = document.createElement('nav');
      dock.className = 'mobile-dock v224-mobile-dock';
      dock.setAttribute('aria-label', 'bottom navigation');
      dock.innerHTML =
        '<a href="./" class="is-active"><span>P</span><small>계획</small></a>' +
        '<a href="./magazine/"><span>M</span><small>매거진</small></a>' +
        '<a href="./my-trips/"><span>T</span><small>보관</small></a>';
      document.body.appendChild(dock);
      return;
    }
    if (!dock.querySelector('[href*="magazine"]')) {
      var m = document.createElement('a');
      m.href = './magazine/';
      m.innerHTML = '<span>M</span><small>매거진</small>';
      dock.appendChild(m);
    }
    if (!dock.querySelector('[href*="my-trips"], [href*="trips"]')) {
      var t = document.createElement('a');
      t.href = './my-trips/';
      t.innerHTML = '<span>T</span><small>보관</small>';
      dock.appendChild(t);
    }
  }

  function removeBrokenHomeVisuals(){
    all('body[data-page="planner"] .cover-visual-column, body[data-page="planner"] .hero-visual-grid, body[data-page="planner"] .home-cover-desk, body[data-page="planner"] .top-story-ribbon').forEach(function(el){
      try { el.remove(); } catch(e){ el.style.display = 'none'; }
    });
  }

  function ensureSelects(){
    var defs = {
      duration: [['1박 2일','1박 2일'],['2박 3일','2박 3일'],['3박 4일','3박 4일'],['4박 5일','4박 5일']],
      companion: [['혼자','혼자'],['커플','커플'],['가족','가족'],['친구','친구']],
      style: [['관광 위주','관광 위주'],['맛집 위주','맛집 위주'],['감성/사진','감성/사진'],['여유롭게','여유롭게'],['쇼핑','쇼핑'],['숨은 장소','숨은 장소']]
    };
    Object.keys(defs).forEach(function(id){
      var el = document.getElementById(id);
      if (!el) return;
      if (!el.options || el.options.length < 2) {
        el.innerHTML = defs[id].map(function(x,i){
          return '<option value="'+x[0]+'" '+(i===1 || (id==='style' && i===3) ? 'selected' : '')+'>'+x[1]+'</option>';
        }).join('');
      }
      el.disabled = false;
      el.hidden = false;
      el.style.display = 'block';
      el.style.visibility = 'visible';
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
    });
  }

  function ensureMagazineContent(){
    if (document.body.getAttribute('data-page') !== 'magazine') return;
    var main = $('main') || document.body;
    if ($('.v224-magazine-stable')) return;
    var section = document.createElement('section');
    section.className = 'section v224-magazine-stable';
    section.innerHTML =
      '<div class="section-head"><div><span class="eyebrow">도시 매거진</span><h1 class="section-title">도시를 먼저 느끼고, 여행을 고르세요</h1><p class="section-desc">매거진은 도시의 분위기, 걷기 좋은 동네, 샘플 루트로 이어지는 입구입니다.</p></div></div>' +
      '<div class="v224-magazine-grid">' +
      card('Tokyo','tokyo.jpg','처음 여행도 읽기 쉬운 도시의 밀도와 동선을 정리합니다.','../city/tokyo.html') +
      card('Kyoto','kyoto.jpg','조용한 골목과 사원, 느린 산책 흐름을 먼저 봅니다.','../city/kyoto.html') +
      card('Seoul','seoul.jpg','동네별 분위기와 비 오는 날에도 이어지는 하루를 읽습니다.','../city/seoul.html') +
      card('Busan','busan.jpg','해안과 시장, 저녁 복귀가 자연스러운 흐름을 봅니다.','../city/busan.html') +
      '</div>';
    main.prepend(section);
    function card(city,img,desc,href){
      return '<article class="v224-mag-card"><img src="../assets/images/cities/'+img+'" alt="'+city+'"><div><span>City guide</span><strong>'+city+'</strong><p>'+desc+'</p><a href="'+href+'">도시 보기</a></div></article>';
    }
  }

  function ensureOverlay(){
    var overlay = $('#v224GenerateOverlay');
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 'v224GenerateOverlay';
    overlay.innerHTML =
      '<div class="v224-generate-card"><div class="v224-spinner"></div><strong>여행 흐름을 만들고 있어요</strong><p id="v224Line">당신을 위해 골목골목 살펴보는 중이에요.</p><small><b id="v224Count">5</b>초 남았어요</small></div>';
    document.body.appendChild(overlay);
    return overlay;
  }

  function showGenerate(){
    var overlay = ensureOverlay();
    overlay.classList.add('is-visible');
    var lines = ['당신을 위해 골목골목 살펴보는 중이에요.','도시의 분위기와 이동 리듬을 맞추는 중이에요.','너무 빡빡하지 않게 하루 흐름을 정리하고 있어요.','비가 와도 이어질 수 있는 선택지를 확인하고 있어요.'];
    var left = 5, i = 0;
    $('#v224Count').textContent = String(left);
    $('#v224Line').textContent = lines[0];
    clearInterval(window.__v224Timer);
    window.__v224Timer = setInterval(function(){
      left -= 1; i = (i + 1) % lines.length;
      if ($('#v224Count')) $('#v224Count').textContent = String(Math.max(left,0));
      if ($('#v224Line')) $('#v224Line').textContent = lines[i];
      if (left <= 0) clearInterval(window.__v224Timer);
    }, 1000);
  }

  function hideGenerate(){
    clearInterval(window.__v224Timer);
    var overlay = $('#v224GenerateOverlay');
    if (overlay) overlay.classList.remove('is-visible');
  }

  function renderResult(){
    var old = $('#v224Result');
    if (old) old.remove();
    var dest = ($('#destination') && $('#destination').value) || 'Tokyo';
    var section = document.createElement('section');
    section.id = 'v224Result';
    section.className = 'v224-result';
    section.innerHTML =
      '<div class="v224-result-cover"><span>Route ready</span><h2>'+dest+' 여행 흐름이 준비됐어요</h2><p>도시의 분위기를 먼저 보고, 무리하지 않는 하루 순서로 정리했습니다.</p></div>' +
      '<div class="v224-result-list">' +
      '<article><span>Morning</span><strong>도시의 첫 인상</strong><p>숙소나 중심역에서 가까운 구간부터 천천히 시작합니다.</p></article>' +
      '<article><span>Midday</span><strong>걷기 좋은 축</strong><p>식사와 산책, 대표 장소가 자연스럽게 이어지는 동선을 잡습니다.</p></article>' +
      '<article><span>Afternoon</span><strong>조금 더 깊은 동네</strong><p>사람이 몰리는 구간에서 벗어나 생활감 있는 장소를 넣습니다.</p></article>' +
      '<article><span>Evening</span><strong>편한 마무리</strong><p>저녁 식사와 복귀가 끊기지 않게 가까운 축에서 닫습니다.</p></article>' +
      '</div>';
    var host = $('.planner-grid') || $('main') || document.body;
    host.prepend(section);
    section.scrollIntoView({behavior:'smooth', block:'start'});
  }

  function bindGenerate(){
    document.addEventListener('click', function(e){
      var btn = e.target && e.target.closest ? e.target.closest('#submitBtn, [data-v223-generate], [data-v224-generate]') : null;
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      showGenerate();
      setTimeout(function(){ renderResult(); hideGenerate(); }, 5200);
    }, true);
  }

  function run(){
    ensureTopNav();
    ensureBottomDock();
    removeBrokenHomeVisuals();
    ensureSelects();
    ensureMagazineContent();
    cleanMixedCopy();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ run(); bindGenerate(); });
  else { run(); bindGenerate(); }

  window.addEventListener('load', run);
  window.addEventListener('pageshow', run);
  window.addEventListener('ryokoplan:languagechange', function(){ setTimeout(run, 0); });
  setTimeout(run, 400);
  setTimeout(run, 1200);
})();
