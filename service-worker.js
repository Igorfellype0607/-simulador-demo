const CACHE_NAME = "banco-demo-v1";

self.addEventListener("instalar", evento => {

evento.waitUntil(

caches.open(CACHE_NAME).then(cache =>

cache.addAll(["./", "./index.html", "./manifest.json"])

)

});

self.addEventListener("fetch", event => {

event.respondWith(

caches.match(event.request).then(response =>

resposta || buscar (evento.solicitação)

)

);

});
