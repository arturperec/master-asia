const MENU = {
"Zupy": [
  {"name":"Pho z kurczakiem","desc":"Bulion, makaron ryżowy, zioła","price":16},
  {"name":"Pho z wołowiną","desc":"Bulion wołowy, makaron ryżowy, zioła","price":20},
  {"name":"Pho z kaczką","desc":"Bulion, kaczka, makaron ryżowy","price":20},
  {"name":"Won Ton","desc":"Pierożki w aromatycznym bulionie","price":20},
  {"name":"Zupa słodko-pikantna","desc":"Klasyk kuchni chińskiej","price":20},
  {"name":"Zupa tajska z kurczakiem","desc":"Mleko kokosowe, trawa cytrynowa","price":23},
  {"name":"Zupa tajska z krewetkami","desc":"Mleko kokosowe, krewetki","price":25}],
"Makarony chińskie": [
  {"name":"Z kurczakiem","desc":"Smażony makaron pszenny z warzywami","price":36},
  {"name":"Z wieprzowiną","desc":"Smażony makaron pszenny z warzywami","price":36},
  {"name":"Z wołowiną","desc":"Smażony makaron pszenny z warzywami","price":45},
  {"name":"Z warzywami","desc":"Smażony makaron pszenny z warzywami","price":35},
  {"name":"Z krewetkami","desc":"Smażony makaron pszenny z warzywami","price":43},
  {"name":"Z kaczką","desc":"Smażony makaron pszenny z warzywami","price":46}],
"Makarony sojowe": [
  {"name":"Z kurczakiem","desc":"Delikatny, przezroczysty makaron z warzywami","price":36},
  {"name":"Z wieprzowiną","desc":"Delikatny, przezroczysty makaron z warzywami","price":36},
  {"name":"Z wołowiną","desc":"Delikatny, przezroczysty makaron z warzywami","price":45},
  {"name":"Z warzywami","desc":"Delikatny, przezroczysty makaron z warzywami","price":35},
  {"name":"Z krewetkami","desc":"Delikatny, przezroczysty makaron z warzywami","price":43},
  {"name":"Z kaczką","desc":"Delikatny, przezroczysty makaron z warzywami","price":46}],
"Makaron udon": [
  {"name":"Z kurczakiem","desc":"Grube japońskie kluski pszenne","price":38},
  {"name":"Z krewetkami po tajsku","desc":"Grube japońskie kluski pszenne","price":53},
  {"name":"Z wieprzowiną","desc":"Grube japońskie kluski pszenne","price":38},
  {"name":"Po tajsku z kurczakiem","desc":"Grube japońskie kluski pszenne","price":44},
  {"name":"Z wołowiną","desc":"Grube japońskie kluski pszenne","price":47},
  {"name":"Z warzywami","desc":"Grube japońskie kluski pszenne","price":37},
  {"name":"Z krewetkami","desc":"Grube japońskie kluski pszenne","price":45},
  {"name":"Z kaczką","desc":"Grube japońskie kluski pszenne","price":48}],
"Makaron pad thai": [
  {"name":"Z kurczakiem","desc":"Klasyczny tajski smażony makaron ryżowy","price":37},
  {"name":"Z wieprzowiną","desc":"Klasyczny tajski smażony makaron ryżowy","price":37},
  {"name":"Z wołowiną","desc":"Klasyczny tajski smażony makaron ryżowy","price":46},
  {"name":"Z warzywami","desc":"Klasyczny tajski smażony makaron ryżowy","price":36},
  {"name":"Z krewetkami","desc":"Klasyczny tajski smażony makaron ryżowy","price":43},
  {"name":"Z kaczką","desc":"Klasyczny tajski smażony makaron ryżowy","price":47}],
"Box": [
  {"name":"Makaron z kurczakiem","desc":"Wygodny box na wynos","price":28},
  {"name":"Ryż smażony z kurczakiem","desc":"Wygodny box na wynos","price":28},
  {"name":"Makaron z sajgonką (1 szt.)","desc":"Makaron + sajgonka","price":28}],
"Dania z wieprzowiny": [
  {"name":"Wieprzowina po chińsku","desc":"Warzywa, ryż, surówka","price":36},
  {"name":"Wieprzowina po seczuańsku","desc":"Pieprz seczuański, ostro","price":37},
  {"name":"Wieprzowina słodko-kwaśna","desc":"Z ananasem i papryką","price":36},
  {"name":"Wieprzowina po wietnamsku","desc":"Wietnamskie zioła i przyprawy","price":38}],
"Żeberka": [
  {"name":"Żeberka po chińsku","desc":"Warzywa, ryż, surówka","price":45},
  {"name":"Żeberka po seczuańsku","desc":"Ostro, pieprz seczuański","price":45}],
"Dania z drobiu": [
  {"name":"Kurczak po chińsku","desc":"Warzywa, ryż, surówka","price":36},
  {"name":"Kurczak chrupiący","desc":"W chrupiącej panierce","price":36},
  {"name":"Kurczak po seczuańsku","desc":"Ostry, pieprz seczuański","price":37},
  {"name":"Kurczak po tajsku","desc":"Aromatyczny, z ziołami","price":39},
  {"name":"Kurczak w cieście","desc":"W lekkim, chrupiącym cieście","price":36},
  {"name":"Kurczak San Hai","desc":"Specjalność szefa kuchni","price":38},
  {"name":"Kurczak po wietnamsku","desc":"Wietnamskie zioła i przyprawy","price":38},
  {"name":"Kurczak słodko-kwaśny","desc":"Z ananasem i papryką","price":36},
  {"name":"Kurczak słodko-pikantny","desc":"Balans słodyczy i ostrości","price":36},
  {"name":"Kurczak 5 smaków","desc":"Kompozycja pięciu smaków","price":36},
  {"name":"Kurczak Dragon","desc":"Pikantny, z chili i imbirem","price":40},
  {"name":"Kurczak curry","desc":"Żółte, zielone lub czerwone, z mlekiem kokosowym","price":36},
  {"name":"Udko po chińsku","desc":"Warzywa, ryż, surówka","price":38},
  {"name":"Udko po seczuańsku","desc":"Ostre, pieprz seczuański","price":39},
  {"name":"Udko po tajsku","desc":"Tajskie zioła i przyprawy","price":41},
  {"name":"Skrzydełka chrupiące","desc":"Chrupiące skrzydełka w panierce","price":38},
  {"name":"Skrzydełka Dragon","desc":"Pikantne, w sosie Dragon","price":40},
  {"name":"Filet chrupiący po tajsku","desc":"Chrupiąca panierka, sos tajski","price":42},
  {"name":"Filet chrupiący po chińsku","desc":"Sos chiński","price":39},
  {"name":"Filet chrupiący po seczuańsku","desc":"Ostro","price":40}],
"Dania z wołowiny": [
  {"name":"Wołowina po chińsku","desc":"Warzywa, ryż, surówka","price":45},
  {"name":"Wołowina po seczuańsku","desc":"Pieprz seczuański, ostro","price":46},
  {"name":"Wołowina słodko-kwaśna","desc":"Z ananasem i papryką","price":45},
  {"name":"Wołowina po wietnamsku","desc":"Zioła i przyprawy wietnamskie","price":47}],
"Kaczka": [
  {"name":"Kaczka po chińsku","desc":"Warzywa, ryż, surówka","price":46},
  {"name":"Kaczka po seczuańsku","desc":"Ostro, pieprz seczuański","price":47},
  {"name":"Kaczka chrupiąca","desc":"Chrupiąca panierka","price":49},
  {"name":"Kaczka słodko-kwaśna","desc":"Z ananasem i papryką","price":46},
  {"name":"Kaczka po wietnamsku","desc":"Wietnamskie zioła","price":48}],
"Ryż smażony": [
  {"name":"Z kurczakiem","desc":"Z groszkiem i warzywami","price":38},
  {"name":"Z wieprzowiną","desc":"Z groszkiem i warzywami","price":38},
  {"name":"Z wołowiną","desc":"Z groszkiem i warzywami","price":47},
  {"name":"Z warzywami","desc":"Z groszkiem i warzywami","price":37},
  {"name":"Z krewetkami","desc":"Z groszkiem i warzywami","price":45},
  {"name":"Z kaczką","desc":"Z groszkiem i warzywami","price":48}],
"Krewetki": [
  {"name":"Krewetki chrupiące","desc":"Tempura, sos słodko-pikantny","price":44},
  {"name":"Krewetki po chińsku","desc":"Warzywa, ryż","price":43},
  {"name":"Krewetki po seczuańsku","desc":"Ostro, pieprz seczuański","price":44},
  {"name":"Krewetki po wietnamsku","desc":"Zioła wietnamskie","price":45},
  {"name":"Krewetki po tajsku","desc":"Tajskie zioła i przyprawy","price":46},
  {"name":"Krewetki chrupiące po tajsku","desc":"Chrupiące, sos tajski","price":49},
  {"name":"Krewetki chrupiące po chińsku","desc":"Chrupiące, sos chiński","price":47}],
"Dorsz": [
  {"name":"Dorsz po chińsku","desc":"Warzywa, ryż, surówka","price":42},
  {"name":"Dorsz po seczuańsku","desc":"Ostro, pieprz seczuański","price":43},
  {"name":"Dorsz po tajsku","desc":"Tajskie zioła i przyprawy","price":45},
  {"name":"Dorsz 5 smaków","desc":"Kompozycja pięciu smaków","price":42},
  {"name":"Dorsz Dragon","desc":"Pikantny, wyrazisty","price":45}],
"Przystawki": [
  {"name":"Frytki","desc":"Klasyczne, złociste","price":10},
  {"name":"Frytki po wietnamsku","desc":"Z ziołami i sosem","price":16},
  {"name":"Sajgonki (3 szt.)","desc":"Chrupiące roladki, sos słodko-kwaśny","price":21},
  {"name":"Zestaw sajgonek","desc":"Większa porcja sajgonek","price":25},
  {"name":"Pierogi po wietnamsku","desc":"Nadziewane wieprzowiną i warzywami","price":20}],
"Desery": [
  {"name":"Banan w cieście","desc":"Na ciepło, chrupiący","price":21},
  {"name":"Ananas w cieście","desc":"Na ciepło, chrupiący","price":21}],
"Dodatki": [
  {"name":"Ryż","desc":"Porcja białego ryżu","price":4},
  {"name":"Ryż smażony na jajku","desc":"Porcja","price":6},
  {"name":"Makaron chiński","desc":"Porcja","price":6},
  {"name":"Udon","desc":"Porcja","price":10},
  {"name":"Makaron sojowy","desc":"Porcja","price":6},
  {"name":"Pad thai","desc":"Porcja","price":6},
  {"name":"Sos","desc":"Dodatkowy sos","price":3},
  {"name":"Pojemnik","desc":"Opakowanie na wynos","price":2},
  {"name":"Surówka","desc":"Świeża surówka","price":5}]
};
const $ = (s) => document.querySelector(s), page = $('.ma'), status = $('[role=status]');
const still = matchMedia('(prefers-reduced-motion: reduce)');

