// ── API helpers ──────────────────────────────────
const API_BASE = (window.WANDERWISE_API_BASE || 'http://localhost:4000') + '/api';

async function api(path, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  if (!res.ok) throw new Error(`API ${res.status} on ${path}`);
  return res.status === 204 ? null : res.json();
}

// Fire-and-forget analytics. keepalive lets it survive page navigation/redirect.
function track(type, data = {}) {
  try {
    fetch(`${API_BASE}/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, path: location.pathname, ...data }),
      keepalive: true,
    }).catch(() => {});
  } catch { /* analytics must never break the page */ }
}

// "tokyo.html" → "tokyo"; "index.html"/"" → null
function pageSlug() {
  const file = location.pathname.split('/').pop() || 'index.html';
  const base = file.replace(/\.html$/, '');
  return base === 'index' || base === '' ? null : base;
}

const LIVE_SLUGS = ['tokyo', 'paris', 'bali'];
const escapeHtml = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ── Preferences: language + currency ─────────────
const LANGS = { en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español', it: 'Italiano', ja: '日本語' };
const CURRENCIES = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', AUD: 'A$' };
// Approximate demo rates relative to USD — swap for a live feed when wiring real pricing.
const RATES = { USD: 1, EUR: 0.92, GBP: 0.79, JPY: 157, AUD: 1.52 };

const prefs = {
  get lang() { return localStorage.getItem('ww:lang') || 'en'; },
  set lang(v) { localStorage.setItem('ww:lang', v); },
  get currency() { return localStorage.getItem('ww:currency') || 'USD'; },
  set currency(v) { localStorage.setItem('ww:currency', v); },
};


// ── i18n engine: translate the whole page to the active language ──────────
// Dictionaries live in i18n.js (window.WW_I18N), keyed by the English source
// string. English is the source of truth already in the HTML, so there is no
// 'en' table — switching back to English just restores the captured originals.
// Elements that contain inline markup we must keep (<a>, <em>, <strong>, <br>)
// are tagged data-i18n-html and translated as whole innerHTML; everything else
// is translated at the text-node level, so one dictionary entry applies on
// every page it appears (nav, footer, shared buttons …).
const I18N = (typeof window !== 'undefined' && window.WW_I18N) || {};
const I18N_SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE']);
const _i18nText = new WeakMap();   // text node → original English value
const _i18nHtml = new WeakMap();   // element   → original English innerHTML
const _i18nAttr = new WeakMap();   // element   → { attr: originalValue }
let _i18nLang = prefs.lang;

const normI18n = (s) => (s || '').replace(/\s+/g, ' ').trim();

function t(str) {
  const dict = _i18nLang === 'en' ? null : I18N[_i18nLang];
  return (dict && dict[normI18n(str)]) || str;
}

function translateTree(root, dict) {
  if (!root) return;
  if (root.nodeType === 1) {
    const blocks = root.matches('[data-i18n-html]')
      ? [root]
      : Array.from(root.querySelectorAll('[data-i18n-html]'));
    blocks.forEach((el) => {
      if (!_i18nHtml.has(el)) _i18nHtml.set(el, el.innerHTML);
      const orig = _i18nHtml.get(el);
      el.innerHTML = (dict && dict[normI18n(orig)]) || orig;
    });
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentNode;
      if (!p || I18N_SKIP.has(p.nodeName)) return NodeFilter.FILTER_REJECT;
      if (p.closest && p.closest('[data-i18n-html], [data-no-i18n]')) return NodeFilter.FILTER_REJECT;
      return normI18n(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);
  nodes.forEach((node) => {
    if (!_i18nText.has(node)) _i18nText.set(node, node.nodeValue);
    const orig = _i18nText.get(node);
    const hit = dict && dict[normI18n(orig)];
    if (hit) {
      node.nodeValue = orig.match(/^\s*/)[0] + hit + orig.match(/\s*$/)[0];
    } else {
      node.nodeValue = orig;
    }
  });
}

function translateAttrs(dict) {
  const set = (el, attr) => {
    let rec = _i18nAttr.get(el);
    if (!rec) { rec = {}; _i18nAttr.set(el, rec); }
    if (rec[attr] === undefined) rec[attr] = el.getAttribute(attr);
    el.setAttribute(attr, (dict && dict[normI18n(rec[attr])]) || rec[attr]);
  };
  document.querySelectorAll('[placeholder]').forEach((el) => set(el, 'placeholder'));
  document.querySelectorAll('[aria-label]').forEach((el) => set(el, 'aria-label'));
  if (document._i18nTitle === undefined) document._i18nTitle = document.title;
  document.title = (dict && dict[normI18n(document._i18nTitle)]) || document._i18nTitle;
}

function applyLang(lang) {
  _i18nLang = lang;
  const dict = lang === 'en' ? null : (I18N[lang] || null);
  translateTree(document.body, dict);
  translateAttrs(dict);
  document.documentElement.lang = lang;
}

// Re-translate a freshly injected subtree (flight cards, modal, topbar menu).
function retranslate(root) {
  if (_i18nLang === 'en') return;
  translateTree(root || document.body, I18N[_i18nLang] || null);
}

function formatPrice(usd) {
  const cur = prefs.currency;
  const sym = CURRENCIES[cur] || '$';
  const val = Math.round(Number(usd) * (RATES[cur] || 1));
  return `${sym}${val.toLocaleString('en-US')}`;
}

// ── Session (backed by the Wanderwise auth API) ──
// The signed token gates API calls; the cached user object renders the UI.
function getUser() {
  try { return JSON.parse(localStorage.getItem('ww:user') || 'null'); }
  catch { return null; }
}
function setUser(u) { localStorage.setItem('ww:user', JSON.stringify(u)); }
function clearUser() { localStorage.removeItem('ww:user'); }

function getToken() { return localStorage.getItem('ww:token') || null; }
function setSession({ token, user }) {
  if (token) localStorage.setItem('ww:token', token);
  if (user) setUser(user);
}
function clearSession() {
  localStorage.removeItem('ww:token');
  clearUser();
}

// Authenticated fetch — attaches the bearer token when present.
async function authApi(path, opts = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.error || `API ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

// Drop the local session (and tell the server, best-effort).
function logout() {
  const token = getToken();
  if (token) {
    fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      keepalive: true,
    }).catch(() => {});
  }
  clearSession();
}

document.addEventListener('DOMContentLoaded', () => {
  initTopbar();
  if (document.querySelector('.auth-card')) initAuthPage();
  initTpwlLoading();
  initFlightDeals();
  initNewsletter();
  initContactForm();

  // Translate the page to the saved language (after the topbar is in the DOM).
  // A ?lang=xx query param overrides the saved choice (handy for shareable links).
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang && LANGS[urlLang]) prefs.lang = urlLang;
  applyLang(prefs.lang);
  // Keep the top-bar pill + language menu in sync with the active language.
  const llabel = document.querySelector('.nt-lang-label');
  if (llabel) llabel.textContent = pillLabel();
  document.querySelectorAll('.lang-pop .np-opt[data-kind="lang"]')
    .forEach((o) => o.setAttribute('aria-checked', o.dataset.val === prefs.lang));

  // ── Active nav link ──────────────────────────
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });

  // ── Page-view analytics ──────────────────────
  const slug = pageSlug();
  track('page_view', { destination: LIVE_SLUGS.includes(slug) ? slug : null });

  // ── Hamburger menu ───────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const nav       = document.getElementById('main-nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', e => {
      e.stopPropagation();
      const open = nav.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', e => {
      if (!nav.contains(e.target)) {
        nav.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', false);
      }
    });
  }

  // ── Guests panel ─────────────────────────────
  let adults = 2, kids = 0;

  const guestsField   = document.getElementById('guests-field');
  const guestsPanel   = document.getElementById('guests-panel');
  const guestsTrigger = document.getElementById('guests-trigger');
  const adultsNum     = document.getElementById('adults-num');
  const childrenNum   = document.getElementById('children-num');
  const adultsVal     = document.getElementById('adults-val');
  const childrenVal   = document.getElementById('children-val');
  const displayText   = document.getElementById('guests-display-text');

  function syncGuests() {
    if (adultsNum)   adultsNum.textContent   = adults;
    if (childrenNum) childrenNum.textContent = kids;
    if (adultsVal)   adultsVal.value   = adults;
    if (childrenVal) childrenVal.value = kids;
    if (displayText) {
      const a = `${adults} adult${adults !== 1 ? 's' : ''}`;
      const c = `${kids} child${kids !== 1 ? 'ren' : ''}`;
      displayText.textContent = `${a} · ${c}`;
    }
    document.querySelectorAll('.gp-btn[data-dir="-1"]').forEach(btn => {
      const min = btn.dataset.target === 'adults' ? 1 : 0;
      const val = btn.dataset.target === 'adults' ? adults : kids;
      btn.disabled = val <= min;
    });
  }

  function openPanel() {
    if (!guestsPanel) return;
    guestsPanel.hidden = false;
    guestsField?.classList.add('open');
    guestsTrigger?.setAttribute('aria-expanded', true);
  }
  function closePanel() {
    if (!guestsPanel) return;
    guestsPanel.hidden = true;
    guestsField?.classList.remove('open');
    guestsTrigger?.setAttribute('aria-expanded', false);
  }

  guestsTrigger?.addEventListener('click', e => {
    e.stopPropagation();
    guestsPanel?.hidden ? openPanel() : closePanel();
  });
  document.getElementById('guests-done')?.addEventListener('click', closePanel);

  document.querySelectorAll('.gp-btn[data-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = parseInt(btn.dataset.dir);
      if (btn.dataset.target === 'adults')   adults = Math.max(1, Math.min(10, adults + dir));
      if (btn.dataset.target === 'children') kids   = Math.max(0, Math.min(8,  kids   + dir));
      syncGuests();
    });
  });
  document.addEventListener('click', e => {
    if (guestsField && !guestsField.contains(e.target)) closePanel();
  });
  syncGuests();

  // ── Budget — single select ────────────────────
  document.querySelectorAll('.budget-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.budget-btn').forEach(b => b.classList.remove('budget-btn--on'));
      btn.classList.add('budget-btn--on');
    });
  });

  // ── Vibe + Property — independent toggles ────
  document.querySelectorAll('.chip-group--multi .chip').forEach(chip => {
    chip.addEventListener('click', () => chip.classList.toggle('chip--on'));
  });

  // ── Booking dates ────────────────────────────
  const ciDate = document.getElementById('ci-date');
  const coDate = document.getElementById('co-date');
  if (ciDate && coDate) {
    const defs  = defaultStay();
    const today = fmtDate(new Date());
    ciDate.min = today;
    coDate.min = defs.checkIn;
    if (!ciDate.value) ciDate.value = defs.checkIn;
    if (!coDate.value) coDate.value = defs.checkOut;
    ciDate.addEventListener('change', () => {
      coDate.min = ciDate.value;
      if (new Date(coDate.value) <= new Date(ciDate.value)) {
        coDate.value = fmtDate(new Date(new Date(ciDate.value).getTime() + 2 * 86400000));
      }
    });
  }

  // ── Search submit ────────────────────────────
  const destPages = { tokyo: 'tokyo.html', paris: 'paris.html', bali: 'bali.html' };

  const searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();

      const destEl   = document.getElementById('destination');
      const dest     = destEl?.value;
      const budget   = document.querySelector('.budget-btn--on')?.dataset.value || 'mid';
      const a        = adultsVal?.value   || 2;
      const c        = childrenVal?.value || 0;
      const checkIn  = ciDate?.value || '';
      const checkOut = coDate?.value || '';

      if (!dest) { destEl?.focus(); return; }

      track('search', {
        destination: dest,
        meta: { budget, adults: a, children: c, checkIn, checkOut, available: !!destPages[dest] },
      });

      const page = destPages[dest];
      if (page) {
        const params = new URLSearchParams({ budget, adults: a, children: c });
        if (checkIn)  params.set('checkIn', checkIn);
        if (checkOut) params.set('checkOut', checkOut);
        window.location.href = `${page}?${params}`;
      } else {
        showComingSoon(destEl);
      }
    });
  }

  // Destination pages now show curated editorial picks (static markup) plus the
  // Travelpayouts White Label widget for live prices. The old API render path is
  // retired — initDestination/renderDestination remain below but are no longer
  // auto-invoked, so the hand-written cards are never overwritten.
});

