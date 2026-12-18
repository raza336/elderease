(async () => {

const VIEWS = [['inbox', 'Task inbox', 'inbox'], ['active', 'Active tasks', 'check'], ['sos', 'SOS alerts', 'sos'], ['earnings', 'Earnings', 'money'], ['profile', 'My profile', 'shield']];
let me, tasks = [], sos = [], earn = [];

async function load() {
  const [b, s, e, m] = await Promise.all([api('/bookings'), api('/sos'), api('/assistant/earnings'), api('/me')]);
  tasks = b.bookings; sos = s.sos; earn = e.rows; me = m.user;
}
const inbox = () => tasks.filter((t) => t.status === 'assigned');
const active = () => tasks.filter((t) => ['accepted', 'in_progress'].includes(t.status));
const activeSos = () => sos.filter((s) => s.status === 'active');

function card(t, actions) {
  return `<div class="item ${t.status === 'assigned' ? 'hl' : ''}">
  <div class="top">${ico(t.service)}<b>${esc(t.serviceName)}</b>${pill(t.status)}${t.approval === 'pending' ? '<span class="pill wait">Awaiting family approval</span>' : t.approval === 'approved' ? '<span class="pill ok">Family approved</span>' : ''}${t.callbackRequested ? '<span class="pill bad">Call back requested</span>' : ''}</div>
  <span><b>${esc(t.customer.firstName)}</b> · ${fmtDate(t.date)}${t.time ? ' ' + esc(t.time) : ''} · ${esc(t.place)}</span>
  ${t.details ? `<div class="item" style="background:var(--soft);border:0"><span class="small mute">${t.service === 'custom' ? 'Special request — call to confirm details and price' : 'Notes from the customer'}</span>${esc(t.details)}</div>` : ''}
  <span class="mute small">Area: ${esc(t.customer.area || '—')} · Pay ${t.pay ? rs(t.pay) : 'agreed on call'} · requested ${fmtWhen(t.createdAt)}</span>
  ${t.customer.phone ? `<a class="btn ghost" href="${telHref(t.customer.phone)}" style="align-self:flex-start">${ico('phone')}Call ${esc(t.customer.firstName)} · ${esc(t.customer.phone)}</a>` : ''}
  <div class="row">${actions}</div></div>`;
}

const V = {
  inbox: () => `<div class="head"><h1>Task inbox</h1><span class="pill">${inbox().length} new</span>${availToggle()}</div>
    ${activeSos().length ? `<a class="sosbox" href="#sos" style="text-decoration:none"><b>${activeSos().length} SOS alert${activeSos().length > 1 ? 's' : ''} nearby — open SOS alerts</b></a>` : ''}
    ${inbox().length ? inbox().map((t) => card(t, `<button class="primary" data-act="accept" data-id="${t.id}">Accept</button><button class="ghost" data-act="decline" data-id="${t.id}">Decline</button>`)).join('') : '<div class="card"><p class="empty">No new requests. New tasks appear here instantly.</p></div>'}`,
  active: () => `<div class="head"><h1>Active tasks</h1></div>
    ${active().length ? active().map((t) => card(t, t.status === 'accepted'
      ? `<button class="primary" data-act="start" data-id="${t.id}" ${t.approval === 'pending' ? 'disabled title="Waiting for family approval"' : ''}>Start task</button>`
      : `<form class="form grow" data-complete="${t.id}"><label>Summary for the family<textarea required maxlength="1000" placeholder="What was done, anything they should know (next appointment, receipts, medicines bought)…"></textarea></label><button class="primary">Mark done & notify family</button></form>`)).join('') : '<div class="card"><p class="empty">Nothing active. Accept a task from your inbox.</p></div>'}
    <p class="mute small">You only see what each task needs. The customer's phone number appears after you accept, so you can call to confirm.</p>`,
  sos: () => `<div class="head"><h1>SOS alerts</h1></div>
    ${sos.length ? sos.map((s) => {
      const map = s.lat != null ? `https://www.google.com/maps?q=${s.lat},${s.lng}` : null;
      const mine = s.responder?.id === me.id;
      return `<div class="item ${s.status === 'active' ? 'sos' : ''}"><div class="top"><b>${esc(s.seniorName)}</b><span class="pill ${s.status === 'active' ? 'bad' : ''}">${esc(s.status)}</span><span class="mute small">${fmtWhen(s.startedAt)}</span></div>
      <span>${esc(s.area || '')} · <a href="${telHref(s.seniorPhone)}">${esc(s.seniorPhone)}</a>${map ? ` · <a href="${map}" target="_blank" rel="noopener">Location (±${Math.round(s.accuracy || 0)} m)</a>` : ' · no location yet'}</span>
      ${s.responder ? `<span>Responder: <b>${esc(s.responder.name)}</b></span>` : ''}
      ${s.status === 'active' ? `<div class="row">${!s.responder ? `<button class="danger" data-respond="${s.id}">I'm going</button>` : ''}${mine ? `<button class="primary" data-resolve="${s.id}">Resolved — they are safe</button>` : ''}<a class="btn ghost" href="tel:1122">Call 1122</a></div>` : ''}</div>`;
    }).join('') : '<div class="card"><p class="empty">No SOS alerts.</p></div>'}`,
  earnings: () => {
    const total = earn.reduce((s, r) => s + r.assistant_pay, 0);
    const month = new Date().toISOString().slice(0, 7);
    const mtotal = earn.filter((r) => (r.completed_at || '').startsWith(month)).reduce((s, r) => s + r.assistant_pay, 0);
    const up = tasks.filter((t) => ['assigned', 'accepted', 'in_progress'].includes(t.status));
    return `<div class="head"><h1>Earnings & schedule</h1></div>
    <div class="kpis"><div class="kpi hl"><b>${rs(mtotal)}</b><span>This month</span></div><div class="kpi"><b>${rs(total)}</b><span>All time</span></div><div class="kpi"><b>${earn.length}</b><span>Tasks completed</span></div><div class="kpi"><b>★ ${Number(me.profile.rating).toFixed(1)}</b><span>${me.profile.rating_count} ratings</span></div></div>
    <div class="cols"><div class="card"><h2>Completed</h2><div class="scroll"><table class="stackt"><thead><tr><th>Done</th><th>Task</th><th>Pay</th></tr></thead><tbody>${earn.length ? earn.map((r) => `<tr><td>${fmtWhen(r.completed_at)}</td><td>${esc(r.serviceName)}</td><td>${rs(r.assistant_pay)}</td></tr>`).join('') : '<tr><td colspan="3" class="mute">None yet</td></tr>'}</tbody></table></div></div>
    <div class="card"><h2>Schedule</h2>${up.length ? up.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((t) => `<div class="item"><b>${fmtDate(t.date)} ${esc(t.time)} · ${esc(t.serviceName)}</b><span class="mute">${esc(t.place)} · ${pill(t.status)}</span></div>`).join('') : '<p class="empty">Nothing scheduled.</p>'}</div></div>`;
  },
  profile: () => {
    const p = me.profile;
    const ok = p.cnic_status === 'verified' && p.background_status === 'cleared';
    return `<div class="head"><h1>My profile</h1></div><div class="cols"><div class="card">
    <div class="row"><span class="ava" style="width:64px;height:64px;font-size:24px">${esc(me.name.slice(0, 1))}</span><div><h2>${esc(me.name)}</h2>${ok ? `<span class="badge">${ico('check')}Verified assistant</span>` : '<span class="pill wait">Verification in progress</span>'}</div></div>
    <table><tbody><tr><th>Phone</th><td>${esc(me.phone)}</td></tr><tr><th>CNIC (NADRA)</th><td>${esc(p.cnic_status)}</td></tr><tr><th>Background check</th><td>${esc(p.background_status)}${p.background_checked_at ? ' · ' + fmtWhen(p.background_checked_at) : ''}</td></tr>
    <tr><th>Training</th><td>${esc(p.training || '—')}</td></tr><tr><th>Skills</th><td>${esc(p.skills || 'All services')}</td></tr><tr><th>Rating</th><td>★ ${Number(p.rating).toFixed(1)} (${p.rating_count})</td></tr></tbody></table>
    <p class="mute small">Customers see your name, verification badge and rating. ${ok ? '' : 'You get tasks once the ElderEase team has verified your ID and background check.'}</p></div>
    <form class="card form" id="pwForm"><h2>Change password</h2><label>Current password<input type="password" id="pwCur" autocomplete="current-password" required></label><label>New password<input type="password" id="pwNew" minlength="8" autocomplete="new-password" required></label><button class="primary">Save</button></form></div>`;
  },
};
const availToggle = () => `<button class="${me.profile.available ? 'primary' : 'ghost'}" id="avail">${me.profile.available ? 'Available for tasks' : 'Not available'}</button>`;

function render() {
  const v = route(VIEWS, 'inbox');
  const view = shell($('#app'), { title: 'Assistant', user: me, views: VIEWS, current: v, counts: { inbox: inbox().length, active: active().length, sos: activeSos().length ? activeSos().length : 0 } });
  view.innerHTML = V[v]();
  document.title = `${inbox().length ? `(${inbox().length}) ` : ''}ElderEase assistant`;
}
async function refresh(isLive = false) { try { await load(); if (!(isLive && editing())) render(); } catch (e) { if (e.message !== 'redirect') toast(e.message, true); } }

document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.act) return busy(b, async () => { await api(`/bookings/${d.id}/${d.act}`, { method: 'POST' }); toast({ accept: 'Accepted. The customer and family can see it. Call to confirm.', decline: 'Declined. It goes to another assistant.', start: 'Task started.' }[d.act]); if (d.act === 'accept') location.hash = 'active'; await refresh(); });
  if (d.respond) return busy(b, async () => { await api(`/sos/${d.respond}/respond`, { method: 'POST' }); toast('Family and the team know you are on the way.'); await refresh(); });
  if (d.resolve) { if (!confirm('Is the person safe now?')) return; return busy(b, async () => { await api(`/sos/${d.resolve}/resolve`, { method: 'POST' }); await refresh(); }); }
  if (b.id === 'avail') return busy(b, async () => { me = (await api('/assistant/availability', { method: 'PATCH', body: { available: !me.profile.available } })).user; render(); });
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, btn = e.submitter;
  if (f.dataset.complete) return busy(btn, async () => { await api(`/bookings/${f.dataset.complete}/complete`, { method: 'POST', body: { summary: f.querySelector('textarea').value } }); toast('Done. The family has your summary.'); await refresh(); });
  if (f.id === 'pwForm') return busy(btn, async () => { await api('/me/password', { method: 'POST', body: { current: $('#pwCur').value, password: $('#pwNew').value } }); toast('Password changed.'); f.reset(); });
});
addEventListener('hashchange', render);

try {
  me = await requireRole('assistant');
  await load();
  render();
  live((ev, d) => { if (ev === 'notification') toast(d.title, d.kind === 'sos'); refresh(true); });
} catch (e) { if (e.message !== 'redirect') $('#app').innerHTML = `<p class="err" style="padding:24px">${esc(e.message)}</p>`; }
})();
