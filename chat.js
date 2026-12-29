// The assistant in the corner, as on masterasia.com.pl. There an AI on the restaurant's server answers.
// Here the answers are put together from menu.js, so they work without a server and the prices always match the page.
{
  const plain = (s) => s.toLowerCase().replace(/ł/g, 'l').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const home = $('#menu') ? '' : 'index.html', call = (k) => 'tel:+48' + TOWNS[k].tel.replace(/ /g, '');
  const keys = Object.keys(TOWNS);

  const SAYS = {
    pl: {
      open: 'Otwórz czat z asystentem', close: 'Zamknij czat', name: 'Asystent', about: 'Zapytaj o menu, ceny, godziny i lokalizacje',
      hello: 'Cześć! 🥢 Pomogę wybrać danie, podpowiem, co jest ostre, a co bez mięsa, i podam ceny.',
      other: 'Inne pytania', type: 'Napisz wiadomość', send: 'Wyślij', busy: 'Piszę', prices: 'Ceny:', inTown: { debno: 'w Dębnie', mysliborz: 'w Myśliborzu', chojna: 'w Chojnie' },
      ask: { spicy: 'Co jest u Was najostrzejsze?', hits: 'Polećcie 3 hity z menu', noodles: 'Chcę makaron, co wybrać?', veg: 'Co macie wegetariańskiego?', shrimp: 'Coś z krewetkami?', hours: 'Jakie są godziny otwarcia?', order: 'Jak zamówić na wynos?', where: 'Gdzie Was znajdę?', set: 'Zestaw dla 2 osób do 100 zł', first: 'Jem pierwszy raz kuchnię wietnamską, od czego zacząć?', soup: 'Która zupa jest najlepsza?', duck: 'Opowiedzcie o kaczce' },
      spicy: 'Te dania karta opisuje jako ostre lub pikantne:', mild: 'Łagodne na początek, bez ostrych przypraw w opisie:',
      hits: 'Na początek polecam te trzy:', noodles: 'Mamy kilka rodzajów makaronu. Każdy wybierzesz z mięsem, krewetkami lub warzywami:', from: 'od',
      veg: 'Bez mięsa i ryb w nazwie są:', vegNote: 'Karta nie podaje pełnego składu. Jeśli nie jesz jajek lub sosu rybnego, zapytaj przez telefon.',
      first: 'Na pierwszy raz: rosół pho, chrupiące sajgonki i danie z wietnamskimi ziołami.', soup: 'Zależy, co lubisz. Klasyka to pho, z mlekiem kokosowym jest zupa tajska, a wyraźniejsza w smaku słodko-pikantna:',
      food: 'W karcie mamy:', more: (n) => `W karcie jest jeszcze ${n}.`, menu: 'Zobacz całe menu', menuOf: 'Zobacz w menu', only: (t) => `Tego dania nie ma w tej restauracji, ale zjesz je ${t}:`,
      set: (n, m) => `Propozycja dla ${n} ${n === 1 ? 'osoby' : 'osób'} do ${m}:`, sum: 'Razem', setNote: 'Bez kosztu dostawy i opakowań.', noSet: (n, m) => `Dla ${n} ${n === 1 ? 'osoby' : 'osób'} w kwocie do ${m} nie ułożę zestawu z dań głównych. To mieści się w budżecie:`, fits: (m) => `Do ${m} zjesz na przykład:`, noFit: (m) => `Nie mamy dań do ${m}.`,
      hours: 'Godziny otwarcia', shut: 'zamknięte', confirm: 'święto, potwierdź telefonicznie', now: 'teraz otwarte', off: 'teraz zamknięte', closed: (d) => `Myślibórz i Chojna będą zamknięte: ${d}.`, week: 'Godziny na cały tydzień',
      order: 'Zamów online', ring: 'Zadzwoń', min: 'Zamówienie z dostawą', cost: 'Koszt dostawy', drive: 'Dowozimy dziś', orderNote: 'Możesz też wybrać odbiór własny.',
      where: 'Mamy trzy restauracje:', route: 'Wyznacz trasę', book: 'Stolik w Myśliborzu i Chojnie zarezerwujesz online, a potwierdzenie dostaniesz w ciągu 24 godzin. W Dębnie wystarczy telefon.', bookGo: 'Zarezerwuj stolik',
      pay: 'Online zapłacisz BLIKIEM, kartą, Google Pay, szybkim przelewem lub przez PayPo. W Chojnie także gotówką lub kartą przy odbiorze.', phone: 'Zadzwoń do nas:',
      promo: 'Na pierwsze zamówienie online jest 10% zniżki, kod przyjdzie SMS-em. Po pięciu zamówieniach online dostaniesz kupon na 10 zł, potrzebna jest zgoda marketingowa.',
      event: 'Organizujemy przyjęcia i catering. Szczegóły najlepiej ustalić przez telefon:', allergy: 'Nie znam pełnego składu ani alergenów, więc nie będę zgadywać. Zapytaj obsługę przed zamówieniem:',
      thanks: 'Proszę bardzo. Smacznego!', hi: 'Cześć! W czym pomóc?', lost: 'Na to pytanie nie umiem odpowiedzieć. Znam menu, ceny, godziny, dostawę i adresy. W innych sprawach zadzwoń:' },
    en: {
      open: 'Open the chat with the assistant', close: 'Close the chat', name: 'Assistant', about: 'Ask about the menu, prices, hours and locations',
      hello: 'Hi! 🥢 I can help you choose a dish, tell you what is spicy or meat-free, and give you prices.',
      other: 'Other questions', type: 'Write a message', send: 'Send', busy: 'Writing', prices: 'Prices:', inTown: { debno: 'in Dębno', mysliborz: 'in Myślibórz', chojna: 'in Chojna' },
      ask: { spicy: 'What is your spiciest dish?', hits: 'Recommend 3 dishes from the menu', noodles: 'I want noodles, which ones?', veg: 'What do you have for vegetarians?', shrimp: 'Something with shrimp?', hours: 'What are your opening hours?', order: 'How do I order takeaway?', where: 'Where can I find you?', set: 'A meal for 2 people up to 100 zł', first: 'It is my first time with Vietnamese food, where do I start?', soup: 'Which soup is the best?', duck: 'Tell me about the duck' },
      spicy: 'The menu describes these dishes as hot or spicy:', mild: 'Mild ones to start with, no hot spices in the description:',
      hits: 'I would start with these three:', noodles: 'We have a few kinds of noodles. Each comes with meat, shrimp or vegetables:', from: 'from',
      veg: 'No meat or fish in the name:', vegNote: 'The menu does not list every ingredient. If you avoid eggs or fish sauce, please ask by phone.',
      first: 'For the first time: pho soup, crispy spring rolls and a dish with Vietnamese herbs.', soup: 'It depends on what you like. Pho is the classic, the Thai soup has coconut milk, and the sweet and spicy one is bolder:',
      food: 'I found these on the menu:', more: (n) => `There are ${n} more on the menu.`, menu: 'See the whole menu', menuOf: 'See on the menu', only: (t) => `This restaurant does not have it, but you can eat it ${t}:`,
      set: (n, m) => `A suggestion for ${n} ${n === 1 ? 'person' : 'people'} up to ${m}:`, sum: 'Total', setNote: 'Without delivery and packaging.', noSet: (n, m) => `I cannot put together main dishes for ${n} ${n === 1 ? 'person' : 'people'} up to ${m}. These fit the budget:`, fits: (m) => `Up to ${m} you can have, for example:`, noFit: (m) => `We have no dishes up to ${m}.`,
      hours: 'Opening hours', shut: 'closed', confirm: 'holiday, please confirm by phone', now: 'open now', off: 'closed now', closed: (d) => `Myślibórz and Chojna will be closed: ${d}.`, week: 'Hours for the whole week',
      order: 'Order online', ring: 'Call', min: 'Order with delivery', cost: 'Delivery cost', drive: 'We deliver today', orderNote: 'You can also pick the order up yourself.',
      where: 'We have three restaurants:', route: 'Get directions', book: 'In Myślibórz and Chojna you can book a table online and get a confirmation within 24 hours. In Dębno a phone call is enough.', bookGo: 'Book a table',
      pay: 'Online you can pay with BLIK, card, Google Pay, a quick bank transfer or PayPo. In Chojna also with cash or card when you get the order.', phone: 'Call us:',
      promo: 'Your first online order is 10% off, the code comes by text message. After five online orders you get a 10 zł voucher, which needs your marketing consent.',
      event: 'We organise parties and catering. The details are best settled by phone:', allergy: 'I do not know all ingredients or allergens, so I will not guess. Please ask the staff before you order:',
      thanks: 'You are welcome. Enjoy your meal!', hi: 'Hi! How can I help?', lost: 'I cannot answer that one. I know the menu, prices, hours, delivery and addresses. For anything else please call:' },
    de: {
      open: 'Chat mit dem Assistenten öffnen', close: 'Chat schließen', name: 'Assistent', about: 'Fragen zu Speisekarte, Preisen, Zeiten und Standorten',
      hello: 'Hallo! 🥢 Ich helfe bei der Auswahl, sage, was scharf und was ohne Fleisch ist, und nenne die Preise.',
      other: 'Andere Fragen', type: 'Nachricht schreiben', send: 'Senden', busy: 'Ich schreibe', prices: 'Preise:', inTown: { debno: 'in Dębno', mysliborz: 'in Myślibórz', chojna: 'in Chojna' },
      ask: { spicy: 'Was ist bei Ihnen am schärfsten?', hits: 'Empfehlen Sie 3 Gerichte', noodles: 'Ich möchte Nudeln, welche?', veg: 'Was gibt es für Vegetarier?', shrimp: 'Etwas mit Garnelen?', hours: 'Wann haben Sie geöffnet?', order: 'Wie bestelle ich zum Mitnehmen?', where: 'Wo finde ich Sie?', set: 'Essen für 2 Personen bis 100 zł', first: 'Ich esse zum ersten Mal vietnamesisch, womit anfangen?', soup: 'Welche Suppe ist die beste?', duck: 'Erzählen Sie von der Ente' },
      spicy: 'Diese Gerichte sind laut Karte scharf oder pikant:', mild: 'Milde Gerichte für den Anfang, laut Beschreibung ohne scharfe Gewürze:',
      hits: 'Für den Anfang empfehle ich diese drei:', noodles: 'Wir haben mehrere Nudelsorten, jeweils mit Fleisch, Garnelen oder Gemüse:', from: 'ab',
      veg: 'Ohne Fleisch und Fisch im Namen:', vegNote: 'Die Karte nennt nicht alle Zutaten. Wenn Sie keine Eier oder Fischsoße essen, fragen Sie bitte telefonisch.',
      first: 'Für das erste Mal: Pho-Suppe, knusprige Frühlingsrollen und ein Gericht mit vietnamesischen Kräutern.', soup: 'Das hängt vom Geschmack ab. Der Klassiker ist Pho, die Thai-Suppe hat Kokosmilch, kräftiger ist die süß-pikante:',
      food: 'Das steht auf der Karte:', more: (n) => `Auf der Karte stehen noch ${n} weitere.`, menu: 'Ganze Speisekarte ansehen', menuOf: 'Zur Speisekarte', only: (t) => `In diesem Restaurant gibt es das nicht, aber Sie bekommen es ${t}:`,
      set: (n, m) => `Vorschlag für ${n} ${n === 1 ? 'Person' : 'Personen'} bis ${m}:`, sum: 'Summe', setNote: 'Ohne Lieferung und Verpackung.', noSet: (n, m) => `Für ${n} ${n === 1 ? 'Person' : 'Personen'} bis ${m} kann ich keine Hauptgerichte zusammenstellen. Das passt ins Budget:`, fits: (m) => `Bis ${m} gibt es zum Beispiel:`, noFit: (m) => `Wir haben keine Gerichte bis ${m}.`,
      hours: 'Öffnungszeiten', shut: 'geschlossen', confirm: 'Feiertag, bitte telefonisch bestätigen', now: 'jetzt geöffnet', off: 'jetzt geschlossen', closed: (d) => `Myślibórz und Chojna sind geschlossen: ${d}.`, week: 'Zeiten für die ganze Woche',
      order: 'Online bestellen', ring: 'Anrufen', min: 'Bestellung mit Lieferung', cost: 'Lieferkosten', drive: 'Lieferung heute', orderNote: 'Sie können die Bestellung auch selbst abholen.',
      where: 'Wir haben drei Restaurants:', route: 'Route planen', book: 'In Myślibórz und Chojna reservieren Sie den Tisch online, die Bestätigung kommt innerhalb von 24 Stunden. In Dębno genügt ein Anruf.', bookGo: 'Tisch reservieren',
      pay: 'Online zahlen Sie mit BLIK, Karte, Google Pay, Sofortüberweisung oder PayPo. In Chojna auch bar oder mit Karte bei Erhalt.', phone: 'Rufen Sie uns an:',
      promo: 'Auf die erste Online-Bestellung gibt es 10% Rabatt, der Code kommt per SMS. Nach fünf Online-Bestellungen bekommen Sie einen Gutschein über 10 zł, dafür ist eine Werbeeinwilligung nötig.',
      event: 'Wir richten Feiern aus und bieten Catering an. Details klären wir am besten telefonisch:', allergy: 'Ich kenne nicht alle Zutaten und Allergene und möchte nicht raten. Bitte fragen Sie vor der Bestellung das Personal:',
      thanks: 'Gern geschehen. Guten Appetit!', hi: 'Hallo! Wie kann ich helfen?', lost: 'Darauf habe ich keine Antwort. Ich kenne Karte, Preise, Zeiten, Lieferung und Adressen. Für alles andere rufen Sie bitte an:' },
  };
  const s = () => SAYS[lang];
  const ICONS = { spicy: '🔥', hits: '⭐', noodles: '🍜', veg: '🌱', shrimp: '🍤', hours: '🕒', order: '🛵', where: '📍', set: '💸', first: '🥢', soup: '🍲', duck: '🦆' };
  const SENDS = { shrimp: 'krewetki', duck: 'kaczka', set: '2 osoby do 100 zl' }; // a suggestion that is answered like a typed text

  // ----- the menu, ready to be searched in three languages
  const ALSO = { 'Zupy': 'zupa zupe zup soup soups suppe suppen', 'Kaczka': 'kaczki duck ente', 'Krewetki': 'krewetka shrimp shrimps prawn prawns garnelen owoce morza seafood', 'Dorsz': 'ryba ryby rybe fish fisch cod', 'Napoje': 'napoj picie drink drinks getranke', 'Desery': 'deser dessert desserts nachtisch', 'Przystawki': 'przystawka starter starters appetizer vorspeise vorspeisen', 'Żeberka': 'ribs rippchen', 'Dodatki': 'sides beilagen', 'Makarony chińskie': 'makaron noodles nudeln pasta paste', 'Makaron pad thai': 'makaron noodles nudeln pasta paste', 'Makaron udon': 'makaron noodles nudeln pasta paste', 'Makarony sojowe': 'makaron noodles nudeln pasta paste', 'Ryż smażony': 'rice reis' };
  const NOODLES_IN = ['Makarony chińskie', 'Makaron pad thai', 'Makaron udon', 'Makarony sojowe'], EXTRA = ['Dodatki', 'Napoje', 'Box'];
  const all = Object.entries(MENU).flatMap(([cat, c]) => c.items.map((d) => {
    const words = (...own) => new Set(plain([...own, ...own.map((t) => EN[t] || ''), ...own.map((t) => DE[t] || '')].join(' ')).split(' '));
    return { cat, d, kind: words(cat, ONE[cat] || '', ALSO[cat] || ''), named: words(d[0]), told: words(d[1], d[5] || '') };
  }));
  const price = (x, town) => x.d[TOWNS[town].price], here = (town) => all.filter((x) => price(x, town) !== null);
  const dish = (cat, name) => all.find((x) => x.cat === cat && x.d[0] === name);
  const called = ({ cat, d }) => { const n = tr(d[0]); return ONE[cat] ? `${tr(ONE[cat])} ${n[0].toLowerCase()}${n.slice(1)}` : n; };
  const HOT = /\b(ostr[eoya]|pikantn[aey]|dragon)\b/, hot = (x) => HOT.test(plain(`${x.d[0]} ${x.d[1]}`)) && !EXTRA.includes(x.cat);
  const green = (x) => x.d[0] === 'Z warzywami';
  const soft = (x) => /(po chinsku|w ciescie|slodko kwasn[ya])$/.test(plain(x.d[0])) && !hot(x) && !EXTRA.includes(x.cat) && x.cat !== 'Desery';

  const SKIP = new Set('danie dania dan kuchnia kuchni kuchnie porcja porcje macie jest cos czy jak ile bez dla oraz albo lub mam chce chcialbym poprosze prosze menu karta karcie cena ceny kosztuje kosztuja jakie jaki jaka ktora ktory ktore the and with for you have what dish dishes want would like some something any much how does cost price order food meal und mit das ist was gibt haben sie ich mochte gericht gerichte ein eine etwas kostet viel wie der die von from tell about erzahlen opowiedzcie wybrac most good first restaurant zjesc sauce sos'.split(' '));
  const matches = (words, word) => {
    if (words.has(word)) return true;
    const n = word.length, stem = n >= 6 ? word.slice(0, Math.min(n - 2, 5)) : n === 5 ? word.slice(0, 4) : /[aeiouy]$/.test(word) && n === 4 ? word.slice(0, 3) : '';
    return !!stem && [...words].some((w) => w.startsWith(stem));
  };
  // A word from the name counts more than one from the description. Whole categories come first: "kaczka" starts with the duck dishes.
  const search = (text) => {
    const words = plain(text).split(' ').filter((w) => w.length > 2 && !SKIP.has(w)), found = all.map((x) => {
      const kind = words.filter((w) => matches(x.kind, w)).length;
      return { x, kind, score: words.reduce((a, w) => a + (matches(x.kind, w) || matches(x.named, w) ? 1 : matches(x.told, w) ? 0.4 : 0), 0) };
    });
    const best = Math.max(...found.map((f) => f.score));
    return best ? found.filter((f) => f.score > best - 0.01).sort((a, b) => b.kind - a.kind).map((f) => f.x) : [];
  };

  // ----- what is the guest asking about? The first line that fits wins
  const ABOUT = [
    ['allergy', /alerg|allerg|gluten|laktoz|lactose|orzech|orzesz|\bnuts?\b|peanut|\bnuss|erdnuss|skladnik|sklad\b|ingredient|zutat|celiak|halal/],
    ['thanks', /^(dziek|dzieki|thank|thx|danke|vielen dank)/],
    ['book', /rezerw|stolik|\bbook|\btable|reserv|\btisch/],
    ['event', /catering|urodzin|wesel|imprez|przyjeci|komuni|\bevent|\bparty|birthday|feier|hochzeit|geburtstag/],
    ['promo', /znizk|rabat|promoc|kupon|\bkod\b|discount|voucher|coupon|gutschein/],
    ['pay', /platnosc|zaplac|placic|\bblik|gotowk|\bpay|\bcash|credit card|\b(be)?zahl|bargeld/],
    ['hours', /godzin|otwar|czynn|zamkn|do ktorej|od ktorej|\bopen|\bclos|\bhours|geoffnet|offnungsz|geschlossen/],
    ['set', /\b(do|max|pod|under|up to|unter|bis|za)\s+\d{2,3}\b|\b\d{1,3}\s*(zl|pln|zloty)/],
    ['order', /zamow|zamaw|dostaw|dowoz|dowiez|na wynos|odbior|\border|deliver|take ?away|pick ?up|bestell|liefer|abhol|mitnehmen/],
    ['first', /pierwszy raz|od czego zaczac|first time|where do i start|ersten? mal|womit anfangen/],
    ['where', /gdzie|adres|dojazd|dojech|lokaliz|\bwhere|address|location|directions|\bwo\b|anfahrt|standort/],
    ['phone', /telefon|\bnumer|zadzwon|\bphone|\bcall\b|kontakt|contact|anrufen|nummer/],
    ['veg', /\bweg[ae]|\bvege|\bvega|bez miesa|bezmies|no meat|without meat|meat free|ohne fleisch/],
    ['mild', /nie (za |zbyt )?ostr|nieostr|lagodn|\bmild|not (too |very )?(spicy|hot)|nicht (zu |so )?scharf|dzieci|dziecka|\bkids|\bchild|\bkinder/],
    ['spicy', /ostr[eyoa]|ostrzejsz|pikant|\bspic|\bhot(test)?\b|scharf/],
    ['soup', /(zup|\bsoup|\bsuppe).*(najlep|polec|\bbest|recommend|empfehl)|(najlep|polec|\bbest|recommend|empfehl).*(zup|\bsoup|\bsuppe)/],
  ];
  const HITS = /\bhit|polec|najlep|popular|recommend|\bbest|suggest|empfehl|beliebt|specjalnosc/, NOODLE = /^(makaron\w*|noodles?|nudeln?|pasta|paste)$/;
  const about = (text) => {
    const t = plain(text), found = ABOUT.find(([, re]) => re.test(t)); if (found) return found[0];
    const hits = search(t);
    // only "noodles", with nothing more exact: show the kinds first
    const named = t.split(' ').filter((w) => w.length > 2 && !SKIP.has(w) && all.some((x) => [x.kind, x.named, x.told].some((l) => matches(l, w))));
    if (named.length && named.every((w) => NOODLE.test(w))) return 'noodles';
    if (hits.length) return 'food';
    return HITS.test(t) ? 'hits' : /^(hej|czesc|witam|siema|dzien dobry|dobry|hi|hello|hey|hallo|guten)\b/.test(t) ? 'hi' : 'lost';
  };
  const townIn = (text) => { const t = plain(text); return keys.find((k) => t.includes({ debno: 'debn', mysliborz: 'mysliborz', chojna: 'chojn' }[k])); };

  // ----- answers: text, rows of [name, value, small text], links, a note, and whether the prices depend on the town
  const row = (town) => (x) => [called(x), zl(price(x, town)), [x.d[4] && TOWNS[town].online ? tr(x.d[4]) : '', tr((TOWNS[town].online && x.d[5]) || x.d[1])].filter(Boolean).join(', ')];
  // a link to the menu, opened at the given category and town
  const menuAt = (text, cat, town) => [text, home ? `${home}?menu=${encodeURIComponent(cat)}&miasto=${town}#menu` : '#menu', () => openMenu(cat, town)];
  const menuLink = (cat, town) => (cat ? menuAt(`${s().menuOf}: ${tr(cat)}`, cat, town) : [s().menu, home + '#menu']);
  const some = (lead, list, town, note, spread = true) => {
    // spread over the menu: one dish from each category in turn
    const cats = [...new Set(list.map((x) => x.cat))], turns = spread ? cats.map((c) => list.filter((x) => x.cat === c)) : [[...list]], out = [];
    const most = list.length === 7 ? 7 : 6;
    while (out.length < Math.min(most, list.length)) for (const t of turns) if (t.length && out.length < most) out.push(t.shift());
    const left = list.length - out.length;
    return { lead, rows: list.filter((x) => out.includes(x)).map(row(town)), note: [note, left && s().more(left)].filter(Boolean).join(' '), links: !spread || cats.length === 1 ? [menuLink(list[0].cat, town)] : [menuLink()], town };
  };
  const phones = (lead) => ({ lead, rows: keys.map((k) => [TOWNS[k].name, [TOWNS[k].tel.replace(/ /g, '\u00a0'), call(k)]]) });
  const clockNow = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Warsaw' }));
  const stamp = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  const minutes = (t) => { const [h, m] = t.split(':'); return h * 60 + +m; };
  const shut = (k, d) => TOWNS[k].online && CLOSED.includes(stamp(d));
  const dated = (d, how) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, how).format(d);
  const DAY = [/poniedzial|monday|montag/, /wtor|tuesday|dienstag/, /srod|wednesday|mittwoch/, /czwart|thursday|donnerstag/, /piat|friday|freitag/, /sobot|saturday|samstag/, /niedziel|sunday|sonntag/];

  const ANSWERS = {
    spicy: (town, text) => { const wanted = search(text.replace(/\S*(ostr|pikant|spic|hot|scharf|schärf)\S*/gi, ' ')).filter(hot), list = wanted.length ? wanted : all.filter(hot); return some(s().spicy, list.filter((x) => price(x, town) !== null), town); },
    mild: (town) => some(s().mild, here(town).filter(soft), town),
    veg: (town) => ({ ...some(s().veg, here(town).filter(green), town, s().vegNote), links: [[`${s().ring}: ${TOWNS[town].tel}`, call(town)]] }),
    hits: (town) => ({ lead: s().hits, rows: [dish('Dania z drobiu', 'Kurczak San Hai'), dish('Makaron pad thai', 'Z krewetkami'), dish('Kaczka', 'Kaczka chrupiąca')].map(row(town)), links: [menuLink()], town }),
    first: (town) => ({ lead: s().first, rows: [dish('Zupy', 'Pho z kurczakiem'), dish('Przystawki', 'Sajgonki'), dish('Dania z drobiu', 'Kurczak po wietnamsku')].map(row(town)), links: [menuLink()], town }),
    soup: (town) => ({ lead: s().soup, rows: ['Pho z kurczakiem', 'Zupa tajska z kurczakiem', 'Zupa słodko-pikantna'].map((n) => row(town)(dish('Zupy', n))), links: [menuLink('Zupy', town)], town }),
    noodles: (town) => ({ lead: s().noodles, rows: NOODLES_IN.map((c) => { const list = here(town).filter((x) => x.cat === c); return [menuAt(tr(ONE[c]), c, town), `${s().from} ${zl(Math.min(...list.map((x) => price(x, town))))}`, tr(list[0].d[1])]; }), links: [menuLink(NOODLES_IN[0], town)], town }),
    food: (town, text) => {
      const found = search(text), list = found.filter((x) => price(x, town) !== null);
      if (list.length) return some(s().food, list, town, '', false);
      const other = keys.find((k) => found.some((x) => price(x, k) !== null));
      return { ...some(s().only(s().inTown[other]), found.filter((x) => price(x, other) !== null), other, '', false), town: null };
    },
    set: (town, text) => {
      const t = plain(text), money = +(t.match(/\b(?:do|max|pod|under|up to|unter|bis|za)\s+(\d{2,3})\b/) || t.match(/\b(\d{1,3})\s*(?:zl|pln|zloty)/))[1];
      const n = Math.min(+(t.match(/\b(\d)\s*(?:os|people|person|pers|leute)/) || [])[1] || (/\b(dwoje|dwie|dwoch|dwojga|two|zwei|couple|pary)\b/.test(t) ? 2 : 1), 6), max = zl(money);
      const mains = here(town).filter((x) => ['Dania z drobiu', 'Makaron pad thai', 'Kaczka', 'Dania z wieprzowiny', 'Makarony chińskie', 'Ryż smażony', 'Zupy'].includes(x.cat)), firsts = [null, dish('Przystawki', 'Sajgonki'), dish('Przystawki', 'Pierogi po wietnamsku')];
      const cost = (l) => l.reduce((a, x) => a + price(x, town), 0);
      // the dearest dish each guest can have, no category twice while there is a choice, then a starter to share if it still fits
      let best = null;
      for (const f of firsts) {
        const got = []; let left = money - (f ? price(f, town) : 0);
        for (let i = 0; i < n; i++) {
          const share = left / (n - i), fits = mains.filter((x) => x.cat !== 'Zupy' && price(x, town) <= share && !got.includes(x)), fresh = fits.filter((x) => !got.some((g) => g.cat === x.cat));
          const next = (fresh.length ? fresh : fits).sort((a, b) => price(b, town) - price(a, town))[0]; if (!next) break;
          got.push(next); left -= price(next, town);
        }
        if (got.length < n) continue;
        const list = f ? [f, ...got] : got; if (!best || (f && !best.some((x) => x.cat === 'Przystawki'))) best = list;
      }
      const cheap = here(town).filter((x) => !EXTRA.includes(x.cat) && price(x, town) <= money);
      if (n === 1 && cheap.length) return some(s().fits(max), cheap, town);
      if (best) return { lead: s().set(n, max), rows: [...best.map((x) => row(town)(x).slice(0, 2)), [s().sum, zl(cost(best)), '', true]], note: s().setNote, town };
      return cheap.length ? some(s().noSet(n, max), cheap, town) : { lead: s().noFit(max), links: [menuLink()], town };
    },
    hours: (_, text) => {
      const now = clockNow(), t = plain(text || ''), i = DAY.findIndex((re) => re.test(t)), ahead = i >= 0 ? (i - today + 7) % 7 : /jutr|tomorrow|\bmorgen\b/.test(t) ? 1 : 0;
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ahead, 12), m = now.getHours() * 60 + now.getMinutes();
      const soon = CLOSED.map((c) => new Date(c + 'T12:00')).filter((c) => c > now && c - now < 12096e5);
      return { lead: `${s().hours}, ${dated(d, { weekday: 'long', day: 'numeric', month: 'long' })}:`, links: [[s().week, home + '#restauracje']],
        rows: keys.map((k) => { const h = TOWNS[k].open[(today + ahead) % 7], [a, b] = h.split('-').map(minutes), no = shut(k, d); return [TOWNS[k].name, no ? s().shut : h, no ? '' : CLOSED.includes(stamp(d)) ? s().confirm : ahead ? '' : m >= a && m < b ? s().now : s().off]; }),
        note: soon.length ? s().closed(soon.map((c) => dated(c, { day: 'numeric', month: 'long' })).join(', ')) : '' };
    },
    order: (town) => {
      const t = TOWNS[town];
      if (!t.online) return { lead: tr(t.lead), links: [[`${s().ring}: ${t.tel}`, call(town)]], town, order: true };
      return { lead: tr(t.lead), rows: [[s().drive, shut(town, clockNow()) ? s().shut : t.drive[today]], [s().min, tr(t.facts[1][1])], [s().cost, tr(t.facts[2][1])]], note: s().orderNote, links: [[s().order, 'zamowienie.html?miasto=' + town], [`${s().ring}: ${t.tel}`, call(town)]], town, order: true };
    },
    where: () => ({ lead: s().where, rows: keys.map((k) => { const [street, city] = WHERE[k]; return [TOWNS[k].name, [s().route, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`Master Asia, ${street}, ${city}`)], `${street}, ${city}`]; }) }),
    book: () => ({ lead: s().book, links: [[s().bookGo, 'rezerwacja.html'], [`${s().inTown.debno[0].toUpperCase()}${s().inTown.debno.slice(1)}: ${TOWNS.debno.tel}`, call('debno')]] }),
    pay: () => ({ lead: s().pay }), promo: () => ({ lead: s().promo, links: [[s().order, 'zamowienie.html']] }),
    phone: () => phones(s().phone), event: () => phones(s().event), allergy: () => phones(s().allergy), lost: () => phones(s().lost),
    thanks: () => ({ lead: s().thanks }), hi: () => ({ lead: s().hi }),
  };
  const answer = (m) => {
    const text = SENDS[m.ask] || m.text || '', kind = m.ask && !SENDS[m.ask] ? m.ask : about(text);
    return ANSWERS[kind](m.town, text);
  };

  // ----- the window
  const svg = (d, size) => { const box = make('span', 'i'); box.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`; return box; };
  const X = '<path d="M18 6 6 18M6 6l12 12"/>', BUBBLE = '<path d="M3 16.3a2 2 0 0 1 .1 1.2L2 20.8A1 1 0 0 0 3.300 22l3.400-1a2 2 0 0 1 1.100.1A10 10 0 1 0 3 16.300z"/>', PLANE = '<path d="m21.900 2.100-7.400 19.600a.5.5 0 0 1-.9 0l-3.200-8L2.400 10.400a.5.5 0 0 1 0-.9zM21.900 2.100 10.900 13.100"/>', TURN = '<path d="M3 12a9 9 0 0 1 15.700-6.300L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.700 6.300L3 16M8 16H3v5"/>';
  const button = (cls, act, ...inside) => { const b = make('button', cls, ...inside); b.type = 'button'; b.addEventListener('click', act); return b; };
  const log = make('div', 'log'), field = make('textarea'), send = make('button', 'send', svg(PLANE, 18)), form = make('form', '', field, send);
  const head = make('div', 'head'), panel = make('div', 'panel', head, log, form), opener = button('opener', () => toggle(panel.hidden), svg(BUBBLE, 24));
  const box = make('div', 'chat', panel, opener);
  panel.id = 'chat'; panel.hidden = true; panel.setAttribute('role', 'dialog'); log.setAttribute('role', 'log'); log.tabIndex = 0; field.rows = 1; field.maxLength = 300; send.type = 'submit'; send.disabled = true;
  opener.setAttribute('aria-controls', 'chat');

  const talk = []; let busy = false, deal = 0;
  const chosen = () => { const t = recall('town'); return Object.hasOwn(TOWNS, t || '') ? t : 'mysliborz'; };
  let townNow = null; // chosen in the chat; until then the town chosen on the page
  // suggestions: three sets of four, in a fixed order, so that "Other questions" shows every one before it repeats
  const DEALT = ['order', 'veg', 'duck', 'set', 'spicy', 'hits', 'hours', 'soup', 'noodles', 'where', 'shrimp', 'first'];
  const dealt = (n) => Array.from({ length: n }, (_, i) => DEALT[(deal * 4 + i) % DEALT.length]);
  const chip = (k) => button('chip', () => say({ ask: k }), make('span', 'e', ICONS[k]), s().ask[k]);
  const link = ([text, href, act]) => { const a = to(text, href, 'go'); if (/^http/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } else if (href.startsWith('#')) a.addEventListener('click', (e) => { toggle(false, false); if (act) { e.preventDefault(); act(); } }); return a; };

  const bubble = (m) => {
    if (m.mine) return make('p', 'mine', m.ask ? s().ask[m.ask] : m.text);
    const a = answer(m), out = make('div', 'answer', make('p', '', a.lead));
    if (a.rows?.length) out.append(make('dl', '', ...a.rows.map(([name, value, small, total]) => {
      const dt = make('dt', '', Array.isArray(name) ? link(name) : name); if (small) dt.append(make('small', '', small));
      return make('div', total ? 'total' : '', dt, make('dd', '', Array.isArray(value) ? link(value) : value));
    })));
    if (a.note) out.append(make('p', 'aside', a.note));
    if (a.links?.length) out.append(make('p', 'links', ...a.links.map(link)));
    if (a.town) out.append(make('p', 'for', ...(a.order ? [] : [make('span', '', s().prices)]), ...keys.map((k) => { const b = button('', () => { if (k !== a.town) { townNow = m.town = k; render(m); } }, TOWNS[k].name); b.setAttribute('aria-pressed', k === a.town); return b; })));
    return out;
  };
  // Every message is drawn again from what was asked, so a change of language or town also changes the earlier answers
  const render = (keep) => {
    head.replaceChildren(make('p', 'name', s().name + ' ', make('span', '', 'Master Asia')), make('p', 'about', s().about));
    const top = log.scrollTop, list = talk.map(bubble), last = list.length - 1;
    const chips = busy ? [] : [make('div', 'chips', ...dealt(talk.length ? 3 : 4).map(chip), button('chip next', () => { deal++; render(true); }, svg(TURN, 13), s().other))];
    log.replaceChildren(...(talk.length ? list : [make('p', 'hello', s().hello)]), ...(busy ? [make('p', 'busy', s().busy, make('i'), make('i'), make('i'))] : []), ...chips);
    field.placeholder = s().type; field.setAttribute('aria-label', s().type); send.setAttribute('aria-label', s().send); panel.setAttribute('aria-label', `${s().name} Master Asia`); log.setAttribute('aria-label', `${s().name} Master Asia`);
    opener.setAttribute('aria-label', panel.hidden ? s().open : s().close);
    // a long answer starts at the guest's question, not at its end
    if (keep) log.scrollTop = top; else if (last >= 0) { const q = list[busy ? last : Math.max(0, last - 1)]; log.scrollTo({ top: q.offsetTop - 16, behavior: still.matches ? 'instant' : 'smooth' }); }
  };
  const say = (what) => {
    if (busy) return;
    const named = what.text && townIn(what.text); if (named) townNow = named;
    talk.push({ ...what, mine: true }); busy = true; deal++; send.disabled = true; render();
    setTimeout(() => { busy = false; talk.push({ ...what, town: townNow || chosen() }); send.disabled = !field.value.trim(); render(); }, 600);
  };
  const toggle = (open, back = true) => {
    panel.hidden = !open; opener.setAttribute('aria-expanded', open); opener.replaceChildren(svg(open ? X : BUBBLE, 24)); box.classList.toggle('on', open);
    if (open) { fit(); render(talk.length > 0); if (matchMedia('(hover: hover) and (pointer: fine)').matches) field.focus({ preventScroll: true }); } else { opener.setAttribute('aria-label', s().open); if (back) opener.focus({ preventScroll: true }); }
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); const text = field.value.trim(); if (!text || busy) return; field.value = ''; grow(); say({ text }); });
  field.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  const grow = () => { send.disabled = busy || !field.value.trim(); field.style.height = 'auto'; field.style.height = Math.min(field.scrollHeight + 2, 96) + 'px'; };
  field.addEventListener('input', grow);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) toggle(false); });
  // The phone's keyboard covers the bottom of the page: lift the window above it
  const view = window.visualViewport, fit = () => {
    if (!view || panel.hidden || view.scale > 1.01) return;
    const under = Math.max(0, innerHeight - view.height - view.offsetTop), typing = innerHeight - view.height > 120;
    box.classList.toggle('typing', typing); box.style.setProperty('--under', `${typing ? under : 0}px`); box.style.setProperty('--room', `${view.height}px`);
  };
  view?.addEventListener('resize', fit); view?.addEventListener('scroll', fit);

  document.body.append(box); toggle(false, false); render();
  new MutationObserver(() => render(true)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}
