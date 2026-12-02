// RVU ID Card Detector - coi-sw.js
// GitHub Pages cannot send the two headers that let the browser use several CPU cores
// (Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy). This small service worker
// adds them to the pages and workers of this site, so the detector can run on 4 cores.
// It only touches documents, iframes and workers. Pictures, the camera stream and
// everything else go to the network exactly as before.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (!["document", "iframe", "worker"].includes(request.destination)) return;
  if (request.cache === "only-if-cached" && request.mode !== "same-origin") return;
  event.respondWith(
    fetch(request).then((response) => {
      if (response.status === 0) return response; // opaque answer: leave it alone
      const headers = new Headers(response.headers);
      headers.set("Cross-Origin-Opener-Policy", "same-origin");
      headers.set("Cross-Origin-Embedder-Policy", "credentialless");
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }),
  );
});
