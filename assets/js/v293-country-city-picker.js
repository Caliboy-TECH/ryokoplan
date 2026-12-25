/* v293 country/city picker: referenced by index.html but missing (404). Raises the picker to the top of the planner form and adds Korea/Japan small cities. */
(function(){
'use strict';
var SMALL={
korea:'gyeongju:Gyeongju 경주|jeonju:Jeonju 전주|gangneung:Gangneung 강릉|sokcho:Sokcho 속초|yeosu:Yeosu 여수|tongyeong:Tongyeong 통영|andong:Andong 안동|chuncheon:Chuncheon 춘천|suwon:Suwon 수원|pohang:Pohang 포항|mokpo:Mokpo 목포|suncheon:Suncheon 순천|gongju:Gongju 공주|buyeo:Buyeo 부여|damyang:Damyang 담양|boseong:Boseong 보성|namhae:Namhae 남해|geoje:Geoje 거제|ulsan:Ulsan 울산|daegu:Daegu 대구|daejeon:Daejeon 대전|gwangju:Gwangju 광주|incheon:Incheon 인천|seogwipo:Seogwipo 서귀포',
japan:'kamakura:Kamakura 鎌倉|hakone:Hakone 箱根|nikko:Nikko 日光|kawagoe:Kawagoe 川越|takayama:Takayama 高山|kanazawa:Kanazawa 金沢|matsumoto:Matsumoto 松本|karuizawa:Karuizawa 軽井沢|atami:Atami 熱海|shimoda:Shimoda 下田|kurashiki:Kurashiki 倉敷|onomichi:Onomichi 尾道|matsuyama:Matsuyama 松山|beppu:Beppu 別府|yufuin:Yufuin 由布院|kagoshima:Kagoshima 鹿児島|kumamoto:Kumamoto 熊本|nagasaki:Nagasaki 長崎|okayama:Okayama 岡山|hakodate:Hakodate 函館|aomori:Aomori 青森|sendai:Sendai 仙台|nagano:Nagano 長野|uji:Uji 宇治|nara:Nara 奈良'};
function run(){
 var picker=document.querySelector('.v234-country-city');
 var form=document.getElementById('plannerForm')||(picker&&picker.closest('form'));
 if(picker&&form&&form.firstChild!==picker)form.insertBefore(picker,form.firstChild);
 var country=document.getElementById('countrySelect'),city=document.getElementById('citySelect');
 if(!country||!city||!SMALL[country.value])return;
 var have={};Array.prototype.forEach.call(city.options,function(o){have[o.value]=1;});
 var group=city.querySelector('optgroup[data-v293]');
 if(!group){group=document.createElement('optgroup');group.label='Small cities · 소도시';group.setAttribute('data-v293','1');city.appendChild(group);}
 SMALL[country.value].split('|').forEach(function(item){var p=item.split(':');if(have[p[0]])return;var o=document.createElement('option');o.value=p[0];o.textContent=p[1];group.appendChild(o);});
 if(country&&!country.__v293b){country.__v293b=1;country.addEventListener('change',function(){setTimeout(run,0);setTimeout(run,80);});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0;var iv=setInterval(function(){run();if(++n>20)clearInterval(iv);},400);
})();
