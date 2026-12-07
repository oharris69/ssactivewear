/* eslint-disable */
/* global WebImporter */

import productListingParser from "./parsers/product-listing.js";
import categoryBannerParser from "./parsers/category-banner.js";
import accordionFaqParser from "./parsers/accordion-faq.js";
import columnsMediaParser from "./parsers/columns-media.js";
import cardsFeatureParser from "./parsers/cards-feature.js";
import stepsParser from "./parsers/steps.js";
import embedIframeParser from "./parsers/embed-iframe.js";
import cleanupTransformer from "./transformers/ssactivewear-cleanup.js";
import sectionsTransformer from "./transformers/ssactivewear-sections.js";
import sidebarFragmentTransformer from "./transformers/ssactivewear-sidebar-fragment.js";

const PAGE_TEMPLATE = {
  "name": "product-listing",
  "urls": [
    "https://www.ssactivewear.com/ps/47_brand",
    "https://www.ssactivewear.com/ps/accessories",
    "https://www.ssactivewear.com/ps/accessories-aprons",
    "https://www.ssactivewear.com/ps/accessories-bags",
    "https://www.ssactivewear.com/ps/accessories-bags-backpacks",
    "https://www.ssactivewear.com/ps/accessories-bags-drawstring",
    "https://www.ssactivewear.com/ps/accessories-bags-duffels",
    "https://www.ssactivewear.com/ps/accessories-bags-other",
    "https://www.ssactivewear.com/ps/accessories-bags-totes",
    "https://www.ssactivewear.com/ps/accessories-bibs",
    "https://www.ssactivewear.com/ps/accessories-blankets",
    "https://www.ssactivewear.com/ps/accessories-other",
    "https://www.ssactivewear.com/ps/accessories-scarves_gloves",
    "https://www.ssactivewear.com/ps/accessories-socks",
    "https://www.ssactivewear.com/ps/accessories-towels",
    "https://www.ssactivewear.com/ps/adams_headwear",
    "https://www.ssactivewear.com/ps/adidas",
    "https://www.ssactivewear.com/ps/alleson_athletic",
    "https://www.ssactivewear.com/ps/allpro",
    "https://www.ssactivewear.com/ps/alpine_fleece",
    "https://www.ssactivewear.com/ps/american_apparel",
    "https://www.ssactivewear.com/ps/anetik",
    "https://www.ssactivewear.com/ps/artisan_collection_by_reprime",
    "https://www.ssactivewear.com/ps/atlantis_headwear",
    "https://www.ssactivewear.com/ps/augusta_sportswear",
    "https://www.ssactivewear.com/ps/authentic_pigment",
    "https://www.ssactivewear.com/ps/badger",
    "https://www.ssactivewear.com/ps/bottoms",
    "https://www.ssactivewear.com/ps/bottoms-activewear",
    "https://www.ssactivewear.com/ps/bottoms-coveralls",
    "https://www.ssactivewear.com/ps/bottoms-loungewear",
    "https://www.ssactivewear.com/ps/bottoms-pants",
    "https://www.ssactivewear.com/ps/bottoms-shorts",
    "https://www.ssactivewear.com/ps/bottoms-sweatpants",
    "https://www.ssactivewear.com/ps/chefwear",
    "https://www.ssactivewear.com/ps/dresses",
    "https://www.ssactivewear.com/ps/exclusive_brands",
    "https://www.ssactivewear.com/ps/headwear",
    "https://www.ssactivewear.com/ps/headwear-beanies",
    "https://www.ssactivewear.com/ps/headwear-bucket",
    "https://www.ssactivewear.com/ps/headwear-hats",
    "https://www.ssactivewear.com/ps/headwear-hats-adjustable_hats",
    "https://www.ssactivewear.com/ps/headwear-hats-fitted_hats",
    "https://www.ssactivewear.com/ps/headwear-hats-five_panel",
    "https://www.ssactivewear.com/ps/headwear-hats-six_panel",
    "https://www.ssactivewear.com/ps/headwear-hats-structured",
    "https://www.ssactivewear.com/ps/headwear-hats-unstructured",
    "https://www.ssactivewear.com/ps/headwear-visor",
    "https://www.ssactivewear.com/ps/headwear-workwear",
    "https://www.ssactivewear.com/ps/infants",
    "https://www.ssactivewear.com/ps/ladies",
    "https://www.ssactivewear.com/ps/ladies-bottoms",
    "https://www.ssactivewear.com/ps/ladies-tops",
    "https://www.ssactivewear.com/ps/mens",
    "https://www.ssactivewear.com/ps/mens-bottoms",
    "https://www.ssactivewear.com/ps/mens-tops",
    "https://www.ssactivewear.com/ps/new",
    "https://www.ssactivewear.com/ps/ninja_transfers",
    "https://www.ssactivewear.com/ps/outerwear",
    "https://www.ssactivewear.com/ps/outerwear-fleece-jackets",
    "https://www.ssactivewear.com/ps/outerwear-jackets",
    "https://www.ssactivewear.com/ps/outerwear-jackets-rain_coats",
    "https://www.ssactivewear.com/ps/outerwear-jackets-shirt_jacket",
    "https://www.ssactivewear.com/ps/outerwear-jackets-windbreakers",
    "https://www.ssactivewear.com/ps/outerwear-jackets-workwear",
    "https://www.ssactivewear.com/ps/outerwear-vests",
    "https://www.ssactivewear.com/ps/personal_protection",
    "https://www.ssactivewear.com/ps/responsible_products",
    "https://www.ssactivewear.com/ps/scrubs",
    "https://www.ssactivewear.com/ps/ss_brands",
    "https://www.ssactivewear.com/ps/toddlers",
    "https://www.ssactivewear.com/ps/tops",
    "https://www.ssactivewear.com/ps/tops-activewear",
    "https://www.ssactivewear.com/ps/tops-polos_knits",
    "https://www.ssactivewear.com/ps/tops-polos_knits-polos",
    "https://www.ssactivewear.com/ps/tops-polos_knits-quarter_zip",
    "https://www.ssactivewear.com/ps/tops-polos_knits-sweaters",
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece",
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece-crewneck",
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece-hooded",
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece-zips",
    "https://www.ssactivewear.com/ps/tops-t_shirts",
    "https://www.ssactivewear.com/ps/tops-t_shirts-longsleeve",
    "https://www.ssactivewear.com/ps/tops-t_shirts-shortsleeve",
    "https://www.ssactivewear.com/ps/tops-t_shirts-tanktops",
    "https://www.ssactivewear.com/ps/tops-wovens",
    "https://www.ssactivewear.com/ps/tops-wovens-dressshirts",
    "https://www.ssactivewear.com/ps/tops-wovens-fishingshirts",
    "https://www.ssactivewear.com/ps/uv_protection",
    "https://www.ssactivewear.com/ps/youth",
    "https://www.ssactivewear.com/ps/youth-bottoms",
    "https://www.ssactivewear.com/ps/youth-tops"
  ],
  "description": "Category listing page: centered heading, intro text and a product grid",
  "blocks": [
    {
      "name": "product-listing",
      "instances": [
        "#M_M_zProducts"
      ]
    },
    {
      "name": "category-banner",
      "instances": [
        "#M_M_zBanner div.rm_hdr-bnr"
      ]
    },
    {
      "name": "accordion-faq",
      "instances": [
        "div.right #M_M_zFooter #res_mod > div.rm_row"
      ]
    },
    {
      "name": "columns-media",
      "instances": [
        "#M_M_zBanner #res_mod > div.rm_px-7 > div.rm_row.rm_align-items-center",
        "#M_M_zBanner #res_mod > div.rm_bg-primary-solid div.rm_row.rm_align-items-center"
      ]
    },
    {
      "name": "cards-feature",
      "instances": [
        "#M_M_zBanner #res_mod > div.rm_bg-secondary.rm_border-sky-blue div.rm_gy-6.rm_row"
      ]
    },
    {
      "name": "steps",
      "instances": [
        "#M_M_zBanner #res_mod div.rm_border-matcha-green"
      ]
    },
    {
      "name": "embed-iframe",
      "instances": [
        "#M_M_zBanner #res_mod > div.rm_d-flex.rm_flex-column.rm_flex-lg-row"
      ]
    }
  ],
  "sections": [
    {
      "id": "breadcrumb",
      "selector": [
        "#M_M_zBread"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        "#M_M_zBread"
      ]
    },
    {
      "id": "listing-title",
      "selector": [
        "#M_M_zTitle"
      ],
      "style": "listing-title",
      "blocks": [],
      "defaultContent": [
        "#M_M_zTitle"
      ]
    },
    {
      "id": "brand-intro",
      "selector": [
        "#M_M_zBanner #res_mod > div.rm_pt-9",
        "#M_M_zBanner #res_mod > div.rm_py-6",
        "#__responsibleproducts"
      ],
      "style": "light",
      "blocks": [],
      "defaultContent": [
        "#M_M_zBanner #res_mod > div.rm_pt-9",
        "#M_M_zBanner #res_mod > div.rm_py-6",
        "#__responsibleproducts"
      ]
    },
    {
      "id": "category-banner",
      "selector": [
        "#M_M_zBanner #res_mod.rm_py-6"
      ],
      "style": null,
      "blocks": [
        "category-banner"
      ]
    },
    {
      "id": "media-band",
      "selector": [
        "#M_M_zBanner #res_mod > div.rm_px-7"
      ],
      "style": null,
      "blocks": [
        "columns-media"
      ]
    },
    {
      "id": "light-band",
      "selector": [
        "#M_M_zBanner #res_mod > div.rm_bg-secondary.rm_border-top"
      ],
      "style": "light",
      "blocks": [
        "cards-feature"
      ]
    },
    {
      "id": "dark-band",
      "selector": [
        "#M_M_zBanner #res_mod > div.rm_bg-primary-solid"
      ],
      "style": "dark",
      "blocks": [
        "columns-media"
      ]
    },
    {
      "id": "steps-band",
      "selector": [
        "#M_M_zBanner #res_mod > div.rm_px-0"
      ],
      "style": null,
      "blocks": [
        "steps"
      ]
    },
    {
      "id": "video-band",
      "selector": [
        "#M_M_zBanner #res_mod > div.rm_d-flex.rm_flex-column.rm_flex-lg-row"
      ],
      "style": null,
      "blocks": [
        "embed-iframe"
      ]
    },
    {
      "id": "product-grid",
      "selector": [
        "#M_M_zProducts"
      ],
      "style": null,
      "blocks": [
        "product-listing"
      ]
    },
    {
      "id": "faq",
      "selector": [
        "div.right #M_M_zFooter"
      ],
      "style": null,
      "blocks": [
        "accordion-faq"
      ]
    }
  ],
  "removeSelectors": [
    "#M_M_zmicrodata",
    "#M_M_zSearchReplacementMsg",
    "#M_M_zItems",
    "#M_M_zSerp",
    "#M_M_zLeft",
    "div.gRefineSort",
    "#M_M_zFilters",
    "#M_M_zSelections",
    "a[href*=\"ps_LoadMore\"]",
    "a[href*=\"scrollToTop\"]",
    "#M_M_zBanner img.hideMobile",
    "#M_M_zBanner img.hideDesktop"
  ],
  "pageCleanup": {
    "https://www.ssactivewear.com/ps/47_brand": [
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
    "https://www.ssactivewear.com/ps/accessories": [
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
    "https://www.ssactivewear.com/ps/accessories-aprons": [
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
    "https://www.ssactivewear.com/ps/accessories-bags": [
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
    "https://www.ssactivewear.com/ps/accessories-bags-backpacks": [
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
    "https://www.ssactivewear.com/ps/accessories-bags-drawstring": [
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
    "https://www.ssactivewear.com/ps/accessories-bags-duffels": [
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
    "https://www.ssactivewear.com/ps/accessories-bags-other": [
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
    "https://www.ssactivewear.com/ps/accessories-bags-totes": [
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
    "https://www.ssactivewear.com/ps/accessories-bibs": [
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
    "https://www.ssactivewear.com/ps/accessories-blankets": [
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
    "https://www.ssactivewear.com/ps/accessories-other": [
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
    "https://www.ssactivewear.com/ps/accessories-scarves_gloves": [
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
    "https://www.ssactivewear.com/ps/accessories-socks": [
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
    "https://www.ssactivewear.com/ps/accessories-towels": [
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
    "https://www.ssactivewear.com/ps/adams_headwear": [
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
    "https://www.ssactivewear.com/ps/adidas": [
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
    "https://www.ssactivewear.com/ps/alleson_athletic": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ],
    "https://www.ssactivewear.com/ps/allpro": [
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
    "https://www.ssactivewear.com/ps/alpine_fleece": [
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
    "https://www.ssactivewear.com/ps/american_apparel": [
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
    "https://www.ssactivewear.com/ps/anetik": [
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
    "https://www.ssactivewear.com/ps/artisan_collection_by_reprime": [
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
    "https://www.ssactivewear.com/ps/atlantis_headwear": [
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
    "https://www.ssactivewear.com/ps/augusta_sportswear": [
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
    "https://www.ssactivewear.com/ps/authentic_pigment": [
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
    "https://www.ssactivewear.com/ps/badger": [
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
    "https://www.ssactivewear.com/ps/bottoms": [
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
    "https://www.ssactivewear.com/ps/bottoms-activewear": [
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
    "https://www.ssactivewear.com/ps/bottoms-coveralls": [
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
    "https://www.ssactivewear.com/ps/bottoms-loungewear": [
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
    "https://www.ssactivewear.com/ps/bottoms-pants": [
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
    "https://www.ssactivewear.com/ps/bottoms-shorts": [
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
    "https://www.ssactivewear.com/ps/bottoms-sweatpants": [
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
    "https://www.ssactivewear.com/ps/chefwear": [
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
    "https://www.ssactivewear.com/ps/dresses": [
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
    "https://www.ssactivewear.com/ps/exclusive_brands": [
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
    "https://www.ssactivewear.com/ps/headwear": [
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
    "https://www.ssactivewear.com/ps/headwear-beanies": [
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
    "https://www.ssactivewear.com/ps/headwear-bucket": [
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
    "https://www.ssactivewear.com/ps/headwear-hats": [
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
    "https://www.ssactivewear.com/ps/headwear-hats-adjustable_hats": [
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
    "https://www.ssactivewear.com/ps/headwear-hats-fitted_hats": [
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
    "https://www.ssactivewear.com/ps/headwear-hats-five_panel": [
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
    "https://www.ssactivewear.com/ps/headwear-hats-six_panel": [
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
    "https://www.ssactivewear.com/ps/headwear-hats-structured": [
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
    "https://www.ssactivewear.com/ps/headwear-hats-unstructured": [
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
    "https://www.ssactivewear.com/ps/headwear-visor": [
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
    "https://www.ssactivewear.com/ps/headwear-workwear": [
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
    "https://www.ssactivewear.com/ps/infants": [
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
    "https://www.ssactivewear.com/ps/ladies": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ],
    "https://www.ssactivewear.com/ps/ladies-bottoms": [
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
    "https://www.ssactivewear.com/ps/ladies-tops": [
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
    "https://www.ssactivewear.com/ps/mens": [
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
    "https://www.ssactivewear.com/ps/mens-bottoms": [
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
    "https://www.ssactivewear.com/ps/mens-tops": [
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
    "https://www.ssactivewear.com/ps/new": [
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
    "https://www.ssactivewear.com/ps/ninja_transfers": [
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
    "https://www.ssactivewear.com/ps/outerwear": [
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
    "https://www.ssactivewear.com/ps/outerwear-fleece-jackets": [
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
    "https://www.ssactivewear.com/ps/outerwear-jackets": [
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
    "https://www.ssactivewear.com/ps/outerwear-jackets-rain_coats": [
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
    "https://www.ssactivewear.com/ps/outerwear-jackets-shirt_jacket": [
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
    "https://www.ssactivewear.com/ps/outerwear-jackets-windbreakers": [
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
    "https://www.ssactivewear.com/ps/outerwear-jackets-workwear": [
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
    "https://www.ssactivewear.com/ps/outerwear-vests": [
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
    "https://www.ssactivewear.com/ps/personal_protection": [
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
    "https://www.ssactivewear.com/ps/responsible_products": [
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
    "https://www.ssactivewear.com/ps/scrubs": [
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
    "https://www.ssactivewear.com/ps/ss_brands": [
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
    "https://www.ssactivewear.com/ps/toddlers": [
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
    "https://www.ssactivewear.com/ps/tops": [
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
    "https://www.ssactivewear.com/ps/tops-activewear": [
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
    "https://www.ssactivewear.com/ps/tops-polos_knits": [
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
    "https://www.ssactivewear.com/ps/tops-polos_knits-polos": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#be-frame",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable",
      "div.rm_position-absolute.rm_inset-0"
    ],
    "https://www.ssactivewear.com/ps/tops-polos_knits-quarter_zip": [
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
    "https://www.ssactivewear.com/ps/tops-polos_knits-sweaters": [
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
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#be-frame",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable",
      "div.rm_position-absolute.rm_inset-0"
    ],
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece-crewneck": [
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
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece-hooded": [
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
    "https://www.ssactivewear.com/ps/tops-sweatshirts_fleece-zips": [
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
    "https://www.ssactivewear.com/ps/tops-t_shirts": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#be-frame",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable",
      "div.rm_position-absolute.rm_inset-0"
    ],
    "https://www.ssactivewear.com/ps/tops-t_shirts-longsleeve": [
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
    "https://www.ssactivewear.com/ps/tops-t_shirts-shortsleeve": [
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
    "https://www.ssactivewear.com/ps/tops-t_shirts-tanktops": [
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
    "https://www.ssactivewear.com/ps/tops-wovens": [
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
    "https://www.ssactivewear.com/ps/tops-wovens-dressshirts": [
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
    "https://www.ssactivewear.com/ps/tops-wovens-fishingshirts": [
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
    "https://www.ssactivewear.com/ps/uv_protection": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ],
    "https://www.ssactivewear.com/ps/youth": [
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
    "https://www.ssactivewear.com/ps/youth-bottoms": [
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
    "https://www.ssactivewear.com/ps/youth-tops": [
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
  "product-listing": productListingParser,
  "category-banner": categoryBannerParser,
  "accordion-faq": accordionFaqParser,
  "columns-media": columnsMediaParser,
  "cards-feature": cardsFeatureParser,
  "steps": stepsParser,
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
