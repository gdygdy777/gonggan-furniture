window.V3_REFORM_PAGES = {"fridge": "냉장고장리폼.html", "dish": "식기세척기장리폼.html", "robot": "로봇청소기장리폼.html"};
window.V3_CASE_PAGES = ["naeng-reform", "all-in-one", "naeng-homebar", "homebar-cafe", "sunban-homebar-robot", "basic-naeng-homebar", "basic-homebar", "clean-homebar-reform", "small-storage-homebar", "led-homebar", "naeng-homebar-small", "naeng-homebar-combine", "mood-homebar-reform", "mood-homebar-reform2", "clean-naeng-reform", "corner-led-homebar", "tall-naeng-oven-study", "naeng-tall", "naeng-reform-small-homebar", "renji-bapsot", "mang-homebar-robot", "bapsot-robot-cafe", "homebar-reform-simple", "jubang-all", "kitchen-white", "kitchen-door-reform", "kitchen-led", "kitchen-sophisticated", "island-slide", "island-feature", "dishwasher-reform", "dishwasher-homebar-corner", "kitchen-oven-storage", "kitchen-small", "kitchen-giyeok", "fridge-3drawer", "gongteul", "gongteul-pretty", "giyeok-kitchen-set", "darak-maerip", "dressroom", "display-storage", "entrance-led", "vanity-led", "vanity-big", "vanity-make", "semyeon", "laundry", "living-small", "artwall", "living-big", "entrance-mystery", "anbang-builtin-vanity", "entrance-comfort", "entrance-mirror", "bathroom-nook"];
window.V3_PRODUCT_PAGES = ["sink-small-essena8652", "sink-mid-essena8852", "sink-large-essena9952", "sink-small-steady6548", "sink-small-steady7552", "sink-small-steady8652", "sink-small-steady-waterfall8652", "sink-small-ecnrw8630", "sink-small-ceswsr8635", "sink-small-belbote8635", "sink-small-reco85w", "sink-small-reco85w-embo", "sink-small-깜뽀르테8535", "sink-small-belita560", "sink-small-belita670", "sink-small-belita858", "sink-small-esql858", "sink-small-세리니티858", "sink-small-edu858", "sink-small-pedu858", "sink-mid-steady8852", "sink-mid-steady-waterfall8852", "sink-mid-ecnrw8830", "sink-mid-ceswsr8835", "sink-mid-ceswsr9035", "sink-mid-belbote8835", "sink-mid-belita880", "sink-mid-esql880", "sink-mid-세리니티880", "sink-mid-edu882", "sink-mid-pedu882", "sink-large-steady9052", "sink-large-steady9552", "sink-large-ecnrw9030", "sink-large-ecnrw9530", "sink-large-ecnrw9830", "sink-large-ceswsr9535", "sink-large-ceswsr9835", "sink-large-belbote9035", "sink-large-belbote9535", "sink-large-belbote9835", "sink-large-깜뽀르테9035", "sink-large-깜뽀르테9835", "sink-large-belita990", "sink-large-esql905", "sink-large-esql940", "sink-large-esql955", "sink-large-esql990", "sink-large-세리니티990", "sink-large-edu900", "sink-large-edu953", "sink-large-edu982", "sink-large-pedu900", "sink-large-pedu953", "sink-large-pedu982", "sink-small-sqj850eec", "sink-mid-sqj870", "sink-large-steady9952", "sink-large-깜뽀르테9535", "sink-large-sqj980eec", "faucet-크라운s3000", "faucet-대정워터스sk6002거위목", "faucet-대정워터스sk60046way", "faucet-트렌드dotta252", "faucet-트랜드dotta2514way", "faucet-트랜드dotva120거위목", "faucet-트렌드noahr3", "faucet-트렌드noahr4", "faucet-에떼르노ek30014way", "faucet-에떼르노ef201nbm4way", "faucet-에떼르노ek4001엘리카4way", "faucet-에떼르노ek60016way", "faucet-에떼르노ek6009nbm", "faucet-msys한샘360l4way", "faucet-루미노바lv1300", "faucet-루미노바lv16000", "faucet-루미노바lv16300", "faucet-루미노바lv16400", "faucet-루미노바lv18000", "faucet-라우체아르띠자", "faucet-라우체라우체아르띠u자형tm0028u", "faucet-라우체아르띠와이드", "faucet-라우체뉴피오tm0030n", "faucet-백조fossz", "faucet-에스티로fl2707야채수전", "faucet-필로토슈티에8026", "faucet-필로토슈티에80127", "faucet-필로토슈티에80988", "faucet-하츠ts100", "faucet-하츠fcus100", "faucet-하츠ts200", "faucet-msys한샘360s4way", "faucet-에떼르노에떼르노g7", "faucet-벨라고아르베노", "faucet-라우체아르띠거위목", "faucet-하츠페달", "faucet-에스티로esk33006way", "sink-small-kkampote8535", "sink-large-kkampote9035", "sink-large-kkampote9835"];
/* 공간가구연구소 V3 — 서비스 목록 (한 곳에서 관리)
   · on:false 로 두면 홈·서비스·메뉴·견적 어디에도 나오지 않습니다. 켜면 한꺼번에 나타납니다.
   · group: lead(종합 인테리어 문의) / core(핵심, 크게) / part(부분 시공, 작게) / soon(준비 중)
   · 문구는 목업 초안입니다. 가격은 지금 사이트 데이터에 근거가 있는 것만 적었습니다. */
