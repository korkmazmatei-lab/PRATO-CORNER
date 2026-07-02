export interface MenuItem {
  name: string;
  description: string;
  price: number;
  weight?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'starters',
    label: 'Antipasti',
    items: [
      { name: 'Antipasto Prato', description: 'Salamuri Italia, prosciutto crudo, brânzeturi Italia, roșii cherry, mozzarella ciliegine, anghinare, roșii uscate, măsline verzi, grisine, rucola', price: 49, weight: '240g' },
      { name: 'Tartara di Avocado', description: 'Avocado, roșii, usturoi, busuioc, pesto de pătrunjel — raw vegan', price: 47, weight: '250g' },
      { name: 'Carpaccio di Manzo con Funghi, Rucola e Scaglia di Grana', description: 'Mușchi de vită felii, ciuperci champignon, rucola, parmezan, lămâie', price: 49, weight: '160g' },
      { name: 'Burrata con Prosciutto Crudo', description: 'Burrata, prosciutto crudo, roșii cherry, rucola', price: 51, weight: '250g' },
      { name: 'Bruschetta con Stracciata di Bufala, Pistacchio e Bacon', description: 'Pâine, straciatella, bacon, fistic, rucola', price: 54, weight: '210g' },
      { name: 'Fritto Misto', description: 'Creveți, baby calamari, tentacule de calamar, dovlecei, morcovi, lămâie, sos tartar', price: 57, weight: '250g' },
      { name: 'Vitello Tonnato', description: 'Carne de vițel, sos de ton, parmezan, capere, rucola, crutoane', price: 59, weight: '220g' },
      { name: 'Caprese di Tonno', description: 'Mozzarella bufala, roșii cherry tricolore, ton proaspăt, valeriană, capere fruct', price: 69, weight: '300g' },
      { name: 'Tartara di Tonno con Avocado', description: 'Ton, avocado, ulei extravirgin, lămâie', price: 90, weight: '250g' },
      { name: 'Gamberi in Umido', description: 'Creveți în sos de vin, usturoi, verdeturi, pâine, lămâie, vin alb', price: 98, weight: '180g' },
    ],
  },
  {
    id: 'soups',
    label: 'Supe',
    items: [
      { name: 'Supă Cremă a Zilei', description: 'Supă cremă din ingredientele zilei', price: 29, weight: '400g' },
      { name: 'Zuppa di Pesce', description: 'Fructe de mare, sos de roșii, ton, pâine prăjită', price: 65, weight: '450g' },
    ],
  },
  {
    id: 'salads',
    label: 'Salate',
    items: [
      { name: 'Prato', description: 'Rucola, mozzarella ciliegine, roșii cherry, apio, porumb, parmezan, dressing, focaccia', price: 45, weight: '350g' },
      { name: 'Insalata Diana', description: 'Salată verde, rucola, castraveți, roșii cherry, avocado, suc de portocale/lămâie', price: 39, weight: '260g' },
      { name: 'Insalata di Finocchi, Salmone Affumicato, Gorgonzola e Pere', description: 'Fenicul, somon fumé, gorgonzola, pere', price: 49, weight: '240g' },
      { name: 'Caesar con Tacchino', description: 'Salată iceberg, dressing Caesar, piept de curcan, crutoane, parmezan', price: 49, weight: '330g' },
      { name: 'Greca', description: 'Roșii, brânză feta, castraveți, ardei gras, măsline, ceapă, oregano', price: 53, weight: '400g' },
    ],
  },
  {
    id: 'pasta',
    label: 'Paste',
    items: [
      { name: 'Fettucine Bolognese', description: 'Fettucine, sos bolognez, sos de roșii, parmezan', price: 49, weight: '450g' },
      { name: 'Ravioli Panna e Prosciutto Crudo', description: 'Ravioli umpluți cu brânză, prosciutto crudo, unt, sos de smântână, parmezan', price: 49, weight: '300g' },
      { name: 'Spaghetti Aglio, Olio e Peperoncino', description: 'Paste, usturoi, peperoncino', price: 49 },
      { name: 'Lasagna Bolognese', description: 'Paste de casă, sos bolognez, parmezan', price: 53, weight: '400g' },
      { name: 'Mezze Penne Quattro Formaggi', description: 'Paste, 4 tipuri de brânzeturi italiene', price: 54, weight: '400g' },
      { name: "Penne all'Arrabbiata", description: 'Paste, roșii decojite, bacon, usturoi, anșoa, roșii cherry, ardei iute, verdeață', price: 54, weight: '450g' },
      { name: 'Spaghetti Carbonara', description: 'Paste, pancetta, ou, parmezan, pecorino', price: 54, weight: '420g' },
      { name: "Tagliatelle all'Isolana con Gamberi e Peperoncino", description: 'Tagliatelle, creveți, capere, măsline kalamata, usturoi, ardei iute, pătrunjel, lămâie', price: 54, weight: '350g' },
      { name: 'Trofie al Pesto Genovese con Pomodorini e Burrata', description: 'Trofie, sos pesto, roșii cherry, usturoi, parmezan, burrata, busuioc', price: 54, weight: '465g' },
      { name: 'Farfalle Caprese', description: 'Paste, mozzarella, roșii uscate, roșii cherry, parmezan, busuioc, sos de roșii', price: 58, weight: '440g' },
      { name: 'Fettuccine con Salmone e Asparagi', description: 'Paste de casă, somon, sparanghel, smântână', price: 59, weight: '350g' },
      { name: 'Ravioli Ripieni di Burrata con Pomodorini, Parmigiano e Basilico', description: 'Paste umplute cu burrata, sos de roșii, roșii cherry, parmezan, busuioc', price: 59, weight: '400g' },
      { name: 'Tagliatelle alla Toscana', description: 'Tagliatelle, usturoi, ulei de măsline, mușchi de vită, ciuperci, parmezan, unt', price: 65, weight: '450g' },
      { name: 'Tagliatelle ai Frutti di Mare', description: 'Paste, fructe de mare, sos de roșii, usturoi, pătrunjel', price: 71, weight: '500g' },
      { name: 'Rigatoni Polpo e Crema di Patate', description: 'Paste, caracatița, cartofi, vin alb, usturoi, pecorino', price: 77, weight: '400g' },
      { name: 'Rigatoni alla Puttanesca con Tonno Fresco', description: 'Paste, roșii decojite, capere, măsline negre taggiasche, anșoa, usturoi, verdeață, ton', price: 77, weight: '450g' },
      { name: 'Tagliatelle con Porcini, Pecorino e Tartufo', description: 'Paste de casă, hribi, pecorino, trufe, usturoi, unt', price: 79, weight: '400g' },
    ],
  },
  {
    id: 'pizza',
    label: 'Pizza',
    items: [
      { name: 'Capriciosa', description: 'Mozzarella, sos de roșii, șuncă, anghinare, ciuperci, măsline negre', price: 50, weight: '470g' },
      { name: 'Quattro Stagioni', description: 'Sos de roșii, mozzarella, șuncă, salam dulce, ardei gras, ciuperci', price: 50, weight: '470g' },
      { name: 'Diavola', description: 'Sos de roșii, mozzarella, spianata piccante, ardei iute', price: 54, weight: '450g' },
      { name: 'Bufala', description: 'Mozzarella de bivolița, sos de roșii, busuioc', price: 58, weight: '420g' },
      { name: 'Prosciutto e Funghi', description: 'Sos de roșii, mozzarella, șuncă, ciuperci', price: 58, weight: '490g' },
      { name: 'Quattro Formaggi', description: 'Mozzarella, brânză Emmental, gorgonzola, parmezan', price: 58, weight: '400g' },
      { name: 'Girasole', description: 'Mozzarella, sos roșii, șuncă, porumb', price: 58, weight: '490g' },
      { name: 'Pizza Mediterranea', description: 'Sos de roșii, mozzarella, ton, măsline kalamata, brânză feta, roșii, sos pesto, busuioc, oregano', price: 69, weight: '500g' },
      { name: 'Focaccia', description: 'Pizza albă, ulei de măsline, arome', price: 17, weight: '200g' },
      { name: 'Focaccia con Parmigiano', description: 'Pizza albă, parmezan', price: 28, weight: '230g' },
    ],
  },
  {
    id: 'sea',
    label: 'Din Mare',
    items: [
      { name: 'Ebi Poke Tempura di Gamberi', description: 'Creveți, avocado, susan, edamame, roșii cherry, reducție de oțet balsamic', price: 57, weight: '350g' },
      { name: 'Fish and Chips', description: 'File de doradă crispy, cartofi prăjiți, sos tartar, lămâie', price: 65, weight: '170/200/40g' },
      { name: 'Orata al Forno con Patate', description: 'Doradă întreagă la cuptor, cartofi copți, ulei extravirgin, lămâie, semințe de fenicul', price: 69, weight: '330/150g' },
      { name: 'Calamaretti alla Piastra con Salsa Salmoriglio', description: 'Baby calamari, pâine, mix de salată, sos salmoriglio', price: 75, weight: '240g' },
      { name: 'Tagliata di Tonno al Sesamo', description: 'Ton proaspăt, susan, ardei copți, usturoi, măsline negre, fulgi de migdale, verdeață', price: 95, weight: '350g' },
      { name: 'Filetto di Branzino con Edamame', description: 'Biban file, spanac baby, edamame, unt, vin', price: 115, weight: '180/120g' },
      { name: 'Polpo alla Piastra', description: 'Caracatița la grătar, sos de ceapă roșie, mix de salată', price: 119, weight: '180g' },
      { name: 'Grigliata di Mare', description: 'Biban file, caracatița, creveți Argentina, calamaretti, ulei măsline, usturoi, verdeață', price: 129, weight: '350g' },
    ],
  },
  {
    id: 'farm',
    label: 'Din Fermă',
    items: [
      { name: 'Bastoncini di Pollo Croccanti con Patate', description: 'Piept de pui crispy, rondele de cartofi, sos tartar', price: 45, weight: '180/200/50g' },
      { name: 'Guacamole Burger', description: 'Guacamole, carne de vită Black Angus, chiflă, cartofi prăjiți', price: 54, weight: '320/200g' },
      { name: 'Cotoletta di Maiale alla Vienesse', description: 'Șnițel din cotlet de porc în pesmet panko, salată de cartofi vieneză', price: 54, weight: '270/250g' },
      { name: 'Braciole di Maiale alla Griglia con Verdure', description: 'Cotlet de porc cu os, dovlecei, ardei gras, ceapă, ciuperci, usturoi, ulei de măsline, verdeață, balsamic', price: 59, weight: '220/150g' },
      { name: 'Black Angus Burger', description: 'Carne de vită, chiflă, dulceață de ceapă, salată, roșii, cedar, cartofi cu usturoi și parmezan, sos tartar', price: 64, weight: '320/200/60g' },
      { name: "Tagliata di Tacchino con Peperoni all'Acetto Balsamico", description: 'Piept de curcan sous vide, ardei copt, cremă de balsamic, vin roșu, usturoi, verdeață', price: 72, weight: '180/150g' },
      { name: 'Cotoletta di Vitello alla Milanese', description: 'Șnițel din carne de vițel în pesmet panko, mix de salată', price: 75, weight: '270g' },
      { name: "Confit d'Ánatra con Patate Tartufate", description: 'Pulpă de rată confiată, cartofi cu trufe', price: 79, weight: '160/150g' },
      { name: 'Straccetti di Manzo, Insalata di Rucola, Pomodorini, Avocado', description: 'Pulpă de vită, rucola, roșii cherry, avocado, reducție de oțet balsamic', price: 89, weight: '350g' },
      { name: 'Filetto Prato', description: 'Mușchi de vită Black Angus la grătar, hribi, cremă de trufe', price: 135, weight: '180/40g' },
    ],
  },
  {
    id: 'sides',
    label: 'Garnituri',
    items: [
      { name: 'Patate a Rondelle', description: 'Rondele de cartofi prăjiți', price: 17, weight: '200g' },
      { name: 'Insalata Verde', description: 'Mix salată verde, dressing', price: 21, weight: '150g' },
      { name: 'Verdure alla Piastra', description: 'Legume la grătar, ulei de măsline, usturoi, verdeață', price: 21, weight: '200g' },
      { name: 'Peperoni sotto Aceto', description: 'Ardei kapia copți, oțet, usturoi, ulei măsline', price: 25, weight: '200g' },
      { name: 'Insalata Feta Pomodoro', description: 'Salată de roșii, brânză feta, ulei măsline', price: 27, weight: '300g' },
      { name: 'Patate Tartufate', description: 'Piure de cartofi cu cremă de trufe', price: 28, weight: '200g' },
    ],
  },
  {
    id: 'desserts',
    label: 'Deserturi',
    items: [
      { name: 'Asortimento di Gelato', description: 'Creează-ți înghețata favorită din sortimentele prezentate în vitrină', price: 4.9, weight: '40g' },
      { name: 'Crostata con Marmelatta', description: 'Crostata cu gem de vișine sau caise', price: 19, weight: '125g' },
      { name: 'Savarina', description: 'Ou, unt, zahăr, vanilie, frișcă lichidă, gem vișine', price: 19, weight: '220g' },
      { name: 'Profiterolle con Gelato al Ciocolato', description: 'Unt, făină, ou, smântână lichidă, lămâie, înghețată', price: 27, weight: '170g' },
      { name: 'Tiramisù', description: 'Piscoturi, cremă de mascarpone cu ou, cafea, cacao, Disarono', price: 32, weight: '180g' },
      { name: 'Pavlova', description: 'Bezea, cremă de iaurt, ananas, căpșuni, fructe de pădure', price: 36, weight: '180g' },
    ],
  },
  {
    id: 'coffee',
    label: 'Cafea & Ceai',
    items: [
      { name: 'Espresso Hausbrandt', description: 'Cafea espresso premium Hausbrandt', price: 14 },
      { name: 'Espresso Decaffeinato', description: 'Espresso decofeinizat', price: 14 },
      { name: 'Cappuccino', description: 'Espresso cu lapte spumat', price: 19 },
      { name: 'Espresso Dublu', description: 'Dublă doză de espresso', price: 22 },
      { name: 'Latte Macchiato / Hot Chocolate', description: 'Lapte cu espresso sau ciocolată caldă', price: 23 },
      { name: 'Ceai – Diverse Sortimente', description: 'Selecție de ceaiuri aromate', price: 19 },
      { name: 'Prato Frappé', description: 'Frappé signature Prato', price: 32 },
    ],
  },
  {
    id: 'drinks',
    label: 'Băuturi Răcoritoare',
    items: [
      { name: 'Apă Plată/Minerală Aqua Carpatica 330ml', description: '', price: 13 },
      { name: 'Apă Plată/Minerală Aqua Carpatica 750ml', description: '', price: 20 },
      { name: 'Acqua Panna / San Pellegrino 750ml', description: '', price: 29 },
      { name: 'Pepsi Cola / Pepsi Max / Mirinda / 7UP 250ml', description: '', price: 14 },
      { name: 'Lipton 330ml', description: 'Lămâie / Green / Piersici', price: 14 },
      { name: 'Evervess Tonic 250ml', description: '', price: 14 },
      { name: 'Red Bull 250ml', description: '', price: 25 },
      { name: 'Prato Fresh 250ml', description: 'Măr, ananas, lămâie, lemongrass', price: 29 },
      { name: 'Farm Fresh 250ml', description: 'Morcov, portocale, mere', price: 29 },
      { name: 'Simply Fresh 250ml', description: 'Portocale / Grepfrut', price: 29 },
      { name: 'Limonadă 400ml', description: 'Suc de lămâie, miere, apă min/plată', price: 29 },
      { name: 'Limonadă cu Mentă 400ml', description: 'Suc de lămâie, mentă proaspătă, miere, apă min/plată', price: 29 },
      { name: 'Socată 400ml', description: 'Sirop de soc, suc de lămâie, apă minerală', price: 29 },
    ],
  },
  {
    id: 'beers',
    label: 'Bere',
    items: [
      { name: 'Ursus Premium / Black 330ml', description: '', price: 18 },
      { name: 'Ursus 0.0% 330ml', description: '', price: 18 },
      { name: 'Peroni Nastro Azzurro 330ml', description: '', price: 19 },
      { name: 'Peroni 0.0% 330ml', description: '', price: 19 },
      { name: 'Corona 330ml', description: '', price: 28 },
    ],
  },
  {
    id: 'cocktails',
    label: 'Cocktailuri',
    items: [
      { name: 'Red Slip', description: 'Sirop de căpșuni, suc de grepfrut, Evervess Tonic, mentă', price: 36 },
      { name: 'Aperol Prosecco', description: 'Aperol, prosecco, portocală, apă minerală', price: 43 },
      { name: 'Apple Bull', description: 'Suc de mere, sirop de mere, Red Bull', price: 43 },
      { name: 'Campari Orange', description: 'Campari, suc de portocale, portocală', price: 43 },
      { name: 'Gin Tonic', description: 'Gin, apă tonică, lămâie', price: 43 },
      { name: 'Mojito', description: 'Rom, lime, zahăr brun, mentă', price: 43 },
    ],
  },
  {
    id: 'spirits',
    label: 'Alcooluri',
    items: [
      { name: 'Finlandia 50ml', description: 'Vodcă finlandeză', price: 23 },
      { name: 'Bacardi 50ml', description: 'Rom alb', price: 23 },
      { name: "Jack Daniel's 50ml", description: 'Whiskey american', price: 29 },
      { name: 'Tanqueray 50ml', description: 'Gin premium', price: 36 },
      { name: 'Chivas Regal 50ml', description: 'Scotch whisky', price: 36 },
      { name: 'Averna / Limoncello / Campari 50ml', description: 'Lichioruri italiene premium', price: 26 },
      { name: 'Bumbu 50ml', description: 'Rom artizanal', price: 43 },
      { name: 'Courvoisier VS 50ml', description: 'Coniac francez', price: 52 },
      { name: 'Hennessy VS 50ml', description: 'Coniac premium', price: 52 },
      { name: 'Beluga 50ml', description: 'Vodcă premium rusă', price: 65 },
      { name: 'Glenfiddich 12 YO 50ml', description: 'Single malt scotch whisky 12 ani', price: 65 },
    ],
  },
];

export const featuredItems = [
  menuCategories[4].items[7], // Pizza Mediterranea
  menuCategories[3].items[16], // Tagliatelle con Porcini e Tartufo
  menuCategories[6].items[9], // Filetto Prato
  menuCategories[0].items[3], // Burrata con Prosciutto Crudo
  menuCategories[5].items[7], // Grigliata di Mare
  menuCategories[8].items[4], // Tiramisù
];