// ── Coming-soon + waitlist capture ───────────────
function showComingSoon(destEl) {
  const msg    = document.getElementById('coming-soon-msg');
  const nameEl = document.getElementById('coming-soon-dest');
  if (!msg || !nameEl) return;

  const label = destEl?.selectedOptions[0]?.text || destEl?.value;
  const slug  = destEl?.value;
  nameEl.textContent = label;
  msg.hidden = false;

  const form   = document.getElementById('wl-form');
  const status = document.getElementById('wl-status');
  if (form && status && !form.dataset.wired) {
    form.dataset.wired = '1';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('wl-email')?.value?.trim();
      if (!email) return;
      status.textContent = 'Adding you…';
      try {
        await api('/waitlist', {
          method: 'POST',
          body: JSON.stringify({ email, destination: form.dataset.slug }),
        });
        status.textContent = "You're on the list. We'll email you when it's live.";
        form.reset();
      } catch {
        status.textContent = 'Something went wrong. Please try again.';
      }
    });
  }
  if (form) form.dataset.slug = slug;
  if (status) status.textContent = '';
}

// ── Destination: editorial hotels + dated affiliate links ──
const fmtDate = (d) => d.toISOString().slice(0, 10);

function defaultStay() {
  const ci = new Date(Date.now() + 30 * 86400000);
  const co = new Date(ci.getTime() + 2 * 86400000);
  return { checkIn: fmtDate(ci), checkOut: fmtDate(co) };
}

