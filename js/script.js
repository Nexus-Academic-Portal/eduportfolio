function setError(inputId, msgId, message) {
    const input = document.getElementById(inputId);
    const msg   = document.getElementById(msgId);
    if (!input || !msg) return;
    if (message) {
        input.classList.add('error');
        msg.textContent = message;
    } else {
        input.classList.remove('error');
        msg.textContent = '';
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showBanner(parentEl, message) {
    const existing = parentEl.querySelector('.success-banner');
    if (existing) existing.remove();

    const banner = document.createElement('div');
    banner.className = 'success-banner';
    banner.setAttribute('role', 'alert');
    banner.innerHTML = `
        <span>${message}</span>
        <button class="banner-close" aria-label="Dismiss">&times;</button>
    `;
    banner.querySelector('.banner-close').addEventListener('click', () => banner.remove());
    parentEl.appendChild(banner);

    setTimeout(() => { if (banner.isConnected) banner.remove(); }, 5000);
}

function setGreeting() {
    const el = document.getElementById('greeting');
    if (!el) return;
    const hour = new Date().getHours();
    let msg = 'Good Evening, visitor!';
    if (hour < 12)      msg = 'Good Morning, visitor!';
    else if (hour < 18) msg = 'Good Afternoon, visitor!';
    el.textContent = msg;
}

function initBioToggle() {
    const btn  = document.getElementById('bio-toggle-btn');
    const text = document.getElementById('bio-text');
    if (!btn || !text) return;

    btn.addEventListener('click', () => {
        const hidden = text.style.display === 'none';
        text.style.display = hidden ? 'block' : 'none';
        btn.textContent = hidden ? 'Hide Bio ▲' : 'Show Bio ▼';
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const name    = document.getElementById('c-name').value.trim();
        const email   = document.getElementById('c-email').value.trim();
        const message = document.getElementById('c-message').value.trim();

        if (!name) {
            setError('c-name', 'c-name-err', 'Name is required.');
            valid = false;
        } else { setError('c-name', 'c-name-err', ''); }

        if (!email) {
            setError('c-email', 'c-email-err', 'Email is required.');
            valid = false;
        } else if (!isValidEmail(email)) {
            setError('c-email', 'c-email-err', 'Enter a valid email address.');
            valid = false;
        } else { setError('c-email', 'c-email-err', ''); }

        if (!message) {
            setError('c-message', 'c-msg-err', 'Message cannot be empty.');
            valid = false;
        } else { setError('c-message', 'c-msg-err', ''); }

        if (valid) {
            const success = document.getElementById('form-success');
            if (success) success.style.display = 'block';
            form.reset();
        }
    });
}

function initLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const username = document.getElementById('l-username').value.trim();
        const password = document.getElementById('l-password').value;

        if (!username) {
            setError('l-username', 'l-user-err', 'Username is required.');
            valid = false;
        } else { setError('l-username', 'l-user-err', ''); }

        if (!password) {
            setError('l-password', 'l-pass-err', 'Password is required.');
            valid = false;
        } else { setError('l-password', 'l-pass-err', ''); }

        if (valid) {
            showBanner(form, '✅ Login successful! (Demo only — no backend connected)');
            form.reset();
        }
    });
}

function initRegisterForm() {
    const form = document.getElementById('register-form');
    if (!form) return;

    const passInput = document.getElementById('r-password');
    const bar       = document.getElementById('strength-bar');

    if (passInput && bar) {
        passInput.addEventListener('input', () => {
            const val = passInput.value;
            let strength = 0;
            if (val.length >= 8)          strength++;
            if (/[A-Z]/.test(val))        strength++;
            if (/[0-9]/.test(val))        strength++;
            if (/[^A-Za-z0-9]/.test(val)) strength++;

            const colors = ['', '#e74c3c', '#e67e22', '#f1c40f', '#2ecc71'];
            bar.style.width      = (strength * 25) + '%';
            bar.style.background = colors[strength] || '#ddd';
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const username = document.getElementById('r-username').value.trim();
        const email    = document.getElementById('r-email').value.trim();
        const password = document.getElementById('r-password').value;
        const confirm  = document.getElementById('r-confirm').value;

        if (!username) {
            setError('r-username', 'r-user-err', 'Username is required.');
            valid = false;
        } else { setError('r-username', 'r-user-err', ''); }

        if (!email) {
            setError('r-email', 'r-email-err', 'Email is required.');
            valid = false;
        } else if (!isValidEmail(email)) {
            setError('r-email', 'r-email-err', 'Enter a valid email address.');
            valid = false;
        } else { setError('r-email', 'r-email-err', ''); }

        if (!password) {
            setError('r-password', 'r-pass-err', 'Password is required.');
            valid = false;
        } else if (password.length < 6) {
            setError('r-password', 'r-pass-err', 'Password must be at least 6 characters.');
            valid = false;
        } else { setError('r-password', 'r-pass-err', ''); }

        if (!confirm) {
            setError('r-confirm', 'r-confirm-err', 'Please confirm your password.');
            valid = false;
        } else if (confirm !== password) {
            setError('r-confirm', 'r-confirm-err', 'Passwords do not match.');
            valid = false;
        } else { setError('r-confirm', 'r-confirm-err', ''); }

        if (valid) {
            showBanner(form, '✅ Account created! (Demo only — no backend connected)');
            form.reset();
            if (bar) { bar.style.width = '0'; }
        }
    });
}

function initNavToggle() {
    const btn = document.getElementById('nav-toggle');
    const ul  = document.querySelector('nav ul');
    if (!btn || !ul) return;

    btn.addEventListener('click', () => {
        ul.classList.toggle('open');
        btn.textContent = ul.classList.contains('open') ? '✕' : '☰';
    });
}

function highlightActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === page) link.classList.add('active');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setGreeting();
    initBioToggle();
    initContactForm();
    initLoginForm();
    initRegisterForm();
    initNavToggle();
    highlightActiveNav();
});