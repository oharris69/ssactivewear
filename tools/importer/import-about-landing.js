/* eslint-disable */
/* global WebImporter */

import dropdownNavParser from "./parsers/dropdown-nav.js";
import heroBannerParser from "./parsers/hero-banner.js";
import columnsMediaParser from "./parsers/columns-media.js";
import cardsLogosParser from "./parsers/cards-logos.js";
import productColorSwatchesParser from "./parsers/product-color-swatches.js";
import cardsFeatureParser from "./parsers/cards-feature.js";
import stepsParser from "./parsers/steps.js";
import accordionFaqParser from "./parsers/accordion-faq.js";
import cleanupTransformer from "./transformers/ssactivewear-cleanup.js";
import sectionsTransformer from "./transformers/ssactivewear-sections.js";
import sidebarFragmentTransformer from "./transformers/ssactivewear-sidebar-fragment.js";

const PAGE_TEMPLATE = {
  "name": "about-landing",
  "urls": [
    "https://www.ssactivewear.com/about"
  ],
  "description": "Section landing page built from repeated cards linking to sub-pages",
  "blocks": [
    {
      "name": "dropdown-nav",
      "instances": [
        ".leftnav--resource-nav > section > div"
      ]
    },
    {
      "name": "hero-banner",
      "instances": [
        "div.rm_hero-video",
        "div.rm_s4-cnt > div.rm_position-relative"
      ]
    },
    {
      "name": "columns-media",
      "instances": [
        "div.rm_s1-cnt",
        "div.rm_s3-cnt > div.rm_bg-primary-solid > div.rm_row",
        "div.rm_s5-cnt div.rm_row.rm_align-items-stretch",
        "div.rm_s6-cnt > div.rm_position-relative:not(.rm_d-flex)"
      ]
    },
    {
      "name": "cards-logos",
      "instances": [
        "div.rm_s2-cnt div.rm_row.rm_row-cols-lg-4"
      ]
    },
    {
      "name": "product-color-swatches",
      "instances": [
        "div.rm_s3-cnt div.rm_wrap-fluid"
      ]
    },
    {
      "name": "cards-feature",
      "instances": [
        "div.rm_s4-cnt > div.rm_bg-cobalt > div.rm_row",
        "div.rm_s4-cnt > div.rm_bg-primary-solid > div.rm_row"
      ]
    },
    {
      "name": "steps",
      "instances": [
        "div.rm_s6-cnt > div.rm_bg-quaternary > div.rm_flex-column"
      ]
    },
    {
      "name": "accordion-faq",
      "instances": [
        "div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
      ]
    }
  ],
  "removeSelectors": [
    "div.rm_d-block.rm_d-lg-none",
    "button.rm_hero-video__play",
    "div.rm_hero-video__shade"
  ],
  "sections": [
    {
      "id": "breadcrumb",
      "name": "breadcrumb",
      "selector": [
        "#M_M_zContent > div > ul"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "#M_M_zContent > div > ul"
      ]
    },
    {
      "id": "sidebar-nav",
      "name": "sidebar-nav",
      "selector": [
        ".leftnav--resource-nav"
      ],
      "style": null,
      "blocks": [
        "dropdown-nav"
      ],
      "defaultContent": []
    },
    {
      "id": "video-hero",
      "name": "video-hero",
      "selector": [
        "div.rm_hero-video"
      ],
      "style": null,
      "blocks": [
        "hero-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "intro",
      "name": "intro",
      "selector": [
        "div.rm_hero-cnt > div.rm_bg-primary-solid"
      ],
      "style": "dark",
      "blocks": [],
      "defaultContent": [
        "div.rm_hero-cnt > div.rm_bg-primary-solid"
      ]
    },
    {
      "id": "partner",
      "name": "partner",
      "selector": [
        "div.rm_s1.rm_section"
      ],
      "style": "dark",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "brands",
      "name": "brands",
      "selector": [
        "div.rm_s2.rm_section"
      ],
      "style": "cobalt",
      "blocks": [
        "cards-logos"
      ],
      "defaultContent": [
        "div.rm_s2-cnt div.rm_text-center"
      ]
    },
    {
      "id": "network",
      "name": "network",
      "selector": [
        "div.rm_s3-cnt > div.rm_bg-primary-solid"
      ],
      "style": "dark",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "network-stats",
      "name": "network-stats",
      "selector": [
        "div.rm_s3-cnt > div:not(.rm_bg-primary-solid)"
      ],
      "style": "stats-photo",
      "blocks": [
        "product-color-swatches"
      ],
      "defaultContent": []
    },
    {
      "id": "resources-hero",
      "name": "resources-hero",
      "selector": [
        "div.rm_s4-cnt > div.rm_position-relative"
      ],
      "style": null,
      "blocks": [
        "hero-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "business-solutions",
      "name": "business-solutions",
      "selector": [
        "div.rm_s4-cnt > div.rm_bg-cobalt"
      ],
      "style": "cobalt",
      "blocks": [
        "cards-feature"
      ],
      "defaultContent": [
        "div.rm_s4-cnt > div.rm_bg-cobalt > div.rm_text-center"
      ]
    },
    {
      "id": "tools",
      "name": "tools",
      "selector": [
        "div.rm_s4-cnt > div.rm_bg-primary-solid"
      ],
      "style": "dark",
      "blocks": [
        "cards-feature"
      ],
      "defaultContent": []
    },
    {
      "id": "sustainability",
      "name": "sustainability",
      "selector": [
        "div.rm_s5.rm_section"
      ],
      "style": "stats-photo",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "vision",
      "name": "vision",
      "selector": [
        "div.rm_s6-cnt > div.rm_position-relative:not(.rm_d-flex)"
      ],
      "style": "dark",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "values",
      "name": "values",
      "selector": [
        "div.rm_s6-cnt > div.rm_bg-quaternary"
      ],
      "style": "slate",
      "blocks": [
        "steps"
      ],
      "defaultContent": [
        "div.rm_s6-cnt > div.rm_bg-quaternary > h2"
      ]
    },
    {
      "id": "careers",
      "name": "careers",
      "selector": [
        "div.rm_s6-cnt > div.rm_bg-primary-solid"
      ],
      "style": "dark",
      "blocks": [],
      "defaultContent": [
        "div.rm_s6-cnt > div.rm_bg-primary-solid"
      ]
    },
    {
      "id": "faq",
      "name": "faq",
      "selector": [
        "div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
      ],
      "style": null,
      "blocks": [
        "accordion-faq"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.ssactivewear.com/about": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#be-frame",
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
  "dropdown-nav": dropdownNavParser,
  "hero-banner": heroBannerParser,
  "columns-media": columnsMediaParser,
  "cards-logos": cardsLogosParser,
  "product-color-swatches": productColorSwatchesParser,
  "cards-feature": cardsFeatureParser,
  "steps": stepsParser,
  "accordion-faq": accordionFaqParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [sidebarFragmentTransformer];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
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
    const path = WebImporter.FileUtils.sanitizePath(`${localePrefix}${rawPath === '' ? '/index' : rawPath}`);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