// Cache of the destination's hotels so changing dates doesn't refetch.
let _destHotels = null;

function initDestination(grid, slug) {
  const params   = new URLSearchParams(window.location.search);
  const defs     = defaultStay();
  const todayStr = fmtDate(new Date());

  const ci = document.getElementById('ss-checkin');
  const co = document.getElementById('ss-checkout');
  const ad = document.getElementById('ss-adults');
  const go = document.getElementById('ss-go');

  const state = {
    checkIn:  params.get('checkIn')  || defs.checkIn,
    checkOut: params.get('checkOut') || defs.checkOut,
    adults:   params.get('adults')   || '2',
  };
  if (ci) { ci.min = todayStr; ci.value = state.checkIn; }
  if (co) { co.min = state.checkIn; co.value = state.checkOut; }
  if (ad) ad.value = state.adults;
  if (go) go.textContent = 'Apply dates';

  // Keep checkout strictly after checkin.
  ci?.addEventListener('change', () => {
    if (co) {
      co.min = ci.value;
      if (new Date(co.value) <= new Date(ci.value)) {
        co.value = fmtDate(new Date(new Date(ci.value).getTime() + 86400000));
      }
    }
  });

  // Re-render the cards with the chosen dates baked into the booking links.
  go?.addEventListener('click', () => {
    renderDestination(grid, slug, {
      checkIn: ci?.value, checkOut: co?.value, adults: ad?.value || '2',
    });
  });

  renderDestination(grid, slug, state);
}

function showSkeleton(grid) {
  grid.innerHTML =
    '<div class="hotels-loading">' +
    Array.from({ length: 6 }, () => '<div class="skeleton-card"></div>').join('') +
    '</div>';
}

async function renderDestination(grid, slug, stay) {
  const go = document.getElementById('ss-go');
  if (go) { go.disabled = true; go.textContent = 'Loading…'; }
  showSkeleton(grid);

  try {
    if (!_destHotels) {
      const data = await api(`/destinations/${slug}`);
      _destHotels = data.hotels || [];
    }
    renderStayBanner(stay);
    renderCards(grid, _destHotels, stay);
  } catch (err) {
    console.warn('Wanderwise: could not load hotels.', err);
    grid.innerHTML =
      '<p class="hotels-empty">No hotels found. Please try again in a moment.</p>';
  } finally {
    if (go) { go.disabled = false; go.textContent = 'Apply dates'; }
  }
}

