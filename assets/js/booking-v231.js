
(function(){
  if(window.__ryokoV237AffiliateHandoff) return;
  window.__ryokoV237AffiliateHandoff = true;

  var LINKS = {
    klook: 'https://klook.tpx.lu/bu9IjVkI',
    aviasales: 'https://aviasales.tpx.lu/hY8yglmr',
    yesim: 'https://yesim.tpx.lu/YNhcLPhP',
    kiwitaxi: 'https://kiwitaxi.tpx.lu/9awuodNT',
    bikesbooking: 'https://bikesbooking.tpx.lu/1CnmF6k2'
  };

  function id(x){ return document.getElementById(x); }
  function q(s, root){ return (root || document).querySelector(s); }
  function enc(s){ return encodeURIComponent(String(s || 'Tokyo')); }

  function cityValue(){
    var select = id('citySelect');
    var custom = id('customCity');
    var hidden = id('destination');
    if(select && select.value && select.value !== 'Custom') return select.value;
    if(custom && custom.value.trim()) return custom.value.trim();
    if(hidden && hidden.value) return hidden.value;
    return 'Tokyo';
  }

  function countryValue(){
    var country = id('countrySelect');
    if(country && country.value === 'korea') return 'Korea';
    if(country && country.value === 'japan') return 'Japan';
    return cityValue();
  }

  function withUtm(url, name){
    var sep = url.indexOf('?') >= 0 ? '&' : '?';
    return url + sep + 'utm_source=ryokoplan&utm_medium=planner&utm_campaign=' + encodeURIComponent(name);
  }

  function card(label, title, desc, href){
    return '<a class="v237-affiliate-card" href="' + href + '" target="_blank" rel="noopener">' +
      '<span>' + label + '</span>' +
      '<strong>' + title + '</strong>' +
      '<p>' + desc + '</p>' +
    '</a>';
  }

  function addAffiliateBlock(){
    var result = id('v225Result');
    if(!result || result.querySelector('.v237-affiliate-handoff')) return;

    var city = cityValue();
    var country = countryValue();
    var bookingUrl = 'https://www.booking.com/searchresults.html?ss=' + enc(city);
    var mapsUrl = 'https://www.google.com/maps/search/' + enc(city + ' hotel area');
    var foodUrl = 'https://www.google.com/search?q=' + enc(city + ' local food cafe travel');

    var block = document.createElement('div');
    block.className = 'v237-affiliate-handoff';
    block.innerHTML =
      '<div class="v237-affiliate-head">' +
        '<span>Next step</span>' +
        '<strong>이제 예약 가능한 것부터 바로 이어가세요</strong>' +
        '<p>숙소보다 먼저 붙일 수 있는 액티비티, eSIM, 공항 이동, 항공권, 바이크 렌탈 링크를 정리했습니다.</p>' +
      '</div>' +
      '<div class="v237-affiliate-grid">' +
        card('Klook', '액티비티·입장권 보기', city + ' 투어, 입장권, 체험을 확인합니다.', withUtm(LINKS.klook, 'klook')) +
        card('Yesim', 'eSIM 준비하기', country + ' 여행용 eSIM을 미리 준비합니다.', withUtm(LINKS.yesim, 'yesim')) +
        card('Kiwitaxi', '공항 픽업·택시 예약', '공항에서 숙소까지 이동을 미리 잡습니다.', withUtm(LINKS.kiwitaxi, 'kiwitaxi')) +
        card('Aviasales', '저렴한 항공권 찾기', city + ' 항공권 가격을 비교합니다.', withUtm(LINKS.aviasales, 'aviasales')) +
        card('BikesBooking', '바이크·스쿠터 렌탈', '렌터카가 부담될 때 현지 이동 수단을 찾아봅니다.', withUtm(LINKS.bikesbooking, 'bikesbooking')) +
        card('Booking.com', '숙소 검색', '승인 전 일반 검색 링크입니다. 숙소 위치 확인용으로 둡니다.', bookingUrl) +
      '</div>' +
      '<div class="v237-secondary-links">' +
        '<a href="' + mapsUrl + '" target="_blank" rel="noopener">숙소 위치 지도 보기</a>' +
        '<a href="' + foodUrl + '" target="_blank" rel="noopener">맛집·카페 후보 검색</a>' +
      '</div>' +
      '<small>Klook, Yesim, Kiwitaxi, Aviasales, BikesBooking은 Travelpayouts 제휴 링크입니다. Booking.com은 승인 전 일반 검색 링크로 유지했습니다.</small>';

    result.appendChild(block);
  }

  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('#submitBtn,.v225-generate-btn') : null;
    if(!btn) return;
    setTimeout(addAffiliateBlock, 5600);
    setTimeout(addAffiliateBlock, 6500);
  }, true);

  document.addEventListener('ryoko:v234-result', function(){
    setTimeout(addAffiliateBlock, 120);
  });

  window.addEventListener('pageshow', addAffiliateBlock);
})();
