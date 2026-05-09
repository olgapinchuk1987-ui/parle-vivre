// ============ PARALLAX GRADIENT EFFECT (Morning → Evening) ============
let lastScrollPercent = 0;

window.addEventListener('scroll', () => {
    // Calculate scroll progress percentage
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const scrollPercent = Math.min((scrolled / documentHeight) * 100, 100);

    // Only update if there's a significant change (for performance)
    if (Math.abs(scrollPercent - lastScrollPercent) > 0.5) {
        lastScrollPercent = scrollPercent;
        document.documentElement.style.setProperty('--scroll-progress', scrollPercent + '%');
    }
}, { passive: true });

console.log('Parallax gradient initialized');