function renderStayBanner(stay) {
  const banner = document.getElementById('filter-banner');
  const chips  = document.getElementById('filter-chips');
  if (!banner || !chips) return;
  chips.innerHTML = '';
  const fmt = (s) =>
    s ? new Date(s + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
  const add = (t) =>
    chips.insertAdjacentHTML('beforeend', `<span class="filter-chip">${escapeHtml(t)}</span>`);
  if (stay.checkIn && stay.checkOut) add(`${fmt(stay.checkIn)} – ${fmt(stay.checkOut)}`);
  if (stay.adults) add(`${stay.adults} adult${stay.adults != 1 ? 's' : ''}`);
  banner.classList.add('visible');
}

// Remembered so a currency switch can re-render prices without refetching.
let _lastRender = null;

function renderCards(grid, hotels, stay) {
  _lastRender = { grid, hotels, stay };
  if (!hotels.length) {
    grid.innerHTML = '<p class="hotels-empty">No hotels found. Please try again later.</p>';
    return;
  }

  grid.innerHTML = hotels.map((h) => {
    const stars = h.stars ? '★'.repeat(h.stars) : '';
    const img = h.image
      ? `<img src="${escapeHtml(h.image)}" alt="${escapeHtml(h.name)}" class="hotel-card-img" loading="lazy">`
      : '';
    // Dates ride along to the backend, which builds the marked affiliate link.
    const q = new URLSearchParams();
    if (stay.checkIn)  q.set('checkIn', stay.checkIn);
    if (stay.checkOut) q.set('checkOut', stay.checkOut);
    if (stay.adults)   q.set('adults', stay.adults);
    const link = `${API_BASE}/go/${h.id}${q.toString() ? `?${q}` : ''}`;

    return `
      <article class="hotel-card" data-id="${h.id}">
        ${img}
        <div class="hotel-card-body">
          <h2 class="hotel-name">${escapeHtml(h.name)}</h2>
          <div class="hotel-meta">
            <div><span class="hotel-price">from ${formatPrice(h.price)}</span><span class="hotel-price-unit"> / night</span></div>
            <div class="hotel-stars">${stars}</div>
          </div>
          <p class="hotel-why">${escapeHtml(h.why)}</p>
          <a href="${link}" class="btn-outline" target="_blank" rel="noopener sponsored">Book on Booking.com</a>
        </div>
      </article>`;
  }).join('');
}


// ── Top bar: language/currency · login · account menu ──

const ICONS = {
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.6-9.4-9A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9.4 5C19 15.4 12 20 12 20Z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 4v4h4"/><path d="M12 8v4l3 2"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2"/><path d="M18 15l3-3-3-3M9 12h12"/></svg>',
};

function pillLabel() {
  return `${prefs.lang.toUpperCase()} · ${CURRENCIES[prefs.currency] || '$'}`;
}

function initTopbar() {
  const nav = document.getElementById('main-nav');
  if (!nav || nav.querySelector('.nav-tools')) return;

  // The new Menu button supersedes the old mobile hamburger.
  nav.querySelector('.nav-hamburger')?.remove();

  const user = getUser();
  const here = encodeURIComponent(location.pathname.split('/').pop() || 'index.html');

  const tools = document.createElement('div');
  tools.className = 'nav-tools';
  tools.innerHTML = `
    <div class="nt-item">
      <button type="button" class="nt-pill nt-lang" aria-haspopup="true" aria-expanded="false">
        ${ICONS.globe}<span class="nt-lang-label">${pillLabel()}</span>
      </button>
      <div class="nt-pop lang-pop" hidden></div>
    </div>

    ${user
      ? `<div class="nt-item">
           <button type="button" class="nt-pill nt-account" aria-haspopup="true" aria-expanded="false">
             <span class="nt-avatar">${escapeHtml((user.name || user.email || '?').trim().charAt(0).toUpperCase())}</span>
             <span class="nt-account-name">${escapeHtml((user.name || user.email).split(' ')[0])}</span>
           </button>
         </div>`
      : `<a class="nt-pill nt-login" href="login.html?next=${here}">${ICONS.user}<span>Log in</span></a>`}

    <div class="nt-item">
      <button type="button" class="nt-pill nt-menu" aria-haspopup="true" aria-expanded="false">
        ${ICONS.menu}<span>Menu</span>
      </button>
      <div class="nt-pop menu-pop" hidden></div>
    </div>`;
  nav.appendChild(tools);

  buildLangPop(tools.querySelector('.lang-pop'));
  buildMenuPop(tools.querySelector('.menu-pop'), user, here);
  wireTopbar(tools);
}

function buildLangPop(pop) {
  const langOpts = Object.entries(LANGS).map(([code, name]) =>
    `<button type="button" class="np-opt" role="menuitemradio" data-kind="lang" data-val="${code}" aria-checked="${prefs.lang === code}">
       <span>${escapeHtml(name)}</span><span class="np-tick">✓</span>
     </button>`).join('');
  const curOpts = Object.entries(CURRENCIES).map(([code, sym]) =>
    `<button type="button" class="np-opt" role="menuitemradio" data-kind="currency" data-val="${code}" aria-checked="${prefs.currency === code}">
       <span>${code} <span class="np-sym">${sym}</span></span><span class="np-tick">✓</span>
     </button>`).join('');
  pop.innerHTML = `
    <p class="np-head">Language</p>
    <div class="np-list">${langOpts}</div>
    <p class="np-head">Currency</p>
    <div class="np-list np-grid">${curOpts}</div>`;
}

function buildMenuPop(pop, user, here) {
  const trip = (icon, label, href) =>
    `<a class="np-row" href="${href}">${ICONS[icon]}<span>${label}</span></a>`;
  // Trip actions need an account — send guests to login first.
  const gated = (h) => user ? h : `login.html?next=${here}`;

  pop.innerHTML = `
    ${user ? '' : `<div class="np-section np-mobile-only">
      <a class="np-row np-row-accent" href="login.html?next=${here}">${ICONS.user}<span>Log in or sign up</span></a>
    </div>`}
    <div class="np-section">
      <p class="np-head">My Trips</p>
      ${trip('heart', 'Favorites', gated('favorites.html'))}
      ${trip('clock', 'Recently viewed', gated('recent.html'))}
      ${trip('bag', 'Bookings', gated('bookings.html'))}
    </div>
    <div class="np-section">
      <p class="np-head">Settings</p>
      <button type="button" class="np-row np-row-btn" id="menu-open-lang">${ICONS.globe}<span>Language &amp; currency</span></button>
    </div>
    <div class="np-section">
      <p class="np-head">Help</p>
      ${trip('help', 'Help &amp; Support', 'about.html')}
      ${trip('building', 'Wanderwise for Hoteliers', 'about.html')}
    </div>
    <div class="np-section np-mobile-only">
      <p class="np-head">Explore</p>
      <a class="np-row" href="howwepick.html">${ICONS.help}<span>How We Pick</span></a>
      <a class="np-row" href="about.html">${ICONS.building}<span>About</span></a>
      <a class="np-row" href="tokyo.html">${ICONS.bag}<span>Tokyo</span></a>
      <a class="np-row" href="paris.html">${ICONS.bag}<span>Paris</span></a>
      <a class="np-row" href="bali.html">${ICONS.bag}<span>Bali</span></a>
    </div>
    ${user ? `<div class="np-section np-foot">
      <button type="button" class="np-row np-row-btn" id="menu-logout">${ICONS.logout}<span>Log out</span></button>
    </div>` : ''}`;
}

function wireTopbar(tools) {
  const langItem = tools.querySelector('.nt-lang').closest('.nt-item');
  const menuItem = tools.querySelector('.nt-menu').closest('.nt-item');
  const langBtn  = tools.querySelector('.nt-lang');
  const menuBtn  = tools.querySelector('.nt-menu');
  const accBtn   = tools.querySelector('.nt-account');
  const langPop  = tools.querySelector('.lang-pop');
  const menuPop  = tools.querySelector('.menu-pop');

  const setOpen = (btn, pop, open) => {
    pop.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    btn.closest('.nt-item').classList.toggle('open', open);
  };
  const closeAll = () => {
    setOpen(langBtn, langPop, false);
    setOpen(menuBtn, menuPop, false);
  };

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = langPop.hidden;
    closeAll();
    if (open) setOpen(langBtn, langPop, true);
  });
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menuPop.hidden;
    closeAll();
    if (open) setOpen(menuBtn, menuPop, true);
  });
  // The account pill opens the same menu (it sits where Menu would for logged-in users).
  accBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menuPop.hidden;
    closeAll();
    if (open) setOpen(menuBtn, menuPop, true);
  });

  // "Language & currency" inside the menu jumps to the language popover.
  tools.querySelector('#menu-open-lang')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAll();
    setOpen(langBtn, langPop, true);
  });

  tools.querySelector('#menu-logout')?.addEventListener('click', () => {
    logout();
    location.reload();
  });

  // Pick a language or currency.
  langPop.querySelectorAll('.np-opt').forEach((opt) => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const { kind, val } = opt.dataset;
      if (kind === 'lang') { prefs.lang = val; applyLang(val); }
      else { prefs.currency = val; }
      // Reflect the choice in the popover + pill.
      langPop.querySelectorAll(`.np-opt[data-kind="${kind}"]`)
        .forEach((o) => o.setAttribute('aria-checked', o === opt));
      tools.querySelector('.nt-lang-label').textContent = pillLabel();
      // Re-price any hotel cards already on screen.
      if (kind === 'currency' && _lastRender) {
        renderCards(_lastRender.grid, _lastRender.hotels, _lastRender.stay);
      }
    });
  });

  // Dismiss on outside click / Escape.
  document.addEventListener('click', (e) => {
    if (!langItem.contains(e.target) && !menuItem.contains(e.target)) closeAll();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

  document.documentElement.lang = prefs.lang;
}


// ── Live flight deals (dynamic, via the Wanderwise API) ──
// Origin defaults to London but is replaced by the visitor's nearest airport
// once geo-detection resolves (see resolveOrigin / detectOrigin below).
const ORIGIN_FALLBACK = { iata: 'LON', name: 'London' };
let   FLIGHT_ORIGIN      = ORIGIN_FALLBACK.iata;
let   FLIGHT_ORIGIN_NAME = ORIGIN_FALLBACK.name;
const FLIGHT_FEATURED = ['PAR', 'TYO', 'DPS'];
const FLIGHT_TRENDING = ['FRA', 'AGP', 'NAP', 'BUD', 'ROM', 'LCA'];
const FLIGHT_POPULAR  = ['TYO', 'DPS', 'DXB', 'NYC', 'BKK', 'BCN', 'IST', 'ROM'];
const DEST_IMAGES = {
  PAR: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=80',
  TYO: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=700&q=80',
  DPS: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=80',
  DXB: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=80',
  NYC: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=700&q=80',
  BKK: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=700&q=80',
  BCN: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=700&q=80',
  IST: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=700&q=80',
  ROM: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=700&q=80',
};

const curSym = (code) => CURRENCIES[code] || '$';
const fmtDur = (mins) => {
  if (!mins) return '';
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
};
const fmtDay = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';

// Detect the visitor's nearest airport city from their IP via Travelpayouts'
// "whereami" service. It's JSONP (no CORS, no token) and returns the IATA city
// code + name for whoever's browsing — so a reader in Austria sees Vienna, one
// in France sees Paris, etc. Result is cached in localStorage for a week.
function detectOrigin() {
  return new Promise((resolve) => {
    try {
      const cached = JSON.parse(localStorage.getItem('ww:origin') || 'null');
      if (cached && cached.iata && Date.now() - cached.ts < 7 * 864e5) return resolve(cached);
    } catch { /* ignore corrupt cache */ }

    const cb = 'ww_geo_' + Math.random().toString(36).slice(2);
    const script = document.createElement('script');
    let done = false;
    const finish = (val) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      delete window[cb];
      script.remove();
      resolve(val);
    };
    const timer = setTimeout(() => finish(null), 4000);
    window[cb] = (data) => {
      const iata = String((data && (data.iata || data.city_iata || data.code)) || '').toUpperCase();
      const name = (data && (data.name || data.city_name)) || null;
      if (/^[A-Z]{3}$/.test(iata)) {
        const result = { iata, name: name || iata, ts: Date.now() };
        try { localStorage.setItem('ww:origin', JSON.stringify(result)); } catch { /* private mode */ }
        finish(result);
      } else {
        finish(null);
      }
    };
    script.onerror = () => finish(null);
    script.src = `https://www.travelpayouts.com/whereami?locale=en&callback=${cb}`;
    document.head.appendChild(script);
  });
}

