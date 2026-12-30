/**
 * Keeps the app working offline. Files under assets/ have their content's fingerprint in their name, so they never
 * change; the page itself is always asked from the network first. build.mjs fills in the version and the file list.
 */
const CACHE = "med-nexus-96724656646b";
const FILES = ["assets/atkinson-hyperlegible-latin-400-normal-MUO5AOH4.woff2","assets/atkinson-hyperlegible-latin-700-normal-SETLJDAS.woff2","assets/atkinson-hyperlegible-latin-ext-400-normal-EGVXUSDD.woff2","assets/atkinson-hyperlegible-latin-ext-700-normal-CAQGC766.woff2","assets/bricolage-grotesque-latin-ext-wght-normal-R6IOFGNY.woff2","assets/bricolage-grotesque-latin-wght-normal-PD3N45BE.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-S2S5QD6B.woff2","assets/jetbrains-mono-cyrillic-ext-wght-normal-BUWC6ZS3.woff2","assets/jetbrains-mono-cyrillic-wght-normal-ENSFVLK4.woff2","assets/jetbrains-mono-greek-wght-normal-Y3BRZMJV.woff2","assets/jetbrains-mono-latin-ext-wght-normal-TSLVDSQR.woff2","assets/jetbrains-mono-latin-wght-normal-VBS632QH.woff2","assets/jetbrains-mono-vietnamese-wght-normal-SP6EBKAH.woff2","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","main-P3ZLNQTU.js","manifest.webmanifest","medical-images/koplik-cdc-6111.jpg","pdf.worker.min.mjs","styles-CC2P4TBX.css"];
const HERE = new URL("./", self.location).href;

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", ...FILES].map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  // other apps on the same address keep their caches
  for (const name of await caches.keys()) if (name.startsWith("med-nexus-") && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));

const keep = async (key, response) => { if (response.ok) await caches.open(CACHE).then((c) => c.put(key, response.clone())).catch(() => undefined); return response; };
self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET" || !request.url.startsWith(HERE)) return;
  const file = request.url.slice(HERE.length).split(/[?#]/)[0];
  if (request.mode === "navigate" || file === "")
    return e.respondWith(fetch(request).then((r) => keep("./", r)).catch(async () => (await caches.match("./")) ?? Response.error()));
  e.respondWith(caches.match(request, { ignoreSearch: true }).then((hit) => hit ?? fetch(request).then((r) => (FILES.includes(file) ? keep(file, r) : r))));
});