// Loading placeholders, only while something is really loading.
// To look at them: loading.html holds them, index.html?view=demo plays them once, ?view=ready skips them.
const view = new URLSearchParams(location.search).get('view');
const stage = (n) => {
  page.classList.toggle('L', n < 1); page.classList.toggle('P', n < 2);
  page.setAttribute('aria-busy', n < 2); status.textContent = n < 1 ? tr('Wczytujemy stronę…') : '';
};
const unhide = () => { clearTimeout(MA.hold); page.classList.remove('hold'); };
clearTimeout(MA.rescue);
if (view === 'loading') { stage(0); unhide(); }
else if (view === 'demo') { stage(0); unhide(); setTimeout(() => stage(1), 1700); setTimeout(() => stage(2), 2300); }
else {
  // each photo keeps its own placeholder until that photo has arrived
  page.querySelectorAll('.pl img, .sq img, .night img, .brk img, .logo img').forEach((im) => {
    if (im.complete) return;
    const box = im.closest('.pl, .sq, .night, .brk, .logo'), done = () => box.classList.remove('wait');
    box.classList.add('wait'); im.addEventListener('load', done); im.addEventListener('error', done);
  });
  const show = () => {
    if (!page.classList.contains('hold')) { stage(2); return; }
    page.classList.add('now'); stage(2); unhide(); page.offsetWidth;
    requestAnimationFrame(() => page.classList.remove('now'));
  };
  const fonts = view === 'ready' ? 0 : Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 3000))]);
  // once seen, the placeholders stay at least half a second, so they never blink
  Promise.resolve(fonts).then(() => setTimeout(show, MA.shown ? Math.max(0, 500 - (performance.now() - MA.shown)) : 0));
}

