/* Ryokoplan v279 — Keep page editorial cards
   Scope: My Trips / local keep only. No login, no server, no deeplink changes. */
(function(){
  if(window.__RYOKO_V279_KEEP_EDITORIAL__) return;
  window.__RYOKO_V279_KEEP_EDITORIAL__ = true;

  var KEY = 'ryokoplan:savedTrips';

  function id(x){ return document.getElementById(x); }
  function q(s,r){ return (r||document).querySelector(s); }
  function qa(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
  function esc(v){ return String(v == null ? '' : v).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m];}); }
  function saved(){ try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []} }
  function save(items){ try{localStorage.setItem(KEY,JSON.stringify(items.slice(0,30)))}catch(e){} }
  function city(t){ return t.city || t.destination || extractCity(t) || 'Tokyo'; }
  function title(t){ return t.title || (city(t) + ' city note'); }
  function date(v){ try{return v ? new Date(v).toLocaleDateString('ko-KR',{year:'numeric',month:'short',day:'numeric'}) : 'Kept note'}catch(e){return 'Kept note'} }
  function extractCity(t){
    var raw = [t.text,t.html].filter(Boolean).join(' ');
    var m = raw.match(/(Tokyo|Kyoto|Osaka|Fukuoka|Sapporo|Okinawa|Seoul|Busan|Jeju|Gyeongju|Taipei|Hong Kong|Macau)/i);
    return m ? m[1] : '';
  }
  function stripHtml(s){
    var d=document.createElement('div'); d.innerHTML=s||''; return (d.textContent||d.innerText||'').trim();
  }
  function summary(t){
    var raw = stripHtml(t.html || t.text || '');
    raw = raw.replace(/\s+/g,' ').trim();
    if(!raw) return '저장한 여행 흐름을 다시 열어볼 수 있습니다. 공유와 장기 보관은 PDF city note를 권장합니다.';
    var c = city(t);
    raw = raw.replace(new RegExp(c+' 여행 흐름이 준비됐어요','i'),'').trim();
    return raw.slice(0,96) + (raw.length>96?'…':'');
  }
  function meta(t){
    return [t.duration, t.companion, t.style, t.localMode ? 'Local mode' : 'City rhythm'].filter(Boolean);
  }

  function injectStyle(){
    if(id('v279KeepStyle')) return;
    var style=document.createElement('style');
    style.id='v279KeepStyle';
    style.textContent=`
      body.v279-keep-page{background:#f6f1e9;color:#122033;}
      .v279-keep-main{padding-bottom:128px;}
      .v279-keep-hero{
        margin:18px auto 18px;max-width:760px;padding:24px 22px 22px;border-radius:30px;
        background:linear-gradient(135deg,#122235,#213f5c);color:#fff;
        box-shadow:0 24px 62px rgba(21,39,58,.18);overflow:hidden;position:relative;
      }
      .v279-keep-hero::after{
        content:"";position:absolute;right:-70px;bottom:-95px;width:220px;height:220px;border-radius:50%;
        border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.03);pointer-events:none;
      }
      .v279-pill{display:inline-flex;padding:8px 12px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);color:#ffb28f;font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;}
      .v279-keep-hero h1{position:relative;z-index:1;margin:13px 0 12px;font-size:clamp(35px,8vw,56px);line-height:1.02;letter-spacing:-.065em;color:#fff;}
      .v279-keep-hero p{position:relative;z-index:1;margin:0;color:rgba(255,255,255,.82);line-height:1.7;font-size:15px;word-break:keep-all;}
      .v279-hero-chips{position:relative;z-index:1;display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;}
      .v279-hero-chips span{display:inline-flex;padding:8px 10px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.12);color:#fff;font-size:12px;font-weight:800;}
      .v279-hero-actions{position:relative;z-index:1;display:flex;gap:10px;flex-wrap:wrap;margin-top:20px;}
      .v279-hero-actions .primary-btn,.v279-hero-actions .secondary-btn{width:auto;min-height:44px;padding:0 18px;text-decoration:none;}
      .v279-keep-board{max-width:760px;margin:0 auto;}
      .v279-empty,.v279-list-wrap,.v279-detail{
        border:1px solid rgba(31,42,68,.09);border-radius:28px;background:rgba(255,255,255,.9);
        box-shadow:0 18px 42px rgba(31,42,68,.07);overflow:hidden;
      }
      .v279-empty{padding:24px 22px;}
      .v279-label,.v279-card-label{display:block;color:#a1613e;font-size:12px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;}
      .v279-empty h2,.v279-list-head h2{margin:10px 0 8px;color:#122033;font-size:30px;line-height:1.1;letter-spacing:-.055em;}
      .v279-empty p,.v279-list-head p{margin:0;color:#66707c;font-size:14px;line-height:1.65;word-break:keep-all;}
      .v279-empty-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;}
      .v279-empty-actions a{width:auto;min-height:42px;padding:0 16px;text-decoration:none;}
      .v279-list-head{padding:22px 22px 14px;border-bottom:1px solid rgba(31,42,68,.07);}
      .v279-list-grid{display:grid;grid-template-columns:1fr;gap:12px;padding:16px;}
      .v279-trip{
        position:relative;display:grid;gap:12px;padding:18px;border-radius:24px;
        background:linear-gradient(180deg,#fff,#fffbf6);border:1px solid rgba(225,214,199,.9);
        box-shadow:0 12px 34px rgba(21,39,58,.045);
      }
      .v279-trip-top{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;}
      .v279-trip h3{margin:7px 0 7px;color:#122033;font-size:23px;line-height:1.14;letter-spacing:-.045em;}
      .v279-trip p{margin:0;color:#5f6b78;font-size:14px;line-height:1.6;word-break:keep-all;}
      .v279-city-dot{display:inline-flex;align-items:center;justify-content:center;min-width:46px;height:46px;border-radius:17px;background:linear-gradient(135deg,#122235,#213f5c);color:#fff;font-size:13px;font-weight:900;letter-spacing:-.02em;}
      .v279-meta{display:flex;gap:7px;flex-wrap:wrap;}
      .v279-meta span{display:inline-flex;padding:7px 9px;border-radius:999px;background:#f6f1e9;color:#69523b;font-size:12px;font-weight:800;}
      .v279-trip-actions{display:flex;gap:8px;flex-wrap:wrap;}
      .v279-trip-actions button{border:0;border-radius:999px;padding:11px 14px;font-weight:900;font-size:13px;cursor:pointer;}
      .v279-open{background:#ff7446;color:#fff;}
      .v279-pdf{background:#17283b;color:#fff;}
      .v279-delete{background:#f3eee7;color:#6b5a48;}
      .v279-detail{margin:0 auto 16px;padding:18px;}
      .v279-detail-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:14px;}
      .v279-detail-head h2{margin:6px 0 0;font-size:25px;line-height:1.14;letter-spacing:-.045em;color:#122033;}
      .v279-close{border:0;border-radius:999px;background:#f3eee7;color:#3f4652;font-weight:900;padding:10px 13px;}
      .v279-detail-note{padding:14px;border-radius:20px;background:#fff7ed;border:1px solid rgba(225,214,199,.9);color:#6b5a48;font-size:13px;line-height:1.55;margin-bottom:12px;}
      .v279-detail-body{background:#fff;border:1px solid rgba(31,42,68,.08);border-radius:20px;padding:16px;overflow:hidden;}
      .v279-detail-body .v232-result-actions,.v279-detail-body [data-v232-share],.v279-detail-body [data-v232-save],.v279-detail-body [data-v232-print]{display:none!important;}
      .v279-detail-body pre{white-space:pre-wrap;line-height:1.6;font-family:inherit;color:#263244;}
      @media(min-width:720px){.v279-list-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.v279-keep-hero h1{font-size:52px;}}
      @media(max-width:430px){
        .v279-keep-hero{margin:14px 0 16px;border-radius:0;border-left:0;border-right:0;padding:22px 20px;}
        .v279-keep-hero h1{font-size:34px;}
        .v279-keep-board{margin:0;}
        .v279-empty,.v279-list-wrap,.v279-detail{border-radius:24px;margin-left:0;margin-right:0;}
        .v279-trip{padding:16px;border-radius:22px;}
        .v279-trip h3{font-size:21px;}
        .v279-hero-actions .primary-btn,.v279-hero-actions .secondary-btn,.v279-empty-actions a{width:100%;}
        .v279-trip-actions button{flex:1;}
      }
    `;
    document.head.appendChild(style);
  }

  function clearOld(){
    ['v232SavedTrips','v232SavedDetail','v264TripDetail'].forEach(function(x){ var el=id(x); if(el) el.remove(); });
    var old=id('v264KeepList'); if(old && old !== id('v279KeepBoard')) old.innerHTML='';
  }

  function empty(){
    return '<article class="v279-empty"><span class="v279-label">No kept trips yet</span><h2>아직 보관한 city note가 없어요</h2><p>플래너에서 여행 흐름을 만든 뒤 <strong>이 기기에 보관</strong>을 누르면, 같은 브라우저에서 다시 열 수 있습니다. 공유나 장기 보관은 PDF city note가 더 안정적입니다.</p><div class="v279-empty-actions"><a class="primary-btn" href="../index.html">계획으로 돌아가기</a><a class="secondary-btn" href="../magazine/index.html">매거진 보기</a></div></article>';
  }

  function card(t){
    var chips = meta(t).slice(0,4).map(function(x){return '<span>'+esc(x)+'</span>';}).join('');
    var c = city(t);
    var initials = esc(c).slice(0,2);
    return '<article class="v279-trip" data-v279-card="'+esc(t.id||'')+'"><div class="v279-trip-top"><div><span class="v279-card-label">'+esc(c)+' · '+esc(date(t.createdAt))+'</span><h3>'+esc(title(t))+'</h3></div><b class="v279-city-dot">'+initials+'</b></div><p>'+esc(summary(t))+'</p><div class="v279-meta">'+chips+'</div><div class="v279-trip-actions"><button class="v279-open" data-v279-open="'+esc(t.id||'')+'" type="button">다시 열기</button><button class="v279-pdf" data-v279-pdf="'+esc(t.id||'')+'" type="button">PDF로 보관</button><button class="v279-delete" data-v279-delete="'+esc(t.id||'')+'" type="button">삭제</button></div></article>';
  }

  function render(){
    if(!document.body || document.body.getAttribute('data-page') !== 'trips') return;
    injectStyle(); clearOld();
    var board=id('v279KeepBoard'); if(!board) return;
    var items=saved();
    if(!items.length){ board.innerHTML=empty(); return; }
    board.innerHTML='<section class="v279-list-wrap"><div class="v279-list-head"><span class="v279-label">Kept city notes</span><h2>다시 열 수 있는 여행 노트</h2><p>이 브라우저에 보관된 여행 흐름입니다. 기기를 바꾸거나 브라우저 데이터를 지우면 사라질 수 있어요.</p></div><div class="v279-list-grid">'+items.map(card).join('')+'</div></section>';
  }

  function findTrip(tripId){ return saved().find(function(x){return String(x.id||'')===String(tripId||'')}); }

  function openTrip(tripId){
    var t=findTrip(tripId); if(!t) return;
    var board=id('v279KeepBoard'); if(!board) return;
    var old=id('v279TripDetail'); if(old) old.remove();
    var detail=document.createElement('section');
    detail.id='v279TripDetail';
    detail.className='v279-detail';
    detail.innerHTML='<div class="v279-detail-head"><div><span class="v279-label">Kept note</span><h2>'+esc(title(t))+'</h2></div><button class="v279-close" type="button" data-v279-close>닫기</button></div><div class="v279-detail-note">이 화면은 이 브라우저에 보관된 로컬 노트입니다. 다른 사람에게 보내거나 오래 보관하려면 PDF city note로 저장하는 것이 가장 안정적입니다.</div><div class="v279-detail-body">'+(t.html || ('<pre>'+esc(t.text||'')+'</pre>'))+'</div>';
    board.parentNode.insertBefore(detail, board);
    detail.scrollIntoView({behavior:'smooth',block:'start'});
  }

  function printTrip(tripId){
    var t=findTrip(tripId); if(!t) return;
    var w=window.open('', '_blank');
    if(!w){ alert('팝업이 차단되었어요. PDF 저장은 팝업 허용 후 다시 시도해 주세요.'); return; }
    w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+esc(title(t))+'</title><style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#f6f1e9;color:#122033;margin:0;padding:28px}.note{max-width:760px;margin:0 auto;background:white;border-radius:28px;padding:26px;border:1px solid #eadfD2}.k{color:#b66b45;font-size:12px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}h1{font-size:42px;line-height:1.05;letter-spacing:-.06em;margin:10px 0 16px}.body{line-height:1.7}.body .v232-result-actions,.body [data-v232-share],.body [data-v232-save],.body [data-v232-print]{display:none!important}@media print{body{background:#fff;padding:0}.note{border:0;border-radius:0}}</style></head><body><main class="note"><span class="k">RYOKOPLAN · KEPT CITY NOTE</span><h1>'+esc(title(t))+'</h1><div class="body">'+(t.html || ('<pre>'+esc(t.text||'')+'</pre>'))+'</div></main><script>setTimeout(function(){window.print()},500)<\/script></body></html>');
    w.document.close();
  }

  function delTrip(tripId){
    save(saved().filter(function(x){return String(x.id||'')!==String(tripId||'')}));
    var d=id('v279TripDetail'); if(d) d.remove();
    render();
  }

  document.addEventListener('click',function(e){
    var open=e.target.closest&&e.target.closest('[data-v279-open]');
    var pdf=e.target.closest&&e.target.closest('[data-v279-pdf]');
    var del=e.target.closest&&e.target.closest('[data-v279-delete]');
    var close=e.target.closest&&e.target.closest('[data-v279-close]');
    if(open){ e.preventDefault(); openTrip(open.getAttribute('data-v279-open')); return; }
    if(pdf){ e.preventDefault(); printTrip(pdf.getAttribute('data-v279-pdf')); return; }
    if(del){ e.preventDefault(); delTrip(del.getAttribute('data-v279-delete')); return; }
    if(close){ e.preventDefault(); var d=id('v279TripDetail'); if(d) d.remove(); return; }
  },true);

  function init(){ render(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  window.addEventListener('pageshow',render);
  setTimeout(render,300);
  setTimeout(render,1000);
})();