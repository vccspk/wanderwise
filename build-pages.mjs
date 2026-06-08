// Builds the shared "secondary" pages (footer/company/legal links) and keeps the
// nav + footer byte-identical across every page on the site.
//
//   node build-pages.mjs
//
// • Generates the 8 content pages listed in PAGES below.
// • Re-syncs the <footer> block on every existing page so there's one source of
//   truth for footer markup (edit FOOTER here, re-run, done).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The static site lives in public/; pages are generated and footer-synced there.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), 'public');

// ── Shared building blocks ────────────────────────────────────────
const SOCIAL = `
        <div class="footer-social">
          <a href="#" class="social-ico" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg></a>
          <a href="#" class="social-ico" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.31 2.02 1.62 3.42 3.5 3.6v2.43c-1.27 0-2.46-.38-3.5-1.05v6.34A5.36 5.36 0 1 1 11.14 9c.27 0 .54.02.8.06v2.5a2.86 2.86 0 1 0 2.06 2.74V3h2.5Z"/></svg></a>
          <a href="#" class="social-ico" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 3h3.3l-7.2 8.23L22.8 21h-6.63l-5.2-6.78L4.99 21H1.68l7.7-8.8L1.2 3h6.8l4.7 6.2L18.24 3Zm-1.16 16h1.83L7.01 4.9H5.05L17.08 19Z"/></svg></a>
          <a href="#" class="social-ico" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a2.6 2.6 0 0 0-1.83-1.84C18.55 6 12 6 12 6s-6.55 0-8.17.36A2.6 2.6 0 0 0 2 8.2 27.2 27.2 0 0 0 1.64 12 27.2 27.2 0 0 0 2 15.8a2.6 2.6 0 0 0 1.83 1.84C5.45 18 12 18 12 18s6.55 0 8.17-.36A2.6 2.6 0 0 0 22 15.8 27.2 27.2 0 0 0 22.36 12 27.2 27.2 0 0 0 22 8.2ZM10 14.6V9.4l4.5 2.6L10 14.6Z"/></svg></a>
        </div>`;

const FOOTER = `  <footer class="footer">
    <div class="footer-top">
      <div class="footer-brand-col">
        <div class="footer-brand">Wanderwise</div>
        <p class="footer-tag">Flights and hotels, honestly priced. One search, no markup, no noise.</p>${SOCIAL}
      </div>
      <div class="footer-col">
        <span class="footer-col-h">Explore</span>
        <a href="index.html">All Deals</a>
        <a href="howwepick.html">How We Pick</a>
        <a href="about.html">About</a>
      </div>
      <div class="footer-col">
        <span class="footer-col-h">Company</span>
        <a href="careers.html">Careers</a>
        <a href="press.html">Press</a>
        <a href="hoteliers.html">For Hoteliers</a>
      </div>
      <div class="footer-col">
        <span class="footer-col-h">Support</span>
        <a href="help.html">Help Centre</a>
        <a href="contact.html">Contact</a>
        <a href="disclosure.html">Disclosure</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-disclaimer">Wanderwise participates in affiliate advertising programs including Booking.com and Travelpayouts. We earn a commission when you book flights or hotels through our links, at no extra cost to you.</p>
      <div class="footer-legal">
        <span>&copy; 2026 Wanderwise</span>
        <a href="privacy.html">Privacy</a>
        <a href="terms.html">Terms</a>
        <a href="disclosure.html">Disclosure</a>
      </div>
    </div>
  </footer>`;

const NAV = `  <nav class="nav" id="main-nav">
    <a href="index.html" class="nav-logo">
      <img src="logo-mark.svg" alt="" class="nav-logo-mark">
      <span class="nav-logo-text">Wanderwise</span>
    </a>
    <ul class="nav-links" id="nav-links">
      <li><a href="howwepick.html">How We Pick</a></li>
      <li><a href="about.html">About</a></li>
      <li class="nav-dest-mobile"><a href="tokyo.html">Tokyo</a></li>
      <li class="nav-dest-mobile"><a href="paris.html">Paris</a></li>
      <li class="nav-dest-mobile"><a href="bali.html">Bali</a></li>
    </ul>
    <button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>`;

