// ملفات الشركة — تنزل بس لمن يفتح الصفحة (loadFilesJs بالـindex.html).
// تعتمد على أدوات index.html: setPage, ic, esc, showToast, fetchWithTimeout, attPost, arDate, WEB_APP_URL, currentAdmin, IC.
(function () {
  'use strict';

  const css = document.createElement('style');
  css.textContent = [
    '.fl-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.fl-crumbs{display:flex;align-items:center;gap:4px;flex-wrap:wrap;flex:1 1 260px;min-width:0;font-size:14px;font-weight:700}',
    '.fl-crumbs button{border:0;background:none;font:inherit;color:var(--muted);padding:4px 6px;border-radius:8px;cursor:pointer}',
    '.fl-crumbs button:hover{background:var(--soft-2);color:var(--ink)}',
    '.fl-crumbs .cur{color:var(--ink);padding:4px 6px}',
    '.fl-crumbs .sep{color:var(--faint);display:inline-flex}',
    '.fl-bar .x-search{flex:0 1 300px;min-width:200px}',
    '.fl-row{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:12px;padding:10px 20px;border-bottom:1px solid var(--row-line)}',
    '.fl-row:last-child{border-bottom:0}',
    '.fl-row:hover{background:var(--field-bg)}',
    '.fl-row.open{background:var(--field-bg);border-bottom-color:transparent}',
    '.fl-ic{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-size:11.5px;font-weight:800;letter-spacing:.3px}',
    '.fl-ic.folder{background:var(--pine-tint);color:var(--pine-ink)}',
    '.fl-ic.bad{background:var(--bad-tint);color:var(--bad-fg)}',
    '.fl-ic.info{background:var(--info-tint);color:#2A4E9B}',
    '.fl-ic.good{background:var(--good-tint);color:var(--good-fg)}',
    '.fl-ic.warn{background:var(--warn-tint);color:var(--warn-fg)}',
    '.fl-ic.neutral{background:var(--neutral-tint);color:var(--neutral-fg)}',
    '.fl-main{border:0;background:none;font:inherit;color:inherit;text-align:right;padding:0;cursor:pointer;display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.fl-main b{font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.fl-main .x-small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}',
    '.fl-acts{display:flex;align-items:center;gap:6px}',
    '.fl-acts .icon-btn{width:38px;height:38px}',
    '.fl-more{padding:4px 20px 14px 20px;padding-inline-start:76px;background:var(--field-bg);border-bottom:1px solid var(--row-line);display:flex;flex-direction:column;gap:10px}',
    '.fl-more .row{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end}',
    '.fl-more .row .x-field{flex:1 1 220px}',
    '.fl-log{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}',
    '.fl-log div{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-bottom:1px solid var(--row-line);font-size:13px}',
    '.fl-log div:last-child{border-bottom:0}',
    '.fl-log .x-small{font-variant-numeric:tabular-nums}',
    '.fl-log .w{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.fl-log .w .x-small{overflow-wrap:anywhere}',
    '.fl-log .t{flex-shrink:0}',
    '.fl-lbar{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}',
    '.fl-lrange{display:grid;grid-template-columns:repeat(2,150px);gap:8px}',
    '.fl-lbar .x-chips{margin-inline-start:auto}',
    '.fl-ltools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:4px 20px 12px}',
    '.fl-ltools .x-search{flex:1 1 220px}',
    '.fl-lday{border-bottom:1px solid var(--line-3)}',
    '.fl-ldh{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;padding:8px 20px;background:var(--field-bg);font-size:12.5px}',
    '.fl-ldh span{margin-inline-start:auto;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}',
    '.fl-li{display:grid;grid-template-columns:56px minmax(120px,200px) minmax(0,1fr);align-items:center;gap:12px;padding:10px 20px;border-bottom:1px solid var(--row-line)}',
    '.fl-li:last-child{border-bottom:0}',
    '.fl-li .tm{font-family:var(--font-heading);font-size:16px;font-weight:800;font-variant-numeric:tabular-nums}',
    '.fl-li .who{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.fl-li .who b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.fl-li .who .x-small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.fl-li .tags{display:flex;flex-wrap:wrap;gap:5px;min-width:0}',
    '.fl-li .x-pill{display:inline-flex;align-items:center;gap:4px;max-width:100%}',
    '.fl-li .fn{font-weight:700;overflow-wrap:anywhere}',
    '.fl-card.drag{outline:2px dashed var(--accent);outline-offset:-6px}',
    '.fl-up{display:grid;grid-template-columns:minmax(0,1fr) 120px auto;align-items:center;gap:12px;padding:10px 20px;border-bottom:1px solid var(--row-line);font-size:13.5px;font-weight:700}',
    '.fl-up .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.fl-up .x-small{font-variant-numeric:tabular-nums}',
    '.fl-form{display:flex;flex-direction:column;gap:12px}',
    '.fl-viewer{position:fixed;inset:0;z-index:9000;background:var(--ground);display:flex;flex-direction:column}',
    '.fl-vh{display:flex;align-items:center;gap:10px;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top, 0px));background:#fff;border-bottom:1px solid var(--line)}',
    '.fl-vh .t{flex:1;min-width:0;display:flex;flex-direction:column}',
    '.fl-vh .t b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.fl-vb{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column}',
    '.fl-vb iframe{flex:1;width:100%;border:0;background:#fff}',
    '.fl-vb .img{flex:1;display:flex;align-items:center;justify-content:center;padding:16px}',
    '.fl-vb .img img{max-width:100%;max-height:100%;border-radius:12px;background:#fff}',
    '.fl-doc{background:#fff;max-width:840px;width:calc(100% - 24px);margin:16px auto;padding:40px 48px;border-radius:14px;border:1px solid var(--line);font-size:15px;line-height:1.8;color:var(--ink);overflow-wrap:anywhere}',
    '.fl-doc table{border-collapse:collapse;max-width:100%}',
    '.fl-doc td,.fl-doc th{border:1px solid var(--line-2);padding:4px 8px}',
    '.fl-doc img{max-width:100%;height:auto}',
    '.fl-doc pre{white-space:pre-wrap;font-family:inherit;margin:0}',
    '.fl-tabs{display:flex;gap:6px;padding:10px 14px 0;overflow-x:auto;flex-shrink:0}',
    '.fl-tabs .x-chip{flex-shrink:0}',
    '.fl-sheet{margin:10px 14px 14px;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:auto;flex:1;min-height:0}',
    '.fl-sheet table{border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}',
    '.fl-sheet td{border:1px solid var(--line-3);padding:5px 10px;white-space:nowrap;max-width:420px;overflow:hidden;text-overflow:ellipsis}',
    '.fl-sheet tr:first-child td{background:var(--soft-2);font-weight:700;position:sticky;top:0}',
    '.fl-none{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center}',
    '@media (max-width:760px){',
    '.fl-bar .x-search{flex:1 1 100%}',
    '.fl-row{padding:10px 14px;gap:10px}',
    '.fl-acts .icon-btn{width:36px;height:36px}',
    '.fl-more{padding:4px 14px 14px}',
    '.fl-up{grid-template-columns:minmax(0,1fr) 80px auto;padding:10px 14px}',
    '.fl-doc{padding:22px 18px;font-size:14.5px}',
    '.fl-lrange{grid-template-columns:1fr 1fr;width:100%}',
    '.fl-lbar .x-chips{margin:0}',
    '.fl-ltools{padding:4px 14px 12px}',
    '.fl-ldh{padding:8px 14px}',
    '.fl-li{grid-template-columns:48px minmax(0,1fr);row-gap:6px;padding:10px 14px}',
    '.fl-li .tags{grid-column:1/-1}',
    '}'
  ].join('');
  document.head.appendChild(css);

  if (!IC.folder) IC.folder = '<path d="M3.5 7.5a2 2 0 012-2h4l2 2.2h7a2 2 0 012 2V17a2 2 0 01-2 2h-13a2 2 0 01-2-2V7.5z" stroke-width="1.8" stroke-linejoin="round"></path>';
  IC.upload = '<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5 19h14" stroke-width="1.9" stroke-linecap="round"></path>';
  IC.more = '<circle cx="5.5" cy="12" r="1.6" fill="currentColor"></circle><circle cx="12" cy="12" r="1.6" fill="currentColor"></circle><circle cx="18.5" cy="12" r="1.6" fill="currentColor"></circle>';
  if (!IC.laptop) IC.laptop = '<rect x="4" y="5" width="16" height="11" rx="1.8" stroke-width="1.8"></rect><path d="M2.5 19h19" stroke-width="1.8" stroke-linecap="round"></path>';
  IC.folderPlus = '<path d="M3.5 7.5a2 2 0 012-2h4l2 2.2h7a2 2 0 012 2V17a2 2 0 01-2 2h-13a2 2 0 01-2-2V7.5z" stroke-width="1.8" stroke-linejoin="round"></path><path d="M12 11v5M9.5 13.5h5" stroke-width="1.8" stroke-linecap="round"></path>';

  const LIBS = {
    mammoth: 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js',
    xlsx: 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'
  };
  const libP = {};
  function loadLib(name) {
    if (!libP[name]) {
      libP[name] = new Promise(function (ok, no) {
        const s = document.createElement('script');
        s.src = LIBS[name];
        s.onload = ok;
        s.onerror = function () { libP[name] = null; no(); };
        document.head.appendChild(s);
      });
    }
    return libP[name];
  }
  function flGet(q) {
    return fetchWithTimeout(WEB_APP_URL + '?action=' + q + '&username=' + encodeURIComponent((currentAdmin && currentAdmin.username) || '')).then(function (r) { return r.json(); });
  }
  function errText(code) {
    return { unauthorized: 'ما عندك صلاحية', missing: 'البيانات ناقصة', not_found: 'غير موجود', not_empty: 'المجلد مو فارغ', name_taken: 'الاسم موجود', too_large: 'الملف أكبر من 50 ميغا', no_storage: 'التخزين مو مفعّل' }[code] || 'حدث خطأ، حاول مرة ثانية';
  }
  function fmtSize(b) {
    b = Number(b) || 0;
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return Math.round(b / 1024) + ' KB';
    return (b / 1024 / 1024).toFixed(b < 10 * 1024 * 1024 ? 1 : 0) + ' MB';
  }
  function extOf(name) { const m = String(name || '').match(/\.([A-Za-z0-9]{1,6})$/); return m ? m[1].toLowerCase() : ''; }
  function kindOf(name) {
    const e = extOf(name);
    if (e === 'pdf') return { k: 'pdf', l: 'PDF', t: 'bad' };
    if (e === 'docx') return { k: 'docx', l: 'DOC', t: 'info' };
    if (e === 'doc') return { k: 'other', l: 'DOC', t: 'info' };
    if (e === 'xlsx' || e === 'xls' || e === 'xlsm') return { k: 'sheet', l: 'XLS', t: 'good' };
    if (e === 'csv') return { k: 'sheet', l: 'CSV', t: 'good' };
    if (['png', 'jpg', 'jpeg', 'gif', 'webp'].indexOf(e) !== -1) return { k: 'image', l: 'IMG', t: 'warn' };
    if (e === 'txt') return { k: 'text', l: 'TXT', t: 'neutral' };
    return { k: 'other', l: (e || 'FILE').slice(0, 4).toUpperCase(), t: 'neutral' };
  }
  // تنظيف HTML الناتج من Word/Excel قبل عرضه: لا سكربتات ولا أحداث ولا روابط javascript:
  function clean(root) {
    root.querySelectorAll('script,iframe,object,embed,style,link,meta,base,form').forEach(function (x) { x.remove(); });
    root.querySelectorAll('*').forEach(function (el) {
      Array.prototype.slice.call(el.attributes).forEach(function (a) {
        const n = a.name.toLowerCase(), v = String(a.value || '').trim().toLowerCase();
        if (n.indexOf('on') === 0) el.removeAttribute(a.name);
        else if ((n === 'href' || n === 'src' || n === 'xlink:href') && !/^(https?:|mailto:|#|data:image\/)/.test(v)) el.removeAttribute(a.name);
      });
      if (el.tagName === 'A') { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
    });
    return root;
  }
  function nItems(n) { return !n ? 'فارغ' : n === 1 ? 'عنصر واحد' : n === 2 ? 'عنصرين' : n <= 10 ? n + ' عناصر' : n + ' عنصر'; }
  function sz(b) { return '<bdi dir="ltr">' + fmtSize(b) + '</bdi>'; }
  function when(iso) { if (!iso) return ''; const d = new Date(iso); return isNaN(d) ? '' : arDate(d, false) + ' ' + d.getFullYear(); }

  // ═════════════ الصفحة ═════════════
  let fl = { folder: '', data: null, q: '', open: '', panel: '', form: null, uploads: [], log: null, seq: 0 };

  window.buildFilesPage = function () {
    fl = { folder: '', data: null, q: '', open: '', panel: '', form: null, uploads: [], log: null, seq: 0 };
    document.getElementById('adminContent').innerHTML =
      '<div class="fl-bar"><nav class="fl-crumbs" id="flCrumbs" aria-label="المسار"></nav>' +
      '<div class="x-search">' + ic('search', 18) + '<input type="search" id="flQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="flSearch(this.value)"></div></div>' +
      '<div id="flForm"></div>' +
      '<section class="x-card flush fl-card" id="flCard" aria-label="الملفات"><div id="flUploads"></div><div id="flList"><div class="x-loading">جارٍ التحميل...</div></div></section>' +
      '<input type="file" id="flInput" multiple hidden onchange="flPicked(this)">';
    const card = document.getElementById('flCard');
    card.addEventListener('dragover', function (e) { if (fl.data && fl.data.manage && fl.folder) { e.preventDefault(); card.classList.add('drag'); } });
    card.addEventListener('dragleave', function () { card.classList.remove('drag'); });
    card.addEventListener('drop', function (e) {
      card.classList.remove('drag');
      if (!(fl.data && fl.data.manage && fl.folder)) return;
      e.preventDefault();
      flUpload(Array.prototype.slice.call(e.dataTransfer.files || []));
    });
    setPage('ملفات الشركة', '');
    flLoad();
  };
  function flHeader() {
    const d = fl.data;
    const acts = [];
    if (d && d.manage && !fl.q) {
      acts.push('<button type="button" class="x-btn ghost" onclick="flNewFolder()">' + ic('folderPlus', 18) + '<span class="desk-only">مجلد جديد</span></button>');
      if (fl.folder) acts.push('<button type="button" class="x-btn" onclick="document.getElementById(\'flInput\').click()">' + ic('upload', 18) + '<span class="desk-only">رفع ملف</span></button>');
    }
    if (flMgr()) acts.unshift('<button type="button" class="x-btn ghost" onclick="flLogOpen()">' + ic('list', 18) + '<span class="desk-only">السجل</span></button>');
    setPage('ملفات الشركة', '', acts.join(''));
  }
  function flMgr() { return typeof isManagement === 'function' && isManagement(); }
  function flLoad() {
    const seq = ++fl.seq;
    const q = fl.q, folder = fl.folder;
    const list = document.getElementById('flList');
    if (list && !fl.data) list.innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    flGet('filesList&folder=' + encodeURIComponent(folder) + (q ? '&q=' + encodeURIComponent(q) : '')).then(function (d) {
      if (seq !== fl.seq || !document.getElementById('flList')) return;
      if (d.result !== 'success') {
        if (d.error === 'not_found' && fl.folder) { fl.folder = ''; flLoad(); return; }
        document.getElementById('flList').innerHTML = '<div class="x-alert bad" style="margin:14px;">' + errText(d.error) + '</div>';
        return;
      }
      fl.data = d;
      flRender();
    }).catch(function () { if (seq === fl.seq && document.getElementById('flList')) document.getElementById('flList').innerHTML = '<div class="x-alert bad" style="margin:14px;">تعذّر الاتصال بالخادم</div>'; });
  }
  function flRender() {
    const d = fl.data;
    flHeader();
    const crumbs = ['<button type="button" onclick="flOpen(\'\')">الملفات</button>'];
    if (fl.q) crumbs.push('<span class="sep">' + ic('chevL', 14) + '</span><span class="cur">نتائج البحث</span>');
    else (d.path || []).forEach(function (p, i) {
      crumbs.push('<span class="sep">' + ic('chevL', 14) + '</span>' + (i === d.path.length - 1 ? '<span class="cur">' + esc(p.name) + '</span>' : '<button type="button" onclick="flOpen(\'' + esc(p.id) + '\')">' + esc(p.name) + '</button>'));
    });
    if (!fl.q && !fl.folder) crumbs[0] = '<span class="cur">الملفات</span>';
    document.getElementById('flCrumbs').innerHTML = crumbs.join('');
    const rows = (d.folders || []).map(folderRow).concat((d.files || []).map(fileRow));
    document.getElementById('flList').innerHTML = rows.length ? rows.join('') : '<div class="x-empty plain">' + (fl.q ? 'ما أكو نتائج' : fl.folder ? 'المجلد فارغ' : 'ما أكو ملفات') + '</div>';
    renderForm();
    renderUploads();
  }
  function folderRow(f) {
    const id = esc(f.id);
    return '<div class="fl-row"><span class="fl-ic folder">' + ic('folder', 22) + '</span>' +
      '<button type="button" class="fl-main" onclick="flOpen(\'' + id + '\')"><b>' + esc(f.name) + '</b><span class="x-small">' + nItems(f.items) + (f.size ? ' · ' + sz(f.size) : '') + '</span></button>' +
      '<span class="fl-acts">' +
      (fl.data.manage ? '<button type="button" class="icon-btn" aria-label="تعديل ' + esc(f.name) + '" onclick="flEditFolder(\'' + id + '\')">' + ic('sliders', 16) + '</button>' : '') + '</span></div>';
  }
  function fileRow(f) {
    const k = kindOf(f.name), id = esc(f.id);
    const open = fl.open === f.id;
    const sub = [sz(f.size), esc(when(f.at)), esc(f.path || f.by)].filter(Boolean).join(' · ');
    return '<div class="fl-row' + (open ? ' open' : '') + '"><span class="fl-ic ' + k.t + '">' + k.l + '</span>' +
      '<button type="button" class="fl-main" onclick="flView(\'' + id + '\')"><b>' + esc(f.name) + '</b><span class="x-small">' + sub + '</span></button>' +
      '<span class="fl-acts"><button type="button" class="icon-btn" aria-label="تحميل ' + esc(f.name) + '" onclick="flDownload(\'' + id + '\', this)">' + ic('download', 17) + '</button>' +
      (fl.data.manage && !fl.q ? '<button type="button" class="icon-btn" aria-label="خيارات ' + esc(f.name) + '" aria-expanded="' + open + '" onclick="flMore(\'' + id + '\')">' + ic('more', 17) + '</button>' : '') + '</span></div>' +
      (open ? '<div class="fl-more">' + morePanel(f) + '</div>' : '');
  }
  function morePanel(f) {
    const id = esc(f.id);
    const seg = '<div class="x-seg" role="tablist">' + [['rename', 'إعادة تسمية'], ['log', 'السجل'], ['delete', 'حذف']].map(function (p) {
      const on = fl.panel === p[0];
      return '<button type="button" role="tab" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="flPanel(\'' + p[0] + '\')">' + p[1] + '</button>';
    }).join('') + '</div>';
    let body = '';
    if (fl.panel === 'rename') {
      body = '<div class="row"><div class="x-field"><label for="flRn">الاسم</label><input type="text" id="flRn" class="x-input sm" maxlength="150" value="' + esc(f.name) + '"></div>' +
        '<button type="button" class="x-btn sm" style="height:42px;" onclick="flRename(\'' + id + '\', this)">حفظ</button></div>';
    } else if (fl.panel === 'log') {
      body = fl.log === null ? '<div class="x-loading">جارٍ التحميل...</div>' : !fl.log.length ? '<div class="x-empty plain">ما أكو سجل</div>' :
        '<div class="fl-log">' + fl.log.map(function (l) {
          const dev = [l.device ? esc(l.device) : '', l.ip ? '<bdi dir="ltr">' + esc(l.ip) + '</bdi>' : ''].filter(Boolean).join(' · ');
          return '<div><span class="w"><span><b>' + esc(l.name) + '</b> · ' + esc(l.op) + '</span>' + (dev ? '<span class="x-small">' + dev + '</span>' : '') + '</span><span class="x-small t">' + esc(when(l.at)) + ' <bdi dir="ltr">' + esc(l.at ? new Date(l.at).toTimeString().slice(0, 5) : '') + '</bdi></span></div>';
        }).join('') + '</div>';
    } else if (fl.panel === 'delete') {
      body = '<div class="x-alert bad" role="alertdialog" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="x-grow" style="font-weight:600;">حذف «' + esc(f.name) + '» نهائيًا؟</span>' +
        '<button type="button" class="x-btn danger sm" onclick="flDelete(\'' + id + '\', this)">حذف</button><button type="button" class="x-btn ghost sm" onclick="flMore(\'' + id + '\')">إلغاء</button></div>';
    }
    return seg + body;
  }
  // ═════════════ سجل الملفات (الإدارة): كل رفع/عرض/تحميل/تعديل/حذف — ملفات الشركة والموظفين والمتقدمين والمرفقات والسير ═════════════
  const FLL_OPS = [['all', 'الكل', ''], ['رفع', 'رفع', 'good'], ['تحميل', 'تحميل', 'info'], ['عرض', 'عرض', 'neutral'], ['تعديل', 'تعديل', 'warn'], ['حذف', 'حذف', 'bad']];
  const FLL_IC = { 'رفع': 'upload', 'تحميل': 'download', 'عرض': 'eye', 'تعديل': 'pen', 'حذف': 'trash' };
  let fll = { from: '', to: '', data: null, q: '', op: 'all', seq: 0, back: '' };
  function ymdOf(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function ymdAdd(ymd, n) { const p = ymd.split('-'); const d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return ymdOf(d); }
  function shortYmd(ymd) { const p = ymd.split('-'); return (+p[2]) + ' ' + AR_MONTHS[+p[1] - 1]; }
  window.flLogOpen = function () {
    if (!IC.pen) IC.pen = '<path d="M4 20h4L19 9l-4-4L4 16v4z" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.5 6.5l4 4" stroke-width="1.8"/>';
    const today = ymdOf(new Date());
    fll = { from: today.slice(0, 8) + '01', to: today, data: null, q: '', op: 'all', seq: fll.seq + 1, back: fl.folder };
    setPage('سجل الملفات', '', '<button type="button" class="x-btn ghost" onclick="flLogClose()">' + ic('folder', 18) + '<span class="desk-only">الملفات</span></button>');
    document.getElementById('adminContent').innerHTML =
      '<div class="fl-lbar"><div class="fl-lrange"><div class="x-field"><label for="flLFrom">من</label><input type="date" id="flLFrom" class="x-input sm"></div>' +
      '<div class="x-field"><label for="flLTo">إلى</label><input type="date" id="flLTo" class="x-input sm"></div></div><div class="x-chips" id="flLQuick"></div></div>' +
      '<div class="x-grid x-g4" id="flLKpis"></div>' +
      '<section class="x-card flush" aria-labelledby="flLT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="flLT">العمليات</h2><span class="meta" id="flLMeta"></span></div>' +
      '<div class="fl-ltools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="flLQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="flLSearch(this.value)"></div><div class="x-chips" id="flLChips"></div></div>' +
      '<div id="flLBody"></div></section>';
    const f = document.getElementById('flLFrom'), t = document.getElementById('flLTo');
    f.value = fll.from; t.value = fll.to; f.max = today; t.max = today;
    f.onchange = t.onchange = function () { fll.from = f.value || fll.from; fll.to = t.value || fll.to; flLLoad(); };
    flLLoad();
  };
  window.flLogClose = function () { const back = fll.back; window.buildFilesPage(); if (back) window.flOpen(back); };
  window.flLQuick = function (k) {
    const today = ymdOf(new Date());
    if (k === 'month') { fll.from = today.slice(0, 8) + '01'; fll.to = today; }
    else if (k === 'prev') { const last = ymdAdd(today.slice(0, 8) + '01', -1); fll.from = last.slice(0, 8) + '01'; fll.to = last; }
    else { fll.from = ymdAdd(today, -6); fll.to = today; }
    document.getElementById('flLFrom').value = fll.from; document.getElementById('flLTo').value = fll.to;
    flLLoad();
  };
  window.flLSearch = function (v) { fll.q = String(v || '').trim(); flLRender(); };
  window.flLSetOp = function (k) { fll.op = k; flLRender(); };
  function flLQuickKey() {
    const today = ymdOf(new Date()), last = ymdAdd(today.slice(0, 8) + '01', -1);
    if (fll.to === today && fll.from === today.slice(0, 8) + '01') return 'month';
    if (fll.from === last.slice(0, 8) + '01' && fll.to === last) return 'prev';
    if (fll.to === today && fll.from === ymdAdd(today, -6)) return 'week';
    return '';
  }
  function flLLoad() {
    const qk = flLQuickKey();
    document.getElementById('flLQuick').innerHTML = [['month', 'هذا الشهر'], ['prev', 'الشهر الماضي'], ['week', 'آخر 7 أيام']].map(function (x) {
      const on = qk === x[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="flLQuick(\'' + x[0] + '\')">' + x[1] + '</button>';
    }).join('');
    const body = document.getElementById('flLBody');
    document.getElementById('flLKpis').innerHTML = '';
    document.getElementById('flLChips').innerHTML = '';
    document.getElementById('flLMeta').textContent = shortYmd(fll.from) + ' – ' + shortYmd(fll.to);
    if (fll.from > fll.to) { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">تاريخ "من" بعد "إلى"</div>'; return; }
    body.innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    const seq = ++fll.seq;
    flGet('fileLogAll&from=' + fll.from + '&to=' + fll.to).then(function (d) {
      if (seq !== fll.seq || !document.getElementById('flLBody')) return;
      if (d.result !== 'success') { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">' + (d.error === 'range' ? 'أقصى مدة 93 يوم' : errText(d.error)) + '</div>'; return; }
      fll.data = d;
      flLRender();
    }).catch(function () { if (seq === fll.seq && document.getElementById('flLBody')) body.innerHTML = '<div class="x-alert bad" style="margin:14px;">تعذّر الاتصال بالخادم</div>'; });
  }
  function flLRows() {
    const q = fll.q.toLowerCase();
    return ((fll.data && fll.data.rows) || []).filter(function (r) {
      return (fll.op === 'all' || r.op === fll.op) && (!q || [r.name, r.user, r.fileName, r.place, r.device, r.ip].join(' ').toLowerCase().indexOf(q) !== -1);
    });
  }
  function flLRender() {
    if (!fll.data || !document.getElementById('flLBody')) return;
    const all = fll.data.rows || [];
    const rows = flLRows();
    const n = function (o) { return all.filter(function (r) { return o === 'all' || r.op === o; }).length; };
    const k = function (l, v, tone) { return '<div class="x-kpi' + (tone && v ? ' ' + tone : '') + '"><span class="l">' + l + '</span><span class="n">' + v + '</span></div>'; };
    document.getElementById('flLKpis').innerHTML = k('رفع', n('رفع'), 'good') + k('تحميل', n('تحميل'), '') + k('عرض', n('عرض'), '') + k('حذف', n('حذف'), 'bad');
    document.getElementById('flLChips').innerHTML = FLL_OPS.map(function (f) {
      const on = fll.op === f[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="flLSetOp(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n(f[0]) + '</span></button>';
    }).join('');
    const who = {};
    all.forEach(function (r) { who[r.name || r.user] = 1; });
    document.getElementById('flLMeta').textContent = shortYmd(fll.from) + ' – ' + shortYmd(fll.to) + ' · ' + all.length + ' عملية · ' + Object.keys(who).length + ' شخص' + (fll.data.more ? ' · أحدث ' + all.length : '');
    if (!rows.length) { document.getElementById('flLBody').innerHTML = '<div class="x-empty plain">ما أكو عمليات</div>'; return; }
    let html = '', cur = '';
    rows.forEach(function (r) {
      if (r.ymd !== cur) {
        if (cur) html += '</div>';
        cur = r.ymd;
        const cnt = rows.filter(function (x) { return x.ymd === cur; }).length;
        html += '<div class="fl-lday"><div class="fl-ldh"><b>' + esc(arDate(dateFromYmd(cur), true)) + '</b><span>' + cnt + '</span></div>';
      }
      const tone = (FLL_OPS.filter(function (o) { return o[0] === r.op; })[0] || [])[2] || 'neutral';
      const mob = /iPhone|iPad|Android/.test(r.device);
      const tags = ['<span class="x-pill ' + tone + '">' + ic(FLL_IC[r.op] || 'doc', 12) + esc(r.op) + '</span>', '<span class="x-pill outline fn">' + esc(r.fileName || '—') + '</span>'];
      if (r.device) tags.push('<span class="x-pill outline">' + ic(mob ? 'phone' : 'laptop', 12) + esc(r.device) + '</span>');
      if (r.ip) tags.push('<span class="x-pill outline"><bdi dir="ltr">' + esc(r.ip) + '</bdi></span>');
      html += '<div class="fl-li"><span class="tm"><bdi dir="ltr">' + esc(r.hm) + '</bdi></span>' +
        '<span class="who"><b>' + esc(r.name) + '</b><span class="x-small">' + esc(r.place) + '</span></span>' +
        '<span class="tags">' + tags.join('') + '</span></div>';
    });
    document.getElementById('flLBody').innerHTML = html + '</div>';
  }

  window.flOpen = function (id) { fl.folder = String(id || ''); fl.q = ''; fl.open = ''; fl.form = null; const q = document.getElementById('flQ'); if (q) q.value = ''; fl.data = null; flLoad(); };
  let flSearchT = null;
  window.flSearch = function (v) {
    clearTimeout(flSearchT);
    flSearchT = setTimeout(function () { fl.q = String(v || '').trim(); fl.open = ''; flLoad(); }, 300);
  };
  window.flMore = function (id) { fl.open = fl.open === id ? '' : id; fl.panel = ''; fl.log = null; flRender(); };
  window.flPanel = function (p) {
    fl.panel = fl.panel === p ? '' : p;
    if (fl.panel === 'log') {
      fl.log = null;
      const id = fl.open;
      flGet('fileLog&id=' + encodeURIComponent(id)).then(function (d) { if (fl.open === id) { fl.log = d.result === 'success' ? d.log || [] : []; flRender(); } }).catch(function () { fl.log = []; flRender(); });
    }
    flRender();
    if (fl.panel === 'rename') { const el = document.getElementById('flRn'); if (el) { el.focus(); el.select(); } }
  };
  function post(fields, okMsg, btn) {
    if (btn) btn.disabled = true;
    return attPost(fields).then(function (d) {
      if (btn) btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return false; }
      if (okMsg) showToast(okMsg, 'success');
      return true;
    }).catch(function () { if (btn) btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); return false; });
  }
  window.flRename = function (id, btn) {
    const name = document.getElementById('flRn').value.trim();
    if (!name) return;
    post({ action: 'fileRename', id: id, name: name }, 'انحفظ', btn).then(function (ok) { if (ok) { fl.open = ''; flLoad(); } });
  };
  window.flDelete = function (id, btn) {
    post({ action: 'fileDelete', id: id }, 'انحذف', btn).then(function (ok) { if (ok) { fl.open = ''; flLoad(); } });
  };

  // ── مجلد جديد / تعديل مجلد ──
  window.flNewFolder = function () { fl.form = { id: '', name: '' }; renderForm(true); };
  window.flEditFolder = function (id) {
    const f = (fl.data.folders || []).find(function (x) { return x.id === id; });
    if (!f) return;
    fl.form = { id: f.id, name: f.name };
    renderForm(true);
  };
  function renderForm(focus) {
    const box = document.getElementById('flForm');
    if (!box) return;
    const f = fl.form;
    if (!f) { box.innerHTML = ''; return; }
    box.innerHTML = '<section class="x-card fl-form" aria-labelledby="flFormT"><div class="x-between"><h2 class="x-h2" id="flFormT">' + (f.id ? 'تعديل المجلد' : 'مجلد جديد') + '</h2>' +
      '<button type="button" class="icon-btn" style="width:38px;height:38px;" aria-label="إغلاق" onclick="flCloseForm()">' + ic('x', 16) + '</button></div>' +
      '<div class="x-field"><label for="flFName">اسم المجلد</label><input type="text" id="flFName" class="x-input" maxlength="80" value="' + esc(f.name) + '" oninput="fl_setName(this.value)"></div>' +
      '<div class="x-row-flex" style="gap:8px;"><button type="button" class="x-btn" id="flFSave" onclick="flSaveFolder()">' + ic('check', 18) + 'حفظ</button>' +
      (f.id ? '<button type="button" class="x-btn ghost danger" onclick="flDeleteFolder(this)">' + ic('trash', 16) + 'حذف المجلد</button>' : '') + '</div></section>';
    if (focus) { const el = document.getElementById('flFName'); if (el) el.focus(); box.scrollIntoView && box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  window.fl_setName = function (v) { if (fl.form) fl.form.name = v; };
  window.flCloseForm = function () { fl.form = null; renderForm(); };
  window.flSaveFolder = function () {
    const f = fl.form;
    f.name = document.getElementById('flFName').value.trim();
    if (!f.name) { showToast('اكتب اسم المجلد', 'error'); return; }
    post({ action: 'fileFolderSave', id: f.id, name: f.name, parent: f.id ? '' : fl.folder }, 'انحفظ', document.getElementById('flFSave')).then(function (ok) {
      if (ok) { fl.form = null; flLoad(); }
    });
  };
  window.flDeleteFolder = function (btn) {
    const f = fl.form;
    if (!f || !f.id || !confirm('حذف مجلد «' + f.name + '»؟')) return;
    post({ action: 'fileFolderDelete', id: f.id }, 'انحذف', btn).then(function (ok) { if (ok) { fl.form = null; flLoad(); } });
  };

  // ── الرفع (مع نسبة التقدّم) ──
  window.flPicked = function (input) { const files = Array.prototype.slice.call(input.files || []); input.value = ''; flUpload(files); };
  function flUpload(files) {
    if (!files.length || !fl.folder) return;
    const folder = fl.folder;
    files.forEach(function (file) {
      const u = { id: Math.random().toString(36).slice(2), name: file.name, pct: 0, err: '' };
      if (file.size > 50 * 1024 * 1024) u.err = errText('too_large');
      fl.uploads.push(u);
      renderUploads();
      if (u.err) return;
      const body = new FormData();
      body.append('action', 'fileUpload');
      body.append('username', currentAdmin.username);
      body.append('password', currentAdmin.pass);
      body.append('folder', folder);
      body.append('name', file.name);
      body.append('file', file, file.name);
      const x = new XMLHttpRequest();
      x.open('POST', WEB_APP_URL);
      x.upload.onprogress = function (e) { if (e.lengthComputable) { u.pct = Math.round(e.loaded / e.total * 100); renderUploads(); } };
      x.onload = function () {
        let d = {};
        try { d = JSON.parse(x.responseText); } catch (e) {}
        if (d.result === 'success') {
          fl.uploads = fl.uploads.filter(function (y) { return y !== u; });
          if (fl.folder === folder) flLoad();
          renderUploads();
          showToast('انرفع ' + file.name, 'success');
        } else { u.err = errText(d.error); renderUploads(); }
      };
      x.onerror = function () { u.err = 'تعذّر الاتصال بالخادم'; renderUploads(); };
      x.send(body);
    });
  }
  function renderUploads() {
    const box = document.getElementById('flUploads');
    if (!box) return;
    box.innerHTML = fl.uploads.map(function (u) {
      return '<div class="fl-up"><span class="nm">' + esc(u.name) + '</span>' +
        (u.err ? '<span class="x-pill bad">' + esc(u.err) + '</span>' : '<span class="x-bar"><span style="width:' + u.pct + '%"></span></span>') +
        (u.err ? '<button type="button" class="icon-btn" style="width:32px;height:32px;" aria-label="إغلاق" onclick="flDropUp(\'' + u.id + '\')">' + ic('x', 14) + '</button>' : '<span class="x-small">' + u.pct + '%</span>') + '</div>';
    }).join('');
  }
  window.flDropUp = function (id) { fl.uploads = fl.uploads.filter(function (u) { return u.id !== id; }); renderUploads(); };

  // ── العرض والتحميل ──
  function link(id, mode) {
    return flGet('fileLink&id=' + encodeURIComponent(id) + '&mode=' + mode).then(function (d) { if (d.result !== 'success') throw d.error || 'x'; return d; });
  }
  let vLink = null;
  function dl(getLink, btn) {
    if (btn) btn.disabled = true;
    getLink('d').then(function (d) {
      if (btn) btn.disabled = false;
      const a = document.createElement('a');
      a.href = d.url;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }).catch(function (e) { if (btn) btn.disabled = false; showToast(errText(e), 'error'); });
  }
  window.flDownload = function (id, btn) { dl(function (m) { return link(id, m); }, btn); };
  window.flVDl = function (btn) { if (vLink) dl(vLink, btn); };
  function findFile(id) { return ((fl.data && fl.data.files) || []).find(function (f) { return f.id === id; }) || { id: id, name: '' }; }
  window.flView = function (id) { window.flViewer(findFile(id), function (m) { return link(id, m); }); };
  // عارض عام: f {name, size} · getLink(mode) يرجع وعد بـ {url}
  window.flViewer = function (f, getLink) {
    vLink = getLink;
    const k = kindOf(f.name);
    const ov = document.createElement('div');
    ov.className = 'fl-viewer';
    ov.id = 'flViewer';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', f.name);
    ov.innerHTML = '<div class="fl-vh"><button type="button" class="icon-btn" style="width:40px;height:40px;" aria-label="إغلاق" onclick="flCloseView()">' + ic('x', 18) + '</button>' +
      '<span class="fl-ic ' + k.t + '" style="width:38px;height:38px;">' + k.l + '</span>' +
      '<span class="t"><b>' + esc(f.name) + '</b><span class="x-small">' + (f.size ? sz(f.size) : '') + '</span></span>' +
      '<a class="x-btn ghost sm" id="flVOpen" target="_blank" rel="noopener" style="display:none;">' + ic('fullscreen', 15) + '<span class="desk-only">فتح</span></a>' +
      '<button type="button" class="x-btn sm" onclick="flVDl(this)">' + ic('download', 15) + '<span class="desk-only">تحميل</span></button></div>' +
      '<div class="fl-vb" id="flVB"><div class="x-loading" style="margin:auto;">جارٍ التحميل...</div></div>';
    document.body.appendChild(ov);
    document.addEventListener('keydown', escClose);
    const vb = document.getElementById('flVB');
    const none = function (msg) { vb.innerHTML = '<div class="fl-none"><span class="fl-ic ' + k.t + '" style="width:64px;height:64px;font-size:15px;">' + k.l + '</span><b>' + esc(msg || f.name) + '</b>' +
      '<button type="button" class="x-btn" onclick="flVDl(this)">' + ic('download', 17) + 'تحميل</button></div>'; };
    if (k.k === 'other') { none(); return; }
    getLink('v').then(function (d) {
      if (!document.getElementById('flVB')) return;
      const op = document.getElementById('flVOpen');
      if (k.k === 'pdf') {
        op.href = d.url; op.style.display = '';
        vb.innerHTML = '<iframe title="' + esc(f.name) + '" src="' + esc(d.url) + '"></iframe>';
        return;
      }
      if (k.k === 'image') { vb.innerHTML = '<div class="img"><img alt="' + esc(f.name) + '" src="' + esc(d.url) + '"></div>'; return; }
      return fetch(d.url).then(function (r) { if (!r.ok) throw 0; return k.k === 'text' ? r.text() : r.arrayBuffer(); }).then(function (data) {
        if (!document.getElementById('flVB')) return;
        if (k.k === 'text') { vb.innerHTML = '<div class="fl-doc"><pre></pre></div>'; vb.querySelector('pre').textContent = data; return; }
        if (k.k === 'docx') {
          return loadLib('mammoth').then(function () { return window.mammoth.convertToHtml({ arrayBuffer: data }); }).then(function (res) {
            const doc = document.createElement('div');
            doc.className = 'fl-doc';
            doc.setAttribute('dir', 'auto');
            const tpl = document.createElement('template');
            tpl.innerHTML = res.value || '';
            doc.appendChild(clean(tpl.content));
            vb.innerHTML = '';
            vb.appendChild(doc);
          });
        }
        if (k.k === 'sheet') {
          return loadLib('xlsx').then(function () {
            const wb = window.XLSX.read(data, { type: 'array' });
            showSheet(wb, 0);
          });
        }
      });
    }).catch(function () { if (document.getElementById('flVB')) none('تعذّر العرض'); });
  };
  function showSheet(wb, i) {
    const vb = document.getElementById('flVB');
    if (!vb) return;
    const names = wb.SheetNames || [];
    const tabs = names.length > 1 ? '<div class="fl-tabs" role="tablist">' + names.map(function (n, j) {
      return '<button type="button" role="tab" class="x-chip' + (j === i ? ' on' : '') + '" aria-selected="' + (j === i) + '" data-i="' + j + '">' + esc(n) + '</button>';
    }).join('') + '</div>' : '';
    const ws = wb.Sheets[names[i]];
    let html = '';
    try { html = window.XLSX.utils.sheet_to_html(ws, { header: '', footer: '' }); } catch (e) { html = ''; }
    vb.innerHTML = tabs + '<div class="fl-sheet" dir="auto"></div>';
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    vb.querySelector('.fl-sheet').appendChild(clean(tpl.content));
    vb.querySelectorAll('.fl-tabs button').forEach(function (b) { b.onclick = function () { showSheet(wb, parseInt(b.getAttribute('data-i'), 10)); }; });
  }
  function escClose(e) { if (e.key === 'Escape') window.flCloseView(); }
  window.flCloseView = function () {
    const ov = document.getElementById('flViewer');
    if (ov) ov.remove();
    vLink = null;
    document.removeEventListener('keydown', escClose);
  };
})();