/* 가구 리폼 화면의 주소. 목업에서는 냉장고장리폼.html?type=…, 실제 사이트에서는 종류마다 지금 쓰는 주소(변환할 때 V3_REFORM_PAGES 로 넣는다) */
window.v3ReformUrl = function (id) { return (window.V3_REFORM_PAGES || {})[id] || '냉장고장리폼.html?type=' + id; };
/* 시공 사례의 주소. 실제 사이트에는 사례마다 자기 파일(case-….html)이 있다 — 카카오톡 공유 미리보기에 그 사례의 제목과 사진이 나오게 하려는 것.
   아직 파일을 만들지 않은 새 사례는 예전 방식(?id=)으로 열린다 */
window.v3CaseUrl = function (id) { return (window.V3_CASE_PAGES || []).indexOf(id) > -1 ? 'case-' + id + '.html' : '사례상세.html?id=' + encodeURIComponent(id); };
/* 제품의 주소. 사례와 같은 방식으로 제품마다 자기 파일(product-….html)이 있다 */
window.v3ProductUrl = function (id) { return (window.V3_PRODUCT_PAGES || []).indexOf(id) > -1 ? 'product-' + encodeURIComponent(id) + '.html' : '제품상세.html?id=' + encodeURIComponent(id); };

window.V3_SERVICES = [
  /* 종합 인테리어 — 문의를 받아 맞는 시공팀으로 연결하는 창구 (2026-11-30 덕영 결정으로 켬). group:'lead' */
  { id:'interior', group:'lead', on:true, name:'종합 인테리어', quote:'interior',
    one:'집 전체 공사 문의를 한 곳에서 받습니다', pick:'집 전체, 욕실, 도배 · 바닥, 타일 등',
    photo:null, icon:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path class="ac" d="M9.500 20v-5h5v5"/>', subs:[],
    intro:'', price:null },
  { id:'full', group:'core', on:true, name:'주방 전체 공사', quote:'full',
    one:'철거부터 마감까지 한 팀이 맡습니다', pick:'싱크대, 상·하부장, 상판까지 새로',
    photo:'img/사례/kitchen-led/thumb.webp',
    subs:['ㅡ자 주방','ㄱ자 주방','ㄷ자 주방','아일랜드'],
    intro:'오래된 주방을 통째로 새로 만드는 공사입니다. 싱크대와 상·하부장, 상판, 싱크볼까지 한 번에 바꿉니다.',
    price:null },
  { id:'reform', group:'core', on:true, name:'주방 리폼', quote:'reform',
    one:'틀은 살리고 문과 장만 새것으로', pick:'틀은 살리고 문과 장만 바꾸기',
    photo:'img/사례/clean-naeng-reform/thumb.webp',
    subs:['상부장 리폼','하부장 리폼','냉장고장 리폼'],
    intro:'멀쩡한 틀은 그대로 두고 문짝과 필요한 장만 바꿉니다. 전체 공사보다 기간이 짧고 버리는 것이 적습니다.',
    price:null },
  { id:'custom', group:'core', on:true, name:'맞춤 수납장 · 가구', quote:'custom',
    one:'우리 집 치수에 꼭 맞춘 가구', pick:'붙박이장, 현관장, 냉장고장, 키큰장',
    photo:'img/장제작/builtin_anbang.webp',
    subs:['붙박이장','현관장','냉장고장','키큰장','세탁장','틈새장'],
    intro:'자리를 재서 그 치수대로 짜는 가구입니다. 기성 가구로는 남거나 모자라는 벽과 틈에 맞춥니다.',
    price:{ main:'50만원부터', note:'폭과 구성에 따라 달라지며 실측 후 확정합니다.' } },

  { id:'sink', group:'part', on:true, name:'싱크볼 교체', quote:'part',
    one:'제품과 가격을 먼저 확인할 수 있어요',
    photo:null, icon:'<path d="M3 11h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path class="ac" d="M12 11V6a2 2 0 0 1 4 0"/>', subs:[],
    intro:'쓰던 싱크볼만 새것으로 바꿉니다. 제품별 가격표가 있어 미리 고를 수 있습니다.',
    price:{ main:'38만원부터', note:'제품에 따라 다릅니다.', link:['씽크대 견적 보기','씽크대견적.html'] } },
  { id:'top', group:'part', on:true, name:'상판 복원 · 관리', quote:'part',
    one:'UV 코팅, 연마 광택, 크랙 보수',
    photo:'img/서비스/sanding_thumb.webp', subs:['UV 코팅','연마 광택','크랙 보수'],
    intro:'인조대리석 상판의 얼룩과 흠집, 갈라진 곳을 손봅니다. 상판을 바꾸지 않고 다시 쓰게 합니다.',
    price:{ main:'연마 광택 4m 20만원', note:'크랙 보수는 단독 진행 시 15만원부터입니다.' } },
  { id:'etc', group:'part', on:true, name:'그 밖의 주방 부분 시공', quote:'part',
    one:'후드, 식기세척기장 등',
    photo:'img/사례/dishwasher-reform/01.webp', subs:[],
    intro:'후드 교체, 식기세척기장처럼 주방 일부만 손보는 시공입니다.',
    price:{ main:'후드 · 인덕션 · 가스레인지 가격표', note:'제품 가격이며, 설치와 철거 범위는 현장 확인 후 안내합니다.', link:['후드 · 인덕션 가격 보기','씽크대견적.html?cat=후드'] } },

  { id:'tile',     group:'soon', on:false, name:'타일' },
  { id:'wood',     group:'soon', on:false, name:'목공' },
  { id:'film',     group:'soon', on:false, name:'필름' },
  { id:'electric', group:'soon', on:false, name:'전기' },
  { id:'silicon',  group:'soon', on:false, name:'실리콘' },
  { id:'screen',   group:'soon', on:false, name:'방충망' },
  { id:'cleaning', group:'soon', on:false, name:'입주청소' },
  { id:'lift',     group:'soon', on:false, name:'승강기 보양' },
  { id:'consent',  group:'soon', on:false, name:'입주민 동의서' },
  { id:'permit',   group:'soon', on:false, name:'행위허가' }
];

