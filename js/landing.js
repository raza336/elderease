(async () => {

api('/meta').then(({ services }) => {
  document.getElementById('svcs').innerHTML = Object.entries(services).map(([k, s]) => `<div>${ico(k)}${esc(s.en)}</div>`).join('');
}).catch(() => {});
})();
