self.addEventListener('instal', (event) =>{
    event.waitUntil(
        caches.open('cache-v1').then((cache)=>{
            return cache.addAll([
                'index.html',
                'style.css',
                'scipt.js',
                'manifest.json',
                'ServiceWorker',
                'qrcode.jpg'

            ]);
        })
    );
});

self.addEventListener('fecth', (event) => {
    event.respondWith(
        caches.match(event.request).then((resp)=>{
            return resp || fetch(event.request);
        })
    );

});