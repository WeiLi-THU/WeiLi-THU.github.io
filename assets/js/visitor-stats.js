/* Render verified country-level aggregates on the local outline map. */
(function () {
  'use strict';
  const count = document.getElementById('vl-visitor-total');
  const stamp = document.getElementById('vl-visitor-updated');
  const markers = document.getElementById('vl-visitor-markers');
  const summary = document.getElementById('vl-map-summary');
  if (!count || !stamp || !markers || !summary) return;
  const source = 'https://raw.githubusercontent.com/WeiLi-THU/WeiLi-THU.github.io/master/assets/data/visitor-stats.json';
  const fetchJSON = (url) => fetch(url, {credentials: 'omit', cache: 'no-cache', referrerPolicy: 'no-referrer'}).then(response => {
    if (!response.ok) throw new Error('Unavailable');
    return response.json();
  });
  const ns = 'http://www.w3.org/2000/svg';
  const fmt = new Intl.NumberFormat('en-US');
  Promise.all([fetchJSON(source).catch(() => fetchJSON('/assets/data/visitor-stats.json')), fetchJSON('/assets/data/map-positions.json')])
    .then(([value, positions]) => {
      if (!Number.isSafeInteger(value.total) || value.total < 572 || value.total !== value.historical + value.observed - value.cutover ||
          !value.countries || !Number.isSafeInteger(value.regions)) throw new Error('Invalid statistics');
      const updated = new Date(value.updated_at);
      if (Number.isNaN(updated.getTime())) throw new Error('Invalid date');
      const fragment = document.createDocumentFragment();
      const known = Object.entries(value.countries).filter(([code, n]) =>
        positions[code] && Number.isSafeInteger(n) && n > 0);
      known.sort((a,b) => b[1]-a[1]).forEach(([code,n]) => {
        const p = positions[code];
        if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return;
        const marker = document.createElementNS(ns,'circle');
        marker.setAttribute('cx',p.x);
        marker.setAttribute('cy',p.y);
        marker.setAttribute('r',Math.min(13,3.8+Math.log2(n+1)*1.65));
        marker.setAttribute('class','vl-vis-map-marker');
        const title = document.createElementNS(ns,'title');
        title.textContent = p.name + ': ' + fmt.format(n) + ' visits';
        marker.appendChild(title);
        fragment.appendChild(marker);
      });
      markers.replaceChildren(fragment);
      count.textContent = fmt.format(value.total);
      stamp.textContent = 'Updated ' + new Intl.DateTimeFormat('en-GB', {dateStyle:'medium', timeZone:'UTC'}).format(updated) + ' (UTC)';
      summary.textContent = fmt.format(value.regions) + (value.regions === 1 ? ' country or region' : ' countries or regions') +
        ' · ' + fmt.format(value.observed) + ' tracked visits';
      if (known.length < Object.keys(value.countries).length) summary.textContent += ' · some locations unavailable';
    }).catch(() => { /* keep the last server-rendered snapshot */ });
}());
