// One menu for three restaurants, put together from masterasia.com.pl (Dębno) and masterasia.pl (Myślibórz and Chojna).
// Each dish: [name, description, price in Dębno, price in Myślibórz and Chojna, portion there, description there].
// null = the dish isn't on that town's menu.
const MENU = {
  'Zupy': { img: 'wonton', alt: 'Zupa won ton', w: 856, h: 551, items: [
    ['Pho z kurczakiem', 'Bulion, makaron ryżowy, zioła', 16, 21],
    ['Pho z wołowiną', 'Bulion wołowy, makaron ryżowy, zioła', 20, 23],
    ['Pho z kaczką', 'Bulion, kaczka, makaron ryżowy', 20, 23],
    ['Won Ton', 'Pierożki w aromatycznym bulionie', 20, 23],
    ['Zupa słodko-pikantna', 'Klasyk kuchni chińskiej', 20, 21],
    ['Zupa tajska z kurczakiem', 'Mleko kokosowe, trawa cytrynowa', 23, 23],
    ['Zupa tajska z krewetkami', 'Mleko kokosowe, krewetki', 25, 27]] },
  'Przystawki': { img: 'pierogi', alt: 'Pierogi po wietnamsku', w: 1167, h: 765, items: [
    ['Sajgonki', 'Chrupiące roladki, sos słodko-kwaśny', 21, 22, '3 szt.', 'Wieprzowina, grzyby mun, makaron sojowy, kapusta, marchew'],
    ['Zestaw sajgonek', 'Większa porcja sajgonek', 25, null],
    ['Pierogi po wietnamsku', 'Nadziewane wieprzowiną i warzywami', 20, 22, '5 szt.', 'Wieprzowina, grzyby mun, makaron sojowy, cebula'],
    ['Frytki', 'Klasyczne, złociste', 10, 11, '150 g'],
    ['Frytki po wietnamsku', 'Z ziołami i sosem', 16, 20, '150 g', 'Smażone na maśle, z czosnkiem i cebulką']] },
  'Makarony chińskie': { img: 'krewetki', alt: 'Makaron chiński z krewetkami', w: 1023, h: 610, items: [
    ['Z kurczakiem', 'Smażony makaron pszenny z warzywami', 36, 38],
    ['Z wieprzowiną', 'Smażony makaron pszenny z warzywami', 36, 38],
    ['Z wołowiną', 'Smażony makaron pszenny z warzywami', 45, 49],
    ['Z warzywami', 'Smażony makaron pszenny z warzywami', 35, 37],
    ['Z krewetkami', 'Smażony makaron pszenny z warzywami', 43, 49, '5 szt.'],
    ['Z kaczką', 'Smażony makaron pszenny z warzywami', 46, 49]] },
  'Makaron pad thai': { img: 'padthai-krewetki', alt: 'Pad thai z krewetkami', w: 1300, h: 785, items: [
    ['Z kurczakiem', 'Klasyczny tajski smażony makaron ryżowy', 37, 39],
    ['Z wieprzowiną', 'Klasyczny tajski smażony makaron ryżowy', 37, null],
    ['Z wołowiną', 'Klasyczny tajski smażony makaron ryżowy', 46, 49],
    ['Z warzywami', 'Klasyczny tajski smażony makaron ryżowy', 36, null],
    ['Z krewetkami', 'Klasyczny tajski smażony makaron ryżowy', 43, 49],
    ['Z kaczką', 'Klasyczny tajski smażony makaron ryżowy', 47, 49]] },
  'Makaron udon': { img: 'udon-kurczak', alt: 'Udon z kurczakiem', w: 1300, h: 760, items: [
    ['Z kurczakiem', 'Grube japońskie kluski pszenne', 38, 40],
    ['Z wieprzowiną', 'Grube japońskie kluski pszenne', 38, 40],
    ['Z wołowiną', 'Grube japońskie kluski pszenne', 47, 49],
    ['Z warzywami', 'Grube japońskie kluski pszenne', 37, 39],
    ['Z krewetkami', 'Grube japońskie kluski pszenne', 45, 50, '5 szt.'],
    ['Z kaczką', 'Grube japońskie kluski pszenne', 48, null],
    ['Po tajsku z kurczakiem', 'Grube japońskie kluski pszenne', 44, null],
    ['Z krewetkami po tajsku', 'Grube japońskie kluski pszenne', 53, null]] },
  'Makarony sojowe': { img: 'sojowy-krewetki', alt: 'Makaron sojowy z krewetkami', w: 1300, h: 795, items: [
    ['Z kurczakiem', 'Delikatny, przezroczysty makaron z warzywami', 36, 38],
    ['Z wieprzowiną', 'Delikatny, przezroczysty makaron z warzywami', 36, 38],
    ['Z wołowiną', 'Delikatny, przezroczysty makaron z warzywami', 45, 49],
    ['Z warzywami', 'Delikatny, przezroczysty makaron z warzywami', 35, 37],
    ['Z krewetkami', 'Delikatny, przezroczysty makaron z warzywami', 43, 49],
    ['Z kaczką', 'Delikatny, przezroczysty makaron z warzywami', 46, null]] },
  'Ryż smażony': { img: 'ryz', alt: 'Ryż smażony z kurczakiem', w: 1040, h: 620, items: [
    ['Z kurczakiem', 'Z groszkiem i warzywami', 38, 40],
    ['Z wieprzowiną', 'Z groszkiem i warzywami', 38, 40],
    ['Z wołowiną', 'Z groszkiem i warzywami', 47, 49],
    ['Z warzywami', 'Z groszkiem i warzywami', 37, 38],
    ['Z krewetkami', 'Z groszkiem i warzywami', 45, 49, '5 szt.'],
    ['Z kaczką', 'Z groszkiem i warzywami', 48, null]] },
  'Kaczka': { img: 'kaczka-krojona', alt: 'Kaczka z ryżem i surówką', w: 1300, h: 925, items: [
    ['Kaczka chrupiąca', 'Chrupiąca panierka', 49, 50],
    ['Kaczka po chińsku', 'Warzywa, ryż, surówka', 46, 49],
    ['Kaczka po seczuańsku', 'Ostro, pieprz seczuański', 47, 50],
    ['Kaczka po wietnamsku', 'Wietnamskie zioła', 48, 50],
    ['Kaczka słodko-kwaśna', 'Z ananasem i papryką', 46, 49]] },
  'Dania z drobiu': { img: 'filet', alt: 'Filet chrupiący z ryżem i surówką', w: 1300, h: 834, items: [
    ['Kurczak po chińsku', 'Warzywa, ryż, surówka', 36, 38],
    ['Kurczak chrupiący', 'W chrupiącej panierce', 36, 38],
    ['Kurczak po seczuańsku', 'Ostry, pieprz seczuański', 37, 40],
    ['Kurczak po tajsku', 'Aromatyczny, z ziołami', 39, 42],
    ['Kurczak w cieście', 'W lekkim, chrupiącym cieście', 36, 38],
    ['Kurczak San Hai', 'Specjalność szefa kuchni', 38, 40],
    ['Kurczak po wietnamsku', 'Wietnamskie zioła i przyprawy', 38, 39],
    ['Kurczak słodko-kwaśny', 'Z ananasem i papryką', 36, 38],
    ['Kurczak słodko-pikantny', 'Balans słodyczy i ostrości', 36, null],
    ['Kurczak 5 smaków', 'Kompozycja pięciu smaków', 36, 38],
    ['Kurczak Dragon', 'Pikantny, z chili i imbirem', 40, 42],
    ['Kurczak curry', 'Żółte, zielone lub czerwone, z mlekiem kokosowym', 36, null],
    ['Kurczak zielone curry', 'Z mlekiem kokosowym', null, 38],
    ['Kurczak żółte curry', 'Z mlekiem kokosowym', null, 40],
    ['Kurczak czerwone curry', 'Z mlekiem kokosowym', null, 40],
    ['Udko po chińsku', 'Warzywa, ryż, surówka', 38, 43, 'bez kości'],
    ['Udko po seczuańsku', 'Ostre, pieprz seczuański', 39, 43, 'bez kości'],
    ['Udko po tajsku', 'Tajskie zioła i przyprawy', 41, null],
    ['Filet chrupiący po tajsku', 'Chrupiąca panierka, sos tajski', 42, 44],
    ['Filet chrupiący po chińsku', 'Sos chiński', 39, 42],
    ['Filet chrupiący po seczuańsku', 'Ostro', 40, 43],
    ['Skrzydełka chrupiące', 'Chrupiące skrzydełka w panierce', 38, null],
    ['Skrzydełka Dragon', 'Pikantne, w sosie Dragon', 40, null]] },
  'Dania z wołowiny': { img: 'wolowina', alt: 'Wołowina z warzywami i ryżem', w: 1300, h: 776, items: [
    ['Wołowina po chińsku', 'Warzywa, ryż, surówka', 45, 49],
    ['Wołowina po seczuańsku', 'Pieprz seczuański, ostro', 46, 50],
    ['Wołowina słodko-kwaśna', 'Z ananasem i papryką', 45, 49],
    ['Wołowina po wietnamsku', 'Zioła i przyprawy wietnamskie', 47, 49]] },
  'Dania z wieprzowiny': { img: 'wieprzowina', alt: 'Wieprzowina z warzywami i ryżem', w: 1300, h: 770, items: [
    ['Wieprzowina po chińsku', 'Warzywa, ryż, surówka', 36, 39],
    ['Wieprzowina po seczuańsku', 'Pieprz seczuański, ostro', 37, 41],
    ['Wieprzowina słodko-kwaśna', 'Z ananasem i papryką', 36, 40],
    ['Wieprzowina po wietnamsku', 'Wietnamskie zioła i przyprawy', 38, 41]] },
  'Żeberka': { items: [
    ['Żeberka po chińsku', 'Warzywa, ryż, surówka', 45, null],
    ['Żeberka po seczuańsku', 'Ostro, pieprz seczuański', 45, null]] },
  'Krewetki': { img: 'krewetki-ryz', alt: 'Krewetki z warzywami i ryżem', w: 1300, h: 882, items: [
    ['Krewetki chrupiące', 'Tempura, sos słodko-pikantny', 44, 49, '5 szt.'],
    ['Krewetki po chińsku', 'Warzywa, ryż', 43, 48, '5 szt.'],
    ['Krewetki po seczuańsku', 'Ostro, pieprz seczuański', 44, 48, '5 szt.'],
    ['Krewetki po wietnamsku', 'Zioła wietnamskie', 45, 48, '5 szt.'],
    ['Krewetki po tajsku', 'Tajskie zioła i przyprawy', 46, null],
    ['Krewetki chrupiące po tajsku', 'Chrupiące, sos tajski', 49, null],
    ['Krewetki chrupiące po chińsku', 'Chrupiące, sos chiński', 47, null]] },
  'Dorsz': { items: [
    ['Dorsz po chińsku', 'Warzywa, ryż, surówka', 42, null],
    ['Dorsz po seczuańsku', 'Ostro, pieprz seczuański', 43, null],
    ['Dorsz po tajsku', 'Tajskie zioła i przyprawy', 45, null],
    ['Dorsz 5 smaków', 'Kompozycja pięciu smaków', 42, null],
    ['Dorsz Dragon', 'Pikantny, wyrazisty', 45, null]] },
  'Box': { items: [
    ['Makaron z kurczakiem', 'Wygodny box na wynos', 28, null],
    ['Ryż smażony z kurczakiem', 'Wygodny box na wynos', 28, null],
    ['Makaron z sajgonką (1 szt.)', 'Makaron + sajgonka', 28, null]] },
  'Desery': { items: [
    ['Banan w cieście', 'Na ciepło, chrupiący', 21, 22, '', 'Z sosem czekoladowym'],
    ['Ananas w cieście', 'Na ciepło, chrupiący', 21, null]] },
  'Dodatki': { items: [
    ['Ryż', 'Porcja białego ryżu', 4, 5],
    ['Ryż smażony na jajku', 'Porcja', 6, 8],
    ['Makaron', 'Porcja', null, 8],
    ['Makaron chiński', 'Porcja', 6, null],
    ['Makaron sojowy', 'Porcja', 6, null],
    ['Udon', 'Porcja', 10, null],
    ['Pad thai', 'Porcja', 6, null],
    ['Surówka', 'Świeża surówka', 5, 5],
    ['Sos', 'Dodatkowy sos', 3, null],
    ['Sos słodko-kwaśny', 'Dodatkowy sos', null, 3],
    ['Sos ostry sriracha', 'Dodatkowy sos', null, 3],
    ['Pojemnik', 'Opakowanie na wynos', 2, null]] },
  'Napoje': { items: [
    ['Pepsi', '0,33 l', null, 12],
    ['Coca-Cola', '0,33 l', null, 10],
    ['Lipton zielona herbata', '0,33 l', null, 12],
    ['Lipton cytrynowy', '0,33 l', null, 12],
    ['Woda gazowana', '0,5 l', null, 10],
    ['Woda niegazowana', '0,5 l', null, 10]] },
};

