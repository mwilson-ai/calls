// Offline support for the hosted site.
// The tool's own files are fetched from the network first, so everyone gets updates as soon as
// they are online, and fall back to the saved copy when there is no connection.
// Fonts change rarely, so they are served from the saved copy first.
var CACHE = "care-minutes-v1";
var FILES = ["./", "index.html", "affirmations.js", "iud-mascot-small.png",
  "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
var FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(FILES); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function save(request, response) {
  if (response && (response.ok || response.type === "opaque")) {
    var copy = response.clone();
    caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
  }
  return response;
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);

  if (FONT_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(caches.match(request).then(function (hit) {
      return hit || fetch(request).then(function (response) { return save(request, response); });
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request).then(function (response) { return save(request, response); })
      .catch(function () {
        return caches.match(request).then(function (hit) {
          return hit || (request.mode === "navigate" ? caches.match("index.html") : Response.error());
        });
      })
  );
});
