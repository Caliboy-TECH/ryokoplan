/* v294: mobile buttons + raised city picker + KR/JP small cities.
   v293 files were referenced before they existed (404, cached), and the
   live country value is 'Japan'/'Korea' capitalised, so normalise it. */
(function(){
'use strict';
var SMALL={
korea:'Gyeongju 경주|Jeonju 전주|Gangneung 강릉|Sokcho 속초|Yeosu 여수|Tongyeong 통영|Andong 안동|Chuncheon 춘천|Suwon 수원|Pohang 포항|Mokpo 목포|Suncheon 순천|Gongju 공주|Buyeo 부여|Damyang 담양|Boseong 보성|Namhae 남해|Geoje 거제|Ulsan 울산|Daegu 대구|Daejeon 대전|Gwangju 광주|Incheon 인천|Seogwipo 서귀포',
japan:'Kamakura 鎌倉|Hakone 箱根|Nikko 日光|Kawagoe 川越|Takayama 高山|Kanazawa 金沢|Matsumoto 松本|Karuizawa 軽井沢|Atami 熱海|Shimoda 下田|Kurashiki 倉敷|Onomichi 尾道|Matsuyama 松山|Beppu 別府|Yufuin 由布院|Kagoshima 鹿児島|Kumamoto 熊本|Nagasaki 長崎|Okayama 岡山|Hakodate 函館|Aomori 青森|Sendai 仙台|Nagano 長野|Uji 宇治|Nara 奈良'};
function css(){if(document.getElementById('v294-css'))return;var s=document.createElement('style');s.id='v294-css';s.textContent='button,a,select,input,label,[role=button]{touch-action:manipulation;-webkit-tap-highlight-color:rgba(255,107,53,.25)}button,.btn,select,input{min-height:48px}select,input{font-size:16px!important}.v225-hero::before,.v225-hero::after{pointer-events:none!important}#v232Toast,.v290-toast,[class*=toast]{pointer-events:none!important}body{padding-bottom:132px}#planner,.v225-planner-card{scroll-margin-top:84px;position:relative;z-index:2}.v234-country-city{position:relative;z-index:5;margin:0 0 14px;padding:14px;border:1px solid rgba(255,107,53,.5);border-radius:18px;background:rgba(255,107,53,.08)}.v234-country-city select{width:100%;pointer-events:auto!important}.v294-note{font-size:12px;opacity:.8;margin-top:6px}';document.head.appendChild(s);}
function run(){
 css();
 var picker=document.querySelector('.v234-country-city');
 var form=document.getElementById('plannerForm')||(picker&&picker.closest('form'));
 if(picker&&form&&form.firstChild!==picker)form.insertBefore(picker,form.firstChild);
 if(picker&&!picker.querySelector('.v294-note')){var n=document.createElement('div');n.className='v294-note';n.textContent='Small cities included · 한국·일본 소도시 포함';picker.appendChild(n);}
 var country=document.getElementById('countrySelect'),city=document.getElementById('citySelect');
 if(!country||!city)return;
 var key=String(country.value||'').toLowerCase();
 if(!SMALL[key])return;
 var have={};Array.prototype.forEach.call(city.options,function(o){have[o.value]=1;});
 var group=city.querySelector('optgroup[data-v294]');
 if(!group){group=document.createElement('optgroup');group.label='Small cities · 소도시';group.setAttribute('data-v294','1');city.appendChild(group);}
 SMALL[key].split('|').forEach(function(label){var name=label.split(' ')[0];if(have[name])return;var o=document.createElement('option');o.value=name;o.textContent=label;group.appendChild(o);});
}
function unstick(){document.querySelectorAll('[class*=loading],[id*=loading],[class*=overlay],[id*=overlay]').forEach(function(el){if(/reading the city|loading/i.test(el.textContent||'')&&el.offsetParent!==null)setTimeout(function(){el.style.display='none';el.style.pointerEvents='none';},2600);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0;var iv=setInterval(function(){run();if(++n>40)clearInterval(iv);},500);
document.addEventListener('change',function(){setTimeout(run,0);setTimeout(run,90);});
document.addEventListener('click',function(){setTimeout(run,60);unstick();},true);
})();
/* v294: mobile buttons + raised city picker + KR/JP small cities. */
(function(){
'use strict';
var SMALL={
korea:'Gyeongju 경주|Jeonju 전주|Gangneung 강릉|Sokcho 속초|Yeosu 여수|Tongyeong 통영|Andong 안동|Chuncheon 춘천|Suwon 수원|Pohang 포항|Mokpo 목포|Suncheon 순천|Gongju 공주|Buyeo 부여|Damyang 담양|Boseong 보성|Namhae 남해|Geoje 거제|Ulsan 울산|Daegu 대구|Daejeon 대전|Gwangju 광주|Incheon 인천|Seogwipo 서귀포',
japan:'Kamakura 鎌倉|Hakone 箱根|Nikko 日光|Kawagoe 川越|Takayama 高山|Kanazawa 金沢|Matsumoto 松本|Karuizawa 軽井沢|Atami 熱海|Shimoda 下田|Kurashiki 倉敷|Onomichi 尾道|Matsuyama 松山|Beppu 別府|Yufuin 由布院|Kagoshima 鹿児島|Kumamoto 熊本|Nagasaki 長崎|Okayama 岡山|Hakodate 函館|Aomori 青森|Sendai 仙台|Nagano 長野|Uji 宇治|Nara 奈良'};
function css(){if(document.getElementById('v294-css'))return;var s=document.createElement('style');s.id='v294-css';s.textContent='button,a,select,input,label,[role=button]{touch-action:manipulation;-webkit-tap-highlight-color:rgba(255,107,53,.25)}button,.btn,select,input{min-height:48px}select,input{font-size:16px!important}.v225-hero::before,.v225-hero::after{pointer-events:none!important}#v232Toast,.v290-toast,[class*=toast]{pointer-events:none!important}body{padding-bottom:132px}#planner{scroll-margin-top:84px;position:relative;z-index:2}.v234-destination-block{position:relative;z-index:5;border:1px solid rgba(255,107,53,.5)!important;background:rgba(255,107,53,.08)!important}.v234-destination-block select{pointer-events:auto!important}.v294-note{font-size:12px;opacity:.8;margin-top:6px}';document.head.appendChild(s);}
function run(){
 css();
 var picker=document.querySelector('.v234-destination-block');
 var planner=document.getElementById('planner');
 if(picker&&planner&&planner.firstElementChild!==picker)planner.insertBefore(picker,planner.firstElementChild);
 if(picker&&!picker.querySelector('.v294-note')){var n=document.createElement('div');n.className='v294-note';n.textContent='Small cities included · 한국·일본 소도시 포함';picker.appendChild(n);}
 var country=document.getElementById('countrySelect'),city=document.getElementById('citySelect');
 if(!country||!city)return;
 var key=String(country.value||'').toLowerCase();
 if(!SMALL[key])return;
 var have={};Array.prototype.forEach.call(city.options,function(o){have[o.value]=1;});
 var group=city.querySelector('optgroup[data-v294]');
 if(!group){group=document.createElement('optgroup');group.label='Small cities · 소도시';group.setAttribute('data-v294','1');city.appendChild(group);}
 SMALL[key].split('|').forEach(function(label){var name=label.split(' ')[0];if(have[name])return;var o=document.createElement('option');o.value=name;o.textContent=label;group.appendChild(o);});
}
function unstick(){document.querySelectorAll('[class*=loading],[id*=loading],[class*=overlay],[id*=overlay]').forEach(function(el){if(/reading the city|loading/i.test(el.textContent||'')&&el.offsetParent!==null)setTimeout(function(){el.style.display='none';el.style.pointerEvents='none';},2600);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0;var iv=setInterval(function(){run();if(++n>40)clearInterval(iv);},500);
document.addEventListener('change',function(){setTimeout(run,0);setTimeout(run,90);});
document.addEventListener('click',function(){setTimeout(run,60);unstick();},true);
})();
