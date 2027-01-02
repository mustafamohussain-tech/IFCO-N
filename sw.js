// عامل الخدمة: بس لإشعارات الهاتف (تذكير مواعيد الزيارات).
// ما بيه أي fetch/cache — التطبيق يشتغل مثل ما هو بدون أي تخزين إضافي.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  // التطبيق المفتوح يجدد الجرس فوراً
  const tell = self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) { l.forEach(function (c) { c.postMessage({ ifco: 'push', go: d.go || '' }); }); }).catch(function () {});
  e.waitUntil(Promise.all([tell, self.registration.showNotification(d.title || 'إنجازات الفيحاء', {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'badge-96.png', // أندرويد ياخذ الشفافية بس، فلازم لوغو أبيض بخلفية شفافة
    tag: d.tag || 'ifco',
    renotify: true,
    dir: 'rtl',
    lang: 'ar',
    data: { url: d.url || './index.html', go: d.go || '' }
  })]));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './index.html', go = (e.notification.data && e.notification.data.go) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (const c of list) { if ('focus' in c) { if (go) c.postMessage({ ifco: 'open', go: go }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
