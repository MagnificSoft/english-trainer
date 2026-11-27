// Service worker: makes the app work offline.
// Strategy: network-first for app files (so a new push to GitHub shows up
// as soon as the phone is online), falling back to the cache when offline.
// Bump CACHE_VERSION if you ever want to force-clear old caches.

const CACHE_VERSION = "english-v3";
const APP_FILES = [
    "./",
    "./index.html",
    "./grammar-a1.js",
    "./grammar-a2.js",
    "./grammar-b1.js",
    "./grammar-extra.js",
    "./grammar-writing.js",
    "./words-a1.js",
    "./words-a2.js",
    "./words-b1.js",
    "./manifest.json",
    "./icons/apple-touch-icon.png",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(key => key !== CACHE_VERSION).map(key => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then(response => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_VERSION).then(cache => cache.put(request, copy));
                }
                return response;
            })
            .catch(() =>
                caches.match(request, { ignoreSearch: true })
                    .then(cached => cached || caches.match("./index.html"))
            )
    );
});
