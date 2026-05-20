/* Ryokoplan v264 — My Trips local Keep page polish
   Scope: My Trips / Keep page only. No server, no login, no deeplink changes. */
(function(){
  if (window.__RYOKO_V264_KEEP_PAGE__) return;
  window.__RYOKO_V264_KEEP_PAGE__ = true;

  var KEY = 'ryokoplan:savedTrips';

  function q(sel, root){ return (root || document).querySelector(sel); }
  function qa(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(value){
    return String(value == null ? '' : value)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#039;');
  }
  function getSaved(){
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e){ return []; }
  }
  function setSaved(items){
    try { localStorage.setItem(KEY, JSON.stringify(items.slice(0, 30))); } catch(e){}
  }
  function formatDate(value){
    if(!value) return '';
    try {
      return new Date(value).toLocaleDateString('ko-KR', { year:'numeric', month:'short', day:'numeric' });
    } catch(e){ return ''; }
  }
  function tripTitle(trip){
    return trip.title || ((trip.city || trip.destination || 'Tokyo') + ' city note');
  }
  function tripCity(trip){
    return trip.city || trip.destination || 'Tokyo';
  }
  function injectStyle(){
    if (document.getElementById('v264KeepStyle')) return;
    var style = document.createElement('style');
    style.id = 'v264KeepStyle';
    style.textContent = `
      body.v264-keep-page{background:#f6f1e9;color:#122033;}
      .v264-keep-main{padding-bottom:112px;}
      .v264-keep-hero{
        margin:18px auto 18px; padding:24px 22px 22px; max-width:760px;
        border:1px solid rgba(190,148,92,.22); border-radius:28px;
        background:linear-gradient(145deg,#fffaf2 0%,#ffffff 58%,#f8efe2 100%);
        box-shadow:0 20px 48px rgba(26,34,48,.08);
      }
      .v264-pill{display:inline-flex;align-items:center;width:max-content;max-width:100%;padding:8px 12px;border-radius:999px;border:1px solid rgba(195,120,77,.25);background:rgba(255,247,239,.92);color:#a1613e;font-weight:800;font-size:12px;letter-spacing:.02em;}
      .v264-keep-hero h1{margin:13px 0 10px;color:#122033;font-size:34px;line-height:1.08;letter-spacing:-.055em;font-weight:900;}
      .v264-keep-hero p{margin:0;max-width:620px;color:#69707a;font-size:14px;line-height:1.65;word-break:keep-all;}
      .v264-keep-chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;}
      .v264-keep-chips span{padding:7px 10px;border-radius:999px;background:#fff;border:1px solid rgba(31,42,68,.09);font-size:12px;color:#7a6043;font-weight:750;}
      .v264-keep-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;}
      .v264-keep-actions .primary-btn,.v264-keep-actions .secondary-btn{width:auto;min-height:44px;padding:0 18px;text-decoration:none;}
      .v264-keep-list{max-width:760px;margin:0 auto;}
      .v264-empty-card,.v264-saved-wrap,.v264-detail-card{
        border:1px solid rgba(31,42,68,.09); border-radius:26px; background:rgba(255,255,255,.88);
        box-shadow:0 18px 42px rgba(31,42,68,.07); overflow:hidden;
      }
      .v264-empty-card{padding:25px 22px;}
      .v264-empty-label,.v264-list-label,.v264-card-kicker{display:block;color:#a1613e;font-size:12px;font-weight:850;letter-spacing:.08em;text-transform:uppercase;}
      .v264-empty-card h2,.v264-saved-head h2{margin:10px 0 8px;font-size:28px;line-height:1.12;letter-spacing:-.05em;color:#122033;}
      .v264-empty-card p,.v264-saved-head p{margin:0;color:#6b7280;font-size:14px;line-height:1.65;word-break:keep-all;}
      .v264-empty-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;}
      .v264-empty-actions a{width:auto;min-height:42px;padding:0 16px;text-decoration:none;}
      .v264-saved-wrap{padding:0;}
      .v264-saved-head{padding:22px 22px 14px;border-bottom:1px solid rgba(31,42,68,.07);}
      .v264-saved-grid{display:grid;grid-template-columns:1fr;gap:12px;padding:16px;}
      .v264-trip-card{padding:18px;border:1px solid rgba(31,42,68,.08);border-radius:22px;background:linear-gradient(180deg,#fff,#fffbf6);}
      .v264-trip-card h3{margin:7px 0 8px;color:#122033;font-size:22px;line-height:1.15;letter-spacing:-.035em;}
      .v264-trip-meta{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0 15px;}
      .v264-trip-meta span{padding:6px 9px;border-radius:999px;background:#f6f1e9;color:#69523b;font-size:12px;font-weight:750;}
      .v264-trip-actions{display:flex;gap:8px;flex-wrap:wrap;}
      .v264-trip-actions button{border:0;border-radius:999px;padding:11px 14px;font-weight:850;font-size:13px;cursor:pointer;}
      .v264-open-btn{background:#ff7446;color:white;}
      .v264-delete-btn{background:#f3eee7;color:#6b5a48;}
      .v264-detail-card{margin:0 auto 16px;padding:20px;}
      .v264-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px;}
      .v264-detail-head h2{margin:5px 0 0;font-size:24px;line-height:1.15;color:#122033;letter-spacing:-.04em;}
      .v264-detail-close{border:0;border-radius:999px;background:#f3eee7;color:#3f4652;font-weight:900;padding:10px 13px;}
      .v264-detail-body{background:#fff;border:1px solid rgba(31,42,68,.08);border-radius:20px;padding:16px;overflow:hidden;}
      .v264-detail-body .v232-result-actions,.v264-detail-body [data-v232-share],.v264-detail-body [data-v232-save],.v264-detail-body [data-v232-print]{display:none!important;}
      .v264-detail-body pre{white-space:pre-wrap;line-height:1.6;font-family:inherit;color:#263244;}
      @media (min-width:720px){.v264-saved-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.v264-keep-hero h1{font-size:42px;}}
      @media (max-width:420px){.v264-keep-hero{margin:14px 0 16px;border-radius:0;border-left:0;border-right:0}.v264-keep-hero h1{font-size:31px}.v264-keep-list{margin:0}.v264-empty-card,.v264-saved-wrap,.v264-detail-card{border-radius:24px;margin-left:0;margin-right:0}.v264-keep-actions .primary-btn,.v264-keep-actions .secondary-btn,.v264-empty-actions a{width:100%;}}
    `;
    document.head.appendChild(style);
  }
  function removeOldV232Blocks(){
    // The older v232 script prepended a second Saved trips block. Remove it if cached scripts still run.
    var old = document.getElementById('v232SavedTrips');
    if(old) old.remove();
    var detail = document.getElementById('v232SavedDetail');
    if(detail) detail.remove();
  }
  function emptyHTML(){
    return '<article class="v264-empty-card">' +
      '<span class="v264-empty-label">No kept trips yet</span>' +
      '<h2>아직 보관한 여행 노트가 없어요</h2>' +
      '<p>플래너에서 여행 흐름을 만든 뒤 <strong>이 기기에 보관</strong>을 누르면, 같은 브라우저에서 다시 열 수 있습니다. 공유나 장기 보관은 PDF city note가 더 안정적입니다.</p>' +
      '<div class="v264-empty-actions"><a class="primary-btn" href="../index.html">계획으로 돌아가기</a><a class="secondary-btn" href="../magazine/index.html">매거진 보기</a></div>' +
    '</article>';
  }
  function cardHTML(trip){
    var meta = [trip.duration, trip.companion, trip.style, trip.localMode ? 'Local mode' : 'City rhythm'].filter(Boolean);
    var chips = meta.map(function(x){ return '<span>' + esc(x) + '</span>'; }).join('');
    return '<article class="v264-trip-card" data-v264-trip-card="' + esc(trip.id) + '">' +
      '<span class="v264-card-kicker">' + esc(tripCity(trip)) + ' · ' + esc(formatDate(trip.createdAt) || 'Kept note') + '</span>' +
      '<h3>' + esc(tripTitle(trip)) + '</h3>' +
      '<div class="v264-trip-meta">' + chips + '</div>' +
      '<div class="v264-trip-actions"><button class="v264-open-btn" type="button" data-v264-open="' + esc(trip.id) + '">다시 열기</button><button class="v264-delete-btn" type="button" data-v264-delete="' + esc(trip.id) + '">삭제</button></div>' +
    '</article>';
  }
  function render(){
    if(!document.body || document.body.getAttribute('data-page') !== 'trips') return;
    injectStyle();
    removeOldV232Blocks();
    var host = document.getElementById('v264KeepList');
    if(!host) return;
    var items = getSaved();
    if(!items.length){
      host.innerHTML = emptyHTML();
      return;
    }
    host.innerHTML = '<section class="v264-saved-wrap">' +
      '<div class="v264-saved-head"><span class="v264-list-label">Kept city notes</span><h2>다시 열 수 있는 여행 노트</h2><p>이 브라우저에 보관된 여행 흐름입니다. 기기를 바꾸거나 브라우저 데이터를 지우면 사라질 수 있어요.</p></div>' +
      '<div class="v264-saved-grid">' + items.map(cardHTML).join('') + '</div>' +
    '</section>';
  }
  function openTrip(id){
    var trip = getSaved().find(function(x){ return x.id === id; });
    if(!trip) return;
    removeOldV232Blocks();
    var host = document.getElementById('v264KeepList');
    if(!host) return;
    var old = document.getElementById('v264TripDetail');
    if(old) old.remove();
    var detail = document.createElement('section');
    detail.id = 'v264TripDetail';
    detail.className = 'v264-detail-card';
    detail.innerHTML = '<div class="v264-detail-head"><div><span class="v264-list-label">Kept note</span><h2>' + esc(tripTitle(trip)) + '</h2></div><button class="v264-detail-close" type="button" data-v264-close>닫기</button></div>' +
      '<div class="v264-detail-body">' + (trip.html || ('<pre>' + esc(trip.text || '') + '</pre>')) + '</div>';
    host.parentNode.insertBefore(detail, host);
    detail.scrollIntoView({ behavior:'smooth', block:'start' });
  }
  function deleteTrip(id){
    setSaved(getSaved().filter(function(x){ return x.id !== id; }));
    var detail = document.getElementById('v264TripDetail');
    if(detail) detail.remove();
    render();
  }
  document.addEventListener('click', function(e){
    var open = e.target && e.target.closest ? e.target.closest('[data-v264-open]') : null;
    var del = e.target && e.target.closest ? e.target.closest('[data-v264-delete]') : null;
    var close = e.target && e.target.closest ? e.target.closest('[data-v264-close]') : null;
    if(open){ e.preventDefault(); openTrip(open.getAttribute('data-v264-open')); return; }
    if(del){ e.preventDefault(); deleteTrip(del.getAttribute('data-v264-delete')); return; }
    if(close){ e.preventDefault(); var detail=document.getElementById('v264TripDetail'); if(detail) detail.remove(); return; }
  }, true);

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  window.addEventListener('pageshow', render);
  setTimeout(render, 300);
  setTimeout(render, 900);
})();