// Menu categories: old rows fade out, height glides, new rows dissolve in from their placeholders
const rows = $('.rows'), panel = rows.parentNode, cats = [...document.querySelectorAll('.cat')];
cats.forEach((c) => { c.dataset.key = c.textContent.trim(); }); // the Polish name is the key to MENU
const span = (text, css) => { const s = document.createElement('span'); s.className = 't'; s.textContent = text; if (css) s.style.cssText = css; return s; };
const row = (r, i) => {
  const li = document.createElement('li'), d = document.createElement('div'), p = document.createElement('span');
  li.style.setProperty('--d', Math.min(i * 22, 240) + 'ms');
  d.append(span(r.name, 'font-weight:500'), document.createElement('br'), span(r.desc, 'font-size:15px;color:var(--mute)'));
  p.style.cssText = 'white-space:nowrap;font-variant-numeric:tabular-nums'; p.append(span(r.price + '\u00a0zł'));
  li.append(d, p); return li;
};
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, still.matches ? 0 : ms));
cats.forEach((c) => c.addEventListener('click', () => {
  if (c.getAttribute('aria-pressed') === 'true') return;
  const name = c.dataset.key;
  cats.forEach((x) => x.setAttribute('aria-pressed', x === c));
  timers.forEach(clearTimeout); timers = [];
  panel.setAttribute('aria-busy', true); status.textContent = tr('Wczytujemy dania…');
  rows.style.height = rows.offsetHeight + 'px';
  rows.classList.add('out');
  later(() => {
    panel.querySelector('h3').textContent = name; localize(panel.querySelector('h3').parentNode);
    panel.classList.add('L');
    rows.replaceChildren(...MENU[name].map(row)); localize(rows);
    const from = rows.offsetHeight;
    rows.style.height = 'auto'; const to = rows.offsetHeight;
    rows.style.height = from + 'px'; rows.offsetHeight;
    rows.style.height = to + 'px'; rows.classList.remove('out');
  }, 200);
  later(() => { panel.classList.remove('L'); panel.setAttribute('aria-busy', false); status.textContent = ''; }, 620);
  later(() => { rows.style.height = ''; }, 900);
}));

