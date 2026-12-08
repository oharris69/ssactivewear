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
    return `${u.hostname.replace(/^(www|es-us)\./, '')}${u.pathname.replace(/\/+$/, '').toLowerCase()}`;
  } catch (e) {
    return String(url).split(/[?#]/)[0].replace(/^https?:\/\/(www\.|es-us\.)?/, '').replace(/\/+$/, '').toLowerCase();
  }
}

// Pages migrated to this site (Edge Delivery paths, 'index' = home). Links from the source site to
// these pages are rewritten to the site's own paths; every other source link stays absolute.
// Regenerate this list when pages are added to the migration.
const MIGRATED_PATHS = new Set(["about", "about/business-solutions/fast", "about/business-solutions/zero-touch", "about/careers", "about/pressroom", "about/primeline", "about/privacypolicy", "about/sitemap", "about/sustainability", "about/sustainability/compliance", "about/sustainability/corporate-responsibility", "about/sustainability/responsible-products", "about/termsofuse", "about/tradeshows", "accessibilitystatement", "brands", "catalogs", "categories", "colors", "download/printingtips", "dtf/ninja-transfers", "dtf/ninjatransfers", "embellishmentsolutions", "helpcenter", "helpcenter/contact-us", "helpcenter/faq", "helpcenter/forgotpassword", "helpcenter/inventoryreservations", "helpcenter/returns", "helpcenter/shipping", "index", "inforequest", "marketing", "marketing/edi", "marketing/eswatches", "marketing/flyerbuilder", "marketing/imagelibrary", "marketing/sellsheets", "marketing/websites", "ninja-transfers-samples-form", "p/47-brand/4700", "p/adams-headwear/xp101", "p/adidas/a2002", "p/adidas/a2017", "p/adidas/a2021", "p/adidas/a231", "p/adidas/a520", "p/adidas/a521", "p/adidas/a588", "p/adidas/a591", "p/adidas/a594", "p/adidas/a721", "p/adidas/ab603", "p/adidas/ah610", "p/adidas/at204", "p/adidas/at215", "p/adidas/at218", "p/adidas/at220", "p/adidas/at300", "p/adidas/at302", "p/adidas/at400", "p/adidas/at603", "p/alleson-athletic/2266", "p/alleson-athletic/2976", "p/alleson-athletic/532cjy", "p/alleson-athletic/54mmpy", "p/alleson-athletic/560r", "p/alleson-athletic/590pspy", "p/alleson-athletic/605p", "p/american-apparel/br2101", "p/anetik/mplprs0", "p/anetik/wsbrzh0", "p/artisan-collection-by-reprime/rp023", "p/artisan-collection-by-reprime/rp102", "p/artisan-collection-by-reprime/rp131", "p/artisan-collection-by-reprime/rp657", "p/artisan-collection-by-reprime/rp664", "p/artisan-collection-by-reprime/rp998", "p/atlantis-headwear/sand", "p/augusta-sportswear/4396", "p/augusta-sportswear/600", "p/augusta-sportswear/6206", "p/badger/1215", "p/badger/1216", "p/badger/4160", "p/badger/4181", "p/badger/7925", "p/bayside/ba750", "p/bayside/x3825", "p/bella/100b", "p/boxercraft/bw6503", "p/boxercraft/by6504", "p/bulwark/ced2", "p/bulwark/ced2t", "p/bulwark/clb3", "p/c2-sport/5104", "p/c2-sport/5200", "p/c2-sport/5577", "p/carmel-towel-company/c1118m", "p/carmel-towel-company/c1518mgh", "p/carmel-towel-company/c3560", "p/champion/ch1000", "p/champion/p930", "p/champion/s600", "p/chef-designs/0427", "p/chef-designs/5010", "p/code-five/4329", "p/colortone/3300", "p/colortone/9333", "p/columbia/211390", "p/columbia/212466", "p/columbia/212471", "p/columbia/212484", "p/comfort-colors/6014", "p/core365/78181", "p/core365/78190", "p/core365/78192", "p/core365/88190t", "p/core365/88205", "p/core365/ce112", "p/core365/ce520w", "p/core365/ce710", "p/core365/ce808", "p/devon-jones/d620w", "p/devon-jones/dg150", "p/dickies/p874", "p/doggie-skins/3905", "p/dri-duck/1500", "p/dri-duck/3562", "p/dri-duck/5090", "p/flexfit/6597", "p/hanes/5286", "p/hanes/5586", "p/hanes/f170", "p/hanes/p360", "p/hanes/p480", "p/harriton/m585", "p/headsweats/hdsw02", "p/huk/h130099", "p/huk/h150183", "p/huk/h150184", "p/imperial/5055", "p/independent-trading-co/exp25ph", "p/independent-trading-co/exp54lwz", "p/independent-trading-co/exp64crp", "p/independent-trading-co/exp99cnb", "p/independent-trading-co/ss4001yz", "p/independent-trading-co/ss4600qz", "p/kishigo/15191520", "p/kishigo/15801581", "p/kishigo/28082809", "p/kishigo/28102813", "p/kishigo/2828", "p/kishigo/28732874", "p/lat-sportswear/6925", "p/lat-sportswear/6935", "p/liberty-bags/8882", "p/liberty-bags/psb1118", "p/liberty-bags/psb5060st", "p/marmot/m12402", "p/marmot/m16251", "p/marmot/m16756", "p/meret/m10118tbs", "p/mv-sport/496", "p/nautica/n17174", "p/nautica/n17789", "p/next-level/6410", "p/north-end/ne430", "p/oakley/921055odm", "p/q-tees/q2115", "p/q-tees/q4350", "p/rabbit-skins/1014", "p/rabbit-skins/3037", "p/richardson/110", "p/richardson/112", "p/richardson/112y", "p/richardson/168", "p/richardson/172", "p/richardson/336", "p/richardson/511", "p/richardson/930", "p/shaka-wear/shgd", "p/shaka-wear/shgmc", "p/team-365/tt11y", "p/team-365/tt90w", "p/tri-dri/td042", "p/tri-dri/td049", "p/weatherproof/207359", "p/yp-classics/1501p", "p/yp-classics/5789m", "ps/47-brand", "ps/accessories", "ps/accessories-aprons", "ps/accessories-bags", "ps/accessories-bags-backpacks", "ps/accessories-bags-drawstring", "ps/accessories-bags-duffels", "ps/accessories-bags-other", "ps/accessories-bags-totes", "ps/accessories-bibs", "ps/accessories-blankets", "ps/accessories-other", "ps/accessories-scarves-gloves", "ps/accessories-socks", "ps/accessories-towels", "ps/adams-headwear", "ps/adidas", "ps/alleson-athletic", "ps/allpro", "ps/alpine-fleece", "ps/american-apparel", "ps/anetik", "ps/artisan-collection-by-reprime", "ps/atlantis-headwear", "ps/augusta-sportswear", "ps/authentic-pigment", "ps/badger", "ps/bottoms", "ps/bottoms-activewear", "ps/bottoms-coveralls", "ps/bottoms-loungewear", "ps/bottoms-pants", "ps/bottoms-shorts", "ps/bottoms-sweatpants", "ps/chefwear", "ps/dresses", "ps/exclusive-brands", "ps/headwear", "ps/headwear-beanies", "ps/headwear-bucket", "ps/headwear-hats", "ps/headwear-hats-adjustable-hats", "ps/headwear-hats-fitted-hats", "ps/headwear-hats-five-panel", "ps/headwear-hats-six-panel", "ps/headwear-hats-structured", "ps/headwear-hats-unstructured", "ps/headwear-visor", "ps/headwear-workwear", "ps/infants", "ps/ladies", "ps/ladies-bottoms", "ps/ladies-tops", "ps/mens", "ps/mens-bottoms", "ps/mens-tops", "ps/new", "ps/ninja-transfers", "ps/outerwear", "ps/outerwear-fleece-jackets", "ps/outerwear-jackets", "ps/outerwear-jackets-rain-coats", "ps/outerwear-jackets-shirt-jacket", "ps/outerwear-jackets-windbreakers", "ps/outerwear-jackets-workwear", "ps/outerwear-vests", "ps/personal-protection", "ps/responsible-products", "ps/scrubs", "ps/ss-brands", "ps/toddlers", "ps/tops", "ps/tops-activewear", "ps/tops-polos-knits", "ps/tops-polos-knits-polos", "ps/tops-polos-knits-quarter-zip", "ps/tops-polos-knits-sweaters", "ps/tops-sweatshirts-fleece", "ps/tops-sweatshirts-fleece-crewneck", "ps/tops-sweatshirts-fleece-hooded", "ps/tops-sweatshirts-fleece-zips", "ps/tops-t-shirts", "ps/tops-t-shirts-longsleeve", "ps/tops-t-shirts-shortsleeve", "ps/tops-t-shirts-tanktops", "ps/tops-wovens", "ps/tops-wovens-dressshirts", "ps/tops-wovens-fishingshirts", "ps/uv-protection", "ps/youth", "ps/youth-bottoms", "ps/youth-tops", "samples", "welcometossactivewear"]);

// Spanish pages migrated under /es-us/ (paths without the prefix, 'index' = Spanish home). Links to
// es-us.ssactivewear.com pages in this list are rewritten to /es-us/<path>.
const MIGRATED_PATHS_ES = new Set(["about","about/business-solutions/fast","about/business-solutions/zero-touch","about/careers","about/pressroom","about/primeline","about/privacypolicy","about/sitemap","about/sustainability","about/sustainability/compliance","about/sustainability/corporate-responsibility","about/sustainability/responsible-products","about/termsofuse","about/tradeshows","accessibilitystatement","brands","catalogs","categories","colors","download/printingtips","dtf/ninja-transfers","dtf/ninjatransfers","embellishmentsolutions","helpcenter","helpcenter/contact-us","helpcenter/faq","helpcenter/forgotpassword","helpcenter/inventoryreservations","helpcenter/returns","helpcenter/shipping","index","inforequest","marketing","marketing/edi","marketing/eswatches","marketing/flyerbuilder","marketing/imagelibrary","marketing/sellsheets","marketing/websites","ninja-transfers-samples-form","p/47-brand/4700","p/adams-headwear/xp101","p/adidas/a2002","p/adidas/a2017","p/adidas/a2021","p/adidas/a231","p/adidas/a520","p/adidas/a521","p/adidas/a588","p/adidas/a591","p/adidas/a594","p/adidas/a721","p/adidas/ab603","p/adidas/ah610","p/adidas/at204","p/adidas/at215","p/adidas/at218","p/adidas/at220","p/adidas/at300","p/adidas/at302","p/adidas/at400","p/adidas/at603","p/alleson-athletic/2266","p/alleson-athletic/2976","p/alleson-athletic/532cjy","p/alleson-athletic/54mmpy","p/alleson-athletic/560r","p/alleson-athletic/590pspy","p/alleson-athletic/605p","p/american-apparel/br2101","p/anetik/mplprs0","p/anetik/wsbrzh0","p/artisan-collection-by-reprime/rp023","p/artisan-collection-by-reprime/rp102","p/artisan-collection-by-reprime/rp131","p/artisan-collection-by-reprime/rp657","p/artisan-collection-by-reprime/rp664","p/artisan-collection-by-reprime/rp998","p/atlantis-headwear/sand","p/augusta-sportswear/4396","p/augusta-sportswear/600","p/augusta-sportswear/6206","p/badger/1215","p/badger/1216","p/badger/4160","p/badger/4181","p/badger/7925","p/bayside/ba750","p/bayside/x3825","p/bella/100b","p/boxercraft/bw6503","p/boxercraft/by6504","p/bulwark/ced2","p/bulwark/ced2t","p/bulwark/clb3","p/c2-sport/5104","p/c2-sport/5200","p/c2-sport/5577","p/carmel-towel-company/c1118m","p/carmel-towel-company/c1518mgh","p/carmel-towel-company/c3560","p/champion/ch1000","p/champion/p930","p/champion/s600","p/chef-designs/0427","p/chef-designs/5010","p/code-five/4329","p/colortone/3300","p/colortone/9333","p/columbia/211390","p/columbia/212466","p/columbia/212471","p/columbia/212484","p/comfort-colors/6014","p/core365/78181","p/core365/78190","p/core365/78192","p/core365/88190t","p/core365/88205","p/core365/ce112","p/core365/ce520w","p/core365/ce710","p/core365/ce808","p/devon-jones/d620w","p/devon-jones/dg150","p/dickies/p874","p/doggie-skins/3905","p/dri-duck/1500","p/dri-duck/3562","p/dri-duck/5090","p/flexfit/6597","p/hanes/5286","p/hanes/5586","p/hanes/f170","p/hanes/p360","p/hanes/p480","p/harriton/m585","p/headsweats/hdsw02","p/huk/h130099","p/huk/h150183","p/huk/h150184","p/imperial/5055","p/independent-trading-co/exp25ph","p/independent-trading-co/exp54lwz","p/independent-trading-co/exp64crp","p/independent-trading-co/exp99cnb","p/independent-trading-co/ss4001yz","p/independent-trading-co/ss4600qz","p/kishigo/15191520","p/kishigo/15801581","p/kishigo/28082809","p/kishigo/28102813","p/kishigo/2828","p/kishigo/28732874","p/lat-sportswear/6925","p/lat-sportswear/6935","p/liberty-bags/8882","p/liberty-bags/psb1118","p/liberty-bags/psb5060st","p/marmot/m12402","p/marmot/m16251","p/marmot/m16756","p/meret/m10118tbs","p/mv-sport/496","p/nautica/n17174","p/nautica/n17789","p/next-level/6410","p/north-end/ne430","p/oakley/921055odm","p/q-tees/q2115","p/q-tees/q4350","p/rabbit-skins/1014","p/rabbit-skins/3037","p/richardson/110","p/richardson/112","p/richardson/112y","p/richardson/168","p/richardson/172","p/richardson/336","p/richardson/511","p/richardson/930","p/shaka-wear/shgd","p/shaka-wear/shgmc","p/team-365/tt11y","p/team-365/tt90w","p/tri-dri/td042","p/tri-dri/td049","p/weatherproof/207359","p/yp-classics/1501p","p/yp-classics/5789m","ps/47-brand","ps/accessories","ps/accessories-aprons","ps/accessories-bags","ps/accessories-bags-backpacks","ps/accessories-bags-drawstring","ps/accessories-bags-duffels","ps/accessories-bags-other","ps/accessories-bags-totes","ps/accessories-bibs","ps/accessories-blankets","ps/accessories-other","ps/accessories-scarves-gloves","ps/accessories-socks","ps/accessories-towels","ps/adams-headwear","ps/adidas","ps/alleson-athletic","ps/allpro","ps/alpine-fleece","ps/american-apparel","ps/anetik","ps/artisan-collection-by-reprime","ps/atlantis-headwear","ps/augusta-sportswear","ps/authentic-pigment","ps/badger","ps/bottoms","ps/bottoms-activewear","ps/bottoms-coveralls","ps/bottoms-loungewear","ps/bottoms-pants","ps/bottoms-shorts","ps/bottoms-sweatpants","ps/chefwear","ps/dresses","ps/exclusive-brands","ps/headwear","ps/headwear-beanies","ps/headwear-bucket","ps/headwear-hats","ps/headwear-hats-adjustable-hats","ps/headwear-hats-fitted-hats","ps/headwear-hats-five-panel","ps/headwear-hats-six-panel","ps/headwear-hats-structured","ps/headwear-hats-unstructured","ps/headwear-visor","ps/headwear-workwear","ps/infants","ps/ladies","ps/ladies-bottoms","ps/ladies-tops","ps/mens","ps/mens-bottoms","ps/mens-tops","ps/new","ps/ninja-transfers","ps/outerwear","ps/outerwear-fleece-jackets","ps/outerwear-jackets","ps/outerwear-jackets-rain-coats","ps/outerwear-jackets-shirt-jacket","ps/outerwear-jackets-windbreakers","ps/outerwear-jackets-workwear","ps/outerwear-vests","ps/personal-protection","ps/responsible-products","ps/scrubs","ps/ss-brands","ps/toddlers","ps/tops","ps/tops-activewear","ps/tops-polos-knits","ps/tops-polos-knits-polos","ps/tops-polos-knits-quarter-zip","ps/tops-polos-knits-sweaters","ps/tops-sweatshirts-fleece","ps/tops-sweatshirts-fleece-crewneck","ps/tops-sweatshirts-fleece-hooded","ps/tops-sweatshirts-fleece-zips","ps/tops-t-shirts","ps/tops-t-shirts-longsleeve","ps/tops-t-shirts-shortsleeve","ps/tops-t-shirts-tanktops","ps/tops-wovens","ps/tops-wovens-dressshirts","ps/tops-wovens-fishingshirts","ps/uv-protection","ps/youth","ps/youth-bottoms","ps/youth-tops","samples","welcometossactivewear"]);

// Source SVG file name -> PNG copy in content/images (uploaded to DA /images)
const SITE_IMAGES = 'https://main--ssactivewear--oharris69.aem.page/images/';
const OVERSIZED_SVGS = {
  'fast_operate_dp.svg': 'fast-operate-dp.png',
  'fast_operate_mb.svg': 'fast-operate-mb.png',
  'linkIQ_logo.svg': 'linkiq-logo.png',
  '4-marks-printing-logo.svg': '4-marks-printing-logo.png',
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

    // Links to source pages that were migrated point at the site's own pages. Links with a query
    // (downloads, language switches, searches) and links to pages not migrated stay absolute.
    // On a Spanish page (es-us.ssactivewear.com) every site link means the Spanish version: migrated
    // Spanish pages go to /es-us/<path>, the rest to the Spanish live site.
    const spanishPage = (() => {
      try { return /^es-us\./i.test(new URL(getPageUrl(element, payload)).hostname); } catch (e) { return false; }
    })();
    safeQueryAll(element, 'a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      // relative links on a Spanish page are Spanish site links ("/helpcenter/faq")
      if (spanishPage && (/^\/es-us(\/|$)/.test(href) || /^\/fragments\//.test(href))) return;
      let url;
      try { url = new URL(href, spanishPage ? 'https://es-us.ssactivewear.com/' : undefined); } catch (e) { return; }
      const spanishLink = /^es-us\.ssactivewear\.com$/i.test(url.hostname);
      if ((!spanishLink && !/^(www\.)?ssactivewear\.com$/i.test(url.hostname)) || url.search) return;
      const key = url.pathname.toLowerCase().replace(/[^a-z0-9/]+/g, '-').replace(/-+(\/|$)/g, '$1')
        .replace(/^\/+|\/+$/g, '') || 'index';
      if (spanishPage || spanishLink) {
        if (MIGRATED_PATHS_ES.has(key)) a.setAttribute('href', `/es-us${key === 'index' ? '/' : `/${key}`}${url.hash}`);
        else if (spanishPage) a.setAttribute('href', `https://es-us.ssactivewear.com${url.pathname}${url.hash}`);
      } else if (MIGRATED_PATHS.has(key)) {
        a.setAttribute('href', `${key === 'index' ? '/' : `/${key}`}${url.hash}`);
      }
    });

    // Generic link texts ("Learn More", "here", "Más información", "aquí") say where they go, keyed by
    // the end of the link's address. The language follows the link's own text (the Spanish about
    // page is in English on the source site).
    const GENERIC_LINK = /^(learn more|here|click here|más información|aquí)$/i;
    const LINK_TEXT_FIXES = [
      ['/about/sustainability/responsible-products', 'Learn More About Responsible Products', 'Más información sobre productos responsables'],
      ['/about/sustainability/corporate-responsibility', 'Learn More About Corporate Responsibility', 'Más información sobre responsabilidad corporativa'],
      ['/about/sustainability/compliance', 'Learn More About Compliance', 'Más información sobre cumplimiento'],
      ['/marketing/edi', 'Learn More About Customer Integrations', 'Más información sobre integraciones de clientes'],
      ['/about/business-solutions/fast', 'Learn More About FAST', 'Más información sobre FAST'],
      ['/about/business-solutions/zero-touch', 'Learn More About ZeroTouch', 'Más información sobre ZeroTouch'],
      ['/marketing', 'Learn More About Marketing Tools', 'Más información sobre herramientas de marketing'],
      ['/ps/ninja-transfers', 'visit Ninja Transfers', 'visite Ninja Transfers'],
      ['/download/printingtips', 'Learn More About Printing Tips', 'Más información sobre consejos de impresión'],
      ['/helpcenter/dropshipfreight', 'Learn more about drop-ship freight', 'Más información sobre el flete de envío directo'],
      ['/collections/24-hour-rush', 'in the 24-Hour Rush collection', 'en la colección 24-Hour Rush'],
      ['/ordering-information/rush-ordering', 'Learn more about rush ordering', 'Más información sobre pedidos exprés'],
      ['/catalogs/printedcatalogs', 'Printed Catalogs', 'Catálogos impresos'],
      ['/catalogs', 'on our Catalogs page', 'En nuestra página de catálogos'],
      ['/inforequest', 'on the information request page', 'en la página de solicitud de información'],
      ['/DC_Closures_Announcement_7_31_26.pdf', 'in the transition announcement (PDF)', 'en el anuncio de la transición (PDF)'],
    ];
    safeQueryAll(element, 'a[href]').forEach((a) => {
      const text = a.textContent.trim();
      if (!GENERIC_LINK.test(text)) return;
      const path = a.getAttribute('href').split(/[?#]/)[0].replace(/\/$/, '');
      const fix = LINK_TEXT_FIXES.find(([end]) => path.toLowerCase().endsWith(end.toLowerCase()));
      if (!fix) return;
      const spanish = /^(más información|aquí)$/i.test(text);
      a.textContent = spanish ? fix[2] : fix[1];
      // "haciendo clic aquí" → "haciendo clic en Catálogos impresos"
      const before = a.previousSibling;
      if (spanish && before && before.nodeType === 3 && /clic\s*$/.test(before.textContent)) {
        before.textContent = before.textContent.replace(/clic\s*$/, 'clic en ');
      }
    });

    // Plain data tables from the source (privacy policy): in Edge Delivery a table's first row names
    // the block, so give them a "Table Comparison" name row and keep their own first row as headings.
    // Block tables made by parsers already have a single-cell name row.
    const docForTables = payload && payload.document;
    if (docForTables) {
      safeQueryAll(element, 'table').forEach((table) => {
        if (table.parentElement && table.parentElement.closest('table')) return;
        const first = table.querySelector('tr');
        const cells = first ? [...first.children].filter((c) => /^(TD|TH)$/.test(c.tagName)) : [];
        if (cells.length < 2) return;
        const nameRow = docForTables.createElement('tr');
        const nameCell = docForTables.createElement('th');
        nameCell.setAttribute('colspan', String(cells.length));
        nameCell.textContent = 'Table Comparison';
        nameRow.append(nameCell);
        first.parentElement.insertBefore(nameRow, first);
      });
    }

    // Heading order: a heading that skips levels (h5 straight after h2) moves up to
    // one level below the heading before it, so the outline never skips. Only on the page body,
    // not on fragments, which have their own outline. Block CSS keeps the original look.
    const doc = payload && payload.document;
    if (doc && element === doc.body) {
      // Headings that were siblings (same original level under the same parent) stay siblings.
      // A skipped small label (h5/h6) becomes bold text, which looks the same; card and spec-table
      // titles keep heading semantics (their block CSS sizes them whatever the level).
      const KEEP_LEVEL_BLOCKS = /^(cards[- ]feature|table[- ]product[- ]specs)\b/i;
      const blockNameOf = (h) => {
        const table = h.closest('table');
        const cell = table && table.querySelector('tr > th, tr > td');
        return cell ? cell.textContent.trim() : '';
      };
      const stack = []; // { orig, level } of the open headings
      safeQueryAll(element, 'h1, h2, h3, h4, h5, h6').forEach((h) => {
        const orig = Number(h.tagName[1]);
        while (stack.length && stack[stack.length - 1].orig >= orig) stack.pop();
        const target = stack.length ? Math.min(orig, stack[stack.length - 1].level + 1) : orig;
        if (target !== orig && orig >= 5 && !KEEP_LEVEL_BLOCKS.test(blockNameOf(h))) {
          const p = doc.createElement('p');
          const strong = doc.createElement('strong');
          strong.append(...h.childNodes);
          p.append(strong);
          h.replaceWith(p);
          return;
        }
        stack.push({ orig, level: target });
        if (target !== orig) {
          const heading = doc.createElement(`h${target}`);
          [...h.attributes].forEach((attr) => heading.setAttribute(attr.name, attr.value));
          heading.append(...h.childNodes);
          h.replaceWith(heading);
        }
      });
    }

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
