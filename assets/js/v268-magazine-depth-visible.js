(function(){
  if(window.__ryokoV268MagazineDepthVisible) return;
  window.__ryokoV268MagazineDepthVisible = true;
  const KO = ['Seoul','Busan','Jeju','Gyeongju'];
  const FEATURED = {
    Tokyo:{
      mood:'도쿄는 하나의 도시라기보다 서로 다른 속도의 동네들이 붙어 있는 도시입니다.',
      best:'처음 방문하지만 랜드마크 체크보다 도시 분위기를 남기고 싶은 사람.',
      source:'SNS에서 반복되는 시부야·오모테산도·다이칸야마 흐름을, 지도 이동감에 맞춰 압축했습니다.',
      first:'Shibuya → Omotesando → Daikanyama → Ebisu',
      firstText:'전망은 하나만 고정하고, 쇼핑 거리와 조용한 서점/카페 동네를 이어서 속도를 낮춥니다.',
      returning:'Yanaka / Kiyosumi / Kuramae처럼 낮은 동네로 바꾸면 두 번째 도쿄가 됩니다.',
      rain:'비가 오면 오모테산도·시부야 실내 상점, 백화점 식품관, 카페 중심으로 줄입니다.',
      night:'에비스나 나카메구로처럼 숙소 복귀가 쉬운 저녁 축으로 끝냅니다.',
      skip:'아사쿠사, 시부야, 신주쿠, 오다이바를 하루에 전부 넣는 동선.',
      save:'도쿄는 한 동네를 먼저 읽고, 다음 동네로 넘어갈 때 가장 선명해집니다.'
    },
    Seoul:{
      mood:'서울은 한 도시 안에 서로 다른 속도의 동네가 겹쳐 있는 도시입니다.',
      best:'궁궐, 골목, 카페, 밤거리를 한 번에 느끼되 과한 이동은 피하고 싶은 사람.',
      source:'서촌·을지로·성수처럼 SNS에서 반복되는 동네를 실제 이동 피로 기준으로 다시 묶었습니다.',
      first:'Seochon → Gyeongbokgung → Euljiro',
      firstText:'낮에는 서촌과 궁궐 주변을 천천히 보고, 저녁은 을지로의 오래된 밀도로 넘깁니다.',
      returning:'성수와 서울숲, 한강 쪽으로 바꾸면 더 현재적인 서울이 보입니다.',
      rain:'비가 오면 궁궐 산책을 줄이고 미술관, 광화문 실내 공간, 카페 중심으로 바꿉니다.',
      night:'을지로, 한강, 성수 중 하나만 고르면 밤 흐름이 과해지지 않습니다.',
      skip:'강남, 홍대, 북촌, 성수를 하루에 모두 넣는 동선.',
      save:'서울은 도시 전체보다 오늘 걸을 동네의 속도를 먼저 정해야 합니다.'
    },
    Kyoto:{
      mood:'교토는 많이 찍기보다 시간대를 잘 고를 때 훨씬 좋아지는 도시입니다.',
      best:'사원 체크리스트보다 조용한 골목, 찻집, 강변 산책이 더 중요한 사람.',
      source:'기온·히가시야마·난젠지·가모강처럼 반복되는 축을 시간대와 혼잡도 기준으로 다시 정리했습니다.',
      first:'Gion → Higashiyama → Nanzenji → Kamo River',
      firstText:'오전에는 골목과 사원, 오후에는 찻집, 저녁에는 강변으로 템포를 낮춥니다.',
      returning:'아라시야마 대신 조용한 사원, 작은 미술관, 가모강 북쪽으로 방향을 틀 수 있습니다.',
      rain:'비가 오면 사원 이동을 줄이고 찻집, 작은 미술관, 백화점 식품관을 섞습니다.',
      night:'가모강 주변에서 긴 이동 없이 산책과 저녁을 마무리합니다.',
      skip:'유명 사원 4개 이상을 하루에 넣는 체크리스트식 동선.',
      save:'교토는 덜 넣을수록 더 오래 남습니다.'
    }
  };
  function enc(s){return encodeURIComponent(String(s||''));}
  function readBase(){try{return JSON.parse(document.getElementById('v241CityData').textContent||'{}')}catch(e){return {}}}
  function isKorea(city){return KO.indexOf(city)>=0;}
  function linkFood(city,q){
    if(isKorea(city)) return '<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' '+q)+'">Google</a><a target="_blank" rel="noopener" href="https://map.naver.com/p/search/'+enc(city+' '+q)+'">Naver</a>';
    return '<a target="_blank" rel="noopener" href="https://tabelog.com/en/rstLst/?SrtT=rt&sw='+enc(city+' '+q)+'">Tabelog</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' '+q)+'">Google</a>';
  }
  function map(city,q){return '<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' '+q)+'">Google Maps</a>';}
  function pick(title,items,city,q,type){
    return '<article class="v268-pick"><span>'+title+'</span><strong>'+title+'</strong><ul>'+((items||[]).map(x=>'<li>'+x+'</li>').join(''))+'</ul><div>'+(type==='food'?linkFood(city,q):map(city,q))+'</div></article>';
  }
  function fallback(city,base){
    return {mood:(base&&base.local)||city+'의 도시 리듬을 가볍게 읽고 시작합니다.',best:'짧은 일정에서 이동 피로를 줄이고 싶은 사람.',source:'지도 이동감과 대표 동네를 기준으로 압축했습니다.',first:(base.days&&base.days[0]&&base.days[0][1])||city+' route',firstText:(base.days&&base.days[0]&&base.days[0][2])||'대표 동네를 중심으로 하루를 가볍게 묶습니다.',returning:'두 번째 방문이라면 대표 명소보다 한 동네를 더 느리게 보는 편이 좋습니다.',rain:(base&&base.rain)||'비가 오면 긴 야외 이동을 줄이고 카페와 실내 공간으로 접습니다.',night:'저녁은 숙소 복귀가 쉬운 권역 안에서 끝냅니다.',skip:'하루에 너무 많은 권역을 넣는 동선.',save:'좋은 여행은 장소 수보다 흐름이 먼저입니다.'};
  }
  function affiliate(city){return '<section class="v268-detail-affiliate"><span>Next step</span><strong>'+city+' 여행 준비 이어가기</strong><div><a href="https://klook.tpx.lu/bu9IjVkI?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=klook" target="_blank" rel="noopener">액티비티·입장권</a><a href="https://yesim.tpx.lu/YNhcLPhP?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=yesim" target="_blank" rel="noopener">eSIM 준비</a><a href="https://kiwitaxi.tpx.lu/9awuodNT?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=kiwitaxi" target="_blank" rel="noopener">공항 픽업·택시</a><a href="https://aviasales.tpx.lu/hY8yglmr?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=aviasales" target="_blank" rel="noopener">항공권 찾기</a></div></section>';}
  function render(city){
    const all = readBase();
    const base = all[city] || {};
    const d = FEATURED[city] || fallback(city,base);
    const days = (base.days||[]).map(x=>'<article><span>'+x[0]+'</span><strong>'+x[1]+'</strong><p>'+x[2]+'</p></article>').join('');
    const box = document.getElementById('cityDetail'); if(!box) return;
    box.innerHTML = '<span class="v268-visible-label">Expanded 2026 city note</span><div class="v268-detail-cover"><span>'+(base.tag||'City note')+'</span><h2>'+city+' city note</h2><p>'+d.mood+'</p><blockquote>'+d.best+'</blockquote><div><a class="primary-btn" href="../index.html?city='+enc(city)+'">이 도시로 플랜 만들기</a><a class="secondary-btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' travel route')+'">지도에서 보기</a></div></div>'+
    '<section class="v268-signal-strip"><article><span>City mood</span><strong>도시의 첫인상</strong><p>'+d.mood+'</p></article><article><span>SNS signal</span><strong>요즘 반복되는 흐름</strong><p>'+d.source+'</p></article><article><span>Best for</span><strong>이런 여행자에게</strong><p>'+d.best+'</p></article></section>'+
    '<section class="v268-route-panels"><article class="v268-route-card"><span>First-time route</span><strong>'+d.first+'</strong><p>'+d.firstText+'</p></article><article class="v268-route-card"><span>Return-trip route</span><strong>두 번째 방문이라면</strong><p>'+d.returning+'</p></article></section>'+
    '<section class="v268-timeline">'+days+'</section>'+
    '<section class="v268-route-panels"><article class="v268-route-card"><span>Rainy-day route</span><strong>비가 오면 이렇게 접기</strong><p>'+d.rain+'</p></article><article class="v268-route-card"><span>Night rhythm</span><strong>밤 흐름</strong><p>'+d.night+'</p></article></section>'+
    '<section class="v268-skip-save"><article><span>Skip</span><strong>처음부터 욕심내지 말 것</strong><p>'+d.skip+'</p></article><article><span>Save</span><strong>저장할 한 줄</strong><p>'+d.save+'</p></article></section>'+
    '<section class="v268-pick-grid">'+pick('Food picks',base.eat,city,'best food restaurant','food')+pick('Places to read',base.see,city,'must visit','map')+pick('Cafe / walk',base.cafe,city,'cafe neighborhood','map')+'</section>'+affiliate(city);
    box.hidden = false;
    box.scrollIntoView({behavior:'smooth',block:'start'});
    try{sessionStorage.setItem('ryokoplan:magCity',city)}catch(e){}
  }
  document.addEventListener('click',function(e){const b=e.target.closest&&e.target.closest('[data-open-city]'); if(!b) return; e.preventDefault(); render(b.getAttribute('data-open-city'));},true);
  document.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ') return; const b=e.target.closest&&e.target.closest('[data-open-city]'); if(!b) return; e.preventDefault(); render(b.getAttribute('data-open-city'));});
})();
