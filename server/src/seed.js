import db from './db.js';

// Run with `npm run seed`. Pass --reset to wipe content tables first.
const RESET = process.argv.includes('--reset');

const BOOKING = (slug) =>
  `https://www.booking.com/hotel/${slug}.html?aid=AFF_ID_HERE`;

// ── Live destinations + their editor-verified hotels ──────────────
const LIVE = [
  {
    slug: 'tokyo', name: 'Tokyo', country: 'Japan', region: 'Asia',
    headline: 'Tokyo, Curated',
    blurb:
      "Tokyo rewards the obsessive. These hotels were chosen because they match the city's relentless attention to detail — from pillow height to checkout time.",
    hero_image:
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80',
    hotels: [
      { name: 'The Peninsula Tokyo', price: 450, stars: 5,
        why: 'The most precisely executed luxury hotel in Asia — positioned at the gateway to the Imperial Palace, with rooms so meticulously designed every square meter justifies its rate.',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('jp/peninsula-tokyo'), vibes: ['culture', 'romance'], types: ['hotel'] },
      { name: 'Park Hyatt Tokyo', price: 380, stars: 5,
        why: 'Made iconic by Lost in Translation — the 41st-floor pool and New York Bar remain the gold standard for rarefied Tokyo nights, decades on and still impossible to top.',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('jp/park-hyatt-tokyo'), vibes: ['romance', 'chill'], types: ['hotel'] },
      { name: 'Aman Tokyo', price: 850, stars: 5,
        why: 'Japanese minimalism at its absolute peak — raw stone, washi screens, and a six-story atrium that redefines what a city hotel can feel like. Nothing else comes close.',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('jp/aman-tokyo'), vibes: ['wellness', 'chill'], types: ['hotel'] },
      { name: 'Shinjuku Granbell Hotel', price: 160, stars: 4,
        why: 'The sharpest value in central Tokyo: design-forward rooms, Shinjuku nightlife seconds from your door, and a rooftop terrace that dramatically overdelivers at this price.',
        image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('jp/shinjuku-granbell'), vibes: ['adventure'], types: ['boutique'] },
      { name: 'Hotel Gajoen Tokyo', price: 300, stars: 5,
        why: 'A living museum where corridors are lined with Showa-era paintings and each suite functions as a private gallery — nothing else in Tokyo offers this level of cultural immersion.',
        image: 'https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('jp/hotel-gajoen-tokyo'), vibes: ['culture'], types: ['hotel'] },
      { name: 'The Okura Tokyo', price: 320, stars: 5,
        why: 'Freshly renovated with the same dignified DNA — the finest traditional Japanese breakfast in the city, and a bar that has hosted every head of state since 1962.',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('jp/the-okura-tokyo'), vibes: ['culture', 'chill'], types: ['hotel'] },
    ],
  },
  {
    slug: 'paris', name: 'Paris', country: 'France', region: 'Europe',
    headline: 'Paris, Curated',
    blurb:
      'Palace hotels and hidden gems. These are the Paris addresses worth the money — from rooftop pools to five-suite mansions you can only book if you know where to look.',
    hero_image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    hotels: [
      { name: 'Le Bristol Paris', price: 950, stars: 5,
        why: 'The most authentically Parisian of the palace hotels — no pretension, pure craft, and the only rooftop pool in Paris actually worth swimming in on a warm evening.',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('fr/le-bristol-paris'), vibes: ['romance', 'culture'], types: ['hotel'] },
      { name: 'Hôtel Costes', price: 580, stars: 5,
        why: "The industry insiders' choice — dimly lit, impeccably styled, and positioned between the Louvre and the Tuileries where Paris's creative class still convenes.",
        image: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('fr/costes'), vibes: ['romance'], types: ['boutique'] },
      { name: 'Hôtel du Palais Royal', price: 290, stars: 5,
        why: 'A genuinely hidden gem facing the Palais Royal gardens — no lobby spectacle, just quiet rooms above one of the most beautiful courtyards in any capital city on Earth.',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('fr/du-palais-royal'), vibes: ['romance', 'chill'], types: ['boutique'] },
      { name: 'Mama Shelter Paris East', price: 145, stars: 4,
        why: 'The finest design hotel in Paris under $200 — Philippe Starck interiors in the Oberkampf district, where the actual city lives away from the tourist carousel.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('fr/mama-shelter-paris-east'), vibes: ['adventure'], types: ['boutique'] },
      { name: 'Hôtel Particulier Montmartre', price: 340, stars: 5,
        why: 'Five suites in a private 18th-century mansion hidden in a Montmartre alley — the most exclusive small hotel in France, and bookable only if you know where to look.',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('fr/particulier-montmartre'), vibes: ['romance'], types: ['boutique'] },
      { name: 'Hôtel Fabric', price: 175, stars: 4,
        why: 'A converted 19th-century textile factory in Canal Saint-Martin — with the finest hotel breakfast in Paris and character no new-build boutique has ever managed to fake.',
        image: 'https://images.unsplash.com/photo-1555396273-19d4aebedb3d?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('fr/fabric'), vibes: ['chill'], types: ['boutique'] },
    ],
  },
  {
    slug: 'bali', name: 'Bali', country: 'Indonesia', region: 'Asia',
    headline: 'Bali, Curated',
    blurb:
      'Jungle and ocean on one island. Private-pool villas, world-class wellness, and tented suites above the canopy — the Bali stays worth crossing the world for.',
    hero_image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    hotels: [
      { name: 'Four Seasons Bali at Sayan', price: 750, stars: 5,
        why: 'Perched above the Ayung River gorge — the most dramatic arrival experience in all of Bali, and one of the most physically beautiful hotels on the planet, full stop.',
        image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('id/four-seasons-resort-bali-at-sayan'), vibes: ['wellness', 'romance'], types: ['resort'] },
      { name: 'COMO Shambhala Estate', price: 420, stars: 5,
        why: 'The wellness resort that set the global benchmark — deep in the Ubud jungle, with Ayurvedic programs that genuinely require a minimum three-night stay to register.',
        image: 'https://images.unsplash.com/photo-1585543805890-6051f7829f98?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('id/como-shambhala-estate'), vibes: ['wellness', 'chill'], types: ['resort'] },
      { name: 'Capella Ubud', price: 650, stars: 5,
        why: 'Tent suites suspended above the forest canopy on private platforms — the most theatrical luxury experience in Southeast Asia, where camping meets something genuinely unrepeatable.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('id/capella-ubud'), vibes: ['adventure', 'romance'], types: ['resort'] },
      { name: 'The Layar', price: 360, stars: 5,
        why: 'A private villa compound in Seminyak where every villa has its own pool, a 24-hour butler, and a private chef on demand — the couples\' choice, no contest.',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('id/the-layar'), vibes: ['romance', 'chill'], types: ['villa'] },
      { name: 'Katamama', price: 280, stars: 5,
        why: 'Nineteen rooms handcrafted by Balinese artisans using traditional materials — a boutique hotel where every piece of furniture is a commission, not a purchase order.',
        image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('id/katamama'), vibes: ['culture'], types: ['boutique'] },
      { name: 'Alaya Resort Ubud', price: 185, stars: 4,
        why: 'The finest value in Ubud luxury — an infinity pool overlooking rice paddies, rooms under $200, and the kind of stillness that takes three full days off your stress levels.',
        image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=800&q=80',
        booking: BOOKING('id/alaya-resort-ubud'), vibes: ['wellness', 'chill'], types: ['resort'] },
    ],
  },
];

// ── Coming-soon destinations (no hotels yet) ──────────────────────
const COMING_SOON = [
  ['kyoto', 'Kyoto', 'Japan', 'Asia'],
  ['singapore', 'Singapore', 'Singapore', 'Asia'],
  ['bangkok', 'Bangkok', 'Thailand', 'Asia'],
  ['phuket', 'Phuket', 'Thailand', 'Asia'],
  ['maldives', 'The Maldives', 'Maldives', 'Asia'],
  ['barcelona', 'Barcelona', 'Spain', 'Europe'],
  ['rome', 'Rome', 'Italy', 'Europe'],
  ['london', 'London', 'UK', 'Europe'],
  ['amsterdam', 'Amsterdam', 'Netherlands', 'Europe'],
  ['lisbon', 'Lisbon', 'Portugal', 'Europe'],
  ['santorini', 'Santorini', 'Greece', 'Europe'],
  ['mykonos', 'Mykonos', 'Greece', 'Europe'],
  ['amalfi', 'Amalfi Coast', 'Italy', 'Europe'],
  ['dubai', 'Dubai', 'UAE', 'Middle East & Africa'],
  ['marrakech', 'Marrakech', 'Morocco', 'Middle East & Africa'],
  ['newyork', 'New York', 'USA', 'Americas & Oceania'],
  ['miami', 'Miami', 'USA', 'Americas & Oceania'],
  ['sydney', 'Sydney', 'Australia', 'Americas & Oceania'],
  ['fiji', 'Fiji', 'Fiji', 'Americas & Oceania'],
];

function budgetTier(price) {
  if (price < 200) return 'budget';
  if (price < 500) return 'mid';
  if (price < 900) return 'upper';
  return 'luxury';
}

const insertDest = db.prepare(`
  INSERT INTO destinations (slug, name, country, region, status, headline, blurb, hero_image, sort_order)
  VALUES (@slug, @name, @country, @region, @status, @headline, @blurb, @hero_image, @sort_order)
  ON CONFLICT(slug) DO UPDATE SET
    name=excluded.name, country=excluded.country, region=excluded.region,
    status=excluded.status, headline=excluded.headline, blurb=excluded.blurb,
    hero_image=excluded.hero_image, sort_order=excluded.sort_order,
    updated_at=datetime('now')
`);

const insertHotel = db.prepare(`
  INSERT INTO hotels (destination_id, name, price, currency, stars, budget_tier, why, image, booking_url, sort_order)
  VALUES (@destination_id, @name, @price, 'USD', @stars, @budget_tier, @why, @image, @booking_url, @sort_order)
`);

const insertTag = db.prepare(
  `INSERT OR IGNORE INTO hotel_tags (hotel_id, kind, value) VALUES (?, ?, ?)`
);

const seed = db.transaction(() => {
  if (RESET) {
    db.exec('DELETE FROM hotel_tags; DELETE FROM hotels; DELETE FROM destinations;');
    db.exec(
      "DELETE FROM sqlite_sequence WHERE name IN ('hotels','destinations','hotel_tags');"
    );
  }

  let order = 0;
  for (const d of LIVE) {
    const info = insertDest.run({
      slug: d.slug, name: d.name, country: d.country, region: d.region,
      status: 'live', headline: d.headline, blurb: d.blurb,
      hero_image: d.hero_image, sort_order: order++,
    });
    const destId =
      info.lastInsertRowid ||
      db.prepare('SELECT id FROM destinations WHERE slug = ?').get(d.slug).id;

    // Clear any pre-existing hotels for this destination (idempotent re-seed).
    db.prepare('DELETE FROM hotels WHERE destination_id = ?').run(destId);

    let h = 0;
    for (const hotel of d.hotels) {
      const res = insertHotel.run({
        destination_id: destId,
        name: hotel.name,
        price: hotel.price,
        stars: hotel.stars,
        budget_tier: budgetTier(hotel.price),
        why: hotel.why,
        image: hotel.image,
        booking_url: hotel.booking,
        sort_order: h++,
      });
      const hotelId = res.lastInsertRowid;
      for (const v of hotel.vibes) insertTag.run(hotelId, 'vibe', v);
      for (const t of hotel.types) insertTag.run(hotelId, 'type', t);
    }
  }

  for (const [slug, name, country, region] of COMING_SOON) {
    insertDest.run({
      slug, name, country, region, status: 'coming_soon',
      headline: null, blurb: null, hero_image: null, sort_order: order++,
    });
  }
});

seed();

const dCount = db.prepare('SELECT COUNT(*) n FROM destinations').get().n;
const hCount = db.prepare('SELECT COUNT(*) n FROM hotels').get().n;
console.log(
  `Seeded ${dCount} destinations (${LIVE.length} live, ${COMING_SOON.length} coming soon) and ${hCount} hotels.`
);