const head = ({ title, desc, ogTitle, ogDesc, robots }) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${desc}">${robots ? `\n  <meta name="robots" content="${robots}">` : ''}
  <title>${title} — Wanderwise</title>
  <link rel="icon" href="assets/favicon/favicon.ico" sizes="any">
  <link rel="icon" type="image/svg+xml" href="assets/favicon/icon.svg">
  <link rel="icon" type="image/svg+xml" href="assets/favicon/icon-dark.svg" media="(prefers-color-scheme: dark)">
  <link rel="apple-touch-icon" href="assets/favicon/apple-touch-icon.png">
  <link rel="manifest" href="assets/favicon/manifest.webmanifest">
  <meta name="theme-color" content="#D35400">
  <meta property="og:title" content="${ogTitle || title + ' — Wanderwise'}">
  <meta property="og:description" content="${ogDesc || desc}">
  <meta property="og:image" content="https://wanderwise.co/og-image.png">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://wanderwise.co/og-image.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>`;

const editorialHeader = ({ eyebrow, h1, intro, meta }) => `      <header class="editorial-header">
        <span class="hero-eyebrow">${eyebrow}</span>
        <h1>${h1}</h1>
        ${intro ? `<p class="editorial-intro">${intro}</p>` : ''}${meta ? `\n        <p class="page-meta">${meta}</p>` : ''}
      </header>`;

const page = ({ file, title, desc, ogTitle, ogDesc, robots, eyebrow, h1, intro, meta, body }) => {
  const html = `${head({ title, desc, ogTitle, ogDesc, robots })}

${NAV}

  <main>

    <div class="editorial-page">

${editorialHeader({ eyebrow, h1, intro, meta })}

${body}

    </div>

  </main>

${FOOTER}

  <script src="config.js"></script>
  <script src="main.js"></script>
</body>
</html>
`;
  writeFileSync(join(ROOT, file), html, 'utf8');
  console.log('wrote', file);
};

// Helper builders for repeated structures.
const faq = (items) =>
  `      <div class="faq-list">\n` +
  items.map((i) => `        <div class="faq-item">\n          <h3 class="faq-q">${i.q}</h3>\n${i.a.map((p) => `          <p class="faq-a">${p}</p>`).join('\n')}\n        </div>`).join('\n') +
  `\n      </div>`;

const cards = (items) =>
  `      <div class="info-cards">\n` +
  items.map((c) => {
    const inner = `${c.ico ? `          <div class="info-card-ico">${c.ico}</div>\n` : ''}          <h3>${c.h}</h3>\n          <p>${c.p}</p>${c.link ? `\n          <span class="info-card-link">${c.link} &rarr;</span>` : ''}`;
    return c.href
      ? `        <a class="info-card" href="${c.href}">\n${inner}\n        </a>`
      : `        <div class="info-card">\n${inner}\n        </div>`;
  }).join('\n') +
  `\n      </div>`;

const ICON = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m12 3 2.7 5.9 6.3.7-4.7 4.3 1.3 6.2L12 17.8 6.1 20.4l1.3-6.2L2.7 9.9l6.3-.7z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.4-3 8.4-7 9.5C8 21.4 5 17.4 5 13V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 20a5.5 5.5 0 0 0-3-4.9"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4M4 20h16"/><rect x="7.5" y="11" width="3" height="6"/><rect x="13.5" y="7" width="3" height="10"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9z"/><circle cx="8" cy="8" r="1.4"/></svg>',
};

const mail = (addr, subject) => `mailto:${addr}@wanderwise.co${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

// ── Page definitions ──────────────────────────────────────────────
const PAGES = [
  // ── Careers ──
  {
    file: 'careers.html',
    title: 'Careers',
    desc: 'Join the small team building an honest travel index. Open roles and how we work.',
    ogDesc: 'No growth-hacking, no dark patterns. Just honest tools for booking travel — built by a small team.',
    eyebrow: 'Join Us',
    h1: 'Careers',
    intro: "We're a small team building the travel site we always wished existed. No growth-hacking, no dark patterns, no listicles written to fill a content calendar. If that sounds like your kind of work, read on.",
    body: `      <div class="about-body">
        <div class="page-section">
          <h2 class="about-heading">How we work</h2>
          <p>We're remote-first and deliberately small. Everyone here writes, researches, or ships — there are no layers between the people doing the work and the work going live. We move slowly on purpose: we'd rather publish three cities we know cold than fifteen we skimmed.</p>
          <p>We don't take placement money, so nobody's job is to please an advertiser. Your job is to be right.</p>
        </div>

        <div class="page-section">
          <h2 class="about-heading">What we value</h2>
