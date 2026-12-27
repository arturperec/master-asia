// Reservation page. Same rules as the form on masterasia.pl: every quarter of an hour from opening
// until two hours before closing, 1 to 30 guests, no bookings on the days in CLOSED (forms.js).
const LAST = 120, MONTHS = 12; // minutes before closing, months ahead

const slots = (where, d) => {
  if (d < start || CLOSED.includes(iso(d))) return [];
  const [open, close] = TOWNS[where].open[(d.getDay() + 6) % 7].split('-').map(mins), all = [];
  for (let m = open; m <= close - LAST; m += 15) if (iso(d) !== iso(start) || m > now.getHours() * 60 + now.getMinutes()) all.push(m);
  return all;
};

const form = $('.paper form'), people = $('#people');
let day = start, time = null;
while (!slots(host, day).length) day = at(day.getFullYear(), day.getMonth(), day.getDate() + 1);
let view = at(day.getFullYear(), day.getMonth(), 1);
const edge = at(start.getFullYear(), start.getMonth() + MONTHS, 1);

// Words this page writes itself, in the three languages
const SAY = {
  pl: { week: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'], time: 'Wybierz godzinę', one: 'osoba', few: 'osoby', many: 'osób', other: 'osób' },
  en: { week: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], time: 'Choose a time', one: 'guest', other: 'guests' },
  de: { week: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], time: 'Uhrzeit wählen', one: 'Person', other: 'Personen' },
};
const guests = () => { const n = +people.value || 1; return `${n}\u00a0${SAY[lang][new Intl.PluralRules(lang).select(n)]}`; };

// What has been chosen so far, in large letters beside the form (on phones above the button)
const summary = () => {
  const rows = [TOWNS[host].name, date(day, { weekday: 'long', day: 'numeric', month: 'long' }), time === null ? SAY[lang].time : clock(time), guests()];
  $$('.sum').forEach((box) => rows.forEach((text, i) => {
    const p = box.children[i] || box.appendChild(make('p')); p.classList.toggle('open', i === 2 && time === null);
    if (p.textContent !== text) p.textContent = text;
  }));
};

// Restaurant
$('.places2').append(...HOSTS.map((k) => radio('town', k, k === host, 'place', make('b', '', TOWNS[k].name), make('small', '', WHERE[k][0]))));

// Calendar: one day can be reached with Tab, the arrow keys move from there
const days = $('.days');
const calendar = (focus) => {
  const y = view.getFullYear(), m = view.getMonth(), blank = (view.getDay() + 6) % 7, count = at(y, m + 1, 0).getDate();
  $('.month .name').textContent = date(view, { month: 'long', year: 'numeric' });
  $('.head').replaceChildren(...SAY[lang].week.map((w) => make('span', '', w)));
  const cells = Array.from({ length: count }, (_, i) => {
    const d = at(y, m, i + 1), b = make('button', '', String(i + 1)), chosen = iso(d) === iso(day);
    b.type = 'button'; b.dataset.d = i + 1; b.disabled = !slots(host, d).length; b.tabIndex = -1;
    if (!i) b.style.gridColumnStart = blank + 1;
    b.setAttribute('aria-label', date(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })); b.setAttribute('aria-pressed', chosen);
    if (iso(d) === iso(start)) b.setAttribute('aria-current', 'date');
    return b;
  });
  days.replaceChildren(...cells);
  const free = cells.filter((b) => !b.disabled), tab = cells.find((b) => +b.dataset.d === focus && !b.disabled) || cells.find((b) => b.getAttribute('aria-pressed') === 'true' && !b.disabled) || free[0];
  if (tab) { tab.tabIndex = 0; if (focus) tab.focus({ preventScroll: true }); }
  $('[data-m="-1"]').disabled = view <= start; $('[data-m="1"]').disabled = view >= edge;
};
$$('[data-m]').forEach((b) => b.addEventListener('click', () => { view = at(view.getFullYear(), view.getMonth() + +b.dataset.m, 1); calendar(); }));
days.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; day = at(view.getFullYear(), view.getMonth(), +b.dataset.d); calendar(+b.dataset.d); times(); });
days.addEventListener('keydown', (e) => {
  const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], b = e.target.closest('button'); if (!by || !b) return;
  e.preventDefault();
  // over the closed days, also into the next or the previous month
  let d = at(view.getFullYear(), view.getMonth(), +b.dataset.d + by);
  const end = at(edge.getFullYear(), edge.getMonth() + 1, 0);
  while (d >= start && d <= end && !slots(host, d).length) d = at(d.getFullYear(), d.getMonth(), d.getDate() + Math.sign(by));
  if (d < start || d > end) return;
  view = at(d.getFullYear(), d.getMonth(), 1); calendar(d.getDate());
});

