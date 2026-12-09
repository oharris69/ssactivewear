/* eslint-disable */
/* global WebImporter */

import dropdownNavParser from "./parsers/dropdown-nav.js";
import columnsMediaParser from "./parsers/columns-media.js";
import cardsFeatureParser from "./parsers/cards-feature.js";
import productGalleryParser from "./parsers/product-gallery.js";
import tableProductSpecsParser from "./parsers/table-product-specs.js";
import productColorSwatchesParser from "./parsers/product-color-swatches.js";
import statsParser from "./parsers/stats.js";
import columnsStatsParser from "./parsers/columns-stats.js";
import columnsPricingParser from "./parsers/columns-pricing.js";
import accordionFaqParser from "./parsers/accordion-faq.js";
import embedIframeParser from "./parsers/embed-iframe.js";
import noticeParser from "./parsers/notice.js";
import heroBannerParser from "./parsers/hero-banner.js";
import stepsParser from "./parsers/steps.js";
import zipLookupParser from "./parsers/zip-lookup.js";
import tableComparisonParser from "./parsers/table-comparison.js";
import cardsLogosParser from "./parsers/cards-logos.js";
import cleanupTransformer from "./transformers/ssactivewear-cleanup.js";
import sectionsTransformer from "./transformers/ssactivewear-sections.js";
import sidebarFragmentTransformer from "./transformers/ssactivewear-sidebar-fragment.js";
import pageCorrectionsTransformer from "./transformers/ssactivewear-page-corrections.js";

