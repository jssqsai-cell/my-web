const CACHE_NAME = 'vegetable-receipt-v2';
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    '/icons/icon-72x72.png',
    '/icons/icon-120x120.png',
    '/icons/icon-144x144.png',
    '/icons/icon-152x152.png',
    '/icons/icon-180x180.png',
    '/icons/icon-512x512.png',
    'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const request = event.request;
    
    if (request.method === 'GET') {
        event.respondWith(
            caches.match(request)
                .then(cachedResponse => {
                    const fetchPromise = fetch(request)
                        .then(networkResponse => {
                            caches.open(CACHE_NAME).then(cache => {
                                cache.put(request, networkResponse.clone());
                            });
                            return networkResponse;
                        })
                        .catch(() => cachedResponse);
                    
                    return cachedResponse || fetchPromise;
                })
        );
    } else {
        event.respondWith(fetch(request));
    }
});

self.addEventListener('sync', event => {
    if (event.tag === 'sync-cloud-data') {
        event.waitUntil(syncCloudData());
    }
});

async function syncCloudData() {
    try {
        const localData = await getLocalData();
        await uploadToCloud(localData);
    } catch (error) {
        console.error('Sync failed:', error);
    }
}

async function getLocalData() {
    return new Promise((resolve) => {
        const data = {
            products: JSON.parse(localStorage.getItem('products') || '[]'),
            orders: JSON.parse(localStorage.getItem('orders') || '[]'),
            users: JSON.parse(localStorage.getItem('users') || '[]'),
            shopInfo: JSON.parse(localStorage.getItem('shopInfo') || '{}')
        };
        resolve(data);
    });
}

async function uploadToCloud(data) {
    console.log('Uploading data to cloud:', data);
}