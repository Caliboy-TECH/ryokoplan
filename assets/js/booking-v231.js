
(function(){
  if(window.__ryokoV231BookingHandoff) return;
  window.__ryokoV231BookingHandoff = true;

  function id(x){ return document.getElementById(x); }
  function enc(s){ return encodeURIComponent(String(s || 'Tokyo')); }

  function cityValue(){
    var input = id('destination');
    return input && input.value ? input.value : 'Tokyo';
  }

  function addBooking(){
    var result = id('v225Result');
    if(!result || result.querySelector('.v231-booking-handoff')) return;
    var city = cityValue();
    var bookingUrl = 'https://www.booking.com/searchresults.html?ss=' + enc(city);
    var mapsUrl = 'https://www.google.com/maps/search/' + enc(city + ' hotel area');
    var foodUrl = 'https://www.google.com/search?q=' + enc(city + ' Tabelog restaurant cafe');

    var block = document.createElement('div');
    block.className = 'v231-booking-handoff';
    block.innerHTML =
      '<div><span>Book next</span><strong>이 흐름이 마음에 들면 바로 예약 단계로 이어가세요</strong><p>숙소는 동선의 시작점을 기준으로 보고, 맛집과 카페는 방문 전 영업시간·예약 가능 여부를 확인하세요.</p></div>' +
      '<div class="v231-booking-actions">' +
      '<a href="' + bookingUrl + '" target="_blank" rel="noopener">Booking.com 숙소 보기</a>' +
      '<a href="' + mapsUrl + '" target="_blank" rel="noopener">숙소 위치 지도 보기</a>' +
      '<a href="' + foodUrl + '" target="_blank" rel="noopener">맛집 후보 검색</a>' +
      '</div>' +
      '<small>Affiliate ID는 아직 넣지 않은 일반 연결입니다. 승인 후 링크 파라미터만 교체하면 됩니다.</small>';
    result.appendChild(block);
  }

  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('#submitBtn,.v225-generate-btn') : null;
    if(!btn) return;
    setTimeout(addBooking, 5600);
    setTimeout(addBooking, 6500);
  }, true);

  window.addEventListener('pageshow', addBooking);
})();
