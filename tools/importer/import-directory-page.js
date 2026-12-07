/* eslint-disable */
/* global WebImporter */

import cardsFeatureParser from "./parsers/cards-feature.js";
import productColorSwatchesParser from "./parsers/product-color-swatches.js";
import categoryDirectoryParser from "./parsers/category-directory.js";
import accordionFaqParser from "./parsers/accordion-faq.js";
import embedIframeParser from "./parsers/embed-iframe.js";
import cleanupTransformer from "./transformers/ssactivewear-cleanup.js";
import sectionsTransformer from "./transformers/ssactivewear-sections.js";
import sidebarFragmentTransformer from "./transformers/ssactivewear-sidebar-fragment.js";

const PAGE_TEMPLATE = {
  "name": "directory-page",
  "urls": [
    "https://www.ssactivewear.com/brands",
    "https://www.ssactivewear.com/categories",
    "https://www.ssactivewear.com/ninja_transfers_samples_form"
  ],
  "description": "Index page listing many entries as grouped links, tabs or card grids",
  "blocks": [
    {
      "name": "cards-feature",
      "instances": [
        "#res_mod > div > div.rm_d-flex-column.rm_flex-lg-row.rm_gap-9.rm_my-9"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/brands": [
          "#res_mod > div > div.rm_d-flex-column.rm_flex-lg-row.rm_gap-9.rm_my-9"
        ]
      }
    },
    {
      "name": "product-color-swatches",
      "instances": [
        "main.content > div.brand-navigation"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/brands": [
          "#M_M_zContent > main > div.brand-navigation"
        ]
      }
    },
    {
      "name": "category-directory",
      "instances": [
        ".categories div.rm_int-container.rm_d-flex.rm_flex-column.rm_gap-9"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/categories": [
          ".categories div.rm_int-container.rm_d-flex.rm_flex-column.rm_gap-9"
        ]
      }
    },
    {
      "name": "accordion-faq",
      "instances": [
        "#faq > div.rm_row.rm_gx-0.rm_gap-9"
      ]
    },
    {
      "name": "embed-iframe",
      "instances": [
        "div.rm_pb-6:has(> .rm_order-form)"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/ninja_transfers_samples_form": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div > div:nth-child(6)"
        ]
      }
    }
  ],
  "removeSelectors": [
    ".categories div.rm_py-9.rm_int-container:has(#tab_nav)"
  ],
  "sections": [
    {
      "id": "breadcrumb",
      "name": "breadcrumb",
      "selector": [
        "#M_M_zContent ul.rm_list-inline"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "#M_M_zContent ul.rm_list-inline"
      ]
    },
    {
      "id": "page-title",
      "name": "page-title",
      "selector": [
        "#res_mod > div > div.rm_d-flex-column.rm_align-items-center.rm_gap-2",
        ".categories div.rm_d-flex-column.rm_gap-6.rm_text-center"
      ],
      "style": "centered-title",
      "blocks": [],
      "defaultContent": [
        "#res_mod > div > div.rm_d-flex-column.rm_align-items-center.rm_gap-2",
        ".categories div.rm_d-flex-column.rm_gap-6.rm_text-center"
      ]
    },
    {
      "id": "page-title-box",
      "name": "page-title-box",
      "selector": [
        "div.right #res_mod > div > div:first-child:not(.rm_text-primary)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "div.right #res_mod > div > div:first-child:not(.rm_text-primary)"
      ]
    },
    {
      "id": "brand-cards",
      "name": "brand-cards",
      "selector": [
        "#res_mod > div > div.rm_d-flex-column.rm_flex-lg-row.rm_gap-9.rm_my-9"
      ],
      "style": "brand-cards",
      "blocks": [
        "cards-feature"
      ],
      "defaultContent": []
    },
    {
      "id": "brand-index",
      "name": "brand-index",
      "selector": [
        "main.content > div.brand-navigation"
      ],
      "style": "brand-index",
      "blocks": [
        "product-color-swatches"
      ],
      "defaultContent": []
    },
    {
      "id": "brand-group",
      "name": "brand-group",
      "selector": [
        "main.content .brand-list > div.brand-group"
      ],
      "style": "brand-group",
      "blocks": [],
      "defaultContent": [
        "main.content .brand-list > div.brand-group"
      ]
    },
    {
      "id": "category-panels",
      "name": "category-panels",
      "selector": [
        ".categories div.rm_int-container.rm_d-flex.rm_flex-column.rm_gap-9"
      ],
      "style": null,
      "blocks": [
        "category-directory"
      ],
      "defaultContent": []
    },
    {
      "id": "faq",
      "name": "faq",
      "selector": [
        "#faq"
      ],
      "style": null,
      "blocks": [
        "accordion-faq"
      ],
      "defaultContent": []
    },
    {
      "id": "plain-band",
      "name": "plain-band",
      "selector": [
        "#res_mod > div > div.rm_d-flex-column.rm_gap-10"
      ],
      "style": null,
      "blocks": [
        "embed-iframe"
      ],
      "defaultContent": [
        "#res_mod div.body-copy"
      ]
    }
  ],
  "pageCleanup": {
    "https://www.ssactivewear.com/brands": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#be-frame",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ],
    "https://www.ssactivewear.com/categories": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#be-frame",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ],
    "https://www.ssactivewear.com/ninja_transfers_samples_form": [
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
  "cards-feature": cardsFeatureParser,
  "product-color-swatches": productColorSwatchesParser,
  "category-directory": categoryDirectoryParser,
  "accordion-faq": accordionFaqParser,
  "embed-iframe": embedIframeParser,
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
