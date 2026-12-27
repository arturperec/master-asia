// Order page: menu with a basket, checkout and thank-you screen, all in one file. The address decides what is shown:
// #menu, #koszyk (the basket, a screen of its own on phones), #kasa and #gotowe, so the browser's Back button works.
// Rules read from the ordering system of masterasia.pl on 2026-12-27.
const ONLINE = ['BLIK', 'BLIK Płacę Później', 'Google Pay', 'Karta płatnicza', 'Szybki przelew', 'PayPo, zapłać później'];
const AT_DOOR = ['Gotówka', 'Karta przy odbiorze'];
const SHOPS = {
  mysliborz: { min: 30, fee: 10, free: 0, bag: 1, tip: true, eta: '30–45', pay: ONLINE },
  chojna: { min: 40, fee: 20, free: 150, bag: 0, tip: false, pay: [...ONLINE, ...AT_DOOR] },
};
const BOX = 2, NO_BOX = ['Dodatki', 'Napoje'], PER_BAG = 4; // a box for every dish, a paper bag for every four
const SAUCES = ['mieszany', 'ostry', 'łagodny'], NOODLES = ['na jajku', 'na sosie sojowym'], WITH_CHOICE = 'Makarony chińskie';
const ONE = { 'Makarony chińskie': 'Makaron chiński', 'Makarony sojowe': 'Makaron sojowy', 'Makaron pad thai': 'Makaron pad thai', 'Makaron udon': 'Makaron udon', 'Ryż smażony': 'Ryż smażony' };

const SAY = {
  pl: { add: 'Dodaj', less: 'Mniej', more: 'Więcej', box: 'Opakowania', dishes: 'Dania', ship: 'Dostawa', upTo: 'do', sum: 'Razem', noShip: 'Razem bez dostawy', tip: 'Napiwek', none: 'Bez napiwku',
    need: (n) => `Do zamówienia z dostawą brakuje ${n}.`, asap: 'Jak najszybciej', today: 'Dziś', tomorrow: 'Jutro', from: (d, t) => `Teraz jest zamknięte. Najbliższe zamówienia przyjmujemy: ${d}, ${t}.`, hours: (t) => `Zamówienia przyjmujemy dziś ${t}.`,
    eta: (t) => `Zwykle dowozimy w ${t} minut.`, sauce: 'sos', bar: 'Twoje zamówienie', when: 'Kiedy', where: 'Dokąd', pick: 'Odbiór', pay: 'Płatność', price: 'Do zapłaty', plus: '+ dostawa' },
  en: { add: 'Add', less: 'Less', more: 'More', box: 'Packaging', dishes: 'Dishes', ship: 'Delivery', upTo: 'up to', sum: 'Total', noShip: 'Total without delivery', tip: 'Tip', none: 'No tip',
    need: (n) => `Add ${n} more to order with delivery.`, asap: 'As soon as possible', today: 'Today', tomorrow: 'Tomorrow', from: (d, t) => `We are closed now. The next orders: ${d}, ${t}.`, hours: (t) => `We take orders today ${t}.`,
    eta: (t) => `Delivery usually takes ${t} minutes.`, sauce: 'sauce:', bar: 'Your order', when: 'When', where: 'Address', pick: 'Pickup', pay: 'Payment', price: 'To pay', plus: '+ delivery' },
  de: { add: 'Hinzufügen', less: 'Weniger', more: 'Mehr', box: 'Verpackung', dishes: 'Gerichte', ship: 'Lieferung', upTo: 'bis', sum: 'Summe', noShip: 'Summe ohne Lieferung', tip: 'Trinkgeld', none: 'Ohne Trinkgeld',
    need: (n) => `Für eine Lieferung fehlen noch ${n}.`, asap: 'So bald wie möglich', today: 'Heute', tomorrow: 'Morgen', from: (d, t) => `Jetzt geschlossen. Nächste Bestellungen: ${d}, ${t}.`, hours: (t) => `Bestellungen heute ${t}.`,
    eta: (t) => `Die Lieferung dauert meist ${t} Minuten.`, sauce: 'Soße:', bar: 'Ihre Bestellung', when: 'Wann', where: 'Adresse', pick: 'Abholung', pay: 'Zahlung', price: 'Zu zahlen', plus: '+ Lieferung' },
};
const say = () => SAY[lang];
const money = (n) => (Number.isInteger(n) ? n : n.toFixed(2).replace('.', lang === 'en' ? '.' : ',')) + '\u00a0zł';
const low = (s) => s[0].toLowerCase() + s.slice(1);

