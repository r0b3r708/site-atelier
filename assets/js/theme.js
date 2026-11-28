/* Atelier Corium — Light / Dark Theme Controller (White/Black Handbag Icon) */
(function () {
  const KEY = 'atelier_theme';

  function getTheme() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    return 'light';
  }

  function applyTheme(theme) {
    const clean = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', clean);
    try { localStorage.setItem(KEY, clean); } catch (_) {}
    document.dispatchEvent(new CustomEvent('atelier:themechange', { detail: { theme: clean } }));
  }

  function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    return next;
  }

  applyTheme(getTheme());
  window.AtelierTheme = { getTheme, applyTheme, toggleTheme };
})();