${cards([
  { ico: ICON.shield, h: 'Honesty over hype', p: 'We say what we actually think, price included. If something is overpriced, we write that.' },
  { ico: ICON.star, h: 'Small and sharp', p: 'Fewer, better decisions. Constraints make the work good — six picks, not six hundred.' },
  { ico: ICON.users, h: 'Reader-first', p: 'Every choice answers to the person planning a trip, never to a partner or an algorithm.' },
  { ico: ICON.chart, h: 'Ship the work', p: 'Research that never ships helps nobody. We finish things and put them in front of people.' },
])}
        </div>

        <div class="page-section">
          <h2 class="about-heading">Open roles</h2>
          <p>These are the roles we're thinking hardest about right now. Don't see an exact match? The last card is for you.</p>
          <div class="role-list">
            <div class="role">
              <div class="role-info"><h3>Editorial Researcher — Hotels</h3><p>Remote · Contract or full-time · Travel required</p></div>
              <a class="btn-primary" href="${mail('careers', 'Editorial Researcher — Hotels')}">Apply</a>
            </div>
            <div class="role">
              <div class="role-info"><h3>Full-stack Engineer</h3><p>Remote · Full-time · Node, SQLite, vanilla JS</p></div>
              <a class="btn-primary" href="${mail('careers', 'Full-stack Engineer')}">Apply</a>
            </div>
            <div class="role">
              <div class="role-info"><h3>Partnerships Lead</h3><p>Remote · Full-time · Travel &amp; affiliate experience</p></div>
              <a class="btn-primary" href="${mail('careers', 'Partnerships Lead')}">Apply</a>
            </div>
          </div>
        </div>
      </div>

      <div class="page-cta">
        <h2>Don't see your role?</h2>
        <p>We hire for sharp people more than fixed job descriptions. Tell us what you'd do here and why it matters.</p>
        <a class="btn-primary" href="${mail('careers', 'I want to work at Wanderwise')}">Email us</a>
      </div>`,
  },

  // ── Press ──
  {
    file: 'press.html',
    title: 'Press',
    desc: 'Press resources, brand assets, and media contact for Wanderwise.',
    ogTitle: 'Press — Wanderwise',
    eyebrow: 'Press & Media',
    h1: 'Press',
    intro: "Writing about Wanderwise? Here's the boilerplate, the facts, and the fastest way to reach a human.",
    body: `      <div class="about-body">
        <div class="page-section">
          <h2 class="about-heading">About Wanderwise</h2>
          <p>Wanderwise is an editorial travel index. We hand-pick a short list of hotels for each city we cover and run live flight search across the rest of the world, so travellers see real prices in one place — without the markup, the fake urgency, or the wall of ten thousand results.</p>
          <p>We make money through affiliate commissions when readers book, never through paid placement. What we recommend is what we'd book ourselves.</p>
        </div>

        <div class="page-section">
          <h2 class="about-heading">Quick facts</h2>
          <ul class="legal-list">
            <li><strong>Founded:</strong> 2026.</li>
            <li><strong>What it is:</strong> curated hotels plus live flight search, in one honest interface.</li>
            <li><strong>Business model:</strong> affiliate commission (Booking.com, Travelpayouts) — no pay-for-placement.</li>
            <li><strong>Coverage:</strong> Tokyo, Paris and Bali live today, with cities added only after first-hand research.</li>
            <li><strong>Headquarters:</strong> fully remote.</li>
          </ul>
        </div>

        <div class="page-section">
          <h2 class="about-heading">Brand assets</h2>