// Dish gallery: arrows, arrow keys and mouse drag share one glide, so quick clicks never restart it
const rail = $('.rail'), cards = [...rail.children], [prev, next] = document.querySelectorAll('.arr');
let pos = 0, target = 0, speed = 0, frame = 0, last = 0;
const max = () => rail.scrollWidth - rail.clientWidth;
const stop = (i) => Math.min(max(), cards[i].offsetLeft - cards[0].offsetLeft);
const nearest = (x) => cards.reduce((best, _, i) => (Math.abs(stop(i) - x) < Math.abs(stop(best) - x) ? i : best), 0);
const ends = () => { const x = frame ? target : rail.scrollLeft; prev.disabled = x < 2; next.disabled = x > max() - 2; };
const halt = () => { cancelAnimationFrame(frame); frame = 0; speed = 0; rail.classList.remove('glide'); };
const tick = (now) => {
  const dt = Math.min(Math.max(now - last, 0), 40) / 1000, w = 8.5; last = now;
  const gap = pos - target, t = (speed + w * gap) * dt, e = Math.exp(-w * dt); // critically damped spring
  speed = (speed - w * t) * e; pos = target + (gap + t) * e;
  if (Math.abs(target - pos) < 0.4 && Math.abs(speed) < 8) { rail.scrollLeft = target; halt(); ends(); return; }
  rail.scrollLeft = pos; frame = requestAnimationFrame(tick);
};
const glide = (x) => {
  target = Math.max(0, Math.min(max(), x));
  if (still.matches) { rail.scrollLeft = target; return; }
  if (!frame) { pos = rail.scrollLeft; last = performance.now(); rail.classList.add('glide'); frame = requestAnimationFrame(tick); }
  ends();
};
const step = (d) => { const x = frame ? target : rail.scrollLeft; let i = nearest(x) + d; i = Math.max(0, Math.min(cards.length - 1, i)); glide(stop(i)); };
prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));
rail.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } });
rail.addEventListener('scroll', ends, { passive: true });
rail.addEventListener('wheel', halt, { passive: true });
rail.addEventListener('touchstart', halt, { passive: true });
rail.querySelectorAll('img').forEach((i) => { i.draggable = false; });
let drag = null;
rail.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' || e.button) return;
  halt(); drag = { x: e.clientX, from: rail.scrollLeft, px: e.clientX, t: e.timeStamp, v: 0 };
  rail.setPointerCapture(e.pointerId); rail.classList.add('drag', 'glide');
});
rail.addEventListener('pointermove', (e) => {
  if (!drag) return;
  rail.scrollLeft = drag.from + drag.x - e.clientX;
  const dt = e.timeStamp - drag.t;
  if (dt > 0) { drag.v = 0.7 * ((drag.px - e.clientX) / dt) + 0.3 * drag.v; drag.px = e.clientX; drag.t = e.timeStamp; }
});
const drop = (e) => {
  if (!drag) return;
  const v = e.timeStamp - drag.t > 80 ? 0 : drag.v; drag = null; rail.classList.remove('drag');
  const goal = stop(nearest(rail.scrollLeft + v * 260));
  glide(goal); speed = Math.max(-3000, Math.min(3000, v * 1000));
};
rail.addEventListener('pointerup', drop); rail.addEventListener('pointercancel', drop);
addEventListener('resize', ends); ends();