async function resolveOrigin() {
  const o = await detectOrigin();
  if (o && o.iata) {
    FLIGHT_ORIGIN = o.iata;
    FLIGHT_ORIGIN_NAME = o.name || o.iata;
  }
  document.querySelectorAll('.js-origin-city').forEach((el) => { el.textContent = FLIGHT_ORIGIN_NAME; });
}

async function initFlightDeals() {
  const section = document.querySelector('.deals-section');
  if (!section) return;
  ensureFlightModal();
  const cur = prefs.currency.toLowerCase();

  // Resolve the visitor's origin first, then drop it from the destination lists
  // so we never offer someone a flight from their own city to itself.
  await resolveOrigin();
  const featured = FLIGHT_FEATURED.filter((d) => d !== FLIGHT_ORIGIN);
  const trending = FLIGHT_TRENDING.filter((d) => d !== FLIGHT_ORIGIN);
  const popular  = FLIGHT_POPULAR.filter((d) => d !== FLIGHT_ORIGIN);

  // Featured cards — replace the baked fallback on success, keep it on failure.
  try {
    const { deals } = await api(`/live/flights?origin=${FLIGHT_ORIGIN}&destinations=${featured.join(',')}&currency=${cur}&oneWay=false`);
    const grid = section.querySelector('.deals-grid');
    if (grid && deals?.length) {
      grid.innerHTML = deals.map(flightCard).join('');
      grid.querySelectorAll('.deal-card').forEach((el) =>
        el.addEventListener('click', (e) => { e.preventDefault(); openFlightModal(el.dataset.dest, el.dataset.name); }));
      const note = section.querySelector('.deals-note');
      if (note) note.textContent = 'Live fares via Travelpayouts · updated continuously · tap a city to see every option.';
      // Reuse these fares to fill the "city guide" cards lower down.
      deals.forEach((d) => {
        document.querySelectorAll(`.guide-flight[data-dest="${d.destination}"]`)
          .forEach((s) => { s.textContent = `Flights from ${curSym(d.currency)}${d.price}`; });
      });
    }
  } catch { /* server offline — baked cards stay */ }

  // Trending chips.
  try {
    const { deals } = await api(`/live/flights?origin=${FLIGHT_ORIGIN}&destinations=${trending.join(',')}&currency=${cur}&oneWay=true`);
    const chips = section.querySelector('.deal-chips');
    if (chips && deals?.length) {
      chips.innerHTML = deals.map((d) =>
        `<a class="deal-chip" href="${escapeHtml(d.bookingUrl)}" target="_blank" rel="noopener sponsored"><span class="chip-city">${escapeHtml(d.destinationName)}</span><span class="chip-price">${curSym(d.currency)}${d.price}</span></a>`).join('');
    }
  } catch { /* keep baked chips */ }

  // Popular destinations grid.
  const popGrid = document.getElementById('popdest-grid');
  if (popGrid) {
    try {
      const { deals } = await api(`/live/flights?origin=${FLIGHT_ORIGIN}&destinations=${popular.join(',')}&currency=${cur}&oneWay=false`);
      if (deals?.length) {
        popGrid.innerHTML = deals.map(pdCard).join('');
        popGrid.querySelectorAll('.pd-card').forEach((el) =>
          el.addEventListener('click', (e) => { e.preventDefault(); openFlightModal(el.dataset.dest, el.dataset.name); }));
      }
    } catch { /* keep baked popular grid */ }
  }

  // Translate any cards/chips we just injected into the current language.
  retranslate();
}

