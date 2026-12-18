/* Shared browser helpers for all ElderEase apps. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rs = (n) => 'Rs ' + Number(n || 0).toLocaleString('en-PK');
const telHref = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');

/* ---- which server to talk to ----
   Set in js/config.js (ELDEREASE_API_URL), or changed on the sign-in page (saved in this browser). */
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* private mode */ } },
};
// Saved choice, else config.js, else the address these pages came from (hosted), else a local backend (opened from disk).
const apiBase = () => (store.get('ee-api') || window.ELDEREASE_API_URL || (location.protocol.startsWith('http') ? location.origin : 'http://localhost:3000')).trim().replace(/\/+$/, '');
const setApiBase = (url) => store.set('ee-api', url ? url.trim().replace(/\/+$/, '') : null);
const getToken = () => store.get('ee-token');
const setToken = (t) => store.set('ee-token', t || null);
const PAGE = location.pathname.split('/').pop() || 'index.html';

// Headers on every call: sign-in token, and the flag that tells an ngrok tunnel to skip its "you are visiting" page.
const baseHeaders = () => {
  const h = { 'ngrok-skip-browser-warning': '1' };
  const tok = getToken();
  if (tok) h.Authorization = 'Bearer ' + tok;
  return h;
};

class ApiError extends Error { constructor(msg, status) { super(msg); this.status = status; } }
async function api(path, { method = 'GET', body, raw, type } = {}) {
  const headers = baseHeaders();
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (raw) headers['Content-Type'] = type || 'application/octet-stream';
  let r;
  try {
    r = await fetch(apiBase() + '/api' + path, { method, headers, body: raw ?? (body !== undefined ? JSON.stringify(body) : undefined) });
  } catch {
    throw new ApiError(`Cannot reach the ElderEase server at ${apiBase()}. Check your internet, or the server address on the sign-in page.`, 0);
  }
  let data = {};
  try { data = await r.json(); } catch { /* empty */ }
  if (r.status === 401 && !path.startsWith('/auth') && !['login.html', 'register.html'].includes(PAGE)) {
    setToken(null);
    location.href = 'login.html?next=' + encodeURIComponent(PAGE + location.hash);
    throw new ApiError('redirect', 401);
  }
  if (!r.ok) throw new ApiError(data.error || 'Something went wrong.', r.status);
  return data;
}

const HOME = { senior: 'senior.html', family: 'family.html', assistant: 'assistant.html', admin: 'admin.html' };
/** Load the signed-in user; send them to sign in, or to their own app if this page is for another role. */
async function requireRole(role) {
  if (!getToken()) { location.replace('login.html?next=' + encodeURIComponent(PAGE + location.hash)); throw new Error('redirect'); }
  const { user } = await api('/me');
  if (user.role !== role) { location.replace(HOME[user.role]); throw new Error('redirect'); }
  return user;
}
async function logout() { try { await api('/auth/logout', { method: 'POST' }); } catch { /* signed out anyway */ } finally { setToken(null); location.href = 'login.html'; } }

/** Live updates (server-sent events over fetch, so the token and tunnel headers can be sent).
    Calls handler(event, data); reconnects automatically and refreshes after a reconnect. */
function live(handler) {
  let wasDown = false;
  const open = async () => {
    try {
      const r = await fetch(apiBase() + '/api/events', { headers: { ...baseHeaders(), Accept: 'text/event-stream' } });
      if (r.status === 401) return; // signed out; the next api() call sends them to sign in
      if (!r.ok || !r.body) throw new Error('stream');
      if (wasDown) { wasDown = false; handler('changed', {}); }
      const reader = r.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += value.replace(/\r/g, '');
        let i;
        while ((i = buf.indexOf('\n\n')) >= 0) {
          const block = buf.slice(0, i); buf = buf.slice(i + 2);
          let ev = 'message', data = '';
          for (const line of block.split('\n')) {
            if (line.startsWith('event:')) ev = line.slice(6).trim();
            else if (line.startsWith('data:')) data += line.slice(5).trim();
          }
          if (['changed', 'notification', 'sos'].includes(ev)) { let d = {}; try { d = JSON.parse(data); } catch { /* */ } handler(ev, d); }
        }
      }
    } catch { /* connection dropped */ }
    wasDown = true;
    setTimeout(open, 4000);
  };
  open();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) handler('changed', {}); });
}


