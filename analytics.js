(() => {

  const output = document.getElementById('my-views');
  function render(increment) {
    const page = document.getElementById('sampler').hidden ? 'atlas' : 'chant';
    try {
      const prefix = 'baleines.eu:views:';
      const count = key => Math.max(0, parseInt(localStorage.getItem(prefix + key), 10) || 0);
      if (increment) localStorage.setItem(prefix + page, String(count(page) + 1));
      output.textContent = 'Mes vues sur ce navigateur · Atlas ' + count('atlas') + ' · Chant ' + count('chant');
    } catch {
      output.hidden = true;
    }
  }
  render(true);
  window.addEventListener('sectionchange', () => render(true));
  window.addEventListener('pageshow', () => render(false));
  window.addEventListener('storage', () => render(false));
})();