// Dishes and the basket. A dish is known by its category and name, a noodle dish also by its noodles and sauce.
const find = (cat, name) => { const d = MENU[cat]?.items.find((x) => x[0] === name); return d && d[3] !== null ? d : null; };
const full = (cat, name) => { const n = tr(name); return ONE[cat] ? `${tr(ONE[cat])} ${low(n)}` : n; };
let bag = [];
try { bag = JSON.parse(recall('bag') || '[]').filter((l) => find(l.cat, l.name) && l.n > 0 && l.n < 100 && (l.cat !== WITH_CHOICE || (NOODLES.includes(l.noodle) && SAUCES.includes(l.sauce)))); } catch { bag = []; }
const same = (a, b) => a.cat === b.cat && a.name === b.name && a.noodle === b.noodle && a.sauce === b.sauce;
const change = (dish, by) => {
  const l = bag.find((x) => same(x, dish));
  if (l) l.n = Math.min(99, l.n + by); else if (by > 0) bag.push({ ...dish, n: by });
  bag = bag.filter((x) => x.n > 0); remember('bag', JSON.stringify(bag)); draw();
};
let mode = recall('mode') === 'pickup' ? 'pickup' : 'delivery', tip = 0, when = null, method = null;
const sums = () => {
  const shop = SHOPS[host], n = bag.reduce((s, l) => s + l.n, 0), boxed = bag.reduce((s, l) => s + (NO_BOX.includes(l.cat) ? 0 : l.n), 0);
  const dishes = bag.reduce((s, l) => s + l.n * find(l.cat, l.name)[3], 0), goods = dishes + boxed * BOX, box = boxed * BOX + shop.bag * Math.ceil(boxed / PER_BAG);
  const free = mode === 'delivery' && shop.free > 0 && goods >= shop.free, sum = dishes + box, extra = shop.tip ? Math.round(sum * tip) / 100 : 0;
  return { n, dishes, box, free, tip: extra, total: sum + extra, short: mode === 'delivery' ? Math.max(0, shop.min - goods) : 0 };
};

// Opening hours for orders. Outside them the guest can still order for the next open day.
const hoursOn = (d) => (CLOSED.includes(iso(d)) ? null : TOWNS[host].drive[(d.getDay() + 6) % 7].split('–').map(mins));
const minute = now.getHours() * 60 + now.getMinutes();
const plan = () => {
  for (let i = 0; i < 14; i++) {
    const d = at(start.getFullYear(), start.getMonth(), start.getDate() + i), h = hoursOn(d); if (!h) continue;
    const [open, close] = h, asap = !i && minute >= open && minute < close, all = [];
    for (let m = Math.ceil((open + 60) / 30) * 30; m <= close - 30; m += 30) if (i || m >= minute + 60) all.push(m);
    if (asap || all.length) return { i, d, open, close, asap, all };
  }
  return { i: 0, d: start, open: 0, close: 0, asap: false, all: [] };
};
const dayName = (p) => (p.i === 0 ? say().today : p.i === 1 ? say().tomorrow : date(p.d, { weekday: 'long', day: 'numeric', month: 'long' }));
const whenText = () => (when === 'asap' ? say().asap : `${dayName(plan())}, ${clock(when)}`);

// The menu: every category one after another
const cats = Object.keys(MENU).filter((c) => MENU[c].items.some((d) => d[3] !== null));
const list = $('.list'), jumpBar = $('.jump');
cats.forEach((cat, k) => {
  const m = MENU[cat], head = make('div', 'cap', make('h2', '', cat));
  if (m.img) { const i = make('img'); i.width = m.w; i.height = m.h; i.loading = 'lazy'; i.src = `img/${m.img}.webp`; i.alt = m.alt; head.append(make('div', 'pl', i)); }
  const rows = make('ul', 'rows', ...m.items.filter((d) => d[3] !== null).map(([name, desc, , price, size, more]) => {
    const b = make('b', '', name), text = make('div', 'text', b); if (size) text.append(make('small', '', size)); text.append(make('p', '', more || desc));
    const q = make('div', 'qty'); q.dataset.own = ''; q.dataset.cat = cat; q.dataset.name = name;
    return make('li', '', text, make('span', 'zl', zl(price)), q);
  }));
  const box = make('section', 'cat-box', head, rows); box.id = 'k' + k; list.append(box);
  const a = make('a', '', cat); a.href = '#k' + k; jumpBar.append(a);
});

