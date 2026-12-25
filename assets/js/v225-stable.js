(function(){
if(window.__ryokoV225Stable)return; window.__ryokoV225Stable=true;
function q(s){return document.querySelector(s)} function id(x){return document.getElementById(x)} function val(x,f){var e=id(x);return e&&e.value?e.value:f}
function overlay(){var o=id('v225GenerateOverlay'); if(o)return o; o=document.createElement('div'); o.id='v225GenerateOverlay'; o.innerHTML='<div class="v225-generate-card"><div class="v225-spinner"></div><strong>여행 흐름을 만들고 있어요</strong><p id="v225Line">당신을 위해 골목골목 살펴보는 중이에요.</p><small><b id="v225Count">5</b>초 남았어요</small></div>'; document.body.appendChild(o); return o}
function show(){var o=overlay(),lines=['당신을 위해 골목골목 살펴보는 중이에요.','도시의 분위기와 이동 리듬을 맞추는 중이에요.','너무 빡빡하지 않게 하루 흐름을 정리하고 있어요.','비가 와도 이어질 수 있는 선택지를 확인하고 있어요.'],left=5,i=0;o.classList.add('is-visible');id('v225Count').textContent=left;id('v225Line').textContent=lines[0];clearInterval(window.__v225Timer);window.__v225Timer=setInterval(function(){left--;i=(i+1)%lines.length;if(id('v225Count'))id('v225Count').textContent=Math.max(left,0);if(id('v225Line'))id('v225Line').textContent=lines[i];if(left<=0)clearInterval(window.__v225Timer)},1000)}
function hide(){clearInterval(window.__v225Timer);var o=id('v225GenerateOverlay');if(o)o.classList.remove('is-visible')}

function result(){
  var old=id('v225Result');if(old)old.remove();
  var d=val('destination',''),du=val('duration','2박 3일'),c=val('companion','커플'),s=val('style','여유롭게');
  var key=String(d||'').trim().toLowerCase();
  var city = cityPack(key, d);
  var sec=document.createElement('section');
  sec.id='v225Result';
  sec.className='v225-result v229-result-upgraded';
  sec.innerHTML=
    '<div class="v225-result-cover v229-result-cover">'+
      '<span>Route ready</span>'+
      '<h2>'+city.name+' 여행 흐름이 준비됐어요</h2>'+
      '<p>'+du+' · '+c+' · '+s+' 기준으로, 맛집·카페·볼거리까지 이어지는 하루 흐름으로 정리했습니다.</p>'+
      '<div class="v229-result-tags"><b>현지인 모드</b><b>맛집 후보</b><b>카페/산책</b><b>비 오는 날 대안</b></div>'+
    '</div>'+
    '<div class="v229-local-mode">'+
      '<div><span>Local mode</span><strong>관광지만 찍지 않고, 동네의 리듬을 먼저 잡습니다.</strong><p>'+city.localIntro+'</p></div>'+
    '</div>'+
    '<div class="v229-timeline">'+
      timeline('09:30','Morning',city.morningTitle,city.morning)+
      timeline('12:00','Lunch',city.foodTitle,city.food)+
      timeline('14:00','Afternoon',city.sightTitle,city.sight)+
      timeline('16:00','Cafe',city.cafeTitle,city.cafe)+
      timeline('19:00','Evening',city.eveningTitle,city.evening)+
    '</div>'+
    '<div class="v229-picks-grid">'+
      pick('맛집 후보',city.foodPicks,'Tabelog에서 자주 찾는 분위기의 맛집 타입을 기준으로 잡았습니다. 실제 영업시간과 예약 가능 여부는 방문 전 확인하세요.')+
      pick('카페 후보',city.cafePicks,'동선이 끊기지 않고 쉬어가기 좋은 카페/디저트 축입니다.')+
      pick('볼거리 후보',city.sightPicks,'처음 방문자가 도시의 성격을 빨리 느끼기 좋은 장소입니다.')+
    '</div>'+
    '<div class="v229-editorial-notes">'+
      note('왜 이 흐름이 좋아요','처음부터 많이 넣지 않고, 이동 피로가 적은 축 안에서 식사·카페·볼거리를 연결했습니다.')+
      note('비가 오면',city.rain)+
      note('더 천천히 가려면',city.slow)+
      note('하나만 바꾸면',city.swap)+
    '</div>';
  (id('plannerResult')||q('main')).prepend(sec);
  sec.scrollIntoView({behavior:'smooth',block:'start'});

  function timeline(time,kicker,title,body){
    return '<article class="v229-timeline-card"><div class="v229-time">'+time+'</div><div><span>'+kicker+'</span><strong>'+title+'</strong><p>'+body+'</p></div></article>';
  }
  function pick(title,items,desc){
    return '<article class="v229-pick-card"><span>'+title+'</span><ul>'+items.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><p>'+desc+'</p></article>';
  }
  function note(title,body){
    return '<article><strong>'+title+'</strong><p>'+body+'</p></article>';
  }
}
function cityPack(key, raw){
  var packs={
    tokyo:{name:'Tokyo',localIntro:'도쿄는 한 번에 넓게 보기보다, 한 동네의 밀도와 다음 동네의 대비를 잡을 때 훨씬 편하게 읽힙니다.',morningTitle:'시부야 또는 오모테산도에서 시작',morning:'큰 역에서 바로 움직이기보다, 골목·상점·사람 흐름이 같이 보이는 축으로 천천히 들어갑니다.',foodTitle:'라멘·돈카츠·스시 중 하나로 점심 고정',food:'점심은 줄이 생기기 쉬운 메뉴를 먼저 고르고, 그 주변 산책 동선으로 오후를 이어갑니다.',sightTitle:'하라주쿠-오모테산도-아오야마 축',sight:'쇼핑만 하는 구간이 아니라 건물, 골목, 브랜드 쇼룸이 섞여 있어 도시의 결을 보기 좋습니다.',cafeTitle:'동선 중간의 조용한 카페',cafe:'오후에는 유명 카페 하나보다, 다음 목적지로 가는 길에 쉬기 좋은 카페를 넣는 편이 효율적입니다.',eveningTitle:'신주쿠 또는 에비스로 마무리',evening:'저녁은 돌아가기 쉬운 역세권에서 식사와 짧은 산책을 같이 잡습니다.',foodPicks:['Tabelog에서 자주 보이는 라멘/츠케멘 상위권 타입','예약 가능한 돈카츠·야키토리 계열','역에서 너무 멀지 않은 스시 런치 후보'],cafePicks:['오모테산도 로스터리 카페','다이칸야마 조용한 디저트 카페','시부야 역 근처 짧게 쉬는 카페'],sightPicks:['시부야 스카이 주변','오모테산도 건축 산책','다이칸야마 T-SITE'],rain:'비가 오면 오모테산도·시부야 실내 상점과 역 연결 동선 위주로 줄이고, 전망대나 긴 야외 산책은 빼는 게 좋습니다.',slow:'하라주쿠까지 욕심내지 말고 오모테산도-아오야마 한 축만 천천히 보세요.',swap:'저녁이 피곤하면 신주쿠 대신 에비스나 나카메구로처럼 복귀가 편한 곳으로 바꿉니다.'},
    kyoto:{name:'Kyoto',localIntro:'교토는 유명 절을 많이 찍는 것보다, 아침의 조용한 골목과 오후의 차분한 카페 리듬을 나눠 잡는 편이 좋습니다.',morningTitle:'기온 또는 히가시야마 아침 산책',morning:'사람이 몰리기 전 좁은 길과 사원 주변을 먼저 걸으면 교토의 분위기가 훨씬 잘 보입니다.',foodTitle:'소바·오반자이·가이세키 느낌의 점심',food:'교토는 점심 예약이 가능한 작은 식당을 먼저 잡고 주변 동선을 맞추는 편이 안정적입니다.',sightTitle:'청수사 주변 또는 난젠지 축',sight:'대표 관광지를 하나만 잡고, 그 주변 골목과 정원 시간을 길게 둡니다.',cafeTitle:'말차 디저트 또는 조용한 찻집',cafe:'카페는 이동 중간의 휴식보다 교토 분위기를 느끼는 코스로 넣는 것이 좋습니다.',eveningTitle:'가모강 주변에서 마무리',evening:'저녁은 강변 산책과 가까운 식사 장소를 묶으면 하루가 과하지 않습니다.',foodPicks:['Tabelog에서 자주 찾는 소바/우동 노포 타입','오반자이 정식 후보','예약 가능한 교토식 코스 요리'],cafePicks:['말차 디저트 찻집','가모강 근처 조용한 카페','히가시야마 산책 후 쉬는 카페'],sightPicks:['기온 골목','청수사 주변','난젠지·철학의 길'],rain:'비가 오면 청수사 긴 동선보다 실내 찻집, 작은 미술관, 백화점 식품관을 섞는 편이 낫습니다.',slow:'사원 두 곳을 욕심내지 말고 한 구역에서 오래 머무르세요.',swap:'기온이 붐비면 오카자키나 난젠지 쪽으로 바꾸면 훨씬 차분합니다.'},
    seoul:{name:'Seoul',localIntro:'서울은 큰 관광지보다 동네의 속도가 다릅니다. 궁궐·카페·시장·야경을 한 축으로 묶으면 읽기 쉬워집니다.',morningTitle:'서촌 또는 북촌에서 시작',morning:'궁궐 주변의 낮은 골목을 먼저 걸으면 서울의 오래된 리듬이 보입니다.',foodTitle:'한식 백반·국밥·분식 중 하나로 점심',food:'점심은 지역감이 있는 메뉴로 잡고, 카페나 시장 동선으로 자연스럽게 이어갑니다.',sightTitle:'경복궁-서촌-광화문 축',sight:'관광지와 생활 골목이 가까워 처음 방문자가 서울의 대비를 보기 좋습니다.',cafeTitle:'서촌/익선동 카페 휴식',cafe:'오후 카페는 사진보다 걷다가 쉬기 좋은 위치를 우선합니다.',eveningTitle:'을지로 또는 한강 야경',evening:'저녁은 음식과 짧은 산책이 같이 되는 축으로 마무리합니다.',foodPicks:['현지인이 자주 찾는 국밥/칼국수 타입','서촌 주변 한식 점심 후보','을지로 노포 분위기 식당'],cafePicks:['서촌 한옥 카페','익선동 디저트 카페','광화문 조용한 로스터리'],sightPicks:['경복궁','서촌 골목','을지로 골목 또는 한강'],rain:'비가 오면 궁궐 산책을 줄이고 국립현대미술관, 광화문 실내 공간, 카페를 중심으로 바꾸세요.',slow:'북촌까지 넓히지 말고 서촌-광화문 한 축만 잡아도 충분합니다.',swap:'저녁 야외가 부담되면 을지로 실내 식당과 카페로 마무리하세요.'},
    busan:{name:'Busan',localIntro:'부산은 해안과 시장의 리듬을 같이 잡아야 도시가 잘 읽힙니다. 바다만 보거나 맛집만 가면 흐름이 끊깁니다.',morningTitle:'해운대 또는 광안리 바다로 시작',morning:'아침에는 해안 산책으로 도시의 속도를 천천히 엽니다.',foodTitle:'돼지국밥·밀면·회 중 하나로 점심',food:'부산은 점심 메뉴를 먼저 정하면 오후 이동 방향이 훨씬 쉽게 잡힙니다.',sightTitle:'해안 산책 또는 감천/영도 축',sight:'바다와 언덕, 시장 중 하나의 성격을 골라 깊게 봅니다.',cafeTitle:'바다 전망 카페 또는 로컬 카페',cafe:'카페는 전망만 보지 말고 다음 이동을 줄이는 위치로 고릅니다.',eveningTitle:'광안리 야경 또는 남포동',evening:'밤에는 야경과 식사가 가까운 곳에서 마무리하는 편이 편합니다.',foodPicks:['돼지국밥 유명점 타입','밀면 점심 후보','해산물/회 로컬 식당'],cafePicks:['광안리 바다 전망 카페','영도 창고형 카페','해운대 조용한 카페'],sightPicks:['광안리 해변','흰여울문화마을','자갈치/남포동'],rain:'비가 오면 해안 산책보다 시장, 카페, 실내 전망 동선으로 줄이세요.',slow:'영도까지 넓히지 말고 광안리 또는 해운대 한 축만 잡으세요.',swap:'날씨가 좋으면 카페 대신 해안 산책 시간을 늘리는 것이 좋습니다.'}
  };
  if (packs[key]) return packs[key];
  if (key.indexOf('kyoto')>=0 || key.indexOf('교토')>=0) return packs.kyoto;
  if (key.indexOf('seoul')>=0 || key.indexOf('서울')>=0) return packs.seoul;
  if (key.indexOf('busan')>=0 || key.indexOf('부산')>=0) return packs.busan;
  return {name:raw||'',localIntro:'선택한 도시의 동네 리듬을 먼저 잡으면 이동이 편해집니다.',morningTitle:'아침 산책으로 시작',morning:'숙소 근처에서 가볍게 걸으며 하루 동선을 확인하세요.',foodTitle:'현지 점심 후보',food:'이동 동선 안에서 평이 좋은 식당을 골라보세요.',sightTitle:'대표 명소 한 곳',sight:'욕심내지 말고 핵심 명소 한 곳을 중심으로 보세요.',cafeTitle:'카페에서 쉬어가기',cafe:'오후에는 카페에서 다음 동선을 정리하세요.',eveningTitle:'저녁과 야경',evening:'저녁 식사 후 숙소 근처를 가볍게 걸어보세요.',foodPicks:['현지 맛집 후보'],cafePicks:['조용한 카페 후보'],sightPicks:['대표 명소 후보'],rain:'비가 오면 실내 명소와 카페 중심으로 바꾸세요.',slow:'한 구역에서 천천히 머무르세요.',swap:'붐비면 가까운 동네로 동선을 바꾸세요.'};
}

function fill(){var defs={duration:['1박 2일','2박 3일','3박 4일','4박 5일'],companion:['혼자','커플','가족','친구'],style:['관광 위주','맛집 위주','감성/사진','여유롭게','쇼핑','숨은 장소']};Object.keys(defs).forEach(function(k){var e=id(k);if(!e)return;if(!e.options||e.options.length<2)e.innerHTML=defs[k].map(function(x,i){return '<option value="'+x+'" '+(i===1||(k==='style'&&i===3)?'selected':'')+'>'+x+'</option>'}).join('')})}
/* v235: legacy generic generate handler disabled; v234 city selector owns generation. */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fill);else fill();
})();
