// Shared by the reservation and the order page: dates in Polish time, radio buttons and checked fields
// Days when the restaurants are closed, from masterasia.pl. New ones have to be added here by hand.
const CLOSED = ['2026-12-31', '2027-01-01'];
const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Warsaw' }));
const at = (y, m, d) => new Date(y, m, d, 12); // noon: a change of the clocks never moves the day
const iso = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const mins = (t) => { const [h, m] = t.split(':'); return h * 60 + +m; };
const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const start = at(now.getFullYear(), now.getMonth(), now.getDate());
const date = (d, how) => { const s = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, how).format(d); return s[0].toUpperCase() + s.slice(1); };

// The two towns that take bookings and orders online: ?miasto=chojna, else the last chosen one
const HOSTS = Object.keys(TOWNS).filter((k) => TOWNS[k].online);
const asked = new URLSearchParams(location.search).get('miasto') || recall('town');
let host = HOSTS.includes(asked) ? asked : HOSTS[0];

const radio = (group, value, on, cls, ...inside) => {
  const i = make('input'); i.type = 'radio'; i.name = group; i.value = value; i.defaultChecked = on;
  return make('label', cls, i, make('span', '', ...inside));
};

// Checking: a message stands under its own field and goes away as soon as the field is right
const RIGHT = {
  name: (v) => v.trim().length > 2,
  tel: (v) => /^[\d\s()+-]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 9,
  street: (v) => v.trim().length > 1,
  house: (v) => /\d/.test(v),
  city: (v) => v.trim().length > 1,
  nip: (v) => v.replace(/\D/g, '').length === 10,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
};
const check = (id) => {
  const i = $('#' + id), ok = RIGHT[id](i.value);
  $('#e-' + id).hidden = ok; if (ok) i.removeAttribute('aria-invalid'); else i.setAttribute('aria-invalid', 'true');
  return ok;
};
Object.keys(RIGHT).filter((id) => $('#' + id)).forEach((id) => {
  $('#' + id).addEventListener('blur', (e) => { if (e.target.value.trim()) check(id); });
  $('#' + id).addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) check(id); });
});

// A hosted copy must never pretend: there the last button leads to the working form on masterasia.pl
const hosted = /^http/.test(location.protocol) && !['localhost', '127.0.0.1'].includes(location.hostname);
