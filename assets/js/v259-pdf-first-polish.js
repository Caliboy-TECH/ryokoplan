/* Ryokoplan v259 — PDF-first result actions
   Temporary product decision: keep link sharing out of the main conversion path and make PDF the stable travel-note artifact. */
(function(){
  if (window.__RYOKO_V259_PDF_FIRST__) return;
  window.__RYOKO_V259_PDF_FIRST__ = true;

  var LANG_COPY = {
    ko: {
      packageEyebrow:'PDF 여행 노트',
      packageTitle:'이 여행 흐름은 PDF로 남기는 게 가장 깔끔해요',
      packageDesc:'메신저 링크보다 안정적으로 보관하고 전달할 수 있도록, Ryokoplan 결과를 읽기 좋은 city note 형식으로 열어드립니다.',
      pdfStep:'01 · PDF',
      pdfTitle:'PDF 여행 노트로 저장',
      pdfDesc:'도시 커버, 하루별 루트, 로컬 팁, 체크리스트가 한 장의 에디토리얼 노트처럼 정리됩니다.',
      pdfBtn:'PDF 여행 노트 열기',
      saveStep:'02 · 보관',
      saveTitle:'보관함에 남기기',
      saveDesc:'같은 도시 리듬을 나중에 다시 열고, 다음 여행의 기준점으로 이어갈 수 있어요.',
      saveBtn:'이 루트 저장',
      noteStep:'03 · 복사',
      noteTitle:'짧은 도시 노트 복사',
      noteDesc:'메신저에는 긴 링크 대신 짧은 도시 노트만 감각적으로 보내세요.',
      noteBtn:'도시 노트 복사',
      copied:'도시 노트를 복사했어요.',
      pdfTop:'PDF로 저장',
      sticky:'PDF · 저장 · 도시 노트'
    },
    en: {
      packageEyebrow:'PDF city note',
      packageTitle:'Keep this trip as a PDF city note',
      packageDesc:'For launch, PDF is the cleanest way to keep and send a Ryokoplan result without messenger link issues.',
      pdfStep:'01 · PDF',
      pdfTitle:'Save as a PDF city note',
      pdfDesc:'City cover, day-by-day flow, local tips, and checklist are arranged like one editorial travel note.',
      pdfBtn:'Open PDF city note',
      saveStep:'02 · Save',
      saveTitle:'Keep it in My Trips',
      saveDesc:'Reopen this same city rhythm later instead of starting from a blank planner.',
      saveBtn:'Save this route',
      noteStep:'03 · Copy',
      noteTitle:'Copy a short city note',
      noteDesc:'Send a short note in messenger instead of a fragile long itinerary link.',
      noteBtn:'Copy city note',
      copied:'City note copied.',
      pdfTop:'Save PDF',
      sticky:'PDF · Save · City note'
    },
    ja: {
      packageEyebrow:'PDF city note',
      packageTitle:'この旅程は PDF ノートとして残すのが一番きれいです',
      packageDesc:'メッセンジャーのリンク問題を避け、Ryokoplan の結果を読みやすい city note として保存できます。',
      pdfStep:'01 · PDF',
      pdfTitle:'PDF city note として保存',
      pdfDesc:'都市カバー、日ごとの流れ、ローカル tips、チェックリストを一つの編集ノートのように整理します。',
      pdfBtn:'PDF city note を開く',
      saveStep:'02 · 保存',
      saveTitle:'My Trips に保存',
      saveDesc:'同じ都市のリズムをあとで開き直せます。',
      saveBtn:'このルートを保存',
      noteStep:'03 · コピー',
      noteTitle:'短い city note をコピー',
      noteDesc:'長いリンクではなく、短いノートとして送れます。',
      noteBtn:'City note をコピー',
      copied:'City note をコピーしました。',
      pdfTop:'PDF 保存',
      sticky:'PDF · 保存 · City note'
    },
    zhHant: {
      packageEyebrow:'PDF city note',
      packageTitle:'這趟旅程先存成 PDF 筆記最穩定',
      packageDesc:'避免通訊軟體吃掉長連結，將 Ryokoplan 結果整理成好閱讀的 city note。',
      pdfStep:'01 · PDF',
      pdfTitle:'存成 PDF city note',
      pdfDesc:'城市封面、每日路線、在地提示與清單會整理成一份編輯式旅行筆記。',
      pdfBtn:'打開 PDF city note',
      saveStep:'02 · 保存',
      saveTitle:'存進 My Trips',
      saveDesc:'之後可重新打開同一個城市節奏。',
      saveBtn:'保存這條路線',
      noteStep:'03 · 複製',
      noteTitle:'複製短版 city note',
      noteDesc:'用短文字分享，而不是容易失效的長行程連結。',
      noteBtn:'複製 city note',
      copied:'已複製 city note。',
      pdfTop:'保存 PDF',
      sticky:'PDF · 保存 · City note'
    }
  };

  function lang(){ return (window.RyokoApp && window.RyokoApp.lang) || document.documentElement.lang || 'ko'; }
  function copy(){ return LANG_COPY[lang()] || LANG_COPY.ko; }
  function qs(id){ return document.getElementById(id); }
  function set(id, text){ var n = qs(id); if(n && text) n.textContent = text; }
  function destination(){
    var data = (window.currentTripPayload && (window.currentTripPayload.planData || window.currentTripPayload)) || window.__RYOKO_LAST_RESULT__ || {};
    return data.destination || (qs('destination') && qs('destination').value) || 'Tokyo';
  }
  function title(){
    var data = (window.currentTripPayload && (window.currentTripPayload.planData || window.currentTripPayload)) || window.__RYOKO_LAST_RESULT__ || {};
    return data.title || (destination() + ' city note');
  }
  function makeShortNote(){
    var city = destination();
    var t = title();
    if (lang() === 'ko') return city + ' city note from Ryokoplan\n\n도시를 먼저 읽고, 여행은 가볍게 이어가세요.';
    if (lang() === 'ja') return city + ' city note from Ryokoplan\n\n街を先に読み、旅は軽くつなげる。';
    if (lang() === 'zhHant') return city + ' city note from Ryokoplan\n\n先讀城市，再輕盈地接上旅程。';
    return t + '\n\nRead the city first. Then carry it into the trip.';
  }
  function toast(msg){
    if (!msg) return;
    var stack = document.getElementById('toastStack');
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
    chip.textContent = msg;
    stack.appendChild(chip);
    setTimeout(function(){ chip.classList.remove('is-visible'); setTimeout(function(){ chip.remove(); }, 220); }, 1800);
  }
  function copyCityNote(){
    var text = makeShortNote();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function(){ toast(copy().copied); }).catch(function(){ fallbackCopy(text); });
    } else fallbackCopy(text);
  }
  function fallbackCopy(text){
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly','');
    ta.style.position='fixed'; ta.style.left='-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(copy().copied); } catch(e) {}
    ta.remove();
  }

  function injectStyles(){
    if (document.getElementById('v259PdfFirstStyle')) return;
    var style = document.createElement('style');
    style.id = 'v259PdfFirstStyle';
    style.textContent = `
      .v259-share-muted{opacity:.72!important;filter:saturate(.86)}
      #resultPackPdfBtn,#pdfTripBtn,#stickyPdfBtn{background:linear-gradient(135deg,#f07c4c,#d7653a)!important;color:#fff!important;border-color:transparent!important;box-shadow:0 14px 30px rgba(240,124,76,.22)!important}
      #resultPackShareBtn{background:#fff7ef!important;color:#9a5b35!important;border:1px solid #efd7c4!important}
      #resultShareStep,#resultShareTitle,#resultShareDesc{color:inherit}
      .v259-copy-note-btn{cursor:pointer}
    `;
    document.head.appendChild(style);
  }

  function polish(){
    injectStyles();
    var c = copy();
    set('resultActionEyebrow', c.packageEyebrow);
    set('resultActionTitle', c.packageTitle);
    set('resultActionDesc', c.packageDesc);
    set('resultPdfStep', c.pdfStep);
    set('resultPdfTitle', c.pdfTitle);
    set('resultPdfDesc', c.pdfDesc);
    set('resultPackPdfBtn', c.pdfBtn);
    set('resultSaveStep', c.saveStep);
    set('resultSaveTitle', c.saveTitle);
    set('resultSaveDesc', c.saveDesc);
    set('resultPackSaveBtn', c.saveBtn);
    set('resultShareStep', c.noteStep);
    set('resultShareTitle', c.noteTitle);
    set('resultShareDesc', c.noteDesc);
    set('resultPackShareBtn', c.noteBtn);
    set('pdfTripBtn', c.pdfTop);
    set('stickyPdfBtn', c.pdfTop);
    set('stickyTripMeta', c.sticky);
    set('resultTopShareBtn', c.noteBtn);

    ['shareTripBtn','stickyShareBtn'].forEach(function(id){
      var btn = qs(id);
      if (btn) {
        btn.textContent = c.noteBtn;
        btn.classList.add('v259-share-muted','v259-copy-note-btn');
      }
    });
    ['resultPackShareBtn','resultTopShareBtn'].forEach(function(id){
      var btn = qs(id);
      if (btn) btn.classList.add('v259-copy-note-btn');
    });
  }

  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest && e.target.closest('#resultPackShareBtn,#resultTopShareBtn,#shareTripBtn,#stickyShareBtn');
    if (!btn || !btn.classList.contains('v259-copy-note-btn')) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    copyCityNote();
  }, true);

  var mo = new MutationObserver(function(){ polish(); });
  document.addEventListener('DOMContentLoaded', function(){
    polish();
    mo.observe(document.body, { childList:true, subtree:true, characterData:true });
  });
  window.addEventListener('ryoko:langchange', function(){ setTimeout(polish, 60); });
})();
