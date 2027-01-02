// صفحات الموارد البشرية — تنزل بس لمن يفتحها (loadHrJs بالـindex.html).
// تعتمد على أدوات index.html: setPage, ic, esc, showToast, fetchWithTimeout, attPost, arDate, getTodayDateStr, fmtDistance.
(function () {
  'use strict';

  const css = document.createElement('style');
  css.textContent = [
    '.ab-bar{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}',
    '.ab-bar .ab-date{width:170px}',
    '.ab-bar .x-seg{margin-inline-start:auto}',
    '#abDevs{display:flex;flex-direction:column;gap:8px}',
    '#abDevs:empty{display:none}',
    '.ab-row{width:100%;display:grid;grid-template-columns:40px minmax(0,1fr) 168px 128px;align-items:center;gap:12px;padding:11px 20px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right;cursor:pointer}',
    '.ab-row:hover{background:var(--field-bg)}',
    '.ab-row[aria-expanded="true"]{background:var(--field-bg);border-bottom-color:transparent}',
    '.ab-row .x-av{width:40px;height:40px;font-size:16px}',
    '.ab-who{display:flex;flex-direction:column;min-width:0;gap:2px}',
    '.ab-who b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ab-who .x-small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ab-times{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.ab-t{display:flex;flex-direction:column;gap:1px}',
    '.ab-t .l{font-size:11px;font-weight:700;color:var(--muted)}',
    '.ab-t b{font-family:var(--font-heading);font-size:17px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}',
    '.ab-t b.none{color:var(--muted-2)}',
    '.ab-st{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:4px 6px}',
    '.ab-gone{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:600;color:var(--muted)}',
    '.ab-gone span{display:inline-flex;align-items:center;gap:6px}',
    '.x-btn.ghost.ab-del{color:var(--bad-fg)}',
    '.ab-ask{display:flex;flex-direction:column;gap:8px}',
    '.as-hol.past{opacity:.55}',
    '.ab-st .flag{color:var(--warn);display:inline-flex}',
    '.ab-det{padding:4px 20px 16px;border-bottom:1px solid var(--row-line);background:var(--field-bg);display:flex;flex-direction:column;gap:10px}',
    '.ab-p{background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}',
    '.ab-p .hd{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13.5px}',
    '.ab-p .hd b{font-family:var(--font-heading);font-size:16px;font-variant-numeric:tabular-nums}',
    '.ab-p .hd .x-btn{margin-inline-start:auto}',
    '.ab-chips{display:flex;flex-wrap:wrap;gap:6px}',
    '.ab-acts{display:flex;flex-wrap:wrap;gap:8px}',
    '.ep-av{position:relative;flex-shrink:0}',
    '.ep-avl{display:block;position:relative;cursor:pointer;border-radius:16px}',
    '.ep-avl:focus-within,.ep-avl:hover{outline:2px solid var(--accent);outline-offset:2px}',
    '.ep-avl.busy{opacity:.5;pointer-events:none}',
    '.ep-cam{position:absolute;bottom:-4px;inset-inline-start:-4px;width:24px;height:24px;border-radius:50%;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;border:2px solid #fff}',
    '.ep-avdel{position:absolute;top:-6px;inset-inline-end:-6px;width:24px;height:24px;border-radius:50%;border:2px solid #fff;background:#fff;color:var(--bad-fg);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.15)}',
    '.ep-avdel.ask{background:var(--bad-fg);color:#fff}',
    '.ab-hb{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;font-size:12.5px;font-weight:700;color:var(--ink-2)}',
    '.ab-hl{display:inline-flex;align-items:center;gap:6px}',
    '.ab-hl .x-link{font-size:12px;color:var(--bad-fg)}',
    '.ab-hbtn.over{background:var(--bad-fg)}',
    '.ab-fix{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}',
    '.ab-fix .hd{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13.5px}',
    '.ab-fix-g{display:grid;grid-template-columns:130px 130px 170px minmax(0,1fr);gap:8px;align-items:end}',
    '.ab-lv{display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px dashed var(--line)}',
    '.ab-lv .x-field{flex:0 1 200px}',
    '.ap-bar{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}',
    '.ap-range{display:grid;grid-template-columns:repeat(2,150px);gap:8px}',
    '.ap-bar .x-chips{margin-inline-start:auto}',
    '.ap-legend{display:flex;flex-wrap:wrap;gap:6px 14px;padding:2px 20px 12px;font-size:12px;font-weight:700;color:var(--muted)}',
    '.ap-lg{display:inline-flex;align-items:center;gap:6px}',
    '.ap-lg .ap-c{width:20px;height:20px;font-size:11px;border-radius:6px;cursor:default}',
    '.ap-wrap{overflow-x:auto;border-top:1px solid var(--line-3);-webkit-overflow-scrolling:touch}',
    '.ap-grid{border-collapse:separate;border-spacing:0;min-width:100%;font-variant-numeric:tabular-nums}',
    '.ap-grid th,.ap-grid td{padding:0;border-bottom:1px solid var(--row-line);text-align:center;background:#fff}',
    '.ap-grid thead th{position:sticky;top:0;z-index:1;background:var(--field-bg);font-size:11px;font-weight:700;color:var(--muted-2);padding:8px 2px;border-bottom:1px solid var(--line-3)}',
    '.ap-grid th.d{min-width:34px}',
    '.ap-grid th.d b{display:block;font-family:var(--font-heading);font-size:14px;font-weight:800;color:var(--ink);line-height:1.1}',
    '.ap-grid th.d span{display:block;font-size:9.5px;line-height:1.2}',
    '.ap-grid th.d.off b{color:var(--muted-2)}',
    '.ap-grid th.d.now{box-shadow:inset 0 -2px 0 var(--accent)}',
    '.ap-grid .nm{position:sticky;right:0;z-index:2;min-width:170px;max-width:200px;padding:8px 14px 8px 10px;text-align:right;border-left:1px solid var(--line-3)}',
    '.ap-grid thead .nm{z-index:3}',
    '.ap-grid tbody .nm b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ap-grid tbody .nm span{display:block;font-size:11.5px;font-weight:600;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ap-grid .tt{min-width:54px;padding:6px 4px}',
    '.ap-grid td.tt b{display:block;font-family:var(--font-heading);font-size:15px;font-weight:800;color:var(--ink)}',
    '.ap-grid td.tt b small{font-size:11px;color:var(--muted)}',
    '.ap-grid td.tt > small{display:block;font-size:10.5px;font-weight:700;color:var(--muted)}',
    '.ap-grid td.tt b.z{color:var(--muted-2)}',
    '.ap-grid td.tt b.bad{color:var(--bad-fg)}',
    '.ap-grid td.tt b.warn{color:var(--warn-fg)}',
    '.ap-grid td.tt:last-of-type{border-left:1px solid var(--line-3)}',
    '.ap-grid td.d{padding:4px 2px}',
    '.ap-c{position:relative;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;border:0;padding:0;font:800 12.5px/1 var(--font-body);cursor:pointer;background:var(--field-bg);color:var(--muted)}',
    'button.ap-c:hover{outline:2px solid var(--accent-ring)}',
    'button.ap-c:focus-visible{outline:2px solid var(--accent);outline-offset:1px}',
    '.ap-c.good{background:var(--good-tint);color:var(--good-fg)}',
    '.ap-c.warn{background:var(--warn-tint);color:var(--warn-fg)}',
    '.ap-c.bad{background:var(--bad-tint);color:var(--bad-fg)}',
    '.ap-c.info{background:var(--info-tint);color:var(--info-ink)}',
    '.ap-c.pine{background:var(--pine-tint);color:var(--pine-ink)}',
    '.ap-c.hol{background:var(--neutral-tint);color:var(--neutral-fg)}',
    '.ap-c.off{background:repeating-linear-gradient(135deg,var(--field-bg) 0 4px,#fff 4px 8px)}',
    '.ap-c.pend{background:#fff;border:1.5px dashed var(--line)}',
    '.ap-c.none{background:none;cursor:default}',
    '.ap-c.m::after{content:"";position:absolute;top:3px;left:3px;width:6px;height:6px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 1.5px #fff}',
    '.ap-day{border-bottom:1px solid var(--line-3)}',
    '.ap-dh{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;padding:8px 20px;background:var(--field-bg);font-size:12.5px}',
    '.ap-dh span{margin-inline-start:auto;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}',
    '.ap-li{width:100%;display:grid;grid-template-columns:62px minmax(120px,220px) minmax(0,1fr);align-items:center;gap:12px;padding:10px 20px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right;cursor:pointer}',
    '.ap-li:last-child{border-bottom:0}',
    '.ap-li:hover{background:var(--field-bg)}',
    '.ap-li.gone{opacity:.6}',
    '.ap-li.gone .ap-tm{text-decoration:line-through}',
    '.ap-tm{font-family:var(--font-heading);font-size:17px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}',
    '.ap-tags{display:flex;flex-wrap:wrap;gap:5px}',
    '.ap-li.ro{cursor:default}',
    '.ap-li.ro:hover{background:none}',
    '.ap-tags .x-pill{display:inline-flex;align-items:center;gap:4px}',
    '.ap-chg bdi{font-variant-numeric:tabular-nums;font-weight:800}',
    '.ap-chg s{opacity:.7}',
    '.al-tools .x-select{flex:0 1 220px;width:auto;min-width:150px}',
    '.al-cats{padding:0 20px 12px}',
    '.al-li{grid-template-columns:62px minmax(110px,200px) minmax(0,1fr);align-items:start}',
    '.al-li .ap-tm{font-size:15px;line-height:1.5}',
    '.al-what{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '.al-t{font-size:14px;font-weight:700;color:var(--ink);overflow-wrap:anywhere}',
    '.al-what .x-small{overflow-wrap:anywhere}',
    '.al-li.bad .al-t{color:var(--bad-fg)}',
    '.al-more{display:flex;justify-content:center;padding:14px}',
    '.al-more .x-btn .x-small{margin-inline-start:6px}',
    '.am-day.ed{grid-template-columns:92px minmax(0,1fr) 72px auto 34px}',
    '.am-day .ap-ed{width:32px;height:32px}',
    '.as-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}',
    '.as-days .x-chip{height:38px;min-width:0;padding:0 2px;justify-content:center;border-radius:10px}',
    '.as-nums{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:end}',
    '.as-u{position:relative}',
    '.as-u .x-input{padding-inline-end:54px;-moz-appearance:textfield}',
    '.as-u .x-input::-webkit-inner-spin-button,.as-u .x-input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}',
    '.as-u span{position:absolute;inset-inline-end:12px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:700;color:var(--muted);pointer-events:none}',
    '.as-row2{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:end}',
    '.as-form{padding:14px 20px 18px;border-top:1px solid var(--row-line);display:flex;flex-direction:column;gap:12px;background:var(--field-bg)}',
    '.att-img{position:fixed;inset:0;z-index:9999;background:rgba(17,17,17,.88);display:flex;align-items:center;justify-content:center;padding:16px}',
    '.att-img img{max-width:100%;max-height:100%;border-radius:16px}',
    '.em-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:4px 20px 12px}',
    '.em-tools .x-search{flex:1 1 220px}',
    '.em-row{width:100%;display:grid;grid-template-columns:40px minmax(0,1fr) 64px auto;align-items:center;gap:12px;padding:11px 20px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right;cursor:pointer}',
    '.em-row:hover,.em-row[aria-expanded="true"]{background:var(--field-bg)}',
    '.em-row[aria-expanded="true"]{border-bottom-color:transparent}',
    '.em-row .x-av{width:40px;height:40px;font-size:16px}',
    '.em-row.off .ab-who,.em-row.off .x-av{opacity:.55}',
    '.em-kind{font-size:12.5px;font-weight:700;color:var(--ink-2)}',
    '.em-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.em-form .full{grid-column:1/-1}',
    '.em-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.em-dev{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.em-dev .t{display:flex;flex-direction:column;min-width:0;flex:1 1 160px}',
    '.am-nav{display:flex;align-items:center;gap:8px}',
    '.am-nav h2{min-width:120px;text-align:center}',
    '.am-tr{width:100%;display:grid;grid-template-columns:40px minmax(0,1.6fr) repeat(6,minmax(0,1fr));align-items:center;gap:12px;padding:11px 20px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right}',
    'button.am-tr{cursor:pointer}',
    'button.am-tr:hover,.am-tr[aria-expanded="true"]{background:var(--field-bg)}',
    '.am-tr[aria-expanded="true"]{border-bottom-color:transparent}',
    '.am-tr.th{padding:10px 20px;font-size:12px;font-weight:700;color:var(--muted-2);border-bottom:1px solid var(--line-3)}',
    '.am-tr .x-av{width:40px;height:40px;font-size:16px}',
    '.am-stats{display:contents}',
    '.og-card{padding:0;overflow:hidden}.og-wrap{overflow-x:auto;padding:22px 16px 24px}.og,.og ul{list-style:none;margin:0;padding:0}',
    '.og{display:flex;justify-content:center;gap:28px;width:max-content;min-width:100%}.og>li{display:flex;flex-direction:column;align-items:center}',
    '.og-n{position:relative;display:flex;align-items:center;gap:8px;width:152px;min-height:52px;padding:7px 8px;border:1px solid var(--line);border-radius:14px;background:#fff;font:inherit;color:inherit;text-align:right;cursor:pointer;transition:border-color .15s,box-shadow .15s}',
    '.og-n.m{background:var(--field-bg);border-color:var(--line-2,var(--line))}.og-n:hover{border-color:var(--accent);box-shadow:0 4px 14px rgba(31,42,27,.08)}.og-n .x-av{width:32px;height:32px;font-size:14px;flex:none}',
    '.og-n .t{display:flex;flex-direction:column;min-width:0;flex:1}.og-n .t b{font-size:12.5px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.og-n .t span{font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.og-n>i{position:absolute;top:-8px;inset-inline-end:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--pine,#1F2A1B);color:#fff;font:700 11px/20px var(--font-heading);font-style:normal;text-align:center;font-variant-numeric:tabular-nums}',
    '.og-n.drag{opacity:.4}.og-n.og-over{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-tint)}.og-free.og-over{box-shadow:0 0 0 3px var(--accent-tint);border-color:var(--accent)}#ogPage.dragging .og-n *{pointer-events:none}',
    '.og-pool{display:flex;flex-wrap:wrap;gap:10px}',
    '.og-h{--c:#CFC6B4;position:relative;display:flex;justify-content:center;padding-top:20px!important}.og-h::before{content:"";position:absolute;top:0;inset-inline-start:50%;height:20px;border-inline-start:2px solid var(--c)}',
    '.og-h>li{position:relative;display:flex;flex-direction:column;align-items:center;padding:20px 7px 0}.og-h>li::before,.og-h>li::after{content:"";position:absolute;top:0;height:20px;border-top:2px solid var(--c)}',
    '.og-h>li::before{inset-inline-start:0;width:50%}.og-h>li::after{inset-inline-start:50%;inset-inline-end:0;border-inline-start:2px solid var(--c)}.og-h>li:first-child::before{border-top:0}.og-h>li:last-child::after{border-top:0}',
    '.og-h>li.og-g{align-items:stretch}.og-h>li.og-g::before{width:16px}.og-h>li.og-g::after{inset-inline-start:16px}.og-h>li.og-g>.og-v>li:first-child{padding-top:0}.og-h>li.og-g>.og-v>li:first-child::before{top:-2px;height:calc(50% + 2px)}',
    '.og-v{--c:#CFC6B4;align-self:stretch;display:flex;flex-direction:column}.og-v>li{position:relative;padding:10px 0 0;padding-inline-start:26px}.og-v>li::before{content:"";position:absolute;top:0;inset-inline-start:9px;width:17px;height:calc(50% + 5px);border-inline-start:2px solid var(--c);border-bottom:2px solid var(--c);border-end-start-radius:8px}',
    '.og-v>li:not(:last-child)::after{content:"";position:absolute;top:0;bottom:0;inset-inline-start:9px;border-inline-start:2px solid var(--c)}.og-v .og-n{width:138px}',
    '.og-mh{display:flex;align-items:center;gap:12px}.og-mh .t{flex:1;min-width:0}.og-mh h2{margin:0}.og-kh{display:flex;align-items:center;justify-content:space-between}.og-kh h3{margin:0;font-size:14px;font-weight:700}',
    '.og-pick{display:flex;flex-direction:column;gap:6px;max-height:min(44vh,380px);overflow-y:auto;overscroll-behavior:contain}.og-p{display:flex;align-items:center;gap:10px;min-height:52px;padding:6px 10px;border:1px solid var(--line);border-radius:12px;background:#fff;font:inherit;color:inherit;text-align:right;cursor:pointer;flex:none}',
    '.og-p.on{background:var(--good-tint);border-color:var(--good-line)}.og-p .bx{width:22px;height:22px;border-radius:7px;border:2px solid var(--line-2,#CFC6B4);display:grid;place-items:center;flex:none;color:#fff}.og-p.on .bx{background:var(--good);border-color:var(--good)}.og-p .x-av{width:32px;height:32px;font-size:14px;flex:none}',
    '.og-p .t{display:flex;flex-direction:column;min-width:0;flex:1}.og-p .t b{font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.og-p .t span{font-size:11.5px;color:var(--muted)}.og-p .x-pill{flex:none;max-width:42%;overflow:hidden;text-overflow:ellipsis}',
    '.og-mf{display:flex;gap:8px}.og-mf .x-btn:first-child{flex:1}',
    '.lb-tr{width:100%;display:grid;grid-template-columns:40px minmax(0,1.7fr) minmax(0,1.2fr) repeat(3,minmax(0,.55fr)) minmax(0,.7fr);align-items:center;gap:12px;padding:10px 20px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right}',
    'button.lb-tr{cursor:pointer}button.lb-tr:hover{background:var(--field-bg)}.lb-tr:last-child{border-bottom:0}',
    '.lb-tr.th{font-size:12px;font-weight:700;color:var(--muted-2);border-bottom:1px solid var(--line-3)}',
    '.lb-tr .x-av{width:40px;height:40px;font-size:16px}.lb-n{display:contents}',
    '.lb-m{font-size:13px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-2)}',
    '.lb-b{display:flex;align-items:baseline;gap:5px;font-size:12px;color:var(--muted)}.lb-b b{font-family:var(--font-heading);font-size:20px;font-weight:800;font-variant-numeric:tabular-nums}.lb-b.good b{color:var(--good-fg)}.lb-b.bad b{color:var(--bad-fg)}',
    '.am-c{display:flex;flex-direction:column;gap:1px;min-width:0}',
    '.am-c .l{display:none;font-size:11px;font-weight:700;color:var(--muted)}',
    '.am-c b{white-space:nowrap;font-family:var(--font-heading);font-size:16px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink)}',
    '.am-c b.z{color:var(--muted-2)}',
    '.am-c b.bad{color:var(--bad-fg)}',
    '.am-c b.warn{color:var(--warn-fg)}',
    '.am-c b.good{color:var(--good-fg)}',
    '.am-c .x-small{font-variant-numeric:tabular-nums}',
    '.am-days{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}',
    '.am-day{display:grid;grid-template-columns:92px minmax(0,1fr) 72px auto;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid var(--row-line)}',
    '.am-day:last-child{border-bottom:0}',
    '.am-day.off{background:var(--field-bg)}',
    '.am-d{display:flex;align-items:baseline;gap:6px}',
    '.am-d b{font-family:var(--font-heading);font-size:17px;font-weight:800;font-variant-numeric:tabular-nums;min-width:20px}',
    '.am-d span{font-size:12px;font-weight:700;color:var(--muted)}',
    '.am-io{display:flex;align-items:center;gap:6px;font-family:var(--font-heading);font-weight:700;font-size:14.5px;font-variant-numeric:tabular-nums;color:var(--ink)}',
    '.am-io .sep{color:var(--muted-2);font-size:12px}',
    '.am-io .none{color:var(--muted-2)}',
    '.am-wm{font-size:12.5px;font-weight:700;color:var(--ink-2);font-variant-numeric:tabular-nums}',
    '#amKpis .x-kpi .n,#apKpis .x-kpi .n{white-space:nowrap}',
    '.mm-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}',
    '.mm-stat{border:1px solid var(--line);border-radius:14px;padding:8px 10px;background:var(--field-bg);display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.mm-stat .l{font-size:11.5px;font-weight:700;color:var(--muted)}',
    '.mm-stat b{font-family:var(--font-heading);font-size:20px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.mm-stat b small{font-size:11.5px;font-weight:700;color:var(--muted)}',
    '.mm-stat b.bad{color:var(--bad-fg)}',
    '.mm-stat b.warn{color:var(--warn-fg)}',
    '@media (max-width:760px){',
    '.em-tools{padding:4px 14px 12px}',
    '.em-row{grid-template-columns:36px minmax(0,1fr) auto;padding:11px 14px}',
    '.em-row .x-av{width:36px;height:36px;font-size:15px}',
    '.em-row .em-kind{display:none}',
    '.em-form{grid-template-columns:1fr}',
    '.am-tr{grid-template-columns:36px minmax(0,1fr);row-gap:8px;padding:11px 14px}',
    '.am-tr .x-av{width:36px;height:36px;font-size:15px}',
    '.og-wrap{padding:16px 12px 18px}.og{flex-direction:column;align-items:stretch;gap:18px;width:auto}.og>li{align-items:stretch}.og-n,.og-v .og-n{width:100%}.og-n .t b{font-size:13.5px}.og-n .t span{font-size:12px}.og-n>i{top:50%;inset-inline-end:10px;transform:translateY(-50%)}.og-n.m{padding-inline-end:40px}',
    '.og-h{flex-direction:column;padding-top:0!important}.og-h::before{display:none}.og-h>li{align-items:stretch;padding:10px 0 0;padding-inline-start:26px}.og-h>li.og-g{padding:0}.og-h>li.og-g::before,.og-h>li.og-g::after{display:none}',
    '.og-h>li:not(.og-g)::before{top:0;inset-inline-start:9px;width:17px;height:37px;border-top:0!important;border-inline-start:2px solid var(--c);border-bottom:2px solid var(--c);border-end-start-radius:8px}.og-h>li:not(.og-g)::after{top:0;bottom:0;height:auto;inset-inline-start:9px;inset-inline-end:auto;border-top:0}.og-h>li:not(.og-g):last-child::after{display:none}',
    '.og-h>li.og-g>.og-v>li:first-child{padding-top:10px}.og-h>li.og-g>.og-v>li:first-child::before{top:0;height:calc(50% + 5px)}.og-pool{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
    '.lb-tr{grid-template-columns:36px minmax(0,1fr) auto;row-gap:8px;padding:11px 14px}.lb-tr .x-av{width:36px;height:36px;font-size:15px}.lb-b{grid-column:3;grid-row:1}.lb-m{grid-column:1/-1}',
    '.lb-n{display:grid;grid-column:1/-1;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}',
    '.am-stats{display:grid;grid-column:1/-1;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}',
    '.am-c{background:var(--field-bg);border-radius:10px;padding:6px 8px}',
    'button.am-tr[aria-expanded="true"] .am-c{background:#fff}',
    '.am-c .l{display:block}',
    '.am-c b{font-size:15px}',
    '.am-day{grid-template-columns:84px minmax(0,1fr) auto;gap:8px;padding:9px 10px}',
    '.am-day .am-wm{display:none}',
    '.am-day .ab-st{flex-wrap:wrap;max-width:128px;gap:3px 4px}',
    '.mm-stat b{font-size:17px}',
    '.mm-stat{padding:8px}',
    '.ab-bar .ab-date{width:auto;flex:1 1 140px}',
    '.ab-bar .x-seg{margin:0;width:100%}',
    '.ab-bar .x-seg button{flex:1 1 auto;padding:0 8px}',
    '.ab-row{grid-template-columns:36px minmax(0,1fr) auto;row-gap:8px;padding:11px 14px}',
    '.ab-row .x-av{width:36px;height:36px;font-size:15px}',
    '.ab-row .ab-st{grid-column:3;grid-row:1}',
    '.ab-row .ab-times{grid-column:2/span 2;grid-row:2}',
    '.ab-det{padding:4px 14px 14px}',
    '.ab-fix-g{grid-template-columns:1fr 1fr}',
    '.ab-fix-g .note{grid-column:1/-1}',
    '.ap-bar .x-seg{width:100%}',
    '.ap-bar .x-seg button{flex:1 1 auto}',
    '.ap-range{grid-template-columns:1fr 1fr;width:100%}',
    '.ap-bar .x-chips{margin:0}',
    '.ap-legend{padding:2px 14px 10px}',
    '.ap-grid .nm{min-width:118px;max-width:130px;padding:8px 10px 8px 6px}',
    '.ap-li{grid-template-columns:54px minmax(0,1fr);row-gap:6px;padding:10px 14px}',
    '.ap-li .ap-tags{grid-column:1/-1}',
    '.al-li{grid-template-columns:48px minmax(0,1fr);row-gap:4px}',
    '.al-li .al-what{grid-column:2}',
    '.al-li .al-what .ap-tags{grid-column:auto}',
    '.al-tools .x-select{flex:1 1 100%}',
    '.al-cats{padding:0 14px 12px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}',
    '.ap-dh{padding:8px 14px}',
    '.am-day.ed{grid-template-columns:84px minmax(0,1fr) auto 34px}',
    '.as-form{padding:14px}',
    '.as-days{grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.as-nums{grid-template-columns:1fr;gap:8px}',
    '.as-nums .x-field{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}',
    '.as-nums .as-u{flex:0 0 140px}',
    '}'
  ].join('');
  css.textContent += ".pf{display:flex;flex-direction:column;gap:8px;padding-top:2px}.pf-top{display:flex;align-items:baseline;gap:8px}.pf-top .x-small{font-variant-numeric:tabular-nums}.pf-g{background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}.pf-gh{display:flex;align-items:center;gap:8px;padding:7px 12px;min-height:50px}.pf-gh b{font-size:13.5px;font-weight:800}.pf-gh .n{min-width:22px;height:22px;padding:0 7px;border-radius:999px;background:var(--soft-2);color:var(--ink-2);font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}.pf-gh .pf-up{margin-inline-start:auto}.pf-up{position:relative;overflow:hidden;cursor:pointer}.pf-up input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.pf-up:focus-within{box-shadow:0 0 0 4px var(--accent-ring)}.pf-list{border-top:1px solid var(--row-line)}.pf-row{display:grid;grid-template-columns:38px minmax(0,1fr) auto;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid var(--row-line)}.pf-list>:last-child{border-bottom:0}.pf-row.open{background:var(--field-bg);border-bottom-color:transparent}.pf-ic{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-size:10.5px;font-weight:800;letter-spacing:.3px}.pf-ic.bad{background:var(--bad-tint);color:var(--bad-fg)}.pf-ic.info{background:var(--info-tint);color:#2A4E9B}.pf-ic.good{background:var(--good-tint);color:var(--good-fg)}.pf-ic.warn{background:var(--warn-tint);color:var(--warn-fg)}.pf-ic.neutral{background:var(--neutral-tint);color:var(--neutral-fg)}.pf-main{border:0;background:none;font:inherit;color:inherit;text-align:right;padding:0;cursor:pointer;display:flex;flex-direction:column;gap:2px;min-width:0}span.pf-main{cursor:default}.pf-main b{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pf-main .x-small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}.pf-main .x-bar{margin-top:6px}.pf-main .err{color:var(--bad-fg);font-weight:700}.pf-acts{display:flex;align-items:center;gap:4px}.pf-acts .icon-btn{width:36px;height:36px}.pf-acts .x-small{font-variant-numeric:tabular-nums;min-width:36px;text-align:center}.pf-more{padding:2px 12px 12px;background:var(--field-bg);border-bottom:1px solid var(--row-line);display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:8px 10px;align-items:end}.pf-more>.x-alert,.pf-ma{grid-column:1/-1}.pf-ma{display:flex;gap:8px;flex-wrap:wrap}@media (max-width:760px){.pf-more{grid-template-columns:1fr}.pf-gh{padding:7px 10px}.pf-row{padding:8px 10px}}";
  css.textContent += ".ep{display:flex;flex-direction:column;gap:12px;min-width:0}.ep-top{display:flex;align-items:center;gap:8px}.ep-head{display:flex;flex-direction:column;gap:12px}.ep-id{display:flex;align-items:center;gap:14px;min-width:0}.ep-id .x-av{width:58px;height:58px;border-radius:16px;font-size:24px;flex-shrink:0}.ep-id .t{display:flex;flex-direction:column;gap:3px;min-width:0}.ep-id h2{font-family:var(--font-heading);font-size:20px;font-weight:800;line-height:1.3;text-wrap:balance}.ep-id .x-small{font-variant-numeric:tabular-nums}.ep-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.ep-pills .x-pill{display:inline-flex;align-items:center;gap:4px}.ep-kh{margin-bottom:-4px}.ep-k{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}.ep-k>div{background:var(--field-bg);border:1px solid var(--line-3);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:2px;min-width:0}.ep-k .l{font-size:12px;font-weight:700;color:var(--muted)}.ep-k .n{font-family:var(--font-heading);font-size:22px;font-weight:800;line-height:1.2;font-variant-numeric:tabular-nums;white-space:nowrap}.ep-k .n small{font-size:13px;font-weight:700;color:var(--muted)}.ep-k .n.warn{color:var(--warn-fg)}.ep-k .n.bad{color:var(--bad-fg)}.ep-k .n.good{color:var(--good-fg)}.ep-k .s{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ep-km{padding:12px 20px;border-bottom:1px solid var(--line-3)}.ep-mh{padding:10px 20px;border-bottom:1px solid var(--line-3)}.ep-tabs{width:fit-content;max-width:100%;overflow-x:auto;scrollbar-width:none}.ep-tabs::-webkit-scrollbar{display:none}.ep-tabs button{display:inline-flex;align-items:center;gap:6px;flex-shrink:0}.ep-tabs .n{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--accent-tint);color:var(--accent);font-size:11.5px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}.ep-tabs .dot{width:7px;height:7px;border-radius:50%;background:var(--bad-fg)}.ep-info{display:flex;flex-direction:column;gap:12px}.em-sch{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.em-sch.full,.em-sum.full{grid-column:1/-1}.em-sum{display:flex;flex-wrap:wrap;gap:6px 14px;padding:9px 12px;border-radius:12px;background:var(--field-bg);border:1px solid var(--line-3);font-size:12.5px;color:var(--muted)}.em-sum b{color:var(--ink);font-weight:800;font-variant-numeric:tabular-nums}.er-list{display:flex;flex-direction:column}.er-row{display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:start;gap:12px;padding:12px 20px;border-bottom:1px solid var(--row-line)}.er-list>:last-child{border-bottom:0}.er-row.open{background:var(--field-bg);border-bottom-color:transparent}.er-row.done .ic,.er-row.done .er-main b{opacity:.6}.er-main{display:flex;flex-direction:column;gap:3px;min-width:0;padding-top:2px}.er-main b{font-size:14px;font-weight:700;overflow-wrap:anywhere}.er-main .x-small{font-variant-numeric:tabular-nums}.er-main .d{font-size:12.5px;color:var(--ink-2);white-space:pre-line;overflow-wrap:anywhere}.er-main .back{display:inline-flex;align-items:center;gap:4px;color:var(--good-fg);font-weight:700}.er-side{display:flex;align-items:center;gap:4px;flex-wrap:wrap;justify-content:flex-end}.er-side .icon-btn{width:36px;height:36px}.er-pnl{padding:4px 20px 16px;background:var(--field-bg);border-bottom:1px solid var(--row-line);display:flex;flex-direction:column;gap:10px}.er-pnl.new{padding-top:14px;border-top:1px solid var(--line-3)}.er-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.er-form .full{grid-column:1/-1}.er-file{display:flex;align-items:center;gap:6px;min-height:40px;min-width:0}.er-file .nm{font-size:12.5px;color:var(--ink-2);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.er-file .icon-btn{width:32px;height:32px}.ep-chk .x-li .x-btn{flex-shrink:0}.rc-depts{padding-bottom:6px}.rc-dh{display:flex;align-items:center;gap:8px;background:var(--field-bg)}.rc-dh b{font-size:12.5px;font-weight:800;color:var(--ink-2)}.rc-dh span{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--soft-2);color:var(--ink-2);font-size:11.5px;display:inline-flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}.rc-prev{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}.rc-pv{display:flex;align-items:center;gap:10px;padding:9px 12px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right;cursor:pointer;min-width:0}.rc-pv:last-child{border-bottom:0}.rc-pv:hover{background:var(--field-bg)}.rc-pv .ab-who{flex:1 1 auto}.rc-pa{display:flex;flex-direction:column;gap:2px;font-size:12.5px}.rc-pa b{font-size:13px}@media (max-width:760px){.ep-id .x-av{width:48px;height:48px;font-size:20px;border-radius:14px}.ep-id h2{font-size:18px}.ep-k{grid-template-columns:repeat(2,minmax(0,1fr))}.ep-km,.ep-mh{padding-inline:14px}.ep-tabs{width:auto}.er-row{grid-template-columns:36px minmax(0,1fr);padding:12px 14px}.er-row .ic{width:36px;height:36px}.er-side{grid-column:1/-1;justify-content:flex-start}.er-pnl{padding:4px 14px 14px}.er-form,.em-sch{grid-template-columns:1fr}}";
  css.textContent += ".ep-k.k4{grid-template-columns:repeat(4,minmax(0,1fr))}@media (max-width:760px){.ep-k.k4{grid-template-columns:repeat(2,minmax(0,1fr))}}";
  css.textContent += ".enr .em-dev .x-select{width:auto;min-width:130px}.enr .x-pill{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.enr .x-pill.live::before{content:'';width:7px;height:7px;border-radius:50%;background:currentColor;animation:enrP 1.2s ease-in-out infinite}@keyframes enrP{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){.enr .x-pill.live::before{animation:none}}";
  document.head.appendChild(css);
  try { if (typeof IC !== 'undefined' && !IC.pen) IC.pen = '<path d="M4 20h4L19 9l-4-4L4 16v4z" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.5 6.5l4 4" stroke-width="1.8"/>'; } catch (e) {}

  const ST = { present: ['good', 'حاضر'], late: ['warn', 'متأخر'], absent: ['bad', 'غائب'], leave: ['info', 'إجازة'], off: ['neutral', 'عطلة'], holiday: ['neutral', 'عطلة رسمية'], pending: ['outline', 'لسه'] };
  const ORDER = { late: 0, absent: 1, pending: 2, present: 3, leave: 4, off: 5, holiday: 5 };
  const DAYS = [[6, 'السبت'], [0, 'الأحد'], [1, 'الاثنين'], [2, 'الثلاثاء'], [3, 'الأربعاء'], [4, 'الخميس'], [5, 'الجمعة']];
  const ROLE_KIND = { office: 'مكتب', field: 'ميداني' };

  function hrGet(q) {
    return fetchWithTimeout(WEB_APP_URL + '?action=' + q + '&username=' + encodeURIComponent((currentAdmin && currentAdmin.username) || '')).then(function (r) { return r.json(); });
  }
  function initial(n) { return String(n || '?').trim().charAt(0) || '?'; }
  // صورة الحساب إن وجدت، وإلا أول حرف من الاسم (يرجع الحرف إذا الصورة ما انفتحت)
  function avHtml(name, photo, extra) {
    return '<span class="x-av' + (photo ? ' ph' : '') + (extra ? ' ' + extra : '') + '">' + esc(initial(name)) +
      (photo ? '<img src="' + esc(WEB_APP_URL + photo) + '" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.remove(\'ph\');this.remove()">' : '') + '</span>';
  }
  function errText(code) {
    return { unauthorized: 'ما عندك صلاحية', missing: 'البيانات ناقصة', pin_required: 'اكتب رقم البصمة', pin_taken: 'رقم البصمة مستخدم لموظف ثاني', sn_taken: 'الجهاز مضاف من قبل', too_many: 'وصلت الحد الأعلى', bad_order: 'وقت الانصراف لازم بعد الحضور', not_late: 'ما أكو تأخير', too_large: 'الملف كبير', bad_type: 'نوع الملف مو مدعوم', no_storage: 'التخزين مو مفعّل', not_early: 'ما أكو خروج مبكر', range: 'الفترة طويلة', no_device: 'ما أكو جهاز بصمة مضاف', dev_offline: 'جهاز البصمة مو متصل', dev_sync: 'جهاز البصمة بعده يتجهّز، جرّب بعد دقيقة', dev_busy: 'الجهاز مشغول بتسجيل بصمة ثانية', fp_full: 'كل الأصابع مسجّلة', not_device: 'طريقة البصمة مو جهاز البصمة', bad_mgr: 'اختار مدير ثاني', mgr_loop: 'ما يصير: هذا المدير يشتغل تحت نفس الموظف', no_balance: 'رصيد الإجازات خالص — سجّلها «بدون راتب»', bad_value: 'الرقم غلط' }[code] || 'حدث خطأ، حاول مرة ثانية';
  }

  // ═════════════ لوحة الحضور ═════════════
  let ab = { rows: [], filter: '', open: '', date: '', del: '', leave: false, go: null, scroll: false, hLimit: 480, hask: '' };

  window.buildAttBoard = function () {
    setPage('الحضور', '');
    const c = document.getElementById('adminContent');
    c.innerHTML =
      '<div class="ab-bar"><div class="x-field ab-date"><label for="abDate">اليوم</label><input type="date" id="abDate" class="x-input sm"></div>' +
      '<div class="x-seg" id="abSeg" role="tablist" aria-label="تصفية"></div></div>' +
      '<div id="abDevs"></div><div class="x-grid x-g4" id="abKpis"></div>' +
      '<section class="x-card flush" aria-labelledby="abT"><div class="x-card-head" style="padding:14px 20px 4px;"><h2 id="abT">الموظفين</h2><span class="meta" id="abMeta"></span></div>' +
      '<div id="abList"><div class="x-loading">جارٍ التحميل...</div></div></section>';
    const d = document.getElementById('abDate');
    const go = ab.go;
    ab.go = null;
    d.value = go && go.date <= getTodayDateStr() ? go.date : getTodayDateStr();
    d.max = getTodayDateStr();
    d.onchange = function () { ab.open = ''; ab.leave = false; loadAttBoard(); };
    ab.filter = ''; ab.open = go ? go.u : ''; ab.leave = false; ab.del = ''; ab.scroll = !!go;
    loadAttBoard();
  };
  function loadAttBoard() {
    const date = document.getElementById('abDate').value || getTodayDateStr();
    ab.date = date;
    document.getElementById('abList').innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    hrGet('attBoard&date=' + encodeURIComponent(date)).then(function (d) {
      if (ab.date !== date) return;
      if (d.result !== 'success') { document.getElementById('abList').innerHTML = '<div class="x-alert bad" style="margin:14px;">' + errText(d.error) + '</div>'; return; }
      ab.hLimit = d.hLimit != null ? d.hLimit : 480;
      document.getElementById('abDevs').innerHTML = (d.devOff || []).map(function (x) {
        return '<div class="x-alert bad" role="alert"><span class="ic">' + ic('fingerprint', 18) + '</span><span class="x-grow"><b>' + esc(x.name) + '</b> مقطوع · آخر اتصال ' + esc(x.since) + '</span></div>';
      }).join('');
      ab.rows = (d.rows || []).slice().sort(function (a, b) { return (ORDER[a.status] - ORDER[b.status]) || a.name.localeCompare(b.name, 'ar'); });
      setPage('الحضور', arDate(date, true) + (d.holiday ? ' · ' + d.holiday : ''));
      renderAttBoard();
      if (ab.scroll) { ab.scroll = false; const el = document.querySelector('.ab-row[aria-expanded="true"]'); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    }).catch(function () { document.getElementById('abList').innerHTML = '<div class="x-alert bad" style="margin:14px;">تعذّر الاتصال بالخادم</div>'; });
  }
  window.loadAttBoard = loadAttBoard;
  function flagCount(r) { return (r.in ? r.in.flags.length : 0) + (r.out ? r.out.flags.length : 0); }
  function renderAttBoard() {
    const rows = ab.rows;
    const n = function (list) { return rows.filter(function (r) { return list.indexOf(r.status) !== -1; }).length; };
    const flagged = rows.filter(function (r) { return flagCount(r) > 0; }).length;
    document.getElementById('abKpis').innerHTML = [['حاضر', n(['present', 'late']), 'good'], ['متأخر', n(['late']), n(['late']) ? 'warn' : ''], ['غائب', n(['absent']), n(['absent']) ? 'bad' : ''], ['إجازة', n(['leave']), '']].map(function (k) {
      return '<div class="x-kpi' + (k[2] ? ' ' + k[2] : '') + '"><span class="l">' + k[0] + '</span><span class="n">' + k[1] + '</span></div>';
    }).join('');
    document.getElementById('abSeg').innerHTML = [['', 'الكل', rows.length], ['late', 'متأخر', n(['late'])], ['absent', 'غائب', n(['absent'])], ['flag', 'ملاحظات', flagged]].map(function (f) {
      const on = ab.filter === f[0];
      return '<button type="button" role="tab" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="abSetFilter(\'' + f[0] + '\')">' + f[1] + ' ' + f[2] + '</button>';
    }).join('');
    const shown = rows.filter(function (r) {
      if (ab.filter === 'flag') return flagCount(r) > 0;
      return !ab.filter || r.status === ab.filter;
    });
    document.getElementById('abMeta').textContent = shown.length + ' موظف';
    document.getElementById('abList').innerHTML = shown.length ? shown.map(abRow).join('') : '<div class="x-empty plain">ما أكو موظفين</div>';
  }
  window.abSetFilter = function (f) { ab.filter = f; ab.open = ''; renderAttBoard(); };
  function abRow(r) {
    const st = ST[r.status] || ['outline', r.status];
    const fc = flagCount(r);
    const label = st[1] + (r.status === 'late' ? ' ' + r.lateMin + ' د' : '') + (r.status === 'leave' && r.leaveType && r.leaveType !== 'إجازة' ? ' · ' + r.leaveType : '');
    const sub = [r.role, ROLE_KIND[r.kind] || '', r.dept].filter(Boolean).join(' · ');
    const t = function (l, p) { return '<span class="ab-t"><span class="l">' + l + '</span><b class="' + (p ? '' : 'none') + '"><bdi dir="ltr">' + (p ? esc(p.hm) : '—') + '</bdi></b></span>'; };
    const open = ab.open === r.username;
    const id = 'abd-' + r.username.replace(/[^A-Za-z0-9_-]/g, '_');
    return '<button type="button" class="ab-row" aria-expanded="' + open + '" aria-controls="' + id + '" data-u="' + esc(r.username) + '" onclick="abToggle(this.getAttribute(\'data-u\'))">' +
      avHtml(r.name, r.photo) +
      '<span class="ab-who"><b>' + esc(r.name) + '</b><span class="x-small">' + esc(sub) + '</span></span>' +
      '<span class="ab-times">' + t('حضور', r.in) + t('انصراف', r.out) + '</span>' +
      '<span class="ab-st">' + (fc ? '<span class="flag" title="' + fc + ' ملاحظة">' + ic('warn', 16) + '</span>' : '') + '<span class="x-pill ' + st[0] + '">' + esc(label) + '</span>' + extraPills(r) + '</span>' +
      '</button>' + (open ? '<div class="ab-det" id="' + id + '">' + abDetail(r) + '</div>' : '');
  }
  window.abToggle = function (u) { ab.open = ab.open === u ? '' : u; ab.del = ''; ab.leave = false; ab.hask = ''; renderAttBoard(); };
  function extraPills(r) {
    return (r.earlyMin ? '<span class="x-pill warn">انصراف مبكر ' + fmtMin(r.earlyMin) + '</span>' : '') +
      (r.leaveMin ? '<span class="x-pill info">' + esc(r.leaveType && r.leaveType !== 'إجازة' ? r.leaveType : 'إجازة') + ' ' + fmtMin(r.leaveMin) + '</span>' : '');
  }
  function abPunch(label, p, r, type) {
    if (!p) return '';
    const chips = [];
    if (p.manual) chips.push('<span class="x-pill neutral">يدوي</span>');
    if (p.device) chips.push('<span class="x-pill good">' + ic('fingerprint', 12) + esc(p.device) + '</span>');
    else if (!p.manual && p.phone) chips.push('<span class="x-pill">' + ic('phone', 12) + esc(p.phone) + '</span>');
    if (!p.device && !p.manual && p.ip) chips.push('<span class="x-pill outline">IP <bdi dir="ltr">' + esc(p.ip) + '</bdi></span>');
    if (!p.device && !p.manual && p.lat && p.lng && p.acc != null) chips.push('<span class="x-pill outline">' + ic('locate', 12) + '± ' + esc(fmtDistance(p.acc)) + '</span>');
    if (p.site) chips.push('<span class="x-pill">' + ic('pin', 12) + esc(p.site) + (p.dist != null ? ' · ' + esc(fmtDistance(p.dist)) : '') + '</span>');
    if (p.net === 'نعم') chips.push('<span class="x-pill good">' + ic('wifi', 12) + 'شبكة الشركة</span>');
    else if (p.net === 'لا') chips.push('<span class="x-pill warn">' + ic('wifi', 12) + 'شبكة ثانية</span>');
    p.flags.forEach(function (f) { if (!/^يدوي/.test(f)) chips.push('<span class="x-pill warn">' + ic('warn', 12) + esc(f) + '</span>'); });
    const acts = [];
    const hMin = type === 'in' ? r.lateMin : r.earlyMin;
    if (hMin) acts.push('<button type="button" class="x-btn sm ab-hbtn' + ((r.hUsed || 0) + hMin > ab.hLimit ? ' over' : '') + '" aria-pressed="' + (ab.hask === type) + '" onclick="abHourly(\'' + type + '\', this)">' + ic('clock', 15) + 'زمنية <bdi>' + esc(fmtMin(hMin)) + '</bdi></button>');
    if (p.lat && p.lng) acts.push('<a class="x-btn ghost sm" href="https://www.google.com/maps?q=' + encodeURIComponent(p.lat + ',' + p.lng) + '" target="_blank" rel="noopener">' + ic('locate', 15) + 'الموقع</a>');
    if (p.selfie) acts.push('<button type="button" class="x-btn ghost sm" data-k="' + esc(p.selfie) + '" onclick="abSelfie(this.getAttribute(\'data-k\'))">' + ic('camera', 15) + 'الصورة</button>');
    acts.push('<button type="button" class="x-btn ghost sm ab-del" aria-pressed="' + (ab.del === type) + '" onclick="abDelAsk(\'' + type + '\')">' + ic('trash', 15) + 'مسح</button>');
    const ask = ab.del === type ? '<div class="x-alert bad ab-ask" role="alertdialog" aria-label="مسح البصمة"><span style="font-weight:700;">مسح بصمة ال' + label + ' <bdi dir="ltr">' + esc(p.hm) + '</bdi>؟</span>' +
      '<div class="ab-acts"><button type="button" class="x-btn danger sm" onclick="abDelPunch(this)">مسح</button><button type="button" class="x-btn ghost sm" onclick="abDelAsk(\'\')">إلغاء</button></div></div>' : '';
    const over = hMin ? (r.hUsed || 0) + hMin - ab.hLimit : 0;
    const hAsk = hMin && ab.hask === type ? '<div class="x-alert warn ab-ask" role="alertdialog" aria-label="زمنية"><span style="font-weight:700;">زمنية ' + esc(fmtMin(hMin)) + ' · ' + (over > 0 ? 'يتجاوز الرصيد بـ ' + esc(fmtMin(over)) : 'الباقي بعدها ' + esc(fmtMin(ab.hLimit - (r.hUsed || 0) - hMin))) + '</span>' +
      '<div class="ab-acts"><button type="button" class="x-btn sm" onclick="abHourlySave(this)">' + ic('check', 15) + 'زمنية</button><button type="button" class="x-btn ghost sm" onclick="abHourly(\'\')">إلغاء</button></div></div>' : '';
    return '<div class="ab-p"><div class="hd">' + ic('clock', 16) + label + ' <b><bdi dir="ltr">' + esc(p.hm) + '</bdi></b></div>' +
      (chips.length ? '<div class="ab-chips">' + chips.join('') + '</div>' : '') + (acts.length ? '<div class="ab-acts">' + acts.join('') + '</div>' : '') + hAsk + ask + '</div>';
  }
  function abDetail(r) {
    const u = esc(r.username);
    const gone = (r.deleted || []).length ? '<div class="ab-gone">' + r.deleted.map(function (x) {
      return '<span>' + ic('trash', 13) + 'انمسح ال' + (x.type === 'out' ? 'انصراف' : 'حضور') + ' <bdi dir="ltr">' + esc(x.hm) + '</bdi> · ' + esc(x.by) + '</span>';
    }).join('') + '</div>' : '';
    return abHourBox(r) + abPunch('حضور', r.in, r, 'in') + abPunch('انصراف', r.out, r, 'out') + gone + abFixBox(r, u);
  }
  function amHourTxt(r) {
    const used = r.hourUsed != null ? r.hourUsed : (r.hourLeaveMin || 0);
    if (!used) return '';
    const lim = r.hourLimit != null ? r.hourLimit : 480;
    return 'زمنية ' + fmtMin(used) + ' من ' + fmtMin(lim) + (used > lim ? ' · زايد ' + fmtMin(used - lim) : '');
  }
  // رصيد الزمنية لهذا الشهر + زمنيات اليوم (زمنية تنمسح ترجع تأخير/خروج مبكر)
  function abHourBox(r) {
    const used = r.hUsed || 0, lim = ab.hLimit, over = used - lim;
    const list = (r.hl || []).map(function (h) {
      const mine = h.type === 'زمنية' && h.src && h.id;
      return '<span class="ab-hl">' + ic('clock', 13) + esc(h.type) + ' <bdi dir="ltr">' + esc(h.from) + '–' + esc(h.to) + '</bdi> · ' + esc(fmtMin(h.min)) +
        (mine ? '<button type="button" class="x-link" data-k="' + esc(h.src + h.id) + '" onclick="abHourlyUndo(this)">تراجع</button>' : '') + '</span>';
    }).join('');
    return '<div class="ab-hb"><span class="x-pill ' + (over > 0 ? 'bad' : used ? 'info' : 'neutral') + '">' + ic('clock', 12) + 'الزمنية هذا الشهر ' + esc(fmtMin(used)) + ' من ' + esc(fmtMin(lim)) + (over > 0 ? ' · زايد ' + esc(fmtMin(over)) : '') + '</span>' + list + '</div>';
  }
  window.abHourly = function (side) { ab.hask = ab.hask === side ? '' : side; ab.del = ''; renderAttBoard(); };
  window.abHourlySave = function (btn) {
    const side = ab.hask, u = ab.open;
    if (!side || !u) return;
    btn.disabled = true;
    attPost({ action: 'attHourly', target: u, date: ab.date, side: side }).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      ab.hask = '';
      showToast('انحسبت زمنية ' + fmtMin(d.min), 'success');
      loadAttBoard();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.abHourlyUndo = function (btn) {
    const k = btn.getAttribute('data-k');
    if (!k) return;
    btn.disabled = true;
    attPost({ action: 'removeLeave', src: k.charAt(0), id: k.slice(1) }).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast('انمسحت الزمنية', 'success');
      loadAttBoard();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  const FIX_REASONS = ['نسى يبصم', 'عطل بالجهاز', 'مهمة خارج الشركة', 'أخرى'];
  const LEAVE_KINDS = ['إجازة', 'بدون راتب', 'مرض', 'غياب بدون عذر'];
  function abFixBox(r, u) {
    const tIn = r.in ? r.in.hm : '', tOut = r.out ? r.out.hm : '';
    const canLeave = !r.in && !r.out && ['absent', 'pending', 'late', 'present'].indexOf(r.status) !== -1;
    return '<div class="ab-fix" data-u="' + u + '" data-in="' + esc(tIn) + '" data-out="' + esc(tOut) + '">' +
      '<div class="hd">' + ic('pen', 16) + 'تعديل يدوي</div>' +
      '<div class="ab-fix-g">' +
      '<div class="x-field"><label for="abfIn">حضور</label><input type="time" id="abfIn" class="x-input sm" value="' + esc(tIn) + '"></div>' +
      '<div class="x-field"><label for="abfOut">انصراف</label><input type="time" id="abfOut" class="x-input sm" value="' + esc(tOut) + '"></div>' +
      '<div class="x-field"><label for="abfR">السبب</label><select id="abfR" class="x-select sm">' + FIX_REASONS.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>' +
      '<div class="x-field note"><label for="abfN">ملاحظة</label><input type="text" id="abfN" class="x-input sm" maxlength="120"></div></div>' +
      '<div class="ab-acts"><button type="button" class="x-btn sm" onclick="abFixSave(this)">' + ic('check', 16) + 'حفظ</button>' +
      (canLeave ? '<button type="button" class="x-btn ghost sm" aria-pressed="' + ab.leave + '" onclick="abLeaveAsk()">' + ic('calendar', 15) + 'تسجيل إجازة</button>' : '') + '</div>' +
      (canLeave && ab.leave ? '<div class="ab-lv"><div class="x-field"><label for="ablT">نوع الإجازة</label><select id="ablT" class="x-select sm">' + LEAVE_KINDS.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>' +
        '<button type="button" class="x-btn sm" onclick="abLeaveSave(this)">تسجيل</button></div>' : '') +
      '</div>';
  }
  window.abLeaveAsk = function () { ab.leave = !ab.leave; renderAttBoard(); };
  window.abDelAsk = function (t) { ab.del = t; renderAttBoard(); };
  window.abDelPunch = function (btn) {
    const t = ab.del, u = ab.open;
    if (!t || !u) return;
    btn.disabled = true;
    attPost({ action: 'attDeletePunch', target: u, date: ab.date, type: t }).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      ab.del = '';
      showToast('انمسحت البصمة', 'success');
      loadAttBoard();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.abFixSave = function (btn) {
    const box = btn.closest('.ab-fix');
    const vIn = val('abfIn'), vOut = val('abfOut');
    const f = { action: 'attFixDay', target: box.getAttribute('data-u'), date: ab.date, reason: document.getElementById('abfR').value, note: val('abfN') };
    if (vIn && vIn !== box.getAttribute('data-in')) f.in = vIn;
    if (vOut && vOut !== box.getAttribute('data-out')) f.out = vOut;
    if (!f.in && !f.out) { showToast('حدد الوقت', 'error'); return; }
    if (vIn && vOut && vOut <= vIn) { showToast(errText('bad_order'), 'error'); return; }
    btn.disabled = true;
    attPost(f).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast('انحفظ', 'success');
      loadAttBoard();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.abLeaveSave = function (btn) {
    const u = ab.open;
    if (!u) return;
    btn.disabled = true;
    attPost({ action: 'attAddLeave', target: u, type: document.getElementById('ablT').value, duration: 'يوم كامل', from: ab.date, to: ab.date }).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      ab.leave = false;
      showToast('انسجلت الإجازة', 'success');
      loadAttBoard();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.abSelfie = function (key) {
    const ov = document.createElement('div');
    ov.className = 'att-img';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'صورة الحضور');
    ov.innerHTML = '<div class="x-loading" style="color:#fff;">جارٍ التحميل...</div>';
    ov.onclick = function () { ov.remove(); };
    document.body.appendChild(ov);
    fetchWithTimeout(WEB_APP_URL + '?action=attSelfie&key=' + encodeURIComponent(key) + '&username=' + encodeURIComponent(currentAdmin.username))
      .then(function (r) { if (!r.ok || !/image/.test(r.headers.get('Content-Type') || '')) throw 0; return r.blob(); })
      .then(function (b) { const url = URL.createObjectURL(b); ov.innerHTML = '<img alt="صورة الحضور" src="' + url + '">'; })
      .catch(function () { ov.innerHTML = '<div class="x-alert bad">تعذّر تحميل الصورة</div>'; });
  };

  // ═════════════ إعدادات الدوام ═════════════
  let as = null, asEditing = null;

  window.buildAttSettings = function () {
    setPage('إعدادات الدوام', '');
    const c = document.getElementById('adminContent');
    c.innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    hrGet('attGetSettings').then(function (d) {
      if (d.result !== 'success') { c.innerHTML = '<div class="x-alert bad">' + errText(d.error) + '</div>'; return; }
      as = d; asEditing = null;
      renderAttSettings();
    }).catch(function () { c.innerHTML = '<div class="x-alert bad">تعذّر الاتصال بالخادم</div>'; });
  };
  function swLi(id, label, on, disabled, pill) {
    return '<div class="x-li"><div class="x-titles"><span class="t">' + label + '</span></div>' + (pill ? '<span class="x-pill outline">' + pill + '</span>' : '') +
      '<button type="button" class="x-switch" role="switch" id="' + id + '" aria-label="' + label + '" aria-checked="' + (on ? 'true' : 'false') + '"' + (disabled ? ' disabled' : '') +
      ' onclick="this.setAttribute(\'aria-checked\', this.getAttribute(\'aria-checked\') === \'true\' ? \'false\' : \'true\')"></button></div>';
  }
  function asNum(id, label, unit, min, max, v) {
    return '<div class="x-field"><label for="' + id + '">' + label + '</label><div class="as-u"><input type="number" id="' + id + '" class="x-input" min="' + min + '" max="' + max + '" inputmode="numeric" value="' + esc(v) + '"><span aria-hidden="true">' + unit + '</span></div></div>';
  }
  function renderAttSettings() {
    const s = as.settings || {};
    const offs = String(s.offDays || '').split(',');
    document.getElementById('adminContent').innerHTML =
      '<div class="x-cols st-cols">' +
      '<section class="x-card" aria-labelledby="asWT"><h2 class="x-h2" id="asWT">الدوام</h2>' +
      '<div class="x-grid x-g2" style="gap:10px;"><div class="x-field"><label for="asStart">البداية</label><input type="time" id="asStart" class="x-input" value="' + esc(s.workStart || '') + '"></div>' +
      '<div class="x-field"><label for="asEnd">النهاية</label><input type="time" id="asEnd" class="x-input" value="' + esc(s.workEnd || '') + '"></div></div>' +
      '<div class="as-nums">' + asNum('asGrace', 'السماح بالتأخير', 'دقيقة', 0, 180, s.graceMin || '0') + asNum('asBreak', 'الاستراحة', 'دقيقة', 0, 180, s.breakMin || '0') + asNum('asOt', 'أقل إضافي باليوم', 'دقيقة', 1, 600, s.otMin || '30') + asNum('asHourly', 'الزمنية بالشهر', 'ساعة', 0, 200, s.hourlyHours || '8') + asNum('asAcc', 'أقصى خطأ بالموقع', 'متر', 20, 1000, s.maxAccuracy || '100') + '</div>' +
      '<div class="x-field"><span class="x-label" id="asDaysL">العطلة</span><div class="as-days" id="asDays" role="group" aria-labelledby="asDaysL">' + DAYS.map(function (d) {
        const on = offs.indexOf(String(d[0])) !== -1;
        return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-d="' + d[0] + '" onclick="this.classList.toggle(\'on\');this.setAttribute(\'aria-pressed\', this.classList.contains(\'on\'))">' + d[1] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="x-list">' + swLi('asNet', 'شبكة الشركة إلزامية لموظفين المكتب', s.requireOfficeNet === '1') + swLi('asSelfie', 'صورة مع كل بصمة', s.selfie === '1', !as.r2, as.r2 ? '' : 'التخزين مو مفعّل') + '</div>' +
      '<button type="button" class="x-btn block" id="asSaveBtn" onclick="asSave()">' + ic('check', 18) + 'حفظ</button></section>' +
      '<div class="x-stack"><section class="x-card flush" aria-labelledby="asShT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="asShT">أوقات الدوام</h2>' +
      '<button type="button" class="x-btn sm" onclick="asShEdit(\'new\')">' + ic('plus', 16) + 'إضافة</button></div>' +
      '<div id="asShifts" class="x-list"></div><div id="asShForm"></div></section>' +
      '<section class="x-card flush" aria-labelledby="asST"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="asST">مواقع الدوام</h2>' +
      '<button type="button" class="x-btn sm" onclick="asEditSite(0)">' + ic('plus', 16) + 'إضافة</button></div>' +
      '<div id="asSites" class="x-list"></div><div id="asSiteForm"></div></section>' +
      '<section class="x-card flush" aria-labelledby="asDT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="asDT">أجهزة البصمة</h2>' +
      '<button type="button" class="x-btn sm" onclick="asDevEdit(\'new\')">' + ic('plus', 16) + 'إضافة</button></div>' +
      '<div id="asDevs" class="x-list"></div><div id="asDevForm"></div></section>' +
      '<section class="x-card flush" aria-labelledby="asHT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="asHT">العطل الرسمية</h2>' +
      '<button type="button" class="x-btn sm" onclick="asHolForm(true)">' + ic('plus', 16) + 'إضافة</button></div>' +
      '<div id="asHols" class="x-list"></div><div id="asHolForm"></div></section></div></div>';
    renderSites();
    renderDevs();
    renderHols();
    asShOpen = '';
    renderShifts();
  }
  function renderSites() {
    const box = document.getElementById('asSites');
    const sites = as.sites || [];
    box.innerHTML = sites.length ? sites.map(function (s) {
      const ips = String(s.ips || '').split(/[\s,،]+/).filter(Boolean).length;
      return '<div class="x-li"><span class="ic pine" style="width:38px;height:38px;">' + ic('pin', 18) + '</span>' +
        '<div class="x-titles"><span class="t">' + esc(s.name) + '</span><span class="s">نصف القطر ' + esc(s.radius) + ' م' + (ips ? ' · ' + ips + ' شبكة' : '') + '</span></div>' +
        '<button type="button" class="icon-btn" style="width:38px;height:38px;" aria-label="تعديل ' + esc(s.name) + '" onclick="asEditSite(' + s.id + ')">' + ic('sliders', 16) + '</button>' +
        '<button type="button" class="icon-btn" style="width:38px;height:38px;color:var(--bad-fg);" aria-label="حذف ' + esc(s.name) + '" onclick="asDeleteSite(' + s.id + ')">' + ic('trash', 16) + '</button></div>';
    }).join('') : '<div class="x-empty plain">ما أكو مواقع</div>';
    renderSiteForm();
  }
  function renderSiteForm() {
    const box = document.getElementById('asSiteForm');
    if (!asEditing) { box.innerHTML = ''; return; }
    const s = asEditing;
    box.innerHTML = '<div class="as-form">' +
      '<div class="x-field"><label for="asSN">اسم الموقع</label><input type="text" id="asSN" class="x-input" maxlength="60" value="' + esc(s.name || '') + '"></div>' +
      '<div class="as-row2"><div class="x-grid x-g2" style="gap:8px;"><div class="x-field"><label for="asLat">خط العرض</label><input type="text" id="asLat" class="x-input" inputmode="decimal" dir="ltr" value="' + esc(s.lat || '') + '"></div>' +
      '<div class="x-field"><label for="asLng">خط الطول</label><input type="text" id="asLng" class="x-input" inputmode="decimal" dir="ltr" value="' + esc(s.lng || '') + '"></div></div>' +
      '<button type="button" class="x-btn ghost" id="asHereBtn" onclick="asUseHere()">' + ic('locate', 16) + 'موقعي الحالي</button></div>' +
      '<div class="x-field" style="max-width:200px;"><label for="asR">نصف القطر (م)</label><input type="number" id="asR" class="x-input" min="20" max="5000" inputmode="numeric" value="' + esc(s.radius || '150') + '"></div>' +
      '<div class="as-row2"><div class="x-field"><label for="asIps">عناوين الشبكة (IP)</label><input type="text" id="asIps" class="x-input" dir="ltr" value="' + esc(s.ips || '') + '"></div>' +
      '<button type="button" class="x-btn ghost" onclick="asAddMyIp()">' + ic('wifi', 16) + 'شبكتي الحالية</button></div>' +
      '<div class="x-row-flex" style="gap:8px;"><button type="button" class="x-btn" id="asSiteSave" onclick="asSaveSite()">' + ic('check', 18) + 'حفظ الموقع</button>' +
      '<button type="button" class="x-btn ghost" onclick="asEditSite(-1)">إلغاء</button></div></div>';
    const f = document.getElementById('asSN');
    if (f && !s.id) f.focus();
  }
  window.asEditSite = function (id) {
    if (id === -1) { asEditing = null; renderSiteForm(); return; }
    asEditing = id ? Object.assign({}, (as.sites || []).find(function (s) { return s.id === id; }) || {}) : { name: '', lat: '', lng: '', radius: '150', ips: '' };
    renderSiteForm();
    const f = document.getElementById('asSiteForm');
    if (f && f.scrollIntoView) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  window.asUseHere = function () {
    const b = document.getElementById('asHereBtn');
    if (!navigator.geolocation) { showToast('تعذّر تحديد موقعك', 'error'); return; }
    b.disabled = true;
    navigator.geolocation.getCurrentPosition(function (p) {
      b.disabled = false;
      document.getElementById('asLat').value = p.coords.latitude.toFixed(6);
      document.getElementById('asLng').value = p.coords.longitude.toFixed(6);
      showToast('الدقة ±' + Math.round(p.coords.accuracy) + ' م', 'success');
    }, function (e) { b.disabled = false; showToast(e && e.code === 1 ? 'الموقع مقفول من المتصفح' : 'تعذّر تحديد موقعك', 'error'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  };
  window.asAddMyIp = function () {
    const ip = as.myIp || '';
    const el = document.getElementById('asIps');
    if (!ip) { showToast('تعذّر معرفة الشبكة', 'error'); return; }
    const list = el.value.split(/[\s,،]+/).filter(Boolean);
    if (list.indexOf(ip) === -1) list.push(ip);
    el.value = list.join(', ');
  };
  window.asSaveSite = function () {
    const btn = document.getElementById('asSiteSave');
    const f = { name: document.getElementById('asSN').value.trim(), lat: document.getElementById('asLat').value.trim(), lng: document.getElementById('asLng').value.trim(), radius: document.getElementById('asR').value.trim(), ips: document.getElementById('asIps').value.trim() };
    if (!f.name || !isFinite(parseFloat(f.lat)) || !isFinite(parseFloat(f.lng))) { showToast('الاسم والموقع مطلوبين', 'error'); return; }
    btn.disabled = true;
    attPost(Object.assign({ action: 'attSaveSite', id: asEditing && asEditing.id ? asEditing.id : '' }, f)).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast('انحفظ الموقع', 'success');
      window.buildAttSettings();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  let asDevOpen = '';
  function jsonOf(v, def) { try { const x = JSON.parse(v || ''); return x && typeof x === 'object' ? x : def; } catch (e) { return def; } }
  function devList() { const a = jsonOf(as && as.settings && as.settings.devices, []); return Array.isArray(a) ? a : []; }
  function bgdStamp(iso) { const t = Date.parse(iso || ''); if (!t) return null; const d = new Date(t + 3 * 3600e3).toISOString(); return { ymd: d.slice(0, 10), hm: d.slice(11, 16), ms: t }; }
  function renderDevs() {
    const box = document.getElementById('asDevs');
    if (!box) return;
    const stt = jsonOf(as.settings.devState, {});
    const pend = jsonOf(as.settings.devPending, []);
    const today = getTodayDateStr();
    let html = devList().map(function (d) {
      const x = stt[d.sn] || {}, seen = bgdStamp(x.seen);
      const site = (as.sites || []).find(function (s) { return s.id === d.site; });
      const pill = seen && Date.now() - seen.ms < 20 * 60000 ? '<span class="x-pill good">متصل</span>' :
        seen ? '<span class="x-pill warn">مقطوع</span>' : '<span class="x-pill outline">ما اتصل</span>';
      const last = seen && Date.now() - seen.ms >= 20 * 60000 ? '<span class="s">آخر اتصال ' + (seen.ymd === today ? '' : esc(arDate(seen.ymd)) + ' ') + '<bdi dir="ltr">' + seen.hm + '</bdi></span>' : '';
      return '<div class="x-li"><span class="ic pine" style="width:38px;height:38px;">' + ic('fingerprint', 18) + '</span>' +
        '<div class="x-titles"><span class="t">' + esc(d.name) + '</span><span class="s">' + (site ? esc(site.name) + ' · ' : '') + '<bdi dir="ltr">' + esc(d.sn) + '</bdi></span>' + last + '</div>' + pill +
        '<button type="button" class="icon-btn" style="width:38px;height:38px;" aria-label="تعديل ' + esc(d.name) + '" data-id="' + esc(d.id) + '" onclick="asDevEdit(this.getAttribute(\'data-id\'))">' + ic('sliders', 16) + '</button>' +
        '<button type="button" class="icon-btn" style="width:38px;height:38px;color:var(--bad-fg);" aria-label="حذف ' + esc(d.name) + '" data-id="' + esc(d.id) + '" onclick="asDevDel(this.getAttribute(\'data-id\'))">' + ic('trash', 16) + '</button></div>';
    }).join('');
    if (!html) html = '<div class="x-empty plain">ما أكو أجهزة</div>';
    const pins = {};
    (Array.isArray(pend) ? pend : []).forEach(function (p) { pins[p.pin] = (pins[p.pin] || 0) + 1; });
    const pk = Object.keys(pins).sort(function (a, b) { return pins[b] - pins[a]; });
    if (pk.length) html += '<div class="x-li"><span class="ic warn" style="width:38px;height:38px;">' + ic('warn', 18) + '</span><div class="x-titles"><span class="t">بصمات بدون موظف</span>' +
      '<span class="s">' + pk.slice(0, 12).map(function (p) { return 'رقم <bdi dir="ltr">' + esc(p) + '</bdi> (' + pins[p] + ')'; }).join(' · ') + '</span></div></div>';
    if (as.server) html += '<div class="x-li"><div class="x-titles"><span class="t">عنوان السيرفر</span></div><span class="x-pill outline"><bdi dir="ltr">' + esc(as.server) + '</bdi></span></div>';
    box.innerHTML = html;
    const f = document.getElementById('asDevForm');
    const d = asDevOpen && asDevOpen !== 'new' ? devList().find(function (x) { return x.id === asDevOpen; }) || null : null;
    f.innerHTML = asDevOpen ? '<div class="as-form"><div class="x-grid x-g2" style="gap:10px;"><div class="x-field"><label for="asDN">الاسم</label><input type="text" id="asDN" class="x-input" maxlength="60" value="' + esc(d ? d.name : '') + '"></div>' +
      '<div class="x-field"><label for="asDS">الرقم التسلسلي</label><input type="text" id="asDS" class="x-input" dir="ltr" style="text-align:right;" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" value="' + esc(d ? d.sn : '') + '"></div></div>' +
      '<div class="x-field"><label for="asDSite">الموقع</label><select id="asDSite" class="x-select"><option value="">—</option>' + (as.sites || []).map(function (s) { return '<option value="' + s.id + '"' + (d && d.site === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="ab-acts"><button type="button" class="x-btn sm" id="asDBtn" onclick="asDevSave()">' + ic('check', 16) + 'حفظ</button><button type="button" class="x-btn ghost sm" onclick="asDevEdit(\'\')">إلغاء</button></div></div>' : '';
    if (asDevOpen) document.getElementById(d ? 'asDN' : 'asDS').focus();
  }
  window.asDevEdit = function (id) { asDevOpen = id || ''; renderDevs(); };
  function devPost(f, btn, ok) {
    if (btn) btn.disabled = true;
    return attPost(f).then(function (d) {
      if (btn) btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast(ok, 'success');
      asDevOpen = '';
      return hrGet('attGetSettings').then(function (g) { if (g.result === 'success') { as.settings = g.settings; as.sites = g.sites; } renderDevs(); });
    }).catch(function () { if (btn) btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  }
  window.asDevSave = function () {
    const sn = document.getElementById('asDS').value.trim().toUpperCase(), name = document.getElementById('asDN').value.trim();
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(sn)) { showToast('اكتب الرقم التسلسلي', 'error'); document.getElementById('asDS').focus(); return; }
    if (!name) { showToast('اكتب اسم الجهاز', 'error'); document.getElementById('asDN').focus(); return; }
    devPost({ action: 'attSaveDevice', id: asDevOpen === 'new' ? '' : asDevOpen, sn: sn, name: name, site: document.getElementById('asDSite').value }, document.getElementById('asDBtn'), 'انحفظ الجهاز');
  };
  window.asDevDel = function (id) {
    const d = devList().find(function (x) { return x.id === id; });
    if (!d || !confirm('حذف «' + d.name + '»؟')) return;
    devPost({ action: 'attDeleteDevice', id: id }, null, 'انحذف الجهاز');
  };
  let asHolOpen = false;
  function holList() { try { const a = JSON.parse((as && as.settings && as.settings.holidays) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function holDays(h) { return Math.round((dateFromYmd(h.to || h.from) - dateFromYmd(h.from)) / 86400000) + 1; }
  function renderHols() {
    const box = document.getElementById('asHols');
    if (!box) return;
    const today = getTodayDateStr();
    const list = holList().slice().sort(function (a, b) { return a.from < b.from ? -1 : a.from > b.from ? 1 : 0; });
    box.innerHTML = list.length ? list.map(function (h) {
      const n = holDays(h);
      const when = n > 1 ? arDate(h.from) + ' ← ' + arDate(h.to) + ' · ' + (n === 2 ? 'يومين' : n + ' أيام') : arDate(h.from);
      return '<div class="x-li as-hol' + ((h.to || h.from) < today ? ' past' : '') + '"><span class="ic info" style="width:38px;height:38px;">' + ic('calendar', 18) + '</span>' +
        '<div class="x-titles"><span class="t">' + esc(h.name) + '</span><span class="s">' + esc(when) + '</span></div>' +
        '<button type="button" class="icon-btn" style="width:38px;height:38px;color:var(--bad-fg);" aria-label="حذف ' + esc(h.name) + '" data-id="' + esc(h.id) + '" onclick="asHolDel(this.getAttribute(\'data-id\'))">' + ic('trash', 16) + '</button></div>';
    }).join('') : '<div class="x-empty plain">ما أكو عطل</div>';
    const f = document.getElementById('asHolForm');
    f.innerHTML = asHolOpen ? '<div class="as-form"><div class="x-field"><label for="asHN">الاسم</label><input type="text" id="asHN" class="x-input" maxlength="60"></div>' +
      '<div class="x-grid x-g2" style="gap:10px;"><div class="x-field"><label for="asHF">من</label><input type="date" id="asHF" class="x-input" value="' + today + '"></div>' +
      '<div class="x-field"><label for="asHT2">إلى</label><input type="date" id="asHT2" class="x-input" value="' + today + '"></div></div>' +
      '<div class="ab-acts"><button type="button" class="x-btn sm" id="asHBtn" onclick="asHolSave()">' + ic('check', 16) + 'حفظ</button><button type="button" class="x-btn ghost sm" onclick="asHolForm(false)">إلغاء</button></div></div>' : '';
    if (asHolOpen) document.getElementById('asHN').focus();
  }
  window.asHolForm = function (open) { asHolOpen = open; renderHols(); };
  function holPost(f, btn, ok) {
    if (btn) btn.disabled = true;
    return attPost(f).then(function (d) {
      if (btn) btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast(ok, 'success');
      asHolOpen = false;
      return hrGet('attGetSettings').then(function (g) { if (g.result === 'success') as.settings.holidays = g.settings.holidays; renderHols(); });
    }).catch(function () { if (btn) btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  }
  window.asHolSave = function () {
    const name = document.getElementById('asHN').value.trim(), from = document.getElementById('asHF').value, to = document.getElementById('asHT2').value || from;
    if (!name) { showToast('اكتب اسم العطلة', 'error'); return; }
    if (!from || to < from) { showToast('تاريخ "إلى" لازم يكون بعد "من"', 'error'); return; }
    holPost({ action: 'attHoliday', op: 'add', name: name, from: from, to: to }, document.getElementById('asHBtn'), 'انضافت العطلة');
  };
  window.asHolDel = function (id) {
    const h = holList().find(function (x) { return x.id === id; });
    if (!h || !confirm('حذف «' + h.name + '»؟')) return;
    holPost({ action: 'attHoliday', op: 'del', id: id }, null, 'انحذفت العطلة');
  };
  window.asDeleteSite = function (id) {
    const s = (as.sites || []).find(function (x) { return x.id === id; });
    if (!s || !confirm('حذف موقع «' + s.name + '»؟')) return;
    attPost({ action: 'attDeleteSite', id: id }).then(function (d) {
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast('انحذف', 'success');
      window.buildAttSettings();
    }).catch(function () { showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  // ── أوقات الدوام (مثل جداول الدوام بالـBioprint): كل وقت إله بداية ونهاية وسماحية تأخير وسماحية خروج مبكر
  let asShOpen = '';
  function shErr(c) { return { name_taken: 'الاسم موجود', bad_time: 'النهاية لازم بعد البداية', in_use: 'مربوط بموظفين', too_many: 'وصلت الحد' }[c] || errText(c); }
  function shiftLi(o, def) {
    const n = def ? 0 : (as.shiftUse || {})[o.id] || 0;
    return '<div class="x-li"><span class="ic pine" style="width:38px;height:38px;">' + ic('clock', 18) + '</span>' +
      '<div class="x-titles"><span class="t">' + esc(o.name) + '</span><span class="s"><bdi dir="ltr">' + esc(o.start) + '</bdi> ← <bdi dir="ltr">' + esc(o.end) + '</bdi> · تأخير ' + o.late + ' د · خروج مبكر ' + o.early + ' د</span></div>' +
      (def ? '<span class="x-pill outline">الافتراضي</span>' : (n ? '<span class="x-pill neutral">' + (n === 1 ? 'موظف واحد' : n === 2 ? 'موظفين' : n <= 10 ? n + ' موظفين' : n + ' موظف') + '</span>' : '') +
        '<button type="button" class="icon-btn" style="width:38px;height:38px;" aria-label="تعديل ' + esc(o.name) + '" data-id="' + esc(o.id) + '" onclick="asShEdit(this.getAttribute(\'data-id\'))">' + ic('sliders', 16) + '</button>' +
        '<button type="button" class="icon-btn" style="width:38px;height:38px;color:var(--bad-fg);" aria-label="حذف ' + esc(o.name) + '" data-id="' + esc(o.id) + '" onclick="asShDel(this.getAttribute(\'data-id\'))">' + ic('trash', 16) + '</button>') + '</div>';
  }
  function renderShifts() {
    const box = document.getElementById('asShifts');
    if (!box) return;
    const s = as.settings || {}, g = parseInt(s.graceMin, 10) || 0;
    box.innerHTML = shiftLi({ name: 'الدوام', start: s.workStart || '08:00', end: s.workEnd || '16:00', late: g, early: g }, true) + (as.shifts || []).map(function (o) { return shiftLi(o, false); }).join('');
    const f = document.getElementById('asShForm');
    const o = asShOpen && asShOpen !== 'new' ? (as.shifts || []).find(function (x) { return x.id === asShOpen; }) || null : null;
    f.innerHTML = asShOpen ? '<div class="as-form"><div class="x-field"><label for="asShN">الاسم</label><input type="text" id="asShN" class="x-input" maxlength="60" autocomplete="off" value="' + esc(o ? o.name : '') + '"></div>' +
      '<div class="x-grid x-g2" style="gap:10px;"><div class="x-field"><label for="asShS">البداية</label><input type="time" id="asShS" class="x-input" value="' + esc(o ? o.start : '') + '"></div>' +
      '<div class="x-field"><label for="asShE">النهاية</label><input type="time" id="asShE" class="x-input" value="' + esc(o ? o.end : '') + '"></div></div>' +
      '<div class="as-nums">' + asNum('asShL', 'سماحية التأخير', 'دقيقة', 0, 180, o ? o.late : g) + asNum('asShX', 'سماحية الخروج المبكر', 'دقيقة', 0, 180, o ? o.early : g) + '</div>' +
      '<div class="ab-acts"><button type="button" class="x-btn sm" id="asShBtn" onclick="asShSave()">' + ic('check', 16) + 'حفظ</button><button type="button" class="x-btn ghost sm" onclick="asShEdit(\'\')">إلغاء</button></div></div>' : '';
    if (asShOpen) document.getElementById('asShN').focus();
  }
  window.asShEdit = function (id) { asShOpen = id && asShOpen !== id ? id : ''; renderShifts(); };
  window.asShSave = function () {
    const f = { action: 'attShift', id: asShOpen === 'new' ? '' : asShOpen, name: val('asShN'), start: val('asShS'), end: val('asShE'), late: val('asShL'), early: val('asShX') };
    if (!f.name) { showToast('اكتب الاسم', 'error'); document.getElementById('asShN').focus(); return; }
    if (!f.start || !f.end || f.end <= f.start) { showToast('النهاية لازم بعد البداية', 'error'); return; }
    if (!/^\d{1,3}$/.test(f.late) || +f.late > 180 || !/^\d{1,3}$/.test(f.early) || +f.early > 180) { showToast('السماحية بين 0 و 180 دقيقة', 'error'); return; }
    const btn = document.getElementById('asShBtn');
    btn.disabled = true;
    attPost(f).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(shErr(d.error), 'error'); return; }
      showToast('انحفظ', 'success');
      as.shifts = d.shifts || [];
      asShOpen = '';
      renderShifts();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.asShDel = function (id) {
    const o = (as.shifts || []).find(function (x) { return x.id === id; });
    if (!o) return;
    if ((as.shiftUse || {})[id]) { showToast('مربوط بموظفين', 'error'); return; }
    if (!confirm('حذف «' + o.name + '»؟')) return;
    attPost({ action: 'attShift', op: 'del', id: id }).then(function (d) {
      if (d.result !== 'success') { showToast(shErr(d.error), 'error'); return; }
      showToast('انحذف', 'success');
      as.shifts = d.shifts || [];
      if (asShOpen === id) asShOpen = '';
      renderShifts();
    }).catch(function () { showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.asSave = function () {
    const btn = document.getElementById('asSaveBtn');
    const offs = Array.prototype.slice.call(document.querySelectorAll('#asDays .x-chip.on')).map(function (b) { return b.getAttribute('data-d'); }).sort().join(',');
    const sw = function (id) { const el = document.getElementById(id); return el && el.getAttribute('aria-checked') === 'true' ? '1' : '0'; };
    const f = { action: 'attSaveSettings', workStart: document.getElementById('asStart').value, workEnd: document.getElementById('asEnd').value, graceMin: document.getElementById('asGrace').value, maxAccuracy: document.getElementById('asAcc').value, offDays: offs, requireOfficeNet: sw('asNet'), selfie: sw('asSelfie'), otMin: document.getElementById('asOt').value, breakMin: document.getElementById('asBreak').value };
    if (!(+f.otMin >= 1 && +f.otMin <= 600)) { showToast('أقل إضافي بين 1 و 600 دقيقة', 'error'); return; }
    if (!/^\d{1,3}$/.test(f.breakMin) || +f.breakMin > 180) { showToast('الاستراحة بين 0 و 180 دقيقة', 'error'); return; }
    f.hourlyHours = String(document.getElementById('asHourly').value || '').trim();
    if (!/^\d{1,3}(\.\d{1,2})?$/.test(f.hourlyHours) || +f.hourlyHours > 200) { showToast('الزمنية بين 0 و 200 ساعة', 'error'); return; }
    btn.disabled = true;
    attPost(f).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast('انحفظت الإعدادات', 'success');
      Object.assign(as.settings, { workStart: f.workStart, workEnd: f.workEnd, graceMin: f.graceMin, hourlyHours: f.hourlyHours });
      renderShifts();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };

  // ═════════════ أدوات مشتركة ═════════════
  function kpiMin(m) {
    m = Math.round(m || 0);
    const h = Math.floor(m / 60), r = m % 60;
    return h ? h + '<small> س</small>' + (r ? ' ' + r + '<small> د</small>' : '') : r + '<small> د</small>';
  }
  function fmtMin(m) {
    m = Math.round(m || 0);
    const h = Math.floor(m / 60), r = m % 60;
    return h ? h + ' س' + (r ? ' ' + r + ' د' : '') : r + ' د';
  }
  function monthLabel(ym) { const p = ym.split('-'); return AR_MONTHS[parseInt(p[1], 10) - 1] + ' ' + p[0]; }
  function shiftMonth(ym, d) {
    const p = ym.split('-').map(Number);
    const dt = new Date(p[0], p[1] - 1 + d, 1);
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0');
  }
  function monthNav(id, ym, fn) {
    const cur = getTodayDateStr().slice(0, 7);
    return '<div class="am-nav"><button type="button" class="icon-btn" style="width:38px;height:38px;" aria-label="الشهر السابق" onclick="' + fn + '(-1)">' + ic('chevR', 18) + '</button>' +
      '<h2 class="x-h2" id="' + id + '">' + esc(monthLabel(ym)) + '</h2>' +
      '<button type="button" class="icon-btn" style="width:38px;height:38px;" aria-label="الشهر الجاي" onclick="' + fn + '(1)"' + (ym >= cur ? ' disabled' : '') + '>' + ic('chevL', 18) + '</button></div>';
  }
  const DAY_ST = Object.assign({}, ST, { offwork: ['pine', 'دوام بالعطلة'], before: ['neutral', 'قبل التعيين'], after: ['neutral', 'بعد ترك العمل'] });
  function dayList(days, editU) {
    if (!days.length) return '<div class="x-empty plain">ما أكو أيام</div>';
    return '<div class="am-days">' + days.map(function (d) {
      const st = DAY_ST[d.status] || ['outline', d.status];
      const label = d.status === 'late' ? st[1] + ' ' + d.lateMin + ' د' : d.status === 'leave' ? (d.leaveType || st[1]) : d.status === 'holiday' ? (d.holiday || st[1]) : st[1];
      const dt = dateFromYmd(d.ymd);
      const tm = function (p) { return p ? '<bdi dir="ltr">' + esc(p.hm) + '</bdi>' : '<span class="none">—</span>'; };
      const flags = d.flags && d.flags.length ? '<span class="flag" title="' + esc(d.flags.join('، ')) + '">' + ic('warn', 15) + '</span>' : '';
      const ed = editU && d.status !== 'before' && d.status !== 'after' && d.status !== 'pending' ? '<button type="button" class="icon-btn ap-ed" aria-label="تعديل ' + esc(arDate(d.ymd)) + '" data-u="' + esc(editU) + '" data-d="' + esc(d.ymd) + '" onclick="apOpen(this)">' + ic('pen', 15) + '</button>' : (editU ? '<span></span>' : '');
      return '<div class="am-day' + (d.status === 'off' || d.status === 'holiday' ? ' off' : '') + (editU ? ' ed' : '') + '"><span class="am-d"><b>' + dt.getDate() + '</b><span>' + AR_DAYS[dt.getDay()] + '</span></span>' +
        '<span class="am-io">' + (d.in || d.out ? tm(d.in) + '<span class="sep">←</span>' + tm(d.out) : '') + '</span>' +
        '<span class="am-wm">' + (d.workMin ? fmtMin(d.workMin) : '') + '</span>' +
        '<span class="ab-st">' + flags + (d.otMin ? '<span class="x-pill good">إضافي ' + fmtMin(d.otMin) + '</span>' : '') + extraPills(d) + '<span class="x-pill ' + st[0] + '">' + esc(label) + '</span></span>' + ed + '</div>';
    }).join('') + '</div>';
  }

  // ═════════════ الموظفين ═════════════
  let em = { rows: [], mgrs: [], go: null, filter: 'all', q: '', open: '', confirm: '', tab: 'info', p: null, shifts: [], def: null, today: '', err: '' };
  const EM_FILTERS = [['all', 'الكل'], ['office', 'مكتب'], ['field', 'ميداني'], ['nodev', 'بدون جهاز'], ['off', 'معطّل'], ['left', 'ترك العمل']];
  function kindSeg(val) {
    return [['office', 'مكتب'], ['field', 'ميداني']].map(function (k) {
      const on = val === k[0];
      return '<button type="button" role="tab" data-k="' + k[0] + '" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="emKind(this)">' + k[1] + '</button>';
    }).join('');
  }
  function methodSeg(val, pinId) {
    return [['app', 'التطبيق'], ['device', 'جهاز البصمة'], ['both', 'الاثنين']].map(function (k) {
      const on = (val || 'app') === k[0];
      return '<button type="button" role="tab" data-k="' + k[0] + '" data-pin="' + pinId + '" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="emMethod(this)">' + k[1] + '</button>';
    }).join('');
  }
  function methodFields(pre, method, pin) {
    return '<div class="x-field"><span class="x-label" id="' + pre + 'MethodL">طريقة البصمة</span><div class="x-seg full" id="' + pre + 'Method" role="tablist" aria-labelledby="' + pre + 'MethodL">' + methodSeg(method, pre + 'PinW') + '</div></div>' +
      '<div class="x-field" id="' + pre + 'PinW"' + (method === 'device' || method === 'both' ? '' : ' style="display:none;"') + '><label for="' + pre + 'Pin">رقم البصمة</label><input type="text" id="' + pre + 'Pin" class="x-input' + (pre === 'ed' ? ' sm' : '') + '" dir="ltr" style="text-align:right;" inputmode="numeric" autocomplete="off" maxlength="24" placeholder="تلقائي" value="' + esc(pin || '') + '"></div>';
  }
  window.emMethod = function (b) {
    window.emKind(b);
    const w = document.getElementById(b.getAttribute('data-pin'));
    if (w) { w.style.display = b.getAttribute('data-k') !== 'app' ? '' : 'none'; if (w.style.display === '') { const i = w.querySelector('input'); if (i && !i.value) i.focus(); } }
  };
  function methodOf(pre) {
    const m = segVal(pre + 'Method') || 'app', pin = m !== 'app' ? val(pre + 'Pin') : '';
    if (m !== 'app' && pin && !/^[A-Za-z0-9]{1,24}$/.test(pin)) { showToast('رقم البصمة أرقام أو حروف إنجليزية بس', 'error'); const i = document.getElementById(pre + 'Pin'); if (i) i.focus(); return null; }
    return { method: m, pin: pin };
  }
  window.emKind = function (b) {
    Array.prototype.forEach.call(b.parentNode.children, function (x) { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
  };
  function segVal(id) { const b = document.querySelector('#' + id + ' .on'); return b ? b.getAttribute('data-k') : ''; }
  function val(id) { const el = document.getElementById(id); return el ? el.value.trim() : ''; }


// ═════════════ ملفات الموظف / المتقدم: العقد، المستمسكات، الشهادات، أخرى ═════════════
  if (!IC.more) IC.more = '<circle cx="5.5" cy="12" r="1.6" fill="currentColor"></circle><circle cx="12" cy="12" r="1.6" fill="currentColor"></circle><circle cx="18.5" cy="12" r="1.6" fill="currentColor"></circle>';
  if (!IC.upload) IC.upload = '<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5 19h14" stroke-width="1.9" stroke-linecap="round"></path>';
  const PF_ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.txt,image/*';
  const PF_MAX = 25 * 1024 * 1024;
  const PF_EXT = /\.(pdf|docx?|xlsx?|jpe?g|png|webp|heic|heif|txt)$/i;
  const PF_CV = 'السيرة الذاتية';
  const PF_NEED = ['العقد', 'المستمسكات'];
  const PF_CAND_CATS = ['المستمسكات', 'الشهادات', 'أخرى'];
  let pf = { kind: '', id: '', files: null, err: '', cats: [], storage: false, open: '', del: false, ups: [], seq: 0 };
  function pfErr(c) { return { bad_type: 'نوع الملف مو مدعوم', too_large: 'الملف أكبر من 25 ميغا', no_storage: 'التخزين مو مفعّل', network: 'تعذّر الاتصال بالخادم', not_found: 'الملف مو موجود' }[c] || errText(c); }
  function pfBox(kind, id) { return '<div class="pf" id="pfBox" data-k="' + esc(kind + ':' + id) + '"></div>'; }
  function pfKind(name) {
    const m = String(name || '').match(/\.([A-Za-z0-9]{1,6})$/), e = m ? m[1].toLowerCase() : '';
    if (e === 'pdf') return { l: 'PDF', t: 'bad' };
    if (e === 'doc' || e === 'docx') return { l: 'DOC', t: 'info' };
    if (e === 'xls' || e === 'xlsx') return { l: 'XLS', t: 'good' };
    if (['png', 'jpg', 'jpeg', 'webp', 'heic', 'heif', 'gif'].indexOf(e) !== -1) return { l: 'IMG', t: 'warn' };
    return { l: (e || 'FILE').slice(0, 4).toUpperCase(), t: 'neutral' };
  }
  function pfSize(b) {
    b = Number(b) || 0;
    const t = b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b / 1024) + ' KB' : (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB';
    return '<bdi dir="ltr">' + t + '</bdi>';
  }
  function pfWhen(iso) { if (!iso) return ''; const d = new Date(iso); return isNaN(d) ? '' : arDate(d, false) + ' ' + d.getFullYear(); }
  function pfCount(n) { return !n ? 'ما أكو ملفات' : n === 1 ? 'ملف واحد' : n === 2 ? 'ملفين' : n <= 10 ? n + ' ملفات' : n + ' ملف'; }
  // يرسم بعد ما الصفحة ترسم تفاصيل الشخص (pfBox)، ويحمّل بس لمن يتغيّر الشخص
  function pfMount(kind, id) {
    if (pf.kind !== kind || pf.id !== id) {
      pf = { kind: kind, id: id, files: null, err: '', cats: [], storage: false, open: '', del: false, ups: [], seq: pf.seq + 1 };
      pfLoad();
    }
    pfRender();
  }
  function pfLoad() {
    const seq = ++pf.seq;
    hrGet('pfList&kind=' + pf.kind + '&id=' + encodeURIComponent(pf.id)).then(function (d) {
      if (seq !== pf.seq) return;
      if (d.result !== 'success') { pf.err = pfErr(d.error); pf.files = []; } else { pf.err = ''; pf.files = d.files || []; pf.cats = d.cats || []; pf.storage = !!d.storage; }
      pfRender();
    }).catch(function () { if (seq === pf.seq) { pf.err = 'تعذّر الاتصال بالخادم'; pf.files = []; pfRender(); } });
  }
  function pfRender() {
    const box = document.getElementById('pfBox');
    if (!box || box.getAttribute('data-k') !== pf.kind + ':' + pf.id) return;
    const files = pf.files;
    let h = '<div class="pf-top"><span class="x-label">الملفات</span>' + (files && !pf.err ? '<span class="x-small">' + pfCount(files.length) + '</span>' : '') + '</div>';
    if (!files) { box.innerHTML = h + '<div class="x-loading">جارٍ التحميل...</div>'; return; }
    if (pf.err) { box.innerHTML = h + '<div class="x-alert bad">' + esc(pf.err) + '</div>'; return; }
    const cats = pf.cats.slice();
    if (files.some(function (f) { return f.cat === PF_CV; })) cats.push(PF_CV);
    h += cats.map(function (cat) {
      const list = files.filter(function (f) { return f.cat === cat || (cat === 'أخرى' && cats.indexOf(f.cat) === -1); });
      const ups = pf.ups.filter(function (u) { return u.cat === cat; });
      const need = pf.kind === 'emp' && PF_NEED.indexOf(cat) !== -1 && !list.length && !ups.length;
      const up = pf.storage && cat !== PF_CV ? '<label class="x-btn ghost sm pf-up">' + ic('upload', 15) + 'رفع<input type="file" multiple accept="' + PF_ACCEPT + '" aria-label="رفع ' + esc(cat) + '" data-c="' + esc(cat) + '" onchange="pfPick(this)"></label>' : '';
      return '<div class="pf-g"><div class="pf-gh"><b>' + esc(cat) + '</b>' + (list.length ? '<span class="n">' + list.length + '</span>' : need ? '<span class="x-pill warn">ناقص</span>' : '') + up + '</div>' +
        (list.length || ups.length ? '<div class="pf-list">' + ups.map(pfUpRow).join('') + list.map(pfRow).join('') + '</div>' : '') + '</div>';
    }).join('');
    box.innerHTML = h;
  }
  function pfRow(f) {
    const k = pfKind(f.name), id = esc(f.id), open = pf.open === f.id;
    const sub = [pfSize(f.size), esc(pfWhen(f.at)), esc(f.by), pf.kind === 'emp' && f.kind === 'cand' ? 'من التوظيف' : ''].filter(Boolean).join(' · ');
    return '<div class="pf-row' + (open ? ' open' : '') + '"><span class="pf-ic ' + k.t + '">' + k.l + '</span>' +
      '<button type="button" class="pf-main" onclick="pfView(\'' + id + '\')"><b>' + esc(f.name) + '</b><span class="x-small">' + sub + '</span></button>' +
      '<span class="pf-acts"><button type="button" class="icon-btn" aria-label="تحميل ' + esc(f.name) + '" onclick="pfDl(\'' + id + '\', this)">' + ic('download', 16) + '</button>' +
      (f.cv ? '' : '<button type="button" class="icon-btn" aria-label="خيارات ' + esc(f.name) + '" aria-expanded="' + open + '" onclick="pfMore(\'' + id + '\')">' + ic('more', 16) + '</button>') + '</span></div>' +
      (open ? pfPanel(f) : '');
  }
  function pfPanel(f) {
    if (pf.del) {
      return '<div class="pf-more"><div class="x-alert bad" role="alertdialog" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="x-grow" style="font-weight:600;">حذف «' + esc(f.name) + '» نهائيًا؟</span>' +
        '<button type="button" class="x-btn danger sm" onclick="pfDelete(this)">حذف</button><button type="button" class="x-btn ghost sm" onclick="pfAskDel(false)">إلغاء</button></div></div>';
    }
    const cats = f.kind === 'cand' ? PF_CAND_CATS : pf.cats;
    return '<div class="pf-more"><div class="x-field"><label for="pfRn">الاسم</label><input type="text" id="pfRn" class="x-input sm" maxlength="150" value="' + esc(f.name) + '"></div>' +
      '<div class="x-field"><label for="pfCat">التصنيف</label><select id="pfCat" class="x-select sm">' + cats.map(function (c) { return '<option' + (c === f.cat ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div>' +
      '<div class="pf-ma"><button type="button" class="x-btn sm" onclick="pfSave(this)">' + ic('check', 16) + 'حفظ</button>' +
      '<button type="button" class="x-btn ghost sm danger" onclick="pfAskDel(true)">' + ic('trash', 15) + 'حذف</button></div></div>';
  }
  function pfUpRow(u) {
    return '<div class="pf-row"><span class="pf-ic neutral">' + ic('upload', 16) + '</span><span class="pf-main"><b>' + esc(u.name) + '</b>' +
      (u.err ? '<span class="x-small err">' + esc(u.err) + '</span>' : '<span class="x-bar"><span style="width:' + u.pct + '%"></span></span>') + '</span>' +
      '<span class="pf-acts">' + (u.err ? '<button type="button" class="icon-btn" aria-label="إغلاق" onclick="pfDropUp(\'' + u.id + '\')">' + ic('x', 14) + '</button>' : '<span class="x-small">' + u.pct + '%</span>') + '</span></div>';
  }
  window.pfPick = function (inp) {
    const cat = inp.getAttribute('data-c'), list = Array.prototype.slice.call(inp.files || []);
    inp.value = '';
    const kind = pf.kind, id = pf.id;
    list.forEach(function (file) {
      const u = { id: Math.random().toString(36).slice(2), name: file.name || 'ملف', cat: cat, pct: 0, err: '' };
      if (file.size > PF_MAX) u.err = pfErr('too_large'); else if (!PF_EXT.test(file.name || '')) u.err = pfErr('bad_type');
      pf.ups.push(u);
      pfRender();
      if (u.err) return;
      const body = new FormData();
      body.append('action', 'pfUpload');
      body.append('username', (currentAdmin && currentAdmin.username) || '');
      body.append('password', (currentAdmin && currentAdmin.pass) || '');
      body.append('kind', kind);
      body.append('id', id);
      body.append('cat', cat);
      body.append('name', file.name);
      body.append('file', file, file.name);
      const x = new XMLHttpRequest();
      x.open('POST', WEB_APP_URL);
      x.upload.onprogress = function (e) { if (e.lengthComputable) { u.pct = Math.round(e.loaded / e.total * 100); pfRender(); } };
      x.onload = function () {
        let d = {};
        try { d = JSON.parse(x.responseText); } catch (e) {}
        if (d.result === 'success') {
          pf.ups = pf.ups.filter(function (y) { return y !== u; });
          showToast('انرفع ' + file.name, 'success');
          if (pf.kind === kind && pf.id === id) pfLoad();
        } else { u.err = pfErr(d.error); pfRender(); }
      };
      x.onerror = function () { u.err = pfErr('network'); pfRender(); };
      x.send(body);
    });
  };
  window.pfDropUp = function (uid) { pf.ups = pf.ups.filter(function (u) { return u.id !== uid; }); pfRender(); };
  function pfFind(id) { return (pf.files || []).find(function (f) { return f.id === id; }); }
  function pfLink(f, mode) {
    const q = f.cv ? 'recCvLink&id=' + encodeURIComponent(f.cv) : 'pfLink&id=' + encodeURIComponent(f.id);
    return hrGet(q + '&mode=' + mode).then(function (d) { if (d.result !== 'success') throw d.error || 'x'; return d; });
  }
  window.pfView = function (id) {
    const f = pfFind(id);
    if (!f) return;
    loadFilesJs().then(function () { window.flViewer({ name: f.name, size: f.size }, function (m) { return pfLink(f, m); }); }).catch(function () { showToast('تعذّر التحميل', 'error'); });
  };
  window.pfDl = function (id, btn) {
    const f = pfFind(id);
    if (!f) return;
    btn.disabled = true;
    pfLink(f, 'd').then(function (d) {
      btn.disabled = false;
      const a = document.createElement('a');
      a.href = d.url;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }).catch(function (e) { btn.disabled = false; showToast(pfErr(e), 'error'); });
  };
  window.pfMore = function (id) { pf.open = pf.open === id ? '' : id; pf.del = false; pfRender(); };
  window.pfAskDel = function (v) { pf.del = !!v; pfRender(); };
  function pfPost(fields, okMsg, btn) {
    btn.disabled = true;
    attPost(fields).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(pfErr(d.error), 'error'); return; }
      showToast(okMsg, 'success');
      pf.open = ''; pf.del = false;
      pfLoad();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  }
  window.pfSave = function (btn) {
    const f = pfFind(pf.open);
    let name = val('pfRn');
    if (!f || !name) return;
    const ext = (f.name.match(/\.[A-Za-z0-9]{1,6}$/) || [''])[0];
    if (ext && name.slice(-ext.length).toLowerCase() !== ext.toLowerCase()) name += ext;
    pfPost({ action: 'pfEdit', id: f.id, name: name, cat: val('pfCat') }, 'انحفظ', btn);
  };
  window.pfDelete = function (btn) { pfPost({ action: 'pfDelete', id: pf.open }, 'انحذف', btn); };

  window.buildEmployees = function () {
    setPage('الموظفين', '');
    em.open = ''; em.confirm = ''; em.filter = 'all'; em.q = ''; em.p = null; em.err = '';
    document.getElementById('adminContent').innerHTML = '<div id="emPage"></div><datalist id="emDepts"></datalist>';
    emView();
    loadEmployees();
  };
  function emListShell() {
    return '<div class="x-cols users-cols">' +
      '<section class="x-card flush" aria-labelledby="emT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="emT">الحسابات</h2><span class="meta" id="emMeta"></span></div>' +
      '<div class="em-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="emQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="emSearch(this.value)"></div><div class="x-chips" id="emFilters"></div></div>' +
      '<div id="emList"><div class="x-loading">جارٍ التحميل...</div></div></section>' +
      '<div class="x-stack"><section class="x-card" aria-labelledby="emNewT"><h2 class="x-h2" id="emNewT">موظف جديد</h2>' +
      '<div class="x-field"><label for="enName">الاسم الكامل</label><input type="text" id="enName" class="x-input" autocomplete="off" maxlength="60"></div>' +
      '<div class="x-grid x-g2" style="gap:10px;"><div class="x-field"><label for="enUser">اسم المستخدم</label><input type="text" id="enUser" class="x-input" dir="ltr" style="text-align:right;" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="32"></div>' +
      '<div class="x-field"><label for="enPass">كلمة المرور</label><input type="password" id="enPass" class="x-input" autocomplete="new-password"></div></div>' +
      '<div class="x-grid x-g2" style="gap:10px;"><div class="x-field"><label for="enDept">القسم</label><input type="text" id="enDept" class="x-input" maxlength="60" list="emDepts"></div>' +
      '<div class="x-field"><label for="enTitle">المسمى الوظيفي</label><input type="text" id="enTitle" class="x-input" maxlength="60"></div></div>' +
      '<div class="x-field"><span class="x-label" id="enKindL">نوع الدوام</span><div class="x-seg full" id="enKind" role="tablist" aria-labelledby="enKindL">' + kindSeg('office') + '</div></div>' +
      '<div id="enMgrBox"></div><div id="enSchedBox" class="x-stack" style="gap:10px;"></div>' +
      methodFields('en', 'app', '') +
      '<button type="button" class="x-btn block" id="enBtn" onclick="emAdd()">' + ic('plus', 18) + 'إضافة الموظف</button></section></div></div>';
  }
  // القائمة، أو صفحة الموظف الكاملة لمن تنفتح (em.open)
  function emView() {
    const page = document.getElementById('emPage');
    if (!page) return;
    const want = em.open ? 'p:' + em.open : 'list';
    if (page.getAttribute('data-v') !== want) {
      page.setAttribute('data-v', want);
      page.innerHTML = em.open ? epShell() : emListShell();
      if (!em.open) { const q = document.getElementById('emQ'); if (q) q.value = em.q; }
    }
    if (em.open) epRender(); else renderEmployees();
    emCrumbs();
  }
  function emCrumbs() {
    if (typeof window.setCrumbs !== 'function') return;
    if (!em.open) { window.setCrumbs([]); window.pageMemo({ emp: '', tab: '' }); return; }
    const r = epRow(), t = EP_TABS.find(function (x) { return x[0] === em.tab; });
    const sub = [{ t: r ? r.name : em.open, go: "epTab('info')" }];
    if (t && em.tab !== 'info') sub.push({ t: t[1] });
    window.setCrumbs(sub);
    window.pageMemo({ emp: em.open, tab: em.tab || 'info' });
  }
  function loadEmployees() {
    return hrGet('empList').then(function (d) {
      if (!document.getElementById('emPage')) return;
      if (d.result !== 'success') { em.err = errText(d.error); emView(); return; }
      em.err = '';
      em.rows = (d.rows || []).slice().sort(function (a, b) { return (a.disabled - b.disabled) || a.name.localeCompare(b.name, 'ar'); });
      em.shifts = d.shifts || [];
      em.devs = d.devs || [];
      em.mgrs = d.mgrs || [];
      em.def = d.def || { start: '08:00', end: '16:00', grace: 0 };
      em.today = d.today || getTodayDateStr();
      const depts = {};
      em.rows.forEach(function (r) { if (r.dept) depts[r.dept] = 1; });
      const dl = document.getElementById('emDepts');
      if (dl) dl.innerHTML = Object.keys(depts).sort().map(function (x) { return '<option value="' + esc(x) + '">'; }).join('');
      emView();
      // بعد التحديث: يرجع لنفس ملف الموظف ونفس التبويب
      const go = em.go; em.go = null;
      const back = go ? go.u : !em.open && typeof window.pageRestore === 'function' ? window.pageRestore('emp') : '', tab = go ? go.tab : back ? window.pageRestore('tab') : '';
      if (back && em.rows.some(function (r) { return r.username === back; })) { window.emToggle(back); if (tab && tab !== 'info' && EP_TABS.some(function (x) { return x[0] === tab; })) window.epTab(tab); }
    }).catch(function () { if (document.getElementById('emPage')) { em.err = 'تعذّر الاتصال بالخادم'; emView(); } });
  }
  function emGone(r) { return !!r.left && r.left < (em.today || getTodayDateStr()); }
  function emMatch(r, f) {
    if (f === 'left') return !!r.left;
    if (emGone(r)) return false;
    if (f === 'off') return r.disabled;
    if (r.disabled) return f === 'all';
    if (f === 'office' || f === 'field') return r.kind === f;
    if (f === 'nodev') return r.tracked && r.method !== 'device' && !r.device;
    return true;
  }
  function renderEmployees() {
    const list = document.getElementById('emList');
    if (!list) return;
    if (em.err) { list.innerHTML = '<div class="x-alert bad" style="margin:14px;">' + esc(em.err) + '</div>'; return; }
    if (!em.def) return;
    const sb = document.getElementById('enSchedBox');
    if (sb && !sb.firstChild) { sb.innerHTML = schedFields('en', null); document.getElementById('enMgrBox').innerHTML = mgrField('enMgr', '', ''); }
    const all = em.rows;
    document.getElementById('emFilters').innerHTML = EM_FILTERS.filter(function (f) { return (f[0] !== 'off' && f[0] !== 'left') || all.some(function (r) { return emMatch(r, f[0]); }); }).map(function (f) {
      const on = em.filter === f[0];
      const n = all.filter(function (r) { return emMatch(r, f[0]); }).length;
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="emSetFilter(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n + '</span></button>';
    }).join('');
    const q = em.q.toLowerCase();
    const rows = all.filter(function (r) {
      return emMatch(r, em.filter) && (!q || (r.name + ' ' + r.username + ' ' + r.dept + ' ' + r.title + ' ' + (r.phone || '') + ' ' + (r.pin || '')).toLowerCase().indexOf(q) !== -1);
    });
    document.getElementById('emMeta').textContent = rows.length + ' موظف';
    list.innerHTML = rows.length ? rows.map(emRow).join('') : '<div class="x-empty plain">ما أكو موظفين</div>';
  }
  window.emSetFilter = function (f) { em.filter = f; renderEmployees(); };
  window.emSearch = function (v) { em.q = String(v || '').trim(); renderEmployees(); };
  function emLeftPill(r) {
    if (!r.left) return '';
    return emGone(r) ? '<span class="x-pill bad">ترك العمل</span>' : '<span class="x-pill warn">آخر يوم ' + esc(arDate(r.left, false)) + '</span>';
  }
  function emStPill(r) {
    if (r.left) return emLeftPill(r);
    return r.disabled ? '<span class="x-pill bad">معطّل</span>' : !r.tracked ? '<span class="x-pill neutral">بدون بصمة</span>' :
      r.method === 'device' || r.method === 'both' ? '<span class="x-pill good">' + ic('fingerprint', 12) + (r.method === 'both' ? 'الجهاز والتطبيق' : 'جهاز البصمة') + (r.pin ? ' · <bdi dir="ltr">' + esc(r.pin) + '</bdi>' : '') + '</span>' :
      r.device ? '<span class="x-pill good">' + ic('fingerprint', 12) + 'جهاز مسجّل</span>' : '<span class="x-pill outline">بدون جهاز</span>';
  }
  function emRow(r) {
    const sub = [r.title || r.role, r.dept].filter(Boolean).join(' · ');
    const dim = r.disabled || emGone(r);
    return '<button type="button" class="em-row' + (dim ? ' off' : '') + '" data-u="' + esc(r.username) + '" onclick="emToggle(this.getAttribute(\'data-u\'))">' +
      avHtml(r.name, r.photo, dim ? 'soft' : '') +
      '<span class="ab-who"><b>' + esc(r.name) + '</b><span class="x-small">' + esc(sub) + '</span></span>' +
      '<span class="em-kind">' + (ROLE_KIND[r.kind] || '') + '</span>' +
      '<span class="ab-st">' + (r.cus && !dim ? '<span class="x-pill outline">' + ic('box', 12) + 'عهدة ' + r.cus + '</span>' : '') + emStPill(r) + '</span></button>';
  }

  // ── الدوام: الافتراضي، أو وقت من «أوقات الدوام»، أو مخصص (بداية/نهاية + سماحية)
  function schedOpts() {
    const d = em.def || { start: '08:00', end: '16:00', grace: 0 };
    return [['', 'الافتراضي', d.start, d.end, d.grace, d.grace]].concat((em.shifts || []).map(function (s) { return [s.id, s.name, s.start, s.end, s.late, s.early]; }));
  }
  function schedSum(v) {
    const o = schedOpts().find(function (x) { return x[0] === v; }) || schedOpts()[0];
    return '<span>البداية <b dir="ltr">' + esc(o[2]) + '</b></span><span>النهاية <b dir="ltr">' + esc(o[3]) + '</b></span><span>سماحية التأخير <b>' + o[4] + ' د</b></span><span>الخروج المبكر <b>' + o[5] + ' د</b></span>';
  }
  function graceField(id, label, v, ph) {
    return '<div class="x-field"><label for="' + id + '">' + label + '</label><div class="as-u"><input type="number" id="' + id + '" class="x-input" min="0" max="180" inputmode="numeric" placeholder="' + esc(ph) + '" value="' + esc(v || '') + '"><span aria-hidden="true">دقيقة</span></div></div>';
  }
  function schedFields(pre, r) {
    const opts = schedOpts(), cur = r ? r.sched || '' : '';
    const v = cur === 'مخصص' || opts.some(function (o) { return o[0] === cur; }) ? cur : '';
    const full = pre === 'ed' ? ' full' : '', sm = pre === 'ed' ? ' sm' : '';
    const custom = v === 'مخصص';
    return '<div class="x-field' + full + '"><label for="' + pre + 'Sched">الدوام</label><select id="' + pre + 'Sched" class="x-select' + sm + '" data-p="' + pre + '" onchange="emSched(this)">' +
      opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + ' · ' + esc(o[2]) + '–' + esc(o[3]) + '</option>'; }).join('') +
      '<option value="مخصص"' + (custom ? ' selected' : '') + '>مخصص</option></select></div>' +
      '<div class="em-sch' + full + '" id="' + pre + 'SchW"' + (custom ? '' : ' style="display:none;"') + '>' +
      '<div class="x-field"><label for="' + pre + 'Start">البداية</label><input type="time" id="' + pre + 'Start" class="x-input' + sm + '" value="' + esc(custom && r ? r.workStart : '') + '"></div>' +
      '<div class="x-field"><label for="' + pre + 'End">النهاية</label><input type="time" id="' + pre + 'End" class="x-input' + sm + '" value="' + esc(custom && r ? r.workEnd : '') + '"></div>' +
      graceField(pre + 'Late', 'سماحية التأخير', custom && r ? r.lateSet : '', em.def ? em.def.grace : 0) +
      graceField(pre + 'Early', 'سماحية الخروج المبكر', custom && r ? r.earlySet : '', em.def ? em.def.grace : 0) + '</div>' +
      '<div class="em-sum' + full + '" id="' + pre + 'SchS"' + (custom ? ' style="display:none;"' : '') + '>' + schedSum(v) + '</div>';
  }
  window.emSched = function (sel) {
    const pre = sel.getAttribute('data-p'), custom = sel.value === 'مخصص';
    document.getElementById(pre + 'SchW').style.display = custom ? '' : 'none';
    const s = document.getElementById(pre + 'SchS');
    s.style.display = custom ? 'none' : '';
    if (!custom) s.innerHTML = schedSum(sel.value);
    else {
      const a = document.getElementById(pre + 'Start'), b = document.getElementById(pre + 'End');
      if (!a.value && em.def) a.value = em.def.start;
      if (!b.value && em.def) b.value = em.def.end;
      a.focus();
    }
  };
  function schedOf(pre) {
    const el = document.getElementById(pre + 'Sched');
    if (!el) return {};
    if (el.value !== 'مخصص') return { sched: el.value, start: '', end: '', late: '', early: '' };
    const a = val(pre + 'Start'), b = val(pre + 'End');
    if (!a || !b || b <= a) { showToast('النهاية لازم بعد البداية', 'error'); document.getElementById(pre + (a ? 'End' : 'Start')).focus(); return null; }
    const g = function (id) { const x = val(id); return !x || (/^\d{1,3}$/.test(x) && +x <= 180) ? x : null; };
    const late = g(pre + 'Late'), early = g(pre + 'Early');
    if (late == null || early == null) { showToast('السماحية بين 0 و 180 دقيقة', 'error'); return null; }
    return { sched: 'مخصص', start: a, end: b, late: late, early: early };
  }

  // ═════════════ صفحة الموظف: البيانات، الحضور، الإجازات، الملفات، العقوبات، العهد، ترك العمل ═════════════
  if (!IC.laptop) IC.laptop = '<rect x="4" y="5" width="16" height="11" rx="1.8" stroke-width="1.8"></rect><path d="M2.5 19h19" stroke-width="1.8" stroke-linecap="round"></path>';
  if (!IC.car) IC.car = '<path d="M5 16V12l1.6-4.2A2 2 0 018.5 6.5h7a2 2 0 011.9 1.3L19 12v4" stroke-width="1.8" stroke-linejoin="round"></path><path d="M4 16h16v2.5a.5.5 0 01-.5.5H18a1 1 0 01-1-1v-1M7 18v1a1 1 0 01-1 1H4.5a.5.5 0 01-.5-.5V16M4.5 12h15" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="8" cy="14" r="1" fill="currentColor"></circle><circle cx="16" cy="14" r="1" fill="currentColor"></circle>';
  if (!IC.key) IC.key = '<circle cx="8" cy="15" r="4" stroke-width="1.8"></circle><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>';
  if (!IC.sim) IC.sim = '<path d="M7 3h7l4 4v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z" stroke-width="1.8" stroke-linejoin="round"></path><rect x="9" y="11" width="6" height="6" rx="1" stroke-width="1.6"></rect>';
  if (!IC.box) IC.box = '<path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" stroke-width="1.8" stroke-linejoin="round"></path><path d="M4 8l8 4 8-4M12 12v8" stroke-width="1.8" stroke-linejoin="round"></path>';
  if (!IC.flag) IC.flag = '<path d="M6 21V4M6 4h11l-2 4 2 4H6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>';
  const EP_TABS = [['info', 'البيانات'], ['att', 'الحضور'], ['lv', 'الإجازات'], ['files', 'الملفات'], ['pen', 'العقوبات'], ['cus', 'العهد'], ['left', 'ترك العمل']];
  const ER_L = {
    pen: { h: 'العقوبات', cat: 'النوع', title: 'السبب', num: 'رقم الكتاب', date: 'التاريخ', file: 'الكتاب', none: 'ما أكو عقوبات', need: 'اكتب السبب' },
    cus: { h: 'العهد', cat: 'الصنف', title: 'الوصف', num: 'الرقم التسلسلي', date: 'تاريخ الاستلام', file: 'وصل الاستلام', none: 'ما أكو عهد', need: 'اكتب الوصف' }
  };
  const ER_TONE = { 'تنبيه شفهي': 'neutral', 'إنذار أول': 'warn', 'إنذار ثاني': 'warn', 'إنذار نهائي': 'bad', 'إيقاف عن العمل': 'bad' };
  const ER_ICON = { 'لابتوب': 'laptop', 'موبايل': 'phone', 'سيارة': 'car', 'شريحة اتصال': 'sim', 'مفاتيح': 'key' };
  const OL_REASONS = ['استقالة', 'إنهاء خدمة', 'انتهاء العقد', 'أخرى'];
  window.emToggle = function (u) {
    em.open = u; em.confirm = ''; em.tab = 'info';
    em.p = { u: u, month: getTodayDateStr().slice(0, 7), att: {}, lv: undefined, bal: undefined, lvAdj: false, recs: undefined, files: undefined, edit: null, ret: '', del: '', drop: false };
    emView();
    const c = document.getElementById('adminContent');
    if (c && c.scrollIntoView) c.scrollIntoView({ block: 'start' });
    epLoadAtt(em.p.month);
    epLoadRecs();
    enrResume();
  };
  window.epBack = function () { em.open = ''; em.p = null; em.confirm = ''; emView(); };
  function epRow() { return em.rows.find(function (r) { return r.username === em.open; }) || null; }
  function epShell() {
    return '<div class="ep"><div class="ep-top"><button type="button" class="x-btn ghost sm" onclick="epBack()">' + ic('chevR', 16) + 'الموظفين</button></div>' +
      '<section class="x-card ep-head" id="epHead" aria-live="polite"><div class="x-loading">جارٍ التحميل...</div></section>' +
      '<div class="x-seg ep-tabs" role="tablist" aria-label="ملف الموظف" id="epTabs"></div><div id="epBody"></div></div>';
  }
  function epRender() {
    const head = document.getElementById('epHead');
    if (!head) return;
    const r = epRow();
    if (!r) {
      head.innerHTML = em.err ? '<div class="x-alert bad">' + esc(em.err) + '</div>' : em.def ? '<div class="x-empty plain">الموظف مو موجود</div>' : '<div class="x-loading">جارٍ التحميل...</div>';
      return;
    }
    epHead(r);
    epTabsHtml(r);
    epBody(r);
  }
  function epK(label, n, tone, sub) {
    return '<div><span class="l">' + label + '</span><span class="n' + (tone ? ' ' + tone : '') + '">' + n + '</span>' + (sub ? '<span class="s">' + sub + '</span>' : '') + '</div>';
  }
  function epHead(r) {
    const head = document.getElementById('epHead');
    if (!head) return;
    const sub = [r.title || r.role, r.dept].filter(Boolean).join(' · ');
    const sc = r.sched === 'مخصص' ? 'مخصص' : r.schedName || 'الافتراضي';
    const pills = '<span class="x-pill neutral">' + esc(r.role) + '</span>' + (ROLE_KIND[r.kind] ? '<span class="x-pill outline">' + ROLE_KIND[r.kind] + '</span>' : '') +
      (r.tracked || r.left ? '<span class="x-pill outline">' + ic('clock', 12) + esc(sc) + ' · <bdi dir="ltr">' + esc(r.workStart) + '–' + esc(r.workEnd) + '</bdi></span>' : '') + (r.mgr ? '<span class="x-pill outline">المدير: ' + esc(emName(r.mgr)) + '</span>' : '') + emStPill(r);
    const cur = getTodayDateStr().slice(0, 7), a = em.p.att[cur], p = a && a.person;
    let k = '';
    if (p) {
      k += epK('الحضور', p.present + '<small>/' + p.workDays + '</small>', '') + epK('التأخير', p.lateDays, p.lateDays ? 'warn' : '', p.lateMin ? fmtMin(p.lateMin) : '') +
        epK('الغياب', p.absent, p.absent ? 'bad' : '') + epK('الإجازات', p.leave, '');
    }
    k += epK('العقوبات', r.pen, r.pen ? 'warn' : '') + epK('العهد', r.cus, '', r.cus ? 'مستلمة' : '');
    head.innerHTML = '<div class="ep-id"><div class="ep-av"><label class="ep-avl" for="epPhoto" aria-label="' + (r.photo ? 'تغيير الصورة' : 'إضافة صورة') + '">' + avHtml(r.name, r.photo, r.disabled || emGone(r) ? 'soft' : '') +
      '<span class="ep-cam" aria-hidden="true">' + ic('camera', 14) + '</span></label><input type="file" id="epPhoto" accept="image/*" hidden onchange="epPhotoPick(this)">' +
      (r.photo ? '<button type="button" class="ep-avdel" aria-label="حذف الصورة" onclick="epPhotoDel(this)">' + ic('trash', 13) + '</button>' : '') + '</div><div class="t"><h2>' + esc(r.name) + '</h2>' +
      '<span class="x-small">' + esc(sub) + (r.hireDate ? ' · من ' + esc(rcYmdText(r.hireDate)) : '') + ' · <bdi dir="ltr">' + esc(r.username) + '</bdi></span><div class="ep-pills">' + pills + '</div></div></div>' +
      (p ? '<span class="x-label ep-kh">' + esc(monthLabel(cur)) + '</span>' : '') + '<div class="ep-k">' + k + '</div>';
  }
  // صورة الموظف: تنقص مربع من الوسط 320px JPEG بالمتصفح وبعدين تنرفع
  function avPrep(file) {
    return new Promise(function (ok, no) {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        const S = 320, w = img.naturalWidth, h = img.naturalHeight, s = Math.min(w, h);
        if (!s) { URL.revokeObjectURL(url); no(); return; }
        const c = document.createElement('canvas'); c.width = S; c.height = S;
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, S, S);
        g.drawImage(img, (w - s) / 2, (h - s) / 2, s, s, 0, 0, S, S);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { if (b) ok(b); else no(); }, 'image/jpeg', 0.86);
      };
      img.onerror = function () { URL.revokeObjectURL(url); no(); };
      img.src = url;
    });
  }
  function epPhotoDone(r, d, msg) {
    if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
    r.photo = d.photo || '';
    epHead(r);
    if (typeof window.myPhotoRefresh === 'function' && currentAdmin && currentAdmin.username === r.username) window.myPhotoRefresh();
    showToast(msg, 'success');
  }
  window.epPhotoPick = function (inp) {
    const f = inp.files && inp.files[0], r = epRow();
    inp.value = '';
    if (!f || !r) return;
    const lab = document.querySelector('.ep-avl');
    if (lab) lab.classList.add('busy');
    avPrep(f).then(function (blob) {
      return attPost({ action: 'empPhoto', target: r.username, op: 'set', file: blob });
    }).then(function (d) { epPhotoDone(r, d, 'انحفظت الصورة'); }).catch(function () { showToast('تعذّر رفع الصورة', 'error'); })
      .then(function () { const l = document.querySelector('.ep-avl'); if (l) l.classList.remove('busy'); });
  };
  window.epPhotoDel = function (btn) {
    const r = epRow();
    if (!r) return;
    if (!btn.classList.contains('ask')) { btn.classList.add('ask'); btn.setAttribute('aria-label', 'تأكيد حذف الصورة'); setTimeout(function () { btn.classList.remove('ask'); btn.setAttribute('aria-label', 'حذف الصورة'); }, 3000); return; }
    btn.disabled = true;
    attPost({ action: 'empPhoto', target: r.username, op: 'del' }).then(function (d) { epPhotoDone(r, d, 'انحذفت الصورة'); })
      .catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  function epTabsHtml(r) {
    const el = document.getElementById('epTabs');
    if (!el) return;
    el.innerHTML = EP_TABS.map(function (t) {
      const on = em.tab === t[0], n = t[0] === 'pen' ? r.pen : t[0] === 'cus' ? r.cus : 0;
      return '<button type="button" role="tab" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="epTab(\'' + t[0] + '\')">' + t[1] +
        (n ? '<span class="n">' + n + '</span>' : '') + (t[0] === 'left' && r.left ? '<span class="dot" aria-hidden="true"></span>' : '') + '</button>';
    }).join('');
  }
  window.epTab = function (t) {
    em.tab = t; em.confirm = '';
    em.p.edit = null; em.p.ret = ''; em.p.del = ''; em.p.drop = false; em.p.lvAdj = false;
    const r = epRow();
    if (!r) return;
    epTabsHtml(r);
    epBody(r);
    emCrumbs();
    if (t === 'lv' && em.p.lv === undefined) epLoadLv(r);
    if (t === 'left' && em.p.files === undefined) epLoadFiles();
  };
  function epLoadAtt(month) {
    const p = em.p, u = em.open;
    hrGet('attMonth&month=' + month + '&target=' + encodeURIComponent(u)).then(function (d) {
      if (em.p !== p) return;
      p.att[month] = d.result === 'success' ? { person: d.person, days: d.days || [] } : { err: d.error || 'x' };
      const r = epRow();
      if (!r) return;
      if (month === getTodayDateStr().slice(0, 7)) epHead(r);
      if (em.tab === 'att' && p.month === month) epBody(r);
    }).catch(function () { if (em.p === p) { p.att[month] = { err: 'network' }; const r = epRow(); if (r && em.tab === 'att') epBody(r); } });
  }
  function epLoadRecs() {
    const p = em.p;
    return hrGet('erList&target=' + encodeURIComponent(em.open)).then(function (d) {
      if (em.p !== p) return;
      p.recs = d.result === 'success' ? d : null;
      const r = epRow();
      if (r && (em.tab === 'pen' || em.tab === 'cus' || em.tab === 'left')) epBody(r);
    }).catch(function () { if (em.p === p) { p.recs = null; const r = epRow(); if (r && (em.tab === 'pen' || em.tab === 'cus')) epBody(r); } });
  }
  function epLoadLv(r) {
    const p = em.p;
    hrGet('lvBalance&target=' + encodeURIComponent(r.username)).then(function (d) {
      if (em.p !== p) return;
      p.bal = d.result === 'success' ? d : null;
      if (em.tab === 'lv') epBody(r);
    }).catch(function () { if (em.p === p) { p.bal = null; if (em.tab === 'lv') epBody(r); } });
    hrGet('getMyLeaveRequests&rep=' + encodeURIComponent(r.name)).then(function (d) {
      if (em.p !== p) return;
      p.lv = d.result === 'success' ? d.requests || [] : null;
      if (em.tab === 'lv') epBody(r);
    }).catch(function () { if (em.p === p) { p.lv = null; if (em.tab === 'lv') epBody(r); } });
  }
  function epLoadFiles() {
    const p = em.p;
    hrGet('pfList&kind=emp&id=' + encodeURIComponent(em.open)).then(function (d) {
      if (em.p !== p) return;
      p.files = d.result === 'success' ? (d.files || []).length : null;
      const r = epRow();
      if (r && em.tab === 'left') epBody(r);
    }).catch(function () { if (em.p === p) p.files = null; });
  }
  function epBody(r) {
    const b = document.getElementById('epBody');
    if (!b) return;
    const t = em.tab;
    if (t === 'info') b.innerHTML = '<section class="x-card"><div class="ep-info">' + emDetail(r) + '</div></section>';
    else if (t === 'att') b.innerHTML = epAtt(r);
    else if (t === 'lv') b.innerHTML = epLv();
    else if (t === 'files') { b.innerHTML = '<section class="x-card">' + pfBox('emp', r.username) + '</section>'; pfMount('emp', r.username); }
    else if (t === 'pen' || t === 'cus') b.innerHTML = erSection(t);
    else b.innerHTML = epLeft(r);
  }
  // ── الحضور (نفس حساب ملخص الشهر)
  function epAtt(r) {
    const a = em.p.att[em.p.month];
    let h = '<section class="x-card flush"><div class="ep-mh">' + monthNav('epMonT', em.p.month, 'epMonth') + '</div>';
    if (!a) h += '<div class="x-loading" style="padding:16px 20px;">جارٍ التحميل...</div>';
    else if (a.err) h += '<div class="x-empty plain">' + (a.err === 'missing' ? 'مو مشمول بالبصمة' : 'تعذّر التحميل') + '</div>';
    else {
      const p = a.person;
      h += '<div class="ep-k ep-km">' + epK('أيام الدوام', p.workDays, '') + epK('الحضور', p.present, '') + epK('التأخير', p.lateDays, p.lateDays ? 'warn' : '', p.lateMin ? fmtMin(p.lateMin) : '') +
        epK('الخروج المبكر', p.earlyDays || 0, p.earlyDays ? 'warn' : '', p.earlyMin ? fmtMin(p.earlyMin) : '') + epK('الغياب', p.absent, p.absent ? 'bad' : '') + epK('الإجازات', p.leave, '', p.hourLeaveMin ? 'زمنية ' + fmtMin(p.hourLeaveMin) : '') +
        epK('ساعات العمل', p.workMin ? fmtMin(p.workMin) : '0', '') + epK('الإضافي', (p.otMin || 0) + (p.offMin || 0) ? fmtMin((p.otMin || 0) + (p.offMin || 0)) : '0', (p.otMin || p.offMin) ? 'good' : '') + '</div>' +
        dayList(a.days, emGone(r) ? '' : r.username);
    }
    return h + '</section>';
  }
  window.epMonth = function (d) {
    const r = epRow();
    if (!r) return;
    em.p.month = shiftMonth(em.p.month, d);
    epBody(r);
    if (!em.p.att[em.p.month]) epLoadAtt(em.p.month);
  };
  // ── الإجازات
  function lvTone(s) { s = String(s || ''); return /موافق/.test(s) ? ['good', 'موافق عليها'] : /رفض|مرفوض/.test(s) ? ['bad', 'مرفوضة'] : /معل/.test(s) ? ['warn', 'معلّقة'] : ['outline', s || '—']; }
  function lvNum(n) { n = Math.round((+n || 0) * 2) / 2; return n < 0 ? '<bdi dir="ltr">' + n + '</bdi>' : String(n); }
  function lvSigned(n) { n = Math.round((+n || 0) * 2) / 2; return '<bdi dir="ltr">' + (n > 0 ? '+' : '') + n + '</bdi>'; }
  function epBal() {
    const B = em.p.bal;
    let h = '<section class="x-card flush"><div class="x-card-head" style="padding:14px 20px 6px;"><h2>رصيد الإجازات' + (B ? ' · ' + B.year : '') + '</h2>' +
      (B && B.canAdjust && !em.p.lvAdj ? '<button type="button" class="x-btn ghost sm" onclick="epLvAdj(1)">' + ic('sliders', 16) + 'تعديل الرصيد</button>' : '') + '</div>';
    if (B === undefined) return h + '<div class="x-loading" style="padding:16px 20px;">جارٍ التحميل...</div></section>';
    if (B === null) return h + '<div class="x-alert bad" style="margin:14px;">تعذّر التحميل</div></section>';
    const m = parseInt(getTodayDateStr().slice(5, 7), 10);
    const upto = String(B.year) === getTodayDateStr().slice(0, 4) ? 'لغاية ' + AR_MONTHS[m - 1] : '';
    h += '<div class="ep-k ep-km k4">' + epK('المتبقي', lvNum(B.balance) + '<small> يوم</small>', B.balance > 0 ? 'good' : 'bad') +
      epK('المستحق', lvNum(B.entitled), '', upto) +
      epK('المأخوذ', lvNum(B.used), '') + epK('معلّقة', lvNum(B.pending), B.pending ? 'warn' : '') + '</div>';
    if (em.p.lvAdj) {
      h += '<div class="er-pnl new"><div class="er-form"><div class="x-field"><label for="lvAdjN">الرصيد الحالي (يوم)</label><input type="number" id="lvAdjN" class="x-input sm" step="0.5" min="-365" max="365" inputmode="decimal" value="' + esc(String(B.balance)) + '"></div>' +
        '<div class="x-field"><label for="lvAdjNote">ملاحظة</label><input type="text" id="lvAdjNote" class="x-input sm" maxlength="200"></div></div>' +
        '<div class="x-row-flex" style="gap:8px;"><button type="button" class="x-btn sm" onclick="epLvAdjSave(this)">' + ic('check', 16) + 'حفظ</button><button type="button" class="x-btn ghost sm" onclick="epLvAdj(0)">إلغاء</button></div></div>';
    }
    if (B.adj && B.adj.length) {
      h += '<div class="x-list">' + B.adj.map(function (a) {
        return '<div class="x-li"><span class="ic neutral">' + ic('sliders', 18) + '</span><div class="x-titles"><span class="t">الرصيد صار ' + lvNum(a.bal) + ' يوم</span>' +
          '<span class="s">' + [lvSigned(a.d), esc(a.by), esc(a.at ? rcYmdText(a.at.slice(0, 10)) : ''), esc(a.note)].filter(Boolean).join(' · ') + '</span></div></div>';
      }).join('') + '</div>';
    }
    return h + '</section>';
  }
  window.epLvAdj = function (on) {
    if (!em.p) return;
    em.p.lvAdj = !!on;
    const r = epRow();
    if (r) epBody(r);
    if (on) { const i = document.getElementById('lvAdjN'); if (i) { i.focus(); i.select(); } }
  };
  window.epLvAdjSave = function (btn) {
    const p = em.p, r = epRow();
    if (!p || !r) return;
    const v = String(document.getElementById('lvAdjN').value || '').trim();
    if (!/^-?\d{1,3}(\.5|\.0)?$/.test(v)) { showToast('الرقم غلط', 'error'); return; }
    btn.disabled = true;
    attPost({ action: 'lvAdjust', target: r.username, bal: v, note: document.getElementById('lvAdjNote').value }).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); return; }
      showToast(d.unchanged ? 'نفس الرصيد' : 'انحفظ الرصيد', 'success');
      if (em.p !== p) return;
      p.lvAdj = false; p.bal = undefined;
      epBody(r);
      epLoadLv(r);
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.epLvEd = function (k) { if (!em.p) return; em.p.lvEd = k && em.p.lvEd !== k ? k : ''; em.p.lvDel = ''; const r = epRow(); if (r) epBody(r); };
  window.epLvDel = function (k) { if (!em.p) return; em.p.lvDel = k && em.p.lvDel !== k ? k : ''; em.p.lvEd = ''; const r = epRow(); if (r) epBody(r); };
  LV_ED.emp = {
    done: function () { const p = em.p, r = epRow(); if (!p || !r) return; p.lvEd = ''; p.lvDel = ''; p.lv = undefined; p.bal = undefined; epBody(r); epLoadLv(r); },
    cancel: function () { window.epLvEd(''); }
  };
  function epLv() {
    const L = em.p.lv;
    em.p.lvName = (epRow() || {}).name || '';
    let h = epBal() + '<section class="x-card flush"><div class="x-card-head" style="padding:14px 20px 6px;"><h2>الإجازات</h2>';
    if (L && L.length) {
      const c = { good: 0, warn: 0, bad: 0 };
      L.forEach(function (x) { const t = lvTone(x.status)[0]; if (c[t] != null) c[t]++; });
      h += '<span class="meta">' + [c.good ? 'موافق عليها ' + c.good : '', c.warn ? 'معلّقة ' + c.warn : '', c.bad ? 'مرفوضة ' + c.bad : ''].filter(Boolean).join(' · ') + '</span>';
    }
    h += '</div>';
    if (L === undefined) h += '<div class="x-loading" style="padding:16px 20px;">جارٍ التحميل...</div>';
    else if (L === null) h += '<div class="x-alert bad" style="margin:14px;">تعذّر التحميل</div>';
    else if (!L.length) h += '<div class="x-empty plain">ما أكو إجازات</div>';
    else {
      h += '<div class="x-list">' + L.map(function (x) {
        const st = lvTone(x.status);
        const when = !x.to || x.to === x.from ? rcYmdText(x.from) : rcYmdText(x.from) + ' ← ' + rcYmdText(x.to);
        const k = 'R' + (parseInt(x.rowNumber, 10) || 0), can = canDecideLeaves() && x.rowNumber, rej = st[0] === 'bad';
        const open = can && !rej && em.p.lvEd === k, del = can && em.p.lvDel === k;
        const lv = { src: 'R', id: x.rowNumber, name: em.p.lvName || '', type: x.type || 'إجازة', duration: x.duration, from: x.from, to: x.to || x.from, reason: x.reason };
        return '<div class="x-li"><span class="ic ' + (st[0] === 'outline' ? 'neutral' : st[0] === 'warn' ? 'warn' : st[0] === 'bad' ? 'bad' : 'info') + '">' + ic('calendar', 18) + '</span>' +
          '<div class="x-titles"><span class="t">' + esc(x.type || 'إجازة') + (x.duration ? ' · ' + esc(x.duration) : '') + '</span><span class="s">' + esc(when) + (x.reason ? ' · ' + esc(x.reason) : '') + '</span></div>' +
          '<span class="x-pill ' + st[0] + '">' + esc(st[1]) + '</span>' +
          (can ? '<div class="lv-it-s">' + (rej ? '' : '<button type="button" class="icon-btn" aria-label="تعديل الإجازة" aria-expanded="' + open + '" onclick="epLvEd(\'' + k + '\')">' + ic('pen', 16) + '</button>') +
            '<button type="button" class="icon-btn" style="color:var(--bad-fg);" aria-label="حذف الإجازة" aria-expanded="' + del + '" onclick="epLvDel(\'' + k + '\')">' + ic('trash', 16) + '</button></div>' : '') + '</div>' +
          (open ? '<div class="er-pnl new">' + lvEdFormHtml(k, lv, 'emp') + '</div>' : '') +
          (del ? '<div class="er-pnl new">' + lvDelHtml(k, lv, 'emp') + '</div>' : '');
      }).join('') + '</div>';
    }
    return h + '</section>';
  }
  // ── العقوبات والعهد
  function erSection(kind) {
    const R = em.p.recs, L = ER_L[kind], e = em.p.edit;
    let h = '<section class="x-card flush"><div class="x-card-head" style="padding:14px 20px 6px;"><h2>' + L.h + '</h2>' +
      (R ? '<button type="button" class="x-btn sm" onclick="erEdit(\'' + kind + '\', \'new\')">' + ic('plus', 16) + 'إضافة</button>' : '') + '</div>';
    if (R === undefined) return h + '<div class="x-loading" style="padding:16px 20px;">جارٍ التحميل...</div></section>';
    if (R === null) return h + '<div class="x-alert bad" style="margin:14px;">تعذّر التحميل</div></section>';
    if (e && e.kind === kind && e.id === 'new') h += '<div class="er-pnl new">' + erForm(kind, null) + '</div>';
    let list = R.records.filter(function (x) { return x.kind === kind; });
    if (kind === 'cus') list = list.filter(function (x) { return x.status === 'held'; }).concat(list.filter(function (x) { return x.status !== 'held'; }));
    if (list.length) h += '<div class="er-list">' + list.map(erRowHtml).join('') + '</div>';
    else if (!(e && e.id === 'new')) h += '<div class="x-empty plain">' + L.none + '</div>';
    return h + '</section>';
  }
  function erRowHtml(x) {
    const e = em.p.edit, open = e && e.id === x.id, ret = em.p.ret === x.id, id = esc(x.id);
    const tone = x.kind === 'pen' ? ER_TONE[x.cat] || 'neutral' : x.status === 'back' ? 'good' : 'info';
    const icon = x.kind === 'pen' ? 'flag' : ER_ICON[x.cat] || 'box';
    const meta = [x.kind === 'cus' ? esc(x.cat) : '', esc(rcYmdText(x.date)), x.num ? (x.kind === 'pen' ? 'رقم ' : '') + '<bdi dir="ltr">' + esc(x.num) + '</bdi>' : '', esc(x.by)].filter(Boolean).join(' · ');
    const pill = x.kind === 'pen' ? '<span class="x-pill ' + tone + '">' + esc(x.cat) + '</span>' : x.status === 'back' ? '<span class="x-pill good">مرجعة</span>' : '<span class="x-pill info">مستلمة</span>';
    let h = '<div class="er-row' + (open || ret ? ' open' : '') + (x.status === 'back' ? ' done' : '') + '"><span class="ic ' + tone + '">' + ic(icon, 18) + '</span>' +
      '<div class="er-main"><b>' + esc(x.title) + '</b><span class="x-small">' + meta + '</span>' + (x.details ? '<span class="d">' + esc(x.details) + '</span>' : '') +
      (x.status === 'back' ? '<span class="x-small back">' + ic('check', 13) + 'رجعت ' + esc(rcYmdText(x.backDate)) + (x.backNote ? ' · ' + esc(x.backNote) : '') + '</span>' : '') + '</div>' +
      '<div class="er-side">' + pill +
      (x.file ? '<button type="button" class="icon-btn" aria-label="' + esc(x.file.name) + '" title="' + esc(x.file.name) + '" onclick="erOpen(\'' + id + '\')">' + ic('doc', 16) + '</button>' : '') +
      (x.kind === 'cus' && x.status === 'held' ? '<button type="button" class="x-btn ghost sm" aria-pressed="' + ret + '" onclick="erRet(\'' + id + '\')">' + ic('refresh', 15) + 'إرجاع</button>' : '') +
      '<button type="button" class="icon-btn" aria-label="تعديل ' + esc(x.title) + '" aria-expanded="' + !!open + '" onclick="erEdit(\'' + x.kind + '\', \'' + id + '\')">' + ic('pen', 16) + '</button></div></div>';
    if (open) h += '<div class="er-pnl">' + erForm(x.kind, x) + '</div>';
    if (ret) {
      h += '<div class="er-pnl"><div class="er-form"><div class="x-field"><label for="erBackD">تاريخ الإرجاع</label><input type="date" id="erBackD" class="x-input sm" value="' + getTodayDateStr() + '"></div>' +
        '<div class="x-field"><label for="erBackN">ملاحظة</label><input type="text" id="erBackN" class="x-input sm" maxlength="300"></div></div>' +
        '<div class="rc-acts"><button type="button" class="x-btn sm" id="erBackBtn" onclick="erReturn()">' + ic('check', 16) + 'تأكيد الإرجاع</button><button type="button" class="x-btn ghost sm" onclick="erRet(\'\')">إلغاء</button></div></div>';
    }
    return h;
  }
  function erForm(kind, x) {
    const L = ER_L[kind], cats = (em.p.recs && em.p.recs.cats && em.p.recs.cats[kind]) || [], st = em.p.recs && em.p.recs.storage;
    const has = x && x.file && !em.p.drop;
    let h = '<div class="er-form">' +
      '<div class="x-field"><label for="erCat">' + L.cat + '</label><select id="erCat" class="x-select sm">' + cats.map(function (c) { return '<option' + (x && x.cat === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div>' +
      '<div class="x-field"><label for="erDate">' + L.date + '</label><input type="date" id="erDate" class="x-input sm" value="' + esc(x ? x.date : getTodayDateStr()) + '"></div>' +
      '<div class="x-field full"><label for="erTitle">' + L.title + '</label><input type="text" id="erTitle" class="x-input sm" maxlength="150" autocomplete="off" value="' + esc(x ? x.title : '') + '"></div>' +
      '<div class="x-field"><label for="erNum">' + L.num + '</label><input type="text" id="erNum" class="x-input sm" maxlength="60" dir="auto" autocomplete="off" value="' + esc(x ? x.num : '') + '"></div>' +
      '<div class="x-field"><span class="x-label">' + L.file + '</span><div class="er-file">' +
      (st ? '<label class="x-btn ghost sm pf-up">' + ic('upload', 15) + '<span id="erFileL">' + (has ? 'تبديل' : 'اختيار ملف') + '</span><input type="file" id="erFile" accept="' + PF_ACCEPT + '" aria-label="' + L.file + '" onchange="erPick(this)"></label>' : '') +
      '<span class="nm" id="erFileN">' + (has ? esc(x.file.name) : '') + '</span>' +
      (has ? '<button type="button" class="icon-btn" aria-label="إزالة المرفق" onclick="erDrop()">' + ic('x', 14) + '</button>' : '') + '</div></div>' +
      '<div class="x-field full"><label for="erDet">التفاصيل</label><textarea id="erDet" class="x-textarea" maxlength="2000">' + esc(x ? x.details : '') + '</textarea></div></div>';
    if (x && em.p.del === x.id) {
      h += '<div class="x-alert bad" role="alertdialog" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="x-grow" style="font-weight:600;">حذف «' + esc(x.title) + '» نهائيًا؟</span>' +
        '<button type="button" class="x-btn danger sm" onclick="erDelete(this)">حذف</button><button type="button" class="x-btn ghost sm" onclick="erAskDel(\'\')">إلغاء</button></div>';
    }
    h += '<div class="rc-acts"><button type="button" class="x-btn sm" id="erBtn" onclick="erSave()">' + ic('check', 16) + '<span>حفظ</span></button><button type="button" class="x-btn ghost sm" onclick="erEdit(\'\')">إلغاء</button>' +
      (x && x.kind === 'cus' && x.status === 'back' ? '<button type="button" class="x-btn ghost sm" onclick="erUndo(this)">' + ic('refresh', 15) + 'إلغاء الإرجاع</button>' : '') +
      (x ? '<button type="button" class="x-btn ghost sm danger" onclick="erAskDel(\'' + esc(x.id) + '\')">' + ic('trash', 15) + 'حذف</button>' : '') + '</div>';
    return h;
  }
  function erRerender() { const r = epRow(); if (r) epBody(r); }
  window.erEdit = function (kind, id) {
    const e = em.p.edit;
    em.p.edit = !id || (e && e.id === id) ? null : { kind: kind, id: id };
    em.p.ret = ''; em.p.del = ''; em.p.drop = false;
    erRerender();
    const f = document.getElementById('erTitle');
    if (f && em.p.edit && id === 'new') f.focus();
  };
  window.erRet = function (id) { em.p.ret = !id || em.p.ret === id ? '' : id; em.p.edit = null; erRerender(); };
  window.erAskDel = function (id) { em.p.del = id || ''; erRerender(); };
  window.erDrop = function () {
    em.p.drop = true;
    const n = document.getElementById('erFileN'), l = document.getElementById('erFileL'), inp = document.getElementById('erFile');
    if (n) n.innerHTML = '<s>' + esc(n.textContent) + '</s>';
    if (l) l.textContent = 'اختيار ملف';
    if (inp) inp.value = '';
  };
  window.erPick = function (inp) {
    const f = inp.files && inp.files[0];
    if (!f) return;
    const bad = f.size > PF_MAX ? 'too_large' : !PF_EXT.test(f.name || '') ? 'bad_type' : '';
    if (bad) { inp.value = ''; showToast(pfErr(bad), 'error'); return; }
    document.getElementById('erFileN').textContent = f.name;
    document.getElementById('erFileL').textContent = 'تبديل';
  };
  function erSend(fields, file, onPct) {
    return new Promise(function (resolve) {
      const body = new FormData();
      body.append('username', (currentAdmin && currentAdmin.username) || '');
      body.append('password', (currentAdmin && currentAdmin.pass) || '');
      Object.keys(fields).forEach(function (k) { if (fields[k] != null) body.append(k, fields[k]); });
      if (file) { body.append('fileName', file.name); body.append('file', file, file.name); }
      const x = new XMLHttpRequest();
      x.open('POST', WEB_APP_URL);
      if (onPct) x.upload.onprogress = function (e) { if (e.lengthComputable) onPct(Math.round(e.loaded / e.total * 100)); };
      x.onload = function () { let d = {}; try { d = JSON.parse(x.responseText); } catch (e) {} resolve(d.result ? d : { result: 'error', error: 'x' }); };
      x.onerror = function () { resolve({ result: 'error', error: 'network' }); };
      x.send(body);
    });
  }
  function erDone(d, msg) {
    if (d.result !== 'success') { showToast(pfErr(d.error), 'error'); return false; }
    showToast(msg, 'success');
    em.p.edit = null; em.p.ret = ''; em.p.del = ''; em.p.drop = false;
    epLoadRecs();
    loadEmployees();
    return true;
  }
  window.erSave = function () {
    const e = em.p.edit;
    if (!e) return;
    const f = { action: 'erSave', id: e.id === 'new' ? '' : e.id, target: em.open, kind: e.kind, cat: val('erCat'), date: val('erDate'), title: val('erTitle'), num: val('erNum'), details: document.getElementById('erDet').value };
    if (!f.title) { showToast(ER_L[e.kind].need, 'error'); document.getElementById('erTitle').focus(); return; }
    if (!f.date) { showToast('اختار التاريخ', 'error'); document.getElementById('erDate').focus(); return; }
    const inp = document.getElementById('erFile'), file = (inp && inp.files && inp.files[0]) || null;
    if (!file && em.p.drop) f.dropFile = '1';
    const btn = document.getElementById('erBtn'), lab = btn.querySelector('span');
    btn.disabled = true;
    erSend(f, file, file ? function (p) { lab.textContent = 'جارٍ الرفع ' + p + '%'; } : null).then(function (d) {
      btn.disabled = false;
      lab.textContent = 'حفظ';
      erDone(d, 'انحفظ');
    });
  };
  window.erReturn = function () {
    const date = val('erBackD');
    if (!date) { showToast('اختار التاريخ', 'error'); return; }
    const btn = document.getElementById('erBackBtn');
    btn.disabled = true;
    attPost({ action: 'erReturn', id: em.p.ret, date: date, note: val('erBackN') }).then(function (d) { btn.disabled = false; erDone(d, 'انسجّل الإرجاع'); })
      .catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.erUndo = function (btn) {
    btn.disabled = true;
    attPost({ action: 'erReturn', id: em.p.edit.id, op: 'undo' }).then(function (d) { btn.disabled = false; erDone(d, 'انلغى الإرجاع'); })
      .catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.erDelete = function (btn) {
    btn.disabled = true;
    attPost({ action: 'erDelete', id: em.p.del }).then(function (d) { btn.disabled = false; erDone(d, 'انحذف'); })
      .catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.erOpen = function (id) {
    const x = em.p.recs && em.p.recs.records.find(function (y) { return y.id === id; });
    if (!x || !x.file) return;
    loadFilesJs().then(function () {
      window.flViewer({ name: x.file.name, size: x.file.size }, function (mode) {
        return hrGet('erLink&id=' + encodeURIComponent(id) + '&mode=' + mode).then(function (d) { if (d.result !== 'success') throw d.error || 'x'; return d; });
      });
    }).catch(function () { showToast('تعذّر التحميل', 'error'); });
  };
  // ── ترك العمل + قائمة التسليم
  function olItem(ok, icon, t, s, act) {
    return '<div class="x-li"><span class="ic ' + (ok === true ? 'good' : ok === false ? 'warn' : 'neutral') + '">' + ic(ok === true ? 'check' : icon, 18) + '</span>' +
      '<div class="x-titles"><span class="t">' + t + '</span>' + (s ? '<span class="s">' + s + '</span>' : '') + '</div>' + (act || '') + '</div>';
  }
  function epLeft(r) {
    const R = em.p.recs, held = R ? R.records.filter(function (x) { return x.kind === 'cus' && x.status === 'held'; }) : null;
    const allCus = R ? R.records.filter(function (x) { return x.kind === 'cus'; }).length : 0;
    let h = '<div class="x-cols users-cols"><section class="x-card" aria-labelledby="olT"><h2 class="x-h2" id="olT">ترك العمل</h2>' +
      '<div class="x-field"><label for="olDate">آخر يوم دوام</label><input type="date" id="olDate" class="x-input" value="' + esc(r.left || '') + '"' + (r.hireDate ? ' min="' + esc(r.hireDate) + '"' : '') + '></div>' +
      segHtml('olWhy', 'السبب', OL_REASONS.map(function (x) { return [x, x]; }), r.leftReason || OL_REASONS[0]) +
      '<div class="x-field"><label for="olNote">ملاحظات</label><textarea id="olNote" class="x-textarea" maxlength="1000">' + esc(r.leftNote || '') + '</textarea></div>';
    if (em.confirm === 'clr') {
      h += '<div class="x-alert bad" role="alertdialog" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="x-grow" style="font-weight:600;">إلغاء ترك العمل لـ' + esc(r.name) + '؟</span>' +
        '<button type="button" class="x-btn danger sm" onclick="olClear(this)">إلغاء ترك العمل</button><button type="button" class="x-btn ghost sm" onclick="emAsk(\'\')">رجوع</button></div>';
    }
    h += '<div class="rc-acts"><button type="button" class="x-btn" id="olBtn" onclick="olSave()">' + ic('check', 18) + 'حفظ</button>' +
      (r.left && em.confirm !== 'clr' ? '<button type="button" class="x-btn ghost danger" onclick="emAsk(\'clr\')">' + ic('refresh', 16) + 'إلغاء ترك العمل</button>' : '') + '</div></section>';
    h += '<section class="x-card flush" aria-labelledby="olCT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="olCT">قائمة التسليم</h2></div><div class="x-list ep-chk">';
    h += held === null ? olItem(null, 'box', 'العهد', R === null ? 'تعذّر التحميل' : 'جارٍ التحميل...') :
      held.length ? olItem(false, 'box', held.length === 1 ? 'عهدة وحدة باقية' : held.length + ' عهد باقية', held.map(function (x) { return esc(x.title); }).join('، '), '<button type="button" class="x-btn ghost sm" onclick="epTab(\'cus\')">العهد</button>') :
      olItem(true, 'box', allCus ? 'كل العهد مرجعة' : 'ما عنده عهد', allCus ? allCus + ' مسجّلة' : '');
    const canOff = r.role === 'موظف';
    h += r.disabled ? olItem(true, 'lock', 'الحساب معطّل', '') :
      olItem(false, 'lock', 'الحساب فعّال', '', canOff ? '<button type="button" class="x-btn ghost sm" onclick="emAsk(\'off2\')">تعطيل</button>' : '');
    if (em.confirm === 'off2' && !r.disabled) {
      h += '<div class="x-alert bad" role="alertdialog" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 14px;"><span class="x-grow" style="font-weight:600;">تعطيل حساب ' + esc(r.name) + '؟</span>' +
        '<button type="button" class="x-btn danger sm" onclick="emSetDisabled(true)">تعطيل</button><button type="button" class="x-btn ghost sm" onclick="emAsk(\'\')">إلغاء</button></div>';
    }
    const fc = em.p.files;
    h += olItem(fc ? true : null, 'folder', 'الملفات', fc === undefined ? 'جارٍ التحميل...' : fc === null ? 'تعذّر التحميل' : fc ? pfCount(fc) + ' · محفوظة' : pfCount(0), '<button type="button" class="x-btn ghost sm" onclick="epTab(\'files\')">الملفات</button>');
    h += r.left ? olItem(true, 'calendar', 'آخر يوم', esc(rcYmdText(r.left)) + (r.leftReason ? ' · ' + esc(r.leftReason) : '')) : olItem(null, 'calendar', 'آخر يوم', '—');
    return h + '</div></section></div>';
  }
  window.olSave = function () {
    const r = epRow();
    if (!r) return;
    const f = { action: 'empOffboard', target: em.open, date: val('olDate'), reason: segVal('olWhy'), note: document.getElementById('olNote').value };
    if (!f.date) { showToast('اختار آخر يوم', 'error'); document.getElementById('olDate').focus(); return; }
    if (r.hireDate && f.date < r.hireDate) { showToast('آخر يوم قبل تاريخ التعيين', 'error'); return; }
    const btn = document.getElementById('olBtn');
    btn.disabled = true;
    attPost(f).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast(d.error === 'before_hire' ? 'آخر يوم قبل تاريخ التعيين' : errText(d.error), 'error'); return; }
      showToast('انحفظ', 'success');
      em.confirm = '';
      loadEmployees();
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  window.olClear = function (btn) { emPost({ action: 'empOffboard', target: em.open, op: 'clear' }, 'انلغى ترك العمل', btn); };

  // ── جهاز البصمة: الموظف ينسجل على الجهاز وبصمته تنطلب من هنا (الجهاز يطلع شاشة البصمة)
  let enr = { u: '', v: null, busy: false, sync: 0, timer: 0, t0: 0 };
  const ENR_ST = { sync: ['outline', 'جاري تجهيز الجهاز'], pending: ['outline', 'بانتظار الجهاز'], sent: ['warn', 'الجهاز ينتظر البصمة'], done: ['good', 'انسجلت البصمة'], failed: ['bad', 'ما انسجلت'], timeout: ['bad', 'انتهى الوقت'] };
  function enrLive(v) { return !!v && (v.status === 'pending' || v.status === 'sent'); }
  function epEnrHtml(r) {
    const devs = em.devs || [];
    const mine = enr.u === r.username;
    const v = mine && enr.v ? enr.v : r.enr;
    const st = mine && enr.sync ? 'sync' : v ? (v.status === 'failed' && v.ret === 'timeout' ? 'timeout' : v.status) : '';
    const live = st === 'sync' || enrLive(v);
    // أكثر من جهاز: الجهاز المختار، وإلا أول جهاز الموظف مو مسجّل عليه
    const onList = r.devOn || [], multi = devs.length > 1;
    const bySn = function (sn) { return sn ? devs.find(function (d) { return d.sn === sn; }) : null; };
    const dev = (live && v && bySn(v.sn)) || (mine && bySn(enr.sn)) || (multi && devs.find(function (d) { return onList.indexOf(d.sn) < 0; })) || (v && bySn(v.sn)) || devs[0] || null;
    const on = !!(dev && dev.online);
    const sub = (r.pin ? 'رقم <bdi dir="ltr">' + esc(r.pin) + '</bdi>' : 'بدون رقم') + ' · ' + (dev ? esc(dev.name) : 'ما أكو جهاز');
    let side = multi ? devs.map(function (d) { const y = onList.indexOf(d.sn) >= 0; return '<span class="x-pill ' + (y ? 'good' : 'outline') + '">' + (y ? ic('check', 12) : '') + esc(d.name) + '</span>'; }).join('')
      : r.onDev === true ? '<span class="x-pill good">على الجهاز</span>' : r.onDev === false ? '<span class="x-pill outline">مو على الجهاز</span>' : '';
    if (ENR_ST[st]) side += '<span class="x-pill ' + ENR_ST[st][0] + (live ? ' live' : '') + '" role="status">' + ENR_ST[st][1] + (st === 'failed' && v.ret && v.ret !== 'cancel' ? ' <bdi dir="ltr">(' + esc(v.ret) + ')</bdi>' : '') + '</span>';
    if (devs.length && !on) side += '<span class="x-pill warn">الجهاز مقطوع</span>';
    const sel = devs.length > 1 && !live ? '<select id="enrDev" class="x-select sm" aria-label="الجهاز" onchange="enrPick(this.value)">' + devs.map(function (d) { return '<option value="' + esc(d.sn) + '"' + (dev && d.sn === dev.sn ? ' selected' : '') + '>' + esc(d.name) + '</option>'; }).join('') + '</select>' : '';
    const again = st === 'failed' || st === 'timeout';
    const btn = devs.length ? '<button type="button" class="x-btn sm' + ((multi ? dev && onList.indexOf(dev.sn) >= 0 : r.onDev) && !again ? ' ghost' : '') + '" id="enrBtn" onclick="emEnroll()"' + (live || enr.busy || !on ? ' disabled' : '') + '>' + ic('fingerprint', 15) + (again ? 'إعادة التسجيل' : 'تسجيل بصمة') + '</button>' : '';
    return '<div class="em-dev"><span class="ic pine" style="width:36px;height:36px;">' + ic('fingerprint', 18) + '</span>' +
      '<span class="t"><b style="font-size:13.5px;">جهاز البصمة</b><span class="x-small">' + sub + '</span></span>' + side + sel + btn + '</div>';
  }
  function enrPaint() { const box = document.getElementById('epEnr'), r = epRow(); if (box && r) box.innerHTML = epEnrHtml(r); }
  function enrStop() { if (enr.timer) clearTimeout(enr.timer); enr.timer = 0; }
  function enrResume() {
    enrStop();
    const r = epRow();
    enr = { u: r ? r.username : '', v: r ? r.enr : null, busy: false, sync: 0, timer: 0, t0: Date.now() };
    if (r && enrLive(r.enr)) enrTick();
  }
  function enrTick() {
    enrStop();
    const u = enr.u;
    enr.timer = setTimeout(function () {
      enr.timer = 0;
      if (em.open !== u || enr.u !== u) return;
      hrGet('attDevEnrollStatus&target=' + encodeURIComponent(u)).then(function (d) {
        if (em.open !== u || enr.u !== u) return;
        if (d.result === 'success' && d.enr) {
          enr.v = d.enr;
          const r = epRow();
          if (r && d.enr.status === 'done') { r.enr = d.enr; if (d.onDev != null) r.onDev = d.onDev; if (d.onDev && d.enr.sn) { r.devOn = r.devOn || []; if (r.devOn.indexOf(d.enr.sn) < 0) r.devOn.push(d.enr.sn); } if (d.enr.pin) r.pin = d.enr.pin; showToast('انسجلت البصمة', 'success'); }
          enrPaint();
          if (!enrLive(d.enr)) return;
        }
        if (Date.now() - enr.t0 < 6 * 60000) enrTick();
      }).catch(function () { if (em.open === u && Date.now() - enr.t0 < 6 * 60000) enrTick(); });
    }, 3000);
  }
  window.enrPick = function (sn) {
    const r = epRow();
    if (!r || enr.busy) return;
    if (enr.u !== r.username) { enrStop(); enr = { u: r.username, v: r.enr, busy: false, sync: 0, timer: 0, t0: Date.now() }; }
    enr.sn = sn;
    enrPaint();
  };
  window.emEnroll = function () {
    const r = epRow();
    if (!r || enr.busy) return;
    const sel = document.getElementById('enrDev');
    const sn = sel ? sel.value : (enr.u === r.username && enr.sn) || '';
    enrStop();
    enr = { u: r.username, v: enr.u === r.username ? enr.v : null, busy: true, sync: enr.u === r.username ? enr.sync : 0, timer: 0, t0: Date.now(), sn: sn };
    enrPaint();
    attPost({ action: 'attDevEnroll', target: r.username, sn: sn }).then(function (d) {
      if (enr.u !== r.username) return;
      enr.busy = false;
      if (d.result !== 'success') {
        // الجهاز يرسل أرقام مستخدميه أول مرة — نعيد المحاولة وحدنا
        if (d.error === 'dev_sync' && enr.sync < 9 && em.open === r.username) { enr.sync++; enrPaint(); enr.timer = setTimeout(function () { enr.timer = 0; if (em.open === r.username) window.emEnroll(); }, 10000); return; }
        enr.sync = 0;
        enrPaint();
        showToast(errText(d.error), 'error');
        return;
      }
      enr.sync = 0;
      enr.v = d.enr;
      r.enr = d.enr;
      if (d.pin && !r.pin) { r.pin = d.pin; const pi = document.getElementById('edPin'); if (pi && !pi.value) pi.value = d.pin; }
      enrPaint();
      enrTick();
    }).catch(function () { enr.busy = false; enr.sync = 0; enrPaint(); showToast('تعذّر الاتصال بالخادم', 'error'); });
  };
  function emDetail(r) {
    const name = esc(r.name);
    let dev = '';
    if (r.method === 'device' || r.method === 'both') dev = '<div class="ab-p enr" id="epEnr">' + epEnrHtml(r) + '</div>';
    if (r.tracked && !r.disabled && r.method !== 'device') {
      dev += '<div class="ab-p"><div class="em-dev"><span class="ic pine" style="width:36px;height:36px;">' + ic('fingerprint', 18) + '</span>' +
        '<span class="t"><b style="font-size:13.5px;">' + (r.device ? esc(r.device.device || 'جهاز') : 'بدون جهاز') + '</b>' + (r.device && r.device.since ? '<span class="x-small">' + esc(arDate(r.device.since)) + '</span>' : '') + '</span>' +
        (r.device ? '<button type="button" class="x-btn ghost sm" onclick="emAsk(\'dev\')">' + ic('refresh', 15) + 'تصفير الجهاز</button>' : '') + '</div>' +
        (em.confirm === 'dev' ? '<div class="x-alert bad" role="alertdialog" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="x-grow" style="font-weight:600;">تصفير جهاز ' + name + '؟</span>' +
          '<button type="button" class="x-btn danger sm" onclick="emResetDevice()">تصفير</button><button type="button" class="x-btn ghost sm" onclick="emAsk(\'\')">إلغاء</button></div>' : '') + '</div>';
    }
    let acct = '';
    if (r.role === 'موظف') {
      acct = '<div class="x-list"><div class="x-li"><div class="x-titles"><span class="t">الحساب فعّال</span></div>' +
        '<button type="button" class="x-switch" role="switch" aria-label="الحساب فعّال" aria-checked="' + !r.disabled + '" onclick="' + (r.disabled ? 'emSetDisabled(false)' : 'emAsk(\'off\')') + '"></button></div></div>' +
        (em.confirm === 'off' ? '<div class="x-alert bad" role="alertdialog" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="x-grow" style="font-weight:600;">تعطيل حساب ' + name + '؟</span>' +
          '<button type="button" class="x-btn danger sm" onclick="emSetDisabled(true)">تعطيل</button><button type="button" class="x-btn ghost sm" onclick="emAsk(\'\')">إلغاء</button></div>' : '');
    }
    if (r.disabled) return '<div class="em-meta"><span class="x-small" dir="ltr">' + esc(r.username) + '</span><span class="x-pill neutral">' + esc(r.role) + '</span></div>' + acct;
    return '<div class="em-form">' +
      '<div class="x-field"><label for="edDept">القسم</label><input type="text" id="edDept" class="x-input sm" maxlength="60" list="emDepts" value="' + esc(r.dept) + '"></div>' +
      '<div class="x-field"><label for="edTitle">المسمى الوظيفي</label><input type="text" id="edTitle" class="x-input sm" maxlength="60" value="' + esc(r.title) + '"></div>' +
      '<div class="x-field"><label for="edPhone">رقم الهاتف</label><input type="tel" id="edPhone" class="x-input sm" dir="ltr" style="text-align:right;" maxlength="20" value="' + esc(r.phone) + '"></div>' +
      '<div class="x-field"><label for="edHire">تاريخ التعيين</label><input type="date" id="edHire" class="x-input sm" value="' + esc(r.hireDate) + '"></div>' +
      mgrField('edMgr', r.mgr, r.username) +
      methodFields('ed', r.method, r.pin) +
      '<div class="x-field full"><span class="x-label" id="edKindL">نوع الدوام</span><div class="x-seg full" id="edKind" role="tablist" aria-labelledby="edKindL">' + kindSeg(r.kind) + '</div></div>' +
      schedFields('ed', r) + '</div>' +
      '<div class="x-list"><div class="x-li"><div class="x-titles"><span class="t">مشمول بالبصمة</span></div>' +
      '<button type="button" class="x-switch" role="switch" id="edTracked" aria-label="مشمول بالبصمة" aria-checked="' + !!r.tracked + '" onclick="this.setAttribute(\'aria-checked\', this.getAttribute(\'aria-checked\') === \'true\' ? \'false\' : \'true\')"></button></div></div>' +
      dev + acct +
      '<button type="button" class="x-btn" id="edSave" style="align-self:flex-start;" onclick="emSave()">' + ic('check', 18) + 'حفظ</button>';
  }
  window.emAsk = function (what) { em.confirm = what; emView(); };
  function emPost(fields, okMsg, btn) {
    if (btn) btn.disabled = true;
    return attPost(fields).then(function (d) {
      if (btn) btn.disabled = false;
      if (d.result !== 'success') { showToast(d.error === 'bad_time' ? 'النهاية لازم بعد البداية' : errText(d.error), 'error'); return false; }
      showToast(okMsg, 'success');
      em.confirm = '';
      loadEmployees();
      return true;
    }).catch(function () { if (btn) btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); return false; });
  }
  window.emSave = function () {
    const t = document.getElementById('edTracked');
    const m = methodOf('ed');
    if (!m) return;
    const sc = schedOf('ed');
    if (!sc) return;
    emPost({ action: 'empSave', target: em.open, dept: val('edDept'), title: val('edTitle'), mgr: val('edMgr'), phone: val('edPhone'), hireDate: val('edHire'), kind: segVal('edKind'), tracked: t && t.getAttribute('aria-checked') === 'true' ? '1' : '0', method: m.method, pin: m.pin, sched: sc.sched, start: sc.start, end: sc.end, late: sc.late, early: sc.early }, 'انحفظ', document.getElementById('edSave'));
  };
  window.emResetDevice = function () { emPost({ action: 'attResetDevice', target: em.open }, 'انصفّر الجهاز'); };
  window.emSetDisabled = function (dis) { emPost({ action: 'empSetDisabled', target: em.open, disabled: dis ? '1' : '0' }, dis ? 'تم تعطيل الحساب' : 'تم تفعيل الحساب'); };
  // يفتح ملف موظف من صفحة ثانية (أرصدة الإجازات)
  window.emGo = function (u, tab) { if (navTo('p-employees')) em.go = { u: u, tab: tab }; };
  function emName(u) { const m = em.mgrs.find(function (x) { return x.u === u; }) || em.rows.find(function (x) { return x.username === u; }); return m ? m.n || m.name : u; }
  function mgrField(id, cur, me) {
    const list = em.mgrs.filter(function (m) { return m.u !== me; }).sort(function (a, b) { return a.n.localeCompare(b.n, 'ar'); });
    const gone = cur && !list.some(function (m) { return m.u === cur; });
    return '<div class="x-field full"><label for="' + id + '">المدير المباشر</label><select id="' + id + '" class="x-select' + (me ? ' sm' : '') + '"><option value="">بدون</option>' +
      (gone ? '<option value="' + esc(cur) + '" selected>' + esc(emName(cur)) + ' · معطّل</option>' : '') +
      list.map(function (m) { return '<option value="' + esc(m.u) + '"' + (m.u === cur ? ' selected' : '') + '>' + esc(m.n) + ' · ' + esc(m.t) + '</option>'; }).join('') + '</select></div>';
  }
  window.emAdd = function () {
    const f = { action: 'empAdd', fullName: val('enName'), newUsername: val('enUser'), newPassword: document.getElementById('enPass').value, dept: val('enDept'), title: val('enTitle'), mgr: val('enMgr'), kind: segVal('enKind'), tracked: '1' };
    if (!f.fullName) { showToast('اكتب الاسم الكامل', 'error'); return; }
    if (!/^[A-Za-z0-9._-]{3,32}$/.test(f.newUsername)) { showToast('اسم المستخدم بالإنجليزي، 3 أحرف أو أكثر', 'error'); return; }
    if (f.newPassword.trim().length < 6) { showToast('كلمة المرور 6 أحرف أو أكثر', 'error'); return; }
    const m = methodOf('en');
    if (!m) return;
    f.method = m.method; f.pin = m.pin;
    const sc = schedOf('en');
    if (!sc) return;
    Object.assign(f, sc);
    const btn = document.getElementById('enBtn');
    btn.disabled = true;
    attPost(f).then(function (d) {
      btn.disabled = false;
      if (d.result !== 'success') { showToast({ username_taken: 'اسم المستخدم مستخدم', name_taken: 'الاسم موجود', bad_time: 'النهاية لازم بعد البداية' }[d.error] || errText(d.error), 'error'); return; }
      showToast('انضاف الموظف', 'success');
      ['enName', 'enUser', 'enPass', 'enDept', 'enTitle', 'enPin'].forEach(function (id) { const el = document.getElementById(id); if (el) el.value = ''; });
      const sb = document.getElementById('enSchedBox');
      if (sb) sb.innerHTML = '';
      loadEmployees().then(function () { if (f.method !== 'app' && em.rows.some(function (x) { return x.username === f.newUsername; })) window.emToggle(f.newUsername); });
    }).catch(function () { btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); });
  };


// ═════════════ البصمات: أيام العمل (موظف × يوم) + سجل البصمات ═════════════
  let ap = { tab: 'days', from: '', to: '', data: null, err: '', kind: 'all', q: '', src: 'all', op: 'all', seq: 0 };
  const AP_CELL = { present: ['good', 'ح', 'حاضر'], late: ['warn', 'ت', 'متأخر'], absent: ['bad', 'غ', 'غائب'], leave: ['info', 'ج', 'إجازة'], off: ['off', '', 'عطلة'], holiday: ['hol', 'ر', 'عطلة رسمية'], offwork: ['pine', '+', 'دوام بالعطلة'], pending: ['pend', '', 'لسه'], before: ['none', '', 'قبل التعيين'], after: ['none', '', 'بعد ترك العمل'] };
  const AP_WD = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  const AP_SRC = [['all', 'الكل'], ['device', 'جهاز البصمة'], ['app', 'التطبيق'], ['manual', 'يدوي'], ['deleted', 'ممسوحة']];
  const AP_MAX = { days: 62, log: 31, edits: 93 };
  const AP_TABS = { days: ['أيام العمل', 'attDays'], log: ['سجل البصمات', 'attLog'], edits: ['تعديلات البصمة', 'attEditLog'] };
  const AP_OPS = [['all', 'الكل', ''], ['تعديل', 'تعديل وقت', 'warn'], ['إضافة', 'إضافة', 'info'], ['مسح', 'مسح', 'bad'], ['تصفير الجهاز', 'تصفير الجهاز', 'neutral']];
  function apMgr() { return typeof isManagement === 'function' && isManagement(); }
  function ymdShift(ymd, n) { const d = dateFromYmd(ymd); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function apSpan(a, b) { return Math.round((dateFromYmd(b) - dateFromYmd(a)) / 864e5) + 1; }
  function apShort(ymd) { const d = dateFromYmd(ymd); return d.getDate() + ' ' + AR_MONTHS[d.getMonth()]; }

  window.buildAttPunches = function () {
    const today = getTodayDateStr();
    ap.from = today.slice(0, 8) + '01'; ap.to = today; ap.data = null; ap.q = ''; ap.kind = 'all'; ap.src = 'all'; ap.op = 'all';
    if (ap.tab === 'edits' && !apMgr()) ap.tab = 'days';
    setPage('البصمات', '', '<button type="button" class="x-btn ghost" id="apExport" onclick="apExport()" disabled>' + ic('download', 18) + '<span>تقرير Excel</span></button>');
    document.getElementById('adminContent').innerHTML =
      '<div class="ap-bar"><div class="x-seg" id="apTab" role="tablist" aria-label="العرض"></div>' +
      '<div class="ap-range"><div class="x-field"><label for="apFrom">من</label><input type="date" id="apFrom" class="x-input sm"></div>' +
      '<div class="x-field"><label for="apTo">إلى</label><input type="date" id="apTo" class="x-input sm"></div></div>' +
      '<div class="x-chips" id="apQuick"></div></div>' +
      '<div class="x-grid x-g4" id="apKpis"></div>' +
      '<section class="x-card flush" aria-labelledby="apT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="apT"></h2><span class="meta" id="apMeta"></span></div>' +
      '<div class="em-tools" id="apTools"></div><div id="apBody"></div></section>';
    const f = document.getElementById('apFrom'), t = document.getElementById('apTo');
    f.value = ap.from; t.value = ap.to; f.max = today; t.max = today;
    f.onchange = t.onchange = function () { ap.from = f.value || ap.from; ap.to = t.value || ap.to; apLoad(); };
    apLoad();
  };
  window.apSetTab = function (t) { if (ap.tab === t) return; ap.tab = t; ap.data = null; apLoad(); };
  window.apQuick = function (k) {
    const today = getTodayDateStr();
    if (k === 'month') { ap.from = today.slice(0, 8) + '01'; ap.to = today; }
    else if (k === 'prev') { const last = ymdShift(today.slice(0, 8) + '01', -1); ap.from = last.slice(0, 8) + '01'; ap.to = last; }
    else { ap.from = ymdShift(today, -6); ap.to = today; }
    document.getElementById('apFrom').value = ap.from; document.getElementById('apTo').value = ap.to;
    apLoad();
  };
  function apQuickKey() {
    const today = getTodayDateStr();
    if (ap.to === today && ap.from === today.slice(0, 8) + '01') return 'month';
    const last = ymdShift(today.slice(0, 8) + '01', -1);
    if (ap.from === last.slice(0, 8) + '01' && ap.to === last) return 'prev';
    if (ap.to === today && ap.from === ymdShift(today, -6)) return 'week';
    return '';
  }
  function apChrome() {
    document.getElementById('apTab').innerHTML = [['days', 'أيام العمل'], ['log', 'سجل البصمات']].concat(apMgr() ? [['edits', 'التعديلات']] : []).map(function (x) {
      const on = ap.tab === x[0];
      return '<button type="button" role="tab" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="apSetTab(\'' + x[0] + '\')">' + x[1] + '</button>';
    }).join('');
    const qk = apQuickKey();
    document.getElementById('apQuick').innerHTML = [['month', 'هذا الشهر'], ['prev', 'الشهر الماضي'], ['week', 'آخر 7 أيام']].map(function (x) {
      const on = qk === x[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="apQuick(\'' + x[0] + '\')">' + x[1] + '</button>';
    }).join('');
    document.getElementById('apT').textContent = AP_TABS[ap.tab][0];
  }
  function apLoad() {
    apChrome();
    const body = document.getElementById('apBody');
    document.getElementById('apExport').disabled = true;
    document.getElementById('apKpis').innerHTML = '';
    document.getElementById('apTools').innerHTML = '';
    document.getElementById('apMeta').textContent = apShort(ap.from) + ' – ' + apShort(ap.to);
    if (ap.from > ap.to) { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">تاريخ "من" بعد "إلى"</div>'; return; }
    if (apSpan(ap.from, ap.to) > AP_MAX[ap.tab]) { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">أقصى مدة ' + AP_MAX[ap.tab] + ' يوم</div>'; return; }
    body.innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    const seq = ++ap.seq, tab = ap.tab;
    hrGet(AP_TABS[tab][1] + '&from=' + ap.from + '&to=' + ap.to).then(function (d) {
      if (seq !== ap.seq) return;
      if (d.result !== 'success') { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">' + errText(d.error) + '</div>'; return; }
      ap.data = d;
      apRender();
    }).catch(function () { if (seq === ap.seq) body.innerHTML = '<div class="x-alert bad" style="margin:14px;">تعذّر الاتصال بالخادم</div>'; });
  }
  function apKpis(list) {
    document.getElementById('apKpis').innerHTML = list.map(function (k) {
      return '<div class="x-kpi' + (k[2] ? ' ' + k[2] : '') + '"><span class="l">' + k[0] + '</span><span class="n">' + k[1] + '</span></div>';
    }).join('');
  }
  function apRender() {
    if (!ap.data) return;
    if (ap.tab === 'days') apRenderDays(); else if (ap.tab === 'edits') apRenderEdits(); else apRenderLog();
  }
  window.apSearch = function (v) { ap.q = String(v || '').trim(); apRender(); };
  window.apSetKind = function (k) { ap.kind = k; apRender(); };
  window.apSetSrc = function (k) { ap.src = k; apRender(); };
  window.apSetOp = function (k) { ap.op = k; apRender(); };
  function apTools(chips) {
    const tools = document.getElementById('apTools');
    if (!document.getElementById('apQ')) {
      tools.innerHTML = '<div class="x-search">' + ic('search', 18) + '<input type="search" id="apQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="apSearch(this.value)"></div><div class="x-chips" id="apChips"></div>';
      document.getElementById('apQ').value = ap.q;
    }
    document.getElementById('apChips').innerHTML = chips;
  }
  function apMatch(name, sub) { const q = ap.q.toLowerCase(); return !q || (name + ' ' + sub).toLowerCase().indexOf(q) !== -1; }

  // ── أيام العمل
  function apDayRows() {
    return (ap.data.rows || []).filter(function (r) { return (ap.kind === 'all' || r.kind === ap.kind) && apMatch(r.name, r.dept + ' ' + r.username); })
      .sort(function (a, b) { return a.name.localeCompare(b.name, 'ar'); });
  }
  function apCellTitle(r, d) {
    const c = AP_CELL[d.status] || ['', '', d.status];
    const bits = [arDate(d.ymd), d.status === 'leave' && d.leaveType ? d.leaveType : c[2]];
    if (d.in || d.out) bits.push((d.in || '—') + ' ← ' + (d.out || '—'));
    if (d.lateMin) bits.push('تأخير ' + fmtMin(d.lateMin));
    if (d.earlyMin) bits.push('انصراف مبكر ' + fmtMin(d.earlyMin));
    if (d.leaveMin) bits.push('إجازة زمنية ' + fmtMin(d.leaveMin));
    if (d.otMin) bits.push('إضافي ' + fmtMin(d.otMin));
    if (d.manual) bits.push('يدوي');
    if (d.device) bits.push('جهاز البصمة');
    return r.name + ' · ' + bits.join(' · ');
  }
  function apRenderDays() {
    const all = ap.data.rows || [], cal = ap.data.cal || [];
    const rows = apDayRows();
    const sum = function (k) { return rows.reduce(function (s, r) { return s + (r[k] || 0); }, 0); };
    const late = sum('lateMin'), man = sum('manualDays');
    apKpis([['حضور', sum('present'), 'good'], ['غياب', sum('absent'), sum('absent') ? 'bad' : ''], ['تأخير', late ? kpiMin(late) : '0', late ? 'warn' : ''], ['تعديل يدوي', man, '']]);
    apTools([['all', 'الكل'], ['office', 'مكتب'], ['field', 'ميداني']].map(function (f) {
      const on = ap.kind === f[0];
      const n = all.filter(function (r) { return f[0] === 'all' || r.kind === f[0]; }).length;
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="apSetKind(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n + '</span></button>';
    }).join(''));
    const work = cal.filter(function (c) { return !c.off && !c.holiday; }).length;
    document.getElementById('apMeta').textContent = apShort(ap.from) + ' – ' + apShort(ap.to) + ' · ' + work + ' يوم دوام · ' + rows.length + ' موظف';
    document.getElementById('apExport').disabled = !rows.length;
    if (!rows.length) { document.getElementById('apBody').innerHTML = '<div class="x-empty plain">ما أكو موظفين</div>'; return; }
    const today = getTodayDateStr();
    const head = '<tr><th class="nm" scope="col">الموظف</th><th class="tt" scope="col">حضور</th><th class="tt" scope="col">غياب</th><th class="tt" scope="col">تأخير</th><th class="tt" scope="col">إجازة</th><th class="tt" scope="col">ساعات</th>' +
      cal.map(function (c) {
        const d = dateFromYmd(c.ymd);
        return '<th class="d' + (c.off || c.holiday ? ' off' : '') + (c.ymd === today ? ' now' : '') + '" scope="col"' + (c.holiday ? ' title="' + esc(c.holiday) + '"' : '') + '><b>' + d.getDate() + '</b><span>' + AP_WD[d.getDay()] + '</span></th>';
      }).join('') + '</tr>';
    const body = rows.map(function (r) {
      const by = {};
      r.days.forEach(function (d) { by[d.ymd] = d; });
      const t = function (v, tone) { return '<td class="tt"><b class="' + (v ? tone || '' : 'z') + '">' + v + '</b></td>'; };
      return '<tr><th class="nm" scope="row"><b>' + esc(r.name) + '</b><span>' + esc([ROLE_KIND[r.kind] || '', r.dept].filter(Boolean).join(' · ')) + '</span></th>' +
        '<td class="tt"><b class="' + (r.present ? '' : 'z') + '">' + r.present + '<small>/' + r.workDays + '</small></b></td>' +
        t(r.absent, 'bad') + '<td class="tt"><b class="' + (r.lateDays ? 'warn' : 'z') + '">' + r.lateDays + '</b>' + (r.lateMin ? '<small>' + fmtMin(r.lateMin) + '</small>' : '') + '</td>' +
        t(r.leave, '') + '<td class="tt"><b class="' + (r.workMin ? '' : 'z') + '">' + (r.workMin ? Math.round(r.workMin / 60) : 0) + '</b></td>' +
        cal.map(function (c) {
          const d = by[c.ymd];
          if (!d || d.status === 'before' || d.status === 'after') return '<td class="d"><span class="ap-c none"></span></td>';
          const cc = AP_CELL[d.status] || ['', '?', d.status];
          const ttl = apCellTitle(r, d);
          return '<td class="d"><button type="button" class="ap-c ' + cc[0] + (d.manual ? ' m' : '') + '" title="' + esc(ttl) + '" aria-label="' + esc(ttl) + '" data-u="' + esc(r.username) + '" data-d="' + c.ymd + '" onclick="apOpen(this)">' + cc[1] + '</button></td>';
        }).join('') + '</tr>';
    }).join('');
    const legend = [['good', 'ح', 'حاضر'], ['warn', 'ت', 'متأخر'], ['bad', 'غ', 'غائب'], ['info', 'ج', 'إجازة'], ['hol', 'ر', 'عطلة رسمية'], ['pine', '+', 'دوام بالعطلة'], ['m', '', 'يدوي']].map(function (x) {
      return '<span class="ap-lg"><span class="ap-c ' + (x[0] === 'm' ? 'off m' : x[0]) + '" aria-hidden="true">' + x[1] + '</span>' + x[2] + '</span>';
    }).join('');
    document.getElementById('apBody').innerHTML = '<div class="ap-legend">' + legend + '</div><div class="ap-wrap"><table class="ap-grid"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
  }
  // خلية/بصمة → لوحة الحضور على نفس اليوم والموظف مفتوح (منها التعديل اليدوي)
  window.apOpen = function (el) {
    ab.go = { u: el.getAttribute('data-u'), date: el.getAttribute('data-d') };
    if (!navTo('p-attBoard')) ab.go = null;
  };

  // ── سجل البصمات
  function apLogRows() {
    return (ap.data.rows || []).filter(function (r) { return (ap.src === 'all' || r.src === ap.src) && apMatch(r.name, r.username + ' ' + r.site + ' ' + r.device); });
  }
  function apSrcPill(r) {
    if (r.src === 'device') return '<span class="x-pill good">' + ic('fingerprint', 12) + esc(r.device || 'جهاز البصمة') + '</span>';
    if (r.src === 'manual') return '<span class="x-pill neutral">' + ic('pen', 12) + 'يدوي' + (r.by ? ' · ' + esc(r.by) : '') + '</span>';
    if (r.src === 'deleted') return '<span class="x-pill bad">' + ic('trash', 12) + 'ممسوحة' + (r.by ? ' · ' + esc(r.by) : '') + '</span>';
    return '<span class="x-pill">' + ic('phone', 12) + 'التطبيق</span>';
  }
  function apRenderLog() {
    const all = ap.data.rows || [];
    const rows = apLogRows();
    const n = function (s) { return all.filter(function (r) { return s === 'all' || r.src === s; }).length; };
    apKpis([['البصمات', all.filter(function (r) { return r.src !== 'deleted'; }).length, ''], ['جهاز البصمة', n('device'), n('device') ? 'good' : ''], ['التطبيق', n('app'), ''], ['يدوي', n('manual'), '']]);
    apTools(AP_SRC.filter(function (f) { return f[0] !== 'deleted' || n('deleted'); }).map(function (f) {
      const on = ap.src === f[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="apSetSrc(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n(f[0]) + '</span></button>';
    }).join(''));
    document.getElementById('apMeta').textContent = apShort(ap.from) + ' – ' + apShort(ap.to) + (ap.data.more ? ' · أحدث ' + all.length : '');
    document.getElementById('apExport').disabled = !rows.length;
    if (!rows.length) { document.getElementById('apBody').innerHTML = '<div class="x-empty plain">ما أكو بصمات</div>'; return; }
    let html = '', cur = '';
    rows.forEach(function (r) {
      if (r.ymd !== cur) {
        if (cur) html += '</div>';
        cur = r.ymd;
        const cnt = rows.filter(function (x) { return x.ymd === cur; }).length;
        html += '<div class="ap-day"><div class="ap-dh"><b>' + esc(arDate(cur, true)) + '</b><span>' + cnt + '</span></div>';
      }
      const tags = [r.type === 'out' ? '<span class="x-pill pine">انصراف</span>' : '<span class="x-pill info">حضور</span>', apSrcPill(r)];
      if (r.site && r.src !== 'deleted') tags.push('<span class="x-pill">' + ic('pin', 12) + esc(r.site) + '</span>');
      if (r.net === 'لا') tags.push('<span class="x-pill warn">' + ic('wifi', 12) + 'شبكة ثانية</span>');
      (r.flags || []).forEach(function (f) { tags.push('<span class="x-pill warn">' + ic('warn', 12) + esc(f) + '</span>'); });
      html += '<button type="button" class="ap-li' + (r.src === 'deleted' ? ' gone' : '') + '" data-u="' + esc(r.username) + '" data-d="' + esc(r.ymd) + '" onclick="apOpen(this)">' +
        '<span class="ap-tm"><bdi dir="ltr">' + esc(r.hm) + '</bdi></span>' +
        '<span class="ab-who"><b>' + esc(r.name) + '</b>' + (r.reason ? '<span class="x-small">' + esc(r.reason) + '</span>' : '') + '</span>' +
        '<span class="ap-tags">' + tags.join('') + '</span></button>';
    });
    document.getElementById('apBody').innerHTML = html + '</div>';
  }

  // ── تعديلات البصمة (الإدارة): منو عدّل، على منو، قبل ← بعد، السبب، الجهاز والـIP
  function apEditRows() {
    return (ap.data.rows || []).filter(function (r) { return (ap.op === 'all' || r.op === ap.op) && apMatch(r.byName + ' ' + r.name, r.by + ' ' + r.target + ' ' + r.reason + ' ' + r.device + ' ' + r.ip); });
  }
  function apTypeTxt(t) { return t === 'خروج' ? 'انصراف' : t === 'دخول' ? 'حضور' : t; }
  function apDevPill(r) {
    if (!r.device && !r.ip) return '';
    const mob = /iPhone|iPad|Android/.test(r.device);
    return (r.device ? '<span class="x-pill outline">' + ic(mob ? 'phone' : 'laptop', 12) + esc(r.device) + '</span>' : '') +
      (r.ip ? '<span class="x-pill outline"><bdi dir="ltr">' + esc(r.ip) + '</bdi></span>' : '');
  }
  function apChgPill(r) {
    const t = function (v) { return '<bdi dir="ltr">' + esc(v) + '</bdi>'; };
    if (r.op === 'تصفير الجهاز') return r.before ? '<span class="x-pill outline">' + ic('phone', 12) + esc(r.before) + '</span>' : '';
    const ty = esc(apTypeTxt(r.type));
    if (r.op === 'مسح') return '<span class="x-pill outline ap-chg">' + ty + ' <s>' + t(r.before || '—') + '</s></span>';
    if (r.op === 'إضافة') return '<span class="x-pill outline ap-chg">' + ty + ' ' + t(r.after || '—') + '</span>';
    return '<span class="x-pill outline ap-chg">' + ty + ' ' + t(r.before || '—') + ' ← ' + t(r.after || '—') + '</span>';
  }
  function apRenderEdits() {
    const all = ap.data.rows || [];
    const rows = apEditRows();
    const n = function (o) { return all.filter(function (r) { return o === 'all' || r.op === o; }).length; };
    apKpis([['التعديلات', all.length, ''], ['تعديل وقت', n('تعديل'), n('تعديل') ? 'warn' : ''], ['إضافة', n('إضافة'), ''], ['مسح', n('مسح'), n('مسح') ? 'bad' : '']]);
    apTools(AP_OPS.filter(function (f) { return f[0] !== 'تصفير الجهاز' || n(f[0]); }).map(function (f) {
      const on = ap.op === f[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="apSetOp(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n(f[0]) + '</span></button>';
    }).join(''));
    const eds = {};
    all.forEach(function (r) { eds[r.byName || r.by] = 1; });
    document.getElementById('apMeta').textContent = apShort(ap.from) + ' – ' + apShort(ap.to) + ' · ' + Object.keys(eds).length + ' معدّل' + (ap.data.more ? ' · أحدث ' + all.length : '');
    document.getElementById('apExport').disabled = !rows.length;
    if (!rows.length) { document.getElementById('apBody').innerHTML = '<div class="x-empty plain">ما أكو تعديلات</div>'; return; }
    let html = '', cur = '';
    rows.forEach(function (r) {
      if (r.ymd !== cur) {
        if (cur) html += '</div>';
        cur = r.ymd;
        const cnt = rows.filter(function (x) { return x.ymd === cur; }).length;
        html += '<div class="ap-day"><div class="ap-dh"><b>' + esc(arDate(cur, true)) + '</b><span>' + cnt + '</span></div>';
      }
      const tone = (AP_OPS.filter(function (o) { return o[0] === r.op; })[0] || [])[2] || 'neutral';
      const reset = r.op === 'تصفير الجهاز';
      const sub = reset ? 'جهاز ' + r.name : 'بصمة ' + r.name + (r.day ? ' · ' + apShort(r.day) : '');
      const tags = ['<span class="x-pill ' + tone + '">' + ic(r.op === 'مسح' ? 'trash' : reset ? 'refresh' : r.op === 'إضافة' ? 'plus' : 'pen', 12) + esc(r.op === 'تعديل' ? 'تعديل وقت' : r.op) + '</span>', apChgPill(r)];
      if (r.reason) tags.push('<span class="x-pill outline">' + esc(r.reason) + '</span>');
      tags.push(apDevPill(r));
      const inner = '<span class="ap-tm"><bdi dir="ltr">' + esc(r.hm) + '</bdi></span>' +
        '<span class="ab-who"><b>' + esc(r.byName) + '</b><span class="x-small">' + esc(sub) + '</span></span>' +
        '<span class="ap-tags">' + tags.join('') + '</span>';
      html += reset || !r.day ? '<div class="ap-li ro">' + inner + '</div>' :
        '<button type="button" class="ap-li" data-u="' + esc(r.target) + '" data-d="' + esc(r.day) + '" onclick="apOpen(this)">' + inner + '</button>';
    });
    document.getElementById('apBody').innerHTML = html + '</div>';
  }

  // ── Excel
  window.apExport = function () {
    if (!ap.data) return;
    const range = arDate(ap.from) + ' – ' + arDate(ap.to);
    if (ap.tab === 'days') {
      const cal = ap.data.cal || [], rows = apDayRows();
      const cellTxt = function (d) {
        if (!d || d.status === 'before' || d.status === 'after' || d.status === 'pending') return '';
        if (d.status === 'absent') return 'غائب';
        if (d.status === 'leave') return d.leaveType || 'إجازة';
        if (d.status === 'off' && !d.in) return 'عطلة';
        if (d.status === 'holiday' && !d.in) return 'عطلة رسمية';
        return (d.in || '—') + ' - ' + (d.out || '—') + (d.manual ? ' (يدوي)' : '');
      };
      const head = ['الموظف', 'القسم', 'نوع الدوام'].concat(cal.map(function (c) { const d = dateFromYmd(c.ymd); return AP_WD[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1); }),
        ['أيام الدوام', 'حضور', 'غياب', 'إجازة', 'أيام التأخير', 'دقائق التأخير', 'دقائق الانصراف المبكر', 'ساعات العمل', 'ساعات إضافية', 'أيام بتعديل يدوي']);
      const hrs = function (m) { return Math.round((m || 0) / 6) / 10; };
      const data = rows.map(function (r) {
        const by = {};
        r.days.forEach(function (d) { by[d.ymd] = d; });
        return [r.name, r.dept || '', ROLE_KIND[r.kind] || ''].concat(cal.map(function (c) { return cellTxt(by[c.ymd]); }),
          [r.workDays || 0, r.present || 0, r.absent || 0, r.leave || 0, r.lateDays || 0, r.lateMin || 0, r.earlyMin || 0, hrs(r.workMin), hrs((r.otMin || 0) + (r.offMin || 0)), r.manualDays || 0]);
      });
      const base = 3 + cal.length;
      const total = head.map(function (h, i) { return i === 0 ? 'المجموع' : i < base ? '' : Math.round(data.reduce(function (s, r) { return s + (r[i] || 0); }, 0) * 10) / 10; });
      const widths = [22, 14, 10].concat(cal.map(function () { return 13; }), [10, 8, 8, 8, 10, 11, 12, 10, 10, 11]);
      xlsxDownload('أيام_العمل_' + ap.from + '_' + ap.to + '.xlsx', 'أيام العمل', 'أيام العمل · ' + range, head, data, total, widths);
      return;
    }
    if (ap.tab === 'edits') {
      const er = apEditRows().slice().reverse();
      const eh = ['تاريخ التعديل', 'الوقت', 'بواسطة', 'العملية', 'الموظف', 'يوم البصمة', 'النوع', 'قبل', 'بعد', 'السبب', 'الجهاز', 'IP', 'اسم المستخدم (المعدّل)', 'اسم المستخدم (الموظف)'];
      const ed = er.map(function (r) {
        return [r.ymd, r.hm, r.byName, r.op === 'تعديل' ? 'تعديل وقت' : r.op, r.name, r.day || '', apTypeTxt(r.type || ''), r.before || '', r.after || '', r.reason || '', r.device || '', r.ip || '', r.by, r.target];
      });
      xlsxDownload('تعديلات_البصمة_' + ap.from + '_' + ap.to + '.xlsx', 'تعديلات البصمة', 'تعديلات البصمة · ' + range, eh, ed, null, [12, 8, 20, 12, 22, 12, 9, 8, 8, 26, 22, 16, 16, 16]);
      return;
    }
    const SRC_TXT = { device: 'جهاز البصمة', app: 'التطبيق', manual: 'يدوي', deleted: 'ممسوحة' };
    const rows = apLogRows().slice().reverse();
    const head = ['التاريخ', 'الوقت', 'الموظف', 'النوع', 'المصدر', 'الجهاز / الموقع', 'بواسطة', 'السبب', 'ملاحظات', 'اسم المستخدم'];
    const data = rows.map(function (r) {
      return [r.ymd, r.hm, r.name, r.type === 'out' ? 'انصراف' : 'حضور', SRC_TXT[r.src] || r.src, r.device || r.site || '', r.by || '', r.reason || '', (r.flags || []).join('، '), r.username];
    });
    xlsxDownload('سجل_البصمات_' + ap.from + '_' + ap.to + '.xlsx', 'سجل البصمات', 'سجل البصمات · ' + range, head, data, null, [12, 8, 22, 9, 12, 18, 14, 22, 26, 15]);
  };

  // ═════════════ ملخص الشهر (الـHR) — منه ينسحب تقرير الحضور (Excel) للحسابات ═════════════
  let am = { month: '', rows: [], open: '', detail: {} };
  window.buildAttMonth = function () {
    am.month = getTodayDateStr().slice(0, 7); am.open = ''; am.detail = {};
    setPage('ملخص الشهر', '', '<button type="button" class="x-btn ghost" id="amExport" onclick="amExport()" disabled>' + ic('download', 18) + '<span>تقرير Excel</span></button>');
    document.getElementById('adminContent').innerHTML =
      '<div id="amNav"></div><div class="x-grid x-g4" id="amKpis"></div>' +
      '<section class="x-card flush" aria-labelledby="amT"><div class="x-card-head" style="padding:14px 20px 4px;"><h2 id="amT">الموظفين</h2><span class="meta" id="amMeta"></span></div>' +
      '<div class="am-tr th desk-only"><span></span><span>الموظف</span><span>حضور</span><span>تأخير</span><span>غياب</span><span>إجازة</span><span>إضافي</span><span>ساعات العمل</span></div>' +
      '<div id="amList"></div></section>';
    loadAttMonth();
  };
  // ═════════════ أرصدة الإجازات: كل الموظفين (الموارد البشرية والإدارة) ═════════════
  let lb = { rows: null, q: '', f: '', err: '' };
  const LB_F = [['', 'الكل', function () { return true; }], ['zero', 'بدون رصيد', function (r) { return r.balance <= 0; }], ['pend', 'عنده طلب', function (r) { return r.pending > 0; }], ['nomgr', 'بدون مدير', function (r) { return !r.mgr; }]];
  window.buildLvBal = function () {
    lb = { rows: null, q: '', f: '', err: '' };
    setPage('أرصدة الإجازات', '');
    document.getElementById('adminContent').innerHTML = '<section class="x-card flush" aria-labelledby="lbT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="lbT">الموظفين</h2><span class="meta" id="lbMeta"></span></div>' +
      '<div class="em-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="lbQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="lbSearch(this.value)"></div><div class="x-chips" id="lbF"></div></div>' +
      '<div class="lb-tr th desk-only"><span></span><span>الموظف</span><span>المدير المباشر</span><span>المستحق</span><span>المأخوذ</span><span>معلّقة</span><span>المتبقي</span></div>' +
      '<div id="lbList"><div class="x-loading">جارٍ التحميل...</div></div></section>';
    hrGet('lvBalances').then(function (d) {
      if (d.result !== 'success') lb.err = errText(d.error);
      else {
        lb.rows = d.rows.sort(function (a, b) { return a.name.localeCompare(b.name, 'ar'); });
        const t = document.getElementById('lbT');
        if (t) t.textContent = 'لغاية ' + AR_MONTHS[d.month - 1] + ' ' + d.year;
      }
      lbPaint();
    }).catch(function () { lb.err = 'تعذّر الاتصال بالخادم'; lbPaint(); });
  };
  window.lbSearch = function (v) { lb.q = String(v || '').trim().toLowerCase(); lbPaint(); };
  window.lbFilter = function (f) { lb.f = f; lbPaint(); };
  function lbPaint() {
    const list = document.getElementById('lbList');
    if (!list) return;
    if (lb.err) { list.innerHTML = '<div class="x-alert bad" style="margin:14px;">' + esc(lb.err) + '</div>'; return; }
    if (!lb.rows) return;
    document.getElementById('lbF').innerHTML = LB_F.map(function (f) {
      const on = lb.f === f[0], n = lb.rows.filter(f[2]).length;
      return f[0] && !n && !on ? '' : '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="lbFilter(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n + '</span></button>';
    }).join('');
    const fn = LB_F.find(function (f) { return f[0] === lb.f; })[2];
    const rows = lb.rows.filter(function (r) { return fn(r) && (!lb.q || (r.name + ' ' + r.username + ' ' + r.dept + ' ' + r.title + ' ' + r.mgr).toLowerCase().indexOf(lb.q) !== -1); });
    document.getElementById('lbMeta').textContent = rows.length + ' موظف';
    const c = function (l, v, tone) { return '<span class="am-c"><span class="l">' + l + '</span><b class="' + tone + '">' + v + '</b></span>'; };
    list.innerHTML = rows.length ? rows.map(function (r) {
      return '<button type="button" class="lb-tr" data-u="' + esc(r.username) + '" onclick="emGo(this.getAttribute(\'data-u\'), \'lv\')">' + avHtml(r.name, r.photo) +
        '<span class="ab-who"><b>' + esc(r.name) + '</b><span class="x-small">' + esc([r.title || r.role, r.dept].filter(Boolean).join(' · ')) + '</span></span>' +
        '<span class="lb-m">' + (r.mgr ? '<span class="phone-only x-small">المدير: </span>' + esc(r.mgr) : '<span class="x-pill warn">بدون مدير</span>') + '</span>' +
        '<span class="lb-n">' + c('المستحق', lvNum(r.entitled), r.entitled ? '' : 'z') + c('المأخوذ', lvNum(r.used), r.used ? '' : 'z') + c('معلّقة', lvNum(r.pending), r.pending ? 'warn' : 'z') +
        '</span><span class="lb-b ' + (r.balance > 0 ? 'good' : 'bad') + '"><b>' + lvNum(r.balance) + '</b><span>يوم</span></span></button>';
    }).join('') : '<div class="x-empty plain">ما أكو موظفين</div>';
  }
  // ═════════════ الهيكل الإداري: شجرة منو مدير منو (الموارد البشرية والإدارة) ═════════════
  let og = { rows: null, err: '', busy: false, drag: '', pick: null, q: '', undoT: 0 };
  window.buildOrgTree = function () {
    og = { rows: null, err: '', busy: false, drag: '', pick: null, q: '', undoT: 0 };
    setPage('الهيكل الإداري', '');
    document.getElementById('adminContent').innerHTML = '<div id="ogPage" class="x-stack"><div class="x-loading">جارٍ التحميل...</div></div>';
    ogLoad();
  };
  function ogLoad() {
    return hrGet('orgTree').then(function (d) {
      if (d.result !== 'success') og.err = errText(d.error); else { og.err = ''; og.rows = d.rows.sort(function (a, b) { return a.n.localeCompare(b.n, 'ar'); }); }
      ogPaint();
    }).catch(function () { og.err = 'تعذّر الاتصال بالخادم'; ogPaint(); });
  }
  function ogOf(u) { return og.rows.find(function (r) { return r.u === u; }); }
  function ogKids(u) { return og.rows.filter(function (r) { return r.mgr === u; }); }
  function ogUnder(u) { const out = {}; (function go(x) { ogKids(x).forEach(function (k) { if (!out[k.u]) { out[k.u] = 1; go(k.u); } }); })(u); return out; }
  function ogAbove(u) { const out = {}; let r = ogOf(u), n = 0; while (r && r.mgr && n++ < 200) { out[r.mgr] = 1; r = ogOf(r.mgr); } return out; }
  function ogNode(r) {
    const n = ogKids(r.u).length;
    return '<button type="button" class="og-n' + (n ? ' m' : '') + '" data-u="' + esc(r.u) + '" draggable="true" onclick="ogOpen(this.getAttribute(\'data-u\'))" ondragstart="ogDrag(event)" ondragend="ogDragEnd()" ondragover="ogOver(event)" ondragleave="ogLeave(event)" ondrop="ogDrop(event)">' +
      avHtml(r.n, r.photo, n ? '' : 'soft') + '<span class="t"><b>' + esc(r.n) + '</b><span>' + esc(r.title || r.role) + '</span></span>' + (n ? '<i aria-label="' + n + ' موظف">' + n + '</i>' : '') + '</button>';
  }
  function ogBranch(u) {
    const kids = ogKids(u), big = kids.filter(function (k) { return ogKids(k.u).length; }), leaf = kids.filter(function (k) { return !ogKids(k.u).length; });
    const li = function (k) { return '<li>' + ogNode(k) + ogBranch(k.u) + '</li>'; };
    if (!kids.length) return '';
    if (!big.length) return '<ul class="og-v">' + leaf.map(li).join('') + '</ul>';
    return '<ul class="og-h">' + big.map(li).join('') + (leaf.length ? '<li class="og-g"><ul class="og-v">' + leaf.map(li).join('') + '</ul></li>' : '') + '</ul>';
  }
  function ogPaint() {
    const page = document.getElementById('ogPage');
    if (!page) return;
    if (og.err) { page.innerHTML = '<div class="x-alert bad">' + esc(og.err) + '</div>'; return; }
    const roots = og.rows.filter(function (r) { return !r.mgr; }), trees = roots.filter(function (r) { return ogKids(r.u).length; }), free = roots.filter(function (r) { return !ogKids(r.u).length; });
    const old = page.querySelector('.og-wrap'), x = old ? old.scrollLeft : null;
    page.innerHTML = (trees.length ? '<section class="x-card og-card" aria-label="الهيكل الإداري"><div class="og-wrap"><ul class="og">' + trees.map(function (r) { return '<li>' + ogNode(r) + ogBranch(r.u) + '</li>'; }).join('') + '</ul></div></section>' : '') +
      '<section class="x-card og-free" aria-labelledby="ogFT" ondragover="ogOver(event)" ondragleave="ogLeave(event)" ondrop="ogDrop(event)"><div class="x-card-head"><h2 id="ogFT">بدون مدير</h2><span class="x-pill ' + (free.length ? 'warn' : 'good') + '">' + (free.length || 'لا يوجد') + '</span></div>' +
      (free.length ? '<div class="og-pool">' + free.map(ogNode).join('') + '</div>' : '') + '</section>';
    if (x != null) { const w = page.querySelector('.og-wrap'); if (w) w.scrollLeft = x; }
  }
  // سحب وإفلات (لابتوب): تسحب الموظف فوق مديره، أو لخانة «بدون مدير»
  window.ogDrag = function (e) { const b = e.currentTarget; og.drag = b.getAttribute('data-u'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', og.drag); setTimeout(function () { b.classList.add('drag'); document.getElementById('ogPage').classList.add('dragging'); }, 0); };
  window.ogDragEnd = function () { og.drag = ''; document.querySelectorAll('.og-n.drag,.og-over,#ogPage.dragging').forEach(function (x) { x.classList.remove('drag', 'og-over', 'dragging'); }); };
  function ogCan(el) {
    const r = og.drag && !og.busy && ogOf(og.drag), t = el.getAttribute('data-u') || '';
    return !!r && t !== r.u && t !== r.mgr && !(t && ogUnder(r.u)[t]);
  }
  window.ogOver = function (e) { const el = e.currentTarget; if (!ogCan(el)) { if (el.hasAttribute('data-u')) e.stopPropagation(); return; } e.preventDefault(); e.stopPropagation(); el.classList.add('og-over'); };
  window.ogLeave = function (e) { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.classList.remove('og-over'); };
  window.ogDrop = function (e) {
    const el = e.currentTarget;
    if (!ogCan(el)) return;
    e.preventDefault(); e.stopPropagation();
    const u = og.drag, m = el.getAttribute('data-u') || '';
    window.ogDragEnd();
    ogSend([{ u: u, m: m }]);
  };
  // نافذة الموظف: مديره + الموظفين اللي تحته
  window.ogOpen = function (u) {
    const r = ogOf(u);
    if (!r || og.busy) return;
    const pick = {};
    ogKids(u).forEach(function (k) { pick[k.u] = 1; });
    og.pick = { u: u, m: r.mgr, kids: pick }; og.q = '';
    const under = ogUnder(u), list = og.rows.filter(function (x) { return x.u !== u && !under[x.u]; });
    reModal('<div class="og-mh">' + avHtml(r.n, r.photo) + '<div class="t"><h2 class="x-h2">' + esc(r.n) + '</h2><span class="x-small">' + esc([r.title || r.role, r.dept].filter(Boolean).join(' · ')) + '</span></div>' +
      '<button type="button" class="icon-btn" aria-label="إغلاق" onclick="reCloseModal()">' + ic('xBold', 14) + '</button></div>' +
      '<div class="x-field"><label for="ogM">المدير المباشر</label><select id="ogM" class="x-select" onchange="ogPickM(this.value)"><option value="">بدون</option>' +
      list.map(function (x) { return '<option value="' + esc(x.u) + '"' + (x.u === r.mgr ? ' selected' : '') + '>' + esc(x.n) + ' · ' + esc(x.title || x.role) + '</option>'; }).join('') + '</select></div>' +
      '<div class="og-kh"><h3>الموظفين تحته</h3><span class="x-pill" id="ogKN"></span></div>' +
      '<div class="x-search">' + ic('search', 18) + '<input type="search" id="ogQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="ogSearch(this.value)"></div>' +
      '<div class="og-pick" id="ogList"></div>' +
      '<div class="og-mf"><button type="button" class="x-btn" id="ogSave" onclick="ogSaveModal()">' + ic('check', 18) + 'حفظ</button>' + (r.role === 'المالك' ? '' : '<button type="button" class="x-btn ghost" onclick="ogFile()">ملف الموظف</button>') + '</div>');
    og.order = og.rows.filter(function (x) { return x.u !== u; }).sort(function (a, b) { return (pick[b.u] || 0) - (pick[a.u] || 0) || (!!a.mgr - !!b.mgr) || a.n.localeCompare(b.n, 'ar'); });
    ogPickPaint();
  };
  function ogPickPaint() {
    const P = og.pick, box = document.getElementById('ogList');
    if (!P || !box) return;
    // المدير المختار واللي فوقه ما يصيرون تحته
    const up = P.m ? ogAbove(P.m) : {};
    if (P.m) up[P.m] = 1;
    Object.keys(up).forEach(function (x) { delete P.kids[x]; });
    const list = og.order.filter(function (x) { return !up[x.u] && (!og.q || (x.n + ' ' + x.title + ' ' + x.role + ' ' + x.dept).toLowerCase().indexOf(og.q) !== -1); });
    document.getElementById('ogKN').textContent = Object.keys(P.kids).length;
    box.innerHTML = list.length ? list.map(function (x) {
      const on = !!P.kids[x.u], m = x.mgr && x.mgr !== P.u && ogOf(x.mgr);
      return '<button type="button" role="checkbox" class="og-p' + (on ? ' on' : '') + '" aria-checked="' + on + '" data-u="' + esc(x.u) + '" onclick="ogTick(this)"><span class="bx">' + (on ? ic('checkBold', 14) : '') + '</span>' + avHtml(x.n, x.photo, 'soft') +
        '<span class="t"><b>' + esc(x.n) + '</b><span>' + esc(x.title || x.role) + '</span></span>' + (m ? '<span class="x-pill outline">' + esc(m.n) + '</span>' : '') + '</button>';
    }).join('') : '<div class="x-empty plain">ما أكو موظفين</div>';
  }
  window.ogFile = function () { const u = og.pick.u; reCloseModal(); emGo(u, 'info'); };
  window.ogPickM = function (v) { og.pick.m = v; ogPickPaint(); };
  window.ogSearch = function (v) { og.q = String(v || '').trim().toLowerCase(); ogPickPaint(); };
  window.ogTick = function (b) {
    const u = b.getAttribute('data-u'), K = og.pick.kids, box = document.getElementById('ogList'), y = box.scrollTop;
    if (K[u]) delete K[u]; else K[u] = 1;
    ogPickPaint();
    box.scrollTop = y;
    const f = box.querySelector('[data-u="' + (window.CSS && CSS.escape ? CSS.escape(u) : u) + '"]');
    if (f) f.focus({ preventScroll: true });
  };
  window.ogSaveModal = function () {
    const P = og.pick, r = ogOf(P.u), items = [];
    if (P.m !== r.mgr) items.push({ u: P.u, m: P.m });
    og.rows.forEach(function (x) { if (x.u === P.u) return; if (P.kids[x.u] && x.mgr !== P.u) items.push({ u: x.u, m: P.u }); else if (!P.kids[x.u] && x.mgr === P.u && x.u !== P.m) items.push({ u: x.u, m: '' }); });
    if (!items.length) { reCloseModal(); return; }
    const b = document.getElementById('ogSave');
    b.disabled = true;
    ogSend(items).then(function (ok) { if (ok) reCloseModal(); else b.disabled = false; });
  };
  function ogSend(items, back) {
    if (og.busy) return Promise.resolve(false);
    og.busy = true;
    const was = items.map(function (x) { return { u: x.u, m: ogOf(x.u).mgr }; });
    return attPost({ action: 'orgSave', items: JSON.stringify(items) }).then(function (d) {
      og.busy = false;
      if (d.result !== 'success') { showToast(errText(d.error), 'error'); if (d.error === 'bad_mgr') ogLoad(); return false; }
      items.forEach(function (x) { ogOf(x.u).mgr = x.m; });
      ogPaint();
      if (back) { ogUndoHide(); showToast('رجع مثل ما كان', 'success'); } else ogUndoShow(items, was);
      return true;
    }).catch(function () { og.busy = false; showToast('تعذّر الاتصال بالخادم', 'error'); return false; });
  }
  function ogUndoHide() { clearTimeout(og.undoT); const e = document.getElementById('ogUndo'); if (e) e.remove(); }
  function ogUndoShow(items, was) {
    ogUndoHide();
    const m = items.length === 1 && items[0].m ? ogOf(items[0].m) : null, el = document.createElement('div');
    el.id = 'ogUndo'; el.className = 're-undo'; el.setAttribute('role', 'status');
    el.innerHTML = '<span>' + (items.length > 1 ? 'انحفظ · ' + items.length + ' موظف' : esc(ogOf(items[0].u).n) + (m ? ' · مديره ' + esc(m.n) : ' · بدون مدير')) + '</span><button type="button" class="x-btn light sm">' + ic('refresh', 15) + 'تراجع</button><div class="re-undo-t"><i></i></div>';
    el.querySelector('button').onclick = function () { if (document.getElementById('ogPage')) ogSend(was, true); else ogUndoHide(); };
    document.body.appendChild(el);
    og.undoT = setTimeout(ogUndoHide, 7000);
  }
  window.amShift = function (d) { am.month = shiftMonth(am.month, d); am.open = ''; am.detail = {}; loadAttMonth(); };
  function loadAttMonth() {
    const month = am.month;
    document.getElementById('amNav').innerHTML = monthNav('amLabel', month, 'amShift');
    document.getElementById('amList').innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    document.getElementById('amExport').disabled = true;
    hrGet('attMonth&month=' + month).then(function (d) {
      if (am.month !== month) return;
      if (d.result !== 'success') { document.getElementById('amList').innerHTML = '<div class="x-alert bad" style="margin:14px;">' + errText(d.error) + '</div>'; return; }
      am.rows = (d.rows || []).slice().sort(function (a, b) { return (b.absent - a.absent) || (b.lateMin - a.lateMin) || a.name.localeCompare(b.name, 'ar'); });
      renderAttMonth();
    }).catch(function () { document.getElementById('amList').innerHTML = '<div class="x-alert bad" style="margin:14px;">تعذّر الاتصال بالخادم</div>'; });
  }
  function amOt(r) { return (r.otMin || 0) + (r.offMin || 0); }
  function renderAttMonth() {
    const rows = am.rows;
    const sum = function (k) { return rows.reduce(function (s, r) { return s + (typeof k === 'function' ? k(r) : (r[k] || 0)); }, 0); };
    const wd = rows.reduce(function (m, r) { return Math.max(m, r.workDays || 0); }, 0);
    const abs = sum('absent'), late = sum('lateMin'), ot = sum(amOt);
    document.getElementById('amKpis').innerHTML = [['غياب', abs, abs ? 'bad' : ''], ['تأخير', late ? kpiMin(late) : '0', late ? 'warn' : ''], ['إجازة', sum('leave'), ''], ['إضافي', ot ? kpiMin(ot) : '0', ot ? 'good' : '']].map(function (k) {
      return '<div class="x-kpi' + (k[2] ? ' ' + k[2] : '') + '"><span class="l">' + k[0] + '</span><span class="n">' + k[1] + '</span></div>';
    }).join('');
    const hol = rows.reduce(function (m, r) { return Math.max(m, r.holidays || 0); }, 0);
    document.getElementById('amMeta').textContent = (wd ? wd + ' يوم دوام · ' : '') + (hol ? hol + ' عطلة رسمية · ' : '') + rows.length + ' موظف';
    document.getElementById('amExport').disabled = !rows.length;
    document.getElementById('amList').innerHTML = rows.length ? rows.map(amRow).join('') : '<div class="x-empty plain">ما أكو موظفين</div>';
  }
  const AM_LEAVES = [['nopay', 'بدون راتب'], ['sick', 'مرضية'], ['unpaid', 'بدون عذر'], ['other', 'أخرى']];
  function amRow(r) {
    const open = am.open === r.username;
    const c = function (l, v, tone, sub) { return '<span class="am-c"><span class="l">' + l + '</span><b class="' + (tone || '') + '">' + v + '</b>' + [].concat(sub || []).filter(Boolean).map(function (x) { return '<span class="x-small">' + x + '</span>'; }).join('') + '</span>'; };
    const sub = [r.role, ROLE_KIND[r.kind] || '', r.dept].filter(Boolean).join(' · ');
    const lv = r.leaves || {};
    const lvSub = AM_LEAVES.filter(function (x) { return lv[x[0]]; }).map(function (x) { return x[1] + ' ' + lv[x[0]]; }).join(' · ');
    const ot = amOt(r);
    let det = '';
    if (open) {
      const dd = am.detail[r.username];
      det = '<div class="ab-det">' + (dd === undefined ? '<div class="x-loading">جارٍ التحميل...</div>' : dd === null ? '<div class="x-alert bad">تعذّر التحميل</div>' : dayList(dd, r.username)) + '</div>';
    }
    return '<button type="button" class="am-tr" aria-expanded="' + open + '" data-u="' + esc(r.username) + '" onclick="amToggle(this.getAttribute(\'data-u\'))">' +
      avHtml(r.name, r.photo) + '<span class="ab-who"><b>' + esc(r.name) + '</b><span class="x-small">' + esc(sub) + '</span></span>' +
      '<span class="am-stats">' +
      c('حضور', r.present + '<span class="x-small" style="font-weight:700;"> / ' + r.workDays + '</span>', r.present ? '' : 'z', r.offWork ? '+' + r.offWork + ' بالعطلة' : '') +
      c('تأخير', r.lateDays, r.lateDays ? 'warn' : 'z', [r.lateMin ? fmtMin(r.lateMin) : '', r.earlyMin ? 'انصراف مبكر ' + fmtMin(r.earlyMin) : '']) +
      c('غياب', r.absent, r.absent ? 'bad' : 'z') +
      c('إجازة', r.leave, r.leave || r.hourLeaveMin || r.hourUsed ? '' : 'z', [lvSub, amHourTxt(r)]) +
      c('إضافي', ot ? fmtMin(ot) : '0', ot ? 'good' : 'z', r.offMin ? 'بالعطلة ' + fmtMin(r.offMin) : '') +
      c('ساعات العمل', r.workMin ? fmtMin(r.workMin) : '0', r.workMin ? '' : 'z') +
      '</span></button>' + det;
  }
  window.amToggle = function (u) {
    am.open = am.open === u ? '' : u;
    renderAttMonth();
    if (!am.open || am.detail[u] !== undefined) return;
    const month = am.month;
    hrGet('attMonth&month=' + month + '&target=' + encodeURIComponent(u)).then(function (d) {
      if (am.month !== month) return;
      am.detail[u] = d.result === 'success' ? d.days || [] : null;
      if (am.open === u) renderAttMonth();
    }).catch(function () { am.detail[u] = null; if (am.open === u) renderAttMonth(); });
  };
  // تقرير الشهر (Excel): الحضور والدخول والخروج والخلل — ومعها الرواتب للمسموح إلهم. الملف ينبني بـ pay.js
  window.amExport = function () {
    const b = document.getElementById('amExport');
    if (!am.rows.length || b.disabled) return;
    const old = b.innerHTML;
    b.disabled = true; b.innerHTML = '<span class="x-spinner"></span>';
    loadPayJs().then(function () { return window.payReport(am.month); })
      .catch(function (e) { showToast(e && e.message && e.message !== 'Failed to fetch' ? e.message : 'تعذّر الاتصال بالخادم', 'error'); })
      .then(function () { b.disabled = false; b.innerHTML = old; });
  };

  // ── ملف Excel (.xlsx) بدون مكتبات: ورقة وحدة من اليمين لليسار ──
  const XL_ENC = new TextEncoder();
  let XL_CRC = null;
  function xlCrc(b) {
    if (!XL_CRC) {
      XL_CRC = new Uint32Array(256);
      for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; XL_CRC[n] = c >>> 0; }
    }
    let c = 0xFFFFFFFF;
    for (let i = 0; i < b.length; i++) c = XL_CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function xlZip(files) {
    const parts = [], central = [];
    let off = 0;
    files.forEach(function (f) {
      const name = XL_ENC.encode(f.name), d = XL_ENC.encode(f.text), crc = xlCrc(d);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, 0, true); h.setUint16(12, 0x21, true);
      h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, d);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 0x21, true);
      c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + d.length;
    });
    const size = central.reduce(function (s, a) { return s + a.length; }, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  function xlCol(i) { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
  function xlEsc(v) { return String(v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // الأنماط: 1 عنوان · 2 رؤوس · 3 نص · 4 رقم · 5 مجموع نص · 6 مجموع رقم
  function xlsxDownload(file, sheet, title, head, rows, total, widths) {
    const NS = 'http://schemas.openxmlformats.org/';
    const cell = function (ref, v, s) {
      if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '" s="' + s + '"><v>' + v + '</v></c>';
      if (v == null || v === '') return '<c r="' + ref + '" s="' + s + '"/>';
      return '<c r="' + ref + '" s="' + s + '" t="inlineStr"><is><t xml:space="preserve">' + xlEsc(v) + '</t></is></c>';
    };
    const row = function (r, vals, st, ht) {
      return '<row r="' + r + '"' + (ht ? ' ht="' + ht + '" customHeight="1"' : '') + '>' + vals.map(function (v, i) { return cell(xlCol(i) + r, v, st(v)); }).join('') + '</row>';
    };
    let data = row(1, [title], function () { return 1; }, 30) + row(2, head, function () { return 2; }, 36);
    rows.forEach(function (r, i) { data += row(i + 3, r, function (v) { return typeof v === 'number' ? 4 : 3; }); });
    if (total) data += row(rows.length + 3, total, function (v) { return typeof v === 'number' ? 6 : 5; }, 24);
    const sheetXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships">' +
      '<sheetViews><sheetView rightToLeft="1" workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="20"/><cols>' + head.map(function (h, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + ((widths && widths[i]) || 13) + '" customWidth="1"/>'; }).join('') + '</cols>' +
      '<sheetData>' + data + '</sheetData><mergeCells count="1"><mergeCell ref="A1:' + xlCol(head.length - 1) + '1"/></mergeCells>' +
      '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/></worksheet>';
    const bd = '<border><left style="thin"><color rgb="FFD8D0C0"/></left><right style="thin"><color rgb="FFD8D0C0"/></right><top style="thin"><color rgb="FFD8D0C0"/></top><bottom style="thin"><color rgb="FFD8D0C0"/></bottom><diagonal/></border>';
    const al = function (h, wrap) { return '<alignment horizontal="' + h + '" vertical="center" readingOrder="2"' + (wrap ? ' wrapText="1"' : '') + '/>'; };
    const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="' + NS + 'spreadsheetml/2006/main">' +
      '<fonts count="4"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="14"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts>' +
      '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF24311F"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1ECE2"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>' + bd + '</borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1">' + al('right') + '</xf>' +
      '<xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">' + al('center', 1) + '</xf>' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">' + al('right') + '</xf>' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">' + al('center') + '</xf>' +
      '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">' + al('right') + '</xf>' +
      '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">' + al('center') + '</xf>' +
      '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    const sheetName = xlEsc(String(sheet).replace(/[\[\]:*?\/\\]/g, ' ').slice(0, 31));
    const blob = xlZip([
      { name: '[Content_Types].xml', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
      { name: '_rels/.rels', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { name: 'xl/workbook.xml', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships"><sheets><sheet name="' + sheetName + '" sheetId="1" r:id="rId1"/></sheets></workbook>' },
      { name: 'xl/_rels/workbook.xml.rels', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
        '<Relationship Id="rId2" Type="' + NS + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { name: 'xl/worksheets/sheet1.xml', text: sheetXml },
      { name: 'xl/styles.xml', text: styles }
    ]);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }


  // ═════════════ سجلّي (الموظف نفسه) ═════════════
  let my = { box: '', month: '' };
  window.attMyMonth = function (boxId) {
    my.box = boxId;
    if (!my.month) my.month = getTodayDateStr().slice(0, 7);
    loadMyMonth();
  };
  window.myShift = function (d) { my.month = shiftMonth(my.month, d); const b = document.getElementById(my.box); if (b) b.innerHTML = ''; loadMyMonth(); };
  function loadMyMonth() {
    const box = document.getElementById(my.box);
    if (!box || !currentAdmin) return;
    const month = my.month;
    const head = '<div class="x-between">' + '<h2 class="x-h2">سجلّي</h2>' + monthNav('mmLabel', month, 'myShift') + '</div>';
    if (!box.firstChild) box.innerHTML = '<section class="x-card" aria-label="سجلّي">' + head + '<div class="x-loading">جارٍ التحميل...</div></section>';
    hrGet('attMonth&month=' + month + '&target=' + encodeURIComponent(currentAdmin.username)).then(function (d) {
      if (my.month !== month || !document.getElementById(my.box)) return;
      if (d.result !== 'success') { box.innerHTML = ''; return; }
      const p = d.person;
      const s = function (l, v, tone) { return '<div class="mm-stat"><span class="l">' + l + '</span><b class="' + (tone || '') + '">' + v + '</b></div>'; };
      box.innerHTML = '<section class="x-card" aria-label="سجلّي">' + head +
        '<div class="mm-stats">' + s('حضور', p.present) + s('تأخير', p.lateMin ? kpiMin(p.lateMin) : '0', p.lateMin ? 'warn' : '') + s('غياب', p.absent, p.absent ? 'bad' : '') + s('إجازة', p.leave) + '</div>' +
        dayList(d.days || []) + '</section>';
    }).catch(function () { if (my.month === month) box.innerHTML = ''; });
  }
  // ═════════════ أدوات للنماذج ═════════════
  function atText(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    return d.getDate() + ' ' + AR_MONTHS[d.getMonth()] + ' · ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function segHtml(id, label, opts, val) {
    return '<div class="x-field"><span class="x-label" id="' + id + 'L">' + label + '</span><div class="x-seg full" id="' + id + '" role="tablist" aria-labelledby="' + id + 'L">' + opts.map(function (o) {
      const on = String(val) === o[0];
      return '<button type="button" role="tab" data-k="' + o[0] + '" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="emKind(this)">' + o[1] + '</button>';
    }).join('') + '</div></div>';
  }
  function swOn(id) { const el = document.getElementById(id); return el && el.getAttribute('aria-checked') === 'true' ? '1' : '0'; }

  // ═════════════ التوظيف والمقابلات (الموارد البشرية والإدارة) + مقابلاتي (أي مقابل) ═════════════
  const rcCss = document.createElement('style');
  rcCss.textContent = [
    '.rc-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:4px 20px 10px}',
    '.rc-tools .x-search{flex:1 1 200px}',
    '.rc-tools .x-select{flex:0 1 220px;width:auto}',
    '.rc-tabs{width:fit-content;max-width:100%;overflow-x:auto;scrollbar-width:none}',
    '.rc-chips{padding:0 20px 12px;flex-wrap:wrap;overflow:visible}',
    '.rc-row{width:100%;display:grid;grid-template-columns:40px minmax(0,1fr) auto auto;align-items:center;gap:12px;padding:11px 20px;border:0;border-bottom:1px solid var(--row-line);background:none;font:inherit;color:inherit;text-align:right;cursor:pointer}',
    '.rc-row:hover,.rc-row[aria-expanded="true"]{background:var(--field-bg)}',
    '.rc-row[aria-expanded="true"]{border-bottom-color:transparent}',
    '.rc-row .x-av{width:40px;height:40px;font-size:16px}',
    '.rc-row.iv{grid-template-columns:52px minmax(0,1fr) auto auto}',
    '.rc-time{font-family:var(--font-heading);font-size:17px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink);text-align:center}',
    '.rc-mid{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:var(--ink-2);white-space:nowrap}',
    '.rc-nx{display:inline-flex;align-items:center;gap:4px}',
    '.rc-sc{display:inline-flex;align-items:center;gap:3px;font-variant-numeric:tabular-nums;color:var(--muted)}',
    '.rc-sc b{font-family:var(--font-heading);font-size:15px;font-weight:800;color:var(--ink)}',
    '.rc-sc small{font-size:11px;font-weight:700;color:var(--muted)}',
    '.rc-dim{color:var(--muted-2)}',
    '.rc-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.rc-up{position:relative;overflow:hidden;cursor:pointer}',
    '.rc-up input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}',
    '.rc-up:focus-within{box-shadow:0 0 0 4px var(--accent-ring)}',
    '.rc-acts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
    '.rc-acts .x-btn.block{flex:1 1 auto}',
    '.rc-acts .rc-danger{margin-inline-start:auto}',
    '.x-btn.ghost.rc-danger{color:var(--bad-fg)}',
    '.rc-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.rc-form .full{grid-column:1/-1}',
    '.rc-offer{display:flex;gap:8px;flex-wrap:wrap}',
    '.rc-offer>span{display:flex;flex-direction:column;gap:1px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;min-width:140px}',
    '.rc-offer b{font-family:var(--font-heading);font-size:16px;font-weight:800;font-variant-numeric:tabular-nums}',
    '.rc-sec{display:flex;flex-direction:column;gap:8px}',
    '.rc-iv{background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}',
    '.rc-ivh{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.rc-ivh>b{font-size:14px;font-weight:800}',
    '.rc-ivs{display:inline-flex;align-items:center;gap:8px;margin-inline-start:auto}',
    '.rc-who{display:inline-flex;align-items:center;gap:4px}',
    '.rc-scores{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px}',
    '.rc-s{display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--field-bg);border-radius:10px;padding:7px 10px;font-size:12.5px;font-weight:700;color:var(--ink-2)}',
    '.rc-dots{display:inline-flex;gap:3px;direction:ltr}',
    '.rc-dots i{width:8px;height:8px;border-radius:50%;background:var(--line-3)}',
    '.rc-dots i.on{background:var(--accent)}',
    '.rc-notes{font-size:13.5px;white-space:pre-wrap;color:var(--ink)}',
    '.rc-eval{display:flex;flex-direction:column;gap:10px;padding-top:10px;border-top:1px solid var(--row-line)}',
    '.rc-crit{display:grid;grid-template-columns:150px minmax(0,1fr);align-items:center;gap:10px}',
    '.rc-log{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--muted)}',
    '.rc-log b{color:var(--ink-2)}',
    '.rc-day{padding:12px 20px 6px;font-size:12px;font-weight:800;color:var(--muted-2);border-bottom:1px solid var(--line-3)}',
    '.rc-file{display:flex;align-items:center;gap:8px;min-width:0}',
    '.rc-file .nm{font-size:12.5px;font-weight:600;color:var(--ink-2);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.rc-stg{display:flex;gap:6px;flex-wrap:wrap}',
    '@media (max-width:760px){',
    '.rc-tools{padding:4px 14px 10px}',
    '.rc-tools .x-select{flex:1 1 100%}',
    '.rc-chips{padding:0 14px 12px;flex-wrap:nowrap;overflow-x:auto}',
    '.rc-tabs{width:auto;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}',
    '.rc-row{grid-template-columns:36px minmax(0,1fr) auto;row-gap:6px;padding:11px 14px}',
    '.rc-row .x-av{width:36px;height:36px;font-size:15px}',
    '.rc-row.iv{grid-template-columns:46px minmax(0,1fr) auto}',
    '.rc-row .rc-mid{grid-column:2/span 2;grid-row:2}',
    '.rc-row .rc-mid:empty{display:none}',
    '.rc-row .ab-st{grid-column:3;grid-row:1}',
    '.rc-form{grid-template-columns:1fr}',
    '.rc-crit{grid-template-columns:1fr;gap:4px}',
    '.rc-day{padding:12px 14px 6px}',
    '}'
  ].join('');
  document.head.appendChild(rcCss);
  IC.star = '<path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" stroke-width="1.7" stroke-linejoin="round"></path>';
  IC.brief = '<rect x="3.5" y="7" width="17" height="12.5" rx="2.2" stroke-width="1.8"></rect><path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M3.5 12.5h17" stroke-width="1.8"></path>';
  IC.doc = '<path d="M7 3.5h7l4.5 4.5v11a1.5 1.5 0 01-1.5 1.5H7A1.5 1.5 0 015.5 19V5A1.5 1.5 0 017 3.5z" stroke-width="1.8" stroke-linejoin="round"></path><path d="M14 3.5V8h4.5M8.5 12.5h7M8.5 16h5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>';
  IC.pen = '<path d="M4 20l1-4.5L15.5 5a2 2 0 012.8 0l.7.7a2 2 0 010 2.8L8.5 19 4 20z" stroke-width="1.8" stroke-linejoin="round"></path><path d="M13.5 7l3.5 3.5" stroke-width="1.8"></path>';
  if (!IC.upload) IC.upload = '<path d="M12 16V5M7.5 9.5L12 5l4.5 4.5" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5 19h14" stroke-width="1.9" stroke-linecap="round"></path>';

  const RC_FLOW = ['تقديم', 'فرز', 'مقابلة', 'عرض'];
  const RC_OFFER = 'عرض';
  const RC_HIRED = 'تعيين';
  const RC_REJ = 'رفض';
  const RC_SCHED = 'مجدولة';
  const RC_DONE = 'تمت';
  const RC_NOSHOW = 'لم يحضر';
  const RC_CANCEL = 'ألغيت';
  const RC_TONE = { 'تقديم': 'outline', 'فرز': 'info', 'مقابلة': 'warn', 'عرض': 'pine', 'تعيين': 'good', 'رفض': 'bad' };
  const RC_IVT = { 'مجدولة': 'info', 'تمت': 'good', 'لم يحضر': 'bad', 'ألغيت': 'neutral' };
  const RC_RECT = { 'تعيين': 'good', 'ممكن': 'warn', 'رفض': 'bad' };
  const RC_KINDS = ['حضوري', 'هاتف', 'أونلاين'];
  const RC_RECS = ['تعيين', 'ممكن', 'رفض'];
  const RC_SOURCES = ['إعلان', 'توصية', 'مباشر', 'أخرى'];
  const RC_TABS = [['cands', 'المتقدمين'], ['ivs', 'المقابلات'], ['jobs', 'الوظائف']];
  const RC_SF = [['active', 'قيد المتابعة'], ['تقديم', 'تقديم'], ['فرز', 'فرز'], ['مقابلة', 'مقابلة'], ['عرض', 'عرض'], ['تعيين', 'تعيين'], ['رفض', 'رفض'], ['all', 'الكل']];
  const RC_IF = [['up', 'القادمة'], ['due', 'بانتظار التقييم'], ['done', 'المنتهية'], ['mine', 'مقابلاتي']];
  const RM_F = RC_IF.slice(0, 3);
  const RC_CV_ACCEPT = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.webp';
  let rc = { tab: 'cands', d: null, open: '', sub: '', job: '', sf: 'active', q: '', ivf: 'up', iopen: '', jopen: '', dept: '', iq: '' };
  let rm = { d: null, f: '', open: '', sub: '', q: '' };

  function rcX() { return document.getElementById('rmList') ? rm : rc; }
  function rcRe() { if (rcX() === rm) rmRender(); else rcRender(); }
  function rcReload() { return rcX() === rm ? rmLoad() : rcLoad(); }
  function rcErr(code) {
    return {
      duplicate: 'المتقدم مسجّل على نفس الوظيفة', bad_type: 'السيرة لازم PDF أو Word أو صورة', too_large: 'الملف أكبر من 10 ميغا', no_storage: 'التخزين مو مفعّل',
      hired: 'المتقدم متعيّن', rejected: 'المتقدم مرفوض', locked: 'المقابلة منتهية', not_found: 'غير موجود', username_taken: 'اسم المستخدم مستخدم',
      name_taken: 'الاسم موجود بالموظفين', network: 'تعذّر الاتصال بالخادم'
    }[code] || errText(code);
  }
  function rcPad(n) { return String(n).padStart(2, '0'); }
  function rcYmd(d) { return d.getFullYear() + '-' + rcPad(d.getMonth() + 1) + '-' + rcPad(d.getDate()); }
  function rcAddDays(ymd, n) { const d = dateFromYmd(ymd); d.setDate(d.getDate() + n); return rcYmd(d); }
  function rcLocalYmd(iso) { const d = new Date(iso); return isNaN(d) ? '' : rcYmd(d); }
  function rcDayLabel(ymd, now) {
    const t = now.slice(0, 10);
    if (ymd === t) return 'اليوم';
    if (ymd === rcAddDays(t, 1)) return 'باچر';
    if (ymd === rcAddDays(t, -1)) return 'أمس';
    const d = dateFromYmd(ymd);
    return AR_DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + AR_MONTHS[d.getMonth()];
  }
  function rcWhen(at, now) { return esc(rcDayLabel(at.slice(0, 10), now)) + ' · <bdi dir="ltr">' + esc(at.slice(11, 16)) + '</bdi>'; }
  function rcDate(iso) { const d = new Date(iso); return isNaN(d) ? '' : d.getDate() + ' ' + AR_MONTHS[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : ''); }
  function rcYmdText(ymd) { if (!ymd) return ''; const d = dateFromYmd(ymd); return d.getDate() + ' ' + AR_MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function rcPill(tone, t) { return '<span class="x-pill ' + (tone || 'outline') + '">' + esc(t) + '</span>'; }
  function rcScore(v) { return v ? '<span class="rc-sc" title="التقييم">' + ic('star', 13) + '<b>' + Number(v).toFixed(1) + '</b><small>/5</small></span>' : ''; }
  function rcIvState(iv, now) { return iv.status === RC_SCHED && iv.at < now ? ['warn', 'بانتظار التقييم'] : [RC_IVT[iv.status], iv.status]; }
  function rcActive(c) { return !!c && c.stage !== RC_HIRED && c.stage !== RC_REJ; }
  function rcCandOf(id) { return ((rc.d && rc.d.cands) || []).find(function (c) { return c.id === id; }) || null; }
  function rcJobOf(id) { return ((rc.d && rc.d.jobs) || []).find(function (j) { return j.id === id; }) || null; }
  function rcIvsOf(cid) { return rc.d.ivs.filter(function (iv) { return iv.cand === cid; }).sort(function (a, b) { return b.at.localeCompare(a.at); }); }
  function rcAvgOf(cid) {
    const done = rcIvsOf(cid).filter(function (iv) { return iv.status === RC_DONE && iv.avg; });
    return done.length ? Math.round(done.reduce(function (s, iv) { return s + iv.avg; }, 0) / done.length * 10) / 10 : 0;
  }
  function rcNextOf(cid) { return rcIvsOf(cid).filter(function (iv) { return iv.status === RC_SCHED; }).sort(function (a, b) { return a.at.localeCompare(b.at); })[0] || null; }
  function rcCvOk(f) { if (!f) return ''; if (f.size > 10 * 1024 * 1024) return 'too_large'; return /\.(pdf|docx?|jpe?g|png|webp)$/i.test(f.name || '') ? '' : 'bad_type'; }
  function rcPost(fields, okMsg, btn) {
    if (btn) btn.disabled = true;
    return attPost(fields).then(function (d) {
      if (btn) btn.disabled = false;
      if (d.result !== 'success') { showToast(rcErr(d.error), 'error'); return null; }
      if (okMsg) showToast(okMsg, 'success');
      return d;
    }).catch(function () { if (btn) btn.disabled = false; showToast('تعذّر الاتصال بالخادم', 'error'); return null; });
  }
  // رفع ملف السيرة (مع نسبة التقدّم)
  function rcSend(fields, file, onPct) {
    return new Promise(function (resolve) {
      const body = new FormData();
      body.append('username', (currentAdmin && currentAdmin.username) || '');
      body.append('password', (currentAdmin && currentAdmin.pass) || '');
      Object.keys(fields).forEach(function (k) { if (fields[k] != null) body.append(k, fields[k]); });
      if (file) body.append('cv', file, file.name);
      const x = new XMLHttpRequest();
      x.open('POST', WEB_APP_URL);
      if (onPct) x.upload.onprogress = function (e) { if (e.lengthComputable) onPct(Math.round(e.loaded / e.total * 100)); };
      x.onload = function () { let d = {}; try { d = JSON.parse(x.responseText); } catch (e) {} resolve(d.result ? d : { result: 'error', error: 'x' }); };
      x.onerror = function () { resolve({ result: 'error', error: 'network' }); };
      x.send(body);
    });
  }
  function rcIn(id, label, v, attrs, cls) {
    return '<div class="x-field' + (cls ? ' ' + cls : '') + '"><label for="' + id + '">' + label + '</label><input id="' + id + '" class="x-input sm" value="' + esc(v == null ? '' : v) + '"' + (attrs || '') + '></div>';
  }
  function rcTa(id, label, v, cls) {
    return '<div class="x-field' + (cls ? ' ' + cls : '') + '"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" class="x-textarea" maxlength="3000">' + esc(v || '') + '</textarea></div>';
  }
  function rcSel(id, label, opts, v, cls) {
    return '<div class="x-field' + (cls ? ' ' + cls : '') + '"><label for="' + id + '">' + label + '</label><select id="' + id + '" class="x-select sm">' + opts.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select></div>';
  }
  function rcFileBtn(id, label, onchange) {
    return '<label class="x-btn ghost sm rc-up">' + ic('upload', 15) + '<span id="' + id + 'L">' + label + '</span><input type="file" id="' + id + '" accept="' + RC_CV_ACCEPT + '" onchange="' + onchange + '"></label>';
  }
  function rcActs(saveId, saveLabel, saveFn) {
    return '<div class="rc-acts"><button type="button" class="x-btn sm" id="' + saveId + '" onclick="' + saveFn + '">' + ic('check', 16) + saveLabel + '</button>' +
      '<button type="button" class="x-btn ghost sm" onclick="rcSub(\'\')">إلغاء</button></div>';
  }
  function rcPhone(p) { return p ? '<a class="x-btn ghost sm" href="tel:' + esc(String(p).replace(/[^\d+]/g, '')) + '">' + ic('call', 15) + '<bdi dir="ltr">' + esc(p) + '</bdi></a>' : ''; }
  window.rcSub = function (s) { const X = rcX(); X.sub = s && X.sub === s ? '' : s; rcRe(); };

  // ── الصفحة ──
  window.buildRecruit = function () {
    rc.open = ''; rc.sub = ''; rc.iopen = ''; rc.jopen = ''; rc.q = ''; rc.dept = ''; rc.iq = ''; rc.d = null;
    setPage('التوظيف', '');
    document.getElementById('adminContent').innerHTML = '<div class="x-seg rc-tabs" id="rcTabs" role="tablist" aria-label="التوظيف"></div><div id="rcBody" class="x-stack"><div class="x-loading">جارٍ التحميل...</div></div>';
    rcTabsHtml();
    rcLoad();
  };
  function rcTabsHtml() {
    const el = document.getElementById('rcTabs');
    if (el) el.innerHTML = RC_TABS.map(function (x) {
      const on = x[0] === rc.tab;
      return '<button type="button" role="tab" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="rcTab(\'' + x[0] + '\')">' + x[1] + '</button>';
    }).join('');
  }
  window.rcTab = function (t) { rc.tab = t; rc.open = ''; rc.sub = ''; rc.iopen = ''; rc.jopen = ''; rcTabsHtml(); rcRender(); };
  function rcFail(msg) {
    const body = document.getElementById('rcBody');
    if (!body) return;
    body.removeAttribute('data-tab');
    body.innerHTML = '<div class="x-alert bad">' + msg + '</div>';
  }
  function rcLoad() {
    return hrGet('recBoard').then(function (d) {
      if (!document.getElementById('rcBody')) return;
      if (d.result !== 'success') { rcFail(rcErr(d.error)); return; }
      rc.d = d;
      rcRender();
    }).catch(function () { rcFail('تعذّر الاتصال بالخادم'); });
  }
  function rcRender() {
    const body = document.getElementById('rcBody');
    if (!body || !rc.d) return;
    if (body.getAttribute('data-tab') !== rc.tab) { body.setAttribute('data-tab', rc.tab); rcShell(body); }
    if (rc.tab === 'cands') rcCands(); else if (rc.tab === 'ivs') rcIvs(); else rcJobs();
  }
  function rcShell(body) {
    if (rc.tab === 'cands') {
      body.innerHTML = '<div class="x-grid x-g4" id="rcKpis"></div>' +
        '<div class="x-cols users-cols"><section class="x-card flush" aria-labelledby="rcT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="rcT">المتقدمين</h2><span class="meta" id="rcMeta"></span></div>' +
        '<div class="rc-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="rcQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="rcSearch(this.value)"></div>' +
        '<select id="rcJobF" class="x-select sm" aria-label="الوظيفة" onchange="rcSetJob(this.value)"></select></div>' +
        '<div class="x-chips rc-chips rc-depts" id="rcDF"></div><div class="x-chips rc-chips" id="rcSF"></div><div id="rcList"></div></section>' +
        '<div class="x-stack"><section class="x-card" aria-labelledby="rnT" id="rcNew"></section></div></div>';
      document.getElementById('rcQ').value = rc.q;
      rcNewForm();
    } else if (rc.tab === 'ivs') {
      body.innerHTML = '<section class="x-card flush" aria-labelledby="riT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="riT">المقابلات</h2><span class="meta" id="riMeta"></span></div>' +
        '<div class="rc-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="riQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="rcIvSearch(this.value)"></div></div>' +
        '<div class="x-chips rc-chips" id="riF"></div><div id="riList"></div></section>';
      document.getElementById('riQ').value = rc.iq;
    } else {
      body.innerHTML = '<div class="x-cols users-cols"><section class="x-card flush" aria-labelledby="rjT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="rjT">الوظائف</h2><span class="meta" id="rjMeta"></span></div><div id="rjList"></div></section>' +
        '<div class="x-stack"><section class="x-card" aria-labelledby="rjNewT" id="rjNew">' + rcJobForm(null) + '</section></div></div>';
    }
  }

  // ── المتقدمين ──
  function rcStageMatch(c, f) { return f === 'all' ? true : f === 'active' ? rcActive(c) : c.stage === f; }
  function rcHiredYmd(c) { const e = (c.log || []).filter(function (x) { return x.t === RC_HIRED; }).pop(); return e ? rcLocalYmd(e.at) : ''; }
  function rcCands() {
    const d = rc.d, now = d.now, mo = now.slice(0, 7);
    if (rc.job && !rcJobOf(rc.job)) rc.job = '';
    const k = [
      ['وظائف مفتوحة', d.jobs.filter(function (j) { return j.open; }).length],
      ['قيد المتابعة', d.cands.filter(rcActive).length],
      ['مقابلات قادمة', d.ivs.filter(function (iv) { return iv.status === RC_SCHED && iv.at >= now; }).length],
      ['تعيين هذا الشهر', d.cands.filter(function (c) { return c.stage === RC_HIRED && rcHiredYmd(c).slice(0, 7) === mo; }).length]
    ];
    document.getElementById('rcKpis').innerHTML = k.map(function (x) { return '<div class="x-kpi"><span class="l">' + x[0] + '</span><span class="n">' + x[1] + '</span></div>'; }).join('');
    // الأقسام من الوظائف: تقسيم المتقدمين حسب القسم اللي قدّموا عليه
    const dname = function (j) { return (j && j.dept) || 'بدون قسم'; };
    const deptOf = function (c) { return dname(rcJobOf(c.job)); };
    const depts = [];
    d.jobs.forEach(function (j) { const n = dname(j); if (depts.indexOf(n) === -1) depts.push(n); });
    d.cands.forEach(function (c) { const n = deptOf(c); if (depts.indexOf(n) === -1) depts.push(n); });
    depts.sort(function (a, b) { return a === 'بدون قسم' ? 1 : b === 'بدون قسم' ? -1 : a.localeCompare(b, 'ar'); });
    if (rc.dept && depts.indexOf(rc.dept) === -1) rc.dept = '';
    const jobs = d.jobs.filter(function (j) { return !rc.dept || dname(j) === rc.dept; });
    if (rc.job && !jobs.some(function (j) { return j.id === rc.job; })) rc.job = '';
    document.getElementById('rcJobF').innerHTML = '<option value="">كل الوظائف</option>' + jobs.slice().sort(function (a, b) { return (b.open - a.open) || a.title.localeCompare(b.title, 'ar'); }).map(function (j) {
      return '<option value="' + esc(j.id) + '"' + (j.id === rc.job ? ' selected' : '') + '>' + esc(j.title + (j.open ? '' : ' · مغلقة')) + '</option>';
    }).join('');
    // البحث يشمل كل المراحل (حتى المرفوضين والمتعيّنين)
    const q = rc.q.toLowerCase(), qd = q.replace(/\D/g, '');
    const qm = function (c) {
      if (!q) return true;
      const j = rcJobOf(c.job);
      return (c.name + ' ' + c.phone + ' ' + (j ? j.title + ' ' + j.dept : '') + ' ' + c.source + ' ' + c.reason).toLowerCase().indexOf(q) !== -1 ||
        (qd.length >= 4 && String(c.phone || '').replace(/\D/g, '').indexOf(qd) !== -1);
    };
    const sf = q ? 'all' : rc.sf;
    document.getElementById('rcDF').innerHTML = depts.length > 1 ? [''].concat(depts).map(function (x) {
      const n = d.cands.filter(function (c) { return (!x || deptOf(c) === x) && rcStageMatch(c, sf) && qm(c); }).length;
      const on = rc.dept === x;
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-d="' + esc(x) + '" onclick="rcSetDept(this.getAttribute(\'data-d\'))">' + esc(x || 'كل الأقسام') + '<span class="n">' + n + '</span></button>';
    }).join('') : '';
    const inJob = d.cands.filter(function (c) { return (!rc.dept || deptOf(c) === rc.dept) && (!rc.job || c.job === rc.job); });
    document.getElementById('rcSF').innerHTML = RC_SF.map(function (f) {
      const n = inJob.filter(function (c) { return rcStageMatch(c, f[0]) && qm(c); }).length;
      const on = sf === f[0];
      if (!n && !on && f[0] !== 'active' && f[0] !== 'all') return '';
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="rcSetSF(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n + '</span></button>';
    }).join('');
    const rows = inJob.filter(function (c) { return rcStageMatch(c, sf) && qm(c); })
      .sort(function (a, b) { return (b.updated || b.at || '').localeCompare(a.updated || a.at || ''); });
    document.getElementById('rcMeta').textContent = rows.length + ' متقدم';
    let lh = '';
    if (!rows.length) lh = '<div class="x-empty plain">ما أكو متقدمين</div>';
    else if (!rc.dept && depts.length > 1) {
      depts.forEach(function (x) {
        const g = rows.filter(function (c) { return deptOf(c) === x; });
        if (g.length) lh += '<div class="rc-day rc-dh" role="heading" aria-level="3"><b>' + esc(x) + '</b><span>' + g.length + '</span></div>' + g.map(rcRow).join('');
      });
    } else lh = rows.map(rcRow).join('');
    document.getElementById('rcList').innerHTML = lh;
    if (rc.open) pfMount('cand', rc.open);
    rcNewJobs();
  }
  window.rcSearch = function (v) { rc.q = String(v || '').trim(); rc.open = ''; rcCands(); };
  window.rcSetJob = function (v) { rc.job = v; rc.open = ''; rcCands(); };
  window.rcSetSF = function (f) { rc.sf = f; rc.open = ''; if (rc.q) { rc.q = ''; const q = document.getElementById('rcQ'); if (q) q.value = ''; } rcCands(); };
  function rcRow(c) {
    const open = rc.open === c.id;
    const j = rcJobOf(c.job);
    const sub = [j ? j.title : '', c.source, rcDate(c.at)].filter(Boolean).join(' · ');
    const nx = rcActive(c) ? rcNextOf(c.id) : null;
    return '<button type="button" class="rc-row" aria-expanded="' + open + '" onclick="rcToggle(\'' + c.id + '\')">' +
      '<span class="x-av' + (rcActive(c) ? '' : ' soft') + '">' + esc(initial(c.name)) + '</span>' +
      '<span class="ab-who"><b>' + esc(c.name) + '</b><span class="x-small">' + esc(sub) + '</span></span>' +
      '<span class="rc-mid">' + (nx ? '<span class="rc-nx">' + ic('calendar', 14) + rcWhen(nx.at, rc.d.now) + '</span>' : '') + rcScore(rcAvgOf(c.id)) + '</span>' +
      '<span class="ab-st">' + rcPill(RC_TONE[c.stage], c.stage) + '</span></button>' +
      (open ? '<div class="ab-det">' + rcDetail(c) + '</div>' : '');
  }
  window.rcToggle = function (id) { rc.open = rc.open === id ? '' : id; rc.sub = ''; rcCands(); };
  function rcBtn(s, label, danger) {
    const on = rc.sub === s;
    return '<button type="button" class="x-btn sm' + (on ? '' : ' ghost') + (danger ? ' rc-danger' : '') + '" aria-pressed="' + on + '" onclick="rcSub(\'' + s + '\')">' + label + '</button>';
  }
  function rcDetail(c) {
    const d = rc.d, now = d.now, j = rcJobOf(c.job);
    let h = '<div class="rc-meta">' + rcPhone(c.phone) +
      (c.cv ? '<button type="button" class="x-btn ghost sm" onclick="rcCv(\'' + c.id + '\')">' + ic('doc', 15) + 'السيرة الذاتية</button>' : '') +
      (c.stage !== RC_HIRED && d.storage ? rcFileBtn('rcCvIn', c.cv ? 'تبديل السيرة' : 'رفع السيرة', 'rcCvPick(this)') : '') +
      '<span class="x-small">' + esc([rcDate(c.at), c.by].filter(Boolean).join(' · ')) + '</span></div>';
    if (c.stage === RC_HIRED) {
      h += '<div class="ab-p"><div class="hd">' + ic('checkCircle', 18) + 'تم التعيين' + (c.emp ? '<span class="x-small" dir="ltr">' + esc(c.emp) + '</span>' : '') + '</div>' +
        (c.start ? '<span class="x-small">المباشرة ' + esc(rcYmdText(c.start)) + '</span>' : '') + '</div>';
    } else if (c.stage === RC_REJ) {
      h += '<div class="ab-p"><div class="hd">' + rcPill('bad', 'مرفوض') + (c.reason ? '<span class="x-small">' + esc(c.reason) + '</span>' : '') +
        '<button type="button" class="x-btn ghost sm" onclick="rcStage(\'فرز\', this)">' + ic('refresh', 15) + 'إرجاع</button></div></div>';
    } else {
      h += '<div class="x-field"><span class="x-label" id="rcStL">المرحلة</span><div class="x-seg full" role="tablist" aria-labelledby="rcStL">' + RC_FLOW.map(function (s) {
        const on = s === c.stage;
        return '<button type="button" role="tab" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="rcStage(\'' + s + '\', this)">' + s + '</button>';
      }).join('') + '</div></div>';
      if (c.stage === RC_OFFER && c.start) {
        h += '<div class="rc-offer"><span><span class="x-small">المباشرة</span><b>' + esc(rcYmdText(c.start)) + '</b></span></div>';
      }
      h += '<div class="rc-acts">' + rcBtn('iv', ic('calendar', 16) + 'مقابلة جديدة') + (c.stage === RC_OFFER ? rcBtn('offer', ic('clipboard', 16) + 'العرض') : '') +
        rcBtn('hire', ic('checkCircle', 16) + 'تعيين') + rcBtn('edit', ic('pen', 16) + 'تعديل') + rcBtn('reject', ic('x', 16) + 'رفض', true) + '</div>';
      if (rc.sub === 'iv') h += '<div class="ab-p"><div class="hd">مقابلة جديدة</div>' + rcIvForm(null, c.id) + '</div>';
      else if (rc.sub === 'offer') h += '<div class="ab-p"><div class="hd">العرض</div>' + rcOfferForm(c) + '</div>';
      else if (rc.sub === 'hire') h += '<div class="ab-p"><div class="hd">تعيين ' + esc(c.name) + '</div>' + rcHireForm(c, j) + '</div>';
      else if (rc.sub === 'edit') h += '<div class="ab-p">' + rcEditForm(c) + '</div>';
      else if (rc.sub === 'reject') {
        h += '<div class="x-alert bad" role="alertdialog" style="display:flex;flex-direction:column;gap:8px;"><span style="font-weight:700;">رفض ' + esc(c.name) + '؟</span>' +
          '<input type="text" id="rcReason" class="x-input sm white" maxlength="200" placeholder="السبب" aria-label="السبب">' +
          '<div class="rc-acts"><button type="button" class="x-btn danger sm" onclick="rcReject(this)">رفض</button><button type="button" class="x-btn ghost sm" onclick="rcSub(\'\')">إلغاء</button></div></div>';
      }
    }
    const ivs = rcIvsOf(c.id);
    if (ivs.length) {
      h += '<div class="rc-sec"><span class="x-label">المقابلات</span>' + ivs.map(function (iv) {
        return rcIvCard(iv, { now: now, manage: true, me: d.me, criteria: d.criteria, sub: rc.sub, open: c.stage !== RC_HIRED, active: rcActive(c) });
      }).join('') + '</div>';
    }
    const prev = rcPrevOf(c.phone, c.id);
    if (prev.length) h += rcPrevBox(prev);
    h += pfBox('cand', c.id);
    if (c.notes) h += '<div class="py-note"><span class="x-small">ملاحظات</span><span style="white-space:pre-wrap;">' + esc(c.notes) + '</span></div>';
    if (c.log && c.log.length) {
      h += '<div class="rc-sec"><span class="x-label">السجل</span><div class="rc-log">' + c.log.slice().reverse().map(function (e) {
        return '<span><b>' + esc(e.t) + '</b> · ' + esc(atText(e.at)) + (e.by ? ' · ' + esc(e.by) : '') + '</span>';
      }).join('') + '</div></div>';
    }
    return h;
  }

  // ── المتقدم قدّم قبل (نفس رقم الهاتف) — المرفوضين يبقون بالقاعدة ويطلعون هنا
  function rcDigits(p) { return String(p || '').replace(/\D/g, '').slice(-10); }
  function rcPrevOf(phone, exceptId) {
    const dg = rcDigits(phone);
    if (dg.length < 7 || !rc.d) return [];
    return rc.d.cands.filter(function (x) { return x.id !== exceptId && rcDigits(x.phone) === dg; }).sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); });
  }
  function rcPrevBox(prev) {
    return '<div class="rc-sec"><span class="x-label">طلبات سابقة</span><div class="rc-prev">' + prev.map(function (x) {
      const j = rcJobOf(x.job);
      return '<button type="button" class="rc-pv" onclick="rcGoCand(\'' + esc(x.id) + '\')"><span class="ab-who"><b>' + esc(j ? j.title : '—') + '</b><span class="x-small">' +
        esc([j && j.dept, rcDate(x.at)].filter(Boolean).join(' · ')) + (x.reason ? ' · ' + esc(x.reason) : '') + '</span></span>' + rcPill(RC_TONE[x.stage], x.stage) + '</button>';
    }).join('') + '</div></div>';
  }
  window.rcPrevCheck = function () {
    const box = document.getElementById('rnPrev');
    if (!box || !rc.d) return;
    const prev = rcPrevOf(val('rnPhone'), '');
    box.innerHTML = prev.length ? '<div class="x-alert warn rc-pa" role="status"><b>قدّم سابقاً</b>' + prev.map(function (x) {
      const j = rcJobOf(x.job);
      return '<span>' + esc([j ? j.title : '', x.stage, rcDate(x.at)].filter(Boolean).join(' · ')) + (x.reason ? ' — ' + esc(x.reason) : '') + '</span>';
    }).join('') + '</div>' : '';
  };
  window.rcSetDept = function (v) { rc.dept = v || ''; rc.job = ''; rc.open = ''; rcCands(); };
  // ── بحث المقابلات: يشمل كل المقابلات (مو بس الفلتر المختار)
  function rcIvQ(iv, q) {
    const c = rcCandOf(iv.cand) || {}, j = rcJobOf(c.job);
    return [c.name, c.phone, j && j.title, j && j.dept, iv.interviewerName, iv.place, iv.kind, iv.status].join(' ').toLowerCase().indexOf(q) !== -1;
  }
  window.rcIvSearch = function (v) { rc.iq = String(v || '').trim(); rc.iopen = ''; rc.sub = ''; rcIvs(); };
  window.rmSearch = function (v) { rm.q = String(v || '').trim(); rm.open = ''; rm.sub = ''; rmRender(); };

  // ── بطاقة المقابلة (نفسها بالتوظيف ومقابلاتي) ──
  function rcIvCard(iv, o) {
    const st = rcIvState(iv, o.now);
    const mine = iv.interviewer === o.me;
    const sched = iv.status === RC_SCHED;
    let h = '<div class="rc-iv"><div class="rc-ivh"><b>' + rcWhen(iv.at, o.now) + '</b>' + rcPill('neutral', iv.kind) +
      '<span class="rc-ivs">' + (iv.status === RC_DONE ? rcScore(iv.avg) : '') + rcPill(st[0], st[1]) + '</span></div>' +
      '<span class="x-small rc-who">' + ic('user', 13) + esc([iv.interviewerName, iv.place].filter(Boolean).join(' · ')) + '</span>';
    if (iv.status === RC_DONE) {
      h += '<div class="rc-scores">' + o.criteria.map(function (c) {
        const n = (iv.scores || {})[c] || 0;
        return '<span class="rc-s"><span>' + esc(c) + '</span><span class="rc-dots" role="img" aria-label="' + n + ' من 5">' + [1, 2, 3, 4, 5].map(function (k) { return '<i' + (k <= n ? ' class="on"' : '') + '></i>'; }).join('') + '</span></span>';
      }).join('') + '</div>' +
        '<div class="rc-ivh">' + rcPill(RC_RECT[iv.rec], 'التوصية: ' + iv.rec) + (iv.evalBy && iv.evalBy !== iv.interviewerName ? '<span class="x-small">قيّم بواسطة ' + esc(iv.evalBy) + '</span>' : '') + '</div>' +
        (iv.notes ? '<span class="rc-notes">' + esc(iv.notes) + '</span>' : '');
    }
    if (o.sub === 'ev:' + iv.id) return h + rcEvalForm(iv, o.criteria) + '</div>';
    if (o.sub === 'ive:' + iv.id) return h + '<div class="rc-eval">' + rcIvForm(iv, iv.cand) + '</div></div>';
    const b = [];
    if ((o.manage || mine) && o.open && (sched || iv.status === RC_DONE)) {
      b.push('<button type="button" class="x-btn sm' + (sched && iv.at < o.now ? '' : ' ghost') + '" onclick="rcSub(\'ev:' + iv.id + '\')">' + ic('star', 15) + (iv.status === RC_DONE ? 'تعديل التقييم' : 'التقييم') + '</button>');
    }
    if (sched && o.manage) b.push('<button type="button" class="x-btn ghost sm" onclick="rcSub(\'ive:' + iv.id + '\')">' + ic('pen', 15) + 'تعديل</button>');
    if (sched && (o.manage || mine)) b.push('<button type="button" class="x-btn ghost sm" onclick="rcIvSt(\'' + iv.id + '\', \'' + RC_NOSHOW + '\', this)">لم يحضر</button>');
    if (sched && o.manage) b.push('<button type="button" class="x-btn ghost sm rc-danger" onclick="rcIvSt(\'' + iv.id + '\', \'' + RC_CANCEL + '\', this)">إلغاء المقابلة</button>');
    if (o.active && (iv.status === RC_CANCEL ? o.manage : iv.status === RC_NOSHOW && (o.manage || mine))) {
      b.push('<button type="button" class="x-btn ghost sm" onclick="rcIvSt(\'' + iv.id + '\', \'' + RC_SCHED + '\', this)">' + ic('refresh', 15) + 'إرجاع</button>');
    }
    return h + (b.length ? '<div class="rc-acts">' + b.join('') + '</div>' : '') + '</div>';
  }
  function rcEvalForm(iv, criteria) {
    return '<div class="rc-eval">' + criteria.map(function (c, i) {
      const v = String((iv.scores || {})[c] || '');
      return '<div class="rc-crit"><span class="x-label" id="reC' + i + 'L">' + esc(c) + '</span><div class="x-seg full" id="reC' + i + '" role="tablist" aria-labelledby="reC' + i + 'L">' + [1, 2, 3, 4, 5].map(function (n) {
        const on = v === String(n);
        return '<button type="button" role="tab" data-k="' + n + '" aria-selected="' + on + '"' + (on ? ' class="on"' : '') + ' onclick="emKind(this)">' + n + '</button>';
      }).join('') + '</div></div>';
    }).join('') + segHtml('reRec', 'التوصية', RC_RECS.map(function (r) { return [r, r]; }), iv.rec) +
      rcTa('reNotes', 'ملاحظات', iv.notes) + rcActs('reBtn', 'حفظ التقييم', 'rcEvSave(\'' + iv.id + '\')') + '</div>';
  }
  window.rcEvSave = function (id) {
    const X = rcX(), crit = X.d.criteria, scores = {};
    for (let i = 0; i < crit.length; i++) {
      const v = segVal('reC' + i);
      if (!v) { showToast('قيّم كل البنود', 'error'); return; }
      scores[crit[i]] = parseInt(v, 10);
    }
    const rec = segVal('reRec');
    if (!rec) { showToast('اختار التوصية', 'error'); return; }
    rcPost({ action: 'recIvEval', id: id, scores: JSON.stringify(scores), rec: rec, notes: document.getElementById('reNotes').value }, 'انحفظ التقييم', document.getElementById('reBtn')).then(function (r) {
      if (r) { X.sub = ''; rcReload(); }
    });
  };
  window.rcIvSt = function (id, st, btn) {
    const msg = {}; msg[RC_NOSHOW] = 'انسجّل: لم يحضر'; msg[RC_CANCEL] = 'انلغت المقابلة'; msg[RC_SCHED] = 'رجعت المقابلة';
    rcPost({ action: 'recIvStatus', id: id, status: st }, msg[st], btn).then(function (r) { if (r) { rcX().sub = ''; rcReload(); } });
  };
  function rcIvForm(iv, cid) {
    const d = rc.d;
    const who = iv ? iv.interviewer : d.me;
    const people = d.people.map(function (p) { return [p.username, p.name + (p.role ? ' · ' + p.role : '')]; });
    if (iv && !people.some(function (p) { return p[0] === who; })) people.unshift([who, iv.interviewerName]);
    return '<div class="rc-form">' +
      '<div class="x-field"><label for="rvDate">التاريخ</label><input type="date" id="rvDate" class="x-input sm" value="' + esc(iv ? iv.at.slice(0, 10) : d.now.slice(0, 10)) + '"></div>' +
      '<div class="x-field"><label for="rvTime">الوقت</label><input type="time" id="rvTime" class="x-input sm" value="' + esc(iv ? iv.at.slice(11, 16) : '10:00') + '"></div>' +
      '<div class="full">' + segHtml('rvKind', 'النوع', RC_KINDS.map(function (k) { return [k, k]; }), iv ? iv.kind : RC_KINDS[0]) + '</div>' +
      rcSel('rvWho', 'المقابل', people, who, 'full') +
      rcIn('rvPlace', 'المكان', iv ? iv.place : '', ' maxlength="200" autocomplete="off"', 'full') + '</div>' +
      rcActs('rvBtn', 'حفظ المقابلة', 'rcIvSave(\'' + (iv ? iv.id : '') + '\', \'' + cid + '\')');
  }
  window.rcIvSave = function (id, cid) {
    const at = val('rvDate') + 'T' + val('rvTime');
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at)) { showToast('حدد التاريخ والوقت', 'error'); return; }
    const who = val('rvWho');
    rcPost({ action: 'recIvSave', id: id, cand: cid, at: at, kind: segVal('rvKind'), place: val('rvPlace'), interviewer: who }, null, document.getElementById('rvBtn')).then(function (r) {
      if (!r) return;
      showToast(r.pushed ? 'انحفظت المقابلة ووصل إشعار للمقابل' : 'انحفظت المقابلة', 'success');
      rc.sub = '';
      rcLoad();
    });
  };

  // ── المراحل والعرض والتعيين ──
  window.rcStage = function (s, btn) {
    const c = rcCandOf(rc.open);
    if (!c || s === c.stage) return;
    if (s === RC_OFFER) { rc.sub = 'offer'; rcCands(); return; }
    rcPost({ action: 'recStage', id: c.id, stage: s }, null, btn).then(function (r) {
      if (!r) return;
      showToast(c.stage === RC_REJ ? 'رجع المتقدم' : 'انتقل لمرحلة ' + s, 'success');
      rc.sub = '';
      if (rc.sf !== 'active' && rc.sf !== s) rc.sf = 'active';
      rcLoad();
    });
  };
  function rcOfferForm(c) {
    return '<div class="rc-form">' +
      '<div class="x-field"><label for="roStart">تاريخ المباشرة</label><input type="date" id="roStart" class="x-input sm" value="' + esc(c.start || '') + '"></div></div>' +
      rcActs('roBtn', 'حفظ العرض', 'rcOffer()');
  }
  window.rcOffer = function () {
    const c = rcCandOf(rc.open);
    if (!c) return;
    const f = { action: 'recStage', id: c.id, stage: RC_OFFER, start: val('roStart') };
    rcPost(f, 'انحفظ العرض', document.getElementById('roBtn')).then(function (r) {
      if (!r) return;
      rc.sub = '';
      if (rc.sf !== 'active' && rc.sf !== RC_OFFER) rc.sf = 'active';
      rcLoad();
    });
  };
  function rcHireForm(c, j) {
    j = j || {};
    return '<div class="rc-form">' +
      rcIn('rhUser', 'اسم المستخدم', '', ' dir="ltr" style="text-align:right;" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="32"') +
      '<div class="x-field"><label for="rhPass">كلمة المرور</label><input type="password" id="rhPass" class="x-input sm" autocomplete="new-password"></div>' +
      rcIn('rhDept', 'القسم', j.dept, ' maxlength="60" autocomplete="off"') + rcIn('rhTitle', 'المسمى الوظيفي', j.title, ' maxlength="60" autocomplete="off"') +
      '<div class="full">' + segHtml('rhKind', 'نوع الدوام', [['office', 'مكتب'], ['field', 'ميداني']], j.kind || 'office') + '</div>' +
      '<div class="x-field full"><label for="rhDate">تاريخ التعيين</label><input type="date" id="rhDate" class="x-input sm" value="' + esc(c.start || rc.d.now.slice(0, 10)) + '"></div>' +
      '<div class="x-field"><label for="rhStart">بداية الدوام</label><input type="time" id="rhStart" class="x-input sm"></div>' +
      '<div class="x-field"><label for="rhEnd">نهاية الدوام</label><input type="time" id="rhEnd" class="x-input sm"></div></div>' +
      '<div class="rc-acts"><button type="button" class="x-btn sm" id="rhBtn" onclick="rcHire()">' + ic('checkCircle', 16) + 'تعيين وإنشاء الحساب</button><button type="button" class="x-btn ghost sm" onclick="rcSub(\'\')">إلغاء</button></div>';
  }
  window.rcHire = function () {
    const c = rcCandOf(rc.open);
    if (!c) return;
    const f = { action: 'recHire', id: c.id, newUsername: val('rhUser'), newPassword: document.getElementById('rhPass').value, dept: val('rhDept'), title: val('rhTitle'), kind: segVal('rhKind'), hireDate: val('rhDate'), start: val('rhStart'), end: val('rhEnd') };
    if (!/^[A-Za-z0-9._-]{3,32}$/.test(f.newUsername)) { showToast('اسم المستخدم بالإنجليزي، 3 أحرف أو أكثر', 'error'); return; }
    if (f.newPassword.trim().length < 6) { showToast('كلمة المرور 6 أحرف أو أكثر', 'error'); return; }
    rcPost(f, null, document.getElementById('rhBtn')).then(function (r) {
      if (!r) return;
      showToast('انضاف ' + c.name + ' للموظفين' + (r.closed ? ' · الوظيفة اكتملت' : ''), 'success');
      rc.sub = '';
      if (rc.sf !== RC_HIRED) rc.sf = 'active';
      rc.open = '';
      rcLoad();
    });
  };
  window.rcReject = function (btn) {
    const c = rcCandOf(rc.open);
    if (!c) return;
    rcPost({ action: 'recStage', id: c.id, stage: RC_REJ, reason: val('rcReason') }, 'انرفض المتقدم', btn).then(function (r) {
      if (r) { rc.sub = ''; rc.open = ''; rcLoad(); }
    });
  };
  function rcEditForm(c) {
    return '<div class="rc-form">' + rcIn('ceName', 'الاسم الكامل', c.name, ' maxlength="80" autocomplete="off"') +
      rcIn('cePhone', 'رقم الهاتف', c.phone, ' type="tel" dir="ltr" style="text-align:right;" maxlength="20" autocomplete="off"') +
      rcSel('ceJob', 'الوظيفة', rc.d.jobs.map(function (j) { return [j.id, j.title]; }), c.job, 'full') +
      '<div class="full">' + segHtml('ceSrc', 'المصدر', RC_SOURCES.map(function (s) { return [s, s]; }), c.source) + '</div>' +
      rcTa('ceNotes', 'ملاحظات', c.notes, 'full') + '</div>' + rcActs('ceBtn', 'حفظ', 'rcEditSave()');
  }
  window.rcEditSave = function () {
    const c = rcCandOf(rc.open);
    if (!c) return;
    const f = { action: 'recCandSave', id: c.id, name: val('ceName'), phone: val('cePhone'), job: val('ceJob'), source: segVal('ceSrc'), notes: document.getElementById('ceNotes').value };
    if (!f.name) { showToast('اكتب الاسم', 'error'); return; }
    rcPost(f, 'انحفظ', document.getElementById('ceBtn')).then(function (r) { if (r) { rc.sub = ''; rcLoad(); } });
  };

  // ── متقدم جديد + السيرة ──
  function rcNewForm() {
    const box = document.getElementById('rcNew');
    if (!box) return;
    const has = rc.d.jobs.some(function (j) { return j.open; });
    box.setAttribute('data-n', has ? '1' : '0');
    if (!has) {
      box.innerHTML = '<h2 class="x-h2" id="rnT">متقدم جديد</h2><div class="x-empty plain">ما أكو وظائف مفتوحة</div>' +
        '<button type="button" class="x-btn ghost block" onclick="rcTab(\'jobs\')">' + ic('plus', 18) + 'وظيفة جديدة</button>';
      return;
    }
    box.innerHTML = '<h2 class="x-h2" id="rnT">متقدم جديد</h2>' +
      rcIn('rnName', 'الاسم الكامل', '', ' maxlength="80" autocomplete="off"') +
      rcIn('rnPhone', 'رقم الهاتف', '', ' type="tel" dir="ltr" style="text-align:right;" maxlength="20" autocomplete="off" oninput="rcPrevCheck()"') +
      '<div id="rnPrev"></div>' +
      '<div class="x-field"><label for="rnJob">الوظيفة</label><select id="rnJob" class="x-select sm"></select></div>' +
      segHtml('rnSrc', 'المصدر', RC_SOURCES.map(function (s) { return [s, s]; }), RC_SOURCES[0]) +
      (rc.d.storage ? '<div class="x-field"><span class="x-label">السيرة الذاتية</span><div class="rc-file">' + rcFileBtn('rnCv', 'اختيار ملف', 'rcNewCv(this)') + '<span class="nm" id="rnCvN"></span></div></div>' : '') +
      rcTa('rnNotes', 'ملاحظات', '') +
      '<button type="button" class="x-btn block" id="rnBtn" onclick="rcAdd()">' + ic('plus', 18) + '<span>إضافة المتقدم</span></button>';
    rcNewJobs();
  }
  function rcNewJobs() {
    const box = document.getElementById('rcNew');
    if (!box) return;
    const jobs = rc.d.jobs.filter(function (j) { return j.open; });
    if ((box.getAttribute('data-n') === '1') !== (jobs.length > 0)) { rcNewForm(); return; }
    const sel = document.getElementById('rnJob');
    if (!sel) return;
    const cur = sel.value || rc.job;
    sel.innerHTML = jobs.map(function (j) { return '<option value="' + esc(j.id) + '"' + (j.id === cur ? ' selected' : '') + '>' + esc(j.title) + '</option>'; }).join('');
  }
  window.rcNewCv = function (inp) {
    const f = inp.files && inp.files[0];
    const bad = rcCvOk(f);
    if (bad) { inp.value = ''; showToast(rcErr(bad), 'error'); }
    document.getElementById('rnCvN').textContent = f && !bad ? f.name : '';
    document.getElementById('rnCvL').textContent = f && !bad ? 'تغيير' : 'اختيار ملف';
  };
  window.rcAdd = function () {
    const name = val('rnName'), job = val('rnJob');
    if (!name) { showToast('اكتب الاسم', 'error'); return; }
    if (!job) { showToast('اختار الوظيفة', 'error'); return; }
    const inp = document.getElementById('rnCv'), file = (inp && inp.files && inp.files[0]) || null;
    const bad = rcCvOk(file);
    if (bad) { showToast(rcErr(bad), 'error'); return; }
    const btn = document.getElementById('rnBtn'), lab = btn.querySelector('span');
    btn.disabled = true;
    rcSend({ action: 'recCandSave', name: name, phone: val('rnPhone'), job: job, source: segVal('rnSrc'), notes: document.getElementById('rnNotes').value }, file,
      file ? function (p) { lab.textContent = 'جارٍ الرفع ' + p + '%'; } : null).then(function (d) {
      btn.disabled = false;
      lab.textContent = 'إضافة المتقدم';
      if (d.result !== 'success') { showToast(rcErr(d.error), 'error'); return; }
      showToast(d.cvError ? 'انضاف المتقدم بدون السيرة: ' + rcErr(d.cvError) : 'انضاف المتقدم', d.cvError ? 'error' : 'success');
      ['rnName', 'rnPhone', 'rnNotes'].forEach(function (id) { document.getElementById(id).value = ''; });
      if (inp) { inp.value = ''; document.getElementById('rnCvN').textContent = ''; document.getElementById('rnCvL').textContent = 'اختيار ملف'; }
      rc.open = d.id || ''; rc.sub = ''; rc.sf = 'active'; rc.q = ''; rc.dept = ''; rc.job = '';
      const pv = document.getElementById('rnPrev');
      if (pv) pv.innerHTML = '';
      const q = document.getElementById('rcQ');
      if (q) q.value = '';
      rcLoad();
    });
  };
  window.rcCvPick = function (inp) {
    const file = inp.files && inp.files[0];
    if (!file) return;
    const bad = rcCvOk(file);
    if (bad) { inp.value = ''; showToast(rcErr(bad), 'error'); return; }
    const lab = document.getElementById('rcCvInL');
    rcSend({ action: 'recCvUpload', id: rc.open }, file, function (p) { if (lab) lab.textContent = 'جارٍ الرفع ' + p + '%'; }).then(function (d) {
      if (d.result !== 'success') { showToast(rcErr(d.error), 'error'); rcCands(); return; }
      showToast('انرفعت السيرة', 'success');
      rcLoad();
    });
  };
  window.rcCv = function (id) {
    let f = null;
    if (rcX() === rm) { const c = rm.d && rm.d.cands[id]; if (c && c.cv) f = { name: c.cvName, size: c.cvSize }; }
    else { const c = rcCandOf(id); if (c && c.cv) f = { name: c.cv.name, size: c.cv.size }; }
    if (!f) return;
    loadFilesJs().then(function () {
      window.flViewer(f, function (mode) {
        return hrGet('recCvLink&id=' + encodeURIComponent(id) + '&mode=' + mode).then(function (d) { if (d.result !== 'success') throw d.error || 'x'; return d; });
      });
    }).catch(function () { showToast('تعذّر التحميل', 'error'); });
  };

  // ── المقابلات (كل المقابلات) ──
  function rcIvMatch(iv, f, now, me) {
    if (f === 'up') return iv.status === RC_SCHED && iv.at >= now;
    if (f === 'due') return iv.status === RC_SCHED && iv.at < now;
    if (f === 'done') return iv.status === RC_DONE || iv.status === RC_NOSHOW;
    return iv.interviewer === me && iv.status !== RC_CANCEL;
  }
  function rcIvSort(f) { return f === 'done' ? function (a, b) { return b.at.localeCompare(a.at); } : function (a, b) { return a.at.localeCompare(b.at); }; }
  function rcIvChips(filters, cur, ivs, now, me, fn) {
    return filters.map(function (f) {
      const n = ivs.filter(function (iv) { return rcIvMatch(iv, f[0], now, me); }).length;
      const on = cur === f[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="' + fn + '(\'' + f[0] + '\')">' + f[1] + '<span class="n">' + n + '</span></button>';
    }).join('');
  }
  function rcGroups(rows, now, rowFn) {
    let last = '', h = '';
    rows.forEach(function (iv) {
      const day = iv.at.slice(0, 10);
      if (day !== last) { last = day; h += '<div class="rc-day">' + esc(rcDayLabel(day, now)) + '</div>'; }
      h += rowFn(iv);
    });
    return h;
  }
  function rcIvRow(iv, name, sub, open, fn, now) {
    const st = rcIvState(iv, now);
    return '<button type="button" class="rc-row iv" aria-expanded="' + open + '" onclick="' + fn + '(\'' + iv.id + '\')">' +
      '<span class="rc-time"><bdi dir="ltr">' + esc(iv.at.slice(11, 16)) + '</bdi></span>' +
      '<span class="ab-who"><b>' + esc(name) + '</b><span class="x-small">' + esc(sub) + '</span></span>' +
      '<span class="rc-mid">' + rcPill('neutral', iv.kind) + (iv.status === RC_DONE ? rcScore(iv.avg) : '') + '</span>' +
      '<span class="ab-st">' + rcPill(st[0], st[1]) + '</span></button>';
  }
  function rcIvs() {
    const d = rc.d, now = d.now;
    const q = rc.iq.toLowerCase();
    document.getElementById('riF').innerHTML = rcIvChips(RC_IF, q ? '' : rc.ivf, d.ivs, now, d.me, 'rcSetIvF');
    const rows = q ? d.ivs.filter(function (iv) { return rcIvQ(iv, q); }).sort(function (a, b) { return b.at.localeCompare(a.at); }) :
      d.ivs.filter(function (iv) { return rcIvMatch(iv, rc.ivf, now, d.me); }).sort(rcIvSort(rc.ivf));
    document.getElementById('riMeta').textContent = rows.length + ' مقابلة';
    document.getElementById('riList').innerHTML = rows.length ? rcGroups(rows, now, function (iv) {
      const c = rcCandOf(iv.cand) || { name: '', job: '', stage: '' };
      const j = rcJobOf(c.job);
      const open = rc.iopen === iv.id;
      return rcIvRow(iv, c.name, [j ? j.title : '', iv.interviewerName].filter(Boolean).join(' · '), open, 'rcIvToggle', now) +
        (open ? '<div class="ab-det"><div class="rc-meta">' + rcPhone(c.phone) +
          (c.cv ? '<button type="button" class="x-btn ghost sm" onclick="rcCv(\'' + c.id + '\')">' + ic('doc', 15) + 'السيرة الذاتية</button>' : '') +
          '<button type="button" class="x-btn ghost sm" onclick="rcGoCand(\'' + c.id + '\')">' + ic('user', 15) + 'ملف المتقدم</button>' + rcPill(RC_TONE[c.stage], c.stage) + '</div>' +
          rcIvCard(iv, { now: now, manage: true, me: d.me, criteria: d.criteria, sub: rc.sub, open: c.stage !== RC_HIRED, active: rcActive(c) }) + '</div>' : '');
    }) : '<div class="x-empty plain">ما أكو مقابلات</div>';
  }
  window.rcSetIvF = function (f) { rc.ivf = f; rc.iopen = ''; rc.sub = ''; if (rc.iq) { rc.iq = ''; const q = document.getElementById('riQ'); if (q) q.value = ''; } rcIvs(); };
  window.rcIvToggle = function (id) { rc.iopen = rc.iopen === id ? '' : id; rc.sub = ''; rcIvs(); };
  window.rcGoCand = function (id) {
    const c = rcCandOf(id);
    if (!c) return;
    rc.tab = 'cands'; rc.open = id; rc.sub = ''; rc.job = ''; rc.dept = ''; rc.q = ''; rc.sf = rcActive(c) ? 'active' : c.stage;
    const qi = document.getElementById('rcQ');
    if (qi) qi.value = '';
    rcTabsHtml();
    rcRender();
  };

  // ── الوظائف ──
  function rcJobs() {
    const d = rc.d;
    const rows = d.jobs.slice().sort(function (a, b) { return (b.open - a.open) || (b.at || '').localeCompare(a.at || ''); });
    document.getElementById('rjMeta').textContent = rows.filter(function (j) { return j.open; }).length + ' مفتوحة';
    document.getElementById('rjList').innerHTML = rows.length ? rows.map(rcJobRow).join('') : '<div class="x-empty plain">ما أكو وظائف</div>';
  }
  function rcJobRow(j) {
    const open = rc.jopen === j.id;
    const cs = rc.d.cands.filter(function (c) { return c.job === j.id; });
    const hired = cs.filter(function (c) { return c.stage === RC_HIRED; }).length;
    const sub = [j.dept, j.kind === 'field' ? 'ميداني' : 'مكتب'].filter(Boolean).join(' · ');
    let det = '';
    if (open) {
      const by = {};
      cs.forEach(function (c) { by[c.stage] = (by[c.stage] || 0) + 1; });
      det = '<div class="ab-det">' + (cs.length ? '<div class="rc-stg">' + RC_FLOW.concat([RC_HIRED, RC_REJ]).filter(function (s) { return by[s]; }).map(function (s) { return rcPill(RC_TONE[s], s + ' ' + by[s]); }).join('') + '</div>' : '') +
        rcJobForm(j) + '</div>';
    }
    return '<button type="button" class="rc-row" aria-expanded="' + open + '" onclick="rcJobToggle(\'' + j.id + '\')">' +
      '<span class="x-av' + (j.open ? '' : ' soft') + '">' + ic('brief', 18) + '</span>' +
      '<span class="ab-who"><b>' + esc(j.title) + '</b><span class="x-small">' + esc(sub) + '</span></span>' +
      '<span class="rc-mid"><span>' + cs.length + ' متقدم</span><span class="rc-dim">·</span><span>تعيين ' + hired + ' من ' + j.count + '</span></span>' +
      '<span class="ab-st">' + rcPill(j.open ? 'good' : 'neutral', j.open ? 'مفتوحة' : 'مغلقة') + '</span></button>' + det;
  }
  window.rcJobToggle = function (id) { rc.jopen = rc.jopen === id ? '' : id; rcJobs(); };
  function rcJobForm(j) {
    const p = j ? 'je' : 'jn';
    return (j ? '' : '<h2 class="x-h2" id="rjNewT">وظيفة جديدة</h2>') + '<div class="rc-form">' +
      rcIn(p + 'Title', 'المسمى الوظيفي', j ? j.title : '', ' maxlength="80" autocomplete="off"', 'full') +
      rcIn(p + 'Dept', 'القسم', j ? j.dept : '', ' maxlength="60" autocomplete="off"') +
      rcIn(p + 'Count', 'العدد المطلوب', j ? j.count : 1, ' type="number" min="1" max="99" inputmode="numeric"') +
      '<div class="full">' + segHtml(p + 'Kind', 'نوع الدوام', [['office', 'مكتب'], ['field', 'ميداني']], j ? j.kind : 'office') + '</div>' +
      rcTa(p + 'Desc', 'الوصف', j ? j.desc : '', 'full') + '</div>' +
      (j ? '<div class="x-list"><div class="x-li"><div class="x-titles"><span class="t">الوظيفة مفتوحة</span></div><button type="button" class="x-switch" role="switch" id="jeOpen" aria-label="الوظيفة مفتوحة" aria-checked="' + j.open + '" onclick="this.setAttribute(\'aria-checked\', this.getAttribute(\'aria-checked\') === \'true\' ? \'false\' : \'true\')"></button></div></div>' : '') +
      '<div class="rc-acts"><button type="button" class="x-btn' + (j ? ' sm' : ' block') + '" id="' + p + 'Btn" onclick="rcJobSave(\'' + (j ? j.id : '') + '\')">' + ic(j ? 'check' : 'plus', j ? 16 : 18) + (j ? 'حفظ' : 'إضافة الوظيفة') + '</button>' +
      (j ? '<button type="button" class="x-btn ghost sm" onclick="rcGoJob(\'' + j.id + '\')">' + ic('people', 16) + 'المتقدمين</button>' : '') + '</div>';
  }
  window.rcJobSave = function (id) {
    const p = id ? 'je' : 'jn';
    const f = { action: 'recJobSave', id: id, title: val(p + 'Title'), dept: val(p + 'Dept'), count: val(p + 'Count') || '1', kind: segVal(p + 'Kind'), desc: document.getElementById(p + 'Desc').value };
    if (!f.title) { showToast('اكتب المسمى الوظيفي', 'error'); return; }
    if (id) f.open = swOn('jeOpen');
    rcPost(f, id ? 'انحفظت الوظيفة' : 'انضافت الوظيفة', document.getElementById(p + 'Btn')).then(function (r) {
      if (!r) return;
      if (!id) { ['jnTitle', 'jnDept', 'jnDesc'].forEach(function (x) { document.getElementById(x).value = ''; }); document.getElementById('jnCount').value = '1'; }
      rcLoad();
    });
  };
  window.rcGoJob = function (id) {
    rc.tab = 'cands'; rc.job = id; rc.dept = ''; rc.sf = 'active'; rc.open = ''; rc.sub = ''; rc.q = '';
    const qi = document.getElementById('rcQ');
    if (qi) qi.value = '';
    rcTabsHtml();
    rcRender();
  };

  // ═════════════ مقابلاتي (المقابل — أي مستخدم) ═════════════
  window.buildMyInterviews = function () {
    rm.open = ''; rm.sub = ''; rm.f = ''; rm.q = ''; rm.d = null;
    setPage('مقابلاتي', '');
    document.getElementById('adminContent').innerHTML = '<section class="x-card flush" aria-labelledby="rmT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="rmT">مقابلاتي</h2><span class="meta" id="rmMeta"></span></div>' +
      '<div class="rc-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="rmQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="rmSearch(this.value)"></div></div>' +
      '<div class="x-chips rc-chips" id="rmF"></div><div id="rmList"><div class="x-loading">جارٍ التحميل...</div></div></section>';
    rmLoad();
  };
  function rmLoad() {
    return hrGet('recMine').then(function (d) {
      const list = document.getElementById('rmList');
      if (!list) return;
      if (d.result !== 'success') { list.innerHTML = '<div class="x-alert bad" style="margin:14px;">' + rcErr(d.error) + '</div>'; return; }
      rm.d = d;
      if (!rm.f) rm.f = d.ivs.some(function (iv) { return rcIvMatch(iv, 'due', d.now, d.me); }) ? 'due' : 'up';
      rmRender();
    }).catch(function () { const l = document.getElementById('rmList'); if (l) l.innerHTML = '<div class="x-alert bad" style="margin:14px;">تعذّر الاتصال بالخادم</div>'; });
  }
  function rmRender() {
    const d = rm.d;
    if (!d || !document.getElementById('rmList')) return;
    const now = d.now;
    const q = rm.q.toLowerCase();
    document.getElementById('rmF').innerHTML = rcIvChips(RM_F, q ? '' : rm.f, d.ivs, now, d.me, 'rmSetF');
    const rows = q ? d.ivs.filter(function (iv) { const c = d.cands[iv.cand] || {}; return [c.name, c.phone, c.job, iv.place, iv.kind, iv.status].join(' ').toLowerCase().indexOf(q) !== -1; }).sort(function (a, b) { return b.at.localeCompare(a.at); }) :
      d.ivs.filter(function (iv) { return rcIvMatch(iv, rm.f, now, d.me); }).sort(rcIvSort(rm.f));
    document.getElementById('rmMeta').textContent = rows.length + ' مقابلة';
    document.getElementById('rmList').innerHTML = rows.length ? rcGroups(rows, now, function (iv) {
      const c = d.cands[iv.cand] || { name: '', job: '', stage: '' };
      const open = rm.open === iv.id;
      return rcIvRow(iv, c.name, [c.job, iv.place].filter(Boolean).join(' · '), open, 'rmToggle', now) +
        (open ? '<div class="ab-det">' + ((c.phone || c.cv) ? '<div class="rc-meta">' + rcPhone(c.phone) +
          (c.cv ? '<button type="button" class="x-btn ghost sm" onclick="rcCv(\'' + c.id + '\')">' + ic('doc', 15) + 'السيرة الذاتية</button>' : '') + '</div>' : '') +
          rcIvCard(iv, { now: now, manage: false, me: d.me, criteria: d.criteria, sub: rm.sub, open: c.stage !== RC_HIRED, active: rcActive(c) }) + '</div>' : '');
    }) : '<div class="x-empty plain">ما أكو مقابلات</div>';
  }
  window.rmSetF = function (f) { rm.f = f; rm.open = ''; rm.sub = ''; if (rm.q) { rm.q = ''; const q = document.getElementById('rmQ'); if (q) q.value = ''; } rmRender(); };
  window.rmToggle = function (id) { rm.open = rm.open === id ? '' : id; rm.sub = ''; rmRender(); };

  // ═════════════ سجل العمليات (الإدارة والمالك) ═════════════
  // كل حركة بالنظام: منو سوّاها، شوكت، وعلى منو. الجملة تنبني من تفاصيل العملية المحفوظة بالسيرفر.
  const al = { from: '', to: '', data: null, q: '', who: '', cat: 'all', lim: 300, seq: 0 };
  const AL_MAX = 31, AL_STEP = 300;
  const AL_CATS = [['all', 'الكل'], ['visit', 'الزيارات'], ['route', 'خطوط السير'], ['cust', 'الزبائن'], ['hr', 'الموارد البشرية'], ['att', 'الحضور'], ['acc', 'الحسابات'], ['files', 'الملفات'], ['trucks', 'السيارات'], ['set', 'الإعدادات'], ['other', 'أخرى']];
  function alNm(u) { const x = al.data && al.data.users[u]; return x ? x[0] : (u === 'system' ? 'النظام' : String(u || '')); }
  function alD(ymd) { return /^\d{4}-\d{2}-\d{2}$/.test(String(ymd || '')) ? apShort(ymd) : String(ymd || ''); }
  function alRange(a, b) { return !a ? '' : (!b || a === b) ? alD(a) : alD(a) + ' – ' + alD(b); }
  function alType(t) { return t === 'خروج' || t === 'out' ? 'انصراف' : 'حضور'; }
  function alList(a) { return Array.isArray(a) ? a.filter(Boolean).join('، ') : ''; }
  function alOnOff(on, a, b) { return on ? a : b; }
  const AL_PAY = { bal: 'من الرصيد', unpaid: 'بدون راتب', split: 'جزء من الرصيد' };
  // [القسم، الجملة] — t الجملة، s تفاصيل صغيرة، p شارات (جهاز/IP)، tone: bad للحذف والرفض
  const AL = {
    login: ['acc', function (d) { return { t: 'دخل للنظام', p: [d.dev, d.ip] }; }],
    addRep: ['acc', function (d) { return { t: 'أضاف مندوب ' + d.repFullName, s: [d.loginUsername] }; }],
    setUserDisabled: ['acc', function (d) { return { t: alOnOff(d.disabled, 'عطّل حساب ', 'فعّل حساب ') + alNm(d.targetUsername), tone: d.disabled ? 'bad' : '' }; }],
    userMerge: ['acc', function (d) { return { t: 'دمج حساب ' + (d.fromName || d.from) + ' بحساب ' + (d.toName || alNm(d.to)) }; }],
    submitVisit: ['visit', function (d, r) {
      const rep = d.rep && d.rep !== alNm(r.u) ? 'المندوب ' + d.rep : '';
      return d.isNew ? { t: 'رفع نقطة جديدة: ' + d.name, s: [d.status, d.customerId, rep] } : { t: 'زار ' + d.name, s: [d.status, d.next ? 'الزيارة الجاية ' + alD(d.next) : '', rep] };
    }],
    markPromoterVisit: ['visit', function (d) { return { t: 'أشّر زيارة المروّج لـ ' + d.pointName, s: [d.promoter, alD(d.date)] }; }],
    saveRoute: ['route', function (d) { return { t: 'خطّط خط سير ' + d.rep, s: [alD(d.date), d.added + ' نقطة'] }; }],
    saveRouteMultiDay: ['route', function (d) { return { t: 'خطّط خط سير ' + d.rep + ' لـ ' + d.daysCount + ' أيام', s: [d.totalAdded + ' نقطة'] }; }],
    deleteRoutePoint: ['route', function (d) { return { t: 'شال ' + d.pointName + ' من خط سير ' + d.rep, s: [alD(d.date)], tone: 'bad' }; }],
    deleteRoutePoints: ['route', function (d) { return { t: 'شال ' + d.deleted + ' نقاط من خط سير ' + d.rep, s: [alD(d.date), alList(d.names)], tone: 'bad' }; }],
    deleteRouteForDay: ['route', function (d) { return { t: 'مسح خط سير ' + d.rep + ' كامل', s: [alD(d.date), d.deleted + ' نقطة'], tone: 'bad' }; }],
    runAutoRouteNow: ['route', function (d) { return { t: 'شغّل خط السير التلقائي', s: [alD(d.date), d.repsProcessed + ' مندوب'] }; }],
    setRepRouteMode: ['route', function (d) { return { t: 'خلّى خط سير ' + alNm(d.targetUsername) + ' ' + d.mode }; }],
    savePromoterRoute: ['route', function (d) { return { t: 'خطّط جولة المروّج ' + d.promoter, s: [alD(d.date), d.added + ' نقطة'] }; }],
    setFollowUp: ['route', function (d) { return d.date === '(إلغاء)' || !d.date ? { t: 'ألغى موعد زيارة الزبون ' + d.customerId } : { t: 'حدد موعد زيارة للزبون ' + d.customerId, s: [alD(d.date), d.rep] }; }],
    followUpReminders: ['route', function (d) { return { t: 'أرسل تذكير مواعيد الزيارات', s: [alD(d.date), d.sent + ' من ' + d.reps + ' مندوب'] }; }],
    autoReassignCustomer: ['cust', function (d) { return { t: 'انتقل الزبون ' + d.customerId + ' إلى ' + d.to, s: ['كان عند ' + d.from, 'بعد الزيارة'] }; }],
    reassignCustomer: ['cust', function (d) { return d.customerId ? { t: 'نقل الزبون ' + d.customerId + ' إلى ' + d.newRep } : { t: 'نقل ' + d.count + ' زبون من ' + d.fromRep + ' إلى ' + d.newRep }; }],
    addCustomerPhone: ['cust', function (d) { return { t: 'أضاف رقم هاتف لـ ' + d.pointName, s: [d.customerId] }; }],
    mergeCustomers: ['cust', function (d) { return { t: 'دمج زبائن مكررين بالزبون ' + d.keepId, s: [alList(d.mergeIds)] }; }],
    purgeMergedCustomers: ['cust', function (d) { return { t: 'حذف ' + d.deleted + ' زبون مدموج', tone: 'bad' }; }],
    custImport: ['cust', function (d) { return { t: 'أضاف ' + d.count + ' زبون من ملف Excel', s: [d.first === d.last ? d.first : d.first + ' – ' + d.last, alList(d.names)] }; }],
    deleteDuplicateRows: ['cust', function (d) { return { t: 'حذف ' + d.deleted + ' صف مكرر', tone: 'bad' }; }],
    flagForPromoter: ['cust', function (d) { return { t: 'أشّر ' + d.count + ' نقاط تحتاج مروّج', s: [alList(d.points)] }; }],
    unflagForPromoter: ['cust', function (d) { return { t: 'شال إشارة المروّج عن ' + d.count + ' نقاط', s: [alList(d.points)] }; }],
    unsetDisplayStand: ['cust', function (d) { return { t: 'شال العارضة من الزبون ' + d.customerId }; }],
    saveLeave: ['hr', function (d) { return { t: 'سجّل ' + d.type + ' لـ ' + d.rep, s: [alRange(d.from, d.to)] }; }],
    deleteLeave: ['hr', function (d) { return { t: 'مسح ' + d.type + ' ' + d.rep, s: [alRange(d.from, d.to)], tone: 'bad' }; }],
    requestLeave: ['hr', function (d, r) { return { t: 'طلب ' + (d.type || 'إجازة') + (d.rep && d.rep !== alNm(r.u) ? ' لـ ' + d.rep : ''), s: [alRange(d.from, d.to), d.duration] }; }],
    decideLeaveRequest: ['hr', function (d) {
      const ok = d.decision === 'موافق عليه', what = (d.type || 'طلب إجازة') + (d.rep ? ' ' + d.rep : '');
      return { t: (ok ? 'وافق على ' : 'رفض ') + what, s: [alRange(d.from, d.to), AL_PAY[d.pay] || ''], tone: ok ? '' : 'bad' };
    }],
    devOffline: ['hr', function (d) { return { t: 'انقطع الاتصال: ' + d.name, s: ['آخر اتصال ' + d.since, d.sent + ' إشعار'], tone: 'bad' }; }],
    devOnline: ['hr', function (d) { return { t: 'رجع الاتصال: ' + d.name, s: ['كان مقطوع من ' + d.since, d.sent + ' إشعار'] }; }],
    paySave: ['hr', function (d) { return { t: 'عدّل راتب ' + alNm(d.target), s: [d.month, alList(d.chg)] }; }],
    payDecide: ['hr', function (d) { return { t: (d.v === '1' ? 'خصم ' : d.v === '0' ? 'سمح بـ' : 'ألغى قرار ') + (d.kind === 'early' ? 'الانصراف المبكر' : 'التأخير') + ' لـ ' + alNm(d.target), s: [(d.dates || []).map(alD).join('، ')], tone: d.v === '1' ? 'bad' : '' }; }],
    payLock: ['hr', function (d) { return { t: (d.op === 'open' ? 'فتح رواتب ' : 'اعتمد رواتب ') + d.month, tone: d.op === 'open' ? 'bad' : '' }; }],
    payAccess: ['hr', function (d) { return { t: (d.on ? 'سمح بالرواتب لـ ' : 'منع الرواتب عن ') + alNm(d.target), tone: d.on ? '' : 'bad' }; }],
    empPhoto: ['hr', function (d) { return { t: (d.op === 'del' ? 'حذف صورة ' : 'غيّر صورة ') + (d.name || alNm(d.target)), tone: d.op === 'del' ? 'bad' : '' }; }],
    attHourly: ['hr', function (d) { return { t: 'حسب زمنية لـ ' + (d.name || alNm(d.target)), s: [alD(d.date), (d.side === 'out' ? 'خروج مبكر ' : 'تأخير ') + d.from + '–' + d.to, d.min + ' دقيقة', 'الرصيد ' + Math.round(d.used) + '/' + d.limit + ' دقيقة'] }; }],
    attAddLeave: ['hr', function (d) { return { t: 'سجّل ' + d.type + ' لـ ' + alNm(d.target), s: [alRange(d.from, d.to), d.duration] }; }],
    editLeave: ['hr', function (d) {
      const b = d.before || {}, a = d.after || {};
      return { t: 'عدّل إجازة ' + (d.name || ''), s: [(b.type || '') + ' ' + alRange(b.from, b.to) + ' ← ' + (a.type || '') + ' ' + alRange(a.from, a.to)] };
    }],
    removeLeave: ['hr', function (d) { return { t: 'مسح ' + (d.type || 'إجازة') + ' ' + (d.name || ''), s: [alRange(d.from, d.to)], tone: 'bad' }; }],
    lvAdjust: ['hr', function (d) { return { t: 'عدّل رصيد إجازات ' + alNm(d.target), s: [d.from + ' ← ' + d.to + ' يوم'] }; }],
    empAdd: ['hr', function (d) { return { t: 'أضاف موظف ' + d.fullName, s: [d.login] }; }],
    orgSave: ['hr', function (d) { const c = d.chg || []; return { t: c.length === 1 ? 'غيّر مدير ' + c[0][0] : 'عدّل الهيكل الإداري', s: c.map(function (x) { return (c.length === 1 ? '' : x[0] + ': ') + (x[1] || 'بدون') + ' ← ' + (x[2] || 'بدون'); }) }; }],
    empSave: ['hr', function (d) { return { t: 'عدّل بيانات ' + alNm(d.target), s: (d.chg || []).map(function (c) { return c[0] + ': ' + (c[1] || '—') + ' ← ' + (c[2] || '—'); }) }; }],
    empSetDisabled: ['hr', function (d) { return { t: alOnOff(d.disabled, 'عطّل حساب ', 'فعّل حساب ') + alNm(d.target), tone: d.disabled ? 'bad' : '' }; }],
    empOffboard: ['hr', function (d) { return d.op === 'clear' ? { t: 'ألغى ترك العمل لـ ' + alNm(d.target) } : { t: 'سجّل ترك العمل لـ ' + alNm(d.target), s: [alD(d.date), d.reason], tone: 'bad' }; }],
    empMerge: ['hr', function (d) { return { t: 'دمج حساب ' + d.from + ' بحساب ' + alNm(d.to) }; }],
    erSave: ['hr', function (d) { return { t: (d.kind === 'cus' ? 'سلّم عهدة لـ ' : 'سجّل عقوبة على ') + alNm(d.target), s: [d.cat, d.title] }; }],
    erReturn: ['hr', function (d) { return { t: d.op === 'undo' ? 'ألغى إرجاع عهدة' : 'استلم عهدة راجعة' }; }],
    erDelete: ['hr', function (d) { return { t: 'حذف ' + (d.kind === 'cus' ? 'عهدة' : 'عقوبة') + ' من ملف ' + alNm(d.target), s: [d.title], tone: 'bad' }; }],
    recJobSave: ['hr', function (d) { return { t: 'حفظ وظيفة ' + d.title }; }],
    recCandAdd: ['hr', function (d) { return { t: 'أضاف متقدم ' + d.name }; }],
    recCandSave: ['hr', function (d) { return { t: 'عدّل بيانات المتقدم ' + d.name }; }],
    recCvUpload: ['hr', function (d) { return { t: 'رفع سيرة ذاتية' + (d.name ? ' لـ ' + d.name : '') }; }],
    recStage: ['hr', function (d) { return { t: 'نقل ' + (d.name || 'متقدم') + ' إلى مرحلة ' + d.stage, tone: d.stage === 'مرفوض' ? 'bad' : '' }; }],
    recIvSave: ['hr', function (d) { return { t: 'حدد مقابلة', s: [String(d.at || '').replace('T', ' ').slice(0, 16), alNm(d.who)] }; }],
    recIvStatus: ['hr', function (d) { return { t: 'غيّر حالة مقابلة إلى ' + d.status }; }],
    recIvEval: ['hr', function (d) { return { t: 'قيّم مقابلة', s: ['المعدل ' + d.avg, d.rec] }; }],
    recHire: ['hr', function (d) { return { t: 'عيّن متقدم بحساب ' + d.login }; }],
    interviewReminders: ['hr', function (d) { return { t: 'أرسل تذكير المقابلات', s: [alD(d.date), d.sent + ' تذكير'] }; }],
    attPunch: ['att', function (d) { return { t: 'سجّل ' + alType(d.type) + ' من التطبيق', s: [d.site, d.dist !== '' && d.dist != null ? d.dist + ' م' : ''].concat(d.flags || []) }; }],
    attManual: ['att', function (d) { return { t: 'أضاف ' + alType(d.type) + ' يدوي لـ ' + alNm(d.target), s: [alD(d.ymd) + ' ' + (d.hm || ''), d.note] }; }],
    attFixDay: ['att', function (d) { return { t: 'عدّل دوام ' + alNm(d.target), s: [alD(d.ymd), (d.in || '—') + ' ← ' + (d.out || '—'), d.reason, d.note] }; }],
    attDeletePunch: ['att', function (d) { return { t: 'مسح بصمة ' + alType(d.type) + ' لـ ' + alNm(d.target), s: [alD(d.ymd) + ' ' + (d.hm || '')], tone: 'bad' }; }],
    attHoliday: ['att', function (d) { return d.op === 'del' ? { t: 'حذف عطلة ' + d.name, tone: 'bad' } : { t: 'أضاف عطلة ' + d.name, s: [alRange(d.from, d.to)] }; }],
    attShift: ['att', function (d) { return { t: ({ add: 'أضاف', edit: 'عدّل', del: 'حذف' }[d.op] || 'عدّل') + ' دوام ' + d.name, tone: d.op === 'del' ? 'bad' : '' }; }],
    attResetDevice: ['att', function (d) { return { t: 'صفّر موبايل ' + alNm(d.target) + ' للبصمة' }; }],
    attRegisterDevice: ['att', function (d) { return { t: 'ربط موبايله للبصمة', p: [d.device, d.ip] }; }],
    attSaveSettings: ['att', function () { return { t: 'عدّل إعدادات الدوام' }; }],
    attSaveSite: ['att', function (d) { return { t: 'حفظ موقع الدوام ' + (d['الاسم'] || ''), s: [d['نصف القطر'] ? d['نصف القطر'] + ' م' : ''] }; }],
    attDeleteSite: ['att', function () { return { t: 'حذف موقع دوام', tone: 'bad' }; }],
    attSaveDevice: ['att', function (d) { return { t: 'حفظ جهاز البصمة ' + (d.name || ''), p: [d.sn] }; }],
    attDeleteDevice: ['att', function (d) { return { t: 'حذف جهاز البصمة ' + (d.name || ''), p: [d.sn], tone: 'bad' }; }],
    attDevEnroll: ['att', function (d) { return { t: 'سجّل بصمة إصبع ' + alNm(d.target) + ' على الجهاز', s: ['رقم ' + d.pin] }; }],
    attDevDelete: ['att', function (d) { return { t: 'مسح أرقام من جهاز البصمة', s: [alList(d.pins)], tone: 'bad' }; }],
    fileFolderSave: ['files', function (d) { return { t: 'حفظ مجلد ' + d.name }; }],
    fileFolderDelete: ['files', function (d) { return { t: 'حذف مجلد ' + d.name, tone: 'bad' }; }],
    fileUpload: ['files', function (d) { return { t: 'رفع ملف ' + d.name, s: [d.place] }; }],
    fileRename: ['files', function (d) { return { t: 'غيّر اسم ملف', s: [d.from + ' ← ' + d.to] }; }],
    fileDelete: ['files', function (d) { return { t: 'حذف ملف ' + d.name, tone: 'bad' }; }],
    pfUpload: ['files', function (d) { return { t: 'رفع ' + d.cat + ' لـ ' + alNm(d.id), s: [d.name] }; }],
    pfEdit: ['files', function (d) { return { t: 'عدّل ملف ' + d.name + ' لـ ' + alNm(d.owner), s: [d.cat] }; }],
    pfDelete: ['files', function (d) { return { t: 'حذف ملف ' + d.name + ' من ملف ' + alNm(d.owner), tone: 'bad' }; }],
    assignTruckRep: ['trucks', function (d) { return { t: 'خصّص السيارة ' + d.truckNumber + ' لـ ' + d.rep, s: [alRange(d.date, d.toDate)] }; }],
    acknowledgeTruckAssignment: ['trucks', function (d) { return { t: 'استلم السيارة ' + d.truckNumber, s: [alD(d.date)] }; }],
    rejectTruckAssignment: ['trucks', function (d) { return { t: 'رفض السيارة ' + d.truckNumber, s: [alD(d.date)], tone: 'bad' }; }],
    addTruck: ['trucks', function (d) { return { t: 'أضاف سيارة ' + d.number, s: [d.driver] }; }],
    saveTruckStatus: ['trucks', function (d) { return { t: 'حدّث حالة السيارة ' + d.truckNumber, s: [d.status, d.destination, alD(d.date)] }; }],
    saveCompetitors: ['set', function (d) { return { t: 'عدّل قائمة الشركات المنافسة', s: [d.count + ' شركة'] }; }],
    saveEmailSettings: ['set', function () { return { t: 'عدّل إعدادات البريد' }; }],
    toggleEmailHoliday: ['set', function (d) { return { t: d.op === 'del' ? 'شال عطلة البريد' : 'أضاف عطلة للبريد', s: [alD(d.date)] }; }],
    saveNotificationSettings: ['set', function () { return { t: 'عدّل إعدادات الإشعارات' }; }],
    saveFormSchema: ['set', function (d) { return { t: 'عدّل تصميم الفورمة', s: [d.count + ' حقل'] }; }]
  };
  function alView(r) {
    const x = AL[r.a], d = r.d && typeof r.d === 'object' ? r.d : {};
    let v = null;
    try { v = x ? x[1](d, r) : null; } catch (e) { v = null; }
    if (!v) v = { t: r.a, s: [typeof r.d === 'string' ? r.d : JSON.stringify(r.d || {}).slice(0, 160)] };
    v.cat = x ? x[0] : 'other';
    v.s = (v.s || []).filter(function (s) { return s != null && String(s).trim() && !/undefined|NaN/.test(String(s)); });
    v.p = (v.p || []).filter(Boolean);
    return v;
  }
  window.buildActivityLog = function () {
    const today = getTodayDateStr();
    al.from = today; al.to = today; al.q = ''; al.who = ''; al.cat = 'all'; al.data = null;
    const back = typeof window.pageRestore === 'function' ? window.pageRestore('al') : '';
    if (back && /^\d{4}-\d{2}-\d{2}$/.test(back.from) && /^\d{4}-\d{2}-\d{2}$/.test(back.to) && back.to <= today) { al.from = back.from; al.to = back.to; al.who = back.who || ''; al.cat = back.cat || 'all'; }
    setPage('سجل العمليات', '', '');
    document.getElementById('adminContent').innerHTML =
      '<div class="ap-bar"><div class="ap-range"><div class="x-field"><label for="alFrom">من</label><input type="date" id="alFrom" class="x-input sm"></div>' +
      '<div class="x-field"><label for="alTo">إلى</label><input type="date" id="alTo" class="x-input sm"></div></div>' +
      '<div class="x-chips" id="alQuick"></div></div>' +
      '<div class="x-grid x-g4" id="alKpis"></div>' +
      '<section class="x-card flush" aria-labelledby="alT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="alT">العمليات</h2><span class="meta" id="alMeta"></span></div>' +
      '<div class="em-tools al-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="alQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="alSearch(this.value)"></div>' +
      '<select id="alWho" class="x-select sm" aria-label="الشخص" onchange="alSetWho(this.value)"></select></div>' +
      '<div class="x-chips al-cats" id="alCats"></div><div id="alBody"></div></section>';
    const f = document.getElementById('alFrom'), t = document.getElementById('alTo');
    f.value = al.from; t.value = al.to; f.max = today; t.max = today;
    f.onchange = t.onchange = function () { al.from = f.value || al.from; al.to = t.value || al.to; alLoad(); };
    alLoad();
  };
  function alMemo() { if (typeof window.pageMemo === 'function') window.pageMemo({ al: { from: al.from, to: al.to, who: al.who, cat: al.cat } }); }
  function alQuickKey() {
    const today = getTodayDateStr();
    if (al.to === today && al.from === today) return 'today';
    const y = ymdShift(today, -1);
    if (al.from === y && al.to === y) return 'yday';
    if (al.to === today && al.from === ymdShift(today, -6)) return 'week';
    return '';
  }
  window.alQuick = function (k) {
    const today = getTodayDateStr();
    if (k === 'today') { al.from = today; al.to = today; }
    else if (k === 'yday') { al.from = ymdShift(today, -1); al.to = al.from; }
    else { al.from = ymdShift(today, -6); al.to = today; }
    document.getElementById('alFrom').value = al.from; document.getElementById('alTo').value = al.to;
    alLoad();
  };
  function alLoad() {
    const qk = alQuickKey();
    document.getElementById('alQuick').innerHTML = [['today', 'اليوم'], ['yday', 'أمس'], ['week', 'آخر 7 أيام']].map(function (x) {
      const on = qk === x[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="alQuick(\'' + x[0] + '\')">' + x[1] + '</button>';
    }).join('');
    const body = document.getElementById('alBody');
    document.getElementById('alKpis').innerHTML = '';
    document.getElementById('alCats').innerHTML = '';
    document.getElementById('alMeta').textContent = alRange(al.from, al.to);
    alMemo();
    if (al.from > al.to) { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">تاريخ "من" بعد "إلى"</div>'; return; }
    if (apSpan(al.from, al.to) > AL_MAX) { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">أقصى مدة ' + AL_MAX + ' يوم</div>'; return; }
    body.innerHTML = '<div class="x-loading">جارٍ التحميل...</div>';
    const seq = ++al.seq;
    hrGet('getActivityLog&from=' + al.from + '&to=' + al.to).then(function (d) {
      if (seq !== al.seq) return;
      if (d.result !== 'success') { body.innerHTML = '<div class="x-alert bad" style="margin:14px;">' + errText(d.error) + '</div>'; return; }
      d.users = d.users || {};
      al.data = d;
      d.rows.forEach(function (r) {
        r.v = alView(r);
        r.name = alNm(r.u);
        r.role = (d.users[r.u] || [])[1] || r.r || '';
        r.txt = [r.name, r.u, r.v.t].concat(r.v.s, r.v.p).join(' ').toLowerCase();
      });
      al.lim = AL_STEP;
      alRender();
    }).catch(function () { if (seq === al.seq) body.innerHTML = '<div class="x-alert bad" style="margin:14px;">تعذّر الاتصال بالخادم</div>'; });
  }
  window.alSearch = function (v) { al.q = String(v || '').trim().toLowerCase(); al.lim = AL_STEP; alRender(); };
  window.alSetWho = function (v) { al.who = v || ''; al.lim = AL_STEP; alMemo(); alRender(); };
  window.alSetCat = function (c) { al.cat = c; al.lim = AL_STEP; alMemo(); alRender(); };
  window.alMore = function () { al.lim += AL_STEP; alRender(); };
  function alRender() {
    const d = al.data;
    if (!d) return;
    const base = d.rows.filter(function (r) { return (!al.who || r.u === al.who) && (!al.q || r.txt.indexOf(al.q) !== -1); });
    const rows = base.filter(function (r) { return al.cat === 'all' || r.v.cat === al.cat; });
    const people = {};
    d.rows.forEach(function (r) { people[r.u] = (people[r.u] || 0) + 1; });
    const visits = base.filter(function (r) { return r.a === 'submitVisit'; }).length, dels = base.filter(function (r) { return r.v.tone === 'bad'; }).length;
    const who = {}; base.forEach(function (r) { who[r.u] = 1; });
    document.getElementById('alKpis').innerHTML = [['العمليات', base.length, ''], ['الأشخاص', Object.keys(who).length, ''], ['الزيارات', visits, visits ? 'good' : ''], ['حذف ورفض', dels, dels ? 'bad' : '']].map(function (k) {
      return '<div class="x-kpi' + (k[2] ? ' ' + k[2] : '') + '"><span class="l">' + k[0] + '</span><span class="n">' + k[1] + '</span></div>';
    }).join('');
    const sel = document.getElementById('alWho');
    if (al.who && !people[al.who]) people[al.who] = 0;
    sel.innerHTML = '<option value="">كل الأشخاص</option>' + Object.keys(people).sort(function (a, b) { return alNm(a).localeCompare(alNm(b), 'ar'); }).map(function (u) {
      return '<option value="' + esc(u) + '"' + (u === al.who ? ' selected' : '') + '>' + esc(alNm(u)) + ' (' + people[u] + ')</option>';
    }).join('');
    const n = function (c) { return c === 'all' ? base.length : base.filter(function (r) { return r.v.cat === c; }).length; };
    document.getElementById('alCats').innerHTML = AL_CATS.filter(function (c) { return c[0] === 'all' || c[0] === al.cat || n(c[0]); }).map(function (c) {
      const on = al.cat === c[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="alSetCat(\'' + c[0] + '\')">' + c[1] + '<span class="n">' + n(c[0]) + '</span></button>';
    }).join('');
    document.getElementById('alMeta').textContent = alRange(al.from, al.to) + (d.more ? ' · أحدث ' + d.rows.length : '');
    const body = document.getElementById('alBody');
    if (!rows.length) { body.innerHTML = '<div class="x-empty plain">ما أكو عمليات</div>'; return; }
    const cnt = {}; rows.forEach(function (r) { cnt[r.ymd] = (cnt[r.ymd] || 0) + 1; });
    let html = '', cur = '';
    rows.slice(0, al.lim).forEach(function (r) {
      if (r.ymd !== cur) {
        if (cur) html += '</div>';
        cur = r.ymd;
        html += '<div class="ap-day"><div class="ap-dh"><b>' + esc(arDate(cur, true)) + '</b><span>' + cnt[cur] + '</span></div>';
      }
      const v = r.v;
      html += '<div class="ap-li ro al-li' + (v.tone === 'bad' ? ' bad' : '') + '">' +
        '<span class="ap-tm"><bdi dir="ltr">' + esc(r.hm) + '</bdi></span>' +
        '<span class="ab-who"><b>' + esc(r.name) + '</b>' + (r.role ? '<span class="x-small">' + esc(r.role) + '</span>' : '') + '</span>' +
        '<span class="al-what"><span class="al-t">' + esc(v.t) + '</span>' +
        (v.s.length ? '<span class="x-small">' + v.s.map(function (s) { return esc(s); }).join(' · ') + '</span>' : '') +
        (v.p.length ? '<span class="ap-tags">' + v.p.map(function (p) { return '<span class="x-pill outline"><bdi dir="ltr">' + esc(p) + '</bdi></span>'; }).join('') + '</span>' : '') +
        '</span></div>';
    });
    html += '</div>';
    if (rows.length > al.lim) html += '<div class="al-more"><button type="button" class="x-btn ghost" onclick="alMore()">عرض أكثر<span class="x-small">' + (rows.length - al.lim) + '</span></button></div>';
    body.innerHTML = html;
  }
  // ═════════════ استيراد زبائن من Excel (الإدارة) ═════════════
  // الملف ينقرا بالمتصفح؛ الفحص والمطابقة ويا الزبائن الموجودين بالسيرفر (custImportCheck)،
  // والإضافة (custImportSave) تعيد الفحص وتضيف بس «الجديد».
  const ciCss = document.createElement('style');
  ciCss.textContent = [
    '.x-card.ci-pick{flex-direction:row;flex-wrap:wrap;align-items:stretch;padding:12px}',
    '.ci-drop{flex:1 1 auto;width:100%;display:flex;align-items:center;gap:12px;min-height:64px;padding:12px 16px;border:1.5px dashed var(--line-2);border-radius:16px;background:var(--field-bg);cursor:pointer;font:inherit;color:var(--ink);text-align:right}',
    '.ci-drop:hover,.ci-drop:focus-visible{border-color:var(--accent);outline:none}',
    '.ci-drop .ic{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:#fff;color:var(--accent);flex-shrink:0}',
    '.ci-drop b{display:block;font-size:14.5px;font-weight:800}',
    '.ci-drop .x-small{overflow-wrap:anywhere}',
    '.ci-li{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:12px;align-items:start;padding:11px 20px;border-bottom:1px solid var(--row-line)}',
    '.ci-li:last-child{border-bottom:0}',
    '.ci-n{font-family:var(--font-heading);font-size:15px;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums;padding-top:1px}',
    '.ci-what{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '.ci-t{font-size:14px;font-weight:800;color:var(--ink);overflow-wrap:anywhere}',
    '.ci-sub{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12.5px;font-weight:600;color:var(--ink-2)}',
    '.ci-sub span{display:inline-flex;align-items:center;gap:4px}',
    '.ci-sub .none{color:var(--muted-2)}',
    '.ci-msg{font-size:12.5px;font-weight:700;line-height:1.55;overflow-wrap:anywhere}',
    '.ci-msg.bad{color:var(--bad-fg)}',
    '.ci-msg.dup{color:var(--neutral-fg)}',
    '.ci-msg.warn{color:var(--warn-fg)}',
    '.ci-li.bad{background:linear-gradient(90deg,transparent,var(--bad-tint) 220%)}',
    '.ci-li .x-pill{white-space:nowrap}',
    '.ci-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px 20px;border-top:1px solid var(--line-3);background:var(--field-bg);border-radius:0 0 20px 20px}',
    '.ci-bar .x-grow{flex:1 1 auto}',
    '.ci-more{display:flex;justify-content:center;padding:12px}',
    '@media (max-width:760px){',
    '.ci-li{grid-template-columns:40px minmax(0,1fr);row-gap:6px;padding:10px 14px}',
    '.ci-li .x-pill{grid-column:2;justify-self:start;grid-row:1}',
    '.ci-li .ci-what{grid-column:2}',
    '.ci-bar{padding:12px 14px}',
    '.ci-bar .x-btn{flex:1 1 auto}',
    '}'
  ].join('');
  document.head.appendChild(ciCss);

  const ci = { file: '', rows: null, res: null, sum: null, f: 'all', q: '', lim: 200, confirm: false, busy: false, err: '', seq: 0 };
  const CI_MAX = 1000, CI_STEP = 200;
  const CI_HEAD = ['اسم نقطة البيع', 'المنطقة', 'رقم الهاتف', 'المندوب المسؤول', 'خط العرض', 'خط الطول', 'الموقع'];
  const CI_COLS = {
    n: ['اسم نقطة البيع', 'اسم النقطة', 'نقطة البيع', 'اسم المحل', 'المحل', 'الاسم', 'اسم الزبون', 'الزبون'],
    a: ['المنطقة', 'المنطقه', 'الحي', 'المنطقة السكنية'],
    p: ['رقم الهاتف', 'الهاتف', 'رقم الموبايل', 'الموبايل', 'موبايل', 'هاتف', 'الرقم', 'رقم الزبون'],
    r: ['المندوب المسؤول', 'المندوب', 'اسم المندوب'],
    la: ['خط العرض', 'latitude', 'lat'],
    lo: ['خط الطول', 'longitude', 'lng', 'long', 'lon'],
    loc: ['الموقع', 'رابط الموقع', 'اللوكيشن', 'الاحداثيات', 'location', 'رابط']
  };
  const CI_ST = { new: ['good', 'جديد'], dup: ['neutral', 'مكرر'], bad: ['bad', 'غلط'], added: ['good', 'انضاف'] };
  function ciHk(s) { return String(s == null ? '' : s).replace(/[\s_\-()]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').toLowerCase(); }
  function ciLib() {
    if (window.XLSX) return Promise.resolve();
    if (!ciLib.p) {
      ciLib.p = new Promise(function (ok, no) {
        const s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
        s.onload = ok;
        s.onerror = function () { ciLib.p = null; no(); };
        document.head.appendChild(s);
      });
    }
    return ciLib.p;
  }

  window.buildCustImport = function () {
    if (!apMgr()) { notAllowedPanel('هذه الصفحة متاحة للإدارة فقط'); return; }
    Object.assign(ci, { file: '', rows: null, res: null, sum: null, f: 'all', q: '', lim: CI_STEP, confirm: false, busy: false, err: '' });
    ci.seq++;
    setPage('استيراد زبائن', '', '<button type="button" class="x-btn ghost" onclick="ciTemplate()">' + ic('download', 18) + '<span>نموذج Excel</span></button>');
    document.getElementById('adminContent').innerHTML =
      '<section class="x-card ci-pick" aria-label="ملف الزبائن"><label class="ci-drop" for="ciFile"><span class="ic">' + ic('upload', 22) + '</span>' +
      '<span class="x-grow"><b id="ciFileT">اختيار ملف Excel</b><span class="x-small" id="ciFileS">xlsx · xls · csv</span></span></label>' +
      '<input type="file" id="ciFile" accept=".xlsx,.xls,.csv" hidden onchange="ciPick(this)"></section>' +
      '<div id="ciMsg"></div><div class="x-grid x-g4" id="ciKpis"></div><div id="ciMain"></div>';
  };
  window.ciTemplate = function () {
    xlsxDownload('نموذج_استيراد_زبائن.xlsx', 'الزبائن', 'زبائن جدد', CI_HEAD, [], null, [28, 18, 16, 24, 13, 13, 34]);
  };
  function ciAlert(text) {
    document.getElementById('ciMsg').innerHTML = text ? '<div class="x-alert bad">' + esc(text) + '</div>' : '';
  }
  window.ciPick = function (inp) {
    const f = inp.files && inp.files[0];
    inp.value = '';
    if (!f) return;
    const seq = ++ci.seq;
    Object.assign(ci, { file: f.name, rows: null, res: null, sum: null, f: 'all', q: '', lim: CI_STEP, confirm: false, busy: true });
    document.getElementById('ciFileT').textContent = f.name;
    document.getElementById('ciFileS').textContent = 'جارٍ القراءة...';
    document.getElementById('ciKpis').innerHTML = '';
    document.getElementById('ciMain').innerHTML = '';
    ciAlert('');
    ciLib().then(function () { return f.arrayBuffer(); }).then(function (buf) {
      if (seq !== ci.seq) return;
      const wb = window.XLSX.read(buf, { type: 'array', raw: false, cellDates: false });
      const out = ciRead(wb);
      if (out.err) throw new Error(out.err);
      ci.rows = out.rows;
      document.getElementById('ciFileS').textContent = out.sheet + ' · ' + out.rows.length + ' سطر · جارٍ الفحص...';
      return attPost({ action: 'custImportCheck', rows: JSON.stringify(out.rows) }).then(function (d) {
        if (seq !== ci.seq) return;
        if (d.result !== 'success') throw new Error(d.error === 'bad_rows' ? 'الملف فارغ أو أكثر من ' + CI_MAX + ' سطر' : errText(d.error));
        ci.res = d.rows; ci.sum = d.sum; ci.busy = false;
        document.getElementById('ciFileS').textContent = out.sheet + ' · ' + out.rows.length + ' سطر';
        ciRender();
      });
    }).catch(function (e) {
      if (seq !== ci.seq) return;
      ci.busy = false;
      document.getElementById('ciFileS').textContent = 'xlsx · xls · csv';
      ciAlert(e && e.message && !/fetch|network|abort/i.test(e.message) ? e.message : 'تعذّر قراءة الملف أو الاتصال بالخادم');
    });
  };
  // أول ورقة بيها عمود اسم + منطقة؛ سطر العناوين ممكن يكون بأول 10 سطور (النموذج بيه سطر عنوان فوگ)
  function ciRead(wb) {
    for (const name of wb.SheetNames || []) {
      const ws = wb.Sheets[name];
      if (!ws || !ws['!ref']) continue;
      const base = window.XLSX.utils.decode_range(ws['!ref']).s.r;
      const aoa = window.XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '', blankrows: true });
      for (let h = 0; h < Math.min(10, aoa.length); h++) {
        const map = {};
        (aoa[h] || []).forEach(function (cell, j) {
          const k = ciHk(cell);
          if (!k) return;
          Object.keys(CI_COLS).forEach(function (f) { if (map[f] == null && CI_COLS[f].some(function (s) { return ciHk(s) === k; })) map[f] = j; });
        });
        if (map.n == null || map.a == null) continue;
        const rows = [];
        for (let i = h + 1; i < aoa.length; i++) {
          const line = aoa[i] || [];
          const get = function (f) { const v = map[f] == null ? '' : line[map[f]]; return v == null ? '' : String(v).trim(); };
          const r = { row: base + i + 1, n: get('n'), a: get('a'), p: get('p'), r: get('r'), la: get('la'), lo: get('lo'), loc: get('loc') };
          if (!r.n && !r.a && !r.p && !r.r && !r.la && !r.lo && !r.loc) continue;
          rows.push(r);
        }
        if (!rows.length) return { err: 'الملف ما بيه زبائن تحت العناوين' };
        if (rows.length > CI_MAX) return { err: 'أقصى عدد ' + CI_MAX + ' زبون بالملف الواحد — الملف بيه ' + rows.length };
        return { rows: rows, sheet: name };
      }
    }
    return { err: 'الملف لازم يكون بيه عمود «اسم نقطة البيع» وعمود «المنطقة»' };
  }
  function ciMatchText(m) {
    if (!m) return '';
    const who = m.id ? m.id + ' ' + m.name : 'سطر ' + m.row + ' بالملف: ' + m.name;
    return who + (m.area ? ' · ' + m.area : '') + (m.phone ? ' · ' + m.phone : '') + ' — ' + m.why + (m.dist != null ? ' (' + m.dist + 'م)' : '');
  }
  function ciRows() {
    const q = ci.q.toLowerCase();
    return (ci.res || []).filter(function (r) {
      if (ci.f !== 'all' && !(ci.f === 'new' ? (r.st === 'new' || r.st === 'added') : r.st === ci.f)) return false;
      return !q || [r.v.n, r.v.a, r.v.p, r.v.r, String(r.row)].join(' ').toLowerCase().indexOf(q) !== -1;
    });
  }
  window.ciSearch = function (v) { ci.q = String(v || '').trim(); ci.lim = CI_STEP; ciRenderList(); };
  window.ciSetF = function (f) { ci.f = f; ci.lim = CI_STEP; ci.confirm = false; ciRender(); };
  window.ciMore = function () { ci.lim += CI_STEP; ciRenderList(); };
  function ciRender() {
    const s = ci.sum || { total: 0, fresh: 0, dup: 0, bad: 0 };
    const added = (ci.res || []).filter(function (r) { return r.st === 'added'; }).length;
    apKpisTo('ciKpis', [['الزبائن بالملف', s.total, ''], added ? ['انضافوا', added, 'good'] : ['جديد', s.fresh, s.fresh ? 'good' : ''], ['مكرر', s.dup, ''], ['غلط', s.bad, s.bad ? 'bad' : '']]);
    const main = document.getElementById('ciMain');
    if (!document.getElementById('ciBody')) {
      main.innerHTML = '<section class="x-card flush" aria-labelledby="ciT"><div class="x-card-head" style="padding:14px 20px 6px;"><h2 id="ciT">الزبائن</h2><span class="meta" id="ciMeta"></span></div>' +
        '<div class="em-tools"><div class="x-search">' + ic('search', 18) + '<input type="search" id="ciQ" class="x-input sm" placeholder="بحث" aria-label="بحث" oninput="ciSearch(this.value)"></div><div class="x-chips" id="ciChips"></div></div>' +
        '<div id="ciBody"></div><div class="ci-bar" id="ciBar"></div></section>';
    }
    const n = function (f) { return f === 'all' ? (ci.res || []).length : (ci.res || []).filter(function (r) { return f === 'new' ? (r.st === 'new' || r.st === 'added') : r.st === f; }).length; };
    document.getElementById('ciChips').innerHTML = [['all', 'الكل'], ['new', added ? 'انضافوا' : 'جديد'], ['dup', 'مكرر'], ['bad', 'غلط']].map(function (x) {
      const on = ci.f === x[0];
      return '<button type="button" class="x-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="ciSetF(\'' + x[0] + '\')">' + x[1] + '<span class="n">' + n(x[0]) + '</span></button>';
    }).join('');
    ciRenderList();
    ciRenderBar();
  }
  function apKpisTo(id, list) {
    document.getElementById(id).innerHTML = list.map(function (k) {
      return '<div class="x-kpi' + (k[2] ? ' ' + k[2] : '') + '"><span class="l">' + k[0] + '</span><span class="n">' + k[1] + '</span></div>';
    }).join('');
  }
  function ciRenderList() {
    const rows = ciRows();
    document.getElementById('ciMeta').textContent = ci.file;
    const body = document.getElementById('ciBody');
    if (!rows.length) { body.innerHTML = '<div class="x-empty plain">ما أكو زبائن</div>'; return; }
    let html = '';
    rows.slice(0, ci.lim).forEach(function (r) {
      const st = CI_ST[r.st] || ['', r.st];
      const v = r.v;
      const sub = [
        v.a ? '<span>' + ic('pin', 13) + esc(v.a) + '</span>' : '',
        v.p ? '<span>' + ic('phone', 13) + '<bdi dir="ltr">' + esc(v.p) + '</bdi></span>' : '',
        v.r ? '<span>' + ic('user', 13) + esc(v.r) + '</span>' : '',
        v.lat != null ? '<span>' + ic('locate', 13) + '<bdi dir="ltr">' + v.lat.toFixed(5) + ', ' + v.lng.toFixed(5) + '</bdi></span>' : ''
      ].filter(Boolean).join('');
      html += '<div class="ci-li ' + r.st + '"><span class="ci-n">' + r.row + '</span><span class="ci-what">' +
        '<span class="ci-t">' + esc(v.n || '—') + '</span>' + (sub ? '<span class="ci-sub">' + sub + '</span>' : '') +
        r.err.map(function (e) { return '<span class="ci-msg bad">' + esc(e) + '</span>'; }).join('') +
        (r.dup ? '<span class="ci-msg dup">' + esc((r.dup.id ? 'موجود: ' : 'مكرر: ') + ciMatchText(r.dup)) + '</span>' : '') +
        (r.notes || []).map(function (m) { return '<span class="ci-msg warn">' + esc('انتبه: ' + ciMatchText(m)) + '</span>'; }).join('') +
        r.warn.map(function (w) { return '<span class="ci-msg warn">' + esc(w) + '</span>'; }).join('') +
        '</span><span class="x-pill ' + st[0] + '">' + st[1] + (r.st === 'added' && r.id ? ' · <bdi dir="ltr">' + esc(r.id) + '</bdi>' : '') + '</span></div>';
    });
    if (rows.length > ci.lim) html += '<div class="ci-more"><button type="button" class="x-btn ghost" onclick="ciMore()">عرض أكثر<span class="x-small">' + (rows.length - ci.lim) + '</span></button></div>';
    body.innerHTML = html;
  }
  function ciRenderBar() {
    const bar = document.getElementById('ciBar');
    const fresh = (ci.res || []).filter(function (r) { return r.st === 'new'; }).length;
    let html = '';
    if (fresh) {
      html += ci.confirm
        ? '<button type="button" class="x-btn" id="ciSave" onclick="ciSave()">' + ic('check', 18) + 'تأكيد إضافة ' + fresh + ' زبون</button><button type="button" class="x-btn ghost" onclick="ciConfirm(false)">إلغاء</button>'
        : '<button type="button" class="x-btn" onclick="ciConfirm(true)">' + ic('storePlus', 18) + 'إضافة ' + fresh + ' زبون جديد</button>';
    }
    html += '<span class="x-grow"></span><button type="button" class="x-btn ghost" onclick="ciReport()">' + ic('download', 18) + 'تقرير Excel</button>' +
      '<button type="button" class="x-btn ghost" onclick="document.getElementById(\'ciFile\').click()">' + ic('upload', 18) + 'ملف ثاني</button>';
    bar.innerHTML = html;
  }
  window.ciConfirm = function (on) { ci.confirm = !!on; ciRenderBar(); };
  window.ciSave = function () {
    if (ci.busy || !ci.rows) return;
    const btn = document.getElementById('ciSave');
    if (btn) { btn.disabled = true; btn.textContent = 'جارٍ الإضافة...'; }
    ci.busy = true;
    const seq = ci.seq;
    attPost({ action: 'custImportSave', rows: JSON.stringify(ci.rows) }).then(function (d) {
      if (seq !== ci.seq) return;
      ci.busy = false; ci.confirm = false;
      if (d.result !== 'success') { showToast(d.error === 'partial' ? 'ما انضاف شي — حاول مرة ثانية' : errText(d.error), 'error'); ciRenderBar(); return; }
      ci.res = d.rows; ci.sum = d.sum;
      // الملف انضاف: أي ضغطة ثانية تعيد الفحص (المضاف يطلع «مكرر») — ما يتكرر
      ci.f = 'all';
      ciRender();
      showToast(d.error === 'partial' ? 'انضاف ' + d.added + ' زبون بس — الباقي ما انضاف' : 'انضاف ' + d.added + ' زبون', d.error === 'partial' ? 'error' : 'success');
    }).catch(function () {
      if (seq !== ci.seq) return;
      ci.busy = false; ci.confirm = false;
      showToast('تعذّر الاتصال بالخادم — افحص الملف مرة ثانية قبل الإضافة', 'error');
      ciRenderBar();
    });
  };
  window.ciReport = function () {
    if (!ci.res) return;
    const rows = ci.res.map(function (r) {
      const st = CI_ST[r.st] || ['', r.st];
      const notes = r.err.concat(r.dup ? [(r.dup.id ? 'موجود: ' : 'مكرر: ') + ciMatchText(r.dup)] : [], (r.notes || []).map(function (m) { return 'انتبه: ' + ciMatchText(m); }), r.warn);
      return [r.row, st[1] + (r.id ? ' ' + r.id : ''), r.v.n, r.v.a, r.v.p, r.v.r, r.v.lat == null ? '' : r.v.lat, r.v.lng == null ? '' : r.v.lng, notes.join(' · ')];
    });
    xlsxDownload('استيراد_زبائن_' + getTodayDateStr() + '.xlsx', 'الفحص', 'فحص ملف ' + ci.file, ['السطر', 'الحالة', 'اسم نقطة البيع', 'المنطقة', 'رقم الهاتف', 'المندوب المسؤول', 'خط العرض', 'خط الطول', 'الملاحظات'], rows, null, [8, 14, 26, 16, 14, 22, 12, 12, 60]);
  };
  // أدوات مشتركة لـ pay.js
  window.HRX = { hrGet: hrGet, avHtml: avHtml, errText: errText, monthNav: monthNav, shiftMonth: shiftMonth, monthLabel: monthLabel, fmtMin: fmtMin, DAY_ST: DAY_ST, xlZip: xlZip, xlCol: xlCol, xlEsc: xlEsc };
})();
