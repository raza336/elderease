(async () => {

let role = new URLSearchParams(location.search).get('role') === 'senior' ? 'senior' : 'family';
function setRole(r) {
  role = r;
  $$('.choice button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.role === r));
  $('#pinL').classList.toggle('hide', r !== 'family');
  $('#areaL').classList.toggle('hide', r !== 'senior');
  $('#langL').classList.toggle('hide', r !== 'senior');
}
setRole(role);
$$('.choice button').forEach((b) => b.addEventListener('click', () => setRole(b.dataset.role)));

$('#f').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = e.submitter; $('#err').textContent = '';
  const pw = $('#password').value;
  if (pw.length < 8) { $('#err').textContent = 'Password must be at least 8 characters.'; return; }
  if (role === 'family' && !/^\d{4,6}$/.test($('#pin').value)) { $('#err').textContent = 'Approval PIN must be 4 to 6 digits.'; return; }
  btn.disabled = true;
  try {
    const { token, user } = await api('/auth/register', { method: 'POST', body: {
      role, name: $('#name').value, phone: $('#phone').value, password: pw,
      approvalPin: role === 'family' ? $('#pin').value : undefined,
      area: role === 'senior' ? $('#area').value : undefined, lang: $('#lang').value,
    } });
    setToken(token);
    location.href = HOME[user.role] + (user.role === 'family' ? '#family' : '');
  } catch (err) { $('#err').textContent = err.message; btn.disabled = false; }
});
})();