/* ── 관리자에서 켜고 끈 값 반영 ─────────────────────────────────────
   저장하는 곳: Supabase 의 site_data 표, key = 'v3_services', data = {서비스 id: true/false}
   (지금 사이트가 제품 가격 수정분을 두는 표와 같은 곳. 방문자는 읽기만 된다)
   화면이 깜빡이지 않게 이 브라우저에 받아 둔 값을 먼저 쓰고, 뒤에서 최신 값을 받아 달라졌으면 한 번만 다시 그린다. */
(function () {
  var S = window.V3_SERVICES, DEF = {};
  /* "준비 중" 서비스도 켰을 때 화면이 깨지지 않게 빈 칸을 채운다 */
  S.forEach(function (s) {
    DEF[s.id] = !!s.on;
    if (!s.subs) s.subs = []; if (s.one === undefined) s.one = '상담으로 안내합니다'; if (s.pick === undefined) s.pick = s.one;
    if (s.intro === undefined) s.intro = ''; if (s.photo === undefined) s.photo = null; if (s.price === undefined) s.price = null;
    if (!s.quote) s.quote = 'unsure';
    if (!s.icon) s.icon = '<path d="M4 7h16M4 12h16M4 17h10"/><path class="ac" d="M18 15v4M16 17h4"/>';
  });
  window.V3_SERVICE_DEFAULTS = DEF;
  function apply(ov) { S.forEach(function (s) { s.on = (ov && typeof ov[s.id] === 'boolean') ? ov[s.id] : DEF[s.id]; }); }
  var cached = '{}';
  try { cached = localStorage.getItem('v3_svc') || '{}'; apply(JSON.parse(cached)); } catch (e) {}
  if (/문의관리\.html$/.test(decodeURIComponent(location.pathname))) return;   /* 관리자 화면은 자기가 직접 읽는다 */
  try {
    var K = 'sb_publishable_hBU978gbT5wBIBufPga8fw_BlsEYmFq';
    fetch('https://jqwnyeyfeoimtddkiwfh.supabase.co/rest/v1/site_data?key=eq.v3_services&select=data', { headers: { apikey: K, Authorization: 'Bearer ' + K } })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
        if (!rows) return;
        var fresh = JSON.stringify((rows[0] && rows[0].data) || {});
        if (fresh === cached) { try { sessionStorage.removeItem('v3_svc_synced'); } catch (e) {} return; }
        try {
          localStorage.setItem('v3_svc', fresh);
          if (!sessionStorage.getItem('v3_svc_synced')) { sessionStorage.setItem('v3_svc_synced', '1'); location.reload(); }
        } catch (e) {}
      }).catch(function () {});
  } catch (e) {}
})();

