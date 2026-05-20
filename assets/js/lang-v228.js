
(function(){
  if (window.__ryokoV228LanguageHeaderDockFix) return;
  window.__ryokoV228LanguageHeaderDockFix = true;

  var COPY = {
    ko: {
      pillPlanner:'Planner', pillMagazine:'Magazine', pillTrips:'보관함',
      dock:['계획','매거진','보관'],
      navMagazine:'Magazine', navTrips:'보관함',
      heroTitle:'도시를 느끼고,<br>여행을 시작하세요.',
      heroDesc:'도시의 분위기를 먼저 느끼고, 자연스럽게 걸어볼 수 있는 여행 흐름으로 이어가세요.',
      startBtn:'이 도시부터 시작', magBtn:'매거진 보기',
      guideTitle:'도시를 보고, 샘플로 감을 잡고, 여행으로 이어가세요',
      guideDesc:'처음 가기 좋은 도시부터 천천히 읽어보고, 마음에 드는 흐름을 내 일정으로 바꿔보세요.',
      plannerTitle:'내 여행 흐름 만들기',
      plannerDesc:'도시와 리듬을 고르면, 바로 읽을 수 있는 여행 흐름으로 정리합니다.',
      generate:'이 리듬으로 시작하기',
      magazineTitle:'도시를 먼저 느끼고, 여행을 고르세요',
      magazineDesc:'도시의 분위기, 걷기 좋은 동네, 샘플 루트로 이어지는 입구입니다.',
      tripsTitle:'저장한 여행을 다시 여는 곳',
      tripsDesc:'아직 저장된 여행이 없어요. 플래너에서 먼저 여행 흐름을 만들어보세요.',
      backPlan:'계획으로 돌아가기'
    },
    en: {
      pillPlanner:'Planner', pillMagazine:'Magazine', pillTrips:'Saved',
      dock:['Plan','Magazine','Saved'],
      navMagazine:'Magazine', navTrips:'Saved',
      heroTitle:'Feel the city,<br>then start the trip.',
      heroDesc:'Start with the mood of the city, then turn it into a route you can actually walk.',
      startBtn:'Start with this city', magBtn:'Open magazine',
      guideTitle:'Read the city, preview a sample, then build your trip',
      guideDesc:'Begin with cities that are easy to read, then turn a rhythm you like into your own plan.',
      plannerTitle:'Build your travel flow',
      plannerDesc:'Choose a city and rhythm. Ryokoplan turns it into a route you can read first.',
      generate:'Start with this rhythm',
      magazineTitle:'Feel the city first, then choose the trip',
      magazineDesc:'Magazine is the entry point into city mood, walkable neighborhoods, and sample routes.',
      tripsTitle:'Reopen your saved trips',
      tripsDesc:'No saved trips yet. Start by building a travel flow in Planner.',
      backPlan:'Back to Planner'
    },
    ja: {
      pillPlanner:'Planner', pillMagazine:'マガジン', pillTrips:'保存',
      dock:['計画','マガジン','保存'],
      navMagazine:'マガジン', navTrips:'保存',
      heroTitle:'街を感じて、<br>旅を始めよう。',
      heroDesc:'まず街の空気を感じて、実際に歩ける旅の流れにつなげます。',
      startBtn:'この街から始める', magBtn:'マガジンを見る',
      guideTitle:'街を見て、サンプルで感覚をつかみ、旅につなげる',
      guideDesc:'初めてでも読みやすい街から見て、気に入った流れを自分の予定に変えましょう。',
      plannerTitle:'自分の旅の流れを作る',
      plannerDesc:'街とリズムを選ぶと、読みやすい旅の流れに整えます。',
      generate:'このリズムで始める',
      magazineTitle:'まず街を感じて、旅を選ぶ',
      magazineDesc:'マガジンは街の空気、歩きやすいエリア、サンプルルートへの入口です。',
      tripsTitle:'保存した旅をもう一度開く',
      tripsDesc:'保存した旅はまだありません。まずPlannerで旅の流れを作ってみましょう。',
      backPlan:'計画へ戻る'
    },
    zhhant: {
      pillPlanner:'Planner', pillMagazine:'城市誌', pillTrips:'收藏',
      dock:['計劃','城市誌','收藏'],
      navMagazine:'城市誌', navTrips:'收藏',
      heroTitle:'先感受城市，<br>再開始旅行。',
      heroDesc:'先讀城市的氣氛，再接到真正能走的旅行節奏。',
      startBtn:'從這座城市開始', magBtn:'閱讀城市誌',
      guideTitle:'先看城市，用範例抓住感覺，再接成你的旅行',
      guideDesc:'從容易理解的城市開始，將喜歡的節奏變成自己的行程。',
      plannerTitle:'建立你的旅行節奏',
      plannerDesc:'選擇城市與節奏後，整理成先讀得懂的旅行路線。',
      generate:'用這個節奏開始',
      magazineTitle:'先感受城市，再選擇旅行',
      magazineDesc:'城市誌是進入城市氣氛、好走街區與範例路線的入口。',
      tripsTitle:'重新打開收藏的旅行',
      tripsDesc:'還沒有收藏的旅行。先在 Planner 建立一個旅行節奏。',
      backPlan:'回到計劃'
    }
  };

  function norm(raw){
    raw = String(raw || '').trim().toLowerCase();
    if (raw === 'kr' || raw === 'ko-kr') return 'ko';
    if (raw === 'jp' || raw === 'ja-jp') return 'ja';
    if (raw === 'zh' || raw === 'zh-tw' || raw.indexOf('繁') >= 0) return 'zhhant';
    return COPY[raw] ? raw : 'ko';
  }
  function set(el, html){ if (el && html != null) el.innerHTML = html; }
  function page(){
    return (document.body && document.body.getAttribute('data-page')) || 'planner';
  }
  function currentPillText(c){
    var p = page();
    if (p === 'magazine') return c.pillMagazine;
    if (p === 'trips' || p === 'my-trips') return c.pillTrips;
    return c.pillPlanner;
  }

  function removeStrayTopText(){
    Array.prototype.slice.call(document.body.childNodes).forEach(function(n){
      if (n.nodeType !== 3) return;
      var t = n.textContent || '';
      if (t.indexOf('Magazine') >= 0 || t.indexOf('보관함') >= 0) n.textContent = '';
    });
    document.querySelectorAll('body > a, body > nav:not(.v225-bottom-dock), body > .nav-actions:not(.v226-clean-nav)').forEach(function(el){
      if (el.closest('header')) return;
      var txt = (el.textContent || '').replace(/\s+/g,'');
      if (txt === 'Magazine보관함' || txt === 'Magazine' || txt === '보관함') el.remove();
    });
  }

  function apply(lang){
    lang = norm(lang);
    var c = COPY[lang];
    document.documentElement.lang = lang === 'zhhant' ? 'zh-Hant' : lang;
    document.documentElement.setAttribute('data-lang', lang);
    if (document.body) document.body.setAttribute('data-lang', lang);

    removeStrayTopText();

    set(document.querySelector('.v226-page-pill'), currentPillText(c));
    set(document.querySelector('.v225-hero .section-title'), c.heroTitle);
    set(document.querySelector('.v225-hero .section-desc'), c.heroDesc);
    set(document.querySelector('.v225-hero .primary-btn'), c.startBtn);
    set(document.querySelector('.v225-hero .secondary-btn'), c.magBtn);

    set(document.querySelector('.v225-guide .section-title'), c.guideTitle);
    set(document.querySelector('.v225-guide .section-desc'), c.guideDesc);
    set(document.querySelector('.v225-planner-section .section-title'), c.plannerTitle);
    set(document.querySelector('.v225-planner-section .section-desc'), c.plannerDesc);
    set(document.getElementById('submitBtn'), c.generate);

    set(document.querySelector('body[data-page="magazine"] .section-title'), c.magazineTitle);
    set(document.querySelector('body[data-page="magazine"] .section-desc'), c.magazineDesc);
    set(document.querySelector('body[data-page="trips"] .section-title'), c.tripsTitle);
    set(document.querySelector('body[data-page="trips"] .section-desc'), c.tripsDesc);
    set(document.querySelector('body[data-page="trips"] .primary-btn'), c.backPlan);

    document.querySelectorAll('.nav-actions a, .v226-clean-nav a').forEach(function(a){
      var href = a.getAttribute('href') || '';
      if (href.indexOf('magazine') >= 0) a.textContent = c.navMagazine;
      if (href.indexOf('my-trips') >= 0) a.textContent = c.navTrips;
    });

    document.querySelectorAll('.v225-bottom-dock a').forEach(function(a, i){
      var span = a.querySelector('span');
      var small = a.querySelector('small');
      if (span) span.textContent = ['P','M','T'][i] || '';
      if (small) small.textContent = c.dock[i] || '';
      a.classList.remove('is-active');
      var p = page();
      if ((p === 'planner' && i === 0) || (p === 'magazine' && i === 1) || ((p === 'trips' || p === 'my-trips') && i === 2)) a.classList.add('is-active');
    });

    document.querySelectorAll('.lang-btn').forEach(function(btn){
      var b = norm(btn.getAttribute('data-lang') || btn.textContent);
      btn.classList.toggle('active', b === lang);
      btn.classList.toggle('is-active', b === lang);
      btn.setAttribute('aria-pressed', b === lang ? 'true' : 'false');
    });

    try { localStorage.setItem('ryokoplan:lang', lang); } catch(e){}
  }

  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    apply(btn.getAttribute('data-lang') || btn.textContent);
  }, true);

  window.ryokoSetLanguage = apply;
  window.setRyokoplanLanguage = apply;
  window.applyLanguage = apply;

  function init(){
    var saved = 'ko';
    try { saved = localStorage.getItem('ryokoplan:lang') || 'ko'; } catch(e){}
    apply(saved);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('pageshow', init);
  setTimeout(init, 200);
})();