${cards([
  { ico: ICON.image, h: 'Logo pack', p: 'Wordmark and mark in SVG, on light and dark backgrounds.', href: 'logo.svg', link: 'Download' },
  { ico: ICON.doc, h: 'Brand guidelines', p: 'Colours, typography and usage rules. Request the latest PDF.', href: mail('press', 'Brand guidelines request'), link: 'Request' },
  { ico: ICON.image, h: 'Imagery & screenshots', p: 'Product screenshots and approved photography for editorial use.', href: mail('press', 'Imagery request'), link: 'Request' },
])}
        </div>
      </div>

      <div class="page-cta">
        <h2>Media enquiries</h2>
        <p>Interviews, quotes, fact-checks, or anything on deadline — we try to reply within one business day.</p>
        <a class="btn-primary" href="${mail('press', 'Press enquiry')}">press@wanderwise.co</a>
      </div>`,
  },

  // ── Help Centre ──
  {
    file: 'help.html',
    title: 'Help Centre',
    desc: 'Answers to common questions about prices, booking, accounts, and how Wanderwise makes money.',
    eyebrow: 'Help Centre',
    h1: 'How can we help?',
    intro: 'The questions we get asked most. If yours is not here, we are one email away.',
    body: `${faq([
  { q: 'Does Wanderwise cost anything?', a: ['No. Wanderwise is completely free to use. We earn a commission from our booking partners when you book through our links, which costs you nothing extra.'] },
  { q: 'Do I book flights and hotels on Wanderwise?', a: ['Not directly. We show you real prices and the best options, then hand you off to the partner — Booking.com for hotels, or the airline / agency for flights — to complete the booking securely on their site.'] },
  { q: 'Are the prices you show real?', a: ['Yes. Flight prices come from live search and reflect what was available the moment you looked. Prices and seats change constantly, so the final figure is always confirmed by the partner at checkout.'] },
  { q: 'How do you make money if it is free for me?', a: ['When you book through one of our links, the partner pays us a commission out of their own margin. You pay exactly what you would pay going to them directly. We never add a markup.', 'Crucially, commission rates do not influence our hotel picks. We have dropped properties that paid more once they stopped meeting our standards.'] },
  { q: 'How do you choose which hotels to feature?', a: ['We pick a short list per city and vet each one against the same fixed criteria. The full process is on our <a href="howwepick.html">How We Pick</a> page.'] },
  { q: 'Do I need an account?', a: ['No account is needed to search or book. Creating one lets you save favourites and pick up where you left off. You can sign up or log in any time from the top-right menu.'] },
  { q: 'How do I change or cancel a booking?', a: ['Because your booking is made with the partner, changes and cancellations are handled through them, under their policy. Check your confirmation email from the partner for the details, or contact their support directly.'] },
  { q: 'What do you do with my data?', a: ['As little as possible. We never sell your data. We store your email only if you subscribe or create an account, and analytics are kept privacy-first (we hash IP addresses rather than storing them). See our <a href="privacy.html">Privacy Policy</a> for the full picture.'] },
])}

      <div class="page-cta">
        <h2>Still stuck?</h2>
        <p>Send us the details and we'll get back to you, usually within a business day.</p>
        <a class="btn-primary" href="contact.html">Contact us</a>
      </div>`,
  },

  // ── Contact ──
  {
    file: 'contact.html',
    title: 'Contact',
    desc: 'Get in touch with the Wanderwise team — general questions, press, partnerships, or feedback.',
    eyebrow: 'Contact',
    h1: 'Get in touch',
    intro: "Questions, corrections, or a hotel you think we've missed — we read everything. Pick the right inbox below, or use the form.",
    body: `      <div class="about-body">
        <div class="page-section">
