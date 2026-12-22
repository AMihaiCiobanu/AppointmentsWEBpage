const MOBILE_BREAKPOINT = 768;

// Dark Mode Toggle
const MOON_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const SUN_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

const themeToggle = document.getElementById('theme-toggle');
const menuThemeToggle = document.getElementById('menu-theme-toggle');

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const iconHtml = theme === 'dark' ? SUN_ICON : MOON_ICON;
    if (themeToggle) {
        themeToggle.innerHTML = iconHtml;
        themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (menuThemeToggle) {
        const slot = menuThemeToggle.querySelector('.nav-menu-theme-icon-slot');
        if (slot) slot.innerHTML = iconHtml;
        else menuThemeToggle.innerHTML = iconHtml;
        // Accessible name comes from the visible "Theme" label inside the button.
    }
}

applyTheme(document.documentElement.getAttribute('data-theme') || 'light');

themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (_) { }
    applyTheme(next);
});

menuThemeToggle?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (_) { }
    applyTheme(next);
    navMenuDropdown?.classList.remove('open');
    navMenuToggle?.classList.remove('open');
});

// Nav menu dropdown
const navMenuToggle = document.getElementById('nav-menu-toggle');
const navMenuDropdown = document.getElementById('nav-menu-dropdown');

navMenuToggle?.addEventListener('click', e => {
    e.stopPropagation();
    navMenuDropdown?.classList.toggle('open');
    navMenuToggle.classList.toggle('open');
});

// Lang dropdown (terms/privacy pages)
const langToggle = document.getElementById('lang-toggle');
const langDropdown = document.getElementById('lang-dropdown');

langToggle?.addEventListener('click', e => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
    langToggle.classList.toggle('open');
});

document.addEventListener('click', () => {
    navMenuDropdown?.classList.remove('open');
    navMenuToggle?.classList.remove('open');
    langDropdown?.classList.remove('open');
    langToggle?.classList.remove('open');
});

navMenuDropdown?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenuDropdown.classList.remove('open');
        navMenuToggle.classList.remove('open');
    });
});

navMenuDropdown?.querySelectorAll('.lang-option').forEach(btn => {
    btn.addEventListener('click', () => {
        navMenuDropdown.classList.remove('open');
        navMenuToggle.classList.remove('open');
    });
});

// Hide header on scroll down / show on scroll up (mobile only) + Scroll-to-top button
const header = document.querySelector('header');
const scrollTopBtn = document.getElementById('scroll-top');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const isMobile = window.innerWidth < MOBILE_BREAKPOINT;

    if (isMobile && currentScrollY > 80) {
        if (currentScrollY > lastScrollY) {
            header?.classList.add('header-hidden');
            navMenuDropdown?.classList.remove('open');
            navMenuToggle?.classList.remove('open');
        } else {
            header?.classList.remove('header-hidden');
        }
    } else {
        header?.classList.remove('header-hidden');
    }

    lastScrollY = currentScrollY;

    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', currentScrollY > 300);
    }
}, { passive: true });

scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Scroll progress bar
(function () {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);
    let ticking = false;
    function update() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        bar.style.transform = `scaleX(${progress})`;
        scrollTopBtn?.style.setProperty('--scroll-progress', (progress * 100).toFixed(1) + '%');
        ticking = false;
    }
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    update();
})();

// Contact links — assemble mailto at runtime so the address isn't in plain HTML
(function () {
    const u = atob('Y29udGFjdA==');   // contact
    const d = atob('YXBwb2ludG1lbnRzYXBwcy5jb20='); // appointmentsapps.com
    const base = 'mailto:' + u + '@' + d;
    document.querySelectorAll('a[data-contact]').forEach(a => {
        const type = a.dataset.contact;
        if (type === 'demo') {
            a.href = base + '?subject=Demo%20session%20request&body=Hi%2C%0A%0AI%27d%20like%20to%20schedule%20a%20demo%20session%20for%20Appointments%20%26%20Reports.%0A%0AName%3A%20%0ABusiness%3A%20%0APhone%3A%20';
        } else if (type === 'website') {
            a.href = base + '?subject=Website%20collaboration%20inquiry&body=Hi%2C%0A%0AI%27d%20like%20to%20discuss%20a%20website%20project.%0A%0AName%3A%20%0ABusiness%3A%20%0AWebsite%3A%20';
        } else {
            a.href = base + '?subject=Appointments%20%26%20Reports%20%E2%80%93%20Contact&body=Hi%2C%0A%0A';
        }
    });
})();

// Smooth scroll for nav anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const headerHeight = document.querySelector('header').offsetHeight;
            const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const isActive = faqItem.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
            item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });

        if (!isActive) {
            faqItem.classList.add('active');
            button.setAttribute('aria-expanded', 'true');
        }
    });
});