// Buttons beside a dish and in the basket
const sign = (plus) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<path d="M1 8h14${plus ? 'M8 1v14' : ''}" fill="none" stroke="currentColor" stroke-width="1.5"></path>`; return s; };
const stepper = (dish, n, label, choice) => {
  const btn = (by) => { const b = make('button', 'step', sign(by > 0)); b.type = 'button'; b.dataset.by = by; b.setAttribute('aria-label', `${by > 0 ? (n ? say().more : say().add) : say().less}: ${label}`); b.addEventListener('click', () => (choice ? ask(dish) : change(dish, by))); return b; };
  return n && !choice ? [btn(-1), make('span', 'n', String(n)), btn(1)] : n ? [make('span', 'n', String(n)), btn(1)] : [btn(1)];
};
// Only what changed is replaced, and the keyboard focus stays on the same button
const put = (box, key, nodes) => {
  if (box.dataset.key === key) return;
  const on = box.contains(document.activeElement) ? document.activeElement.dataset.by : null; box.dataset.key = key; box.replaceChildren(...nodes());
  if (on) (box.querySelector(`[data-by="${on}"]`) || box.querySelector('[data-by]'))?.focus({ preventScroll: true });
};
const pair = (name, value, cls) => make('div', cls || '', make('dt', '', name), make('dd', '', value));
const lines = $('.lines'), aside = $('.side2');
const extras = (l) => (l.noodle ? `${tr(l.noodle)}, ${lang === 'pl' ? `sos ${l.sauce}` : `${say().sauce} ${tr(l.sauce)}`}` : '');

const draw = () => {
  const s = sums(), shop = SHOPS[host], w = say();
  $$('.list .qty').forEach((q) => {
    const { cat, name } = q.dataset, n = bag.filter((l) => l.cat === cat && l.name === name).reduce((a, l) => a + l.n, 0);
    put(q, n + lang, () => stepper({ cat, name }, n, full(cat, name), cat === WITH_CHOICE)); q.closest('li').classList.toggle('in', n > 0);
  });
  const keys = bag.map((l) => [l.cat, l.name, l.noodle, l.sauce].join('|'));
  [...lines.children].forEach((li) => { if (!keys.includes(li.dataset.id)) { if (li.contains(document.activeElement)) aside.querySelector('h2').focus(); li.remove(); } });
  bag.forEach((l, i) => {
    let li = [...lines.children].find((x) => x.dataset.id === keys[i]);
    if (!li) { li = make('li', '', make('div', 'text', make('b'), make('p')), make('span', 'zl'), make('div', 'qty')); li.dataset.id = keys[i]; lines.append(li); }
    li.querySelector('b').textContent = full(l.cat, l.name); li.querySelector('p').textContent = extras(l); li.querySelector('.zl').textContent = money(l.n * find(l.cat, l.name)[3]);
    li.style.setProperty('--n', `"${l.n} × "`);
    const { n, ...dish } = l; put(li.querySelector('.qty'), n + lang, () => stepper(dish, n, full(l.cat, l.name)));
  });
  page.classList.toggle('has', bag.length > 0);
  const rows = [pair(w.dishes, money(s.dishes))];
  if (s.box) rows.push(pair(w.box, money(s.box)));
  if (mode === 'delivery') rows.push(pair(w.ship, s.free ? money(0) : `${w.upTo} ${money(shop.fee)}`));
  if (s.tip) rows.push(pair(w.tip, money(s.tip)));
  rows.push(pair(mode === 'delivery' && !s.free ? w.noShip : w.sum, money(s.total), 'all'));
  $('.sums dl').replaceChildren(...rows);
  $('.need').textContent = s.short ? w.need(money(s.short)) : ''; $('.need').hidden = !s.short;
  const go = $('.topay'); if (s.short) { go.removeAttribute('href'); go.setAttribute('aria-disabled', 'true'); } else { go.href = '#kasa'; go.removeAttribute('aria-disabled'); }
  const bar = $('.tobag'); bar.hidden = !s.n; bar.replaceChildren(make('span', '', `${w.bar} (${s.n})`), make('span', '', money(s.total)));
  $('.send2').textContent = tr(AT_DOOR.includes(method) ? 'Zamów' : 'Zamów i zapłać');
  tips();
};

// Noodles need a choice of noodles and sauce
const opt = $('.opt'); let asked2 = null;
$('.noodles').append(...NOODLES.map((x) => radio('noodle', x, false, 'way', x)));
$('.sauces').append(...SAUCES.map((x) => radio('sauce', x, x === 'mieszany', 'way', x)));
const ask = (dish) => {
  asked2 = dish; $('#e-noodle').hidden = true; opt.querySelector('form').reset(); optText(); opt.showModal();
};
const optText = () => { if (!asked2) return; $('#opt-name').textContent = full(asked2.cat, asked2.name); opt.querySelector('.btn').textContent = `${say().add}, ${money(find(asked2.cat, asked2.name)[3])}`; };
opt.addEventListener('submit', (e) => {
  e.preventDefault(); const f = new FormData(opt.querySelector('form')); if (!f.get('noodle')) { $('#e-noodle').hidden = false; opt.querySelector('[name=noodle]').focus(); return; }
  opt.close(); change({ ...asked2, noodle: f.get('noodle'), sauce: f.get('sauce') }, 1);
});
opt.addEventListener('change', () => { if (opt.querySelector('[name=noodle]:checked')) $('#e-noodle').hidden = true; });
opt.addEventListener('click', (e) => { if (e.target === opt || e.target.closest('.shut')) opt.close(); });

// Town and way of getting the food
$('.places2').append(...HOSTS.map((k) => radio('town', k, k === host, 'place', make('b', '', TOWNS[k].name), make('small', '', WHERE[k][0]))));
$('.mode').append(...[['delivery', 'Dostawa'], ['pickup', 'Odbiór']].map(([k, t]) => radio('mode', k, k === mode, 'tab', t)));
const form = $('.pay');
const payWays = () => {
  const ways = SHOPS[host].pay; if (!ways.includes(method)) method = null;
  $('.methods').replaceChildren(...ways.map((x) => radio('method', x, x === method, 'way', x))); localize($('.methods'));
};
const tips = () => {
  const on = SHOPS[host].tip, s = sums(), base = s.total - s.tip; $('.tip').hidden = !on; if (!on) return;
  const box = $('.tips'), text = (x) => (x ? [`${x}%`, make('small', '', money(Math.round(base * x) / 100))] : [say().none]);
  if (!box.children.length) box.append(...[0, 10, 15, 20].map((x) => radio('tip', x, x === tip, 'way')));
  [...box.children].forEach((l) => l.lastChild.replaceChildren(...text(+l.firstChild.value)));
};
const timesOf = () => {
  const p = plan(), w = say(), span2 = `${clock(p.open)}–${clock(p.close)}`;
  if (when === 'asap' ? !p.asap : !p.all.includes(when)) when = p.asap ? 'asap' : null;
  $('#day').textContent = [p.asap ? w.hours(span2) : w.from(low(dayName(p)), span2), p.asap && mode === 'delivery' && SHOPS[host].eta ? w.eta(SHOPS[host].eta) : ''].join(' ').trim();
  $('.slots').replaceChildren(...(p.asap ? [radio('when', 'asap', when === 'asap', 'cell first', w.asap)] : []), ...p.all.map((m) => radio('when', m, m === when, 'cell', clock(m))));
};
const place = () => {
  const [street, city] = WHERE[host];
  $('.pick').replaceChildren(`${street}, ${city}`); const c = $('#city'); if (!c.value || HOSTS.some((k) => TOWNS[k].name === c.value)) c.value = TOWNS[host].name;
  const out = mode === 'delivery'; $('.to').hidden = !out; $('.from2').hidden = out;
  const h = $('.pay h1'), t = out ? 'Dostawa i\u00a0płatność' : 'Odbiór i\u00a0płatność'; h.firstChild.data = t; originals.set(h.firstChild, t); localize(h);
};
page.addEventListener('change', (e) => {
  const i = e.target;
  if (i.name === 'town') { host = i.value; remember('town', host); payWays(); timesOf(); place(); draw(); }
  if (i.name === 'mode') { mode = i.value; remember('mode', mode); timesOf(); place(); draw(); if (view === 'pay' && sums().short) location.hash = '#koszyk'; }
  if (i.name === 'when') { when = i.value === 'asap' ? 'asap' : +i.value; $('#e-when').hidden = true; }
  if (i.name === 'method') { method = i.value; $('#e-method').hidden = true; draw(); }
  if (i.name === 'tip') { tip = +i.value; draw(); }
  if (i.name === 'invoice') $('#nip-box').hidden = !i.checked;
});
const info = $('#info'); info.addEventListener('input', () => { info.style.height = 'auto'; info.style.height = info.scrollHeight + 1 + 'px'; });

// Which screen is shown
const VIEWS = { '#koszyk': 'bag', '#kasa': 'pay', '#gotowe': 'done' };
let view = 'menu', menuY = 0, sent = false;
const screen2 = (first) => {
  let next = VIEWS[location.hash] || 'menu';
  if ((next === 'done' && !sent) || (next === 'pay' && !sent && (!bag.length || sums().short))) { next = bag.length ? 'bag' : 'menu'; history.replaceState(null, '', next === 'bag' ? '#koszyk' : '#menu'); }
  // after sending, Back leads to an empty basket, never to the same order again
  if (sent && next !== 'done') { sent = false; bag = []; tip = 0; when = null; method = null; remember('bag', '[]'); form.reset(); $('#nip-box').hidden = true; payWays(); timesOf(); place(); draw(); if (next !== 'menu') { next = 'menu'; history.replaceState(null, '', '#menu'); } }
  if (next === view && !first) return;
  if (view === 'menu') menuY = lastY;
  view = next; page.dataset.view = next;
  if (!first || next !== 'menu') scrollTo({ top: next === 'menu' ? menuY : 0, behavior: 'instant' });
  if (next === 'pay' || next === 'done') { const t = $(next === 'pay' ? '.pay h1' : '.done'); t.tabIndex = -1; t.focus({ preventScroll: true }); }
  spy();
};
let lastY = 0; addEventListener('scroll', () => { if (view === 'menu') lastY = scrollY; }, { passive: true });
addEventListener('hashchange', () => { if (!/^#k\d/.test(location.hash)) screen2(); });

// The bar of categories follows the page; a click glides to the category without a new step in the browser's history
const heads = $$('.cat-box'), tabs = [...jumpBar.children]; let tabNow = -1, hold = 0;
const mark = (n) => {
  if (n === tabNow) return; tabNow = n;
  tabs.forEach((a, i) => { if (i === n) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  const a = tabs[n]; jumpBar.scrollTo({ left: a.offsetLeft - (jumpBar.clientWidth - a.offsetWidth) / 2, behavior: still.matches ? 'instant' : 'smooth' });
};
const spy = () => { if (view !== 'menu' || hold) return; let n = 0; heads.forEach((h, i) => { if (h.getBoundingClientRect().top <= 190) n = i; }); mark(n); };
addEventListener('scroll', () => { if (hold) { clearTimeout(hold); hold = setTimeout(() => { hold = 0; spy(); }, 160); } else spy(); }, { passive: true });
jumpBar.addEventListener('click', (e) => {
  const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const i = tabs.indexOf(a); mark(i);
  clearTimeout(hold); hold = setTimeout(() => { hold = 0; }, 700); heads[i].scrollIntoView();
});

// This is a design: nothing is ordered and nothing is paid here. A hosted copy leads to the working shop.
form.addEventListener('submit', (e) => {
  e.preventDefault();
  $('#e-when').hidden = when !== null; $('#e-method').hidden = !!method;
  const need = [...(mode === 'delivery' ? ['street', 'house', 'city'] : []), 'name', 'tel', 'email', ...(form.invoice.checked ? ['nip'] : [])], wrong = need.filter((id) => !check(id));
  const miss = when === null ? $('.slots input') : wrong.length ? $('#' + wrong[0]) : !method ? $('.methods input') : null;
  if (miss) { miss.focus({ preventScroll: true }); (miss.type === 'radio' ? miss.closest('fieldset') : miss).scrollIntoView({ block: 'center' }); return; }
  if (hosted) { location.href = TOWNS[host].shop; return; }
  const w = say(), tel = TOWNS[host].tel, a = $('.done .change a'); a.textContent = tel.replace(/ /g, '\u00a0'); a.href = 'tel:+48' + tel.replace(/ /g, '');
  finish = () => $('.what').replaceChildren(pair(say().when, whenText()), mode === 'delivery' ? pair(say().where, `${form.street.value.trim()} ${form.house.value.trim()}, ${form.city.value.trim()}`) : pair(say().pick, `${TOWNS[host].name}, ${WHERE[host][0]}`), pair(say().pay, tr(method)));
  finish(); sent = true; remember('bag', '[]'); location.hash = '#gotowe';
});
let finish = null;

redraw = (apply) => { apply(); $$('.list .qty, .lines .qty').forEach((q) => { delete q.dataset.key; }); timesOf(); optText(); draw(); if (sent && finish) finish(); };
payWays(); place(); startLang(); screen2(true); spy();
