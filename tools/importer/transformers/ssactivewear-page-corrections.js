/* eslint-disable */
/* global WebImporter */
// Persisted content edits (excat-persist-content-edit). Page corrections run on the page body for
// their URL; fragment corrections run on a fragment the import splits out, whichever page writes it.
// Keep `export default` the only export: the transformer save hook loads this file as a classic script.

const CORRECTIONS = {
  // '<page URL: origin and path, no trailing slash, query or hash>': [(main, document) => { ... }],
  'https://www.ssactivewear.com': [
    // "GET STARTED" (cta banner) is an h3 under the section's h2, not an h4 (heading order).
    (main, document) => main.querySelectorAll('h4').forEach((h) => {
      if (h.textContent.trim().toUpperCase() !== 'GET STARTED') return;
      const h3 = document.createElement('h3');
      h3.append(...h.childNodes);
      h.replaceWith(h3);
    }),
  ],
  'https://www.ssactivewear.com/helpcenter': [
    // Shipping map legend labels are bold paragraphs, not h5 headings (heading order).
    (main, document) => main.querySelectorAll('h5').forEach((h) => {
      if (!/^\d-Day Shipping Eligible$/.test(h.textContent.trim())) return;
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = h.textContent.trim();
      p.append(strong);
      h.replaceWith(p);
    }),
    // Descriptive text for the three "Learn More" card links (link text).
    (main) => [
      ['/helpcenter/returns', 'Learn More About Returns'],
      ['/helpcenter/inventoryreservations', 'Learn More About Inventory Reservations'],
      ['/helpcenter/faq', 'Browse All FAQs'],
    ].forEach(([path, label]) => main.querySelectorAll(`a[href$="${path}"]`).forEach((a) => {
      if (a.textContent.trim() === 'Learn More') a.textContent = label;
    })),
    // Links to pages that were migrated point at the site's own pages, not www.ssactivewear.com
    // (account pages stay on the live S&S site). The source's broken
    // /helpcenter/helpcenter/inventoryreservations link goes to the inventory reservations page.
    (main) => {
      const MIGRATED = {
        '': '/',
        '/helpcenter/contact-us': '/helpcenter/contact-us',
        '/helpcenter/returns': '/helpcenter/returns',
        '/helpcenter/inventoryreservations': '/helpcenter/inventoryreservations',
        '/helpcenter/helpcenter/inventoryreservations': '/helpcenter/inventoryreservations',
        '/helpcenter/shipping': '/helpcenter/shipping',
        '/helpcenter/faq': '/helpcenter/faq',
        '/samples': '/samples',
      };
      main.querySelectorAll('a[href]').forEach((a) => {
        let url;
        try { url = new URL(a.getAttribute('href')); } catch (e) { return; }
        if (!/^(www\.)?ssactivewear\.com$/.test(url.hostname)) return;
        const target = MIGRATED[url.pathname.replace(/\/$/, '')];
        if (target) a.setAttribute('href', `${target}${url.hash}`);
      });
    },
  ],
};

// Flyer builder: the "Log In" label above the login content is bold text, not a section heading
// (the heading order fix would otherwise turn the source's h4 into a large h2).
CORRECTIONS['https://www.ssactivewear.com/marketing/flyerbuilder'] = [
  (main, document) => main.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h) => {
    if (h.tagName === 'H1' || h.textContent.trim() !== 'Log In') return;
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    strong.append(...h.childNodes);
    p.append(strong);
    h.replaceWith(p);
  }),
];

// Spanish contact-us: the hero photo is a CSS background on the Spanish site (rm_bg-help-img), so
// the import finds no image and the white text sits on a light grey box. Add the English page's
// photo as the hero's picture row.
CORRECTIONS['https://es-us.ssactivewear.com/helpcenter/contact-us'] = [
  (main, document) => main.querySelectorAll('table').forEach((table) => {
    const rows = [...table.querySelectorAll(':scope > tbody > tr, :scope > tr')];
    if (!rows.length || !/^hero[- ]banner/i.test(rows[0].textContent.trim()) || table.querySelector('img')) return;
    const img = document.createElement('img');
    img.src = 'https://cdn.ssactivewear.com/images/sns/2026/contact-us/img/contact-us-help.jpg';
    img.alt = '';
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.append(img);
    row.append(cell);
    rows[0].after(row);
  }),
];

// Spanish (es-us) versions of the home and help center fixes above.
CORRECTIONS['https://es-us.ssactivewear.com'] = [
  // "COMIENCE" (cta banner) is an h3 under the section's h2, not an h4 (heading order).
  (main, document) => main.querySelectorAll('h4').forEach((h) => {
    if (h.textContent.trim().toUpperCase() !== 'COMIENCE') return;
    const h3 = document.createElement('h3');
    h3.append(...h.childNodes);
    h.replaceWith(h3);
  }),
];
CORRECTIONS['https://es-us.ssactivewear.com/helpcenter'] = [
  // Shipping map legend labels are bold paragraphs, not h5 headings (heading order).
  (main, document) => main.querySelectorAll('h5').forEach((h) => {
    if (!/^Envío en \d días? disponible$/.test(h.textContent.trim())) return;
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = h.textContent.trim();
    p.append(strong);
    h.replaceWith(p);
  }),
  // Descriptive text for the three "Más información" card links (link text).
  (main) => [
    ['/helpcenter/returns', 'Más información sobre devoluciones'],
    ['/helpcenter/inventoryreservations', 'Más información sobre reservas de inventario'],
    ['/helpcenter/faq', 'Ver todas las preguntas frecuentes'],
  ].forEach(([path, label]) => main.querySelectorAll(`a[href$="${path}"]`).forEach((a) => {
    if (a.textContent.trim() === 'Más información') a.textContent = label;
  })),
];

const FRAGMENT_CORRECTIONS = {
  // '<fragment document path, e.g. fragments/authors/jane-doe>': [(fragment, document) => { ... }],
};

const pageKey = (u) => {
  try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
  catch { return u; }
};

// The fragment's document path as the import saves it: no `.`, empty or trailing segments.
const fragmentKey = (p) => String(p).replace(/\\/g, '/').replace(/\.plain\.html$/, '').split('/')
  .reduce((parts, part) => {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
    return parts;
  }, [])
  .join('/');

function applyCorrections(element, payload, pageCorrections, fragmentCorrections) {
  const { document, params } = payload || {};
  if (!document || !params) return;
  if (element === document.body) {
    if (!params.originalURL) return;
    (pageCorrections[pageKey(params.originalURL)] || []).forEach((fix) => fix(element, document));
    return;
  }
  const fragment = (params.fragments || []).find((f) => f.element === element);
  if (!fragment || typeof fragment.path !== 'string') return;
  (fragmentCorrections[fragmentKey(fragment.path)] || []).forEach((fix) => fix(element, document));
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'afterTransform') return;
  applyCorrections(element, payload, CORRECTIONS, FRAGMENT_CORRECTIONS);
}
