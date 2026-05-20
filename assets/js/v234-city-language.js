
(function(){
  if(window.__ryokoV236CityResultPolish) return;
  window.__ryokoV236CityResultPolish = true;

  var CITY = {
    japan: ['Tokyo','Kyoto','Osaka','Fukuoka','Sapporo','Okinawa'],
    korea: ['Seoul','Busan','Jeju','Gyeongju'],
    other: ['Custom']
  };

  var LANG = {
    ko:{
      country:'국가 선택', city:'도시 선택', custom:'기타 도시 직접 입력',
      countries:{japan:'일본', korea:'한국', other:'기타'},
      customOption:'직접 입력',
      customPlaceholder:'예: Taipei, Hong Kong, Macau',
      duration:[['1n2d','1박 2일'],['2n3d','2박 3일'],['3n4d','3박 4일'],['4n5d','4박 5일']],
      companion:[['solo','혼자'],['couple','커플'],['family','가족'],['friends','친구']],
      style:[['sightseeing','관광 위주'],['food','맛집 위주'],['photo','감성/사진'],['slow','여유롭게'],['shopping','쇼핑'],['hidden','숨은 장소']],
      localStrong:'현지인 모드',
      localSmall:'유명 관광지만 찍지 않고, 로컬 맛집·카페·골목 리듬을 더 반영합니다.',
      generate:'이 리듬으로 시작하기',
      resultReady:'여행 흐름이 준비됐어요',
      routeReady:'경로 준비 완료',
      share:'친구에게 공유',
      save:'보관함에 저장',
      pdf:'PDF로 저장',
      tags:['현지인 모드 ON','맛집 후보','카페/산책','비 오는 날 대안'],
      localTitle:'관광지만 찍지 않고, 음식과 동네 리듬을 먼저 잡습니다.',
      foodCandidate:'맛집 후보',
      cafeCandidate:'카페 후보',
      sightCandidate:'볼거리 후보',
      notes:['왜 이 흐름이 좋아요','비가 오면','더 천천히 가려면','하나만 바꾸면']
    },
    en:{
      country:'Country', city:'City', custom:'Enter another city',
      countries:{japan:'Japan', korea:'Korea', other:'Other'},
      customOption:'Enter manually',
      customPlaceholder:'e.g. Taipei, Hong Kong, Macau',
      duration:[['1n2d','1 night 2 days'],['2n3d','2 nights 3 days'],['3n4d','3 nights 4 days'],['4n5d','4 nights 5 days']],
      companion:[['solo','Solo'],['couple','Couple'],['family','Family'],['friends','Friends']],
      style:[['sightseeing','Sightseeing'],['food','Food-first'],['photo','Photo/mood'],['slow','Relaxed'],['shopping','Shopping'],['hidden','Hidden spots']],
      localStrong:'Local mode',
      localSmall:'Go beyond famous spots and reflect local food, cafés, and neighborhood rhythm.',
      generate:'Start with this rhythm',
      resultReady:'trip flow is ready',
      routeReady:'Route ready',
      share:'Share with a friend',
      save:'Save to My Trips',
      pdf:'Save as PDF',
      tags:['Local mode ON','Food picks','Cafe/walk','Rainy-day option'],
      localTitle:'Start with food and neighborhood rhythm, not just landmark-hopping.',
      foodCandidate:'Food picks',
      cafeCandidate:'Cafe picks',
      sightCandidate:'Things to see',
      notes:['Why this route works','If it rains','If you want it slower','One thing to swap']
    },
    ja:{
      country:'国を選択', city:'都市を選択', custom:'その他の都市を入力',
      countries:{japan:'日本', korea:'韓国', other:'その他'},
      customOption:'直接入力',
      customPlaceholder:'例: Taipei, Hong Kong, Macau',
      duration:[['1n2d','1泊2日'],['2n3d','2泊3日'],['3n4d','3泊4日'],['4n5d','4泊5日']],
      companion:[['solo','一人'],['couple','カップル'],['family','家族'],['friends','友達']],
      style:[['sightseeing','観光中心'],['food','グルメ中心'],['photo','写真・雰囲気'],['slow','ゆっくり'],['shopping','ショッピング'],['hidden','穴場']],
      localStrong:'ローカルモード',
      localSmall:'有名観光地だけでなく、地元の食事・カフェ・街歩きのリズムを反映します。',
      generate:'このリズムで始める',
      resultReady:'旅行の流れができました',
      routeReady:'ルート準備完了',
      share:'友達に共有',
      save:'保存する',
      pdf:'PDFで保存',
      tags:['ローカルモードON','食事候補','カフェ/散歩','雨の日案'],
      localTitle:'観光地だけでなく、食事と街のリズムを先に決めます。',
      foodCandidate:'食事候補',
      cafeCandidate:'カフェ候補',
      sightCandidate:'見どころ',
      notes:['この流れがいい理由','雨の日は','ゆっくり行くなら','ひとつ変えるなら']
    },
    zhhant:{
      country:'選擇國家', city:'選擇城市', custom:'輸入其他城市',
      countries:{japan:'日本', korea:'韓國', other:'其他'},
      customOption:'手動輸入',
      customPlaceholder:'例：Taipei, Hong Kong, Macau',
      duration:[['1n2d','1晚2天'],['2n3d','2晚3天'],['3n4d','3晚4天'],['4n5d','4晚5天']],
      companion:[['solo','一個人'],['couple','情侶'],['family','家人'],['friends','朋友']],
      style:[['sightseeing','觀光為主'],['food','美食為主'],['photo','拍照/氛圍'],['slow','放鬆慢遊'],['shopping','購物'],['hidden','隱藏景點']],
      localStrong:'在地模式',
      localSmall:'不只打卡知名景點，也反映在地餐廳、咖啡與街區節奏。',
      generate:'用這個節奏開始',
      resultReady:'旅行節奏已準備好',
      routeReady:'路線準備完成',
      share:'分享給朋友',
      save:'存到收藏',
      pdf:'存成 PDF',
      tags:['在地模式 ON','美食候選','咖啡/散步','雨天備案'],
      localTitle:'不只跑景點，先抓住食物與街區的節奏。',
      foodCandidate:'美食候選',
      cafeCandidate:'咖啡候選',
      sightCandidate:'景點候選',
      notes:['為什麼這樣排','如果下雨','想慢一點的話','只換一個地方']
    }
  };

  var DATA = {
    tokyo:{
      name:'Tokyo',
      intro:'도쿄는 넓게 많이 찍기보다, 시부야·오모테산도·다이칸야마처럼 음식·카페·산책이 붙는 축을 잡을 때 훨씬 편합니다.',
      morning:['09:30','시부야 스카이 주변부터 시작','전망을 먼저 보거나 시부야 주변 골목으로 들어가 도시의 밀도를 가볍게 느낍니다.'],
      lunch:['12:00','라멘·츠케멘 또는 돈카츠 점심','Tabelog에서 자주 찾는 타입은 라멘/츠케멘, 돈카츠, 스시 런치입니다. 줄이 길 수 있어 점심을 먼저 고정하세요.'],
      afternoon:['14:00','오모테산도 건축 산책','브랜드 매장보다 건물, 쇼룸, 작은 골목을 보면서 걷는 편이 도쿄답습니다.'],
      cafe:['16:00','다이칸야마 또는 오모테산도 카페','로스터리 카페나 조용한 디저트 카페를 넣으면 저녁 전 체력이 회복됩니다.'],
      evening:['19:00','에비스 또는 신주쿠에서 저녁','야키토리, 이자카야, 라멘 마무리 중 하나로 잡고 숙소 복귀가 쉬운 역 주변에서 끝냅니다.'],
      foods:['라멘/츠케멘 후보','돈카츠 런치 후보','야키토리 또는 이자카야 후보'],
      cafes:['오모테산도 로스터리 카페','다이칸야마 조용한 카페','시부야 역 근처 짧은 휴식 카페'],
      sights:['시부야 스카이','오모테산도 건축 산책','다이칸야마 T-SITE'],
      rain:'비가 오면 오모테산도·시부야 실내 상점과 카페 중심으로 압축하고, 긴 야외 산책은 줄이세요.',
      slow:'하라주쿠까지 넓히지 말고 오모테산도-아오야마 한 축만 천천히 보세요.',
      swap:'저녁이 피곤하면 신주쿠 대신 에비스처럼 복귀가 쉬운 곳으로 바꾸세요.'
    },
    sapporo:{
      name:'Sapporo',
      intro:'삿포로는 넓은 거리와 음식 동선을 같이 잡아야 피로가 줄어듭니다. 핵심은 스프카레, 징기스칸, 미소라멘, 오도리공원, 스스키노를 무리 없이 잇는 것입니다.',
      morning:['09:30','오도리공원과 TV타워 주변','삿포로 중심을 먼저 잡기 좋은 구간입니다. 겨울이면 눈길 이동 시간을 넉넉히 잡고, 여름이면 공원 산책을 길게 둡니다.'],
      lunch:['12:00','스프카레 또는 미소라멘 점심','삿포로 대표 음식은 스프카레, 미소라멘, 징기스칸입니다. 점심은 스프카레나 라멘으로 잡으면 오후 동선이 가볍습니다.'],
      afternoon:['14:00','니조시장 또는 삿포로 맥주박물관','해산물 분위기를 보고 싶으면 니조시장, 실내 중심이면 맥주박물관 쪽이 안정적입니다.'],
      cafe:['16:00','오도리·마루야마 카페 휴식','삿포로는 이동 거리가 길어질 수 있어 중간에 로컬 카페를 넣는 편이 좋습니다. 눈 오는 날은 카페 시간을 길게 잡으세요.'],
      evening:['19:00','스스키노에서 징기스칸 저녁','저녁은 스스키노 주변에서 징기스칸이나 이자카야로 마무리하면 숙소 복귀가 편합니다.'],
      foods:['스프카레 후보','징기스칸 양고기 후보','삿포로 미소라멘 후보'],
      cafes:['오도리공원 주변 카페','마루야마 조용한 카페','눈 오는 날 쉬기 좋은 실내 카페'],
      sights:['오도리공원','니조시장','삿포로 맥주박물관 또는 스스키노'],
      rain:'비나 눈이 오면 오도리공원 산책을 줄이고 니조시장, 카페, 맥주박물관처럼 실내 비중을 높이세요.',
      slow:'오후에 교외까지 가지 말고 오도리-스스키노 중심으로만 잡으면 훨씬 편합니다.',
      swap:'점심이 스프카레라면 저녁은 징기스칸, 점심이 라멘이면 저녁은 해산물이나 이자카야로 바꾸세요.'
    },
    okinawa:{
      name:'Okinawa',
      intro:'오키나와는 렌터카 이동과 쉬는 시간을 먼저 잡아야 좋습니다. 바다, 오키나와 소바, 전망 카페를 너무 촘촘히 넣지 않는 게 핵심입니다.',
      morning:['09:30','나하 또는 해안도로에서 시작','렌터카 인수 후 바로 먼 곳으로 달리기보다 가까운 바다나 나하 중심으로 몸을 풉니다.'],
      lunch:['12:00','오키나와 소바 점심','대표 음식은 오키나와 소바, 타코라이스, 아구 돼지 요리입니다. 점심은 소바로 잡으면 부담이 적습니다.'],
      afternoon:['14:00','아메리칸빌리지 또는 해안 전망','바다와 카페, 산책이 붙어 있어 처음 방문자가 오키나와 분위기를 빨리 잡기 좋습니다.'],
      cafe:['16:00','바다 전망 카페','오키나와는 카페를 목적지처럼 넣어도 좋습니다. 이동 중 쉬는 시간을 충분히 잡으세요.'],
      evening:['19:00','나하 국제거리 또는 숙소 근처 저녁','저녁은 운전 부담을 줄이기 위해 숙소 근처나 나하 중심으로 잡는 편이 안전합니다.'],
      foods:['오키나와 소바 후보','타코라이스 후보','아구 돼지 요리 후보'],
      cafes:['바다 전망 카페','아메리칸빌리지 카페','해안도로 중간 휴식 카페'],
      sights:['아메리칸빌리지','해안도로 드라이브','국제거리'],
      rain:'비가 오면 해변 체류를 줄이고 카페, 쇼핑몰, 국제거리 중심으로 바꾸세요.',
      slow:'북부까지 욕심내지 말고 중부 또는 나하 주변 한 축만 잡는 게 좋습니다.',
      swap:'날씨가 좋으면 쇼핑 시간을 줄이고 해안 드라이브 시간을 늘리세요.'
    },
    osaka:{
      name:'Osaka',
      intro:'오사카는 먹는 리듬이 여행의 중심입니다. 난바·도톤보리·신사이바시를 너무 넓히지 않고 음식과 골목을 붙이는 편이 좋습니다.',
      morning:['09:30','난바 또는 신사이바시에서 시작','상점이 열리기 전 가볍게 골목을 보고, 점심 전까지 이동을 짧게 유지합니다.'],
      lunch:['12:00','오코노미야키 또는 쿠시카츠 점심','대표 음식은 오코노미야키, 타코야키, 쿠시카츠입니다. 점심은 줄이 생기기 전 잡는 편이 좋습니다.'],
      afternoon:['14:00','도톤보리·호젠지요코초 산책','사진만 찍기보다 골목과 음식점 밀도를 같이 보면 오사카 느낌이 납니다.'],
      cafe:['16:00','호리에 또는 나카자키초 카페','오사카의 복잡한 중심에서 잠깐 빠져 쉬기 좋은 구간입니다.'],
      evening:['19:00','우메다 또는 난바에서 저녁','저녁은 숙소 방향과 맞는 역 주변에서 이자카야나 라멘으로 마무리하세요.'],
      foods:['오코노미야키 후보','쿠시카츠 후보','타코야키/라멘 후보'],
      cafes:['호리에 카페','나카자키초 카페','난바 근처 디저트 카페'],
      sights:['도톤보리','호젠지요코초','우메다 야경'],
      rain:'비가 오면 도톤보리 야외 체류를 줄이고 난바 파크스, 백화점, 지하상가 쪽으로 바꾸세요.',
      slow:'난바와 우메다를 같은 날 깊게 보려 하지 말고 하나만 고르세요.',
      swap:'음식 위주라면 전망대 대신 골목 이자카야 시간을 늘리세요.'
    },
    fukuoka:{
      name:'Fukuoka',
      intro:'후쿠오카는 하카타·텐진·나카스가 가까워 짧은 일정에 강합니다. 라멘, 모츠나베, 야타이, 오호리공원을 가볍게 잇는 게 좋습니다.',
      morning:['09:30','오호리공원 산책','도시가 작아 공원에서 시작해도 점심 동선이 부담스럽지 않습니다.'],
      lunch:['12:00','하카타 라멘 점심','후쿠오카 대표 음식은 하카타 라멘, 모츠나베, 멘타이코입니다. 점심은 라멘으로 잡으면 빠르고 확실합니다.'],
      afternoon:['14:00','텐진 쇼핑과 카페','텐진은 쇼핑, 카페, 지하상가가 붙어 있어 날씨가 안 좋아도 움직이기 편합니다.'],
      cafe:['16:00','텐진 또는 다이묘 카페','다이묘 쪽은 작은 카페와 편집숍을 같이 보기 좋습니다.'],
      evening:['19:00','나카스 야타이 또는 모츠나베','저녁은 나카스 야타이나 모츠나베로 잡으면 후쿠오카다운 마무리가 됩니다.'],
      foods:['하카타 라멘 후보','모츠나베 후보','멘타이코/야타이 후보'],
      cafes:['다이묘 카페','텐진 카페','오호리공원 근처 카페'],
      sights:['오호리공원','텐진 지하상가','나카스 야타이'],
      rain:'비가 오면 텐진 지하상가와 백화점, 카페 중심으로 잡으세요.',
      slow:'오호리공원과 텐진만 잡아도 하루가 충분히 편합니다.',
      swap:'야타이가 부담되면 모츠나베 예약 식당으로 바꾸세요.'
    },
    kyoto:{
      name:'Kyoto',
      intro:'교토는 많이 찍는 것보다 조용한 시간대가 중요합니다. 기온, 히가시야마, 말차 카페, 가모강을 느리게 이어가세요.',
      morning:['09:30','기온 또는 히가시야마 아침 산책','사람이 몰리기 전에 골목과 사원 주변을 먼저 걸으면 교토의 분위기가 훨씬 잘 보입니다.'],
      lunch:['12:00','소바 또는 오반자이 점심','교토 대표 음식은 소바, 오반자이, 유도후, 말차 디저트입니다. 점심은 예약 가능한 작은 식당이 좋습니다.'],
      afternoon:['14:00','난젠지 또는 청수사 주변','대표 장소 하나만 잡고 주변 골목과 정원 시간을 길게 둡니다.'],
      cafe:['16:00','말차 디저트 찻집','교토의 카페는 휴식이자 목적지입니다. 말차나 조용한 찻집을 넣으세요.'],
      evening:['19:00','가모강 주변 저녁','강변 산책과 가까운 식사 장소를 묶으면 하루가 과하지 않습니다.'],
      foods:['소바/우동 후보','오반자이 정식 후보','유도후 또는 교토식 코스 후보'],
      cafes:['말차 디저트 찻집','가모강 근처 카페','히가시야마 조용한 카페'],
      sights:['기온 골목','난젠지','가모강 산책'],
      rain:'비가 오면 사원 이동을 줄이고 찻집, 작은 미술관, 백화점 식품관을 섞으세요.',
      slow:'기온과 난젠지를 모두 깊게 보려 하지 말고 한 구역에 오래 머무르세요.',
      swap:'기온이 붐비면 오카자키나 난젠지 쪽으로 바꾸세요.'
    },
    seoul:{
      name:'Seoul',
      intro:'서울은 궁궐, 골목, 카페, 시장이 가까운 축을 잡으면 좋습니다. 서촌·성수·을지로처럼 동네마다 다른 속도를 느껴보세요.',
      morning:['09:30','서촌 또는 북촌에서 시작','궁궐 주변 낮은 골목을 먼저 걸으면 서울의 오래된 리듬이 보입니다.'],
      lunch:['12:00','국밥·칼국수·한식 점심','대표적인 로컬 식사는 국밥, 칼국수, 백반, 분식입니다. 점심은 지역감 있는 메뉴가 좋습니다.'],
      afternoon:['14:00','경복궁·서촌·광화문 축','관광지와 생활 골목이 가까워 처음 방문자가 서울의 대비를 보기 좋습니다.'],
      cafe:['16:00','서촌 또는 성수 카페','사진보다 걷다가 쉬기 좋은 위치를 우선합니다.'],
      evening:['19:00','을지로 또는 한강 야경','음식과 짧은 산책이 같이 되는 축으로 마무리하세요.'],
      foods:['국밥/칼국수 후보','한식 백반 후보','을지로 노포 후보'],
      cafes:['서촌 한옥 카페','성수 로스터리 카페','광화문 조용한 카페'],
      sights:['경복궁','서촌 골목','을지로 또는 한강'],
      rain:'비가 오면 궁궐 산책을 줄이고 미술관, 광화문 실내 공간, 카페 중심으로 바꾸세요.',
      slow:'북촌까지 넓히지 말고 서촌-광화문 한 축만 잡아도 충분합니다.',
      swap:'저녁 야외가 부담되면 을지로 실내 식당과 카페로 마무리하세요.'
    },
    busan:{
      name:'Busan',
      intro:'부산은 해안과 시장을 같이 잡아야 도시가 잘 읽힙니다. 광안리, 영도, 돼지국밥, 밀면, 야경을 무리 없이 이어가세요.',
      morning:['09:30','광안리 또는 해운대 해안 산책','아침에는 바다를 먼저 보고 도시의 속도를 천천히 엽니다.'],
      lunch:['12:00','돼지국밥 또는 밀면 점심','부산 대표 음식은 돼지국밥, 밀면, 회, 어묵입니다. 점심 메뉴를 먼저 정하면 동선이 쉬워집니다.'],
      afternoon:['14:00','영도 또는 남포동 축','바다와 언덕, 시장 중 하나의 성격을 골라 깊게 봅니다.'],
      cafe:['16:00','영도 또는 광안리 카페','전망만 보지 말고 다음 이동을 줄이는 위치로 고릅니다.'],
      evening:['19:00','광안리 야경 또는 남포동 저녁','밤에는 야경과 식사가 가까운 곳에서 마무리하는 편이 편합니다.'],
      foods:['돼지국밥 후보','밀면 후보','회/해산물 후보'],
      cafes:['광안리 바다 전망 카페','영도 창고형 카페','해운대 조용한 카페'],
      sights:['광안리 해변','흰여울문화마을','자갈치/남포동'],
      rain:'비가 오면 해안 산책보다 시장, 카페, 실내 전망 동선으로 줄이세요.',
      slow:'영도까지 넓히지 말고 광안리 또는 해운대 한 축만 잡으세요.',
      swap:'날씨가 좋으면 카페 대신 해안 산책 시간을 늘리세요.'
    },
    jeju:{
      name:'Jeju',
      intro:'제주는 동쪽과 서쪽을 한 번에 욕심내면 피곤합니다. 해안 드라이브, 고기국수, 카페, 짧은 산책을 한 축으로 묶으세요.',
      morning:['09:30','함덕 또는 애월 해안에서 시작','해안도로를 먼저 잡고 이동 거리를 크게 벌리지 않습니다.'],
      lunch:['12:00','고기국수 또는 해산물 점심','대표 음식은 고기국수, 갈치, 흑돼지, 해산물입니다. 점심은 이동 중간에 잡는 게 좋습니다.'],
      afternoon:['14:00','성산 또는 애월 카페 축','동쪽이면 성산, 서쪽이면 애월처럼 한 방향만 고르세요.'],
      cafe:['16:00','해안 카페 휴식','제주는 카페를 쉬는 시간으로 충분히 넣어야 운전 피로가 줄어듭니다.'],
      evening:['19:00','숙소 근처 흑돼지 또는 해산물','저녁은 숙소 복귀가 쉬운 곳으로 잡는 편이 안전합니다.'],
      foods:['고기국수 후보','흑돼지 후보','갈치/해산물 후보'],
      cafes:['애월 해안 카페','함덕 근처 카페','성산 전망 카페'],
      sights:['함덕해변','성산일출봉 주변','애월 해안도로'],
      rain:'비가 오면 해변 체류를 줄이고 카페, 시장, 실내 전시를 섞으세요.',
      slow:'동쪽과 서쪽을 같은 날 넣지 마세요. 한 방향만 잡는 게 좋습니다.',
      swap:'바람이 강하면 해안 산책 대신 카페와 시장 시간을 늘리세요.'
    },
    gyeongju:{
      name:'Gyeongju',
      intro:'경주는 유적과 카페, 밤 산책이 가까운 도시입니다. 첨성대, 황리단길, 동궁과 월지를 느리게 잇는 편이 좋습니다.',
      morning:['09:30','첨성대와 대릉원 주변','유적 사이 거리가 가까워 아침 산책으로 시작하기 좋습니다.'],
      lunch:['12:00','한식 정식 또는 쌈밥 점심','경주는 한식 정식, 쌈밥, 떡갈비, 교리김밥 같은 선택지가 안정적입니다.'],
      afternoon:['14:00','황리단길과 카페','유적만 보면 지루할 수 있어 카페와 골목을 같이 넣습니다.'],
      cafe:['16:00','한옥 카페 휴식','오후에는 한옥 카페에서 쉬며 밤 산책 전 체력을 남깁니다.'],
      evening:['19:00','동궁과 월지 야경','밤에는 동궁과 월지 야경으로 마무리하면 경주다운 하루가 됩니다.'],
      foods:['한식 정식 후보','쌈밥/떡갈비 후보','교리김밥 후보'],
      cafes:['황리단길 한옥 카페','대릉원 근처 카페','야경 전 쉬는 카페'],
      sights:['첨성대','대릉원','동궁과 월지'],
      rain:'비가 오면 야외 유적 시간을 줄이고 카페와 실내 전시를 섞으세요.',
      slow:'황리단길과 대릉원만 잡아도 충분히 느린 하루가 됩니다.',
      swap:'야경이 부담되면 동궁과 월지 대신 숙소 근처 카페로 마무리하세요.'
    }
  };

  var ALIAS = {'오키나와':'okinawa','沖縄':'okinawa','okinawa':'okinawa','오사카':'osaka','大阪':'osaka','osaka':'osaka','교토':'kyoto','京都':'kyoto','kyoto':'kyoto','도쿄':'tokyo','東京':'tokyo','tokyo':'tokyo','후쿠오카':'fukuoka','福岡':'fukuoka','fukuoka':'fukuoka','삿포로':'sapporo','札幌':'sapporo','sapporo':'sapporo','서울':'seoul','ソウル':'seoul','seoul':'seoul','부산':'busan','釜山':'busan','busan':'busan','제주':'jeju','済州':'jeju','濟州':'jeju','jeju':'jeju','경주':'gyeongju','慶州':'gyeongju','gyeongju':'gyeongju'};

  function id(x){return document.getElementById(x);}
  function q(s){return document.querySelector(s);}
  function norm(raw){raw=String(raw||'').trim().toLowerCase(); if(raw==='kr'||raw==='ko-kr')return'ko'; if(raw==='jp'||raw==='ja-jp')return'ja'; if(raw==='zh'||raw==='zh-tw'||raw.indexOf('繁')>=0)return'zhhant'; return LANG[raw]?raw:'ko';}
  function lang(){try{return norm(localStorage.getItem('ryokoplan:lang')||document.documentElement.getAttribute('data-lang')||'ko');}catch(e){return'ko';}}
  function setLabel(el,text){if(!el)return; Array.prototype.slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3&&n.textContent.trim())n.textContent=text+' ';});}
  function opt(select,pairs,selected){if(!select)return; var prev=selected||select.value||(pairs[0]&&pairs[0][0]); select.innerHTML=pairs.map(function(p){return '<option value="'+p[0]+'" '+(p[0]===prev?'selected':'')+'>'+p[1]+'</option>';}).join(''); if(!select.value&&pairs.length)select.value=pairs[0][0];}
  function selectedCity(){var cs=id('citySelect'), custom=id('customCity'); if(cs&&cs.value==='Custom')return(custom&&custom.value.trim())||'Tokyo'; return(cs&&cs.value)||(id('destination')&&id('destination').value)||'Tokyo';}
  function syncDestination(){var d=id('destination'); if(d)d.value=selectedCity(); try{sessionStorage.setItem('ryokoplan:selectedCity',selectedCity());}catch(e){}}
  function renderCities(keep){var country=id('countrySelect'), city=id('citySelect'); if(!country||!city)return; var l=LANG[lang()]; var list=CITY[country.value]||CITY.japan; var prev=keep||city.value||(country.value==='japan'?'Tokyo':country.value==='korea'?'Seoul':'Custom'); city.innerHTML=list.map(function(name){var label=name==='Custom'?l.customOption:name;return'<option value="'+name+'" '+(name===prev?'selected':'')+'>'+label+'</option>';}).join(''); if(!city.value)city.value=list[0]; var wrap=q('.v234-custom-city'); if(wrap)wrap.style.display=city.value==='Custom'?'grid':'none'; syncDestination();}
  function applyOptions(){var l=LANG[lang()]; setLabel(q('[data-v234-label="country"]'),l.country); setLabel(q('[data-v234-label="city"]'),l.city); setLabel(q('[data-v234-label="custom"]'),l.custom); if(id('customCity'))id('customCity').placeholder=l.customPlaceholder; opt(id('countrySelect'),[['japan',l.countries.japan],['korea',l.countries.korea],['other',l.countries.other]]); renderCities(); opt(id('duration'),l.duration); opt(id('companion'),l.companion); opt(id('style'),l.style); if(q('.v230-local-toggle strong'))q('.v230-local-toggle strong').textContent=l.localStrong; if(q('.v230-local-toggle small'))q('.v230-local-toggle small').textContent=l.localSmall; if(id('submitBtn'))id('submitBtn').textContent=l.generate; syncDestination();}
  function pack(city){var key=String(city||'').trim().toLowerCase(); var k=ALIAS[key]||key; return DATA[k]||{name:city||'Custom city',intro:'이 도시는 고정 데이터가 아직 적어서 음식, 카페, 볼거리를 직접 입력 도시 기준으로 가볍게 정리합니다.',morning:['09:30','중심역 주변 파악','숙소와 가까운 중심 구간에서 시작합니다.'],lunch:['12:00','현지식 점심 후보','리뷰 플랫폼에서 자주 보이는 현지식 메뉴를 먼저 확인하세요.'],afternoon:['14:00','대표 볼거리 한 곳','너무 넓게 퍼지지 않게 대표 장소 하나를 고릅니다.'],cafe:['16:00','동선 중간 카페','다음 이동 전 쉬기 좋은 카페를 넣습니다.'],evening:['19:00','숙소 복귀가 쉬운 저녁','저녁은 숙소 방향과 맞는 곳으로 잡습니다.'],foods:['현지식 점심 후보','예약 가능한 로컬 식당','역 근처 식당 후보'],cafes:['동선 중간 카페','비 오는 날 실내 카페','저녁 전 휴식 카페'],sights:['대표 볼거리','중심가 산책','저녁 산책 구간'],rain:'비가 오면 카페와 실내 볼거리 중심으로 압축하세요.',slow:'한 구역만 잡고 오래 머무르는 편이 좋습니다.',swap:'저녁 장소는 숙소 복귀가 쉬운 곳으로 바꾸세요.'};}
  function overlay(){var o=id('v225GenerateOverlay'); if(o)return o; o=document.createElement('div'); o.id='v225GenerateOverlay'; o.innerHTML='<div class="v225-generate-card"><div class="v225-spinner"></div><strong>여행 흐름을 만들고 있어요</strong><p>당신을 위해 맛집과 동선을 맞춰보는 중이에요.</p><small>5초 남았어요</small></div>'; document.body.appendChild(o); return o;}
  function timeline(item,kicker){return'<article class="v229-timeline-card"><div class="v229-time">'+item[0]+'</div><div><span>'+kicker+'</span><strong>'+item[1]+'</strong><p>'+item[2]+'</p></div></article>';}
  function pick(title,items,desc){return'<article class="v229-pick-card"><span>'+title+'</span><ul>'+items.map(function(x){return'<li>'+x+'</li>';}).join('')+'</ul><p>'+desc+'</p></article>';}
  function note(title,body){return'<article><strong>'+title+'</strong><p>'+body+'</p></article>';}
  function actions(l){return'<div class="v232-result-actions"><button type="button" data-v232-share>'+l.share+'</button><button type="button" data-v232-save>'+l.save+'</button><button type="button" data-v232-print>'+l.pdf+'</button></div>';}
  function build(){syncDestination(); var old=id('v225Result'); if(old)old.remove(); var l=LANG[lang()]; var city=selectedCity(); try{city=sessionStorage.getItem('ryokoplan:selectedCity')||city;}catch(e){} var d=pack(city); var dur=id('duration')?id('duration').options[id('duration').selectedIndex].text:''; var com=id('companion')?id('companion').options[id('companion').selectedIndex].text:''; var sty=id('style')?id('style').options[id('style').selectedIndex].text:''; var local=id('localMode')?id('localMode').checked:true; var sec=document.createElement('section'); sec.id='v225Result'; sec.className='v225-result v229-result-upgraded v230-local-result v236-polished-result'; sec.innerHTML='<div class="v225-result-cover v229-result-cover"><span>'+l.routeReady+'</span><h2>'+d.name+' '+l.resultReady+'</h2><p>'+[dur,com,sty].filter(Boolean).join(' · ')+' 기준으로, 대표 음식·카페·볼거리까지 이어지는 하루 흐름입니다.</p><div class="v229-result-tags">'+l.tags.map(function(x,i){return'<b>'+(i===0&&!local? '첫 방문 모드':x)+'</b>';}).join('')+'</div>'+actions(l)+'</div><div class="v229-local-mode"><div><span>Local mode</span><strong>'+l.localTitle+'</strong><p>'+d.intro+'</p></div></div><div class="v229-timeline">'+timeline(d.morning,'Morning')+timeline(d.lunch,'Lunch')+timeline(d.afternoon,'Afternoon')+timeline(d.cafe,'Cafe')+timeline(d.evening,'Evening')+'</div><div class="v229-picks-grid">'+pick(l.foodCandidate,d.foods,'실시간 순위 단정이 아니라, 이 도시에서 우선 확인할 만한 대표 음식 타입입니다. 방문 전 영업시간·예약 여부를 확인하세요.')+pick(l.cafeCandidate,d.cafes,'다음 이동을 끊지 않고 쉬어가기 좋은 카페 축입니다.')+pick(l.sightCandidate,d.sights,'처음 방문자가 도시의 성격을 빠르게 느끼기 좋은 장소입니다.')+'</div><div class="v229-editorial-notes">'+note(l.notes[0],'음식, 카페, 볼거리가 한 축 안에서 이어져 이동 피로가 적습니다.')+note(l.notes[1],d.rain)+note(l.notes[2],d.slow)+note(l.notes[3],d.swap)+'</div>'; (id('plannerResult')||q('main')).prepend(sec); sec.scrollIntoView({behavior:'smooth',block:'start'}); try{window.dispatchEvent(new Event('pageshow'));}catch(e){}}

  document.addEventListener('change',function(e){if(e.target&&e.target.id==='countrySelect')renderCities(); if(e.target&&e.target.id==='citySelect')renderCities(e.target.value); if(e.target&&e.target.id==='customCity')syncDestination();},true);
  document.addEventListener('input',function(e){if(e.target&&e.target.id==='customCity')syncDestination();},true);
  document.addEventListener('pointerdown',function(e){var btn=e.target&&e.target.closest?e.target.closest('#submitBtn,.v225-generate-btn'):null;if(btn)syncDestination();},true);
  document.addEventListener('click',function(e){var btn=e.target&&e.target.closest?e.target.closest('#submitBtn,.v225-generate-btn'):null;if(!btn)return;e.preventDefault();e.stopImmediatePropagation();syncDestination();overlay().classList.add('is-visible');setTimeout(function(){build();var o=id('v225GenerateOverlay');if(o)o.classList.remove('is-visible');},5200);},true);
  function init(){applyOptions();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('pageshow',init);
})();
