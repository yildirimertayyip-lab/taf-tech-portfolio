(() => {
  const endpoint = 'https://ha74z7h2e7.execute-api.eu-north-1.amazonaws.com/visits';
  const localHosts = new Set(['localhost', '127.0.0.1', '::1']);

  if (window.location.protocol !== 'https:' || localHosts.has(window.location.hostname)) return;

  fetch(endpoint, {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true
  }).catch(() => {
    // Visit tracking is optional; a network failure must not affect the page.
  });
})();
