document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('dark-mode-toggle');
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    let manualTheme = false;

    function setTheme(isDark) {
        document.body.classList.toggle('dark-mode', isDark);
        toggle.setAttribute('aria-pressed', String(isDark));
    }

    setTheme(preference.matches);
    toggle.addEventListener('click', function() {
        manualTheme = true;
        setTheme(!document.body.classList.contains('dark-mode'));
    });
    preference.addEventListener('change', function(event) {
        if (!manualTheme) setTheme(event.matches);
    });
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').catch(function(error) {
            console.error('Service worker registration failed:', error);
        });
    });
}
