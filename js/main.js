document.addEventListener('DOMContentLoaded', function() {
    // Email protection
    document.querySelectorAll('.email-protect').forEach(function(element) {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const email = this.getAttribute('data-email');
            window.location.href = 'mailto:' + email;
        });
    });

    // Dark mode toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    function toggleDarkMode(e) {
        if (e.type === 'change') {
            document.body.classList.toggle('dark-mode', e.matches);
        } else {
            document.body.classList.toggle('dark-mode');
        }
    }

    darkModeToggle.addEventListener('click', toggleDarkMode);
    prefersDarkScheme.addListener(toggleDarkMode);

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading state to downloadable links
    document.querySelectorAll('a[download]').forEach(link => {
        link.addEventListener('click', function() {
            this.classList.add('loading');
            setTimeout(() => this.classList.remove('loading'), 2000);
        });
    });

    // Keyboard navigation improvements
    document.querySelectorAll('.skill-item, .tech-tag, .contact-item').forEach(item => {
        if (!item.getAttribute('tabindex')) {
            item.setAttribute('tabindex', '0');
        }
    });
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registration successful');
        }).catch(err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}
