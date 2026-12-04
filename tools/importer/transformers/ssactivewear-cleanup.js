/* eslint-disable */
/* global WebImporter */

/**
 * S&S Activewear cleanup transformer.
 *
 * beforeTransform: replays the catalog's per-page cleanup selectors
 *   (template.pageCleanup / template.pageInstances), then the site-wide
 *   catalog cleanup rules (cookie banner, popups, modals) outside the
 *   content area. Site chrome is left in place so parser/section selectors
 *   that were captured with chrome present still resolve.
 * afterTransform: removes site chrome (header, footer), tracking/widget
 *   containers and non-authorable elements (script, style, link, ...).
 */

// Site-wide rules from migration-work/catalog-template.json cleanup.rules[]
const CATALOG_RULES = [
  '[id*="onetrust"]',
  'body [class*="popup"]:not(nav *)',
  'body [class*="modal"]:not(nav *)',
];

// Site chrome and tracking containers removed after parsing.
const CHROME_SELECTORS = [
  '#sticky',
  '#M_zFooter',
  '#M_zHotJar',
  '#M_zDelighted',
  '#M_zJustUno',
  '#M_zLiveChat',
  '#M_zFingerprint',
  '#M_zUsableNet',
  '#M_zBrandlock',
  '#M_MLSub_Panel1',
  '#usntA42Txt',
  '#usntA42Icon',
  '#header_placeholder',
  '#be-chat-container',
  // OneTrust privacy-notice language switcher (widget, not content)
  'div.ot-privacy-notice-language-dropdown-container',
];

const NON_CONTENT_SELECTORS = ['script', 'noscript', 'style', 'link'];

const TRACKING_ATTRS = ['onclick', 'onload', 'onerror', 'onmouseover', 'onmouseout', 'onchange', 'onsubmit'];

function getContentRoot(element) {
  const doc = element.ownerDocument || element;
  return element.querySelector('main')
    || element.querySelector('#M_M_zContent')
    || (doc.querySelector && (doc.querySelector('main') || doc.querySelector('#M_M_zContent')))
    || null;
}

