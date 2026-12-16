/* Theme switch for the static inner pages. The homepage uses site.js. */
(() => {
  const toggle = document.getElementById('theme-toggle');
  const color = document.getElementById('theme-color');
  const root = document.documentElement;
  if (!toggle) return;
  const sync = () => {
    const light = root.classList.contains('site-white');
    const label = `Switch to ${light ? 'dark' : 'light'} theme`;
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    if (color) color.content = light ? '#ffffff' : '#141414';
  };
  toggle.addEventListener('click', () => {
    const light = root.classList.toggle('site-white');
    try { localStorage.setItem('zentex-theme', light ? 'light' : 'dark'); } catch { /* optional persistence */ }
    sync();
  });
  sync();
  toggle.hidden = false;
})();
