// 오프라인일 때도 404 교환대가 뜨게 한다 (상태 코드 404 유지)
const C = "exchange404-v1";
const BASE = "/dead-line-404/";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(C).then((c) => c.addAll([BASE, BASE + "404.html"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(
    fetch(e.request).catch(async () => {
      const c = await caches.open(C);
      const hit = await c.match(e.request);
      if (hit) return hit;
      const nf = await c.match(BASE + "404.html");
      return new Response(await nf.text(), { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
    })
  );
});
