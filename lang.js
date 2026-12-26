// English and German versions. Left: the Polish text exactly as on the page, right: its translation.
// A text missing here simply stays Polish. Guest reviews carry their translation in reviews.js.
const EN = {
  // page
  'Master Asia, kuchnia wietnamska, tajska i chińska': 'Master Asia, Vietnamese, Thai and Chinese food',
  'Menu mobilne': 'Mobile menu', 'Zamknij': 'Close', 'Otwórz menu': 'Open menu',
  'Master Asia, strona główna': 'Master Asia, home page',
  'O nas': 'About us', 'Opinie': 'Reviews', 'Restauracje': 'Restaurants', 'Zadzwoń': 'Call us',
  'Smaki Azji': 'The taste of Asia', 'prosto z woka': 'hot from the wok',
  'Kuchnia wietnamska, tajska i chińska w Dębnie, Myśliborzu i Chojnie.': 'Vietnamese, Thai and Chinese food in Dębno, Myślibórz and Chojna.',
  'Zobacz menu': 'See the menu', 'Zarezerwuj stolik': 'Book a table',
  'Prosto z naszej kuchni': 'Fresh from our kitchen', 'Poprzednie danie': 'Previous dish', 'Następne danie': 'Next dish', 'Zdjęcia dań': 'Photos of dishes',
  'Nasza karta': 'Our menu', 'Kategorie dań': 'Dish categories',
  'Zamówienia przyjmujemy telefonicznie i na miejscu.': 'We take orders by phone and at the restaurant.',
  'Znasz nas jako „Pod Lipą”. Teraz Master Asia.': 'You know us as “Pod Lipą”. Now we are Master Asia.',
  'Zmieniamy nazwę, ale nie kucharzy ani receptur. Od 2021 roku kucharze z Wietnamu gotują u nas aromatyczne buliony, kaczkę, krewetki i klasyki z woka.': 'Our name is changing, but not our cooks or our recipes. Since 2021, cooks from Vietnam have been making fragrant broths, duck, prawns and wok classics here.',
  'W ogródku, na wynos albo z dostawą': 'In the garden, to take away or delivered',
  'Box na wynos z makaronem, ryżem albo sajgonką kosztuje 28 zł. Na miejscu czekają też dania wegetariańskie, duży wybór herbat, kawa, piwo i wino.': 'A takeaway box with noodles, rice or a spring roll costs 28\u00a0zł. At the restaurant you will also find vegetarian dishes, a wide choice of teas, coffee, beer and wine.',
  'Zamów telefonicznie': 'Order by phone',
  'Tak oceniają nas goście': 'What our guests say', ',': '.', '4,7 na 5': '4.7 out of 5', '98% poleca': '98% recommend', 'Napisz opinię': 'Write a review',
  'Nasze restauracje': 'Our restaurants',
  'Zadzwoń, żeby zarezerwować stolik lub zamówić jedzenie. Codziennie od 11:00 do 21:00, w soboty do 22:00.': 'Call to book a table or order food. Open daily from 11:00 to 21:00, on Saturdays until 22:00.',
  'Wyznacz trasę': 'Get directions', 'Nowości na Instagramie': 'News on Instagram',
  'Po wietnamsku: smacznego.': 'Vietnamese for “enjoy your meal”.',
  '© 2026 Master Asia, dawniej „Pod Lipą”': '© 2026 Master Asia, formerly “Pod Lipą”', 'Twórca strony:': 'Website by:',
  'Wczytujemy stronę…': 'Loading the page…', 'Wczytujemy dania…': 'Loading dishes…',
  // photos
  'Zupa won ton': 'Won ton soup', 'Udon z wieprzowiną': 'Udon with pork', 'Ryż smażony z kurczakiem': 'Fried rice with chicken',
  'Makaron chiński z wołowiną': 'Chinese noodles with beef', 'Makaron chiński z kurczakiem': 'Chinese noodles with chicken',
  'Makaron chiński z krewetkami': 'Chinese noodles with prawns', 'Makaron chiński z wieprzowiną': 'Chinese noodles with pork',
  'Won ton': 'Won ton', 'Sajgonki, 3 sztuki': 'Spring rolls, 3 pieces', 'Pad thai z kurczakiem': 'Pad thai with chicken',
  'Zupa won ton w czarnej misce': 'Won ton soup in a black bowl', 'Trzy sajgonki z sosem słodko-kwaśnym': 'Three spring rolls with sweet and sour sauce',
  'Krewetki z woka z bliska': 'Prawns from the wok, close up', 'Pad thai z orzechami z bliska': 'Pad thai with peanuts, close up',
  'Chrupiące sajgonki z bliska': 'Crispy spring rolls, close up', 'Makaron z kurczakiem i sezamem z bliska': 'Noodles with chicken and sesame, close up',
  // menu categories
  'Zupy': 'Soups', 'Makarony chińskie': 'Chinese noodles', 'Makarony sojowe': 'Glass noodles', 'Makaron udon': 'Udon noodles', 'Makaron pad thai': 'Pad thai',
  'Dania z wieprzowiny': 'Pork', 'Żeberka': 'Ribs', 'Dania z drobiu': 'Chicken', 'Dania z wołowiny': 'Beef', 'Kaczka': 'Duck', 'Ryż smażony': 'Fried rice',
  'Krewetki': 'Prawns', 'Dorsz': 'Cod', 'Przystawki': 'Starters', 'Desery': 'Desserts', 'Dodatki': 'Extras',
  // soups
  'Pho z kurczakiem': 'Pho with chicken', 'Pho z wołowiną': 'Pho with beef', 'Pho z kaczką': 'Pho with duck',
  'Bulion, makaron ryżowy, zioła': 'Broth, rice noodles, herbs', 'Bulion wołowy, makaron ryżowy, zioła': 'Beef broth, rice noodles, herbs', 'Bulion, kaczka, makaron ryżowy': 'Broth, duck, rice noodles',
  'Pierożki w aromatycznym bulionie': 'Dumplings in fragrant broth', 'Zupa słodko-pikantna': 'Sweet and spicy soup', 'Klasyk kuchni chińskiej': 'A Chinese classic',
  'Zupa tajska z kurczakiem': 'Thai soup with chicken', 'Zupa tajska z krewetkami': 'Thai soup with prawns', 'Mleko kokosowe, trawa cytrynowa': 'Coconut milk, lemongrass', 'Mleko kokosowe, krewetki': 'Coconut milk, prawns',
  // noodles, rice, box
  'Z kurczakiem': 'With chicken', 'Z wieprzowiną': 'With pork', 'Z wołowiną': 'With beef', 'Z warzywami': 'With vegetables', 'Z krewetkami': 'With prawns', 'Z kaczką': 'With duck',
  'Z krewetkami po tajsku': 'Thai style, with prawns', 'Po tajsku z kurczakiem': 'Thai style, with chicken',
  'Smażony makaron pszenny z warzywami': 'Stir-fried wheat noodles with vegetables', 'Delikatny, przezroczysty makaron z warzywami': 'Delicate, transparent noodles with vegetables',
  'Grube japońskie kluski pszenne': 'Thick Japanese wheat noodles', 'Klasyczny tajski smażony makaron ryżowy': 'Classic Thai stir-fried rice noodles', 'Z groszkiem i warzywami': 'With peas and vegetables',
  'Makaron z kurczakiem': 'Noodles with chicken', 'Makaron z sajgonką (1 szt.)': 'Noodles with a spring roll (1 pc)', 'Wygodny box na wynos': 'Handy takeaway box', 'Makaron + sajgonka': 'Noodles + spring roll',
  // shared descriptions
  'Warzywa, ryż, surówka': 'Vegetables, rice, fresh salad', 'Warzywa, ryż': 'Vegetables, rice', 'Pieprz seczuański, ostro': 'Sichuan pepper, hot', 'Ostro, pieprz seczuański': 'Hot, Sichuan pepper',
  'Ostry, pieprz seczuański': 'Hot, Sichuan pepper', 'Ostre, pieprz seczuański': 'Hot, Sichuan pepper', 'Ostro': 'Hot', 'Z ananasem i papryką': 'With pineapple and peppers',
  'Wietnamskie zioła i przyprawy': 'Vietnamese herbs and spices', 'Zioła i przyprawy wietnamskie': 'Vietnamese herbs and spices', 'Wietnamskie zioła': 'Vietnamese herbs', 'Zioła wietnamskie': 'Vietnamese herbs',
  'Tajskie zioła i przyprawy': 'Thai herbs and spices', 'Kompozycja pięciu smaków': 'A blend of five flavours', 'Chrupiąca panierka': 'Crispy coating',
  // pork, ribs
  'Wieprzowina po chińsku': 'Chinese-style pork', 'Wieprzowina po seczuańsku': 'Sichuan pork', 'Wieprzowina słodko-kwaśna': 'Sweet and sour pork', 'Wieprzowina po wietnamsku': 'Vietnamese-style pork',
  'Żeberka po chińsku': 'Chinese-style ribs', 'Żeberka po seczuańsku': 'Sichuan ribs',
  // chicken
  'Kurczak po chińsku': 'Chinese-style chicken', 'Kurczak chrupiący': 'Crispy chicken', 'W chrupiącej panierce': 'In a crispy coating', 'Kurczak po seczuańsku': 'Sichuan chicken',
  'Kurczak po tajsku': 'Thai-style chicken', 'Aromatyczny, z ziołami': 'Fragrant, with herbs', 'Kurczak w cieście': 'Chicken in batter', 'W lekkim, chrupiącym cieście': 'In a light, crispy batter',
  'Kurczak San Hai': 'San Hai chicken', 'Specjalność szefa kuchni': 'Chef’s speciality', 'Kurczak po wietnamsku': 'Vietnamese-style chicken', 'Kurczak słodko-kwaśny': 'Sweet and sour chicken',
  'Kurczak słodko-pikantny': 'Sweet and spicy chicken', 'Balans słodyczy i ostrości': 'A balance of sweet and hot', 'Kurczak 5 smaków': 'Five flavours chicken', 'Kurczak Dragon': 'Dragon chicken',
  'Pikantny, z chili i imbirem': 'Spicy, with chilli and ginger', 'Kurczak curry': 'Chicken curry', 'Żółte, zielone lub czerwone, z mlekiem kokosowym': 'Yellow, green or red, with coconut milk',
  'Udko po chińsku': 'Chinese-style chicken leg', 'Udko po seczuańsku': 'Sichuan chicken leg', 'Udko po tajsku': 'Thai-style chicken leg',
  'Skrzydełka chrupiące': 'Crispy wings', 'Chrupiące skrzydełka w panierce': 'Wings in a crispy coating', 'Skrzydełka Dragon': 'Dragon wings', 'Pikantne, w sosie Dragon': 'Spicy, in Dragon sauce',
  'Filet chrupiący po tajsku': 'Thai-style crispy fillet', 'Chrupiąca panierka, sos tajski': 'Crispy coating, Thai sauce', 'Filet chrupiący po chińsku': 'Chinese-style crispy fillet', 'Sos chiński': 'Chinese sauce', 'Filet chrupiący po seczuańsku': 'Sichuan crispy fillet',
  // beef, duck
  'Wołowina po chińsku': 'Chinese-style beef', 'Wołowina po seczuańsku': 'Sichuan beef', 'Wołowina słodko-kwaśna': 'Sweet and sour beef', 'Wołowina po wietnamsku': 'Vietnamese-style beef',
  'Kaczka po chińsku': 'Chinese-style duck', 'Kaczka po seczuańsku': 'Sichuan duck', 'Kaczka chrupiąca': 'Crispy duck', 'Kaczka słodko-kwaśna': 'Sweet and sour duck', 'Kaczka po wietnamsku': 'Vietnamese-style duck',
  // prawns, cod
  'Krewetki chrupiące': 'Crispy prawns', 'Tempura, sos słodko-pikantny': 'Tempura, sweet and spicy sauce', 'Krewetki po chińsku': 'Chinese-style prawns', 'Krewetki po seczuańsku': 'Sichuan prawns',
  'Krewetki po wietnamsku': 'Vietnamese-style prawns', 'Krewetki po tajsku': 'Thai-style prawns', 'Krewetki chrupiące po tajsku': 'Thai-style crispy prawns', 'Chrupiące, sos tajski': 'Crispy, Thai sauce',
  'Krewetki chrupiące po chińsku': 'Chinese-style crispy prawns', 'Chrupiące, sos chiński': 'Crispy, Chinese sauce',
  'Dorsz po chińsku': 'Chinese-style cod', 'Dorsz po seczuańsku': 'Sichuan cod', 'Dorsz po tajsku': 'Thai-style cod', 'Dorsz 5 smaków': 'Five flavours cod', 'Dorsz Dragon': 'Dragon cod', 'Pikantny, wyrazisty': 'Spicy, full of flavour',
  // starters, desserts, extras
  'Frytki': 'Fries', 'Klasyczne, złociste': 'Classic, golden', 'Frytki po wietnamsku': 'Vietnamese-style fries', 'Z ziołami i sosem': 'With herbs and sauce',
  'Sajgonki (3 szt.)': 'Spring rolls (3 pcs)', 'Chrupiące roladki, sos słodko-kwaśny': 'Crispy rolls, sweet and sour sauce', 'Zestaw sajgonek': 'Spring roll set', 'Większa porcja sajgonek': 'A larger portion of spring rolls',
  'Pierogi po wietnamsku': 'Vietnamese dumplings', 'Nadziewane wieprzowiną i warzywami': 'Filled with pork and vegetables',
  'Banan w cieście': 'Banana in batter', 'Ananas w cieście': 'Pineapple in batter', 'Na ciepło, chrupiący': 'Warm and crispy',
  'Ryż': 'Rice', 'Porcja białego ryżu': 'A portion of white rice', 'Ryż smażony na jajku': 'Egg fried rice', 'Porcja': 'One portion', 'Makaron chiński': 'Chinese noodles', 'Makaron sojowy': 'Glass noodles',
  'Sos': 'Sauce', 'Dodatkowy sos': 'Extra sauce', 'Pojemnik': 'Container', 'Opakowanie na wynos': 'Takeaway packaging', 'Surówka': 'Salad', 'Świeża surówka': 'Fresh vegetable salad',
};
const DE = {
  // page
  'Master Asia, kuchnia wietnamska, tajska i chińska': 'Master Asia, vietnamesische, thailändische und chinesische Küche',
  'Menu mobilne': 'Mobiles Menü', 'Zamknij': 'Schließen', 'Otwórz menu': 'Menü öffnen',
  'Master Asia, strona główna': 'Master Asia, Startseite',
  'Menu': 'Speisekarte', 'O nas': 'Über uns', 'Opinie': 'Bewertungen', 'Restauracje': 'Restaurants', 'Zadzwoń': 'Anrufen',
  'Smaki Azji': 'Asiens Aromen', 'prosto z woka': 'frisch aus dem Wok',
  'Kuchnia wietnamska, tajska i chińska w Dębnie, Myśliborzu i Chojnie.': 'Vietnamesische, thailändische und chinesische Küche in Dębno, Myślibórz und Chojna.',
  'Zobacz menu': 'Zur Speisekarte', 'Zarezerwuj stolik': 'Tisch reservieren',
  'Prosto z naszej kuchni': 'Frisch aus unserer Küche', 'Poprzednie danie': 'Vorheriges Gericht', 'Następne danie': 'Nächstes Gericht', 'Zdjęcia dań': 'Fotos der Gerichte',
  'Nasza karta': 'Unsere Speisekarte', 'Kategorie dań': 'Kategorien',
  'Zamówienia przyjmujemy telefonicznie i na miejscu.': 'Bestellungen nehmen wir telefonisch und im Restaurant entgegen.',
  'Znasz nas jako „Pod Lipą”. Teraz Master Asia.': 'Sie kennen uns als „Pod Lipą“. Jetzt heißen wir Master Asia.',
  'Zmieniamy nazwę, ale nie kucharzy ani receptur. Od 2021 roku kucharze z Wietnamu gotują u nas aromatyczne buliony, kaczkę, krewetki i klasyki z woka.': 'Unser Name ändert sich, unsere Köche und Rezepte nicht. Seit 2021 kochen bei uns Köche aus Vietnam aromatische Brühen, Ente, Garnelen und Klassiker aus dem Wok.',
  'W ogródku, na wynos albo z dostawą': 'Im Garten, zum Mitnehmen oder geliefert',
  'Box na wynos z makaronem, ryżem albo sajgonką kosztuje 28 zł. Na miejscu czekają też dania wegetariańskie, duży wybór herbat, kawa, piwo i wino.': 'Eine Box zum Mitnehmen mit Nudeln, Reis oder Frühlingsrolle kostet 28\u00a0zł. Im Restaurant gibt es auch vegetarische Gerichte, eine große Auswahl an Tees, Kaffee, Bier und Wein.',
  'Zamów telefonicznie': 'Telefonisch bestellen',
  'Tak oceniają nas goście': 'Das sagen unsere Gäste', '4,7 na 5': '4,7 von 5', '98% poleca': '98 % empfehlen uns', 'Napisz opinię': 'Bewertung schreiben',
  'Nasze restauracje': 'Unsere Restaurants',
  'Zadzwoń, żeby zarezerwować stolik lub zamówić jedzenie. Codziennie od 11:00 do 21:00, w soboty do 22:00.': 'Rufen Sie an, um einen Tisch zu reservieren oder Essen zu bestellen. Täglich von 11:00 bis 21:00 Uhr, samstags bis 22:00 Uhr.',
  'Wyznacz trasę': 'Route planen', 'Nowości na Instagramie': 'Neues auf Instagram',
  'Po wietnamsku: smacznego.': 'Vietnamesisch für „Guten Appetit“.',
  '© 2026 Master Asia, dawniej „Pod Lipą”': '© 2026 Master Asia, früher „Pod Lipą“', 'Twórca strony:': 'Website von:',
  'Wczytujemy stronę…': 'Die Seite wird geladen…', 'Wczytujemy dania…': 'Gerichte werden geladen…',
  // photos
  'Zupa won ton': 'Wan-Tan-Suppe', 'Udon z wieprzowiną': 'Udon mit Schweinefleisch', 'Ryż smażony z kurczakiem': 'Gebratener Reis mit Hähnchen',
  'Makaron chiński z wołowiną': 'Chinesische Nudeln mit Rindfleisch', 'Makaron chiński z kurczakiem': 'Chinesische Nudeln mit Hähnchen',
  'Makaron chiński z krewetkami': 'Chinesische Nudeln mit Garnelen', 'Makaron chiński z wieprzowiną': 'Chinesische Nudeln mit Schweinefleisch',
  'Won ton': 'Wan Tan', 'Won Ton': 'Wan Tan', 'Sajgonki, 3 sztuki': 'Frühlingsrollen, 3 Stück', 'Pad thai z kurczakiem': 'Pad Thai mit Hähnchen',
  'Zupa won ton w czarnej misce': 'Wan-Tan-Suppe in einer schwarzen Schale', 'Trzy sajgonki z sosem słodko-kwaśnym': 'Drei Frühlingsrollen mit süßsaurer Soße',
  'Krewetki z woka z bliska': 'Garnelen aus dem Wok, Nahaufnahme', 'Pad thai z orzechami z bliska': 'Pad Thai mit Erdnüssen, Nahaufnahme',
  'Chrupiące sajgonki z bliska': 'Knusprige Frühlingsrollen, Nahaufnahme', 'Makaron z kurczakiem i sezamem z bliska': 'Nudeln mit Hähnchen und Sesam, Nahaufnahme',
  // menu categories
  'Zupy': 'Suppen', 'Makarony chińskie': 'Chinesische Nudeln', 'Makarony sojowe': 'Glasnudeln', 'Makaron udon': 'Udon-Nudeln', 'Makaron pad thai': 'Pad Thai',
  'Dania z wieprzowiny': 'Schweinefleisch', 'Żeberka': 'Rippchen', 'Dania z drobiu': 'Hähnchen', 'Dania z wołowiny': 'Rindfleisch', 'Kaczka': 'Ente', 'Ryż smażony': 'Gebratener Reis',
  'Krewetki': 'Garnelen', 'Dorsz': 'Kabeljau', 'Przystawki': 'Vorspeisen', 'Desery': 'Desserts', 'Dodatki': 'Beilagen',
  // soups
  'Pho z kurczakiem': 'Pho mit Hähnchen', 'Pho z wołowiną': 'Pho mit Rindfleisch', 'Pho z kaczką': 'Pho mit Ente',
  'Bulion, makaron ryżowy, zioła': 'Brühe, Reisnudeln, Kräuter', 'Bulion wołowy, makaron ryżowy, zioła': 'Rinderbrühe, Reisnudeln, Kräuter', 'Bulion, kaczka, makaron ryżowy': 'Brühe, Ente, Reisnudeln',
  'Pierożki w aromatycznym bulionie': 'Teigtaschen in aromatischer Brühe', 'Zupa słodko-pikantna': 'Süß-scharfe Suppe', 'Klasyk kuchni chińskiej': 'Ein Klassiker der chinesischen Küche',
  'Zupa tajska z kurczakiem': 'Thailändische Suppe mit Hähnchen', 'Zupa tajska z krewetkami': 'Thailändische Suppe mit Garnelen', 'Mleko kokosowe, trawa cytrynowa': 'Kokosmilch, Zitronengras', 'Mleko kokosowe, krewetki': 'Kokosmilch, Garnelen',
  // noodles, rice, box
  'Z kurczakiem': 'Mit Hähnchen', 'Z wieprzowiną': 'Mit Schweinefleisch', 'Z wołowiną': 'Mit Rindfleisch', 'Z warzywami': 'Mit Gemüse', 'Z krewetkami': 'Mit Garnelen', 'Z kaczką': 'Mit Ente',
  'Z krewetkami po tajsku': 'Thailändisch, mit Garnelen', 'Po tajsku z kurczakiem': 'Thailändisch, mit Hähnchen',
  'Smażony makaron pszenny z warzywami': 'Gebratene Weizennudeln mit Gemüse', 'Delikatny, przezroczysty makaron z warzywami': 'Zarte, durchsichtige Nudeln mit Gemüse',
  'Grube japońskie kluski pszenne': 'Dicke japanische Weizennudeln', 'Klasyczny tajski smażony makaron ryżowy': 'Klassische gebratene Reisnudeln aus Thailand', 'Z groszkiem i warzywami': 'Mit Erbsen und Gemüse',
  'Makaron z kurczakiem': 'Nudeln mit Hähnchen', 'Makaron z sajgonką (1 szt.)': 'Nudeln mit Frühlingsrolle (1 Stück)', 'Wygodny box na wynos': 'Praktische Box zum Mitnehmen', 'Makaron + sajgonka': 'Nudeln + Frühlingsrolle',
  // shared descriptions
  'Warzywa, ryż, surówka': 'Gemüse, Reis, Rohkostsalat', 'Warzywa, ryż': 'Gemüse, Reis', 'Pieprz seczuański, ostro': 'Szechuanpfeffer, scharf', 'Ostro, pieprz seczuański': 'Scharf, Szechuanpfeffer',
  'Ostry, pieprz seczuański': 'Scharf, Szechuanpfeffer', 'Ostre, pieprz seczuański': 'Scharf, Szechuanpfeffer', 'Ostro': 'Scharf', 'Z ananasem i papryką': 'Mit Ananas und Paprika',
  'Wietnamskie zioła i przyprawy': 'Vietnamesische Kräuter und Gewürze', 'Zioła i przyprawy wietnamskie': 'Vietnamesische Kräuter und Gewürze', 'Wietnamskie zioła': 'Vietnamesische Kräuter', 'Zioła wietnamskie': 'Vietnamesische Kräuter',
  'Tajskie zioła i przyprawy': 'Thailändische Kräuter und Gewürze', 'Kompozycja pięciu smaków': 'Komposition aus fünf Aromen', 'Chrupiąca panierka': 'Knusprige Panade',
  // pork, ribs
  'Wieprzowina po chińsku': 'Schweinefleisch chinesische Art', 'Wieprzowina po seczuańsku': 'Schweinefleisch Szechuan-Art', 'Wieprzowina słodko-kwaśna': 'Schweinefleisch süßsauer', 'Wieprzowina po wietnamsku': 'Schweinefleisch vietnamesische Art',
  'Żeberka po chińsku': 'Rippchen chinesische Art', 'Żeberka po seczuańsku': 'Rippchen Szechuan-Art',
  // chicken
  'Kurczak po chińsku': 'Hähnchen chinesische Art', 'Kurczak chrupiący': 'Knuspriges Hähnchen', 'W chrupiącej panierce': 'In knuspriger Panade', 'Kurczak po seczuańsku': 'Hähnchen Szechuan-Art',
  'Kurczak po tajsku': 'Hähnchen thailändische Art', 'Aromatyczny, z ziołami': 'Aromatisch, mit Kräutern', 'Kurczak w cieście': 'Hähnchen im Teigmantel', 'W lekkim, chrupiącym cieście': 'In leichtem, knusprigem Teig',
  'Kurczak San Hai': 'Hähnchen San Hai', 'Specjalność szefa kuchni': 'Spezialität des Küchenchefs', 'Kurczak po wietnamsku': 'Hähnchen vietnamesische Art', 'Kurczak słodko-kwaśny': 'Hähnchen süßsauer',
  'Kurczak słodko-pikantny': 'Hähnchen süß-scharf', 'Balans słodyczy i ostrości': 'Süße und Schärfe im Gleichgewicht', 'Kurczak 5 smaków': 'Hähnchen Fünf Aromen', 'Kurczak Dragon': 'Hähnchen Dragon',
  'Pikantny, z chili i imbirem': 'Pikant, mit Chili und Ingwer', 'Kurczak curry': 'Hähnchen-Curry', 'Żółte, zielone lub czerwone, z mlekiem kokosowym': 'Gelb, grün oder rot, mit Kokosmilch',
  'Udko po chińsku': 'Hähnchenkeule chinesische Art', 'Udko po seczuańsku': 'Hähnchenkeule Szechuan-Art', 'Udko po tajsku': 'Hähnchenkeule thailändische Art',
  'Skrzydełka chrupiące': 'Knusprige Flügel', 'Chrupiące skrzydełka w panierce': 'Knusprig panierte Hähnchenflügel', 'Skrzydełka Dragon': 'Flügel Dragon', 'Pikantne, w sosie Dragon': 'Pikant, in Dragon-Soße',
  'Filet chrupiący po tajsku': 'Knusperfilet thailändische Art', 'Chrupiąca panierka, sos tajski': 'Knusprige Panade, Thai-Soße', 'Filet chrupiący po chińsku': 'Knusperfilet chinesische Art', 'Sos chiński': 'Chinesische Soße', 'Filet chrupiący po seczuańsku': 'Knusperfilet Szechuan-Art',
  // beef, duck
  'Wołowina po chińsku': 'Rindfleisch chinesische Art', 'Wołowina po seczuańsku': 'Rindfleisch Szechuan-Art', 'Wołowina słodko-kwaśna': 'Rindfleisch süßsauer', 'Wołowina po wietnamsku': 'Rindfleisch vietnamesische Art',
  'Kaczka po chińsku': 'Ente chinesische Art', 'Kaczka po seczuańsku': 'Ente Szechuan-Art', 'Kaczka chrupiąca': 'Knusprige Ente', 'Kaczka słodko-kwaśna': 'Ente süßsauer', 'Kaczka po wietnamsku': 'Ente vietnamesische Art',
  // prawns, cod
  'Krewetki chrupiące': 'Knusprige Garnelen', 'Tempura, sos słodko-pikantny': 'Tempura, süß-scharfe Soße', 'Krewetki po chińsku': 'Garnelen chinesische Art', 'Krewetki po seczuańsku': 'Garnelen Szechuan-Art',
  'Krewetki po wietnamsku': 'Garnelen vietnamesische Art', 'Krewetki po tajsku': 'Garnelen thailändische Art', 'Krewetki chrupiące po tajsku': 'Knusprige Garnelen thailändische Art', 'Chrupiące, sos tajski': 'Knusprig, Thai-Soße',
  'Krewetki chrupiące po chińsku': 'Knusprige Garnelen chinesische Art', 'Chrupiące, sos chiński': 'Knusprig, chinesische Soße',
  'Dorsz po chińsku': 'Kabeljau chinesische Art', 'Dorsz po seczuańsku': 'Kabeljau Szechuan-Art', 'Dorsz po tajsku': 'Kabeljau thailändische Art', 'Dorsz 5 smaków': 'Kabeljau Fünf Aromen', 'Dorsz Dragon': 'Kabeljau Dragon', 'Pikantny, wyrazisty': 'Pikant und kräftig',
  // starters, desserts, extras
  'Frytki': 'Pommes frites', 'Klasyczne, złociste': 'Klassisch, goldgelb', 'Frytki po wietnamsku': 'Pommes frites vietnamesische Art', 'Z ziołami i sosem': 'Mit Kräutern und Soße',
  'Sajgonki (3 szt.)': 'Frühlingsrollen (3 Stück)', 'Chrupiące roladki, sos słodko-kwaśny': 'Knusprige Rollen, süßsaure Soße', 'Zestaw sajgonek': 'Frühlingsrollen-Set', 'Większa porcja sajgonek': 'Größere Portion Frühlingsrollen',
  'Pierogi po wietnamsku': 'Vietnamesische Teigtaschen', 'Nadziewane wieprzowiną i warzywami': 'Gefüllt mit Schweinefleisch und Gemüse',
  'Banan w cieście': 'Banane im Teigmantel', 'Ananas w cieście': 'Ananas im Teigmantel', 'Na ciepło, chrupiący': 'Warm und knusprig',
  'Ryż': 'Reis', 'Porcja białego ryżu': 'Eine Portion weißer Reis', 'Ryż smażony na jajku': 'Gebratener Reis mit Ei', 'Porcja': 'Portion', 'Makaron chiński': 'Chinesische Nudeln', 'Makaron sojowy': 'Glasnudeln', 'Pad thai': 'Pad Thai',
  'Sos': 'Soße', 'Dodatkowy sos': 'Extra Soße', 'Pojemnik': 'Behälter', 'Opakowanie na wynos': 'Verpackung zum Mitnehmen', 'Surówka': 'Rohkostsalat', 'Świeża surówka': 'Frischer Rohkostsalat',
};
const WORDS = { en: EN, de: DE };
const RULES = {
  en: [[/^(\d+) opini[ei] w Google$/, '$1 reviews on Google'], [/^(\d+) opinii na Facebooku$/, '$1 reviews on Facebook'],
    [/^Napisz opinię w (\w+): (.+)$/, 'Write a review on $1: $2'], [/^Opinie, zestaw (\d+) z (\d+)$/, 'Reviews, set $1 of $2']],
  de: [[/^(\d+) opini[ei] w Google$/, '$1 Bewertungen bei Google'], [/^(\d+) opinii na Facebooku$/, '$1 Bewertungen bei Facebook'],
    [/^Napisz opinię w (\w+): (.+)$/, 'Bewertung bei $1 schreiben: $2'], [/^Opinie, zestaw (\d+) z (\d+)$/, 'Bewertungen, Gruppe $1 von $2']],
};

let lang = 'pl';
const originals = new WeakMap(); // the Polish text of every text node and label
const tr = (pl) => {
  const key = pl.replace(/\s+/g, ' ').trim();
  if (lang === 'pl' || !key) return pl;
  const words = WORDS[lang];
  if (Object.hasOwn(words, key)) return pl.replace(/^(\s*)[^]*?(\s*)$/, (_, a, b) => a + words[key] + b);
  for (const [from, to] of RULES[lang]) if (from.test(key)) return key.replace(from, to);
  return pl;
};
const localize = (root) => {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (n.parentNode.closest('script, [data-own]')) continue;
    if (!originals.has(n)) originals.set(n, n.data);
    const text = tr(originals.get(n)); if (n.data !== text) n.data = text;
  }
  root.querySelectorAll('[aria-label], [alt]').forEach((el) => {
    if (el.closest('[data-own]')) return;
    if (!originals.has(el)) originals.set(el, ['aria-label', 'alt'].filter((a) => el.getAttribute(a)).map((a) => [a, el.getAttribute(a)]));
    originals.get(el).forEach(([a, v]) => el.setAttribute(a, tr(v)));
  });
};