// Time: first the hour, then its quarters
const hours = $('.hours'), quarters = $('.quarters');
const times = () => {
  const all = slots(host, day), h = time === null ? null : Math.floor(time / 60);
  if (time !== null && !all.includes(time)) { time = null; return times(); }
  hours.replaceChildren(...[...new Set(all.map((m) => Math.floor(m / 60)))].map((x) => radio('hour', x, x === h, 'cell', String(x))));
  minutes(); summary();
};
const minutes = () => {
  const h = time === null ? -1 : Math.floor(time / 60);
  quarters.replaceChildren(...slots(host, day).filter((m) => Math.floor(m / 60) === h).map((m) => radio('minute', m, m === time, 'cell', clock(m))));
};
form.addEventListener('change', (e) => {
  const i = e.target;
  if (i.name === 'town') {
    host = i.value; remember('town', host);
    if (!slots(host, day).length) while (!slots(host, day).length) day = at(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    calendar(); times();
  }
  if (i.name === 'hour') { time = slots(host, day).find((m) => Math.floor(m / 60) === +i.value); minutes(); }
  if (i.name === 'minute') time = +i.value;
  if (i.name === 'hour' || i.name === 'minute') $('#e-time').hidden = true;
  if (i === people) count(+people.value || 1);
  summary();
});

// Guests
const count = (n) => {
  n = Math.max(1, Math.min(30, Math.round(n))); people.value = n;
  $('[data-p="-1"]').disabled = n === 1; $('[data-p="1"]').disabled = n === 30; summary();
};
$$('[data-p]').forEach((b) => b.addEventListener('click', () => count((+people.value || 1) + +b.dataset.p)));

const info = $('#info'), grow = () => { info.style.height = 'auto'; info.style.height = info.scrollHeight + 1 + 'px'; };
info.addEventListener('input', grow);

// This is a design: nothing is sent from here. On a hosted copy the button leads to the working form
// on masterasia.pl, so that no guest believes in a booking the restaurant never received.
form.addEventListener('submit', (e) => {
  e.preventDefault();
  $('#e-time').hidden = time !== null;
  const wrong = ['name', 'tel', 'email'].filter((id) => !check(id));
  if (time === null) { hours.querySelector('input').focus({ preventScroll: true }); $('.time').scrollIntoView({ block: 'center' }); return; }
  if (wrong.length) { const i = $('#' + wrong[0]); i.focus({ preventScroll: true }); i.scrollIntoView({ block: 'center' }); return; }
  if (hosted) { location.href = `${BOOK}#/r=master-asia-${host}`; return; }
  const call = $('.change a'), t = TOWNS[host].tel; call.textContent = t.replace(/ /g, '\u00a0'); call.href = 'tel:+48' + t.replace(/ /g, '');
  const done = $('.done'); form.hidden = true; done.hidden = false; page.classList.add('sent');
  scrollTo({ top: 0, behavior: 'instant' }); done.focus({ preventScroll: true });
});

count(2); calendar(); times();
redraw = (apply) => { apply(); calendar(); summary(); };
startLang();
