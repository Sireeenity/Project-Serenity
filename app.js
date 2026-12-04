'use strict';

// Pages are drawn into #main from the URL hash, for example #/glossary.
// content.js holds the lists. This file turns those lists into HTML.

const main = document.querySelector('#main');

// --- Helpers ---

const icons = {
  compass: `<path d="M6.5 6.5c4.3-2.4 9.4-1.6 12 2.4 2.2 3.3 2.1 7.7-.4 10.8-3 3.7-8.5 4.5-12.4 1.7-4.3-3-5.1-8.8-1.8-12.9 1-1.2 1.8-1.8 2.6-2Z"/><path d="m15.9 8.8-2 4.7-4.9 2.1 2.2-4.8z"/><path d="M12.1 12.9 9 16"/>`,
  cross: `<path d="M2.9 12.6h5.5l1.8-5.7 4.1 10.5 1.9-5.4h4.9"/><path d="M3.8 11.6c.7-.4 1.1-.4 1.7 0m10.3 1.9c.8-.5 1.2-.5 1.9 0"/>`,
  house: `<path d="m3.5 11.8 8.6-7.5 8.5 7.4"/><path d="M5.2 10.8v9h13.7v-9"/><path d="M10.3 19.8v-5.7h3.7v5.7"/><path d="M7.6 12.5h1.7m5.5 0h1.8"/>`,
  coins: `<ellipse cx="9.2" cy="9.1" rx="5.5" ry="5.1"/><path d="M14 5.2c3.2.6 5.6 3.4 5.6 6.8 0 4-3.2 7.3-7.2 7.3-2 0-3.8-.8-5.2-2"/><path d="M9.2 6v6.2"/><path d="M7 8.2c1.2-1 3.7-1 4.6.1.8 1-.1 2-1.5 2.2l-1.6.3c-1.7.3-2.5 1.3-1.7 2.3 1 1.2 3.9 1.2 5.2.1"/>`,
  plane: `<path d="m3.3 13 7 1 2.8 6.5 1.9-1-.9-7.5 5.9-5.9c1.9-1.8.1-4.2-2-2.1l-5.9 5.8-7.9-1z"/><path d="m10.5 14 2.1-2.2"/><path d="M4.5 13.8 3 17.3"/>`,
  camera: `<rect x="3.2" y="6.5" width="17.4" height="12.3" rx="2.2"/><circle cx="12" cy="12.7" r="4.1"/><path d="m8 6.5 1.9-2.6h4.3l2.1 2.6"/><path d="M17.8 9.4h1.2"/>`,
  lock: `<rect x="5" y="10.3" width="13.8" height="10.5" rx="2"/><path d="M8.2 10.3V7.6c0-2.5 1.7-4.2 4-4.2 2.4 0 4.1 1.8 4.1 4.2v2.7"/><path d="M12.1 14.2v3.3"/><circle cx="12.1" cy="13.2" r=".8"/>`
};

