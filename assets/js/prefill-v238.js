
(function(){
  if(window.__ryokoV238Prefill) return;
  window.__ryokoV238Prefill = true;

  function id(x){ return document.getElementById(x); }
  function getParam(name){
    try { return new URLSearchParams(location.search).get(name); } catch(e){ return null; }
  }

  function chooseCity(city){
    if(!city) return;
    var knownJapan = ['Tokyo','Kyoto','Osaka','Fukuoka','Sapporo','Okinawa'];
    var knownKorea = ['Seoul','Busan','Jeju','Gyeongju'];
    var country = id('countrySelect');
    var citySelect = id('citySelect');
    var custom = id('customCity');
    var destination = id('destination');

    if(country){
      if(knownJapan.indexOf(city) >= 0) country.value = 'japan';
      else if(knownKorea.indexOf(city) >= 0) country.value = 'korea';
      else country.value = 'other';
      country.dispatchEvent(new Event('change', {bubbles:true}));
    }

    setTimeout(function(){
      citySelect = id('citySelect');
      custom = id('customCity');
      destination = id('destination');

      if(citySelect){
        var values = Array.prototype.slice.call(citySelect.options).map(function(o){return o.value;});
        if(values.indexOf(city) >= 0) {
          citySelect.value = city;
          citySelect.dispatchEvent(new Event('change', {bubbles:true}));
        } else {
          citySelect.value = 'Custom';
          citySelect.dispatchEvent(new Event('change', {bubbles:true}));
          if(custom) custom.value = city;
        }
      }
      if(destination) destination.value = city;
    }, 120);
  }

  function init(){
    var city = getParam('city');
    if(city) chooseCity(city);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
