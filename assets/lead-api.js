/* 공간가구연구소 V3 — 문의 저장
   저장하는 곳: 지금 사이트가 이미 쓰는 Supabase 프로젝트(개인 계정, jqwnyeyfeoimtddkiwfh). 키는 사이트에 이미 공개돼 있는 방문자용 키.

   ▣ 실제 저장 켜기/끄기
     기본은 "꺼짐"이다. 꺼져 있으면 아무것도 보내지 않고 접수된 것처럼만 보여준다(목업).
     시험할 때만 이 휴대폰/브라우저에서 localStorage.setItem('v3_live','1') 로 켠다. 끄려면 removeItem('v3_live').
     실제로 바꿀 때 아래 LIVE_DEFAULT 를 true 로 고친다.

   ▣ 저장 순서
     1) 사진: 줄여서(긴 변 1600px, JPEG) 비공개 저장소 lead-photos 에 올린다.
        그 저장소가 아직 없으면(SQL 실행 전) 사진은 올리지 않고 "카카오톡으로 보내 주세요"로 안내한다.
        — 지금의 공개 저장소(inquiry-photos)에는 올리지 않는다. 주소만 알면 누구나 볼 수 있기 때문.
     2) 문의: 새 표 leads 에 넣는다. 표가 아직 없으면 지금 쓰는 inquiries 표에 내용을 한 덩어리 글로 넣는다.
     3) 응답을 반드시 확인한다. 실패하면 실패라고 알려 준다(지금 사이트는 확인하지 않고 "접수됐다"고 보여줌).
     4) 저장에 성공하면 담당자에게 메일로 "새 문의가 왔다"고 알린다 (2026-12-07 덕영 결정: 알림톡이 될 때까지 메일로).
        지금 사이트가 쓰는 메일 서비스(Web3Forms)와 같은 공개 키를 쓴다. 받는 곳은 그 키에 묶인 덕영 메일.
        ★ 메일에는 성함 · 연락처 · 주소 · 남긴 글을 넣지 않는다. 종류와 접수 시각, 관리자 화면 주소만 보낸다.
          (고객 정보가 외국 메일 서비스와 메일함에 남지 않게. 자세한 내용은 로그인한 관리자 화면에서 본다.)
        메일이 실패해도 문의는 이미 저장된 것이므로 접수는 성공이다. 결과의 notified 가 false 가 된다. */
