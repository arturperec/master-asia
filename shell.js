// Shared by index.html and rezerwacja.html: small helpers, the top bar, the phone menu and the language
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], page = $('.ma');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const make = (tag, cls, ...inside) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...inside); return e; };
const span = (text) => make('span', 't', text);
const zl = (n) => n + '\u00a0zł';
const remember = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window: the choice lasts until the page is closed */ } };
const recall = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

// Opening days and addresses
const today = (new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Warsaw' })).getDay() + 6) % 7; // 0 = Monday
const DAYS = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];
const WHERE = {
  debno: ['ul. Adama Mickiewicza 14A', '74-400 Dębno', 'https://www.facebook.com/podlipaWietnam/'],
  mysliborz: ['ul. Bohaterów Warszawy 10', '74-300 Myślibórz', 'https://www.facebook.com/profile.php?id=61571759280522'],
  chojna: ['ul. Żółkiewskiego 4', '74-500 Chojna', 'https://www.facebook.com/p/Master-Asia-Chojna-61571774531329/'],
};
const to = (text, href, cls = 'link') => { const a = make('a', cls, text); a.href = href; return a; };

// Top bar gets slim after the first bit of scrolling
const bar = $('.bar'), slim = () => bar.classList.toggle('slim', scrollY > 24);
addEventListener('scroll', slim, { passive: true }); slim();

// Phone menu
const sheet = $('#sheet'), burger = $('.burger');
const nav = (open) => { sheet.hidden = !open; burger.setAttribute('aria-expanded', open); (open ? sheet.querySelector('button') : burger).focus({ preventScroll: true }); };
burger.addEventListener('click', () => nav(true));
sheet.addEventListener('click', (e) => { if (e.target.closest('a,button')) nav(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) nav(false); });

// Language: the flag shows the language of the page and opens the choice. ?lang=en or ?lang=de opens that version.
const flag = $('.flag'), langs = $('#langs'), title = document.title;
const LANGS = { pl: ['Język: polski', ''], en: ['Language: English', 'Translated from Polish'], de: ['Sprache: Deutsch', 'Aus dem Polnischen übersetzt'] };
// A page may wrap the change of language, to keep its place or to redraw what it wrote itself
let redraw = (apply) => apply();
const setLang = (to) => {
  redraw(() => {
    lang = to; document.documentElement.lang = to; document.title = tr(title); localize(page);
    flag.setAttribute('aria-label', LANGS[to][0]); flag.querySelector('use').setAttribute('href', '#f-' + to);
    const note = $('.note'); if (note) note.textContent = LANGS[to][1];
    langs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.lang === to));
  });
  document.documentElement.classList.remove('wait');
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
  remember('lang', b.lang);
  if (document.startViewTransition && !still.matches) document.startViewTransition(() => setLang(b.lang)); else setLang(b.lang);
});
addEventListener('pointerdown', (e) => { if (!e.target.closest('.lang')) pick(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !langs.hidden) { pick(false); flag.focus({ preventScroll: true }); } });
$('.lang').addEventListener('focusout', (e) => { if (e.relatedTarget && !e.relatedTarget.closest('.lang')) pick(false); });
// Called at the end of each page's own script
const startLang = () => {
  const first = new URLSearchParams(location.search).get('lang') || recall('lang');
  setLang(Object.hasOwn(LANGS, first || '') ? first : 'pl');
};