function pdCard(d) {
  const img = DEST_IMAGES[d.destination] || DEST_IMAGES.PAR;
  return `
    <a class="pd-card" href="${escapeHtml(d.bookingUrl)}" data-dest="${escapeHtml(d.destination)}" data-name="${escapeHtml(d.destinationName)}" target="_blank" rel="noopener sponsored">
      <img class="pd-img" src="${img}" alt="${escapeHtml(d.destinationName)}" loading="lazy">
      <div class="pd-overlay"><span class="pd-city">${escapeHtml(d.destinationName)}</span><span class="pd-price">from ${curSym(d.currency)}${d.price}</span></div>
    </a>`;
}

function flightCard(d) {
  const img = DEST_IMAGES[d.destination] || DEST_IMAGES.PAR;
  const stops = d.transfers === 0 ? 'Nonstop' : `${d.transfers} stop${d.transfers > 1 ? 's' : ''}`;
  const tag = d.durationTo ? `${stops} · ${fmtDur(d.durationTo)}` : stops;
  return `
    <a class="deal-card" href="${escapeHtml(d.bookingUrl)}" data-dest="${escapeHtml(d.destination)}" data-name="${escapeHtml(d.destinationName)}">
      <img class="deal-img" src="${img}" alt="${escapeHtml(d.destinationName)}" loading="lazy">
      <div class="deal-body">
        <div class="deal-meta">
          <span class="deal-city">${escapeHtml(d.destinationName)}</span>
          <span class="deal-tag">${escapeHtml(tag)}</span>
        </div>
        <div class="deal-price"><span class="deal-from">Round trip from</span><span class="deal-amt">${curSym(d.currency)}${d.price}</span></div>
      </div>
    </a>`;
}