(function () {
  var SUPA = 'https://jqwnyeyfeoimtddkiwfh.supabase.co', KEY = 'sb_publishable_hBU978gbT5wBIBufPga8fw_BlsEYmFq';
  var LIVE_DEFAULT = true;
  function live() { try { return LIVE_DEFAULT || localStorage.getItem('v3_live') === '1'; } catch (e) { return LIVE_DEFAULT; } }
  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
  var MAIL = 'https://api.web3forms.com/submit', MAIL_KEY = 'b43a6499-345d-4c59-9c84-48b97d8c0018';
  var KIND = { quote: '견적 상담', interior: '종합 인테리어', edu: '교육 사전 신청', partner: '제휴 업체 신청' };

  /* 새 문의 알림 메일. 개인정보는 넣지 않는다. 6초 안에 답이 없으면 기다리지 않는다. */
  function notify(p, where) {
    var kind = KIND[p.kind] || '문의', d = new Date(), z = function (n) { return (n < 10 ? '0' : '') + n; };
    var when = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
    var body = {
      access_key: MAIL_KEY,
      subject: '[공간가구연구소] 새 문의 1건 · ' + kind,
      from_name: '공간가구연구소 홈페이지',
      '종류': kind + (p.work_type && p.work_type !== kind ? ' · ' + p.work_type : ''),
      '답 받을 방법': p.reply_by || '전화',
      '사진': (p.photos && p.photos.length) ? p.photos.length + '장' : '없음',
      '들어온 경로': (p.answers && p.answers._src && p.answers._src.ch) || '-',
      '접수': when,
      '확인하는 곳': new URL('문의관리.html', location.href).href + (where === 'inquiries' ? ' (옛 접수함에 저장됨)' : ''),
      '안내': '성함과 연락처는 메일에 넣지 않습니다. 관리자 화면에 로그인해서 확인해 주세요.'
    };
    var ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    return fetch(MAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); }).then(function (j) { return !!(j && j.success); })
      .catch(function () { return false; }).then(function (ok) { clearTimeout(timer); return ok; });
  }

  function shrink(file) {
    return new Promise(function (resolve) {
      if (!/^image\//.test(file.type)) { resolve(null); return; }
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var m = 1600, s = Math.min(1, m / Math.max(img.width, img.height));
        var c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { resolve(b); }, 'image/jpeg', 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(null); };
      img.src = url;
    });
  }
  function rid() { return (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); }

  /* 신호가 약해 답이 오지 않을 때 화면이 '올리는 중'에서 멈추지 않게, 정한 시간이 지나면 끊고 실패로 알린다 */
  function timed(ms) {
    if (!window.AbortController) return { signal: undefined, done: function () {} };
    var c = new AbortController(), id = setTimeout(function () { c.abort(); }, ms);
    return { signal: c.signal, done: function () { clearTimeout(id); } };
  }
  /* 연락처를 숫자만 남긴다. +82 10-… 처럼 나라 번호가 붙은 것도 받는다. 휴대폰 번호가 아니면 빈 글자 */
  window.v3Phone = function (s) {
    var d = String(s || '').replace(/[^0-9]/g, '');
    if (d.indexOf('82') === 0 && d.length >= 11) d = '0' + d.slice(2).replace(/^0/, '');
    return /^01[016789][0-9]{7,8}$/.test(d) ? d : '';
  };
  function upload(blob, folder, i) {
    var path = folder + '/' + i + '.jpg';
    var t = timed(45000);
    return fetch(SUPA + '/storage/v1/object/lead-photos/' + path, { method: 'POST', headers: Object.assign({ 'Content-Type': 'image/jpeg' }, H), body: blob, signal: t.signal })
      .then(function (r) { t.done(); return r.ok ? path : null; }).catch(function () { t.done(); return null; });
  }

  /* 지금 쓰는 inquiries 표에 맞게 한 덩어리 글로 묶기 */
  function packed(p) {
    var L = [];
    (p.rows || []).forEach(function (r) { L.push(r[0] + ': ' + r[1]); });
    L.push('동의: 수집 ' + (p.agree_collect ? 'O' : 'X') + (p.kind === 'interior' ? ' / 업체 전달 ' + (p.agree_share ? 'O' : 'X') : '') + ' / 안내 연락 ' + (p.agree_marketing ? 'O' : 'X'));
    if (p.answers && p.answers._src) L.push('들어온 경로: ' + p.answers._src.ch + ' (처음 본 화면 ' + p.answers._src.land + ')');
    if (p.photos && p.photos.length) L.push('사진: 비공개 저장소 lead-photos/' + p.photos[0].split('/')[0] + ' (' + p.photos.length + '장)');
    return L.join('\n');
  }

  function post(table, row) {
    var t = timed(20000);
    return fetch(SUPA + '/rest/v1/' + table, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, H), body: JSON.stringify(row), signal: t.signal })
      .then(function (r) {
        t.done();
        if (r.ok) return { ok: true, status: r.status };
        return r.json().then(function (j) { return { ok: false, status: r.status, code: (j && j.code) || '' }; }, function () { return { ok: false, status: r.status, code: '' }; });
      }, function () { t.done(); return { ok: false, status: 0 }; });
  }

  /* payload: {kind, work_type, name, phone, area, housing, when_wanted, budget, reply_by, memo, answers, picked,
               agree_collect, agree_share, agree_marketing, page, rows:[[이름, 값]…]}   files: File[]
     결과:   {ok, mock, where:'leads'|'inquiries'|null, photosSent, photosFailed, notified} */
  /* 자동 프로그램 거르기 (가벼운 1차 방어. 저장소를 직접 두드리는 공격은 못 막는다 → v3/sql/002_guard.sql, 2026-12-04 실행함)
     ① 사람 눈에 안 보이는 칸을 하나 둔다. 칸을 모두 채우는 프로그램은 이것도 채운다.
     ② 화면을 연 지 3초 안에 접수되면 사람이 아니다.
     걸리면 보내지 않고 접수된 것처럼만 보여 준다(다시 시도하지 않게). */
  var T0 = Date.now(), trap = document.createElement('input');
  trap.type = 'text'; trap.name = 'gg_check_x'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-9999px;top:auto;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none';
  (document.body || document.documentElement).appendChild(trap);
  function bot() { return !!trap.value || Date.now() - T0 < 3000; }

  var TRIES = {};
  window.v3SubmitLead = function (payload, files) {
    files = files || [];
    if (live() && bot()) return Promise.resolve({ ok: true, mock: true, blocked: true, where: null, photosSent: 0, photosFailed: 0 });
    if (!live()) {
      return new Promise(function (res) { setTimeout(function () { res({ ok: true, mock: true, where: null, photosSent: files.length, photosFailed: 0 }); }, 500); });
    }
    /* 저장은 됐는데 답만 끊긴 경우, '다시 접수하기'를 눌러도 같은 문의가 두 번 들어가지 않게 한다.
       같은 내용의 재시도는 같은 번호(id)·같은 사진 폴더를 다시 쓴다. 이미 들어가 있으면(409) 성공으로 본다. */
    var tkey = JSON.stringify([payload.kind, payload.name, payload.phone, payload.area, payload.memo, payload.answers, payload.picked, files.length]);
    var T = TRIES[tkey] || (TRIES[tkey] = { id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : '', folder: rid(), paths: {} });
    var folder = T.folder, p = Object.assign({}, payload);
    /* 어디서 들어왔는지 — 표를 고치지 않으려고 answers 안에 _src 로 넣는다 (밑줄로 시작하는 것은 고객의 답이 아님) */
    try { if (window.v3Src) p.answers = Object.assign({}, p.answers, { _src: window.v3Src() }); } catch (e) {}
    p.phone = window.v3Phone(p.phone) || String(p.phone || '').replace(/[^0-9]/g, '');
    return Promise.all(files.map(shrink)).then(function (blobs) {
      /* 지난 시도에서 이미 올라간 사진은 다시 올리지 않는다 */
      return Promise.all(blobs.map(function (b, i) {
        if (!b) return null;
        if (T.paths[i]) return T.paths[i];
        return upload(b, folder, i + 1).then(function (path) { if (path) T.paths[i] = path; return path; });
      }));
    }).then(function (paths) {
      var okp = paths.filter(Boolean);
      p.photos = okp;
      var row = {};
      if (T.id) row.id = T.id;
      ['kind','work_type','name','phone','area','housing','when_wanted','budget','reply_by','memo','answers','picked','photos','agree_collect','agree_share','agree_marketing','page'].forEach(function (k) { if (p[k] !== undefined && p[k] !== '') row[k] = p[k]; });
      return post('leads', row).then(function (r) {
        if (r.ok || (T.id && r.status === 409 && r.code === '23505')) return { ok: true, where: 'leads' };
        /* 새 표나 칸이 아직 없을 때만 지금 쓰는 표로 돌린다. 값이 규칙에 안 맞아 거절된 것(글자 수 등)은 돌리지 않고 실패로 알린다 */
        /* 도배 방지에 걸린 것(P0001)은 옛 표로 돌리지 않고 실패로 알린다 */
        if (r.code === 'P0001') return { ok: false, where: null, status: 429 };
        if (r.status === 404 || /^(PGRST204|PGRST205|42P01|42703)$/.test(r.code || '')) {
          return post('inquiries', { name: p.name, phone: p.phone, area: p.area || '', work_type: p.work_type || '', message: packed(p) })
            .then(function (r2) { return { ok: r2.ok, where: r2.ok ? 'inquiries' : null, status: r2.status }; });
        }
        return { ok: false, where: null, status: r.status };
      }).then(function (res) {
        if (res.ok && window.v3Track) window.v3Track('generate_lead', { lead_type: p.kind || 'quote', work_type: p.work_type || '', channel: (p.answers && p.answers._src && p.answers._src.ch) || '' });
        res.mock = false; res.photosSent = okp.length; res.photosFailed = files.length - okp.length; res.notified = false;
        if (!res.ok) return res;
        return notify(p, res.where).then(function (n) { res.notified = n; return res; });
      });
    }).catch(function () { return { ok: false, mock: false, where: null, photosSent: 0, photosFailed: files.length }; });
  };
  window.v3LeadLive = live;
})();
