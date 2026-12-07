/* eslint-disable */
/* global WebImporter */

import dropdownNavParser from "./parsers/dropdown-nav.js";
import noticeParser from "./parsers/notice.js";
import accordionFaqParser from "./parsers/accordion-faq.js";
import cleanupTransformer from "./transformers/ssactivewear-cleanup.js";
import sectionsTransformer from "./transformers/ssactivewear-sections.js";
import sidebarFragmentTransformer from "./transformers/ssactivewear-sidebar-fragment.js";

const PAGE_TEMPLATE = {
  "name": "sidebar-long-form",
  "urls": [
    "https://www.ssactivewear.com/about/primeline"
  ],
  "description": "Sidebar page with a long run of text sections, media columns and card rows",
  "blocks": [
    {
      "name": "dropdown-nav",
      "instances": [
        ".leftnav--resource-nav > section > div"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/primeline": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "notice",
      "instances": [
        "div.rm_text-primary div.rm_bg-secondary.rm_rounded-8.rm_text-center.rm_p-9"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/primeline": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-12.rm_text-primary > div.rm_d-flex-column.rm_gap-12 > div:nth-child(1) > div.rm_bg-secondary.rm_rounded-8.rm_text-center.rm_p-9",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-12.rm_text-primary > div.rm_d-flex-column.rm_gap-12 > div:nth-child(2) > div.rm_bg-secondary.rm_rounded-8.rm_text-center.rm_p-9"
        ]
      }
    },
    {
      "name": "accordion-faq",
      "instances": [
        "div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/primeline": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-12.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
        ]
      }
    }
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
      "id": "page-title",
      "name": "page-title",
      "selector": [
        "#res_mod > div > div:first-child:not(.rm_text-primary)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "#res_mod > div > div:first-child:not(.rm_text-primary)"
      ]
    },
    {
      "id": "plain-band",
      "name": "plain-band",
      "selector": [
        "div.rm_text-primary > div:not([class*=\"rm_bg-\"])",
        "#ship_cov > div:not([class*=\"rm_bg-\"])",
        "#res_mod > div.rm_d-flex-column > div:not(.rm_text-primary)"
      ],
      "style": null,
      "blocks": [
        "notice",
        "accordion-faq"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.ssactivewear.com/about/primeline": [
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
  "dropdown-nav": dropdownNavParser,
  "notice": noticeParser,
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
