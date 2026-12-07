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
  "name": "product-detail",
  "urls": [
    "https://www.ssactivewear.com/p/47_brand/4700",
    "https://www.ssactivewear.com/p/adams_headwear/xp101",
    "https://www.ssactivewear.com/p/adidas/a2002",
    "https://www.ssactivewear.com/p/adidas/a2017",
    "https://www.ssactivewear.com/p/adidas/a2021",
    "https://www.ssactivewear.com/p/adidas/a231",
    "https://www.ssactivewear.com/p/adidas/a520",
    "https://www.ssactivewear.com/p/adidas/a521",
    "https://www.ssactivewear.com/p/adidas/a588",
    "https://www.ssactivewear.com/p/adidas/a591",
    "https://www.ssactivewear.com/p/adidas/a594",
    "https://www.ssactivewear.com/p/adidas/a721",
    "https://www.ssactivewear.com/p/adidas/ab603",
    "https://www.ssactivewear.com/p/adidas/ah610",
    "https://www.ssactivewear.com/p/adidas/at204",
    "https://www.ssactivewear.com/p/adidas/at215",
    "https://www.ssactivewear.com/p/adidas/at218",
    "https://www.ssactivewear.com/p/adidas/at220",
    "https://www.ssactivewear.com/p/adidas/at300",
    "https://www.ssactivewear.com/p/adidas/at302",
    "https://www.ssactivewear.com/p/adidas/at400",
    "https://www.ssactivewear.com/p/adidas/at603",
    "https://www.ssactivewear.com/p/alleson_athletic/2266",
    "https://www.ssactivewear.com/p/alleson_athletic/2976",
    "https://www.ssactivewear.com/p/alleson_athletic/532cjy",
    "https://www.ssactivewear.com/p/alleson_athletic/560r",
    "https://www.ssactivewear.com/p/alleson_athletic/605p",
    "https://www.ssactivewear.com/p/american_apparel/br2101",
    "https://www.ssactivewear.com/p/anetik/mplprs0",
    "https://www.ssactivewear.com/p/anetik/wsbrzh0",
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp023",
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp102",
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp131",
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp657",
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp664",
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp998",
    "https://www.ssactivewear.com/p/atlantis_headwear/sand",
    "https://www.ssactivewear.com/p/augusta_sportswear/4396",
    "https://www.ssactivewear.com/p/augusta_sportswear/600",
    "https://www.ssactivewear.com/p/augusta_sportswear/6206",
    "https://www.ssactivewear.com/p/badger/1215",
    "https://www.ssactivewear.com/p/badger/1216",
    "https://www.ssactivewear.com/p/badger/4160",
    "https://www.ssactivewear.com/p/badger/4181",
    "https://www.ssactivewear.com/p/badger/7925",
    "https://www.ssactivewear.com/p/bayside/ba750",
    "https://www.ssactivewear.com/p/bayside/x3825",
    "https://www.ssactivewear.com/p/bella/100b",
    "https://www.ssactivewear.com/p/boxercraft/bw6503",
    "https://www.ssactivewear.com/p/boxercraft/by6504",
    "https://www.ssactivewear.com/p/bulwark/ced2",
    "https://www.ssactivewear.com/p/bulwark/ced2t",
    "https://www.ssactivewear.com/p/bulwark/clb3",
    "https://www.ssactivewear.com/p/c2_sport/5104",
    "https://www.ssactivewear.com/p/c2_sport/5200",
    "https://www.ssactivewear.com/p/carmel_towel_company/c1118m",
    "https://www.ssactivewear.com/p/carmel_towel_company/c1518mgh",
    "https://www.ssactivewear.com/p/carmel_towel_company/c3560",
    "https://www.ssactivewear.com/p/champion/ch1000",
    "https://www.ssactivewear.com/p/champion/p930",
    "https://www.ssactivewear.com/p/chef_designs/0427",
    "https://www.ssactivewear.com/p/chef_designs/5010",
    "https://www.ssactivewear.com/p/code_five/4329",
    "https://www.ssactivewear.com/p/colortone/3300",
    "https://www.ssactivewear.com/p/colortone/9333",
    "https://www.ssactivewear.com/p/columbia/211390",
    "https://www.ssactivewear.com/p/columbia/212466",
    "https://www.ssactivewear.com/p/columbia/212471",
    "https://www.ssactivewear.com/p/columbia/212484",
    "https://www.ssactivewear.com/p/comfort_colors/6014",
    "https://www.ssactivewear.com/p/core365/78181",
    "https://www.ssactivewear.com/p/core365/78190",
    "https://www.ssactivewear.com/p/core365/78192",
    "https://www.ssactivewear.com/p/core365/88190t",
    "https://www.ssactivewear.com/p/core365/88205",
    "https://www.ssactivewear.com/p/core365/ce112",
    "https://www.ssactivewear.com/p/core365/ce520w",
    "https://www.ssactivewear.com/p/core365/ce710",
    "https://www.ssactivewear.com/p/core365/ce808",
    "https://www.ssactivewear.com/p/devon_jones/d620w",
    "https://www.ssactivewear.com/p/devon_jones/dg150",
    "https://www.ssactivewear.com/p/dickies/p874",
    "https://www.ssactivewear.com/p/doggie_skins/3905",
    "https://www.ssactivewear.com/p/dri_duck/1500",
    "https://www.ssactivewear.com/p/dri_duck/3562",
    "https://www.ssactivewear.com/p/dri_duck/5090",
    "https://www.ssactivewear.com/p/flexfit/6597",
    "https://www.ssactivewear.com/p/hanes/5286",
    "https://www.ssactivewear.com/p/hanes/5586",
    "https://www.ssactivewear.com/p/hanes/f170",
    "https://www.ssactivewear.com/p/hanes/p360",
    "https://www.ssactivewear.com/p/hanes/p480",
    "https://www.ssactivewear.com/p/harriton/m585",
    "https://www.ssactivewear.com/p/huk/h130099",
    "https://www.ssactivewear.com/p/huk/h150183",
    "https://www.ssactivewear.com/p/huk/h150184",
    "https://www.ssactivewear.com/p/imperial/5055",
    "https://www.ssactivewear.com/p/independent_trading_co/exp25ph",
    "https://www.ssactivewear.com/p/independent_trading_co/exp54lwz",
    "https://www.ssactivewear.com/p/independent_trading_co/exp64crp",
    "https://www.ssactivewear.com/p/independent_trading_co/exp99cnb",
    "https://www.ssactivewear.com/p/independent_trading_co/ss4001yz",
    "https://www.ssactivewear.com/p/independent_trading_co/ss4600qz",
    "https://www.ssactivewear.com/p/kishigo/15191520",
    "https://www.ssactivewear.com/p/kishigo/15801581",
    "https://www.ssactivewear.com/p/kishigo/28102813",
    "https://www.ssactivewear.com/p/kishigo/2828",
    "https://www.ssactivewear.com/p/kishigo/28732874",
    "https://www.ssactivewear.com/p/lat_sportswear/6925",
    "https://www.ssactivewear.com/p/lat_sportswear/6935",
    "https://www.ssactivewear.com/p/liberty_bags/8882",
    "https://www.ssactivewear.com/p/liberty_bags/psb1118",
    "https://www.ssactivewear.com/p/liberty_bags/psb5060st",
    "https://www.ssactivewear.com/p/marmot/m12402",
    "https://www.ssactivewear.com/p/marmot/m16251",
    "https://www.ssactivewear.com/p/marmot/m16756",
    "https://www.ssactivewear.com/p/meret/m10118tbs",
    "https://www.ssactivewear.com/p/mv_sport/496",
    "https://www.ssactivewear.com/p/nautica/n17174",
    "https://www.ssactivewear.com/p/nautica/n17789",
    "https://www.ssactivewear.com/p/next_level/6410",
    "https://www.ssactivewear.com/p/north_end/ne430",
    "https://www.ssactivewear.com/p/oakley/921055odm",
    "https://www.ssactivewear.com/p/q_tees/q2115",
    "https://www.ssactivewear.com/p/q_tees/q4350",
    "https://www.ssactivewear.com/p/rabbit_skins/1014",
    "https://www.ssactivewear.com/p/rabbit_skins/3037",
    "https://www.ssactivewear.com/p/richardson/110",
    "https://www.ssactivewear.com/p/richardson/112",
    "https://www.ssactivewear.com/p/richardson/112y",
    "https://www.ssactivewear.com/p/richardson/172",
    "https://www.ssactivewear.com/p/richardson/336",
    "https://www.ssactivewear.com/p/richardson/511",
    "https://www.ssactivewear.com/p/richardson/930",
    "https://www.ssactivewear.com/p/shaka_wear/shgd",
    "https://www.ssactivewear.com/p/shaka_wear/shgmc",
    "https://www.ssactivewear.com/p/team_365/tt11y",
    "https://www.ssactivewear.com/p/team_365/tt90w",
    "https://www.ssactivewear.com/p/tri_dri/td042",
    "https://www.ssactivewear.com/p/tri_dri/td049",
    "https://www.ssactivewear.com/p/weatherproof/207359",
    "https://www.ssactivewear.com/p/yp_classics/1501p",
    "https://www.ssactivewear.com/p/yp_classics/5789m"
  ],
  "description": "Product detail page: image gallery, colour swatches, order grid, tabs with description and specs table, and related product cards",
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
  "pageCleanup": {
    "https://www.ssactivewear.com/p/47_brand/4700": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adams_headwear/xp101": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a2002": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a2017": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a2021": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a231": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a520": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a521": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a588": [
      "div.mz-zoom-window.mz-show-arrows",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#popupHeading",
      "#modalOverlay",
      "#modalPopupBody",
      "#modalPopupBodyNonreturnable"
    ],
    "https://www.ssactivewear.com/p/adidas/a591": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a594": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/a721": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/ab603": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/ah610": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at204": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at215": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at218": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at220": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at300": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at302": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at400": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/adidas/at603": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/alleson_athletic/2266": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/alleson_athletic/2976": [
      "div.mz-zoom-window",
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
    "https://www.ssactivewear.com/p/alleson_athletic/532cjy": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/alleson_athletic/560r": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/alleson_athletic/605p": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/american_apparel/br2101": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/anetik/mplprs0": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/anetik/wsbrzh0": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp023": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp102": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp131": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp657": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp664": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/artisan_collection_by_reprime/rp998": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/atlantis_headwear/sand": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/augusta_sportswear/4396": [
      "div.mz-zoom-window",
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
    "https://www.ssactivewear.com/p/augusta_sportswear/600": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/augusta_sportswear/6206": [
      "div.mz-zoom-window",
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
    "https://www.ssactivewear.com/p/badger/1215": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/badger/1216": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/badger/4160": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/badger/4181": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/badger/7925": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/bayside/ba750": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/bayside/x3825": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/bella/100b": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/boxercraft/bw6503": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/boxercraft/by6504": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/bulwark/ced2": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/bulwark/ced2t": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/bulwark/clb3": [
      "div.mz-zoom-window",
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
    "https://www.ssactivewear.com/p/c2_sport/5104": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/c2_sport/5200": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/carmel_towel_company/c1118m": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/carmel_towel_company/c1518mgh": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/carmel_towel_company/c3560": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/champion/ch1000": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/champion/p930": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/chef_designs/0427": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/chef_designs/5010": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/code_five/4329": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/colortone/3300": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/colortone/9333": [
      "div.mz-zoom-window",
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
    "https://www.ssactivewear.com/p/columbia/211390": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/columbia/212466": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/columbia/212471": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/columbia/212484": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/comfort_colors/6014": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/78181": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/78190": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/78192": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/88190t": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/88205": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/ce112": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/ce520w": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/ce710": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/core365/ce808": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/devon_jones/d620w": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/devon_jones/dg150": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/dickies/p874": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/doggie_skins/3905": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/dri_duck/1500": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/dri_duck/3562": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/dri_duck/5090": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/flexfit/6597": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/hanes/5286": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/hanes/5586": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/hanes/f170": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/hanes/p360": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/hanes/p480": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/harriton/m585": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/huk/h130099": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/huk/h150183": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/huk/h150184": [
      "div.mz-zoom-window",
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
    "https://www.ssactivewear.com/p/imperial/5055": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/independent_trading_co/exp25ph": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/independent_trading_co/exp54lwz": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/independent_trading_co/exp64crp": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/independent_trading_co/exp99cnb": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/independent_trading_co/ss4001yz": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/independent_trading_co/ss4600qz": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/kishigo/15191520": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/kishigo/15801581": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/kishigo/28102813": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/kishigo/2828": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/kishigo/28732874": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/lat_sportswear/6925": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/lat_sportswear/6935": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/liberty_bags/8882": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/liberty_bags/psb1118": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/liberty_bags/psb5060st": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/marmot/m12402": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/marmot/m16251": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/marmot/m16756": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/meret/m10118tbs": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/mv_sport/496": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/nautica/n17174": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/nautica/n17789": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/next_level/6410": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/north_end/ne430": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/oakley/921055odm": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/q_tees/q2115": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/q_tees/q4350": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/rabbit_skins/1014": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/rabbit_skins/3037": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/richardson/110": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/richardson/112": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/richardson/112y": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/richardson/172": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/richardson/336": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/richardson/511": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/richardson/930": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/shaka_wear/shgd": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/shaka_wear/shgmc": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/team_365/tt11y": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/team_365/tt90w": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/tri_dri/td042": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/tri_dri/td049": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/weatherproof/207359": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/yp_classics/1501p": [
      "div.mz-zoom-window.mz-show-arrows",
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
    "https://www.ssactivewear.com/p/yp_classics/5789m": [
      "div.mz-zoom-window.mz-show-arrows",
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
  },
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
  ]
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
