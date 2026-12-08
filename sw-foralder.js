var API = 'https://script.google.com/macros/s/AKfycbydTg7sOsAci0YQGKBEcBar8oymf3gWQWJ86Y_UALpahetYJPsQRVh3jvb7I5O8ZjM/exec';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  e.waitUntil((async function () {
    var titel = 'NIF F15/F16', text = 'Du har något nytt i appen.';
    try {
      var sub = await self.registration.pushManager.getSubscription();
      var r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'notisText', endpoint: sub ? sub.endpoint : '' }) });
      var d = await r.json();
      if (d && d.text) { text = d.text; if (d.titel) titel = d.titel; }
    } catch (x) { }
    await self.registration.showNotification(titel, { body: text, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'nif-foralder' });
  })());
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) { if ('focus' in cs[i]) return cs[i].focus(); }
    return self.clients.openWindow('./foralder.html');
  }));
});
