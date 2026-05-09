// ============ THEME TOGGLE (DARK MODE) ============
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load theme preference from localStorage on page load
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

// Update button icon based on theme
function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

// Initialize theme on page load
initTheme();

// Add smooth transition for theme switch
htmlElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';

// ============ INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fi');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards on load
document.querySelectorAll('section, .card, .two-column-text, .two-column-image').forEach(el => {
    observer.observe(el);
});

// ============ NAVIGATION ============
const nav = document.getElementById('nav');
const navBurger = document.getElementById('navBurger');

// Change nav background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
});

// Mobile burger menu (simple version)
let mobileMenuOpen = false;
navBurger.addEventListener('click', () => {
    mobileMenuOpen = !mobileMenuOpen;
    navBurger.textContent = mobileMenuOpen ? '✕' : '☰';
});

// Close mobile menu when link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuOpen = false;
        navBurger.textContent = '☰';
    });
});

// ============ CONTACT FORM ============
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const nameInput = contactForm.querySelector('input[type="text"]');
        const emailInput = contactForm.querySelector('input[type="email"]');
        const messageInput = contactForm.querySelector('textarea');

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        // Simple validation
        if (!name || !email || !message) {
            alert('Пожалуйста, заполните все поля');
            return;
        }

        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Пожалуйста, введите корректный email');
            return;
        }

        // Show success message (in a real app, send to backend)
        alert(`Спасибо, ${name}! Мы получили вашу заявку и скоро свяжемся с вами.`);

        // Reset form
        contactForm.reset();
    });
}

// ============ SMOOTH SCROLL ANCHOR LINKS ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ============ PARALLAX EFFECT (Optional) ============
window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const scrollPosition = window.scrollY;
        const parallaxAmount = scrollPosition * 0.5;
        // Could be applied to background or elements
    }
});

// ============ PAGE VISIBILITY OPTIMIZATION ============
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden
    } else {
        // Page is visible
    }
});

// ============ LAZY LOADING IMAGES ============
// Modern browsers support loading="lazy" natively, but we can enhance it
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============ INTERACTIVE LABELS ON IMAGES ============
document.querySelectorAll('.label').forEach(label => {
    // Handle click on touch devices
    label.addEventListener('click', (e) => {
        e.stopPropagation();
        // Toggle visibility on touch
        label.classList.toggle('active');
        // Remove active state from siblings
        label.parentElement.querySelectorAll('.label').forEach(sibling => {
            if (sibling !== label) {
                sibling.classList.remove('active');
            }
        });
    });
});

// Close labels when clicking outside
document.addEventListener('click', () => {
    document.querySelectorAll('.label.active').forEach(label => {
        label.classList.remove('active');
    });
});

console.log('Parle & Vivre site loaded successfully!');
