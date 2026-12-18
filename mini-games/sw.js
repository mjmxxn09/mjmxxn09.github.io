// 미니게임 오프라인 저장
// 파일을 추가·삭제했다면 VERSION 숫자를 올려 주세요. 내용만 고친 경우는 그대로 둬도 다음 실행 때 새 파일로 바뀌어요.
const VERSION = 'mg-v1';
const GAMES = ['omok', 'othello', 'minesweeper', 'tictactoe', 'memory', 'nonogram', 'mancala', 'breakout', 'blocks', '2048', 'sudoku', 'merge'];
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './assets/style.css', './assets/common.js',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png', './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png', './assets/icons/favicon-32.png',
  ...GAMES.map(g => `./${g}/index.html`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 저장된 파일을 먼저 보여 주고, 뒤에서 새 파일로 바꿔 둠 (다음 실행 때 반영)
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;
  e.respondWith(
    caches.open(VERSION).then(async cache => {
      const key = req.mode === 'navigate' && url.pathname.endsWith('/') ? new Request(url.href + 'index.html') : req;
      const hit = await cache.match(key, { ignoreSearch: true });
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(key, res.clone());
        return res;
      }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      const res = await net;
      return res || (req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
    })
  );
});
