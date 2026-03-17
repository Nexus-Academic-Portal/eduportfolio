const OAUTH_CONFIG = {
    google: {
        clientId: '285386759579-r38ere0k9jclskhqe73pgeha0anehnm2.apps.googleusercontent.com',
        redirectUri: window.location.origin + '/login.html',
    },
    github: {
        clientId: 'Ov23liZqQVk14CjuPMxB',
        redirectUri: window.location.origin + '/login.html',
    }
};

function initGoogleOAuth() {
    const btns = document.querySelectorAll('.oauth-google');
    if (!btns.length) return;t
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    script.onload = () => {
        google.accounts.id.initialize({
            client_id: OAUTH_CONFIG.google.clientId,
            callback: handleGoogleResponse,
            ux_mode: 'popup',
        });

        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                google.accounts.id.prompt();
            });
        });
    };
}

function handleGoogleResponse(response) {
    const payload = JSON.parse(atob(response.credential.split('.')[1]));
    console.log('Google user:', payload.name, payload.email);
    showOAuthSuccess(`✅ Signed in with Google as ${payload.name}`);
}

function initGitHubOAuth() {
    const btns = document.querySelectorAll('.oauth-github');
    if (!btns.length) return;

    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');

    if (code && state && sessionStorage.getItem('gh_oauth_state') === state) {
        sessionStorage.removeItem('gh_oauth_state');
        console.log('GitHub OAuth code received:', code);
        showOAuthSuccess('✅ Signed in with GitHub! (Exchange code on backend)');
        window.history.replaceState({}, '', window.location.pathname);
        return;
    }

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            const state = crypto.randomUUID();
            sessionStorage.setItem('gh_oauth_state', state);
            const url = `https://github.com/login/oauth/authorize?client_id=${OAUTH_CONFIG.github.clientId}&redirect_uri=${encodeURIComponent(OAUTH_CONFIG.github.redirectUri)}&scope=user:email&state=${state}`;
            window.location.href = url;
        });
    });
}

function showOAuthSuccess(message) {
    const form = document.querySelector('#login-form, #register-form');
    if (!form) return;
    if (typeof showBanner === 'function') {
        showBanner(form, message);
    } else {
        alert(message);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initGoogleOAuth();
    initGitHubOAuth();
});