function ensureFlightModal() {
  if (document.getElementById('fl-modal')) return;
  const m = document.createElement('div');
  m.className = 'fl-modal';
  m.id = 'fl-modal';
  m.hidden = true;
  m.innerHTML = `
    <div class="fl-modal-backdrop" data-close></div>
    <div class="fl-modal-card" role="dialog" aria-modal="true" aria-labelledby="fl-modal-title">
      <button type="button" class="fl-modal-x" data-close aria-label="Close">&times;</button>
      <div class="fl-modal-hero">
        <img id="fl-modal-img" alt="">
        <div class="fl-modal-heading">
          <span class="fl-modal-eyebrow">Live flights from <span class="fl-eye-city" data-no-i18n>London</span></span>
          <h3 id="fl-modal-title"></h3>
        </div>
      </div>
      <div class="fl-modal-body" id="fl-modal-body"></div>
      <p class="fl-modal-foot">Prices are live via Travelpayouts. You browse here — checkout finishes on our booking partner, which is how Wanderwise earns, at no extra cost to you.</p>
    </div>`;
  document.body.appendChild(m);
  m.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeFlightModal));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeFlightModal(); });
}

function closeFlightModal() {
  const m = document.getElementById('fl-modal');
  if (m) { m.hidden = true; document.body.style.overflow = ''; }
}

async function openFlightModal(dest, name) {
  ensureFlightModal();
  const m = document.getElementById('fl-modal');
  const body = document.getElementById('fl-modal-body');
  const img = document.getElementById('fl-modal-img');
  document.getElementById('fl-modal-title').textContent = name || dest;
  const eyeCity = m.querySelector('.fl-eye-city');
  if (eyeCity) eyeCity.textContent = FLIGHT_ORIGIN_NAME;
  img.src = DEST_IMAGES[dest] || DEST_IMAGES.PAR;
  img.alt = name || dest;
  body.innerHTML = '<div class="tpwl-loading">Loading live flights…</div>';
  m.hidden = false;
  document.body.style.overflow = 'hidden';
  retranslate(m);

  const cur = prefs.currency.toLowerCase();
  try {
    const data = await api(`/live/flights?origin=${FLIGHT_ORIGIN}&destination=${encodeURIComponent(dest)}&limit=8&currency=${cur}&oneWay=false`);
    const opts = data.options || [];
    body.innerHTML = opts.length
      ? opts.map(flightOption).join('')
      : '<p class="fl-empty">No live fares right now — please try again shortly.</p>';
  } catch {
    body.innerHTML = '<p class="fl-empty">Couldn’t load live fares. Make sure the Wanderwise API server is running.</p>';
  }
  retranslate(m);
}

function flightOption(o) {
  const stops = o.transfers === 0 ? 'Nonstop' : `${o.transfers} stop${o.transfers > 1 ? 's' : ''}`;
  const dates = o.returnAt ? `${fmtDay(o.departureAt)} – ${fmtDay(o.returnAt)}` : fmtDay(o.departureAt);
  const dur = o.durationTo ? ` · ${fmtDur(o.durationTo)}${o.returnAt ? ' each way' : ''}` : '';
  const route = `${o.originAirport || o.origin} → ${o.destinationAirport || o.destination}`;
  const logo = o.airlineLogo
    ? `<img class="fl-opt-logo" src="${escapeHtml(o.airlineLogo)}" alt="${escapeHtml(o.airline)}" loading="lazy" onerror="this.style.visibility='hidden'">`
    : '<span class="fl-opt-logo"></span>';
  return `
    <div class="fl-opt">
      ${logo}
      <div class="fl-opt-main">
        <div class="fl-opt-route">${escapeHtml(route)} · ${stops}</div>
        <div class="fl-opt-sub">${escapeHtml(dates)}${escapeHtml(dur)}</div>
      </div>
      <div class="fl-opt-price">${curSym(o.currency)}${o.price}</div>
      <a class="fl-opt-book" href="${escapeHtml(o.bookingUrl)}" target="_blank" rel="noopener sponsored">Book</a>
    </div>`;
}