// Top bar gets slim after the first bit of scrolling
const bar = $('.bar'), slim = () => bar.classList.toggle('slim', scrollY > 24);
addEventListener('scroll', slim, { passive: true }); slim();

// Phone menu
const sheet = $('#sheet'), burger = $('.burger');
const nav = (open) => { sheet.hidden = !open; burger.setAttribute('aria-expanded', open); (open ? sheet.querySelector('button') : burger).focus({ preventScroll: true }); };
burger.addEventListener('click', () => nav(true));
sheet.addEventListener('click', (e) => { if (e.target.closest('a,button')) nav(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) nav(false); });

// Guest quotes from reviews.js, three at a time. The set changes every 7 seconds,
// except off screen and with reduced motion. Choosing a set by hand stops the rotation.
const voices = $('.voices'), picks = $('.picks'), sets = [];
REVIEWS.forEach((r, i) => {
  if (i % 3 === 0) { const d = document.createElement('div'); d.className = 'trio'; sets.push(d); }
  const f = document.createElement('figure'), q = document.createElement('blockquote'), by = document.createElement('figcaption');
  // one-letter words never hang at the end of a line
  const pl = '„' + r.text.replace(/(?<=^|\s)([aiouwz])\s/gi, '$1\u00a0') + '”';
  q.append(span(pl)); const key = pl.replace(/\s+/g, ' ');
  EN[key] = '“' + r.en + '”'; DE[key] = '„' + r.de + '“';
  by.innerHTML = `<i class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${r.source === 'Google' ? 'google' : 'facebook'}"></use></svg></i>`;
  by.append(span(`${r.name}, ${r.town}`));
  f.append(q, by); sets[sets.length - 1].append(f);
});
$('.stack').append(...sets);
let turn = 0, seen = false, manual = false;
const say = (n) => {
  turn = n;
  sets.forEach((d, i) => { d.classList.toggle('off', i !== n); d.setAttribute('aria-hidden', i !== n); });
  [...picks.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
};
if (sets.length > 1) picks.append(...sets.map((d, i) => {
  const b = document.createElement('button'); b.type = 'button';
  b.setAttribute('aria-label', `Opinie, zestaw ${i + 1} z ${sets.length}`);
  b.addEventListener('click', () => { manual = true; say(i); }); return b;
}));
say(0);
new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; }, { threshold: 0.3 }).observe(voices);
let waited = 0;
setInterval(() => {
  if (sets.length < 2 || manual || !seen || document.hidden || still.matches || page.classList.contains('L')) return;
  if (++waited >= 7) { waited = 0; say((turn + 1) % sets.length); }
}, 1000);

