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
  function notesHtml(data, lines){
    var city = data.destination;
    var noteCards = [
      { title:'Food pick', text:t('점심은 라멘, 돈카츠, 초밥처럼 이동 중간에 고정하기 쉬운 메뉴가 좋습니다.', 'Choose a lunch that can anchor the middle of the route, like ramen, tonkatsu, or sushi.', '昼食はラーメン、トンカツ、寿司などルートの中心に置きやすいものがおすすめです。', '午餐適合選拉麵、豬排或壽司這類能固定動線的選項。') },
      { title:'Cafe / walk', text:t('카페는 목적지가 아니라 다음 구역으로 넘어가기 전 호흡을 낮추는 장치로 넣습니다.', 'Use a cafe not as a destination, but as a pause before moving into the next neighborhood.', 'カフェは目的地ではなく、次のエリアへ行く前の余白として入れます。', '咖啡不是目的地，而是進入下一個街區前的緩衝。') },
      { title:'Rainy-day option', text:t('비가 오면 긴 야외 이동을 줄이고, 역 주변 상점·미술관·카페 중심으로 압축하세요.', 'If it rains, compress the route around stations, indoor shops, museums, and cafes.', '雨の日は長い屋外移動を減らし、駅周辺の店・美術館・カフェに圧縮します。', '下雨時縮短戶外移動，改以車站周邊、室內商店、美術館與咖啡為主。') }
    ];
    var html = '<div class="pdf-note-grid">' + noteCards.map(function(card){
      return '<article><span>' + esc(card.title) + '</span><p>' + esc(card.text) + '</p></article>';
    }).join('') + '</div>';
    return section('Useful notes', html, '');
  }
  function saveHtml(data){
    var sentence = t('많이 보기보다, 먼저 도시의 리듬을 읽는 편이 더 오래 남습니다.', 'Start with neighborhood rhythm, not landmark pressure.', 'たくさん見るより、街のリズムを先に読む方が記憶に残ります。', '比起看很多景點，先讀懂城市節奏更容易留下記憶。');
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
      '@page{margin:14mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;background:#f5efe8;color:#172331;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;line-height:1.55;letter-spacing:-.01em}.sheet{max-width:840px;margin:0 auto;padding:30px 24px 46px}.actions{position:sticky;top:0;text-align:right;padding:10px 0 16px;background:rgba(245,239,232,.92);backdrop-filter:blur(10px);z-index:2}.actions button{border:0;border-radius:999px;background:#e76f43;color:#fff;font-weight:850;padding:12px 18px;box-shadow:0 10px 24px rgba(231,111,67,.25);cursor:pointer}.cover{border-radius:30px;padding:38px 32px;color:white;background:radial-gradient(circle at 88% 82%,rgba(242,112,69,.72),transparent 34%),linear-gradient(135deg,#102238,#1f3a54 62%,#c86b46);box-shadow:0 20px 48px rgba(24,38,55,.18);margin-bottom:18px;overflow:hidden}.eyebrow{font-size:12px;letter-spacing:.18em;text-transform:uppercase;opacity:.84}.cover h1{font-size:48px;line-height:1.03;margin:16px 0 14px;letter-spacing:-.04em}.cover p{max-width:620px;font-size:19px;opacity:.92}.meta{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}.meta span{font-size:13px;border:1px solid rgba(255,255,255,.27);border-radius:999px;padding:8px 13px;background:rgba(255,255,255,.04)}.pdf-section-card{background:#fff;border:1px solid #eadfd2;border-radius:24px;padding:24px;margin:15px 0;break-inside:avoid;box-shadow:0 14px 34px rgba(31,43,58,.05)}.pdf-section-kicker{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:#c56943;font-weight:900;margin-bottom:12px}.pdf-lead{font-size:17px;color:#2e3946;margin:0;line-height:1.72}.pdf-overview-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:16px}.pdf-overview-grid div{border:1px solid #efe4d8;border-radius:18px;padding:14px 15px;background:#fffaf4}.pdf-overview-grid span{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.10em;color:#9a7b67;font-weight:800;margin-bottom:5px}.pdf-overview-grid strong{font-size:18px;color:#172331}.pdf-chip-row{display:flex;flex-wrap:wrap;gap:8px}.pdf-chip{border:1px solid #eadccf;background:#fbf3eb;border-radius:999px;padding:8px 11px;color:#5b473a;font-size:13px;font-weight:750}.pdf-timeline{position:relative;display:grid;gap:12px}.pdf-timeline:before{content:"";position:absolute;left:41px;top:18px;bottom:18px;width:1px;background:#eadfd2}.pdf-timeline-item{display:grid;grid-template-columns:82px 1fr;gap:14px;align-items:start;position:relative}.pdf-time-badge{position:relative;z-index:1;border-radius:999px;background:#172331;color:#fff;text-align:center;font-size:13px;font-weight:900;padding:9px 0;box-shadow:0 8px 18px rgba(23,35,49,.12)}.pdf-timeline-card{border:1px solid #eee2d6;border-radius:18px;background:#fffaf5;padding:15px 16px}.pdf-timeline-card strong{font-size:17px;color:#172331}.pdf-timeline-card p{margin:6px 0 0;color:#5d6874;font-size:15px}.pdf-note-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.pdf-note-grid article{border:1px solid #eee2d6;border-radius:18px;background:#fffaf5;padding:16px;min-height:142px}.pdf-note-grid span{font-size:12px;color:#c56943;text-transform:uppercase;letter-spacing:.08em;font-weight:900}.pdf-note-grid p{margin:9px 0 0;color:#374453;font-size:14.5px}.pdf-highlight-card{margin:16px 0 10px;border-radius:24px;padding:24px;background:#172331;color:#fff;break-inside:avoid}.pdf-highlight-card span{display:block;color:#f2a078;text-transform:uppercase;letter-spacing:.12em;font-size:12px;font-weight:900;margin-bottom:8px}.pdf-highlight-card strong{display:block;font-size:24px;line-height:1.25}.footer{margin-top:28px;text-align:center;color:#7d8792;font-size:12px}@media(max-width:620px){.sheet{padding:24px 18px}.cover h1{font-size:40px}.pdf-overview-grid,.pdf-note-grid{grid-template-columns:1fr}.pdf-timeline-item{grid-template-columns:72px 1fr}.pdf-timeline:before{left:35px}}@media print{body{background:#f5efe8}.actions{display:none}.sheet{padding:0}.cover,.pdf-section-card{box-shadow:none}.pdf-note-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
      '</style></head><body><main class="sheet"><div class="actions"><button onclick="window.print()">' + esc(t('Save / Print PDF','Save / Print PDF','PDF保存 / 印刷','保存 / 列印 PDF')) + '</button></div>' +
      '<section class="cover"><div class="eyebrow">RYOKOPLAN · CITY NOTE</div><h1>' + esc(title) + '</h1><p>' + esc(summary) + '</p><div class="meta"><span>' + esc(data.destination) + '</span><span>' + esc(today) + '</span></div></section>' +
      overviewHtml(data) + whyHtml(data, lines) + timelineHtml(data, lines) + notesHtml(data, lines) + saveHtml(data) + '<p class="footer">Ryokoplan · Read the city. Then build the trip.</p></main></body></html>';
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