/* 홈의 아이콘 격자 — 순서대로 5칸씩 놓입니다. 줄을 지우면 홈에서 빠집니다 */
window.V3_GRID = [
  { name:'종합 인테리어', href:'종합인테리어.html', icon:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path class="ac" d="M9.500 20v-5h5v5"/>' },
  { name:'주방 전체 공사', href:'서비스상세.html?id=full', icon:'<path d="M3 4h18v6H3z"/><path d="M9 4v6M15 4v6"/><path d="M3 14h18v6H3z"/><path d="M12 14v6"/><path class="ac" d="M6.500 12h4"/>' },
  { name:'주방 리폼', href:'서비스상세.html?id=reform', icon:'<rect class="ac" x="4" y="4" width="13" height="5" rx="1"/><path d="M17 6.500h3v5h-8v3"/><rect x="10.500" y="14.500" width="3" height="6" rx="1"/>' },
  { name:'상부장 리폼', href:'서비스상세.html?id=reform', icon:'<path d="M3 5h18v8H3z"/><path d="M12 5v8"/><path class="ac" d="M9.500 10v1.500M14.500 10v1.500"/><path d="M3 19h18"/>' },
  { name:'하부장 리폼', href:'서비스상세.html?id=reform', icon:'<path d="M3 5h18"/><path d="M3 10h18v9H3z"/><path d="M12 10v9M3 14.500h9"/><path class="ac" d="M6.500 12.200h2M6.500 16.800h2M15 13v2"/>' },
  { name:'냉장고장 리폼', href:v3ReformUrl('fridge'), icon:'<rect x="6" y="3" width="12" height="18" rx="1.500"/><path d="M6 10h12"/><path class="ac" d="M9 6v2M9 12.500v3"/>' },
  { name:'붙박이장', href:'서비스상세.html?id=custom&k=붙박이장', icon:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M15 3v18"/><path class="ac" d="M7 11v2M13 11v2M17 11v2"/>' },
  { name:'현관장', href:'서비스상세.html?id=custom&k=현관장', icon:'<rect x="5" y="3" width="14" height="14" rx="1"/><path d="M12 3v14"/><path class="ac" d="M10 9.500v1.500M14 9.500v1.500"/><path d="M5 20.500h14M7 17v3.500M17 17v3.500"/>' },
  { name:'냉장고장', href:'서비스상세.html?id=custom&k=냉장고장', icon:'<path d="M3 21V3h18v18"/><path d="M3 7h18"/><rect class="ac" x="7.500" y="9.500" width="9" height="11.500"/><path class="ac" d="M7.500 14h9"/>' },
  { name:'키큰장', href:'서비스상세.html?id=custom&k=키큰장', icon:'<rect x="7" y="2.500" width="10" height="19" rx="1"/><path d="M7 9h10M7 15h10"/><path class="ac" d="M14.500 5.200v1.200M14.500 11.400v1.200M14.500 17.400v1.200"/>' },
  { name:'세탁장', href:'서비스상세.html?id=custom&k=세탁기장', icon:'<rect x="4" y="3" width="16" height="6" rx="1"/><path d="M12 3v6"/><rect x="5.500" y="11" width="13" height="10" rx="1.500"/><circle class="ac" cx="12" cy="16" r="2.800"/>' },
  { name:'틈새장', href:'서비스상세.html?id=custom', icon:'<path d="M3 3v18M21 3v18"/><rect class="ac" x="9" y="3" width="6" height="18" rx="1"/><path class="ac" d="M9 9h6M9 15h6"/>' },
  { name:'씽크대 견적', href:'씽크대견적.html', icon:'<path d="M3 11h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path class="ac" d="M12 11V6a2 2 0 0 1 4 0"/>' },
  { name:'상판 복원', href:'서비스상세.html?id=top', icon:'<path d="M3 13l9-4 9 4-9 4z"/><path d="M3 13v3l9 4 9-4v-3"/><path class="ac" d="M17 3v4M15 5h4"/>' },
  { name:'부분 시공', href:'서비스상세.html?id=etc', icon:'<path d="M14.500 6.500a4 4 0 0 0-5.300 5.300L4 17l3 3 5.200-5.200a4 4 0 0 0 5.300-5.300L15 12l-3-3z"/>' }
];

/* 사례 한 건이 어느 서비스에 속하는지 */
window.v3ServiceOf = function (story) {
  if (story.group === '주방 전체') return 'full';
  if (story.group === '리폼' || (story.cats || []).indexOf('reform') > -1) return 'reform';
  return 'custom';
};

/* 제품 상세에서 고른 추가 시공 → 이름과 금액 (가격은 데이터/products.js 의 GG_SERVICES)
   code 예: "pedal,sand:5,crack,uv:4,sil"  — 숫자는 상판 길이(m) */
window.v3LenPrice = function (key, m) {
  var g = (window.GG_SERVICES || {})[key]; if (!g) return 0;
  m = Math.min(8, Math.max(g.baseLen, +m || g.baseLen));
  return g.base + (m - g.baseLen) * g.perM;
};
window.v3Addons = function (code) {
  var G = window.GG_SERVICES || {}, out = [], sum = 0;
  var pedal = (window.GG_PRODUCTS || []).filter(function (x) { return x.id === 'faucet-하츠페달'; })[0];
  String(code || '').split(',').forEach(function (c) {
    var k = c.split(':')[0], m = Math.min(8, Math.max(4, +c.split(':')[1] || 4)), n = '', p = 0;
    if (k === 'pedal' && pedal) { n = '절수 페달'; p = pedal.addPrice; }
    else if (k === 'sand' && G.sanding) { n = '상판 연마 광택 약 ' + m + 'm'; p = v3LenPrice('sanding', m); }
    else if (k === 'crack' && G.crack) { n = '크랙 보수'; p = G.crack.addPrice; }
    else if (k === 'uv' && G.uv) { n = '상판 UV 코팅 약 ' + m + 'm'; p = v3LenPrice('uv', m); }
    else if (k === 'sil' && G.silicone) { n = '실리콘 재시공'; p = G.silicone.addPrice; }
    if (n) { out.push([n, p]); sum += p; }
  });
  return { lines: out, sum: sum };
};

/* 종합 인테리어 문의에서 고를 수 있는 공사 — 소개 화면과 견적 질문이 함께 씁니다 */
window.V3_INTERIOR = {
  works: ['집 전체 리모델링','주방','욕실','도배 · 바닥','타일','목공','필름','전기 · 조명','샷시 · 방충망','실리콘','입주청소'],
  prep:  ['승강기 보양','입주민 동의서','행위허가']
};

/* 내 견적 — 씽크대 견적에서 고른 제품을 이 휴대폰에만 담아 둔다 (서버로 보내지 않음)
   항목: {k:'sink', id, faucet, drain, add}  또는  {k:'kit', i}   — 금액은 항상 제품 데이터에서 다시 계산 */
window.v3Cart = {
  /* 저장된 글이 깨져 있거나, 담아 둔 뒤에 없어진 제품이 섞여 있으면 걸러서 돌려준다 (개수·합계가 화면마다 어긋나지 않게) */
  get: function () {
    var a; try { a = JSON.parse(localStorage.getItem('v3_cart') || '[]'); } catch (e) { a = []; }
    if (!Array.isArray(a)) return [];
    var P = window.GG_PRODUCTS, K = window.GG_KITCHEN;
    return a.filter(function (x) {
      if (!x || typeof x !== 'object') return false;
      if (x.k === 'sink') return !P || P.some(function (p) { return p.id === x.id; });
      if (x.k === 'kit') {
        if (!K) return true;
        /* 주방기기는 가격표의 순서(i)와 함께 모델 이름(m)을 적어 둔다. 가격표 순서가 바뀌면 이름으로 다시 찾는다 — 다른 제품으로 둔갑하지 않게 */
        if (x.m && (!K[x.i] || K[x.i].model !== x.m)) { var j = -1; K.forEach(function (k, n) { if (j < 0 && k.model === x.m) j = n; }); if (j < 0) return false; x.i = j; }
        return !!K[x.i];
      }
      return false;
    });
  },
  /* 저장하지 못하면(사생활 보호 모드 등) false */
  set: function (a) { try { localStorage.setItem('v3_cart', JSON.stringify(a)); return true; } catch (e) { return false; } },
  /* 같은 구성을 여러 번 눌러도 한 번만 담는다 */
  add: function (it) {
    var a = this.get();
    if (a.some(function (x) { return x.k === it.k && x.id === it.id && x.faucet === it.faucet && (x.drain || '') === (it.drain || '') && (x.add || '') === (it.add || ''); })) return true;
    a.push(it); return this.set(a);
  },
  removeAt: function (n) { var a = this.get(); a.splice(n, 1); this.set(a); },
  hasKit: function (i) { return this.get().some(function (x) { return x.k === 'kit' && x.i === i; }); },
  toggleKit: function (i) { var a = this.get(), n = -1; a.forEach(function (x, j) { if (x.k === 'kit' && x.i === i) n = j; }); if (n > -1) a.splice(n, 1); else a.push({k:'kit', i:i, m: ((window.GG_KITCHEN || [])[i] || {}).model || ''}); var ok = this.set(a); return n < 0 && ok; },
  /* 화면에 보여줄 줄: [{title, subs:[…], price}] — products.js · kitchen.js 가 먼저 불려 있어야 한다 */
  lines: function () {
    var P = window.GG_PRODUCTS || [], K = window.GG_KITCHEN || [];
    function won(n) { return n.toLocaleString('ko-KR') + '원'; }
    return this.get().map(function (it) {
      if (it.k === 'sink') {
        var p = P.filter(function (x) { return x.id === it.id; })[0]; if (!p) return null;
        var f = P.filter(function (x) { return x.id === it.faucet; })[0], ex = v3Addons(it.add), subs = [];
        if (f) subs.push('수전 ' + f.name + (f.addPrice ? ' +' + won(f.addPrice) : ' (기본 포함)'));
        if (it.drain) subs.push('배수구 ' + it.drain);
        ex.lines.forEach(function (l) { subs.push(l[0] + ' +' + won(l[1])); });
        return { title: p.name, kind: '싱크볼', subs: subs, price: (p.price || 0) + (f && f.addPrice || 0) + ex.sum };
      }
      var k = K[it.i]; if (!k) return null;
      return { title: k.name, kind: k.kcat.indexOf('후드') > -1 ? '후드' : k.kcat.replace(/\(.*\)/, ''), subs: k.tapTotal ? ['타공이 필요하면 ' + won(k.tapTotal)] : [], price: k.price || 0 };
    });
  },
  total: function () { return this.lines().reduce(function (s, l) { return s + (l ? l.price : 0); }, 0); }
};

/* 키보드: 묶음 선택지(radiogroup · tablist) 안에서 화살표로 옆 항목으로 옮긴다. 고르는 것은 Enter · Space */
document.addEventListener('keydown', function (e) {
  if (['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.key) < 0) return;
  var g = e.target.closest && e.target.closest('[role="radiogroup"],[role="tablist"]'); if (!g) return;
  var items = [].slice.call(g.querySelectorAll('[role="radio"],[role="tab"]')).filter(function (x) { return !x.disabled && x.offsetParent; });
  var i = items.indexOf(e.target.closest('[role="radio"],[role="tab"]')); if (i < 0) return;
  e.preventDefault();
  items[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
});

/* ── 검색엔진용 정보 ─────────────────────────────────────────────
   실제 사이트에서만 움직인다(대표 주소 <link rel="canonical"> 이 있을 때). 목업에는 그 태그가 없어 아무 일도 하지 않는다.
   지금 사이트의 제품 상세가 하던 일(제품별 대표 주소 · 설명 · 가격 정보 · 위치 경로)을 옮기고 다른 화면에도 쓴다. */
window.v3Abs = function (file, qs) { return location.origin + location.pathname.replace(/[^/]*$/, '') + encodeURIComponent(file) + (qs || ''); };
window.v3Seo = function (o) {
  var can = document.querySelector('link[rel="canonical"]'); if (!can) return false;
  function set(sel, v) { var e = document.querySelector(sel); if (e && v) e.setAttribute(sel.indexOf('link') === 0 ? 'href' : 'content', v); }
  if (o.url) { can.setAttribute('href', o.url); set('meta[property="og:url"]', o.url); }
  if (o.desc) { set('meta[name="description"]', o.desc); set('meta[property="og:description"]', o.desc); }
  if (o.title) set('meta[property="og:title"]', o.title);
  if (o.image) set('meta[property="og:image"]', o.image);
  var home = location.origin + location.pathname.replace(/[^/]*$/, '');
  var ld = (o.ld || []).slice();
  if (o.crumbs) ld.push({ '@context': 'https://schema.org/', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '홈', item: home }].concat(
    o.crumbs.map(function (c, i) { return { '@type': 'ListItem', position: i + 2, name: c[0], item: c[1] }; })) });
  ld.forEach(function (x) { var s = document.createElement('script'); s.type = 'application/ld+json'; if (x['@type'] === 'BreadcrumbList') s.setAttribute('data-bc', '1'); s.textContent = JSON.stringify(x); document.head.appendChild(s); });
  return true;
};

/* 지금 화면의 이름. /start/ 처럼 폴더로 끝나는 주소는 폴더 이름(start)으로 — 그냥 두면 홈(index.html)과 섞인다 */
function v3PageName() {
  var seg = location.pathname.split('/');
  var last = seg.pop();
  if (!last || (last === 'index.html' && seg.length > 1 && seg[seg.length - 1] === 'start')) { var dir = seg.pop(); return dir ? decodeURIComponent(dir) : 'index.html'; }
  return decodeURIComponent(last);
}

/* ── 어디서 들어왔는지 ─────────────────────────────────────────
   문의가 어느 경로(네이버 검색 · 블로그 · 광고 링크 등)에서 왔는지 알기 위한 기록. 이 브라우저 안에만 두었다가 문의를 접수할 때 함께 보낸다.
   남기는 것: 경로 이름, 들어온 사이트의 주소 이름(예: search.naver.com), 광고 링크 표시(utm), 처음 본 화면, 날짜.
   남기지 않는 것: 들어온 주소 전체, 검색어. 30일이 지나면 버린다. 밖에서 새로 들어오면 그 경로로 바꾼다(마지막 경로 기준). */
(function () {
  var K = 'v3_src', DAYS = 30;
  var RULES = [[/(^|\.)search\.naver\.com$/, '네이버 검색'], [/blog\.naver\.com$/, '네이버 블로그'], [/cafe\.naver\.com$/, '네이버 카페'],
    [/(map|place)\.naver\.com$|naver\.me$/, '네이버 지도'], [/naver\.com$/, '네이버'], [/(^|\.)google\./, '구글 검색'], [/daum\.net$/, '다음'],
    [/kakao/, '카카오'], [/instagram\.com$/, '인스타그램'], [/facebook\.com$|fb\.com$/, '페이스북'], [/youtube\.com$|youtu\.be$/, '유튜브'], [/daangn|karrot/, '당근']];
  var UTM = { naver: '네이버', kakao: '카카오', instagram: '인스타그램', google: '구글', youtube: '유튜브', daangn: '당근', blog: '블로그' };
  function label(host, utm) {
    if (utm && utm.source) { var s = utm.source.toLowerCase(); return '광고 · 링크 (' + (UTM[s] || utm.source) + (utm.medium ? ' / ' + utm.medium : '') + ')'; }
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(host)) return RULES[i][1];
    return host || '';
  }
  function load() { try { var s = JSON.parse(localStorage.getItem(K) || 'null'); return s && Date.now() - s.t < DAYS * 864e5 ? s : null; } catch (e) { return null; } }
  var saved = load(), host = '', utm = {};
  try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^(www|m)\./, '') : ''; } catch (e) {}
  if (host === location.hostname.replace(/^(www|m)\./, '')) host = '';
  try {
    var q = new URLSearchParams(location.search);
    ['source', 'medium', 'campaign'].forEach(function (k) { var v = q.get('utm_' + k); if (v) utm[k] = v.replace(/[^\w가-힣 .\-]/g, '').slice(0, 40); });
  } catch (e) {}
  if (host || utm.source || !saved) {
    var d = new Date(), page = '';
    try { page = v3PageName(); } catch (e) {}
    saved = { t: Date.now(), ch: label(host, utm) || '직접 방문 · 알 수 없음', ref: host, land: page, day: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) };
    if (utm.source) saved.utm = utm;
    try { localStorage.setItem(K, JSON.stringify(saved)); } catch (e) {}
  }
  /* 문의에 붙일 모양 */
  window.v3Src = function () { var s = load() || saved; var o = { ch: s.ch, land: s.land, day: s.day }; if (s.ref) o.ref = s.ref; if (s.utm) o.utm = s.utm; return o; };
})();

