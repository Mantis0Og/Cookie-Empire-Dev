
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("v1").then((cache) => {
      
      return cache.addAll(["./", "./index.html", "./style.css", "./script.js","./img/banner.png","./img/lobby-play-btn.png","./img/logo-game.png","./icon-192.png","./icon-512.png","./music/main-music.mp3","./music/start-sound.wav" ]);
    })
  );
});


self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
