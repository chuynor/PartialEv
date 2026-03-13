const CACHE_NAME = "inventario-cache-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./css/style.css",
    "./app.js",
    "./db.js",
    "./manifest.json"
];

self.addEventListener("install", (event) => {

    console.log("Service Worker Installed");

    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

    self.skipWaiting(); 
});

self.addEventListener("activate", (event) => {

    console.log("Service Worker Active");

    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {

    event.respondWith(
        caches.match(event.request)
        .then((response) => {

            if(response){
                return response;
            }

            return fetch(event.request);
        })
    );
});