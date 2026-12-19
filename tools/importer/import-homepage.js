/* eslint-disable */
/* global WebImporter */

import heroBannerParser from "./parsers/hero-banner.js";
import columnsMediaParser from "./parsers/columns-media.js";
import productColorSwatchesParser from "./parsers/product-color-swatches.js";
import ctaBannerParser from "./parsers/cta-banner.js";
import carouselTestimonialsParser from "./parsers/carousel-testimonials.js";
import cardsLogosParser from "./parsers/cards-logos.js";
import columnsComparisonParser from "./parsers/columns-comparison.js";
import noticeParser from "./parsers/notice.js";
import cleanupTransformer from "./transformers/ssactivewear-cleanup.js";
import sectionsTransformer from "./transformers/ssactivewear-sections.js";
import sidebarFragmentTransformer from "./transformers/ssactivewear-sidebar-fragment.js";
import pageCorrectionsTransformer from "./transformers/ssactivewear-page-corrections.js";

const PAGE_TEMPLATE = {
  "name": "homepage",
  "urls": [
    "https://www.ssactivewear.com/"
  ],
  "description": "Landing page opening with a text-on-photo banner, followed by alternating media columns, a card row and promotional bands",
  "blocks": [
    {
      "name": "hero-banner",
      "instances": [
        "div.rm_hero.rm_section"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_hero.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "div.rm_s1-cnt > div.rm_row"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_s1.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative"
        ]
      }
    },
    {
      "name": "product-color-swatches",
      "instances": [
        "div.rm_s2-cnt > div.rm_wrap-fluid"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_s2.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative > div > div.rm_position-relative.rm_z-3.rm_wrap-fluid.rm_gx-7"
        ]
      }
    },
    {
      "name": "cta-banner",
      "instances": [
        "div.rm_s2-cnt > div.rm_bg-cobalt"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_s2.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative > div > div.rm_position-relative.rm_bg-cobalt.rm_z-3"
        ]
      }
    },
    {
      "name": "carousel-testimonials",
      "instances": [
        "div.rm_s3.rm_section"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_s3.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative"
        ]
      }
    },
    {
      "name": "cards-logos",
      "instances": [
        "div.rm_s4-cnt div.rm_row.rm_row-cols-lg-6"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_s4.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative > div > div > div.rm_row.rm_row-cols-2.rm_row-cols-md-4.rm_row-cols-lg-6.rm_gx-7.rm_gy-7"
        ]
      }
    },
    {
      "name": "columns-comparison",
      "instances": [
        "div.rm_s5-cnt div.rm_d-none.rm_d-lg-block"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_s5.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative > div > div > div.rm_d-none.rm_d-lg-block > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "notice",
      "instances": [
        "div.rm_s6.rm_section"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/": [
          "#hp-unknown > div.rm_s6.rm_section.rm_w-100.rm_bg-primary.rm_p-0.rm_my-0.rm_mx-auto.rm_position-relative"
        ]
      }
    }
  ],
  "removeSelectors": [
    "div.rm_s5-cnt div.rm_d-lg-none"
  ],
  "sections": [
    {
      "id": "hero",
      "name": "hero",
      "selector": [
        "div.rm_hero.rm_section"
      ],
      "style": null,
      "blocks": [
        "hero-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "intro-video",
      "name": "intro-video",
      "selector": [
        "div.rm_s1.rm_section"
      ],
      "style": null,
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "stats-band",
      "name": "stats-band",
      "selector": [
        "div.rm_s2.rm_section"
      ],
      "style": "stats-photo",
      "blocks": [
        "product-color-swatches",
        "cta-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "testimonials",
      "name": "testimonials",
      "selector": [
        "div.rm_s3.rm_section"
      ],
      "style": null,
      "blocks": [
        "carousel-testimonials"
      ],
      "defaultContent": []
    },
    {
      "id": "brands-band",
      "name": "brands-band",
      "selector": [
        "div.rm_s4.rm_section"
      ],
      "style": "slate, flush",
      "blocks": [
        "cards-logos"
      ],
      "defaultContent": [
        "div.rm_s4-cnt div.rm_text-center"
      ]
    },
    {
      "id": "comparison-band",
      "name": "comparison-band",
      "selector": [
        "div.rm_s5.rm_section"
      ],
      "style": "dark, flush",
      "blocks": [
        "columns-comparison"
      ],
      "defaultContent": [
        "div.rm_s5-cnt div.rm_text-center"
      ]
    },
    {
      "id": "cta-photo",
      "name": "cta-photo",
      "selector": [
        "div.rm_s6.rm_section"
      ],
      "style": "cobalt, flush",
      "blocks": [
        "notice"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.ssactivewear.com/": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ]
  }
};

const parsers = {
  "hero-banner": heroBannerParser,
  "columns-media": columnsMediaParser,
  "product-color-swatches": productColorSwatchesParser,
  "cta-banner": ctaBannerParser,
  "carousel-testimonials": carouselTestimonialsParser,
  "cards-logos": cardsLogosParser,
  "columns-comparison": columnsComparisonParser,
  "notice": noticeParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [sidebarFragmentTransformer];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [pageCorrectionsTransformer];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin.replace('//es-us.', '//www.')}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  // A section (a band style) can recur on a page: mark every element it matches, not only the first.
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const targets = [];
    (section.selector || []).forEach((s) => {
      try { document.querySelectorAll(s).forEach((el) => { if (!el.hasAttribute('data-excat-section')) targets.push(el); }); } catch { /* invalid selector */ }
    });
    if (!targets.length) return section;
    targets.forEach((el) => el.setAttribute('data-excat-section', String(i)));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    // Spanish site (es-us.ssactivewear.com) pages live under /es-us/ on the new site
    const localePrefix = /^es-us\./i.test(new URL(params.originalURL).hostname) ? '/es-us' : '';
    // The English home page now lives at /original-index: /index is the revamped home page.
    const homePath = localePrefix ? '/index' : '/original-index';
    const path = WebImporter.FileUtils.sanitizePath(`${localePrefix}${rawPath === '' ? homePath : rawPath}`);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
