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
 * Form submission handler — powered by Web3Forms.
 * Sends form data to armaanpandey9@outlook.com via the Web3Forms API.
 * Docs: https://web3forms.com
 */
async function handleFormSubmit(event) {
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

    // Disable button and show loading state
    btn.disabled = true;
    btn.textContent = '// sending...';
    status.style.color = 'var(--muted)';
    status.textContent = '';

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
                access_key: 'c9b02525-5006-4989-8233-494a4045ac74',
                name: name,
                email: email,
                message: msg,
                subject: `Portfolio message from ${name}`,
                from_name: 'Armaan Portfolio'
            })
        });

        const result = await response.json();

        if (result.success) {
            status.style.color = 'var(--accent)';
            status.textContent = '✓ message sent';
            btn.textContent = '✓ sent';
            // Clear the form fields
            document.getElementById('name').value = '';
            document.getElementById('email').value = '';
            document.getElementById('message').value = '';
        } else {
            throw new Error(result.message || 'Submission failed');
        }
    } catch (err) {
        status.style.color = 'var(--danger)';
        status.textContent = '✗ failed to send, try again';
        btn.disabled = false;
        btn.textContent = './send_message';
        console.error('Form error:', err);
    }
}