// Dishes shown big, with their place in the menu, so the price always follows the chosen town: [category, dish in Dębno, dish elsewhere]
const PLATES = {
  'padthai-krewetki': ['Makaron pad thai', 'Z krewetkami'],
  'kaczka-chrupiaca': ['Kaczka', 'Kaczka chrupiąca'],
  'filet-tajski': ['Dania z drobiu', 'Filet chrupiący po tajsku'],
  'pierogi': ['Przystawki', 'Pierogi po wietnamsku'],
  'udon-kurczak': ['Makaron udon', 'Z kurczakiem'],
  'wonton': ['Zupy', 'Won Ton'],
  'udko': ['Dania z drobiu', 'Udko po chińsku'],
  'krewetki': ['Makarony chińskie', 'Z krewetkami'],
  'ryz': ['Ryż smażony', 'Z kurczakiem'],
  'sajgonki': ['Przystawki', 'Sajgonki'],
};

// Opening and delivery hours from Monday to Sunday, contact and ordering
const SHOP = 'https://www.masterasia.pl/restauracja/', BOOK = 'https://www.masterasia.pl/rezerwuj-stolik';
const TOWNS = {
  debno: {
    name: 'Dębno', online: false, price: 2, tel: '785 348 805',
    open: ['11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-22:00', '11:00-21:00'],
    lead: 'W Dębnie zamówisz przez telefon albo na miejscu.',
    order: 'Zadzwoń do Dębna',
    facts: [['Czynne dziś', 'open'], ['Box na wynos', '28 zł'], ['Telefon', '785 348 805']],
    note: 'Ceny z karty w Dębnie. Zamówienia przyjmujemy telefonicznie i na miejscu.',
  },
  mysliborz: {
    name: 'Myślibórz', online: true, price: 3, tel: '602 744 733', shop: SHOP + 'master-asia-mysliborz',
    open: ['11:00-20:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-22:00', '11:00-22:00', '11:00-21:00'],
    drive: ['11:00-19:45', '11:00-20:30', '11:00-20:30', '11:00-20:30', '11:00-21:30', '11:00-21:45', '11:00-20:30'],
    lead: 'W Myśliborzu zamówisz przez internet i\u00a0zapłacisz szybkim przelewem. Dowozimy też do Klicka i\u00a0Zgody.',
    order: 'Zamów online w Myśliborzu',
    facts: [['Dowozimy dziś', 'drive'], ['Zamówienie', 'od 30 zł'], ['Koszt dostawy', 'do 10 zł']],
    note: 'Ceny z zamówień online w Myśliborzu.',
  },
  chojna: {
    name: 'Chojna', online: true, price: 3, tel: '661 294 148', shop: SHOP + 'master-asia-chojna',
    open: ['11:00-20:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-22:00', '11:00-21:00'],
    drive: ['11:00-19:30', '11:00-20:30', '11:00-20:30', '11:00-20:30', '11:00-20:30', '11:00-21:30', '11:00-20:30'],
    lead: 'W Chojnie zamówisz przez internet. Zapłacisz szybkim przelewem, a przy odbiorze gotówką lub kartą.',
    order: 'Zamów online w Chojnie',
    facts: [['Dowozimy dziś', 'drive'], ['Zamówienie', 'od 40 zł'], ['Koszt dostawy', 'do 20 zł']],
    note: 'Ceny z zamówień online w Chojnie.',
  },
};

// Days when Myślibórz and Chojna are closed, from masterasia.pl. New ones have to be added here by hand.
const CLOSED = ['2026-12-31', '2027-01-01'];
// The name of one dish from a category whose dishes are listed only as "Z kurczakiem"
const ONE = { 'Makarony chińskie': 'Makaron chiński', 'Makarony sojowe': 'Makaron sojowy', 'Makaron pad thai': 'Makaron pad thai', 'Makaron udon': 'Makaron udon', 'Ryż smażony': 'Ryż smażony' };
