/* Ryokoplan v260 — restore PDF save/open behavior
   Hardens the PDF action independently from share-link experiments. */
(function(){
  if (window.__RYOKO_V260_PDF_RESTORE__) return;
  window.__RYOKO_V260_PDF_RESTORE__ = true;

  function qs(id){ return document.getElementById(id); }
  function lang(){ return (window.RyokoApp && window.RyokoApp.lang) || document.documentElement.lang || 'ko'; }
  function ui(ko,en,ja,zh){ var l=lang(); return l==='en'?en:(l==='ja'?ja:(l==='zhHant'?zh:ko)); }
  function escapeHtml(value){
    return String(value == null ? '' : value).replace(/[&<>"]/g, function(ch){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]); });
  }
  function text(value, fallback){ return String(value == null || value === '' ? (fallback || '') : value); }
  function toast(message){
    var stack = qs('toastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toastStack';
      stack.className = 'toast-stack';
      stack.setAttribute('role','status');
      stack.setAttribute('aria-live','polite');
      document.body.appendChild(stack);
    }
    var chip = document.createElement('div');
    chip.className = 'toast-chip toast-success is-visible';
    chip.textContent = message;
    stack.appendChild(chip);
    setTimeout(function(){ chip.classList.remove('is-visible'); setTimeout(function(){ chip.remove(); }, 220); }, 1900);
  }
  function normalizePayload(){
    var payload = window.currentTripPayload || {};
    var plan = payload.planData || window.__RYOKO_LAST_RESULT__ || payload || {};
    var destination = text(payload.destination || plan.destination || (qs('destination') && qs('destination').value) || 'Tokyo');
    return { payload: payload, plan: plan, destination: destination };
  }
  function placesOf(day){
    var arr = day && (day.places || day.stops || day.items || day.route || []);
    return Array.isArray(arr) ? arr : [];
  }
  function reasonOf(place){ return text(place.reason || place.desc || place.description || place.note || ''); }
  function buildDaysHtml(plan){
    var days = Array.isArray(plan.days) ? plan.days : [];
    if (!days.length) {
      var visible = document.querySelector('#plannerResult') || document.querySelector('.v225-result-host');
      var txt = visible ? visible.innerText.trim().slice(0, 6000) : '';
      return txt ? '<section class="block"><h2>'+escapeHtml(ui('현재 여행 흐름','Current trip flow','現在の旅程','目前旅程'))+'</h2><pre>'+escapeHtml(txt)+'</pre></section>' : '';
    }
    return days.map(function(day, idx){
      var title = text(day.title || day.name || (ui('Day ','Day ','Day ','Day ') + text(day.day || idx+1)));
      var intro = text(day.intro || day.summary || '');
      var places = placesOf(day).map(function(p, i){
        return '<li><strong>'+escapeHtml(text(p.name || p.title || ('Stop '+(i+1))))+'</strong>' + (reasonOf(p) ? '<span>'+escapeHtml(reasonOf(p))+'</span>' : '') + '</li>';
      }).join('');
      return '<section class="day"><div class="day-kicker">Day '+escapeHtml(text(day.day || idx+1))+'</div><h2>'+escapeHtml(title)+'</h2>'+(intro?'<p>'+escapeHtml(intro)+'</p>':'')+'<ol>'+places+'</ol>'+(day.localTip?'<div class="tip"><b>'+escapeHtml(ui('Local note','Local note','Local note','Local note'))+'</b><br>'+escapeHtml(day.localTip)+'</div>':'')+'</section>';
    }).join('');
  }
  function listHtml(title, items){
    if (!Array.isArray(items) || !items.length) return '';
    return '<section class="block"><h2>'+escapeHtml(title)+'</h2><ul>'+items.map(function(x){ return '<li>'+escapeHtml(text(x.name || x.title || x))+'</li>'; }).join('')+'</ul></section>';
  }
  function budgetHtml(plan){
    var b = plan.budgetBreakdown || null;
    var summary = text(plan.budgetSummary || '');
    if (!b && !summary) return '';
    var rows = '';
    if (Array.isArray(b)) rows = b.map(function(x){ return '<div class="row"><span>'+escapeHtml(text(x.category || x.name))+'</span><b>'+escapeHtml(text(x.amount || x.value))+'</b></div>'; }).join('');
    else if (b && typeof b === 'object') rows = Object.keys(b).map(function(k){ return '<div class="row"><span>'+escapeHtml(k)+'</span><b>'+escapeHtml(text(b[k]))+'</b></div>'; }).join('');
    return '<section class="block"><h2>'+escapeHtml(ui('예산 메모','Budget note','予算メモ','預算筆記'))+'</h2>'+(summary?'<p>'+escapeHtml(summary)+'</p>':'')+rows+'</section>';
  }
  function openPdfWindow(){
    var opened = window.open('', '_blank');
    if (!opened) { toast(ui('팝업 차단 때문에 PDF 창을 열 수 없어요. 브라우저에서 팝업을 허용해 주세요.','Popup blocked. Allow popups to open the PDF view.','ポップアップを許可するとPDF画面を開けます。','請允許彈出視窗以開啟 PDF 畫面。')); return; }
    var data = normalizePayload();
    var plan = data.plan || {};
    var destination = data.destination;
    var title = text(plan.title || (destination + ' city note'));
    var summary = text(plan.summary || plan.description || ui('도시의 분위기를 먼저 읽고, 여행 흐름을 가볍게 정리한 Ryokoplan city note입니다.','A Ryokoplan city note that keeps the trip readable, calm, and city-first.','街を先に読み、旅程を軽く整えるRyokoplan city noteです。','先讀城市，再整理成輕盈旅程的 Ryokoplan city note。'));
    var meta = [plan.vibe, plan.pace, plan.bestFor].filter(Boolean).join(' · ');
    var html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escapeHtml(title)+'</title><style>'+
      '@page{margin:16mm}*{box-sizing:border-box}body{margin:0;background:#f5efe7;color:#172331;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.55}.sheet{max-width:840px;margin:0 auto;padding:34px 28px}.cover{background:linear-gradient(135deg,#132338,#223c55);color:#fff;border-radius:28px;padding:34px 30px;margin-bottom:22px;box-shadow:0 18px 50px rgba(18,35,56,.18)}.kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;opacity:.8}.cover h1{font-size:42px;line-height:1.04;margin:16px 0 12px}.cover p{font-size:16px;max-width:620px;opacity:.88}.meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:20px}.meta span{border:1px solid rgba(255,255,255,.24);border-radius:999px;padding:8px 11px;font-size:12px}.day,.block{background:#fff;border:1px solid #eadfd2;border-radius:22px;padding:22px;margin:14px 0;break-inside:avoid}.day-kicker{font-size:12px;color:#d46b43;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.day h2,.block h2{margin:6px 0 8px;font-size:22px;color:#172331}ol,ul{padding-left:22px;margin:12px 0 0}li{margin:10px 0}li span{display:block;color:#5c6875;margin-top:2px}.tip{margin-top:14px;border-left:3px solid #e47b4f;padding:10px 12px;background:#fff7f0;border-radius:12px}.row{display:flex;justify-content:space-between;gap:16px;border-top:1px solid #eee3d8;padding:10px 0}.footer{font-size:12px;color:#7d8791;text-align:center;margin-top:22px}pre{white-space:pre-wrap;font-family:inherit}.actions{position:sticky;top:0;background:rgba(245,239,231,.92);backdrop-filter:blur(10px);padding:12px 0 18px;text-align:right}.print{border:0;border-radius:999px;background:#e47b4f;color:#fff;padding:12px 18px;font-weight:800;cursor:pointer}@media print{.actions{display:none}.sheet{padding:0}.cover{box-shadow:none}}' +
      '</style></head><body><main class="sheet"><div class="actions"><button class="print" onclick="window.print()">'+escapeHtml(ui('PDF로 저장 / 인쇄','Save / Print PDF','PDF保存 / 印刷','保存 / 列印 PDF'))+'</button></div><section class="cover"><div class="kicker">Ryokoplan · City note</div><h1>'+escapeHtml(title)+'</h1><p>'+escapeHtml(summary)+'</p><div class="meta"><span>'+escapeHtml(destination)+'</span>'+(meta?'<span>'+escapeHtml(meta)+'</span>':'')+'<span>'+escapeHtml(new Date().toLocaleDateString())+'</span></div></section>'+buildDaysHtml(plan)+listHtml(ui('로컬 팁','Local tips','ローカルメモ','在地提示'), plan.localTips)+budgetHtml(plan)+listHtml(ui('체크리스트','Checklist','チェックリスト','旅行清單'), plan.checklist)+'<p class="footer">Read the city. Then build the trip. · Ryokoplan</p></main><script>setTimeout(function(){try{window.focus()}catch(e){}},100);<\/script></body></html>';
    opened.document.open();
    opened.document.write(html);
    opened.document.close();
    try { window.RyokoApp && window.RyokoApp.trackEvent && window.RyokoApp.trackEvent('ryoko_trip_pdf_opened_v260', { destination: destination }); } catch(e) {}
    toast(ui('PDF 저장 화면을 열었어요.','Opened the PDF view.','PDF画面を開きました。','已開啟 PDF 畫面。'));
  }

  document.addEventListener('click', function(e){
    var target = e.target && e.target.closest && e.target.closest('#pdfTripBtn,#stickyPdfBtn,#resultPackPdfBtn,[data-v232-print]');
    if (!target) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    openPdfWindow();
  }, true);
})();