${cards([
  { ico: ICON.mail, h: 'General', p: 'Questions, feedback, suggestions, corrections.', href: mail('hello'), link: 'hello@wanderwise.co' },
  { ico: ICON.mail, h: 'Press', p: 'Interviews, quotes, brand assets and fact-checks.', href: mail('press'), link: 'press@wanderwise.co' },
  { ico: ICON.mail, h: 'Hoteliers', p: 'Get your property considered for a city list.', href: mail('partners'), link: 'partners@wanderwise.co' },
])}
        </div>

        <div class="page-section">
          <h2 class="about-heading">Send a message</h2>
          <p>Prefer a form? Fill this in and it'll open a pre-filled email in your mail app.</p>
          <form class="contact-form" id="contact-form" novalidate>
            <div class="auth-field">
              <label class="auth-label" for="cf-name">Name</label>
              <input class="auth-input" type="text" id="cf-name" name="name" autocomplete="name" placeholder="Your name" required>
            </div>
            <div class="auth-field">
              <label class="auth-label" for="cf-email">Email</label>
              <input class="auth-input" type="email" id="cf-email" name="email" autocomplete="email" placeholder="you@email.com" required>
            </div>
            <div class="auth-field">
              <label class="auth-label" for="cf-subject">Subject</label>
              <input class="auth-input" type="text" id="cf-subject" name="subject" placeholder="What's this about?">
            </div>
            <div class="auth-field">
              <label class="auth-label" for="cf-message">Message</label>
              <textarea class="auth-textarea" id="cf-message" name="message" placeholder="Tell us what's on your mind." required></textarea>
            </div>
            <p class="form-status" id="cf-status" role="status" aria-live="polite"></p>
            <button type="submit" class="auth-submit" style="max-width:220px">Send message</button>
          </form>
        </div>
      </div>`,
  },

  // ── For Hoteliers ──
  {
    file: 'hoteliers.html',
    title: 'For Hoteliers',
    desc: 'How hotels get considered for a Wanderwise city list. No pay-to-play — only our criteria.',
    ogTitle: 'Wanderwise for Hotels',
    eyebrow: 'For Hoteliers',
    h1: 'Wanderwise for Hotels',
    intro: 'We send engaged travellers who are ready to book. We can’t be bought — but we can be earned. Here’s how it works.',
    body: `      <div class="about-body">
        <div class="page-section">
          <h2 class="about-heading">How a listing works</h2>
          <p>We feature a short, hand-picked list of hotels per city. There is no advertising tier and no sponsored slot — every property on a list is there because it cleared our criteria, full stop. You cannot pay to be added, and you cannot pay to stay.</p>
          <p>When a reader books your hotel through us, we earn a standard affiliate commission from the booking partner. That's the entire commercial relationship. It does not buy influence over the list.</p>
        </div>

        <div class="page-section">
          <h2 class="about-heading">What we look for</h2>
          <div class="criteria-list">
            <div class="criterion"><span class="criterion-num">01</span><div class="criterion-body"><h2 class="criterion-title">Value for the price</h2><p class="criterion-text">We judge every property against its own rate, not a luxury scale. Overdeliver for what you charge and you're in the conversation.</p></div></div>
            <div class="criterion"><span class="criterion-num">02</span><div class="criterion-body"><h2 class="criterion-title">Consistency</h2><p class="criterion-text">A great room on a good night isn't enough. We look for properties that deliver the same experience across seasons and room categories.</p></div></div>
            <div class="criterion"><span class="criterion-num">03</span><div class="criterion-body"><h2 class="criterion-title">A reason to exist</h2><p class="criterion-text">Location, design, service, a point of view — something that makes a traveller glad they chose you over the place next door.</p></div></div>
            <div class="criterion"><span class="criterion-num">04</span><div class="criterion-body"><h2 class="criterion-title">Honest operations</h2><p class="criterion-text">Transparent pricing, no surprise resort fees, and guest treatment that matches the promise on your website.</p></div></div>
          </div>
        </div>

        <div class="page-section">
          <h2 class="about-heading">Why be on a list</h2>
