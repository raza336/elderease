(async () => {

const VIEWS = [['overview', 'Overview', 'grid'], ['requests', 'Requests', 'list'], ['assistants', 'Assistants', 'shield'], ['users', 'Users', 'users'], ['sos', 'SOS', 'sos'], ['billing', 'Billing', 'money'], ['audit', 'Audit log', 'log']];
let me, meta, st = {}, bookings = [], assistants = [], users = [], sos = [], charges = [], audit = [], notes = [];
let filter = 'open', roleFilter = '';

async function load(v) {
  const jobs = [api('/admin/stats').then((r) => { st = r; }), api('/sos').then((r) => { sos = r.sos; })];
  if (['overview', 'requests'].includes(v)) jobs.push(api('/bookings' + (filter === 'open' ? '?scope=open' : '')).then((r) => { bookings = r.bookings; }), api('/admin/assistants').then((r) => { assistants = r.assistants; }));
  if (v === 'overview') jobs.push(api('/notifications').then((r) => { notes = r.notifications; }));
  if (v === 'assistants') jobs.push(api('/admin/assistants').then((r) => { assistants = r.assistants; }));
  if (v === 'users') jobs.push(api('/admin/users' + (roleFilter ? '?role=' + roleFilter : '')).then((r) => { users = r.users; }));
  if (v === 'billing') jobs.push(api('/admin/charges').then((r) => { charges = r.charges; }));
  if (v === 'audit') jobs.push(api('/admin/audit').then((r) => { audit = r.rows; }));
  await Promise.all(jobs);
}
const count = (role) => st.users?.find((u) => u.role === role)?.n || 0;
const activeSos = () => sos.filter((s) => s.status === 'active');
const assignSel = (b) => `<select data-assign="${b.id}" aria-label="Assign"><option value="">${b.assistant ? 'Reassign…' : 'Assign…'}</option><option value="auto">Auto-match</option>${assistants.filter((a) => a.active && a.cnic_status === 'verified').map((a) => `<option value="${a.id}">${esc(a.name)} (${a.open_tasks} open${a.available ? '' : ', unavailable'})</option>`).join('')}</select>`;

function sosList(list) {
  return list.length ? list.map((s) => {
    const map = s.lat != null ? `https://www.google.com/maps?q=${s.lat},${s.lng}` : null;
    return `<div class="item ${s.status === 'active' ? 'sos' : ''}"><div class="top"><b>${esc(s.seniorName)}</b><span class="pill ${s.status === 'active' ? 'bad' : ''}">${esc(s.status)}</span><span class="mute small">${fmtWhen(s.startedAt)}${s.endedAt ? ' – ' + fmtWhen(s.endedAt) : ''}</span></div>
    <span>${esc(s.area || '')} · <a href="${telHref(s.seniorPhone)}">${esc(s.seniorPhone)}</a>${map ? ` · <a href="${map}" target="_blank" rel="noopener">${s.lat.toFixed(5)}, ${s.lng.toFixed(5)}</a> (±${Math.round(s.accuracy || 0)} m, ${fmtWhen(s.locationAt)})` : ' · no location'}</span>
    <span>${s.responder ? `Responder: <b>${esc(s.responder.name)}</b> · <a href="${telHref(s.responder.phone)}">${esc(s.responder.phone)}</a>` : 'No responder yet'}</span>
    ${s.status === 'active' ? `<div class="row"><a class="btn danger" href="tel:1122">Call 1122</a><button class="primary" data-resolve="${s.id}">Mark resolved</button></div>` : ''}</div>`;
  }).join('') : '<p class="empty">No SOS events.</p>';
}

const V = {
  overview: () => `<div class="head"><h1>Operations</h1></div>
    ${activeSos().length ? `<div class="card" style="border:2px solid var(--sos)"><h2 style="color:var(--red)">Active SOS</h2>${sosList(activeSos())}</div>` : ''}
    <div class="kpis"><div class="kpi ${st.sos ? 'alert' : ''}"><b>${st.sos}</b><span>Active SOS</span></div><div class="kpi ${st.unassigned ? 'alert' : 'hl'}"><b>${st.unassigned}</b><span>Need an assistant</span></div><div class="kpi"><b>${st.open}</b><span>Open requests</span></div>
    <div class="kpi"><b>${count('senior')}</b><span>Seniors</span></div><div class="kpi"><b>${count('family')}</b><span>Family members</span></div><div class="kpi"><b>${count('assistant')}</b><span>Assistants</span></div><div class="kpi"><b>${rs(st.due)}</b><span>Unpaid charges</span></div></div>
    <div class="cols"><div class="card"><h2>Need attention</h2>${bookings.filter((b) => b.status === 'pending' || b.callbackRequested).map((b) => `<div class="item hl"><div class="top"><b>#${b.id} ${esc(b.serviceName)} · ${esc(b.senior.name)}</b>${pill(b.status)}${b.callbackRequested ? '<span class="pill bad">Callback</span>' : ''}</div><span class="mute">${fmtDate(b.date)} ${esc(b.time)} · ${esc(b.place)}${b.details ? ' · ' + esc(b.details.slice(0, 100)) : ''}</span>${['pending', 'assigned'].includes(b.status) ? assignSel(b) : ''}</div>`).join('') || '<p class="empty">All requests have an assistant.</p>'}</div>
    <div class="card"><h2>Latest alerts</h2><div class="feed">${notes.slice(0, 10).map((n) => `<div class="al k-${esc(n.kind)}"><time>${fmtWhen(n.created_at)}</time><span><b>${esc(n.title)}</b><br><span class="mute">${esc(n.body)}</span></span></div>`).join('') || '<p class="empty">Nothing yet.</p>'}</div></div></div>`,
  requests: () => `<div class="head"><h1>Requests</h1><select id="bFilter" style="width:auto"><option value="open" ${filter === 'open' ? 'selected' : ''}>Open</option><option value="all" ${filter === 'all' ? 'selected' : ''}>All (latest 500)</option></select></div>
    <div class="card scroll"><table class="stackt"><thead><tr><th>#</th><th>Service</th><th>Senior</th><th>When / where</th><th>Assistant</th><th>Status</th><th></th></tr></thead><tbody>
    ${bookings.map((b) => `<tr><td>${b.id}</td><td><b>${esc(b.serviceName)}</b>${b.details ? `<br><span class="small mute">${esc(b.details.slice(0, 120))}</span>` : ''}</td><td>${esc(b.senior.name)}<br><a class="small" href="${telHref(b.customer.phone)}">${esc(b.customer.phone)}</a></td><td>${fmtDate(b.date)} ${esc(b.time)}<br><span class="small">${esc(b.place)}</span></td>
    <td>${b.assistant ? esc(b.assistant.name) : '—'}</td><td>${pill(b.status)}${b.approval !== 'none' ? `<br><span class="small">approval: ${esc(b.approval)}</span>` : ''}</td>
    <td>${['pending', 'assigned'].includes(b.status) ? assignSel(b) : ''}${['accepted', 'in_progress'].includes(b.status) ? `<button class="ghost" data-complete="${b.id}">Complete</button>` : ''}${['pending', 'assigned', 'accepted'].includes(b.status) ? `<button class="ghost" data-cancel="${b.id}">Cancel</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="7" class="mute">No requests.</td></tr>'}</tbody></table></div>`,
  assistants: () => `<div class="head"><h1>Assistants</h1></div>
    <div class="card scroll"><table class="stackt"><thead><tr><th>Name</th><th>CNIC</th><th>Background</th><th>Skills</th><th>Tasks</th><th>Status</th></tr></thead><tbody>
    ${assistants.map((a) => `<tr><td><b>${esc(a.name)}</b><br><span class="small">${esc(a.phone)} · ★ ${Number(a.rating).toFixed(1)} (${a.rating_count})</span></td>
    <td><select data-field="cnicStatus" data-aid="${a.user_id}">${['pending', 'verified', 'rejected'].map((s) => `<option ${a.cnic_status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
    <td><select data-field="backgroundStatus" data-aid="${a.user_id}">${['pending', 'cleared', 'failed'].map((s) => `<option ${a.background_status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
    <td class="small">${a.skills ? esc(a.skills.split(',').map((k) => meta.services[k]?.en || k).join(', ')) : 'All'}</td><td>${a.open_tasks} open · ${a.done_tasks} done</td>
    <td><button class="ghost" data-avail="${a.user_id}" data-v="${a.available ? 0 : 1}">${a.available ? 'Available' : 'Unavailable'}</button> <button class="ghost" data-active="${a.user_id}" data-v="${a.active ? 0 : 1}">${a.active ? 'Deactivate' : 'Activate'}</button></td></tr>`).join('') || '<tr><td colspan="6" class="mute">No assistants yet.</td></tr>'}</tbody></table></div>
    <form class="card form" id="addAsst" style="max-width:760px"><h2>Add an assistant</h2>
    <div class="row"><label class="grow">Full name<input id="aName" required maxlength="80"></label><label class="grow">Phone<input id="aPhone" type="tel" required></label></div>
    <div class="row"><label class="grow">Area<input id="aArea" maxlength="120"></label><label class="grow">Temporary password <small>share privately; they can change it</small><input id="aPw" minlength="8" required autocomplete="off"></label></div>
    <label>Training<input id="aTrain" maxlength="200" placeholder="e.g. Elder care basics, first aid"></label>
    <div class="row"><label class="grow">CNIC<select id="aCnic"><option>pending</option><option>verified</option></select></label><label class="grow">Background check<select id="aBg"><option>pending</option><option>cleared</option></select></label></div>
    <fieldset style="border:1px solid var(--line);border-radius:12px"><legend>Skills (none ticked = all services)</legend><div class="row">${Object.entries(meta.services).map(([k, s]) => `<label style="flex-direction:row;font-weight:400;align-items:center"><input type="checkbox" value="${k}" style="width:auto;min-height:auto"> ${esc(s.en)}</label>`).join('')}</div></fieldset>
    <button class="primary">Add assistant</button></form>`,
  users: () => `<div class="head"><h1>Users</h1><select id="uFilter" style="width:auto"><option value="">All roles</option>${['senior', 'family', 'assistant', 'admin'].map((r) => `<option ${roleFilter === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
    <div class="card scroll"><table class="stackt"><thead><tr><th>Name</th><th>Role</th><th>Phone</th><th>Joined</th><th></th></tr></thead><tbody>
    ${users.map((u) => `<tr><td><b>${esc(u.name)}</b>${u.active ? '' : ' <span class="pill bad">inactive</span>'}<br><span class="small mute">${esc(u.area || '')}</span></td><td>${esc(u.role)}</td><td>${esc(u.phone)}</td><td>${fmtWhen(u.created_at)}</td>
    <td>${u.id === me.id ? '' : `<button class="ghost" data-active="${u.id}" data-v="${u.active ? 0 : 1}">${u.active ? 'Deactivate' : 'Activate'}</button> <button class="ghost" data-resetpw="${u.id}">Reset password</button>`}</td></tr>`).join('')}</tbody></table></div>`,
  sos: () => `<div class="head"><h1>SOS</h1></div><div class="card">${sosList(sos)}</div>`,
  billing: () => `<div class="head"><h1>Billing</h1></div><div class="card scroll"><p class="mute">Mark charges paid when cash, bank transfer, JazzCash or Easypaisa payments are received.</p><table class="stackt"><thead><tr><th>Date</th><th>Senior</th><th>Item</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
    ${charges.map((c) => `<tr><td>${fmtWhen(c.created_at)}</td><td>${esc(c.senior_name)}</td><td>${esc(c.description)}${c.booking_id ? ` #${c.booking_id}` : ''}</td><td>${rs(c.amount)}</td><td><span class="pill ${c.status === 'due' ? 'wait' : 'ok'}">${esc(c.status)}</span></td>
    <td>${c.status === 'due' ? `<button class="primary" data-charge="${c.id}" data-v="paid">Mark paid</button> <button class="ghost" data-charge="${c.id}" data-v="waived">Waive</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="6" class="mute">No charges.</td></tr>'}</tbody></table></div>`,
  audit: () => `<div class="head"><h1>Audit log</h1></div><div class="card scroll"><table class="stackt"><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Detail</th><th>IP</th></tr></thead><tbody>
    ${audit.map((a) => `<tr><td>${fmtWhen(a.created_at)}</td><td>${esc(a.name || '—')}</td><td>${esc(a.action)}</td><td class="small">${esc(a.detail)}</td><td class="small">${esc(a.ip)}</td></tr>`).join('')}</tbody></table></div>`,
};

async function render(fetch = true) {
  const v = route(VIEWS, 'overview');
  if (fetch) { try { await load(v); } catch (e) { if (e.message !== 'redirect') toast(e.message, true); } }
  const view = shell($('#app'), { title: 'Admin', user: me, views: VIEWS, current: v, counts: { sos: activeSos().length, requests: st.unassigned || 0 } });
  view.innerHTML = V[v]();
  document.title = `${activeSos().length ? 'SOS! ' : ''}ElderEase admin`;
}

document.addEventListener('change', (e) => {
  const el = e.target, d = el.dataset;
  if (el.id === 'bFilter') { filter = el.value; return render(); }
  if (el.id === 'uFilter') { roleFilter = el.value; return render(); }
  if (d.assign !== undefined && el.value) return busy(el, async () => { await api(`/admin/bookings/${d.assign}/assign`, { method: 'POST', body: { assistantId: el.value === 'auto' ? null : Number(el.value) } }); toast('Assigned.'); await render(); });
  if (d.field) return busy(el, async () => { await api('/admin/assistants/' + d.aid, { method: 'PATCH', body: { [d.field]: el.value } }); toast('Saved.'); await render(); });
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.avail) return busy(b, async () => { await api('/admin/assistants/' + d.avail, { method: 'PATCH', body: { available: d.v === '1' } }); await render(); });
  if (d.active) { if (d.v === '0' && !confirm('Deactivate this account? They will be signed out.')) return; return busy(b, async () => { await api('/admin/users/' + d.active, { method: 'PATCH', body: { active: d.v === '1' } }); await render(); }); }
  if (d.resetpw) { const pw = prompt('New temporary password (at least 8 characters):'); if (!pw) return; return busy(b, async () => { await api(`/admin/users/${d.resetpw}/password`, { method: 'POST', body: { password: pw } }); toast('Password reset. Share it privately.'); }); }
  if (d.charge) return busy(b, async () => { await api('/admin/charges/' + d.charge, { method: 'PATCH', body: { status: d.v } }); await render(); });
  if (d.resolve) { if (!confirm('Mark this SOS resolved? Only when the person is safe.')) return; return busy(b, async () => { await api(`/sos/${d.resolve}/resolve`, { method: 'POST' }); await render(); }); }
  if (d.cancel) { if (!confirm('Cancel this request?')) return; return busy(b, async () => { await api(`/bookings/${d.cancel}/cancel`, { method: 'POST' }); await render(); }); }
  if (d.complete) { const s = prompt('Completion summary for the family:'); if (s === null) return; return busy(b, async () => { await api(`/bookings/${d.complete}/complete`, { method: 'POST', body: { summary: s } }); await render(); }); }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'addAsst') return busy(e.submitter, async () => {
    await api('/admin/assistants', { method: 'POST', body: { name: $('#aName').value, phone: $('#aPhone').value, area: $('#aArea').value, password: $('#aPw').value, training: $('#aTrain').value, cnicStatus: $('#aCnic').value, backgroundStatus: $('#aBg').value, skills: [...f.querySelectorAll('fieldset input:checked')].map((c) => c.value) } });
    toast('Assistant added. Share their phone number and temporary password privately.');
    await render();
  });
});
addEventListener('hashchange', () => render());

try {
  [me, meta] = await Promise.all([requireRole('admin'), api('/meta')]);
  await render();
  live((ev, d) => { if (ev === 'notification') toast(d.title, d.kind === 'sos' || d.kind === 'unassigned'); if (!editing()) render(); });
} catch (e) { if (e.message !== 'redirect') $('#app').innerHTML = `<p class="err" style="padding:24px">${esc(e.message)}</p>`; }
})();
