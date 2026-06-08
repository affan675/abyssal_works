// script.js

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeKey = 'oceanic-deep-dive-theme'; // Key for localStorage

    // Function to apply a theme
    function applyTheme(themeName) {
        body.setAttribute('data-theme', themeName);
        localStorage.setItem(themeKey, themeName);
        updateToggleButtonText(themeName);
    }

    // Function to update button text based on current theme
    function updateToggleButtonText(currentTheme) {
        if (currentTheme === 'day') {
            themeToggleBtn.textContent = 'Toggle Night Depths';
        } else {
            themeToggleBtn.textContent = 'Toggle Day Reef';
        }
    }

    // Load theme from localStorage or default to 'day'
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        applyTheme('day'); // Default to 'day'
    }

    // Event listener for theme switcher button
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'day' ? 'night' : 'day';
            applyTheme(newTheme);
        });
    }

    // --- Scroll Reveal Animation ---
    const revealItems = document.querySelectorAll(
        '.hero-content, .service-card, .about-text, .about-image, .contact-form, .section-title, .contact-intro'
    );

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of item is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, observerOptions);

    revealItems.forEach(item => {
        // Add a slight delay to each item for a staggered effect
        item.style.transitionDelay = `${Math.random() * 0.15}s`; // Max 150ms delay
        observer.observe(item);
    });

    // Add 'revealed' class for elements always visible on load
    // This ensures they fade in immediately
    document.querySelectorAll('.main-header, .main-footer').forEach(el => {
        el.classList.add('revealed');
    });
});