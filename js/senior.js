(async () => {

/* ---------------- text ---------------- */
const T = {
  en: {
    hospital: 'Hospital', ride: 'Ride', meds: 'Medicines', errands: 'Errands', help: 'Get Help', emergency: 'Emergency',
    next: 'Next reminder', noRem: 'No reminders yet', askPh: 'Type or tap the mic and speak…', hello: 'Hello! Tap a button, or tell me what you need.',
    nHome: 'Home', nReq: 'Requests', nRem: 'Reminders', nProf: 'Profile', back: 'Back',
    understood: 'Is this right?', yes: 'Yes, book it', no: 'No, go back', today: 'Today', tomorrow: 'Tomorrow', pick: 'Another day',
    when: 'Which day?', time: 'What time?', anyTime: 'Any time', morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening',
    where: 'Where?', details: 'Anything the helper should know?', detailsReq: 'Please say what you need', sens: 'This is a sensitive task. Your family will be asked to approve it first.',
    customNote: 'A helper will read this and call you to confirm the details and price.',
    helper: 'Your helper', finding: 'Finding a verified helper for you…', waitAcc: 'Waiting for the helper to accept', accepted: 'Accepted — coming to you', progress: 'With you now', done: 'Done! Your family has been told.', cancelled: 'Cancelled',
    callHelper: 'Call helper', callback: 'Ask helper to call me', callbackSent: 'The helper will call you soon.', cancelReq: 'Cancel this request', cancelSure: 'Cancel this request?',
    needAppr: 'Waiting for your family to approve this', apprOk: 'Your family approved this', apprNo: 'Your family declined this request',
    verified: 'ID & background checked', more: 'What do you need help with?', myReq: 'My requests', none: 'No requests yet.',
    rem: 'My reminders', addRem: 'Add a reminder', remName: 'Medicine name', dose: 'Dose', save: 'Save', del: 'Remove', daily: 'Every day',
    prof: 'Profile & settings', lang: 'Language', size: 'Text size', speak: 'Read replies aloud', on: 'On', off: 'Off',
    fam: 'My family', noFam: 'No family linked yet.', code: 'Family link code', codeHelp: 'Give this code to your son or daughter. They enter it in their ElderEase family app to see your requests and alerts.', newCode: 'New code',
    signout: 'Sign out', sosOn: 'Help is coming', sosSub: 'Your family, nearby helpers and the ElderEase team have been alerted.', sosLoc: 'Sharing your location', sosNoLoc: 'Location not shared — allow location if asked',
    sosCancel: 'Cancel — it was a mistake', sosCancelled: 'SOS cancelled. Your family can see it was cancelled.', responder: 'is on the way', call1122: 'Call Rescue 1122', callFam: 'Call family',
    thinking: 'Thinking…', working: 'Your helper is doing this for you…', listening: 'Listening… tap the mic again when you finish', micNA: 'The microphone is not available. Please type.', rate: 'How was your helper?', thanks: 'Thank you!',
    took: 'OK, I have taken it', remTime: 'Reminder', price: 'Price', priceCall: 'Confirmed on call', pw: 'Change password', pwCur: 'Current password', pwNew: 'New password',
  },
  ur: {
    hospital: 'ہسپتال', ride: 'سواری', meds: 'دوائی', errands: 'سودا', help: 'مدد', emergency: 'ایمرجنسی',
    next: 'اگلی یاد دہانی', noRem: 'ابھی کوئی یاد دہانی نہیں', askPh: 'لکھیں یا مائیک دبا کر بولیں…', hello: 'السلام علیکم! بٹن دبائیں یا بتائیں آپ کو کیا چاہیے۔',
    nHome: 'ہوم', nReq: 'درخواستیں', nRem: 'یاد دہانی', nProf: 'پروفائل', back: 'واپس',
    understood: 'کیا یہ ٹھیک ہے؟', yes: 'جی ہاں، بک کریں', no: 'نہیں، واپس', today: 'آج', tomorrow: 'کل', pick: 'کوئی اور دن',
    when: 'کس دن؟', time: 'کس وقت؟', anyTime: 'کسی بھی وقت', morning: 'صبح', afternoon: 'دوپہر', evening: 'شام',
    where: 'کہاں؟', details: 'مددگار کو کچھ بتانا ہے؟', detailsReq: 'براہ کرم بتائیں آپ کو کیا چاہیے', sens: 'یہ حساس کام ہے۔ پہلے آپ کے گھر والوں سے منظوری لی جائے گی۔',
    customNote: 'مددگار یہ پڑھ کر آپ کو کال کرے گا اور تفصیل اور قیمت طے کرے گا۔',
    helper: 'آپ کا مددگار', finding: 'آپ کے لیے تصدیق شدہ مددگار ڈھونڈ رہے ہیں…', waitAcc: 'مددگار کی منظوری کا انتظار', accepted: 'قبول کر لیا — آ رہے ہیں', progress: 'آپ کے ساتھ ہیں', done: 'کام ہو گیا! گھر والوں کو بتا دیا گیا ہے۔', cancelled: 'منسوخ',
    callHelper: 'مددگار کو کال کریں', callback: 'مددگار مجھے کال کرے', callbackSent: 'مددگار جلد کال کرے گا۔', cancelReq: 'یہ درخواست منسوخ کریں', cancelSure: 'یہ درخواست منسوخ کریں؟',
    needAppr: 'گھر والوں کی منظوری کا انتظار', apprOk: 'گھر والوں نے منظوری دے دی', apprNo: 'گھر والوں نے یہ درخواست رد کر دی',
    verified: 'شناخت اور پس منظر کی تصدیق شدہ', more: 'آپ کو کس چیز میں مدد چاہیے؟', myReq: 'میری درخواستیں', none: 'ابھی کوئی درخواست نہیں۔',
    rem: 'میری یاد دہانیاں', addRem: 'یاد دہانی شامل کریں', remName: 'دوائی کا نام', dose: 'مقدار', save: 'محفوظ کریں', del: 'ہٹائیں', daily: 'روزانہ',
    prof: 'پروفائل اور سیٹنگز', lang: 'زبان', size: 'لکھائی کا سائز', speak: 'جواب بول کر سنائیں', on: 'آن', off: 'آف',
    fam: 'میرے گھر والے', noFam: 'ابھی کوئی گھر والا منسلک نہیں۔', code: 'فیملی کوڈ', codeHelp: 'یہ کوڈ اپنے بیٹے یا بیٹی کو دیں۔ وہ اسے اپنی ایلڈر ایز فیملی ایپ میں ڈالیں گے۔', newCode: 'نیا کوڈ',
    signout: 'سائن آؤٹ', sosOn: 'مدد آ رہی ہے', sosSub: 'آپ کے گھر والوں، قریبی مددگاروں اور ایلڈر ایز ٹیم کو اطلاع دے دی گئی ہے۔', sosLoc: 'آپ کی لوکیشن شیئر ہو رہی ہے', sosNoLoc: 'لوکیشن شیئر نہیں ہوئی — پوچھا جائے تو اجازت دیں',
    sosCancel: 'منسوخ کریں — غلطی سے دبا', sosCancelled: 'ایس او ایس منسوخ۔ گھر والے دیکھ سکتے ہیں کہ یہ منسوخ ہوا۔', responder: 'آ رہے ہیں', call1122: 'ریسکیو 1122 کو کال کریں', callFam: 'گھر والوں کو کال کریں',
    thinking: 'سوچ رہا ہوں…', working: 'آپ کا مددگار یہ کام کر رہا ہے…', listening: 'سن رہا ہوں… بات ختم کر کے مائیک دوبارہ دبائیں', micNA: 'مائیک دستیاب نہیں۔ لکھ کر بتائیں۔', rate: 'مددگار کیسا رہا؟', thanks: 'شکریہ!',
    took: 'ٹھیک ہے، میں نے لے لی', remTime: 'یاد دہانی', price: 'قیمت', priceCall: 'کال پر طے ہوگی', pw: 'پاس ورڈ بدلیں', pwCur: 'موجودہ پاس ورڈ', pwNew: 'نیا پاس ورڈ',
  },
};
const HOME6 = ['hospital', 'ride', 'meds', 'errands', 'help', 'emergency'];
const MORE = ['banking', 'docs', 'scam', 'home', 'tech', 'companion', 'queue', 'access', 'custom'];

let me, meta, home = {}, bookings = [], reminders = [], booking = null;
let scr = { n: 'home' };
let draft = null;
const L = () => me?.lang || 'en';
const t = (k) => T[L()][k] ?? T.en[k] ?? k;
const sn = (k) => meta.services[k]?.[L()] || k;
const dayName = (d) => (d === localDate() ? t('today') : d === plusDays(1) ? t('tomorrow') : new Date(d + 'T12:00').toLocaleDateString(L() === 'ur' ? 'ur-PK' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }));
const sleep = (ms) => new Promise((r) => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.min(ms, 80) : ms));
const speakOn = () => { try { return localStorage.getItem('ee-speak') !== 'off'; } catch { return true; } };

