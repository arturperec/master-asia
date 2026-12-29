// The page's own player for phones that refuse to start a film: it unpacks the same file and draws it frame by frame, which needs no permission
const drawer = (clip, shown) => {
  const c = make('canvas'), ctx = c.getContext('2d'); let info, data, dec, frames = [], i = 0, round = 0, clock = 0, prev = 0, run = false, tries = 0;
  const open = () => {
    frames.forEach((f) => f.close()); frames = []; i = 0; round = Math.ceil(clock / info.long);  clock = round * info.long;
    dec = new VideoDecoder({ output: (f) => frames.push(f), error: () => { dec = null; if (tries++ < 5) setTimeout(open, 300); } });
    dec.configure({ codec: info.codec, codedWidth: info.w, codedHeight: info.h, description: Uint8Array.from(atob(info.head), (x) => x.charCodeAt(0)) });
  };
  const tick = (now) => {
    if (!run) return; requestAnimationFrame(tick);
    if (!dec || dec.state !== 'configured') return;
    if (frames.length) clock += Math.min(now - prev, 60) * 1000; prev = now;
    let f; while (frames.length && frames[0].timestamp <= clock) { if (f) f.close(); f = frames.shift(); }
    if (f) { ctx.drawImage(f, 0, 0, c.width, c.height); f.close(); if (!c.isConnected) shown(c); }
    while (frames.length + dec.decodeQueueSize < 8) {
      const [at, size, time, key] = info.frames[i];
      dec.decode(new EncodedVideoChunk({ type: key ? 'key' : 'delta', timestamp: round * info.long + time, data: new Uint8Array(data, at, size) }));
      if (++i === info.frames.length) { i = 0; round++; }
      if (dec.decodeQueueSize > 7) break;
    }
  };
  return {
    load: async () => {
      if (!window.VideoDecoder) throw new Error('no decoder');
      [info, data] = await Promise.all([fetch(clip.replace('.mp4', '.json')).then((r) => r.json()), fetch(clip).then((r) => r.arrayBuffer())]);
      c.width = info.w; c.height = info.h; open();
    },
    play: () => { if (!run && info) { run = true; prev = performance.now(); requestAnimationFrame(tick); } },
    pause: () => { run = false; },
  };
};

// The film on the first screen starts by itself, also with reduced motion (the owner of the page decided so; there is a pause button).
// Only data saver or a very slow connection keep the still picture with a play button
(() => {
  const film = $('.film'), v = film.querySelector('video'), hold = film.querySelector('.hold'), net = navigator.connection || {};
  const clip = innerWidth > 760 ? 'video/hero.mp4' : 'video/hero-s.mp4';
  let seen = true, held = net.saveData || /2g/.test(net.effectiveType || ''), mode = 'film', last = 0, stuck = 0;
  const face = (off) => {
    if (film.classList.contains('held') === off && !hold.hidden) return;
    film.classList.toggle('held', off); hold.hidden = false;
    hold.setAttribute('aria-label', off ? 'Odtwórz film' : 'Zatrzymaj film'); originals.delete(hold); localize(film);
  };
  const own = drawer(clip, (c) => { film.classList.remove('live'); v.before(c); face(held); });
  // older phones without a decoder: Safari can show the same file as a moving picture
  const moving = new Image(); moving.alt = '';
  moving.onload = () => { if (!held) v.before(moving); face(held); };
  moving.onerror = () => face(true);
  const swap = () => {
    if (mode !== 'film') return;
    mode = 'loading'; v.pause();
    own.load().then(() => { mode = 'own'; go(); }, () => { mode = 'picture'; go(); });
  };
  const go = () => {
    const on = seen && !held && !document.hidden;
    if (mode === 'own') { if (on) own.play(); else own.pause(); return; }
    if (mode === 'picture') { if (held) moving.remove(); else if (!moving.src) moving.src = clip; else if (moving.complete) v.before(moving); return; }
    if (mode === 'loading') return;
    if (!on) { v.pause(); return; }
    if (!v.src) v.src = clip;
    const p = v.play(); if (p) p.catch((e) => { if (e.name === 'NotAllowedError') swap(); });
  };
  v.muted = true; v.defaultMuted = true;
  v.addEventListener('playing', () => { if (mode === 'film') { film.classList.add('live'); face(false); } });
  // is it really moving? If not, the page draws it
  setInterval(() => {
    if (mode !== 'film') return;
    if (!seen || held || document.hidden || v.currentTime !== last) { last = v.currentTime; stuck = 0; return; }
    if (++stuck >= (v.readyState > 2 || film.classList.contains('live') ? 3 : 10)) swap();
  }, 500);
  // a tap on the film does the same as the button; if the film isn't moving yet, the tap starts it
  film.addEventListener('click', (e) => {
    if (!hold.contains(e.target) && !held && (hold.hidden || (mode === 'film' && v.paused))) { go(); return; }
    held = !film.classList.contains('held'); go(); face(held);
  });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }).observe(film);
  document.addEventListener('visibilitychange', go); addEventListener('pageshow', go);
  // the first touch anywhere is a permission too
  ['touchend', 'click'].forEach((n) => addEventListener(n, (e) => { if (mode === 'film' && !held && v.paused && !film.contains(e.target)) go(); }, { passive: true }));
  if (held) face(true); else go();
})();

