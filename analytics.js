(() => {
  // Public token from Cloudflare Web Analytics (data-cf-beacon), never an API key.
  const cloudflareToken = 'f51234ada3114c2a8331f28dba3ab779';
  const page = document.currentScript.dataset.page;
  const output = document.getElementById('my-views');
  function render(increment) {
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
  window.addEventListener('pageshow', () => render(false));
  window.addEventListener('storage', () => render(false));
  if (!cloudflareToken || !['pmalhaire.github.io', 'baleines.eu', 'www.baleines.eu'].includes(location.hostname)) return;
  const beacon = document.createElement('script');
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: cloudflareToken });
  beacon.async = true;
  document.body.appendChild(beacon);
})();