function normalizeUrl(url) {
  if (!url) return '';
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, '')}${u.pathname.replace(/\/+$/, '').toLowerCase()}`;
  } catch (e) {
    return String(url).split(/[?#]/)[0].replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '').toLowerCase();
  }
}

// Source SVG file name -> PNG copy in content/images (uploaded to DA /images)
const SITE_IMAGES = 'https://main--ssactivewear--oharris69.aem.page/images/';
const OVERSIZED_SVGS = {
  'fast_operate_dp.svg': 'fast-operate-dp.png',
  'fast_operate_mb.svg': 'fast-operate-mb.png',
  'linkIQ_logo.svg': 'linkiq-logo.png',
};

function getPageUrl(element, payload) {
  const p = payload || {};
  const candidates = [
    p.url,
    p.originalURL,
    p.params && p.params.originalURL,
    p.document && p.document.location && p.document.location.href,
  ];
  const doc = element.ownerDocument || element;
  if (doc) {
    const canonical = doc.querySelector && doc.querySelector('link[rel="canonical"]');
    if (canonical) candidates.push(canonical.getAttribute('href'));
    const xdefault = doc.querySelector && doc.querySelector('link[rel="alternate"][hreflang="x-default"]');
    if (xdefault) candidates.push(xdefault.getAttribute('href'));
  }
  return candidates.find((c) => c && /^https?:\/\//.test(c) && !/localhost/.test(c)) || '';
}

function findPageSelectors(template, pageUrl) {
  if (!template) return null;
  const target = normalizeUrl(pageUrl);
  if (!target) return null;

  // pageInstances: array of { url, cleanup|pageCleanup|selectors } or a url-keyed map
  const instances = template.pageInstances;
  if (instances) {
    const list = Array.isArray(instances)
      ? instances
      : Object.keys(instances).map((url) => ({ url, cleanup: instances[url] }));
    const hit = list.find((i) => i && normalizeUrl(i.url) === target);
    if (hit) {
      const sels = hit.pageCleanup || hit.cleanup || hit.selectors;
      if (Array.isArray(sels)) return sels;
    }
  }

  const pageCleanup = template.pageCleanup;
  if (pageCleanup && typeof pageCleanup === 'object') {
    const key = Object.keys(pageCleanup).find((k) => normalizeUrl(k) === target);
    if (key && Array.isArray(pageCleanup[key])) return pageCleanup[key];
  }
  return null;
}

function safeQueryAll(root, selector) {
  try {
    return [...root.querySelectorAll(selector)];
  } catch (e) {
    return [];
  }
}

function isProtected(el, contentRoot) {
  if (!contentRoot) return false;
  // never remove the content root or something that wraps it
  return el === contentRoot || el.contains(contentRoot);
}

function replayPageCleanup(element, selectors, contentRoot) {
  selectors.forEach((entry) => {
    const selector = typeof entry === 'string' ? entry : entry && entry.selector;
    if (!selector) return;
    const matches = safeQueryAll(element, selector);
    // remove only when the selector identifies exactly one element
    if (matches.length !== 1) return;
    if (isProtected(matches[0], contentRoot)) return;
    matches[0].remove();
  });
}

function applyCatalogRules(element, contentRoot) {
  CATALOG_RULES.forEach((rule) => {
    safeQueryAll(element, rule).forEach((el) => {
      if (!el.isConnected) return;
      if (contentRoot && (contentRoot.contains(el) || isProtected(el, contentRoot))) return;
      el.remove();
    });
  });
}

export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') {
    const template = payload && payload.template;
    const contentRoot = getContentRoot(element);
    const pageSelectors = findPageSelectors(template, getPageUrl(element, payload));
    if (pageSelectors) {
      replayPageCleanup(element, pageSelectors, contentRoot);
    }
    applyCatalogRules(element, contentRoot);

    // javascript: openWindow('/Downloads/....pdf', ...) popups (press releases) become plain links
    safeQueryAll(element, 'a[href^="javascript"]').forEach((a) => {
      // openWindow('/Downloads/…') press PDFs; downloadFile('/downloads/sns/prop65/…pdf') Prop 65 labels
      const m = /(?:openWindow|downloadFile)\(\s*['"]([^'"]+)['"]/.exec(decodeURIComponent(a.getAttribute('href') || ''));
      if (m) a.setAttribute('href', new URL(m[1], 'https://www.ssactivewear.com/').href);
      // "My Virtual Designs" opens the designer (same target the header uses)
      else if (/openDesignsDN/.test(a.getAttribute('href') || '')) a.setAttribute('href', 'https://www.ssactivewear.com/Home/DesignDN.aspx?ID=Designs');
      // showAlert('Please login …') login prompts go to the live login page
      else if (/showAlert\(.*login/i.test(decodeURIComponent(a.getAttribute('href') || ''))) a.setAttribute('href', 'https://www.ssactivewear.com/myaccount/login');
    });

    // Stat figures styled as headings (div.rm_h1 "169K+", "99.9%") are values, not headings:
    // drop the heading class so parsers emit a paragraph instead of an extra <h1>.
    safeQueryAll(element, 'div[class*="rm_h"], span[class*="rm_h"]').forEach((el) => {
      const cls = [...el.classList].find((c) => /^rm_h[1-6]$/.test(c));
      if (cls && !el.children.length && /^[$]?[\d.,]+\s*[A-Za-z+%*]{0,3}$/.test(el.textContent.trim())) {
        el.classList.remove(cls);
      }
    });

    // Template-scoped clutter (e.g. mobile-only duplicates of a desktop block):
    // template.removeSelectors in page-templates.json, every match removed.
    ((template && template.removeSelectors) || []).forEach((selector) => {
      safeQueryAll(element, selector).forEach((el) => {
        if (el.isConnected && !isProtected(el, contentRoot)) el.remove();
      });
    });

    // Listing intro text box (/ps/responsible_products: a bare text node + <a><u>Learn More</u></a>
    // straight inside a div) breaks the markdown round trip and swallows the rest of the page:
    // make it a paragraph with a plain link.
    safeQueryAll(element, '#__responsibleproducts > div').forEach((box) => {
      if (!box.textContent.trim()) return;
      box.querySelectorAll('u').forEach((u) => u.replaceWith(...u.childNodes));
      const p = box.ownerDocument.createElement('p');
      p.append(...box.childNodes);
      box.replaceWith(p);
    });

    // Listing breadcrumbs nest their items one level deeper (ul.breadcrumbs > ul > li):
    // flatten so the breadcrumb is one flat list like on product pages.
    safeQueryAll(element, '#M_M_zBread ul.breadcrumbs > ul').forEach((inner) => {
      const outer = inner.parentElement;
      if (!outer) return;
      outer.append(...inner.children);
      inner.remove();
    });

    // Legacy site-map groups (.sitemap .group > b "Marketing") are list headings.
    safeQueryAll(element, '.sitemap .group > b').forEach((b) => {
      const label = (b.textContent || '').replace(/\s+/g, ' ').trim();
      if (!label) return;
      const h3 = b.ownerDocument.createElement('h3');
      h3.textContent = label;
      b.replaceWith(h3);
    });
    // ...or a linked heading (.group > a.accent "Brands")
    safeQueryAll(element, '.sitemap .group > a.accent').forEach((a) => {
      const label = (a.textContent || '').replace(/\s+/g, ' ').trim();
      if (!label) return;
      const h3 = a.ownerDocument.createElement('h3');
      const link = a.ownerDocument.createElement('a');
      link.href = a.getAttribute('href') || '';
      link.textContent = label;
      h3.append(link);
      a.replaceWith(h3);
    });

    // Brand A-Z groups (/brands): heading "A" + "(11)" becomes one h3, the run of brand links a list,
    // and the A-Z index links point at the h3 ids the converter derives from the heading text.
    const slug = (t) => t.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s/g, '-');
    const brandIds = {};
    safeQueryAll(element, '.brand-group').forEach((group) => {
      const doc = group.ownerDocument;
      const heading = group.querySelector(':scope > .brand-group-heading');
      if (heading) {
        const label = (heading.textContent || '').replace(/\s+/g, ' ').replace(/\s*\(/, ' (').trim();
        const h3 = doc.createElement('h3');
        h3.textContent = label;
        heading.replaceWith(h3);
        if (group.id) brandIds[group.id] = slug(label);
      }
      const brands = group.querySelector(':scope > .brands');
      if (brands) {
        const ul = doc.createElement('ul');
        [...brands.querySelectorAll('a[href]')].forEach((a) => {
          const li = doc.createElement('li');
          const link = doc.createElement('a');
          link.href = a.getAttribute('href');
          link.textContent = (a.textContent || '').trim();
          li.append(link);
          ul.append(li);
        });
        brands.replaceWith(ul);
      }
    });
    safeQueryAll(element, '.brand-navigation a[href^="#"]').forEach((a) => {
      const id = decodeURIComponent((a.getAttribute('href') || '').slice(1));
      if (brandIds[id] !== undefined) a.setAttribute('href', `#${brandIds[id]}`);
    });

    // Product detail pages (#productMainContainer.itemPage): real headings for the title, the
    // Description/Specs tab labels and the Comparable/Companion slider titles; the wholesale
    // login link becomes a button. Clutter (cart, refine-by, hidden data) goes through the
    // product-detail template's removeSelectors.
    if (element.querySelector('#productMainContainer.itemPage')) {
      const doc = element.ownerDocument;
      const retag = (el, tag) => {
        const h = doc.createElement(tag);
        h.append(...el.childNodes);
        el.replaceWith(h);
        return h;
      };
      safeQueryAll(element, '#M_M_zTitle h3.style-title').forEach((h) => retag(h, 'h1'));
      safeQueryAll(element, '#M_M_zInfo > label').forEach((l) => {
        const label = (l.textContent || '').replace(/\s+/g, ' ').trim();
        if (!label) { l.remove(); return; }
        const h2 = doc.createElement('h2');
        h2.textContent = label;
        l.replaceWith(h2);
      });
      safeQueryAll(element, '#M_M_zComparable h4').forEach((h) => retag(h, 'h2'));
      safeQueryAll(element, '#M_M_zRegisterPL a[href*="/myaccount/login"]').forEach((a) => {
        if (a.closest('strong, em, b')) return;
        const strong = doc.createElement('strong');
        a.replaceWith(strong);
        strong.append(a);
      });
    }

    // Source CTA buttons (a.rm_btn) become EDS buttons: decorateButtons only buttonizes
    // links wrapped in <strong>/<em>. Wrapping keeps the parent's child count, so catalog
    // :nth-child selectors still match.
    safeQueryAll(element, 'a.rm_btn').forEach((a) => {
      if (a.closest('strong, em, b')) return;
      const strong = a.ownerDocument.createElement('strong');
      a.replaceWith(strong);
      strong.append(a);
    });
  }

  if (hookName === 'afterTransform') {
    const contentRoot = getContentRoot(element);

    // SVGs over Edge Delivery's 40KB limit fail preview: point them at PNG copies kept in the
    // site's /images folder (content/images, uploaded to DA and previewed). An absolute URL on the
    // site's preview host, because the importer rewrites relative links to the source site.
    safeQueryAll(element, 'img[src]').forEach((img) => {
      const src = img.getAttribute('src').split('?')[0];
      const name = Object.keys(OVERSIZED_SVGS).find((svg) => src.endsWith(`/${svg}`));
      if (name) img.setAttribute('src', `${SITE_IMAGES}${OVERSIZED_SVGS[name]}`);
    });

    // Site chrome and tracking/widget containers
    CHROME_SELECTORS.forEach((selector) => {
      safeQueryAll(element, selector).forEach((el) => {
        if (!el.isConnected || isProtected(el, contentRoot)) return;
        el.remove();
      });
    });

    // Default-content headings styled by class (div.rm_h4 "Shop By Theme") become real headings.
    // Blocks are already tables here, so only default content is touched.
    safeQueryAll(element, 'div[class*="rm_h"], span[class*="rm_h"]').forEach((el) => {
      if (el.closest('table')) return;
      const cls = [...el.classList].find((c) => /^rm_h[1-6]$/.test(c));
      if (!cls || el.querySelector('div, p, ul, ol, table, img') || !el.textContent.trim()) return;
      const h = el.ownerDocument.createElement(`h${cls.slice(-1)}`);
      h.append(...el.childNodes);
      el.replaceWith(h);
    });

    // Font-detection probes a third-party script appends to the body ("word word word ...",
    // "mmMwWLliI0fiflO&1" spans): not content.
    safeQueryAll(element, 'div, span, p').forEach((el) => {
      if (!el.isConnected || el.closest('table')) return;
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      // MagicZoom (product galleries) appends a version stamp ("mgctlbxN$MZP mgctlbxV$5.3.7 …")
      if (/^(word ){20,}word$/.test(t) || /^(mmMwWLliI0fiflO&1\s*)+$/.test(t) || /^(mgctlbx\S*\s*)+$/.test(t)) el.remove();
    });
    safeQueryAll(element, 'br').forEach((br) => {
      if (br.parentElement === element && !br.previousElementSibling?.matches('p, ul, ol, table, h1, h2, h3, h4, h5, h6')) br.remove();
    });

    // Non-authorable elements
    NON_CONTENT_SELECTORS.forEach((selector) => {
      safeQueryAll(element, selector).forEach((el) => el.remove());
    });

    // Decorative source dividers (e.g. <hr class="rm_border-secondary ...">) would
    // otherwise become stray section breaks; section-transformer <hr>s carry no class.
    safeQueryAll(element, 'hr[class*="rm_"]').forEach((hr) => hr.remove());

    // Iframes: keep those inside map wrappers, blocks (tables) or the content area;
    // remove chat/tracking iframes appended to the body.
    safeQueryAll(element, 'iframe').forEach((iframe) => {
      if (iframe.closest('.rm_map-wrap') || iframe.closest('table')) return;
      if (contentRoot && contentRoot.contains(iframe)) return;
      iframe.remove();
    });

    // Tracking / inline handler attributes
    safeQueryAll(element, '*').forEach((el) => {
      TRACKING_ATTRS.forEach((attr) => {
        if (el.hasAttribute(attr)) el.removeAttribute(attr);
      });
      [...el.attributes].forEach((attr) => {
        if (/^data-(gtm|ga|track|analytics|optanon)/i.test(attr.name)) el.removeAttribute(attr.name);
      });
    });
  }
}
