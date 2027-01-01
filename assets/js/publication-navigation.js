/* Reveal secondary papers before native fragment navigation. */
(function () {
  'use strict';
  const details = document.getElementById('further-work');
  if (!details) return;
  function reveal(hash, scroll) {
    if (!hash || hash.charAt(0) !== '#') return;
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch (_) { return; }
    const target = document.getElementById(id);
    if (!target || target === details || !details.contains(target)) return;
    if (!details.open) {
      details.open = true;
      if (scroll) requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
    }
  }
  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search) {
      reveal(url.hash, false);
    }
  });
  window.addEventListener('hashchange', () => reveal(location.hash, true));
  reveal(location.hash, true);
}());