function icon(name) {
  const paths = icons[name] || icons.compass;
  return `<svg class="inline-icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
}

// Turn characters that would break HTML into safe text.
function esc(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

// True only when a local server is serving the page. A saved HTML file has no login.
const server = !window.STANDALONE_PREVIEW
  && !document.querySelector('meta[name="serenity-static"]')
  && /^https?:$/.test(location.protocol);

let member = false;
let renderVersion = 0;
let requestedArticle = '';

function card(volume) {
  return `<a class="archive-card ${volume.tone}" href="#/volume/${volume.id}"><div class="card-top"><span class="symbol">${icon(volume.icon)}</span><span class="eyebrow">Chapter ${volume.no}</span></div><h3>${esc(volume.title)}</h3><p>${esc(volume.question)}</p><div class="card-bottom"><span>${volume.chapters.length} chapters planned</span><strong aria-hidden="true">↗</strong></div></a>`;
}

function banner() {
  return `<aside class="membership-banner"><div><p class="eyebrow">The Pflege membership</p><h2>Grow your nursing knowledge.<br>One lesson at a time.</h2><p>Explore the planned nursing learning library, with Nurse Math as an additional member resource.</p></div><a class="button" href="#/membership">Explore membership ↗</a></aside>`;
}

function searchBox() {
  return `<div class="controls library-search"><label class="sr-only" for="archive-search">Search chapters</label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="archive-search" type="search" placeholder="Find a topic: Übergabe, ICU, Perfusor…" autocomplete="off"></div><p id="archive-count" class="sr-only" aria-live="polite"></p>`;
}

function middleCard(volume) {
  return `<a class="chapter-showcase-card ${volume.tone}" href="#/volume/${volume.id}"><span class="chapter-showcase-icon">${icon(volume.icon)}</span><h3>${esc(volume.title)}</h3><p>${esc(volume.question)}</p><span class="chapter-showcase-meta">Chapter ${volume.no} · ${volume.chapters.length} topics</span></a>`;
}

// Display name and icon for each Pflege chapter. The key matches the chapter id.
const pflegeTopics = {
  words: ['Medical German', 'cross'],
  abbreviations: ['Abbreviations A–Z', 'compass'],
  station: ['Working on the Station', 'house'],
  icu: ['Intensive Care', 'cross'],
  devices: ['Hospital devices', 'cross'],
  stroke: ['Stroke Unit', 'cross'],
  meds: ['Medication library', 'cross'],
  borders: ['Nursing across borders', 'plane']
};

function pflegeCards(query = '') {
  const library = ARCHIVE.find(item => item.id === 'pflege');
  const order = Object.keys(pflegeTopics);
  const results = order
    .map(id => library.chapters.find(chapter => chapter[0] === id))
    .filter(chapter => {
      if (!chapter) return false;
      const [id, title, summary] = chapter;
      const label = pflegeTopics[id][0];
      const searchable = [id, title, summary, label]
        .flatMap(text => [text, window.serenityTranslate?.(text) || text])
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });

  if (!results.length) {
    return '<p class="empty">No nursing chapters match this search. Try another word.</p>';
  }

  return results.map(chapter => {
    const [id, , summary] = chapter;
    const number = String(order.indexOf(id) + 1).padStart(2, '0');
    const state = id === 'words' ? 'Sample lesson' : 'Planned chapter';
    const label = pflegeTopics[id][0];
    return `<a class="pflege-topic" href="#/article/pflege/${id}"><span class="pflege-topic-top"><span class="pflege-num">${number}</span><span class="pflege-state">${state}</span></span><h3>${esc(label)}</h3><p>${esc(summary)}</p><span class="pflege-more">Preview chapter <span aria-hidden="true">↗</span></span></a>`;
  }).join('');
}

// --- Study shop ---

const studyArt = {
  book: '<path d="M20 22Q40 15 50 30Q64 15 81 22L83 75Q65 67 50 82Q33 67 18 75Z M50 30V82 M27 35Q38 32 43 39 M27 44Q36 41 43 47 M57 39Q68 32 75 36 M57 48Q68 41 75 45"/><path d="M61 18L66 8 73 13 68 23"/>',
  clipboard: '<path d="M29 18L75 20 73 85 25 83Z M39 14Q49 8 61 14L64 25 36 24Z M35 37L43 44 52 33 M35 56L42 61 52 51 M55 40H65 M55 58H64 M36 70H64"/>',
  monitor: '<path d="M15 22Q51 19 85 23L83 66 16 67Z M24 34H35L40 27 48 55 55 39H76 M46 68V79 M31 80H65"/>',
  brain: '<path d="M50 24Q35 9 25 24Q10 30 18 43Q9 59 24 68Q22 86 43 83L50 74Q62 89 75 77Q91 75 84 58Q97 44 81 36Q82 20 66 18Q55 13 50 24Z M50 24V74 M26 27Q44 30 37 43 M21 49Q41 44 40 62 M64 25Q55 39 74 42 M60 49Q78 48 74 65 M29 70Q39 63 45 70"/>',
  cards: '<path d="M19 24L69 16 78 66 29 75Z M32 30L83 31 84 81 33 83Z M42 43H74 M42 53H70 M42 65H62"/>'
};

function studyCover(item) {
  const colors = {
    german: ['#213b2d', '#e4e9d8'],
    recognition: ['#e7dfca', '#3e5144'],
    flashcards: ['#a3b49b', '#233d2c'],
    icu: ['#293c3d', '#d8e6e0'],
    stroke: ['#d9d1bd', '#45534b'],
    handover: ['#596d5c', '#f4eddd']
  };
  const [background, ink] = colors[item.id] || colors.german;
  return `<div class="study-cover ${item.tone} premium-book" style="--book-bg:${background};--book-ink:${ink}"><span class="study-series">SERENITY STUDY SERIES / ${esc(item.number)}</span><strong>${esc(item.title)}.</strong><svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="47" stroke-width=".45" opacity=".55"/><circle cx="55" cy="55" r="40" stroke-width=".45" stroke-dasharray="1 4"/><g transform="translate(10 10) scale(.9)">${studyArt[item.icon]}</g></svg><span>STUDY NOTES · PDF <em>serenity.</em></span></div>`;
}

function studyCard(item) {
  return `<article class="study-card"> <a class="study-card-link" href="#/study-shop/${item.id}">${studyCover(item)}<div class="study-card-info"><p class="eyebrow">${esc(item.category)} · Digital PDF</p><h3>${esc(item.subtitle)}</h3><p>${esc(item.desc)}</p></div></a><div class="study-card-footer"><div><strong>€${esc(item.price)}</strong><small>Proposed one-time price</small></div><a class="text-link" href="#/study-shop/${item.id}">Preview ↗</a></div></article>`;
}

function studyHome() {
  return `<section class="section learning-plans offer-section" id="study-plans" aria-labelledby="study-plans-title"><div class="plans-heading"><p class="eyebrow">03 / THE SERENITY LEARNING COLLECTION</p><h2 id="study-plans-title">Two ways to learn.</h2><p>Choose ongoing online learning or build your own collection of printable study notes.</p></div><div class="plans-grid"><article class="plan-online"><p class="eyebrow">DIGITAL SUBSCRIPTION</p><h3>The Pflege Membership</h3><p class="plan-price">€5.99 <span>/ month</span></p><p>For international nurses who want to feel more confident on the Station.</p><ul class="plan-benefits"><li>Medical German and abbreviations</li><li>ICU, Stroke Unit and hospital devices</li><li>Übergabe and documentation examples</li><li>Interactive learning and planned research updates</li><li>Bonus: Nurse Math financial guide</li></ul><a class="button plan-action" href="#/membership">Explore the membership <span aria-hidden="true">↗</span></a><p class="plan-small">Online library access. Premium printable reviewers sold separately.</p></article><article class="plan-offline"><p class="eyebrow">DIGITAL DOWNLOADS</p><h3>The Study Shop</h3><p class="plan-price">€4.99 <span>from · one-time</span></p><p>For nurses who love to highlight, print, annotate and study at their own pace.</p><div class="offer-book-stack" aria-hidden="true">${[STUDY_MATERIALS[4], STUDY_MATERIALS[0], STUDY_MATERIALS[1]].map(studyCover).join('')}</div><ul class="plan-benefits"><li>Printable PDFs, flashcards and reviewers</li><li>Study offline on paper or your tablet</li><li>No membership required for individual purchases</li></ul><a class="button secondary plan-action" href="#/study-shop">Explore digital study materials <span aria-hidden="true">↗</span></a><p class="plan-small">One-time purchases, yours to keep when available.</p></article></div><p class="plans-disclosure">Launch preview · €5.99 monthly membership is the planned price. Digital product prices are proposed. Checkout is not yet active.</p></section>`;
}

function studySeriesHome() {
  // These indexes pick three reviewers for the homepage, not the first three in the list.
  const featured = [STUDY_MATERIALS[0], STUDY_MATERIALS[1], STUDY_MATERIALS[4]];
  return `<section class="section featured-offers study-series-home" id="study-series"><div class="section-heading"><div><p class="eyebrow">02 / THE SERENITY STUDY SERIES</p><h2>Make it your own.</h2><p>A few of the planned digital editions.</p></div><a class="text-link" href="#/study-shop">All six reviewers ↗</a></div><div class="study-grid">${featured.map(studyCard).join('')}</div><div class="sample-strip"><div><strong>Try before you decide.</strong><p>Five useful nursing words, with practical German sentences.</p></div><a class="button secondary" href="medical-german-sample.pdf" download="serenity-medical-german-sample.pdf">Download free PDF ↓</a></div></section>`;
}

function studyShop() {
  const categories = [...new Set(STUDY_MATERIALS.map(item => item.category))];
  const options = categories.map(category => `<option>${esc(category)}</option>`).join('');
  return `<div class="shell shop-page">${pageHead('The Study Shop', 'Downloadable study companions for international nurses. Learn online with the membership, or buy individual PDFs to study offline when the shop launches.', 'THE SERENITY STUDY SERIES')}<div class="shop-guide"><span>PDF reviewers · Print or annotate digitally</span><a class="text-link" href="#/membership">Online library · €5.99/month ↗</a></div><div class="controls shop-controls"><label class="sr-only" for="study-search">Search study materials</label><input id="study-search" type="search" placeholder="Find a reviewer…"><label class="sr-only" for="study-category">Category</label><select id="study-category"><option value="">All topics</option>${options}</select></div><p class="muted" id="study-count" aria-live="polite">${STUDY_MATERIALS.length} planned study materials</p><div class="study-grid" id="study-results">${STUDY_MATERIALS.map(studyCard).join('')}</div><p class="notice">Catalog preview: no paid reviewer files, purchases or checkout are enabled yet. The free sample is an original draft PDF.</p></div>`;
}

function studyDetail(item) {
  const topics = item.topics.map(topic => `<li>${esc(topic)}</li>`).join('');
  const sample = item.sample
    ? '<a class="button" href="medical-german-sample.pdf" download="serenity-medical-german-sample.pdf">Download free PDF sample ↓</a>'
    : '<p class="muted">A sample will be added when this reviewer is ready.</p>';
  return `<div class="shell shop-page"><div class="page-head"><div class="breadcrumb"><a href="#/study-shop">Study Shop</a> / ${esc(item.category)}</div><h1>${esc(item.title)}.</h1><p>${esc(item.subtitle)}</p></div><div class="study-detail">${studyCover(item)}<div><p class="eyebrow">Downloadable study material · Planned</p><h2>${esc(item.subtitle)}</h2><p>${esc(item.desc)}</p><p class="study-price">€${esc(item.price)} <small>one-time · proposed</small></p><h3>Planned contents</h3><ul>${topics}</ul>${sample}<p class="notice">Full reviewer coming soon. This is a product preview; payments are not connected.</p><a class="text-link" href="#/study-shop">← Back to study materials</a></div></div></div>`;
}

function filterStudy() {
  const query = document.querySelector('#study-search').value.toLowerCase().trim();
  const category = document.querySelector('#study-category').value;
  const found = STUDY_MATERIALS.filter(item => {
    const inCategory = !category || item.category === category;
    const searchable = [item.title, item.subtitle, item.desc, item.category]
      .flatMap(text => [text, window.serenityTranslate?.(text) || text])
      .join(' ')
      .toLowerCase();
    return inCategory && searchable.includes(query);
  });
  document.querySelector('#study-results').innerHTML = found.length
    ? found.map(studyCard).join('')
    : '<p class="empty">No study materials match your search.</p>';
  document.querySelector('#study-count').textContent = `${found.length} planned study materials`;
}

// Employer block on the homepage, and the whole page at #/employers.
function employerSection() {
  return `<section class="section employer-section" id="employers"><div class="employer-head"><div><p class="eyebrow">FOR HEALTHCARE EMPLOYERS</p><h2>Support talent beyond borders.</h2></div><p>A proposed partnership platform to help hospitals prepare and integrate international nurses — from their first steps to their first months on the ward.</p></div><div class="employer-services" id="employer-services"><article><span>01</span><h3>Recruitment visibility</h3><p>Introduce your hospital and career opportunities to an international nursing audience.</p></article><article><span>02</span><h3>Pre-arrival learning</h3><p>Support medical German, recognition guidance and practical preparation before arrival.</p></article><article><span>03</span><h3>Structured onboarding</h3><p>Explore a future employer version of the Passport for relevant, authorized learning progress.</p></article></div><div class="employer-pilot" id="employer-pilot"><div><p class="eyebrow">PARTNERSHIP CONCEPT</p><h3>Start with a pilot.</h3><p>Discuss a tailored learning and integration pilot for your incoming nurses.</p><small>Concept preview only. Employer accounts, reporting and a contact service are not connected yet.</small></div><button class="button" data-inquiry type="button">Prepare an inquiry ↗</button></div><dialog class="employer-dialog" aria-labelledby="inquiry-title"><form method="dialog"><button class="dialog-close" aria-label="Close">×</button></form><h2 id="inquiry-title">Partnership inquiry</h2><p>Copy this draft to discuss a potential collaboration. Nothing is sent from this website.</p><textarea aria-label="Inquiry draft" rows="7"></textarea><button type="button" class="button" data-copy-inquiry>Copy draft</button><p role="status" class="inquiry-status"></p></dialog></section>`;
}

// --- Homepage ---

const heroArt = `<svg viewBox="0 0 680 650" xmlns="http://www.w3.org/2000/svg" focusable="false"><defs>
<linearGradient id="hero-steel" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#343c3d"/><stop offset=".18" stop-color="#899a98"/><stop offset=".28" stop-color="#e8f1ef"/><stop offset=".41" stop-color="#5a6767"/><stop offset=".61" stop-color="#a7b3b0"/><stop offset=".78" stop-color="#384344"/><stop offset=".92" stop-color="#c1ccca"/><stop offset="1" stop-color="#53605e"/></linearGradient>
<linearGradient id="hero-tube" x1="5%" y1="5%" x2="85%" y2="95%"><stop stop-color="#b2c4b0"/><stop offset=".2" stop-color="#76967d"/><stop offset=".48" stop-color="#3b5846"/><stop offset=".72" stop-color="#243b2c"/><stop offset="1" stop-color="#78927c"/></linearGradient>
<linearGradient id="hero-rim" x1="0%" y1="0%" x2="95%" y2="100%"><stop stop-color="#ecf1e9"/><stop offset=".16" stop-color="#6f817d"/><stop offset=".32" stop-color="#c2cbc5"/><stop offset=".54" stop-color="#3c4848"/><stop offset=".77" stop-color="#9caea6"/><stop offset="1" stop-color="#dee4db"/></linearGradient>
<radialGradient id="hero-face" cx="30%" cy="20%" r="90%"><stop stop-color="#526360"/><stop offset=".35" stop-color="#293936"/><stop offset=".85" stop-color="#121c1b"/><stop offset="1" stop-color="#26332e"/></radialGradient>
<linearGradient id="hero-tip" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#8f9994"/><stop offset=".4" stop-color="#384441"/><stop offset=".8" stop-color="#141b19"/><stop offset="1" stop-color="#59635f"/></linearGradient>
<filter id="hero-shadow" x="-35%" y="-35%" width="180%" height="185%"><feDropShadow dx="10" dy="19" stdDeviation="13" flood-color="#000" flood-opacity=".72"/></filter>
<filter id="hero-glint" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".6"/></filter>
<radialGradient id="hero-halo"><stop stop-color="#97b29e" stop-opacity=".19"/><stop offset="1" stop-color="#97b29e" stop-opacity="0"/></radialGradient>
</defs><ellipse cx="355" cy="320" rx="300" ry="285" fill="url(#hero-halo)"/><g transform="translate(24 -6) rotate(-23 330 320)" filter="url(#hero-shadow)">
<!-- Flexible tubing and symmetrical binaural assembly. -->
<path d="M253 278 C252 351 165 368 133 420 C80 506 205 578 330 570 C462 562 530 493 511 400 C501 351 453 330 424 357 C408 372 409 397 425 416" fill="none" stroke="#101c15" stroke-width="31" stroke-linecap="round"/>
<path d="M253 278 C252 351 165 368 133 420 C80 506 205 578 330 570 C462 562 530 493 511 400 C501 351 453 330 424 357 C408 372 409 397 425 416" fill="none" stroke="url(#hero-tube)" stroke-width="24" stroke-linecap="round"/>
<path d="M248 285 C247 352 160 374 129 426 C86 504 208 567 330 560 C453 552 522 488 502 401 C490 359 457 343 431 363" fill="none" stroke="#d3e2cf" stroke-opacity=".33" stroke-width="3" stroke-linecap="round" filter="url(#hero-glint)"/>
<path d="M253 289 C194 286 148 246 141 196 L131 134 Q128 102 161 89 L185 85 M253 289 C311 286 358 246 365 196 L375 134 Q378 102 345 89 L321 85" fill="none" stroke="#101916" stroke-width="19" stroke-linecap="round"/>
<path d="M253 289 C194 286 148 246 141 196 L131 134 Q128 102 161 89 L185 85 M253 289 C311 286 358 246 365 196 L375 134 Q378 102 345 89 L321 85" fill="none" stroke="url(#hero-steel)" stroke-width="13" stroke-linecap="round"/>
<path d="M142 190 C151 245 195 278 253 289 C311 278 355 245 364 190" fill="none" stroke="#1b2c20" stroke-width="27" stroke-linecap="round"/>
<path d="M142 190 C151 245 195 278 253 289 C311 278 355 245 364 190" fill="none" stroke="url(#hero-tube)" stroke-width="21" stroke-linecap="round"/>
<path d="M148 195 C160 244 197 273 253 280 C309 273 346 244 358 195" stroke="#d0e0cb" stroke-opacity=".28" stroke-width="2.7" fill="none" stroke-linecap="round"/>
<g transform="translate(184 85) rotate(-11)"><rect x="-7" y="-13" width="38" height="26" rx="12" fill="url(#hero-tip)" stroke="#6b7972" stroke-width=".8"/><ellipse cx="25" cy="0" rx="4" ry="8" fill="#121918"/><path d="M-1 -8 H16" stroke="#c3ccc4" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></g>
<g transform="translate(322 85) rotate(11)"><rect x="-31" y="-13" width="38" height="26" rx="12" fill="url(#hero-tip)" stroke="#6b7972" stroke-width=".8"/><ellipse cx="-25" cy="0" rx="4" ry="8" fill="#121918"/><path d="M-16 -8 H1" stroke="#c3ccc4" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></g>
<!-- Machined dual-sided chestpiece with an original Serenity engraving. -->
<path d="M425 409 L440 438" stroke="#141d19" stroke-width="31" stroke-linecap="round"/><path d="M425 409 L440 438" stroke="url(#hero-steel)" stroke-width="23" stroke-linecap="round"/><path d="M430 419 L436 431" stroke="#d8e1da" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(454 464) rotate(-10)"><ellipse cx="-3" cy="13" rx="74" ry="68" fill="#111918" stroke="#2b3934" stroke-width="3"/><ellipse cx="-3" cy="8" rx="73" ry="68" fill="url(#hero-steel)"/><circle r="74" fill="url(#hero-rim)" stroke="#c1ccc4" stroke-width="1"/><circle r="65" fill="#101a19" stroke="#d0dcd2" stroke-width="1.8"/><circle r="60" fill="url(#hero-face)" stroke="#758980" stroke-width="1"/><circle r="54" fill="none" stroke="#b9c9bd" stroke-opacity=".36" stroke-width=".8"/><path d="M-41 -45 A61 61 0 0 1 36 -49" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.7" stroke-linecap="round"/><path d="M-25 -5 H-13 L-6 -15 L2 13 L11 -24 L17 -5 H28" fill="none" stroke="#c2d1c1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>`;

function heroSection() {
  return `<section class="serenity-hero" aria-labelledby="cover-title"><div class="shell serenity-hero-inner"><div class="serenity-hero-copy"><p class="serenity-hero-kicker">NURSING ACROSS BORDERS · GERMANY EDITION</p><h1 id="cover-title">Build your nursing career beyond borders.</h1><p class="serenity-hero-lead">Master medical German, navigate professional recognition and prepare for your nursing career in Germany — all in one place.</p><div class="serenity-hero-actions"><a class="button serenity-hero-primary" href="#/passport">Start your journey <span aria-hidden="true">↗</span></a><a class="serenity-hero-secondary" href="#/login">Log in <span aria-hidden="true">↗</span></a></div></div><div class="serenity-hero-art" aria-hidden="true">${heroArt}</div></div></section>`;
}

function outlookSection() {
  return `<section class="section nursing-outlook" aria-labelledby="outlook-title"><div class="outlook-intro"><p class="eyebrow">THE FUTURE OF NURSING / 2030–2049</p><h2 id="outlook-title">Technology evolves. The world still needs nurses.</h2><p>Germany’s ageing population and the global shortage of nursing professionals make skilled, compassionate care essential for the decades ahead.</p></div><div class="outlook-grid"><article class="outlook-stat"><p class="eyebrow">GERMANY / 2034</p><strong class="outlook-number">90–350k</strong><p>Projected shortage of nursing and care workers.</p></article><article class="outlook-stat"><p class="eyebrow">WORLDWIDE / 2030</p><strong class="outlook-number" data-de-number="4,1 Mio.">4.1M</strong><p>Projected global nursing shortage.</p></article><article class="outlook-stat"><p class="eyebrow">GERMANY / 2049</p><strong class="outlook-number">+33%</strong><p>Projected increase in demand for nursing and care workers compared with 2019.</p></article><article class="outlook-stat"><p class="eyebrow">GERMANY / 2049</p><strong class="outlook-number">280–690k</strong><p>Projected shortage of nursing and care workers.</p></article></div><div class="outlook-human"><div><p class="eyebrow">HUMAN CARE IN THE AGE OF AI</p><h3>Human at heart. Future-ready by design.</h3><p>AI can support documentation, information processing and clinical decision-making. But bedside care, professional accountability, physical assistance and human relationships remain central to nursing. The future calls for nurses who can combine clinical expertise, compassion and digital skills.</p><p class="outlook-caveat">No profession is entirely immune to automation, and workforce shortages do not guarantee individual employment.</p><a class="button" href="#/passport">Prepare for your future ↗</a></div><div class="outlook-ecg" aria-hidden="true"><svg viewBox="0 0 400 150"><path class="ecg-grid" d="M0 25H400M0 50H400M0 75H400M0 100H400M0 125H400M25 0V150M50 0V150M75 0V150M100 0V150M125 0V150M150 0V150M175 0V150M200 0V150M225 0V150M250 0V150M275 0V150M300 0V150M325 0V150M350 0V150M375 0V150"/><path class="ecg-trace" d="M0 78H50Q60 60 70 78H93L105 87L118 29L132 122L147 78H177Q192 48 208 78H400"/></svg><span>THE HUMAN ELEMENT</span></div></div><div class="outlook-sources"><p><strong>Research &amp; methodology</strong></p><p>German estimates are scenarios from the 2024 Destatis workforce projection (2019 baseline), covering nursing and care workers across relevant care settings, not registered nurses alone. The 2034 horizon is ten years from that model’s publication, not from today. WHO’s 2030 estimate is from its 2025 global nursing report. These projections are not actual vacancies.</p><p class="outlook-source-links"><a href="https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Bevoelkerungsvorausberechnung/pflegekraeftevorausberechnung.html" target="_blank" rel="noopener noreferrer">Destatis · 2024 ↗</a><a href="https://www.who.int/news-room/fact-sheets/detail/nursing-and-midwifery" target="_blank" rel="noopener noreferrer">WHO · 2025 report ↗</a><a href="https://www.ilo.org/publications/artificial-intelligence-ai-nursing-profession-germany" target="_blank" rel="noopener noreferrer">ILO · AI in German nursing, 2026 ↗</a></p></div></section>`;
}

function pflegeShowcase() {
  return `<section class="chapter-showcase pflege-showcase" id="pflege-library"><div class="chapter-showcase-head"><p class="eyebrow">01 / THE PFLEGE LIBRARY</p><h2>Learn beyond the classroom.</h2><p>Practical nursing knowledge, one chapter at a time. Browse the learning roadmap and preview each topic.</p></div>${searchBox()}<div class="chapter-showcase-grid pflege-grid" id="archive-results">${pflegeCards()}</div><div class="pflege-bottom"><a class="text-link" href="#/volume/pflege">View the full nursing library ↗</a><a class="button" href="#/membership">Discover membership ↗</a></div></section>`;
}

function home() {
  return `<div class="home-stage">${heroSection()}<div class="shell">${outlookSection()}${pflegeShowcase()}${studySeriesHome()}${studyHome()}${learningCorner()}${recognitionRoadmap()}${window.serenityPassportPage()}${employerSection()}</div></div>`;
}

// One word per day, chosen from TERMS. The index repeats every TERMS.length days.
let wordIndex = Math.floor(Date.now() / 86400000) % TERMS.length;
let wordRevealed = false;

function wordMarkup() {
  const [shortName, german, english, category, example] = TERMS[wordIndex];
  const heading = shortName === german ? shortName : `${shortName} — ${german}`;
  const answer = wordRevealed
    ? `<div class="word-answer"><strong>${esc(english)}</strong><p>„${esc(example)}“</p><small>Example usage in everyday nursing.</small></div>`
    : '<div class="word-answer word-hidden"><span class="ink-note">a little lesson for today…</span></div>';
  return `<div class="word-title"><p class="eyebrow">Pflegewort des Tages · ${esc(category)}</p><h3>${esc(heading)}</h3></div><p class="word-prompt">Do you know what this means on the Station?</p>${answer}<div class="word-actions"><button class="button secondary" data-word="reveal" type="button" aria-expanded="${wordRevealed}">${wordRevealed ? 'Hide meaning' : 'Reveal meaning'}</button><button class="plain-button" data-word="next" type="button">Another word →</button></div><a class="text-link" href="#/glossary">Browse all words ↗</a>`;
}

function learningCorner() {
  return `<section class="section featured learning-corner"><div class="section-heading"><div><p class="eyebrow">04 / A LITTLE LEARNING EVERY DAY</p><h2>Always learning.</h2></div></div><div class="feature"><div class="feature-panel word-card" id="daily-word">${wordMarkup()}</div><div class="feature-panel light thought-card"><p class="eyebrow">Food for Thought</p><blockquote class="quote">“There has to be more to life than simply surviving.”</blockquote><p class="ink-note">a note to carry with you.</p><details class="little-note"><summary>Open a small reminder</summary><p>Rest, curiosity and the things you enjoy also deserve a place in your life.</p></details><a class="text-link" href="#/journal/thoughts">Read the journal preview ↗</a></div></div></section>`;
}

main.addEventListener('click', event => {
  const button = event.target.closest('button[data-word]');
  if (!button) return;
  if (button.dataset.word === 'reveal') {
    wordRevealed = !wordRevealed;
  } else {
    wordIndex = (wordIndex + 1) % TERMS.length;
    wordRevealed = false;
  }
  document.querySelector('#daily-word').innerHTML = wordMarkup();
  document.querySelector(`[data-word="${button.dataset.word}"]`)?.focus({ preventScroll: true });
});

// --- Recognition roadmap ---

// Public educational roadmap for nurses trained outside the EU/EEA/Switzerland.
const recognitionSteps = [
  {
    id: 'language',
    label: 'Language preparation',
    title: 'Build your German foundation.',
    intro: 'Work towards B2 German and practise the language you will use on the ward.',
    points: ['Learn everyday and medical German', 'Check accepted B2 certificates'],
    result: 'Prepare for clinical communication',
    cta: 'Prepare your German',
    detail: 'Start language training alongside your document preparation. In Berlin, the B2 certificate can be submitted after the initial application.',
    related: '#/article/pflege/words',
    relatedText: 'Explore Medical German'
  },
  {
    id: 'application',
    label: 'Antrag & Unterlagen',
    title: 'Prepare your application.',
    intro: 'Gather your qualifications and apply to the competent authority for your intended place of work.',
    points: ['Diploma, transcript, ID and CV', 'Translations and evidence of experience'],
    result: 'Recognition application submitted',
    cta: 'Check the documents',
    detail: 'Use the authority’s current checklist rather than a generic document list. Ask which copies, translations and additional evidence are required before paying for them.',
    related: '#/volume/germany',
    relatedText: 'Explore the Germany Guide'
  },
  {
    id: 'assessment',
    label: 'Gleichwertigkeit',
    title: 'Understand your decision.',
    intro: 'The authority assesses your qualifications and relevant experience, unless you choose an available waiver route.',
    points: ['Read the official Bescheid', 'Check any substantial differences'],
    result: 'Know your recognition pathway',
    cta: 'Understand the Bescheid',
    detail: 'An equivalent qualification may proceed directly towards authorisation if the remaining requirements are met. Where differences remain, a compensation measure may be needed. Seek advice before waiving an equivalence assessment, as that decision cannot be reversed.',
    related: '#/article/germany/recognition',
    relatedText: 'Preview the recognition chapter'
  },
  {
    id: 'qualification',
    label: 'Ausgleichsmaßnahme',
    title: 'Close the knowledge gap.',
    intro: 'If required, demonstrate your nursing knowledge through an exam or an adaptation course.',
    points: ['Kenntnisprüfung', 'Anpassungslehrgang'],
    result: 'Evidence of equivalent knowledge',
    cta: 'Explore your options',
    detail: 'Choose the applicable pathway with the authority. The knowledge exam and adaptation course are alternatives, not two compulsory stages. Confirm the requirements before enrolling in a preparation programme.',
    related: '#/study-shop/recognition',
    relatedText: 'Preview the exam reviewer'
  },
  {
    id: 'licence',
    label: 'Berufsurkunde',
    title: 'Become a recognized nurse.',
    intro: 'Complete the remaining requirements and obtain authorisation to use the protected nursing title.',
    points: ['B2, medical fitness and reliability', 'Permission to use the professional title'],
    result: 'Authorised Pflegefachperson',
    cta: 'Complete recognition',
    detail: 'The authority issues the professional authorisation once all conditions have been fulfilled. Separately, confirm that your residence and work permission allow the employment you plan to take up.',
    related: '#/volume/pflege',
    relatedText: 'Continue learning in the Pflege Library'
  }
];

const recognitionSources = `<p class="recognition-source">General pathway for qualifications from outside the EU/EEA/Switzerland. Steps can overlap or be skipped; visa requirements and timing vary. Verified 1 December 2026. <a href="https://www.anerkennung-in-deutschland.de/html/en/getting-recognition.php" target="_blank" rel="noopener noreferrer">Official recognition portal ↗</a> · <a href="https://service.berlin.de/dienstleistung/331593/" target="_blank" rel="noopener noreferrer">Berlin requirements ↗</a></p>`;

function recognitionRoadmap(full = false) {
  const cards = recognitionSteps.map((step, index) => {
    const number = String(index + 1).padStart(2, '0');
    const featured = index === 3 ? ' journal-featured' : '';
    const points = step.points.map(point => `<li>${esc(point)}</li>`).join('');
    return `<a class="journal-editorial-card${featured}" href="#/anerkennung/${step.id}"><span class="journal-number" aria-hidden="true">${number}</span><span class="journal-rule" aria-hidden="true"></span><h3>${esc(step.title)}</h3><span class="journal-category">${esc(step.label)}</span><p>${esc(step.intro)}</p><ul>${points}</ul><div class="recognition-result"><span>YOUR MILESTONE</span><p>${esc(step.result)}</p></div><span class="journal-cta">${esc(step.cta)} <span aria-hidden="true">↗</span></span></a>`;
  }).join('');
  const footLink = full
    ? '<a class="text-link" href="#/">Back to homepage ↗</a>'
    : '<a class="text-link" href="#/anerkennung">View the full roadmap ↗</a>';
  return `<section class="section journal-editorial recognition-roadmap" aria-labelledby="recognition-title"><div class="journal-editorial-head"><div><p class="eyebrow">THE GERMANY GUIDE / ANERKENNUNG</p><h2 id="recognition-title">Your road to Germany.<br><em>From qualification to recognition.</em></h2></div><p>Five steps to understand the process of becoming a recognized nurse in Germany. Start where you are.</p></div><div class="journal-editorial-grid">${cards}</div>${recognitionSources}<div class="journal-editorial-foot"><span>Free guide · For international nurses</span><a class="text-link" href="#/passport">Track your progress ↗</a>${footLink}</div></section>`;
}

function recognitionPage(id) {
  const index = recognitionSteps.findIndex(step => step.id === id);
  if (index < 0) return `<div class="shell">${recognitionRoadmap(true)}</div>`;

  const step = recognitionSteps[index];
  const points = step.points.map(point => `<li>${esc(point)}</li>`).join('');
  const nextLink = index < 4
    ? `<a class="button" href="#/anerkennung/${recognitionSteps[index + 1].id}">Next step ↗</a>`
    : '<a class="button" href="#/volume/pflege">Explore the Pflege Library ↗</a>';
  return `<div class="shell info-page recognition-detail"><div class="page-head"><div class="breadcrumb"><a href="#/anerkennung">Anerkennung roadmap</a> / Step ${index + 1} of 5</div><p class="eyebrow">STEP ${String(index + 1).padStart(2, '0')} · ${esc(step.label)}</p><h1>${esc(step.title)}</h1><p>${esc(step.intro)}</p></div><section class="article-body"><h2>What to do</h2><ul>${points}</ul><p>${esc(step.detail)}</p><h2>Your milestone</h2><p>${esc(step.result)}</p><a class="text-link" href="${step.related}">${esc(step.relatedText)} ↗</a></section>${recognitionSources}<div class="recognition-detail-nav"><a class="button secondary" href="#/anerkennung">All five steps</a>${nextLink}</div></div>`;
}

// --- Journal ---

// Editorial journal: topic previews, not fabricated personal diary entries.
const journalDetails = {
  vlogs: {
    label: 'Everyday life',
    intro: 'Small glimpses of my life in Germany, between hospital shifts and days off.',
    points: ['Mini vlogs & daily routines', 'Berlin life & quiet moments'],
    cta: 'Explore daily life'
  },
  thoughts: {
    label: 'Personal essays',
    intro: 'Honest reflections on ambition, homesickness and growing into my own person.',
    points: ['Life as an eldest daughter abroad', 'Identity, boundaries & independence'],
    cta: 'Read my thoughts'
  },
  photo: {
    label: 'Visual diary',
    intro: 'Life through my Fujifilm camera, from ordinary streets to places far from home.',
    points: ['Photo diaries & travel memories', 'Camera settings & creative lessons'],
    cta: 'Browse photography'
  },
  hobbies: {
    label: 'Life beyond nursing',
    intro: 'Making time for the things I enjoy without turning every day into work.',
    points: ['Running, bouldering & hobbies', 'Balancing shifts, rest & travel'],
    cta: 'Beyond the scrubs'
  },
  letters: {
    label: 'Weekly reflections',
    intro: 'Short letters about the things I learn, appreciate and want to remember.',
    points: ['Small wins & lessons learned', 'A little reminder for the week'],
    cta: 'Read the letters'
  }
};

function daybook(full = false) {
  const cards = JOURNAL_TOPICS.map((topic, index) => {
    const [id, title] = topic;
    const details = journalDetails[id];
    const featured = index === 1 ? ' journal-featured' : '';
    const points = details.points.map(point => `<li>${esc(point)}</li>`).join('');
    return `<a class="journal-editorial-card${featured}" href="#/journal/${id}" aria-label="${esc(details.cta)} — ${esc(title)}"><span class="journal-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><span class="journal-rule" aria-hidden="true"></span><span class="journal-category">${esc(details.label)}</span><h3>${esc(title)}</h3><p>${esc(details.intro)}</p><ul>${points}</ul><span class="journal-cta">${esc(details.cta)} <span aria-hidden="true">↗</span></span></a>`;
  }).join('');
  const visitLink = full ? '' : '<a class="text-link" href="#/journal">Visit the journal ↗</a>';
  return `<section class="section journal-editorial" aria-labelledby="journal-editorial-title"><div class="journal-editorial-head"><div><p class="eyebrow">THE PERSONAL JOURNAL</p><h2 id="journal-editorial-title">Life beyond nursing.<br><em>One little story at a time.</em></h2></div><p>A personal corner for life abroad, creative pursuits and the things I’m still learning.</p></div><div class="journal-editorial-grid">${cards}</div><div class="journal-editorial-foot"><span>Personal archive · Entry previews</span>${visitLink}</div></section>`;
}

function journalTopic(topic) {
  const [id, title] = topic;
  const details = journalDetails[id];
  const points = details.points.map(point => `<li>${esc(point)}</li>`).join('');
  return `<div class="shell info-page"><div class="page-head"><div class="breadcrumb"><a href="#/journal">Journal</a> / ${esc(details.label)}</div><p class="eyebrow">THE PERSONAL JOURNAL</p><h1>${esc(title)}</h1><p>${esc(details.intro)}</p></div><section class="article-body"><p class="eyebrow">What you'll find here</p><ul>${points}</ul><p class="muted">This is a topic preview. Original entries and photographs will be added by the author.</p><a class="text-link" href="#/journal">Back to the journal ↗</a></section></div>`;
}

function journalPage() {
  return `<div class="shell">${daybook(true)}<div class="journal-back"><a class="text-link" href="#/">Back to the homepage ↗</a></div></div>`;
}

// --- Library pages ---

function pageHead(title, description, label = 'The archives') {
  return `<div class="page-head"><p class="eyebrow">${esc(label)}</p><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;
}

function archives() {
  return `<div class="shell">${pageHead('The complete archives', 'Three chapters, a growing collection of stories, practical knowledge and life lessons.', 'Table of contents')}${searchBox()}<div id="archive-results" class="archive-grid" style="margin-bottom:60px">${ARCHIVE.map(card).join('')}</div>${banner()}</div>`;
}

function libraryNav(library, chapter) {
  const currentChapterId = chapter?.[0];
  const mobileLinks = ARCHIVE.map(item => {
    const current = item.id === library.id ? 'aria-current="location"' : '';
    return `<a href="#/volume/${item.id}" ${current}>${esc(item.title)}</a>`;
  }).join('');
  const desktopGroups = ARCHIVE.map(item => {
    const open = item.id === library.id;
    const volumeCurrent = open && !chapter ? 'aria-current="page"' : '';
    const chapterLinks = open
      ? `<div class="nav-chapters">${item.chapters.map(entry => {
          const [id, title] = entry;
          const current = currentChapterId === id ? 'aria-current="page"' : '';
          return `<a href="#/article/${item.id}/${id}" ${current}>${esc(title)}</a>`;
        }).join('')}</div>`
      : '';
    return `<div class="nav-group ${open ? 'active' : ''}"><a class="nav-volume" href="#/volume/${item.id}" ${volumeCurrent}>${esc(item.title)}</a>${chapterLinks}</div>`;
  }).join('');
  return `<aside class="library-nav"><details class="library-mobile"><summary>Browse the library</summary><div><a href="#/study-shop">Study materials ↗</a>${mobileLinks}</div></details><div class="library-desktop"><p class="eyebrow">The library</p><a class="nav-overview" href="#/archives">All chapters ↗</a><a class="nav-overview" href="#/study-shop">Study materials ↗</a>${desktopGroups}</div></aside>`;
}

function chapterPaging(library, chapter) {
  const [chapterId] = chapter;
  const index = library.chapters.findIndex(entry => entry[0] === chapterId);
  const previous = index > 0 ? library.chapters[index - 1] : null;
  const next = index < library.chapters.length - 1 ? library.chapters[index + 1] : null;
  const previousLink = previous
    ? `<a href="#/article/${library.id}/${previous[0]}"><small>← Previous chapter</small><span>${esc(previous[1])}</span></a>`
    : '<span></span>';
  const nextLink = next
    ? `<a href="#/article/${library.id}/${next[0]}"><small>Next chapter →</small><span>${esc(next[1])}</span></a>`
    : `<a href="#/volume/${library.id}"><small>Back to chapter</small><span>${esc(library.title)} ↗</span></a>`;
  return `<nav class="chapter-paging" aria-label="Chapter navigation">${previousLink}${nextLink}</nav>`;
}

function volume(library) {
  const rows = library.chapters.map((chapter, index) => {
    const [id, title, summary] = chapter;
    const number = String(index + 1).padStart(2, '0');
    const statusIcon = library.id === 'germany' ? 'compass' : 'lock';
    return `<a class="chapter-row" href="#/article/${library.id}/${id}"><span class="chapter-no">${number}</span><div><h2>${esc(title)}</h2><p>${esc(summary)}</p></div><span class="status">${icon(statusIcon)} Preview / planned</span></a>`;
  }).join('');
  const germanyLinks = library.id === 'germany'
    ? '<a class="button" href="#/article/germany/philippines-icu">Begin with chapter 01 ↗</a> <a class="button secondary" href="#/anerkennung">Anerkennung roadmap ↗</a>'
    : '';
  return `<div class="shell library-layout">${libraryNav(library)}<div class="library-main"><div class="page-head"><div class="breadcrumb"><a href="#/archives">The archives</a> / Chapter ${library.no}</div><h1>${esc(library.title)}</h1><p>${esc(library.description)}</p>${germanyLinks}</div><div class="chapter-list">${rows}</div>${banner()}</div></div>`;
}

function lessonMarkup(data) {
  const sections = data.sections.map(section => {
    const paragraphs = section.paragraphs.map(paragraph => `<p>${esc(paragraph)}</p>`).join('');
    const table = section.table
      ? `<div class="lesson-table-wrap"><table class="lesson-table"><thead><tr>${section.table.headers.map(header => `<th scope="col">${esc(header)}</th>`).join('')}</tr></thead><tbody>${section.table.rows.map(row => `<tr>${row.map((cell, index) => `<td data-label="${esc(section.table.headers[index])}">${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : '';
    const after = section.after ? `<p class="lesson-note">${esc(section.after)}</p>` : '';
    return `<section class="lesson-part"><h3>${esc(section.title)}</h3>${paragraphs}${table}${after}</section>`;
  }).join('');
  return `<p class="eyebrow">Nurse Math · Member lesson</p><h2>${esc(data.title)}</h2><p class="lesson-intro">${esc(data.intro)}</p>${sections}<p class="notice">${esc(data.disclaimer)}</p><p class="lesson-source"><a href="${esc(data.source.url)}" target="_blank" rel="noopener noreferrer">${esc(data.source.label)} ↗</a></p>`;
}

function article(library, chapter) {
  const [id, title, summary] = chapter;
  const salaryNote = id === 'salary'
    ? 'Learn to read a payslip without needing to know anyone’s personal salary. All worked examples use invented amounts.'
    : 'The full personal story, examples and resources will be added by the author.';
  const outline = window.CHAPTER_OUTLINES?.[id]
    ? `<h2>Inside this chapter</h2><ul class="chapter-outline">${window.CHAPTER_OUTLINES[id].map(item => `<li>${esc(item)}</li>`).join('')}</ul>`
    : '';
  const glossaryLink = id === 'abbreviations' || id === 'words'
    ? '<a class="text-link" href="#/glossary">Try the public Pflege dictionary ↗</a>'
    : '';
  const gateTitle = library.id === 'pflege'
    ? 'Continue with the Pflege membership.'
    : library.id === 'money'
      ? 'Explore the member resource.'
      : 'More from the Germany Guide.';
  const gateText = id === 'salary'
    ? 'The complete educational lesson is available through the local member demonstration.'
    : library.id === 'germany'
      ? 'This guide is a planned public article. Full text has not been published yet.'
      : 'Explore the membership preview. Full lessons are not published yet.';
  const gateAction = library.id === 'germany'
    ? '<a class="button secondary" href="#/volume/germany">Browse the Germany Guide ↗</a>'
    : `<a class="button" href="#/membership">${member ? 'Manage demo access' : 'Explore membership'} ↗</a>`;
  const statusIcon = library.id === 'germany' ? 'compass' : 'lock';
  return `<div class="shell library-layout">${libraryNav(library, chapter)}<div class="library-main article"><div class="page-head"><div class="breadcrumb"><a href="#/archives">Archives</a> / <a href="#/volume/${library.id}">${esc(library.title)}</a></div><h1>${esc(title)}</h1><p>${esc(summary)}</p></div><section class="article-body"><p class="eyebrow">Chapter preview · Draft outline</p><p>This chapter is part of ${esc(library.title)}. ${esc(summary)} ${salaryNote}</p>${outline}${glossaryLink}</section><section class="gate" id="gate"><span class="symbol">${icon(statusIcon)}</span><h2>${gateTitle}</h2><p>${gateText}</p>${gateAction}</section>${chapterPaging(library, chapter)}</div></div>`;
}

function glossary() {
  const categories = [...new Set(TERMS.map(term => term[3]))].sort();
  const options = categories.map(category => `<option>${esc(category)}</option>`).join('');
  return `<div class="shell">${pageHead('The Pflege corner', 'A small sample of German nursing words and abbreviations, with English meanings and example sentences.', 'Medical German · A–Z')}<div class="notice">Educational examples only. Abbreviations can vary across hospitals and contexts; always follow local clinical guidance.</div><div class="controls"><label for="term-search" class="sr-only">Search nursing terms</label><input id="term-search" type="search" placeholder="Search RR, Blutdruck, handover…"><label for="term-filter" class="sr-only">Category</label><select id="term-filter"><option value="">All categories</option>${options}</select></div><p class="muted" id="term-count" aria-live="polite"></p><div class="glossary-list" id="term-list"></div>${banner()}</div>`;
}

function memberLogin() {
  if (member) {
    return `<section class="login-card"><p class="eyebrow">Local developer preview</p><h2>Demo access is active.</h2><p>${server ? 'Test the server-side access gate for sample articles. This is not a real paid account.' : 'Open the project through the local Node server to test the protected sample. Static preview has no login.'}</p><a class="button" href="#/article/pflege/words">Open the Pflege sample ↗</a><p><a class="text-link" href="#/article/money/salary">Open Nurse Math ↗</a></p><p><button class="button secondary" id="logout">Sign out of demo</button></p></section>`;
  }
  const disabled = server ? '' : 'disabled';
  return `<section class="login-card"><p class="eyebrow">Local developer preview</p><h2>Log in to the demo</h2><p>${server ? 'Test the server-side access gate for sample articles. This is not a real paid account.' : 'Open the project through the local Node server to test the protected sample. Static preview has no login.'}</p><form id="login"><label for="access-code">Local access code</label><input class="field" id="access-code" type="password" autocomplete="off" required ${disabled}><button class="button" type="submit" ${disabled}>Enter demo archive</button><div class="message" id="login-message" role="status"></div></form><p><small>The local access code is in the project README.</small></p></section>`;
}

function membership() {
  return `<div class="shell">${pageHead('The Pflege membership.', 'A growing learning library for international nurses. Learn medical German and explore practical nursing topics, at your own pace.', 'The membership')}<div class="membership-layout"><section class="price-card"><p class="eyebrow">Proposed membership</p><h2>The Pflege Library</h2><div class="price">€5.99 <small>/ month</small></div><ul class="benefits"><li>Medical German and nursing abbreviations</li><li>Station routines, documentation and Übergabe</li><li>Intensive care, Stroke Unit, devices and medications</li><li>Planned flashcards, quizzes and study resources</li><li>Bonus: Nurse Math payslip lesson</li></ul><p>Downloadable reviewers are separate one-time purchases. <a class="text-link" href="#/study-shop">Visit the Study Shop ↗</a></p><p class="notice">Proposed membership. Only sample lessons are implemented; the full curriculum is planned. No checkout or payments are enabled.</p></section>${memberLogin()}</div></div>`;
}

function loginPage() {
  return `<div class="shell sign-in-page">${pageHead('Welcome back.', 'Sign in to your learning space.', 'Member access')}${memberLogin()}<p class="login-back"><a class="text-link" href="#/membership">View membership pricing ↗</a></p></div>`;
}

function about() {
  return `<div class="shell info-page">${pageHead('A little about me.', 'A Filipina nurse in Germany. An eldest daughter. A curious soul.', 'Behind the archive')}<div class="article-body"><p>I moved to Germany to build a life beyond what I already knew. This is a space for the things I wish someone had told me before I left the Philippines, the things I learned while working in nursing, and the experiences that remind me that life is more than work.</p><p>From medical German and intensive care to apartments, finances, traveling and photography, this is a collection of learning and becoming.</p><p>Everything I've learned, everything I'm still learning.</p><p><em>With love, Jessi.</em></p><p class="muted"><small>Draft introduction — personalize before publication.</small></p></div></div>`;
}

function information() {
  return `<div class="shell info-page">${pageHead('Privacy & launch notes', 'This is a local development prototype, not a live commercial service.', 'Project information')}<h2>Before going live</h2><p>Replace this page with reviewed legal notices, privacy information, commercial terms and cancellation information appropriate to your business. Confirm self-employment permission and employer requirements before taking payments.</p><h2>Confidentiality</h2><p>Never publish patient-identifying information, confidential hospital materials or unauthorized recordings. A membership does not make sensitive content safe to share.</p><h2>Demo access</h2><p>The local server uses a temporary session cookie for demonstration. It does not collect payment details, create real accounts or store member profiles. Do not deploy the local demo authentication to the public internet.</p></div>`;
}

function filterTerms() {
  const query = document.querySelector('#term-search').value.toLocaleLowerCase().trim();
  const category = document.querySelector('#term-filter').value;
  const found = TERMS.filter(term => {
    const [, , , termCategory] = term;
    return (!category || termCategory === category) && term.join(' ').toLocaleLowerCase().includes(query);
  });
  document.querySelector('#term-count').textContent = `${found.length} terms found`;
  document.querySelector('#term-list').innerHTML = found.length
    ? found.map(term => {
        const [shortName, german, english, termCategory, example] = term;
        return `<article class="term"><p class="eyebrow">${esc(termCategory)}</p><h2>${esc(shortName)}</h2><p><strong>${esc(german)}</strong></p><p>${esc(english)}</p><p class="example">„${esc(example)}“</p></article>`;
      }).join('')
    : '<p class="empty">No matching terms.</p>';
}

function filterArchives(event) {
  const query = event.target.value.toLocaleLowerCase().trim();
  const results = document.querySelector('#archive-results');
  if (results.classList.contains('pflege-grid')) {
    results.innerHTML = pflegeCards(query);
    document.querySelector('#archive-count').textContent = `${results.querySelectorAll('.pflege-topic').length} nursing chapters found`;
    return;
  }
  if (!query) {
    const draw = results.classList.contains('chapter-showcase-grid') ? middleCard : card;
    results.innerHTML = ARCHIVE.map(draw).join('');
    document.querySelector('#archive-count').textContent = 'Three chapters';
    return;
  }
  const matches = ARCHIVE.flatMap(library =>
    library.chapters
      .filter(chapter => [library.title, ...chapter].join(' ').toLocaleLowerCase().includes(query))
      .map(chapter => {
        const [id, title, summary] = chapter;
        return `<a class="archive-card ${library.tone}" href="#/article/${library.id}/${id}"><div class="card-top"><span class="eyebrow">${esc(library.title)}</span><span class="symbol">${icon(library.icon)}</span></div><h3>${esc(title)}</h3><p>${esc(summary)}</p><div class="card-bottom"><span>Chapter preview</span><strong>Explore ↗</strong></div></a>`;
      })
  );
  results.innerHTML = matches.join('') || '<p class="empty">No chapters found.</p>';
  document.querySelector('#archive-count').textContent = `${matches.length} chapters found`;
}

async function api(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
    credentials: 'same-origin'
  });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Unexpected server response.');
  }
  if (!response.ok) throw new Error(data.error || 'Request failed.');
  return data;
}

