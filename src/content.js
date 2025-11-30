console.log("YouTube Music Minimalist Redesign Loaded");

chrome.storage.sync.get(['enabled', 'theme', 'spacing'], function (data) {
    const html = document.documentElement;

    if (data.enabled !== false) {
        html.classList.add('ytm-minimalist-redesign');

        if (data.theme && data.theme !== 'default') {
            html.classList.add(`ytm-theme-${data.theme}`);
        }

        if (data.spacing) {
            html.classList.add('ytm-spacing-enhanced');
        }
    }
});

const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
        }
    });
});

if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
} else {
    document.addEventListener('DOMContentLoaded', () => {
        observer.observe(document.body, { childList: true, subtree: true });
    });
}