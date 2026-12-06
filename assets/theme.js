/**
 * Light / Dark theme preference helper for Puckmetrics.
 * Persists explicit user choice and notifies canvas charts on change.
 */
(function () {
  const STORAGE_KEY = 'puckmetrics-theme';
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function resolveTheme(pref) {
    if (pref === 'dark' || pref === 'light') return pref;
    return media && media.matches ? 'dark' : 'light';
  }

  function applyTheme(pref) {
    if (pref === 'dark' || pref === 'light') {
      root.setAttribute('data-theme', pref);
    } else {
      root.removeAttribute('data-theme');
    }
    const effective = resolveTheme(pref);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(effective === 'dark'));
      btn.textContent = effective === 'dark' ? 'Ice Light' : 'Rink Dark';
      btn.dataset.mode = effective;
    }
    window.dispatchEvent(new CustomEvent('puckmetrics:themechange', { detail: { theme: effective } }));
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(localStorage.getItem(STORAGE_KEY));
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = resolveTheme(localStorage.getItem(STORAGE_KEY));
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
      });
    }
  });
})();
