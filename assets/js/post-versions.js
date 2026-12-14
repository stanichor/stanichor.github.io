(() => {
  const picker = document.querySelector('.post-versions');
  const title = document.getElementById('version-title');
  const buttons = picker.querySelectorAll('button[aria-controls]');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      for (const option of buttons) {
        const selected = option === button;
        option.setAttribute('aria-pressed', String(selected));
        document.getElementById(option.getAttribute('aria-controls')).hidden = !selected;
      }
      title.textContent = button.dataset.title;
    });
  }
  picker.hidden = false;
})();
