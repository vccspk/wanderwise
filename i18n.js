/* Wanderwise UI translations.
   Keyed by the English source string (the English in the HTML is the source of
   truth, so there is no 'en' table). The engine in main.js looks strings up
   here and swaps them in at the text-node level, so a single entry applies on
   every page the string appears on (nav, footer, shared buttons, …).
   City names, brand names, prices and example emails are intentionally NOT
   translated, so they stay consistent with the live flight data. */
window.WW_I18N = { de: {}, fr: {}, es: {}, it: {}, ja: {} };

(function (L) {
  // ════════ Shared chrome: nav · top bar · footer (every page) ════════
  Object.assign(L.de, {
    "How We Pick": "Wie wir auswählen",
    "About": "Über uns",
    "Log in": "Anmelden",
    "Log out": "Abmelden",
    "Menu": "Menü",
    "Language": "Sprache",
    "Currency": "Währung",
    "My Trips": "Meine Reisen",
    "Favorites": "Favoriten",
    "Recently viewed": "Zuletzt angesehen",
    "Bookings": "Buchungen",
    "Settings": "Einstellungen",
    "Language & currency": "Sprache & Währung",
    "Help": "Hilfe",
    "Help & Support": "Hilfe & Support",
    "Wanderwise for Hoteliers": "Wanderwise für Hoteliers",
    "Explore": "Entdecken",
    "Log in or sign up": "Anmelden oder registrieren",
    "Toggle menu": "Menü umschalten",
    "All Deals": "Alle Angebote",
    "Company": "Unternehmen",
    "Careers": "Karriere",
    "Press": "Presse",
    "For Hoteliers": "Für Hoteliers",
    "Support": "Support",
    "Help Centre": "Hilfe-Center",
    "Contact": "Kontakt",
    "Disclosure": "Offenlegung",
    "Privacy": "Datenschutz",
    "Terms": "AGB",
    "Flights and hotels, honestly priced. One search, no markup, no noise.":
      "Flüge und Hotels, ehrlich bepreist. Eine Suche, kein Aufschlag, kein Lärm.",
    "Wanderwise participates in affiliate advertising programs including Booking.com and Travelpayouts. We earn a commission when you book flights or hotels through our links, at no extra cost to you.":
      "Wanderwise nimmt an Affiliate-Werbeprogrammen teil, unter anderem von Booking.com und Travelpayouts. Wir erhalten eine Provision, wenn du Flüge oder Hotels über unsere Links buchst – ohne Mehrkosten für dich.",
  });
  Object.assign(L.fr, {
    "How We Pick": "Comment nous choisissons",
    "About": "À propos",
    "Log in": "Se connecter",
    "Log out": "Se déconnecter",
    "Menu": "Menu",
    "Language": "Langue",
    "Currency": "Devise",
    "My Trips": "Mes voyages",
    "Favorites": "Favoris",
    "Recently viewed": "Vus récemment",
    "Bookings": "Réservations",
    "Settings": "Paramètres",
    "Language & currency": "Langue et devise",
    "Help": "Aide",
    "Help & Support": "Aide et assistance",
    "Wanderwise for Hoteliers": "Wanderwise pour les hôteliers",
    "Explore": "Explorer",
    "Log in or sign up": "Se connecter ou s'inscrire",
    "Toggle menu": "Afficher le menu",
    "All Deals": "Toutes les offres",
    "Company": "Entreprise",
    "Careers": "Carrières",
    "Press": "Presse",
    "For Hoteliers": "Pour les hôteliers",
    "Support": "Assistance",
    "Help Centre": "Centre d'aide",
    "Contact": "Contact",
    "Disclosure": "Transparence",
    "Privacy": "Confidentialité",
    "Terms": "Conditions",
    "Flights and hotels, honestly priced. One search, no markup, no noise.":
      "Vols et hôtels, à prix honnête. Une seule recherche, sans majoration, sans bruit.",
    "Wanderwise participates in affiliate advertising programs including Booking.com and Travelpayouts. We earn a commission when you book flights or hotels through our links, at no extra cost to you.":
      "Wanderwise participe à des programmes de publicité d'affiliation, notamment Booking.com et Travelpayouts. Nous percevons une commission lorsque vous réservez des vols ou des hôtels via nos liens, sans frais supplémentaires pour vous.",
  });
  Object.assign(L.es, {
    "How We Pick": "Cómo elegimos",
    "About": "Acerca de",
    "Log in": "Iniciar sesión",
    "Log out": "Cerrar sesión",
    "Menu": "Menú",
    "Language": "Idioma",
    "Currency": "Moneda",
    "My Trips": "Mis viajes",
    "Favorites": "Favoritos",
    "Recently viewed": "Vistos recientemente",
    "Bookings": "Reservas",
    "Settings": "Ajustes",
    "Language & currency": "Idioma y moneda",
    "Help": "Ayuda",
    "Help & Support": "Ayuda y soporte",
    "Wanderwise for Hoteliers": "Wanderwise para hoteleros",
    "Explore": "Explorar",
    "Log in or sign up": "Inicia sesión o regístrate",
    "Toggle menu": "Alternar menú",
    "All Deals": "Todas las ofertas",
    "Company": "Empresa",
    "Careers": "Empleo",
    "Press": "Prensa",
    "For Hoteliers": "Para hoteleros",
    "Support": "Soporte",
    "Help Centre": "Centro de ayuda",
    "Contact": "Contacto",
    "Disclosure": "Divulgación",
    "Privacy": "Privacidad",
    "Terms": "Términos",
    "Flights and hotels, honestly priced. One search, no markup, no noise.":
      "Vuelos y hoteles, con precios honestos. Una búsqueda, sin recargos, sin ruido.",
    "Wanderwise participates in affiliate advertising programs including Booking.com and Travelpayouts. We earn a commission when you book flights or hotels through our links, at no extra cost to you.":
      "Wanderwise participa en programas de publicidad de afiliados, incluidos Booking.com y Travelpayouts. Ganamos una comisión cuando reservas vuelos u hoteles a través de nuestros enlaces, sin coste adicional para ti.",
  });
  Object.assign(L.it, {
    "How We Pick": "Come scegliamo",
    "About": "Chi siamo",
    "Log in": "Accedi",
    "Log out": "Esci",
    "Menu": "Menu",
    "Language": "Lingua",
    "Currency": "Valuta",
    "My Trips": "I miei viaggi",
    "Favorites": "Preferiti",
    "Recently viewed": "Visti di recente",
    "Bookings": "Prenotazioni",
    "Settings": "Impostazioni",
    "Language & currency": "Lingua e valuta",
    "Help": "Aiuto",
    "Help & Support": "Aiuto e assistenza",
    "Wanderwise for Hoteliers": "Wanderwise per gli albergatori",
    "Explore": "Esplora",
    "Log in or sign up": "Accedi o registrati",
    "Toggle menu": "Attiva/disattiva menu",
    "All Deals": "Tutte le offerte",
    "Company": "Azienda",
    "Careers": "Lavora con noi",
    "Press": "Stampa",
    "For Hoteliers": "Per gli albergatori",
    "Support": "Assistenza",
    "Help Centre": "Centro assistenza",
    "Contact": "Contatti",
    "Disclosure": "Informativa",
    "Privacy": "Privacy",
    "Terms": "Termini",
    "Flights and hotels, honestly priced. One search, no markup, no noise.":
      "Voli e hotel, a prezzi onesti. Una ricerca, nessun sovrapprezzo, nessun rumore.",
    "Wanderwise participates in affiliate advertising programs including Booking.com and Travelpayouts. We earn a commission when you book flights or hotels through our links, at no extra cost to you.":
      "Wanderwise partecipa a programmi di affiliazione pubblicitaria, tra cui Booking.com e Travelpayouts. Guadagniamo una commissione quando prenoti voli o hotel tramite i nostri link, senza costi aggiuntivi per te.",
  });
  Object.assign(L.ja, {
    "How We Pick": "選び方",
    "About": "私たちについて",
    "Log in": "ログイン",
    "Log out": "ログアウト",
    "Menu": "メニュー",
    "Language": "言語",
    "Currency": "通貨",
    "My Trips": "マイトリップ",
    "Favorites": "お気に入り",
    "Recently viewed": "最近見た項目",
    "Bookings": "予約",
    "Settings": "設定",
    "Language & currency": "言語と通貨",
    "Help": "ヘルプ",
    "Help & Support": "ヘルプとサポート",
    "Wanderwise for Hoteliers": "ホテル運営者向け Wanderwise",
    "Explore": "さがす",
    "Log in or sign up": "ログインまたは登録",
    "Toggle menu": "メニューを切り替え",
    "All Deals": "すべてのお得情報",
    "Company": "会社情報",
    "Careers": "採用情報",
    "Press": "報道関係",
    "For Hoteliers": "ホテル運営者向け",
    "Support": "サポート",
    "Help Centre": "ヘルプセンター",
    "Contact": "お問い合わせ",
    "Disclosure": "情報開示",
    "Privacy": "プライバシー",
    "Terms": "利用規約",
    "Flights and hotels, honestly priced. One search, no markup, no noise.":
      "フライトとホテルを、正直な価格で。検索はひとつ、上乗せなし、ノイズなし。",
    "Wanderwise participates in affiliate advertising programs including Booking.com and Travelpayouts. We earn a commission when you book flights or hotels through our links, at no extra cost to you.":
      "Wanderwise は、Booking.com や Travelpayouts などのアフィリエイト広告プログラムに参加しています。当サイトのリンク経由でフライトやホテルを予約されると、追加費用なしで当社に手数料が支払われます。",
  });

  // ════════ Home page ════════
  Object.assign(L.de, {
    "Wanderwise — Flights & the World's Best Hotels": "Wanderwise — Flughäfen & die besten Hotels der Welt",
    "The Editorial Travel Index": "Der redaktionelle Reise-Index",
    "The world's best hotels — and the flights to reach them.": "Die besten Hotels der Welt – und die Flüge dorthin.",
    "Loading live prices…": "Live-Preise werden geladen…",
    "Live Flight Deals": "Live-Flugangebote",
    "Real fares,<br>found today.": "Echte Preise,<br>heute gefunden.",
    "Round-trip prices from": "Hin- und Rückflugpreise ab",
    ", pulled live across 100+ airlines. Tap any deal to open today's fares.":
      ", live über mehr als 100 Airlines ermittelt. Tippe auf ein Angebot, um die heutigen Tarife zu sehen.",
    "Trending one-ways from": "Beliebte Einfachflüge ab",
    "Snapshot from a live search on June 4, 2026 · economy · fares change by the minute — tap to see live prices.":
      "Momentaufnahme einer Live-Suche vom 4. Juni 2026 · Economy · Preise ändern sich minütlich – tippe für Live-Preise.",
    "Live fares via Travelpayouts · updated continuously · tap a city to see every option.":
      "Live-Preise über Travelpayouts · laufend aktualisiert · tippe auf eine Stadt für alle Optionen.",
    "Popular Right Now": "Gerade beliebt",
    "Where everyone's flying.": "Wohin alle fliegen.",
    "The most-searched routes from": "Die meistgesuchten Routen ab",
    "this week, with live round-trip fares. Tap a destination to see every flight on today's board.":
      "in dieser Woche, mit Live-Hin-und-Rückflugpreisen. Tippe auf ein Ziel, um alle heutigen Flüge zu sehen.",
    "One search,<br>every airline": "Eine Suche,<br>alle Airlines",
    "We compare hundreds of airlines and booking sites in a single search, so the fare you see is the genuine cheapest — not the one a site paid to put in front of you.":
      "Wir vergleichen hunderte Airlines und Buchungsseiten in einer einzigen Suche, sodass der angezeigte Preis wirklich der günstigste ist – nicht der, für den eine Seite bezahlt hat.",
    "Real prices,<br>no markup": "Echte Preise,<br>kein Aufschlag",
    "The price you see is the price you pay. We don't add fees or inflate fares — you book directly with the airline or agency, at exactly their rate.":
      "Was du siehst, zahlst du. Wir erheben keine Gebühren und blähen keine Tarife auf – du buchst direkt bei der Airline oder Agentur, zu genau deren Preis.",
    "Browse here,<br>book in a tap": "Hier stöbern,<br>mit einem Tipp buchen",
    "See every flight and stay right on Wanderwise — times, stops, prices, the lot. No accounts, no thirty-field forms. Find it, tap once, and you're at checkout.":
      "Sieh dir jeden Flug und jede Unterkunft direkt auf Wanderwise an – Zeiten, Stopps, Preise, alles. Kein Konto, keine Formulare mit dreißig Feldern. Finden, einmal tippen, und du bist an der Kasse.",
    "Bali, round trip from $852. The window seat is the cheapest upgrade you'll ever buy.":
      "Bali, Hin- und Rückflug ab 852 $. Der Fensterplatz ist das günstigste Upgrade, das du je kaufst.",
    "In-Depth City Guides": "Ausführliche Städte-Guides",
    "Live flight fares inside": "Live-Flugpreise inklusive",
    "6 editor-verified hotels": "6 redaktionell geprüfte Hotels",
    "Where to stay, neighbourhood by neighbourhood": "Wo man übernachtet, Viertel für Viertel",
    "Flights & hotels →": "Flüge & Hotels →",
    "Palace hotels & design stays under $200": "Palasthotels & Designunterkünfte unter 200 $",
    "The city read the way a local does": "Die Stadt gelesen wie ein Einheimischer",
    "Private pool villas from $185/night": "Villen mit Privatpool ab 185 $/Nacht",
    "Jungle & ocean on one island": "Dschungel & Meer auf einer Insel",
    "Deal Alerts": "Angebots-Alarme",
    "Never overpay again.": "Zahle nie wieder zu viel.",
    "The cheapest fares to the cities you love, the moment they drop. One email a week, no spam, unsubscribe anytime.":
      "Die günstigsten Preise für deine Lieblingsstädte, sobald sie fallen. Eine E-Mail pro Woche, kein Spam, jederzeit abbestellbar.",
    "Email for deal alerts": "E-Mail für Angebots-Alarme",
    "Get deal alerts": "Angebots-Alarme erhalten",
    "Sites compared": "Verglichene Seiten",
    "Of routes": "An Routen",
    "Real-time": "Echtzeit",
    "Prices": "Preise",
    "Booking fees": "Buchungsgebühren",
  });
  Object.assign(L.fr, {
    "Wanderwise — Flights & the World's Best Hotels": "Wanderwise — Vols & les meilleurs hôtels du monde",
    "The Editorial Travel Index": "L'index de voyage éditorial",
    "The world's best hotels — and the flights to reach them.": "Les meilleurs hôtels du monde — et les vols pour y aller.",
    "Loading live prices…": "Chargement des prix en direct…",
    "Live Flight Deals": "Offres de vols en direct",
    "Real fares,<br>found today.": "De vrais tarifs,<br>trouvés aujourd'hui.",
    "Round-trip prices from": "Prix aller-retour au départ de",
    ", pulled live across 100+ airlines. Tap any deal to open today's fares.":
      ", relevés en direct sur plus de 100 compagnies. Touchez une offre pour voir les tarifs du jour.",
    "Trending one-ways from": "Allers simples populaires au départ de",
    "Snapshot from a live search on June 4, 2026 · economy · fares change by the minute — tap to see live prices.":
      "Instantané d'une recherche en direct du 4 juin 2026 · classe éco · les tarifs changent à la minute — touchez pour les prix en direct.",
    "Live fares via Travelpayouts · updated continuously · tap a city to see every option.":
      "Tarifs en direct via Travelpayouts · mis à jour en continu · touchez une ville pour voir toutes les options.",
    "Popular Right Now": "Populaire en ce moment",
    "Where everyone's flying.": "Où tout le monde s'envole.",
    "The most-searched routes from": "Les itinéraires les plus recherchés au départ de",
    "this week, with live round-trip fares. Tap a destination to see every flight on today's board.":
      "cette semaine, avec des tarifs aller-retour en direct. Touchez une destination pour voir tous les vols du jour.",
    "One search,<br>every airline": "Une recherche,<br>toutes les compagnies",
    "We compare hundreds of airlines and booking sites in a single search, so the fare you see is the genuine cheapest — not the one a site paid to put in front of you.":
      "Nous comparons des centaines de compagnies et de sites de réservation en une seule recherche, pour que le tarif affiché soit le vrai moins cher — pas celui qu'un site a payé pour mettre en avant.",
    "Real prices,<br>no markup": "De vrais prix,<br>sans majoration",
    "The price you see is the price you pay. We don't add fees or inflate fares — you book directly with the airline or agency, at exactly their rate.":
      "Le prix affiché est le prix payé. Nous n'ajoutons aucuns frais et ne gonflons aucun tarif — vous réservez directement auprès de la compagnie ou de l'agence, à leur tarif exact.",
    "Browse here,<br>book in a tap": "Explorez ici,<br>réservez en un geste",
    "See every flight and stay right on Wanderwise — times, stops, prices, the lot. No accounts, no thirty-field forms. Find it, tap once, and you're at checkout.":
      "Voyez chaque vol et chaque hébergement directement sur Wanderwise — horaires, escales, prix, tout. Pas de compte, pas de formulaire à trente champs. Trouvez, touchez une fois, et vous êtes au paiement.",
    "Bali, round trip from $852. The window seat is the cheapest upgrade you'll ever buy.":
      "Bali, aller-retour à partir de 852 $. La place côté hublot est le surclassement le moins cher que vous achèterez jamais.",
    "In-Depth City Guides": "Guides de ville détaillés",
    "Live flight fares inside": "Tarifs de vols en direct à l'intérieur",
    "6 editor-verified hotels": "6 hôtels vérifiés par la rédaction",
    "Where to stay, neighbourhood by neighbourhood": "Où loger, quartier par quartier",
    "Flights & hotels →": "Vols & hôtels →",
    "Palace hotels & design stays under $200": "Palaces & adresses design à moins de 200 $",
    "The city read the way a local does": "La ville vue comme un habitant",
    "Private pool villas from $185/night": "Villas avec piscine privée à partir de 185 $/nuit",
    "Jungle & ocean on one island": "Jungle & océan sur une même île",
    "Deal Alerts": "Alertes bons plans",
    "Never overpay again.": "Ne payez plus jamais trop cher.",
    "The cheapest fares to the cities you love, the moment they drop. One email a week, no spam, unsubscribe anytime.":
      "Les tarifs les moins chers vers vos villes préférées, dès qu'ils baissent. Un e-mail par semaine, sans spam, désinscription à tout moment.",
    "Email for deal alerts": "E-mail pour les alertes bons plans",
    "Get deal alerts": "Recevoir les alertes",
    "Sites compared": "Sites comparés",
    "Of routes": "D'itinéraires",
    "Real-time": "Temps réel",
    "Prices": "Prix",
    "Booking fees": "Frais de réservation",
  });
  Object.assign(L.es, {
    "Wanderwise — Flights & the World's Best Hotels": "Wanderwise — Vuelos y los mejores hoteles del mundo",
    "The Editorial Travel Index": "El índice de viajes editorial",
    "The world's best hotels — and the flights to reach them.": "Los mejores hoteles del mundo, y los vuelos para llegar a ellos.",
    "Loading live prices…": "Cargando precios en vivo…",
    "Live Flight Deals": "Ofertas de vuelos en vivo",
    "Real fares,<br>found today.": "Tarifas reales,<br>encontradas hoy.",
    "Round-trip prices from": "Precios de ida y vuelta desde",
    ", pulled live across 100+ airlines. Tap any deal to open today's fares.":
      ", obtenidos en vivo de más de 100 aerolíneas. Toca una oferta para ver las tarifas de hoy.",
    "Trending one-ways from": "Vuelos de ida populares desde",
    "Snapshot from a live search on June 4, 2026 · economy · fares change by the minute — tap to see live prices.":
      "Instantánea de una búsqueda en vivo del 4 de junio de 2026 · turista · las tarifas cambian cada minuto: toca para ver precios en vivo.",
    "Live fares via Travelpayouts · updated continuously · tap a city to see every option.":
      "Tarifas en vivo vía Travelpayouts · actualizadas continuamente · toca una ciudad para ver todas las opciones.",
    "Popular Right Now": "Popular ahora mismo",
    "Where everyone's flying.": "Adónde vuela todo el mundo.",
    "The most-searched routes from": "Las rutas más buscadas desde",
    "this week, with live round-trip fares. Tap a destination to see every flight on today's board.":
      "esta semana, con tarifas de ida y vuelta en vivo. Toca un destino para ver todos los vuelos de hoy.",
    "One search,<br>every airline": "Una búsqueda,<br>todas las aerolíneas",
    "We compare hundreds of airlines and booking sites in a single search, so the fare you see is the genuine cheapest — not the one a site paid to put in front of you.":
      "Comparamos cientos de aerolíneas y webs de reservas en una sola búsqueda, para que la tarifa que ves sea la realmente más barata, no la que una web pagó por mostrarte.",
    "Real prices,<br>no markup": "Precios reales,<br>sin recargo",
    "The price you see is the price you pay. We don't add fees or inflate fares — you book directly with the airline or agency, at exactly their rate.":
      "El precio que ves es el precio que pagas. No añadimos comisiones ni inflamos tarifas: reservas directamente con la aerolínea o agencia, a su tarifa exacta.",
    "Browse here,<br>book in a tap": "Explora aquí,<br>reserva con un toque",
    "See every flight and stay right on Wanderwise — times, stops, prices, the lot. No accounts, no thirty-field forms. Find it, tap once, and you're at checkout.":
      "Ve cada vuelo y alojamiento directamente en Wanderwise: horarios, escalas, precios, todo. Sin cuentas, sin formularios de treinta campos. Encuéntralo, toca una vez y estás en el pago.",
    "Bali, round trip from $852. The window seat is the cheapest upgrade you'll ever buy.":
      "Bali, ida y vuelta desde 852 $. El asiento de ventanilla es la mejora más barata que comprarás jamás.",
    "In-Depth City Guides": "Guías de ciudad detalladas",
    "Live flight fares inside": "Tarifas de vuelo en vivo dentro",
    "6 editor-verified hotels": "6 hoteles verificados por la redacción",
    "Where to stay, neighbourhood by neighbourhood": "Dónde alojarse, barrio por barrio",
    "Flights & hotels →": "Vuelos y hoteles →",
    "Palace hotels & design stays under $200": "Hoteles palacio y alojamientos de diseño por menos de 200 $",
    "The city read the way a local does": "La ciudad leída como lo hace un local",
    "Private pool villas from $185/night": "Villas con piscina privada desde 185 $/noche",
    "Jungle & ocean on one island": "Selva y océano en una sola isla",
    "Deal Alerts": "Alertas de ofertas",
    "Never overpay again.": "No vuelvas a pagar de más.",
    "The cheapest fares to the cities you love, the moment they drop. One email a week, no spam, unsubscribe anytime.":
      "Las tarifas más baratas a las ciudades que amas, en cuanto bajan. Un correo a la semana, sin spam, cancela cuando quieras.",
    "Email for deal alerts": "Correo para alertas de ofertas",
    "Get deal alerts": "Recibir alertas",
    "Sites compared": "Sitios comparados",
    "Of routes": "De rutas",
    "Real-time": "Tiempo real",
    "Prices": "Precios",
    "Booking fees": "Comisiones de reserva",
  });
  Object.assign(L.it, {
    "Wanderwise — Flights & the World's Best Hotels": "Wanderwise — Voli e i migliori hotel del mondo",
    "The Editorial Travel Index": "L'indice di viaggio editoriale",
    "The world's best hotels — and the flights to reach them.": "I migliori hotel del mondo — e i voli per raggiungerli.",
    "Loading live prices…": "Caricamento prezzi in tempo reale…",
    "Live Flight Deals": "Offerte voli in tempo reale",
    "Real fares,<br>found today.": "Tariffe reali,<br>trovate oggi.",
    "Round-trip prices from": "Prezzi andata e ritorno da",
    ", pulled live across 100+ airlines. Tap any deal to open today's fares.":
      ", rilevati in tempo reale su oltre 100 compagnie. Tocca un'offerta per vedere le tariffe di oggi.",
    "Trending one-ways from": "Voli di sola andata di tendenza da",
    "Snapshot from a live search on June 4, 2026 · economy · fares change by the minute — tap to see live prices.":
      "Istantanea di una ricerca dal vivo del 4 giugno 2026 · economy · le tariffe cambiano di minuto in minuto — tocca per i prezzi in tempo reale.",
    "Live fares via Travelpayouts · updated continuously · tap a city to see every option.":
      "Tariffe in tempo reale via Travelpayouts · aggiornate di continuo · tocca una città per vedere tutte le opzioni.",
    "Popular Right Now": "Popolari adesso",
    "Where everyone's flying.": "Dove vola tutti.",
    "The most-searched routes from": "Le rotte più cercate da",
    "this week, with live round-trip fares. Tap a destination to see every flight on today's board.":
      "questa settimana, con tariffe andata e ritorno in tempo reale. Tocca una destinazione per vedere tutti i voli di oggi.",
    "One search,<br>every airline": "Una ricerca,<br>tutte le compagnie",
    "We compare hundreds of airlines and booking sites in a single search, so the fare you see is the genuine cheapest — not the one a site paid to put in front of you.":
      "Confrontiamo centinaia di compagnie e siti di prenotazione in un'unica ricerca, così la tariffa che vedi è davvero la più bassa — non quella che un sito ha pagato per metterti davanti.",
    "Real prices,<br>no markup": "Prezzi reali,<br>nessun sovrapprezzo",
    "The price you see is the price you pay. We don't add fees or inflate fares — you book directly with the airline or agency, at exactly their rate.":
      "Il prezzo che vedi è il prezzo che paghi. Non aggiungiamo costi né gonfiamo le tariffe — prenoti direttamente con la compagnia o l'agenzia, esattamente alla loro tariffa.",
    "Browse here,<br>book in a tap": "Sfoglia qui,<br>prenota con un tocco",
    "See every flight and stay right on Wanderwise — times, stops, prices, the lot. No accounts, no thirty-field forms. Find it, tap once, and you're at checkout.":
      "Vedi ogni volo e soggiorno direttamente su Wanderwise — orari, scali, prezzi, tutto. Niente account, niente moduli da trenta campi. Trovalo, tocca una volta e sei al pagamento.",
    "Bali, round trip from $852. The window seat is the cheapest upgrade you'll ever buy.":
      "Bali, andata e ritorno da 852 $. Il posto al finestrino è l'upgrade più economico che comprerai mai.",
    "In-Depth City Guides": "Guide di città approfondite",
    "Live flight fares inside": "Tariffe voli in tempo reale all'interno",
    "6 editor-verified hotels": "6 hotel verificati dalla redazione",
    "Where to stay, neighbourhood by neighbourhood": "Dove alloggiare, quartiere per quartiere",
    "Flights & hotels →": "Voli e hotel →",
    "Palace hotels & design stays under $200": "Hotel di lusso e soggiorni di design sotto i 200 $",
    "The city read the way a local does": "La città letta come la legge un local",
    "Private pool villas from $185/night": "Ville con piscina privata da 185 $/notte",
    "Jungle & ocean on one island": "Giungla e oceano su un'unica isola",
    "Deal Alerts": "Avvisi offerte",
    "Never overpay again.": "Non pagare mai più troppo.",
    "The cheapest fares to the cities you love, the moment they drop. One email a week, no spam, unsubscribe anytime.":
      "Le tariffe più basse verso le città che ami, nel momento in cui scendono. Una email a settimana, niente spam, disiscriviti quando vuoi.",
    "Email for deal alerts": "Email per gli avvisi offerte",
    "Get deal alerts": "Ricevi gli avvisi",
    "Sites compared": "Siti confrontati",
    "Of routes": "Di rotte",
    "Real-time": "Tempo reale",
    "Prices": "Prezzi",
    "Booking fees": "Costi di prenotazione",
  });
  Object.assign(L.ja, {
    "Wanderwise — Flights & the World's Best Hotels": "Wanderwise — フライトと世界最高のホテル",
    "The Editorial Travel Index": "編集者によるトラベル・インデックス",
    "The world's best hotels — and the flights to reach them.": "世界最高のホテルと、そこへ向かうフライト。",
    "Loading live prices…": "ライブ価格を読み込み中…",
    "Live Flight Deals": "ライブ・フライトお得情報",
    "Real fares,<br>found today.": "本日見つけた、<br>リアルな運賃。",
    "Round-trip prices from": "往復料金の出発地：",
    ", pulled live across 100+ airlines. Tap any deal to open today's fares.":
      "／100社以上のエアラインからライブで取得。お得情報をタップすると本日の運賃が開きます。",
    "Trending one-ways from": "人気の片道便　出発地：",
    "Snapshot from a live search on June 4, 2026 · economy · fares change by the minute — tap to see live prices.":
      "2026年6月4日のライブ検索のスナップショット · エコノミー · 運賃は刻々と変化します — タップでライブ価格を表示。",
    "Live fares via Travelpayouts · updated continuously · tap a city to see every option.":
      "Travelpayouts によるライブ運賃 · 継続的に更新 · 都市をタップすると全オプションを表示。",
    "Popular Right Now": "いま人気",
    "Where everyone's flying.": "みんなが飛んでいる先。",
    "The most-searched routes from": "最も検索された路線　出発地：",
    "this week, with live round-trip fares. Tap a destination to see every flight on today's board.":
      "（今週）。ライブの往復運賃付き。目的地をタップすると本日のすべてのフライトを表示。",
    "One search,<br>every airline": "ひとつの検索で、<br>すべてのエアライン",
    "We compare hundreds of airlines and booking sites in a single search, so the fare you see is the genuine cheapest — not the one a site paid to put in front of you.":
      "数百のエアラインと予約サイトをひとつの検索で比較。だから表示される運賃は本当に最安——どこかのサイトがお金を払って前面に出したものではありません。",
    "Real prices,<br>no markup": "リアルな価格、<br>上乗せなし",
    "The price you see is the price you pay. We don't add fees or inflate fares — you book directly with the airline or agency, at exactly their rate.":
      "表示価格がそのまま支払額です。手数料の追加も運賃の水増しもありません——エアラインまたは代理店と直接、まさにその料金で予約できます。",
    "Browse here,<br>book in a tap": "ここで見て、<br>ワンタップで予約",
    "See every flight and stay right on Wanderwise — times, stops, prices, the lot. No accounts, no thirty-field forms. Find it, tap once, and you're at checkout.":
      "すべてのフライトと宿泊を Wanderwise 上で確認——時刻、経由、価格、すべて。アカウント不要、30項目のフォームも不要。見つけて、一度タップすれば、もう支払い画面です。",
    "Bali, round trip from $852. The window seat is the cheapest upgrade you'll ever buy.":
      "バリ、往復 852 ドルから。窓側席は、これまでで一番安いアップグレードです。",
    "In-Depth City Guides": "詳しい都市ガイド",
    "Live flight fares inside": "ライブのフライト運賃を掲載",
    "6 editor-verified hotels": "編集者が確認した6軒のホテル",
    "Where to stay, neighbourhood by neighbourhood": "どこに泊まるか、エリアごとに",
    "Flights & hotels →": "フライトとホテル →",
    "Palace hotels & design stays under $200": "200ドル以下の高級ホテル＆デザインステイ",
    "The city read the way a local does": "地元の人の視点で読む街",
    "Private pool villas from $185/night": "プライベートプール付きヴィラ　1泊185ドルから",
    "Jungle & ocean on one island": "ひとつの島にジャングルと海",
    "Deal Alerts": "お得情報アラート",
    "Never overpay again.": "もう払いすぎない。",
    "The cheapest fares to the cities you love, the moment they drop. One email a week, no spam, unsubscribe anytime.":
      "お気に入りの都市への最安運賃を、値下がりした瞬間に。週1通のメール、スパムなし、いつでも配信停止できます。",
    "Email for deal alerts": "お得情報アラート用メール",
    "Get deal alerts": "アラートを受け取る",
    "Sites compared": "比較したサイト",
    "Of routes": "の路線数",
    "Real-time": "リアルタイム",
    "Prices": "価格",
    "Booking fees": "予約手数料",
  });

  // ════════ Log in page + 404 ════════
  Object.assign(L.de, {
    "Log in · Wanderwise": "Anmelden · Wanderwise",
    "Welcome to Wanderwise": "Willkommen bei Wanderwise",
    "Save favorites, track bookings, and pick up where you left off.": "Favoriten speichern, Buchungen verfolgen und dort weitermachen, wo du aufgehört hast.",
    "Create account": "Konto erstellen",
    "Full name": "Vollständiger Name",
    "Email": "E-Mail",
    "Password": "Passwort",
    "At least 8 characters": "Mindestens 8 Zeichen",
    "By continuing you agree to our <a href=\"#\">Terms</a> and <a href=\"#\">Privacy Policy</a>.":
      "Mit der Fortsetzung stimmst du unseren <a href=\"#\">AGB</a> und der <a href=\"#\">Datenschutzerklärung</a> zu.",
    "Page Not Found — Wanderwise": "Seite nicht gefunden — Wanderwise",
    "You've gone somewhere<br><em>we haven't been yet.</em>": "Du bist irgendwo,<br><em>wo wir noch nicht waren.</em>",
    "That page doesn't exist. But these destinations do.": "Diese Seite gibt es nicht. Diese Reiseziele schon.",
    "Back to Home": "Zurück zur Startseite",
  });
  Object.assign(L.fr, {
    "Log in · Wanderwise": "Connexion · Wanderwise",
    "Welcome to Wanderwise": "Bienvenue sur Wanderwise",
    "Save favorites, track bookings, and pick up where you left off.": "Enregistrez vos favoris, suivez vos réservations et reprenez là où vous vous êtes arrêté.",
    "Create account": "Créer un compte",
    "Full name": "Nom complet",
    "Email": "E-mail",
    "Password": "Mot de passe",
    "At least 8 characters": "Au moins 8 caractères",
    "By continuing you agree to our <a href=\"#\">Terms</a> and <a href=\"#\">Privacy Policy</a>.":
      "En continuant, vous acceptez nos <a href=\"#\">Conditions</a> et notre <a href=\"#\">Politique de confidentialité</a>.",
    "Page Not Found — Wanderwise": "Page introuvable — Wanderwise",
    "You've gone somewhere<br><em>we haven't been yet.</em>": "Vous êtes allé quelque part<br><em>où nous ne sommes pas encore.</em>",
    "That page doesn't exist. But these destinations do.": "Cette page n'existe pas. Mais ces destinations, oui.",
    "Back to Home": "Retour à l'accueil",
  });
  Object.assign(L.es, {
    "Log in · Wanderwise": "Iniciar sesión · Wanderwise",
    "Welcome to Wanderwise": "Bienvenido a Wanderwise",
    "Save favorites, track bookings, and pick up where you left off.": "Guarda favoritos, sigue tus reservas y continúa donde lo dejaste.",
    "Create account": "Crear cuenta",
    "Full name": "Nombre completo",
    "Email": "Correo electrónico",
    "Password": "Contraseña",
    "At least 8 characters": "Al menos 8 caracteres",
    "By continuing you agree to our <a href=\"#\">Terms</a> and <a href=\"#\">Privacy Policy</a>.":
      "Al continuar, aceptas nuestros <a href=\"#\">Términos</a> y nuestra <a href=\"#\">Política de privacidad</a>.",
    "Page Not Found — Wanderwise": "Página no encontrada — Wanderwise",
    "You've gone somewhere<br><em>we haven't been yet.</em>": "Has llegado a un lugar<br><em>donde aún no hemos estado.</em>",
    "That page doesn't exist. But these destinations do.": "Esa página no existe. Pero estos destinos sí.",
    "Back to Home": "Volver al inicio",
  });
  Object.assign(L.it, {
    "Log in · Wanderwise": "Accedi · Wanderwise",
    "Welcome to Wanderwise": "Benvenuto su Wanderwise",
    "Save favorites, track bookings, and pick up where you left off.": "Salva i preferiti, tieni traccia delle prenotazioni e riprendi da dove avevi lasciato.",
    "Create account": "Crea account",
    "Full name": "Nome e cognome",
    "Email": "Email",
    "Password": "Password",
    "At least 8 characters": "Almeno 8 caratteri",
    "By continuing you agree to our <a href=\"#\">Terms</a> and <a href=\"#\">Privacy Policy</a>.":
      "Continuando accetti i nostri <a href=\"#\">Termini</a> e la <a href=\"#\">Informativa sulla privacy</a>.",
    "Page Not Found — Wanderwise": "Pagina non trovata — Wanderwise",
    "You've gone somewhere<br><em>we haven't been yet.</em>": "Sei finito in un posto<br><em>dove non siamo ancora stati.</em>",
    "That page doesn't exist. But these destinations do.": "Quella pagina non esiste. Ma queste destinazioni sì.",
    "Back to Home": "Torna alla home",
  });
  Object.assign(L.ja, {
    "Log in · Wanderwise": "ログイン · Wanderwise",
    "Welcome to Wanderwise": "Wanderwise へようこそ",
    "Save favorites, track bookings, and pick up where you left off.": "お気に入りを保存し、予約を管理し、続きからすぐに再開できます。",
    "Create account": "アカウント作成",
    "Full name": "氏名",
    "Email": "メールアドレス",
    "Password": "パスワード",
    "At least 8 characters": "8文字以上",
    "By continuing you agree to our <a href=\"#\">Terms</a> and <a href=\"#\">Privacy Policy</a>.":
      "続行すると、<a href=\"#\">利用規約</a>および<a href=\"#\">プライバシーポリシー</a>に同意したものとみなされます。",
    "Page Not Found — Wanderwise": "ページが見つかりません — Wanderwise",
    "You've gone somewhere<br><em>we haven't been yet.</em>": "まだ私たちも訪れたことのない<br><em>場所に来たようです。</em>",
    "That page doesn't exist. But these destinations do.": "そのページは存在しません。でも、これらの目的地は実在します。",
    "Back to Home": "ホームに戻る",
  });

  // ════════ Destination pages (Tokyo · Paris · Bali) ════════
  Object.assign(L.de, {
    "← All Destinations": "← Alle Reiseziele",
    "Matched for your trip:": "Passend zu deiner Reise:",
    "Clear ×": "Zurücksetzen ×",
    "Editor's Picks": "Redaktionsempfehlungen",
    "/ night": "/ Nacht",
    "Check Price on Booking.com": "Preis auf Booking.com prüfen",
    "Flights & Hotels": "Flüge & Hotels",
    "Best Hotels in Tokyo — Wanderwise": "Die besten Hotels in Tokio — Wanderwise",
    "Best Hotels in Paris — Wanderwise": "Die besten Hotels in Paris — Wanderwise",
    "Best Hotels in Bali — Wanderwise": "Die besten Hotels auf Bali — Wanderwise",
    "Tokyo,<br><em>Curated</em>": "Tokio,<br><em>kuratiert</em>",
    "Paris,<br><em>Distilled</em>": "Paris,<br><em>auf das Wesentliche</em>",
    "Bali,<br><em>Unfiltered</em>": "Bali,<br><em>ungefiltert</em>",
    "Tokyo rewards the obsessive. These six hotels match the city's attention to detail, from pillow height to checkout time.":
      "Tokio belohnt die Detailverliebten. Diese sechs Hotels nehmen es mit der Liebe zum Detail der Stadt auf – von der Kissenhöhe bis zur Check-out-Zeit.",
    "Paris has seduced travelers for centuries. The trick is not falling for the obvious choices. These six hotels read the city the way a local does, with context and without clichés.":
      "Paris verführt Reisende seit Jahrhunderten. Die Kunst besteht darin, nicht auf das Offensichtliche hereinzufallen. Diese sechs Hotels lesen die Stadt wie ein Einheimischer – mit Kontext und ohne Klischees.",
    "The island has seen every kind of traveler. These six properties earn their place with something no resort can fake: real calm, in a place you can't tune out.":
      "Die Insel hat jeden Reisetyp gesehen. Diese sechs Häuser verdienen ihren Platz mit etwas, das kein Resort vortäuschen kann: echte Ruhe, an einem Ort, den man nicht ausblenden kann.",
    "Fly to Tokyo": "Nach Tokio fliegen",
    "Fly to Paris": "Nach Paris fliegen",
    "Fly to Bali": "Nach Bali fliegen",
    "Real-time flight prices to Tokyo, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Echtzeit-Flugpreise nach Tokio, in einer Suche über hunderte Airlines und Agenturen verglichen – und Hotels sind nur einen Tipp entfernt. Wähle unten deine Daten.",
    "Real-time flight prices to Paris, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Echtzeit-Flugpreise nach Paris, in einer Suche über hunderte Airlines und Agenturen verglichen – und Hotels sind nur einen Tipp entfernt. Wähle unten deine Daten.",
    "Real-time flight prices to Bali, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Echtzeit-Flugpreise nach Bali, in einer Suche über hunderte Airlines und Agenturen verglichen – und Hotels sind nur einen Tipp entfernt. Wähle unten deine Daten.",
    "The most precise luxury hotel in Asia, at the gateway to the Imperial Palace, with rooms designed so every square meter earns its rate.":
      "Das präziseste Luxushotel Asiens, am Tor zum Kaiserpalast, mit Zimmern, in denen jeder Quadratmeter seinen Preis rechtfertigt.",
    "Made famous by Lost in Translation. The 41st-floor pool and New York Bar still set the standard for a rarefied Tokyo night, decades on.":
      "Berühmt geworden durch Lost in Translation. Der Pool im 41. Stock und die New York Bar setzen noch Jahrzehnte später den Maßstab für eine erlesene Nacht in Tokio.",
    "Japanese minimalism at its peak: raw stone, washi screens, and a six-story atrium that resets what a city hotel can feel like. Nothing else comes close.":
      "Japanischer Minimalismus in Perfektion: roher Stein, Washi-Wände und ein sechsstöckiges Atrium, das neu definiert, wie sich ein Stadthotel anfühlen kann. Nichts kommt da heran.",
    "The sharpest value in central Tokyo: design-led rooms, Shinjuku nightlife seconds from the door, and a rooftop terrace that overdelivers at the price.":
      "Das beste Preis-Leistungs-Verhältnis im Zentrum Tokios: designorientierte Zimmer, Shinjukus Nachtleben nur Sekunden entfernt und eine Dachterrasse, die für den Preis mehr bietet als erwartet.",
    "A living museum: Showa-era paintings line the corridors and each suite doubles as a private gallery. Nothing else in Tokyo immerses you like it.":
      "Ein lebendiges Museum: Gemälde aus der Showa-Ära säumen die Flure und jede Suite ist zugleich eine private Galerie. Nichts in Tokio zieht dich so in seinen Bann.",
    "Freshly renovated and still dignified to the core, with the best traditional Japanese breakfast in the city and a bar that has hosted heads of state since 1962.":
      "Frisch renoviert und bis ins Mark würdevoll, mit dem besten traditionellen japanischen Frühstück der Stadt und einer Bar, die seit 1962 Staatsoberhäupter empfängt.",
    "The most Parisian of the palace hotels: no pretension, pure craft, and the one rooftop pool in the city worth a swim on a warm evening.":
      "Das pariserischste der Palasthotels: keine Allüren, reine Handwerkskunst und der einzige Dachpool der Stadt, der an einem lauen Abend eine Runde wert ist.",
    "The insiders' choice: low light, sharp styling, and a spot between the Louvre and the Tuileries where the city's creative class still gathers.":
      "Die Wahl der Insider: gedämpftes Licht, scharfes Styling und ein Ort zwischen Louvre und Tuilerien, an dem sich die kreative Szene der Stadt noch immer trifft.",
    "A hidden gem facing the Palais Royal gardens: no lobby spectacle, just quiet rooms above one of the loveliest courtyards in any capital.":
      "Ein Geheimtipp mit Blick auf die Gärten des Palais Royal: kein Lobby-Spektakel, nur ruhige Zimmer über einem der schönsten Innenhöfe, den eine Hauptstadt zu bieten hat.",
    "The best design hotel in Paris under $200: Philippe Starck interiors in Oberkampf, where the real city lives, off the tourist track.":
      "Das beste Designhotel in Paris unter 200 $: Interieurs von Philippe Starck in Oberkampf, wo die echte Stadt lebt, abseits der Touristenpfade.",
    "Five suites in a private 18th-century mansion down a Montmartre alley. The most exclusive small hotel in France, bookable only if you know where to look.":
      "Fünf Suiten in einem privaten Herrenhaus aus dem 18. Jahrhundert in einer Gasse von Montmartre. Das exklusivste kleine Hotel Frankreichs – buchbar nur, wenn man weiß, wo man suchen muss.",
    "A converted 19th-century textile factory in Canal Saint-Martin, serving the best hotel breakfast in Paris with character no new-build boutique can fake.":
      "Eine umgebaute Textilfabrik aus dem 19. Jahrhundert am Canal Saint-Martin, mit dem besten Hotelfrühstück in Paris und einem Charakter, den kein Neubau-Boutiquehotel vortäuschen kann.",
    "Perched above the Ayung River gorge, with the most dramatic arrival in Bali and a setting that ranks among the most beautiful of any hotel anywhere.":
      "Hoch über der Schlucht des Ayung-Flusses gelegen, mit der spektakulärsten Ankunft auf Bali und einer Lage, die zu den schönsten überhaupt zählt.",
    "The wellness resort that set the global benchmark, deep in the Ubud jungle, with Ayurvedic programs that need three nights to land.":
      "Das Wellnessresort, das den weltweiten Maßstab gesetzt hat, tief im Dschungel von Ubud, mit Ayurveda-Programmen, die drei Nächte brauchen, um zu wirken.",
    "Tent suites raised over the forest canopy on private platforms. The most theatrical luxury in Southeast Asia, where camping turns into something you won't repeat anywhere else.":
      "Zeltsuiten auf privaten Plattformen über dem Blätterdach des Waldes. Der theatralischste Luxus Südostasiens, wo Camping zu etwas wird, das man nirgendwo sonst wiederholt.",
    "A private villa compound in Seminyak where every villa carries its own pool, a 24-hour butler, and a chef on call. The couples' choice, no contest.":
      "Eine private Villenanlage in Seminyak, in der jede Villa einen eigenen Pool, einen 24-Stunden-Butler und einen Koch auf Abruf hat. Die Wahl für Paare, ganz klar.",
    "Nineteen rooms built by Balinese artisans from traditional materials. Every piece of furniture here is a commission, not a purchase order.":
      "Neunzehn Zimmer, von balinesischen Kunsthandwerkern aus traditionellen Materialien gebaut. Jedes Möbelstück ist hier eine Auftragsarbeit, keine Bestellung von der Stange.",
    "The best value in Ubud luxury: an infinity pool over the rice paddies, rooms under $200, and a stillness that takes three days off your stress.":
      "Das beste Preis-Leistungs-Verhältnis im Luxus von Ubud: ein Infinity-Pool über den Reisfeldern, Zimmer unter 200 $ und eine Stille, die deinen Stress um drei Tage zurücksetzt.",
  });
  Object.assign(L.fr, {
    "← All Destinations": "← Toutes les destinations",
    "Matched for your trip:": "Adapté à votre voyage :",
    "Clear ×": "Effacer ×",
    "Editor's Picks": "Choix de la rédaction",
    "/ night": "/ nuit",
    "Check Price on Booking.com": "Voir le prix sur Booking.com",
    "Flights & Hotels": "Vols et hôtels",
    "Best Hotels in Tokyo — Wanderwise": "Les meilleurs hôtels de Tokyo — Wanderwise",
    "Best Hotels in Paris — Wanderwise": "Les meilleurs hôtels de Paris — Wanderwise",
    "Best Hotels in Bali — Wanderwise": "Les meilleurs hôtels de Bali — Wanderwise",
    "Tokyo,<br><em>Curated</em>": "Tokyo,<br><em>en sélection</em>",
    "Paris,<br><em>Distilled</em>": "Paris,<br><em>en essence</em>",
    "Bali,<br><em>Unfiltered</em>": "Bali,<br><em>sans filtre</em>",
    "Tokyo rewards the obsessive. These six hotels match the city's attention to detail, from pillow height to checkout time.":
      "Tokyo récompense les perfectionnistes. Ces six hôtels sont à la hauteur du souci du détail de la ville, de la hauteur de l'oreiller à l'heure du départ.",
    "Paris has seduced travelers for centuries. The trick is not falling for the obvious choices. These six hotels read the city the way a local does, with context and without clichés.":
      "Paris séduit les voyageurs depuis des siècles. L'astuce est de ne pas tomber dans les choix évidents. Ces six hôtels lisent la ville comme un habitant, avec du contexte et sans clichés.",
    "The island has seen every kind of traveler. These six properties earn their place with something no resort can fake: real calm, in a place you can't tune out.":
      "L'île a vu tous les types de voyageurs. Ces six adresses méritent leur place grâce à une chose qu'aucun complexe ne peut feindre : un vrai calme, dans un lieu qu'on ne peut ignorer.",
    "Fly to Tokyo": "Voler vers Tokyo",
    "Fly to Paris": "Voler vers Paris",
    "Fly to Bali": "Voler vers Bali",
    "Real-time flight prices to Tokyo, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Prix des vols vers Tokyo en temps réel, comparés sur des centaines de compagnies et d'agences en une seule recherche — et les hôtels sont à un geste. Choisissez vos dates ci-dessous.",
    "Real-time flight prices to Paris, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Prix des vols vers Paris en temps réel, comparés sur des centaines de compagnies et d'agences en une seule recherche — et les hôtels sont à un geste. Choisissez vos dates ci-dessous.",
    "Real-time flight prices to Bali, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Prix des vols vers Bali en temps réel, comparés sur des centaines de compagnies et d'agences en une seule recherche — et les hôtels sont à un geste. Choisissez vos dates ci-dessous.",
    "The most precise luxury hotel in Asia, at the gateway to the Imperial Palace, with rooms designed so every square meter earns its rate.":
      "L'hôtel de luxe le plus précis d'Asie, aux portes du Palais impérial, avec des chambres conçues pour que chaque mètre carré justifie son tarif.",
    "Made famous by Lost in Translation. The 41st-floor pool and New York Bar still set the standard for a rarefied Tokyo night, decades on.":
      "Rendu célèbre par Lost in Translation. La piscine du 41e étage et le New York Bar fixent encore la référence d'une nuit raffinée à Tokyo, des décennies plus tard.",
    "Japanese minimalism at its peak: raw stone, washi screens, and a six-story atrium that resets what a city hotel can feel like. Nothing else comes close.":
      "Le minimalisme japonais à son sommet : pierre brute, cloisons en washi et un atrium de six étages qui redéfinit ce que peut être un hôtel urbain. Rien d'autre n'en approche.",
    "The sharpest value in central Tokyo: design-led rooms, Shinjuku nightlife seconds from the door, and a rooftop terrace that overdelivers at the price.":
      "Le meilleur rapport qualité-prix du centre de Tokyo : chambres design, la vie nocturne de Shinjuku à quelques pas et une terrasse sur le toit qui en offre bien plus que le prix.",
    "A living museum: Showa-era paintings line the corridors and each suite doubles as a private gallery. Nothing else in Tokyo immerses you like it.":
      "Un musée vivant : des peintures de l'ère Showa habillent les couloirs et chaque suite fait office de galerie privée. Rien d'autre à Tokyo ne vous immerge autant.",
    "Freshly renovated and still dignified to the core, with the best traditional Japanese breakfast in the city and a bar that has hosted heads of state since 1962.":
      "Fraîchement rénové et toujours digne jusqu'au cœur, avec le meilleur petit-déjeuner japonais traditionnel de la ville et un bar qui reçoit des chefs d'État depuis 1962.",
    "The most Parisian of the palace hotels: no pretension, pure craft, and the one rooftop pool in the city worth a swim on a warm evening.":
      "Le plus parisien des palaces : aucune prétention, un savoir-faire pur et la seule piscine sur le toit de la ville qui mérite une baignade par une soirée douce.",
    "The insiders' choice: low light, sharp styling, and a spot between the Louvre and the Tuileries where the city's creative class still gathers.":
      "Le choix des initiés : lumière tamisée, style affirmé et un emplacement entre le Louvre et les Tuileries où la classe créative de la ville se retrouve encore.",
    "A hidden gem facing the Palais Royal gardens: no lobby spectacle, just quiet rooms above one of the loveliest courtyards in any capital.":
      "Un trésor caché face aux jardins du Palais Royal : pas de hall spectaculaire, juste des chambres paisibles au-dessus de l'une des plus belles cours de toutes les capitales.",
    "The best design hotel in Paris under $200: Philippe Starck interiors in Oberkampf, where the real city lives, off the tourist track.":
      "Le meilleur hôtel design de Paris à moins de 200 $ : intérieurs signés Philippe Starck à Oberkampf, là où vit la vraie ville, loin des sentiers touristiques.",
    "Five suites in a private 18th-century mansion down a Montmartre alley. The most exclusive small hotel in France, bookable only if you know where to look.":
      "Cinq suites dans un hôtel particulier du XVIIIe siècle au fond d'une ruelle de Montmartre. Le petit hôtel le plus exclusif de France, réservable seulement si l'on sait où chercher.",
    "A converted 19th-century textile factory in Canal Saint-Martin, serving the best hotel breakfast in Paris with character no new-build boutique can fake.":
      "Une ancienne fabrique textile du XIXe siècle au Canal Saint-Martin, servant le meilleur petit-déjeuner d'hôtel de Paris, avec un caractère qu'aucun boutique-hôtel neuf ne peut feindre.",
    "Perched above the Ayung River gorge, with the most dramatic arrival in Bali and a setting that ranks among the most beautiful of any hotel anywhere.":
      "Perché au-dessus des gorges de la rivière Ayung, avec l'arrivée la plus spectaculaire de Bali et un cadre parmi les plus beaux de tous les hôtels du monde.",
    "The wellness resort that set the global benchmark, deep in the Ubud jungle, with Ayurvedic programs that need three nights to land.":
      "Le centre de bien-être qui a fixé la référence mondiale, au cœur de la jungle d'Ubud, avec des programmes ayurvédiques qui demandent trois nuits pour agir.",
    "Tent suites raised over the forest canopy on private platforms. The most theatrical luxury in Southeast Asia, where camping turns into something you won't repeat anywhere else.":
      "Des suites sous tente dressées au-dessus de la canopée sur des plateformes privées. Le luxe le plus théâtral d'Asie du Sud-Est, où le camping devient une expérience qu'on ne revivra nulle part ailleurs.",
    "A private villa compound in Seminyak where every villa carries its own pool, a 24-hour butler, and a chef on call. The couples' choice, no contest.":
      "Un ensemble de villas privées à Seminyak où chaque villa dispose de sa propre piscine, d'un majordome 24h/24 et d'un chef sur demande. Le choix des couples, sans hésitation.",
    "Nineteen rooms built by Balinese artisans from traditional materials. Every piece of furniture here is a commission, not a purchase order.":
      "Dix-neuf chambres réalisées par des artisans balinais à partir de matériaux traditionnels. Chaque meuble y est une commande, pas un article de catalogue.",
    "The best value in Ubud luxury: an infinity pool over the rice paddies, rooms under $200, and a stillness that takes three days off your stress.":
      "Le meilleur rapport qualité-prix du luxe à Ubud : une piscine à débordement au-dessus des rizières, des chambres à moins de 200 $ et un calme qui efface trois jours de stress.",
  });
  Object.assign(L.es, {
    "← All Destinations": "← Todos los destinos",
    "Matched for your trip:": "Adaptado a tu viaje:",
    "Clear ×": "Borrar ×",
    "Editor's Picks": "Selección de la redacción",
    "/ night": "/ noche",
    "Check Price on Booking.com": "Ver precio en Booking.com",
    "Flights & Hotels": "Vuelos y hoteles",
    "Best Hotels in Tokyo — Wanderwise": "Los mejores hoteles de Tokio — Wanderwise",
    "Best Hotels in Paris — Wanderwise": "Los mejores hoteles de París — Wanderwise",
    "Best Hotels in Bali — Wanderwise": "Los mejores hoteles de Bali — Wanderwise",
    "Tokyo,<br><em>Curated</em>": "Tokio,<br><em>seleccionada</em>",
    "Paris,<br><em>Distilled</em>": "París,<br><em>destilada</em>",
    "Bali,<br><em>Unfiltered</em>": "Bali,<br><em>sin filtros</em>",
    "Tokyo rewards the obsessive. These six hotels match the city's attention to detail, from pillow height to checkout time.":
      "Tokio premia a los obsesivos. Estos seis hoteles están a la altura de la atención al detalle de la ciudad, desde la altura de la almohada hasta la hora de salida.",
    "Paris has seduced travelers for centuries. The trick is not falling for the obvious choices. These six hotels read the city the way a local does, with context and without clichés.":
      "París seduce a los viajeros desde hace siglos. El truco está en no caer en las opciones obvias. Estos seis hoteles leen la ciudad como lo hace un local, con contexto y sin clichés.",
    "The island has seen every kind of traveler. These six properties earn their place with something no resort can fake: real calm, in a place you can't tune out.":
      "La isla ha visto a todo tipo de viajeros. Estos seis alojamientos se ganan su lugar con algo que ningún resort puede fingir: calma de verdad, en un lugar que no se puede ignorar.",
    "Fly to Tokyo": "Vuela a Tokio",
    "Fly to Paris": "Vuela a París",
    "Fly to Bali": "Vuela a Bali",
    "Real-time flight prices to Tokyo, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Precios de vuelos a Tokio en tiempo real, comparados entre cientos de aerolíneas y agencias en una sola búsqueda, y los hoteles a un toque. Elige tus fechas abajo.",
    "Real-time flight prices to Paris, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Precios de vuelos a París en tiempo real, comparados entre cientos de aerolíneas y agencias en una sola búsqueda, y los hoteles a un toque. Elige tus fechas abajo.",
    "Real-time flight prices to Bali, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Precios de vuelos a Bali en tiempo real, comparados entre cientos de aerolíneas y agencias en una sola búsqueda, y los hoteles a un toque. Elige tus fechas abajo.",
    "The most precise luxury hotel in Asia, at the gateway to the Imperial Palace, with rooms designed so every square meter earns its rate.":
      "El hotel de lujo más preciso de Asia, a las puertas del Palacio Imperial, con habitaciones diseñadas para que cada metro cuadrado justifique su tarifa.",
    "Made famous by Lost in Translation. The 41st-floor pool and New York Bar still set the standard for a rarefied Tokyo night, decades on.":
      "Hecho célebre por Lost in Translation. La piscina del piso 41 y el New York Bar siguen marcando la pauta de una noche selecta en Tokio, décadas después.",
    "Japanese minimalism at its peak: raw stone, washi screens, and a six-story atrium that resets what a city hotel can feel like. Nothing else comes close.":
      "El minimalismo japonés en su máxima expresión: piedra en bruto, paneles de washi y un atrio de seis plantas que redefine lo que puede transmitir un hotel urbano. Nada se le acerca.",
    "The sharpest value in central Tokyo: design-led rooms, Shinjuku nightlife seconds from the door, and a rooftop terrace that overdelivers at the price.":
      "La mejor relación calidad-precio del centro de Tokio: habitaciones de diseño, la noche de Shinjuku a segundos de la puerta y una terraza en la azotea que ofrece más de lo que cuesta.",
    "A living museum: Showa-era paintings line the corridors and each suite doubles as a private gallery. Nothing else in Tokyo immerses you like it.":
      "Un museo vivo: pinturas de la era Showa visten los pasillos y cada suite funciona como una galería privada. Nada más en Tokio te sumerge así.",
    "Freshly renovated and still dignified to the core, with the best traditional Japanese breakfast in the city and a bar that has hosted heads of state since 1962.":
      "Recién renovado y digno hasta la médula, con el mejor desayuno japonés tradicional de la ciudad y un bar que acoge a jefes de Estado desde 1962.",
    "The most Parisian of the palace hotels: no pretension, pure craft, and the one rooftop pool in the city worth a swim on a warm evening.":
      "El más parisino de los hoteles palacio: sin pretensiones, puro oficio y la única piscina en azotea de la ciudad que merece un baño en una noche cálida.",
    "The insiders' choice: low light, sharp styling, and a spot between the Louvre and the Tuileries where the city's creative class still gathers.":
      "La elección de los entendidos: luz tenue, estilo afilado y un lugar entre el Louvre y las Tullerías donde la clase creativa de la ciudad aún se reúne.",
    "A hidden gem facing the Palais Royal gardens: no lobby spectacle, just quiet rooms above one of the loveliest courtyards in any capital.":
      "Una joya escondida frente a los jardines del Palais Royal: sin espectáculo en el vestíbulo, solo habitaciones tranquilas sobre uno de los patios más bellos de cualquier capital.",
    "The best design hotel in Paris under $200: Philippe Starck interiors in Oberkampf, where the real city lives, off the tourist track.":
      "El mejor hotel de diseño de París por menos de 200 $: interiores de Philippe Starck en Oberkampf, donde vive la ciudad real, lejos de la ruta turística.",
    "Five suites in a private 18th-century mansion down a Montmartre alley. The most exclusive small hotel in France, bookable only if you know where to look.":
      "Cinco suites en una mansión privada del siglo XVIII en un callejón de Montmartre. El hotel pequeño más exclusivo de Francia, reservable solo si sabes dónde mirar.",
    "A converted 19th-century textile factory in Canal Saint-Martin, serving the best hotel breakfast in Paris with character no new-build boutique can fake.":
      "Una antigua fábrica textil del siglo XIX en Canal Saint-Martin que sirve el mejor desayuno de hotel de París, con un carácter que ningún boutique de nueva construcción puede fingir.",
    "Perched above the Ayung River gorge, with the most dramatic arrival in Bali and a setting that ranks among the most beautiful of any hotel anywhere.":
      "Encaramado sobre el desfiladero del río Ayung, con la llegada más espectacular de Bali y un entorno que figura entre los más bellos de cualquier hotel del mundo.",
    "The wellness resort that set the global benchmark, deep in the Ubud jungle, with Ayurvedic programs that need three nights to land.":
      "El resort de bienestar que fijó el referente mundial, en lo profundo de la jungla de Ubud, con programas ayurvédicos que necesitan tres noches para hacer efecto.",
    "Tent suites raised over the forest canopy on private platforms. The most theatrical luxury in Southeast Asia, where camping turns into something you won't repeat anywhere else.":
      "Suites de tienda elevadas sobre las copas del bosque en plataformas privadas. El lujo más teatral del Sudeste Asiático, donde acampar se convierte en algo que no repetirás en ningún otro sitio.",
    "A private villa compound in Seminyak where every villa carries its own pool, a 24-hour butler, and a chef on call. The couples' choice, no contest.":
      "Un complejo de villas privadas en Seminyak donde cada villa tiene su propia piscina, mayordomo 24 horas y chef a demanda. La elección de las parejas, sin discusión.",
    "Nineteen rooms built by Balinese artisans from traditional materials. Every piece of furniture here is a commission, not a purchase order.":
      "Diecinueve habitaciones construidas por artesanos balineses con materiales tradicionales. Cada mueble aquí es un encargo, no un pedido de catálogo.",
    "The best value in Ubud luxury: an infinity pool over the rice paddies, rooms under $200, and a stillness that takes three days off your stress.":
      "La mejor relación calidad-precio del lujo en Ubud: una piscina infinita sobre los arrozales, habitaciones por menos de 200 $ y una quietud que te quita tres días de estrés.",
  });
  Object.assign(L.it, {
    "← All Destinations": "← Tutte le destinazioni",
    "Matched for your trip:": "In linea con il tuo viaggio:",
    "Clear ×": "Cancella ×",
    "Editor's Picks": "Scelti dalla redazione",
    "/ night": "/ notte",
    "Check Price on Booking.com": "Vedi il prezzo su Booking.com",
    "Flights & Hotels": "Voli e hotel",
    "Best Hotels in Tokyo — Wanderwise": "I migliori hotel di Tokyo — Wanderwise",
    "Best Hotels in Paris — Wanderwise": "I migliori hotel di Parigi — Wanderwise",
    "Best Hotels in Bali — Wanderwise": "I migliori hotel di Bali — Wanderwise",
    "Tokyo,<br><em>Curated</em>": "Tokyo,<br><em>selezionata</em>",
    "Paris,<br><em>Distilled</em>": "Parigi,<br><em>distillata</em>",
    "Bali,<br><em>Unfiltered</em>": "Bali,<br><em>senza filtri</em>",
    "Tokyo rewards the obsessive. These six hotels match the city's attention to detail, from pillow height to checkout time.":
      "Tokyo premia i perfezionisti. Questi sei hotel sono all'altezza della cura per il dettaglio della città, dall'altezza del cuscino all'orario di check-out.",
    "Paris has seduced travelers for centuries. The trick is not falling for the obvious choices. These six hotels read the city the way a local does, with context and without clichés.":
      "Parigi seduce i viaggiatori da secoli. Il trucco è non cadere nelle scelte ovvie. Questi sei hotel leggono la città come fa chi ci vive, con contesto e senza luoghi comuni.",
    "The island has seen every kind of traveler. These six properties earn their place with something no resort can fake: real calm, in a place you can't tune out.":
      "L'isola ha visto ogni tipo di viaggiatore. Queste sei strutture si guadagnano il posto con qualcosa che nessun resort può fingere: vera calma, in un luogo che non puoi ignorare.",
    "Fly to Tokyo": "Vola a Tokyo",
    "Fly to Paris": "Vola a Parigi",
    "Fly to Bali": "Vola a Bali",
    "Real-time flight prices to Tokyo, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Prezzi dei voli per Tokyo in tempo reale, confrontati tra centinaia di compagnie e agenzie in un'unica ricerca — e gli hotel a portata di tocco. Scegli le date qui sotto.",
    "Real-time flight prices to Paris, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Prezzi dei voli per Parigi in tempo reale, confrontati tra centinaia di compagnie e agenzie in un'unica ricerca — e gli hotel a portata di tocco. Scegli le date qui sotto.",
    "Real-time flight prices to Bali, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "Prezzi dei voli per Bali in tempo reale, confrontati tra centinaia di compagnie e agenzie in un'unica ricerca — e gli hotel a portata di tocco. Scegli le date qui sotto.",
    "The most precise luxury hotel in Asia, at the gateway to the Imperial Palace, with rooms designed so every square meter earns its rate.":
      "L'hotel di lusso più preciso d'Asia, alle porte del Palazzo Imperiale, con camere progettate perché ogni metro quadrato giustifichi la sua tariffa.",
    "Made famous by Lost in Translation. The 41st-floor pool and New York Bar still set the standard for a rarefied Tokyo night, decades on.":
      "Reso celebre da Lost in Translation. La piscina al 41° piano e il New York Bar fissano ancora lo standard di una raffinata notte a Tokyo, decenni dopo.",
    "Japanese minimalism at its peak: raw stone, washi screens, and a six-story atrium that resets what a city hotel can feel like. Nothing else comes close.":
      "Il minimalismo giapponese al suo apice: pietra grezza, pannelli in washi e un atrio di sei piani che ridefinisce le sensazioni di un hotel di città. Niente altro gli si avvicina.",
    "The sharpest value in central Tokyo: design-led rooms, Shinjuku nightlife seconds from the door, and a rooftop terrace that overdelivers at the price.":
      "Il miglior rapporto qualità-prezzo nel centro di Tokyo: camere di design, la vita notturna di Shinjuku a pochi passi e una terrazza sul tetto che offre più di quanto costi.",
    "A living museum: Showa-era paintings line the corridors and each suite doubles as a private gallery. Nothing else in Tokyo immerses you like it.":
      "Un museo vivente: dipinti dell'era Showa rivestono i corridoi e ogni suite funge da galleria privata. Nient'altro a Tokyo ti immerge così.",
    "Freshly renovated and still dignified to the core, with the best traditional Japanese breakfast in the city and a bar that has hosted heads of state since 1962.":
      "Appena rinnovato e ancora dignitoso fino in fondo, con la migliore colazione giapponese tradizionale della città e un bar che ospita capi di Stato dal 1962.",
    "The most Parisian of the palace hotels: no pretension, pure craft, and the one rooftop pool in the city worth a swim on a warm evening.":
      "Il più parigino degli hotel di lusso: nessuna pretesa, puro mestiere e l'unica piscina sul tetto della città che vale una nuotata in una sera tiepida.",
    "The insiders' choice: low light, sharp styling, and a spot between the Louvre and the Tuileries where the city's creative class still gathers.":
      "La scelta degli intenditori: luci soffuse, stile deciso e un punto tra il Louvre e le Tuileries dove la classe creativa della città si ritrova ancora.",
    "A hidden gem facing the Palais Royal gardens: no lobby spectacle, just quiet rooms above one of the loveliest courtyards in any capital.":
      "Una gemma nascosta di fronte ai giardini del Palais Royal: nessuno spettacolo nella hall, solo camere tranquille sopra uno dei cortili più belli di qualsiasi capitale.",
    "The best design hotel in Paris under $200: Philippe Starck interiors in Oberkampf, where the real city lives, off the tourist track.":
      "Il miglior design hotel di Parigi sotto i 200 $: interni di Philippe Starck a Oberkampf, dove vive la città vera, lontano dai percorsi turistici.",
    "Five suites in a private 18th-century mansion down a Montmartre alley. The most exclusive small hotel in France, bookable only if you know where to look.":
      "Cinque suite in una residenza privata del Settecento in un vicolo di Montmartre. Il piccolo hotel più esclusivo di Francia, prenotabile solo se sai dove cercare.",
    "A converted 19th-century textile factory in Canal Saint-Martin, serving the best hotel breakfast in Paris with character no new-build boutique can fake.":
      "Un'ex fabbrica tessile dell'Ottocento al Canal Saint-Martin, che serve la migliore colazione d'hotel di Parigi, con un carattere che nessun boutique hotel di nuova costruzione può fingere.",
    "Perched above the Ayung River gorge, with the most dramatic arrival in Bali and a setting that ranks among the most beautiful of any hotel anywhere.":
      "Arroccato sopra la gola del fiume Ayung, con l'arrivo più spettacolare di Bali e una cornice tra le più belle di qualsiasi hotel al mondo.",
    "The wellness resort that set the global benchmark, deep in the Ubud jungle, with Ayurvedic programs that need three nights to land.":
      "Il resort benessere che ha fissato il punto di riferimento mondiale, nel cuore della giungla di Ubud, con programmi ayurvedici che richiedono tre notti per fare effetto.",
    "Tent suites raised over the forest canopy on private platforms. The most theatrical luxury in Southeast Asia, where camping turns into something you won't repeat anywhere else.":
      "Suite in tenda sospese sopra le chiome della foresta su piattaforme private. Il lusso più scenografico del Sud-est asiatico, dove il campeggio diventa qualcosa che non ripeterai altrove.",
    "A private villa compound in Seminyak where every villa carries its own pool, a 24-hour butler, and a chef on call. The couples' choice, no contest.":
      "Un complesso di ville private a Seminyak dove ogni villa ha la propria piscina, un maggiordomo 24 ore su 24 e uno chef a chiamata. La scelta delle coppie, senza dubbio.",
    "Nineteen rooms built by Balinese artisans from traditional materials. Every piece of furniture here is a commission, not a purchase order.":
      "Diciannove camere realizzate da artigiani balinesi con materiali tradizionali. Ogni mobile qui è un'opera su commissione, non un ordine a catalogo.",
    "The best value in Ubud luxury: an infinity pool over the rice paddies, rooms under $200, and a stillness that takes three days off your stress.":
      "Il miglior rapporto qualità-prezzo nel lusso di Ubud: una piscina a sfioro sopra le risaie, camere sotto i 200 $ e una quiete che ti toglie tre giorni di stress.",
  });
  Object.assign(L.ja, {
    "← All Destinations": "← すべての目的地",
    "Matched for your trip:": "あなたの旅に合わせて：",
    "Clear ×": "クリア ×",
    "Editor's Picks": "編集者のおすすめ",
    "/ night": "／泊",
    "Check Price on Booking.com": "Booking.com で価格を見る",
    "Flights & Hotels": "フライトとホテル",
    "Best Hotels in Tokyo — Wanderwise": "東京のベストホテル — Wanderwise",
    "Best Hotels in Paris — Wanderwise": "パリのベストホテル — Wanderwise",
    "Best Hotels in Bali — Wanderwise": "バリのベストホテル — Wanderwise",
    "Tokyo,<br><em>Curated</em>": "東京、<br><em>厳選</em>",
    "Paris,<br><em>Distilled</em>": "パリ、<br><em>凝縮</em>",
    "Bali,<br><em>Unfiltered</em>": "バリ、<br><em>ありのまま</em>",
    "Tokyo rewards the obsessive. These six hotels match the city's attention to detail, from pillow height to checkout time.":
      "東京は細部にこだわる人に応えてくれます。この6軒のホテルは、枕の高さからチェックアウト時間まで、街の細やかさに見合う存在です。",
    "Paris has seduced travelers for centuries. The trick is not falling for the obvious choices. These six hotels read the city the way a local does, with context and without clichés.":
      "パリは何世紀にもわたり旅人を魅了してきました。コツは、ありきたりな選択に流されないこと。この6軒は、地元の人のように、文脈を踏まえ決まり文句なしに街を読み解きます。",
    "The island has seen every kind of traveler. These six properties earn their place with something no resort can fake: real calm, in a place you can't tune out.":
      "この島はあらゆる旅人を見てきました。この6軒は、どんなリゾートも偽れないもの——本物の静けさ——を、無視できないほど存在感のある場所で備えています。",
    "Fly to Tokyo": "東京へ飛ぶ",
    "Fly to Paris": "パリへ飛ぶ",
    "Fly to Bali": "バリへ飛ぶ",
    "Real-time flight prices to Tokyo, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "東京行きのリアルタイム航空運賃を、数百のエアラインと代理店をまたいでひとつの検索で比較——ホテルもワンタップ。下で日付を選んでください。",
    "Real-time flight prices to Paris, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "パリ行きのリアルタイム航空運賃を、数百のエアラインと代理店をまたいでひとつの検索で比較——ホテルもワンタップ。下で日付を選んでください。",
    "Real-time flight prices to Bali, compared across hundreds of airlines and agencies in one search — and hotels are a tap away. Pick your dates below.":
      "バリ行きのリアルタイム航空運賃を、数百のエアラインと代理店をまたいでひとつの検索で比較——ホテルもワンタップ。下で日付を選んでください。",
    "The most precise luxury hotel in Asia, at the gateway to the Imperial Palace, with rooms designed so every square meter earns its rate.":
      "皇居の玄関口に立つ、アジアで最も精緻なラグジュアリーホテル。客室は1平方メートルごとに価格に見合うよう設計されています。",
    "Made famous by Lost in Translation. The 41st-floor pool and New York Bar still set the standard for a rarefied Tokyo night, decades on.":
      "映画『ロスト・イン・トランスレーション』で名を馳せた一軒。41階のプールとニューヨーク・バーは、数十年を経た今も洗練された東京の夜の基準であり続けています。",
    "Japanese minimalism at its peak: raw stone, washi screens, and a six-story atrium that resets what a city hotel can feel like. Nothing else comes close.":
      "日本のミニマリズムの極み。荒々しい石、和紙の建具、そして都市型ホテルの感覚を一新する6層の吹き抜け。ほかに並ぶものはありません。",
    "The sharpest value in central Tokyo: design-led rooms, Shinjuku nightlife seconds from the door, and a rooftop terrace that overdelivers at the price.":
      "東京都心で最もコスパに優れた一軒。デザイン性の高い客室、ドアから数秒の新宿の夜、そして価格以上の屋上テラス。",
    "A living museum: Showa-era paintings line the corridors and each suite doubles as a private gallery. Nothing else in Tokyo immerses you like it.":
      "生きた美術館。昭和期の絵画が廊下を彩り、各スイートはプライベートギャラリーを兼ねます。これほど没入できる場所は東京にほかにありません。",
    "Freshly renovated and still dignified to the core, with the best traditional Japanese breakfast in the city and a bar that has hosted heads of state since 1962.":
      "改装されたばかりで、なお芯から品格を保つ一軒。街で最高の伝統的な和朝食と、1962年以来各国の要人を迎えてきたバーを備えます。",
    "The most Parisian of the palace hotels: no pretension, pure craft, and the one rooftop pool in the city worth a swim on a warm evening.":
      "最もパリらしいパラスホテル。気取りはなく、純粋な職人技、そして暖かな夜にひと泳ぎする価値のある、街で唯一の屋上プール。",
    "The insiders' choice: low light, sharp styling, and a spot between the Louvre and the Tuileries where the city's creative class still gathers.":
      "通好みの選択。落とした照明、シャープなスタイリング、そしてルーヴルとチュイルリーの間で、今も街のクリエイティブ層が集う立地。",
    "A hidden gem facing the Palais Royal gardens: no lobby spectacle, just quiet rooms above one of the loveliest courtyards in any capital.":
      "パレ・ロワイヤルの庭園に面した隠れた名品。ロビーの派手さはなく、どの首都でも指折りの美しい中庭の上に、ただ静かな客室が並びます。",
    "The best design hotel in Paris under $200: Philippe Starck interiors in Oberkampf, where the real city lives, off the tourist track.":
      "200ドル以下で最高のパリのデザインホテル。観光ルートを外れ、本物の街が息づくオベルカンフにある、フィリップ・スタルクの内装。",
    "Five suites in a private 18th-century mansion down a Montmartre alley. The most exclusive small hotel in France, bookable only if you know where to look.":
      "モンマルトルの路地にある18世紀の邸宅に、わずか5室のスイート。フランスで最も予約困難な小さなホテルで、知る人だけがたどり着けます。",
    "A converted 19th-century textile factory in Canal Saint-Martin, serving the best hotel breakfast in Paris with character no new-build boutique can fake.":
      "サン・マルタン運河沿い、19世紀の織物工場を改装した一軒。パリ随一のホテル朝食を供し、新築ブティックには真似できない個性を備えます。",
    "Perched above the Ayung River gorge, with the most dramatic arrival in Bali and a setting that ranks among the most beautiful of any hotel anywhere.":
      "アユン川の渓谷を見下ろす高台に建ち、バリで最も劇的なアプローチと、世界中のどのホテルと比べても屈指の美しいロケーションを誇ります。",
    "The wellness resort that set the global benchmark, deep in the Ubud jungle, with Ayurvedic programs that need three nights to land.":
      "世界の基準を打ち立てたウェルネスリゾート。ウブドのジャングルの奥深くにあり、効果を実感するには3泊を要するアーユルヴェーダ・プログラムを用意します。",
    "Tent suites raised over the forest canopy on private platforms. The most theatrical luxury in Southeast Asia, where camping turns into something you won't repeat anywhere else.":
      "森の樹冠の上、プライベートな台座に据えられたテントスイート。東南アジアで最も劇場的なラグジュアリーで、キャンプがほかでは味わえない体験へと変わります。",
    "A private villa compound in Seminyak where every villa carries its own pool, a 24-hour butler, and a chef on call. The couples' choice, no contest.":
      "スミニャックのプライベートヴィラ群。どのヴィラにも専用プール、24時間のバトラー、オンコールのシェフが付きます。カップルの選択として、文句なし。",
    "Nineteen rooms built by Balinese artisans from traditional materials. Every piece of furniture here is a commission, not a purchase order.":
      "バリの職人が伝統素材で造り上げた19室。ここの家具はどれも、既製品ではなく一点ずつの注文制作です。",
    "The best value in Ubud luxury: an infinity pool over the rice paddies, rooms under $200, and a stillness that takes three days off your stress.":
      "ウブドのラグジュアリーで最高のコスパ。棚田を望むインフィニティプール、200ドル以下の客室、そしてストレスを3日分軽くする静けさ。",
  });

  // ════════ About + How We Pick ════════
  Object.assign(L.de, {
    "About — Wanderwise": "Über uns — Wanderwise",
    "Our Story": "Unsere Geschichte",
    "About<br><em>Wanderwise</em>": "Über<br><em>Wanderwise</em>",
    "We started this because every hotel site felt like it was working for someone other than you.":
      "Wir haben damit angefangen, weil sich jede Hotelseite anfühlte, als arbeite sie für jemand anderen als für dich.",
    "Booking platforms show you 10,000 results ranked by algorithm. Review sites average out the best and worst stays into a 7.8 that tells you almost nothing. Travel magazines push the same 20 luxury properties every year because those properties are buying the ads.":
      "Buchungsplattformen zeigen dir 10.000 algorithmisch sortierte Ergebnisse. Bewertungsseiten mitteln die besten und schlechtesten Aufenthalte zu einer 7,8, die dir fast nichts sagt. Reisemagazine bewerben Jahr für Jahr dieselben 20 Luxushäuser – weil genau diese die Anzeigen kaufen.",
    "None of them answer the question you came with: <em>where should I stay?</em>":
      "Keine davon beantwortet die Frage, mit der du gekommen bist: <em>Wo soll ich übernachten?</em>",
    "What we do differently": "Was wir anders machen",
    "We pick six hotels per city. That's the whole list. We explain each one in a sentence, show you the price, and link you to Booking.com, where we earn a small commission if you book. That's the entire model. We won't complicate it.":
      "Wir wählen sechs Hotels pro Stadt. Das ist die ganze Liste. Wir erklären jedes in einem Satz, zeigen dir den Preis und verlinken zu Booking.com, wo wir eine kleine Provision erhalten, wenn du buchst. Das ist das ganze Modell. Wir machen es nicht komplizierter.",
    "The constraint of six is the point. If we can only pick six, we have to be right. There's no filler, no \"also worth considering,\" no listicle padding. If it's on this site, it earned its place.":
      "Die Beschränkung auf sechs ist der Sinn der Sache. Wenn wir nur sechs wählen dürfen, müssen wir richtig liegen. Kein Füllmaterial, kein „auch eine Überlegung wert“, kein Listen-Geblähe. Was hier steht, hat sich seinen Platz verdient.",
    "On the affiliate relationship": "Zur Affiliate-Beziehung",
    "We're transparent about earning commission because we think it makes us more credible, not less. You should know how we make money. Commission rates don't sway our picks. We've dropped hotels that pay more once they stopped meeting our standards, and added hotels that pay less because they earned the spot.":
      "Wir gehen offen damit um, dass wir Provision verdienen, weil uns das glaubwürdiger macht, nicht weniger. Du solltest wissen, wie wir Geld verdienen. Provisionssätze beeinflussen unsere Auswahl nicht. Wir haben Hotels gestrichen, die mehr zahlen, sobald sie unseren Standards nicht mehr genügten, und Hotels aufgenommen, die weniger zahlen, weil sie sich den Platz verdient haben.",
    "If you book through our links, you pay exactly what you'd pay if you went to Booking.com directly. The commission comes from their margin, not yours.":
      "Wenn du über unsere Links buchst, zahlst du genau das, was du auch direkt bei Booking.com zahlen würdest. Die Provision stammt aus deren Marge, nicht aus deiner Tasche.",
    "What comes next": "Wie es weitergeht",
    "Right now: Tokyo, Paris, Bali. Six hotels each. We add cities slowly, only once we've done the research. We'd rather run three cities we've stayed in than fifteen we've skimmed.":
      "Aktuell: Tokio, Paris, Bali. Je sechs Hotels. Wir nehmen Städte langsam auf, erst wenn wir recherchiert haben. Lieber drei Städte, in denen wir übernachtet haben, als fünfzehn, die wir nur überflogen haben.",
    "If you have a suggestion, a correction, or you think we've missed something obvious, we want to hear it.":
      "Wenn du einen Vorschlag oder eine Korrektur hast oder findest, dass wir etwas Offensichtliches übersehen haben, wollen wir davon hören.",
    "Get in Touch": "Kontakt aufnehmen",
    "How We Pick — Wanderwise": "Wie wir auswählen — Wanderwise",
    "Our Process": "Unser Vorgehen",
    "Six hotels per city. The same five questions every time. A hotel that fails any one of them doesn't make the list, however good its PR.":
      "Sechs Hotels pro Stadt. Jedes Mal dieselben fünf Fragen. Ein Hotel, das an einer davon scheitert, kommt nicht auf die Liste – egal, wie gut seine PR ist.",
    "The stay test": "Der Übernachtungstest",
    "We vet every hotel in person. No press trips, no brand partnerships. We stay there, usually more than once and in more than one room category. We don't review a hotel we haven't slept in. That's the baseline.":
      "Wir prüfen jedes Hotel persönlich. Keine Pressereisen, keine Markenpartnerschaften. Wir übernachten dort, meist mehr als einmal und in mehr als einer Zimmerkategorie. Wir bewerten kein Hotel, in dem wir nicht geschlafen haben. Das ist die Grundvoraussetzung.",
    "The value equation": "Die Wertgleichung",
    "We judge every hotel against its price, not against a luxury scale. A $145 hotel that delivers $280 worth of experience passes. A $900 hotel that barely delivers $900 worth doesn't. That's why budget picks and palace hotels sit side by side here. Both cleared the same bar.":
      "Wir messen jedes Hotel an seinem Preis, nicht an einer Luxusskala. Ein 145-$-Hotel, das ein Erlebnis im Wert von 280 $ bietet, besteht. Ein 900-$-Hotel, das kaum 900 $ wert ist, nicht. Deshalb stehen hier Budget-Tipps und Palasthotels nebeneinander. Beide haben dieselbe Hürde genommen.",
    "The detail threshold": "Die Detailschwelle",
    "We check the things aggregate reviews miss: the mattress, the noise at 2am, the breakfast, the staff-to-guest ratio, the water pressure. Details like these decide whether a stay stays with you or just passes. A hotel can post perfect review scores and still fail here.":
      "Wir prüfen, was Sammelbewertungen übersehen: die Matratze, den Lärm um 2 Uhr nachts, das Frühstück, das Verhältnis von Personal zu Gästen, den Wasserdruck. Solche Details entscheiden, ob ein Aufenthalt in Erinnerung bleibt oder einfach vorübergeht. Ein Hotel kann perfekte Bewertungen haben und hier trotzdem durchfallen.",
    "The location test": "Der Lagetest",
    "Location matters more than amenities. A better pool or a Michelin-starred restaurant can't rescue a hotel in the wrong part of town. We list hotels that put the city within reach, not a beautiful room 40 minutes by train from anything worth seeing.":
      "Die Lage zählt mehr als die Ausstattung. Ein besserer Pool oder ein Sternerestaurant rettet kein Hotel im falschen Viertel. Wir listen Hotels, die die Stadt in Reichweite bringen – kein schönes Zimmer, das 40 Minuten mit der Bahn von allem Sehenswerten entfernt liegt.",
    "The return question": "Die Wiederkehr-Frage",
    "The last question cuts the most: would we book it again? A hotel can clear the first four and still miss here. This one catches what the others can't name, the feeling of a place where everything lands and the stay adds up to more than its rooms and its rates.":
      "Die letzte Frage trifft am tiefsten: Würden wir wieder buchen? Ein Hotel kann die ersten vier bestehen und hier dennoch scheitern. Diese Frage erfasst, was die anderen nicht benennen können – das Gefühl eines Ortes, an dem alles stimmt und der Aufenthalt mehr ergibt als seine Zimmer und seine Preise.",
    "Affiliate Disclosure": "Affiliate-Offenlegung",
    "Wanderwise earns a commission when you book a hotel through our links to Booking.com. That commission comes out of Booking.com's margin, not your bill. You pay the same price whether you book through us or go direct.":
      "Wanderwise erhält eine Provision, wenn du ein Hotel über unsere Links zu Booking.com buchst. Diese Provision stammt aus der Marge von Booking.com, nicht aus deiner Rechnung. Du zahlst denselben Preis, ob du über uns oder direkt buchst.",
    "Our affiliate relationship doesn't shape what we pick. We never add or drop a hotel for commercial reasons. If a hotel stops meeting our criteria, we remove it, commission or no commission.":
      "Unsere Affiliate-Beziehung beeinflusst unsere Auswahl nicht. Wir nehmen nie ein Hotel aus kommerziellen Gründen auf oder heraus. Erfüllt ein Hotel unsere Kriterien nicht mehr, entfernen wir es – Provision hin oder her.",
    "We disclose this relationship because we think transparency makes us more useful, not less.":
      "Wir legen diese Beziehung offen, weil Transparenz uns nützlicher macht, nicht weniger.",
  });
  Object.assign(L.fr, {
    "About — Wanderwise": "À propos — Wanderwise",
    "Our Story": "Notre histoire",
    "About<br><em>Wanderwise</em>": "À propos de<br><em>Wanderwise</em>",
    "We started this because every hotel site felt like it was working for someone other than you.":
      "Nous avons lancé ce projet parce que chaque site d'hôtels semblait travailler pour quelqu'un d'autre que vous.",
    "Booking platforms show you 10,000 results ranked by algorithm. Review sites average out the best and worst stays into a 7.8 that tells you almost nothing. Travel magazines push the same 20 luxury properties every year because those properties are buying the ads.":
      "Les plateformes de réservation vous montrent 10 000 résultats classés par algorithme. Les sites d'avis fondent les meilleurs et les pires séjours dans un 7,8 qui ne vous dit presque rien. Les magazines de voyage mettent en avant les mêmes 20 adresses de luxe chaque année, parce que ce sont elles qui achètent les publicités.",
    "None of them answer the question you came with: <em>where should I stay?</em>":
      "Aucun ne répond à la question qui vous amène : <em>où devrais-je loger ?</em>",
    "What we do differently": "Ce que nous faisons différemment",
    "We pick six hotels per city. That's the whole list. We explain each one in a sentence, show you the price, and link you to Booking.com, where we earn a small commission if you book. That's the entire model. We won't complicate it.":
      "Nous choisissons six hôtels par ville. C'est toute la liste. Nous expliquons chacun en une phrase, vous montrons le prix et vous renvoyons vers Booking.com, où nous touchons une petite commission si vous réservez. C'est tout le modèle. Nous ne le compliquerons pas.",
    "The constraint of six is the point. If we can only pick six, we have to be right. There's no filler, no \"also worth considering,\" no listicle padding. If it's on this site, it earned its place.":
      "La contrainte des six, c'est tout l'enjeu. Si nous ne pouvons en choisir que six, nous devons avoir raison. Pas de remplissage, pas de « à considérer aussi », pas de bourrage de liste. Si c'est sur ce site, c'est que ça a mérité sa place.",
    "On the affiliate relationship": "Sur la relation d'affiliation",
    "We're transparent about earning commission because we think it makes us more credible, not less. You should know how we make money. Commission rates don't sway our picks. We've dropped hotels that pay more once they stopped meeting our standards, and added hotels that pay less because they earned the spot.":
      "Nous sommes transparents sur le fait de toucher une commission, parce que cela nous rend plus crédibles, pas moins. Vous devez savoir comment nous gagnons notre vie. Les taux de commission n'influencent pas nos choix. Nous avons retiré des hôtels qui payaient davantage dès qu'ils ne répondaient plus à nos critères, et ajouté des hôtels qui payent moins parce qu'ils ont mérité leur place.",
    "If you book through our links, you pay exactly what you'd pay if you went to Booking.com directly. The commission comes from their margin, not yours.":
      "Si vous réservez via nos liens, vous payez exactement ce que vous paieriez en allant directement sur Booking.com. La commission provient de leur marge, pas de la vôtre.",
    "What comes next": "Et ensuite",
    "Right now: Tokyo, Paris, Bali. Six hotels each. We add cities slowly, only once we've done the research. We'd rather run three cities we've stayed in than fifteen we've skimmed.":
      "Pour l'instant : Tokyo, Paris, Bali. Six hôtels chacune. Nous ajoutons des villes lentement, seulement après avoir fait nos recherches. Nous préférons trois villes où nous avons séjourné à quinze que nous avons survolées.",
    "If you have a suggestion, a correction, or you think we've missed something obvious, we want to hear it.":
      "Si vous avez une suggestion, une correction, ou si vous pensez que nous avons manqué une évidence, nous voulons l'entendre.",
    "Get in Touch": "Nous contacter",
    "How We Pick — Wanderwise": "Comment nous choisissons — Wanderwise",
    "Our Process": "Notre méthode",
    "Six hotels per city. The same five questions every time. A hotel that fails any one of them doesn't make the list, however good its PR.":
      "Six hôtels par ville. Les mêmes cinq questions à chaque fois. Un hôtel qui échoue à l'une d'elles n'entre pas dans la liste, aussi bonne soit sa communication.",
    "The stay test": "Le test du séjour",
    "We vet every hotel in person. No press trips, no brand partnerships. We stay there, usually more than once and in more than one room category. We don't review a hotel we haven't slept in. That's the baseline.":
      "Nous évaluons chaque hôtel en personne. Pas de voyages de presse, pas de partenariats de marque. Nous y séjournons, généralement plus d'une fois et dans plus d'une catégorie de chambre. Nous ne jugeons pas un hôtel où nous n'avons pas dormi. C'est la base.",
    "The value equation": "L'équation de la valeur",
    "We judge every hotel against its price, not against a luxury scale. A $145 hotel that delivers $280 worth of experience passes. A $900 hotel that barely delivers $900 worth doesn't. That's why budget picks and palace hotels sit side by side here. Both cleared the same bar.":
      "Nous jugeons chaque hôtel par rapport à son prix, pas à une échelle de luxe. Un hôtel à 145 $ qui offre 280 $ d'expérience est retenu. Un hôtel à 900 $ qui en offre à peine 900 ne l'est pas. C'est pourquoi adresses économiques et palaces se côtoient ici. Tous ont franchi la même barre.",
    "The detail threshold": "Le seuil du détail",
    "We check the things aggregate reviews miss: the mattress, the noise at 2am, the breakfast, the staff-to-guest ratio, the water pressure. Details like these decide whether a stay stays with you or just passes. A hotel can post perfect review scores and still fail here.":
      "Nous vérifions ce que les avis agrégés ratent : le matelas, le bruit à 2 h du matin, le petit-déjeuner, le ratio personnel-clients, la pression de l'eau. Ces détails décident si un séjour vous marque ou passe sans laisser de trace. Un hôtel peut afficher des notes parfaites et échouer ici.",
    "The location test": "Le test de l'emplacement",
    "Location matters more than amenities. A better pool or a Michelin-starred restaurant can't rescue a hotel in the wrong part of town. We list hotels that put the city within reach, not a beautiful room 40 minutes by train from anything worth seeing.":
      "L'emplacement compte plus que les équipements. Une plus belle piscine ou un restaurant étoilé ne sauvent pas un hôtel mal situé. Nous référençons des hôtels qui mettent la ville à portée, pas une belle chambre à 40 minutes de train de tout ce qui vaut le détour.",
    "The return question": "La question du retour",
    "The last question cuts the most: would we book it again? A hotel can clear the first four and still miss here. This one catches what the others can't name, the feeling of a place where everything lands and the stay adds up to more than its rooms and its rates.":
      "La dernière question est la plus tranchante : y retournerions-nous ? Un hôtel peut passer les quatre premières et échouer ici. Celle-ci saisit ce que les autres ne savent pas nommer : le sentiment d'un lieu où tout tombe juste et où le séjour vaut plus que ses chambres et ses tarifs.",
    "Affiliate Disclosure": "Transparence sur l'affiliation",
    "Wanderwise earns a commission when you book a hotel through our links to Booking.com. That commission comes out of Booking.com's margin, not your bill. You pay the same price whether you book through us or go direct.":
      "Wanderwise touche une commission lorsque vous réservez un hôtel via nos liens vers Booking.com. Cette commission provient de la marge de Booking.com, pas de votre facture. Vous payez le même prix que vous réserviez via nous ou en direct.",
    "Our affiliate relationship doesn't shape what we pick. We never add or drop a hotel for commercial reasons. If a hotel stops meeting our criteria, we remove it, commission or no commission.":
      "Notre relation d'affiliation ne façonne pas nos choix. Nous n'ajoutons ni ne retirons jamais un hôtel pour des raisons commerciales. Si un hôtel cesse de répondre à nos critères, nous le retirons, commission ou pas.",
    "We disclose this relationship because we think transparency makes us more useful, not less.":
      "Nous divulguons cette relation parce que la transparence nous rend plus utiles, pas moins.",
  });
  Object.assign(L.es, {
    "About — Wanderwise": "Acerca de — Wanderwise",
    "Our Story": "Nuestra historia",
    "About<br><em>Wanderwise</em>": "Acerca de<br><em>Wanderwise</em>",
    "We started this because every hotel site felt like it was working for someone other than you.":
      "Empezamos esto porque cada web de hoteles parecía trabajar para alguien que no eras tú.",
    "Booking platforms show you 10,000 results ranked by algorithm. Review sites average out the best and worst stays into a 7.8 that tells you almost nothing. Travel magazines push the same 20 luxury properties every year because those properties are buying the ads.":
      "Las plataformas de reservas te muestran 10.000 resultados ordenados por un algoritmo. Las webs de reseñas promedian las mejores y peores estancias en un 7,8 que no te dice casi nada. Las revistas de viajes promocionan los mismos 20 alojamientos de lujo cada año porque son ellos quienes pagan los anuncios.",
    "None of them answer the question you came with: <em>where should I stay?</em>":
      "Ninguna responde la pregunta con la que llegaste: <em>¿dónde debería alojarme?</em>",
    "What we do differently": "Qué hacemos de otra manera",
    "We pick six hotels per city. That's the whole list. We explain each one in a sentence, show you the price, and link you to Booking.com, where we earn a small commission if you book. That's the entire model. We won't complicate it.":
      "Elegimos seis hoteles por ciudad. Esa es toda la lista. Explicamos cada uno en una frase, te mostramos el precio y te enlazamos a Booking.com, donde ganamos una pequeña comisión si reservas. Ese es todo el modelo. No lo complicaremos.",
    "The constraint of six is the point. If we can only pick six, we have to be right. There's no filler, no \"also worth considering,\" no listicle padding. If it's on this site, it earned its place.":
      "La restricción de seis es justo el punto. Si solo podemos elegir seis, tenemos que acertar. Sin relleno, sin «también vale la pena considerar», sin paja de listicle. Si está en este sitio, se ganó su lugar.",
    "On the affiliate relationship": "Sobre la relación de afiliación",
    "We're transparent about earning commission because we think it makes us more credible, not less. You should know how we make money. Commission rates don't sway our picks. We've dropped hotels that pay more once they stopped meeting our standards, and added hotels that pay less because they earned the spot.":
      "Somos transparentes sobre que ganamos comisión porque creemos que nos hace más creíbles, no menos. Debes saber cómo ganamos dinero. Las tarifas de comisión no influyen en nuestras elecciones. Hemos retirado hoteles que pagan más en cuanto dejaron de cumplir nuestros estándares, y añadido hoteles que pagan menos porque se ganaron el puesto.",
    "If you book through our links, you pay exactly what you'd pay if you went to Booking.com directly. The commission comes from their margin, not yours.":
      "Si reservas a través de nuestros enlaces, pagas exactamente lo que pagarías yendo directo a Booking.com. La comisión sale de su margen, no del tuyo.",
    "What comes next": "Qué viene después",
    "Right now: Tokyo, Paris, Bali. Six hotels each. We add cities slowly, only once we've done the research. We'd rather run three cities we've stayed in than fifteen we've skimmed.":
      "Ahora mismo: Tokio, París, Bali. Seis hoteles cada una. Añadimos ciudades despacio, solo cuando hemos hecho la investigación. Preferimos tres ciudades en las que nos hemos alojado a quince que hemos ojeado.",
    "If you have a suggestion, a correction, or you think we've missed something obvious, we want to hear it.":
      "Si tienes una sugerencia, una corrección, o crees que se nos ha escapado algo evidente, queremos oírlo.",
    "Get in Touch": "Ponte en contacto",
    "How We Pick — Wanderwise": "Cómo elegimos — Wanderwise",
    "Our Process": "Nuestro proceso",
    "Six hotels per city. The same five questions every time. A hotel that fails any one of them doesn't make the list, however good its PR.":
      "Seis hoteles por ciudad. Las mismas cinco preguntas siempre. Un hotel que falle en cualquiera de ellas no entra en la lista, por buena que sea su publicidad.",
    "The stay test": "La prueba de la estancia",
    "We vet every hotel in person. No press trips, no brand partnerships. We stay there, usually more than once and in more than one room category. We don't review a hotel we haven't slept in. That's the baseline.":
      "Evaluamos cada hotel en persona. Sin viajes de prensa, sin acuerdos de marca. Nos alojamos allí, normalmente más de una vez y en más de una categoría de habitación. No reseñamos un hotel en el que no hemos dormido. Ese es el mínimo.",
    "The value equation": "La ecuación del valor",
    "We judge every hotel against its price, not against a luxury scale. A $145 hotel that delivers $280 worth of experience passes. A $900 hotel that barely delivers $900 worth doesn't. That's why budget picks and palace hotels sit side by side here. Both cleared the same bar.":
      "Juzgamos cada hotel frente a su precio, no frente a una escala de lujo. Un hotel de 145 $ que ofrece una experiencia de 280 $ pasa. Un hotel de 900 $ que apenas ofrece 900 no. Por eso aquí conviven opciones económicas y hoteles palacio. Ambos superaron el mismo listón.",
    "The detail threshold": "El umbral del detalle",
    "We check the things aggregate reviews miss: the mattress, the noise at 2am, the breakfast, the staff-to-guest ratio, the water pressure. Details like these decide whether a stay stays with you or just passes. A hotel can post perfect review scores and still fail here.":
      "Comprobamos lo que las reseñas agregadas pasan por alto: el colchón, el ruido a las 2 de la madrugada, el desayuno, la proporción de personal por huésped, la presión del agua. Detalles así deciden si una estancia se te queda dentro o solo pasa. Un hotel puede tener puntuaciones perfectas y aun así suspender aquí.",
    "The location test": "La prueba de la ubicación",
    "Location matters more than amenities. A better pool or a Michelin-starred restaurant can't rescue a hotel in the wrong part of town. We list hotels that put the city within reach, not a beautiful room 40 minutes by train from anything worth seeing.":
      "La ubicación importa más que los servicios. Una mejor piscina o un restaurante con estrella Michelin no salvan a un hotel en la zona equivocada. Listamos hoteles que ponen la ciudad a tu alcance, no una habitación preciosa a 40 minutos en tren de cualquier cosa que merezca la pena.",
    "The return question": "La pregunta del regreso",
    "The last question cuts the most: would we book it again? A hotel can clear the first four and still miss here. This one catches what the others can't name, the feeling of a place where everything lands and the stay adds up to more than its rooms and its rates.":
      "La última pregunta es la que más corta: ¿volveríamos a reservarlo? Un hotel puede pasar las cuatro primeras y fallar aquí. Esta capta lo que las demás no saben nombrar: la sensación de un lugar donde todo encaja y la estancia suma más que sus habitaciones y sus tarifas.",
    "Affiliate Disclosure": "Divulgación de afiliación",
    "Wanderwise earns a commission when you book a hotel through our links to Booking.com. That commission comes out of Booking.com's margin, not your bill. You pay the same price whether you book through us or go direct.":
      "Wanderwise gana una comisión cuando reservas un hotel a través de nuestros enlaces a Booking.com. Esa comisión sale del margen de Booking.com, no de tu factura. Pagas el mismo precio reserves con nosotros o directamente.",
    "Our affiliate relationship doesn't shape what we pick. We never add or drop a hotel for commercial reasons. If a hotel stops meeting our criteria, we remove it, commission or no commission.":
      "Nuestra relación de afiliación no determina lo que elegimos. Nunca añadimos ni quitamos un hotel por motivos comerciales. Si un hotel deja de cumplir nuestros criterios, lo retiramos, haya comisión o no.",
    "We disclose this relationship because we think transparency makes us more useful, not less.":
      "Divulgamos esta relación porque creemos que la transparencia nos hace más útiles, no menos.",
  });
  Object.assign(L.it, {
    "About — Wanderwise": "Chi siamo — Wanderwise",
    "Our Story": "La nostra storia",
    "About<br><em>Wanderwise</em>": "Chi è<br><em>Wanderwise</em>",
    "We started this because every hotel site felt like it was working for someone other than you.":
      "Abbiamo iniziato perché ogni sito di hotel sembrava lavorare per qualcun altro e non per te.",
    "Booking platforms show you 10,000 results ranked by algorithm. Review sites average out the best and worst stays into a 7.8 that tells you almost nothing. Travel magazines push the same 20 luxury properties every year because those properties are buying the ads.":
      "Le piattaforme di prenotazione ti mostrano 10.000 risultati ordinati da un algoritmo. I siti di recensioni mediano i soggiorni migliori e peggiori in un 7,8 che non ti dice quasi nulla. Le riviste di viaggio spingono ogni anno le stesse 20 strutture di lusso, perché sono quelle che comprano la pubblicità.",
    "None of them answer the question you came with: <em>where should I stay?</em>":
      "Nessuno risponde alla domanda con cui sei arrivato: <em>dove dovrei alloggiare?</em>",
    "What we do differently": "Cosa facciamo di diverso",
    "We pick six hotels per city. That's the whole list. We explain each one in a sentence, show you the price, and link you to Booking.com, where we earn a small commission if you book. That's the entire model. We won't complicate it.":
      "Scegliamo sei hotel per città. È tutta qui la lista. Spieghiamo ciascuno in una frase, ti mostriamo il prezzo e ti rimandiamo a Booking.com, dove guadagniamo una piccola commissione se prenoti. È tutto il modello. Non lo complicheremo.",
    "The constraint of six is the point. If we can only pick six, we have to be right. There's no filler, no \"also worth considering,\" no listicle padding. If it's on this site, it earned its place.":
      "Il vincolo dei sei è il punto. Se possiamo sceglierne solo sei, dobbiamo avere ragione. Niente riempitivi, niente «da considerare anche», niente listone gonfiato. Se è su questo sito, si è guadagnato il posto.",
    "On the affiliate relationship": "Sul rapporto di affiliazione",
    "We're transparent about earning commission because we think it makes us more credible, not less. You should know how we make money. Commission rates don't sway our picks. We've dropped hotels that pay more once they stopped meeting our standards, and added hotels that pay less because they earned the spot.":
      "Siamo trasparenti sul fatto di guadagnare una commissione, perché pensiamo ci renda più credibili, non meno. Devi sapere come guadagniamo. I tassi di commissione non condizionano le nostre scelte. Abbiamo eliminato hotel che pagavano di più quando hanno smesso di soddisfare i nostri standard e aggiunto hotel che pagano meno perché si sono guadagnati il posto.",
    "If you book through our links, you pay exactly what you'd pay if you went to Booking.com directly. The commission comes from their margin, not yours.":
      "Se prenoti tramite i nostri link, paghi esattamente quanto pagheresti andando direttamente su Booking.com. La commissione esce dal loro margine, non dal tuo.",
    "What comes next": "Cosa viene dopo",
    "Right now: Tokyo, Paris, Bali. Six hotels each. We add cities slowly, only once we've done the research. We'd rather run three cities we've stayed in than fifteen we've skimmed.":
      "Per ora: Tokyo, Parigi, Bali. Sei hotel ciascuna. Aggiungiamo città lentamente, solo dopo aver fatto le ricerche. Preferiamo tre città in cui abbiamo soggiornato a quindici che abbiamo solo sfiorato.",
    "If you have a suggestion, a correction, or you think we've missed something obvious, we want to hear it.":
      "Se hai un suggerimento, una correzione o pensi che ci sia sfuggito qualcosa di ovvio, vogliamo saperlo.",
    "Get in Touch": "Mettiti in contatto",
    "How We Pick — Wanderwise": "Come scegliamo — Wanderwise",
    "Our Process": "Il nostro metodo",
    "Six hotels per city. The same five questions every time. A hotel that fails any one of them doesn't make the list, however good its PR.":
      "Sei hotel per città. Le stesse cinque domande ogni volta. Un hotel che ne fallisce anche solo una non entra nella lista, per quanto buona sia la sua comunicazione.",
    "The stay test": "Il test del soggiorno",
    "We vet every hotel in person. No press trips, no brand partnerships. We stay there, usually more than once and in more than one room category. We don't review a hotel we haven't slept in. That's the baseline.":
      "Valutiamo ogni hotel di persona. Niente press trip, niente partnership di marca. Ci soggiorniamo, di solito più di una volta e in più di una categoria di camera. Non recensiamo un hotel in cui non abbiamo dormito. Questa è la base.",
    "The value equation": "L'equazione del valore",
    "We judge every hotel against its price, not against a luxury scale. A $145 hotel that delivers $280 worth of experience passes. A $900 hotel that barely delivers $900 worth doesn't. That's why budget picks and palace hotels sit side by side here. Both cleared the same bar.":
      "Giudichiamo ogni hotel rispetto al suo prezzo, non a una scala di lusso. Un hotel da 145 $ che offre un'esperienza da 280 $ passa. Uno da 900 $ che ne offre a malapena 900 no. Per questo qui convivono scelte economiche e hotel di lusso. Entrambi hanno superato la stessa asticella.",
    "The detail threshold": "La soglia del dettaglio",
    "We check the things aggregate reviews miss: the mattress, the noise at 2am, the breakfast, the staff-to-guest ratio, the water pressure. Details like these decide whether a stay stays with you or just passes. A hotel can post perfect review scores and still fail here.":
      "Controlliamo ciò che le recensioni aggregate ignorano: il materasso, il rumore alle 2 di notte, la colazione, il rapporto personale-ospiti, la pressione dell'acqua. Dettagli così decidono se un soggiorno ti resta dentro o passa e basta. Un hotel può avere punteggi perfetti e bocciare comunque qui.",
    "The location test": "Il test della posizione",
    "Location matters more than amenities. A better pool or a Michelin-starred restaurant can't rescue a hotel in the wrong part of town. We list hotels that put the city within reach, not a beautiful room 40 minutes by train from anything worth seeing.":
      "La posizione conta più dei servizi. Una piscina migliore o un ristorante stellato non salvano un hotel nel quartiere sbagliato. Elenchiamo hotel che mettono la città a portata di mano, non una bella camera a 40 minuti di treno da qualsiasi cosa valga la pena vedere.",
    "The return question": "La domanda del ritorno",
    "The last question cuts the most: would we book it again? A hotel can clear the first four and still miss here. This one catches what the others can't name, the feeling of a place where everything lands and the stay adds up to more than its rooms and its rates.":
      "L'ultima domanda è quella che taglia di più: lo prenoteremmo di nuovo? Un hotel può superare le prime quattro e mancare qui. Questa coglie ciò che le altre non sanno nominare: la sensazione di un luogo in cui tutto funziona e il soggiorno vale più delle sue camere e delle sue tariffe.",
    "Affiliate Disclosure": "Informativa sull'affiliazione",
    "Wanderwise earns a commission when you book a hotel through our links to Booking.com. That commission comes out of Booking.com's margin, not your bill. You pay the same price whether you book through us or go direct.":
      "Wanderwise guadagna una commissione quando prenoti un hotel tramite i nostri link a Booking.com. Quella commissione esce dal margine di Booking.com, non dal tuo conto. Paghi lo stesso prezzo sia che prenoti tramite noi sia che vada diretto.",
    "Our affiliate relationship doesn't shape what we pick. We never add or drop a hotel for commercial reasons. If a hotel stops meeting our criteria, we remove it, commission or no commission.":
      "Il nostro rapporto di affiliazione non plasma le nostre scelte. Non aggiungiamo né togliamo mai un hotel per motivi commerciali. Se un hotel smette di soddisfare i nostri criteri, lo rimuoviamo, commissione o no.",
    "We disclose this relationship because we think transparency makes us more useful, not less.":
      "Divulghiamo questo rapporto perché pensiamo che la trasparenza ci renda più utili, non meno.",
  });
  Object.assign(L.ja, {
    "About — Wanderwise": "私たちについて — Wanderwise",
    "Our Story": "私たちの物語",
    "About<br><em>Wanderwise</em>": "<em>Wanderwise</em><br>について",
    "We started this because every hotel site felt like it was working for someone other than you.":
      "どのホテルサイトも、あなた以外の誰かのために動いているように感じられた——だから私たちはこれを始めました。",
    "Booking platforms show you 10,000 results ranked by algorithm. Review sites average out the best and worst stays into a 7.8 that tells you almost nothing. Travel magazines push the same 20 luxury properties every year because those properties are buying the ads.":
      "予約プラットフォームはアルゴリズムで並べた1万件の結果を見せます。レビューサイトは最高と最低の滞在をならして、ほとんど何も伝えない7.8という数字にします。旅行雑誌は毎年同じ20軒の高級ホテルを推します——その物件が広告を買っているからです。",
    "None of them answer the question you came with: <em>where should I stay?</em>":
      "どれも、あなたが抱えてきた問いには答えてくれません——<em>どこに泊まればいい？</em>",
    "What we do differently": "私たちが違うところ",
    "We pick six hotels per city. That's the whole list. We explain each one in a sentence, show you the price, and link you to Booking.com, where we earn a small commission if you book. That's the entire model. We won't complicate it.":
      "私たちは都市ごとに6軒を選びます。それがリストのすべてです。各軒を一文で説明し、価格を示し、Booking.com へリンクします。予約があれば、そこで少額の手数料を得ます。モデルはそれだけ。複雑にはしません。",
    "The constraint of six is the point. If we can only pick six, we have to be right. There's no filler, no \"also worth considering,\" no listicle padding. If it's on this site, it earned its place.":
      "6軒という制約こそが肝心です。6軒しか選べないなら、外すわけにはいきません。水増しも、「こちらも一応」も、リスト記事のかさ増しもありません。このサイトに載っているなら、その場所を勝ち取ったということです。",
    "On the affiliate relationship": "アフィリエイトの関係について",
    "We're transparent about earning commission because we think it makes us more credible, not less. You should know how we make money. Commission rates don't sway our picks. We've dropped hotels that pay more once they stopped meeting our standards, and added hotels that pay less because they earned the spot.":
      "手数料を得ていることをはっきり示すのは、それが私たちの信頼性を下げるどころか高めると考えるからです。私たちがどう収益を得ているかは、知っていただくべきことです。手数料率が選定を左右することはありません。基準を満たさなくなれば、より多く支払うホテルでも外しますし、ふさわしければ、支払いが少ないホテルでも加えます。",
    "If you book through our links, you pay exactly what you'd pay if you went to Booking.com directly. The commission comes from their margin, not yours.":
      "当サイトのリンク経由で予約しても、Booking.com に直接行った場合とまったく同じ金額です。手数料は先方の利益から出るもので、あなたの負担ではありません。",
    "What comes next": "これからのこと",
    "Right now: Tokyo, Paris, Bali. Six hotels each. We add cities slowly, only once we've done the research. We'd rather run three cities we've stayed in than fifteen we've skimmed.":
      "いまは東京、パリ、バリ。それぞれ6軒です。都市はゆっくりと、調査を終えてからだけ追加します。ざっと見た15都市より、実際に泊まった3都市のほうがいいと考えています。",
    "If you have a suggestion, a correction, or you think we've missed something obvious, we want to hear it.":
      "ご提案や訂正、あるいは明らかな見落としがあるとお感じなら、ぜひお聞かせください。",
    "Get in Touch": "お問い合わせ",
    "How We Pick — Wanderwise": "選び方 — Wanderwise",
    "Our Process": "私たちのプロセス",
    "Six hotels per city. The same five questions every time. A hotel that fails any one of them doesn't make the list, however good its PR.":
      "都市ごとに6軒。毎回、同じ5つの問い。どれか一つでも満たさないホテルは、どれほど宣伝が上手でもリストに載りません。",
    "The stay test": "宿泊テスト",
    "We vet every hotel in person. No press trips, no brand partnerships. We stay there, usually more than once and in more than one room category. We don't review a hotel we haven't slept in. That's the baseline.":
      "私たちはすべてのホテルを自分の足で確かめます。プレスツアーも、ブランドとの提携もありません。実際に泊まり、たいていは複数回、複数の客室タイプで。泊まっていないホテルは評価しません。それが大前提です。",
    "The value equation": "価値の方程式",
    "We judge every hotel against its price, not against a luxury scale. A $145 hotel that delivers $280 worth of experience passes. A $900 hotel that barely delivers $900 worth doesn't. That's why budget picks and palace hotels sit side by side here. Both cleared the same bar.":
      "私たちは各ホテルを、豪華さの尺度ではなく価格に照らして評価します。145ドルで280ドル分の体験を提供するホテルは合格。900ドルでかろうじて900ドル分のホテルは不合格です。だからこそ、ここでは手頃な宿と高級ホテルが並びます。どちらも同じハードルを越えたのです。",
    "The detail threshold": "ディテールの基準",
    "We check the things aggregate reviews miss: the mattress, the noise at 2am, the breakfast, the staff-to-guest ratio, the water pressure. Details like these decide whether a stay stays with you or just passes. A hotel can post perfect review scores and still fail here.":
      "集計レビューが見落とすものを確かめます。マットレス、午前2時の物音、朝食、スタッフと客の比率、水圧。こうした細部が、滞在が心に残るか、ただ過ぎ去るかを決めます。完璧な評価点を掲げるホテルでも、ここで落ちることがあります。",
    "The location test": "立地テスト",
    "Location matters more than amenities. A better pool or a Michelin-starred restaurant can't rescue a hotel in the wrong part of town. We list hotels that put the city within reach, not a beautiful room 40 minutes by train from anything worth seeing.":
      "立地は設備より重要です。より良いプールやミシュランの星付きレストランも、悪い立地のホテルは救えません。私たちが載せるのは街を手の届く場所にするホテルであって、見どころから電車で40分の美しい客室ではありません。",
    "The return question": "また来るかという問い",
    "The last question cuts the most: would we book it again? A hotel can clear the first four and still miss here. This one catches what the others can't name, the feeling of a place where everything lands and the stay adds up to more than its rooms and its rates.":
      "最後の問いがいちばん鋭い——また予約するか？ 最初の4つを越えても、ここで落ちるホテルはあります。この問いは、ほかの問いが名づけられないものを捉えます。すべてが噛み合い、滞在が客室や料金の総和以上になる場所の感覚です。",
    "Affiliate Disclosure": "アフィリエイトの開示",
    "Wanderwise earns a commission when you book a hotel through our links to Booking.com. That commission comes out of Booking.com's margin, not your bill. You pay the same price whether you book through us or go direct.":
      "Wanderwise は、Booking.com へのリンク経由でホテルを予約されると手数料を得ます。その手数料は Booking.com の利益から出るもので、あなたの請求額からではありません。当サイト経由でも直接でも、お支払いは同じ金額です。",
    "Our affiliate relationship doesn't shape what we pick. We never add or drop a hotel for commercial reasons. If a hotel stops meeting our criteria, we remove it, commission or no commission.":
      "アフィリエイトの関係が私たちの選定を左右することはありません。商業的な理由でホテルを加えたり外したりすることは決してありません。基準を満たさなくなれば、手数料の有無にかかわらず外します。",
    "We disclose this relationship because we think transparency makes us more useful, not less.":
      "この関係を開示するのは、透明性が私たちの有用性を下げるのではなく高めると考えるからです。",
  });

  // ════════ Utility pages 1/2: Disclosure · Contact · Help · Careers ════════
  Object.assign(L.de, {
    "Affiliate Disclosure — Wanderwise": "Affiliate-Offenlegung — Wanderwise",
    "Transparency": "Transparenz",
    "Affiliate <em>Disclosure</em>": "Affiliate-<em>Offenlegung</em>",
    "We'd rather over-explain this than have you wonder. Here is exactly how Wanderwise earns — and what it does, and doesn't, change.":
      "Lieber erklären wir es zu ausführlich, als dich im Unklaren zu lassen. Hier steht genau, wie Wanderwise verdient – und was das ändert und was nicht.",
    "No paid placement, ever": "Niemals bezahlte Platzierung",
    "How we make money": "Wie wir Geld verdienen",
    "Wanderwise participates in affiliate programs, including <em>Booking.com</em> and <em>Travelpayouts</em>. When you click through and book a hotel or flight, the partner pays us a commission. That's our only revenue. There are no banner ads and no sponsored listings.":
      "Wanderwise nimmt an Affiliate-Programmen teil, unter anderem von <em>Booking.com</em> und <em>Travelpayouts</em>. Wenn du durchklickst und ein Hotel oder einen Flug buchst, zahlt uns der Partner eine Provision. Das ist unsere einzige Einnahmequelle. Es gibt keine Bannerwerbung und keine gesponserten Einträge.",
    "What you pay": "Was du zahlst",
    "Nothing extra — ever. The commission comes out of the partner's margin, not your bill. You pay exactly the same price booking through our link as you would going to the partner directly.":
      "Nie etwas extra. Die Provision stammt aus der Marge des Partners, nicht aus deiner Rechnung. Über unseren Link zahlst du genau denselben Preis wie direkt beim Partner.",
    "How it affects our picks": "Wie es unsere Auswahl beeinflusst",
    "It doesn't. Commission rates never decide what we feature. We've dropped hotels that paid more once they stopped meeting our standards, and added ones that pay less because they earned the spot. The editorial list answers to readers, not to revenue. You can read the exact criteria on <a href=\"howwepick.html\">How We Pick</a>.":
      "Gar nicht. Provisionssätze entscheiden nie darüber, was wir aufnehmen. Wir haben Hotels gestrichen, die mehr zahlten, sobald sie unseren Standards nicht mehr genügten, und solche aufgenommen, die weniger zahlen, weil sie sich den Platz verdient haben. Die redaktionelle Liste richtet sich nach den Lesern, nicht nach dem Umsatz. Die genauen Kriterien findest du unter <a href=\"howwepick.html\">Wie wir auswählen</a>.",
    "Why we disclose it": "Warum wir es offenlegen",
    "Because you deserve to know how a site you're trusting stays in business — and because being upfront makes us more credible, not less. If a link on Wanderwise can earn us a commission, assume it does.":
      "Weil du wissen solltest, wie eine Seite, der du vertraust, sich finanziert – und weil Offenheit uns glaubwürdiger macht, nicht weniger. Wenn ein Link auf Wanderwise uns eine Provision bringen kann, geh davon aus, dass er es tut.",
    "“The editorial list answers to readers, not to revenue.”": "„Die redaktionelle Liste richtet sich nach den Lesern, nicht nach dem Umsatz.“",
    "The one rule we never bend": "Die eine Regel, von der wir nie abweichen",
    "Want the full picture?": "Willst du das ganze Bild?",
    "See the criteria every hotel has to clear before it makes a list.":
      "Sieh dir die Kriterien an, die jedes Hotel erfüllen muss, bevor es auf eine Liste kommt.",
    "Contact — Wanderwise": "Kontakt — Wanderwise",
    "Get in <em>touch</em>": "Nimm <em>Kontakt</em> auf",
    "Questions, corrections, or a hotel you think we've missed — we read everything. Pick the right inbox, or send the form straight over.":
      "Fragen, Korrekturen oder ein Hotel, das wir übersehen haben – wir lesen alles. Wähle das richtige Postfach oder schick einfach das Formular ab.",
    "General": "Allgemein",
    "Hoteliers": "Hoteliers",
    "Questions, feedback, suggestions, corrections.": "Fragen, Feedback, Vorschläge, Korrekturen.",
    "Interviews, quotes, brand assets and fact-checks.": "Interviews, Zitate, Markenmaterial und Faktenchecks.",
    "Get your property considered for a city list.": "Bring dein Haus für eine Städteliste ins Gespräch.",
    "Send a message": "Eine Nachricht senden",
    "Prefer a form? Fill this in and it'll open a pre-filled email in your mail app.":
      "Lieber ein Formular? Fülle es aus, und es öffnet eine vorausgefüllte E-Mail in deinem Mailprogramm.",
    "Name": "Name",
    "Subject": "Betreff",
    "Message": "Nachricht",
    "Your name": "Dein Name",
    "What's this about?": "Worum geht es?",
    "Tell us what's on your mind.": "Sag uns, was dich beschäftigt.",
    "Send message": "Nachricht senden",
    "Help Centre — Wanderwise": "Hilfe-Center — Wanderwise",
    "How can we help?": "Wie können wir helfen?",
    "The questions we get asked most. If yours isn't here, we're one email away.":
      "Die häufigsten Fragen. Ist deine nicht dabei, sind wir nur eine E-Mail entfernt.",
    "Pricing & commission": "Preise & Provision",
    "Booking": "Buchung",
    "Accounts": "Konten",
    "Your data": "Deine Daten",
    "Does Wanderwise cost anything?": "Kostet Wanderwise etwas?",
    "No. Wanderwise is completely free to use. We earn a commission from our booking partners when you book through our links, which costs you nothing extra.":
      "Nein. Wanderwise ist völlig kostenlos. Wir erhalten von unseren Buchungspartnern eine Provision, wenn du über unsere Links buchst – das kostet dich nichts extra.",
    "Do I book flights and hotels on Wanderwise?": "Buche ich Flüge und Hotels auf Wanderwise?",
    "Not directly. We show you real prices and the best options, then hand you off to the partner — Booking.com for hotels, or the airline / agency for flights — to complete the booking securely on their site.":
      "Nicht direkt. Wir zeigen dir echte Preise und die besten Optionen und leiten dich dann an den Partner weiter – Booking.com für Hotels oder die Airline/Agentur für Flüge –, um die Buchung sicher auf deren Seite abzuschließen.",
    "Are the prices you show real?": "Sind die angezeigten Preise echt?",
    "Yes. Flight prices come from live search and reflect what was available the moment you looked. Prices and seats change constantly, so the final figure is always confirmed by the partner at checkout.":
      "Ja. Flugpreise stammen aus der Live-Suche und zeigen, was im Moment deiner Suche verfügbar war. Preise und Plätze ändern sich ständig, daher wird der endgültige Betrag immer vom Partner an der Kasse bestätigt.",
    "How do you make money if it's free for me?": "Wie verdient ihr Geld, wenn es für mich kostenlos ist?",
    "When you book through one of our links, the partner pays us a commission out of their own margin. You pay exactly what you would pay going to them directly. We never add a markup.":
      "Wenn du über einen unserer Links buchst, zahlt uns der Partner eine Provision aus seiner eigenen Marge. Du zahlst genau das, was du auch direkt bei ihm zahlen würdest. Wir schlagen nie etwas auf.",
    "Crucially, commission rates do not influence our hotel picks. We've dropped properties that paid more once they stopped meeting our standards.":
      "Entscheidend: Provisionssätze beeinflussen unsere Hotelauswahl nicht. Wir haben Häuser gestrichen, die mehr zahlten, sobald sie unseren Standards nicht mehr genügten.",
    "How do you choose which hotels to feature?": "Wie wählt ihr aus, welche Hotels ihr zeigt?",
    "We pick a short list per city and vet each one against the same fixed criteria. The full process is on our <a href=\"howwepick.html\">How We Pick</a> page.":
      "Wir wählen pro Stadt eine kurze Liste und prüfen jedes Haus anhand derselben festen Kriterien. Den ganzen Ablauf findest du auf unserer Seite <a href=\"howwepick.html\">Wie wir auswählen</a>.",
    "Do I need an account?": "Brauche ich ein Konto?",
    "No account is needed to search or book. Creating one lets you save favourites and pick up where you left off. You can sign up or log in any time from the top-right menu.":
      "Zum Suchen oder Buchen ist kein Konto nötig. Mit einem Konto kannst du Favoriten speichern und dort weitermachen, wo du aufgehört hast. Du kannst dich jederzeit über das Menü oben rechts registrieren oder anmelden.",
    "How do I change or cancel a booking?": "Wie ändere oder storniere ich eine Buchung?",
    "Because your booking is made with the partner, changes and cancellations are handled through them, under their policy. Check your confirmation email from the partner for the details, or contact their support directly.":
      "Da deine Buchung beim Partner erfolgt, werden Änderungen und Stornierungen über ihn und nach seinen Bedingungen abgewickelt. Die Details findest du in der Bestätigungs-E-Mail des Partners, oder wende dich direkt an dessen Support.",
    "What do you do with my data?": "Was macht ihr mit meinen Daten?",
    "As little as possible. We never sell your data. We store your email only if you subscribe or create an account, and analytics are kept privacy-first (we hash IP addresses rather than storing them). See our <a href=\"privacy.html\">Privacy Policy</a> for the full picture.":
      "So wenig wie möglich. Wir verkaufen deine Daten nie. Wir speichern deine E-Mail nur, wenn du sie abonnierst oder ein Konto anlegst, und die Analyse erfolgt datenschutzfreundlich (wir hashen IP-Adressen, statt sie zu speichern). Das ganze Bild findest du in unserer <a href=\"privacy.html\">Datenschutzerklärung</a>.",
    "Still stuck?": "Noch Fragen?",
    "Send us the details and we'll get back to you, usually within a business day.":
      "Schick uns die Details, und wir melden uns – meist innerhalb eines Werktags.",
    "Contact us": "Kontaktiere uns",
    "Careers — Wanderwise": "Karriere — Wanderwise",
    "Join Us": "Mach mit",
    "Build the travel site <em>we always wanted</em>": "Bau die Reiseseite, <em>die wir uns immer gewünscht haben</em>",
    "We're a small team with no growth-hacking, no dark patterns, and no listicles written to fill a content calendar. If that sounds like your kind of work, read on.":
      "Wir sind ein kleines Team – kein Growth-Hacking, keine Dark Patterns und keine Listenartikel, nur um einen Redaktionsplan zu füllen. Wenn das nach deiner Art zu arbeiten klingt, lies weiter.",
    "Remote": "Remote",
    "First, by default": "Standardmäßig zuerst",
    "Cities, done properly": "Städte, richtig gemacht",
    "Ads or placement money": "Werbe- oder Platzierungsgelder",
    "How we work": "Wie wir arbeiten",
    "We're remote-first and deliberately small. Everyone here writes, researches, or ships — there are no layers between the people doing the work and the work going live. We move slowly on purpose: we'd rather publish three cities we know cold than fifteen we skimmed.":
      "Wir sind remote-first und bewusst klein. Hier schreibt, recherchiert oder veröffentlicht jeder – zwischen denen, die die Arbeit machen, und der Arbeit, die online geht, liegt nichts. Wir gehen bewusst langsam vor: lieber drei Städte, die wir in- und auswendig kennen, als fünfzehn, die wir überflogen haben.",
    "We don't take placement money, so nobody's job is to please an advertiser. Your job is to be right.":
      "Wir nehmen kein Platzierungsgeld, also ist es niemandes Aufgabe, einem Werbekunden zu gefallen. Deine Aufgabe ist es, richtig zu liegen.",
    "What we value": "Worauf wir Wert legen",
    "Honesty over hype": "Ehrlichkeit statt Hype",
    "We say what we actually think, price included. If something is overpriced, we write that.":
      "Wir sagen, was wir wirklich denken, Preis inklusive. Ist etwas zu teuer, schreiben wir das.",
    "Small and sharp": "Klein und scharf",
    "Fewer, better decisions. Constraints make the work good — six picks, not six hundred.":
      "Weniger, dafür bessere Entscheidungen. Beschränkungen machen die Arbeit gut – sechs Empfehlungen, nicht sechshundert.",
    "Reader-first": "Leser zuerst",
    "Every choice answers to the person planning a trip, never to a partner or an algorithm.":
      "Jede Entscheidung richtet sich nach der Person, die eine Reise plant – nie nach einem Partner oder einem Algorithmus.",
    "Ship the work": "Liefere die Arbeit ab",
    "Research that never ships helps nobody. We finish things and put them in front of people.":
      "Recherche, die nie veröffentlicht wird, hilft niemandem. Wir bringen Dinge zu Ende und legen sie den Menschen vor.",
    "Open roles": "Offene Stellen",
    "These are the roles we're thinking hardest about right now. Don't see an exact match? Scroll down.":
      "Über diese Rollen denken wir gerade am meisten nach. Keine genaue Übereinstimmung dabei? Scroll nach unten.",
    "Editorial Researcher — Hotels": "Redaktionelle:r Rechercheur:in — Hotels",
    "Remote · Contract or full-time · Travel required": "Remote · Freie Mitarbeit oder Vollzeit · Reisebereitschaft",
    "Full-stack Engineer": "Full-Stack-Entwickler:in",
    "Remote · Full-time · Node, SQLite, vanilla JS": "Remote · Vollzeit · Node, SQLite, Vanilla JS",
    "Partnerships Lead": "Leitung Partnerschaften",
    "Remote · Full-time · Travel & affiliate experience": "Remote · Vollzeit · Erfahrung mit Reisen & Affiliate",
    "Apply": "Bewerben",
    "Don't see your role?": "Ist deine Rolle nicht dabei?",
    "We hire for sharp people more than fixed job descriptions. Tell us what you'd do here and why it matters.":
      "Uns sind kluge Köpfe wichtiger als feste Stellenbeschreibungen. Sag uns, was du hier tun würdest und warum es zählt.",
    "Email us": "Schreib uns",
  });
  Object.assign(L.fr, {
    "Affiliate Disclosure — Wanderwise": "Transparence sur l'affiliation — Wanderwise",
    "Transparency": "Transparence",
    "Affiliate <em>Disclosure</em>": "Transparence sur <em>l'affiliation</em>",
    "We'd rather over-explain this than have you wonder. Here is exactly how Wanderwise earns — and what it does, and doesn't, change.":
      "Nous préférons trop expliquer que vous laisser dans le doute. Voici exactement comment Wanderwise gagne sa vie — et ce que cela change, ou non.",
    "No paid placement, ever": "Jamais de placement payant",
    "How we make money": "Comment nous gagnons de l'argent",
    "Wanderwise participates in affiliate programs, including <em>Booking.com</em> and <em>Travelpayouts</em>. When you click through and book a hotel or flight, the partner pays us a commission. That's our only revenue. There are no banner ads and no sponsored listings.":
      "Wanderwise participe à des programmes d'affiliation, notamment <em>Booking.com</em> et <em>Travelpayouts</em>. Lorsque vous cliquez et réservez un hôtel ou un vol, le partenaire nous verse une commission. C'est notre seul revenu. Il n'y a ni bannières publicitaires ni annonces sponsorisées.",
    "What you pay": "Ce que vous payez",
    "Nothing extra — ever. The commission comes out of the partner's margin, not your bill. You pay exactly the same price booking through our link as you would going to the partner directly.":
      "Jamais rien de plus. La commission provient de la marge du partenaire, pas de votre facture. Vous payez exactement le même prix en réservant via notre lien qu'en allant directement chez le partenaire.",
    "How it affects our picks": "Comment cela influence nos choix",
    "It doesn't. Commission rates never decide what we feature. We've dropped hotels that paid more once they stopped meeting our standards, and added ones that pay less because they earned the spot. The editorial list answers to readers, not to revenue. You can read the exact criteria on <a href=\"howwepick.html\">How We Pick</a>.":
      "Pas du tout. Les taux de commission ne décident jamais de ce que nous présentons. Nous avons retiré des hôtels qui payaient davantage dès qu'ils ne répondaient plus à nos critères, et ajouté des hôtels qui payent moins parce qu'ils ont mérité leur place. La liste éditoriale répond aux lecteurs, pas aux revenus. Vous pouvez lire les critères exacts sur <a href=\"howwepick.html\">Comment nous choisissons</a>.",
    "Why we disclose it": "Pourquoi nous le divulguons",
    "Because you deserve to know how a site you're trusting stays in business — and because being upfront makes us more credible, not less. If a link on Wanderwise can earn us a commission, assume it does.":
      "Parce que vous méritez de savoir comment un site auquel vous faites confiance subsiste — et parce que la franchise nous rend plus crédibles, pas moins. Si un lien sur Wanderwise peut nous rapporter une commission, partez du principe que c'est le cas.",
    "“The editorial list answers to readers, not to revenue.”": "« La liste éditoriale répond aux lecteurs, pas aux revenus. »",
    "The one rule we never bend": "La seule règle que nous ne transgressons jamais",
    "Want the full picture?": "Vous voulez tout savoir ?",
    "See the criteria every hotel has to clear before it makes a list.":
      "Découvrez les critères que chaque hôtel doit remplir avant d'entrer dans une liste.",
    "Contact — Wanderwise": "Contact — Wanderwise",
    "Get in <em>touch</em>": "Entrons en <em>contact</em>",
    "Questions, corrections, or a hotel you think we've missed — we read everything. Pick the right inbox, or send the form straight over.":
      "Questions, corrections ou un hôtel que nous aurions oublié — nous lisons tout. Choisissez la bonne boîte mail, ou envoyez directement le formulaire.",
    "General": "Général",
    "Hoteliers": "Hôteliers",
    "Questions, feedback, suggestions, corrections.": "Questions, retours, suggestions, corrections.",
    "Interviews, quotes, brand assets and fact-checks.": "Interviews, citations, éléments de marque et vérifications.",
    "Get your property considered for a city list.": "Proposez votre établissement pour une liste de ville.",
    "Send a message": "Envoyer un message",
    "Prefer a form? Fill this in and it'll open a pre-filled email in your mail app.":
      "Vous préférez un formulaire ? Remplissez-le et il ouvrira un e-mail prérempli dans votre messagerie.",
    "Name": "Nom",
    "Subject": "Objet",
    "Message": "Message",
    "Your name": "Votre nom",
    "What's this about?": "De quoi s'agit-il ?",
    "Tell us what's on your mind.": "Dites-nous ce que vous avez en tête.",
    "Send message": "Envoyer le message",
    "Help Centre — Wanderwise": "Centre d'aide — Wanderwise",
    "How can we help?": "Comment pouvons-nous aider ?",
    "The questions we get asked most. If yours isn't here, we're one email away.":
      "Les questions qu'on nous pose le plus. Si la vôtre n'y est pas, un e-mail suffit.",
    "Pricing & commission": "Prix et commission",
    "Booking": "Réservation",
    "Accounts": "Comptes",
    "Your data": "Vos données",
    "Does Wanderwise cost anything?": "Wanderwise est-il payant ?",
    "No. Wanderwise is completely free to use. We earn a commission from our booking partners when you book through our links, which costs you nothing extra.":
      "Non. Wanderwise est entièrement gratuit. Nous touchons une commission de nos partenaires de réservation lorsque vous réservez via nos liens, sans frais supplémentaires pour vous.",
    "Do I book flights and hotels on Wanderwise?": "Est-ce que je réserve vols et hôtels sur Wanderwise ?",
    "Not directly. We show you real prices and the best options, then hand you off to the partner — Booking.com for hotels, or the airline / agency for flights — to complete the booking securely on their site.":
      "Pas directement. Nous vous montrons les vrais prix et les meilleures options, puis vous orientons vers le partenaire — Booking.com pour les hôtels, ou la compagnie/agence pour les vols — afin de finaliser la réservation en toute sécurité sur son site.",
    "Are the prices you show real?": "Les prix affichés sont-ils réels ?",
    "Yes. Flight prices come from live search and reflect what was available the moment you looked. Prices and seats change constantly, so the final figure is always confirmed by the partner at checkout.":
      "Oui. Les prix des vols proviennent d'une recherche en direct et reflètent ce qui était disponible au moment où vous avez regardé. Prix et sièges changent sans cesse ; le montant final est donc toujours confirmé par le partenaire au paiement.",
    "How do you make money if it's free for me?": "Comment gagnez-vous de l'argent si c'est gratuit pour moi ?",
    "When you book through one of our links, the partner pays us a commission out of their own margin. You pay exactly what you would pay going to them directly. We never add a markup.":
      "Lorsque vous réservez via l'un de nos liens, le partenaire nous verse une commission sur sa propre marge. Vous payez exactement ce que vous paieriez en allant directement chez lui. Nous n'ajoutons jamais de majoration.",
    "Crucially, commission rates do not influence our hotel picks. We've dropped properties that paid more once they stopped meeting our standards.":
      "Surtout, les taux de commission n'influencent pas nos choix d'hôtels. Nous avons retiré des établissements qui payaient davantage dès qu'ils ne répondaient plus à nos critères.",
    "How do you choose which hotels to feature?": "Comment choisissez-vous les hôtels présentés ?",
    "We pick a short list per city and vet each one against the same fixed criteria. The full process is on our <a href=\"howwepick.html\">How We Pick</a> page.":
      "Nous choisissons une courte liste par ville et évaluons chacun selon les mêmes critères fixes. Tout le processus est sur notre page <a href=\"howwepick.html\">Comment nous choisissons</a>.",
    "Do I need an account?": "Ai-je besoin d'un compte ?",
    "No account is needed to search or book. Creating one lets you save favourites and pick up where you left off. You can sign up or log in any time from the top-right menu.":
      "Aucun compte n'est nécessaire pour chercher ou réserver. En créer un permet d'enregistrer des favoris et de reprendre là où vous en étiez. Vous pouvez vous inscrire ou vous connecter à tout moment depuis le menu en haut à droite.",
    "How do I change or cancel a booking?": "Comment modifier ou annuler une réservation ?",
    "Because your booking is made with the partner, changes and cancellations are handled through them, under their policy. Check your confirmation email from the partner for the details, or contact their support directly.":
      "Comme votre réservation est faite avec le partenaire, les modifications et annulations passent par lui, selon ses conditions. Consultez l'e-mail de confirmation du partenaire pour les détails, ou contactez directement son service client.",
    "What do you do with my data?": "Que faites-vous de mes données ?",
    "As little as possible. We never sell your data. We store your email only if you subscribe or create an account, and analytics are kept privacy-first (we hash IP addresses rather than storing them). See our <a href=\"privacy.html\">Privacy Policy</a> for the full picture.":
      "Le moins possible. Nous ne vendons jamais vos données. Nous ne conservons votre e-mail que si vous vous abonnez ou créez un compte, et les statistiques respectent la vie privée (nous hachons les adresses IP au lieu de les stocker). Voir notre <a href=\"privacy.html\">Politique de confidentialité</a> pour le tableau complet.",
    "Still stuck?": "Toujours bloqué ?",
    "Send us the details and we'll get back to you, usually within a business day.":
      "Envoyez-nous les détails et nous reviendrons vers vous, généralement sous un jour ouvré.",
    "Contact us": "Contactez-nous",
    "Careers — Wanderwise": "Carrières — Wanderwise",
    "Join Us": "Rejoignez-nous",
    "Build the travel site <em>we always wanted</em>": "Construisez le site de voyage <em>dont nous avons toujours rêvé</em>",
    "We're a small team with no growth-hacking, no dark patterns, and no listicles written to fill a content calendar. If that sounds like your kind of work, read on.":
      "Nous sommes une petite équipe : pas de growth-hacking, pas de dark patterns, pas d'articles-listes écrits pour remplir un calendrier éditorial. Si ce genre de travail vous parle, lisez la suite.",
    "Remote": "À distance",
    "First, by default": "Avant tout, par défaut",
    "Cities, done properly": "Des villes, faites comme il faut",
    "Ads or placement money": "Argent de pub ou de placement",
    "How we work": "Comment nous travaillons",
    "We're remote-first and deliberately small. Everyone here writes, researches, or ships — there are no layers between the people doing the work and the work going live. We move slowly on purpose: we'd rather publish three cities we know cold than fifteen we skimmed.":
      "Nous sommes en télétravail d'abord et délibérément petits. Ici, chacun écrit, recherche ou livre — aucune couche entre ceux qui font le travail et le travail mis en ligne. Nous avançons lentement à dessein : plutôt trois villes que nous connaissons parfaitement que quinze survolées.",
    "We don't take placement money, so nobody's job is to please an advertiser. Your job is to be right.":
      "Nous n'acceptons pas d'argent de placement, donc personne n'a pour mission de plaire à un annonceur. Votre mission, c'est d'avoir raison.",
    "What we value": "Ce que nous valorisons",
    "Honesty over hype": "L'honnêteté plutôt que le battage",
    "We say what we actually think, price included. If something is overpriced, we write that.":
      "Nous disons ce que nous pensons vraiment, prix compris. Si quelque chose est trop cher, nous l'écrivons.",
    "Small and sharp": "Petit et affûté",
    "Fewer, better decisions. Constraints make the work good — six picks, not six hundred.":
      "Moins de décisions, mais meilleures. La contrainte rend le travail bon — six choix, pas six cents.",
    "Reader-first": "Le lecteur d'abord",
    "Every choice answers to the person planning a trip, never to a partner or an algorithm.":
      "Chaque choix répond à la personne qui prépare un voyage, jamais à un partenaire ni à un algorithme.",
    "Ship the work": "Livrer le travail",
    "Research that never ships helps nobody. We finish things and put them in front of people.":
      "Une recherche qui ne sort jamais n'aide personne. Nous finissons les choses et les mettons devant les gens.",
    "Open roles": "Postes ouverts",
    "These are the roles we're thinking hardest about right now. Don't see an exact match? Scroll down.":
      "Voici les postes auxquels nous pensons le plus en ce moment. Pas de correspondance exacte ? Faites défiler.",
    "Editorial Researcher — Hotels": "Chercheur·euse éditorial·e — Hôtels",
    "Remote · Contract or full-time · Travel required": "À distance · Freelance ou temps plein · Déplacements requis",
    "Full-stack Engineer": "Ingénieur·e full-stack",
    "Remote · Full-time · Node, SQLite, vanilla JS": "À distance · Temps plein · Node, SQLite, JS vanilla",
    "Partnerships Lead": "Responsable partenariats",
    "Remote · Full-time · Travel & affiliate experience": "À distance · Temps plein · Expérience voyage & affiliation",
    "Apply": "Postuler",
    "Don't see your role?": "Vous ne voyez pas votre poste ?",
    "We hire for sharp people more than fixed job descriptions. Tell us what you'd do here and why it matters.":
      "Nous recrutons des esprits affûtés plus que des fiches de poste figées. Dites-nous ce que vous feriez ici et pourquoi cela compte.",
    "Email us": "Écrivez-nous",
  });
  Object.assign(L.es, {
    "Affiliate Disclosure — Wanderwise": "Divulgación de afiliación — Wanderwise",
    "Transparency": "Transparencia",
    "Affiliate <em>Disclosure</em>": "Divulgación de <em>afiliación</em>",
    "We'd rather over-explain this than have you wonder. Here is exactly how Wanderwise earns — and what it does, and doesn't, change.":
      "Preferimos explicarlo de más a dejarte con dudas. Aquí está exactamente cómo gana Wanderwise, y qué cambia y qué no.",
    "No paid placement, ever": "Nunca colocación pagada",
    "How we make money": "Cómo ganamos dinero",
    "Wanderwise participates in affiliate programs, including <em>Booking.com</em> and <em>Travelpayouts</em>. When you click through and book a hotel or flight, the partner pays us a commission. That's our only revenue. There are no banner ads and no sponsored listings.":
      "Wanderwise participa en programas de afiliados, incluidos <em>Booking.com</em> y <em>Travelpayouts</em>. Cuando haces clic y reservas un hotel o vuelo, el socio nos paga una comisión. Ese es nuestro único ingreso. No hay banners ni listados patrocinados.",
    "What you pay": "Lo que pagas",
    "Nothing extra — ever. The commission comes out of the partner's margin, not your bill. You pay exactly the same price booking through our link as you would going to the partner directly.":
      "Nada extra, nunca. La comisión sale del margen del socio, no de tu factura. Pagas exactamente el mismo precio reservando por nuestro enlace que yendo directo al socio.",
    "How it affects our picks": "Cómo afecta a nuestras elecciones",
    "It doesn't. Commission rates never decide what we feature. We've dropped hotels that paid more once they stopped meeting our standards, and added ones that pay less because they earned the spot. The editorial list answers to readers, not to revenue. You can read the exact criteria on <a href=\"howwepick.html\">How We Pick</a>.":
      "No afecta. Las tarifas de comisión nunca deciden qué mostramos. Hemos retirado hoteles que pagaban más en cuanto dejaron de cumplir nuestros estándares, y añadido otros que pagan menos porque se ganaron el sitio. La lista editorial responde a los lectores, no a los ingresos. Puedes leer los criterios exactos en <a href=\"howwepick.html\">Cómo elegimos</a>.",
    "Why we disclose it": "Por qué lo divulgamos",
    "Because you deserve to know how a site you're trusting stays in business — and because being upfront makes us more credible, not less. If a link on Wanderwise can earn us a commission, assume it does.":
      "Porque mereces saber cómo se mantiene un sitio en el que confías, y porque ser claros nos hace más creíbles, no menos. Si un enlace en Wanderwise puede darnos una comisión, da por hecho que lo hace.",
    "“The editorial list answers to readers, not to revenue.”": "«La lista editorial responde a los lectores, no a los ingresos.»",
    "The one rule we never bend": "La única regla que nunca rompemos",
    "Want the full picture?": "¿Quieres el panorama completo?",
    "See the criteria every hotel has to clear before it makes a list.":
      "Mira los criterios que cada hotel debe superar antes de entrar en una lista.",
    "Contact — Wanderwise": "Contacto — Wanderwise",
    "Get in <em>touch</em>": "Ponte en <em>contacto</em>",
    "Questions, corrections, or a hotel you think we've missed — we read everything. Pick the right inbox, or send the form straight over.":
      "Preguntas, correcciones o un hotel que creas que se nos escapó: lo leemos todo. Elige el buzón correcto o envía directamente el formulario.",
    "General": "General",
    "Hoteliers": "Hoteleros",
    "Questions, feedback, suggestions, corrections.": "Preguntas, comentarios, sugerencias, correcciones.",
    "Interviews, quotes, brand assets and fact-checks.": "Entrevistas, citas, recursos de marca y verificaciones.",
    "Get your property considered for a city list.": "Propón tu alojamiento para una lista de ciudad.",
    "Send a message": "Enviar un mensaje",
    "Prefer a form? Fill this in and it'll open a pre-filled email in your mail app.":
      "¿Prefieres un formulario? Rellénalo y abrirá un correo precompletado en tu aplicación de correo.",
    "Name": "Nombre",
    "Subject": "Asunto",
    "Message": "Mensaje",
    "Your name": "Tu nombre",
    "What's this about?": "¿De qué se trata?",
    "Tell us what's on your mind.": "Cuéntanos qué tienes en mente.",
    "Send message": "Enviar mensaje",
    "Help Centre — Wanderwise": "Centro de ayuda — Wanderwise",
    "How can we help?": "¿Cómo podemos ayudar?",
    "The questions we get asked most. If yours isn't here, we're one email away.":
      "Las preguntas que más nos hacen. Si la tuya no está, estamos a un correo de distancia.",
    "Pricing & commission": "Precios y comisión",
    "Booking": "Reservas",
    "Accounts": "Cuentas",
    "Your data": "Tus datos",
    "Does Wanderwise cost anything?": "¿Wanderwise cuesta algo?",
    "No. Wanderwise is completely free to use. We earn a commission from our booking partners when you book through our links, which costs you nothing extra.":
      "No. Usar Wanderwise es totalmente gratis. Ganamos una comisión de nuestros socios de reservas cuando reservas por nuestros enlaces, lo que no te cuesta nada extra.",
    "Do I book flights and hotels on Wanderwise?": "¿Reservo vuelos y hoteles en Wanderwise?",
    "Not directly. We show you real prices and the best options, then hand you off to the partner — Booking.com for hotels, or the airline / agency for flights — to complete the booking securely on their site.":
      "No directamente. Te mostramos precios reales y las mejores opciones, y luego te pasamos al socio —Booking.com para hoteles, o la aerolínea/agencia para vuelos— para completar la reserva de forma segura en su sitio.",
    "Are the prices you show real?": "¿Los precios que mostráis son reales?",
    "Yes. Flight prices come from live search and reflect what was available the moment you looked. Prices and seats change constantly, so the final figure is always confirmed by the partner at checkout.":
      "Sí. Los precios de vuelos vienen de búsqueda en vivo y reflejan lo disponible en el momento en que miraste. Precios y plazas cambian constantemente, así que la cifra final siempre la confirma el socio al pagar.",
    "How do you make money if it's free for me?": "¿Cómo ganáis dinero si para mí es gratis?",
    "When you book through one of our links, the partner pays us a commission out of their own margin. You pay exactly what you would pay going to them directly. We never add a markup.":
      "Cuando reservas por uno de nuestros enlaces, el socio nos paga una comisión de su propio margen. Pagas exactamente lo que pagarías yendo directo a ellos. Nunca añadimos recargo.",
    "Crucially, commission rates do not influence our hotel picks. We've dropped properties that paid more once they stopped meeting our standards.":
      "Y algo clave: las tarifas de comisión no influyen en nuestras elecciones de hoteles. Hemos retirado alojamientos que pagaban más en cuanto dejaron de cumplir nuestros estándares.",
    "How do you choose which hotels to feature?": "¿Cómo elegís qué hoteles mostrar?",
    "We pick a short list per city and vet each one against the same fixed criteria. The full process is on our <a href=\"howwepick.html\">How We Pick</a> page.":
      "Elegimos una lista corta por ciudad y evaluamos cada uno con los mismos criterios fijos. Todo el proceso está en nuestra página <a href=\"howwepick.html\">Cómo elegimos</a>.",
    "Do I need an account?": "¿Necesito una cuenta?",
    "No account is needed to search or book. Creating one lets you save favourites and pick up where you left off. You can sign up or log in any time from the top-right menu.":
      "No hace falta cuenta para buscar o reservar. Crear una te permite guardar favoritos y continuar donde lo dejaste. Puedes registrarte o iniciar sesión cuando quieras desde el menú de arriba a la derecha.",
    "How do I change or cancel a booking?": "¿Cómo cambio o cancelo una reserva?",
    "Because your booking is made with the partner, changes and cancellations are handled through them, under their policy. Check your confirmation email from the partner for the details, or contact their support directly.":
      "Como tu reserva se hace con el socio, los cambios y cancelaciones se gestionan con ellos, según su política. Revisa el correo de confirmación del socio para los detalles, o contacta directamente con su soporte.",
    "What do you do with my data?": "¿Qué hacéis con mis datos?",
    "As little as possible. We never sell your data. We store your email only if you subscribe or create an account, and analytics are kept privacy-first (we hash IP addresses rather than storing them). See our <a href=\"privacy.html\">Privacy Policy</a> for the full picture.":
      "Lo mínimo posible. Nunca vendemos tus datos. Guardamos tu correo solo si te suscribes o creas una cuenta, y la analítica prioriza la privacidad (ciframos las direcciones IP en vez de almacenarlas). Consulta nuestra <a href=\"privacy.html\">Política de privacidad</a> para el panorama completo.",
    "Still stuck?": "¿Aún atascado?",
    "Send us the details and we'll get back to you, usually within a business day.":
      "Envíanos los detalles y te responderemos, normalmente en un día hábil.",
    "Contact us": "Contáctanos",
    "Careers — Wanderwise": "Empleo — Wanderwise",
    "Join Us": "Únete",
    "Build the travel site <em>we always wanted</em>": "Construye el sitio de viajes <em>que siempre quisimos</em>",
    "We're a small team with no growth-hacking, no dark patterns, and no listicles written to fill a content calendar. If that sounds like your kind of work, read on.":
      "Somos un equipo pequeño, sin growth-hacking, sin patrones oscuros y sin artículos-lista escritos para rellenar un calendario de contenidos. Si ese es tu tipo de trabajo, sigue leyendo.",
    "Remote": "En remoto",
    "First, by default": "Primero, por defecto",
    "Cities, done properly": "Ciudades, bien hechas",
    "Ads or placement money": "Dinero de anuncios o colocación",
    "How we work": "Cómo trabajamos",
    "We're remote-first and deliberately small. Everyone here writes, researches, or ships — there are no layers between the people doing the work and the work going live. We move slowly on purpose: we'd rather publish three cities we know cold than fifteen we skimmed.":
      "Somos remote-first y deliberadamente pequeños. Aquí todos escriben, investigan o publican: no hay capas entre quienes hacen el trabajo y el trabajo que sale. Vamos despacio a propósito: preferimos publicar tres ciudades que conocemos a fondo que quince que ojeamos.",
    "We don't take placement money, so nobody's job is to please an advertiser. Your job is to be right.":
      "No aceptamos dinero por colocación, así que el trabajo de nadie es complacer a un anunciante. Tu trabajo es acertar.",
    "What we value": "Lo que valoramos",
    "Honesty over hype": "Honestidad sobre el bombo",
    "We say what we actually think, price included. If something is overpriced, we write that.":
      "Decimos lo que realmente pensamos, precio incluido. Si algo está sobrevalorado, lo escribimos.",
    "Small and sharp": "Pequeño y afilado",
    "Fewer, better decisions. Constraints make the work good — six picks, not six hundred.":
      "Menos decisiones, mejores. Las limitaciones mejoran el trabajo: seis elecciones, no seiscientas.",
    "Reader-first": "El lector primero",
    "Every choice answers to the person planning a trip, never to a partner or an algorithm.":
      "Cada elección responde a quien planea un viaje, nunca a un socio o a un algoritmo.",
    "Ship the work": "Entrega el trabajo",
    "Research that never ships helps nobody. We finish things and put them in front of people.":
      "La investigación que nunca se publica no ayuda a nadie. Terminamos las cosas y las ponemos delante de la gente.",
    "Open roles": "Vacantes abiertas",
    "These are the roles we're thinking hardest about right now. Don't see an exact match? Scroll down.":
      "Estos son los puestos en los que más pensamos ahora mismo. ¿No ves una coincidencia exacta? Baja un poco.",
    "Editorial Researcher — Hotels": "Investigador/a editorial — Hoteles",
    "Remote · Contract or full-time · Travel required": "En remoto · Por contrato o jornada completa · Se requiere viajar",
    "Full-stack Engineer": "Ingeniero/a full-stack",
    "Remote · Full-time · Node, SQLite, vanilla JS": "En remoto · Jornada completa · Node, SQLite, JS vanilla",
    "Partnerships Lead": "Responsable de alianzas",
    "Remote · Full-time · Travel & affiliate experience": "En remoto · Jornada completa · Experiencia en viajes y afiliación",
    "Apply": "Aplicar",
    "Don't see your role?": "¿No ves tu puesto?",
    "We hire for sharp people more than fixed job descriptions. Tell us what you'd do here and why it matters.":
      "Contratamos a gente brillante más que a descripciones de puesto fijas. Cuéntanos qué harías aquí y por qué importa.",
    "Email us": "Escríbenos",
  });
  Object.assign(L.it, {
    "Affiliate Disclosure — Wanderwise": "Informativa sull'affiliazione — Wanderwise",
    "Transparency": "Trasparenza",
    "Affiliate <em>Disclosure</em>": "Informativa <em>sull'affiliazione</em>",
    "We'd rather over-explain this than have you wonder. Here is exactly how Wanderwise earns — and what it does, and doesn't, change.":
      "Preferiamo spiegartelo fin troppo che lasciarti nel dubbio. Ecco esattamente come guadagna Wanderwise — e cosa cambia, e cosa no.",
    "No paid placement, ever": "Mai posizionamenti a pagamento",
    "How we make money": "Come guadagniamo",
    "Wanderwise participates in affiliate programs, including <em>Booking.com</em> and <em>Travelpayouts</em>. When you click through and book a hotel or flight, the partner pays us a commission. That's our only revenue. There are no banner ads and no sponsored listings.":
      "Wanderwise partecipa a programmi di affiliazione, tra cui <em>Booking.com</em> e <em>Travelpayouts</em>. Quando clicchi e prenoti un hotel o un volo, il partner ci paga una commissione. È la nostra unica entrata. Non ci sono banner pubblicitari né inserzioni sponsorizzate.",
    "What you pay": "Cosa paghi",
    "Nothing extra — ever. The commission comes out of the partner's margin, not your bill. You pay exactly the same price booking through our link as you would going to the partner directly.":
      "Mai nulla in più. La commissione esce dal margine del partner, non dal tuo conto. Prenotando dal nostro link paghi esattamente lo stesso prezzo che pagheresti andando diretto dal partner.",
    "How it affects our picks": "Come influisce sulle nostre scelte",
    "It doesn't. Commission rates never decide what we feature. We've dropped hotels that paid more once they stopped meeting our standards, and added ones that pay less because they earned the spot. The editorial list answers to readers, not to revenue. You can read the exact criteria on <a href=\"howwepick.html\">How We Pick</a>.":
      "Non influisce. I tassi di commissione non decidono mai cosa proponiamo. Abbiamo eliminato hotel che pagavano di più quando hanno smesso di soddisfare i nostri standard e aggiunto hotel che pagano meno perché si sono guadagnati il posto. La lista editoriale risponde ai lettori, non ai ricavi. Puoi leggere i criteri esatti su <a href=\"howwepick.html\">Come scegliamo</a>.",
    "Why we disclose it": "Perché lo dichiariamo",
    "Because you deserve to know how a site you're trusting stays in business — and because being upfront makes us more credible, not less. If a link on Wanderwise can earn us a commission, assume it does.":
      "Perché meriti di sapere come si mantiene un sito di cui ti fidi — e perché essere chiari ci rende più credibili, non meno. Se un link su Wanderwise può farci guadagnare una commissione, dai per scontato che lo faccia.",
    "“The editorial list answers to readers, not to revenue.”": "«La lista editoriale risponde ai lettori, non ai ricavi.»",
    "The one rule we never bend": "L'unica regola che non pieghiamo mai",
    "Want the full picture?": "Vuoi il quadro completo?",
    "See the criteria every hotel has to clear before it makes a list.":
      "Scopri i criteri che ogni hotel deve superare prima di entrare in una lista.",
    "Contact — Wanderwise": "Contatti — Wanderwise",
    "Get in <em>touch</em>": "Mettiti in <em>contatto</em>",
    "Questions, corrections, or a hotel you think we've missed — we read everything. Pick the right inbox, or send the form straight over.":
      "Domande, correzioni o un hotel che pensi ci sia sfuggito: leggiamo tutto. Scegli la casella giusta o invia direttamente il modulo.",
    "General": "Generale",
    "Hoteliers": "Albergatori",
    "Questions, feedback, suggestions, corrections.": "Domande, feedback, suggerimenti, correzioni.",
    "Interviews, quotes, brand assets and fact-checks.": "Interviste, citazioni, materiali di brand e verifiche.",
    "Get your property considered for a city list.": "Proponi la tua struttura per una lista di città.",
    "Send a message": "Invia un messaggio",
    "Prefer a form? Fill this in and it'll open a pre-filled email in your mail app.":
      "Preferisci un modulo? Compilalo e aprirà un'email precompilata nella tua app di posta.",
    "Name": "Nome",
    "Subject": "Oggetto",
    "Message": "Messaggio",
    "Your name": "Il tuo nome",
    "What's this about?": "Di cosa si tratta?",
    "Tell us what's on your mind.": "Dicci cosa hai in mente.",
    "Send message": "Invia messaggio",
    "Help Centre — Wanderwise": "Centro assistenza — Wanderwise",
    "How can we help?": "Come possiamo aiutarti?",
    "The questions we get asked most. If yours isn't here, we're one email away.":
      "Le domande che ci fanno più spesso. Se la tua non c'è, siamo a una email di distanza.",
    "Pricing & commission": "Prezzi e commissione",
    "Booking": "Prenotazione",
    "Accounts": "Account",
    "Your data": "I tuoi dati",
    "Does Wanderwise cost anything?": "Wanderwise ha un costo?",
    "No. Wanderwise is completely free to use. We earn a commission from our booking partners when you book through our links, which costs you nothing extra.":
      "No. Usare Wanderwise è del tutto gratuito. Guadagniamo una commissione dai nostri partner di prenotazione quando prenoti tramite i nostri link, senza costi aggiuntivi per te.",
    "Do I book flights and hotels on Wanderwise?": "Prenoto voli e hotel su Wanderwise?",
    "Not directly. We show you real prices and the best options, then hand you off to the partner — Booking.com for hotels, or the airline / agency for flights — to complete the booking securely on their site.":
      "Non direttamente. Ti mostriamo prezzi reali e le migliori opzioni, poi ti affidiamo al partner — Booking.com per gli hotel, o la compagnia/agenzia per i voli — per completare la prenotazione in sicurezza sul suo sito.",
    "Are the prices you show real?": "I prezzi che mostrate sono reali?",
    "Yes. Flight prices come from live search and reflect what was available the moment you looked. Prices and seats change constantly, so the final figure is always confirmed by the partner at checkout.":
      "Sì. I prezzi dei voli provengono da una ricerca dal vivo e riflettono ciò che era disponibile nel momento in cui hai guardato. Prezzi e posti cambiano di continuo, quindi la cifra finale è sempre confermata dal partner al momento del pagamento.",
    "How do you make money if it's free for me?": "Come guadagnate se per me è gratis?",
    "When you book through one of our links, the partner pays us a commission out of their own margin. You pay exactly what you would pay going to them directly. We never add a markup.":
      "Quando prenoti tramite uno dei nostri link, il partner ci paga una commissione dal proprio margine. Paghi esattamente quanto pagheresti andando diretto da lui. Non aggiungiamo mai un sovrapprezzo.",
    "Crucially, commission rates do not influence our hotel picks. We've dropped properties that paid more once they stopped meeting our standards.":
      "Soprattutto, i tassi di commissione non influenzano le nostre scelte di hotel. Abbiamo eliminato strutture che pagavano di più quando hanno smesso di soddisfare i nostri standard.",
    "How do you choose which hotels to feature?": "Come scegliete quali hotel mostrare?",
    "We pick a short list per city and vet each one against the same fixed criteria. The full process is on our <a href=\"howwepick.html\">How We Pick</a> page.":
      "Scegliamo una breve lista per città e valutiamo ciascuno con gli stessi criteri fissi. L'intero processo è sulla nostra pagina <a href=\"howwepick.html\">Come scegliamo</a>.",
    "Do I need an account?": "Mi serve un account?",
    "No account is needed to search or book. Creating one lets you save favourites and pick up where you left off. You can sign up or log in any time from the top-right menu.":
      "Non serve un account per cercare o prenotare. Crearne uno ti permette di salvare i preferiti e riprendere da dove avevi lasciato. Puoi registrarti o accedere in qualsiasi momento dal menu in alto a destra.",
    "How do I change or cancel a booking?": "Come modifico o annullo una prenotazione?",
    "Because your booking is made with the partner, changes and cancellations are handled through them, under their policy. Check your confirmation email from the partner for the details, or contact their support directly.":
      "Poiché la prenotazione avviene con il partner, modifiche e cancellazioni si gestiscono tramite lui, secondo la sua politica. Controlla l'email di conferma del partner per i dettagli, o contatta direttamente la sua assistenza.",
    "What do you do with my data?": "Cosa fate con i miei dati?",
    "As little as possible. We never sell your data. We store your email only if you subscribe or create an account, and analytics are kept privacy-first (we hash IP addresses rather than storing them). See our <a href=\"privacy.html\">Privacy Policy</a> for the full picture.":
      "Il meno possibile. Non vendiamo mai i tuoi dati. Conserviamo la tua email solo se ti iscrivi o crei un account, e le statistiche rispettano la privacy (eseguiamo l'hash degli indirizzi IP invece di memorizzarli). Vedi la nostra <a href=\"privacy.html\">Informativa sulla privacy</a> per il quadro completo.",
    "Still stuck?": "Ancora bloccato?",
    "Send us the details and we'll get back to you, usually within a business day.":
      "Inviaci i dettagli e ti risponderemo, di solito entro un giorno lavorativo.",
    "Contact us": "Contattaci",
    "Careers — Wanderwise": "Lavora con noi — Wanderwise",
    "Join Us": "Unisciti a noi",
    "Build the travel site <em>we always wanted</em>": "Costruisci il sito di viaggi <em>che abbiamo sempre voluto</em>",
    "We're a small team with no growth-hacking, no dark patterns, and no listicles written to fill a content calendar. If that sounds like your kind of work, read on.":
      "Siamo un piccolo team: niente growth-hacking, niente dark pattern e niente articoli-lista scritti per riempire un calendario editoriale. Se questo è il tuo tipo di lavoro, continua a leggere.",
    "Remote": "Da remoto",
    "First, by default": "Prima di tutto, per default",
    "Cities, done properly": "Città, fatte bene",
    "Ads or placement money": "Soldi da pubblicità o posizionamenti",
    "How we work": "Come lavoriamo",
    "We're remote-first and deliberately small. Everyone here writes, researches, or ships — there are no layers between the people doing the work and the work going live. We move slowly on purpose: we'd rather publish three cities we know cold than fifteen we skimmed.":
      "Siamo remote-first e volutamente piccoli. Qui ognuno scrive, ricerca o pubblica: non ci sono livelli tra chi fa il lavoro e il lavoro che va online. Andiamo lenti di proposito: meglio tre città che conosciamo a fondo che quindici sfiorate.",
    "We don't take placement money, so nobody's job is to please an advertiser. Your job is to be right.":
      "Non accettiamo denaro per i posizionamenti, quindi il compito di nessuno è compiacere un inserzionista. Il tuo compito è avere ragione.",
    "What we value": "Cosa valorizziamo",
    "Honesty over hype": "Onestà più che clamore",
    "We say what we actually think, price included. If something is overpriced, we write that.":
      "Diciamo ciò che pensiamo davvero, prezzo compreso. Se qualcosa è sopravvalutato, lo scriviamo.",
    "Small and sharp": "Piccolo e affilato",
    "Fewer, better decisions. Constraints make the work good — six picks, not six hundred.":
      "Meno decisioni, ma migliori. I vincoli rendono buono il lavoro: sei scelte, non seicento.",
    "Reader-first": "Prima il lettore",
    "Every choice answers to the person planning a trip, never to a partner or an algorithm.":
      "Ogni scelta risponde a chi sta pianificando un viaggio, mai a un partner o a un algoritmo.",
    "Ship the work": "Consegna il lavoro",
    "Research that never ships helps nobody. We finish things and put them in front of people.":
      "Una ricerca che non viene mai pubblicata non aiuta nessuno. Portiamo a termine le cose e le mettiamo davanti alle persone.",
    "Open roles": "Posizioni aperte",
    "These are the roles we're thinking hardest about right now. Don't see an exact match? Scroll down.":
      "Sono le posizioni a cui stiamo pensando di più in questo momento. Non vedi una corrispondenza esatta? Scorri in basso.",
    "Editorial Researcher — Hotels": "Ricercatore/trice editoriale — Hotel",
    "Remote · Contract or full-time · Travel required": "Da remoto · A contratto o full-time · Sono richieste trasferte",
    "Full-stack Engineer": "Ingegnere full-stack",
    "Remote · Full-time · Node, SQLite, vanilla JS": "Da remoto · Full-time · Node, SQLite, JS vanilla",
    "Partnerships Lead": "Responsabile partnership",
    "Remote · Full-time · Travel & affiliate experience": "Da remoto · Full-time · Esperienza in viaggi e affiliazione",
    "Apply": "Candidati",
    "Don't see your role?": "Non vedi il tuo ruolo?",
    "We hire for sharp people more than fixed job descriptions. Tell us what you'd do here and why it matters.":
      "Assumiamo persone brillanti più che descrizioni di ruolo fisse. Dicci cosa faresti qui e perché conta.",
    "Email us": "Scrivici",
  });
  Object.assign(L.ja, {
    "Affiliate Disclosure — Wanderwise": "アフィリエイトの開示 — Wanderwise",
    "Transparency": "透明性",
    "Affiliate <em>Disclosure</em>": "アフィリエイトの<em>開示</em>",
    "We'd rather over-explain this than have you wonder. Here is exactly how Wanderwise earns — and what it does, and doesn't, change.":
      "あいまいにするより、説明しすぎるほうがいいと考えています。Wanderwise がどう収益を得るのか、そして何が変わり、何が変わらないのか、正確にお伝えします。",
    "No paid placement, ever": "有料掲載は一切なし",
    "How we make money": "私たちの収益の仕組み",
    "Wanderwise participates in affiliate programs, including <em>Booking.com</em> and <em>Travelpayouts</em>. When you click through and book a hotel or flight, the partner pays us a commission. That's our only revenue. There are no banner ads and no sponsored listings.":
      "Wanderwise は、<em>Booking.com</em> や <em>Travelpayouts</em> などのアフィリエイトプログラムに参加しています。リンクをクリックしてホテルやフライトを予約されると、パートナーから手数料が支払われます。それが唯一の収益です。バナー広告も、スポンサー掲載もありません。",
    "What you pay": "あなたが支払う額",
    "Nothing extra — ever. The commission comes out of the partner's margin, not your bill. You pay exactly the same price booking through our link as you would going to the partner directly.":
      "追加費用は一切ありません。手数料はパートナーの利益から出るもので、あなたの請求からではありません。当サイトのリンク経由でも、パートナーに直接行った場合とまったく同じ金額です。",
    "How it affects our picks": "選定への影響",
    "It doesn't. Commission rates never decide what we feature. We've dropped hotels that paid more once they stopped meeting our standards, and added ones that pay less because they earned the spot. The editorial list answers to readers, not to revenue. You can read the exact criteria on <a href=\"howwepick.html\">How We Pick</a>.":
      "影響しません。手数料率が掲載内容を決めることは決してありません。基準を満たさなくなれば、より多く支払うホテルでも外し、ふさわしければ支払いが少ないホテルでも加えてきました。編集リストが応えるのは読者であって、収益ではありません。正確な基準は<a href=\"howwepick.html\">選び方</a>でご覧いただけます。",
    "Why we disclose it": "なぜ開示するのか",
    "Because you deserve to know how a site you're trusting stays in business — and because being upfront makes us more credible, not less. If a link on Wanderwise can earn us a commission, assume it does.":
      "信頼しているサイトがどう成り立っているかを知る権利があなたにはあり、率直であることは信頼性を下げるどころか高めるからです。Wanderwise 上のリンクが手数料につながり得るなら、つながっているとお考えください。",
    "“The editorial list answers to readers, not to revenue.”": "「編集リストが応えるのは読者であって、収益ではありません。」",
    "The one rule we never bend": "私たちが決して曲げない唯一の原則",
    "Want the full picture?": "全体像を知りたいですか？",
    "See the criteria every hotel has to clear before it makes a list.":
      "ホテルがリストに載る前に満たすべき基準をご覧ください。",
    "Contact — Wanderwise": "お問い合わせ — Wanderwise",
    "Get in <em>touch</em>": "<em>お問い合わせ</em>",
    "Questions, corrections, or a hotel you think we've missed — we read everything. Pick the right inbox, or send the form straight over.":
      "ご質問、訂正、見落としていると思うホテル——すべて目を通します。適切な窓口を選ぶか、そのままフォームをお送りください。",
    "General": "一般",
    "Hoteliers": "ホテル運営者",
    "Questions, feedback, suggestions, corrections.": "ご質問、ご意見、ご提案、訂正。",
    "Interviews, quotes, brand assets and fact-checks.": "取材、コメント、ブランド素材、事実確認。",
    "Get your property considered for a city list.": "あなたの施設を都市リストの候補に。",
    "Send a message": "メッセージを送る",
    "Prefer a form? Fill this in and it'll open a pre-filled email in your mail app.":
      "フォームのほうがよろしいですか？ こちらに記入すると、メールアプリに内容が入力済みのメールが開きます。",
    "Name": "お名前",
    "Subject": "件名",
    "Message": "メッセージ",
    "Your name": "お名前",
    "What's this about?": "ご用件は？",
    "Tell us what's on your mind.": "お考えをお聞かせください。",
    "Send message": "メッセージを送信",
    "Help Centre — Wanderwise": "ヘルプセンター — Wanderwise",
    "How can we help?": "どうされましたか？",
    "The questions we get asked most. If yours isn't here, we're one email away.":
      "よくいただくご質問です。見当たらない場合も、メールひとつで対応します。",
    "Pricing & commission": "料金と手数料",
    "Booking": "予約",
    "Accounts": "アカウント",
    "Your data": "あなたのデータ",
    "Does Wanderwise cost anything?": "Wanderwise に費用はかかりますか？",
    "No. Wanderwise is completely free to use. We earn a commission from our booking partners when you book through our links, which costs you nothing extra.":
      "いいえ。Wanderwise の利用は完全に無料です。当サイトのリンク経由で予約されると、予約パートナーから手数料を得ますが、あなたへの追加費用はありません。",
    "Do I book flights and hotels on Wanderwise?": "フライトやホテルは Wanderwise で予約するのですか？",
    "Not directly. We show you real prices and the best options, then hand you off to the partner — Booking.com for hotels, or the airline / agency for flights — to complete the booking securely on their site.":
      "直接ではありません。実際の価格と最適な選択肢をお見せし、その後パートナー——ホテルは Booking.com、フライトは航空会社／代理店——へお渡しして、各社のサイトで安全に予約を完了していただきます。",
    "Are the prices you show real?": "表示される価格は本物ですか？",
    "Yes. Flight prices come from live search and reflect what was available the moment you looked. Prices and seats change constantly, so the final figure is always confirmed by the partner at checkout.":
      "はい。フライト価格はライブ検索によるもので、ご覧になった瞬間に空いていた内容を反映します。価格と座席は刻々と変わるため、最終金額は常に決済時にパートナーが確定します。",
    "How do you make money if it's free for me?": "無料なのにどう収益を得ているのですか？",
    "When you book through one of our links, the partner pays us a commission out of their own margin. You pay exactly what you would pay going to them directly. We never add a markup.":
      "当サイトのリンク経由で予約されると、パートナーが自社の利益から手数料を支払います。あなたが支払うのは、直接予約した場合とまったく同じ額です。上乗せは一切しません。",
    "Crucially, commission rates do not influence our hotel picks. We've dropped properties that paid more once they stopped meeting our standards.":
      "重要なのは、手数料率が私たちのホテル選定に影響しないことです。基準を満たさなくなれば、より多く支払う施設でも外してきました。",
    "How do you choose which hotels to feature?": "掲載するホテルはどう選んでいますか？",
    "We pick a short list per city and vet each one against the same fixed criteria. The full process is on our <a href=\"howwepick.html\">How We Pick</a> page.":
      "都市ごとに短いリストを選び、それぞれを同じ固定基準で精査します。全プロセスは<a href=\"howwepick.html\">選び方</a>のページにあります。",
    "Do I need an account?": "アカウントは必要ですか？",
    "No account is needed to search or book. Creating one lets you save favourites and pick up where you left off. You can sign up or log in any time from the top-right menu.":
      "検索や予約にアカウントは不要です。作成すると、お気に入りの保存や続きからの再開ができます。右上のメニューからいつでも登録・ログインできます。",
    "How do I change or cancel a booking?": "予約の変更やキャンセルはどうすれば？",
    "Because your booking is made with the partner, changes and cancellations are handled through them, under their policy. Check your confirmation email from the partner for the details, or contact their support directly.":
      "予約はパートナーとの間で成立するため、変更やキャンセルは各社の規定に従い、各社を通じて行います。詳細はパートナーからの確認メールをご確認いただくか、各社のサポートに直接ご連絡ください。",
    "What do you do with my data?": "私のデータはどう扱われますか？",
    "As little as possible. We never sell your data. We store your email only if you subscribe or create an account, and analytics are kept privacy-first (we hash IP addresses rather than storing them). See our <a href=\"privacy.html\">Privacy Policy</a> for the full picture.":
      "できる限り最小限です。データを販売することは決してありません。メールアドレスは購読またはアカウント作成時のみ保存し、分析はプライバシー重視（IPアドレスは保存せずハッシュ化）です。全体像は<a href=\"privacy.html\">プライバシーポリシー</a>をご覧ください。",
    "Still stuck?": "まだ解決しませんか？",
    "Send us the details and we'll get back to you, usually within a business day.":
      "詳細をお送りください。通常1営業日以内にご返信します。",
    "Contact us": "お問い合わせ",
    "Careers — Wanderwise": "採用情報 — Wanderwise",
    "Join Us": "仲間になる",
    "Build the travel site <em>we always wanted</em>": "<em>ずっと欲しかった</em>旅のサイトを作る",
    "We're a small team with no growth-hacking, no dark patterns, and no listicles written to fill a content calendar. If that sounds like your kind of work, read on.":
      "私たちは小さなチームです。グロースハックも、ダークパターンも、編集カレンダーを埋めるためのまとめ記事もありません。そんな働き方に惹かれるなら、続きをどうぞ。",
    "Remote": "リモート",
    "First, by default": "標準でリモート優先",
    "Cities, done properly": "都市を、きちんと",
    "Ads or placement money": "広告・掲載料",
    "How we work": "私たちの働き方",
    "We're remote-first and deliberately small. Everyone here writes, researches, or ships — there are no layers between the people doing the work and the work going live. We move slowly on purpose: we'd rather publish three cities we know cold than fifteen we skimmed.":
      "私たちはリモート優先で、あえて小規模です。ここでは全員が書き、調べ、世に出します——作業する人と公開される成果の間に階層はありません。あえてゆっくり進みます。ざっと見た15都市より、知り尽くした3都市を出すほうがいい。",
    "We don't take placement money, so nobody's job is to please an advertiser. Your job is to be right.":
      "掲載料は受け取らないので、広告主を喜ばせるのが仕事の人はいません。あなたの仕事は、正しくあることです。",
    "What we value": "私たちが大切にすること",
    "Honesty over hype": "誇大広告より正直さ",
    "We say what we actually think, price included. If something is overpriced, we write that.":
      "価格も含め、本当に思うことを書きます。割高なら、そう書きます。",
    "Small and sharp": "小さく、鋭く",
    "Fewer, better decisions. Constraints make the work good — six picks, not six hundred.":
      "より少なく、よりよい判断を。制約が仕事を良くします——600ではなく6つの選択。",
    "Reader-first": "読者第一",
    "Every choice answers to the person planning a trip, never to a partner or an algorithm.":
      "あらゆる選択は、旅を計画する人に応えるもので、パートナーやアルゴリズムのためではありません。",
    "Ship the work": "成果を世に出す",
    "Research that never ships helps nobody. We finish things and put them in front of people.":
      "世に出ない調査は誰の役にも立ちません。私たちは物事を仕上げ、人の前に届けます。",
    "Open roles": "募集中のポジション",
    "These are the roles we're thinking hardest about right now. Don't see an exact match? Scroll down.":
      "いま最も力を入れて考えているポジションです。ぴったりが見当たらない？ 下までスクロールを。",
    "Editorial Researcher — Hotels": "編集リサーチャー — ホテル",
    "Remote · Contract or full-time · Travel required": "リモート · 業務委託または正社員 · 出張あり",
    "Full-stack Engineer": "フルスタックエンジニア",
    "Remote · Full-time · Node, SQLite, vanilla JS": "リモート · 正社員 · Node、SQLite、バニラJS",
    "Partnerships Lead": "パートナーシップ責任者",
    "Remote · Full-time · Travel & affiliate experience": "リモート · 正社員 · 旅行・アフィリエイトの経験",
    "Apply": "応募する",
    "Don't see your role?": "あなたの職種が見当たりませんか？",
    "We hire for sharp people more than fixed job descriptions. Tell us what you'd do here and why it matters.":
      "私たちは固定の職務記述書より、鋭い人を採用します。ここで何をするか、なぜそれが大切かを教えてください。",
    "Email us": "メールする",
  });

  // ════════ Utility pages 2/2: Press · Hoteliers · Privacy · Terms ════════
  Object.assign(L.de, {
    "Press — Wanderwise": "Presse — Wanderwise",
    "Press & Media": "Presse & Medien",
    "Press <em>kit</em>": "Presse-<em>Kit</em>",
    "Writing about Wanderwise? Here's the boilerplate, the facts, and the fastest way to reach a human.":
      "Du schreibst über Wanderwise? Hier sind der Standardtext, die Fakten und der schnellste Weg zu einem Menschen.",
    "Founded": "Gegründet",
    "cities live": "Städte live",
    "remote": "remote",
    "paid placement": "bezahlte Platzierung",
    "About Wanderwise": "Über Wanderwise",
    "Wanderwise is an editorial travel index. We hand-pick a short list of hotels for each city we cover and run live flight search across the rest of the world, so travellers see real prices in one place — without the markup, the fake urgency, or the wall of ten thousand results.":
      "Wanderwise ist ein redaktioneller Reise-Index. Für jede Stadt, die wir abdecken, wählen wir von Hand eine kurze Hotelliste aus und bieten für den Rest der Welt eine Live-Flugsuche – so sehen Reisende echte Preise an einem Ort, ohne Aufschlag, ohne künstliche Dringlichkeit und ohne eine Wand aus zehntausend Ergebnissen.",
    "We make money through affiliate commissions when readers book, never through paid placement. What we recommend is what we'd book ourselves.":
      "Wir verdienen über Affiliate-Provisionen, wenn Leser buchen, nie über bezahlte Platzierung. Was wir empfehlen, würden wir selbst buchen.",
    "Quick facts": "Kurzfakten",
    "What it is": "Was es ist",
    "Business model": "Geschäftsmodell",
    "Curated hotels plus live flight search, in one honest interface.":
      "Kuratierte Hotels plus Live-Flugsuche, in einer ehrlichen Oberfläche.",
    "Affiliate commission (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) — no pay-for-placement.":
      "Affiliate-Provision (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) – keine bezahlte Platzierung.",
    "Coverage": "Abdeckung",
    "Tokyo, Paris and Bali live today, with cities added only after first-hand research.":
      "Tokio, Paris und Bali sind heute live, weitere Städte kommen erst nach eigener Recherche hinzu.",
    "Headquarters": "Hauptsitz",
    "Fully remote.": "Vollständig remote.",
    "Brand assets": "Markenmaterial",
    "Logo pack": "Logo-Paket",
    "Wordmark and mark in SVG, on light and dark backgrounds.":
      "Wortmarke und Bildmarke als SVG, auf hellem und dunklem Hintergrund.",
    "Download →": "Herunterladen →",
    "Brand guidelines": "Markenrichtlinien",
    "Colours, typography and usage rules. Request the latest PDF.":
      "Farben, Typografie und Nutzungsregeln. Fordere das aktuelle PDF an.",
    "Request →": "Anfragen →",
    "Imagery & screenshots": "Bilder & Screenshots",
    "Product screenshots and approved photography for editorial use.":
      "Produkt-Screenshots und freigegebene Fotos für die redaktionelle Nutzung.",
    "Media enquiries": "Medienanfragen",
    "Interviews, quotes, fact-checks, or anything on deadline — we try to reply within one business day.":
      "Interviews, Zitate, Faktenchecks oder alles mit Frist – wir versuchen, innerhalb eines Werktags zu antworten.",
    "For Hoteliers — Wanderwise": "Für Hoteliers — Wanderwise",
    "Wanderwise <em>for Hotels</em>": "Wanderwise <em>für Hotels</em>",
    "We send engaged travellers who are ready to book. We can't be bought — but we can be earned. Here's exactly how it works.":
      "Wir schicken interessierte Reisende, die bereit sind zu buchen. Man kann uns nicht kaufen – aber man kann uns verdienen. So funktioniert es genau.",
    "Submit your hotel": "Hotel einreichen",
    "No listing fees · commission only": "Keine Listungsgebühren · nur Provision",
    "How a listing works": "Wie eine Listung funktioniert",
    "We feature a short, hand-picked list of hotels per city. There is no advertising tier and no sponsored slot — every property on a list is there because it cleared our criteria, full stop. You cannot pay to be added, and you cannot pay to stay.":
      "Wir zeigen pro Stadt eine kurze, handverlesene Hotelliste. Es gibt keine Werbestufe und keinen gesponserten Platz – jedes Haus auf einer Liste ist dort, weil es unsere Kriterien erfüllt hat, Punkt. Du kannst dich nicht dazukaufen und du kannst dich nicht hineinkaufen, um zu bleiben.",
    "When a reader books your hotel through us, we earn a standard affiliate commission from the booking partner. That's the entire commercial relationship. It does not buy influence over the list.":
      "Wenn ein Leser dein Hotel über uns bucht, erhalten wir vom Buchungspartner eine übliche Affiliate-Provision. Das ist die gesamte geschäftliche Beziehung. Sie erkauft keinen Einfluss auf die Liste.",
    "What we look for": "Worauf wir achten",
    "Value for the price": "Preis-Leistung",
    "We judge every property against its own rate, not a luxury scale. Overdeliver for what you charge and you're in the conversation.":
      "Wir messen jedes Haus an seinem eigenen Preis, nicht an einer Luxusskala. Liefere mehr, als du verlangst, und du bist im Gespräch.",
    "Consistency": "Beständigkeit",
    "A great room on a good night isn't enough. We look for properties that deliver the same experience across seasons and room categories.":
      "Ein tolles Zimmer in einer guten Nacht reicht nicht. Wir suchen Häuser, die über Saisons und Zimmerkategorien hinweg dasselbe Erlebnis bieten.",
    "A reason to exist": "Ein Grund zu existieren",
    "Location, design, service, a point of view — something that makes a traveller glad they chose you over the place next door.":
      "Lage, Design, Service, eine Haltung – etwas, das einen Reisenden froh macht, dich statt des Hauses nebenan gewählt zu haben.",
    "Honest operations": "Ehrlicher Betrieb",
    "Transparent pricing, no surprise resort fees, and guest treatment that matches the promise on your website.":
      "Transparente Preise, keine überraschenden Resortgebühren und ein Umgang mit Gästen, der dem Versprechen auf deiner Website entspricht.",
    "Why be on a list": "Warum auf eine Liste",
    "Qualified guests": "Qualifizierte Gäste",
    "Readers arrive having already decided to trust the shortlist. They book more and bounce less.":
      "Leser kommen, weil sie der Auswahl bereits vertrauen. Sie buchen mehr und springen seltener ab.",
    "No pay-to-play": "Kein Pay-to-Play",
    "Being chosen on merit is worth more than any ad. Our audience knows the list can't be bought.":
      "Nach Leistung ausgewählt zu werden, ist mehr wert als jede Anzeige. Unser Publikum weiß, dass die Liste nicht käuflich ist.",
    "Performance-based": "Leistungsbasiert",
    "You only ever pay through standard booking commission — there are no listing or placement fees.":
      "Du zahlst immer nur über die übliche Buchungsprovision – es gibt keine Listungs- oder Platzierungsgebühren.",
    "Put your hotel forward": "Schlag dein Hotel vor",
    "Send us your property and why it belongs on the list. We research every submission, though we can only feature a handful per city.":
      "Schick uns dein Haus und warum es auf die Liste gehört. Wir prüfen jede Einreichung, auch wenn wir pro Stadt nur eine Handvoll zeigen können.",
    "Privacy Policy — Wanderwise": "Datenschutzerklärung — Wanderwise",
    "Legal": "Rechtliches",
    "The short version: we collect as little as we can, we never sell it, and we tell you exactly what happens to it.":
      "Kurz gesagt: Wir erheben so wenig wie möglich, verkaufen es nie und sagen dir genau, was damit passiert.",
    "Last updated · June 2026": "Zuletzt aktualisiert · Juni 2026",
    "On this page": "Auf dieser Seite",
    "What we collect": "Was wir erheben",
    "How we use it": "Wie wir es nutzen",
    "Cookies & storage": "Cookies & Speicher",
    "Booking partners": "Buchungspartner",
    "Data retention": "Datenaufbewahrung",
    "Your rights": "Deine Rechte",
    "Children": "Kinder",
    "Changes": "Änderungen",
    "<strong>Email address</strong> — only when you subscribe to deal alerts, join a waitlist, or create an account.":
      "<strong>E-Mail-Adresse</strong> – nur, wenn du Angebots-Alarme abonnierst, einer Warteliste beitrittst oder ein Konto erstellst.",
    "<strong>Account details</strong> — if you register, your name and a securely hashed password. We never store your password in readable form.":
      "<strong>Kontodaten</strong> – wenn du dich registrierst, deinen Namen und ein sicher gehashtes Passwort. Wir speichern dein Passwort nie in lesbarer Form.",
    "<strong>Usage analytics</strong> — anonymous events such as page views and searches, used to understand what's useful. IP addresses are stored only as a salted, truncated hash; we do not keep raw IPs.":
      "<strong>Nutzungsanalyse</strong> – anonyme Ereignisse wie Seitenaufrufe und Suchen, um zu verstehen, was nützlich ist. IP-Adressen werden nur als gesalzener, gekürzter Hash gespeichert; wir behalten keine rohen IPs.",
    "To send the alerts or updates you asked for, to operate and improve the site, and to understand which destinations and features people find valuable. That's it. We do not build advertising profiles and we do not sell or rent your data to anyone.":
      "Um die Alarme oder Updates zu senden, die du angefordert hast, die Seite zu betreiben und zu verbessern und zu verstehen, welche Ziele und Funktionen für Menschen wertvoll sind. Mehr nicht. Wir erstellen keine Werbeprofile und verkaufen oder vermieten deine Daten an niemanden.",
    "We use your browser's local storage to remember your preferences — language, currency, and, if you log in, your session — so the site works the way you left it. We don't use third-party advertising cookies. Our booking partners may set their own cookies once you click through to them; those are governed by their policies.":
      "Wir nutzen den lokalen Speicher deines Browsers, um deine Einstellungen zu merken – Sprache, Währung und, wenn du angemeldet bist, deine Sitzung –, damit die Seite so funktioniert, wie du sie verlassen hast. Wir verwenden keine Werbe-Cookies von Drittanbietern. Unsere Buchungspartner können eigene Cookies setzen, sobald du zu ihnen durchklickst; dafür gelten deren Richtlinien.",
    "When you search flights or click through to book, we work with partners including <em>Booking.com</em> and <em>Travelpayouts</em>. Following one of our links may pass a referral identifier so the partner can attribute a booking to us. We receive a commission, but we do not receive your payment details — those stay between you and the partner.":
      "Wenn du Flüge suchst oder zur Buchung durchklickst, arbeiten wir mit Partnern wie <em>Booking.com</em> und <em>Travelpayouts</em> zusammen. Beim Folgen eines unserer Links kann eine Referral-Kennung übergeben werden, damit der Partner uns eine Buchung zuordnen kann. Wir erhalten eine Provision, aber nicht deine Zahlungsdaten – die bleiben zwischen dir und dem Partner.",
    "We keep your email for as long as you remain subscribed or hold an account. Analytics events are retained only as long as they're useful and are never tied to your identity. Ask us to delete your data and we will.":
      "Wir bewahren deine E-Mail so lange auf, wie du abonniert bist oder ein Konto hast. Analyse-Ereignisse werden nur so lange aufbewahrt, wie sie nützlich sind, und nie mit deiner Identität verknüpft. Bitte uns, deine Daten zu löschen, und wir tun es.",
    "You can unsubscribe from any email using the link in it, request a copy of what we hold, or ask us to delete your account and data entirely. Email <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> and we'll take care of it.":
      "Du kannst dich über den Link in jeder E-Mail abmelden, eine Kopie der bei uns gespeicherten Daten anfordern oder uns bitten, dein Konto und deine Daten vollständig zu löschen. Schreib an <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a>, und wir kümmern uns darum.",
    "Wanderwise isn't directed at children under 16, and we don't knowingly collect their data.":
      "Wanderwise richtet sich nicht an Kinder unter 16, und wir erheben deren Daten nicht wissentlich.",
    "If we make a material change, we'll update the date at the top of this page and, where appropriate, let subscribers know by email.":
      "Bei einer wesentlichen Änderung aktualisieren wir das Datum oben auf dieser Seite und informieren Abonnenten gegebenenfalls per E-Mail.",
    "Terms of Service — Wanderwise": "Nutzungsbedingungen — Wanderwise",
    "Plain-language terms for using Wanderwise. By using the site, you agree to them.":
      "Verständliche Bedingungen für die Nutzung von Wanderwise. Mit der Nutzung der Seite stimmst du ihnen zu.",
    "Using Wanderwise": "Wanderwise nutzen",
    "Bookings with partners": "Buchungen bei Partnern",
    "Prices & availability": "Preise & Verfügbarkeit",
    "Affiliate relationship": "Affiliate-Beziehung",
    "Acceptable use": "Zulässige Nutzung",
    "Intellectual property": "Geistiges Eigentum",
    "No warranty": "Keine Gewährleistung",
    "Wanderwise is an editorial travel index and search tool. We help you discover hotels and find live flight prices, then connect you to third-party partners to complete a booking. The content is provided for general information and to help you plan.":
      "Wanderwise ist ein redaktioneller Reise-Index und ein Suchwerkzeug. Wir helfen dir, Hotels zu entdecken und Live-Flugpreise zu finden, und verbinden dich dann mit Drittpartnern, um eine Buchung abzuschließen. Die Inhalte dienen der allgemeinen Information und der Reiseplanung.",
    "If you create an account, you're responsible for keeping your password secure and for activity under your account. Give us accurate information, and let us know if you suspect unauthorised access.":
      "Wenn du ein Konto erstellst, bist du dafür verantwortlich, dein Passwort sicher zu halten, und für Aktivitäten unter deinem Konto. Gib uns korrekte Angaben und informiere uns, wenn du unbefugten Zugriff vermutest.",
    "We are not a travel agent and we don't sell flights or hotel rooms. Every booking is a contract between you and the relevant partner (for example <em>Booking.com</em>, an airline, or an agency). Their terms, payment, cancellation and refund policies apply. Wanderwise is not a party to that contract.":
      "Wir sind kein Reisebüro und verkaufen keine Flüge oder Hotelzimmer. Jede Buchung ist ein Vertrag zwischen dir und dem jeweiligen Partner (zum Beispiel <em>Booking.com</em>, einer Airline oder einer Agentur). Es gelten deren Bedingungen sowie Zahlungs-, Storno- und Erstattungsrichtlinien. Wanderwise ist nicht Vertragspartei.",
    "Travel prices change constantly. The prices we show are drawn from live search or recent data and are indicative — the figure that counts is the one confirmed by the partner at checkout. We can't guarantee any price, fare class or availability.":
      "Reisepreise ändern sich ständig. Die angezeigten Preise stammen aus der Live-Suche oder aus aktuellen Daten und sind Richtwerte – maßgeblich ist der Betrag, den der Partner an der Kasse bestätigt. Wir können keinen Preis, keine Tarifklasse und keine Verfügbarkeit garantieren.",
    "We earn commission when you book through our links, at no extra cost to you. This is described in full in our <a href=\"disclosure.html\">Affiliate Disclosure</a>. It does not change the price you pay or influence our editorial picks.":
      "Wir erhalten eine Provision, wenn du über unsere Links buchst – ohne Mehrkosten für dich. Das ist ausführlich in unserer <a href=\"disclosure.html\">Affiliate-Offenlegung</a> beschrieben. Es ändert weder den Preis, den du zahlst, noch beeinflusst es unsere redaktionelle Auswahl.",
    "Don't misuse the site: no scraping at scale, no attempts to break or overload our systems, no using the content to build a competing index without permission. Our rate limits and protections exist to keep the service available for everyone.":
      "Missbrauche die Seite nicht: kein groß angelegtes Scraping, keine Versuche, unsere Systeme zu beschädigen oder zu überlasten, keine Nutzung der Inhalte, um ohne Erlaubnis einen konkurrierenden Index aufzubauen. Unsere Ratenbegrenzungen und Schutzmaßnahmen sorgen dafür, dass der Dienst für alle verfügbar bleibt.",
    "Our writing, design, logo and curation are owned by Wanderwise. You're welcome to link to us and quote briefly with attribution; please don't republish our content wholesale.":
      "Unsere Texte, unser Design, unser Logo und unsere Kuratierung gehören Wanderwise. Du darfst gerne auf uns verlinken und mit Quellenangabe kurz zitieren; bitte veröffentliche unsere Inhalte nicht in Gänze erneut.",
    "The site is provided \"as is\". We work hard to be accurate but can't warrant that every detail or price is error-free or current. To the fullest extent permitted by law, Wanderwise isn't liable for losses arising from your use of the site or from any booking you make with a partner.":
      "Die Seite wird „wie besehen“ bereitgestellt. Wir bemühen uns sehr um Genauigkeit, können aber nicht gewährleisten, dass jedes Detail oder jeder Preis fehlerfrei oder aktuell ist. Soweit gesetzlich zulässig, haftet Wanderwise nicht für Schäden, die aus deiner Nutzung der Seite oder aus einer Buchung bei einem Partner entstehen.",
    "We may update these terms as the service evolves. We'll revise the date above when we do; continuing to use the site means you accept the current version.":
      "Wir können diese Bedingungen anpassen, während sich der Dienst weiterentwickelt. Dann aktualisieren wir das Datum oben; die weitere Nutzung der Seite bedeutet, dass du die aktuelle Version akzeptierst.",
    "Questions about these terms? Email <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.":
      "Fragen zu diesen Bedingungen? Schreib an <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.",
  });
  Object.assign(L.fr, {
    "Press — Wanderwise": "Presse — Wanderwise",
    "Press & Media": "Presse & médias",
    "Press <em>kit</em>": "<em>Kit</em> presse",
    "Writing about Wanderwise? Here's the boilerplate, the facts, and the fastest way to reach a human.":
      "Vous écrivez sur Wanderwise ? Voici le texte de présentation, les faits et le moyen le plus rapide de joindre un humain.",
    "Founded": "Fondé en",
    "cities live": "villes en ligne",
    "remote": "à distance",
    "paid placement": "placement payant",
    "About Wanderwise": "À propos de Wanderwise",
    "Wanderwise is an editorial travel index. We hand-pick a short list of hotels for each city we cover and run live flight search across the rest of the world, so travellers see real prices in one place — without the markup, the fake urgency, or the wall of ten thousand results.":
      "Wanderwise est un index de voyage éditorial. Nous sélectionnons à la main une courte liste d'hôtels pour chaque ville couverte et proposons une recherche de vols en direct pour le reste du monde, afin que les voyageurs voient de vrais prix au même endroit — sans majoration, sans fausse urgence, sans mur de dix mille résultats.",
    "We make money through affiliate commissions when readers book, never through paid placement. What we recommend is what we'd book ourselves.":
      "Nous gagnons de l'argent grâce aux commissions d'affiliation lorsque les lecteurs réservent, jamais par placement payant. Ce que nous recommandons, c'est ce que nous réserverions nous-mêmes.",
    "Quick facts": "En bref",
    "What it is": "Ce que c'est",
    "Business model": "Modèle économique",
    "Curated hotels plus live flight search, in one honest interface.":
      "Des hôtels sélectionnés et une recherche de vols en direct, dans une seule interface honnête.",
    "Affiliate commission (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) — no pay-for-placement.":
      "Commission d'affiliation (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) — aucun placement payant.",
    "Coverage": "Couverture",
    "Tokyo, Paris and Bali live today, with cities added only after first-hand research.":
      "Tokyo, Paris et Bali sont en ligne aujourd'hui, d'autres villes n'étant ajoutées qu'après recherche de première main.",
    "Headquarters": "Siège",
    "Fully remote.": "Entièrement à distance.",
    "Brand assets": "Éléments de marque",
    "Logo pack": "Pack de logos",
    "Wordmark and mark in SVG, on light and dark backgrounds.":
      "Logotype et symbole en SVG, sur fonds clair et sombre.",
    "Download →": "Télécharger →",
    "Brand guidelines": "Charte de marque",
    "Colours, typography and usage rules. Request the latest PDF.":
      "Couleurs, typographie et règles d'usage. Demandez le dernier PDF.",
    "Request →": "Demander →",
    "Imagery & screenshots": "Images & captures",
    "Product screenshots and approved photography for editorial use.":
      "Captures du produit et photos approuvées pour un usage éditorial.",
    "Media enquiries": "Demandes presse",
    "Interviews, quotes, fact-checks, or anything on deadline — we try to reply within one business day.":
      "Interviews, citations, vérifications ou tout ce qui est urgent — nous tâchons de répondre sous un jour ouvré.",
    "For Hoteliers — Wanderwise": "Pour les hôteliers — Wanderwise",
    "Wanderwise <em>for Hotels</em>": "Wanderwise <em>pour les hôtels</em>",
    "We send engaged travellers who are ready to book. We can't be bought — but we can be earned. Here's exactly how it works.":
      "Nous envoyons des voyageurs engagés, prêts à réserver. On ne peut pas nous acheter — mais on peut nous mériter. Voici exactement comment cela fonctionne.",
    "Submit your hotel": "Proposer votre hôtel",
    "No listing fees · commission only": "Pas de frais d'inscription · commission uniquement",
    "How a listing works": "Comment fonctionne une inscription",
    "We feature a short, hand-picked list of hotels per city. There is no advertising tier and no sponsored slot — every property on a list is there because it cleared our criteria, full stop. You cannot pay to be added, and you cannot pay to stay.":
      "Nous présentons une courte liste d'hôtels choisis à la main par ville. Il n'y a ni offre publicitaire ni emplacement sponsorisé — chaque établissement figurant sur une liste y est parce qu'il a satisfait à nos critères, point. On ne peut pas payer pour y être ajouté, ni payer pour y rester.",
    "When a reader books your hotel through us, we earn a standard affiliate commission from the booking partner. That's the entire commercial relationship. It does not buy influence over the list.":
      "Lorsqu'un lecteur réserve votre hôtel via nous, nous touchons une commission d'affiliation standard du partenaire de réservation. C'est toute la relation commerciale. Elle n'achète aucune influence sur la liste.",
    "What we look for": "Ce que nous recherchons",
    "Value for the price": "Le rapport qualité-prix",
    "We judge every property against its own rate, not a luxury scale. Overdeliver for what you charge and you're in the conversation.":
      "Nous jugeons chaque établissement par rapport à son propre tarif, pas à une échelle de luxe. Offrez plus que ce que vous facturez et vous entrez dans la discussion.",
    "Consistency": "La régularité",
    "A great room on a good night isn't enough. We look for properties that deliver the same experience across seasons and room categories.":
      "Une belle chambre un bon soir ne suffit pas. Nous cherchons des établissements qui offrent la même expérience selon les saisons et les catégories de chambres.",
    "A reason to exist": "Une raison d'exister",
    "Location, design, service, a point of view — something that makes a traveller glad they chose you over the place next door.":
      "Emplacement, design, service, un point de vue — quelque chose qui fait qu'un voyageur se félicite de vous avoir choisi plutôt que l'adresse d'à côté.",
    "Honest operations": "Une gestion honnête",
    "Transparent pricing, no surprise resort fees, and guest treatment that matches the promise on your website.":
      "Des prix transparents, pas de frais de complexe surprises et un accueil des clients à la hauteur de la promesse de votre site.",
    "Why be on a list": "Pourquoi figurer sur une liste",
    "Qualified guests": "Des clients qualifiés",
    "Readers arrive having already decided to trust the shortlist. They book more and bounce less.":
      "Les lecteurs arrivent en ayant déjà décidé de faire confiance à la sélection. Ils réservent plus et repartent moins.",
    "No pay-to-play": "Pas de « payer pour figurer »",
    "Being chosen on merit is worth more than any ad. Our audience knows the list can't be bought.":
      "Être choisi au mérite vaut plus que n'importe quelle publicité. Notre audience sait que la liste ne s'achète pas.",
    "Performance-based": "Au résultat",
    "You only ever pay through standard booking commission — there are no listing or placement fees.":
      "Vous ne payez jamais qu'au travers de la commission de réservation standard — aucun frais d'inscription ni de placement.",
    "Put your hotel forward": "Proposez votre hôtel",
    "Send us your property and why it belongs on the list. We research every submission, though we can only feature a handful per city.":
      "Envoyez-nous votre établissement et pourquoi il mérite sa place. Nous étudions chaque proposition, même si nous ne pouvons en présenter qu'une poignée par ville.",
    "Privacy Policy — Wanderwise": "Politique de confidentialité — Wanderwise",
    "Legal": "Mentions légales",
    "The short version: we collect as little as we can, we never sell it, and we tell you exactly what happens to it.":
      "En bref : nous collectons le moins possible, ne le vendons jamais et vous disons exactement ce qu'il advient de vos données.",
    "Last updated · June 2026": "Dernière mise à jour · juin 2026",
    "On this page": "Sur cette page",
    "What we collect": "Ce que nous collectons",
    "How we use it": "Comment nous l'utilisons",
    "Cookies & storage": "Cookies & stockage",
    "Booking partners": "Partenaires de réservation",
    "Data retention": "Conservation des données",
    "Your rights": "Vos droits",
    "Children": "Enfants",
    "Changes": "Modifications",
    "<strong>Email address</strong> — only when you subscribe to deal alerts, join a waitlist, or create an account.":
      "<strong>Adresse e-mail</strong> — uniquement si vous vous abonnez aux alertes, rejoignez une liste d'attente ou créez un compte.",
    "<strong>Account details</strong> — if you register, your name and a securely hashed password. We never store your password in readable form.":
      "<strong>Données du compte</strong> — si vous vous inscrivez, votre nom et un mot de passe haché de façon sécurisée. Nous ne stockons jamais votre mot de passe en clair.",
    "<strong>Usage analytics</strong> — anonymous events such as page views and searches, used to understand what's useful. IP addresses are stored only as a salted, truncated hash; we do not keep raw IPs.":
      "<strong>Statistiques d'usage</strong> — événements anonymes tels que pages vues et recherches, pour comprendre ce qui est utile. Les adresses IP ne sont conservées que sous forme de hachage salé et tronqué ; nous ne gardons pas d'IP brutes.",
    "To send the alerts or updates you asked for, to operate and improve the site, and to understand which destinations and features people find valuable. That's it. We do not build advertising profiles and we do not sell or rent your data to anyone.":
      "Pour envoyer les alertes ou mises à jour demandées, exploiter et améliorer le site, et comprendre quelles destinations et fonctionnalités sont utiles. C'est tout. Nous ne créons pas de profils publicitaires et ne vendons ni ne louons vos données à quiconque.",
    "We use your browser's local storage to remember your preferences — language, currency, and, if you log in, your session — so the site works the way you left it. We don't use third-party advertising cookies. Our booking partners may set their own cookies once you click through to them; those are governed by their policies.":
      "Nous utilisons le stockage local de votre navigateur pour mémoriser vos préférences — langue, devise et, si vous êtes connecté, votre session — afin que le site reste tel que vous l'avez laissé. Nous n'utilisons pas de cookies publicitaires tiers. Nos partenaires de réservation peuvent déposer leurs propres cookies dès que vous cliquez vers eux ; ceux-ci relèvent de leurs politiques.",
    "When you search flights or click through to book, we work with partners including <em>Booking.com</em> and <em>Travelpayouts</em>. Following one of our links may pass a referral identifier so the partner can attribute a booking to us. We receive a commission, but we do not receive your payment details — those stay between you and the partner.":
      "Lorsque vous cherchez des vols ou cliquez pour réserver, nous travaillons avec des partenaires dont <em>Booking.com</em> et <em>Travelpayouts</em>. Suivre l'un de nos liens peut transmettre un identifiant de parrainage afin que le partenaire puisse nous attribuer une réservation. Nous recevons une commission, mais pas vos informations de paiement — elles restent entre vous et le partenaire.",
    "We keep your email for as long as you remain subscribed or hold an account. Analytics events are retained only as long as they're useful and are never tied to your identity. Ask us to delete your data and we will.":
      "Nous conservons votre e-mail tant que vous êtes abonné ou que vous avez un compte. Les événements analytiques ne sont conservés que tant qu'ils sont utiles et ne sont jamais liés à votre identité. Demandez-nous de supprimer vos données et nous le ferons.",
    "You can unsubscribe from any email using the link in it, request a copy of what we hold, or ask us to delete your account and data entirely. Email <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> and we'll take care of it.":
      "Vous pouvez vous désabonner de tout e-mail via le lien qu'il contient, demander une copie de ce que nous détenons, ou nous demander de supprimer entièrement votre compte et vos données. Écrivez à <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> et nous nous en occuperons.",
    "Wanderwise isn't directed at children under 16, and we don't knowingly collect their data.":
      "Wanderwise ne s'adresse pas aux enfants de moins de 16 ans, et nous ne collectons pas sciemment leurs données.",
    "If we make a material change, we'll update the date at the top of this page and, where appropriate, let subscribers know by email.":
      "En cas de changement important, nous mettrons à jour la date en haut de cette page et, le cas échéant, informerons les abonnés par e-mail.",
    "Terms of Service — Wanderwise": "Conditions d'utilisation — Wanderwise",
    "Plain-language terms for using Wanderwise. By using the site, you agree to them.":
      "Des conditions en langage clair pour utiliser Wanderwise. En utilisant le site, vous les acceptez.",
    "Using Wanderwise": "Utiliser Wanderwise",
    "Bookings with partners": "Réservations avec les partenaires",
    "Prices & availability": "Prix & disponibilité",
    "Affiliate relationship": "Relation d'affiliation",
    "Acceptable use": "Usage acceptable",
    "Intellectual property": "Propriété intellectuelle",
    "No warranty": "Aucune garantie",
    "Wanderwise is an editorial travel index and search tool. We help you discover hotels and find live flight prices, then connect you to third-party partners to complete a booking. The content is provided for general information and to help you plan.":
      "Wanderwise est un index de voyage éditorial et un outil de recherche. Nous vous aidons à découvrir des hôtels et à trouver des prix de vols en direct, puis vous mettons en relation avec des partenaires tiers pour finaliser une réservation. Le contenu est fourni à titre d'information générale et pour vous aider à planifier.",
    "If you create an account, you're responsible for keeping your password secure and for activity under your account. Give us accurate information, and let us know if you suspect unauthorised access.":
      "Si vous créez un compte, vous êtes responsable de la sécurité de votre mot de passe et de l'activité sur votre compte. Donnez-nous des informations exactes et prévenez-nous si vous soupçonnez un accès non autorisé.",
    "We are not a travel agent and we don't sell flights or hotel rooms. Every booking is a contract between you and the relevant partner (for example <em>Booking.com</em>, an airline, or an agency). Their terms, payment, cancellation and refund policies apply. Wanderwise is not a party to that contract.":
      "Nous ne sommes pas une agence de voyages et ne vendons ni vols ni chambres d'hôtel. Chaque réservation est un contrat entre vous et le partenaire concerné (par exemple <em>Booking.com</em>, une compagnie aérienne ou une agence). Leurs conditions et leurs politiques de paiement, d'annulation et de remboursement s'appliquent. Wanderwise n'est pas partie à ce contrat.",
    "Travel prices change constantly. The prices we show are drawn from live search or recent data and are indicative — the figure that counts is the one confirmed by the partner at checkout. We can't guarantee any price, fare class or availability.":
      "Les prix des voyages changent sans cesse. Les prix que nous affichons proviennent d'une recherche en direct ou de données récentes et sont indicatifs — le montant qui compte est celui confirmé par le partenaire au paiement. Nous ne pouvons garantir aucun prix, classe tarifaire ni disponibilité.",
    "We earn commission when you book through our links, at no extra cost to you. This is described in full in our <a href=\"disclosure.html\">Affiliate Disclosure</a>. It does not change the price you pay or influence our editorial picks.":
      "Nous touchons une commission lorsque vous réservez via nos liens, sans frais supplémentaires pour vous. C'est décrit en détail dans notre <a href=\"disclosure.html\">page Transparence sur l'affiliation</a>. Cela ne change pas le prix que vous payez ni n'influence nos choix éditoriaux.",
    "Don't misuse the site: no scraping at scale, no attempts to break or overload our systems, no using the content to build a competing index without permission. Our rate limits and protections exist to keep the service available for everyone.":
      "N'abusez pas du site : pas de scraping à grande échelle, pas de tentatives de casser ou de surcharger nos systèmes, pas d'utilisation du contenu pour bâtir un index concurrent sans autorisation. Nos limites de débit et nos protections existent pour maintenir le service disponible pour tous.",
    "Our writing, design, logo and curation are owned by Wanderwise. You're welcome to link to us and quote briefly with attribution; please don't republish our content wholesale.":
      "Nos textes, notre design, notre logo et notre sélection appartiennent à Wanderwise. Vous pouvez créer un lien vers nous et citer brièvement avec attribution ; merci de ne pas republier l'intégralité de notre contenu.",
    "The site is provided \"as is\". We work hard to be accurate but can't warrant that every detail or price is error-free or current. To the fullest extent permitted by law, Wanderwise isn't liable for losses arising from your use of the site or from any booking you make with a partner.":
      "Le site est fourni « tel quel ». Nous nous efforçons d'être exacts mais ne pouvons garantir que chaque détail ou prix est sans erreur ou à jour. Dans toute la mesure permise par la loi, Wanderwise n'est pas responsable des pertes découlant de votre utilisation du site ou de toute réservation effectuée auprès d'un partenaire.",
    "We may update these terms as the service evolves. We'll revise the date above when we do; continuing to use the site means you accept the current version.":
      "Nous pouvons mettre à jour ces conditions à mesure que le service évolue. Nous réviserons la date ci-dessus le cas échéant ; continuer à utiliser le site vaut acceptation de la version en vigueur.",
    "Questions about these terms? Email <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.":
      "Des questions sur ces conditions ? Écrivez à <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.",
  });
  Object.assign(L.es, {
    "Press — Wanderwise": "Prensa — Wanderwise",
    "Press & Media": "Prensa y medios",
    "Press <em>kit</em>": "<em>Kit</em> de prensa",
    "Writing about Wanderwise? Here's the boilerplate, the facts, and the fastest way to reach a human.":
      "¿Escribes sobre Wanderwise? Aquí tienes el texto base, los datos y la vía más rápida para hablar con una persona.",
    "Founded": "Fundada en",
    "cities live": "ciudades activas",
    "remote": "en remoto",
    "paid placement": "colocación pagada",
    "About Wanderwise": "Sobre Wanderwise",
    "Wanderwise is an editorial travel index. We hand-pick a short list of hotels for each city we cover and run live flight search across the rest of the world, so travellers see real prices in one place — without the markup, the fake urgency, or the wall of ten thousand results.":
      "Wanderwise es un índice de viajes editorial. Seleccionamos a mano una lista corta de hoteles para cada ciudad que cubrimos y ofrecemos búsqueda de vuelos en vivo para el resto del mundo, de modo que los viajeros vean precios reales en un solo lugar, sin recargos, sin urgencia falsa ni un muro de diez mil resultados.",
    "We make money through affiliate commissions when readers book, never through paid placement. What we recommend is what we'd book ourselves.":
      "Ganamos dinero mediante comisiones de afiliación cuando los lectores reservan, nunca mediante colocación pagada. Lo que recomendamos es lo que reservaríamos nosotros mismos.",
    "Quick facts": "Datos rápidos",
    "What it is": "Qué es",
    "Business model": "Modelo de negocio",
    "Curated hotels plus live flight search, in one honest interface.":
      "Hoteles seleccionados y búsqueda de vuelos en vivo, en una interfaz honesta.",
    "Affiliate commission (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) — no pay-for-placement.":
      "Comisión de afiliación (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>): sin pago por aparecer.",
    "Coverage": "Cobertura",
    "Tokyo, Paris and Bali live today, with cities added only after first-hand research.":
      "Tokio, París y Bali están activas hoy, y solo añadimos ciudades tras una investigación de primera mano.",
    "Headquarters": "Sede",
    "Fully remote.": "Totalmente en remoto.",
    "Brand assets": "Recursos de marca",
    "Logo pack": "Pack de logos",
    "Wordmark and mark in SVG, on light and dark backgrounds.":
      "Logotipo y símbolo en SVG, sobre fondos claro y oscuro.",
    "Download →": "Descargar →",
    "Brand guidelines": "Guía de marca",
    "Colours, typography and usage rules. Request the latest PDF.":
      "Colores, tipografía y reglas de uso. Solicita el PDF más reciente.",
    "Request →": "Solicitar →",
    "Imagery & screenshots": "Imágenes y capturas",
    "Product screenshots and approved photography for editorial use.":
      "Capturas del producto y fotografía aprobada para uso editorial.",
    "Media enquiries": "Consultas de prensa",
    "Interviews, quotes, fact-checks, or anything on deadline — we try to reply within one business day.":
      "Entrevistas, citas, verificaciones o cualquier cosa con plazo: intentamos responder en un día hábil.",
    "For Hoteliers — Wanderwise": "Para hoteleros — Wanderwise",
    "Wanderwise <em>for Hotels</em>": "Wanderwise <em>para hoteles</em>",
    "We send engaged travellers who are ready to book. We can't be bought — but we can be earned. Here's exactly how it works.":
      "Enviamos viajeros comprometidos y listos para reservar. No se nos puede comprar, pero sí ganar. Así es exactamente cómo funciona.",
    "Submit your hotel": "Envía tu hotel",
    "No listing fees · commission only": "Sin cuotas de listado · solo comisión",
    "How a listing works": "Cómo funciona un listado",
    "We feature a short, hand-picked list of hotels per city. There is no advertising tier and no sponsored slot — every property on a list is there because it cleared our criteria, full stop. You cannot pay to be added, and you cannot pay to stay.":
      "Mostramos una lista corta y elegida a mano de hoteles por ciudad. No hay nivel publicitario ni hueco patrocinado: cada alojamiento de una lista está ahí porque superó nuestros criterios, punto. No se puede pagar por entrar ni pagar por quedarse.",
    "When a reader books your hotel through us, we earn a standard affiliate commission from the booking partner. That's the entire commercial relationship. It does not buy influence over the list.":
      "Cuando un lector reserva tu hotel a través de nosotros, ganamos una comisión de afiliación estándar del socio de reservas. Esa es toda la relación comercial. No compra influencia sobre la lista.",
    "What we look for": "Qué buscamos",
    "Value for the price": "Relación calidad-precio",
    "We judge every property against its own rate, not a luxury scale. Overdeliver for what you charge and you're in the conversation.":
      "Juzgamos cada alojamiento frente a su propia tarifa, no a una escala de lujo. Ofrece más de lo que cobras y entrarás en la conversación.",
    "Consistency": "Constancia",
    "A great room on a good night isn't enough. We look for properties that deliver the same experience across seasons and room categories.":
      "Una gran habitación en una buena noche no basta. Buscamos alojamientos que ofrezcan la misma experiencia en distintas temporadas y categorías de habitación.",
    "A reason to exist": "Una razón de ser",
    "Location, design, service, a point of view — something that makes a traveller glad they chose you over the place next door.":
      "Ubicación, diseño, servicio, un punto de vista: algo que haga que un viajero se alegre de haberte elegido a ti y no al de al lado.",
    "Honest operations": "Operación honesta",
    "Transparent pricing, no surprise resort fees, and guest treatment that matches the promise on your website.":
      "Precios transparentes, sin tarifas de resort sorpresa y un trato al huésped a la altura de la promesa de tu web.",
    "Why be on a list": "Por qué estar en una lista",
    "Qualified guests": "Huéspedes cualificados",
    "Readers arrive having already decided to trust the shortlist. They book more and bounce less.":
      "Los lectores llegan habiendo decidido ya confiar en la selección. Reservan más y rebotan menos.",
    "No pay-to-play": "Sin pagar por aparecer",
    "Being chosen on merit is worth more than any ad. Our audience knows the list can't be bought.":
      "Ser elegido por mérito vale más que cualquier anuncio. Nuestra audiencia sabe que la lista no se compra.",
    "Performance-based": "Según resultados",
    "You only ever pay through standard booking commission — there are no listing or placement fees.":
      "Solo pagas a través de la comisión de reserva estándar: no hay cuotas de listado ni de colocación.",
    "Put your hotel forward": "Propón tu hotel",
    "Send us your property and why it belongs on the list. We research every submission, though we can only feature a handful per city.":
      "Envíanos tu alojamiento y por qué merece estar en la lista. Investigamos cada propuesta, aunque solo podemos mostrar un puñado por ciudad.",
    "Privacy Policy — Wanderwise": "Política de privacidad — Wanderwise",
    "Legal": "Legal",
    "The short version: we collect as little as we can, we never sell it, and we tell you exactly what happens to it.":
      "La versión corta: recopilamos lo menos posible, nunca lo vendemos y te decimos exactamente qué pasa con ello.",
    "Last updated · June 2026": "Última actualización · junio de 2026",
    "On this page": "En esta página",
    "What we collect": "Qué recopilamos",
    "How we use it": "Cómo lo usamos",
    "Cookies & storage": "Cookies y almacenamiento",
    "Booking partners": "Socios de reservas",
    "Data retention": "Conservación de datos",
    "Your rights": "Tus derechos",
    "Children": "Menores",
    "Changes": "Cambios",
    "<strong>Email address</strong> — only when you subscribe to deal alerts, join a waitlist, or create an account.":
      "<strong>Dirección de correo</strong>: solo cuando te suscribes a alertas, te unes a una lista de espera o creas una cuenta.",
    "<strong>Account details</strong> — if you register, your name and a securely hashed password. We never store your password in readable form.":
      "<strong>Datos de la cuenta</strong>: si te registras, tu nombre y una contraseña cifrada de forma segura. Nunca guardamos tu contraseña en formato legible.",
    "<strong>Usage analytics</strong> — anonymous events such as page views and searches, used to understand what's useful. IP addresses are stored only as a salted, truncated hash; we do not keep raw IPs.":
      "<strong>Analítica de uso</strong>: eventos anónimos como vistas de página y búsquedas, para entender qué es útil. Las direcciones IP solo se guardan como un hash con sal y truncado; no conservamos IP en bruto.",
    "To send the alerts or updates you asked for, to operate and improve the site, and to understand which destinations and features people find valuable. That's it. We do not build advertising profiles and we do not sell or rent your data to anyone.":
      "Para enviar las alertas o novedades que pediste, operar y mejorar el sitio, y entender qué destinos y funciones resultan valiosos. Eso es todo. No creamos perfiles publicitarios ni vendemos ni alquilamos tus datos a nadie.",
    "We use your browser's local storage to remember your preferences — language, currency, and, if you log in, your session — so the site works the way you left it. We don't use third-party advertising cookies. Our booking partners may set their own cookies once you click through to them; those are governed by their policies.":
      "Usamos el almacenamiento local de tu navegador para recordar tus preferencias —idioma, moneda y, si inicias sesión, tu sesión— para que el sitio funcione como lo dejaste. No usamos cookies publicitarias de terceros. Nuestros socios de reservas pueden poner sus propias cookies cuando haces clic hacia ellos; esas se rigen por sus políticas.",
    "When you search flights or click through to book, we work with partners including <em>Booking.com</em> and <em>Travelpayouts</em>. Following one of our links may pass a referral identifier so the partner can attribute a booking to us. We receive a commission, but we do not receive your payment details — those stay between you and the partner.":
      "Cuando buscas vuelos o haces clic para reservar, trabajamos con socios como <em>Booking.com</em> y <em>Travelpayouts</em>. Seguir uno de nuestros enlaces puede pasar un identificador de referencia para que el socio nos atribuya una reserva. Recibimos una comisión, pero no recibimos tus datos de pago: esos quedan entre tú y el socio.",
    "We keep your email for as long as you remain subscribed or hold an account. Analytics events are retained only as long as they're useful and are never tied to your identity. Ask us to delete your data and we will.":
      "Conservamos tu correo mientras sigas suscrito o tengas una cuenta. Los eventos de analítica se conservan solo mientras son útiles y nunca se vinculan a tu identidad. Pídenos que borremos tus datos y lo haremos.",
    "You can unsubscribe from any email using the link in it, request a copy of what we hold, or ask us to delete your account and data entirely. Email <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> and we'll take care of it.":
      "Puedes darte de baja de cualquier correo usando el enlace que incluye, pedir una copia de lo que tenemos, o solicitar que borremos por completo tu cuenta y tus datos. Escribe a <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> y nos encargaremos.",
    "Wanderwise isn't directed at children under 16, and we don't knowingly collect their data.":
      "Wanderwise no está dirigido a menores de 16 años, y no recopilamos sus datos a sabiendas.",
    "If we make a material change, we'll update the date at the top of this page and, where appropriate, let subscribers know by email.":
      "Si hacemos un cambio importante, actualizaremos la fecha al inicio de esta página y, cuando proceda, avisaremos a los suscriptores por correo.",
    "Terms of Service — Wanderwise": "Términos del servicio — Wanderwise",
    "Plain-language terms for using Wanderwise. By using the site, you agree to them.":
      "Términos en lenguaje claro para usar Wanderwise. Al usar el sitio, los aceptas.",
    "Using Wanderwise": "Uso de Wanderwise",
    "Bookings with partners": "Reservas con socios",
    "Prices & availability": "Precios y disponibilidad",
    "Affiliate relationship": "Relación de afiliación",
    "Acceptable use": "Uso aceptable",
    "Intellectual property": "Propiedad intelectual",
    "No warranty": "Sin garantía",
    "Wanderwise is an editorial travel index and search tool. We help you discover hotels and find live flight prices, then connect you to third-party partners to complete a booking. The content is provided for general information and to help you plan.":
      "Wanderwise es un índice de viajes editorial y una herramienta de búsqueda. Te ayudamos a descubrir hoteles y a encontrar precios de vuelos en vivo, y luego te conectamos con socios externos para completar una reserva. El contenido se ofrece como información general y para ayudarte a planificar.",
    "If you create an account, you're responsible for keeping your password secure and for activity under your account. Give us accurate information, and let us know if you suspect unauthorised access.":
      "Si creas una cuenta, eres responsable de mantener segura tu contraseña y de la actividad bajo tu cuenta. Danos información veraz y avísanos si sospechas de un acceso no autorizado.",
    "We are not a travel agent and we don't sell flights or hotel rooms. Every booking is a contract between you and the relevant partner (for example <em>Booking.com</em>, an airline, or an agency). Their terms, payment, cancellation and refund policies apply. Wanderwise is not a party to that contract.":
      "No somos una agencia de viajes y no vendemos vuelos ni habitaciones de hotel. Cada reserva es un contrato entre tú y el socio correspondiente (por ejemplo <em>Booking.com</em>, una aerolínea o una agencia). Se aplican sus términos y sus políticas de pago, cancelación y reembolso. Wanderwise no es parte de ese contrato.",
    "Travel prices change constantly. The prices we show are drawn from live search or recent data and are indicative — the figure that counts is the one confirmed by the partner at checkout. We can't guarantee any price, fare class or availability.":
      "Los precios de viaje cambian constantemente. Los precios que mostramos provienen de búsqueda en vivo o de datos recientes y son orientativos: la cifra que cuenta es la que confirma el socio al pagar. No podemos garantizar ningún precio, clase tarifaria ni disponibilidad.",
    "We earn commission when you book through our links, at no extra cost to you. This is described in full in our <a href=\"disclosure.html\">Affiliate Disclosure</a>. It does not change the price you pay or influence our editorial picks.":
      "Ganamos comisión cuando reservas a través de nuestros enlaces, sin coste adicional para ti. Se describe por completo en nuestra <a href=\"disclosure.html\">Divulgación de afiliación</a>. No cambia el precio que pagas ni influye en nuestras elecciones editoriales.",
    "Don't misuse the site: no scraping at scale, no attempts to break or overload our systems, no using the content to build a competing index without permission. Our rate limits and protections exist to keep the service available for everyone.":
      "No hagas un mal uso del sitio: nada de scraping a gran escala, ningún intento de romper o sobrecargar nuestros sistemas, ni usar el contenido para crear un índice competidor sin permiso. Nuestros límites de uso y protecciones existen para mantener el servicio disponible para todos.",
    "Our writing, design, logo and curation are owned by Wanderwise. You're welcome to link to us and quote briefly with attribution; please don't republish our content wholesale.":
      "Nuestros textos, diseño, logotipo y selección son propiedad de Wanderwise. Puedes enlazarnos y citar brevemente con atribución; por favor, no republiques nuestro contenido en su totalidad.",
    "The site is provided \"as is\". We work hard to be accurate but can't warrant that every detail or price is error-free or current. To the fullest extent permitted by law, Wanderwise isn't liable for losses arising from your use of the site or from any booking you make with a partner.":
      "El sitio se ofrece «tal cual». Nos esforzamos por ser exactos, pero no podemos garantizar que cada detalle o precio esté libre de errores o actualizado. En la máxima medida permitida por la ley, Wanderwise no se hace responsable de pérdidas derivadas de tu uso del sitio o de cualquier reserva que hagas con un socio.",
    "We may update these terms as the service evolves. We'll revise the date above when we do; continuing to use the site means you accept the current version.":
      "Podemos actualizar estos términos a medida que el servicio evoluciona. Revisaremos la fecha de arriba cuando lo hagamos; seguir usando el sitio significa que aceptas la versión vigente.",
    "Questions about these terms? Email <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.":
      "¿Preguntas sobre estos términos? Escribe a <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.",
  });
  Object.assign(L.it, {
    "Press — Wanderwise": "Stampa — Wanderwise",
    "Press & Media": "Stampa e media",
    "Press <em>kit</em>": "<em>Kit</em> stampa",
    "Writing about Wanderwise? Here's the boilerplate, the facts, and the fastest way to reach a human.":
      "Stai scrivendo di Wanderwise? Ecco il testo di presentazione, i fatti e il modo più veloce per raggiungere una persona.",
    "Founded": "Fondata nel",
    "cities live": "città attive",
    "remote": "da remoto",
    "paid placement": "posizionamento a pagamento",
    "About Wanderwise": "Informazioni su Wanderwise",
    "Wanderwise is an editorial travel index. We hand-pick a short list of hotels for each city we cover and run live flight search across the rest of the world, so travellers see real prices in one place — without the markup, the fake urgency, or the wall of ten thousand results.":
      "Wanderwise è un indice di viaggio editoriale. Per ogni città che copriamo selezioniamo a mano una breve lista di hotel e offriamo la ricerca voli in tempo reale per il resto del mondo, così i viaggiatori vedono prezzi reali in un unico posto, senza sovrapprezzi, senza finta urgenza e senza un muro di diecimila risultati.",
    "We make money through affiliate commissions when readers book, never through paid placement. What we recommend is what we'd book ourselves.":
      "Guadagniamo tramite commissioni di affiliazione quando i lettori prenotano, mai con posizionamenti a pagamento. Ciò che consigliamo è ciò che prenoteremmo noi stessi.",
    "Quick facts": "In breve",
    "What it is": "Cos'è",
    "Business model": "Modello di business",
    "Curated hotels plus live flight search, in one honest interface.":
      "Hotel selezionati e ricerca voli in tempo reale, in un'unica interfaccia onesta.",
    "Affiliate commission (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) — no pay-for-placement.":
      "Commissione di affiliazione (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) — nessun posizionamento a pagamento.",
    "Coverage": "Copertura",
    "Tokyo, Paris and Bali live today, with cities added only after first-hand research.":
      "Tokyo, Parigi e Bali sono attive oggi, con nuove città aggiunte solo dopo ricerche di prima mano.",
    "Headquarters": "Sede",
    "Fully remote.": "Completamente da remoto.",
    "Brand assets": "Risorse di brand",
    "Logo pack": "Pacchetto loghi",
    "Wordmark and mark in SVG, on light and dark backgrounds.":
      "Logotipo e simbolo in SVG, su sfondi chiari e scuri.",
    "Download →": "Scarica →",
    "Brand guidelines": "Linee guida del brand",
    "Colours, typography and usage rules. Request the latest PDF.":
      "Colori, tipografia e regole d'uso. Richiedi l'ultimo PDF.",
    "Request →": "Richiedi →",
    "Imagery & screenshots": "Immagini e screenshot",
    "Product screenshots and approved photography for editorial use.":
      "Screenshot del prodotto e fotografie approvate per uso editoriale.",
    "Media enquiries": "Richieste stampa",
    "Interviews, quotes, fact-checks, or anything on deadline — we try to reply within one business day.":
      "Interviste, citazioni, verifiche o qualsiasi cosa con scadenza: cerchiamo di rispondere entro un giorno lavorativo.",
    "For Hoteliers — Wanderwise": "Per gli albergatori — Wanderwise",
    "Wanderwise <em>for Hotels</em>": "Wanderwise <em>per gli hotel</em>",
    "We send engaged travellers who are ready to book. We can't be bought — but we can be earned. Here's exactly how it works.":
      "Inviamo viaggiatori interessati e pronti a prenotare. Non si può comprarci — ma si può meritarci. Ecco esattamente come funziona.",
    "Submit your hotel": "Proponi il tuo hotel",
    "No listing fees · commission only": "Nessun costo di inserimento · solo commissione",
    "How a listing works": "Come funziona un inserimento",
    "We feature a short, hand-picked list of hotels per city. There is no advertising tier and no sponsored slot — every property on a list is there because it cleared our criteria, full stop. You cannot pay to be added, and you cannot pay to stay.":
      "Presentiamo una breve lista di hotel selezionati a mano per città. Non esiste un livello pubblicitario né uno spazio sponsorizzato: ogni struttura in una lista è lì perché ha superato i nostri criteri, punto. Non puoi pagare per essere aggiunto, né pagare per restare.",
    "When a reader books your hotel through us, we earn a standard affiliate commission from the booking partner. That's the entire commercial relationship. It does not buy influence over the list.":
      "Quando un lettore prenota il tuo hotel tramite noi, guadagniamo una commissione di affiliazione standard dal partner di prenotazione. È tutto qui il rapporto commerciale. Non compra alcuna influenza sulla lista.",
    "What we look for": "Cosa cerchiamo",
    "Value for the price": "Rapporto qualità-prezzo",
    "We judge every property against its own rate, not a luxury scale. Overdeliver for what you charge and you're in the conversation.":
      "Valutiamo ogni struttura rispetto alla propria tariffa, non a una scala di lusso. Offri più di quanto chiedi e sei in gioco.",
    "Consistency": "Costanza",
    "A great room on a good night isn't enough. We look for properties that deliver the same experience across seasons and room categories.":
      "Una bella camera in una buona serata non basta. Cerchiamo strutture che offrano la stessa esperienza tra stagioni e categorie di camera.",
    "A reason to exist": "Una ragione di esistere",
    "Location, design, service, a point of view — something that makes a traveller glad they chose you over the place next door.":
      "Posizione, design, servizio, un punto di vista: qualcosa che faccia felice un viaggiatore di aver scelto te invece del posto accanto.",
    "Honest operations": "Gestione onesta",
    "Transparent pricing, no surprise resort fees, and guest treatment that matches the promise on your website.":
      "Prezzi trasparenti, nessun costo resort a sorpresa e un trattamento degli ospiti all'altezza della promessa del tuo sito.",
    "Why be on a list": "Perché stare in una lista",
    "Qualified guests": "Ospiti qualificati",
    "Readers arrive having already decided to trust the shortlist. They book more and bounce less.":
      "I lettori arrivano avendo già deciso di fidarsi della selezione. Prenotano di più e abbandonano di meno.",
    "No pay-to-play": "Niente pay-to-play",
    "Being chosen on merit is worth more than any ad. Our audience knows the list can't be bought.":
      "Essere scelti per merito vale più di qualsiasi pubblicità. Il nostro pubblico sa che la lista non si può comprare.",
    "Performance-based": "Basato sui risultati",
    "You only ever pay through standard booking commission — there are no listing or placement fees.":
      "Paghi sempre e solo attraverso la commissione di prenotazione standard: non ci sono costi di inserimento o posizionamento.",
    "Put your hotel forward": "Candida il tuo hotel",
    "Send us your property and why it belongs on the list. We research every submission, though we can only feature a handful per city.":
      "Inviaci la tua struttura e perché merita di stare nella lista. Esaminiamo ogni candidatura, anche se possiamo presentarne solo una manciata per città.",
    "Privacy Policy — Wanderwise": "Informativa sulla privacy — Wanderwise",
    "Legal": "Note legali",
    "The short version: we collect as little as we can, we never sell it, and we tell you exactly what happens to it.":
      "In breve: raccogliamo il meno possibile, non lo vendiamo mai e ti diciamo esattamente cosa ne facciamo.",
    "Last updated · June 2026": "Ultimo aggiornamento · giugno 2026",
    "On this page": "In questa pagina",
    "What we collect": "Cosa raccogliamo",
    "How we use it": "Come li usiamo",
    "Cookies & storage": "Cookie e archiviazione",
    "Booking partners": "Partner di prenotazione",
    "Data retention": "Conservazione dei dati",
    "Your rights": "I tuoi diritti",
    "Children": "Minori",
    "Changes": "Modifiche",
    "<strong>Email address</strong> — only when you subscribe to deal alerts, join a waitlist, or create an account.":
      "<strong>Indirizzo email</strong> — solo quando ti iscrivi agli avvisi, entri in una lista d'attesa o crei un account.",
    "<strong>Account details</strong> — if you register, your name and a securely hashed password. We never store your password in readable form.":
      "<strong>Dati dell'account</strong> — se ti registri, il tuo nome e una password sottoposta ad hash in modo sicuro. Non memorizziamo mai la tua password in forma leggibile.",
    "<strong>Usage analytics</strong> — anonymous events such as page views and searches, used to understand what's useful. IP addresses are stored only as a salted, truncated hash; we do not keep raw IPs.":
      "<strong>Statistiche d'uso</strong> — eventi anonimi come visualizzazioni di pagina e ricerche, per capire cosa è utile. Gli indirizzi IP sono memorizzati solo come hash con salt e troncato; non conserviamo IP grezzi.",
    "To send the alerts or updates you asked for, to operate and improve the site, and to understand which destinations and features people find valuable. That's it. We do not build advertising profiles and we do not sell or rent your data to anyone.":
      "Per inviare gli avvisi o gli aggiornamenti che hai richiesto, gestire e migliorare il sito e capire quali destinazioni e funzioni risultano utili. Tutto qui. Non creiamo profili pubblicitari e non vendiamo né cediamo i tuoi dati a nessuno.",
    "We use your browser's local storage to remember your preferences — language, currency, and, if you log in, your session — so the site works the way you left it. We don't use third-party advertising cookies. Our booking partners may set their own cookies once you click through to them; those are governed by their policies.":
      "Usiamo l'archiviazione locale del tuo browser per ricordare le tue preferenze — lingua, valuta e, se accedi, la tua sessione — così il sito funziona come l'hai lasciato. Non usiamo cookie pubblicitari di terze parti. I nostri partner di prenotazione possono impostare i propri cookie quando li raggiungi con un clic; questi sono regolati dalle loro politiche.",
    "When you search flights or click through to book, we work with partners including <em>Booking.com</em> and <em>Travelpayouts</em>. Following one of our links may pass a referral identifier so the partner can attribute a booking to us. We receive a commission, but we do not receive your payment details — those stay between you and the partner.":
      "Quando cerchi voli o clicchi per prenotare, collaboriamo con partner tra cui <em>Booking.com</em> e <em>Travelpayouts</em>. Seguendo uno dei nostri link può essere trasmesso un identificativo di referral così che il partner possa attribuirci una prenotazione. Riceviamo una commissione, ma non riceviamo i tuoi dati di pagamento: quelli restano tra te e il partner.",
    "We keep your email for as long as you remain subscribed or hold an account. Analytics events are retained only as long as they're useful and are never tied to your identity. Ask us to delete your data and we will.":
      "Conserviamo la tua email finché resti iscritto o hai un account. Gli eventi analitici sono conservati solo finché sono utili e non sono mai collegati alla tua identità. Chiedici di cancellare i tuoi dati e lo faremo.",
    "You can unsubscribe from any email using the link in it, request a copy of what we hold, or ask us to delete your account and data entirely. Email <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> and we'll take care of it.":
      "Puoi annullare l'iscrizione da qualsiasi email tramite il link che contiene, richiedere una copia di ciò che abbiamo o chiederci di cancellare del tutto il tuo account e i tuoi dati. Scrivi a <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> e ce ne occuperemo.",
    "Wanderwise isn't directed at children under 16, and we don't knowingly collect their data.":
      "Wanderwise non è rivolto ai minori di 16 anni e non raccogliamo consapevolmente i loro dati.",
    "If we make a material change, we'll update the date at the top of this page and, where appropriate, let subscribers know by email.":
      "In caso di modifiche sostanziali, aggiorneremo la data in cima a questa pagina e, ove opportuno, avviseremo gli iscritti via email.",
    "Terms of Service — Wanderwise": "Termini di servizio — Wanderwise",
    "Plain-language terms for using Wanderwise. By using the site, you agree to them.":
      "Termini in linguaggio semplice per usare Wanderwise. Usando il sito, li accetti.",
    "Using Wanderwise": "Uso di Wanderwise",
    "Bookings with partners": "Prenotazioni con i partner",
    "Prices & availability": "Prezzi e disponibilità",
    "Affiliate relationship": "Rapporto di affiliazione",
    "Acceptable use": "Uso accettabile",
    "Intellectual property": "Proprietà intellettuale",
    "No warranty": "Nessuna garanzia",
    "Wanderwise is an editorial travel index and search tool. We help you discover hotels and find live flight prices, then connect you to third-party partners to complete a booking. The content is provided for general information and to help you plan.":
      "Wanderwise è un indice di viaggio editoriale e uno strumento di ricerca. Ti aiutiamo a scoprire hotel e a trovare prezzi di voli in tempo reale, poi ti mettiamo in contatto con partner terzi per completare una prenotazione. I contenuti sono forniti a scopo informativo generale e per aiutarti a pianificare.",
    "If you create an account, you're responsible for keeping your password secure and for activity under your account. Give us accurate information, and let us know if you suspect unauthorised access.":
      "Se crei un account, sei responsabile della sicurezza della tua password e dell'attività sul tuo account. Forniscici informazioni accurate e avvisaci se sospetti un accesso non autorizzato.",
    "We are not a travel agent and we don't sell flights or hotel rooms. Every booking is a contract between you and the relevant partner (for example <em>Booking.com</em>, an airline, or an agency). Their terms, payment, cancellation and refund policies apply. Wanderwise is not a party to that contract.":
      "Non siamo un'agenzia di viaggi e non vendiamo voli o camere d'albergo. Ogni prenotazione è un contratto tra te e il partner pertinente (ad esempio <em>Booking.com</em>, una compagnia aerea o un'agenzia). Si applicano i loro termini e le loro politiche di pagamento, cancellazione e rimborso. Wanderwise non è parte di tale contratto.",
    "Travel prices change constantly. The prices we show are drawn from live search or recent data and are indicative — the figure that counts is the one confirmed by the partner at checkout. We can't guarantee any price, fare class or availability.":
      "I prezzi di viaggio cambiano di continuo. I prezzi che mostriamo provengono da ricerche in tempo reale o da dati recenti e sono indicativi: la cifra che conta è quella confermata dal partner al pagamento. Non possiamo garantire alcun prezzo, classe tariffaria o disponibilità.",
    "We earn commission when you book through our links, at no extra cost to you. This is described in full in our <a href=\"disclosure.html\">Affiliate Disclosure</a>. It does not change the price you pay or influence our editorial picks.":
      "Guadagniamo una commissione quando prenoti tramite i nostri link, senza costi aggiuntivi per te. È descritto per intero nella nostra <a href=\"disclosure.html\">Informativa sull'affiliazione</a>. Non cambia il prezzo che paghi né influenza le nostre scelte editoriali.",
    "Don't misuse the site: no scraping at scale, no attempts to break or overload our systems, no using the content to build a competing index without permission. Our rate limits and protections exist to keep the service available for everyone.":
      "Non usare il sito in modo improprio: niente scraping su larga scala, nessun tentativo di danneggiare o sovraccaricare i nostri sistemi, nessun uso dei contenuti per costruire un indice concorrente senza permesso. I nostri limiti di frequenza e le protezioni servono a mantenere il servizio disponibile per tutti.",
    "Our writing, design, logo and curation are owned by Wanderwise. You're welcome to link to us and quote briefly with attribution; please don't republish our content wholesale.":
      "I nostri testi, il design, il logo e la curatela sono di proprietà di Wanderwise. Sei libero di linkarci e citare brevemente con attribuzione; ti preghiamo di non ripubblicare integralmente i nostri contenuti.",
    "The site is provided \"as is\". We work hard to be accurate but can't warrant that every detail or price is error-free or current. To the fullest extent permitted by law, Wanderwise isn't liable for losses arising from your use of the site or from any booking you make with a partner.":
      "Il sito è fornito «così com'è». Ci impegniamo a essere accurati ma non possiamo garantire che ogni dettaglio o prezzo sia privo di errori o aggiornato. Nella misura massima consentita dalla legge, Wanderwise non è responsabile per perdite derivanti dal tuo uso del sito o da qualsiasi prenotazione effettuata con un partner.",
    "We may update these terms as the service evolves. We'll revise the date above when we do; continuing to use the site means you accept the current version.":
      "Possiamo aggiornare questi termini man mano che il servizio evolve. Quando lo faremo, rivedremo la data qui sopra; continuare a usare il sito significa accettare la versione corrente.",
    "Questions about these terms? Email <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.":
      "Domande su questi termini? Scrivi a <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.",
  });
  Object.assign(L.ja, {
    "Press — Wanderwise": "報道関係 — Wanderwise",
    "Press & Media": "報道・メディア",
    "Press <em>kit</em>": "プレス<em>キット</em>",
    "Writing about Wanderwise? Here's the boilerplate, the facts, and the fastest way to reach a human.":
      "Wanderwise について書かれますか？ 定型の紹介文、事実、そして担当者に最短で連絡する方法はこちらです。",
    "Founded": "設立",
    "cities live": "都市が公開中",
    "remote": "リモート",
    "paid placement": "有料掲載",
    "About Wanderwise": "Wanderwise について",
    "Wanderwise is an editorial travel index. We hand-pick a short list of hotels for each city we cover and run live flight search across the rest of the world, so travellers see real prices in one place — without the markup, the fake urgency, or the wall of ten thousand results.":
      "Wanderwise は編集者によるトラベル・インデックスです。扱う都市ごとに短いホテルリストを手作業で選び、世界のほかの地域についてはライブのフライト検索を提供します。だから旅行者は、上乗せも、偽りの煽りも、1万件もの結果の壁もなく、実際の価格をひとつの場所で見られます。",
    "We make money through affiliate commissions when readers book, never through paid placement. What we recommend is what we'd book ourselves.":
      "私たちは読者が予約したときのアフィリエイト手数料で収益を得ており、有料掲載で得ることは決してありません。おすすめするのは、私たち自身が予約するものです。",
    "Quick facts": "概要データ",
    "What it is": "概要",
    "Business model": "ビジネスモデル",
    "Curated hotels plus live flight search, in one honest interface.":
      "厳選したホテルとライブのフライト検索を、ひとつの誠実なインターフェースで。",
    "Affiliate commission (<strong>Booking.com</strong>, <strong>Travelpayouts</strong>) — no pay-for-placement.":
      "アフィリエイト手数料（<strong>Booking.com</strong>、<strong>Travelpayouts</strong>）——有料掲載はなし。",
    "Coverage": "対象範囲",
    "Tokyo, Paris and Bali live today, with cities added only after first-hand research.":
      "現在は東京・パリ・バリが公開中。都市は実地調査を経てからのみ追加します。",
    "Headquarters": "本拠地",
    "Fully remote.": "完全リモート。",
    "Brand assets": "ブランド素材",
    "Logo pack": "ロゴパック",
    "Wordmark and mark in SVG, on light and dark backgrounds.":
      "ロゴタイプとシンボルの SVG、明・暗の背景用。",
    "Download →": "ダウンロード →",
    "Brand guidelines": "ブランドガイドライン",
    "Colours, typography and usage rules. Request the latest PDF.":
      "カラー、タイポグラフィ、使用ルール。最新の PDF をご請求ください。",
    "Request →": "リクエスト →",
    "Imagery & screenshots": "画像・スクリーンショット",
    "Product screenshots and approved photography for editorial use.":
      "製品のスクリーンショットと、編集利用が許可された写真。",
    "Media enquiries": "メディアのお問い合わせ",
    "Interviews, quotes, fact-checks, or anything on deadline — we try to reply within one business day.":
      "取材、コメント、事実確認、締め切りのあるご依頼まで——1営業日以内のご返信を心がけています。",
    "For Hoteliers — Wanderwise": "ホテル運営者向け — Wanderwise",
    "Wanderwise <em>for Hotels</em>": "ホテル向け <em>Wanderwise</em>",
    "We send engaged travellers who are ready to book. We can't be bought — but we can be earned. Here's exactly how it works.":
      "予約意欲の高い旅行者をお送りします。私たちはお金では動きません——でも、評価で勝ち取ることはできます。その仕組みを正確にご説明します。",
    "Submit your hotel": "ホテルを応募する",
    "No listing fees · commission only": "掲載料なし · 手数料のみ",
    "How a listing works": "掲載の仕組み",
    "We feature a short, hand-picked list of hotels per city. There is no advertising tier and no sponsored slot — every property on a list is there because it cleared our criteria, full stop. You cannot pay to be added, and you cannot pay to stay.":
      "私たちは都市ごとに、手作業で選んだ短いホテルリストを掲載します。広告枠もスポンサー枠もありません——リストに載るどの施設も、私たちの基準を満たしたから載っているのです、それだけです。お金で追加されることも、お金で残り続けることもできません。",
    "When a reader books your hotel through us, we earn a standard affiliate commission from the booking partner. That's the entire commercial relationship. It does not buy influence over the list.":
      "読者があなたのホテルを当サイト経由で予約すると、私たちは予約パートナーから標準的なアフィリエイト手数料を得ます。商業的な関係はそれだけです。それでリストへの影響力を買えるわけではありません。",
    "What we look for": "私たちが見るところ",
    "Value for the price": "価格に見合う価値",
    "We judge every property against its own rate, not a luxury scale. Overdeliver for what you charge and you're in the conversation.":
      "私たちは各施設を、豪華さの尺度ではなく、その料金に照らして評価します。請求額以上を提供すれば、候補に入ります。",
    "Consistency": "一貫性",
    "A great room on a good night isn't enough. We look for properties that deliver the same experience across seasons and room categories.":
      "良い晩の素晴らしい一室だけでは足りません。季節や客室タイプをまたいで同じ体験を届けられる施設を探します。",
    "A reason to exist": "存在する理由",
    "Location, design, service, a point of view — something that makes a traveller glad they chose you over the place next door.":
      "立地、デザイン、サービス、視点——隣の宿ではなくあなたを選んでよかったと旅行者に思わせる何か。",
    "Honest operations": "誠実な運営",
    "Transparent pricing, no surprise resort fees, and guest treatment that matches the promise on your website.":
      "透明な価格、不意のリゾート料金がないこと、そしてサイトの約束に見合うゲストへの対応。",
    "Why be on a list": "リストに載る理由",
    "Qualified guests": "見込みの高いゲスト",
    "Readers arrive having already decided to trust the shortlist. They book more and bounce less.":
      "読者は、すでにこの厳選リストを信頼すると決めて訪れます。予約率は高く、離脱は少なめです。",
    "No pay-to-play": "ペイ・トゥ・プレイなし",
    "Being chosen on merit is worth more than any ad. Our audience knows the list can't be bought.":
      "実力で選ばれることは、どんな広告よりも価値があります。私たちの読者は、リストが買えないことを知っています。",
    "Performance-based": "成果ベース",
    "You only ever pay through standard booking commission — there are no listing or placement fees.":
      "お支払いは常に標準の予約手数料のみ——掲載料も枠の料金もありません。",
    "Put your hotel forward": "あなたのホテルを推薦する",
    "Send us your property and why it belongs on the list. We research every submission, though we can only feature a handful per city.":
      "あなたの施設と、なぜリストにふさわしいのかをお送りください。掲載できるのは都市ごとにわずかですが、すべての応募を調査します。",
    "Privacy Policy — Wanderwise": "プライバシーポリシー — Wanderwise",
    "Legal": "法的事項",
    "The short version: we collect as little as we can, we never sell it, and we tell you exactly what happens to it.":
      "手短に言えば——集めるのは最小限、決して売らず、そのデータがどう扱われるかを正確にお伝えします。",
    "Last updated · June 2026": "最終更新 · 2026年6月",
    "On this page": "このページの内容",
    "What we collect": "収集する情報",
    "How we use it": "利用方法",
    "Cookies & storage": "Cookie とストレージ",
    "Booking partners": "予約パートナー",
    "Data retention": "データの保持",
    "Your rights": "あなたの権利",
    "Children": "子ども",
    "Changes": "変更",
    "<strong>Email address</strong> — only when you subscribe to deal alerts, join a waitlist, or create an account.":
      "<strong>メールアドレス</strong>——お得情報アラートの購読、ウェイトリストへの参加、またはアカウント作成の場合のみ。",
    "<strong>Account details</strong> — if you register, your name and a securely hashed password. We never store your password in readable form.":
      "<strong>アカウント情報</strong>——登録された場合、お名前と安全にハッシュ化されたパスワード。パスワードを読める形で保存することは決してありません。",
    "<strong>Usage analytics</strong> — anonymous events such as page views and searches, used to understand what's useful. IP addresses are stored only as a salted, truncated hash; we do not keep raw IPs.":
      "<strong>利用状況の分析</strong>——ページ閲覧や検索などの匿名イベントを、何が役立つかを把握するために利用します。IPアドレスはソルト付きで切り詰めたハッシュとしてのみ保存し、生のIPは保持しません。",
    "To send the alerts or updates you asked for, to operate and improve the site, and to understand which destinations and features people find valuable. That's it. We do not build advertising profiles and we do not sell or rent your data to anyone.":
      "ご希望のアラートや更新をお送りするため、サイトを運営・改善するため、そしてどの目的地や機能が価値あるものかを理解するためです。それだけです。広告プロファイルを作成することも、データを誰かに販売・貸与することもありません。",
    "We use your browser's local storage to remember your preferences — language, currency, and, if you log in, your session — so the site works the way you left it. We don't use third-party advertising cookies. Our booking partners may set their own cookies once you click through to them; those are governed by their policies.":
      "ブラウザのローカルストレージを使って、言語、通貨、ログイン時のセッションといった設定を記憶し、サイトを前回のままに保ちます。第三者の広告 Cookie は使用しません。予約パートナーは、あなたがクリックして遷移した時点で独自の Cookie を設定する場合があり、それらは各社のポリシーに従います。",
    "When you search flights or click through to book, we work with partners including <em>Booking.com</em> and <em>Travelpayouts</em>. Following one of our links may pass a referral identifier so the partner can attribute a booking to us. We receive a commission, but we do not receive your payment details — those stay between you and the partner.":
      "フライトを検索したり、予約のためにクリックして遷移したりすると、私たちは <em>Booking.com</em> や <em>Travelpayouts</em> などのパートナーと連携します。当サイトのリンクをたどると、パートナーが予約を当社に帰属できるよう、参照識別子が渡される場合があります。私たちは手数料を受け取りますが、あなたの支払い情報は受け取りません——それはあなたとパートナーの間にとどまります。",
    "We keep your email for as long as you remain subscribed or hold an account. Analytics events are retained only as long as they're useful and are never tied to your identity. Ask us to delete your data and we will.":
      "メールアドレスは、購読が続く間、またはアカウントをお持ちの間、保持します。分析イベントは有用な間のみ保持し、あなたの身元と結び付けることはありません。データの削除をご依頼いただければ、削除します。",
    "You can unsubscribe from any email using the link in it, request a copy of what we hold, or ask us to delete your account and data entirely. Email <a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> and we'll take care of it.":
      "どのメールも、本文内のリンクから配信停止できます。また、当社が保持する情報の写しの請求や、アカウントとデータの完全な削除のご依頼も可能です。<a href=\"mailto:hello@wanderwise.co?subject=Privacy%20request\">hello@wanderwise.co</a> までメールをいただければ、対応いたします。",
    "Wanderwise isn't directed at children under 16, and we don't knowingly collect their data.":
      "Wanderwise は16歳未満の子どもを対象としておらず、その情報を意図的に収集することはありません。",
    "If we make a material change, we'll update the date at the top of this page and, where appropriate, let subscribers know by email.":
      "重要な変更を行う場合は、このページ上部の日付を更新し、必要に応じて購読者にメールでお知らせします。",
    "Terms of Service — Wanderwise": "利用規約 — Wanderwise",
    "Plain-language terms for using Wanderwise. By using the site, you agree to them.":
      "Wanderwise を利用するための、平易な言葉による規約です。サイトを利用することで、これらに同意したものとみなされます。",
    "Using Wanderwise": "Wanderwise の利用",
    "Bookings with partners": "パートナーでの予約",
    "Prices & availability": "価格と空き状況",
    "Affiliate relationship": "アフィリエイトの関係",
    "Acceptable use": "許容される利用",
    "Intellectual property": "知的財産",
    "No warranty": "保証の否認",
    "Wanderwise is an editorial travel index and search tool. We help you discover hotels and find live flight prices, then connect you to third-party partners to complete a booking. The content is provided for general information and to help you plan.":
      "Wanderwise は編集型のトラベル・インデックスであり検索ツールです。ホテルの発見やライブのフライト価格の検索をお手伝いし、その後、予約を完了するために第三者パートナーへおつなぎします。コンテンツは一般的な情報および計画のための参考として提供されます。",
    "If you create an account, you're responsible for keeping your password secure and for activity under your account. Give us accurate information, and let us know if you suspect unauthorised access.":
      "アカウントを作成された場合、パスワードを安全に保つことと、アカウントでの活動について責任を負うのはお客様です。正確な情報をご提供いただき、不正アクセスが疑われる場合はお知らせください。",
    "We are not a travel agent and we don't sell flights or hotel rooms. Every booking is a contract between you and the relevant partner (for example <em>Booking.com</em>, an airline, or an agency). Their terms, payment, cancellation and refund policies apply. Wanderwise is not a party to that contract.":
      "私たちは旅行代理店ではなく、フライトやホテルの客室を販売していません。すべての予約は、お客様と該当するパートナー（例：<em>Booking.com</em>、航空会社、代理店）との間の契約です。各社の規約、ならびに支払い・キャンセル・返金のポリシーが適用されます。Wanderwise はその契約の当事者ではありません。",
    "Travel prices change constantly. The prices we show are drawn from live search or recent data and are indicative — the figure that counts is the one confirmed by the partner at checkout. We can't guarantee any price, fare class or availability.":
      "旅行の価格は絶えず変動します。表示する価格はライブ検索または最近のデータに基づく目安であり——意味を持つのは、決済時にパートナーが確定する金額です。いかなる価格、運賃クラス、空き状況も保証できません。",
    "We earn commission when you book through our links, at no extra cost to you. This is described in full in our <a href=\"disclosure.html\">Affiliate Disclosure</a>. It does not change the price you pay or influence our editorial picks.":
      "当サイトのリンク経由で予約されると、追加費用なしで私たちが手数料を得ます。詳細は<a href=\"disclosure.html\">アフィリエイトの開示</a>に記載しています。これがお支払い額を変えることも、編集上の選定に影響することもありません。",
    "Don't misuse the site: no scraping at scale, no attempts to break or overload our systems, no using the content to build a competing index without permission. Our rate limits and protections exist to keep the service available for everyone.":
      "サイトを不正に利用しないでください。大規模なスクレイピング、システムの破壊や過負荷の試み、許可なくコンテンツを使って競合するインデックスを構築することはお控えください。レート制限や保護機能は、すべての人にサービスを利用可能に保つために存在します。",
    "Our writing, design, logo and curation are owned by Wanderwise. You're welcome to link to us and quote briefly with attribution; please don't republish our content wholesale.":
      "当サイトの文章、デザイン、ロゴ、キュレーションは Wanderwise に帰属します。リンクや、出典を示した短い引用は歓迎しますが、コンテンツをそのまま再掲載することはお控えください。",
    "The site is provided \"as is\". We work hard to be accurate but can't warrant that every detail or price is error-free or current. To the fullest extent permitted by law, Wanderwise isn't liable for losses arising from your use of the site or from any booking you make with a partner.":
      "本サイトは「現状有姿」で提供されます。正確性には努めていますが、すべての詳細や価格に誤りがない、または最新であることは保証できません。法律で認められる最大限の範囲で、Wanderwise は、サイトのご利用やパートナーでの予約から生じる損害について責任を負いません。",
    "We may update these terms as the service evolves. We'll revise the date above when we do; continuing to use the site means you accept the current version.":
      "サービスの進化に伴い、本規約を更新する場合があります。その際は上記の日付を改訂します。サイトの利用を続けることは、現行版に同意したことを意味します。",
    "Questions about these terms? Email <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a>.":
      "本規約についてご質問は？ <a href=\"mailto:hello@wanderwise.co?subject=Terms%20question\">hello@wanderwise.co</a> までメールでどうぞ。",
  });
})(window.WW_I18N);
