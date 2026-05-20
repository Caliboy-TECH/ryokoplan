
(function(){
  if (window.__ryokoV231LanguageBookingFix) return;
  window.__ryokoV231LanguageBookingFix = true;

  var TEXT = {
    ko:{
      dock:['계획','매거진','보관'], page:{planner:'Planner', magazine:'Magazine', trips:'보관함'},
      heroTitle:'도시를 느끼고,<br>여행을 시작하세요.',
      heroDesc:'도시의 분위기를 먼저 느끼고, 자연스럽게 걸어볼 수 있는 여행 흐름으로 이어가세요.',
      startBtn:'이 도시부터 시작', magBtn:'매거진 보기',
      guideKicker:'여행 시작하기',
      guideTitle:'도시를 보고, 샘플로 감을 잡고, 여행으로 이어가세요',
      guideDesc:'처음 가기 좋은 도시부터 천천히 읽어보고, 마음에 드는 흐름을 내 일정으로 바꿔보세요.',
      info:[
        ['도시 먼저 보기','도시의 분위기와 걷기 좋은 축을 먼저 확인합니다.'],
        ['샘플로 감 잡기','좋은 일정이 어떤 흐름인지 바로 확인합니다.'],
        ['내 여행으로 잇기','마음에 드는 도시와 무드를 그대로 이어갈 수 있습니다.']
      ],
      plannerTitle:'내 여행 흐름 만들기',
      plannerDesc:'도시와 리듬을 고르면, 바로 읽을 수 있는 여행 흐름으로 정리합니다.',
      labels:['어디로 가나요?','여행 기간','누구와 함께 가나요?','어떤 여행을 원하나요?'],
      generate:'이 리듬으로 시작하기',
      localStrong:'현지인 모드',
      localSmall:'유명 관광지만 찍지 않고, 로컬 맛집·카페·골목 리듬을 더 반영합니다.',
      magazineTitle:'도시를 먼저 느끼고, 여행을 고르세요',
      magazineDesc:'도시의 분위기, 걷기 좋은 동네, 샘플 루트로 이어지는 입구입니다.',
      cityBtn:'도시 보기',
      tripsTitle:'저장한 여행을 다시 여는 곳',
      tripsDesc:'아직 저장된 여행이 없어요. 플래너에서 먼저 여행 흐름을 만들어보세요.',
      backPlan:'계획으로 돌아가기'
    },
    en:{
      dock:['Plan','Magazine','Saved'], page:{planner:'Planner', magazine:'Magazine', trips:'Saved'},
      heroTitle:'Feel the city,<br>then start the trip.',
      heroDesc:'Start with the mood of the city, then turn it into a route you can actually walk.',
      startBtn:'Start with this city', magBtn:'Open magazine',
      guideKicker:'How to start',
      guideTitle:'Read the city, preview a sample, then build your trip',
      guideDesc:'Begin with cities that are easy to read, then turn a rhythm you like into your own plan.',
      info:[
        ['Read the city first','See the city mood and the most walkable axis before planning.'],
        ['Preview a sample','Check what a good route actually feels like.'],
        ['Turn it into your trip','Carry the city and mood into your own itinerary.']
      ],
      plannerTitle:'Build your travel flow',
      plannerDesc:'Choose a city and rhythm. Ryokoplan turns it into a route you can read first.',
      labels:['Where are you going?','Trip length','Who are you going with?','What kind of trip do you want?'],
      generate:'Start with this rhythm',
      localStrong:'Local mode',
      localSmall:'Go beyond famous spots and reflect local food, cafés, and neighborhood rhythm.',
      magazineTitle:'Feel the city first, then choose the trip',
      magazineDesc:'Magazine is the entry point into city mood, walkable neighborhoods, and sample routes.',
      cityBtn:'View city',
      tripsTitle:'Reopen your saved trips',
      tripsDesc:'No saved trips yet. Start by building a travel flow in Planner.',
      backPlan:'Back to Planner'
    },
    ja:{
      dock:['計画','マガジン','保存'], page:{planner:'Planner', magazine:'マガジン', trips:'保存'},
      heroTitle:'街を感じて、<br>旅を始めよう。',
      heroDesc:'まず街の空気を感じて、実際に歩ける旅の流れにつなげます。',
      startBtn:'この街から始める', magBtn:'マガジンを見る',
      guideKicker:'旅の始め方',
      guideTitle:'街を見て、サンプルで感覚をつかみ、旅につなげる',
      guideDesc:'初めてでも読みやすい街から見て、気に入った流れを自分の予定に変えましょう。',
      info:[
        ['まず街を見る','街の空気と歩きやすい軸を先に確認します。'],
        ['サンプルで感覚をつかむ','良い日程がどんな流れかすぐ確認できます。'],
        ['自分の旅につなげる','気に入った街とムードを自分の予定に変えられます。']
      ],
      plannerTitle:'自分の旅の流れを作る',
      plannerDesc:'街とリズムを選ぶと、読みやすい旅の流れに整えます。',
      labels:['どこへ行きますか？','旅行期間','誰と行きますか？','どんな旅にしたいですか？'],
      generate:'このリズムで始める',
      localStrong:'ローカルモード',
      localSmall:'有名観光地だけでなく、地元の食事・カフェ・街歩きのリズムを反映します。',
      magazineTitle:'まず街を感じて、旅を選ぶ',
      magazineDesc:'マガジンは街の空気、歩きやすいエリア、サンプルルートへの入口です。',
      cityBtn:'街を見る',
      tripsTitle:'保存した旅をもう一度開く',
      tripsDesc:'保存した旅はまだありません。まずPlannerで旅の流れを作ってみましょう。',
      backPlan:'計画へ戻る'
    },
    zhhant:{
      dock:['計劃','城市誌','收藏'], page:{planner:'Planner', magazine:'城市誌', trips:'收藏'},
      heroTitle:'先感受城市，<br>再開始旅行。',
      heroDesc:'先讀城市的氣氛，再接到真正能走的旅行節奏。',
      startBtn:'從這座城市開始', magBtn:'閱讀城市誌',
      guideKicker:'如何開始',
      guideTitle:'先看城市，用範例抓住感覺，再接成你的旅行',
      guideDesc:'從容易理解的城市開始，將喜歡的節奏變成自己的行程。',
      info:[
        ['先看城市','先確認城市氣氛與最適合步行的軸線。'],
        ['用範例抓感覺','先看好的行程節奏到底長什麼樣。'],
        ['接成你的旅行','把喜歡的城市與氛圍變成自己的路線。']
      ],
      plannerTitle:'建立你的旅行節奏',
      plannerDesc:'選擇城市與節奏後，整理成先讀得懂的旅行路線。',
      labels:['想去哪裡？','旅行天數','和誰一起去？','想要哪種旅行？'],
      generate:'用這個節奏開始',
      localStrong:'在地模式',
      localSmall:'不只打卡知名景點，也反映在地餐廳、咖啡與街區節奏。',
      magazineTitle:'先感受城市，再選擇旅行',
      magazineDesc:'城市誌是進入城市氣氛、好走街區與範例路線的入口。',
      cityBtn:'查看城市',
      tripsTitle:'重新打開收藏的旅行',
      tripsDesc:'還沒有收藏的旅行。先在 Planner 建立一個旅行節奏。',
      backPlan:'回到計劃'
    }
  };

  function norm(raw){
    raw = String(raw || '').trim().toLowerCase();
    if(raw === 'kr' || raw === 'ko-kr') return 'ko';
    if(raw === 'jp' || raw === 'ja-jp') return 'ja';
    if(raw === 'zh' || raw === 'zh-tw' || raw.indexOf('繁') >= 0) return 'zhhant';
    return TEXT[raw] ? raw : 'ko';
  }
  function set(el, html){ if(el && html != null) el.innerHTML = html; }
  function page(){ return (document.body && document.body.getAttribute('data-page')) || 'planner'; }

  function setLabel(controlId, text){
    var el = document.getElementById(controlId);
    if(!el) return;
    var label = el.closest('label');
    if(!label) return;
    Array.prototype.slice.call(label.childNodes).forEach(function(n){
      if(n.nodeType === 3 && n.textContent.trim()) n.textContent = text + ' ';
    });
  }

  function apply(raw){
    var lang = norm(raw);
    var t = TEXT[lang];
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'zhhant' ? 'zh-Hant' : lang;
    if(document.body) document.body.setAttribute('data-lang', lang);
    try{ localStorage.setItem('ryokoplan:lang', lang); }catch(e){}

    set(document.querySelector('.v226-page-pill'), t.page[page()] || t.page.planner);

    set(document.querySelector('.v225-hero .section-title'), t.heroTitle);
    set(document.querySelector('.v225-hero .section-desc'), t.heroDesc);
    set(document.querySelector('.v225-hero .primary-btn'), t.startBtn);
    set(document.querySelector('.v225-hero .secondary-btn'), t.magBtn);

    set(document.querySelector('.v225-guide .eyebrow'), t.guideKicker);
    set(document.querySelector('.v225-guide .section-title'), t.guideTitle);
    set(document.querySelector('.v225-guide .section-desc'), t.guideDesc);

    document.querySelectorAll('.v225-info-grid article').forEach(function(card, i){
      if(!t.info[i]) return;
      set(card.querySelector('strong'), t.info[i][0]);
      set(card.querySelector('p'), t.info[i][1]);
    });

    set(document.querySelector('.v225-planner-section .section-title'), t.plannerTitle);
    set(document.querySelector('.v225-planner-section .section-desc'), t.plannerDesc);
    setLabel('destination', t.labels[0]);
    setLabel('duration', t.labels[1]);
    setLabel('companion', t.labels[2]);
    setLabel('style', t.labels[3]);
    set(document.getElementById('submitBtn'), t.generate);
    set(document.querySelector('.v230-local-toggle strong'), t.localStrong);
    set(document.querySelector('.v230-local-toggle small'), t.localSmall);

    set(document.querySelector('body[data-page="magazine"] .section-title'), t.magazineTitle);
    set(document.querySelector('body[data-page="magazine"] .section-desc'), t.magazineDesc);
    document.querySelectorAll('body[data-page="magazine"] .v225-mag-card a').forEach(function(a){ a.textContent = t.cityBtn; });

    set(document.querySelector('body[data-page="trips"] .section-title'), t.tripsTitle);
    set(document.querySelector('body[data-page="trips"] .section-desc'), t.tripsDesc);
    set(document.querySelector('body[data-page="trips"] .primary-btn'), t.backPlan);

    document.querySelectorAll('.v225-bottom-dock a').forEach(function(a, i){
      var span = a.querySelector('span'), small = a.querySelector('small');
      if(span) span.textContent = ['P','M','T'][i] || '';
      if(small) small.textContent = t.dock[i] || '';
      a.classList.remove('is-active');
      var p = page();
      if((p === 'planner' && i === 0) || (p === 'magazine' && i === 1) || ((p === 'trips' || p === 'my-trips') && i === 2)) a.classList.add('is-active');
    });

    document.querySelectorAll('.lang-btn').forEach(function(btn){
      var b = norm(btn.getAttribute('data-lang') || btn.textContent);
      btn.classList.toggle('active', b === lang);
      btn.classList.toggle('is-active', b === lang);
      btn.setAttribute('aria-pressed', b === lang ? 'true' : 'false');
    });
  }

  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
    if(!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var lang = norm(btn.getAttribute('data-lang') || btn.textContent);
    try{ localStorage.setItem('ryokoplan:lang', lang); }catch(err){}
    apply(lang);
    setTimeout(function(){ window.location.reload(); }, 80);
  }, true);

  window.ryokoV231ApplyLanguage = apply;
  window.ryokoSetLanguage = apply;
  window.setRyokoplanLanguage = apply;
  window.applyLanguage = apply;

  function init(){
    var lang='ko';
    try{ lang = localStorage.getItem('ryokoplan:lang') || 'ko'; }catch(e){}
    apply(lang);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('pageshow', init);
})();
