(() => {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;

  const updateLabel = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    toggle.textContent = dark ? 'Light mode' : 'Dark mode';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  toggle.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('stanichor-theme', dark ? 'dark' : 'light');
    } catch (error) {
      // The switch still works for this page when storage is unavailable.
    }
    updateLabel();
  });

  updateLabel();
})();
