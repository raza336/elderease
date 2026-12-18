(async () => {
const next = new URLSearchParams(location.search).get('next');
const goTo = (role) => { const home = HOME[role]; location.href = next && next.startsWith(home) ? next : home; };

// Server address: prefilled from js/config.js, can be changed here (saved in this browser).
$('#server').value = apiBase();
$('#serverBox').open = false;
async function check() {
  $('#serverState').textContent = 'Checking…';
  try { await api('/health'); $('#serverState').textContent = '✓ Connected'; $('#serverState').className = 'ok-t'; return true; }
  catch { $('#serverState').textContent = '✗ Cannot reach this address. Is the backend running?'; $('#serverState').className = 'err'; $('#serverBox').open = true; return false; }
}
$('#serverSave').addEventListener('click', () => { setApiBase($('#server').value || null); $('#server').value = apiBase(); check(); });

// Already signed in? Go straight to the right app.
if (getToken() && await check()) {
  try { const { user } = await api('/me'); return goTo(user.role); } catch { setToken(null); }
} else check();

$('#f').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = e.submitter; btn.disabled = true; $('#err').textContent = '';
  try {
    const { token, user } = await api('/auth/login', { method: 'POST', body: { phone: $('#phone').value, password: $('#password').value } });
    setToken(token);
    goTo(user.role);
  } catch (err) { $('#err').textContent = err.message; btn.disabled = false; }
});
})();
