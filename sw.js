// 설치된 앱의 껍데기(아이콘·화면 파일)만 저장한다. 구글 채팅 주소는 저장하지 않는다(항상 인터넷으로 연결).
const CACHE = 'jarvis-shell-v3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return; // 구글 주소는 가로채지 않는다
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
