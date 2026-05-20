
(function(){
if(window.__ryokoV226Lang)return;window.__ryokoV226Lang=true;
var C={
ko:['도시를 느끼고,<br>여행을 시작하세요.','도시의 분위기를 먼저 느끼고, 자연스럽게 걸어볼 수 있는 여행 흐름으로 이어가세요.','이 도시부터 시작','매거진 보기','여행 시작하기','도시를 보고, 샘플로 감을 잡고, 여행으로 이어가세요','처음 가기 좋은 도시부터 천천히 읽어보고, 마음에 드는 흐름을 내 일정으로 바꿔보세요.','내 여행 흐름 만들기','도시와 리듬을 고르면, 바로 읽을 수 있는 여행 흐름으로 정리합니다.','이 리듬으로 시작하기','계획','매거진','보관','도시를 먼저 느끼고, 여행을 고르세요','도시의 분위기, 걷기 좋은 동네, 샘플 루트로 이어지는 입구입니다.','저장한 여행을 다시 여는 곳','아직 저장된 여행이 없어요. 플래너에서 먼저 여행 흐름을 만들어보세요.','계획으로 돌아가기'],
en:['Feel the city,<br>then start the trip.','Start with the mood of the city, then turn it into a route you can actually walk.','Start with this city','Open magazine','How to start','Read the city, preview a sample, then build your trip','Begin with cities that are easy to read, then turn a rhythm you like into your own plan.','Build your travel flow','Choose a city and rhythm. Ryokoplan turns it into a route you can read first.','Start with this rhythm','Plan','Magazine','Saved','Feel the city first, then choose the trip','Magazine is the entry point into city mood, walkable neighborhoods, and sample routes.','Reopen your saved trips','No saved trips yet. Start by building a travel flow in Planner.','Back to Planner'],
ja:['街を感じて、<br>旅を始めよう。','まず街の空気を感じて、実際に歩ける旅の流れにつなげます。','この街から始める','マガジンを見る','旅の始め方','街を見て、サンプルで感覚をつかみ、旅につなげる','初めてでも読みやすい街から見て、気に入った流れを自分の予定に変えましょう。','自分の旅の流れを作る','街とリズムを選ぶと、読みやすい旅の流れに整えます。','このリズムで始める','計画','マガジン','保存','まず街を感じて、旅を選ぶ','マガジンは街の空気、歩きやすいエリア、サンプルルートへの入口です。','保存した旅をもう一度開く','保存した旅はまだありません。まずPlannerで旅の流れを作ってみましょう。','計画へ戻る'],
zhhant:['先感受城市，<br>再開始旅行。','先讀城市的氣氛，再接到真正能走的旅行節奏。','從這座城市開始','閱讀城市誌','如何開始','先看城市，用範例抓住感覺，再接成你的旅行','從容易理解的城市開始，將喜歡的節奏變成自己的行程。','建立你的旅行節奏','選擇城市與節奏後，整理成先讀得懂的旅行路線。','用這個節奏開始','計劃','城市誌','收藏','先感受城市，再選擇旅行','城市誌是進入城市氣氛、好走街區與範例路線的入口。','重新打開收藏的旅行','還沒有收藏的旅行。先在 Planner 建立一個旅行節奏。','回到計劃']
};
function n(x){x=String(x||'').toLowerCase();if(x==='kr')return'ko';if(x==='jp')return'ja';if(x==='zh'||x.indexOf('繁')>=0)return'zhhant';return C[x]?x:'ko'}
function h(s,v){var e=document.querySelector(s);if(e&&v!=null)e.innerHTML=v}
function apply(l){l=n(l);var c=C[l];document.documentElement.lang=l==='zhhant'?'zh-Hant':l;document.documentElement.setAttribute('data-lang',l);if(document.body)document.body.setAttribute('data-lang',l);
h('.v225-hero .section-title',c[0]);h('.v225-hero .section-desc',c[1]);h('.v225-hero .primary-btn',c[2]);h('.v225-hero .secondary-btn',c[3]);
h('.v225-guide .eyebrow',c[4]);h('.v225-guide .section-title',c[5]);h('.v225-guide .section-desc',c[6]);
h('.v225-planner-section .section-title',c[7]);h('.v225-planner-section .section-desc',c[8]);h('#submitBtn',c[9]);
h('body[data-page="magazine"] .section-title',c[13]);h('body[data-page="magazine"] .section-desc',c[14]);h('body[data-page="trips"] .section-title',c[15]);h('body[data-page="trips"] .section-desc',c[16]);h('body[data-page="trips"] .primary-btn',c[17]);
document.querySelectorAll('.v225-bottom-dock a').forEach(function(a){var sm=a.querySelector('small'),href=a.getAttribute('href')||'';if(!sm)return;if(href.indexOf('magazine')>=0)sm.textContent=c[11];else if(href.indexOf('my-trips')>=0)sm.textContent=c[12];else sm.textContent=c[10];});
document.querySelectorAll('.lang-btn').forEach(function(b){var active=n(b.getAttribute('data-lang')||b.textContent)===l;b.classList.toggle('active',active);b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',active?'true':'false')});
try{localStorage.setItem('ryokoplan:lang',l)}catch(e){}}
document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('.lang-btn'):null;if(!b)return;e.preventDefault();e.stopImmediatePropagation();apply(b.getAttribute('data-lang')||b.textContent)},true);
window.ryokoSetLanguage=window.setRyokoplanLanguage=window.applyLanguage=apply;
function init(){var l='ko';try{l=localStorage.getItem('ryokoplan:lang')||'ko'}catch(e){}apply(l)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();