/* ── 방문 통계에 남기는 행동 ─────────────────────────────────────
   실제 사이트에만 방문 통계(GA4) 코드가 들어간다. 목업에는 없어서 window.v3Events 에만 쌓인다(확인용).
   성함 · 연락처 · 문의 내용은 절대 보내지 않는다. 보내는 것: 행동 이름, 화면 이름, 문의 종류, 들어온 경로 이름.
   phone_click 전화 누름 / kakao_click 카카오톡 누름 / quote_step 견적 단계 넘어감 / generate_lead 문의 접수됨 */
window.v3Track = function (name, params) {
  try {
    var p = Object.assign({ screen: v3PageName().replace(/\.html$/, '') }, params || {});
    (window.v3Events = window.v3Events || []).push([name, p]);
    if (typeof window.gtag === 'function') window.gtag('event', name, p);
  } catch (e) {}
};
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
  var h = a.getAttribute('href') || '';
  if (h.indexOf('tel:') === 0) window.v3Track('phone_click');
  else if (/pf\.kakao\.com/.test(a.href)) window.v3Track('kakao_click');
}, true);

/* 입력칸 오류 표시: 빨간 테두리와 함께, 화면 읽기 프로그램에도 어느 칸이 왜 틀렸는지 알린다 */
window.v3FieldError = function (inp, msg, bad) {
  if (inp.classList.contains('inp')) inp.classList.toggle('bad', bad);
  if (!/^(INPUT|TEXTAREA|SELECT)$/.test(inp.tagName)) return;
  if (bad) { inp.setAttribute('aria-invalid', 'true'); if (msg && msg.id) inp.setAttribute('aria-describedby', msg.id); }
  else { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); }
};