const PAGE_TEMPLATE = {
  "name": "sidebar-content-page",
  "urls": [
    "https://www.ssactivewear.com/about/business-solutions/fast",
    "https://www.ssactivewear.com/about/business-solutions/zero-touch",
    "https://www.ssactivewear.com/about/privacypolicy",
    "https://www.ssactivewear.com/about/sustainability",
    "https://www.ssactivewear.com/about/sustainability/compliance",
    "https://www.ssactivewear.com/about/sustainability/corporate-responsibility",
    "https://www.ssactivewear.com/about/sustainability/responsible-products",
    "https://www.ssactivewear.com/about/termsofuse",
    "https://www.ssactivewear.com/about/tradeshows",
    "https://www.ssactivewear.com/catalogs",
    "https://www.ssactivewear.com/download/printingtips",
    "https://www.ssactivewear.com/embellishmentsolutions",
    "https://www.ssactivewear.com/helpcenter",
    "https://www.ssactivewear.com/helpcenter/contact-us",
    "https://www.ssactivewear.com/helpcenter/faq",
    "https://www.ssactivewear.com/helpcenter/inventoryreservations",
    "https://www.ssactivewear.com/helpcenter/returns",
    "https://www.ssactivewear.com/helpcenter/shipping",
    "https://www.ssactivewear.com/inforequest",
    "https://www.ssactivewear.com/marketing",
    "https://www.ssactivewear.com/marketing/edi",
    "https://www.ssactivewear.com/marketing/eswatches",
    "https://www.ssactivewear.com/marketing/flyerbuilder",
    "https://www.ssactivewear.com/samples",
    "https://www.ssactivewear.com/welcometossactivewear"
  ],
  "description": "Content page with a left sidebar navigation, a heading banner, and stacked media columns, cards and text sections",
  "blocks": [
    {
      "name": "dropdown-nav",
      "instances": [
        ".leftnav--resource-nav > section > div"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/fast": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/sustainability": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/sustainability/compliance": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/sustainability/corporate-responsibility": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/sustainability/responsible-products": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/termsofuse": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/tradeshows": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/catalogs": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/download/printingtips": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/embellishmentsolutions": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/helpcenter": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/helpcenter/contact-us": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/helpcenter/faq": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/helpcenter/inventoryreservations": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/helpcenter/returns": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/helpcenter/shipping": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/inforequest": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/marketing": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/marketing/edi": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/marketing/eswatches": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/marketing/flyerbuilder": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/samples": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/welcometossactivewear": [
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(1)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(2)",
          "#M_M_zContent > div > div > div.leftnav.rm_pt-0.rm_pe-0.rm_float-none.rm_d-none.rm_d-md-flex.rm_flex-shrink-0.leftnav--resource-nav > section > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "div.rm_row.rm_gx-lg-9.rm_gy-9.rm_gy-lg-0.rm_align-items-stretch",
        "div.rm_grid.rm_gap-8.rm_align-items-center"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/fast": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-11",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(8) > div > div",
          "#schedule-demo"
        ],
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-11",
          "#talk-specialist"
        ],
        "https://www.ssactivewear.com/about/sustainability/corporate-responsibility": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div:nth-child(7)"
        ],
        "https://www.ssactivewear.com/embellishmentsolutions": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-matcha-green > div > div.rm_row.rm_gx-lg-9.rm_gy-9.rm_gy-lg-0.rm_align-items-stretch"
        ],
        "https://www.ssactivewear.com/helpcenter": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(3) > div > div.rm_grid.rm_gap-8.rm_align-items-center"
        ],
        "https://www.ssactivewear.com/helpcenter/shipping": [
          "#ship_cov > div:nth-child(2) > div > div.rm_grid.rm_gap-8.rm_align-items-center"
        ],
        "https://www.ssactivewear.com/marketing/edi": [
          "#talk-specialist"
        ]
      }
    },
    {
      "name": "cards-feature",
      "instances": [
        "div.rm_row.rm_row-cols.rm_row-cols-1.rm_row-cols-md-2.rm_align-content-stretch.rm_mw-xl",
        "div.rm_border-sky-blue div[class=\"rm_gy-6 rm_row rm_row-cols-1\"]"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/fast": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-secondary.rm_border-sky-blue.rm_border-top.rm_border-12.rm_px-7.rm_pb-9.rm_pt-10.rm_p-lg-12 > div > div.rm_grid.rm_gap-7"
        ],
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(7) > div > div.rm_grid.rm_gap-7",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_bg-actions-img.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-poppy-red.rm_gap-8 > div > div.rm_bg-primary.rm_p-8.rm_p-lg-10.rm_d-flex-column.rm_gap-5 > div.rm_gx-9.rm_mt-6"
        ],
        "https://www.ssactivewear.com/about/sustainability/corporate-responsibility": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_bg-primary-solid.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-matcha-green > div > div > div > div > div:nth-child(2)"
        ],
        "https://www.ssactivewear.com/embellishmentsolutions": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-poppy-red.rm_d-flex-column.rm_align-items-center.rm_justify-content-center.rm_bg-actions-img > div > div > div:nth-child(3)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_gap-9 > div"
        ],
        "https://www.ssactivewear.com/helpcenter": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-poppy-red.rm_px-7.rm_pb-9.rm_pt-10.rm_py-lg-14.rm_px-lg-12 > div > div.rm_grid.rm_gap-7"
        ],
        "https://www.ssactivewear.com/marketing": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_row.rm_row-cols.rm_row-cols-1.rm_row-cols-md-2.rm_align-content-stretch.rm_mw-xl.rm_mx-auto.rm_gy-8"
        ],
        "https://www.ssactivewear.com/marketing/edi": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-cobalt.rm_border-sky-blue.rm_border-top.rm_border-12.rm_px-7.rm_pb-9.rm_pt-10.rm_p-lg-12 > div > div.rm_grid.rm_gap-7",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_gap-11.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-matcha-green.rm_px-7.rm_pb-9.rm_pt-10.rm_p-lg-12 > div:nth-child(2)"
        ],
        "https://www.ssactivewear.com/samples": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div:nth-child(1) > div"
        ],
        "https://www.ssactivewear.com/welcometossactivewear": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_d-flex-column.rm_gap-9 > div",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_d-flex-column.rm_bg-secondary.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-sky-blue.rm_gap-8 > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "product-gallery",
      "instances": [
        "div.rm_border-matcha-green > div.rm_position-relative.rm_d-none.rm_d-lg-block",
        "div.rm_bg-how-it-works-img.rm_overflow-hidden"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/fast": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_position-relative.rm_d-none.rm_d-lg-block"
        ],
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_position-relative.rm_d-none.rm_d-lg-block"
        ],
        "https://www.ssactivewear.com/embellishmentsolutions": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_position-relative.rm_d-none.rm_d-lg-block"
        ],
        "https://www.ssactivewear.com/helpcenter/inventoryreservations": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_bg-how-it-works-img.rm_overflow-hidden"
        ]
      }
    },
    {
      "name": "table-product-specs",
      "instances": [],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/fast": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(1)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-lg-12.rm_gap-7.rm_align-items-lg-center.rm_px-7.rm_px-lg-0"
        ],
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(1)"
        ],
        "https://www.ssactivewear.com/embellishmentsolutions": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(1)"
        ],
        "https://www.ssactivewear.com/helpcenter/inventoryreservations": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_border-top.rm_border-12.rm_border-matcha-green > div:nth-child(2) > div > div > div > div:nth-child(2)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_border-top.rm_border-12.rm_border-matcha-green > div:nth-child(2) > div > div > div > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "product-color-swatches",
      "instances": [
        "div.rm_row.rm_row-cols-1.rm_row-cols-md-2.rm_row-cols-lg-3.rm_gy-6",
        "div.rm_row.rm_justify-content-center.rm_mw-lg-75.rm_bullets"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/fast": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(2)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(2)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(3)"
        ],
        "https://www.ssactivewear.com/download/printingtips": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_row.rm_row-cols-1.rm_row-cols-md-2.rm_row-cols-lg-3.rm_gy-6.rm_undefined"
        ],
        "https://www.ssactivewear.com/embellishmentsolutions": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(2)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(3)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(4)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(5)"
        ],
        "https://www.ssactivewear.com/helpcenter": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(1) > div > div"
        ],
        "https://www.ssactivewear.com/helpcenter/shipping": [
          "#ship_cov > div:nth-child(2) > div > div.rm_d-flex-column.rm_gap-8.rm_align-items-center > div.rm_row.rm_justify-content-center.rm_w-100.rm_mw-lg-75.rm_mw-xl-50.rm_bullets"
        ],
        "https://www.ssactivewear.com/marketing/edi": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-11"
        ],
        "https://www.ssactivewear.com/marketing/eswatches": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_row.rm_row-cols-1.rm_row-cols-md-2.rm_row-cols-lg-3.rm_gy-6.rm_undefined"
        ]
      }
    },
    {
      "name": "stats",
      "instances": [
        "div.rm_bg-actions-img.rm_py-9.rm_px-7",
        "div.rm_bg-actions-img.rm_py-9.rm_px-10",
        "div.rm_p-7.rm_p-lg-12.rm_bg-actions-img"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/fast": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(9) > div.rm_bg-actions-img.rm_py-9.rm_px-7"
        ],
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(8)"
        ],
        "https://www.ssactivewear.com/about/sustainability": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-poppy-red.rm_d-flex-column.rm_align-items-center.rm_justify-content-center > div.rm_p-7.rm_p-lg-12.rm_bg-actions-img"
        ],
        "https://www.ssactivewear.com/welcometossactivewear": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-poppy-red.rm_d-flex-column.rm_align-items-center.rm_justify-content-center > div.rm_p-7.rm_p-lg-12.rm_bg-actions-img"
        ]
      }
    },
    {
      "name": "columns-stats",
      "instances": [
        "div.rm_bg-cobalt.rm_border-sky-blue.rm_py-lg-9.rm_pt-8.rm_pb-7"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-cobalt.rm_border-sky-blue.rm_border-top.rm_border-12.rm_py-lg-9.rm_pt-8.rm_pb-7"
        ]
      }
    },
    {
      "name": "columns-pricing",
      "instances": [],
      "pageInstances": {
        "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-cobalt.rm_px-7.rm_pb-9.rm_pt-10.rm_p-lg-12 > div > div.rm_grid.rm_gap-7"
        ]
      }
    },
    {
      "name": "accordion-faq",
      "instances": [
        "div.rm_text-primary > div.rm_my-n9",
        "div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/sustainability/compliance": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9"
        ],
        "https://www.ssactivewear.com/about/sustainability/corporate-responsibility": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9"
        ],
        "https://www.ssactivewear.com/about/sustainability/responsible-products": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9"
        ],
        "https://www.ssactivewear.com/catalogs": [
          "#res_mod > div > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
        ],
        "https://www.ssactivewear.com/embellishmentsolutions": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_my-n9"
        ],
        "https://www.ssactivewear.com/helpcenter": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
        ],
        "https://www.ssactivewear.com/helpcenter/contact-us": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
        ],
        "https://www.ssactivewear.com/helpcenter/inventoryreservations": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9"
        ],
        "https://www.ssactivewear.com/marketing/edi": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_my-n9"
        ],
        "https://www.ssactivewear.com/welcometossactivewear": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9"
        ]
      }
    },
    {
      "name": "embed-iframe",
      "instances": [
        "div.rm_map-wrap"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/about/tradeshows": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_text-primary > div > div > div"
        ],
        "https://www.ssactivewear.com/helpcenter": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(4) > div > div:nth-child(2)"
        ],
        "https://www.ssactivewear.com/helpcenter/contact-us": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_position-relative.rm_z-index-2 > div:nth-child(2) > div > div:nth-child(2)",
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_align-items-center.rm_justify-content-center.rm_text-center.rm_gap-9 > div.rm_map-wrap"
        ],
        "https://www.ssactivewear.com/inforequest": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div > div"
        ]
      }
    },
    {
      "name": "notice",
      "instances": [
        "div.rm_bg-secondary.rm_rounded-8.rm_text-center.rm_mt-n7"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/catalogs": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_bg-secondary.rm_px-10.rm_px-md-8.rm_px-lg-10.rm_px-xl-11.rm_px-xxl-12.rm_py-6.rm_py-md-9.rm_rounded-8.rm_text-center.rm_mt-n7"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        "div.rm_bg-help-img.rm_border-sky-blue.rm_d-flex-column"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/helpcenter/contact-us": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-help-img.rm_border-top.rm_border-12.rm_border-sky-blue.rm_d-flex-column.rm_align-items-center.rm_justify-content-center"
        ]
      }
    },
    {
      "name": "steps",
      "instances": [],
      "pageInstances": {
        "https://www.ssactivewear.com/helpcenter/inventoryreservations": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_border-top.rm_border-12.rm_border-matcha-green > div:nth-child(2) > div > div > div > div:nth-child(1)"
        ],
        "https://www.ssactivewear.com/marketing/edi": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-lg-12.rm_gap-7.rm_align-items-lg-center.rm_px-7.rm_px-lg-0"
        ]
      }
    },
    {
      "name": "zip-lookup",
      "instances": [
        "#ship_cov div.rm_bg-quaternary.rm_rounded-6"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/helpcenter/shipping": [
          "#ship_cov > div.rm_border-top.rm_border-12.rm_border-poppy-red > div > div > div.rm_bg-quaternary.rm_rounded-6"
        ]
      }
    },
    {
      "name": "table-comparison",
      "instances": [
        "div.rm_border-poppy-red.rm_d-flex-column > div > div.rm_d-none.rm_d-lg-block"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/marketing/edi": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_pt-10.rm_pb-9.rm_px-7.rm_pt-lg-12.rm_pb-lg-9.rm_px-lg-0.rm_border-top.rm_border-12.rm_border-poppy-red.rm_d-flex-column.rm_align-items-center.rm_justify-content-center > div > div.rm_d-none.rm_d-lg-block"
        ]
      }
    },
    {
      "name": "cards-logos",
      "instances": [
        "div.rm_s2-cnt div.rm_row.rm_row-cols-2.rm_row-cols-md-3.rm_row-cols-lg-4"
      ],
      "pageInstances": {
        "https://www.ssactivewear.com/welcometossactivewear": [
          "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_s2-cnt.rm_px-7.rm_py-11.rm_p-md-14.rm_position-relative.rm_overflow-hidden.rm_bg-cobalt.rm_text-white > div > div.rm_row.rm_row-cols-2.rm_row-cols-md-3.rm_row-cols-lg-4.rm_gx-7.rm_gy-7"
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
      "id": "dark-band",
      "name": "dark-band",
      "selector": [
        "div.rm_text-primary > div.rm_bg-primary-solid",
        "#ship_cov > div.rm_bg-primary-solid"
      ],
      "style": "dark",
      "blocks": [
        "cards-feature",
        "stats",
        "accordion-faq"
      ],
      "defaultContent": []
    },
    {
      "id": "slate-band",
      "name": "slate-band",
      "selector": [
        "div.rm_text-primary > div.rm_bg-quaternary",
        "#ship_cov > div.rm_bg-quaternary"
      ],
      "style": "slate",
      "blocks": [
        "product-gallery",
        "table-product-specs",
        "product-color-swatches",
        "columns-media"
      ],
      "defaultContent": []
    },
    {
      "id": "cobalt-band",
      "name": "cobalt-band",
      "selector": [
        "div.rm_text-primary > div.rm_bg-cobalt",
        "#ship_cov > div.rm_bg-cobalt"
      ],
      "style": "cobalt",
      "blocks": [
        "columns-stats",
        "columns-pricing",
        "cards-feature",
        "columns-media",
        "cards-logos"
      ],
      "defaultContent": []
    },
    {
      "id": "light-band",
      "name": "light-band",
      "selector": [
        "div.rm_text-primary > div.rm_bg-secondary",
        "#ship_cov > div.rm_bg-secondary"
      ],
      "style": "light",
      "blocks": [
        "cards-feature",
        "product-color-swatches"
      ],
      "defaultContent": []
    },
    {
      "id": "image-band",
      "name": "image-band",
      "selector": [
        "div.rm_text-primary > div.rm_bg-actions-img",
        "#ship_cov > div.rm_bg-actions-img"
      ],
      "style": "dark",
      "blocks": [
        "cards-feature",
        "stats"
      ],
      "defaultContent": []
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
        "columns-media",
        "accordion-faq",
        "embed-iframe",
        "notice",
        "hero-banner",
        "steps",
        "zip-lookup",
        "table-comparison",
        "table-product-specs",
        "product-color-swatches",
        "stats"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.ssactivewear.com/about/business-solutions/fast": [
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
    "https://www.ssactivewear.com/about/business-solutions/zero-touch": [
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
    "https://www.ssactivewear.com/about/privacypolicy": [
      "#onetrust-banner-sdk",
      "#be-frame",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ],
    "https://www.ssactivewear.com/about/sustainability": [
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
    "https://www.ssactivewear.com/about/sustainability/compliance": [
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
    "https://www.ssactivewear.com/about/sustainability/corporate-responsibility": [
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
    "https://www.ssactivewear.com/about/sustainability/responsible-products": [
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
    "https://www.ssactivewear.com/about/termsofuse": [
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
    "https://www.ssactivewear.com/about/tradeshows": [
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
    "https://www.ssactivewear.com/catalogs": [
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
    "https://www.ssactivewear.com/download/printingtips": [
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
    "https://www.ssactivewear.com/embellishmentsolutions": [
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
    "https://www.ssactivewear.com/helpcenter": [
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
    "https://www.ssactivewear.com/helpcenter/contact-us": [
      "div.gm-style > div:nth-child(3)",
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
    "https://www.ssactivewear.com/helpcenter/faq": [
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
    "https://www.ssactivewear.com/helpcenter/inventoryreservations": [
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
    "https://www.ssactivewear.com/helpcenter/returns": [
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
    "https://www.ssactivewear.com/helpcenter/shipping": [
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
    "https://www.ssactivewear.com/inforequest": [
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
    "https://www.ssactivewear.com/marketing": [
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
    "https://www.ssactivewear.com/marketing/edi": [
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
    "https://www.ssactivewear.com/marketing/eswatches": [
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
    "https://www.ssactivewear.com/marketing/flyerbuilder": [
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
    "https://www.ssactivewear.com/samples": [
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
    "https://www.ssactivewear.com/welcometossactivewear": [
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
  "columns-media": columnsMediaParser,
  "cards-feature": cardsFeatureParser,
  "product-gallery": productGalleryParser,
  "table-product-specs": tableProductSpecsParser,
  "product-color-swatches": productColorSwatchesParser,
  "stats": statsParser,
  "columns-stats": columnsStatsParser,
  "columns-pricing": columnsPricingParser,
  "accordion-faq": accordionFaqParser,
  "embed-iframe": embedIframeParser,
  "notice": noticeParser,
  "hero-banner": heroBannerParser,
  "steps": stepsParser,
  "zip-lookup": zipLookupParser,
  "table-comparison": tableComparisonParser,
  "cards-logos": cardsLogosParser,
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
    const path = WebImporter.FileUtils.sanitizePath(`${localePrefix}${rawPath === '' ? '/index' : rawPath}`);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