// The chosen restaurant decides about the menu, prices, hours and the way of ordering
let town = Object.hasOwn(TOWNS, recall('town') || '') ? recall('town') : 'mysliborz';
let shelf = 'Zupy';
const dishes = (cat) => MENU[cat].items.filter((d) => d[TOWNS[town].price] !== null);

$$('.towns').forEach((box) => Object.entries(TOWNS).forEach(([key, t]) => {
  const b = make('button', '', make('b', '', t.name)); b.type = 'button'; b.dataset.town = key;
  if (box.classList.contains('wide')) b.append(make('span', '', make('span', '', 'Dziś'), ' ', make('span', 'zl', t.open[today])), make('span', 'how', t.online ? 'Zamówienia online' : 'Zamówienia przez telefon'));
  b.addEventListener('click', () => choose(key)); box.append(b);
}));

// Menu: the old page fades out, the height glides, the new one fades in
const leaf = $('.leaf'), sheetOf = $('.turn'), cats = $('.cats');
const row = ([name, desc, , , size, more]) => {
  const far = TOWNS[town].online, d = make('div', '', make('b', '', span(name)));
  if (far && size) d.append(make('small', '', span(size)));
  d.append(make('p', '', span((far && more) || desc))); return d;
};
const fill = () => {
  const m = MENU[shelf], img = $('.cap img'), pl = $('.cap .pl'), list = dishes(shelf);
  $('.cap h3').replaceChildren(span(shelf)); pl.hidden = !m.img;
  if (m.img) { img.width = m.w; img.height = m.h; img.src = `img/${m.img}.webp`; img.alt = m.alt; originals.delete(img); }
  $('.rows').replaceChildren(...list.map((d) => make('li', '', row(d), make('span', 'zl', zl(d[TOWNS[town].price])))));
  localize(sheetOf);
};
const shelves = () => {
  cats.replaceChildren(...Object.keys(MENU).filter((c) => dishes(c).length).map((c) => {
    const b = make('button', 'cat', span(c)); b.type = 'button'; b.setAttribute('aria-pressed', c === shelf);
    b.addEventListener('click', () => { if (c !== shelf) openShelf(b, turnPage); });
    return b;
  })); localize(cats); place();
};
// The chosen category: marked, brought into view in the row, counted
const at = () => [...cats.children].findIndex((x) => x.getAttribute('aria-pressed') === 'true');
const place = () => {
  const i = at(), n = cats.children.length, b = cats.children[i], [back, on] = $$('.by .arr'); if (!b) return;
  $('.by .nth').textContent = `${i + 1} / ${n}`; back.disabled = !i; on.disabled = i === n - 1;
  const r = b.getBoundingClientRect(), c = cats.getBoundingClientRect();
  cats.scrollBy({ left: r.left - c.left - (c.width - r.width) / 2, behavior: still.matches ? 'instant' : 'smooth' });
};
const names = () => Object.keys(MENU).filter((c) => dishes(c).length);
const openShelf = (b, turn) => {
  shelf = names()[[...cats.children].indexOf(b)];
  [...cats.children].forEach((x) => x.setAttribute('aria-pressed', x === b)); place(); turn();
};
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, still.matches ? 0 : ms));
const turnPage = () => {
  timers.forEach(clearTimeout); timers = [];
  leaf.style.height = leaf.offsetHeight + 'px'; leaf.classList.add('out');
  // the next photo is ready before it is shown
  const next = MENU[shelf].img && new Image(); if (next) next.src = `img/${MENU[shelf].img}.webp`;
  later(() => {
    fill(); leaf.style.height = sheetOf.offsetHeight + 'px'; leaf.classList.remove('out');
  }, 200);
  later(() => { leaf.style.height = ''; }, 900);
};