function toast(msg, bad = false) {
  let box = $('.toasts');
  if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const t = document.createElement('div');
  t.className = 'toast' + (bad ? ' bad' : '');
  t.textContent = msg;
  box.append(t);
  setTimeout(() => t.remove(), 4500);
}
/** Run an async action from a button: disables it, shows errors as toasts. */
async function busy(btn, fn) {
  if (btn) btn.disabled = true;
  try { return await fn(); }
  catch (e) { if (e.message !== 'redirect') toast(e.message, true); }
  finally { if (btn) btn.disabled = false; }
}

const pad = (n) => String(n).padStart(2, '0');
const localDate = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plusDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return localDate(d); };
function fmtWhen(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const same = localDate(d) === localDate();
  return same ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString([], { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
const fmtDate = (s) => (s ? new Date(s + 'T12:00:00').toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' }) : '');

const STATUS = {
  pending: ['wait', 'Finding helper'], assigned: ['wait', 'Waiting to accept'], accepted: ['ok', 'Accepted'],
  in_progress: ['info', 'In progress'], completed: ['', 'Completed'], cancelled: ['bad', 'Cancelled'],
};
const pill = (st) => `<span class="pill ${STATUS[st]?.[0] || ''}">${STATUS[st]?.[1] || esc(st)}</span>`;

const IC = {
  hospital: '<path d="M4 21V6l8-3 8 3v15M9 21v-5h6v5M12 7v6M9 10h6"/>',
  ride: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v2M17 19v2M5 11h14"/>',
  meds: '<path d="M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7zM7 7l7 7"/>',
  errands: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.5"/>',
  emergency: '<path d="M12 3 2 20h20zM12 9v5M12 17v.5"/>',
  banking: '<path d="M3 10h18L12 4zM5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
  docs: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7"/>',
  scam: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4"/>',
  home: '<path d="M3 11 12 4l9 7M6 9v11h12V9"/>',
  tech: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  companion: '<circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M3 20c0-4 2-6 5-6s5 2 5 6M11 20c0-4 2-6 5-6s5 2 5 6"/>',
  queue: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  access: '<circle cx="12" cy="4.5" r="1.8"/><path d="M5 9h14M12 9v12M8 21l4-6 4 6"/>',
  custom: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  inbox: '<path d="M3 13h5l1 3h6l1-3h5M5 5h14l2 8v6H3v-6z"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
  money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2.4.6 4 2.6 4 6.2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  send: '<path d="M4 12 20 4l-6 16-3-7z"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14.1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.1a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  log: '<path d="M6 3h9l4 4v14H6zM9 9h4M9 13h7M9 17h7"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  sos: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
};
const ico = (k, attrs = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${attrs}>${IC[k] || IC.help}</svg>`;
const brand = (suffix = '') => `<a class="brand" href="index.html">${'<span class="mk">' + ico('shield') + '</span>'}ElderEase${suffix ? ' · ' + esc(suffix) : ''}</a>`;

/** Sidebar shell used by the family, assistant and admin dashboards. */
function shell(root, { title, user, views, current, counts = {}, onLogout }) {
  root.innerHTML = `<div class="shell"><aside class="side">${brand(title)}
  ${views.map(([k, l, i]) => `<a class="nav" href="#${k}" aria-current="${k === current ? 'page' : 'false'}">${ico(i)}${esc(l)}${counts[k] ? `<span class="count ${k === 'sos' ? 'sos' : ''}">${esc(counts[k])}</span>` : ''}</a>`).join('')}
  <div class="me"><span class="ava">${esc(user.name.slice(0, 1))}</span><span class="nm"><b>${esc(user.name.split(' ')[0])}</b></span><button id="logout">Sign out</button></div></aside>
  <main class="content" id="view"></main></div>`;
  $('#logout').onclick = onLogout || logout;
  return $('#view');
}
const route = (views, dflt) => { const h = location.hash.slice(1); return views.some((v) => v[0] === h) ? h : dflt; };

/** Re-render after live updates without wiping what someone is typing: while a field has focus, wait. */
const editing = () => { const a = document.activeElement; return !!a && a.matches('input:not([type=checkbox]):not([type=radio]),textarea,select') && !a.closest('#askForm'); };

/** Label table cells for the stacked phone layout. */
new MutationObserver(() => {
  for (const c of document.querySelectorAll('.stackt td:not([data-l])')) {
    let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
}).observe(document.documentElement, { childList: true, subtree: true });
