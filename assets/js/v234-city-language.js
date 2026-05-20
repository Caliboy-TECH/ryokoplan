
(function(){
  if(window.__ryokoV234CityLanguage) return;
  window.__ryokoV234CityLanguage = true;

  var CITY = {
    japan: ['Tokyo','Kyoto','Osaka','Fukuoka','Sapporo','Okinawa'],
    korea: ['Seoul','Busan','Jeju','Gyeongju'],
    other: ['Custom']
  };

  var L = {
    ko:{
      country:'국가 선택', city:'도시 선택', custom:'기타 도시 직접 입력',
      countries:{japan:'일본', korea:'한국', other:'기타'},
      customOption:'직접 입력',
      customPlaceholder:'예: Taipei, Hong Kong, Macau',
      duration:[['1박 2일','1박 2일'],['2박 3일','2박 3일'],['3박 4일','3박 4일'],['4박 5일','4박 5일']],
      companion:[['solo','혼자'],['couple','커플'],['family','가족'],['friends','친구']],
      style:[['sightseeing','관광 위주'],['food','맛집 위주'],['photo','감성/사진'],['slow','여유롭게'],['shopping','쇼핑'],['hidden','숨은 장소']]
    },
    en:{
      country:'Country', city:'City', custom:'Enter another city',
      countries:{japan:'Japan', korea:'Korea', other:'Other'},
      customOption:'Enter manually',
      customPlaceholder:'e.g. Taipei, Hong Kong, Macau',
      duration:[['1n2d','1 night 2 days'],['2n3d','2 nights 3 days'],['3n4d','3 nights 4 days'],['4n5d','4 nights 5 days']],
      companion:[['solo','Solo'],['couple','Couple'],['family','Family'],['friends','Friends']],
      style:[['sightseeing','Sightseeing'],['food','Food-first'],['photo','Photo/mood'],['slow','Relaxed'],['shopping','Shopping'],['hidden','Hidden spots']]
    },
    ja:{
      country:'国を選択', city:'都市を選択', custom:'その他の都市を入力',
      countries:{japan:'日本', korea:'韓国', other:'その他'},
      customOption:'直接入力',
      customPlaceholder:'例: Taipei, Hong Kong, Macau',
      duration:[['1n2d','1泊2日'],['2n3d','2泊3日'],['3n4d','3泊4日'],['4n5d','4泊5日']],
      companion:[['solo','一人'],['couple','カップル'],['family','家族'],['friends','友達']],
      style:[['sightseeing','観光中心'],['food','グルメ中心'],['photo','写真・雰囲気'],['slow','ゆっくり'],['shopping','ショッピング'],['hidden','穴場']]
    },
    zhhant:{
      country:'選擇國家', city:'選擇城市', custom:'輸入其他城市',
      countries:{japan:'日本', korea:'韓國', other:'其他'},
      customOption:'手動輸入',
      customPlaceholder:'例：Taipei, Hong Kong, Macau',
      duration:[['1n2d','1晚2天'],['2n3d','2晚3天'],['3n4d','3晚4天'],['4n5d','4晚5天']],
      companion:[['solo','一個人'],['couple','情侶'],['family','家人'],['friends','朋友']],
      style:[['sightseeing','觀光為主'],['food','美食為主'],['photo','拍照/氛圍'],['slow','放鬆慢遊'],['shopping','購物'],['hidden','隱藏景點']]
    }
  };


  var ALIAS = {
    '오키나와':'okinawa','沖縄':'okinawa','okinawa':'okinawa',
    '오사카':'osaka','大阪':'osaka','osaka':'osaka',
    '교토':'kyoto','京都':'kyoto','kyoto':'kyoto',
    '도쿄':'tokyo','東京':'tokyo','tokyo':'tokyo',
    '후쿠오카':'fukuoka','福岡':'fukuoka','fukuoka':'fukuoka',
    '삿포로':'sapporo','札幌':'sapporo','sapporo':'sapporo',
    '서울':'seoul','ソウル':'seoul','seoul':'seoul',
    '부산':'busan','釜山':'busan','busan':'busan',
    '제주':'jeju','済州':'jeju','濟州':'jeju','jeju':'jeju',
    '경주':'gyeongju','慶州':'gyeongju','gyeongju':'gyeongju'
  };

  var PACKS = {
    tokyo:['Tokyo','시부야·오모테산도·다이칸야마처럼 관광지와 로컬 동선이 겹치는 축을 중심으로 잡습니다.','라멘/츠케멘 후보','오모테산도 로스터리','시부야 스카이·다이칸야마'],
    kyoto:['Kyoto','기온·히가시야마·가모강처럼 조용한 시간대가 중요한 축을 먼저 잡습니다.','소바/오반자이 후보','말차 찻집','기온·난젠지·철학의 길'],
    osaka:['Osaka','난바·신사이바시·우메다를 너무 넓히지 않고 먹거리 중심으로 압축합니다.','오코노미야키/쿠시카츠 후보','호리에 카페','도톤보리·나카자키초'],
    fukuoka:['Fukuoka','하카타·텐진·나카스가 가까워 짧은 일정에서도 먹거리와 산책이 잘 이어집니다.','라멘/모츠나베 후보','텐진 카페','오호리공원·나카스'],
    sapporo:['Sapporo','넓은 거리와 음식 동선을 같이 잡아야 피로가 줄어듭니다.','스프카레/징기스칸 후보','오도리 카페','오도리공원·스스키노'],
    okinawa:['Okinawa','렌터카 이동과 쉬는 시간을 먼저 잡고 바다·카페·식사를 이어야 편합니다.','오키나와 소바 후보','바다 전망 카페','아메리칸빌리지·해안도로'],
    seoul:['Seoul','서촌·성수·을지로처럼 동네마다 다른 속도를 중심으로 잡습니다.','국밥/칼국수/한식 후보','서촌·성수 카페','경복궁·을지로·한강'],
    busan:['Busan','해안과 시장, 저녁 야경을 한 축으로 묶으면 이동 피로가 줄어듭니다.','돼지국밥/밀면 후보','광안리 카페','광안리·영도·남포동'],
    jeju:['Jeju','동쪽/서쪽을 한 번에 욕심내지 않고 해안 드라이브와 카페 시간을 분리합니다.','고기국수/해산물 후보','해안 카페','성산·애월·함덕'],
    gyeongju:['Gyeongju','유적과 카페, 밤 산책이 가까운 구간을 중심으로 느리게 잡습니다.','한식 정식 후보','황리단길 카페','첨성대·동궁과 월지']
  };

  function id(x){ return document.getElementById(x); }
  function q(s){ return document.querySelector(s); }
  function norm(raw){
    raw = String(raw || '').trim().toLowerCase();
    if(raw === 'kr' || raw === 'ko-kr') return 'ko';
    if(raw === 'jp' || raw === 'ja-jp') return 'ja';
    if(raw === 'zh' || raw === 'zh-tw' || raw.indexOf('繁') >= 0) return 'zhhant';
    return L[raw] ? raw : 'ko';
  }
  function lang(){
    try { return norm(localStorage.getItem('ryokoplan:lang') || document.documentElement.getAttribute('data-lang') || 'ko'); }
    catch(e){ return 'ko'; }
  }
  function setLabel(el, text){
    if(!el) return;
    var nodes = Array.prototype.slice.call(el.childNodes);
    nodes.forEach(function(n){
      if(n.nodeType === 3 && n.textContent.trim()) n.textContent = text + ' ';
    });
  }
  function opt(select, pairs, selectedValue){
    if(!select) return;
    var previous = selectedValue || select.value || (pairs[0] && pairs[0][0]);
    select.innerHTML = pairs.map(function(p){
      return '<option value="'+p[0]+'" '+(p[0]===previous?'selected':'')+'>'+p[1]+'</option>';
    }).join('');
    if(!select.value && pairs.length) select.value = pairs[0][0];
  }
  function cityName(){
    var cs = id('citySelect');
    var custom = id('customCity');
    if(cs && cs.value === 'Custom') return (custom && custom.value.trim()) || 'Tokyo';
    return (cs && cs.value) || (id('destination') && id('destination').value) || 'Tokyo';
  }
  function syncDestination(){
    var dest = id('destination');
    if(dest) dest.value = cityName();
  }
  function renderCities(keep){
    var country = id('countrySelect');
    var city = id('citySelect');
    if(!country || !city) return;
    var l = L[lang()];
    var list = CITY[country.value] || CITY.japan;
    var previous = keep || city.value || (country.value === 'japan' ? 'Tokyo' : country.value === 'korea' ? 'Seoul' : 'Custom');
    city.innerHTML = list.map(function(name){
      var label = name === 'Custom' ? l.customOption : name;
      return '<option value="'+name+'" '+(name===previous?'selected':'')+'>'+label+'</option>';
    }).join('');
    if(!city.value) city.value = list[0];
    var wrap = q('.v234-custom-city');
    if(wrap) wrap.style.display = city.value === 'Custom' ? 'grid' : 'none';
    syncDestination();
  }
  function applyOptions(){
    var l = L[lang()];
    setLabel(q('[data-v234-label="country"]'), l.country);
    setLabel(q('[data-v234-label="city"]'), l.city);
    setLabel(q('[data-v234-label="custom"]'), l.custom);
    if(id('customCity')) id('customCity').placeholder = l.customPlaceholder;
    opt(id('countrySelect'), [['japan',l.countries.japan],['korea',l.countries.korea],['other',l.countries.other]]);
    renderCities();
    opt(id('duration'), l.duration);
    opt(id('companion'), l.companion);
    opt(id('style'), l.style);
    syncDestination();
  }

  function packFor(city){
    var key = String(city || '').trim().toLowerCase();
    var aliasKey = ALIAS[key] || key;
    if(PACKS[aliasKey]) return PACKS[aliasKey];
    for(var k in PACKS){ if(aliasKey.indexOf(k) >= 0 || key.indexOf(k) >= 0) return PACKS[k]; }
    return [city || 'Custom city','관광지만 찍지 않고 동네의 리듬과 식사, 카페 휴식을 함께 잡습니다.','현지식 점심 후보','동선 중간 카페','대표 볼거리와 산책 축'];
  }

  function overlay(){
    var o = id('v225GenerateOverlay');
    if(o) return o;
    o = document.createElement('div');
    o.id = 'v225GenerateOverlay';
    o.innerHTML = '<div class="v225-generate-card"><div class="v225-spinner"></div><strong>여행 흐름을 만들고 있어요</strong><p>당신을 위해 골목골목 살펴보는 중이에요.</p><small>5초 남았어요</small></div>';
    document.body.appendChild(o);
    return o;
  }

  function timeline(t,k,title,body){ return '<article class="v229-timeline-card"><div class="v229-time">'+t+'</div><div><span>'+k+'</span><strong>'+title+'</strong><p>'+body+'</p></div></article>'; }
  function pick(title,items,desc){ return '<article class="v229-pick-card"><span>'+title+'</span><ul>'+items.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><p>'+desc+'</p></article>'; }
  function note(title,body){ return '<article><strong>'+title+'</strong><p>'+body+'</p></article>'; }

  function buildResult(){
    syncDestination();
    var old = id('v225Result'); if(old) old.remove();
    var city = cityName();
    try { city = sessionStorage.getItem('ryokoplan:selectedCity') || city; } catch(e){}
    var c = packFor(city);
    var duration = id('duration') ? id('duration').options[id('duration').selectedIndex].text : '';
    var companion = id('companion') ? id('companion').options[id('companion').selectedIndex].text : '';
    var style = id('style') ? id('style').options[id('style').selectedIndex].text : '';
    var local = id('localMode') ? id('localMode').checked : true;

    var sec = document.createElement('section');
    sec.id = 'v225Result';
    sec.className = 'v225-result v229-result-upgraded v230-local-result';
    sec.innerHTML =
      '<div class="v225-result-cover v229-result-cover"><span>Route ready</span><h2>'+c[0]+' 여행 흐름이 준비됐어요</h2><p>'+[duration, companion, style].filter(Boolean).join(' · ')+' 기준으로, 맛집·카페·볼거리까지 이어지는 하루 흐름입니다.</p><div class="v229-result-tags"><b>'+(local?'현지인 모드 ON':'첫 방문 모드')+'</b><b>맛집 후보</b><b>카페/산책</b><b>비 오는 날 대안</b></div></div>'+
      '<div class="v229-local-mode"><div><span>Local mode</span><strong>'+(local?'관광지만 찍지 않고, 동네의 리듬을 먼저 잡습니다.':'대표 장소와 쉬운 이동을 우선합니다.')+'</strong><p>'+c[1]+'</p></div></div>'+
      '<div class="v229-timeline">'+
        timeline('09:30','Morning','도시의 첫 인상','숙소나 중심역에서 가까운 구간부터 시작해 도시 분위기를 먼저 엽니다.')+
        timeline('12:00','Lunch',c[2],'점심은 이동을 줄일 수 있는 축 안에서 먼저 고르고, 주변 산책으로 오후를 이어갑니다.')+
        timeline('14:00','Afternoon',c[4],'대표 장소 하나와 주변 골목을 묶어 너무 넓게 퍼지지 않게 봅니다.')+
        timeline('16:00','Cafe',c[3],'오후에는 다음 목적지로 가는 길에 쉬기 좋은 카페를 넣습니다.')+
        timeline('19:00','Evening','저녁 식사와 복귀 동선','밤에는 식사와 복귀가 끊기지 않는 역세권에서 마무리합니다.')+
      '</div>'+
      '<div class="v229-picks-grid">'+
        pick('맛집 후보',[c[2],'예약 가능한 로컬 식당','역에서 너무 멀지 않은 점심 후보'],'Tabelog/리뷰 플랫폼에서 많이 찾는 타입의 후보입니다. 실제 영업시간·휴무·예약은 방문 전 확인하세요.')+
        pick('카페 후보',[c[3],'동선 중간에 쉬기 좋은 카페','비 오는 날 대체 가능한 실내 카페'],'사진용보다 쉬는 타이밍과 다음 이동이 자연스러운 위치를 우선합니다.')+
        pick('볼거리 후보',[c[4],'도시의 분위기가 빨리 보이는 산책 축','저녁까지 이어지는 가까운 구간'],'처음 방문자가 도시의 성격을 빨리 느끼기 좋은 장소입니다.')+
      '</div>'+
      '<div class="v229-editorial-notes">'+
        note('왜 이 흐름이 좋아요','먹고, 쉬고, 보는 흐름이 한 축 안에서 이어져 이동 피로가 적습니다.')+
        note('비가 오면','야외 산책을 줄이고 카페·상점·실내 볼거리 중심으로 압축하세요.')+
        note('더 천천히 가려면','오후 볼거리 하나를 빼고 점심 주변 동네에 오래 머무르는 편이 좋습니다.')+
        note('하나만 바꾸면','저녁 장소는 숙소 복귀가 쉬운 역 주변으로 바꾸면 전체 피로도가 내려갑니다.')+
      '</div>';

    (id('plannerResult') || q('main')).prepend(sec);
    sec.scrollIntoView({behavior:'smooth', block:'start'});
    setTimeout(function(){
      try { if(window.__ryokoV231BookingHandoff) window.dispatchEvent(new Event('pageshow')); } catch(e){}
    }, 80);
  }

  document.addEventListener('change', function(e){
    if(e.target && e.target.id === 'countrySelect') renderCities();
    if(e.target && e.target.id === 'citySelect') renderCities(e.target.value);
    if(e.target && e.target.id === 'customCity') syncDestination();
  }, true);
  document.addEventListener('input', function(e){
    if(e.target && e.target.id === 'customCity') syncDestination();
  }, true);


  // v235 city lock: keep selected city synchronized before any click handler can read stale Tokyo.
  function lockCurrentCity(){
    syncDestination();
    var dest = id('destination');
    try { sessionStorage.setItem('ryokoplan:selectedCity', cityName()); } catch(e){}
    if(dest) dest.setAttribute('data-v235-locked-city', cityName());
  }
  document.addEventListener('pointerdown', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('#submitBtn,.v225-generate-btn') : null;
    if(!btn) return;
    lockCurrentCity();
  }, true);
  window.__ryokoV235CityLock = true;

  // Last loaded hard override: prevents older handlers from generating Tokyo fallback.
  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('#submitBtn,.v225-generate-btn') : null;
    if(!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    syncDestination();
    overlay().classList.add('is-visible');
    setTimeout(function(){
      buildResult();
      var o = id('v225GenerateOverlay');
      if(o) o.classList.remove('is-visible');
      try { document.dispatchEvent(new Event('ryoko:v234-result')); } catch(err){}
    }, 5200);
  }, true);

  function init(){ applyOptions(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('pageshow', init);
})();