// Opens the menu at one category, for the assistant's links here and from the other pages (?menu=...&miasto=...#menu)
const openMenu = (cat, key) => {
  if (!Object.hasOwn(MENU, cat || '')) return;
  timers.forEach(clearTimeout); timers = []; leaf.style.height = ''; leaf.classList.remove('out'); sheetOf.style.cssText = '';
  if (Object.hasOwn(TOWNS, key || '') && key !== town) { town = key; remember('town', key); }
  $$('.dim').forEach((e) => e.classList.remove('dim'));
  if (dishes(cat).length) shelf = cat; else if (!dishes(shelf).length) shelf = 'Zupy';
  shelves(); fill(); follow();
  const top = () => cats.getBoundingClientRect().top - 92;
  scrollBy({ top: top(), behavior: still.matches ? 'instant' : 'smooth' });
};

// On a phone the menu is swiped like pages: the page follows the finger, the next category comes in from that side
const leafAway = (d) => {
  timers.forEach(clearTimeout); timers = [];
  leaf.style.height = leaf.offsetHeight + 'px'; leaf.classList.remove('out');
  const next = MENU[shelf].img && new Image(); if (next) next.src = `img/${MENU[shelf].img}.webp`;
  sheetOf.style.cssText = `transition:transform .2s ease-in,opacity .2s;transform:translateX(${-d * 45}%);opacity:0`;
  later(() => {
    fill(); leaf.style.height = sheetOf.offsetHeight + 'px';
    // deep in a long list: start the next category from its top
    const top = cats.getBoundingClientRect().top - 84; if (top < -40) scrollBy({ top, behavior: 'instant' });
    sheetOf.style.cssText = `transition:none;transform:translateX(${d * 30}%);opacity:0`; void sheetOf.offsetWidth;
    sheetOf.style.cssText = still.matches ? '' : 'transition:transform .45s cubic-bezier(.16,.8,.24,1),opacity .3s';
  }, 200);
  later(() => { leaf.style.height = ''; sheetOf.style.cssText = ''; }, 900);
};
const leafTo = (d) => { const b = cats.children[at() + d]; if (b) openShelf(b, () => leafAway(d)); return !!b; };
$$('.by .arr').forEach((b, i) => b.addEventListener('click', () => leafTo(i ? 1 : -1)));
let flick = null;
leaf.addEventListener('pointerdown', (e) => {
  // the edges of the screen belong to the phone's own back gesture
  if (e.pointerType === 'mouse' || !e.isPrimary || e.clientX < 24 || e.clientX > innerWidth - 24) return;
  flick = { x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, on: false };
});
leaf.addEventListener('pointermove', (e) => {
  if (!flick) return;
  const dx = e.clientX - flick.x, dy = e.clientY - flick.y;
  if (!flick.on) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { flick = null; return; } if (Math.abs(dx) < 10) return; flick.on = true; }
  flick.dx = dx; const last = !cats.children[at() - Math.sign(dx)];
  sheetOf.style.cssText = `transition:none;transform:translateX(${dx * (last ? 0.2 : 0.85)}px);opacity:${1 - Math.min(Math.abs(dx) / leaf.offsetWidth, 1) * (last ? 0.1 : 0.6)}`;
});
const lifted = (e) => {
  if (!flick) return; const { on, dx, t } = flick; flick = null; if (!on) return;
  const far = Math.abs(dx) > leaf.offsetWidth * 0.25 || (Math.abs(dx) > 30 && Math.abs(dx) / (e.timeStamp - t) > 0.3);
  if (e.type === 'pointerup' && far && leafTo(dx < 0 ? 1 : -1)) return;
  sheetOf.style.cssText = 'transition:transform .35s cubic-bezier(.16,.8,.24,1),opacity .3s'; later(() => { sheetOf.style.cssText = ''; }, 380);
};
['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, lifted));

// Everything else that follows the town
const fresh = (box, ...inside) => { box.replaceChildren(...inside); localize(box); };
const follow = () => {
  const t = TOWNS[town];
  $$('.towns button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.town === town));
  $$('.order').forEach((a) => { a.href = t.online ? 'zamowienie.html?miasto=' + town : 'tel:+48' + t.tel.replace(/ /g, ''); fresh(a, t.order); });
  fresh($('.lead-in'), t.lead); fresh($('.from-town'), t.note);
  fresh($('.facts'), ...t.facts.map(([name, v]) => make('div', '', make('dt', '', name), make('dd', '', t[v] ? t[v][today] : v))));
  $$('.rail li').forEach((li) => {
    const [cat, near, far] = PLATES[li.dataset.dish], name = (t.online && far) || near;
    fresh(li.querySelector('.price'), zl(MENU[cat].items.find((d) => d[0] === name)[t.price]));
  });
};
const choose = (key) => {
  if (key === town) return;
  town = key; remember('town', key);
  if (!dishes(shelf).length) shelf = 'Zupy';
  const all = $$('.ask .lead-in, .ask .order, .facts, .rail .price, .foot .order, .from-town');
  all.forEach((e) => e.classList.add('dim'));
  $$('.towns button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.town === key));
  shelves(); turnPage();
  later(() => { follow(); all.forEach((e) => e.classList.remove('dim')); }, 200);
};

// Restaurants with the hours of the whole week
$('.places').append(...Object.entries(TOWNS).map(([key, t]) => {
  const [street, city, fb] = WHERE[key], tel = 'tel:+48' + t.tel.replace(/ /g, '');
  const week = make('table', '', make('tbody', '', ...DAYS.map((d, i) => { const tr = make('tr', i === today ? 'now' : '', make('th', '', d), make('td', '', t.open[i])); tr.firstChild.scope = 'row'; return tr; })));
  const book = t.online ? to('Zarezerwuj stolik', 'rezerwacja.html?miasto=' + key, 'btn') : to('Zadzwoń po stolik', tel, 'btn');
  return make('div', '', make('h3', '', t.name), make('p', 'street', street, make('br'), city), make('p', 'tel', to(t.tel.replace(/ /g, '\u00a0'), tel)), week, book,
    make('p', 'ways', to('Wyznacz trasę', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`Master Asia, ${street}, ${city}`)), to('Facebook', fb)));
}));
shelves(); fill(); follow();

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
  
});
rail.addEventListener('pointermove', (e) => {
  if (!drag) return;
  if (!rail.classList.contains('drag')) { if (Math.abs(e.clientX - drag.x) < 5) return; rail.setPointerCapture(e.pointerId); rail.classList.add('drag', 'glide'); }
  rail.scrollLeft = drag.from + drag.x - e.clientX;
  const dt = e.timeStamp - drag.t;
  if (dt > 0) { drag.v = 0.7 * ((drag.px - e.clientX) / dt) + 0.3 * drag.v; drag.px = e.clientX; drag.t = e.timeStamp; }
});
const drop = (e) => {
  if (!drag) return;
  if (!rail.classList.contains('drag')) { drag = null; return; }
  const v = e.timeStamp - drag.t > 80 ? 0 : drag.v; drag = null; rail.classList.remove('drag');
  const goal = stop(nearest(rail.scrollLeft + v * 260));
  glide(goal); speed = Math.max(-3000, Math.min(3000, v * 1000));
};
rail.addEventListener('pointerup', drop); rail.addEventListener('pointercancel', drop);
// The dish in the middle is in full colour, its neighbours wait in the background
let front = -1;
const focus = () => { const i = nearest(rail.scrollLeft); if (i === front) return; front = i; cards.forEach((c, k) => c.classList.toggle('on', k === i)); $('.plates .nth').textContent = `${i + 1} / ${cards.length}`; };
rail.addEventListener('scroll', focus, { passive: true });
cards.forEach((c, i) => c.addEventListener('click', () => { if (!dragged && i !== front) glide(stop(i)); }));
let dragged = false;
rail.addEventListener('pointerdown', () => { dragged = false; }); rail.addEventListener('pointermove', (e) => { if (drag && Math.abs(e.clientX - drag.x) > 6) dragged = true; });
const centre = () => { if (!frame && front >= 0) rail.scrollLeft = stop(front); ends(); };
new ResizeObserver(centre).observe(rail);
rail.classList.add('glide'); rail.scrollLeft = stop(1); rail.classList.remove('glide'); focus(); ends();
// On a phone, once: the dishes move a little to the side and back, to show that there are more
const peek = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return; peek.disconnect();
  if (innerWidth <= 760 && !still.matches && front === 1) rail.classList.add('hint');
}, { threshold: 0.7 });
peek.observe(rail);
['touchstart', 'pointerdown', 'animationend'].forEach((n) => rail.addEventListener(n, () => rail.classList.remove('hint'), { passive: true }));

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
const stack = $('.stack'); stack.append(...sets);
// On phones and tablets the sets lie side by side and are swiped; elsewhere they fade in one place (same query in style.css)
const swipe = matchMedia('(max-width: 760px), (pointer: coarse)');
const spot = (i) => sets[i].offsetLeft - sets[0].offsetLeft;
let turn = 0, seen = false, manual = false, held = false, going = -1, waited = 0;
const slide = (n, behavior) => {
  if (!swipe.matches || Math.abs(stack.scrollLeft - spot(n)) < 2) return;
  going = behavior === 'smooth' ? n : -1; stack.scrollTo({ left: spot(n), behavior });
};
const say = (n, slides = true) => {
  turn = n; if (slides) slide(n, still.matches ? 'instant' : 'smooth');
  sets.forEach((d, i) => { d.classList.toggle('off', i !== n); d.setAttribute('aria-hidden', i !== n); });
  [...picks.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
};
if (sets.length > 1) picks.append(...sets.map((d, i) => {
  const b = document.createElement('button'); b.type = 'button';
  b.setAttribute('aria-label', `Opinie, zestaw ${i + 1} z ${sets.length}`);
  b.addEventListener('click', () => { manual = true; say(i); }); return b;
}));
say(0);
stack.addEventListener('scroll', () => {
  if (!swipe.matches) return;
  if (going >= 0) { if (Math.abs(stack.scrollLeft - spot(going)) < 2) going = -1; return; }
  const n = sets.reduce((best, _, i) => (Math.abs(spot(i) - stack.scrollLeft) < Math.abs(spot(best) - stack.scrollLeft) ? i : best), 0);
  if (n !== turn) { manual = true; say(n, false); }
}, { passive: true });
// Even a short swipe turns the set: once the finger has moved 24px sideways, the set it started on no longer pulls back
let from = 0, startX = 0, rest = 0;
const settle = () => { clearTimeout(rest); rest = setTimeout(() => { if (held) return; sets.forEach((d) => d.classList.remove('leave')); }, 200); };
stack.addEventListener('touchstart', (e) => { held = true; going = -1; from = turn; startX = e.touches[0].clientX; }, { passive: true });
stack.addEventListener('touchmove', (e) => {
  const dx = e.touches[0].clientX - startX;
  sets.forEach((d, i) => d.classList.toggle('leave', i === from && Math.abs(dx) > 24 && !!sets[from - Math.sign(dx)] && Math.abs(stack.scrollLeft - spot(from)) > 8));
}, { passive: true });
stack.addEventListener('scroll', settle, { passive: true });
['touchend', 'touchcancel'].forEach((t) => stack.addEventListener(t, () => { held = false; waited = 0; settle(); }, { passive: true }));
new ResizeObserver(() => slide(turn, 'instant')).observe(stack);
new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; }, { threshold: 0.3 }).observe(voices);
setInterval(() => {
  if (sets.length < 2 || manual || held || !seen || document.hidden || still.matches) return;
  if (++waited >= 7) { waited = 0; say((turn + 1) % sets.length); }
}, 1000);

// The top bar marks the section on screen: one line glides under the links, on phones its name fades in beside the logo
const links = [...document.querySelectorAll('.nav a.n[href^="#"], .sheet a[href^="#"]')], here = $('.here'), ink = $('.ink');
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

// A new language: the section being read stays where it is, although the new text is longer or shorter
redraw = (apply) => {
  const at = current && current.getBoundingClientRect().top, root = document.documentElement;
  root.style.overflowAnchor = 'none';
  apply();
  leaf.style.height = ''; ends();
  if (current) scrollBy({ top: current.getBoundingClientRect().top - at, behavior: 'instant' });
  requestAnimationFrame(() => requestAnimationFrame(() => { root.style.overflowAnchor = ''; }));
  mark(); show(current, false);
};
startLang();
const wanted = new URLSearchParams(location.search);
if (wanted.get('menu')) { const go = () => openMenu(wanted.get('menu'), wanted.get('miasto')); if (document.readyState === 'complete') go(); else addEventListener('load', go); }