// --- Router ---

// Read location.hash and replace #main. A newer render cancels an older article fetch.
async function render() {
  const version = ++renderVersion;
  const hashPath = location.hash.startsWith('#/') ? location.hash.slice(2) : '';
  const parts = hashPath.split('/');
  let [route, id, slug] = parts;

  // Old links still land on the Germany guide or the journal.
  if (['living', 'travel'].includes(id) && ['volume', 'article'].includes(route)) id = 'germany';
  if (id === 'diaries' && ['volume', 'article'].includes(route)) {
    route = 'journal';
    id = slug || '';
  }

  let html;
  let currentTitle = 'Nursing Across Borders — Germany Edition';
  const library = ARCHIVE.find(item => item.id === id);
  const chapter = library?.chapters.find(entry => entry[0] === slug);

  if (route === 'archives') {
    html = archives();
    currentTitle = 'The complete archives';
  } else if (route === 'volume' && library) {
    html = volume(library);
    currentTitle = library.title;
  } else if (route === 'article' && library && chapter) {
    html = article(library, chapter);
    currentTitle = chapter[1];
  } else if (route === 'employers') {
    html = `<div class="shell">${employerSection()}</div>`;
    currentTitle = 'For Employers';
  } else if (route === 'passport') {
    html = '<div class="shell">' + window.serenityPassportPage() + '</div>';
    currentTitle = 'Serenity Passport';
  } else if (route === 'anerkennung') {
    html = recognitionPage(id);
    currentTitle = 'The road to Anerkennung';
  } else if (route === 'journal') {
    const topic = JOURNAL_TOPICS.find(entry => entry[0] === id);
    html = topic ? journalTopic(topic) : journalPage();
    currentTitle = topic ? topic[1] : 'The personal journal';
  } else if (route === 'study-shop') {
    const item = STUDY_MATERIALS.find(entry => entry.id === id);
    html = item ? studyDetail(item) : studyShop();
    currentTitle = item ? item.title : 'The Study Shop';
  } else if (route === 'glossary') {
    html = glossary();
    currentTitle = 'The Pflege corner';
  } else if (route === 'membership') {
    html = membership();
    currentTitle = 'Pricing';
  } else if (route === 'login') {
    html = loginPage();
    currentTitle = 'Log in';
  } else if (route === 'about') {
    html = about();
    currentTitle = 'About';
  } else if (route === 'information') {
    html = information();
    currentTitle = 'Privacy & launch notes';
  } else if (!route) {
    html = home();
  } else {
    html = `<div class="shell info-page">${pageHead('Chapter not found', 'This page does not exist.')}<a class="button" href="#/archives">Back to the archives</a></div>`;
    currentTitle = 'Not found';
  }

  main.innerHTML = html;
  if (route === 'passport' || !route) window.serenityPassportMount();

  document.querySelectorAll('#main-nav a').forEach(link => {
    const destination = link.getAttribute('href');
    const active = destination === location.hash
      || destination === `#/${route}`
      || (destination === `#/volume/${id}` && ['volume', 'article'].includes(route));
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.title = `${currentTitle} — sireeenity.`;
  closeNavigation();
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  if (route === 'employers' && ['services', 'pilot'].includes(id)) {
    document.getElementById('employer-' + id)?.scrollIntoView();
  }
  if (route === 'study-shop' && document.querySelector('#study-search')) {
    document.querySelector('#study-search').addEventListener('input', filterStudy);
    document.querySelector('#study-category').addEventListener('change', filterStudy);
  }
  if (route === 'glossary') {
    filterTerms();
    document.querySelector('#term-search').addEventListener('input', filterTerms);
    document.querySelector('#term-filter').addEventListener('change', filterTerms);
  }
  if (route === 'archives' || !route) {
    document.querySelector('#archive-search')?.addEventListener('input', filterArchives);
  }
  if (['membership', 'login'].includes(route)) {
    document.querySelector('#login')?.addEventListener('submit', async event => {
      event.preventDefault();
      const button = event.target.querySelector('button');
      const message = document.querySelector('#login-message');
      button.disabled = true;
      try {
        await api('/api/demo/login', {
          method: 'POST',
          body: JSON.stringify({ code: document.querySelector('#access-code').value })
        });
        member = true;
        location.hash = requestedArticle || '#/article/pflege/words';
        requestedArticle = '';
      } catch (error) {
        message.textContent = error.message;
        button.disabled = false;
      }
    });
    document.querySelector('#logout')?.addEventListener('click', async () => {
      try {
        await api('/api/demo/logout', { method: 'POST', body: '{}' });
        member = false;
        render();
      } catch {
        alert('Could not sign out. Try again.');
      }
    });
  }
  if (route === 'article' && chapter && server && member && library.id !== 'germany') {
    try {
      const [chapterId] = chapter;
      const data = await api(`/api/member/article/${library.id}/${chapterId}`);
      if (version !== renderVersion) return;
      const gate = document.querySelector('#gate');
      gate.className = 'article-body';
      gate.innerHTML = data.sections
        ? lessonMarkup(data)
        : `<p class="eyebrow">Member-only demo · Sample draft</p><h2>${esc(data.title)}</h2>${data.paragraphs.map(paragraph => `<p>${esc(paragraph)}</p>`).join('')}<a class="text-link" href="#/membership">Manage demo access ↗</a>`;
    } catch (error) {
      if (version === renderVersion) document.querySelector('#gate p').textContent = error.message;
    }
  }
}

// --- Navigation ---

const nav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('#menu-toggle');
const navTriggers = [...nav.querySelectorAll('.nav-trigger')];

function closeDropdowns(except = null) {
  navTriggers.forEach(button => {
    if (button === except) return;
    button.setAttribute('aria-expanded', 'false');
    document.getElementById(button.getAttribute('aria-controls')).hidden = true;
  });
}

function closeNavigation() {
  closeDropdowns();
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

navTriggers.forEach(button => button.addEventListener('click', () => {
  const wasOpen = button.getAttribute('aria-expanded') === 'true';
  closeDropdowns();
  if (!wasOpen) {
    button.setAttribute('aria-expanded', 'true');
    document.getElementById(button.getAttribute('aria-controls')).hidden = false;
  }
}));

menuToggle.addEventListener('click', () => {
  if (nav.classList.contains('open')) closeNavigation();
  else {
    nav.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
  }
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) closeNavigation();
});

document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeNavigation();
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const opened = navTriggers.find(button => button.getAttribute('aria-expanded') === 'true');
  if (opened) {
    closeDropdowns();
    opened.focus();
  } else if (nav.classList.contains('open')) {
    closeNavigation();
    menuToggle.focus();
  }
});

