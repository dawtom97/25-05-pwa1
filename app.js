if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register('./sw.js')
            .then(reg => console.log('SW zarejestrowany:', reg.scope))
            .catch(err => console.error('BC d rejestracji SW:', err));
    });
}