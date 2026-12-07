/* eslint-disable */
/* global WebImporter */

import productGalleryParser from "./parsers/product-gallery.js";
import productColorSwatchesParser from "./parsers/product-color-swatches.js";
import productOrderGridParser from "./parsers/product-order-grid.js";
import noticeParser from "./parsers/notice.js";
import tableProductSpecsParser from "./parsers/table-product-specs.js";
import cardsProductParser from "./parsers/cards-product.js";
import cleanupTransformer from "./transformers/ssactivewear-cleanup.js";
import sectionsTransformer from "./transformers/ssactivewear-sections.js";
import sidebarFragmentTransformer from "./transformers/ssactivewear-sidebar-fragment.js";

const PAGE_TEMPLATE = {
  "name": "product-detail-alt-2",
  "urls": [
    "https://www.ssactivewear.com/p/champion/s600"
  ],
  "description": "Product detail layout variant with a notice above the gallery columns",
  "blocks": [
    {
      "name": "product-gallery",
      "instances": [
        "#M_M_zImage"
      ]
    },
    {
      "name": "product-color-swatches",
      "instances": [
        "#M_M_zColors"
      ]
    },
    {
      "name": "product-order-grid",
      "instances": [
        "#M_M_zGrid"
      ]
    },
    {
      "name": "notice",
      "instances": [
        "#M_M_zInfo div.message-warning"
      ]
    },
    {
      "name": "table-product-specs",
      "instances": [
        "#M_M_zInfo table.specTable"
      ]
    },
    {
      "name": "cards-product",
      "instances": [
        "#M_M_zComparable div.productSlider"
      ]
    }
  ],
  "sections": [
    {
      "id": "breadcrumb",
      "name": "breadcrumb",
      "selector": [
        "#M_M_zBread"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "#M_M_zBread ul"
      ]
    },
    {
      "id": "product-main",
      "name": "product-main",
      "selector": [
        "#productMainContainer > div.leftSide"
      ],
      "style": "product-main",
      "blocks": [
        "product-gallery",
        "product-color-swatches",
        "product-order-grid"
      ],
      "defaultContent": [
        "#M_M_zTitle",
        "#M_M_zRegisterPL",
        "#M_M_zItemGrid p.gMessage"
      ]
    },
    {
      "id": "product-info",
      "name": "product-info",
      "selector": [
        "#M_M_zInfo"
      ],
      "style": "product-info",
      "blocks": [
        "notice",
        "table-product-specs"
      ],
      "defaultContent": [
        "#M_M_zInfo > label",
        "#M_M_zInfo div.iDesc"
      ]
    },
    {
      "id": "related-products",
      "name": "related-products",
      "selector": [
        "#M_M_zComparable"
      ],
      "style": "related-products",
      "blocks": [
        "cards-product"
      ],
      "defaultContent": [
        "#M_M_zComparable > h4"
      ]
    }
  ],
  "removeSelectors": [
    "#M_M_zmicrodata",
    "#M_M_zItems",
    "#M_M_zErrorTitle",
    "#videoModalBtnDiv",
    "#M_M_zMobileViewDescriptionButton",
    "#M_M_zMiddle",
    "#M_M_zMiddle2",
    "#aToCDesk",
    "#ninjaAddToCart",
    "#M_M_gridOptionsContainer",
    "#M_M_zAToCMobilediv",
    "#M_M_userListButtonContainerMobile",
    "#colorSelect",
    "#M_M_zHighStockContainer",
    "#M_M_zInfo > input",
    "#M_M_zItemGrid p.gMessage.statusLegend",
    "#M_M_zComparable .slick-cloned",
    "#M_M_zComparable .slick-arrow",
    "#M_M_zComparable .slick-dots",
    "#pickupLocationContainer",
    "#M_M_zCashPopup"
  ],
  "pageCleanup": {
    "https://www.ssactivewear.com/p/champion/s600": [
      "div.mz-zoom-window.mz-show-arrows",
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
  "product-gallery": productGalleryParser,
  "product-color-swatches": productColorSwatchesParser,
  "product-order-grid": productOrderGridParser,
  "notice": noticeParser,
  "table-product-specs": tableProductSpecsParser,
  "cards-product": cardsProductParser,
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
