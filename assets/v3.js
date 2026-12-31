/* 공간가구연구소 V3 — 모든 화면이 함께 쓰는 상단 · 하단 탭 · 전체 메뉴
   body 속성:  data-page="home|cases|services|…"   data-top="main|back"   data-title="뒤로 가기 상단에 보일 제목"
               data-back="돌아갈 주소"              data-tab="off" 이면 하단 탭을 넣지 않음 */
(function () {
  var B = document.body, page = B.dataset.page || '', PHONE = '010-8726-8288', TEL = 'tel:01087268288';
  /* 사업자 정보 — 대표님께 받아서 채운다. 비어 있으면 화면에 [ ]로 보이고, 출고용으로 만들 때 경고가 뜬다. */
  var BIZ = { owner: '허재붕', regno: '123-38-39174', addr: '' }; /* 사업자등록증(2025-11-06 발급) 기준. 주소는 화면에 내지 않는다(2026-12-23 덕영 결정) — addr 를 채우면 다시 나온다 */
  var KAKAO = 'https://pf.kakao.com/_LHyxkn/chat'; /* 지금 사이트 설정(데이터/config.js)의 카카오톡 채널 주소 */
  var I = {
    home:'<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
    photo:'<rect x="3.500" y="5" width="17" height="14" rx="2"/><path d="M3.500 16l5-5 4 4 3-3 5 5"/>',
    chat:'<path d="M5 5h14v11H10l-5 4z"/>',
    phone:'<path d="M6.500 4h3l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2 4 1.500v3a2 2 0 0 1-2 2A15.500 15.500 0 0 1 4.500 6a2 2 0 0 1 2-2z"/>',
    edit:'<path d="M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/><path d="M17.500 3.500l3 3L12 15l-3.500.500L9 12z"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', back:'<path d="M15 5l-7 7 7 7"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', chev:'<path d="M9 5l7 7-7 7"/>'
  };
  function ico(n, c) { return '<svg class="ico' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24">' + I[n] + '</svg>'; }
  window.v3ico = ico;
  function on(k) { return page === k ? ' class="on"' : ''; }

  /* 본문으로 건너뛰기 (키보드 · 화면 읽기 프로그램용. 평소에는 보이지 않는다) */
  var mainEl = document.querySelector('main');
  if (mainEl) {
    if (!mainEl.id) mainEl.id = 'main';
    var sk = document.createElement('a'); sk.className = 'skip-main'; sk.href = '#' + mainEl.id; sk.textContent = '본문으로 건너뛰기';
    B.insertBefore(sk, B.firstChild);
  }

  /* 상단 */
  if (!document.querySelector('.top')) {
    var top = document.createElement('header');
    top.className = 'top';
    top.innerHTML = '<div class="top-in">' +
      '<a class="brand" href="index.html"><img src="assets/img/logo-mark.webp" width="30" height="30" alt="">공간가구연구소</a>' +
      '<nav class="gnb" aria-label="주요 메뉴"><a' + on('home') + ' href="index.html">홈</a><a' + on('interior') + ' href="종합인테리어.html">종합 인테리어</a><a' + on('services') + ' href="서비스.html">서비스</a><a' + on('price') + ' href="씽크대견적.html">씽크대 견적</a><a' + on('cases') + ' href="시공이야기.html">시공 사례</a><a' + on('guide') + ' href="고객안내.html">고객 안내</a></nav>' +
      '<span class="sp"></span>' +
      '<a class="i only-pc" href="' + TEL + '">' + ico('phone') + '<span>' + PHONE + '</span></a>' +
      '<a class="ask" href="#" data-kakao>카톡 상담</a>' +
      '<a class="menu" href="#" aria-label="전체 메뉴">' + ico('menu') + '</a></div>';
    B.insertBefore(top, B.firstChild);
  }
  if (B.dataset.top === 'back') {
    var bk = document.createElement('header');
    bk.className = 'f-top bk';
    bk.innerHTML = '<div class="f-bar"><a href="' + (B.dataset.back || 'index.html') + '" aria-label="뒤로">' + ico('back') + '</a>' +
      '<span class="t">' + (B.dataset.title || '') + '</span><a class="menu" href="#" aria-label="전체 메뉴">' + ico('menu') + '</a></div>';
    B.insertBefore(bk, B.firstChild);
  }

  /* 화면 아래 사업자 정보 — 견적·찾기 흐름(body.flow)에는 넣지 않음 */
  if (!B.classList.contains('flow') && !document.querySelector('.ft')) {
    var ft = document.createElement('footer');
    ft.className = 'ft';
    ft.innerHTML = '<div class="ft-in"><nav aria-label="안내"><a href="고객안내.html">고객 안내</a><a href="종합인테리어.html">종합 인테리어</a><a href="교육.html">시공 기술 교육</a><a href="자료실.html">자료실</a><a href="제휴업체.html">제휴 업체 안내</a><a href="이용약관.html">이용약관</a><a href="개인정보처리방침.html">개인정보처리방침</a></nav>' +
      '<b>공간가구연구소</b><br>대표 ' + (BIZ.owner || '[대표자 이름]') + ' · 사업자등록번호 ' + (BIZ.regno || '[사업자등록번호]') + (BIZ.addr ? '<br>주소 ' + BIZ.addr : '') +
      '<br>전화 ' + PHONE + ' · 이메일 gongganfurniture@naver.com<br>© 2026 공간가구연구소</div>';
    B.appendChild(ft);
  }

  /* 하단 탭 */
  if (B.dataset.tab !== 'off' && !document.querySelector('.tab')) {
    var tab = document.createElement('nav');
    tab.className = 'tab v2'; tab.setAttribute('aria-label', '주요 메뉴');
    tab.innerHTML = '<div class="tab-in">' +
      '<a' + on('home') + ' href="index.html">' + ico('home') + '홈</a>' +
      '<a' + on('cases') + ' href="시공이야기.html">' + ico('photo') + '시공 사례</a>' +
      '<a class="fab" href="#" data-kakao><span class="bub">사진 보내기</span><span class="circle">' + ico('chat') + '</span>카톡 상담</a>' +
      '<a' + on('price') + ' href="씽크대견적.html">' + ico('edit') + '견적 보기</a>' +
      '<a href="' + TEL + '">' + ico('phone') + '전화상담</a></div>';
    B.appendChild(tab);
  }

  /* 전체 메뉴 (모바일) */
  var S = (window.V3_SERVICES || []).filter(function (s) { return s.on; });
  function links(g) {
    return S.filter(function (s) { return s.group === g; }).map(function (s) {
      return '<a href="' + (s.id === 'interior' ? '종합인테리어.html' : '서비스상세.html?id=' + s.id) + '"><span>' + (s.id === 'interior' ? '종합 인테리어' : s.name) + '</span>' + ico('chev') + '</a>';
    }).join('');
  }
  var ov = document.createElement('div');
  ov.className = 'menu-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '전체 메뉴');
  ov.innerHTML = '<div class="mh"><b>전체 메뉴</b><button aria-label="닫기">' + ico('x') + '</button></div><div class="mb">' +
    '<h3>집 전체 공사</h3><div class="ml">' + links('lead') + '</div>' +
    '<h3>주방 · 가구 시공</h3><div class="ml">' + links('core') + '</div>' +
    '<h3>부분 시공</h3><div class="ml">' + links('part') + '</div>' +
    '<h3>둘러보기</h3><div class="ml"><a href="씽크대견적.html"><span>씽크대 견적 (제품 · 가격)</span>' + ico('chev') + '</a><a href="내견적.html"><span>내 견적</span>' + ico('chev') + '</a><a href="시공이야기.html"><span>시공 사례</span>' + ico('chev') + '</a><a href="시공사례.html"><span>시공 이야기 (블로그)</span>' + ico('chev') + '</a><a href="서비스.html"><span>전체 서비스</span>' + ico('chev') + '</a><a href="sink-finder.html"><span>싱크볼 찾기</span>' + ico('chev') + '</a><a href="고객안내.html"><span>고객 안내 · 자주 묻는 질문</span>' + ico('chev') + '</a></div>' +
    '<h3>시공하시는 분</h3><div class="ml"><a href="교육.html"><span>시공 기술 교육</span>' + ico('chev') + '</a><a href="자료실.html"><span>자료실</span>' + ico('chev') + '</a><a href="제휴업체.html"><span>제휴 시공 업체 안내</span>' + ico('chev') + '</a></div>' +
    '<div class="mc"><a class="btn-line" href="' + TEL + '">전화 상담</a><a class="btn" style="height:48px;font-size:15px" href="#" data-kakao>카카오톡 문의하기</a></div></div>';
  B.appendChild(ov);
  document.querySelectorAll('[data-kakao], a[aria-label="카카오톡 상담"]').forEach(function (k) { k.href = KAKAO; k.target = '_blank'; k.rel = 'noopener'; });
  /* 화면 스크립트가 나중에 그린 버튼(data-kakao)도 같은 주소로 — 누르는 순간 붙인다 */
  document.addEventListener('click', function (e) { var k = e.target.closest && e.target.closest('a[data-kakao]'); if (k) { k.href = KAKAO; k.target = '_blank'; k.rel = 'noopener'; } }, true);
  document.querySelectorAll('.menu').forEach(function (m) {
    m.addEventListener('click', function (e) { e.preventDefault(); opener = m; ov.classList.add('on'); history.pushState({menu:1}, ''); ov.querySelector('button').focus(); });
  });
  /* 메뉴를 닫으면 열었던 버튼으로 초점을 돌려주고, 열려 있는 동안 Tab 은 메뉴 안에서만 돈다 */
  var opener = null;
  function hideMenu() { if (!ov.classList.contains('on')) return false; ov.classList.remove('on'); if (opener) opener.focus(); return true; }
  function closeMenu() { if (hideMenu() && history.state && history.state.menu) history.back(); }
  /* 휴대폰의 뒤로 가기를 누르면 화면을 나가지 않고 메뉴만 닫힌다. 메뉴에서 고른 화면은 메뉴 자리를 대신하게 해 뒤로 가기가 한 번 더 필요하지 않게 한다 */
  window.addEventListener('popstate', hideMenu);
  ov.addEventListener('click', function (e) {
    var l = e.target.closest('a'); if (!l || l.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || !/^http/.test(l.protocol)) return;
    e.preventDefault(); ov.classList.remove('on'); location.replace(l.href);
  });
  ov.querySelector('button').addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab' && ov.classList.contains('on')) {
      var f = [].slice.call(ov.querySelectorAll('a,button')), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* 검색엔진용 위치 경로(홈 > 지금 화면). 화면이 직접 넣지 않았을 때만, 홈이 아닐 때만. 지금 사이트의 config.js 가 하던 일 */
  window.addEventListener('load', function () {
    if (page === 'home' || !window.v3Seo || document.querySelector('script[data-bc]')) return;
    var can = document.querySelector('link[rel="canonical"]'); if (!can) return;
    var name = (document.title || '').split('|')[0].split('—')[0].trim(); if (!name) return;
    v3Seo({ crumbs: [[name, can.href]] });
  });
})();
