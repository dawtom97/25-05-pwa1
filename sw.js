const OFFLINE_HTML = `
   <div>
    <h1>Brak połączenia</h1>
    <p>Wygląda na to, że jesteś offline. Sprawdź swoje połączenie internetowe.</p>
   </div>
`

self.addEventListener('install', event => {
    console.log('SW zainstalowany');
    // Tutaj można dodać logikę do cache'owania zasobów
});

self.addEventListener('activate', event => {
    console.log('SW aktywowany');
    // Tutaj można dodać logikę do czyszczenia starych cache'y
});

self.addEventListener('fetch', event => {
    console.log('Pobieranie:', event.request);
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request).catch(() => {
                return new Response(OFFLINE_HTML, {
                    headers: { 'Content-Type': 'text/html' }
                });
            })
        );
    }
});