// The top bar marks the section on screen: one line glides under the links, on phones its name fades in beside the logo
const links = [...document.querySelectorAll('.nav a.n, .sheet a')], here = $('.here'), ink = $('.ink');
const parts = [...new Set(links.map((a) => a.hash))].map((h) => $(h));
let current, jump = 0, swap = 0;
let inkX = 0, inkW = 0;
const draw = (x, w) => { inkX = x; inkW = w; ink.style.transform = `translate3d(${x}px,0,0) scaleX(${w / 100})`; };
const underline = (a, glide) => {
  const x = a ? a.offsetLeft : inkX, w = a ? a.offsetWidth : 0;
  if (x === inkX && w === inkW) return;
  // it only glides from another link; the first time it grows in place, and at the top of the page it shrinks away
  if (a && !(glide && inkW)) { ink.classList.add('set'); draw(x, glide ? 0 : w); ink.offsetWidth; ink.classList.remove('set'); }
  draw(x, w);
};
const show = (now, glide) => {
  current = now;
  links.forEach((a) => { if (now && a.hash === '#' + now.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  const a = now && links.find((l) => l.hash === '#' + now.id), name = a ? a.textContent.trim() : '';
  underline(a, glide);
  clearTimeout(swap);
  const write = () => { if (name) here.textContent = name; here.classList.toggle('on', !!name); here.classList.remove('swap'); };
  if (glide && name && here.classList.contains('on')) { here.classList.add('swap'); swap = setTimeout(write, 180); } else write();
};
const mark = () => {
  if (jump) return;
  const line = innerHeight * 0.4, now = parts.filter((p) => p.getBoundingClientRect().top <= line).pop();
  if (now !== current) show(now, true);
};
// A click sends the line straight to its link; it waits there until the page has arrived
const arrive = (ms) => { clearTimeout(jump); jump = setTimeout(() => { jump = 0; mark(); }, ms); };
const letGo = () => { if (jump) { clearTimeout(jump); jump = 0; mark(); } };
page.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const to = parts.find((p) => '#' + p.id === a.hash);
  if (to !== current) show(to, true);
  arrive(500);
});
addEventListener('scroll', () => { if (jump) arrive(160); else mark(); }, { passive: true });
addEventListener('wheel', letGo, { passive: true }); addEventListener('touchmove', letGo, { passive: true });
addEventListener('resize', () => { mark(); show(current, false); });
document.fonts.ready.then(() => show(current, false));

// Language: the flag shows the language of the page and opens the choice. ?lang=en or ?lang=de opens that version.
const flag = $('.flag'), langs = $('#langs'), title = document.title;
const LANGS = { pl: ['Język: polski', ''], en: ['Language: English', 'Translated from Polish'], de: ['Sprache: Deutsch', 'Aus dem Polnischen übersetzt'] };
const setLang = (to) => {
  // the section being read stays where it is, although the new text is longer or shorter
  const at = current && current.getBoundingClientRect().top, root = document.documentElement;
  root.style.overflowAnchor = 'none';
  lang = to; document.documentElement.lang = to; document.title = tr(title); localize(page);
  flag.setAttribute('aria-label', LANGS[to][0]); flag.querySelector('use').setAttribute('href', '#f-' + to); $('.note').textContent = LANGS[to][1];
  langs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.lang === to));
  rows.style.height = ''; ends();
  if (current) scrollBy({ top: current.getBoundingClientRect().top - at, behavior: 'instant' });
  requestAnimationFrame(() => requestAnimationFrame(() => { root.style.overflowAnchor = ''; }));
  mark(); show(current, false);
};
// Hovering opens the list and leaving closes it. A click (or tap, or Enter) keeps it open until the next click,
// a click elsewhere, Escape or a choice.
let pinned = false, leave = 0;
const pick = (open, pin = false) => { clearTimeout(leave); pinned = open && pin; langs.hidden = !open; flag.setAttribute('aria-expanded', open); };
flag.addEventListener('click', () => pick(!pinned, true));
$('.lang').addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(true, pinned); });
$('.lang').addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !pinned) leave = setTimeout(() => pick(false), 180); });
langs.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  pick(false); flag.focus({ preventScroll: true });
  if (b.lang === lang) return;
  try { localStorage.setItem('lang', b.lang); } catch { /* private window: the choice lasts until the page is closed */ }
  if (document.startViewTransition && !still.matches) document.startViewTransition(() => setLang(b.lang)); else setLang(b.lang);
});
addEventListener('pointerdown', (e) => { if (!e.target.closest('.lang')) pick(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !langs.hidden) { pick(false); flag.focus({ preventScroll: true }); } });
$('.lang').addEventListener('focusout', (e) => { if (e.relatedTarget && !e.relatedTarget.closest('.lang')) pick(false); });
const saved = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
const first = new URLSearchParams(location.search).get('lang') || saved();
setLang(Object.hasOwn(LANGS, first || '') ? first : 'pl');