const navBreakpoint = matchMedia('(max-width: 1120px)');
navBreakpoint.addEventListener('change', closeNavigation);

main.addEventListener('click', async event => {
  const button = event.target.closest('[data-inquiry],[data-copy-inquiry]');
  if (button) {
    const dialog = main.querySelector('.employer-dialog');
    const draft = dialog.querySelector('textarea');
    const status = dialog.querySelector('.inquiry-status');
    if (button.hasAttribute('data-inquiry')) {
      draft.value = document.documentElement.lang === 'de'
        ? 'Guten Tag, wir interessieren uns für ein mögliches Pilotprojekt mit Project Serenity zur Vorbereitung und Integration internationaler Pflegekräfte. Gerne würden wir die geplanten Leistungen, den Umfang und mögliche Konditionen besprechen. Mit freundlichen Grüßen'
        : 'Hello, we are interested in a potential Project Serenity pilot for the preparation and integration of international nurses. We would like to discuss the proposed services, scope and commercial terms. Kind regards,';
      status.textContent = '';
      dialog.showModal();
    } else {
      try {
        await navigator.clipboard.writeText(draft.value);
        status.textContent = 'Copied.';
      } catch {
        draft.focus();
        draft.select();
        status.textContent = 'Select and copy the draft manually.';
      }
    }
    return;
  }
  if (event.target.closest('#gate a[href="#/membership"]')) requestedArticle = location.hash;
});

window.addEventListener('hashchange', () => {
  if (location.hash === '#main') {
    main.focus();
    return;
  }
  render();
  main.focus({ preventScroll: true });
});

(async () => {
  if (server) {
    try {
      member = (await api('/api/session')).member;
    } catch {
      member = false;
    }
  }
  render();
})();
