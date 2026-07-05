/**
 * Active nav link tracking via IntersectionObserver.
 * Highlights the nav link whose section is currently in view.
 */
(function initNavObserver() {
    const navLinks = document.querySelectorAll('.nav-links a[data-section]');
    const sections = document.querySelectorAll('section[id]');

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        link.classList.toggle(
                            'active',
                            link.dataset.section === entry.target.id
                        );
                    });
                }
            });
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
})();

/**
 * Scroll-reveal for .reveal elements.
 * Using IntersectionObserver (threshold 0.1) to add .visible
 * once 10% of the element enters the viewport.
 */
(function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        // Graceful degradation: show all elements if observer unsupported
        elements.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Once revealed, stop observing — no need to re-trigger
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
})();

/**
 * Form submission handler.
 * Currently shows a placeholder success message.
 * TODO: Wire to Formspree, EmailJS, or a custom backend API.
 */
function handleFormSubmit(event) {
    const btn = event.currentTarget;
    const status = document.getElementById('form-status');
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();

    // Basic client-side validation
    if (!name || !email || !msg) {
        status.style.color = 'var(--danger)';
        status.textContent = '✗ all fields required';
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.style.color = 'var(--danger)';
        status.textContent = '✗ invalid email format';
        return;
    }

    // TODO: Replace the block below with your actual API call
    btn.disabled = true;
    btn.textContent = '// sending...';
    status.style.color = 'var(--muted)';
    status.textContent = '';

    setTimeout(() => {
        // Simulated success — remove this when wiring a real endpoint
        status.style.color = 'var(--accent)';
        status.textContent = '✓ message sent';
        btn.textContent = '✓ sent';
    }, 800);
}