// ── Newsletter / deal-alerts signup ──────────────
function initNewsletter() {
  const form = document.getElementById('news-form');
  const status = document.getElementById('news-status');
  if (!form || form.dataset.wired) return;
  form.dataset.wired = '1';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('news-email')?.value?.trim();
    if (!email) return;
    if (status) status.textContent = 'Signing you up…';
    try {
      await api('/newsletter', { method: 'POST', body: JSON.stringify({ email }) });
      if (status) status.textContent = "You're in. Watch your inbox for fare drops.";
      form.reset();
    } catch {
      if (status) status.textContent = 'Something went wrong — please try again.';
    }
  });
}


// ── Travelpayouts widget: hide the spinner once it renders ──
function initTpwlLoading() {
  const note = document.getElementById('tpwl-loading');
  const search = document.getElementById('tpwl-search');
  const tickets = document.getElementById('tpwl-tickets');
  if (!note || (!search && !tickets)) return;

  const targets = [search, tickets].filter(Boolean);
  let tries = 0;
  // The White Label widget draws into a shadow root / iframe, which is invisible
  // to MutationObserver. Poll for the container gaining height instead — that
  // works regardless of how the widget injects its UI. Give up after ~12s.
  const iv = setInterval(() => {
    tries += 1;
    const drawn = targets.some((c) => c.offsetHeight > 20 || c.shadowRoot);
    if (drawn || tries > 48) {
      note.style.display = 'none';
      clearInterval(iv);
    }
  }, 250);
}


// ── Login / Create-account page ──────────────────

function initAuthPage() {
  const card = document.querySelector('.auth-card');
  const tabs = card.querySelectorAll('.auth-tab');
  const params = new URLSearchParams(location.search);
  const next = params.get('next') || 'index.html';

  const setMode = (mode) => {
    card.dataset.mode = mode;
    tabs.forEach((t) => {
      const on = t.dataset.mode === mode;
      t.classList.toggle('auth-tab--on', on);
      t.setAttribute('aria-selected', on);
    });
    card.querySelector('.auth-name-field').hidden = mode !== 'register';
    card.querySelector('#auth-name').required = mode === 'register';
    card.querySelector('.auth-submit').textContent =
      mode === 'register' ? 'Create account' : 'Log in';
    // Hint password managers correctly per mode.
    card.querySelector('#auth-pass').setAttribute(
      'autocomplete', mode === 'register' ? 'new-password' : 'current-password');
    card.querySelector('#auth-error').textContent = '';
  };
  tabs.forEach((t) => t.addEventListener('click', () => setMode(t.dataset.mode)));
  setMode(params.get('mode') === 'register' ? 'register' : 'login');

  const form   = card.querySelector('#auth-form');
  const err    = card.querySelector('#auth-error');
  const submit = card.querySelector('.auth-submit');

  // Only redirect within the site (avoid open-redirect via ?next=).
  const safeNext = /^[\w./-]+$/.test(next) && !next.startsWith('//') ? next : 'index.html';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const mode  = card.dataset.mode;
    const name  = card.querySelector('#auth-name').value.trim();
    const email = card.querySelector('#auth-email').value.trim();
    const pass  = card.querySelector('#auth-pass').value;
    err.textContent = '';

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = 'Enter a valid email address.'; return; }
    if (pass.length < 8) { err.textContent = 'Password must be at least 8 characters.'; return; }
    if (mode === 'register' && !name) { err.textContent = 'Please tell us your name.'; return; }

    const label = submit.textContent;
    submit.disabled = true;
    submit.textContent = mode === 'register' ? 'Creating account…' : 'Logging in…';
    try {
      const body = mode === 'register' ? { name, email, password: pass } : { email, password: pass };
      const data = await authApi(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(body) });
      setSession(data);
      location.href = safeNext;
    } catch (ex) {
      err.textContent =
        ex.status >= 500 || ex.message.startsWith('API ')
          ? 'Something went wrong. Please try again.'
          : ex.message;
      submit.disabled = false;
      submit.textContent = label;
    }
  });
}

// ── Contact form → opens a pre-filled email (no backend needed) ──
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('cf-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = form.querySelector('#cf-name').value.trim();
    const email   = form.querySelector('#cf-email').value.trim();
    const subject = form.querySelector('#cf-subject').value.trim();
    const message = form.querySelector('#cf-message').value.trim();

    status.classList.remove('ok');
    if (!name || !message) { status.textContent = 'Please add your name and a message.'; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { status.textContent = 'Enter a valid email address.'; return; }

    const subjectLine = subject || `Message from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    const href = `mailto:hello@wanderwise.co?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;

    status.classList.add('ok');
    status.textContent = 'Opening your email app…';
    window.location.href = href;
  });
}