${cards([
  { ico: ICON.users, h: 'Qualified guests', p: 'Readers arrive having already decided to trust the shortlist. They book more and bounce less.' },
  { ico: ICON.shield, h: 'No pay-to-play', p: 'Being chosen on merit is worth more than any ad. Our audience knows the list can’t be bought.' },
  { ico: ICON.tag, h: 'Performance-based', p: 'You only ever pay through standard booking commission — there are no listing or placement fees.' },
])}
        </div>
      </div>

      <div class="page-cta">
        <h2>Put your hotel forward</h2>
        <p>Send us your property and why it belongs on the list. We research every submission, though we can only feature a handful per city.</p>
        <a class="btn-primary" href="${mail('partners', 'Hotel submission')}">partners@wanderwise.co</a>
      </div>`,
  },

  // ── Privacy ──
  {
    file: 'privacy.html',
    title: 'Privacy Policy',
    desc: 'What data Wanderwise collects, how we use it, and the choices you have. We never sell your data.',
    robots: 'index',
    eyebrow: 'Legal',
    h1: 'Privacy Policy',
    meta: 'Last updated: June 2026',
    intro: 'The short version: we collect as little as we can, we never sell it, and we tell you exactly what happens to it.',
    body: `      <div class="about-body">
        <div class="page-section">
          <h2 class="about-heading">What we collect</h2>
          <ul class="legal-list">
            <li><strong>Email address</strong> — only when you subscribe to deal alerts, join a waitlist, or create an account.</li>
            <li><strong>Account details</strong> — if you register, your name and a securely hashed password. We never store your password in readable form.</li>
            <li><strong>Usage analytics</strong> — anonymous events such as page views and searches, used to understand what's useful. IP addresses are stored only as a salted, truncated hash; we do not keep raw IPs.</li>
          </ul>
        </div>
        <div class="page-section">
          <h2 class="about-heading">How we use it</h2>
          <p>To send the alerts or updates you asked for, to operate and improve the site, and to understand which destinations and features people find valuable. That's it. We do not build advertising profiles and we do not sell or rent your data to anyone.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">Cookies &amp; local storage</h2>
          <p>We use your browser's local storage to remember your preferences — language, currency, and, if you log in, your session — so the site works the way you left it. We don't use third-party advertising cookies. Our booking partners may set their own cookies once you click through to them; those are governed by their policies.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">Booking partners &amp; third parties</h2>
          <p>When you search flights or click through to book, we work with partners including <em>Booking.com</em> and <em>Travelpayouts</em>. Following one of our links may pass a referral identifier so the partner can attribute a booking to us. We receive a commission, but we do not receive your payment details — those stay between you and the partner.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">Data retention</h2>
          <p>We keep your email for as long as you remain subscribed or hold an account. Analytics events are retained only as long as they're useful and are never tied to your identity. Ask us to delete your data and we will.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">Your rights &amp; choices</h2>
          <p>You can unsubscribe from any email using the link in it, request a copy of what we hold, or ask us to delete your account and data entirely. Email <a href="${mail('hello', 'Privacy request')}">hello@wanderwise.co</a> and we'll take care of it.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">Children</h2>
          <p>Wanderwise isn't directed at children under 16, and we don't knowingly collect their data.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">Changes to this policy</h2>
          <p>If we make a material change, we'll update the date at the top of this page and, where appropriate, let subscribers know by email.</p>
        </div>
      </div>`,
  },

  // ── Terms ──
  {
    file: 'terms.html',
    title: 'Terms of Service',
    desc: 'The terms that govern your use of Wanderwise. Bookings are made with third-party partners.',
    robots: 'index',
    eyebrow: 'Legal',
    h1: 'Terms of Service',
    meta: 'Last updated: June 2026',
    intro: 'Plain-language terms for using Wanderwise. By using the site, you agree to them.',
    body: `      <div class="about-body">
        <div class="page-section">
          <h2 class="about-heading">1. Using Wanderwise</h2>
          <p>Wanderwise is an editorial travel index and search tool. We help you discover hotels and find live flight prices, then connect you to third-party partners to complete a booking. The content is provided for general information and to help you plan.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">2. Accounts</h2>
          <p>If you create an account, you're responsible for keeping your password secure and for activity under your account. Give us accurate information, and let us know if you suspect unauthorised access.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">3. Bookings are with our partners</h2>
          <p>We are not a travel agent and we don't sell flights or hotel rooms. Every booking is a contract between you and the relevant partner (for example <em>Booking.com</em>, an airline, or an agency). Their terms, payment, cancellation and refund policies apply. Wanderwise is not a party to that contract.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">4. Prices &amp; availability</h2>
          <p>Travel prices change constantly. The prices we show are drawn from live search or recent data and are indicative — the figure that counts is the one confirmed by the partner at checkout. We can't guarantee any price, fare class or availability.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">5. Affiliate relationship</h2>
          <p>We earn commission when you book through our links, at no extra cost to you. This is described in full in our <a href="disclosure.html">Affiliate Disclosure</a>. It does not change the price you pay or influence our editorial picks.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">6. Acceptable use</h2>
          <p>Don't misuse the site: no scraping at scale, no attempts to break or overload our systems, no using the content to build a competing index without permission. Our rate limits and protections exist to keep the service available for everyone.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">7. Intellectual property</h2>
          <p>Our writing, design, logo and curation are owned by Wanderwise. You're welcome to link to us and quote briefly with attribution; please don't republish our content wholesale.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">8. No warranty &amp; limitation of liability</h2>
          <p>The site is provided "as is". We work hard to be accurate but can't warrant that every detail or price is error-free or current. To the fullest extent permitted by law, Wanderwise isn't liable for losses arising from your use of the site or from any booking you make with a partner.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">9. Changes</h2>
          <p>We may update these terms as the service evolves. We'll revise the date above when we do; continuing to use the site means you accept the current version.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">10. Contact</h2>
          <p>Questions about these terms? Email <a href="${mail('hello', 'Terms question')}">hello@wanderwise.co</a>.</p>
        </div>
      </div>`,
  },

  // ── Disclosure ──
  {
    file: 'disclosure.html',
    title: 'Affiliate Disclosure',
    desc: 'How Wanderwise makes money, and why it never changes what we recommend.',
    robots: 'index',
    eyebrow: 'Transparency',
    h1: 'Affiliate Disclosure',
    intro: "We'd rather over-explain this than have you wonder. Here is exactly how Wanderwise earns, and what it does — and doesn't — change.",
    body: `      <div class="about-body">
        <div class="page-section">
          <h2 class="about-heading">How we make money</h2>
          <p>Wanderwise participates in affiliate programs, including <em>Booking.com</em> and <em>Travelpayouts</em>. When you click through and book a hotel or flight, the partner pays us a commission. That's our only revenue. There are no banner ads and no sponsored listings.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">What you pay</h2>
          <p>Nothing extra — ever. The commission comes out of the partner's margin, not your bill. You pay exactly the same price booking through our link as you would going to the partner directly.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">How it affects our picks</h2>
          <p>It doesn't. Commission rates never decide what we feature. We've dropped hotels that paid more once they stopped meeting our standards, and added ones that pay less because they earned the spot. The editorial list answers to readers, not to revenue. You can read the exact criteria on <a href="howwepick.html">How We Pick</a>.</p>
        </div>
        <div class="page-section">
          <h2 class="about-heading">Why we disclose it</h2>
          <p>Because you deserve to know how a site you're trusting stays in business — and because we think being upfront makes us more credible, not less. If a link on Wanderwise can earn us a commission, assume it does.</p>
        </div>
      </div>

      <div class="page-cta">
        <h2>Want the full picture?</h2>
        <p>See the criteria every hotel has to clear before it makes a list.</p>
        <a class="btn-primary" href="howwepick.html">How We Pick</a>
      </div>`,
  },
];

for (const p of PAGES) page(p);

// ── Re-sync the footer on every existing page ─────────────────────
const FOOTER_RE = /[ \t]*<footer class="footer">[\s\S]*?<\/footer>/;
const SKIP = new Set(PAGES.map((p) => p.file)); // already written with the new footer
let synced = 0;
for (const file of readdirSync(ROOT)) {
  if (!file.endsWith('.html') || SKIP.has(file)) continue;
  const path = join(ROOT, file);
  const html = readFileSync(path, 'utf8');
  if (!FOOTER_RE.test(html)) continue; // e.g. 404.html has no footer
  writeFileSync(path, html.replace(FOOTER_RE, FOOTER), 'utf8');
  synced++;
  console.log('synced footer in', file);
}
console.log(`\nDone. Built ${PAGES.length} pages, synced footer in ${synced} existing pages.`);
