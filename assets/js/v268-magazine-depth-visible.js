(function(){
  // v270: magazine editorial polish + full city notes.
  if(window.__ryokoV270MagazineEditorialPolish) return;
  window.__ryokoV270MagazineEditorialPolish = true;

  const KO = ['Seoul','Busan','Jeju','Gyeongju'];
  const CITY_DATA = {
    Tokyo:{
      tag:'v269 full city note',
      days:[
        ['Day 1','Shibuya → Omotesando → Ebisu','시부야에서 도시 밀도를 먼저 보고, 오모테산도 건축 산책 후 에비스에서 저녁을 잡습니다.'],
        ['Day 2','Daikanyama → Nakameguro → Kuramae','다이칸야마와 나카메구로로 속도를 낮추고, 두 번째 도쿄 느낌은 구라마에로 넘깁니다.'],
        ['Day 3','Tsukiji / Ginza → Airport flow','츠키지나 긴자에서 짧게 먹고, 쇼핑과 공항 이동이 쉬운 방향으로 마무리합니다.']
      ],
      eat:['라멘/츠케멘','돈카츠 런치','야키토리 또는 이자카야'],
      see:['Shibuya Sky','Omotesando architecture','Daikanyama T-SITE'],
      cafe:['Omotesando roastery','Daikanyama quiet cafe','Nakameguro riverside cafe']
    },
    Kyoto:{
      tag:'v269 slow city note',
      days:[
        ['Day 1','Gion → Higashiyama → Kamo River','기온과 히가시야마 골목을 먼저 보고, 저녁은 가모강 주변에서 가볍게 마무리합니다.'],
        ['Day 2','Nanzenji → Philosopher’s Path → Tea house','난젠지와 철학의 길을 느리게 걷고, 오후는 찻집으로 접습니다.'],
        ['Day 3','Nishiki Market → Station area','니시키시장과 교토역 주변을 가볍게 보고 이동 전 여유를 남깁니다.']
      ],
      eat:['소바/우동','오반자이 정식','유도후 또는 교토식 코스'],
      see:['Gion alleys','Nanzenji','Kamo River'],
      cafe:['Matcha dessert tea house','Kamo River cafe','Higashiyama quiet cafe']
    },
    Seoul:{
      tag:'v269 neighborhood note',
      days:[
        ['Day 1','Seochon → Gyeongbokgung → Euljiro','서촌 골목과 궁궐 주변을 보고, 저녁은 을지로 노포나 바에서 마무리합니다.'],
        ['Day 2','Seongsu → Seoul Forest → Han River','성수 카페와 서울숲을 보고, 저녁엔 한강이나 성수 식당으로 이어갑니다.'],
        ['Day 3','Gwanghwamun → Local lunch','광화문 주변과 한식 점심으로 가볍게 마무리합니다.']
      ],
      eat:['국밥/칼국수','한식 백반','을지로 노포'],
      see:['Gyeongbokgung','Seochon alleys','Euljiro / Han River'],
      cafe:['Seochon hanok cafe','Seongsu roastery','Gwanghwamun quiet cafe']
    },
    Osaka:{
      tag:'v269 food-led city note',
      days:[
        ['Day 1','Namba → Dotonbori → Hozenji Yokocho','난바에서 시작해 도톤보리와 호젠지요코초를 먹거리 중심으로 봅니다.'],
        ['Day 2','Umeda → Nakazakicho → Shinsekai','우메다 전망과 나카자키초 카페, 저녁은 신세카이 쿠시카츠 축으로 이어갑니다.'],
        ['Day 3','Kuromon Market → Shinsaibashi','쿠로몬시장과 신사이바시를 가볍게 보고 쇼핑/공항 이동으로 마무리합니다.']
      ],
      eat:['오코노미야키','쿠시카츠','타코야키/라멘'],
      see:['Dotonbori','Hozenji Yokocho','Umeda Sky Building'],
      cafe:['Horie cafe','Nakazakicho cafe','Namba dessert cafe']
    },
    Fukuoka:{
      tag:'v269 compact city note',
      days:[
        ['Day 1','Hakata → Tenjin → Nakasu','하카타 도착 후 텐진으로 이동하고, 저녁은 나카스 야타이나 모츠나베로 잡습니다.'],
        ['Day 2','Ohori Park → Daimyo → Yatai','오호리공원 산책과 다이묘 카페, 밤에는 야타이 분위기를 봅니다.'],
        ['Day 3','Hakata ramen → Station shopping','하카타 라멘과 역 주변 쇼핑으로 짧게 마무리합니다.']
      ],
      eat:['하카타 라멘','모츠나베','멘타이코/야타이'],
      see:['Ohori Park','Tenjin underground mall','Nakasu yatai'],
      cafe:['Daimyo cafe','Tenjin cafe','Ohori Park cafe']
    },
    Sapporo:{
      tag:'v269 north food note',
      days:[
        ['Day 1','Sapporo Station → Odori → Susukino','역 주변에서 몸을 풀고 오도리공원, 저녁은 스스키노 음식 축으로 잡습니다.'],
        ['Day 2','Nijo Market → Maruyama → Mt. Moiwa','아침 시장, 마루야마 산책, 저녁 전망 순서로 북쪽 도시의 속도를 낮춥니다.'],
        ['Day 3','Cafe / shopping → Airport flow','날씨에 따라 카페와 쇼핑을 짧게 잡고 신치토세 공항 이동 여유를 남깁니다.']
      ],
      eat:['스프카레','징기스칸','해산물 덮밥'],
      see:['Odori Park','Nijo Market','Mt. Moiwa'],
      cafe:['Maruyama cafe','Odori cafe','Sapporo Station cafe']
    },
    Okinawa:{
      tag:'v269 island pace note',
      days:[
        ['Day 1','Naha → Kokusai Street → Harbor dinner','도착일은 나하 안에서 짧게 움직이고, 저녁은 이동 적은 권역에서 끝냅니다.'],
        ['Day 2','Coastal drive → Cafe → Beach sunset','해안도로, 카페, 선셋을 한 방향으로 묶어 섬 이동 피로를 줄입니다.'],
        ['Day 3','Market → Airport flow','시장과 가벼운 식사 후 공항 이동 시간을 넉넉히 남깁니다.']
      ],
      eat:['오키나와 소바','타코라이스','아구 돼지'],
      see:['Kokusai Street','Coastal road','Beach sunset'],
      cafe:['Ocean-view cafe','Naha coffee shop','Harbor cafe']
    },
    Busan:{
      tag:'v269 coastal rhythm note',
      days:[
        ['Day 1','Gwangalli → Millak → Night view','광안리 바다를 먼저 보고 민락 쪽 식사, 밤 풍경까지 같은 권역에서 끝냅니다.'],
        ['Day 2','Yeongdo → Huinnyeoul → Nampo','영도 흰여울길과 카페를 보고, 저녁은 남포나 자갈치 쪽으로 넘깁니다.'],
        ['Day 3','Haeundae / Centum → Station flow','해운대나 센텀을 짧게 보고 부산역 또는 공항 이동으로 정리합니다.']
      ],
      eat:['돼지국밥','밀면','해산물/회'],
      see:['Gwangalli Beach','Yeongdo','Nampo / Jagalchi'],
      cafe:['Yeongdo ocean cafe','Gwangalli cafe','Jeonpo cafe']
    },
    Jeju:{
      tag:'v269 slow island note',
      days:[
        ['Day 1','Aewol → Coastal cafe → West sunset','서쪽 해안과 카페를 묶고, 해 지는 시간까지 이동을 줄입니다.'],
        ['Day 2','Seongsan → Forest / Oreum → Local dinner','동쪽은 성산과 오름, 숲길 중 하나를 골라 과한 운전을 피합니다.'],
        ['Day 3','Market → Airport flow','동문시장이나 공항 근처 식사로 짧게 마무리합니다.']
      ],
      eat:['고기국수','흑돼지','갈치/해산물'],
      see:['Aewol coast','Seongsan Ilchulbong','Oreum trail'],
      cafe:['Aewol ocean cafe','Seogwipo cafe','Forest cafe']
    },
    Gyeongju:{
      tag:'v269 heritage walk note',
      days:[
        ['Day 1','Hwangnidan-gil → Cheomseongdae → Wolji night','황리단길에서 시작해 첨성대와 동궁과 월지 야경까지 걷기 좋은 축으로 묶습니다.'],
        ['Day 2','Bulguksa → Bomun → Cafe','불국사를 오전에 보고, 보문단지와 카페로 템포를 낮춥니다.'],
        ['Day 3','Museum / local lunch → Station flow','국립경주박물관이나 로컬 점심 후 이동 전 여유를 남깁니다.']
      ],
      eat:['경주 한정식','쌈밥','교리김밥/황남빵'],
      see:['Cheomseongdae','Donggung and Wolji','Bulguksa'],
      cafe:['Hwangnidan-gil cafe','Bomun cafe','Hanok cafe']
    }
  };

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
    Osaka:{
      mood:'오사카는 명소보다 먹는 순서가 먼저 잡혀야 편해지는 도시입니다.',
      best:'짧은 일정에서 음식, 거리, 밤 분위기를 무리 없이 이어가고 싶은 사람.',
      source:'난바·도톤보리·우메다·신세카이를 식사 시간과 걷는 피로 기준으로 다시 묶었습니다.',
      first:'Namba → Dotonbori → Hozenji Yokocho',
      firstText:'도착일에는 멀리 벌리지 않고 난바 안에서 먹고 걷고 분위기를 잡습니다.',
      returning:'나카자키초, 호리에, 텐마 쪽으로 바꾸면 더 로컬한 오사카가 됩니다.',
      rain:'비가 오면 지하상가, 백화점 식품관, 난바 파크스 중심으로 접습니다.',
      night:'도톤보리보다 호젠지요코초나 텐마처럼 작게 이어지는 밤이 덜 피곤합니다.',
      skip:'교토, 나라, 고베를 오사카 하루 안에 다 끼워 넣는 동선.',
      save:'오사카는 많이 보는 도시보다 잘 먹는 도시입니다.'
    },
    Fukuoka:{
      mood:'후쿠오카는 작아서 좋은 도시지만, 작다고 아무렇게나 움직이면 매력이 흐려집니다.',
      best:'2박 3일 안에 음식, 공원, 야타이 분위기를 가볍게 잡고 싶은 사람.',
      source:'하카타·텐진·오호리·나카스를 짧은 이동 반경과 식사 리듬 기준으로 압축했습니다.',
      first:'Hakata → Tenjin → Nakasu',
      firstText:'하카타 도착 후 텐진으로 넘어가고, 저녁은 나카스 야타이나 모츠나베로 잡습니다.',
      returning:'이토시마나 다자이후를 넣되, 하루에 하나만 선택하는 편이 좋습니다.',
      rain:'비가 오면 텐진 지하상가, 백화점, 카페 중심으로 쉽게 접을 수 있습니다.',
      night:'나카스는 분위기만 보고, 숙소 복귀가 쉬운 시간에 끝내는 편이 좋습니다.',
      skip:'작은 도시라고 체크리스트를 너무 많이 넣는 일정.',
      save:'후쿠오카는 작게 움직일수록 만족도가 올라갑니다.'
    },
    Sapporo:{
      mood:'삿포로는 거리보다 날씨와 식사 시간이 일정을 결정하는 북쪽 도시입니다.',
      best:'겨울 풍경, 음식, 야경을 보고 싶지만 추위와 이동 피로를 줄이고 싶은 사람.',
      source:'오도리·스스키노·마루야마·모이와산을 날씨와 식사 흐름 기준으로 다시 묶었습니다.',
      first:'Sapporo Station → Odori → Susukino',
      firstText:'첫날은 역과 오도리 주변에서 몸을 풀고, 저녁은 스스키노 음식 축으로 끝냅니다.',
      returning:'오타루나 조잔케이를 넣을 수 있지만, 하루에 하나만 잡아야 여유가 남습니다.',
      rain:'눈이나 비가 오면 지하도, 백화점, 카페, 수프카레 식사 중심으로 접습니다.',
      night:'모이와산 전망은 날씨가 좋을 때만 고정하고, 아니면 스스키노 저녁으로 바꿉니다.',
      skip:'겨울에 야외 동선을 길게 이어 붙이는 일정.',
      save:'삿포로는 음식과 날씨를 먼저 읽어야 편합니다.'
    },
    Okinawa:{
      mood:'오키나와는 바다보다 이동 피로를 먼저 계산해야 하는 섬입니다.',
      best:'해안도로와 카페, 바다 시간을 느리게 남기고 싶은 사람.',
      source:'나하·해안도로·선셋 카페 흐름을 렌터카 이동 시간 기준으로 다시 정리했습니다.',
      first:'Naha → Kokusai Street → Harbor dinner',
      firstText:'도착일은 나하 안에서 짧게 움직이고, 섬 이동은 다음 날 한 방향으로 몰아줍니다.',
      returning:'북부 드라이브나 작은 해변을 넣되, 하루 전체를 그 방향으로 비워야 좋습니다.',
      rain:'비가 오면 긴 해안 이동을 줄이고 카페, 시장, 호텔 근처 식사로 접습니다.',
      night:'밤 운전은 줄이고 숙소 근처나 나하 중심에서 끝내는 편이 안전합니다.',
      skip:'남부, 중부, 북부를 하루에 모두 보는 드라이브.',
      save:'오키나와는 덜 움직일수록 더 섬처럼 느껴집니다.'
    },
    Busan:{
      mood:'부산은 바다, 시장, 언덕 동네가 한 도시 안에서 다른 속도로 움직입니다.',
      best:'광안리, 영도, 남포를 보고 싶지만 이동이 과해지는 걸 피하고 싶은 사람.',
      source:'광안리·영도·남포·해운대를 바다 조망과 식사 흐름 기준으로 나눴습니다.',
      first:'Gwangalli → Millak → Night view',
      firstText:'첫날은 광안리에서 바다와 저녁을 같은 권역에 묶어 피로를 줄입니다.',
      returning:'전포, 초량, 영도 안쪽처럼 바다보다 동네 결을 보는 방향으로 바꿀 수 있습니다.',
      rain:'비가 오면 카페, 시장, 센텀 실내 공간 중심으로 접는 게 좋습니다.',
      night:'광안리 야경은 강하지만, 영도나 남포까지 밤에 무리하게 잇지 않는 편이 좋습니다.',
      skip:'해운대, 광안리, 영도, 감천을 하루에 모두 넣는 동선.',
      save:'부산은 바다 하나를 고정하고 움직여야 덜 흩어집니다.'
    },
    Jeju:{
      mood:'제주는 관광지가 많아서 어려운 게 아니라, 동서남북을 한 번에 섞어서 피곤해집니다.',
      best:'렌터카 여행에서 운전 피로를 줄이고, 바다와 카페 시간을 남기고 싶은 사람.',
      source:'애월·성산·오름·시장 흐름을 방향별 이동 시간 기준으로 다시 정리했습니다.',
      first:'Aewol coast → Ocean cafe → West sunset',
      firstText:'서쪽을 잡은 날은 서쪽 안에서 바다, 카페, 저녁을 끝내는 편이 좋습니다.',
      returning:'동쪽 오름이나 숲길을 고르면 그날은 동쪽만 천천히 보는 구성이 좋습니다.',
      rain:'비가 오면 오름과 해안도로를 줄이고 숲 카페, 시장, 실내 전시로 접습니다.',
      night:'밤에는 장거리 운전을 줄이고 숙소 근처 식사로 마무리합니다.',
      skip:'애월, 성산, 서귀포를 하루에 모두 넣는 렌터카 루트.',
      save:'제주는 한 방향을 포기할 때 여행이 좋아집니다.'
    },
    Gyeongju:{
      mood:'경주는 유적을 많이 찍는 도시가 아니라, 낮과 밤의 속도가 달라지는 도시입니다.',
      best:'역사 분위기, 한옥 골목, 밤 산책을 가볍게 묶고 싶은 사람.',
      source:'황리단길·첨성대·동궁과 월지·불국사를 걷기 피로와 시간대 기준으로 다시 나눴습니다.',
      first:'Hwangnidan-gil → Cheomseongdae → Wolji night',
      firstText:'낮에는 황리단길과 첨성대, 밤에는 동궁과 월지를 남겨야 기억이 선명해집니다.',
      returning:'보문이나 불국사를 넣는 날은 시내 산책과 분리하는 편이 좋습니다.',
      rain:'비가 오면 박물관, 한옥 카페, 짧은 식사 동선으로 접습니다.',
      night:'동궁과 월지는 밤에 강하므로 낮 일정은 과하게 채우지 않는 편이 좋습니다.',
      skip:'불국사와 시내 야경과 황리단길을 시간 계산 없이 한 번에 묶는 일정.',
      save:'경주는 밤 산책까지 남겨야 완성됩니다.'
    }
  };

  const enc = (s)=>encodeURIComponent(String(s||''));
  const escapeHtml = (s)=>String(s||'').replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

  function readBase(){
    try{
      const node = document.getElementById('v241CityData');
      return node ? JSON.parse(node.textContent||'{}') : {};
    }catch(e){ return {}; }
  }
  function mergeBase(city){
    const fromPage = readBase()[city] || {};
    const internal = CITY_DATA[city] || {};
    return Object.assign({}, internal, fromPage, {
      days: (internal.days || fromPage.days || []),
      eat: (internal.eat || fromPage.eat || []),
      see: (internal.see || fromPage.see || []),
      cafe: (internal.cafe || fromPage.cafe || [])
    });
  }
  function isKorea(city){ return KO.indexOf(city) >= 0; }
  function linkFood(city,q){
    if(isKorea(city)){
      return '<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' '+q)+'">Google</a><a target="_blank" rel="noopener" href="https://map.naver.com/p/search/'+enc(city+' '+q)+'">Naver</a>';
    }
    return '<a target="_blank" rel="noopener" href="https://tabelog.com/en/rstLst/?SrtT=rt&sw='+enc(city+' '+q)+'">Tabelog</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' '+q)+'">Google</a>';
  }
  function map(city,q){ return '<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' '+q)+'">Google Maps</a>'; }
  function pick(title,items,city,q,type){
    return '<article class="v268-pick"><span>'+escapeHtml(title)+'</span><strong>'+escapeHtml(title)+'</strong><ul>'+((items||[]).map(x=>'<li>'+escapeHtml(x)+'</li>').join(''))+'</ul><div>'+(type==='food'?linkFood(city,q):map(city,q))+'</div></article>';
  }
  function affiliate(city){
    return '<section class="v268-detail-affiliate"><span>Partner links</span><strong>'+escapeHtml(city)+' 준비까지 바로 이어가기</strong><p style="margin:4px 0 6px;color:#5f6b78;line-height:1.6">이 도시 노트를 읽은 뒤 바로 필요한 것만 확인할 수 있게 연결했습니다.</p><div><a href="https://klook.tpx.lu/bu9IjVkI?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=klook_'+enc(city.toLowerCase())+'" target="_blank" rel="noopener">액티비티·입장권</a><a href="https://yesim.tpx.lu/YNhcLPhP?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=yesim_'+enc(city.toLowerCase())+'" target="_blank" rel="noopener">eSIM 준비</a><a href="https://kiwitaxi.tpx.lu/9awuodNT?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=kiwitaxi_'+enc(city.toLowerCase())+'" target="_blank" rel="noopener">공항 픽업·택시</a><a href="https://aviasales.tpx.lu/hY8yglmr?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=aviasales_'+enc(city.toLowerCase())+'" target="_blank" rel="noopener">항공권 찾기</a><a href="https://bikesbooking.tpx.lu/1CnmF6k2?utm_source=ryokoplan&utm_medium=magazine_detail&utm_campaign=bikesbooking_'+enc(city.toLowerCase())+'" target="_blank" rel="noopener">바이크·스쿠터</a></div></section>';
  }
  function fallback(city,base){
    return {
      mood:city+'의 도시 리듬을 가볍게 읽고 시작합니다.',
      best:'짧은 일정에서 이동 피로를 줄이고 싶은 사람.',
      source:'지도 이동감과 대표 동네를 기준으로 압축했습니다.',
      first:(base.days&&base.days[0]&&base.days[0][1])||city+' route',
      firstText:(base.days&&base.days[0]&&base.days[0][2])||'대표 동네를 중심으로 하루를 가볍게 묶습니다.',
      returning:'두 번째 방문이라면 대표 명소보다 한 동네를 더 느리게 보는 편이 좋습니다.',
      rain:'비가 오면 긴 야외 이동을 줄이고 카페와 실내 공간으로 접습니다.',
      night:'저녁은 숙소 복귀가 쉬운 권역 안에서 끝냅니다.',
      skip:'하루에 너무 많은 권역을 넣는 동선.',
      save:'좋은 여행은 장소 수보다 흐름이 먼저입니다.'
    };
  }

  function render(city){
    const base = mergeBase(city);
    const d = FEATURED[city] || fallback(city,base);
    const days = (base.days||[]).map(x=>'<article><span>'+escapeHtml(x[0])+'</span><strong>'+escapeHtml(x[1])+'</strong><p>'+escapeHtml(x[2])+'</p></article>').join('');
    const box = document.getElementById('cityDetail');
    if(!box) return;

    box.innerHTML =
      '<span class="v268-visible-label">v269 full magazine note</span>'+
      '<div class="v268-detail-cover"><span>'+escapeHtml(base.tag||'City note')+'</span><h2>'+escapeHtml(city)+' city note</h2><p>'+escapeHtml(d.mood)+'</p><blockquote>'+escapeHtml(d.best)+'</blockquote><div><a class="primary-btn" href="../index.html?city='+enc(city)+'">이 도시로 플랜 만들기</a><a class="secondary-btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/'+enc(city+' travel route')+'">지도에서 보기</a></div></div>'+
      '<section class="v268-signal-strip"><article><span>City mood</span><strong>도시의 첫인상</strong><p>'+escapeHtml(d.mood)+'</p></article><article><span>SNS signal</span><strong>요즘 반복되는 흐름</strong><p>'+escapeHtml(d.source)+'</p></article><article><span>Best for</span><strong>이런 여행자에게</strong><p>'+escapeHtml(d.best)+'</p></article></section>'+
      '<section class="v268-route-panels"><article class="v268-route-card"><span>First-time route</span><strong>'+escapeHtml(d.first)+'</strong><p>'+escapeHtml(d.firstText)+'</p></article><article class="v268-route-card"><span>Return-trip route</span><strong>두 번째 방문이라면</strong><p>'+escapeHtml(d.returning)+'</p></article></section>'+
      '<section class="v268-timeline">'+days+'</section>'+
      '<section class="v268-route-panels"><article class="v268-route-card"><span>Rainy-day route</span><strong>비가 오면 이렇게 접기</strong><p>'+escapeHtml(d.rain)+'</p></article><article class="v268-route-card"><span>Night rhythm</span><strong>밤 흐름</strong><p>'+escapeHtml(d.night)+'</p></article></section>'+
      '<section class="v268-skip-save"><article><span>Skip</span><strong>처음부터 욕심내지 말 것</strong><p>'+escapeHtml(d.skip)+'</p></article><article><span>Save</span><strong>저장할 한 줄</strong><p>'+escapeHtml(d.save)+'</p></article></section>'+
      '<section class="v268-pick-grid">'+pick('Food picks',base.eat,city,'best food restaurant','food')+pick('Places to read',base.see,city,'must visit','map')+pick('Cafe / walk',base.cafe,city,'cafe neighborhood','map')+'</section>'+
      affiliate(city);

    box.hidden = false;
    box.scrollIntoView({behavior:'smooth',block:'start'});
    try{ sessionStorage.setItem('ryokoplan:magCity', city); }catch(e){}
  }

  document.addEventListener('click',function(e){
    const b = e.target.closest && e.target.closest('[data-open-city]');
    if(!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    render(b.getAttribute('data-open-city'));
  },true);

  document.addEventListener('keydown',function(e){
    if(e.key !== 'Enter' && e.key !== ' ') return;
    const b = e.target.closest && e.target.closest('[data-open-city]');
    if(!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    render(b.getAttribute('data-open-city'));
  },true);
})();



(function(){
  if(window.__ryokoV270MagazineLayoutPolish) return;
  window.__ryokoV270MagazineLayoutPolish = true;

  function injectStyle(){
    if(document.getElementById('v270-magazine-polish-style')) return;
    const style = document.createElement('style');
    style.id = 'v270-magazine-polish-style';
    style.textContent = `
      body[data-page="magazine"] .v248-magazine-editorial{
        position:relative!important;
        margin-top:18px!important;
        padding:0!important;
        display:grid!important;
        gap:14px!important;
      }
      body[data-page="magazine"] .v248-editorial-cover.v270-notepad-cover{
        position:relative!important;
        overflow:hidden!important;
        min-height:360px!important;
        padding:20px!important;
        border-radius:34px!important;
        background:
          radial-gradient(circle at 88% 16%, rgba(255,138,92,.34), transparent 28%),
          linear-gradient(135deg, rgba(20,37,56,.98), rgba(31,63,93,.96))!important;
        box-shadow:0 28px 70px rgba(21,39,58,.22)!important;
        border:1px solid rgba(255,255,255,.12)!important;
        color:#fff!important;
      }
      body[data-page="magazine"] .v248-editorial-cover.v270-notepad-cover > img{
        position:absolute!important;
        inset:0!important;
        width:100%!important;
        height:100%!important;
        object-fit:cover!important;
        opacity:.22!important;
        filter:saturate(.88) contrast(1.08)!important;
      }
      body[data-page="magazine"] .v248-editorial-cover.v270-notepad-cover::after{
        content:""!important;
        position:absolute!important;
        inset:0!important;
        background:linear-gradient(90deg, rgba(12,22,34,.92) 0%, rgba(12,22,34,.75) 48%, rgba(12,22,34,.25) 100%)!important;
        pointer-events:none!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet{
        position:relative!important;
        z-index:2!important;
        max-width:520px!important;
        margin:4px 0 0!important;
        padding:20px 20px 18px!important;
        border-radius:26px!important;
        background:
          linear-gradient(#fffdf8 0 0) padding-box,
          linear-gradient(135deg, rgba(255,255,255,.42), rgba(255,138,92,.24)) border-box!important;
        border:1px solid transparent!important;
        color:#142334!important;
        box-shadow:0 22px 46px rgba(0,0,0,.22)!important;
        transform:rotate(-.5deg)!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet::before{
        content:""!important;
        position:absolute!important;
        left:0!important;
        top:0!important;
        bottom:0!important;
        width:6px!important;
        border-radius:26px 0 0 26px!important;
        background:#ef7d52!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet::after{
        content:""!important;
        position:absolute!important;
        left:22px!important;
        right:18px!important;
        top:74px!important;
        bottom:22px!important;
        background:repeating-linear-gradient(to bottom, rgba(31,63,93,.08) 0, rgba(31,63,93,.08) 1px, transparent 1px, transparent 31px)!important;
        pointer-events:none!important;
      }
      body[data-page="magazine"] .v270-note-label{
        display:inline-flex!important;
        align-items:center!important;
        gap:7px!important;
        margin:0 0 12px!important;
        padding:8px 11px!important;
        border-radius:999px!important;
        background:#fff2e9!important;
        color:#a95f3c!important;
        font-size:11px!important;
        font-weight:900!important;
        letter-spacing:.12em!important;
        text-transform:uppercase!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet h3{
        position:relative!important;
        z-index:1!important;
        margin:0 0 12px!important;
        color:#142334!important;
        font-size:clamp(30px,7vw,48px)!important;
        line-height:1.02!important;
        letter-spacing:-.06em!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet p,
      body[data-page="magazine"] .v270-notepad-sheet em{
        position:relative!important;
        z-index:1!important;
        display:block!important;
        color:#5d6875!important;
        line-height:1.78!important;
        letter-spacing:-.02em!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet p{
        margin:0 0 13px!important;
        font-size:15px!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet em{
        margin-top:13px!important;
        padding:12px 13px!important;
        border-radius:17px!important;
        background:#f4eee5!important;
        color:#1d3046!important;
        font-style:normal!important;
        font-weight:850!important;
      }
      body[data-page="magazine"] .v248-editorial-stack article{
        border-radius:26px!important;
        background:#fffaf3!important;
        border:1px solid rgba(225,214,199,.9)!important;
        box-shadow:0 14px 38px rgba(21,39,58,.06)!important;
      }
      body[data-page="magazine"] .v248-research-note{
        border-radius:28px!important;
        background:#fffdf8!important;
        border:1px solid rgba(225,214,199,.95)!important;
        box-shadow:0 14px 38px rgba(21,39,58,.06)!important;
      }
      body[data-page="magazine"] .v268-depth-board.v270-editorial-board{
        background:linear-gradient(135deg,#122235,#213f5c)!important;
      }
      body[data-page="magazine"] .v268-depth-board.v270-editorial-board .v268-depth-head h3{
        letter-spacing:-.06em!important;
      }
      body[data-page="magazine"] .v270-board-subnote{
        margin-top:10px!important;
        padding:12px 13px!important;
        border-radius:18px!important;
        background:rgba(255,255,255,.08)!important;
        border:1px solid rgba(255,255,255,.12)!important;
        color:rgba(255,255,255,.82)!important;
        line-height:1.6!important;
        font-size:14px!important;
      }
      body[data-page="magazine"] .v268-depth-card{
        transition:transform .18s ease, background .18s ease!important;
      }
      body[data-page="magazine"] .v268-depth-card:active{
        transform:scale(.99)!important;
      }
      @media(max-width:760px){
        body[data-page="magazine"] .v248-editorial-cover.v270-notepad-cover{
          min-height:390px!important;
          padding:17px!important;
          border-radius:30px!important;
        }
        body[data-page="magazine"] .v270-notepad-sheet{
          padding:18px 18px 16px!important;
          border-radius:24px!important;
        }
        body[data-page="magazine"] .v270-notepad-sheet::after{
          top:70px!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function polishHero(){
    const cover = document.querySelector('.v248-editorial-cover');
    if(cover && !cover.classList.contains('v270-notepad-cover')){
      const img = cover.querySelector('img');
      cover.classList.add('v270-notepad-cover');
      cover.innerHTML = '';
      if(img) cover.appendChild(img);
      const sheet = document.createElement('div');
      sheet.className = 'v270-notepad-sheet';
      sheet.innerHTML = `
        <span class="v270-note-label">Cover field note</span>
        <h3>Tokyo is easier when you stop treating it like one city.</h3>
        <p>첫 도쿄 여행이 피곤해지는 이유는 장소가 많아서가 아니라, 서로 다른 속도의 동네를 하루에 다 섞기 때문입니다.</p>
        <p>이 노트는 시부야의 밀도, 오모테산도의 정돈감, 다이칸야마의 느린 골목을 하나의 흐름으로 다시 읽습니다.</p>
        <em>Read: Shibuya → Omotesando → Daikanyama, not “everything in one day.”</em>
      `;
      cover.appendChild(sheet);
    }

    const board = document.querySelector('.v268-depth-board');
    if(board){
      board.classList.add('v270-editorial-board');
      const span = board.querySelector('.v268-depth-head span');
      const h3 = board.querySelector('.v268-depth-head h3');
      const p = board.querySelector('.v268-depth-head p');
      if(span) span.textContent = 'Editor’s field notes';
      if(h3) h3.textContent = '도시를 먼저 읽는 세 가지 방식';
      if(p) p.textContent = '업데이트 안내처럼 보이지 않도록, 매거진 안에서 바로 읽히는 도시 노트로 정리했습니다. 각 카드는 동네 리듬, 비 오는 날, 밤 흐름까지 이어지는 저장형 가이드입니다.';
      if(!board.querySelector('.v270-board-subnote')){
        const note = document.createElement('div');
        note.className = 'v270-board-subnote';
        note.textContent = '아래 도시 카드를 누르면 City mood / First-time route / Return-trip route / Rainy-day / Night rhythm / Skip & Save note까지 펼쳐집니다.';
        const head = board.querySelector('.v268-depth-head');
        if(head) head.appendChild(note);
      }
    }

    document.querySelectorAll('.v268-visible-label').forEach(el=>{
      if(el.textContent.includes('v269') || el.textContent.includes('full magazine')){
        el.textContent = 'Full city note';
      }
    });
  }

  function init(){
    injectStyle();
    polishHero();
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 300);
  setTimeout(init, 1200);
})();


(function(){
  if(window.__ryokoV271MagazineSizingPolish) return;
  window.__ryokoV271MagazineSizingPolish = true;

  function injectV271(){
    if(document.getElementById('v271-magazine-sizing-style')) return;
    const style = document.createElement('style');
    style.id = 'v271-magazine-sizing-style';
    style.textContent = `
      body[data-page="magazine"] .page.v241-magazine-page{
        padding-bottom:140px!important;
      }

      body[data-page="magazine"] .v248-editorial-cover.v270-notepad-cover{
        min-height:320px!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet{
        max-width:500px!important;
        padding:18px 18px 16px!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet h3{
        font-size:clamp(26px,6.2vw,42px)!important;
        line-height:1.03!important;
        margin-bottom:10px!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet p{
        font-size:14px!important;
        line-height:1.68!important;
        margin-bottom:10px!important;
      }
      body[data-page="magazine"] .v270-notepad-sheet em{
        margin-top:10px!important;
        padding:10px 12px!important;
        font-size:14px!important;
        line-height:1.45!important;
      }

      body[data-page="magazine"] .v248-editorial-stack{
        gap:12px!important;
      }
      body[data-page="magazine"] .v248-editorial-stack article{
        padding:16px 18px!important;
        border-radius:24px!important;
      }
      body[data-page="magazine"] .v248-editorial-stack article span{
        display:block!important;
        margin-bottom:8px!important;
        color:#a66643!important;
        font-size:13px!important;
        font-weight:800!important;
        letter-spacing:-.01em!important;
      }
      body[data-page="magazine"] .v248-editorial-stack article strong{
        display:block!important;
        font-size:20px!important;
        line-height:1.2!important;
        letter-spacing:-.04em!important;
        margin:0 0 10px!important;
      }
      body[data-page="magazine"] .v248-editorial-stack article p{
        margin:0!important;
        font-size:15px!important;
        line-height:1.58!important;
        color:#3f4f5f!important;
      }

      body[data-page="magazine"] .v248-research-note{
        padding:18px 18px 20px!important;
        border-radius:24px!important;
      }
      body[data-page="magazine"] .v248-research-note span{
        display:block!important;
        margin-bottom:8px!important;
      }
      body[data-page="magazine"] .v248-research-note h3{
        font-size:clamp(22px,6vw,34px)!important;
        line-height:1.18!important;
        margin:0 0 12px!important;
      }
      body[data-page="magazine"] .v248-research-note p{
        font-size:15px!important;
        line-height:1.7!important;
        margin:0!important;
      }

      body[data-page="magazine"] .v268-depth-board.v270-editorial-board{
        padding:18px!important;
        border-radius:26px!important;
      }
      body[data-page="magazine"] .v268-depth-board.v270-editorial-board .v268-depth-head h3{
        font-size:clamp(28px,6.8vw,42px)!important;
        line-height:1.06!important;
        margin-bottom:10px!important;
      }
      body[data-page="magazine"] .v268-depth-board.v270-editorial-board .v268-depth-head p,
      body[data-page="magazine"] .v270-board-subnote{
        font-size:14px!important;
        line-height:1.65!important;
      }

      @media(max-width:760px){
        body[data-page="magazine"] .v248-magazine-editorial{
          gap:12px!important;
        }
        body[data-page="magazine"] .v248-editorial-cover.v270-notepad-cover{
          min-height:286px!important;
          padding:15px!important;
          border-radius:28px!important;
        }
        body[data-page="magazine"] .v270-notepad-sheet{
          max-width:none!important;
          width:calc(100% - 8px)!important;
          margin:0!important;
          padding:16px 16px 14px!important;
          border-radius:22px!important;
        }
        body[data-page="magazine"] .v270-notepad-sheet::after{
          top:66px!important;
          left:18px!important;
          right:14px!important;
          bottom:18px!important;
        }
        body[data-page="magazine"] .v270-note-label{
          margin-bottom:10px!important;
          padding:7px 10px!important;
          font-size:10px!important;
        }
        body[data-page="magazine"] .v270-notepad-sheet h3{
          font-size:clamp(24px,8.2vw,34px)!important;
          line-height:1.04!important;
        }
        body[data-page="magazine"] .v270-notepad-sheet p,
        body[data-page="magazine"] .v270-notepad-sheet em{
          font-size:13.5px!important;
        }
        body[data-page="magazine"] .v248-editorial-stack article{
          padding:15px 16px!important;
        }
        body[data-page="magazine"] .v248-editorial-stack article strong{
          font-size:18px!important;
        }
        body[data-page="magazine"] .v248-editorial-stack article p{
          font-size:14px!important;
        }
        body[data-page="magazine"] .v248-research-note{
          padding:16px!important;
        }
        body[data-page="magazine"] .v248-research-note h3{
          font-size:clamp(20px,7.5vw,30px)!important;
        }
        body[data-page="magazine"] .v248-research-note p{
          font-size:14px!important;
        }
        body[data-page="magazine"] .v268-depth-board.v270-editorial-board{
          padding:16px!important;
          border-radius:24px!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function init(){ injectV271(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 300);
})();


(function(){
  if(window.__ryokoV272MagazineOverflowFix) return;
  window.__ryokoV272MagazineOverflowFix = true;

  function injectV272(){
    if(document.getElementById('v272-magazine-overflow-fix-style')) return;
    const style = document.createElement('style');
    style.id = 'v272-magazine-overflow-fix-style';
    style.textContent = `
      body[data-page="magazine"] .v248-editorial-stack,
      body[data-page="magazine"] .v248-research-note,
      body[data-page="magazine"] .v268-depth-board{
        width:100%!important;
        max-width:100%!important;
        box-sizing:border-box!important;
      }

      body[data-page="magazine"] .v248-editorial-stack{
        display:grid!important;
        grid-template-columns:1fr!important;
        gap:12px!important;
        margin-top:12px!important;
        overflow:visible!important;
      }

      body[data-page="magazine"] .v248-editorial-stack article{
        display:block!important;
        width:100%!important;
        max-width:100%!important;
        box-sizing:border-box!important;
        overflow:hidden!important;
        word-break:keep-all!important;
      }

      body[data-page="magazine"] .v248-editorial-stack article span,
      body[data-page="magazine"] .v248-editorial-stack article strong,
      body[data-page="magazine"] .v248-editorial-stack article p{
        display:block!important;
        width:100%!important;
        max-width:100%!important;
        box-sizing:border-box!important;
      }

      body[data-page="magazine"] .v248-editorial-stack article span{
        margin:0 0 8px!important;
      }

      body[data-page="magazine"] .v248-editorial-stack article strong{
        margin:0 0 10px!important;
        white-space:normal!important;
      }

      body[data-page="magazine"] .v248-editorial-stack article p{
        margin:0!important;
        white-space:normal!important;
      }

      body[data-page="magazine"] .v248-research-note{
        overflow:hidden!important;
      }

      body[data-page="magazine"] .v248-research-note span,
      body[data-page="magazine"] .v248-research-note h3,
      body[data-page="magazine"] .v248-research-note p{
        display:block!important;
        width:100%!important;
        max-width:100%!important;
        box-sizing:border-box!important;
      }

      body[data-page="magazine"] .v248-research-note h3{
        white-space:normal!important;
      }

      @media(max-width:760px){
        body[data-page="magazine"] .v241-city-section{
          overflow-x:hidden!important;
        }

        body[data-page="magazine"] .v248-editorial-stack{
          gap:10px!important;
          margin-top:10px!important;
        }

        body[data-page="magazine"] .v248-editorial-stack article{
          padding:14px 15px!important;
          border-radius:22px!important;
        }

        body[data-page="magazine"] .v248-editorial-stack article span{
          font-size:12px!important;
          line-height:1.25!important;
          margin-bottom:7px!important;
        }

        body[data-page="magazine"] .v248-editorial-stack article strong{
          font-size:17px!important;
          line-height:1.22!important;
          margin-bottom:9px!important;
        }

        body[data-page="magazine"] .v248-editorial-stack article p{
          font-size:14px!important;
          line-height:1.56!important;
        }

        body[data-page="magazine"] .v248-research-note{
          margin-top:10px!important;
          padding:15px!important;
          border-radius:22px!important;
        }

        body[data-page="magazine"] .v248-research-note span{
          font-size:12px!important;
          margin-bottom:7px!important;
        }

        body[data-page="magazine"] .v248-research-note h3{
          font-size:clamp(18px,6.4vw,27px)!important;
          line-height:1.22!important;
          margin-bottom:10px!important;
        }

        body[data-page="magazine"] .v248-research-note p{
          font-size:13.5px!important;
          line-height:1.62!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function init(){ injectV272(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 200);
})();


(function(){
  if(window.__ryokoV273MagazineConversionPanel) return;
  window.__ryokoV273MagazineConversionPanel = true;

  function injectV273(){
    if(document.getElementById('v273-magazine-conversion-style')) return;
    const style = document.createElement('style');
    style.id = 'v273-magazine-conversion-style';
    style.textContent = `
      body[data-page="magazine"] .v273-action-panel{
        margin:16px 0 18px!important;
        padding:18px!important;
        border-radius:28px!important;
        background:
          radial-gradient(circle at 100% 0%, rgba(255,138,92,.18), transparent 36%),
          linear-gradient(135deg,#fffdf8,#fff6ed)!important;
        border:1px solid rgba(225,214,199,.95)!important;
        box-shadow:0 18px 44px rgba(21,39,58,.08)!important;
      }
      body[data-page="magazine"] .v273-action-panel span{
        display:inline-flex!important;
        margin-bottom:8px!important;
        color:#b76642!important;
        font-size:11px!important;
        font-weight:900!important;
        letter-spacing:.12em!important;
        text-transform:uppercase!important;
      }
      body[data-page="magazine"] .v273-action-panel h3{
        margin:0 0 8px!important;
        color:#142334!important;
        font-size:clamp(24px,6vw,38px)!important;
        line-height:1.08!important;
        letter-spacing:-.055em!important;
      }
      body[data-page="magazine"] .v273-action-panel p{
        margin:0 0 14px!important;
        color:#5f6b78!important;
        line-height:1.62!important;
        font-size:14px!important;
      }
      body[data-page="magazine"] .v273-action-row{
        display:grid!important;
        grid-template-columns:1.2fr .8fr!important;
        gap:10px!important;
      }
      body[data-page="magazine"] .v273-action-row a{
        display:flex!important;
        align-items:center!important;
        justify-content:center!important;
        min-height:48px!important;
        padding:12px 14px!important;
        border-radius:18px!important;
        text-decoration:none!important;
        font-weight:900!important;
        letter-spacing:-.02em!important;
      }
      body[data-page="magazine"] .v273-action-row a:first-child{
        background:#f27445!important;
        color:#fff!important;
        box-shadow:0 14px 26px rgba(242,116,69,.22)!important;
      }
      body[data-page="magazine"] .v273-action-row a:last-child{
        background:#fff!important;
        color:#17283b!important;
        border:1px solid rgba(225,214,199,.95)!important;
      }
      body[data-page="magazine"] .v273-action-note{
        margin-top:12px!important;
        padding:11px 12px!important;
        border-radius:16px!important;
        background:rgba(23,40,59,.045)!important;
        color:#667380!important;
        font-size:13px!important;
        line-height:1.55!important;
      }
      body[data-page="magazine"] .v273-reading-next{
        margin:16px 0!important;
        display:grid!important;
        grid-template-columns:repeat(3,minmax(0,1fr))!important;
        gap:10px!important;
      }
      body[data-page="magazine"] .v273-reading-next article{
        padding:14px!important;
        border-radius:20px!important;
        background:#fffaf3!important;
        border:1px solid rgba(225,214,199,.9)!important;
      }
      body[data-page="magazine"] .v273-reading-next strong{
        display:block!important;
        margin-bottom:6px!important;
        color:#142334!important;
        font-size:15px!important;
        letter-spacing:-.025em!important;
      }
      body[data-page="magazine"] .v273-reading-next p{
        margin:0!important;
        color:#647180!important;
        font-size:13px!important;
        line-height:1.52!important;
      }

      @media(max-width:760px){
        body[data-page="magazine"] .v273-action-panel{
          padding:16px!important;
          border-radius:24px!important;
        }
        body[data-page="magazine"] .v273-action-panel h3{
          font-size:clamp(22px,7vw,30px)!important;
        }
        body[data-page="magazine"] .v273-action-row{
          grid-template-columns:1fr!important;
        }
        body[data-page="magazine"] .v273-reading-next{
          grid-template-columns:1fr!important;
          gap:8px!important;
        }
        body[data-page="magazine"] .v273-reading-next article{
          padding:13px!important;
          border-radius:18px!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function cityFromDetail(box){
    const h2 = box && box.querySelector('.v268-detail-cover h2');
    if(!h2) return '';
    return (h2.textContent || '').replace(/ city note/i,'').trim();
  }

  function addPanel(){
    injectV273();
    const box = document.getElementById('cityDetail');
    if(!box || box.hidden) return;
    if(box.querySelector('.v273-action-panel')) return;
    const city = cityFromDetail(box);
    if(!city) return;

    const panel = document.createElement('section');
    panel.className = 'v273-action-panel';
    panel.innerHTML = `
      <span>From magazine to planner</span>
      <h3>${city} 노트를 읽었다면, 이제 흐름으로 바꿔보세요.</h3>
      <p>매거진은 도시를 읽는 곳이고, 플래너는 그 리듬을 실제 일정으로 정리하는 곳입니다. 결과 화면에서 PDF city note로 저장하면 공유와 장기 보관이 가장 안정적입니다.</p>
      <div class="v273-action-row">
        <a href="../index.html?city=${encodeURIComponent(city)}&source=magazine">이 도시로 계획 만들기</a>
        <a href="../my-trips/index.html">보관함 보기</a>
      </div>
      <div class="v273-action-note">현재 보관함은 이 브라우저에 저장됩니다. 공유하거나 오래 보관하려면 플래너 결과에서 PDF city note를 저장하세요.</div>
    `;

    const next = document.createElement('section');
    next.className = 'v273-reading-next';
    next.innerHTML = `
      <article><strong>1. Read the rhythm</strong><p>먼저 도시가 어떤 속도로 움직이는지 확인합니다.</p></article>
      <article><strong>2. Build the route</strong><p>그 리듬을 기준으로 하루 흐름을 만듭니다.</p></article>
      <article><strong>3. Save the note</strong><p>PDF city note로 저장하고 공유합니다.</p></article>
    `;

    const afterCover = box.querySelector('.v268-signal-strip');
    if(afterCover){
      box.insertBefore(panel, afterCover);
      box.insertBefore(next, afterCover);
    }else{
      box.appendChild(panel);
      box.appendChild(next);
    }
  }

  function init(){
    injectV273();
    addPanel();
    const box = document.getElementById('cityDetail');
    if(box && !box.__v273Observer){
      const mo = new MutationObserver(function(){ setTimeout(addPanel, 0); });
      mo.observe(box,{childList:true,subtree:false});
      box.__v273Observer = mo;
    }
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  document.addEventListener('click',function(){ setTimeout(init, 80); },true);
  setTimeout(init,300);
})();
