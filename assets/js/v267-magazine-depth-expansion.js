(function(){
  if(window.__ryokoV267MagazineDepth) return;
  window.__ryokoV267MagazineDepth = true;

  var CITY = {
    Tokyo: {
      label:'2026 city mood update',
      title:'Tokyo is not one city. It is a sequence of speeds.',
      subtitle:'도쿄는 더 많이 보는 도시가 아니라, 동네별 속도를 읽어야 편해지는 도시입니다.',
      cover:'Tokyo works better when you stop trying to cover everything. Start with one neighborhood, then let the next one change the pace.',
      mood:'시부야는 빠르고, 오모테산도는 정돈되어 있고, 다이칸야마는 조용합니다. 2026년 여행 흐름에서도 도쿄는 “핫플을 많이 찍는 도시”보다 “동네를 잘 이어야 하는 도시”에 가깝습니다.',
      best:'처음 가는 도쿄, 쇼핑과 카페를 같이 보고 싶은 여행자, 너무 빡빡한 관광보다 동네 분위기를 남기고 싶은 사람에게 좋습니다.',
      first:'Shibuya → Omotesando → Daikanyama → Ebisu. 전망 하나, 점심 하나, 걷기 좋은 거리 하나, 저녁 동네 하나만 고정하면 충분합니다.',
      returnTrip:'두 번째 방문이라면 Asakusa나 Shinjuku를 줄이고, Kiyosumi-shirakawa, Kuramae, Nakameguro처럼 낮은 속도의 동네를 넣는 편이 더 좋습니다.',
      rainy:'비가 오면 Shibuya Scramble Square, Omotesando Hills, Ginza/Yurakucho 실내 쇼핑축, 백화점 식품관, 로스터리 카페 중심으로 압축하세요.',
      night:'밤은 신주쿠보다 Ebisu나 Nakameguro 쪽이 더 부드럽습니다. 도쿄의 밤을 처음 보는 사람은 전망대보다 저녁 식사 후 걷는 골목이 오래 남습니다.',
      local:'SNS에서는 Shibuya crossing, teamLab, convenience-store food가 계속 반복되지만, 실제 만족도는 “어느 역에서 식사하고 어느 골목에서 쉬는지”에서 갈립니다.',
      skip:'첫날부터 Asakusa, Shibuya, Harajuku, Shinjuku, Odaiba를 모두 넣는 일정. 이동은 많은데 도시는 얕게 남습니다.',
      save:'Start with neighborhood rhythm, not landmark pressure.',
      timeline:[
        ['09:30','City opening','Shibuya Sky 주변에서 도시의 첫 밀도를 느끼기. 전망은 하나면 충분합니다.'],
        ['12:00','Lunch anchor','라멘, 돈카츠, 츠케멘처럼 줄이 길 수 있는 식사는 먼저 고정합니다.'],
        ['14:00','Design walk','Omotesando는 매장보다 건물과 거리 간격을 보는 구간입니다.'],
        ['16:30','Slow exit','Daikanyama 또는 Nakameguro에서 카페와 골목을 넣어 속도를 낮춥니다.'],
        ['19:00','Soft close','Ebisu 쪽에서 야키토리, 이자카야, 조용한 저녁으로 마무리합니다.']
      ],
      chips:['Shibuya','Omotesando','Daikanyama','Ebisu','Rainy indoor option'],
      official:'https://www.gotokyo.org/en/index.html'
    },
    Seoul: {
      label:'2026 neighborhood note',
      title:'Seoul is not one mood.',
      subtitle:'서울은 랜드마크보다 동네 선택이 더 중요한 도시입니다.',
      cover:'Seoul gets better when you stop crossing the city all day. Pick one rhythm: old Seoul, trend Seoul, or night Seoul.',
      mood:'서울은 2026년에도 K-culture, 로컬 브랜드, 카페, 팝업, 한옥 골목이 동시에 움직이는 도시입니다. 그래서 “서울 전체”보다 “오늘의 동네 속도”를 먼저 정해야 합니다.',
      best:'처음 서울을 방문하는 사람, 한국적인 골목과 요즘 서울의 트렌드를 같이 느끼고 싶은 사람, 카페·쇼핑·음식 흐름을 중요하게 보는 여행자에게 좋습니다.',
      first:'Seochon → Gyeongbokgung → Euljiro. 낮에는 서촌과 궁궐 주변을 느리게 보고, 밤에는 을지로에서 오래된 밀도와 식사를 연결합니다.',
      returnTrip:'두 번째 방문이라면 Seongsu → Seoul Forest → Hannam 또는 Yongsan으로 잡는 편이 좋습니다. 성수는 팝업과 로컬 브랜드, 한남은 편집숍과 식사 흐름이 강합니다.',
      rainy:'비가 오면 궁궐 산책을 줄이고 국립현대미술관 서울, DDP, 더현대/백화점, 성수 실내 팝업, 카페 중심으로 바꾸세요.',
      night:'서울의 밤은 홍대 하나로 끝나지 않습니다. 을지로는 오래된 거리의 밀도, 한남은 부드러운 식사, 성수는 젊은 브랜드와 카페 흐름이 강합니다.',
      local:'SNS에서는 성수 팝업, 한남 편집숍, 북촌 한옥길, 카페 투어가 자주 반복됩니다. 하지만 주민 동네인 북촌은 조용히, 짧게, 낮 시간에 보는 편이 맞습니다.',
      skip:'강남, 홍대, 북촌, 성수, 한강을 하루에 모두 넣는 일정. 지하철은 편해도 감정선이 끊깁니다.',
      save:'Choose the neighborhood first. Seoul will organize itself.',
      timeline:[
        ['10:00','Old Seoul start','서촌 골목과 경복궁 주변에서 서울의 오래된 리듬을 시작합니다.'],
        ['12:30','Korean lunch','칼국수, 백반, 국밥처럼 오래 걷기 전 안정적인 점심을 먼저 잡습니다.'],
        ['15:00','Cafe pause','서촌 한옥 카페 또는 광화문 조용한 카페로 템포를 낮춥니다.'],
        ['17:30','Euljiro shift','을지로로 넘어가면 도시의 질감이 갑자기 바뀝니다.'],
        ['19:30','Night close','노포, 바, 한식 저녁 중 하나로 하루를 닫습니다.']
      ],
      chips:['Seochon','Gyeongbokgung','Euljiro','Seongsu','Hannam'],
      official:'https://english.visitseoul.net/index'
    },
    Kyoto: {
      label:'Responsible slow travel',
      title:'Kyoto gets worse when you rush it.',
      subtitle:'교토는 많이 찍는 도시가 아니라, 시간을 골라야 좋아지는 도시입니다.',
      cover:'Kyoto is not a checklist. It is a timing problem. The same street feels different before the crowd arrives.',
      mood:'교토는 2026년에도 과밀한 명소와 조용한 골목이 공존합니다. 그래서 핵심은 “더 많이 보기”가 아니라 “어느 시간대에 어느 구역을 오래 둘 것인가”입니다.',
      best:'사원, 골목, 찻집, 강변 산책을 천천히 즐기고 싶은 사람에게 좋습니다. 빠른 인증샷 여행보다 느린 하루를 원하는 여행자에게 잘 맞습니다.',
      first:'Gion → Higashiyama → Kamo River. 처음이라면 기온과 히가시야마를 오전에 보고, 오후에는 찻집과 가모강으로 템포를 낮추세요.',
      returnTrip:'두 번째 방문이라면 Nanzenji, Philosopher’s Path, Kurama/Kibune, Ohara처럼 중심부 밖의 느린 구간을 넣는 편이 좋습니다.',
      rainy:'비가 오면 야외 사원 수를 줄이고 찻집, 작은 미술관, 백화점 식품관, 실내 공예 숍으로 바꾸세요. 교토의 비는 무리하지 않을 때 더 좋습니다.',
      night:'밤에는 기온 중심보다 가모강 주변이나 조용한 식사 동선이 낫습니다. 교토의 밤은 밝은 간판보다 낮은 조도와 골목의 간격이 더 중요합니다.',
      local:'SNS에서는 후시미이나리와 아라시야마 대나무숲이 반복되지만, 혼잡 시간대에 가면 이미지와 실제 경험의 차이가 큽니다. 아침·저녁·비 오는 날 대안을 따로 생각해야 합니다.',
      skip:'기요미즈데라, 후시미이나리, 아라시야마, 니시키시장, 기온을 하루에 다 넣는 일정. 교토가 아니라 이동 피로만 남습니다.',
      save:'Kyoto is better as one quiet area, not five famous stops.',
      timeline:[
        ['08:30','Quiet opening','기온 또는 히가시야마 골목은 사람이 적을 때 먼저 봅니다.'],
        ['11:30','Temple pause','사원은 하나만 깊게 보고, 사진보다 머무는 시간을 남깁니다.'],
        ['13:00','Obanzai / soba','점심은 동네 안에서 작게 고정합니다. 멀리 이동하지 않는 게 핵심입니다.'],
        ['15:00','Tea house break','말차, 디저트, 작은 찻집을 넣어 오후를 느리게 만듭니다.'],
        ['18:00','Kamo River close','가모강 주변 산책과 저녁으로 하루를 부드럽게 닫습니다.']
      ],
      chips:['Gion','Higashiyama','Nanzenji','Kamo River','Rainy tea house'],
      official:'https://kyoto.travel/en/'
    }
  };

  function injectStyle(){
    if(document.getElementById('v267MagazineDepthStyle')) return;
    var css = `
      .v267-depth-panel{margin:26px auto 170px;max-width:860px;display:grid;gap:16px;color:#152334;}
      .v267-cover{position:relative;overflow:hidden;border-radius:30px;padding:26px;border:1px solid rgba(225,214,199,.95);background:linear-gradient(135deg,#13263a,#274d66 64%,#ee7c4c);box-shadow:0 24px 64px rgba(21,39,58,.14);color:#fff;}
      .v267-cover span{display:inline-flex;padding:8px 11px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.20);font-size:11px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.78);}
      .v267-cover h2{margin:18px 0 10px;font-size:clamp(31px,6vw,52px);line-height:1.02;letter-spacing:-.06em;max-width:11ch;}
      .v267-cover p{margin:0;color:rgba(255,255,255,.84);line-height:1.65;max-width:48ch;}
      .v267-cover blockquote{margin:18px 0 0;padding:16px;border-radius:20px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.16);line-height:1.58;color:#fff;}
      .v267-chip-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}.v267-chip-row b{font-size:12px;color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);padding:8px 10px;border-radius:999px;}
      .v267-note-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.v267-note-card,.v267-route,.v267-small-card,.v267-highlight{border:1px solid rgba(225,214,199,.95);background:#fffdf8;border-radius:24px;padding:20px;box-shadow:0 14px 34px rgba(21,39,58,.06)}
      .v267-note-card span,.v267-route span,.v267-small-card span,.v267-highlight span{display:block;color:#a46d48;font-size:11px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;margin-bottom:8px}.v267-note-card strong,.v267-route strong,.v267-small-card strong{display:block;font-size:19px;line-height:1.25;letter-spacing:-.035em;margin-bottom:8px}.v267-note-card p,.v267-route p,.v267-small-card p,.v267-highlight p{margin:0;color:#5f6d7b;line-height:1.7}.v267-route{display:grid;gap:14px}.v267-timeline{display:grid;gap:10px}.v267-time{display:grid;grid-template-columns:72px 1fr;gap:10px;align-items:start}.v267-time b{display:inline-flex;align-items:center;justify-content:center;min-height:38px;border-radius:999px;background:#fff3ea;color:#c9673e;border:1px solid rgba(255,116,72,.26);font-size:13px}.v267-time div{padding:13px 14px;border-radius:18px;background:#fffaf3;border:1px solid rgba(225,214,199,.82)}.v267-time strong{font-size:16px;margin:0 0 5px}.v267-time p{font-size:14px}.v267-mini-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.v267-highlight{background:linear-gradient(135deg,#fff6ed,#fffdf8)}.v267-highlight strong{display:block;font-size:24px;line-height:1.16;letter-spacing:-.045em}.v267-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.v267-actions a{text-decoration:none;font-weight:900;border-radius:999px;padding:12px 15px}.v267-actions a:first-child{background:#ff7448;color:#fff}.v267-actions a:last-child{background:#fff;color:#152334;border:1px solid rgba(225,214,199,.95)}
      @media(max-width:720px){.v267-note-grid,.v267-mini-grid{grid-template-columns:1fr}.v267-cover{padding:22px}.v267-time{grid-template-columns:64px 1fr}.v267-cover h2{font-size:38px}}
    `;
    var st=document.createElement('style'); st.id='v267MagazineDepthStyle'; st.textContent=css; document.head.appendChild(st);
  }

  function esc(s){return String(s||'').replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];});}
  function enc(s){return encodeURIComponent(String(s||''));}
  function baseData(city){try{return JSON.parse(document.getElementById('v241CityData').textContent)[city]||{};}catch(e){return {};}}
  function render(city){
    var d=CITY[city]; if(!d) return false;
    injectStyle();
    var b=baseData(city);
    var timeline=d.timeline.map(function(x){return '<article class="v267-time"><b>'+esc(x[0])+'</b><div><strong>'+esc(x[1])+'</strong><p>'+esc(x[2])+'</p></div></article>';}).join('');
    var chips=d.chips.map(function(x){return '<b>'+esc(x)+'</b>';}).join('');
    var html='<section class="v267-depth-panel">'+
      '<article class="v267-cover"><span>'+esc(d.label)+'</span><h2>'+esc(d.title)+'</h2><p>'+esc(d.subtitle)+'</p><blockquote>'+esc(d.cover)+'</blockquote><div class="v267-chip-row">'+chips+'</div><div class="v267-actions"><a href="../index.html?city='+enc(city)+'">이 도시로 플랜 만들기</a><a target="_blank" rel="noopener" href="'+esc(d.official)+'">Official city guide</a></div></article>'+
      '<div class="v267-note-grid"><article class="v267-note-card"><span>City mood</span><strong>도시의 리듬</strong><p>'+esc(d.mood)+'</p></article><article class="v267-note-card"><span>Best for</span><strong>잘 맞는 여행자</strong><p>'+esc(d.best)+'</p></article><article class="v267-note-card"><span>First-time route</span><strong>처음이라면</strong><p>'+esc(d.first)+'</p></article><article class="v267-note-card"><span>Return-trip route</span><strong>두 번째라면</strong><p>'+esc(d.returnTrip)+'</p></article></div>'+
      '<article class="v267-route"><span>Route timeline</span><strong>'+esc(city)+' day rhythm</strong><div class="v267-timeline">'+timeline+'</div></article>'+
      '<div class="v267-mini-grid"><article class="v267-small-card"><span>Rainy-day route</span><strong>비 오는 날</strong><p>'+esc(d.rainy)+'</p></article><article class="v267-small-card"><span>Night rhythm</span><strong>저녁 이후</strong><p>'+esc(d.night)+'</p></article><article class="v267-small-card"><span>Local note</span><strong>SNS와 실제 경험 사이</strong><p>'+esc(d.local)+'</p></article></div>'+
      '<div class="v267-note-grid"><article class="v267-note-card"><span>One thing to skip</span><strong>빼야 좋아지는 것</strong><p>'+esc(d.skip)+'</p></article><article class="v267-highlight"><span>One thing to save</span><strong>'+esc(d.save)+'</strong><p>Read the city. Then build the trip.</p></article></div>'+
    '</section>';
    var box=document.getElementById('cityDetail'); if(!box) return false; box.innerHTML=html; box.hidden=false; box.scrollIntoView({behavior:'smooth',block:'start'}); try{sessionStorage.setItem('ryokoplan:magCity',city);}catch(e){}; return true;
  }

  function polishCards(){
    var meta={Tokyo:['2026 city mood','도쿄는 한 도시가 아니라 속도가 다른 동네들의 연결입니다.'],Seoul:['2026 neighborhood note','서울은 궁궐보다 동네 선택이 먼저입니다. 서촌, 성수, 을지로가 서로 다른 서울을 보여줍니다.'],Kyoto:['Responsible slow travel','교토는 더 많이 찍을수록 흐려집니다. 시간대와 한 구역의 깊이가 핵심입니다.']};
    Object.keys(meta).forEach(function(city){
      var card=document.querySelector('.v241-city-card[data-city="'+city+'"]'); if(!card) return;
      var span=card.querySelector('span'), p=card.querySelector('p');
      if(span) span.textContent=meta[city][0]; if(p) p.textContent=meta[city][1];
    });
    var head=document.querySelector('.v241-section-head .section-title'); if(head) head.textContent='도시를 먼저 읽는 2026 매거진 노트';
    var desc=document.querySelector('.v241-section-head .section-desc'); if(desc) desc.textContent='공식 관광 정보와 2026년 SNS 여행 패턴을 참고하되, Ryokoplan식 동네 리듬과 저장 가능한 여행 노트로 다시 정리했습니다.';
  }

  document.addEventListener('DOMContentLoaded',polishCards);
  document.addEventListener('click',function(e){
    var btn=e.target.closest&&e.target.closest('[data-open-city]'); if(!btn) return;
    var city=btn.getAttribute('data-open-city');
    if(!CITY[city]) return;
    e.preventDefault(); e.stopImmediatePropagation(); render(city);
  },true);
  window.addEventListener('pageshow',function(){try{var c=sessionStorage.getItem('ryokoplan:magCity'); if(CITY[c]) render(c);}catch(e){}});
})();
