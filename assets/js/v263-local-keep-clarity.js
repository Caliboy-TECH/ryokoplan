/* Ryokoplan v263 — Local Keep Storage Clarity
   Scope: keep current localStorage save behavior, make the product honest:
   PDF = real share/long-term artifact, Keep = this browser only, Share = copy a short city note. */
(function(){
  if (window.__RYOKO_V263_LOCAL_KEEP__) return;
  window.__RYOKO_V263_LOCAL_KEEP__ = true;

  function $(id){ return document.getElementById(id); }
  function q(sel, root){ return (root || document).querySelector(sel); }
  function qa(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function lang(){
    var raw = '';
    try { raw = localStorage.getItem('ryokoplan:lang') || localStorage.getItem('ryoko_lang_v2') || document.documentElement.getAttribute('data-lang') || document.documentElement.lang || 'ko'; } catch(e){ raw = 'ko'; }
    raw = String(raw).toLowerCase();
    if (raw.indexOf('en') === 0) return 'en';
    if (raw.indexOf('ja') === 0 || raw === 'jp') return 'ja';
    if (raw.indexOf('zh') === 0 || raw.indexOf('hant') > -1) return 'zhHant';
    return 'ko';
  }
  function copy(ko,en,ja,zh){ var l=lang(); return l==='en'?en:(l==='ja'?ja:(l==='zhHant'?zh:ko)); }
  function setText(id, text){ var el=$(id); if(el) el.textContent=text; }
  function css(){
    if ($('v263LocalKeepStyle')) return;
    var style = document.createElement('style');
    style.id = 'v263LocalKeepStyle';
    style.textContent = `
      .v263-keep-note{
        margin:14px 0 0;padding:14px 15px;border:1px solid rgba(190,148,92,.24);
        border-radius:18px;background:linear-gradient(135deg,rgba(255,249,240,.94),rgba(255,255,255,.86));
        color:#273244;box-shadow:0 10px 26px rgba(45,35,24,.06);font-size:13px;line-height:1.55;
      }
      .v263-keep-note strong{display:block;color:#111d2e;font-size:13px;margin-bottom:3px;letter-spacing:.01em;}
      .v263-keep-note small{display:block;color:#6f6a63;font-size:12px;line-height:1.55;}
      .v263-keep-note .v263-mini-row{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px;}
      .v263-keep-note .v263-mini-row span{border:1px solid rgba(190,148,92,.22);background:#fff;border-radius:999px;padding:5px 8px;font-size:11px;color:#7b5f3d;}
      .v263-keep-hero{border:1px solid rgba(190,148,92,.18);border-radius:24px;background:linear-gradient(180deg,#fffaf2,#fff);box-shadow:0 16px 36px rgba(31,42,68,.07);}
      .v263-keep-label{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#9f7141;}
      .v232-saved-trips .section-desc, .v263-keep-hero .section-desc{max-width:640px;}
      .v263-copy-toast{position:fixed;left:50%;bottom:92px;transform:translateX(-50%) translateY(8px);z-index:9999;background:#121c2d;color:#fff;border-radius:999px;padding:11px 15px;font-size:13px;box-shadow:0 14px 38px rgba(0,0,0,.22);opacity:0;transition:.22s ease;pointer-events:none;}
      .v263-copy-toast.is-visible{opacity:1;transform:translateX(-50%) translateY(0);}
    `;
    document.head.appendChild(style);
  }
  function toast(msg){
    var t = $('v263CopyToast');
    if(!t){ t=document.createElement('div'); t.id='v263CopyToast'; t.className='v263-copy-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(window.__v263ToastTimer);
    window.__v263ToastTimer = setTimeout(function(){ t.classList.remove('is-visible'); }, 1800);
  }
  function cityName(){
    var payload = window.currentTripPayload || {};
    var v = payload.destination || (payload.planData && payload.planData.destination) || ($('destination') && $('destination').value) || 'Tokyo';
    return String(v || 'Tokyo').trim() || 'Tokyo';
  }
  function cityNoteText(){
    var city = cityName();
    if (lang() === 'en') return city + ' city note\nRead the city first, then shape the trip lightly.\nFor the full route, save the PDF city note from Ryokoplan.';
    if (lang() === 'ja') return city + ' city note\n街を先に読み、旅は軽く組み立てる。\n詳しいルートは Ryokoplan の PDF city note で保存してください。';
    if (lang() === 'zhHant') return city + ' city note\n先讀懂城市，再輕盈地安排旅程。\n完整路線請用 Ryokoplan 的 PDF city note 保存。';
    return city + ' city note\n도시를 먼저 읽고, 여행은 가볍게 이어가세요.\n자세한 루트는 Ryokoplan PDF city note로 저장해 주세요.';
  }
  async function copyCityNote(){
    var text = cityNoteText();
    try{
      if(navigator.clipboard && window.isSecureContext){ await navigator.clipboard.writeText(text); }
      else{
        var ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      toast(copy('도시 노트를 복사했어요.','City note copied.','City note をコピーしました。','已複製 city note。'));
    }catch(e){
      window.prompt(copy('복사할 도시 노트입니다.','Copy this city note.','この city note をコピーしてください。','請複製這則 city note。'), text);
    }
  }
  function relabelPlannerActions(){
    css();
    var save = copy('이 기기에 보관','Keep on this device','この端末に保存','保存在此裝置');
    var saved = copy('이 기기에 보관됨','Kept on this device','この端末に保存済み','已保存在此裝置');
    var share = copy('도시 노트 복사','Copy city note','City note をコピー','複製 city note');
    var pdf = copy('PDF city note 저장','Save PDF city note','PDF city note を保存','保存 PDF city note');

    ['saveTripBtn','resultTopSaveBtn','stickySaveBtn','resultPackSaveBtn'].forEach(function(id){
      var el=$(id); if(!el) return;
      if(el.classList.contains('is-saved') || el.getAttribute('aria-pressed') === 'true') el.textContent = saved;
      else el.textContent = save;
      el.setAttribute('title', copy('이 브라우저에만 저장됩니다.','Saved in this browser only.','このブラウザだけに保存されます。','只會保存在此瀏覽器。'));
    });
    ['shareTripBtn','resultTopShareBtn','resultPackShareBtn','stickyShareBtn'].forEach(function(id){ var el=$(id); if(el) el.textContent = share; });
    ['pdfTripBtn','resultPackPdfBtn','stickyPdfBtn'].forEach(function(id){ var el=$(id); if(el) el.textContent = pdf; });

    setText('resultActionEyebrow', copy('PDF / KEEP / NOTE','PDF / KEEP / NOTE','PDF / KEEP / NOTE','PDF / KEEP / NOTE'));
    setText('resultActionTitle', copy('PDF로 남기고, 이 기기에 가볍게 보관하세요','Save the PDF, then keep it on this device','PDFで残し、この端末に軽く保存','先保存 PDF，再輕量保存在此裝置'));
    setText('resultActionDesc', copy(
      '로그인 없이 쓰는 현재 버전에서는 PDF가 공유와 장기 보관에 가장 안정적입니다. Keep은 이 브라우저 안에서 다시 열어보는 용도입니다.',
      'In this no-login version, the PDF is the reliable share and long-term copy. Keep stores the note in this browser only.',
      'ログインなしの現バージョンでは、PDF が共有と長期保存に最も安定しています。Keep はこのブラウザ内で開き直すための保存です。',
      '在目前免登入版本中，PDF 是最穩定的分享與長期保存方式。Keep 只會存在此瀏覽器中。'
    ));
    setText('resultSaveStep', '02 · KEEP');
    setText('resultSaveTitle', copy('이 기기에 보관','Keep on this device','この端末に保存','保存在此裝置'));
    setText('resultSaveDesc', copy('같은 브라우저에서 다시 열 수 있는 임시 보관함입니다. 다른 기기에서는 동기화되지 않습니다.','A local keep folder you can reopen in the same browser. It does not sync across devices.','同じブラウザで開き直せる一時保存です。別端末には同期されません。','可在同一瀏覽器重新打開的本機保存，不會跨裝置同步。'));
    setText('resultShareStep', '03 · NOTE');
    setText('resultShareTitle', copy('짧은 도시 노트 복사','Copy a short city note','短い city note をコピー','複製短版 city note'));
    setText('resultShareDesc', copy('메신저에는 긴 일정 링크 대신 짧은 소개 문구만 보냅니다. 전체 루트는 PDF로 저장하는 흐름이 가장 안정적입니다.','Send a short note in messengers instead of a fragile route link. Use the PDF for the full route.','壊れやすいルートリンクではなく、短い紹介文だけを送ります。詳しいルートは PDF が安定です。','訊息中只傳短版介紹，不傳容易失效的路線連結。完整路線以 PDF 保存最穩定。'));
    setText('resultPdfStep', '01 · PDF');
    setText('resultPdfTitle', copy('공유와 장기 보관용 PDF','PDF for sharing and keeping','共有と保存用の PDF','用於分享與保存的 PDF'));
    setText('resultPdfDesc', copy('일정 전문은 PDF city note로 남기는 것이 가장 안정적입니다. 메신저, 라인, 카톡에서도 파일로 전달하기 쉽습니다.','The full route is safest as a PDF city note, easy to send through messages later.','ルート全体は PDF city note として残すのが最も安定です。','完整路線以 PDF city note 保存最穩定，也方便之後傳送。'));

    insertKeepNotice();
  }
  function insertKeepNotice(){
    if($('v263KeepNotice')) return;
    var host = $('resultActionPack') || q('.v232-result-actions') || $('plannerResult') || q('.v225-result-host');
    if(!host) return;
    var n=document.createElement('div');
    n.id='v263KeepNotice';
    n.className='v263-keep-note';
    n.innerHTML = '<strong>' + copy('현재 보관함은 로컬 저장입니다.','Current Keep is local storage.','現在の Keep はローカル保存です。','目前 Keep 是本機保存。') + '</strong>' +
      '<small>' + copy('이 브라우저에만 저장됩니다. 공유하거나 오래 보관하려면 PDF city note로 저장해 주세요.','Trips stay in this browser only. For sharing or long-term storage, save the PDF city note.','このブラウザだけに保存されます。共有や長期保存には PDF city note を使ってください。','只會保存在此瀏覽器。分享或長期保存請使用 PDF city note。') + '</small>' +
      '<div class="v263-mini-row"><span>PDF first</span><span>Local keep</span><span>No login yet</span></div>';
    if (host.id === 'resultActionPack') host.parentNode.insertBefore(n, host.nextSibling);
    else host.appendChild(n);
  }
  function relabelTripsPage(){
    if(!document.body || document.body.getAttribute('data-page') !== 'trips') return;
    css();
    var hero = q('.v263-keep-hero') || q('main .section');
    if(hero && !q('.v263-keep-note', hero)){
      var note=document.createElement('div');
      note.className='v263-keep-note';
      note.innerHTML='<strong>' + copy('로그인 없는 현재 버전의 보관함','No-login Keep folder','ログインなしの保存フォルダ','免登入保存夾') + '</strong><small>' + copy('여기 보관된 여행은 현재 브라우저에만 남습니다. 폰을 바꾸거나 캐시를 지우면 사라질 수 있어요. 오래 보관하거나 공유하려면 PDF city note로 저장해 주세요.','Trips kept here stay only in this browser. They may disappear if you change devices or clear browser data. Use PDF city notes for sharing and long-term storage.','ここに保存した旅はこのブラウザだけに残ります。端末変更やキャッシュ削除で消える場合があります。共有や長期保存には PDF city note を使ってください。','保存在這裡的旅行只留在此瀏覽器。更換裝置或清除資料可能會消失。分享或長期保存請使用 PDF city note。') + '</small>';
      hero.appendChild(note);
    }
    qa('.eyebrow').forEach(function(el){ if(/Saved trips|보관함/i.test(el.textContent)) el.textContent='Keep on this device'; });
    qa('.section-title').forEach(function(el){
      if(/저장한 여행|아직 저장된 여행|저장한 여행을 다시 여는 곳/i.test(el.textContent)) el.textContent=copy('이 기기에 보관한 여행 노트','Trips kept on this device','この端末に保存した旅行ノート','保存在此裝置的旅行筆記');
    });
    qa('.section-desc').forEach(function(el){
      if(/이 기기 브라우저|아직 저장된 여행|플래너에서/i.test(el.textContent)) el.textContent=copy('이 브라우저에 저장된 여행 흐름입니다. 공유하거나 오래 보관하려면 PDF city note로 저장해 주세요.','These trips are saved in this browser. For sharing or long-term storage, save the PDF city note.','このブラウザに保存された旅の流れです。共有や長期保存には PDF city note を使ってください。','這些旅行流程保存在此瀏覽器。分享或長期保存請使用 PDF city note。');
    });
    qa('.v232-saved-card div button').forEach(function(btn){
      if(/열기/i.test(btn.textContent)) btn.textContent=copy('다시 열기','Open again','開き直す','重新打開');
    });
  }

  document.addEventListener('click', function(e){
    var target = e.target && e.target.closest ? e.target.closest('#shareTripBtn,#resultTopShareBtn,#resultPackShareBtn,#stickyShareBtn,[data-v232-share]') : null;
    if(!target) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    copyCityNote();
  }, true);

  document.addEventListener('click', function(e){
    var target = e.target && e.target.closest ? e.target.closest('#saveTripBtn,#resultTopSaveBtn,#resultPackSaveBtn,#stickySaveBtn,[data-v232-save]') : null;
    if(!target) return;
    setTimeout(function(){
      var kept = copy('이 기기에 보관됨','Kept on this device','この端末に保存済み','已保存在此裝置');
      ['saveTripBtn','resultTopSaveBtn','stickySaveBtn','resultPackSaveBtn'].forEach(function(id){ var el=$(id); if(el && (el.classList.contains('is-saved') || el.getAttribute('aria-pressed')==='true')) el.textContent=kept; });
    }, 80);
  }, true);

  function run(){
    relabelPlannerActions();
    relabelTripsPage();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('pageshow', run);
  setInterval(run, 1200);
  try{ new MutationObserver(run).observe(document.body, { childList:true, subtree:true }); }catch(e){}
})();
