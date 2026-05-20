/* Ryokoplan v262 — PDF body premium polish
   Scope: PDF view only. Keeps the cover card, rebuilds the body as editorial cards,
   removes UI/action text, and formats the route as a readable city-note timeline. */
(function(){
  if (window.__RYOKO_V262_PDF_PREMIUM__) return;
  window.__RYOKO_V262_PDF_PREMIUM__ = true;

  function $(id){ return document.getElementById(id); }
  function activeLang(){ return (window.RyokoApp && window.RyokoApp.lang) || document.documentElement.lang || 'ko'; }
  function t(ko,en,ja,zh){ var l=activeLang(); return l==='en'?en:(l==='ja'?ja:(l==='zhHant'?zh:ko)); }
  function esc(v){ return String(v == null ? '' : v).replace(/[&<>"']/g, function(ch){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]; }); }
  function val(v, fallback){ return String(v == null || v === '' ? (fallback || '') : v); }
  function arr(v){ return Array.isArray(v) ? v : []; }
  function titleCaseCity(v){ v = val(v, 'Tokyo').trim(); return v ? v.charAt(0).toUpperCase() + v.slice(1) : 'Tokyo'; }
  function selectValue(id, fallback){ var el=$(id); return el ? val(el.value, fallback) : fallback; }
  function toast(message){
    var stack = $('toastStack');
    if (!stack) { stack = document.createElement('div'); stack.id='toastStack'; stack.className='toast-stack'; stack.setAttribute('role','status'); stack.setAttribute('aria-live','polite'); document.body.appendChild(stack); }
    var chip = document.createElement('div'); chip.className='toast-chip toast-success is-visible'; chip.textContent=message; stack.appendChild(chip);
    setTimeout(function(){ chip.classList.remove('is-visible'); setTimeout(function(){ chip.remove(); }, 220); }, 1900);
  }

  var forbiddenLineRe = /(Share with a friend|Save to My Trips|Save as PDF|PDF 여행 노트|PDF로 저장|도시 노트 복사|이 루트 저장|저장하기|공유하기|매거진 보기|이 도시부터 시작|Save\s*\/\s*Print PDF|Local mode ON|Food picks$|Cafe\/walk$|Rainy-day option$|KOA MODE|RYOKOPLAN · CITY NOTE)/i;

  function normalizeText(txt){
    return val(txt, '')
      .replace(/\\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/[\t ]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }
  function cleanLines(txt){
    return normalizeText(txt).split('\n').map(function(line){ return line.trim(); }).filter(function(line){
      if (!line) return false;
      if (forbiddenLineRe.test(line)) return false;
      if (/^(P|M|T|계획|매거진|보관|Planner|국가 선택|도시 선택|여행 기간|누구와 함께 가나요\?|어떤 여행을 원하나요\?)$/i.test(line)) return false;
      if (/^https?:\/\//i.test(line)) return false;
      return true;
    });
  }
  function currentData(){
    var payload = window.currentTripPayload || {};
    var plan = payload.planData || window.__RYOKO_LAST_RESULT__ || payload || {};
    var destination = titleCaseCity(payload.destination || plan.destination || selectValue('destination','Tokyo'));
    var host = $('plannerResult') || document.querySelector('.v225-result-host') || document.querySelector('#v225Result');
    var resultText = host ? host.innerText : '';
    var duration = payload.duration || plan.duration || selectValue('duration', t('2박 3일','2 nights 3 days','2泊3日','3天2夜'));
    var companion = payload.companion || plan.companion || selectValue('companion', t('커플','Couple','カップル','情侶'));
    var style = payload.style || plan.style || selectValue('style', t('여유롭게','Slow travel','ゆっくり','慢旅行'));
    return { payload:payload, plan:plan, destination:destination, resultText:normalizeText(resultText), duration:duration, companion:companion, style:style };
  }

  function chipHtml(items){
    return '<div class="pdf-chip-row">' + items.filter(Boolean).slice(0,6).map(function(x){ return '<span class="pdf-chip">' + esc(x) + '</span>'; }).join('') + '</div>';
  }
  function section(title, body, cls){
    return '<section class="pdf-section-card ' + esc(cls || '') + '"><div class="pdf-section-kicker">' + esc(title) + '</div>' + body + '</section>';
  }
  function overviewHtml(data){
    var body = '<div class="pdf-overview-grid">' +
      '<div><span>City</span><strong>' + esc(data.destination) + '</strong></div>' +
      '<div><span>Length</span><strong>' + esc(data.duration) + '</strong></div>' +
      '<div><span>Traveler</span><strong>' + esc(data.companion) + '</strong></div>' +
      '<div><span>Rhythm</span><strong>' + esc(data.style) + '</strong></div>' +
      '</div>' + chipHtml([t('도보 중심','Walkable route','歩きやすい流れ','步行友善'), t('동네 리듬','Neighborhood rhythm','街のリズム','街區節奏'), t('음식·카페','Food & cafe','食とカフェ','美食與咖啡'), t('비 오는 날 대체 가능','Rain option','雨の日も対応','雨天備案')]);
    return section('Trip overview', body, '');
  }
  function firstMeaningfulSentence(lines, fallback){
    var line = lines.find(function(x){ return x.length > 18 && !/^\d{1,2}[:：]\d{2}/.test(x) && !/trip flow is ready/i.test(x); });
    return line || fallback;
  }
  function whyHtml(data, lines){
    var fallback = data.destination + t('는 랜드마크를 많이 찍기보다, 음식·카페·동네 산책이 자연스럽게 이어질 때 더 잘 읽히는 도시입니다. 이동 피로를 줄이고, 비가 와도 실내 중심으로 압축하기 쉬운 흐름으로 정리했습니다.', ' works better when the route follows neighborhood rhythm instead of landmark pressure. This flow keeps food, cafe breaks, and walkable areas close together, with an easy rainy-day fallback.', 'は名所を詰め込むより、街のリズムに沿うと読みやすい都市です。食事、カフェ、散歩を近くにつなぎ、雨の日も調整しやすい流れです。', '比起塞滿景點，更適合先順著街區節奏移動。這條路線把餐食、咖啡與散步連起來，也容易改成雨天版本。');
    var text = firstMeaningfulSentence(lines, fallback);
    if (text.length < 90) text += ' ' + t('무리한 이동보다 한 구역의 밀도를 먼저 느끼는 방향입니다.', 'It favors reading one area well over rushing across the city.', '無理に移動せず、一つのエリアを深く読む流れです。', '比起急著跨區，更重視先讀懂一個區域。');
    return section('Why this flow works', '<p class="pdf-lead">' + esc(text) + '</p>', '');
  }
  function parseTimeline(data, lines){
    var text = normalizeText(data.resultText);
    var combined = text.replace(/\n+/g, '\n');
    var items = [];
    var re = /(?:^|\n|\s)(\d{1,2}[:：]\d{2})\s*(?:[—–-]|:|：)?\s*([^\n]+)/g;
    var m;
    while ((m = re.exec(combined)) && items.length < 8) {
      var raw = m[2].trim();
      if (!raw || forbiddenLineRe.test(raw)) continue;
      var parts = raw.split(/\s*[—–-]\s*/).filter(Boolean);
      var title = parts.shift() || raw;
      var desc = parts.join(' — ');
      if (title.length > 54) { desc = title.slice(54) + (desc ? ' ' + desc : ''); title = title.slice(0,54); }
      items.push({ time:m[1].replace('：', ':'), title:title, desc:desc });
    }
    if (items.length) return items;
    var city = data.destination;
    return [
      {time:'09:30', title:city + ' opening', desc:t('전망이나 첫 동네 인상부터 가볍게 시작합니다.','Start with a view or a neighborhood that gives the first mood of the city.','街の第一印象を感じる場所から軽く始めます。','從能感受第一印象的地方開始。')},
      {time:'12:00', title:'Lunch stop', desc:t('줄이 길 수 있는 점심 메뉴를 먼저 고정합니다.','Anchor lunch first, especially if the place tends to get busy.','混みやすい昼食を先に決めます。','先固定容易排隊的午餐。')},
      {time:'14:00', title:'Neighborhood walk', desc:t('상점, 골목, 건물의 밀도를 보며 천천히 걷습니다.','Walk through streets, shops, and small details instead of rushing landmarks.','店や路地、建物の密度を見ながら歩きます。','沿著店鋪、巷弄與城市細節慢慢走。')},
      {time:'16:00', title:'Cafe break', desc:t('저녁 전 템포를 낮추는 카페 시간을 둡니다.','Lower the pace with a cafe break before dinner.','夕方前にカフェでペースを落とします。','晚餐前用咖啡時間放慢節奏。')},
      {time:'19:00', title:'Dinner close', desc:t('숙소 복귀가 쉬운 구역에서 하루를 마무리합니다.','End in an area that makes the return easy.','戻りやすいエリアで一日を締めます。','在方便回住宿的區域收尾。')}
    ];
  }
  function timelineHtml(data, lines){
    var items = parseTimeline(data, lines);
    var html = '<div class="pdf-timeline">' + items.map(function(item){
      return '<div class="pdf-timeline-item"><div class="pdf-time-badge">' + esc(item.time) + '</div><div class="pdf-timeline-card"><strong>' + esc(item.title) + '</strong>' + (item.desc ? '<p>' + esc(item.desc) + '</p>' : '') + '</div></div>';
    }).join('') + '</div>';
    return section('Route timeline', html, '');
  }

  /* v276 — city-specific PDF information depth */
  var V276_CITY_NOTES = {
    Tokyo:{works:'도쿄는 강한 장면 하나와 조용한 동네 하나를 번갈아 놓을 때 덜 피곤하고 오래 남습니다.',food:'점심은 라멘·돈카츠처럼 줄이 생기기 쉬운 메뉴를 먼저 고정하고, 저녁은 에비스나 나카메구로처럼 복귀가 쉬운 권역에서 잡으세요.',cafe:'오모테산도 로스터리, 다이칸야마 조용한 카페, 나카메구로 강변 카페가 루트를 부드럽게 끊어줍니다.',rain:'비가 오면 시부야·오모테산도 실내 상점, 백화점 식품관, 카페 중심으로 압축하세요.',night:'밤은 신주쿠를 크게 쓰기보다 에비스·나카메구로처럼 작은 저녁 축으로 끝내면 더 세련됩니다.',swap:'피곤하면 전망대를 빼고 카페/서점/디자인숍을 늘리세요.',save:'도쿄는 한 동네를 먼저 읽고, 다음 동네로 넘어갈 때 가장 선명해집니다.',times:[['09:30','City opening','도쿄가 바로 읽히는 장면으로 시작'],['12:00','Food anchor','줄이 생기기 쉬운 점심 메뉴를 먼저 고정'],['14:30','Neighborhood reset','오모테산도·다이칸야마로 템포 낮추기'],['17:00','Cafe pocket','카페·서점·작은 숍으로 체력 회복'],['19:00','Soft night close','에비스·나카메구로 쪽에서 저녁 마감']]},
    Seoul:{works:'낮에는 걷기 좋은 동네를 두고, 밤에는 하나의 강한 구역만 선택해야 서울의 대비가 과해지지 않습니다.',food:'점심은 한식 백반·칼국수처럼 동네 리듬과 맞는 메뉴가 좋고, 저녁은 을지로 노포나 성수 식당처럼 밤 분위기와 가까운 곳이 좋습니다.',cafe:'서촌 한옥 카페, 성수 로스터리, 광화문 조용한 카페가 이동 피로를 줄여줍니다.',rain:'비가 오면 궁궐 산책을 줄이고 미술관, 광화문 실내 공간, 카페 중심으로 바꾸세요.',night:'을지로, 한강, 성수 중 하나만 밤 축으로 고르면 이동이 덜 피곤합니다.',swap:'사진보다 체력이 중요하면 북촌 대신 서촌·광화문 실내축으로 바꾸세요.',save:'서울은 도시 전체보다 오늘 걸을 동네의 속도를 먼저 정해야 합니다.',times:[['10:00','Neighborhood opening','서촌·성수처럼 걷기 쉬운 동네로 시작'],['12:30','Local lunch','한식 점심으로 동네 흐름 고정'],['15:00','Culture reset','미술관·카페·골목으로 오후 템포 조절'],['18:30','Dinner district','을지로·성수·한남 중 하나 선택'],['21:00','Short night view','가까운 밤 장면 하나만 남기기']]},
    Kyoto:{works:'오전에는 상징적인 골목을 보고, 오후에는 찻집이나 작은 미술관으로 낮추고, 저녁에는 강변으로 마무리하는 흐름이 안정적입니다.',food:'점심은 소바·우동·오반자이처럼 가볍게 잡고, 저녁은 오래 걷지 않아도 되는 강변이나 역 근처가 좋습니다.',cafe:'말차 찻집, 가모강 주변 카페, 히가시야마 조용한 카페를 중간 쉼표로 넣으세요.',rain:'비가 오면 사원 이동을 줄이고 찻집, 작은 미술관, 백화점 식품관을 섞으세요.',night:'가모강 주변에서 긴 이동 없이 산책과 저녁을 마무리하는 편이 좋습니다.',swap:'유명 사원을 하나 더 넣기보다 오후 여백을 남기는 편이 교토답습니다.',save:'교토는 덜 넣을수록 더 오래 남습니다.',times:[['08:30','Early lane','사람이 많아지기 전 골목 먼저 보기'],['11:30','Light lunch','소바·우동·오반자이로 가볍게'],['14:00','Tea pocket','찻집이나 작은 미술관으로 속도 낮추기'],['17:00','River edge','가모강 주변으로 저녁 전 여백 만들기'],['19:00','Quiet dinner','긴 이동 없이 조용한 저녁으로 마감']]},
    Osaka:{works:'먹거리 중심 도시는 장소를 많이 늘리기보다 식사 타이밍을 정확히 잡을 때 만족도가 올라갑니다.',food:'오코노미야키, 쿠시카츠, 타코야키처럼 무거운 메뉴는 점심과 저녁에 나눠 넣으세요.',cafe:'호리에 카페, 나카자키초 카페, 난바 디저트 카페가 식사 사이를 가볍게 이어줍니다.',rain:'비가 오면 난바 파크스, 지하상가, 백화점 중심으로 바꾸세요.',night:'도톤보리보다 호젠지요코초나 텐마처럼 작게 이어지는 밤이 덜 피곤합니다.',swap:'교토·나라 당일치기를 억지로 넣기보다 오사카 안에서 먹는 흐름을 완성하세요.',save:'오사카는 많이 보는 도시보다 잘 먹는 도시입니다.',times:[['10:30','Slow start','난바 주변에서 가볍게 시작'],['12:30','Food anchor','오코노미야키나 라멘 먼저'],['15:00','Arcade reset','카페나 아케이드로 날씨 영향 줄이기'],['18:30','Dinner lane','호젠지요코초·텐마 쪽 저녁'],['20:30','Short night walk','도톤보리 밤 장면은 짧고 선명하게']]},
    Fukuoka:{works:'짧은 이동 반경 안에서 점심, 카페, 야타이 분위기를 순서대로 놓으면 만족도가 높습니다.',food:'하카타 라멘, 모츠나베, 멘타이코는 식사 시간대에 맞춰 하나씩 나누는 편이 좋습니다.',cafe:'다이묘 카페, 텐진 카페, 오호리공원 카페가 짧은 일정에 잘 맞습니다.',rain:'비가 오면 텐진 지하상가와 백화점, 카페 중심으로 잡으세요.',night:'나카스는 분위기만 보고 숙소 복귀가 쉬운 시간에 끝내는 편이 좋습니다.',swap:'도시가 작다고 체크리스트를 늘리기보다 식사 리듬을 지키세요.',save:'후쿠오카는 작게 움직일수록 만족도가 올라갑니다.',times:[['10:00','Hakata start','역 주변에서 가볍게 시작'],['12:00','Ramen lunch','첫 식사를 확실히 고정'],['14:00','Ohori reset','공원이나 카페로 템포 낮추기'],['17:30','Tenjin pocket','쇼핑·카페·짧은 산책'],['20:00','Nakasu mood','야타이 분위기는 짧게 경험']]},
    Sapporo:{works:'오도리, 스스키노, 마루야마, 모이와산을 날씨에 따라 접고 펼칠 수 있게 구성하면 안정적입니다.',food:'스프카레, 징기스칸, 해산물 덮밥은 추운 날의 핵심 쉼표입니다.',cafe:'마루야마 카페, 오도리 카페, 삿포로역 카페가 날씨 변동에 좋습니다.',rain:'눈이나 비가 오면 지하도, 백화점, 카페, 수프카레 식사 중심으로 접습니다.',night:'모이와산 전망은 날씨가 좋을 때만 고정하고, 아니면 스스키노 저녁으로 바꾸세요.',swap:'겨울에는 야외 동선을 길게 붙이지 말고 실내 이동축을 먼저 보세요.',save:'삿포로는 음식과 날씨를 먼저 읽어야 편합니다.',times:[['10:00','Station / Odori','역과 오도리 주변에서 짧게 시작'],['12:30','Warm lunch','스프카레나 라멘으로 몸을 데우기'],['15:00','Maruyama reset','카페·공원·짧은 산책 선택'],['18:00','Susukino dinner','징기스칸이나 해산물 저녁'],['20:00','View or indoor close','날씨 좋으면 전망, 아니면 실내 마감']]},
    Okinawa:{works:'남부·중부·북부를 하루에 모두 섞지 않고 한 해안 축만 고르면 훨씬 여유로운 섬 리듬이 생깁니다.',food:'오키나와 소바, 타코라이스, 아구 돼지는 이동 동선 안에서 고르는 게 좋습니다.',cafe:'오션뷰 카페, 나하 커피숍, 항구 근처 카페가 일정 사이를 잘 끊어줍니다.',rain:'비가 오면 긴 해안 이동을 줄이고 카페, 시장, 호텔 근처 식사로 접습니다.',night:'밤 운전은 줄이고 숙소 근처나 나하 중심에서 끝내는 편이 안전합니다.',swap:'날씨가 흐리면 전망보다 카페/시장/호텔 주변 식사로 바꾸세요.',save:'오키나와는 덜 움직일수록 더 섬처럼 느껴집니다.',times:[['10:00','Naha or coast start','숙소 위치에 맞춰 한 방향만 선택'],['12:30','Local lunch','오키나와 소바나 타코라이스'],['15:00','Ocean cafe','해안 카페에서 긴 쉼표 만들기'],['17:30','Sunset window','선셋 시간에 맞춰 이동 최소화'],['19:30','Near-stay dinner','숙소 복귀 쉬운 저녁']]},
    Busan:{works:'해안 전망과 식사, 카페를 같은 권역에 묶으면 부산의 이동 피로가 크게 줄어듭니다.',food:'돼지국밥, 밀면, 해산물은 동선 안에서 가까운 곳을 고르는 편이 좋습니다.',cafe:'영도 오션뷰 카페, 광안리 카페, 전포 카페가 각기 다른 부산의 결을 보여줍니다.',rain:'비가 오면 카페, 시장, 센텀 실내 공간 중심으로 접는 게 좋습니다.',night:'광안리 야경은 강하지만 영도나 남포까지 밤에 무리하게 잇지 않는 편이 좋습니다.',swap:'해운대·광안리·영도를 하루에 다 넣지 말고 바다 축 하나만 남기세요.',save:'부산은 바다 하나를 고정하고 움직여야 덜 흩어집니다.',times:[['10:00','Coast opening','광안리나 해운대로 바다 먼저 고정'],['12:30','Local lunch','밀면·국밥·해산물 중 하나'],['15:00','Cafe reset','영도나 전포 카페로 오후 쉼표'],['18:30','Dinner district','한 권역만 저녁 축으로 선택'],['20:30','Night view','밤바다는 짧고 선명하게']]},
    Jeju:{works:'렌터카 이동 시간이 길기 때문에 장소 수보다 방향 선택이 먼저입니다.',food:'고기국수, 흑돼지, 갈치/해산물은 숙소와 같은 방향에서 잡는 게 좋습니다.',cafe:'애월 오션뷰 카페, 서귀포 카페, 숲 카페가 운전 피로를 줄여줍니다.',rain:'비가 오면 오름과 해안도로를 줄이고 숲 카페, 시장, 실내 전시로 접습니다.',night:'밤에는 장거리 운전을 줄이고 숙소 근처 식사로 마무리하세요.',swap:'애월, 성산, 서귀포를 하루에 모두 넣는 렌터카 루트는 피하세요.',save:'제주는 한 방향을 포기할 때 여행이 좋아집니다.',times:[['09:30','Choose one side','동쪽/서쪽/남쪽 중 하루 방향 선택'],['12:00','Local lunch','고기국수·해산물·흑돼지'],['14:30','Scenic stop','오름·해안·숲길 중 하나만'],['16:30','Long cafe break','카페에서 운전 피로 회복'],['19:00','Near-stay dinner','숙소 가까운 저녁으로 마무리']]},
    Gyeongju:{works:'유적을 많이 찍는 것보다 걷는 리듬과 밤 산책을 남기는 쪽이 더 좋습니다.',food:'경주 한정식, 쌈밥, 교리김밥/황남빵은 걷는 동선 사이에 넣기 좋습니다.',cafe:'황리단길 카페, 보문 카페, 한옥 카페가 유적 사이의 쉼표가 됩니다.',rain:'비가 오면 박물관, 한옥 카페, 짧은 식사 동선으로 접습니다.',night:'동궁과 월지는 밤에 강하므로 낮 일정은 과하게 채우지 않는 편이 좋습니다.',swap:'불국사와 시내 야경을 한 번에 다 넣기보다 하루 축을 나누세요.',save:'경주는 밤 산책까지 남겨야 완성됩니다.',times:[['10:00','Heritage opening','첨성대·대릉원 쪽으로 시작'],['12:30','Local lunch','쌈밥·한정식·간단한 로컬 식사'],['15:00','Hanok cafe reset','황리단길 카페로 쉬기'],['18:00','Dinner pocket','이동 적은 저녁'],['20:00','Wolji night','동궁과 월지 야경으로 마감']]}
  };
  function v276NoteFor(city){
    var key = Object.keys(V276_CITY_NOTES).find(function(k){ return k.toLowerCase() === String(city||'').toLowerCase(); });
    return V276_CITY_NOTES[key] || null;
  }
  function depthHtml(data){
    var note = v276NoteFor(data.destination);
    if (!note) return '';
    var rhythm = '<div class="pdf-depth-grid">' +
      '<article><span>Food rhythm</span><p>' + esc(note.food) + '</p></article>' +
      '<article><span>Cafe / walk</span><p>' + esc(note.cafe) + '</p></article>' +
      '<article><span>Rainy-day option</span><p>' + esc(note.rain) + '</p></article>' +
      '<article><span>Night rhythm</span><p>' + esc(note.night) + '</p></article>' +
      '</div>';
    return section('City rhythm details', '<p class="pdf-lead">' + esc(note.works) + '</p>' + rhythm, '');
  }
  function v276TimeHtml(data){
    var note = v276NoteFor(data.destination);
    if (!note || !note.times) return '';
    var html = '<div class="pdf-mini-timeline">' + note.times.map(function(t){
      return '<div><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span><p>' + esc(t[2]) + '</p></div>';
    }).join('') + '</div>';
    return section('Time rhythm guide', html, '');
  }

  function notesHtml(data, lines){
    var note = v276NoteFor(data.destination);
    var noteCards = note ? [
      { title:'Food pick', text:note.food },
      { title:'Cafe / walk', text:note.cafe },
      { title:'Rainy-day option', text:note.rain }
    ] : [
      { title:'Food pick', text:t('점심은 라멘, 돈카츠, 초밥처럼 이동 중간에 고정하기 쉬운 메뉴가 좋습니다.', 'Choose a lunch that can anchor the middle of the route, like ramen, tonkatsu, or sushi.', '昼食はラーメン、トンカツ、寿司などルートの中心に置きやすいものがおすすめです。', '午餐適合選拉麵、豬排或壽司這類能固定動線的選項。') },
      { title:'Cafe / walk', text:t('카페는 목적지가 아니라 다음 구역으로 넘어가기 전 호흡을 낮추는 장치로 넣습니다.', 'Use a cafe not as a destination, but as a pause before moving into the next neighborhood.', 'カフェは目的地ではなく、次のエリアへ行く前の余白として入れます。', '咖啡不是目的地，而是進入下一個街區前的緩衝。') },
      { title:'Rainy-day option', text:t('비가 오면 긴 야외 이동을 줄이고, 역 주변 상점·미술관·카페 중심으로 압축하세요.', 'If it rains, compress the route around stations, indoor shops, museums, and cafes.', '雨の日は長い屋外移動を減らし、駅周辺の店・美術館・カフェに圧縮します。', '下雨時縮短戶外移動，改以車站周邊、室內商店、美術館與咖啡為主。') }
    ];
    var html = '<div class="pdf-note-grid">' + noteCards.map(function(card){
      return '<article><span>' + esc(card.title) + '</span><p>' + esc(card.text) + '</p></article>';
    }).join('') + '</div>';
    if (note && note.swap) html += '<div class="pdf-swap-note"><span>One thing to swap</span><p>' + esc(note.swap) + '</p></div>';
    return section('Useful notes', html, '');
  }
  function saveHtml(data){
    var note = v276NoteFor(data.destination);
    var sentence = note && note.save ? note.save : t('많이 보기보다, 먼저 도시의 리듬을 읽는 편이 더 오래 남습니다.', 'Start with neighborhood rhythm, not landmark pressure.', 'たくさん見るより、街のリズムを先に読む方が記憶に残ります。', '比起看很多景點，先讀懂城市節奏更容易留下記憶。');
    return '<section class="pdf-highlight-card"><span>One thing to save</span><strong>' + esc(sentence) + '</strong></section>';
  }
  function cityCoverTitle(data){
    return titleCaseCity(data.destination) + ' city note';
  }
  function openPdfView(){
    var w = window.open('', '_blank');
    if (!w) { toast(t('팝업이 차단됐어요. ryokoplan.com 팝업을 허용해 주세요.','Popup blocked. Allow popups for ryokoplan.com.','ポップアップを許可してください。','請允許彈出視窗。')); return; }
    var data = currentData();
    var lines = cleanLines(data.resultText);
    var title = cityCoverTitle(data);
    var summary = t('Read the city first, then carry it lightly into the trip.','Read the city first, then carry it lightly into the trip.','街を先に読み、旅へ軽く持ち込む。','先讀城市，再輕盈地帶進旅程。');
    var today = new Date().toLocaleDateString(activeLang()==='ko' ? 'ko-KR' : undefined);
    var html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(title) + '</title><style>' +
      '@page{margin:14mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;background:#f5efe8;color:#172331;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;line-height:1.55;letter-spacing:-.01em}.sheet{max-width:840px;margin:0 auto;padding:30px 24px 46px}.actions{position:sticky;top:0;text-align:right;padding:10px 0 16px;background:rgba(245,239,232,.92);backdrop-filter:blur(10px);z-index:2}.actions button{border:0;border-radius:999px;background:#e76f43;color:#fff;font-weight:850;padding:12px 18px;box-shadow:0 10px 24px rgba(231,111,67,.25);cursor:pointer}.cover{border-radius:30px;padding:38px 32px;color:white;background:radial-gradient(circle at 88% 82%,rgba(242,112,69,.72),transparent 34%),linear-gradient(135deg,#102238,#1f3a54 62%,#c86b46);box-shadow:0 20px 48px rgba(24,38,55,.18);margin-bottom:18px;overflow:hidden}.eyebrow{font-size:12px;letter-spacing:.18em;text-transform:uppercase;opacity:.84}.cover h1{font-size:48px;line-height:1.03;margin:16px 0 14px;letter-spacing:-.04em}.cover p{max-width:620px;font-size:19px;opacity:.92}.meta{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}.meta span{font-size:13px;border:1px solid rgba(255,255,255,.27);border-radius:999px;padding:8px 13px;background:rgba(255,255,255,.04)}.pdf-section-card{background:#fff;border:1px solid #eadfd2;border-radius:24px;padding:24px;margin:15px 0;break-inside:avoid;box-shadow:0 14px 34px rgba(31,43,58,.05)}.pdf-section-kicker{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:#c56943;font-weight:900;margin-bottom:12px}.pdf-lead{font-size:17px;color:#2e3946;margin:0;line-height:1.72}.pdf-overview-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:16px}.pdf-overview-grid div{border:1px solid #efe4d8;border-radius:18px;padding:14px 15px;background:#fffaf4}.pdf-overview-grid span{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.10em;color:#9a7b67;font-weight:800;margin-bottom:5px}.pdf-overview-grid strong{font-size:18px;color:#172331}.pdf-chip-row{display:flex;flex-wrap:wrap;gap:8px}.pdf-chip{border:1px solid #eadccf;background:#fbf3eb;border-radius:999px;padding:8px 11px;color:#5b473a;font-size:13px;font-weight:750}.pdf-timeline{position:relative;display:grid;gap:12px}.pdf-timeline:before{content:"";position:absolute;left:41px;top:18px;bottom:18px;width:1px;background:#eadfd2}.pdf-timeline-item{display:grid;grid-template-columns:82px 1fr;gap:14px;align-items:start;position:relative}.pdf-time-badge{position:relative;z-index:1;border-radius:999px;background:#172331;color:#fff;text-align:center;font-size:13px;font-weight:900;padding:9px 0;box-shadow:0 8px 18px rgba(23,35,49,.12)}.pdf-timeline-card{border:1px solid #eee2d6;border-radius:18px;background:#fffaf5;padding:15px 16px}.pdf-timeline-card strong{font-size:17px;color:#172331}.pdf-timeline-card p{margin:6px 0 0;color:#5d6874;font-size:15px}.pdf-note-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.pdf-note-grid article{border:1px solid #eee2d6;border-radius:18px;background:#fffaf5;padding:16px;min-height:142px}.pdf-note-grid span{font-size:12px;color:#c56943;text-transform:uppercase;letter-spacing:.08em;font-weight:900}.pdf-note-grid p{margin:9px 0 0;color:#374453;font-size:14.5px}.pdf-highlight-card{margin:16px 0 10px;border-radius:24px;padding:24px;background:#172331;color:#fff;break-inside:avoid}.pdf-highlight-card span{display:block;color:#f2a078;text-transform:uppercase;letter-spacing:.12em;font-size:12px;font-weight:900;margin-bottom:8px}.pdf-highlight-card strong{display:block;font-size:24px;line-height:1.25}.pdf-depth-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}.pdf-depth-grid article{border:1px solid #eee2d6;border-radius:18px;background:#fffaf5;padding:16px}.pdf-depth-grid span,.pdf-swap-note span{font-size:12px;color:#c56943;text-transform:uppercase;letter-spacing:.08em;font-weight:900}.pdf-depth-grid p,.pdf-swap-note p{margin:8px 0 0;color:#3d4853;font-size:14.5px;line-height:1.62}.pdf-mini-timeline{display:grid;gap:10px}.pdf-mini-timeline div{display:grid;grid-template-columns:76px 1fr;gap:8px;align-items:start;border:1px solid #eee2d6;border-radius:18px;background:#fffaf5;padding:13px 14px}.pdf-mini-timeline b{border-radius:999px;background:#172331;color:#fff;text-align:center;font-size:12px;font-weight:900;padding:8px 0}.pdf-mini-timeline span{font-weight:900;color:#172331}.pdf-mini-timeline p{grid-column:2;margin:0;color:#5d6874;font-size:14.5px}.pdf-swap-note{margin-top:12px;border:1px solid #eee2d6;border-radius:18px;background:#fff7ed;padding:16px}.pdf-swap-note p{margin-top:8px}.footer{margin-top:28px;text-align:center;color:#7d8792;font-size:12px}@media(max-width:620px){.sheet{padding:24px 18px}.cover h1{font-size:40px}.pdf-overview-grid,.pdf-note-grid,.pdf-depth-grid{grid-template-columns:1fr}.pdf-mini-timeline div{grid-template-columns:66px 1fr}.pdf-timeline-item{grid-template-columns:72px 1fr}.pdf-timeline:before{left:35px}}@media print{body{background:#f5efe8}.actions{display:none}.sheet{padding:0}.cover,.pdf-section-card{box-shadow:none}.pdf-note-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
      '</style></head><body><main class="sheet"><div class="actions"><button onclick="window.print()">' + esc(t('Save / Print PDF','Save / Print PDF','PDF保存 / 印刷','保存 / 列印 PDF')) + '</button></div>' +
      '<section class="cover"><div class="eyebrow">RYOKOPLAN · CITY NOTE</div><h1>' + esc(title) + '</h1><p>' + esc(summary) + '</p><div class="meta"><span>' + esc(data.destination) + '</span><span>' + esc(today) + '</span></div></section>' +
      overviewHtml(data) + whyHtml(data, lines) + depthHtml(data) + timelineHtml(data, lines) + v276TimeHtml(data) + notesHtml(data, lines) + saveHtml(data) + '<p class="footer">Ryokoplan · Read the city. Then build the trip.</p></main></body></html>';
    w.document.open(); w.document.write(html); w.document.close();
    try { window.RyokoApp && window.RyokoApp.trackEvent && window.RyokoApp.trackEvent('ryoko_pdf_opened_v262', { destination:data.destination }); } catch(e) {}
    toast(t('PDF 여행 노트를 열었어요.','Opened the PDF city note.','PDF旅ノートを開きました。','已開啟 PDF 城市筆記。'));
  }
  function isPdfButton(el){
    if (!el || !el.closest) return false;
    if (el.closest('#pdfTripBtn,#stickyPdfBtn,#resultPackPdfBtn,[data-v232-print]')) return true;
    var btn = el.closest('button,a,[role="button"]');
    if (!btn) return false;
    var label = (btn.textContent || '').trim().toLowerCase();
    return /pdf/.test(label) || /인쇄|출력|저장 \/ 인쇄|存成 pdf|保存 pdf|pdf保存/.test(label);
  }
  document.addEventListener('click', function(e){
    if (!isPdfButton(e.target)) return;
    e.preventDefault(); e.stopPropagation(); if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    openPdfView();
  }, true);
})();
