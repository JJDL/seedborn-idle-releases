/* Seedborn Idle 0.29.0: made by tools/build-site.mjs */
const CACHE = "seedborn-idle-0.29.0";
const FILES = ["./","icon-180.png","icon-192.png","icon-512.png","icon.svg","manifest.webmanifest","sprites/barbarian.webp","sprites/face-barbarian.webp","sprites/face-hooded.webp","sprites/face-knight.webp","sprites/face-mage.webp","sprites/face-rogue.webp","sprites/hooded.webp","sprites/icon-arcthrower.webp","sprites/icon-flakcannon.webp","sprites/icon-lance.webp","sprites/icon-orbiter.webp","sprites/icon-railspike.webp","sprites/icon-repeater.webp","sprites/icon-scattergun.webp","sprites/icon-sidearm.webp","sprites/KAYKIT-ADVENTURERS-LICENSE.txt","sprites/KAYKIT-DUNGEON-LICENSE.txt","sprites/KAYKIT-HALLOWEEN-LICENSE.txt","sprites/KAYKIT-SKELETONS-LICENSE.txt","sprites/knight.webp","sprites/mage.webp","sprites/minion.webp","sprites/rogue.webp","sprites/skmage.webp","sprites/skrogue.webp","sprites/sprites.json","sprites/stage-crypt.webp","sprites/stage-frost.webp","sprites/stage-graveyard.webp","sprites/stage-hollow.webp","sprites/stage-meadhall.webp","sprites/stages.json","sprites/warrior.webp"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
