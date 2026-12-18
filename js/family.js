(async () => {

const VIEWS = [['overview', 'Overview', 'grid'], ['approvals', 'Approvals', 'shield'], ['alerts', 'Alerts', 'bell'], ['requests', 'Requests', 'list'],
  ['book', 'Book for them', 'check'], ['reminders', 'Reminders', 'clock'], ['billing', 'Billing', 'money'], ['family', 'Linked parents', 'users'], ['settings', 'Settings', 'cog']];
let me, meta, sid = null, data = null, notes = [], unread = 0;

const senior = () => me.seniors.find((s) => s.id === sid);
function pickSenior() {
  let saved = null;
  try { saved = Number(localStorage.getItem('ee-senior')); } catch { /* */ }
  sid = me.seniors.find((s) => s.id === saved)?.id ?? me.seniors[0]?.id ?? null;
}
async function load() {
  const n = await api('/notifications' + (sid ? `?seniorId=${sid}` : ''));
  notes = n.notifications; unread = n.unread;
  data = sid ? await api('/family/overview?seniorId=' + sid) : null;
}

const approvalsList = () => {
  const p = data.bookings.filter((b) => b.approval === 'pending' && b.status !== 'cancelled');
  return p.length ? p.map((b) => `<div class="item hl"><div class="top">${ico(b.service)}<b>${esc(b.serviceName)}</b><span class="pill wait">Needs you</span></div>
    <span>${fmtDate(b.date)}${b.time ? ' ' + esc(b.time) : ''} · ${esc(b.place)}${b.assistant ? ` · helper ${esc(b.assistant.name)}${b.assistant.verified ? ' (verified)' : ''}` : ''}</span>${b.details ? `<span class="mute">${esc(b.details)}</span>` : ''}
    <form class="row" data-approve="${b.id}"><input type="password" inputmode="numeric" maxlength="6" placeholder="Approval PIN" aria-label="Your approval PIN" style="max-width:170px" required><button class="primary">Approve</button><button type="button" class="danger" data-decline="${b.id}">Decline</button></form>
    <span class="mute small">Use your own ElderEase approval PIN. Never share bank PINs or passwords with anyone.</span></div>`).join('')
    : '<p class="empty">Nothing waiting. Sensitive tasks such as Banking Assistance appear here for your approval.</p>';
};
const feed = (list) => list.length ? `<div class="feed">${list.map((n) => `<div class="al k-${esc(n.kind)} ${n.read_at ? '' : 'unread'}"><time>${fmtWhen(n.created_at)}</time><span><b>${esc(n.title)}</b>${n.body ? `<br><span class="mute">${esc(n.body)}</span>` : ''}</span></div>`).join('')}</div>` : '<p class="empty">No alerts yet.</p>';
function sosCard() {
  const s = data.sos;
  if (!s) return '';
  const map = s.lat != null ? `https://www.google.com/maps?q=${s.lat},${s.lng}` : null;
  if (s.status === 'active') return `<div class="sosbox"><div class="row"><h2 class="grow">SOS active — ${esc(s.seniorName)}</h2><span class="pill bad" style="background:#fff;color:var(--sos)">Since ${fmtWhen(s.startedAt)}</span></div>
    ${map ? `<p>Live location: <b>${s.lat.toFixed(5)}, ${s.lng.toFixed(5)}</b> (±${Math.round(s.accuracy || 0)} m), updated ${fmtWhen(s.locationAt)} · <a href="${map}" target="_blank" rel="noopener">Open in Google Maps</a></p>` : '<p>Waiting for their phone to share location…</p>'}
    <p>${s.responder ? `${esc(s.responder.name)} is on the way · <a href="${telHref(s.responder.phone)}">${esc(s.responder.phone)}</a>` : 'Nearby assistants and the ElderEase team have been alerted.'}</p>
    <div class="row"><a class="btn" style="background:#fff;color:var(--sos)" href="${telHref(s.seniorPhone)}">${ico('phone')}Call ${esc(s.seniorName.split(' ')[0])}</a><a class="btn" style="background:#ffffff26;color:#fff" href="tel:1122">Call Rescue 1122</a><button id="resolveSos" data-id="${s.id}">Mark as resolved</button></div></div>`;
  return `<div class="item"><div class="top"><b>Last SOS: ${s.status === 'cancelled' ? 'cancelled by ' + esc(s.seniorName.split(' ')[0]) + ' (false alarm)' : 'resolved'}</b><span class="pill">${fmtWhen(s.startedAt)} – ${fmtWhen(s.endedAt)}</span></div><span class="mute">Kept here so an SOS is never hidden.</span></div>`;
}

const V = {
  overview() {
    const open = data.bookings.filter((b) => ['pending', 'assigned', 'accepted', 'in_progress'].includes(b.status));
    const due = data.charges.filter((c) => c.status === 'due').reduce((s, c) => s + c.amount, 0);
    const pend = data.bookings.filter((b) => b.approval === 'pending' && b.status !== 'cancelled').length;
    return `<div class="head"><h1>${esc(senior().name)}</h1>${seniorSelect()}</div>${sosCard()}
    <div class="kpis"><div class="kpi hl"><b>${open.length}</b><span>Open requests</span></div><div class="kpi ${pend ? 'alert' : ''}"><b>${pend}</b><span>Waiting for your approval</span></div>
    <div class="kpi"><b>${data.bookings.filter((b) => b.status === 'completed').length}</b><span>Completed</span></div><div class="kpi"><b>${rs(due)}</b><span>Due to pay</span></div></div>
    <div class="cols"><div class="card"><h2>Latest alerts</h2>${feed(notes.slice(0, 8))}<a href="#alerts">All alerts →</a></div>
    <div class="stack">${pend ? `<div class="card"><h2>Approvals</h2>${approvalsList()}</div>` : ''}
    <div class="card"><h2>Happening now</h2>${open.length ? open.map((b) => `<div class="item"><div class="top">${ico(b.service)}<b>${esc(b.serviceName)}</b>${pill(b.status)}</div><span class="mute">${fmtDate(b.date)}${b.time ? ' ' + esc(b.time) : ''} · ${esc(b.place)}${b.assistant ? ' · ' + esc(b.assistant.name) : ''}</span>${b.assistant?.phone ? `<a href="${telHref(b.assistant.phone)}">${ico('phone', 'style="width:16px;height:16px"')} ${esc(b.assistant.phone)}</a>` : ''}</div>`).join('') : '<p class="empty">Nothing in progress.</p>'}</div>
    <div class="card"><h2>Next reminder</h2>${data.next ? `<div class="item"><b>${esc(data.next.title)} · ${esc(data.next.time)}</b><span class="mute">${esc(data.next.dose || '')} ${data.next.when === 'today' ? 'today' : esc(data.next.when)}</span></div>` : '<p class="empty">No reminders set. <a href="#reminders">Add one</a></p>'}</div></div></div>`;
  },
  approvals: () => `<div class="head"><h1>Approvals</h1>${seniorSelect()}</div><div class="card">${approvalsList()}</div>`,
  alerts: () => `<div class="head"><h1>Alerts</h1>${seniorSelect()}<button id="markRead">Mark all read</button></div>${sosCard()}<div class="card">${feed(notes)}</div>`,
  requests: () => `<div class="head"><h1>Requests</h1>${seniorSelect()}<a class="btn primary" href="#book">Book for ${esc(senior().name.split(' ')[0])}</a></div>
    <div class="card scroll"><table class="stackt"><thead><tr><th>Service</th><th>When</th><th>Where</th><th>Helper</th><th>Status</th><th></th></tr></thead><tbody>
    ${data.bookings.length ? data.bookings.map((b) => `<tr><td><b>${esc(b.serviceName)}</b>${b.details ? `<br><span class="mute small">${esc(b.details.slice(0, 80))}</span>` : ''}${b.summary ? `<br><span class="small">Summary: ${esc(b.summary.replace(' [rated]', ''))}</span>` : ''}</td><td>${fmtDate(b.date)} ${esc(b.time)}</td><td>${esc(b.place)}</td><td>${b.assistant ? esc(b.assistant.name) : '—'}</td><td>${pill(b.status)}${b.approval === 'pending' ? ' <span class="pill wait">Approval</span>' : ''}</td>
    <td>${['pending', 'assigned', 'accepted'].includes(b.status) ? `<button class="ghost" data-cancel="${b.id}">Cancel</button>` : ''}</td></tr>`).join('') : '<tr><td colspan="6" class="mute">No requests yet.</td></tr>'}</tbody></table></div>`,
  book: () => `<div class="head"><h1>Book for ${esc(senior().name.split(' ')[0])}</h1>${seniorSelect()}</div>
    <form class="card form" id="bookForm" style="max-width:640px">
    <label>Service<select id="bSvc">${Object.entries(meta.services).map(([k, s]) => `<option value="${k}">${esc(s.en)}${s.price ? ' · ' + rs(s.price) : ''}</option>`).join('')}</select></label>
    <div class="row"><label class="grow">Date<input type="date" id="bDate" min="${localDate()}" value="${localDate()}" required></label><label class="grow">Time <small>optional</small><input type="time" id="bTime"></label></div>
    <label>Place<input id="bPlace" value="${esc(senior().area || '')}" maxlength="160"></label>
    <label>Details for the helper <small>required for Special Request</small><textarea id="bDetails" maxlength="1000"></textarea></label>
    <button class="primary">Book now</button></form>`,
  reminders: () => `<div class="head"><h1>Reminders</h1>${seniorSelect()}</div>
    <div class="cols"><div class="card"><h2>Active</h2>${data.reminders.length ? data.reminders.map((r) => `<div class="item"><div class="top">${ico(r.kind === 'medicine' ? 'meds' : 'clock')}<b>${esc(r.title)}${r.dose ? ' · ' + esc(r.dose) : ''}</b><span class="pill">${esc(r.time)} ${r.date ? fmtDate(r.date) : 'daily'}</span><button class="ghost" data-delrem="${r.id}">Remove</button></div></div>`).join('') : '<p class="empty">No reminders yet.</p>'}</div>
    <form class="card form" id="remForm"><h2>Add reminder</h2><p class="mute small">${esc(senior().name.split(' ')[0])} gets a big on-screen and spoken reminder at this time.</p>
    <label>Type<select id="rKind"><option value="medicine">Medicine (daily)</option><option value="appointment">Appointment (one day)</option></select></label>
    <label>Name<input id="rTitle" required maxlength="120" placeholder="e.g. Amlodipine"></label><label>Dose / note<input id="rDose" maxlength="80" placeholder="e.g. 1 tablet after dinner"></label>
    <div class="row"><label class="grow">Time<input id="rTime" type="time" required value="09:00"></label><label class="grow">Date <small>appointments only</small><input id="rDate" type="date" min="${localDate()}"></label></div>
    <button class="primary">Add reminder</button></form></div>`,
  billing() {
    const due = data.charges.filter((c) => c.status === 'due'), paid = data.charges.filter((c) => c.status === 'paid');
    return `<div class="head"><h1>Billing</h1>${seniorSelect()}</div>
    <div class="kpis"><div class="kpi ${due.length ? 'alert' : 'hl'}"><b>${rs(due.reduce((s, c) => s + c.amount, 0))}</b><span>Due</span></div><div class="kpi"><b>${rs(paid.reduce((s, c) => s + c.amount, 0))}</b><span>Paid</span></div></div>
    <div class="card"><p class="mute">Charges are added when a task is completed. Pay your assistant or ElderEase by cash, bank transfer, JazzCash or Easypaisa; the team marks it paid. Online card payment is coming soon.</p>
    <div class="scroll"><table class="stackt"><thead><tr><th>Date</th><th>Item</th><th>Amount</th><th>Status</th></tr></thead><tbody>${data.charges.length ? data.charges.map((c) => `<tr><td>${fmtWhen(c.created_at)}</td><td>${esc(c.description)}</td><td>${rs(c.amount)}</td><td><span class="pill ${c.status === 'due' ? 'wait' : 'ok'}">${esc(c.status)}</span></td></tr>`).join('') : '<tr><td colspan="4" class="mute">No charges yet.</td></tr>'}</tbody></table></div></div>`;
  },
  family: () => `<div class="head"><h1>Linked parents</h1></div>
    <div class="cols"><div class="card"><h2>People you look after</h2>${me.seniors.length ? me.seniors.map((s) => `<div class="item"><div class="top"><span class="ava">${esc(s.name.slice(0, 1))}</span><b>${esc(s.name)}${s.relation ? ` <span class="mute">(${esc(s.relation)})</span>` : ''}</b><button class="ghost" data-unlink="${s.id}">Unlink</button></div><span class="mute">${esc(s.phone)} · ${esc(s.area || '')}</span></div>`).join('') : '<p class="empty">No one yet. Link or create an account on the right.</p>'}</div>
    <div class="stack"><form class="card form" id="linkForm"><h2>Link with a code</h2><p class="mute small">Your parent already has ElderEase? Ask them to open Profile — the 6-digit family code is there.</p>
      <label>Family code<input id="lCode" inputmode="numeric" maxlength="6" pattern="\\d{6}" required></label><label>Relation <small>optional</small><input id="lRel" maxlength="40" placeholder="e.g. mother"></label><button class="primary">Link</button></form>
    <form class="card form" id="createForm"><h2>Create their account</h2><p class="mute small">Set up the app for your parent. Share the phone number and password with them so they can sign in on their phone.</p>
      <label>Their name<input id="cName" required maxlength="80"></label><label>Their phone<input id="cPhone" type="tel" required></label><label>Area / address<input id="cArea" maxlength="120"></label>
      <label>Password for them <small>at least 8 characters</small><input id="cPw" type="text" minlength="8" required autocomplete="off"></label>
      <div class="row"><label class="grow">Language<select id="cLang"><option value="ur">اردو (Urdu)</option><option value="en">English</option></select></label><label class="grow">Relation<input id="cRel" maxlength="40" placeholder="e.g. father"></label></div>
      <button class="primary">Create account</button></form></div></div>`,
  settings: () => `<div class="head"><h1>Settings</h1></div><div class="cols">
    <form class="card form" id="pinForm"><h2>Change approval PIN</h2><label>Your password<input type="password" id="pPw" autocomplete="current-password" required></label><label>New approval PIN <small>4–6 digits</small><input type="password" id="pPin" inputmode="numeric" maxlength="6" required></label><button class="primary">Save PIN</button></form>
    <form class="card form" id="pwForm"><h2>Change password</h2><label>Current password<input type="password" id="pwCur" autocomplete="current-password" required></label><label>New password<input type="password" id="pwNew" autocomplete="new-password" minlength="8" required></label><button class="primary">Save password</button></form></div>`,
  empty: () => `<div class="head"><h1>Welcome, ${esc(me.name.split(' ')[0])}</h1></div><div class="card"><h2>Add the person you look after</h2><p>Link to your parent's ElderEase account with their family code, or create an account for them.</p><a class="btn primary" href="#family">Add a parent</a></div>`,
};
const seniorSelect = () => me.seniors.length > 1 ? `<select class="select-senior" id="seniorSel" aria-label="Person">${me.seniors.map((s) => `<option value="${s.id}" ${s.id === sid ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>` : '';

function render() {
  let v = route(VIEWS, 'overview');
  if (!sid && !['family', 'settings'].includes(v)) v = 'empty';
  const pend = data?.bookings.filter((b) => b.approval === 'pending' && b.status !== 'cancelled').length;
  const view = shell($('#app'), { title: 'Family', user: me, views: VIEWS, current: v, counts: { approvals: pend || 0, alerts: data?.sos?.status === 'active' ? 'SOS' : unread || 0 } });
  view.innerHTML = V[v]();
  document.title = `${data?.sos?.status === 'active' ? 'SOS! ' : pend ? `(${pend}) ` : ''}ElderEase family`;
}
async function refresh(live = false) { try { await load(); if (!(live && editing())) render(); } catch (e) { if (e.message !== 'redirect') toast(e.message, true); } }

document.addEventListener('change', (e) => { if (e.target.id === 'seniorSel') { sid = Number(e.target.value); try { localStorage.setItem('ee-senior', sid); } catch { /* */ } refresh(); } });
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.decline) return busy(b, async () => { await api(`/bookings/${d.decline}/approval`, { method: 'POST', body: { decision: 'decline' } }); toast('Declined. The request was cancelled.'); await refresh(); });
  if (d.cancel) { if (!confirm('Cancel this request?')) return; return busy(b, async () => { await api(`/bookings/${d.cancel}/cancel`, { method: 'POST' }); await refresh(); }); }
  if (d.delrem) return busy(b, async () => { await api('/reminders/' + d.delrem, { method: 'DELETE' }); await refresh(); });
  if (d.unlink) { if (!confirm('Stop seeing this person\'s requests and alerts?')) return; return busy(b, async () => { me = (await api('/family/seniors/' + d.unlink, { method: 'DELETE' })).user; pickSenior(); await refresh(); }); }
  if (b.id === 'markRead') return busy(b, async () => { await api('/notifications/read', { method: 'POST' }); await refresh(); });
  if (b.id === 'resolveSos') { if (!confirm('Mark this SOS as resolved? Only do this when they are safe.')) return; return busy(b, async () => { await api(`/sos/${d.id}/resolve`, { method: 'POST' }); await refresh(); }); }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, btn = e.submitter, q = (s) => f.querySelector(s);
  if (f.dataset.approve) return busy(btn, async () => { await api(`/bookings/${f.dataset.approve}/approval`, { method: 'POST', body: { decision: 'approve', pin: q('input').value } }); toast('Approved. The helper can go ahead.'); await refresh(); });
  const handlers = {
    bookForm: async () => { await api('/bookings', { method: 'POST', body: { seniorId: sid, service: $('#bSvc').value, date: $('#bDate').value, time: $('#bTime').value, place: $('#bPlace').value, details: $('#bDetails').value } }); toast('Booked. You will get alerts as it progresses.'); location.hash = 'requests'; },
    remForm: async () => { await api('/reminders', { method: 'POST', body: { seniorId: sid, kind: $('#rKind').value, title: $('#rTitle').value, dose: $('#rDose').value, time: $('#rTime').value, date: $('#rKind').value === 'appointment' ? $('#rDate').value : '' } }); toast('Reminder added.'); await refresh(); },
    linkForm: async () => { me = (await api('/family/link', { method: 'POST', body: { code: $('#lCode').value, relation: $('#lRel').value } })).user; sid = me.seniors.at(-1).id; toast('Linked.'); location.hash = 'overview'; await refresh(); },
    createForm: async () => { me = (await api('/family/seniors', { method: 'POST', body: { name: $('#cName').value, phone: $('#cPhone').value, area: $('#cArea').value, password: $('#cPw').value, lang: $('#cLang').value, relation: $('#cRel').value } })).user; sid = me.seniors.at(-1).id; toast('Account created. They can now sign in on their phone.'); location.hash = 'overview'; await refresh(); },
    pinForm: async () => { await api('/me/approval-pin', { method: 'POST', body: { password: $('#pPw').value, pin: $('#pPin').value } }); toast('Approval PIN changed.'); f.reset(); },
    pwForm: async () => { await api('/me/password', { method: 'POST', body: { current: $('#pwCur').value, password: $('#pwNew').value } }); toast('Password changed.'); f.reset(); },
  };
  if (handlers[f.id]) busy(btn, handlers[f.id]);
});
addEventListener('hashchange', render);

try {
  [me, meta] = await Promise.all([requireRole('family'), api('/meta')]);
  pickSenior();
  await load();
  render();
  live((ev, d) => {
    if (ev === 'notification') toast(d.title, d.kind === 'sos');
    if (ev === 'notification' && d.kind === 'link') api('/me').then((r) => { me = r.user; refresh(true); });
    else refresh(true);
  });
} catch (e) { if (e.message !== 'redirect') $('#app').innerHTML = `<p class="err" style="padding:24px">${esc(e.message)}</p>`; }
})();
