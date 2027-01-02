// الرواتب (كشف الرواتب + لوحة الرواتب) + ملف الإكسل — ينزل بس لمن يفتحها المسموح إله (loadPayJs بالـindex.html).
// يعتمد على hr.js (window.HRX) وأدوات index.html. كل الحساب والصلاحيات بالسيرفر (payRow بالـworker).
(function () {
  'use strict';
  const H = window.HRX;
  const css = document.createElement('style');
  css.textContent = [
    '.py-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.py-bar .end{margin-inline-start:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.py-k .x-kpi{padding:13px 16px;gap:2px}',
    '.py-k .x-kpi .n{font-size:24px;white-space:nowrap}',
    '.py-k .x-kpi .n small{font-size:12.5px}',
    '.py-k .x-kpi .s{font-variant-numeric:tabular-nums;color:var(--muted)}',
    '.py-k.six{grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}',
    '.py-k.six .x-kpi .n{font-size:20px}',
    '.py-k .x-kpi.main{background:var(--pine);border-color:var(--pine)}',
    '.py-k .x-kpi.main .l,.py-k .x-kpi.main .s{color:var(--pine-muted)}',
    '.py-k .x-kpi.main .n{color:var(--pine-fg)}',
    '.py-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 20px}',
    '.py-tools .x-search{flex:1 1 200px}',
    '.py-tr{width:100%;display:grid;grid-template-columns:40px minmax(0,2.5fr) repeat(7,minmax(0,1fr));align-items:center;gap:10px;padding:11px 20px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right}',
    'button.py-tr{cursor:pointer}',
    'button.py-tr:hover,.py-tr[aria-expanded="true"]{background:var(--field-bg)}',
    '.py-tr[aria-expanded="true"]{border-bottom-color:transparent}',
    '.py-tr .x-av{width:40px;height:40px;font-size:16px}',
    '.py-tr.th{padding:9px 20px;font-size:12px;font-weight:700;color:var(--muted-2);border-bottom:1px solid var(--line-3)}',
    '.py-tr.sum{background:var(--field-bg);border-bottom:0}',
    '.py-stats{display:contents}',
    '.py-net{order:1}',
    '.py-pd{order:2}',
    '.py-c{display:flex;flex-direction:column;gap:1px;min-width:0}',
    '.py-c .l{display:none;font-size:11px;font-weight:700;color:var(--muted)}',
    '.py-c b{font-family:var(--font-heading);font-size:15.5px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--ink)}',
    '.py-c b.z{color:var(--muted-2);font-weight:700}',
    '.py-c b.good{color:var(--good-fg)}',
    '.py-c b.bad{color:var(--bad-fg)}',
    '.py-c b.big{font-size:17px}',
    '.py-c .x-small{font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.py-iss{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}',
    '.py-iss .x-pill{font-size:11px;padding:1px 8px}',
    '.py-det{padding:4px 20px 18px;border-bottom:1px solid var(--row-line);background:var(--field-bg);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:14px;align-items:start}',
    '.py-box{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:12px;min-width:0}',
    '.py-box .hd{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:800;font-size:14px}',
    '.py-box .hd .x-seg{margin-inline-start:auto}',
    '.py-box .hd .x-seg button{height:30px;padding:0 10px;font-size:12px}',
    '.py-f{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.py-f .full{grid-column:1/-1}',
    '.py-f .x-input{height:42px;background:#fff;font-weight:700;font-variant-numeric:tabular-nums}',
    '.py-f .x-input::placeholder{color:var(--muted-2);font-weight:600}',
    '.py-f .x-input.txt{font-weight:500}',
    '.py-sw{display:flex;align-items:center;justify-content:space-between;gap:10px;height:42px}',
    '.py-sw span{font-size:13px;font-weight:700;color:var(--ink-2)}',
    '.py-ln{display:flex;flex-direction:column}',
    '.py-l{display:grid;grid-template-columns:minmax(0,1fr) auto 104px;gap:10px;align-items:baseline;padding:7px 0;border-bottom:1px solid var(--row-line);font-size:13px}',
    '.py-l .x{font-size:12px;font-weight:600;color:var(--muted);font-variant-numeric:tabular-nums;direction:ltr}',
    '.py-l b{text-align:left;font-family:var(--font-heading);font-size:15px;font-weight:800;font-variant-numeric:tabular-nums;direction:ltr}',
    '.py-l b.bad{color:var(--bad-fg)}',
    '.py-l.t{border-bottom:0;padding-top:10px;font-weight:800;font-size:14px}',
    '.py-l.t b{font-size:20px}',
    '.py-att{display:flex;flex-wrap:wrap;gap:6px}',
    '.py-d{display:grid;grid-template-columns:78px 104px minmax(0,1fr) 32px;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--row-line)}',
    '.py-d:last-child{border-bottom:0}',
    '.py-d.off{opacity:.62}',
    '.py-d .am-d b{font-size:16px}',
    '.py-d .am-io{font-size:13.5px}',
    '.py-d .pl{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center}',
    '.py-d .icon-btn{width:32px;height:32px}',
    '.py-dc{display:inline-flex;border:1px solid var(--line-2);border-radius:999px;overflow:hidden;background:#fff}',
    '.py-dc button{height:28px;padding:0 11px;border:0;background:none;font:700 12px/1 var(--font-body);color:var(--ink-2);cursor:pointer;font-variant-numeric:tabular-nums}',
    '.py-dc button+button{border-inline-start:1px solid var(--line-2)}',
    '.py-dc button:hover{background:var(--soft-2)}',
    '.py-dc button.on.no{background:var(--bad-tint);color:var(--bad-fg)}',
    '.py-dc button.on.ok{background:var(--good-tint);color:var(--good-fg)}',
    '.py-dc button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}',
    '.py-pend{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:12px;background:var(--warn-tint);color:var(--warn-fg);font-size:13px;font-weight:700}',
    '.py-pend .py-dc{margin-inline-start:auto}',
    '.py-busy{opacity:.55;pointer-events:none}',
    '.py-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}',
    '.py-hb{display:flex;flex-direction:column;gap:9px}',
    '.py-hr{display:grid;grid-template-columns:minmax(0,132px) minmax(0,1fr) 80px;gap:10px;align-items:center;font-size:12.5px;border:0;background:none;padding:0;font-family:inherit;color:inherit;text-align:right;width:100%;cursor:pointer}',
    '.py-hr .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700}',
    '.py-hr .bar{height:14px;border-radius:4px;background:var(--soft-2);overflow:hidden;display:block}',
    '.py-hr .bar i{display:block;height:100%;border-radius:4px 0 0 4px;background:var(--pine-2);min-width:2px}',
    '.py-hr:hover .bar i{background:var(--accent)}',
    '.py-hr b{font-family:var(--font-heading);font-size:14px;font-weight:800;font-variant-numeric:tabular-nums}',
    '.py-dn{display:grid;grid-template-columns:200px minmax(0,1fr);gap:20px;align-items:center;flex:1}',
    '.py-dn svg{width:200px;height:200px;display:block}',
    '.py-dn svg path{cursor:default}',
    '.py-dn svg path:hover{opacity:.82}',
    '.py-lg{display:flex;flex-direction:column}',
    '.py-lg div{display:grid;grid-template-columns:10px minmax(0,1fr) auto 42px;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--row-line);font-size:12.5px;font-weight:700}',
    '.py-lg div:last-child{border-bottom:0}',
    '.py-lg i{width:10px;height:10px;border-radius:3px}',
    '.py-lg b{font-family:var(--font-heading);font-size:14px;font-weight:800;font-variant-numeric:tabular-nums}',
    '.py-lg span.p{color:var(--muted);text-align:left;font-variant-numeric:tabular-nums}',
    '.py-vb{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:10px;height:186px;border-bottom:1px solid var(--line-2)}',
    '.py-vb div{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;min-width:0}',
    '.py-vb i{width:100%;max-width:44px;border-radius:4px 4px 0 0;background:var(--pine-2);display:block}',
    '.py-vb div:hover i{background:var(--accent)}',
    '.py-vb b{font-family:var(--font-heading);font-size:15px;font-weight:800;font-variant-numeric:tabular-nums}',
    '.py-vx{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:10px;font-size:11.5px;font-weight:700;color:var(--muted);text-align:center}',
    '.py-sp{display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
    '.py-sp .x-select{width:260px;max-width:100%;margin-inline-start:auto}',
    '.py-sum{display:flex;flex-direction:column}',
    '.py-sum div{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--row-line);font-size:13.5px}',
    '.py-sum div:last-child{border-bottom:0}',
    '.py-sum b{font-variant-numeric:tabular-nums}',
    '.py-ac{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--row-line)}',
    '.py-ac:last-child{border-bottom:0}',
    '.py-ac b{flex:1;font-size:14px}',
    '@media (max-width:1180px){.py-k.six{grid-template-columns:repeat(3,minmax(0,1fr))}.py-det{grid-template-columns:1fr}}',
    '@media (max-width:760px){',
    '.py-k.six{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.py-k .x-kpi{padding:11px 12px;border-radius:14px}',
    '.py-k .x-kpi .n,.py-k.six .x-kpi .n{font-size:19px}',
    '.py-bar .end{margin:0;width:100%}',
    '.py-bar .end .x-btn{flex:1 1 auto}',
    '.py-tools{padding:12px 14px}',
    '.py-tools .x-chips{width:100%}',
    '.py-tr{grid-template-columns:36px minmax(0,1fr) auto;row-gap:8px;padding:11px 14px}',
    '.py-tr .x-av{width:36px;height:36px;font-size:15px}',
    '.py-tr .py-net{grid-column:3;grid-row:1;align-items:flex-end}',
    '.py-pd{order:0}',
    '.py-stats{order:2;display:grid;grid-column:1/-1;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}',
    '.py-c .l{display:block}',
    '.py-stats .py-c{background:var(--field-bg);border-radius:10px;padding:6px 8px}',
    'button.py-tr[aria-expanded="true"] .py-stats .py-c,.py-tr.sum .py-stats .py-c{background:#fff}',
    '.py-stats .py-c b{font-size:14px}',
    '.py-tr.sum{grid-template-columns:minmax(0,1fr) auto}',
    '.py-tr.sum>span:first-child{display:none}',
    '.py-tr.sum .py-net{grid-column:2}',
    '.py-det{padding:4px 14px 14px}',
    '.py-box{padding:12px}',
    '.py-l{grid-template-columns:minmax(0,1fr) auto 86px;gap:6px}',
    '.py-l .x{font-size:11px}',
    '.py-d{grid-template-columns:70px minmax(0,1fr) 32px}',
    '.py-d .pl{grid-column:1/-1;grid-row:2}',
    '.py-d .pl:empty{display:none}',
    '.py-dc button{height:34px;padding:0 13px}',
    '.py-g2{grid-template-columns:1fr;gap:12px}',
    '.py-dn{grid-template-columns:1fr;justify-items:center}',
    '.py-lg{width:100%}',
    '.py-hr{grid-template-columns:minmax(0,104px) minmax(0,1fr) 72px}',
    '.py-sp .x-select{width:100%}',
    '}'
  ].join('');
  document.head.appendChild(css);
  if (typeof IC !== 'undefined' && !IC.unlock) IC.unlock = '<rect x="5" y="11" width="14" height="9" rx="2.5" stroke-width="1.8"/><path d="M8 11V8a4 4 0 0 1 7.6-1.7" stroke-width="1.8" stroke-linecap="round"/>';

  // ═════════════ الحالة والبيانات ═════════════
  const py = { month: '', view: '', data: null, q: '', filter: 'all', open: '', draft: {}, days: {}, busy: '', pick: '', seq: 0 };
  const ERR = { locked: 'الشهر معتمد', no_salaries: 'ما أكو رواتب مدخلة', missing: 'البيانات ناقصة', unauthorized: 'ما عندك صلاحية' };
  const err = function (c) { return ERR[c] || H.errText(c); };
  const money = function (n) { n = Math.round(n || 0); return (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-US'); };
  const dec = function (m) { return String(Math.round((m || 0) / 6) / 10); };
  const ltr = function (t) { return '<bdi dir="ltr">' + t + '</bdi>'; };
  // [النبرة، النص] لكل خلل
  const ISS = {
    nobase: ['bad', 'بدون راتب'], never: ['bad', 'بدون أي بصمة'], gap: ['warn', 'غياب قبل أول بصمة'], single: ['warn', 'بصم آخر الدوام بس'], noout: ['warn', 'بدون انصراف'], noin: ['warn', 'بدون دخول'],
    late: ['warn', 'تأخير ينتظر'], longot: ['info', 'إضافي فوق 5 ساعات'], neg: ['bad', 'الصافي بالسالب'], over: ['bad', 'المدفوع أكثر من الصافي']
  };
  const issTxt = function (x) { return (ISS[x.k] || ['', x.k])[1] + (x.n && x.k !== 'never' ? ' · ' + x.n : ''); };
  function api(q) { return H.hrGet(q); }
  function counted() { return py.data.rows.filter(function (r) { return r.base || r.tracked; }); }
  function paid() { return py.data.rows.filter(function (r) { return r.base; }); }
  function sum(rows, f) { return rows.reduce(function (s, r) { return s + (typeof f === 'function' ? f(r) : r[f] || 0); }, 0); }
  const ded = function (r) { return r.penalty + r.lateDed + r.earlyDed; };
  const add = function (r) { return r.bonus + r.extra; };
  const otMin = function (r) { return r.ot ? r.ot1 + r.ot2 : 0; };
  const otTot = function (r) { return r.ot ? r.ot1 * 2 + r.ot2 : 0; }; // «إجمالي العمل الإضافي» بملف الشركة
  const rest = function (r) { return Math.max(0, r.net - r.paid); };
  function cur() { return getTodayDateStr().slice(0, 7); }

  function open(view, title) {
    const saved = pageRestore('m');
    py.view = view;
    if (saved) py.month = saved;
    if (!py.month) py.month = cur();
    py.open = ''; py.draft = {}; py.days = {};
    setPage(title, '', '');
    document.getElementById('adminContent').innerHTML = '<div class="py-bar"><div id="pyNav"></div><span id="pySt"></span><div class="end" id="pyEnd"></div></div><div id="pyBody"></div>';
    load();
  }
  window.buildPaySheet = function () { open('sheet', 'كشف الرواتب'); };
  window.buildPayDash = function () { open('dash', 'لوحة الرواتب'); };
  window.pyShift = function (d) { py.month = H.shiftMonth(py.month, d); py.open = ''; py.draft = {}; py.days = {}; load(); };
  function load() {
    const m = py.month, s = ++py.seq;
    pageMemo({ m: m });
    document.getElementById('pyNav').innerHTML = H.monthNav('pyLabel', m, 'pyShift');
    if (py.data && py.data.month === m) render(); else {
      py.data = null;
      document.getElementById('pySt').innerHTML = ''; document.getElementById('pyEnd').innerHTML = '';
      document.getElementById('pyBody').innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    }
    const bad = function (t) {
      if (s !== py.seq || !document.getElementById('pyBody')) return;
      document.getElementById('pyBody').innerHTML = '<div class="x-alert bad">' + esc(t) + ' <button type="button" class="x-link" onclick="pyReload()">إعادة المحاولة</button></div>';
    };
    api('payMonth&month=' + m).then(function (d) {
      if (s !== py.seq || !document.getElementById('pyBody')) return;
      if (d.result !== 'success') { py.data = null; bad(err(d.error)); return; }
      py.data = d; py.month = d.month; render();
    }).catch(function () { if (!py.data) bad('تعذّر الاتصال بالخادم'); });
  }
  window.pyReload = load;
  function render() {
    const d = py.data, lock = d.run.locked, can = d.edit;
    document.getElementById('pySt').innerHTML = lock ? '<span class="x-pill good lg">' + ic('lock', 13) + 'معتمد' + (d.run.by ? ' · ' + esc(d.run.by) : '') + '</span>'
      : '<span class="x-pill neutral lg">' + (d.month === cur() ? 'لغاية ' + esc(arDate(d.today, false)) : 'مسودة') + '</span>';
    document.getElementById('pyEnd').innerHTML =
      (d.admin ? '<button type="button" class="x-btn ghost sm" onclick="pyAccess()">' + ic('people', 16) + 'الصلاحيات</button>' : '') +
      '<button type="button" class="x-btn ghost sm" id="pyXl" onclick="pyExport()">' + ic('download', 16) + 'Excel</button>' +
      (can && !lock ? '<button type="button" class="x-btn sm" onclick="pyAskLock()"' + (paid().length ? '' : ' disabled') + '>' + ic('lock', 16) + 'اعتماد الشهر</button>' : '') +
      (d.admin && lock ? '<button type="button" class="x-btn ghost sm" onclick="pyAskOpen()">' + ic('unlock', 16) + 'فتح الشهر</button>' : '');
    if (py.view === 'dash') renderDash(); else renderSheet();
  }
  const kpi = function (l, n, s, tone) { return '<div class="x-kpi' + (tone ? ' ' + tone : '') + '"><span class="l">' + l + '</span><span class="n">' + n + '</span>' + (s ? '<span class="s">' + s + '</span>' : '') + '</div>'; };

  // ═════════════ كشف الرواتب ═════════════
  function renderSheet() {
    document.getElementById('pyBody').innerHTML = '<div class="x-grid x-g4 py-k" id="pyK"></div>' +
      '<section class="x-card flush" style="margin-top:16px" aria-labelledby="pyT"><div class="x-card-head"><h2 id="pyT">الموظفين</h2><span class="meta" id="pyMeta"></span></div>' +
      '<div class="py-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="pyQ" class="x-input sm" placeholder="بحث بالاسم" aria-label="بحث بالاسم"></div><div class="x-chips" id="pyF"></div></div>' +
      '<div class="py-tr th desk-only"><span></span><span>الموظف</span><span>الراتب</span><span>الأيام</span><span>الإضافي</span><span>الإضافات</span><span>الخصم</span><span>الصافي</span><span>المدفوع</span></div>' +
      '<div id="pyL"></div></section>';
    const q = document.getElementById('pyQ');
    q.value = py.q;
    q.oninput = function () { py.q = q.value.trim(); list(); };
    list();
  }
  const FILTERS = [['all', 'الكل', function (r) { return r.base || r.tracked; }], ['rev', 'يحتاج مراجعة', function (r) { return r.issues.length > 0 && (r.base || r.tracked); }], ['nob', 'بدون راتب', function (r) { return !r.base; }], ['due', 'غير مدفوع', function (r) { return r.base && rest(r) > 0; }]];
  window.pyFilter = function (f) { py.filter = f; py.open = ''; list(); };
  function list() {
    const all = py.data.rows, p = paid(), net = sum(p, 'net'), pd = sum(p, 'paid'), rev = all.filter(FILTERS[1][2]).length;
    document.getElementById('pyK').innerHTML = kpi('صافي الرواتب', money(net), p.length + ' موظف', 'main') + kpi('الإضافي', money(sum(p, 'otPay')), H.fmtMin(sum(p, otMin))) +
      kpi('الباقي', money(sum(p, rest)), 'المدفوع ' + money(pd)) + kpi('يحتاج مراجعة', rev, 'موظف', rev ? 'warn' : 'good');
    document.getElementById('pyF').innerHTML = FILTERS.map(function (f) {
      const on = py.filter === f[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="pyFilter(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + all.filter(f[2]).length + '</span></button>';
    }).join('');
    const f = FILTERS.filter(function (x) { return x[0] === py.filter; })[0][2];
    const rows = all.filter(function (r) { return f(r) && (!py.q || r.name.indexOf(py.q) !== -1 || r.title.indexOf(py.q) !== -1); });
    document.getElementById('pyMeta').textContent = rows.length + ' موظف';
    document.getElementById('pyL').innerHTML = rows.length ? rows.map(row).join('') + total(rows) : '<div class="x-empty plain">ما أكو موظفين</div>';
    bindDraft();
  }
  const cell = function (l, v, tone, sub, extra) { return '<span class="py-c' + (extra || '') + '"><span class="l">' + l + '</span><b class="' + (tone || '') + '">' + v + '</b>' + (sub ? '<span class="x-small">' + sub + '</span>' : '') + '</span>'; };
  function row(r) {
    const op = py.open === r.u, ot = r.ot1 + r.ot2;
    const sub = [r.title || r.role, r.dept].filter(Boolean).join(' · ');
    return '<button type="button" class="py-tr" aria-expanded="' + op + '" data-u="' + esc(r.u) + '" onclick="pyToggle(this.getAttribute(\'data-u\'))">' + H.avHtml(r.name, r.photo) +
      '<span class="ab-who"><b>' + esc(r.name) + '</b><span class="x-small">' + esc(sub) + '</span>' + (r.issues.length ? '<span class="py-iss">' + r.issues.map(function (x) { return '<span class="x-pill ' + (ISS[x.k] || [''])[0] + '">' + esc(issTxt(x)) + '</span>'; }).join('') + '</span>' : '') + '</span>' +
      '<span class="py-stats">' + cell('الراتب', r.base ? money(r.base) : '—', r.base ? '' : 'z') +
      cell('الأيام', r.days, '', r.set ? 'معدّل' : r.w.absent ? 'غياب ' + r.w.absent : !r.tracked ? 'بدون بصمة' : '') +
      cell('الإضافي', r.otPay ? money(r.otPay) : '0', r.otPay ? 'good' : 'z', ot ? H.fmtMin(ot) : '') +
      cell('الإضافات', add(r) ? money(add(r)) : '0', add(r) ? 'good' : 'z') + cell('الخصم', ded(r) ? money(ded(r)) : '0', ded(r) ? 'bad' : 'z') +
      cell('المدفوع', r.paid ? money(r.paid) : '0', r.paid ? '' : 'z', r.base && r.paid && rest(r) ? 'باقي ' + money(rest(r)) : '', ' py-pd') + '</span>' + cell('الصافي', r.base ? money(r.net) : '—', r.base ? 'big' : 'z', '', ' py-net') + '</button>' + (op ? '<div class="py-det" id="pyDet">' + detail(r) + '</div>' : '');
  }
  function total(rows) {
    const p = rows.filter(function (r) { return r.base; });
    if (p.length < 2) return '';
    return '<div class="py-tr sum"><span></span><span class="ab-who"><b>المجموع</b></span><span class="py-stats">' + cell('الراتب', money(sum(p, 'base'))) + cell('الأيام', sum(p, 'days')) + cell('الإضافي', money(sum(p, 'otPay'))) +
      cell('الإضافات', money(sum(p, add))) + cell('الخصم', money(sum(p, ded))) + cell('المدفوع', money(sum(p, 'paid')), '', '', ' py-pd') + '</span>' + cell('الصافي', money(sum(p, 'net')), 'big', '', ' py-net') + '</div>';
  }
  window.pyToggle = function (u) { py.open = py.open === u ? '' : u; py.draft = {}; list(); };
  const find = function (u) { return py.data.rows.filter(function (r) { return r.u === u; })[0]; };

  // ── تفاصيل الموظف: كشف الحساب + الأيام
  const FIELDS = [['base', 'الراتب المقطوع'], ['bonus', 'المكافآت'], ['extra', 'إضافة الإدارة'], ['penalty', 'العقوبات'], ['paid', 'المدفوع']];
  function detail(r) {
    const d = py.data, lock = d.run.locked, can = d.edit, dr = py.draft;
    const inp = function (k, l, off) {
      const v = dr[k] !== undefined ? dr[k] : r[k] ? money(r[k]) : '';
      return '<div class="x-field"><label for="pf_' + k + '">' + l + '</label><input type="text" inputmode="numeric" id="pf_' + k + '" data-k="' + k + '" class="x-input" autocomplete="off" placeholder="0" value="' + esc(v) + '"' + (off ? ' disabled' : '') + '></div>';
    };
    const ln = function (l, x, v, tone) { return '<div class="py-l"><span>' + l + '</span><span class="x">' + (x || '') + '</span><b class="' + (tone || '') + '">' + v + '</b></div>'; };
    const h1 = Math.round(r.ot1 / 60 * 2 * r.hourly), rate = money(r.hourly);
    let calc = ln('الراتب حسب الأيام', r.days + ' × ' + money(r.daily), money(r.basePay));
    if (r.ot) {
      if (r.ot1) calc += ln('الإضافي · أول ساعة باليوم', dec(r.ot1) + ' × 2 × ' + rate, money(h1));
      if (r.ot2) calc += ln('الإضافي · باقي الساعات', dec(r.ot2) + ' × ' + rate, money(r.otPay - h1));
    }
    [['bonus', 'المكافآت'], ['extra', 'إضافة الإدارة']].forEach(function (x) { if (r[x[0]]) calc += ln(x[1], '', money(r[x[0]])); });
    if (r.penalty) calc += ln('العقوبات', '', money(-r.penalty), 'bad');
    if (r.lateDed) calc += ln('خصم التأخير', '', money(-r.lateDed), 'bad');
    if (r.earlyDed) calc += ln('خصم الانصراف المبكر', '', money(-r.earlyDed), 'bad');
    calc += '<div class="py-l t"><span>الصافي</span><span class="x"></span><b' + (r.net < 0 ? ' class="bad"' : '') + '>' + money(r.net) + '</b></div>';
    if (r.paid) calc += ln('الباقي', '', money(r.net - r.paid));
    const ot = dr.ot !== undefined ? dr.ot === '1' : r.ot;
    const form = can ? '<div class="py-f">' + inp('base', 'الراتب المقطوع', lock) +
      '<div class="x-field"><label for="pf_days">أيام الحضور</label><input type="text" inputmode="decimal" id="pf_days" data-k="days" class="x-input" autocomplete="off" placeholder="' + r.auto + '" value="' + esc(dr.days !== undefined ? dr.days : r.set ? r.days : '') + '"' + (lock ? ' disabled' : '') + '></div>' +
      inp('bonus', 'المكافآت', lock) + inp('extra', 'إضافة الإدارة', lock) + inp('penalty', 'العقوبات', lock) + inp('paid', 'المدفوع') +
      '<div class="x-field full"><label for="pf_note">ملاحظات</label><input type="text" id="pf_note" data-k="note" class="x-input txt" maxlength="300" autocomplete="off" value="' + esc(dr.note !== undefined ? dr.note : r.note) + '"></div>' +
      '<div class="py-sw full"><span id="pf_otL">يستحق الإضافي</span><button type="button" class="x-switch pine" role="switch" id="pf_ot" aria-labelledby="pf_otL" aria-checked="' + ot + '"' + (lock ? ' disabled' : '') + ' onclick="pyOt(this)"></button></div>' +
      '<button type="button" class="x-btn full" id="pySave" onclick="pySave()">حفظ</button></div>' : (r.note ? '<div class="x-small">' + esc(r.note) + '</div>' : '');
    return '<div class="py-box"><div class="hd">كشف الحساب</div><div class="py-ln">' + calc + '</div>' + form + '</div>' + dayBox(r, can && !lock);
  }
  function bindDraft() {
    const det = document.getElementById('pyDet');
    if (!det) return;
    Array.prototype.forEach.call(det.querySelectorAll('input[data-k]'), function (i) {
      const k = i.getAttribute('data-k');
      i.addEventListener('input', function () {
        if (k !== 'note' && k !== 'days') {
          const raw = i.value.replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 0x660; }).replace(/[^\d]/g, '').slice(0, 10);
          i.value = raw ? Number(raw).toLocaleString('en-US') : '';
        }
        py.draft[k] = i.value;
      });
      i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); window.pySave(); } });
    });
  }
  window.pyOt = function (b) { const on = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(on)); py.draft.ot = on ? '1' : '0'; };
  function replace(r) {
    if (!r) return;
    const i = py.data.rows.findIndex(function (x) { return x.u === r.u; });
    if (i < 0) return;
    if (!r.photo) r.photo = py.data.rows[i].photo;
    py.data.rows[i] = r;
  }
  window.pySave = function () {
    const u = py.open, dr = py.draft, r = find(u);
    if (!u || py.busy) return;
    const body = { action: 'paySave', month: py.month, target: u };
    let n = 0;
    Object.keys(dr).forEach(function (k) {
      const old = k === 'note' ? r.note : k === 'ot' ? (r.ot ? '1' : '0') : k === 'days' ? (r.set ? String(r.days) : '') : r[k] ? money(r[k]) : '';
      if (dr[k].trim() !== old) { body[k] = dr[k].trim(); n++; }
    });
    if (!n) { showToast('ما أكو تغيير', 'info'); return; }
    const b = document.getElementById('pySave');
    py.busy = u; b.disabled = true; b.innerHTML = '<span class="x-spinner"></span>';
    attPost(body).then(function (d) {
      py.busy = '';
      if (d.result !== 'success') throw new Error(err(d.error));
      replace(d.row); py.draft = {}; list(); showToast('انحفظ', 'success');
    }).catch(function (e) { py.busy = ''; b.disabled = false; b.textContent = 'حفظ'; showToast(e.message && e.message !== 'Failed to fetch' ? e.message : 'تعذّر الحفظ', 'error'); });
  };

  // ── الأيام
  const isNote = function (d) { return !!(d.l || d.e || d.x || d.s === 'absent' || (d.i && !d.o) || (d.o && !d.i) || d.ot); };
  function dayBox(r, can) {
    const w = r.w, chip = function (t, tone) { return '<span class="x-pill ' + (tone || '') + '">' + t + '</span>'; };
    if (!r.tracked) return '<div class="py-box"><div class="hd">الدوام</div><div class="x-small">غير مشمول بالبصمة</div></div>';
    const notes = r.list.filter(isNote), mode = py.days[r.u] || (notes.length ? 'n' : 'a');
    const pend = r.list.filter(function (d) { return d.l && d.dl === undefined; });
    const days = (mode === 'n' ? notes : r.list).slice().reverse();
    return '<div class="py-box"><div class="hd">الدوام' + (r.start ? ' <span class="x-small">' + ltr(esc(r.start + ' – ' + r.end)) + '</span>' : '') + '<div class="x-seg" role="tablist" aria-label="الأيام">' +
      [['n', 'ملاحظات ' + notes.length], ['a', 'كل الأيام ' + r.list.length]].map(function (x) { return '<button type="button" role="tab" aria-selected="' + (mode === x[0]) + '" onclick="pyDays(\'' + x[0] + '\')">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="py-att">' + chip('حضور ' + w.present + ' / ' + w.workDays) + (w.absent ? chip('غياب ' + w.absent, 'bad') : '') + (w.leave ? chip('إجازة ' + w.leave, 'info') : '') + (w.unpaid ? chip('بدون راتب ' + w.unpaid, 'bad') : '') +
      (w.offWork ? chip('دوام بالعطلة ' + w.offWork, 'pine') : '') + (r.lateMin ? chip('تأخير ' + H.fmtMin(r.lateMin), 'warn') : '') + (r.ot1 ? chip('إضافي ' + H.fmtMin(r.ot1 + r.ot2), 'good') : '') + (w.workMin ? chip('عمل ' + H.fmtMin(w.workMin)) : '') + '</div>' +
      (can && pend.length > 1 ? '<div class="py-pend"><span>' + pend.length + ' أيام تأخير · ' + H.fmtMin(r.latePendMin) + ' · ' + money(r.latePendMin * r.hourly / 60) + '</span><span class="py-dc"><button type="button" onclick="pyDecAll(1)">خصم الكل</button><button type="button" onclick="pyDecAll(0)">سماح للكل</button></span></div>' : '') +
      '<div>' + (days.length ? days.map(function (d) { return dayRow(r, d, can); }).join('') : '<div class="x-empty plain">ما أكو ملاحظات</div>') + '</div></div>';
  }
  window.pyDays = function (m) { py.days[py.open] = m; list(); };
  function dayRow(r, d, can) {
    const dt = dateFromYmd(d.d), t = function (v) { return v ? ltr(esc(v)) : '<span class="none">—</span>'; }, p = [];
    const val = function (m) { return money(m * r.hourly / 60); };
    const btn = function (kind, v, on, l, cls) { return '<button type="button" class="' + cls + (on ? ' on' : '') + '" aria-pressed="' + !!on + '" onclick="pyDec(\'' + kind + '\',\'' + d.d + '\',\'' + (on ? '' : v) + '\')">' + l + '</button>'; };
    if (d.x) p.push('<span class="x-pill warn">بصم آخر الدوام بس</span>');
    else if (d.d < py.data.today && d.i && !d.o) p.push('<span class="x-pill warn">بدون انصراف</span>');
    if (d.o && !d.i) p.push('<span class="x-pill warn">بدون دخول</span>');
    if (d.s === 'absent') p.push('<span class="x-pill bad">غائب</span>');
    else if (d.s === 'leave') p.push('<span class="x-pill info">' + esc(d.lt || 'إجازة') + '</span>');
    else if (['off', 'holiday', 'before', 'after', 'pending', 'offwork'].indexOf(d.s) !== -1) { const s = H.DAY_ST[d.s]; p.push('<span class="x-pill ' + s[0] + '">' + esc(d.s === 'holiday' ? d.h || s[1] : s[1]) + '</span>'); }
    if (d.lm) p.push('<span class="x-pill info">' + esc(d.lt || 'إجازة') + ' ' + H.fmtMin(d.lm) + '</span>');
    if (d.ot) p.push('<span class="x-pill good">إضافي ' + H.fmtMin(d.ot) + '</span>');
    if (d.l) {
      p.push('<span class="x-pill warn">متأخر ' + H.fmtMin(d.l) + '</span>');
      if (can) p.push('<span class="py-dc">' + btn('late', '1', d.dl === 1, 'خصم' + (r.base ? ' ' + val(d.l) : ''), 'no') + btn('late', '0', d.dl === 0, 'سماح', 'ok') + '</span>');
      else if (d.dl !== undefined) p.push('<span class="x-pill ' + (d.dl ? 'bad">خصم ' + val(d.l) : 'good">سماح') + '</span>');
    }
    if (d.e) {
      p.push('<span class="x-pill warn">انصراف مبكر ' + H.fmtMin(d.e) + '</span>');
      if (can) p.push('<span class="py-dc">' + btn('early', '1', d.de === 1, 'خصم' + (r.base ? ' ' + val(d.e) : ''), 'no') + '</span>');
      else if (d.de) p.push('<span class="x-pill bad">خصم ' + val(d.e) + '</span>');
    }
    if (d.m) p.push('<span class="x-pill neutral">يدوي</span>');
    const ed = can && findNavItem('p-attBoard') && ['before', 'after', 'pending'].indexOf(d.s) === -1;
    return '<div class="py-d' + (d.s === 'off' || d.s === 'holiday' ? ' off' : '') + '"><span class="am-d"><b>' + dt.getDate() + '</b><span>' + AR_DAYS[dt.getDay()] + '</span></span>' +
      '<span class="am-io">' + (d.i || d.o ? t(d.i) + '<span class="sep">←</span>' + t(d.o) : '') + '</span><span class="pl">' + p.join('') + '</span>' +
      (ed ? '<button type="button" class="icon-btn" aria-label="تعديل بصمة ' + esc(arDate(d.d)) + '" data-u="' + esc(r.u) + '" data-d="' + d.d + '" onclick="apOpen(this)">' + ic('pen', 15) + '</button>' : '<span></span>') + '</div>';
  }
  function decide(kind, dates, v) {
    const u = py.open, box = document.getElementById('pyDet');
    if (!u || py.busy || !dates.length) return;
    py.busy = u; if (box) box.classList.add('py-busy');
    attPost({ action: 'payDecide', month: py.month, target: u, kind: kind, dates: JSON.stringify(dates), v: v }).then(function (d) {
      py.busy = '';
      if (d.result !== 'success') throw new Error(err(d.error));
      replace(d.row); list();
    }).catch(function (e) { py.busy = ''; if (box) box.classList.remove('py-busy'); showToast(e.message && e.message !== 'Failed to fetch' ? e.message : 'تعذّر الحفظ', 'error'); });
  }
  window.pyDec = function (kind, d, v) { decide(kind, [d], v); };
  window.pyDecAll = function (v) { decide('late', find(py.open).list.filter(function (d) { return d.l && d.dl === undefined; }).map(function (d) { return d.d; }), String(v)); };

  // ═════════════ لوحة الرواتب ═════════════
  const COL = ['#2F5D46', '#D98032', '#3B6FD1', '#9B4F96'];
  const BR = [['حتى 450 ألف', 1, 450000], ['451 – 600', 450001, 600000], ['601 – 900', 600001, 900000], ['901 – 1,200', 900001, 1200000], ['أكثر', 1200001, 1e12]];
  const TIERS = [['30 يوم', 30, 31], ['25 – 29', 25, 30], ['20 – 24', 20, 25], ['أقل من 20', -1, 20]];
  function renderDash() {
    const p = paid(), n = p.length, net = sum(p, 'net');
    if (!n) { document.getElementById('pyBody').innerHTML = '<div class="x-empty">ما أكو رواتب مدخلة <button type="button" class="x-btn sm" onclick="navTo(\'p-pay\')">كشف الرواتب</button></div>'; return; }
    const parts = [['الراتب حسب الأيام', sum(p, 'basePay')], ['الإضافي', sum(p, 'otPay')], ['المكافآت', sum(p, 'bonus')], ['إضافة الإدارة', sum(p, 'extra')]], dd = sum(p, ded);
    const top = p.slice().sort(function (a, b) { return b.net - a.net; }).slice(0, 10), mx = Math.max(1, top[0].net);
    const bars = function (x) {
      const m = Math.max.apply(null, x.map(function (b) { return b[1]; }).concat(1));
      return '<div class="py-vb">' + x.map(function (b) { return '<div title="' + esc(b[0]) + ': ' + b[1] + ' موظف"><b>' + b[1] + '</b><i style="height:' + Math.round(b[1] / m * 140) + 'px"></i></div>'; }).join('') + '</div><div class="py-vx">' + x.map(function (b) { return '<span>' + b[0] + '</span>'; }).join('') + '</div>';
    };
    const card = function (t, h, meta) { return '<section class="x-card"><div class="x-card-head"><h2>' + t + '</h2>' + (meta ? '<span class="meta">' + meta + '</span>' : '') + '</div>' + h + '</section>'; };
    if (!p.some(function (r) { return r.u === py.pick; })) py.pick = p[0].u;
    document.getElementById('pyBody').innerHTML = '<div class="x-grid py-k six">' +
      kpi('صافي الرواتب', money(net), 'دينار', 'main') + kpi('الرواتب المقطوعة', money(sum(p, 'base'))) + kpi('مبلغ الإضافي', money(sum(p, 'otPay'))) + kpi('إجمالي العمل الإضافي', dec(sum(p, otTot)) + '<small> ساعة</small>') + kpi('المدفوع', money(sum(p, 'paid'))) + kpi('الباقي', money(sum(p, rest))) +
      kpi('الموظفين', n) + kpi('متوسط الصافي', money(net / n)) + kpi('متوسط الحضور', Math.round(sum(p, 'days') / n * 10) / 10 + '<small> / 30</small>') + kpi('المكافآت', money(sum(p, 'bonus'))) + kpi('إضافة الإدارة', money(sum(p, 'extra'))) + kpi('العقوبات والخصم', money(dd)) + '</div>' +
      '<div class="py-g2" style="margin-top:16px">' +
      card('أعلى 10 رواتب', '<div class="py-hb">' + top.map(function (r) { return '<button type="button" class="py-hr" title="' + esc(r.name) + '" data-u="' + esc(r.u) + '" onclick="pyPick(this.getAttribute(\'data-u\'),1)"><span class="nm">' + esc(r.name) + '</span><span class="bar"><i style="width:' + Math.max(0, Math.round(r.net / mx * 100)) + '%"></i></span><b>' + money(r.net) + '</b></button>'; }).join('') + '</div>', 'الصافي') +
      card('تكوين الرواتب', donut(parts, dd)) +
      card('الموظفين حسب الراتب', bars(BR.map(function (b) { return [b[0], p.filter(function (r) { return r.base >= b[1] && r.base <= b[2]; }).length]; })), 'ألف دينار') +
      card('الموظفين حسب أيام الحضور', bars(TIERS.map(function (b) { return [b[0], p.filter(function (r) { return r.days >= b[1] && r.days < b[2]; }).length]; }))) + '</div>' +
      '<section class="x-card" style="margin-top:16px" id="pySpot"></section>';
    spot();
  }
  function donut(parts, dd) {
    const tot = Math.max(1, parts.reduce(function (s, x) { return s + x[1]; }, 0)), R = 80, r = 52, C = 84;
    let a = -Math.PI / 2, svg = '';
    parts.forEach(function (x, i) {
      if (x[1] <= 0) return;
      const f = Math.min(0.9999, x[1] / tot), b = a + f * Math.PI * 2, big = f > 0.5 ? 1 : 0;
      const pt = function (rad, ang) { return (C + rad * Math.cos(ang)).toFixed(2) + ' ' + (C + rad * Math.sin(ang)).toFixed(2); };
      svg += '<path fill="' + COL[i] + '" stroke="#fff" stroke-width="2" d="M' + pt(R, a) + ' A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + pt(R, b) + ' L' + pt(r, b) + ' A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + pt(r, a) + ' Z"><title>' + x[0] + ': ' + money(x[1]) + '</title></path>';
      a = b;
    });
    const pc = function (v) { const q = v / tot * 100; return q > 0 && q < 1 ? '<1%' : Math.round(q) + '%'; };
    return '<div class="py-dn"><svg viewBox="0 0 168 168" role="img" aria-label="تكوين الرواتب">' + svg + '</svg><div class="py-lg">' +
      parts.map(function (x, i) { return '<div><i style="background:' + COL[i] + '"></i><span>' + x[0] + '</span><b>' + money(x[1]) + '</b><span class="p">' + ltr(pc(x[1])) + '</span></div>'; }).join('') +
      '<div><i style="background:var(--bad)"></i><span>العقوبات والخصم</span><b>' + ltr(money(-dd)) + '</b><span class="p"></span></div></div></div>';
  }
  window.pyPick = function (u, go) { py.pick = u; spot(); if (go) document.getElementById('pySpot').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
  function spot() {
    const p = paid(), r = find(py.pick);
    document.getElementById('pySpot').innerHTML = '<div class="py-sp">' + H.avHtml(r.name, r.photo) + '<span class="ab-who"><b>' + esc(r.name) + '</b><span class="x-small">' + esc([r.title || r.role, r.dept].filter(Boolean).join(' · ')) + '</span></span>' +
      '<select class="x-select sm" aria-label="الموظف" onchange="pyPick(this.value)">' + p.map(function (x) { return '<option value="' + esc(x.u) + '"' + (x.u === r.u ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="x-grid py-k six">' + kpi('الراتب المقطوع', money(r.base)) + kpi('أيام الحضور', r.days + '<small> / 30</small>') + kpi('إجمالي العمل الإضافي', dec(otTot(r)) + '<small> ساعة</small>') + kpi('مبلغ الإضافي', money(r.otPay)) + kpi('العقوبات والخصم', money(ded(r))) + kpi('الصافي', money(r.net), '', 'main') + '</div>';
  }

  // ═════════════ نوافذ: الاعتماد، الفتح، الصلاحيات ═════════════
  function modal(html) {
    close();
    const b = document.createElement('div');
    b.className = 'x-modal-back'; b.id = 'pyModal';
    b.innerHTML = '<div class="x-modal" role="dialog" aria-modal="true" aria-labelledby="pyMT">' + html + '</div>';
    b.addEventListener('click', function (e) { if (e.target === b && !py.busy) close(); });
    document.body.appendChild(b);
    const f = b.querySelector('button'); if (f) f.focus();
  }
  function close() { const m = document.getElementById('pyModal'); if (m) m.remove(); }
  window.pyClose = function () { if (!py.busy) close(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !py.busy) close(); });
  window.pyAskLock = function () {
    const p = paid(), by = {}, nob = counted().length - p.length;
    p.forEach(function (r) { r.issues.forEach(function (x) { by[x.k] = (by[x.k] || 0) + 1; }); });
    const l = function (a, b) { return '<div><span>' + a + '</span><b>' + b + '</b></div>'; };
    modal('<h2 class="x-h2" id="pyMT">اعتماد رواتب ' + esc(H.monthLabel(py.month)) + '</h2><div class="py-sum">' + l('الموظفين', p.length) + l('صافي الرواتب', money(sum(p, 'net'))) + (nob ? l('بدون راتب', nob) : '') +
      Object.keys(by).map(function (k) { return l('<span class="x-pill ' + ISS[k][0] + '">' + ISS[k][1] + '</span>', by[k] + ' موظف'); }).join('') + '</div>' +
      (py.month === cur() && py.data.today.slice(8) * 1 < py.data.days ? '<div class="x-alert warn">الشهر ما خلص · الرواتب محسوبة لغاية ' + esc(arDate(py.data.today, false)) + '</div>' : '') +
      '<div style="display:flex;gap:8px"><button type="button" class="x-btn" style="flex:1" id="pyGo" onclick="pyLock(\'approve\')">اعتماد</button><button type="button" class="x-btn ghost" onclick="pyClose()">رجوع</button></div>');
  };
  window.pyAskOpen = function () {
    modal('<h2 class="x-h2" id="pyMT">فتح رواتب ' + esc(H.monthLabel(py.month)) + '</h2><div style="display:flex;gap:8px"><button type="button" class="x-btn" style="flex:1" id="pyGo" onclick="pyLock(\'open\')">فتح الشهر</button><button type="button" class="x-btn ghost" onclick="pyClose()">رجوع</button></div>');
  };
  window.pyLock = function (op) {
    const b = document.getElementById('pyGo');
    if (py.busy) return;
    py.busy = 'lock'; b.disabled = true; b.innerHTML = '<span class="x-spinner"></span>';
    attPost({ action: 'payLock', month: py.month, op: op }).then(function (d) {
      py.busy = '';
      if (d.result !== 'success') throw new Error(err(d.error));
      close(); py.data = null; py.open = ''; showToast(op === 'open' ? 'انفتح الشهر' : 'انعتمد الشهر', 'success'); load();
    }).catch(function (e) { py.busy = ''; b.disabled = false; b.textContent = op === 'open' ? 'فتح الشهر' : 'اعتماد'; showToast(e.message && e.message !== 'Failed to fetch' ? e.message : 'تعذّر الحفظ', 'error'); });
  };
  window.pyAccess = function () {
    modal('<h2 class="x-h2" id="pyMT">منو يشوف الرواتب</h2><div id="pyAcc"><div class="x-loading">جارٍ التحميل...</div></div><button type="button" class="x-btn ghost" onclick="pyClose()">إغلاق</button>');
    api('payAccess').then(function (d) {
      const el = document.getElementById('pyAcc');
      if (!el) return;
      const fix = function (t) { return '<div class="py-ac"><b>' + t + '</b><span class="x-pill good">مسموح</span></div>'; };
      el.innerHTML = d.result !== 'success' ? '<div class="x-alert bad">' + esc(err(d.error)) + '</div>' : fix('الإدارة') + fix('المالك') + (d.users || []).map(function (x) {
        return '<div class="py-ac"><b>' + esc(x.name) + '<br><span class="x-small">موارد بشرية</span></b><button type="button" class="x-switch pine" role="switch" aria-label="' + esc(x.name) + '" aria-checked="' + x.on + '" data-u="' + esc(x.u) + '" onclick="pyGrant(this)"></button></div>';
      }).join('');
    }).catch(function () { const el = document.getElementById('pyAcc'); if (el) el.innerHTML = '<div class="x-alert bad">تعذّر الاتصال بالخادم</div>'; });
  };
  window.pyGrant = function (b) {
    const on = b.getAttribute('aria-checked') !== 'true';
    b.disabled = true;
    attPost({ action: 'payAccessSave', target: b.getAttribute('data-u'), on: on ? '1' : '0' }).then(function (d) {
      b.disabled = false;
      if (d.result !== 'success') throw new Error();
      b.setAttribute('aria-checked', String(on)); showToast('انحفظ', 'success');
    }).catch(function () { b.disabled = false; showToast('تعذّر الحفظ', 'error'); });
  };
  window.pyExport = function () { if (py.data) window.payXlsx(py.data.rows, py.data.month, true); };
  // من «ملخص الشهر»: المسموح إله ياخذ الحضور + الرواتب، وغيره الحضور بس
  window.payReport = function (month) {
    const fail = function (d) { if (d.result !== 'success') throw new Error(err(d.error)); return d; };
    if (canSeePay()) return api('payMonth&month=' + month).then(fail).then(function (d) { return window.payXlsx(d.rows, d.month, d.rows.some(function (r) { return r.base; })); });
    return api('attMonth&month=' + month + '&days=1').then(fail).then(function (d) { return window.payXlsx(d.rows, d.month, false); });
  };
  window.PYX = { ISS: ISS, issTxt: issTxt };
})();

// ═════════════ ملف الإكسل: أوراق + معادلات حية + مخططات (بدون مكتبات) ═════════════
(function () {
  'use strict';
  const H = window.HRX, X = window.PYX, E = H.xlEsc;
  const NS = 'http://schemas.openxmlformats.org/', HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const C = { navy: 'FF0F172A', slate: 'FF1E293B', blue: 'FF0284C7', teal: 'FF0D9488', orange: 'FFD97706', purple: 'FF7C3AED', red: 'FFDC2626', line: 'FFCBD5E1', bg: 'FFF4F6FA', soft: 'FFF1F5F9', mute: 'FF64748B', ink: 'FF0F172A', white: 'FFFFFFFF', warn: 'FFFEF3C7', bad: 'FFFEE2E2', good: 'FFDCFCE7' };

  function book() {
    const fonts = ['<font><sz val="11"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font>'], fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'], borders = ['<border><left/><right/><top/><bottom/><diagonal/></border>'], nfs = [], xfs = ['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'], memo = {};
    const idx = function (a, x) { let i = a.indexOf(x); if (i < 0) i = a.push(x) - 1; return i; };
    const sheets = [];
    // نمط: {b غامق, sz, c لون, bg تعبئة, al, wrap, nf صيغة رقم, bd حد كامل, top لون الحد العلوي}
    function style(o) {
      const k = JSON.stringify(o);
      if (memo[k] !== undefined) return memo[k];
      const f = idx(fonts, '<font>' + (o.b ? '<b/>' : '') + (o.it ? '<i/>' : '') + '<sz val="' + (o.sz || 11) + '"/><color rgb="' + (o.c || C.ink) + '"/><name val="' + (o.fn || 'Arial') + '"/></font>');
      const g = o.bg ? idx(fills, '<fill><patternFill patternType="solid"><fgColor rgb="' + o.bg + '"/><bgColor indexed="64"/></patternFill></fill>') : 0;
      // الحدود: bd = إطار كامل، br = {l,r,t,b: [النوع، اللون]}
      const q = o.br || (o.bd ? { l: 1, r: 1, t: 1, b: 1 } : null), e = function (t, x) { return x ? '<' + t + ' style="' + (x[0] || 'thin') + '"><color rgb="' + (x[1] || C.line) + '"/></' + t + '>' : '<' + t + '/>'; };
      const b = q ? idx(borders, '<border>' + e('left', q.l) + e('right', q.r) + e('top', q.t) + e('bottom', q.b) + '<diagonal/></border>') : 0;
      let n = 0;
      if (o.nf) { n = nfs.indexOf(o.nf); if (n < 0) n = nfs.push(o.nf) - 1; n += 164; }
      return (memo[k] = xfs.push('<xf numFmtId="' + n + '" fontId="' + f + '" fillId="' + g + '" borderId="' + b + '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment' + (o.al === '' ? '' : ' horizontal="' + (o.al || 'right') + '"') + (o.va === '' ? '' : ' vertical="' + (o.va || 'center') + '"') + (o.ltr ? '' : ' readingOrder="2"') + (o.wrap ? ' wrapText="1"' : '') + '/></xf>') - 1);
    }
    function sheet(name, o) {
      const s = Object.assign({ name: name, cols: [], rows: {}, ht: {}, merges: [], cf: [], dv: [], charts: [] }, o || {});
      // ref مثل B3 · v القيمة (والمحفوظة للمعادلة) · f المعادلة
      s.set = function (r, c, v, st, f) { (s.rows[r] = s.rows[r] || {})[c] = { v: v, s: style(st || {}), f: f }; };
      s.box = function (r1, c1, r2, c2, v, st, f) { for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) s.set(r, c, r === r1 && c === c1 ? v : null, st, r === r1 && c === c1 ? f : undefined); if (r1 !== r2 || c1 !== c2) s.merges.push(A(r1, c1) + ':' + A(r2, c2)); };
      sheets.push(s);
      return s;
    }
    function cell(r, c, x) {
      const a = '<c r="' + A(r, c) + '" s="' + x.s + '"', num = typeof x.v === 'number' && isFinite(x.v);
      if (x.f) return a + (num ? '' : ' t="str"') + '><f>' + E(x.f) + '</f><v>' + E(x.v == null ? '' : x.v) + '</v></c>';
      if (num) return a + '><v>' + x.v + '</v></c>';
      if (x.v == null || x.v === '') return a + '/>';
      return a + ' t="inlineStr"><is><t xml:space="preserve">' + E(x.v) + '</t></is></c>';
    }
    function sheetXml(s, i) {
      const rn = Object.keys(s.rows).map(Number).sort(function (a, b) { return a - b; });
      return HEAD + '<worksheet xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships"><sheetPr>' + (s.tab ? '<tabColor rgb="' + s.tab + '"/>' : '') + '<pageSetUpPr fitToPage="1"/></sheetPr>' +
        '<sheetViews><sheetView' + (s.grid === false ? ' showGridLines="0"' : '') + (s.ltr ? '' : ' rightToLeft="1"') + (i === 0 ? ' tabSelected="1"' : '') + ' workbookViewId="0"' + (s.zoom ? ' zoomScale="' + s.zoom + '"' : '') + '>' +
        (s.fr ? '<pane' + (s.fr[1] ? ' xSplit="' + s.fr[1] + '"' : '') + ' ySplit="' + s.fr[0] + '" topLeftCell="' + A(s.fr[0] + 1, (s.fr[1] || 0) + 1) + '" activePane="' + (s.fr[1] ? 'bottomRight' : 'bottomLeft') + '" state="frozen"/>' : '') + '</sheetView></sheetViews>' +
        '<sheetFormatPr defaultRowHeight="' + (s.rh || 20) + '" customHeight="1"/><cols>' + s.cols.map(function (w, c) { return '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + (s.ltr ? w : Math.round(w * 11.4) / 10) + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>' +
        rn.map(function (r) { return '<row r="' + r + '" ht="' + (s.ht[r] || s.rh || 20) + '" customHeight="1">' + Object.keys(s.rows[r]).map(Number).sort(function (a, b) { return a - b; }).map(function (c) { return cell(r, c, s.rows[r][c]); }).join('') + '</row>'; }).join('') + '</sheetData>' +
        (s.filter ? '<autoFilter ref="' + s.filter + '"/>' : '') + (s.merges.length ? '<mergeCells count="' + s.merges.length + '">' + s.merges.map(function (m) { return '<mergeCell ref="' + m + '"/>'; }).join('') + '</mergeCells>' : '') + s.cf.join('') +
        (s.dv.length ? '<dataValidations count="' + s.dv.length + '">' + s.dv.map(function (d) { return '<dataValidation type="list" allowBlank="0" showErrorMessage="1" promptTitle="Employee Selector" prompt="Choose an employee to dynamically update their spotlight metrics." sqref="' + d[0] + '"><formula1>' + E(d[1]) + '</formula1></dataValidation>'; }).join('') + '</dataValidations>' : '') +
        '<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="' + (s.one ? 1 : 0) + '"/>' + (s.charts.length ? '<drawing r:id="rId1"/>' : '') + '</worksheet>';
    }
    // ثيم Office العادي: ألوان وخط وظل المخططات
    function theme() {
      const cl = function (n, c) { return '<a:' + n + '><a:srgbClr val="' + c + '"/></a:' + n + '>'; }, ph = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', ft = function (n, f) { return '<a:' + n + '><a:latin typeface="' + f + '"/><a:ea typeface=""/><a:cs typeface=""/><a:font script="Arab" typeface="Arial"/></a:' + n + '>'; }, x3 = function (f) { return [1, 2, 3].map(f).join(''); };
      return HEAD + '<a:theme xmlns:a="' + NS + 'drawingml/2006/main" name="Office Theme"><a:themeElements><a:clrScheme name="Office"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>' +
        cl('dk2', '1F497D') + cl('lt2', 'EEECE1') + ['4F81BD', 'C0504D', '9BBB59', '8064A2', '4BACC6', 'F79646'].map(function (c, i) { return cl('accent' + (i + 1), c); }).join('') + cl('hlink', '0000FF') + cl('folHlink', '800080') + '</a:clrScheme><a:fontScheme name="Office">' + ft('majorFont', 'Cambria') + ft('minorFont', 'Calibri') + '</a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst>' + ph + ph + ph + '</a:fillStyleLst><a:lnStyleLst>' +
        x3(function (i) { return '<a:ln w="' + [9525, 25400, 38100][i - 1] + '" cap="flat" cmpd="sng" algn="ctr">' + ph + '<a:prstDash val="solid"/></a:ln>'; }) + '</a:lnStyleLst><a:effectStyleLst>' + x3(function () { return '<a:effectStyle><a:effectLst><a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle>'; }) + '</a:effectStyleLst><a:bgFillStyleLst>' + ph + ph + ph + '</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>';
    }
    function names() {
      let n = '';
      sheets.forEach(function (s, i) { if (s.sun) n += '<definedName name="_xlchart.v1.0" hidden="1">' + E(s.name + '!$B$46:$O$48') + '</definedName><definedName name="_xlchart.v1.1" hidden="1">' + E(s.name + '!$B$49:$O$49') + '</definedName>'; });
      sheets.forEach(function (s, i) { if (s.fr) n += '<definedName name="_xlnm.Print_Titles" localSheetId="' + i + '">' + E("'" + s.name + "'!$1:$" + s.fr[0]) + '</definedName>'; });
      return n ? '<definedNames>' + n + '</definedNames>' : '';
    }
    function files() {
      const out = [], T = NS + 'officeDocument/2006/relationships', rel = function (id, t, target) { return '<Relationship Id="' + id + '" Type="' + T + '/' + t + '" Target="' + target + '"/>'; }, RH = HEAD + '<Relationships xmlns="' + NS + 'package/2006/relationships">';
      let ct = '', cn = 0, dn = 0;
      sheets.forEach(function (s, i) {
        out.push({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml', text: sheetXml(s, i) });
        ct += '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
        if (!s.charts.length) return;
        dn++;
        let anchors = '', rels = '';
        s.charts.forEach(function (h, k) {
          cn++;
          out.push({ name: 'xl/charts/chart' + cn + '.xml', text: chartXml(h) });
          ct += '<Override PartName="/xl/charts/chart' + cn + '.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>';
          rels += rel('rId' + (k + 1), 'chart', '../charts/chart' + cn + '.xml');
          anchors += '<xdr:oneCellAnchor><xdr:from><xdr:col>' + h.at[1] + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>' + h.at[0] + '</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:ext cx="' + h.at[2] + '" cy="' + h.at[3] + '"/><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="' + (k + 2) + '" name="Chart ' + (k + 1) + '" descr="' + E(h.title) + '"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="' + NS + 'drawingml/2006/chart"><c:chart xmlns:c="' + NS + 'drawingml/2006/chart" r:id="rId' + (k + 1) + '"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:oneCellAnchor>';
        });
        if (s.sun) {
          const CX = 'http://schemas.microsoft.com/office/drawing/2014/chartex', id = 'rId' + (s.charts.length + 1), cp = function (t, c, r) { return '<xdr:' + t + '><xdr:col>' + c + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>' + r + '</xdr:row><xdr:rowOff>63102</xdr:rowOff></xdr:' + t + '>'; };
          out.push({ name: 'xl/charts/chartEx1.xml', text: HEAD + '<cx:chartSpace xmlns:a="' + NS + 'drawingml/2006/main" xmlns:r="' + T + '" xmlns:cx="' + CX + '"><cx:chartData><cx:data id="0"><cx:strDim type="cat"><cx:f dir="row">_xlchart.v1.0</cx:f></cx:strDim><cx:numDim type="size"><cx:f dir="row">_xlchart.v1.1</cx:f></cx:numDim></cx:data></cx:chartData><cx:chart><cx:plotArea><cx:plotAreaRegion><cx:series layoutId="sunburst" uniqueId="{F5022276-0A09-454C-BCE4-05ACF7C81671}"><cx:dataLabels pos="ctr"><cx:visibility seriesName="0" categoryName="1" value="0"/></cx:dataLabels><cx:dataId val="0"/></cx:series></cx:plotAreaRegion></cx:plotArea></cx:chart></cx:chartSpace>' });
          // Excel يرفض يفتح الملف إذا هذا المخطط بدون ملفّي style وcolors
          const X1 = function (a, b) { return a + '<cs:spPr>' + b + '</cs:spPr>'; }, rf = function (c, x) { return '<cs:lnRef idx="0"/><cs:fillRef idx="0">' + (x || '') + '</cs:fillRef><cs:effectRef idx="0"/><cs:fontRef idx="minor"><a:schemeClr val="' + c + '"/></cs:fontRef>'; };
          const own = { chartArea: X1(rf('tx1'), '<a:solidFill><a:schemeClr val="bg1"/></a:solidFill><a:ln w="9525"><a:solidFill><a:srgbClr val="D9D9D9"/></a:solidFill></a:ln>') + '<cs:defRPr sz="1000"/>', dataLabel: rf('lt1') + '<cs:defRPr sz="900"/>', dataPoint: X1(rf('tx1', '<cs:styleClr val="auto"/>'), '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:ln w="19050"><a:solidFill><a:schemeClr val="lt1"/></a:solidFill></a:ln>') };
          const CS = '" xmlns:cs="http://schemas.microsoft.com/office/drawing/2012/chartStyle" xmlns:a="' + NS + 'drawingml/2006/main"', ref = '<cs:lnRef idx="0"/><cs:fillRef idx="0"/><cs:effectRef idx="0"/><cs:fontRef idx="minor"/>', MR = 'http://schemas.microsoft.com/office/2011/relationships/';
          out.push({ name: 'xl/charts/style1.xml', text: HEAD + '<cs:chartStyle id="381' + CS + '>' + 'axisTitle categoryAxis chartArea dataLabel dataLabelCallout dataPoint dataPoint3D dataPointLine dataPointMarker dataPointWireframe dataTable downBar dropLine errorBar floor gridlineMajor gridlineMinor hiLoLine leaderLine legend plotArea plotArea3D seriesAxis seriesLine title trendline trendlineLabel upBar valueAxis wall'.split(' ').map(function (x) { return '<cs:' + x + '>' + (own[x] || ref) + '</cs:' + x + '>' + (x === 'dataPointMarker' ? '<cs:dataPointMarkerLayout symbol="circle" size="5"/>' : ''); }).join('') + '</cs:chartStyle>' });
          out.push({ name: 'xl/charts/colors1.xml', text: HEAD + '<cs:colorStyle meth="cycle" id="10' + CS + '>' + [1, 2, 3, 4, 5, 6].map(function (x) { return '<a:schemeClr val="accent' + x + '"/>'; }).join('') + '<cs:variation/></cs:colorStyle>' });
          out.push({ name: 'xl/charts/_rels/chartEx1.xml.rels', text: RH + '<Relationship Id="rId1" Type="' + MR + 'chartStyle" Target="style1.xml"/><Relationship Id="rId2" Type="' + MR + 'chartColorStyle" Target="colors1.xml"/></Relationships>' });
          ct += '<Override PartName="/xl/charts/chartEx1.xml" ContentType="application/vnd.ms-office.chartex+xml"/><Override PartName="/xl/charts/style1.xml" ContentType="application/vnd.ms-office.chartstyle+xml"/><Override PartName="/xl/charts/colors1.xml" ContentType="application/vnd.ms-office.chartcolorstyle+xml"/>';
          rels += '<Relationship Id="' + id + '" Type="http://schemas.microsoft.com/office/2014/relationships/chartEx" Target="../charts/chartEx1.xml"/>';
          anchors += '<xdr:twoCellAnchor>' + cp('from', s.sun[1], s.sun[0]) + cp('to', s.sun[3], s.sun[2]) + '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:cx1="http://schemas.microsoft.com/office/drawing/2015/9/8/chartex" Requires="cx1"><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="' + (s.charts.length + 2) + '" name="Chart ' + (s.charts.length + 1) + '"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="' + CX + '"><cx:chart xmlns:cx="' + CX + '" r:id="' + id + '"/></a:graphicData></a:graphic></xdr:graphicFrame></mc:Choice><mc:Fallback><xdr:sp macro="" textlink=""><xdr:nvSpPr><xdr:cNvPr id="0" name=""/><xdr:cNvSpPr/></xdr:nvSpPr><xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></xdr:spPr></xdr:sp></mc:Fallback></mc:AlternateContent><xdr:clientData/></xdr:twoCellAnchor>';
        }
        out.push({ name: 'xl/drawings/drawing' + dn + '.xml', text: HEAD + '<xdr:wsDr xmlns:xdr="' + NS + 'drawingml/2006/spreadsheetDrawing" xmlns:a="' + NS + 'drawingml/2006/main" xmlns:r="' + T + '">' + anchors + '</xdr:wsDr>' });
        out.push({ name: 'xl/drawings/_rels/drawing' + dn + '.xml.rels', text: RH + rels + '</Relationships>' });
        out.push({ name: 'xl/worksheets/_rels/sheet' + (i + 1) + '.xml.rels', text: RH + rel('rId1', 'drawing', '../drawings/drawing' + dn + '.xml') + '</Relationships>' });
        ct += '<Override PartName="/xl/drawings/drawing' + dn + '.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>';
      });
      const n = sheets.length;
      out.unshift(
        { name: '[Content_Types].xml', text: HEAD + '<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>' + ct + '</Types>' },
        { name: '_rels/.rels', text: RH + rel('rId1', 'officeDocument', 'xl/workbook.xml') + '</Relationships>' },
        { name: 'xl/workbook.xml', text: HEAD + '<workbook xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + T + '"><sheets>' + sheets.map(function (s, i) { return '<sheet name="' + E(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets>' + names() + '<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>' },
        { name: 'xl/_rels/workbook.xml.rels', text: RH + sheets.map(function (s, i) { return rel('rId' + (i + 1), 'worksheet', 'worksheets/sheet' + (i + 1) + '.xml'); }).join('') + rel('rId' + (n + 1), 'styles', 'styles.xml') + rel('rId' + (n + 2), 'theme', 'theme/theme1.xml') + '</Relationships>' },
        { name: 'xl/theme/theme1.xml', text: theme() },
        { name: 'xl/styles.xml', text: HEAD + '<styleSheet xmlns="' + NS + 'spreadsheetml/2006/main">' + (nfs.length ? '<numFmts count="' + nfs.length + '">' + nfs.map(function (f, i) { return '<numFmt numFmtId="' + (164 + i) + '" formatCode="' + E(f) + '"/>'; }).join('') + '</numFmts>' : '') + '<fonts count="' + fonts.length + '">' + fonts.join('') + '</fonts><fills count="' + fills.length + '">' + fills.join('') + '</fills><borders count="' + borders.length + '">' + borders.join('') + '</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + xfs.length + '">' + xfs.join('') + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>' });
      return out;
    }
    return { sheet: sheet, files: files };
  }
  function A(r, c) { return H.xlCol(c - 1) + r; }

  // مخطط بنفس ستايل ملف الشركة: {type: 'bar'|'col'|'pie', title, axis, name (خلية عنوان السلسلة), cat, val, cats[], vals[], color|colors[], at:[صف، عمود، عرض، ارتفاع]}
  function chartXml(h) {
    const ln = '<a:ln><a:prstDash val="solid"/></a:ln>', fill = function (x) { return '<a:solidFill><a:srgbClr val="' + x.slice(2) + '"/></a:solidFill>' + ln; }, bar = h.type === 'bar', pie = h.type === 'pie';
    const gray = '<c:spPr><a:ln w="9525"><a:solidFill><a:srgbClr val="868686"/></a:solidFill></a:ln></c:spPr>';
    const ttl = function (t, z) { return '<c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr/></a:pPr><a:r><a:rPr lang="en-US" sz="' + (z || 1000) + '" b="1"/><a:t>' + E(t) + '</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title>'; };
    const pts = function (a) { return '<c:ptCount val="' + a.length + '"/>' + a.map(function (v, i) { return '<c:pt idx="' + i + '"><c:v>' + E(v) + '</c:v></c:pt>'; }).join(''); };
    const show = function (v) { return '<c:showLegendKey val="0"/><c:showVal val="' + v + '"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/>'; };
    const ser = '<c:ser><c:idx val="0"/><c:order val="0"/><c:tx><c:strRef><c:f>' + E(h.name[0]) + '</c:f><c:strCache>' + pts([h.name[1]]) + '</c:strCache></c:strRef></c:tx><c:spPr>' + (pie ? ln : fill(h.color)) + '</c:spPr>' +
      (pie ? h.colors.map(function (x, i) { return '<c:dPt><c:idx val="' + i + '"/><c:bubble3D val="0"/><c:spPr>' + fill(x) + '</c:spPr></c:dPt>'; }).join('') : '<c:invertIfNegative val="0"/>') + (h.type === 'col' ? '<c:dLbls><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr>' + show(1) + '</c:dLbls>' : '') +
      '<c:cat><c:strRef><c:f>' + E(h.cat) + '</c:f><c:strCache>' + pts(h.cats) + '</c:strCache></c:strRef></c:cat><c:val><c:numRef><c:f>' + E(h.val) + '</c:f><c:numCache><c:formatCode>' + (h.type === 'col' ? '0' : '#,##0') + '</c:formatCode>' + pts(h.vals) + '</c:numCache></c:numRef></c:val></c:ser>';
    const tick = '<c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>' + gray;
    const plot = pie ? '<c:doughnutChart><c:varyColors val="1"/>' + ser + '<c:dLbls>' + show(0) + '<c:showLeaderLines val="1"/></c:dLbls><c:firstSliceAng val="0"/><c:holeSize val="10"/></c:doughnutChart>'
      : '<c:barChart><c:barDir val="' + h.type + '"/><c:grouping val="clustered"/><c:varyColors val="0"/>' + ser + '<c:dLbls>' + show(bar ? 0 : 1) + '</c:dLbls><c:gapWidth val="150"/><c:axId val="10"/><c:axId val="100"/></c:barChart>' +
        '<c:catAx><c:axId val="10"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="' + (bar ? 'r' : 'b') + '"/>' + (h.axis ? ttl(h.axis) : '') + '<c:numFmt formatCode="General" sourceLinked="1"/>' + tick + '<c:crossAx val="100"/><c:crosses val="autoZero"/><c:auto val="0"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx>' +
        '<c:valAx><c:axId val="100"/><c:scaling><c:orientation val="' + (bar ? 'maxMin' : 'minMax') + '"/></c:scaling><c:delete val="0"/><c:axPos val="' + (bar ? 'b' : 'l') + '"/><c:majorGridlines>' + gray + '</c:majorGridlines><c:numFmt formatCode="' + (bar ? '#,##0' : '0') + '" sourceLinked="1"/>' + tick + '<c:crossAx val="10"/><c:crosses val="autoZero"/><c:crossBetween val="between"/></c:valAx>';
    return HEAD + '<c:chartSpace xmlns:c="' + NS + 'drawingml/2006/chart" xmlns:a="' + NS + 'drawingml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships"><c:roundedCorners val="0"/><c:style val="' + (pie ? 2 : 10) + '"/><c:chart>' + ttl(h.title, 1800) + '<c:autoTitleDeleted val="0"/><c:plotArea><c:layout/>' + plot + '</c:plotArea>' + (pie ? '<c:legend><c:legendPos val="b"/><c:overlay val="0"/></c:legend>' : '') + '<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart></c:chartSpace>';
  }

  // ── الأوراق
  const ST = { present: 'حاضر', late: 'متأخر', absent: 'غائب', leave: 'إجازة', off: 'عطلة', holiday: 'عطلة رسمية', pending: '', offwork: 'دوام بالعطلة', before: 'قبل التعيين', after: 'بعد ترك العمل' };
  const HD = { b: 1, c: C.white, bg: C.navy, al: 'center', wrap: 1, bd: 1 }, HD2 = { b: 1, sz: 10, c: C.white, bg: C.slate, al: 'center', wrap: 1, bd: 1 };
  const TX = { bd: 1 }, NM = { bd: 1, al: 'center' }, H2 = '0.00;-0.00;-';
  const hrs = function (m) { return Math.round((m || 0) / 60 * 10000) / 10000; };
  const tone = function (o, bg) { return bg ? Object.assign({}, o, { bg: bg }) : o; };
  const alt = function (i) { return i % 2 ? C.soft : ''; };

  // Dashboard + Data + Analytics: نفس أوراق ملف الشركة (الخلايا والمعادلات والألوان والقياسات)، والأرقام من النظام
  const U = 'Segoe UI', EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DN = function (rows) { return rows.every(function (r) { return Number.isInteger(r.days); }) ? '0' : 'General'; };
  const mix = function () { return Object.assign.apply(null, [{ ltr: 1 }].concat(Array.prototype.slice.call(arguments))); };

  function dataSheet(s, rows, names) {
    const n = rows.length, L = n + 2, T = L + 1, S = function (f) { return rows.reduce(function (a, r) { return a + f(r); }, 0); };
    const h1 = mix({ fn: U, sz: 10, b: 1, c: C.white, bg: C.navy, al: 'center', wrap: 1 }), h2 = mix({ fn: U, sz: 9, it: 1, c: C.white, bg: C.slate, al: 'center', wrap: 1 });
    [['ID', '#'], ['Employee Name', 'اسم الموظف'], ['Base Salary', 'الراتب المقطوع'], ['Hourly Rate', 'قيمة ساعة الراتب'], ['Daily Rate', 'الراتب في اليوم'], ['Attendance Days', 'عدد أيام حضور'], ['OT1 Hours', 'وقت إضافي 1'], ['OT2 Hours', 'وقت إضافي 2'], ['Total OT Hours', 'إجمالي العمل الإضافي'], ['OT Pay', 'قيمة الإضافي'], ['Penalties', 'العقوبات'], ['Bonuses', 'المكافآت'], ['From Management', 'إضافة الإدارة'], ['Net Salary', 'الراتب الصافي'], ['Paid Salary', 'الراتب المدفوع']]
      .forEach(function (x, c) { s.set(1, c + 1, x[0], h1); s.set(2, c + 1, x[1], h2); });
    s.ht[1] = 24; s.ht[2] = 20.1; s.ht[T] = 24;
    const cols = [
      ['A', function (r, i) { return i + 1; }, '0', 'center'], ['B', function (r, i) { return names[i]; }, '', 'left'], ['C', function (r) { return r.base; }, '#,##0'], ['D', function (r) { return r.hourly; }, '#,##0', '', function (R) { return 'C' + R + '/240'; }], ['E', function (r) { return r.daily; }, '#,##0', '', function (R) { return 'C' + R + '/30'; }],
      ['F', function (r) { return r.days; }, DN(rows), 'center'], ['G', function (r) { return r.ot ? r.ot1 / 60 : 0; }, '0.00'], ['H', function (r) { return r.ot ? r.ot2 / 60 : 0; }, '0.00'], ['I', function (r) { return r.ot ? (r.ot1 * 2 + r.ot2) / 60 : 0; }, '0.00', '', function (R) { return 'G' + R + '*2+H' + R; }], ['J', function (r) { return r.otPay; }, '#,##0', '', function (R) { return 'ROUND(I' + R + '*D' + R + ',0)'; }],
      ['K', function (r) { return r.penalty + r.lateDed + r.earlyDed; }, '#,##0', '', function (R, r) { const p = [r.penalty, r.lateDed, r.earlyDed].filter(Boolean); return p.length > 1 ? p.join('+') : undefined; }], ['L', function (r) { return r.bonus; }, '#,##0'], ['M', function (r) { return r.extra; }, '#,##0'],
      ['N', function (r) { return r.net; }, '#,##0', '', function (R) { return 'ROUND(E' + R + '*F' + R + ',0)+J' + R + '-K' + R + '+L' + R + '+M' + R; }], ['O', function (r) { return r.paid || null; }, '#,##0']
    ];
    cols.forEach(function (c, k) {
      const o = mix({ fn: U, sz: 9.5, va: '', c: C.slate, al: c[3] || 'right', nf: c[2], br: { b: ['hair', C.line] } });
      rows.forEach(function (r, i) { const R = i + 3; s.set(R, k + 1, c[1](r, i), mix(o, { bg: i % 2 ? 'FFF8FAFC' : C.white }), c[4] && c[4](R, r)); });
      const t = mix({ fn: U, sz: 10, b: 1, c: C.white, bg: C.navy, al: c[3] || 'right', nf: c[2] === '0.00' ? '#,##0.00' : k > 1 ? '#,##0' : '' });
      if (k === 0) s.set(T, 1, null, t); else if (k === 1) s.set(T, 2, 'TOTAL / المجموع النهائي', t); else s.set(T, k + 1, S(function (r) { return c[1](r) || 0; }), t, 'SUM(' + c[0] + '3:' + c[0] + L + ')');
    });
    s.filter = 'A1:N' + L;
    s.cf.push('<conditionalFormatting sqref="F3:F' + L + '"><cfRule type="colorScale" priority="1"><colorScale><cfvo type="min"/><cfvo type="num" val="25"/><cfvo type="max"/><color rgb="FFFCA5A5"/><color rgb="FFFDE68A"/><color rgb="FF86EFAC"/></colorScale></cfRule></conditionalFormatting>');
    ['N', 'O'].forEach(function (c, i) { s.cf.push('<conditionalFormatting sqref="' + c + '3:' + c + L + '"><cfRule type="dataBar" priority="' + (i + 2) + '"><dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="FF0284C7"/></dataBar></cfRule></conditionalFormatting>'); });
    return { L: L, T: T, S: S };
  }

  function analyticsSheet(s, rows, names, k) {
    const h = mix({ fn: U, sz: 10, b: 1, c: C.white, bg: C.navy, al: 'center', va: '' }), t = mix({ fn: 'Calibri', b: 1, al: '', va: '' }), x = mix({ fn: 'Calibri', c: 'FF000000', al: '', va: '' }), nm = function (f) { return mix({ fn: 'Calibri', c: 'FF000000', al: '', va: '', nf: f }); };
    const D = function (c) { return 'Data!' + c + '3:' + c + k.L; }, V = function (r, c, v, f, nf) { s.set(r, c, v, nm(nf), f); }, head = function (r, c, a) { a.forEach(function (v, i) { s.set(r, c + i, v, h); }); };
    const list = rows.map(function (r, i) { return { r: r, n: names[i] }; }), otH = function (r) { return r.ot ? (r.ot1 * 2 + r.ot2) / 60 : 0; };
    const ix = function (c, a) { return 'INDEX(Data!$' + c + '$3:$' + c + '$' + k.L + ',MATCH(' + a + ',Data!$B$3:$B$' + k.L + ',0))'; };
    s.set(1, 1, 'TOP 10 HIGHEST PAID EMPLOYEES (NET SALARY)', t); head(2, 1, ['Rank', 'Employee Name', 'Net Salary (IQD)', 'OT Pay (IQD)', 'Attendance']);
    const top = list.slice().sort(function (a, b) { return b.r.net - a.r.net; }).slice(0, 10);
    top.forEach(function (e, i) { const R = i + 3; V(R, 1, i + 1); s.set(R, 2, e.n, x); V(R, 3, e.r.net, ix('N', 'B' + R), '#,##0'); V(R, 4, e.r.otPay, ix('J', 'B' + R), '#,##0'); V(R, 5, e.r.days, ix('F', 'B' + R), DN(rows)); });
    s.set(1, 7, 'TOP 5 OVERTIME EARNERS', t); head(2, 7, ['Rank', 'Employee Name', 'OT Hours', 'OT Pay (IQD)']);
    list.slice().sort(function (a, b) { return b.r.otPay - a.r.otPay; }).slice(0, 5).forEach(function (e, i) { const R = i + 3; V(R, 7, i + 1); s.set(R, 8, e.n, x); V(R, 9, otH(e.r), ix('I', 'H' + R), '0.00'); V(R, 10, e.r.otPay, ix('J', 'H' + R), '#,##0'); });
    const block = function (r, title, a, b, items, nf) { s.set(r, 1, title, t); head(r + 1, 1, [a, b]); items.forEach(function (e, i) { s.set(r + 2 + i, 1, e[0], x); V(r + 2 + i, 2, e[1], e[2], nf); }); return items; };
    const cnt = function (f) { return rows.filter(f).length; };
    return {
      top: top,
      comp: block(15, 'PAYROLL COST COMPOSITION', 'Component', 'Amount (IQD)', [['Base Salary Pool', k.S(function (r) { return r.base; }), 'SUM(' + D('C') + ')'], ['Overtime Pay', k.S(function (r) { return r.otPay; }), 'SUM(' + D('J') + ')'], ['Bonuses (المكافآت)', k.S(function (r) { return r.bonus; }), 'SUM(' + D('L') + ')'], ['From Management', k.S(function (r) { return r.extra; }), 'SUM(' + D('M') + ')'], ['Penalties (العقوبات)', k.S(function (r) { return r.penalty + r.lateDed + r.earlyDed; }), 'SUM(' + D('K') + ')']], '#,##0'),
      br: block(24, 'HEADCOUNT BY BASE SALARY BRACKET', 'Salary Bracket (IQD)', 'Employees', [['≤ 450K', 0, 450000], ['451K - 600K', 450000, 600000], ['601K - 900K', 600000, 900000], ['901K - 1.2M', 900000, 1200000], ['> 1.2M', 1200000, 0]].map(function (b) {
        return [b[0], cnt(function (r) { return (!b[1] || r.base > b[1]) && (!b[2] || r.base <= b[2]); }), !b[1] ? 'COUNTIF(' + D('C') + ',"<=' + b[2] + '")' : !b[2] ? 'COUNTIF(' + D('C') + ',">' + b[1] + '")' : 'COUNTIFS(' + D('C') + ',">' + b[1] + '",' + D('C') + ',"<=' + b[2] + '")'];
      }), '0'),
      ti: block(33, 'HEADCOUNT BY ATTENDANCE DAYS', 'Attendance Tier', 'Employees', [['Full (30 Days)', cnt(function (r) { return r.days === 30; }), 'COUNTIF(' + D('F') + ',"=30")'], ['25 - 29 Days', cnt(function (r) { return r.days >= 25 && r.days < 30; }), 'COUNTIFS(' + D('F') + ',">=25",' + D('F') + ',"<30")'], ['20 - 24 Days', cnt(function (r) { return r.days >= 20 && r.days < 25; }), 'COUNTIFS(' + D('F') + ',">=20",' + D('F') + ',"<25")'], ['< 20 Days', cnt(function (r) { return r.days < 20; }), 'COUNTIF(' + D('F') + ',"<20")']], '0')
    };
  }

  function dashSheet(s, rows, names, k, an, month) {
    const BG = 'FFF4F6F9', n = rows.length || 1, sum = k.S, my = month.split('-'), M = EN[my[1] - 1], D = function (c) { return 'Data!' + c + '3:' + c + k.L; }, G = [[2, 3], [5, 6], [8, 9], [11, 12], [14, 15], [17, 18]];
    for (let r = 1; r <= 64; r++) for (let c = 1; c <= 19; c++) s.set(r, c, null, { bg: BG, ltr: 1, fn: U });
    [9.9, 30, 20.1, 12, 20.1, 32.1, 15.9, 9.9, 18, 26.1, 12].forEach(function (h, i) { s.ht[i + 1] = h; });
    for (let r = 12; r <= 48; r++) s.ht[r] = 18;
    s.ht[45] = 24; s.ht[46] = 26.1; s.ht[49] = 26.1;
    const bar = { fn: U, sz: 14, b: 1, c: C.white, bg: C.navy, al: 'left' };
    s.box(2, 2, 2, 12, '  EXECUTIVE PAYROLL DASHBOARD  |  ' + M.toUpperCase() + ' ' + my[0] + ' Injazaat Al Fayhaa', mix(bar)); s.box(2, 13, 2, 15, 'CURRENCY: IQD  ●  LIVE', mix(bar, { c: 'FF38BDF8', al: 'right' }));
    s.box(3, 2, 3, 15, '  Dynamic Workforce, Attendance, Overtime & Compensation Overview  •  Source: HR System (Report-' + M.slice(0, 3) + '-' + my[0] + ')', mix(bar, { b: 0, it: 1, c: C.line, bg: C.slate }));
    // خلية كارت: الحد اليسار للعمود الأول واليمين للأخير
    const put = function (r, g, v, o, t, b, f) { G[g].forEach(function (c, i) { const br = {}; br[i ? 'r' : 'l'] = 1; if (t) br.t = t; if (b) br.b = b; s.set(r, c, i ? null : v, mix({ fn: U, bg: C.white, al: 'center' }, o, { br: br }), i ? undefined : f); }); s.merges.push(A(r, G[g][0]) + ':' + A(r, G[g][1])); };
    const pen = function (r) { return r.penalty + r.lateDed + r.earlyDed; }, otH = function (r) { return r.ot ? (r.ot1 * 2 + r.ot2) / 60 : 0; };
    [['TOTAL EMPLOYEES', rows.length, 'COUNTA(' + D('B') + ')', '#,##0', C.navy, 'Active Payroll Headcount'], ['TOTAL NET PAYROLL', sum(function (r) { return r.net; }), 'SUM(' + D('N') + ')', '#,##0', C.blue, 'Total Disbursed (IQD)'], ['BASE SALARY POOL', sum(function (r) { return r.base; }), 'SUM(' + D('C') + ')', '#,##0', C.teal, 'Fixed Monthly Salaries (IQD)'], ['TOTAL OVERTIME PAY', sum(function (r) { return r.otPay; }), 'SUM(' + D('J') + ')', '#,##0', C.orange, 'OT Value Earned (IQD)'], ['AVG ATTENDANCE', sum(function (r) { return r.days; }) / n, 'AVERAGE(' + D('F') + ')', '0.0', C.purple, 'Days / Employee (of 30)'], ['Paid Salaries', sum(function (r) { return r.paid; }), 'SUM(' + D('O') + ')', '#,##0', 'FF000000', 'TTL Paid Salaries', C.purple]].forEach(function (x, i) {
      put(5, i, x[0], { b: 1, c: C.mute, va: '' }, ['medium', x[6] || x[4]]); put(6, i, x[1], { b: 1, c: x[4], nf: x[3] }, 0, 0, x[2]); put(7, i, x[5], { c: C.mute, va: 'top' }, 0, 1);
    });
    const pair = function (r, i, x) { put(r, i, x[0], { b: 1, sz: 14, c: C.mute, va: '' }, 1); put(r + 1, i, x[1], { b: 1, sz: 14, c: x[4], nf: x[3] }, 0, 1, x[2]); };
    [['AVG NET SALARY', sum(function (r) { return r.net; }) / n, 'AVERAGE(' + D('N') + ')', '#,##0', C.navy], ['TOTAL OT HOURS', sum(otH), 'SUM(' + D('I') + ')', '#,##0.0', C.teal], ['TOTAL BONUSES', sum(function (r) { return r.bonus; }), 'SUM(' + D('L') + ')', '#,##0', C.orange], ['FROM MANAGEMENT', sum(function (r) { return r.extra; }), 'SUM(' + D('M') + ')', '#,##0', C.blue], ['TOTAL PENALTIES', sum(pen), 'SUM(' + D('K') + ')', '#,##0', C.red], ['Outstanding', sum(function (r) { return r.net - r.paid; }), 'SUM(Data!N' + k.T + '-Data!O' + k.T + ')', '#,##0', C.red]].forEach(function (x, i) { pair(9, i, x); });
    const col = function (a, i) { return a.map(function (e) { return e[i]; }); }, R = function (c, a, b) { return 'Analytics!$' + c + '$' + a + ':$' + c + '$' + b; }, W = 5940000 + 800100, // عمود L أعرض 12 حرف من ملفهم حتى عناوين الكروت ما تنقص
       e = an.top.length + 2;
    s.charts.push(
      { type: 'bar', title: 'Top 10 Highest Paid Employees (Net Salary IQD)', axis: 'IQD', name: ['Analytics!$C$2', 'Net Salary (IQD)'], cat: R('B', 3, e), val: R('C', 3, e), cats: an.top.map(function (x) { return x.n; }), vals: an.top.map(function (x) { return x.r.net; }), color: C.blue, at: [11, 1, 6912000, 3240000] },
      { type: 'pie', title: 'Payroll Cost Composition (IQD)', name: ['Analytics!$B$16', 'Amount (IQD)'], cat: R('A', 17, 21), val: R('B', 17, 21), cats: col(an.comp, 0), vals: col(an.comp, 1), colors: [C.navy, C.teal, C.orange, C.blue, C.red], at: [11, 9, W, 3240000] },
      { type: 'col', title: 'Headcount by Base Salary Bracket (IQD)', name: ['Analytics!$B$25', 'Employees'], cat: R('A', 26, 30), val: R('B', 26, 30), cats: col(an.br, 0), vals: col(an.br, 1), color: C.teal, at: [28, 1, 6912000, 2951999] },
      { type: 'col', title: 'Headcount by Attendance Tier', name: ['Analytics!$B$34', 'Employees'], cat: R('A', 35, 38), val: R('B', 35, 38), cats: col(an.ti, 0), vals: col(an.ti, 1), color: C.purple, at: [28, 9, W, 2951999] });
    s.box(45, 2, 45, 15, '  🔍  INTERACTIVE EMPLOYEE SPOTLIGHT  (Select Employee Name in Blue Box Below)', mix(bar));
    s.box(46, 2, 46, 3, 'Select Employee:', mix({ fn: U, sz: 14, b: 1, bg: BG, al: 'right' })); s.box(46, 4, 46, 8, names[0], mix({ fn: U, sz: 14, b: 1, c: C.blue, bg: 'FFE0F2FE', al: 'center', bd: 1 }));
    s.dv.push(['D46', 'Data!$B$3:$B$' + k.L]);
    const ix = function (c) { return 'IFERROR(INDEX(Data!$' + c + '$3:$' + c + '$' + k.L + ',MATCH($D$46,Data!$B$3:$B$' + k.L + ',0)),0)'; }, r0 = rows[0];
    [['Base Salary', r0.base, ix('C'), '#,##0', C.navy], ['Attendance Days', r0.days, ix('F'), DN(rows), C.purple], ['Total OT Hours', otH(r0), ix('I'), '0.00', C.teal], ['OT Pay (IQD)', r0.otPay, ix('J'), '#,##0', C.orange], ['Net Salary (IQD)', r0.net, ix('N'), '#,##0', C.blue]].forEach(function (x, i) { pair(48, i, x); });
    s.sun = [49, 1, 63, 15];
  }

  function punchSheet(wb, rows) {
    const s = wb.sheet('الدخول والخروج', { cols: [26, 13, 11, 10, 10, 12, 12, 13, 13, 13, 16, 26], fr: [2, 1], tab: C.blue });
    s.box(1, 1, 1, 12, 'الدخول والخروج', { b: 1, sz: 14, c: C.white, bg: C.navy }); s.ht[1] = 30; s.ht[2] = 34;
    ['الموظف', 'التاريخ', 'اليوم', 'الدخول', 'الخروج', 'ساعات العمل', 'التأخير (دقيقة)', 'انصراف مبكر (دقيقة)', 'إضافي · أول ساعة', 'إضافي · الباقي', 'الحالة', 'ملاحظات'].forEach(function (x, i) { s.set(2, i + 1, x, HD2); });
    let R = 3;
    rows.forEach(function (r) {
      r.list.forEach(function (d) {
        const off = d.s === 'off' || d.s === 'holiday' || d.s === 'before' || d.s === 'after', bg = d.s === 'absent' ? C.bad : d.x || (d.i && !d.o) || (!d.i && d.o) ? C.warn : off ? C.soft : '', n = [];
        if (d.x) n.push('بصم آخر الدوام بس'); else if (d.i && !d.o) n.push('بدون انصراف'); if (d.o && !d.i) n.push('بدون دخول');
        if (d.lm) n.push((d.lt || 'إجازة') + ' ' + H.fmtMin(d.lm)); if (d.h && d.s !== 'holiday') n.push(d.h); if (d.dl === 1) n.push('خصم تأخير'); if (d.dl === 0) n.push('سماح'); if (d.de) n.push('خصم انصراف مبكر'); if (d.m) n.push('يدوي');
        const c = tone(NM, bg), h = tone({ bd: 1, al: 'center', nf: H2 }, bg), g = tone({ bd: 1, al: 'center', nf: '0;-0;-' }, bg);
        [[r.name, tone({ bd: 1, b: 1 }, bg)], [d.d, c], [AR_DAYS[dateFromYmd(d.d).getDay()], c], [d.i || '', c], [d.o || '', c], [hrs(d.w), h], [d.l || 0, g], [d.e || 0, g], [hrs(Math.min(60, d.ot || 0)), h], [hrs(Math.max(0, (d.ot || 0) - 60)), h], [d.s === 'leave' ? d.lt || 'إجازة' : d.s === 'holiday' ? d.h || ST.holiday : ST[d.s] || '', c], [n.join(' | '), tone({ bd: 1, sz: 9, c: C.mute }, bg)]]
          .forEach(function (x, i) { s.set(R, i + 1, x[0], x[1]); });
        R++;
      });
    });
    s.filter = 'A2:L' + (R - 1);
  }

  function attSheet(wb, rows) {
    const kind = function (r, t) { return r.list.filter(function (d) { return d.s === 'leave' && (d.lt || 'إجازة') === t; }).length; };
    const known = ['إجازة', 'مرض', 'بدون راتب', 'غياب بدون عذر'];
    const col = [['الموظف', 26, function (r) { return r.name; }], ['القسم', 15, function (r) { return r.dept; }], ['المسمى الوظيفي', 17, function (r) { return r.title || r.role; }], ['تاريخ التعيين', 13, function (r) { return r.hire; }], ['أيام الدوام', 10, function (r) { return r.w.workDays; }, 1], ['حضور', 9, function (r) { return r.w.present; }, 1], ['غياب', 9, function (r) { return r.w.absent; }, 1],
      ['إجازة', 9, function (r) { return kind(r, 'إجازة'); }, 1], ['مرضية', 9, function (r) { return kind(r, 'مرض'); }, 1], ['بدون راتب', 10, function (r) { return kind(r, 'بدون راتب'); }, 1], ['غياب بدون عذر', 11, function (r) { return kind(r, 'غياب بدون عذر'); }, 1], ['إجازة أخرى', 10, function (r) { return r.list.filter(function (d) { return d.s === 'leave' && known.indexOf(d.lt || 'إجازة') === -1; }).length; }, 1],
      ['زمنية وإجازات بالساعات', 13, function (r) { return hrs(r.list.reduce(function (a, d) { return a + (d.lm || 0); }, 0)); }, 2], ['دوام بالعطلة', 10, function (r) { return r.w.offWork; }, 1], ['عطل رسمية', 10, function (r) { return r.w.holidays; }, 1], ['أيام التأخير', 10, function (r) { return r.lateDays; }, 1], ['دقائق التأخير', 11, function (r) { return r.lateMin; }, 1], ['أيام الانصراف المبكر', 12, function (r) { return r.earlyDays; }, 1], ['دقائق الانصراف المبكر', 12, function (r) { return r.earlyMin; }, 1],
      ['ساعات العمل', 11, function (r) { return hrs(r.w.workMin); }, 2], ['إضافي · أول ساعة', 11, function (r) { return hrs(r.ot1); }, 2], ['إضافي · الباقي', 11, function (r) { return hrs(r.ot2); }, 2], ['أيام بدون انصراف', 11, function (r) { return r.w.noout + r.w.single; }, 1]];
    const s = wb.sheet('ملخص الحضور', { cols: col.map(function (c) { return c[1]; }), fr: [2, 1], tab: C.blue }), n = rows.length, T = n + 3;
    s.box(1, 1, 1, col.length, 'ملخص الحضور', { b: 1, sz: 14, c: C.white, bg: C.navy }); s.ht[1] = 30; s.ht[2] = 40; s.ht[T] = 26;
    col.forEach(function (c, i) {
      const l = H.xlCol(i), nf = c[3] === 2 ? H2 : c[3] ? '0;-0;-' : undefined; let t = 0;
      s.set(2, i + 1, c[0], HD2);
      rows.forEach(function (r, k) { const v = c[2](r); if (c[3]) t += v; s.set(k + 3, i + 1, v, tone({ bd: 1, al: c[3] || i === 3 ? 'center' : 'right', b: i === 0 ? 1 : 0, nf: nf }, alt(k))); });
      s.set(T, i + 1, i === 0 ? 'المجموع' : c[3] ? t : '', { b: 1, c: C.white, bg: C.navy, al: i ? 'center' : 'right', bd: 1, nf: nf }, c[3] ? 'SUM(' + l + '3:' + l + (T - 1) + ')' : undefined);
    });
    s.filter = 'A2:' + H.xlCol(col.length - 1) + (T - 1);
  }

  function issueSheet(wb, rows) {
    const s = wb.sheet('يحتاج مراجعة', { cols: [28, 28, 10, 70], fr: [2], tab: C.red });
    s.box(1, 1, 1, 4, 'يحتاج مراجعة', { b: 1, sz: 14, c: C.white, bg: C.navy }); s.ht[1] = 30; s.ht[2] = 26;
    ['الموظف', 'الخلل', 'العدد', 'الأيام'].forEach(function (x, i) { s.set(2, i + 1, x, HD2); });
    const today = getTodayDateStr(), pick = {
      gap: function (r) { const f = r.list.findIndex(function (d) { return d.i || d.o; }); return r.list.slice(0, f).filter(function (d) { return d.s === 'absent'; }); }, single: function (r) { return r.list.filter(function (d) { return d.x; }); }, noout: function (r) { return r.list.filter(function (d) { return d.d < today && d.i && !d.o && !d.x; }); }, noin: function (r) { return r.list.filter(function (d) { return d.o && !d.i; }); },
      late: function (r) { return r.list.filter(function (d) { return d.l && d.dl === undefined; }); }, longot: function (r) { return r.list.filter(function (d) { return d.ot >= 300; }); }
    };
    let R = 3;
    rows.forEach(function (r) {
      r.issues.forEach(function (x) {
        const bg = (X.ISS[x.k] || [''])[0] === 'bad' ? C.bad : '', dd = pick[x.k] ? pick[x.k](r).map(function (d) { return parseInt(d.d.slice(8), 10); }).join('، ') : '';
        s.set(R, 1, r.name, tone({ bd: 1, b: 1 }, bg)); s.set(R, 2, (X.ISS[x.k] || ['', x.k])[1], tone(TX, bg)); s.set(R, 3, x.n || '', tone(NM, bg)); s.set(R, 4, dd, tone({ bd: 1, wrap: 1 }, bg)); R++;
      });
    });
    rows.forEach(function (r) { if (r.note) { s.set(R, 1, r.name, { bd: 1, b: 1 }); s.set(R, 2, 'ملاحظة', TX); s.set(R, 3, '', NM); s.set(R, 4, r.note, { bd: 1, wrap: 1 }); R++; } });
    if (R === 3) s.box(3, 1, 3, 4, 'ما أكو', { bd: 1, al: 'center', bg: C.good });
    else s.filter = 'A2:D' + (R - 1);
  }

  window.payXlsx = function (all, month, money) {
    const wb = book(), rows = all.filter(function (r) { return r.tracked || r.base; }), att = rows.filter(function (r) { return r.tracked; }), by = function (a, b) { return a.name.localeCompare(b.name, 'ar'); };
    rows.sort(by); att.sort(by);
    const paid = rows.filter(function (r) { return r.base; });
    if (money && paid.length) {
      const seen = {}, names = paid.map(function (r) { const n = r.name; seen[n] = (seen[n] || 0) + 1; return seen[n] > 1 ? n + ' (' + r.u + ')' : n; });
      const dash = wb.sheet('Dashboard', { ltr: 1, grid: false, zoom: 80, tab: C.navy, one: 1, rh: 14.4, cols: [2.4, 14, 14, 2, 14, 14, 2, 14, 22.7, 3.7, 3.7, 26, 2, 14, 16.1, 2.4, 9.1, 18.3, 9.1] });
      const data = wb.sheet('Data', { ltr: 1, grid: false, tab: C.blue, fr: [2, 5], rh: 15, cols: [6, 46.4, 15, 15, 14, 16, 12, 12, 19, 15, 13, 13, 18.4, 16, 14.6] });
      const an = wb.sheet('Analytics', { ltr: 1, tab: C.teal, rh: 14.4, cols: [20, 36, 18, 16, 13, 9.1, 8, 36, 12, 16] });
      const k = dataSheet(data, paid, names);
      dashSheet(dash, paid, names, k, analyticsSheet(an, paid, names, k), month);
      punchSheet(wb, att); attSheet(wb, att); issueSheet(wb, rows);
    } else { attSheet(wb, att); punchSheet(wb, att); issueSheet(wb, att); }
    const url = URL.createObjectURL(H.xlZip(wb.files())), a = document.createElement('a');
    a.href = url; a.download = (money ? 'الرواتب_والحضور_' : 'تقرير_الحضور_') + month + '.xlsx';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  };
})();
