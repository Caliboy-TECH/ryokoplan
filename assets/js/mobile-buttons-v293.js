/* v293 mobile fix: buttons tappable, city picker raised, KR/JP small cities. This file was referenced by index.html but missing (404), so none of it ran. */
(function(){
'use strict';
if(window.__ryokoV293)return;window.__ryokoV293=1;
var SMALL={
korea:[['gyeongju','Gyeongju 경주'],['jeonju','Jeonju 전주'],['gangneung','Gangneung 강릉'],['sokcho','Sokcho 속초'],['yeosu','Yeosu 여수'],['tongyeong','Tongyeong 통영'],['andong','Andong 안동'],['chuncheon','Chuncheon 춘천'],['suwon','Suwon 수원'],['pohang','Pohang 포항'],['mokpo','Mokpo 목포'],['suncheon','Suncheon 순천'],['gongju','Gongju 공주'],['buyeo','Buyeo 부여'],['damyang','Damyang 담양'],['boseong','Boseong 보성'],['namhae','Namhae 남해'],['geoje','Geoje 거제'],['ulsan','Ulsan 울산'],['daegu','Daegu 대구'],['daejeon','Daejeon 대전'],['gwangju','Gwangju 광주'],['incheon','Incheon 인천'],['seogwipo','Seogwipo 서귀포']],
japan:[['kamakura','Kamakura 鎌倉'],['hakone','Hakone 箱根'],['nikko','Nikko 日光'],['kawagoe','Kawagoe 川越'],['takayama','Takayama 高山'],['kanazawa','Kanazawa 金沢'],['matsumoto','Matsumoto 松本'],['karuizawa','Karuizawa 軽井沢'],['atami','Atami 熱海'],['shimoda','Shimoda 下田'],['kurashiki','Kurashiki 倉敷'],['onomichi','Onomichi 尾道'],['matsuyama','Matsuyama 松山'],['beppu','Beppu 別府'],['yufuin','Yufuin 由布院'],['kagoshima','Kagoshima 鹿児島'],['kumamoto','Kumamoto 熊本'],['nagasaki','Nagasaki 長崎'],['okayama','Okayama 岡山'],['hakodate','Hakodate 函館'],['aomori','Aomori 青森'],['sendai','Sendai 仙台'],['nagano','Nagano 長野'],['uji','Uji 宇治'],['nara','Nara 奈良']]};
function css(){if(document.getElementById('v293-css'))return;var s=document.createElement('style');s.id='v293-css';s.textContent=[
'button,a,select,input,label,[role=button]{touch-action:manipulation;-webkit-tap-highlight-color:rgba(255,107,53,.25)}',
'button,a.btn,.btn,select,input{min-height:48px}',
'select,input{font-size:16px!important}',
'.v225-hero::before,.v225-hero::after,.hero::before,.hero::after{pointer-events:none!important}',
'#v232Toast,.v290-toast,[class*=toast]{pointer-events:none!important}',
'.v225-bottom-dock{z-index:70!important}',
'body{padding-bottom:132px}',
'#planner,.v225-planner-card{scroll-margin-top:84px;position:relative;z-index:2}',
'.v234-country-city{position:relative;z-index:5;margin:0 0 14px;padding:14px;border:1px solid rgba(255,107,53,.45);border-radius:18px;background:rgba(255,107,53,.07)}',
'.v234-country-city select{width:100%;pointer-events:auto!important;position:relative;z-index:6}',
'.v293-city-note{font-size:12px;opacity:.75;margin-top:6px}'].join('\n');document.head.appendChild(s);}
function raisePicker(){var picker=document.querySelector('.v234-country-city');if(!picker)return false;var form=document.getElementById('plannerForm')||picker.closest('form');var card=document.querySelector('.v225-planner-card')||document.getElementById('planner');var host=form||card;if(host&&host.firstChild!==picker)host.insertBefore(picker,host.firstChild);if(!picker.querySelector('.v293-city-note')){var n=document.createElement('div');n.className='v293-city-note';n.textContent='Small cities included · 한국·일본 소도시 포함';picker.appendChild(n);}return true;}
function addSmall(){var country=document.getElementById('countrySelect');var city=document.getElementById('citySelect');if(!country||!city)return false;var list=SMALL[country.value];if(!list)return true;var have={};Array.prototype.forEach.call(city.options,function(o){have[o.value]=1;});var group=city.querySelector('optgroup[data-v293]');if(!group){group=document.createElement('optgroup');group.label='Small cities · 소도시';group.setAttribute('data-v293','1');city.appendChild(group);}list.forEach(function(pair){if(have[pair[0]])return;var o=document.createElement('option');o.value=pair[0];o.textContent=pair[1];group.appendChild(o);});return true;}
function unstick(){document.querySelectorAll('[class*=loading],[id*=loading],[class*=overlay],[id*=overlay]').forEach(function(el){var t=(el.textContent||'').trim();if(/reading the city|loading/i.test(t)&&el.offsetParent!==null){setTimeout(function(){el.style.display='none';el.style.pointerEvents='none';},2600);}});}
function init(){css();raisePicker();addSmall();unstick();var country=document.getElementById('countrySelect');var city=document.getElementById('citySelect');if(country&&!country.__v293){country.__v293=1;country.addEventListener('change',function(){setTimeout(addSmall,0);setTimeout(addSmall,60);});}if(city&&!city.__v293){city.__v293=1;city.addEventListener('change',function(){var dest=document.getElementById('destination');var opt=city.options[city.selectedIndex];if(dest&&opt&&opt.value){dest.value=opt.textContent.split(' ')[0];dest.dispatchEvent(new Event('input',{bubbles:true}));dest.dispatchEvent(new Event('change',{bubbles:true}));}});}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
var tries=0;var iv=setInterval(function(){init();if(++tries>20)clearInterval(iv);},400);
document.addEventListener('click',function(){unstick();},true);
})();
