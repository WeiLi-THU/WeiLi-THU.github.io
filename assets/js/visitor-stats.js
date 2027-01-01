/* Display the historical baseline plus the count recorded after cutover. */
(function () {
  'use strict';
  const count = document.getElementById('vl-visitor-total');
  const stamp = document.getElementById('vl-visitor-updated');
  if (!count || !stamp) return;
  const source = 'https://raw.githubusercontent.com/WeiLi-THU/WeiLi-THU.github.io/master/assets/data/visitor-stats.json';
  fetch(source, {credentials: 'omit', cache: 'no-cache', referrerPolicy: 'no-referrer'})
    .then(function (response) { if (!response.ok) throw new Error('Unavailable'); return response.json(); })
    .then(function (value) {
      if (!Number.isSafeInteger(value.total) || value.total < 572 || value.total !== value.historical + value.observed - value.cutover) throw new Error('Invalid total');
      const updated = new Date(value.updated_at);
      if (Number.isNaN(updated.getTime())) throw new Error('Invalid date');
      count.textContent = new Intl.NumberFormat('en-US').format(value.total);
      stamp.textContent = 'Updated ' + new Intl.DateTimeFormat('en-GB', {dateStyle:'medium', timeZone:'UTC'}).format(updated) + ' (UTC)';
    })
    .catch(function () { /* retain the server-rendered, dated snapshot */ });
}());
