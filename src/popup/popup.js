document.addEventListener('DOMContentLoaded', function () {
    const toggleRedesign = document.getElementById('toggleRedesign');
    const themeSelect = document.getElementById('themeSelect');
    const toggleSpacing = document.getElementById('toggleSpacing');

    chrome.storage.sync.get(['enabled', 'theme', 'spacing'], function (data) {
        toggleRedesign.checked = data.enabled !== false;
        themeSelect.value = data.theme || 'default';
        toggleSpacing.checked = data.spacing === true;
    });

    function updateSettings() {
        const settings = {
            enabled: toggleRedesign.checked,
            theme: themeSelect.value,
            spacing: toggleSpacing.checked
        };

        chrome.storage.sync.set(settings, function () {
            console.log('Settings saved:', settings);
        });

        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
            if (tabs[0]) {
                chrome.scripting.executeScript({
                    target: { tabId: tabs[0].id },
                    func: (settings) => {
                        const html = document.documentElement;

                        if (settings.enabled) {
                            html.classList.add('ytm-minimalist-redesign');
                        } else {
                            html.classList.remove('ytm-minimalist-redesign');
                        }

                        html.classList.forEach(cls => {
                            if (cls.startsWith('ytm-theme-')) {
                                html.classList.remove(cls);
                            }
                        });
                        if (settings.enabled && settings.theme !== 'default') {
                            html.classList.add(`ytm-theme-${settings.theme}`);
                        }

                        if (settings.enabled && settings.spacing) {
                            html.classList.add('ytm-spacing-enhanced');
                        } else {
                            html.classList.remove('ytm-spacing-enhanced');
                        }
                    },
                    args: [settings]
                });
            }
        });
    }

    toggleRedesign.addEventListener('change', updateSettings);
    themeSelect.addEventListener('change', updateSettings);
    toggleSpacing.addEventListener('change', updateSettings);
});