/* ---------------- screens ---------------- */
const V = {
  home() {
    const n = home.next;
    return `<button class="banner" data-ai="next-reminder" data-go="reminders">${ico(n?.kind === 'appointment' ? 'clock' : 'meds')}<span>${n ? `${t('next')}: ${esc(n.title)}<small>${esc(n.time)} · ${n.when === 'today' ? t('today') : n.when === 'tomorrow' ? t('tomorrow') : esc(n.when)}${n.dose ? ' · ' + esc(n.dose) : ''}</small>` : `${t('noRem')}<small>${t('addRem')}</small>`}</span></button>
    ${home.open?.length ? `<div class="list">${home.open.slice(0, 2).map(reqRow).join('')}</div>` : ''}
    <div class="grid6">${HOME6.map((k) => `<button class="big ${k === 'emergency' ? 'em' : ''}" data-svc="${k}" data-ai="svc-${k}">${ico(k)}${t(k)}</button>`).join('')}</div>`;
  },
  services() {
    return `${backBtn()}<div class="say">${t('more')}</div>
    <div class="list">${MORE.map((k) => `<button class="rowbtn" data-svc="${k}" data-ai="svc-${k}">${ico(k)}<span>${esc(sn(k))}<small>${meta.services[k].price ? rs(meta.services[k].price) : ''}</small></span></button>`).join('')}</div>`;
  },
  confirm() {
    const d = scr.d, s = meta.services[d.service];
    const days = [localDate(), plusDays(1)];
    return `${backBtn()}${scr.heard ? `<p class="mute">“${esc(scr.heard)}”</p>` : ''}
    <div class="say">${t('understood')}</div>
    <div class="box"><div class="prof">${ico(d.service, 'style="width:56px;height:56px;color:var(--s)"')}<div><b style="font-size:1.25em">${esc(sn(d.service))}</b><br>${esc(dayName(d.date))}${d.time ? ' · ' + esc(d.time) : ''}<br>${esc(d.place)}</div></div>
    ${d.details ? `<p>${esc(d.details)}</p>` : ''}<p class="mute small">${t('price')}: ${s.price ? rs(s.price) : t('priceCall')}</p></div>
    <b>${t('when')}</b><div class="chips">${days.map((x) => `<button class="alt" data-day="${x}" aria-pressed="${d.date === x}">${dayName(x)}</button>`).join('')}
      <label class="alt" style="flex:1;min-width:150px;justify-content:center;padding:0 10px;border-radius:18px;background:var(--soft)"><span class="small">${t('pick')}</span><input type="date" id="dayPick" min="${localDate()}" value="${days.includes(d.date) ? '' : d.date}" style="min-height:44px"></label></div>
    <b>${t('time')}</b><div class="chips">${[['', 'anyTime'], ['09:00', 'morning'], ['14:00', 'afternoon'], ['18:00', 'evening']].map(([v, k]) => `<button class="alt" data-time="${v}" aria-pressed="${d.time === v}">${t(k)}</button>`).join('')}</div>
    <label>${t('where')}<input id="cPlace" value="${esc(d.place)}" maxlength="160"></label>
    <label>${d.service === 'custom' ? t('detailsReq') : t('details')}<textarea id="cDetails" maxlength="1000">${esc(d.details)}</textarea></label>
    ${s.sensitive ? `<p class="box">${ico('shield')} ${t('sens')}</p>` : ''}${d.service === 'custom' ? `<p class="mute">${t('customNote')}</p>` : ''}
    <button class="go" id="confirmYes" data-ai="confirm-yes">${t('yes')}</button><button class="alt" data-go="home" data-ai="confirm-no">${t('no')}</button>`;
  },
  request() {
    const b = booking;
    if (!b) return `<p class="mute">${t('thinking')}</p>`;
    const a = b.assistant, step = { pending: 1, assigned: 2, accepted: 3, in_progress: 4, completed: 5, cancelled: 0 }[b.status];
    const st = { pending: t('finding'), assigned: t('waitAcc'), accepted: t('accepted'), in_progress: t('progress'), completed: t('done'), cancelled: t('cancelled') }[b.status];
    const open = ['pending', 'assigned', 'accepted', 'in_progress'].includes(b.status);
    return `${backBtn('requests')}<div class="say">${esc(sn(b.service))}</div><p>${esc(dayName(b.date))}${b.time ? ' · ' + esc(b.time) : ''} · ${esc(b.place)}</p>
    ${b.details ? `<p class="mute">${esc(b.details)}</p>` : ''}
    <div class="steps" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>
    <div class="box" style="font-size:1.1em;font-weight:700">${esc(st)}</div>
    ${b.approval === 'pending' ? `<div class="box">${ico('shield')} ${t('needAppr')}</div>` : b.approval === 'approved' ? `<p style="color:var(--ok);font-weight:700">✓ ${t('apprOk')}</p>` : b.approval === 'declined' ? `<p style="color:var(--red);font-weight:700">${t('apprNo')}</p>` : ''}
    ${a ? `<div class="box"><span class="mute small">${t('helper')}</span><div class="prof"><span class="ava">${esc(a.name.slice(0, 1))}</span><div><b style="font-size:1.15em">${esc(a.name)}</b><br>${a.verified ? `<span class="badge">${ico('check')}${t('verified')}</span><br>` : ''}★ ${Number(a.rating).toFixed(1)} · ${a.ratingCount}</div></div></div>` : ''}
    ${open && a?.phone ? `<a class="btn go" href="${telHref(a.phone)}" data-ai="call-assistant">${ico('phone')}${t('callHelper')} · ${esc(a.phone)}</a>` : ''}
    ${open ? `<button class="alt" id="cbBtn" data-ai="request-callback" ${b.callbackRequested ? 'disabled' : ''}>${b.callbackRequested ? t('callbackSent') : t('callback')}</button>` : ''}
    ${['pending', 'assigned', 'accepted'].includes(b.status) ? `<button class="alt" id="cancelBtn" data-ai="cancel-request" style="color:var(--red)">${t('cancelReq')}</button>` : ''}
    ${b.status === 'completed' && b.summary ? `<div class="box">${esc(b.summary.replace(' [rated]', ''))}</div>` : ''}
    ${b.status === 'completed' && a && !b.summary.includes('[rated]') ? `<b>${t('rate')}</b><div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button class="alt" data-star="${n}" aria-label="${n}">★</button>`).join('')}</div>` : ''}`;
  },
  requests() {
    return `<div class="say">${t('myReq')}</div><div class="list">${bookings.length ? bookings.map(reqRow).join('') : `<p class="empty">${t('none')}</p>`}</div>`;
  },
  reminders() {
    return `<div class="say">${t('rem')}</div>
    <div class="list">${reminders.length ? reminders.map((r) => `<div class="box"><div class="prof">${ico(r.kind === 'medicine' ? 'meds' : 'clock', 'style="width:40px;height:40px;color:var(--s)"')}<div class="grow"><b>${esc(r.title)}</b>${r.dose ? ' · ' + esc(r.dose) : ''}<br>${esc(r.time)} · ${r.date ? esc(dayName(r.date)) : t('daily')}</div><button class="alt" style="width:auto;min-height:52px" data-delrem="${r.id}">${t('del')}</button></div></div>`).join('') : `<p class="empty">${t('noRem')}</p>`}</div>
    <form class="box form" id="remForm" data-ai="add-reminder"><b>${t('addRem')}</b>
    <label>${t('remName')}<input id="rTitle" required maxlength="120"></label>
    <div class="row"><label class="grow">${t('dose')}<input id="rDose" maxlength="80"></label><label class="grow">${t('time')}<input id="rTime" type="time" required value="09:00"></label></div>
    <button class="go">${t('save')}</button></form>`;
  },
  profile() {
    return `<div class="say">${t('prof')}</div>
    <div class="box prof"><span class="ava">${esc(me.name.slice(0, 1))}</span><div><b style="font-size:1.15em">${esc(me.name)}</b><br>${esc(me.phone)}<br>${esc(me.area || '')}</div></div>
    <b>${t('lang')}</b><div class="chips"><button class="alt" data-lang="en" data-ai="lang-en" aria-pressed="${L() === 'en'}">English</button><button class="alt ur" data-lang="ur" data-ai="lang-ur" aria-pressed="${L() === 'ur'}">اردو</button></div>
    <b>${t('size')}</b><div class="chips">${[1, 1.15, 1.3].map((s, i) => `<button class="alt" data-scale="${s}" data-ai="size-${i + 1}" aria-pressed="${me.textScale === s}" style="font-size:${18 + i * 6}px">A</button>`).join('')}</div>
    <b>${t('speak')}</b><div class="chips"><button class="alt" data-speak="on" aria-pressed="${speakOn()}">${t('on')}</button><button class="alt" data-speak="off" aria-pressed="${!speakOn()}">${t('off')}</button></div>
    <b>${t('fam')}</b>${me.family?.length ? me.family.map((f) => `<a class="btn alt" href="${telHref(f.phone)}" data-ai="call-family">${ico('phone')}${esc(f.name)}${f.relation ? ` (${esc(f.relation)})` : ''} · ${esc(f.phone)}</a>`).join('') : `<p class="empty">${t('noFam')}</p>`}
    <div class="box" data-ai="link-code"><b>${t('code')}: <span style="font-size:1.6em;letter-spacing:4px">${esc(me.linkCode || '—')}</span></b><p class="mute small">${t('codeHelp')}</p><button class="alt" id="newCode" style="width:auto">${t('newCode')}</button></div>
    <details class="box"><summary><b>${t('pw')}</b></summary><form class="form" id="pwForm" style="margin-top:10px"><label>${t('pwCur')}<input type="password" id="pwCur" autocomplete="current-password" required></label><label>${t('pwNew')}<input type="password" id="pwNew" autocomplete="new-password" minlength="8" required></label><button class="go">${t('save')}</button></form></details>
    <button class="alt" id="signout">${t('signout')}</button>`;
  },
  sos() {
    const s = home.sos;
    return `<div class="sosfull"><div class="pulse">SOS</div><div class="say">${t('sosOn')}</div><p>${t('sosSub')}</p>
    ${s?.responder ? `<p style="font-size:1.1em"><b>${esc(s.responder.name)}</b> ${t('responder')} · <a href="${telHref(s.responder.phone)}">${esc(s.responder.phone)}</a></p>` : ''}
    <p>${s?.lat != null ? t('sosLoc') : t('sosNoLoc')}</p>
    <a class="btn" style="background:#fff;color:var(--sos);min-height:64px;font-size:1.1em" href="tel:1122">${ico('phone')}${t('call1122')} · 1122</a>
    ${me.family?.[0] ? `<a class="btn" style="background:#ffffff26;color:#fff;min-height:60px" href="${telHref(me.family[0].phone)}">${ico('phone')}${t('callFam')} · ${esc(me.family[0].name)}</a>` : ''}</div>
    <button class="alt" id="sosCancel" style="min-height:72px">${t('sosCancel')}</button>`;
  },
};
const backBtn = (to = 'home') => `<button class="back" data-go="${to}">${L() === 'ur' ? '→' : '←'} ${t('back')}</button>`;
function reqRow(b) {
  const st = { pending: t('finding'), assigned: t('waitAcc'), accepted: t('accepted'), in_progress: t('progress'), completed: t('done').split('!')[0], cancelled: t('cancelled') }[b.status];
  return `<button class="rowbtn" data-req="${b.id}" data-ai="req-${b.id}">${ico(b.service)}<span class="grow">${esc(sn(b.service))}<small>${esc(dayName(b.date))} · ${esc(st)}</small></span></button>`;
}

/* ---------------- render & navigation ---------------- */
function render() {
  if (home.sos?.status === 'active' && scr.n !== 'sos') scr = { n: 'sos' };
  const ur = L() === 'ur';
  document.documentElement.lang = ur ? 'ur' : 'en';
  document.body.style.setProperty('--sc', me.textScale || 1);
  const m = $('#screen');
  m.innerHTML = (V[scr.n] || V.home)();
  m.className = 'w' + (ur ? ' ur rtl' : '');
  $('#langBtn').textContent = ur ? 'English' : 'اردو';
  $('#langBtn').classList.toggle('ur', !ur);
  $('#brandName').textContent = ur ? 'ایلڈر ایز' : 'ElderEase';
  $('#askInput').placeholder = t('askPh');
  document.querySelectorAll('.remind').forEach((r) => { r.classList.toggle('ur', ur); r.querySelector('.go').textContent = t('took'); }); // an open reminder follows the language too
  $('#dock .w').classList.toggle('rtl', ur);
  if (!$('#replyText').textContent) $('#replyText').textContent = t('hello');
  const active = { home: 'home', services: 'home', confirm: 'home', request: 'requests', requests: 'requests', reminders: 'reminders', profile: 'profile' }[scr.n];
  $('#tabsIn').innerHTML = [['home', 'nHome', 'grid'], ['requests', 'nReq', 'list'], ['reminders', 'nRem', 'clock'], ['profile', 'nProf', 'user']]
    .map(([k, l, i]) => `<button data-go="${k}" data-ai="nav-${k}" class="${ur ? 'ur' : ''}" aria-current="${active === k}">${ico(i)}${t(l)}</button>`).join('');
  $('#tabs').classList.toggle('hide', scr.n === 'sos');
  $('#dock').classList.toggle('hide', scr.n === 'sos');
}
async function load(n = scr.n) {
  if (n === 'home' || n === 'sos') home = await api('/senior/home');
  if (n === 'requests') bookings = (await api('/bookings')).bookings;
  if (n === 'reminders') reminders = (await api('/reminders')).reminders;
  if (n === 'request' && scr.id) booking = (await api('/bookings/' + scr.id)).booking;
}
async function go(n, extra = {}) {
  scr = { n, ...extra };
  if (n === 'request') booking = null;
  render(); scrollTo(0, 0);
  try { await load(n); } catch (e) { toast(e.message, true); }
  if (scr.n === n) render();
}
const refresh = async () => {
  try {
    await load(); if (scr.n !== 'home') home = await api('/senior/home');
    if (scr.n === 'confirm' || editing()) { if (home.sos?.status === 'active') render(); return; }
    render();
  } catch { /* offline */ }
};

function openConfirm(service, d = {}, heard = '') {
  draft = { service, date: d.date || localDate(), time: d.time || '', place: d.place || me.area || 'Home', details: d.details || '', source: d.source || 'tap' };
  go('confirm', { d: draft, heard });
}
async function bookDraft(btn) {
  const d = scr.d;
  d.place = $('#cPlace').value.trim() || me.area || 'Home';
  d.details = $('#cDetails').value.trim();
  if (d.service === 'custom' && d.details.length < 3) { toast(t('detailsReq'), true); $('#cDetails').focus(); return; }
  await busy(btn, async () => {
    const { booking: b } = await api('/bookings', { method: 'POST', body: d });
    draft = null;
    await go('request', { id: b.id });
  });
}

/* ---------------- SOS ---------------- */
let watchId = null, lastSent = 0;
async function startSos() {
  home.sos = { status: 'active' };
  scr = { n: 'sos' }; render();
  try { home.sos = (await api('/sos', { method: 'POST', body: {} })).sos; render(); } catch (e) { toast(e.message, true); }
  if (navigator.geolocation && watchId == null) {
    watchId = navigator.geolocation.watchPosition(async (p) => {
      if (Date.now() - lastSent < 10000) return;
      lastSent = Date.now();
      try { home.sos = (await api('/sos/location', { method: 'POST', body: { lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy } })).sos; if (scr.n === 'sos') render(); } catch { /* retry next fix */ }
    }, () => {}, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
  }
}
function stopWatch() { if (watchId != null) navigator.geolocation.clearWatch(watchId); watchId = null; }

/* ---------------- AI helper ---------------- */
const hand = $('#ai-hand');
function status(msg) { const s = $('#ai-status'); s.textContent = msg || ''; s.classList.toggle('show', !!msg); }
async function point(target, { tap = true } = {}) {
  const el = document.querySelector(`[data-ai="${CSS.escape(target)}"]`);
  if (!el || !el.getClientRects().length) return false;
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  await sleep(300);
  const r = el.getBoundingClientRect();
  hand.classList.add('show');
  hand.style.transform = `translate(${r.left + r.width / 2}px, ${r.top + r.height / 2}px)`;
  await sleep(600);
  el.classList.add('ai-glow');
  if (tap) { hand.classList.add('tap'); await sleep(380); hand.classList.remove('tap'); await sleep(120); }
  else await sleep(1600);
  el.classList.remove('ai-glow');
  return true;
}
const NAV = { home: 'nav-home', requests: 'nav-requests', reminders: 'nav-reminders', profile: 'nav-profile' };
async function play(actions) {
  if (!actions?.length) return;
  status(t('working'));
  try {
    for (const a of actions) {
      if (a.type === 'navigate') {
        if (a.screen === 'request') {
          if (!(await point('req-' + a.bookingId))) { await point('nav-requests'); await go('requests'); await point('req-' + a.bookingId); }
          await go('request', { id: a.bookingId });
        } else if (a.screen === 'services') {
          if (scr.n !== 'home') { await point('nav-home'); await go('home'); }
          await point('svc-help'); await go('services');
        } else { await point(NAV[a.screen]); await go(a.screen); }
      } else if (a.type === 'point') {
        await point(a.target, { tap: false });
      } else if (a.type === 'tap') {
        await point(a.target);
      } else if (a.type === 'confirm') {
        const k = a.draft.service;
        if (!['home', 'services'].includes(scr.n)) { await point('nav-home'); await go('home'); }
        if (scr.n === 'home' && !HOME6.includes(k)) { await point('svc-help'); await go('services'); }
        await point('svc-' + k);
        openConfirm(k, { ...a.draft, source: 'ai' }, $('#askInput').dataset.last || '');
        await sleep(300);
      } else if (a.type === 'sos') {
        await point('sos'); await startSos();
      } else if (a.type === 'set_lang' || a.type === 'set_size') {
        if (scr.n !== 'profile') { await point('nav-profile'); await go('profile'); }
        await point(a.type === 'set_lang' ? 'lang-' + a.lang : 'size-' + ({ 1: 1, 1.15: 2, 1.3: 3 }[a.scale] || 1));
        if (a.type === 'set_lang') me.lang = a.lang; else me.textScale = a.scale;
        render();
      }
    }
  } finally {
    hand.classList.remove('show');
    status('');
    refresh();
  }
}
function say(text) {
  $('#replyText').textContent = text;
  if (!speakOn() || !('speechSynthesis' in window) || !text) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const urdu = /[؀-ۿ]/.test(text);
    u.lang = urdu ? 'ur-PK' : 'en-GB';
    const v = speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(urdu ? 'ur' : 'en'));
    if (v) u.voice = v;
    u.rate = 0.92;
    speechSynthesis.speak(u);
  } catch { /* no speech */ }
}
// Messages are handled one at a time, in order: a "yes" said while the helper is still moving waits its turn.
let queue = Promise.resolve();
function ask(text) {
  text = text.trim();
  if (!text) return;
  $('#askInput').value = '';
  queue = queue.then(async () => {
    $('#askInput').dataset.last = text;
    $('#replyText').textContent = t('thinking');
    try {
      const out = await api('/ai/chat', { method: 'POST', body: { message: text, screen: scr.n } });
      say(out.reply);
      await play(out.actions);
    } catch (e) { $('#replyText').textContent = e.message; }
  });
  return queue;
}

/* ---------------- voice input ---------------- */
let rec = null, recTimer = null, recog = null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function micState(on) { const b = $('#micBtn'); b.classList.toggle('on', on); b.innerHTML = ico('mic'); if (on) $('#replyText').textContent = t('listening'); }
async function toggleMic() {
  if (rec) { rec.stop(); return; }
  if (recog) { recog.stop(); return; }
  if (meta.ai && navigator.mediaDevices?.getUserMedia && window.MediaRecorder) {
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { $('#replyText').textContent = t('micNA'); return; }
    const chunks = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = async () => {
      clearTimeout(recTimer); stream.getTracks().forEach((x) => x.stop());
      const type = (rec.mimeType || 'audio/webm').split(';')[0];
      rec = null; micState(false);
      $('#replyText').textContent = t('thinking');
      try {
        const { text } = await api('/ai/transcribe', { method: 'POST', raw: new Blob(chunks, { type }), type });
        if (text.trim()) ask(text); else $('#replyText').textContent = t('micNA');
      } catch (e) { $('#replyText').textContent = e.message; }
    };
    rec.start(); micState(true);
    recTimer = setTimeout(() => rec?.stop(), 20000);
  } else if (SR) {
    recog = new SR();
    recog.lang = L() === 'ur' ? 'ur-PK' : 'en-IN';
    recog.interimResults = true;
    recog.onresult = (e) => { const r = e.results[e.results.length - 1]; $('#askInput').value = r[0].transcript; if (r.isFinal) ask(r[0].transcript); };
    recog.onend = () => { recog = null; micState(false); };
    recog.onerror = () => { $('#replyText').textContent = t('micNA'); };
    recog.start(); micState(true);
  } else $('#replyText').textContent = t('micNA');
}

/* ---------------- reminders popup ---------------- */
function showReminder(n) {
  const d = document.createElement('div');
  d.className = 'remind' + (L() === 'ur' ? ' ur' : '');
  d.innerHTML = `<div class="card">${ico('meds', 'style="width:64px;height:64px;margin:auto;color:var(--a)"')}<div class="say">${esc(n.title)}</div>${n.body ? `<p>${esc(n.body)}</p>` : ''}<button class="go">${t('took')}</button></div>`;
  d.querySelector('button').onclick = () => d.remove();
  document.body.append(d);
  say(n.title + (n.body ? '. ' + n.body : ''));
}

/* ---------------- events ---------------- */
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b || b.closest('#askForm') && b.id !== 'micBtn') return;
  const d = b.dataset;
  if (b.id === 'sosBtn') return startSos();
  if (b.id === 'micBtn') return toggleMic();
  if (b.id === 'langBtn') { me.lang = L() === 'en' ? 'ur' : 'en'; render(); return api('/me', { method: 'PATCH', body: { lang: me.lang } }).catch(() => {}); }
  if (b.id === 'confirmYes') return bookDraft(b);
  if (b.id === 'sosCancel') return busy(b, async () => { home.sos = (await api('/sos/cancel', { method: 'POST' })).sos; stopWatch(); toast(t('sosCancelled')); await go('home'); });
  if (b.id === 'cbBtn') return busy(b, async () => { booking = (await api(`/bookings/${booking.id}/callback`, { method: 'POST' })).booking; render(); toast(t('callbackSent')); });
  if (b.id === 'cancelBtn') { if (!confirm(t('cancelSure'))) return; return busy(b, async () => { booking = (await api(`/bookings/${booking.id}/cancel`, { method: 'POST' })).booking; render(); }); }
  if (b.id === 'newCode') return busy(b, async () => { me = (await api('/me/link-code', { method: 'POST' })).user; render(); });
  if (b.id === 'signout') return logout();
  if (d.svc) {
    if (d.svc === 'emergency') return startSos();
    if (d.svc === 'help') return go('services');
    return openConfirm(d.svc);
  }
  if (d.go) return go(d.go);
  if (d.req) return go('request', { id: +d.req });
  if (d.day) { scr.d.date = d.day; scr.d.place = $('#cPlace').value; scr.d.details = $('#cDetails').value; return render(); }
  if (d.time !== undefined && scr.n === 'confirm') { scr.d.time = d.time; scr.d.place = $('#cPlace').value; scr.d.details = $('#cDetails').value; return render(); }
  if (d.lang) { me.lang = d.lang; render(); return api('/me', { method: 'PATCH', body: { lang: d.lang } }).catch(() => {}); }
  if (d.scale) { me.textScale = +d.scale; render(); return api('/me', { method: 'PATCH', body: { textScale: +d.scale } }).catch(() => {}); }
  if (d.speak) { try { localStorage.setItem('ee-speak', d.speak); } catch { /* */ } return render(); }
  if (d.delrem) return busy(b, async () => { await api('/reminders/' + d.delrem, { method: 'DELETE' }); await go('reminders'); });
  if (d.star) return busy(b, async () => { await api(`/bookings/${booking.id}/rate`, { method: 'POST', body: { stars: +d.star } }); toast(t('thanks')); await go('request', { id: booking.id }); });
});
document.addEventListener('change', (e) => { if (e.target.id === 'dayPick' && e.target.value) { scr.d.date = e.target.value; scr.d.place = $('#cPlace').value; scr.d.details = $('#cDetails').value; render(); } });
document.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, btn = e.submitter;
  if (f.id === 'askForm') return ask($('#askInput').value);
  if (f.id === 'remForm') return busy(btn, async () => { await api('/reminders', { method: 'POST', body: { kind: 'medicine', title: $('#rTitle').value, dose: $('#rDose').value, time: $('#rTime').value } }); await go('reminders'); });
  if (f.id === 'pwForm') return busy(btn, async () => { await api('/me/password', { method: 'POST', body: { current: $('#pwCur').value, password: $('#pwNew').value } }); toast('✓'); f.reset(); });
});

/* ---------------- start ---------------- */
try {
  [me, meta] = await Promise.all([requireRole('senior'), api('/meta')]);
  $('#micBtn').innerHTML = ico('mic');
  $('#sendBtn').innerHTML = ico('send');
  if (!meta.ai && !SR) $('#micBtn').classList.add('hide');
  await load('home');
  render();
  if (home.sos?.status === 'active') startSos();
  live(async (ev, data) => {
    if (ev === 'notification') {
      if (data.kind === 'reminder') showReminder(data);
      else if (!['book'].includes(data.kind)) toast(data.title);
      if (data.kind === 'link') me = (await api('/me')).user;
    }
    if (ev === 'sos') { home.sos = data; if (data.status !== 'active') stopWatch(); if (scr.n === 'sos' || data.status === 'active') render(); }
    if (ev !== 'sos') refresh();
  });
} catch (e) { if (e.message !== 'redirect') $('#screen').innerHTML = `<p class="err">${esc(e.message)}</p>`; }
})();
