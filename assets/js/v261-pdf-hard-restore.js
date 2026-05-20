/* Ryokoplan v261 — hard restore PDF action
   This does not touch share/deeplink/My Trips. It only guarantees that PDF buttons open a printable city-note view. */
(function(){
  if (window.__RYOKO_V261_PDF_HARD_RESTORE__) return;
  window.__RYOKO_V261_PDF_HARD_RESTORE__ = true;

  function $(id){ return document.getElementById(id); }
  function activeLang(){
    return (window.RyokoApp && window.RyokoApp.lang) || document.documentElement.lang || 'ko';
  }
  function t(ko,en,ja,zh){
    var l = activeLang();
    return l === 'en' ? en : (l === 'ja' ? ja : (l === 'zhHant' ? zh : ko));
  }
  function esc(v){
    return String(v == null ? '' : v).replace(/[&<>"']/g, function(ch){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];
    });
  }
  function val(v, fallback){ return String(v == null || v === '' ? (fallback || '') : v); }
  function toast(message){
    var stack = $('toastStack');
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
  function currentData(){
    var payload = window.currentTripPayload || {};
    var plan = payload.planData || window.__RYOKO_LAST_RESULT__ || payload || {};
    var destinationInput = $('destination');
    var destination = val(payload.destination || plan.destination || (destinationInput && destinationInput.value) || 'Tokyo');
    var resultText = '';
    var host = $('plannerResult') || document.querySelector('.v225-result-host') || document.querySelector('#v225Result');
    if (host) resultText = host.innerText.trim();
    return { payload: payload, plan: plan, destination: destination, resultText: resultText };
  }
  function arr(v){ return Array.isArray(v) ? v : []; }
  function placeName(p, i){ return val(p && (p.name || p.title || p.place), 'Stop ' + (i + 1)); }
  function placeDesc(p){ return val(p && (p.reason || p.desc || p.description || p.note || p.area), ''); }
  function dayHtml(plan, fallbackText){
    var days = arr(plan.days);
    if (days.length) {
      return days.map(function(day, idx){
        var title = val(day.title || day.name, 'Day ' + val(day.day, idx + 1));
        var intro = val(day.intro || day.summary || day.description, '');
        var stops = arr(day.places || day.stops || day.items || day.route);
        var stopHtml = stops.length ? '<ol>' + stops.map(function(p, i){
          var d = placeDesc(p);
          return '<li><strong>' + esc(placeName(p, i)) + '</strong>' + (d ? '<span>' + esc(d) + '</span>' : '') + '</li>';
        }).join('') + '</ol>' : '';
        var local = val(day.localTip || day.tip || '');
        return '<section class="day"><div class="day-kicker">Day ' + esc(val(day.day, idx + 1)) + '</div><h2>' + esc(title) + '</h2>' + (intro ? '<p>' + esc(intro) + '</p>' : '') + stopHtml + (local ? '<div class="note"><b>Local note</b><br>' + esc(local) + '</div>' : '') + '</section>';
      }).join('');
    }
    if (fallbackText) {
      var cleaned = fallbackText.replace(/PDF 여행 노트 열기|PDF로 저장|도시 노트 복사|이 루트 저장|공유|저장/g, '').trim();
      return '<section class="block"><h2>' + esc(t('현재 여행 흐름','Current trip flow','現在の旅程','目前旅程')) + '</h2><pre>' + esc(cleaned.slice(0, 9000)) + '</pre></section>';
    }
    return '<section class="block"><h2>' + esc(t('여행 노트','Trip note','旅ノート','旅行筆記')) + '</h2><p>' + esc(t('도시의 분위기를 먼저 읽고, 여행 흐름을 가볍게 정리한 노트입니다.','A calm city-first note for your trip.','街を先に読むための旅ノートです。','先讀城市的旅行筆記。')) + '</p></section>';
  }
  function listHtml(title, items){
    items = arr(items);
    if (!items.length) return '';
    return '<section class="block"><h2>' + esc(title) + '</h2><ul>' + items.map(function(x){
      return '<li>' + esc(val(x.name || x.title || x)) + '</li>';
    }).join('') + '</ul></section>';
  }
  function openPdfView(){
    var w = window.open('', '_blank');
    if (!w) {
      toast(t('팝업이 차단됐어요. ryokoplan.com 팝업을 허용해 주세요.','Popup blocked. Allow popups for ryokoplan.com.','ポップアップを許可してください。','請允許彈出視窗。'));
      return;
    }
    var data = currentData();
    var plan = data.plan || {};
    var destination = data.destination;
    var title = val(plan.title || (destination + ' city note'));
    var summary = val(plan.summary || plan.description || t('도시를 먼저 읽고, 여행은 가볍게 이어가세요.','Read the city first, then carry it lightly into the trip.','街を先に読み、旅を軽くつなげる。','先讀城市，再輕盈地接上旅程。'));
    var meta = [plan.vibe, plan.pace, plan.bestFor].filter(Boolean).join(' · ');
    var html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(title) + '</title><style>' +
      '@page{margin:15mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;background:#f5efe8;color:#172331;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;line-height:1.55}.sheet{max-width:840px;margin:0 auto;padding:30px 24px}.actions{position:sticky;top:0;text-align:right;padding:10px 0 16px;background:rgba(245,239,232,.92);backdrop-filter:blur(10px);z-index:2}.actions button{border:0;border-radius:999px;background:#e76f43;color:#fff;font-weight:800;padding:12px 18px;cursor:pointer}.cover{border-radius:28px;padding:34px 30px;color:white;background:linear-gradient(135deg,#102238,#1f3a54 58%,#ca6741);box-shadow:0 18px 45px rgba(24,38,55,.16);margin-bottom:18px}.eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;opacity:.82}.cover h1{font-size:42px;line-height:1.04;margin:14px 0 12px}.cover p{max-width:620px;font-size:16px;opacity:.9}.meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}.meta span{font-size:12px;border:1px solid rgba(255,255,255,.26);border-radius:999px;padding:8px 11px}.day,.block{background:#fff;border:1px solid #eadfd2;border-radius:22px;padding:22px;margin:14px 0;break-inside:avoid}.day-kicker{font-size:12px;color:#d46b43;font-weight:850;letter-spacing:.08em;text-transform:uppercase}.day h2,.block h2{margin:6px 0 8px;font-size:22px;color:#172331}ol,ul{padding-left:22px;margin:12px 0 0}li{margin:10px 0}li span{display:block;color:#5c6875;margin-top:2px}.note{margin-top:14px;border-left:3px solid #e47b4f;padding:10px 12px;background:#fff7f0;border-radius:12px}pre{white-space:pre-wrap;font-family:inherit;color:#263341}.footer{margin-top:24px;text-align:center;color:#7b858f;font-size:12px}@media print{.actions{display:none}.sheet{padding:0}.cover{box-shadow:none}}' +
      '</style></head><body><main class="sheet"><div class="actions"><button onclick="window.print()">' + esc(t('PDF로 저장 / 인쇄','Save / Print PDF','PDF保存 / 印刷','保存 / 列印 PDF')) + '</button></div><section class="cover"><div class="eyebrow">Ryokoplan · City note</div><h1>' + esc(title) + '</h1><p>' + esc(summary) + '</p><div class="meta"><span>' + esc(destination) + '</span>' + (meta ? '<span>' + esc(meta) + '</span>' : '') + '<span>' + esc(new Date().toLocaleDateString()) + '</span></div></section>' + dayHtml(plan, data.resultText) + listHtml(t('로컬 팁','Local tips','ローカルメモ','在地提示'), plan.localTips) + listHtml(t('체크리스트','Checklist','チェックリスト','旅行清單'), plan.checklist) + '<p class="footer">Read the city. Then build the trip. · Ryokoplan</p></main></body></html>';
    w.document.open();
    w.document.write(html);
    w.document.close();
    try { window.RyokoApp && window.RyokoApp.trackEvent && window.RyokoApp.trackEvent('ryoko_pdf_opened_v261', { destination: destination }); } catch(e) {}
    toast(t('PDF 저장 화면을 열었어요.','Opened the PDF view.','PDF画面を開きました。','已開啟 PDF 畫面。'));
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
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    openPdfView();
  }, true);
})();
