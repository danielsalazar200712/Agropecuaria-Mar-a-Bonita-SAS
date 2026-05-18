const CACHE_NAME = 'maria-bonita-v2';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './Pages/dashboard.html',
    './Pages/certificaciones.html',
    './Pages/configuracion.html',
    './Pages/empleados.html',
    './Pages/estadisticas.html',
    './Pages/reportes.html',
    './Pages/simplifica.html',
    './Pages/stats_clima.html',
    './Pages/stats_financiera.html',
    './Pages/stats_nutricion.html',
    './Pages/stats_produccion.html',
    './Pages/stats_sanidad.html',
    './css/style.css',
    './css/rain.css',
    './css/upload.css',
    './js/utils.js',
    './js/theme.js',
    './js/auth.js',
    './js/firebase-config.js',
    './images/favicon_new.png',
    './images/login_bg.png'
];

// Instalación: Cachear archivos estáticos
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('Cacheando archivos de la app...');
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// Activación: Limpiar caches viejas
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(keyList.map((key) => {
                if (key !== CACHE_NAME) {
                    console.log('Borrando cache antigua:', key);
                    return caches.delete(key);
                }
            }));
        })
    );
});

// Fetch: Servir desde cache si es posible (Estrategia: Stale-While-Revalidate o Cache First)
// Para simplicidad en desarrollo: Network First (intentar internet, si falla usar cache)
self.addEventListener('fetch', (event) => {
    // Ignorar peticiones que no sean GET o que sean a esquemas no soportados (como chrome-extension)
    if (event.request.method !== 'GET') return;
    if (!event.request.url.startsWith('http')) return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                // Si la red responde bien, guardamos copia en cache y retornamos
                if (!response || response.status !== 200 || response.type !== 'basic') {
                    return response;
                }
                const responseToCache = response.clone();
                caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, responseToCache);
                });
                return response;
            })
            .catch(() => {
                // Si la red falla, buscamos en cache
                return caches.match(event.request);
            })
    );
});
