/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-product-listing.js
  var import_product_listing_exports = {};
  __export(import_product_listing_exports, {
    default: () => import_product_listing_default
  });

  // tools/importer/parsers/product-listing.js
  function src(img) {
    const raw = img.getAttribute("data-src-desktop") || img.getAttribute("data-src") || img.getAttribute("src") || "";
    return raw.replace(/\?w=(auto|\d+)$/, "");
  }
  function text(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function para(document, value) {
    const p = document.createElement("p");
    p.textContent = value;
    return p;
  }
  var BADGE_SELECTOR = '[class*="ribbon"], .gTag, .badge';
  function findTiles(element) {
    let tiles = [...element.querySelectorAll(".gProduct")];
    if (element.matches(".gProduct")) tiles = [element];
    if (!tiles.length && element.closest(".gProduct")) tiles = [element.closest(".gProduct")];
    tiles = tiles.filter((t) => !t.classList.contains("slick-cloned"));
    if (!tiles.length) {
      tiles = [...element.querySelectorAll("li, div")].filter((n) => n.querySelector('a[href]:not([href^="javascript"])') && n.querySelector("img")).filter((n, i, all) => !all.some((o) => o !== n && n.contains(o)));
    }
    if (!tiles.length) tiles = [element];
    return tiles;
  }
  function field(tile, sel, insIndex) {
    const el = tile.querySelector(sel);
    if (el) return text(el);
    const ins = tile.querySelectorAll("ins");
    return insIndex !== void 0 && ins[insIndex] ? text(ins[insIndex]) : "";
  }
  function parse(element, { document }) {
    const tiles = findTiles(element);
    const seen = /* @__PURE__ */ new Set();
    const cells = [];
    tiles.forEach((tile) => {
      const link2 = tile.querySelector('a[href]:not([href^="javascript"])') || (tile.matches("a[href]") ? tile : null);
      const href = link2 ? link2.getAttribute("href") : "";
      const name = text(tile.querySelector(".gName")) || (link2 ? text(link2.querySelector("div:not(.gImageC)")) : "");
      const key = href || name;
      if (key && seen.has(key)) return;
      seen.add(key);
      const imageCell = [];
      const img = tile.querySelector(".gImageC img, img.gImage") || [...tile.querySelectorAll("img")].find((i) => !i.closest("ul"));
      if (img) {
        const pic = document.createElement("img");
        pic.src = src(img);
        pic.alt = img.getAttribute("alt") || "";
        imageCell.push(pic);
      }
      tile.querySelectorAll(BADGE_SELECTOR).forEach((b) => {
        const label = text(b);
        if (label) imageCell.push(para(document, label));
      });
      const body = [];
      if (name) {
        const h = document.createElement("h3");
        if (href) {
          const a = document.createElement("a");
          a.href = href;
          a.textContent = name;
          h.append(a);
        } else h.textContent = name;
        body.push(h);
      }
      [[".gPrice", 0], [".gBrand", 1], [".gTitle", 2]].forEach(([sel, i]) => {
        const v = field(tile, sel, i);
        if (v) body.push(para(document, v));
      });
      const swatches = [...tile.querySelectorAll("ul.gColor li, ul li")].filter((li, i, all) => all.indexOf(li) === i);
      if (swatches.length) {
        const MAX_NAMES = 3;
        const names = swatches.map((li) => {
          var _a;
          return (((_a = li.querySelector("img")) == null ? void 0 : _a.getAttribute("alt")) || text(li)).trim();
        }).filter(Boolean);
        if (names.length) {
          const extra = names.length - MAX_NAMES;
          const more = extra > 0 ? ` +${extra} color${extra === 1 ? "" : "s"}` : "";
          body.push(para(document, `${names.slice(0, MAX_NAMES).join(", ")}${more}`));
        }
      }
      const sizes = text(tile.querySelector(".gSizeName"));
      if (sizes) body.push(para(document, sizes));
      if (!body.length) {
        const t = text(tile);
        if (t) body.push(para(document, t));
      }
      if (imageCell.length || body.length) cells.push([imageCell.length ? imageCell : "", body.length ? body : ""]);
    });
    if (!cells.length) {
      element.remove();
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "product-listing", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/category-banner.js
  function text2(el) {
    return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  }
  function parse2(element, { document }) {
    const cols = [...element.querySelectorAll('[class*="rm_g-col-"]')].filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));
    const titleCol = cols.find((c) => !c.querySelector("img")) || element;
    const promoCol = cols.find((c) => c.querySelector("img"));
    const titleCell = [];
    const heading = titleCol.querySelector('h1, h2, h3, [class*="rm_h"]');
    if (heading && text2(heading)) {
      const h = document.createElement("h2");
      h.textContent = text2(heading);
      titleCell.push(h);
    }
    const promoCell = [];
    if (promoCol) {
      const img = promoCol.querySelector("img");
      if (img) {
        const pic = document.createElement("img");
        pic.src = (img.getAttribute("data-src") || img.getAttribute("src") || "").replace(/\?w=(auto|\d+)$/, "");
        pic.alt = img.getAttribute("alt") || "";
        promoCell.push(pic);
      }
      const label = [...promoCol.querySelectorAll("div")].find((d) => !d.children.length && text2(d));
      if (label) {
        const h = document.createElement("h3");
        h.textContent = text2(label);
        promoCell.push(h);
      }
      promoCol.querySelectorAll("a[href]").forEach((a) => {
        const href = a.getAttribute("href");
        if (!href || /^javascript:/i.test(href)) return;
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        const link2 = document.createElement("a");
        link2.href = href;
        link2.textContent = text2(a);
        strong.append(link2);
        p.append(strong);
        promoCell.push(p);
      });
    }
    if (!titleCell.length && !promoCell.length) {
      element.remove();
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "category-banner", cells: [[titleCell, promoCell]] });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  var VARIANTS = [
    ["/about/sustainability/compliance", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9", null],
    ["/about/sustainability/corporate-responsibility", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9", null],
    ["/about/sustainability/responsible-products", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9", null],
    ["/catalogs", "#res_mod > div > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9", null],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_my-n9", null],
    ["/helpcenter", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9", null],
    ["/helpcenter/contact-us", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9", null],
    ["/helpcenter/inventoryreservations", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_row.rm_gx-0.rm_gap-9.rm_gap-lg-0.rm_py-9", null],
    ["/welcometossactivewear", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_my-n9", null],
    ["/marketing/edi", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_my-n9", "red-light"]
  ];
  var SKIP_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg(document, src2, alt) {
    const img = document.createElement("img");
    img.src = src2;
    img.alt = alt || "";
    return img;
  }
  function trimEdges(el) {
    el.normalize();
    const texts = [];
    const walk = (n) => n.childNodes.forEach((c) => {
      if (c.nodeType === 3) texts.push(c);
      else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    if (!texts.length) return;
    texts.forEach((t) => {
      t.textContent = t.textContent.replace(/\s+/g, " ");
    });
    texts[0].textContent = texts[0].textContent.replace(/^\s+/, "");
    for (let i = texts.length - 1; i >= 0; i -= 1) {
      texts[i].textContent = texts[i].textContent.replace(/\s+$/, "");
      if (texts[i].textContent) break;
    }
  }
  function cleanClone(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src2 = imgSrc(img);
      if (src2) img.setAttribute("src", src2);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges);
    return clone;
  }
  function headingLevel(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg(document, m[1], "") : null;
  }
  function isInlineOnly(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS.has(c.tagName)) return false;
      if (headingLevel(c)) return false;
      return isInlineOnly(c);
    });
  }
  function toContent(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges(p);
        out.push(p);
      }
      inline = [];
    };
    [...root.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        if (node.textContent.trim()) inline.push(node);
        else if (inline.length) inline.push(node);
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (SKIP_TAGS.has(tag)) return;
      const level = headingLevel(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src2 = imgSrc(node);
        if (src2) out.push(makeImg(document, src2, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc(img)) out.push(makeImg(document, imgSrc(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src2 = node.getAttribute("src") || node.getAttribute("data-src");
        if (src2) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src2;
          a.textContent = src2;
          p.append(a);
          out.push(p);
        }
        return;
      }
      if (tag === "BUTTON") {
        flush();
        const t = node.textContent.replace(/\s+/g, " ").trim();
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (tag === "SELECT") {
        flush();
        const opts = [...node.querySelectorAll("option")].map((o) => o.textContent.trim()).filter(Boolean);
        if (opts.length) {
          const ul = document.createElement("ul");
          opts.forEach((t) => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.append(li);
          });
          out.push(ul);
        }
        return;
      }
      if (KEEP_BLOCK_TAGS.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly(node)) {
          toContent(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone(node));
        return;
      }
      if (INLINE_TAGS.has(tag) && isInlineOnly(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent(node, document, []);
        const imgs = inner.filter((n) => n.tagName === "IMG");
        inner.forEach((n) => {
          if (n.tagName === "IMG" || !href || n.querySelector("a")) {
            out.push(n);
            return;
          }
          const a = document.createElement("a");
          a.href = href;
          [...n.childNodes].forEach((c) => a.append(c));
          n.append(a);
          out.push(n);
        });
        if (!inner.length && href) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = href;
          a.textContent = node.getAttribute("title") || node.getAttribute("aria-label") || href;
          p.append(a);
          out.push(p);
        }
        return;
      }
      const bg = bgImage(node, document);
      if (isInlineOnly(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent(node, document, out);
    });
    flush();
    return out;
  }
  function pagePath(document, params) {
    const cands = [
      params && params.originalURL,
      document.querySelector && document.querySelector('link[rel="canonical"]') && document.querySelector('link[rel="canonical"]').getAttribute("href"),
      document.querySelector && document.querySelector('meta[property="og:url"]') && document.querySelector('meta[property="og:url"]').getAttribute("content"),
      document.location && document.location.href
    ];
    const hit = cands.find((c) => c && /^https?:\/\//.test(c) && !/localhost|127\.0\.0\.1/.test(c));
    if (!hit) return "";
    try {
      return new URL(hit).pathname.replace(/\/+$/, "").toLowerCase();
    } catch (e) {
      return "";
    }
  }
  function resolveVariant(element, document, params, map, fallback = null) {
    const path = pagePath(document, params);
    let best = fallback;
    let bestScore = 0;
    map.forEach(([p, sel, v]) => {
      if (path && p !== path) return;
      let nodes = [];
      try {
        nodes = [...document.querySelectorAll(sel)];
      } catch (e) {
        return;
      }
      nodes.forEach((n) => {
        let score = 0;
        if (n === element) score = 3;
        else if (element.contains(n)) score = 2;
        else if (path && n.contains(element)) score = 1;
        if (score > bestScore) {
          best = v;
          bestScore = score;
        }
      });
    });
    return best;
  }
  function blockName(base, variant) {
    return variant ? `${base} (${variant})` : base;
  }
  function wrapOne(node, document) {
    const w = document.createElement("div");
    w.append(node.cloneNode(true));
    return w;
  }
  function badgesToCode(node, document) {
    node.querySelectorAll('span[class*="rm_bg-"], span[class*="badge"]').forEach((span) => {
      if (!span.textContent.trim()) return;
      const code = document.createElement("code");
      code.textContent = span.textContent.trim();
      span.replaceWith(code);
    });
  }
  function parse3(element, { document, params }) {
    let headers = [...element.querySelectorAll('.accordion-header, [class*="accordion-header"]')];
    if (!headers.length) headers = [...element.querySelectorAll('summary, [data-bs-toggle="collapse"], [aria-controls][aria-expanded]')];
    headers = headers.filter((h) => !headers.some((o) => o !== h && o.contains(h)));
    const cells = [];
    const itemRoots = [];
    headers.forEach((header) => {
      const q = header.cloneNode(true);
      badgesToCode(q, document);
      const question = toContent(wrapOne(q, document), document, []);
      const label = document.createElement("p");
      question.forEach((n, i) => {
        if (i) label.append(" ");
        [...n.childNodes].forEach((c) => label.append(c));
      });
      if (!label.textContent.trim()) label.textContent = header.textContent.replace(/\s+/g, " ").trim();
      const answer = [];
      const ctrl = header.getAttribute("aria-controls");
      const panel = ctrl && element.querySelector(`[id="${ctrl}"]`);
      if (panel) {
        toContent(wrapOne(panel, document), document, answer);
      } else {
        let sib = header.nextSibling;
        const wrap = document.createElement("div");
        while (sib) {
          wrap.append(sib.cloneNode(true));
          sib = sib.nextSibling;
        }
        badgesToCode(wrap, document);
        toContent(wrap, document, answer);
      }
      itemRoots.push(header.parentElement);
      cells.push([label, answer.length ? answer : ""]);
    });
    const clone = element.cloneNode(true);
    const mark = "data-acc-item";
    itemRoots.forEach((r) => r && r.setAttribute(mark, ""));
    const clone2 = element.cloneNode(true);
    itemRoots.forEach((r) => r && r.removeAttribute(mark));
    clone2.querySelectorAll(`[${mark}]`).forEach((n) => n.remove());
    const intro = clone2.textContent.trim() || clone2.querySelector("img") ? toContent(clone2, document, []) : [];
    if (intro.length) cells.unshift([intro, ""]);
    if (!cells.length) cells.push([toContent(clone, document, []), ""]);
    const variant = resolveVariant(element, document, params, VARIANTS);
    const block = WebImporter.Blocks.createBlock(document, { name: blockName("accordion-faq", variant), cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media.js
  var VARIANTS2 = [
    ["/about/business-solutions/fast", "#schedule-demo", null],
    ["/about/business-solutions/zero-touch", "#talk-specialist", null],
    ["/marketing/edi", "#talk-specialist", null],
    ["/about/business-solutions/zero-touch", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-11", "dark"],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-matcha-green > div > div.rm_row.rm_gx-lg-9.rm_gy-9.rm_gy-lg-0.rm_align-items-stretch", "image"],
    ["/about/sustainability/corporate-responsibility", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div:nth-child(7)", "image-left"],
    ["/about/business-solutions/fast", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(8) > div > div", "image"],
    ["/about/business-solutions/fast", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-11", "dark"],
    ["/helpcenter", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(3) > div > div.rm_grid.rm_gap-8.rm_align-items-center", "grey"],
    ["/helpcenter/shipping", "#ship_cov > div:nth-child(2) > div > div.rm_grid.rm_gap-8.rm_align-items-center", "dark-2"]
  ];
  var SKIP_TAGS2 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS2 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS2 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc2(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg2(document, src2, alt) {
    const img = document.createElement("img");
    img.src = src2;
    img.alt = alt || "";
    return img;
  }
  function trimEdges2(el) {
    el.normalize();
    const texts = [];
    const walk = (n) => n.childNodes.forEach((c) => {
      if (c.nodeType === 3) texts.push(c);
      else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    if (!texts.length) return;
    texts.forEach((t) => {
      t.textContent = t.textContent.replace(/\s+/g, " ");
    });
    texts[0].textContent = texts[0].textContent.replace(/^\s+/, "");
    for (let i = texts.length - 1; i >= 0; i -= 1) {
      texts[i].textContent = texts[i].textContent.replace(/\s+$/, "");
      if (texts[i].textContent) break;
    }
  }
  function cleanClone2(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src2 = imgSrc2(img);
      if (src2) img.setAttribute("src", src2);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges2);
    return clone;
  }
  function headingLevel2(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage2(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg2(document, m[1], "") : null;
  }
  function isInlineOnly2(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS2.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS2.has(c.tagName)) return false;
      if (headingLevel2(c)) return false;
      return isInlineOnly2(c);
    });
  }
  function toContent2(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone2(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges2(p);
        out.push(p);
      }
      inline = [];
    };
    [...root.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        if (node.textContent.trim()) inline.push(node);
        else if (inline.length) inline.push(node);
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (SKIP_TAGS2.has(tag)) return;
      const level = headingLevel2(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly2(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone2(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent2(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src2 = imgSrc2(node);
        if (src2) out.push(makeImg2(document, src2, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc2(img)) out.push(makeImg2(document, imgSrc2(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src2 = node.getAttribute("src") || node.getAttribute("data-src");
        if (src2) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src2;
          a.textContent = src2;
          p.append(a);
          out.push(p);
        }
        return;
      }
      if (tag === "BUTTON") {
        flush();
        const t = node.textContent.replace(/\s+/g, " ").trim();
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (tag === "SELECT") {
        flush();
        const opts = [...node.querySelectorAll("option")].map((o) => o.textContent.trim()).filter(Boolean);
        if (opts.length) {
          const ul = document.createElement("ul");
          opts.forEach((t) => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.append(li);
          });
          out.push(ul);
        }
        return;
      }
      if (KEEP_BLOCK_TAGS2.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly2(node)) {
          toContent2(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone2(node));
        return;
      }
      if (INLINE_TAGS2.has(tag) && isInlineOnly2(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent2(node, document, []);
        const imgs = inner.filter((n) => n.tagName === "IMG");
        inner.forEach((n) => {
          if (n.tagName === "IMG" || !href || n.querySelector("a")) {
            out.push(n);
            return;
          }
          const a = document.createElement("a");
          a.href = href;
          [...n.childNodes].forEach((c) => a.append(c));
          n.append(a);
          out.push(n);
        });
        if (!inner.length && href) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = href;
          a.textContent = node.getAttribute("title") || node.getAttribute("aria-label") || href;
          p.append(a);
          out.push(p);
        }
        return;
      }
      const bg = bgImage2(node, document);
      if (isInlineOnly2(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent2(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent2(node, document, out);
    });
    flush();
    return out;
  }
  function unwrap(el) {
    let cur = el;
    while (cur.children.length === 1 && !cur.children[0].matches("img, picture, iframe, a, h1, h2, h3, h4, h5, h6, p, ul, ol, table") && cur.textContent.trim() === cur.children[0].textContent.trim()) {
      cur = cur.children[0];
    }
    return cur;
  }
  function pagePath2(document, params) {
    const cands = [
      params && params.originalURL,
      document.querySelector && document.querySelector('link[rel="canonical"]') && document.querySelector('link[rel="canonical"]').getAttribute("href"),
      document.querySelector && document.querySelector('meta[property="og:url"]') && document.querySelector('meta[property="og:url"]').getAttribute("content"),
      document.location && document.location.href
    ];
    const hit = cands.find((c) => c && /^https?:\/\//.test(c) && !/localhost|127\.0\.0\.1/.test(c));
    if (!hit) return "";
    try {
      return new URL(hit).pathname.replace(/\/+$/, "").toLowerCase();
    } catch (e) {
      return "";
    }
  }
  function resolveVariant2(element, document, params, map, fallback = null) {
    const path = pagePath2(document, params);
    let best = fallback;
    let bestScore = 0;
    map.forEach(([p, sel, v]) => {
      if (path && p !== path) return;
      let nodes = [];
      try {
        nodes = [...document.querySelectorAll(sel)];
      } catch (e) {
        return;
      }
      nodes.forEach((n) => {
        let score = 0;
        if (n === element) score = 3;
        else if (element.contains(n)) score = 2;
        else if (path && n.contains(element)) score = 1;
        if (score > bestScore) {
          best = v;
          bestScore = score;
        }
      });
    });
    return best;
  }
  function blockName2(base, variant) {
    return variant ? `${base} (${variant})` : base;
  }
  function desktopOrder(col, i) {
    const c = [...col.classList].find((k) => /^rm_order-lg-\d+$/.test(k));
    return c ? +c.split("-").pop() : i + 1;
  }
  function parse4(element, { document, params }) {
    const root = unwrap(element);
    let columns = [...root.children].filter((c) => !SKIP_TAGS2.has(c.tagName.toUpperCase()));
    if (columns.length < 2) columns = [root];
    columns = columns.map((col, i) => ({ col, order: desktopOrder(col, i), i })).sort((a, b) => a.order - b.order || a.i - b.i).map((o) => o.col);
    const row = columns.map((col) => {
      const content = toContent2(col, document, []);
      const bg = bgImage2(col, document);
      if (bg && !content.some((n) => n.tagName === "IMG")) content.unshift(bg);
      return content.length ? content : "";
    });
    while (row.length < 2) row.push("");
    const cells = [row];
    const variant = resolveVariant2(element, document, params, VARIANTS2);
    const block = WebImporter.Blocks.createBlock(document, { name: blockName2("columns-media", variant), cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-feature.js
  var VARIANTS3 = [
    ["/brands", "#res_mod > div > div.rm_d-flex-column.rm_flex-lg-row.rm_gap-9.rm_my-9", "blue"],
    ["/about/pressroom", "div.rm_text-primary > div.rm_grid.rm_border-bottom", "press-release"],
    ["/about", "div.rm_s4-cnt > div.rm_bg-cobalt > div.rm_row", "transparent"],
    ["/about", "div.rm_s4-cnt > div.rm_bg-primary-solid > div.rm_row", "transparent"],
    ["/about/business-solutions/fast", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-secondary.rm_border-sky-blue.rm_border-top.rm_border-12.rm_px-7.rm_pb-9.rm_pt-10.rm_p-lg-12 > div > div.rm_grid.rm_gap-7", null],
    ["/about/business-solutions/zero-touch", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(7) > div > div.rm_grid.rm_gap-7", null],
    ["/about/business-solutions/zero-touch", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_bg-actions-img.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-poppy-red.rm_gap-8 > div > div.rm_bg-primary.rm_p-8.rm_p-lg-10.rm_d-flex-column.rm_gap-5 > div.rm_gx-9.rm_mt-6", null],
    ["/about/sustainability/corporate-responsibility", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_bg-primary-solid.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-matcha-green > div > div > div > div > div:nth-child(2)", null],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-poppy-red.rm_d-flex-column.rm_align-items-center.rm_justify-content-center.rm_bg-actions-img > div > div > div:nth-child(3)", null],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_gap-9 > div", null],
    ["/marketing/edi", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-cobalt.rm_border-sky-blue.rm_border-top.rm_border-12.rm_px-7.rm_pb-9.rm_pt-10.rm_p-lg-12 > div > div.rm_grid.rm_gap-7", null],
    ["/marketing/edi", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_gap-11.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-matcha-green.rm_px-7.rm_pb-9.rm_pt-10.rm_p-lg-12 > div:nth-child(2)", null],
    ["/samples", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div:nth-child(1) > div", null],
    ["/welcometossactivewear", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_d-flex-column.rm_gap-9 > div", null],
    ["/welcometossactivewear", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-10.rm_text-primary > div.rm_d-flex-column.rm_bg-secondary.rm_pt-10.rm_pb-9.rm_px-7.rm_p-lg-12.rm_border-top.rm_border-12.rm_border-sky-blue.rm_gap-8 > div:nth-child(2)", null],
    ["/marketing", "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_row.rm_row-cols.rm_row-cols-1.rm_row-cols-md-2.rm_align-content-stretch.rm_mw-xl.rm_mx-auto.rm_gy-8", "shadow"],
    ["/helpcenter", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-primary-solid.rm_border-top.rm_border-12.rm_border-poppy-red.rm_px-7.rm_pb-9.rm_pt-10.rm_py-lg-14.rm_px-lg-12 > div > div.rm_grid.rm_gap-7", null]
  ];
  var SKIP_TAGS3 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS3 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS3 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc3(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg3(document, src2, alt) {
    const img = document.createElement("img");
    img.src = src2;
    img.alt = alt || "";
    return img;
  }
  function trimEdges3(el) {
    el.normalize();
    const texts = [];
    const walk = (n) => n.childNodes.forEach((c) => {
      if (c.nodeType === 3) texts.push(c);
      else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    if (!texts.length) return;
    texts.forEach((t) => {
      t.textContent = t.textContent.replace(/\s+/g, " ");
    });
    texts[0].textContent = texts[0].textContent.replace(/^\s+/, "");
    for (let i = texts.length - 1; i >= 0; i -= 1) {
      texts[i].textContent = texts[i].textContent.replace(/\s+$/, "");
      if (texts[i].textContent) break;
    }
  }
  function cleanClone3(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src2 = imgSrc3(img);
      if (src2) img.setAttribute("src", src2);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges3);
    return clone;
  }
  function headingLevel3(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage3(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg3(document, m[1], "") : null;
  }
  function isInlineOnly3(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS3.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS3.has(c.tagName)) return false;
      if (headingLevel3(c)) return false;
      return isInlineOnly3(c);
    });
  }
  function toContent3(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone3(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges3(p);
        out.push(p);
      }
      inline = [];
    };
    [...root.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        if (node.textContent.trim()) inline.push(node);
        else if (inline.length) inline.push(node);
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (SKIP_TAGS3.has(tag)) return;
      const level = headingLevel3(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly3(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone3(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent3(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src2 = imgSrc3(node);
        if (src2) out.push(makeImg3(document, src2, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc3(img)) out.push(makeImg3(document, imgSrc3(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src2 = node.getAttribute("src") || node.getAttribute("data-src");
        if (src2) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src2;
          a.textContent = src2;
          p.append(a);
          out.push(p);
        }
        return;
      }
      if (tag === "BUTTON") {
        flush();
        const t = node.textContent.replace(/\s+/g, " ").trim();
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (tag === "SELECT") {
        flush();
        const opts = [...node.querySelectorAll("option")].map((o) => o.textContent.trim()).filter(Boolean);
        if (opts.length) {
          const ul = document.createElement("ul");
          opts.forEach((t) => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.append(li);
          });
          out.push(ul);
        }
        return;
      }
      if (KEEP_BLOCK_TAGS3.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly3(node)) {
          toContent3(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone3(node));
        return;
      }
      if (INLINE_TAGS3.has(tag) && isInlineOnly3(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent3(node, document, []);
        const imgs = inner.filter((n) => n.tagName === "IMG");
        inner.forEach((n) => {
          if (n.tagName === "IMG" || !href || n.querySelector("a")) {
            out.push(n);
            return;
          }
          const a = document.createElement("a");
          a.href = href;
          [...n.childNodes].forEach((c) => a.append(c));
          n.append(a);
          out.push(n);
        });
        if (!inner.length && href) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = href;
          a.textContent = node.getAttribute("title") || node.getAttribute("aria-label") || href;
          p.append(a);
          out.push(p);
        }
        return;
      }
      const bg = bgImage3(node, document);
      if (isInlineOnly3(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent3(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent3(node, document, out);
    });
    flush();
    return out;
  }
  function unwrap2(el) {
    let cur = el;
    while (cur.children.length === 1 && !cur.children[0].matches("img, picture, iframe, a, h1, h2, h3, h4, h5, h6, p, ul, ol, table") && cur.textContent.trim() === cur.children[0].textContent.trim()) {
      cur = cur.children[0];
    }
    return cur;
  }
  function pagePath3(document, params) {
    const cands = [
      params && params.originalURL,
      document.querySelector && document.querySelector('link[rel="canonical"]') && document.querySelector('link[rel="canonical"]').getAttribute("href"),
      document.querySelector && document.querySelector('meta[property="og:url"]') && document.querySelector('meta[property="og:url"]').getAttribute("content"),
      document.location && document.location.href
    ];
    const hit = cands.find((c) => c && /^https?:\/\//.test(c) && !/localhost|127\.0\.0\.1/.test(c));
    if (!hit) return "";
    try {
      return new URL(hit).pathname.replace(/\/+$/, "").toLowerCase();
    } catch (e) {
      return "";
    }
  }
  function resolveVariant3(element, document, params, map, fallback = null) {
    const path = pagePath3(document, params);
    let best = fallback;
    let bestScore = 0;
    map.forEach(([p, sel, v]) => {
      if (path && p !== path) return;
      let nodes = [];
      try {
        nodes = [...document.querySelectorAll(sel)];
      } catch (e) {
        return;
      }
      nodes.forEach((n) => {
        let score = 0;
        if (n === element) score = 3;
        else if (element.contains(n)) score = 2;
        else if (path && n.contains(element)) score = 1;
        if (score > bestScore) {
          best = v;
          bestScore = score;
        }
      });
    });
    return best;
  }
  function blockName3(base, variant) {
    return variant ? `${base} (${variant})` : base;
  }
  function findCards(element) {
    let root = unwrap2(element);
    for (let guard = 0; guard < 6; guard += 1) {
      const kids = [...root.children].filter((c) => c.textContent.trim() || c.querySelector("img"));
      if (kids.length > 1) return kids;
      if (kids.length === 1) root = kids[0];
      else break;
    }
    return [root];
  }
  function parse5(element, { document, params }) {
    const cards = findCards(element);
    const items = cards.map((card) => {
      const content = toContent3(card, document, []);
      const image = content.find((n) => n.tagName === "IMG");
      const body = content.filter((n) => n !== image);
      return { image, body };
    }).filter((c) => c.image || c.body.length);
    const withImages = items.some((c) => c.image);
    const cells = items.map((c) => withImages ? [c.image || "", c.body.length ? c.body : ""] : [c.body]);
    const variant = resolveVariant3(element, document, params, VARIANTS3);
    const block = WebImporter.Blocks.createBlock(document, { name: blockName3("cards-feature", variant), cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/steps.js
  var SKIP_TAGS4 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS4 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS4 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc4(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg4(document, src2, alt) {
    const img = document.createElement("img");
    img.src = src2;
    img.alt = alt || "";
    return img;
  }
  function trimEdges4(el) {
    el.normalize();
    const texts = [];
    const walk = (n) => n.childNodes.forEach((c) => {
      if (c.nodeType === 3) texts.push(c);
      else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    if (!texts.length) return;
    texts.forEach((t) => {
      t.textContent = t.textContent.replace(/\s+/g, " ");
    });
    texts[0].textContent = texts[0].textContent.replace(/^\s+/, "");
    for (let i = texts.length - 1; i >= 0; i -= 1) {
      texts[i].textContent = texts[i].textContent.replace(/\s+$/, "");
      if (texts[i].textContent) break;
    }
  }
  function cleanClone4(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src2 = imgSrc4(img);
      if (src2) img.setAttribute("src", src2);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges4);
    return clone;
  }
  function headingLevel4(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage4(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg4(document, m[1], "") : null;
  }
  function isInlineOnly4(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS4.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS4.has(c.tagName)) return false;
      if (headingLevel4(c)) return false;
      return isInlineOnly4(c);
    });
  }
  function toContent4(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone4(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges4(p);
        out.push(p);
      }
      inline = [];
    };
    [...root.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        if (node.textContent.trim()) inline.push(node);
        else if (inline.length) inline.push(node);
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (SKIP_TAGS4.has(tag)) return;
      const level = headingLevel4(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly4(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone4(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent4(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src2 = imgSrc4(node);
        if (src2) out.push(makeImg4(document, src2, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc4(img)) out.push(makeImg4(document, imgSrc4(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src2 = node.getAttribute("src") || node.getAttribute("data-src");
        if (src2) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src2;
          a.textContent = src2;
          p.append(a);
          out.push(p);
        }
        return;
      }
      if (tag === "BUTTON") {
        flush();
        const t = node.textContent.replace(/\s+/g, " ").trim();
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (tag === "SELECT") {
        flush();
        const opts = [...node.querySelectorAll("option")].map((o) => o.textContent.trim()).filter(Boolean);
        if (opts.length) {
          const ul = document.createElement("ul");
          opts.forEach((t) => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.append(li);
          });
          out.push(ul);
        }
        return;
      }
      if (KEEP_BLOCK_TAGS4.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly4(node)) {
          toContent4(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone4(node));
        return;
      }
      if (INLINE_TAGS4.has(tag) && isInlineOnly4(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent4(node, document, []);
        const imgs = inner.filter((n) => n.tagName === "IMG");
        inner.forEach((n) => {
          if (n.tagName === "IMG" || !href || n.querySelector("a")) {
            out.push(n);
            return;
          }
          const a = document.createElement("a");
          a.href = href;
          [...n.childNodes].forEach((c) => a.append(c));
          n.append(a);
          out.push(n);
        });
        if (!inner.length && href) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = href;
          a.textContent = node.getAttribute("title") || node.getAttribute("aria-label") || href;
          p.append(a);
          out.push(p);
        }
        return;
      }
      const bg = bgImage4(node, document);
      if (isInlineOnly4(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent4(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent4(node, document, out);
    });
    flush();
    return out;
  }
  function unwrap3(el) {
    let cur = el;
    while (cur.children.length === 1 && !cur.children[0].matches("img, picture, iframe, a, h1, h2, h3, h4, h5, h6, p, ul, ol, table") && cur.textContent.trim() === cur.children[0].textContent.trim()) {
      cur = cur.children[0];
    }
    return cur;
  }
  var STEP_NUM_RE = /^\s*\d{1,3}\s*[.)]?\s*$/;
  function readStep(element, document) {
    const root = unwrap3(element);
    const kids = [...root.children].filter((c) => c.textContent.trim() || c.querySelector("img"));
    if (kids.length < 2) return null;
    const first = kids[0];
    if (!STEP_NUM_RE.test(first.textContent) || first.querySelector("img")) return null;
    const body = [];
    kids.slice(1).forEach((k) => toContent4(wrapOne2(k, document), document, body));
    return { number: first.textContent.trim(), body };
  }
  function wrapOne2(node, document) {
    const w = document.createElement("div");
    w.append(node.cloneNode(true));
    return w;
  }
  function stepRow(step) {
    const body = [...step.body];
    const titleIdx = body.findIndex((n) => /^H[1-6]$/.test(n.tagName));
    const titleNode = titleIdx >= 0 ? body.splice(titleIdx, 1)[0] : null;
    const title = step.document.createElement(titleNode ? titleNode.tagName.toLowerCase() : "p");
    title.append(`${step.number} `);
    if (titleNode) [...titleNode.childNodes].forEach((c) => title.append(c));
    return [title, body.length ? body : ""];
  }
  function parse6(element, { document }) {
    const cells = [];
    const listSteps = [...unwrap3(element).children].map((child) => readStep(child, document)).filter(Boolean);
    if (listSteps.length > 1) {
      listSteps.forEach((st) => cells.push(stepRow(__spreadProps(__spreadValues({}, st), { document }))));
      const block2 = WebImporter.Blocks.createBlock(document, { name: "steps", cells });
      element.replaceWith(block2);
      return;
    }
    const step = readStep(element, document);
    if (step) {
      const body = [...step.body];
      const titleIdx = body.findIndex((n) => /^H[1-6]$/.test(n.tagName));
      const titleNode = titleIdx >= 0 ? body.splice(titleIdx, 1)[0] : null;
      const title = document.createElement(titleNode ? titleNode.tagName.toLowerCase() : "p");
      title.append(`${step.number} `);
      if (titleNode) [...titleNode.childNodes].forEach((c) => title.append(c));
      cells.push([title, body.length ? body : ""]);
    } else {
      const content = toContent4(element, document, []);
      const titleIdx = content.findIndex((n) => /^H[1-6]$/.test(n.tagName));
      if (titleIdx >= 0 && content.length > 1) {
        const [title] = content.splice(titleIdx, 1);
        cells.push([title, content]);
      } else {
        cells.push([content.length ? content : "", ""]);
      }
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "steps", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/embed-iframe.js
  var VARIANTS4 = [
    ["/about/tradeshows", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_text-primary > div > div > div", null],
    ["/helpcenter", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(4) > div > div:nth-child(2)", null],
    ["/helpcenter/contact-us", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_position-relative.rm_z-index-2 > div:nth-child(2) > div > div:nth-child(2)", null],
    ["/inforequest", "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div > div", null],
    ["/helpcenter/contact-us", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex-column.rm_align-items-center.rm_justify-content-center.rm_text-center.rm_gap-9 > div.rm_map-wrap", "light"]
  ];
  var SKIP_TAGS5 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS5 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS5 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc5(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg5(document, src2, alt) {
    const img = document.createElement("img");
    img.src = src2;
    img.alt = alt || "";
    return img;
  }
  function trimEdges5(el) {
    el.normalize();
    const texts = [];
    const walk = (n) => n.childNodes.forEach((c) => {
      if (c.nodeType === 3) texts.push(c);
      else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    if (!texts.length) return;
    texts.forEach((t) => {
      t.textContent = t.textContent.replace(/\s+/g, " ");
    });
    texts[0].textContent = texts[0].textContent.replace(/^\s+/, "");
    for (let i = texts.length - 1; i >= 0; i -= 1) {
      texts[i].textContent = texts[i].textContent.replace(/\s+$/, "");
      if (texts[i].textContent) break;
    }
  }
  function cleanClone5(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src2 = imgSrc5(img);
      if (src2) img.setAttribute("src", src2);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges5);
    return clone;
  }
  function headingLevel5(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage5(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg5(document, m[1], "") : null;
  }
  function isInlineOnly5(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS5.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS5.has(c.tagName)) return false;
      if (headingLevel5(c)) return false;
      return isInlineOnly5(c);
    });
  }
  function toContent5(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone5(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges5(p);
        out.push(p);
      }
      inline = [];
    };
    [...root.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        if (node.textContent.trim()) inline.push(node);
        else if (inline.length) inline.push(node);
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (SKIP_TAGS5.has(tag)) return;
      const level = headingLevel5(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly5(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone5(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent5(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src2 = imgSrc5(node);
        if (src2) out.push(makeImg5(document, src2, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc5(img)) out.push(makeImg5(document, imgSrc5(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src2 = node.getAttribute("src") || node.getAttribute("data-src");
        if (src2) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src2;
          a.textContent = src2;
          p.append(a);
          out.push(p);
        }
        return;
      }
      if (tag === "BUTTON") {
        flush();
        const t = node.textContent.replace(/\s+/g, " ").trim();
        if (t) {
          const p = document.createElement("p");
          p.textContent = t;
          out.push(p);
        }
        return;
      }
      if (tag === "SELECT") {
        flush();
        const opts = [...node.querySelectorAll("option")].map((o) => o.textContent.trim()).filter(Boolean);
        if (opts.length) {
          const ul = document.createElement("ul");
          opts.forEach((t) => {
            const li = document.createElement("li");
            li.textContent = t;
            ul.append(li);
          });
          out.push(ul);
        }
        return;
      }
      if (KEEP_BLOCK_TAGS5.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly5(node)) {
          toContent5(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone5(node));
        return;
      }
      if (INLINE_TAGS5.has(tag) && isInlineOnly5(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent5(node, document, []);
        const imgs = inner.filter((n) => n.tagName === "IMG");
        inner.forEach((n) => {
          if (n.tagName === "IMG" || !href || n.querySelector("a")) {
            out.push(n);
            return;
          }
          const a = document.createElement("a");
          a.href = href;
          [...n.childNodes].forEach((c) => a.append(c));
          n.append(a);
          out.push(n);
        });
        if (!inner.length && href) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = href;
          a.textContent = node.getAttribute("title") || node.getAttribute("aria-label") || href;
          p.append(a);
          out.push(p);
        }
        return;
      }
      const bg = bgImage5(node, document);
      if (isInlineOnly5(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent5(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent5(node, document, out);
    });
    flush();
    return out;
  }
  function pagePath4(document, params) {
    const cands = [
      params && params.originalURL,
      document.querySelector && document.querySelector('link[rel="canonical"]') && document.querySelector('link[rel="canonical"]').getAttribute("href"),
      document.querySelector && document.querySelector('meta[property="og:url"]') && document.querySelector('meta[property="og:url"]').getAttribute("content"),
      document.location && document.location.href
    ];
    const hit = cands.find((c) => c && /^https?:\/\//.test(c) && !/localhost|127\.0\.0\.1/.test(c));
    if (!hit) return "";
    try {
      return new URL(hit).pathname.replace(/\/+$/, "").toLowerCase();
    } catch (e) {
      return "";
    }
  }
  function resolveVariant4(element, document, params, map, fallback = null) {
    const path = pagePath4(document, params);
    let best = fallback;
    let bestScore = 0;
    map.forEach(([p, sel, v]) => {
      if (path && p !== path) return;
      let nodes = [];
      try {
        nodes = [...document.querySelectorAll(sel)];
      } catch (e) {
        return;
      }
      nodes.forEach((n) => {
        let score = 0;
        if (n === element) score = 3;
        else if (element.contains(n)) score = 2;
        else if (path && n.contains(element)) score = 1;
        if (score > bestScore) {
          best = v;
          bestScore = score;
        }
      });
    });
    return best;
  }
  function blockName4(base, variant) {
    return variant ? `${base} (${variant})` : base;
  }
  function link(document, href) {
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = href;
    a.textContent = href;
    p.append(a);
    return p;
  }
  function heightOf(el) {
    const style = el.getAttribute("style") || "";
    const m = /(?:^|;)\s*(?:min-)?height\s*:\s*(\d+(?:\.\d+)?)px/i.exec(style);
    const attr = el.getAttribute("height");
    if (attr && /^\d+(px)?$/.test(attr) && +attr.replace("px", "") > 150) return `${attr.replace("px", "")}px`;
    if (m && +m[1] > 150) return `${m[1]}px`;
    return "";
  }
  function mapEmbedUrl(element) {
    const a = [...element.querySelectorAll("a[href]")].map((x) => x.getAttribute("href")).find((h) => /maps\.google\.|google\.[a-z.]+\/maps/.test(h) && !/terms|help|report/i.test(h));
    if (!a) return "";
    try {
      const u = new URL(a);
      let ll = u.searchParams.get("ll");
      let z = u.searchParams.get("z");
      const at = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),(\d+(?:\.\d+)?)z/.exec(u.pathname);
      if (!ll && at) {
        ll = `${at[1]},${at[2]}`;
        z = z || String(Math.round(+at[3]));
      }
      if (!ll) return a;
      return `https://maps.google.com/maps?q=${ll}&z=${z || 4}&output=embed`;
    } catch (e) {
      return a;
    }
  }
  function parse7(element, { document, params }) {
    const cells = [];
    const frames = [...element.querySelectorAll("iframe[src], iframe[data-src]")].filter((f) => !/^about:|^javascript:/i.test(f.getAttribute("src") || f.getAttribute("data-src") || ""));
    if (element.matches("iframe[src]")) frames.unshift(element);
    frames.forEach((f) => {
      const src2 = f.getAttribute("src") || f.getAttribute("data-src");
      const size = heightOf(f) || (f.parentElement ? heightOf(f.parentElement) : "");
      cells.push([link(document, src2), size]);
    });
    if (!cells.length) {
      const isMap = !!element.querySelector('#map, [aria-roledescription="map"], .gm-style') || element.matches(".rm_map-wrap");
      const map = isMap ? mapEmbedUrl(element) : "";
      if (map) {
        cells.push([link(document, map), ""]);
      } else {
        const a = element.querySelector('a[href^="http"]');
        if (a) cells.push([link(document, a.getAttribute("href")), ""]);
      }
    }
    if (!element.querySelector("#map, .gm-style")) {
      const clone = element.cloneNode(true);
      clone.querySelectorAll("iframe").forEach((f) => f.remove());
      const caption = clone.textContent.trim() ? toContent5(clone, document, []) : [];
      if (caption.length && cells.length) cells.push([caption, ""]);
    }
    if (!cells.length) cells.push(["", ""]);
    const variant = resolveVariant4(element, document, params, VARIANTS4);
    const block = WebImporter.Blocks.createBlock(document, { name: blockName4("embed-iframe", variant), cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/ssactivewear-cleanup.js
  var CATALOG_RULES = [
    '[id*="onetrust"]',
    'body [class*="popup"]:not(nav *)',
    'body [class*="modal"]:not(nav *)'
  ];
  var CHROME_SELECTORS = [
    "#sticky",
    "#M_zFooter",
    "#M_zHotJar",
    "#M_zDelighted",
    "#M_zJustUno",
    "#M_zLiveChat",
    "#M_zFingerprint",
    "#M_zUsableNet",
    "#M_zBrandlock",
    "#M_MLSub_Panel1",
    "#usntA42Txt",
    "#usntA42Icon",
    "#header_placeholder",
    "#be-chat-container",
    // OneTrust privacy-notice language switcher (widget, not content)
    "div.ot-privacy-notice-language-dropdown-container"
  ];
  var NON_CONTENT_SELECTORS = ["script", "noscript", "style", "link"];
  var TRACKING_ATTRS = ["onclick", "onload", "onerror", "onmouseover", "onmouseout", "onchange", "onsubmit"];
  function getContentRoot(element) {
    const doc = element.ownerDocument || element;
    return element.querySelector("main") || element.querySelector("#M_M_zContent") || doc.querySelector && (doc.querySelector("main") || doc.querySelector("#M_M_zContent")) || null;
  }
  function normalizeUrl(url) {
    if (!url) return "";
    try {
      const u = new URL(url);
      return `${u.hostname.replace(/^(www|es-us)\./, "")}${u.pathname.replace(/\/+$/, "").toLowerCase()}`;
    } catch (e) {
      return String(url).split(/[?#]/)[0].replace(/^https?:\/\/(www\.|es-us\.)?/, "").replace(/\/+$/, "").toLowerCase();
    }
  }
  var MIGRATED_PATHS = /* @__PURE__ */ new Set(["about", "about/business-solutions/fast", "about/business-solutions/zero-touch", "about/careers", "about/pressroom", "about/primeline", "about/privacypolicy", "about/sitemap", "about/sustainability", "about/sustainability/compliance", "about/sustainability/corporate-responsibility", "about/sustainability/responsible-products", "about/termsofuse", "about/tradeshows", "accessibilitystatement", "brands", "catalogs", "categories", "colors", "download/printingtips", "dtf/ninja-transfers", "dtf/ninjatransfers", "embellishmentsolutions", "helpcenter", "helpcenter/contact-us", "helpcenter/faq", "helpcenter/forgotpassword", "helpcenter/inventoryreservations", "helpcenter/returns", "helpcenter/shipping", "index", "inforequest", "marketing", "marketing/edi", "marketing/eswatches", "marketing/flyerbuilder", "marketing/imagelibrary", "marketing/sellsheets", "marketing/websites", "ninja-transfers-samples-form", "p/47-brand/4700", "p/adams-headwear/xp101", "p/adidas/a2002", "p/adidas/a2017", "p/adidas/a2021", "p/adidas/a231", "p/adidas/a520", "p/adidas/a521", "p/adidas/a588", "p/adidas/a591", "p/adidas/a594", "p/adidas/a721", "p/adidas/ab603", "p/adidas/ah610", "p/adidas/at204", "p/adidas/at215", "p/adidas/at218", "p/adidas/at220", "p/adidas/at300", "p/adidas/at302", "p/adidas/at400", "p/adidas/at603", "p/alleson-athletic/2266", "p/alleson-athletic/2976", "p/alleson-athletic/532cjy", "p/alleson-athletic/54mmpy", "p/alleson-athletic/560r", "p/alleson-athletic/590pspy", "p/alleson-athletic/605p", "p/american-apparel/br2101", "p/anetik/mplprs0", "p/anetik/wsbrzh0", "p/artisan-collection-by-reprime/rp023", "p/artisan-collection-by-reprime/rp102", "p/artisan-collection-by-reprime/rp131", "p/artisan-collection-by-reprime/rp657", "p/artisan-collection-by-reprime/rp664", "p/artisan-collection-by-reprime/rp998", "p/atlantis-headwear/sand", "p/augusta-sportswear/4396", "p/augusta-sportswear/600", "p/augusta-sportswear/6206", "p/badger/1215", "p/badger/1216", "p/badger/4160", "p/badger/4181", "p/badger/7925", "p/bayside/ba750", "p/bayside/x3825", "p/bella/100b", "p/boxercraft/bw6503", "p/boxercraft/by6504", "p/bulwark/ced2", "p/bulwark/ced2t", "p/bulwark/clb3", "p/c2-sport/5104", "p/c2-sport/5200", "p/c2-sport/5577", "p/carmel-towel-company/c1118m", "p/carmel-towel-company/c1518mgh", "p/carmel-towel-company/c3560", "p/champion/ch1000", "p/champion/p930", "p/champion/s600", "p/chef-designs/0427", "p/chef-designs/5010", "p/code-five/4329", "p/colortone/3300", "p/colortone/9333", "p/columbia/211390", "p/columbia/212466", "p/columbia/212471", "p/columbia/212484", "p/comfort-colors/6014", "p/core365/78181", "p/core365/78190", "p/core365/78192", "p/core365/88190t", "p/core365/88205", "p/core365/ce112", "p/core365/ce520w", "p/core365/ce710", "p/core365/ce808", "p/devon-jones/d620w", "p/devon-jones/dg150", "p/dickies/p874", "p/doggie-skins/3905", "p/dri-duck/1500", "p/dri-duck/3562", "p/dri-duck/5090", "p/flexfit/6597", "p/hanes/5286", "p/hanes/5586", "p/hanes/f170", "p/hanes/p360", "p/hanes/p480", "p/harriton/m585", "p/headsweats/hdsw02", "p/huk/h130099", "p/huk/h150183", "p/huk/h150184", "p/imperial/5055", "p/independent-trading-co/exp25ph", "p/independent-trading-co/exp54lwz", "p/independent-trading-co/exp64crp", "p/independent-trading-co/exp99cnb", "p/independent-trading-co/ss4001yz", "p/independent-trading-co/ss4600qz", "p/kishigo/15191520", "p/kishigo/15801581", "p/kishigo/28082809", "p/kishigo/28102813", "p/kishigo/2828", "p/kishigo/28732874", "p/lat-sportswear/6925", "p/lat-sportswear/6935", "p/liberty-bags/8882", "p/liberty-bags/psb1118", "p/liberty-bags/psb5060st", "p/marmot/m12402", "p/marmot/m16251", "p/marmot/m16756", "p/meret/m10118tbs", "p/mv-sport/496", "p/nautica/n17174", "p/nautica/n17789", "p/next-level/6410", "p/north-end/ne430", "p/oakley/921055odm", "p/q-tees/q2115", "p/q-tees/q4350", "p/rabbit-skins/1014", "p/rabbit-skins/3037", "p/richardson/110", "p/richardson/112", "p/richardson/112y", "p/richardson/168", "p/richardson/172", "p/richardson/336", "p/richardson/511", "p/richardson/930", "p/shaka-wear/shgd", "p/shaka-wear/shgmc", "p/team-365/tt11y", "p/team-365/tt90w", "p/tri-dri/td042", "p/tri-dri/td049", "p/weatherproof/207359", "p/yp-classics/1501p", "p/yp-classics/5789m", "ps/47-brand", "ps/accessories", "ps/accessories-aprons", "ps/accessories-bags", "ps/accessories-bags-backpacks", "ps/accessories-bags-drawstring", "ps/accessories-bags-duffels", "ps/accessories-bags-other", "ps/accessories-bags-totes", "ps/accessories-bibs", "ps/accessories-blankets", "ps/accessories-other", "ps/accessories-scarves-gloves", "ps/accessories-socks", "ps/accessories-towels", "ps/adams-headwear", "ps/adidas", "ps/alleson-athletic", "ps/allpro", "ps/alpine-fleece", "ps/american-apparel", "ps/anetik", "ps/artisan-collection-by-reprime", "ps/atlantis-headwear", "ps/augusta-sportswear", "ps/authentic-pigment", "ps/badger", "ps/bottoms", "ps/bottoms-activewear", "ps/bottoms-coveralls", "ps/bottoms-loungewear", "ps/bottoms-pants", "ps/bottoms-shorts", "ps/bottoms-sweatpants", "ps/chefwear", "ps/dresses", "ps/exclusive-brands", "ps/headwear", "ps/headwear-beanies", "ps/headwear-bucket", "ps/headwear-hats", "ps/headwear-hats-adjustable-hats", "ps/headwear-hats-fitted-hats", "ps/headwear-hats-five-panel", "ps/headwear-hats-six-panel", "ps/headwear-hats-structured", "ps/headwear-hats-unstructured", "ps/headwear-visor", "ps/headwear-workwear", "ps/infants", "ps/ladies", "ps/ladies-bottoms", "ps/ladies-tops", "ps/mens", "ps/mens-bottoms", "ps/mens-tops", "ps/new", "ps/ninja-transfers", "ps/outerwear", "ps/outerwear-fleece-jackets", "ps/outerwear-jackets", "ps/outerwear-jackets-rain-coats", "ps/outerwear-jackets-shirt-jacket", "ps/outerwear-jackets-windbreakers", "ps/outerwear-jackets-workwear", "ps/outerwear-vests", "ps/personal-protection", "ps/responsible-products", "ps/scrubs", "ps/ss-brands", "ps/toddlers", "ps/tops", "ps/tops-activewear", "ps/tops-polos-knits", "ps/tops-polos-knits-polos", "ps/tops-polos-knits-quarter-zip", "ps/tops-polos-knits-sweaters", "ps/tops-sweatshirts-fleece", "ps/tops-sweatshirts-fleece-crewneck", "ps/tops-sweatshirts-fleece-hooded", "ps/tops-sweatshirts-fleece-zips", "ps/tops-t-shirts", "ps/tops-t-shirts-longsleeve", "ps/tops-t-shirts-shortsleeve", "ps/tops-t-shirts-tanktops", "ps/tops-wovens", "ps/tops-wovens-dressshirts", "ps/tops-wovens-fishingshirts", "ps/uv-protection", "ps/youth", "ps/youth-bottoms", "ps/youth-tops", "samples", "welcometossactivewear"]);
  var MIGRATED_PATHS_ES = /* @__PURE__ */ new Set(["about", "about/business-solutions/fast", "about/business-solutions/zero-touch", "about/careers", "about/pressroom", "about/primeline", "about/privacypolicy", "about/sitemap", "about/sustainability", "about/sustainability/compliance", "about/sustainability/corporate-responsibility", "about/sustainability/responsible-products", "about/termsofuse", "about/tradeshows", "accessibilitystatement", "brands", "catalogs", "categories", "colors", "download/printingtips", "dtf/ninja-transfers", "dtf/ninjatransfers", "embellishmentsolutions", "helpcenter", "helpcenter/contact-us", "helpcenter/faq", "helpcenter/forgotpassword", "helpcenter/inventoryreservations", "helpcenter/returns", "helpcenter/shipping", "index", "inforequest", "marketing", "marketing/edi", "marketing/eswatches", "marketing/flyerbuilder", "marketing/imagelibrary", "marketing/sellsheets", "marketing/websites", "ninja-transfers-samples-form", "p/47-brand/4700", "p/adams-headwear/xp101", "p/adidas/a2002", "p/adidas/a2017", "p/adidas/a2021", "p/adidas/a231", "p/adidas/a520", "p/adidas/a521", "p/adidas/a588", "p/adidas/a591", "p/adidas/a594", "p/adidas/a721", "p/adidas/ab603", "p/adidas/ah610", "p/adidas/at204", "p/adidas/at215", "p/adidas/at218", "p/adidas/at220", "p/adidas/at300", "p/adidas/at302", "p/adidas/at400", "p/adidas/at603", "p/alleson-athletic/2266", "p/alleson-athletic/2976", "p/alleson-athletic/532cjy", "p/alleson-athletic/54mmpy", "p/alleson-athletic/560r", "p/alleson-athletic/590pspy", "p/alleson-athletic/605p", "p/american-apparel/br2101", "p/anetik/mplprs0", "p/anetik/wsbrzh0", "p/artisan-collection-by-reprime/rp023", "p/artisan-collection-by-reprime/rp102", "p/artisan-collection-by-reprime/rp131", "p/artisan-collection-by-reprime/rp657", "p/artisan-collection-by-reprime/rp664", "p/artisan-collection-by-reprime/rp998", "p/atlantis-headwear/sand", "p/augusta-sportswear/4396", "p/augusta-sportswear/600", "p/augusta-sportswear/6206", "p/badger/1215", "p/badger/1216", "p/badger/4160", "p/badger/4181", "p/badger/7925", "p/bayside/ba750", "p/bayside/x3825", "p/bella/100b", "p/boxercraft/bw6503", "p/boxercraft/by6504", "p/bulwark/ced2", "p/bulwark/ced2t", "p/bulwark/clb3", "p/c2-sport/5104", "p/c2-sport/5200", "p/c2-sport/5577", "p/carmel-towel-company/c1118m", "p/carmel-towel-company/c1518mgh", "p/carmel-towel-company/c3560", "p/champion/ch1000", "p/champion/p930", "p/champion/s600", "p/chef-designs/0427", "p/chef-designs/5010", "p/code-five/4329", "p/colortone/3300", "p/colortone/9333", "p/columbia/211390", "p/columbia/212466", "p/columbia/212471", "p/columbia/212484", "p/comfort-colors/6014", "p/core365/78181", "p/core365/78190", "p/core365/78192", "p/core365/88190t", "p/core365/88205", "p/core365/ce112", "p/core365/ce520w", "p/core365/ce710", "p/core365/ce808", "p/devon-jones/d620w", "p/devon-jones/dg150", "p/dickies/p874", "p/doggie-skins/3905", "p/dri-duck/1500", "p/dri-duck/3562", "p/dri-duck/5090", "p/flexfit/6597", "p/hanes/5286", "p/hanes/5586", "p/hanes/f170", "p/hanes/p360", "p/hanes/p480", "p/harriton/m585", "p/headsweats/hdsw02", "p/huk/h130099", "p/huk/h150183", "p/huk/h150184", "p/imperial/5055", "p/independent-trading-co/exp25ph", "p/independent-trading-co/exp54lwz", "p/independent-trading-co/exp64crp", "p/independent-trading-co/exp99cnb", "p/independent-trading-co/ss4001yz", "p/independent-trading-co/ss4600qz", "p/kishigo/15191520", "p/kishigo/15801581", "p/kishigo/28082809", "p/kishigo/28102813", "p/kishigo/2828", "p/kishigo/28732874", "p/lat-sportswear/6925", "p/lat-sportswear/6935", "p/liberty-bags/8882", "p/liberty-bags/psb1118", "p/liberty-bags/psb5060st", "p/marmot/m12402", "p/marmot/m16251", "p/marmot/m16756", "p/meret/m10118tbs", "p/mv-sport/496", "p/nautica/n17174", "p/nautica/n17789", "p/next-level/6410", "p/north-end/ne430", "p/oakley/921055odm", "p/q-tees/q2115", "p/q-tees/q4350", "p/rabbit-skins/1014", "p/rabbit-skins/3037", "p/richardson/110", "p/richardson/112", "p/richardson/112y", "p/richardson/168", "p/richardson/172", "p/richardson/336", "p/richardson/511", "p/richardson/930", "p/shaka-wear/shgd", "p/shaka-wear/shgmc", "p/team-365/tt11y", "p/team-365/tt90w", "p/tri-dri/td042", "p/tri-dri/td049", "p/weatherproof/207359", "p/yp-classics/1501p", "p/yp-classics/5789m", "ps/47-brand", "ps/accessories", "ps/accessories-aprons", "ps/accessories-bags", "ps/accessories-bags-backpacks", "ps/accessories-bags-drawstring", "ps/accessories-bags-duffels", "ps/accessories-bags-other", "ps/accessories-bags-totes", "ps/accessories-bibs", "ps/accessories-blankets", "ps/accessories-other", "ps/accessories-scarves-gloves", "ps/accessories-socks", "ps/accessories-towels", "ps/adams-headwear", "ps/adidas", "ps/alleson-athletic", "ps/allpro", "ps/alpine-fleece", "ps/american-apparel", "ps/anetik", "ps/artisan-collection-by-reprime", "ps/atlantis-headwear", "ps/augusta-sportswear", "ps/authentic-pigment", "ps/badger", "ps/bottoms", "ps/bottoms-activewear", "ps/bottoms-coveralls", "ps/bottoms-loungewear", "ps/bottoms-pants", "ps/bottoms-shorts", "ps/bottoms-sweatpants", "ps/chefwear", "ps/dresses", "ps/exclusive-brands", "ps/headwear", "ps/headwear-beanies", "ps/headwear-bucket", "ps/headwear-hats", "ps/headwear-hats-adjustable-hats", "ps/headwear-hats-fitted-hats", "ps/headwear-hats-five-panel", "ps/headwear-hats-six-panel", "ps/headwear-hats-structured", "ps/headwear-hats-unstructured", "ps/headwear-visor", "ps/headwear-workwear", "ps/infants", "ps/ladies", "ps/ladies-bottoms", "ps/ladies-tops", "ps/mens", "ps/mens-bottoms", "ps/mens-tops", "ps/new", "ps/ninja-transfers", "ps/outerwear", "ps/outerwear-fleece-jackets", "ps/outerwear-jackets", "ps/outerwear-jackets-rain-coats", "ps/outerwear-jackets-shirt-jacket", "ps/outerwear-jackets-windbreakers", "ps/outerwear-jackets-workwear", "ps/outerwear-vests", "ps/personal-protection", "ps/responsible-products", "ps/scrubs", "ps/ss-brands", "ps/toddlers", "ps/tops", "ps/tops-activewear", "ps/tops-polos-knits", "ps/tops-polos-knits-polos", "ps/tops-polos-knits-quarter-zip", "ps/tops-polos-knits-sweaters", "ps/tops-sweatshirts-fleece", "ps/tops-sweatshirts-fleece-crewneck", "ps/tops-sweatshirts-fleece-hooded", "ps/tops-sweatshirts-fleece-zips", "ps/tops-t-shirts", "ps/tops-t-shirts-longsleeve", "ps/tops-t-shirts-shortsleeve", "ps/tops-t-shirts-tanktops", "ps/tops-wovens", "ps/tops-wovens-dressshirts", "ps/tops-wovens-fishingshirts", "ps/uv-protection", "ps/youth", "ps/youth-bottoms", "ps/youth-tops", "samples", "welcometossactivewear"]);
  var SITE_IMAGES = "https://main--ssactivewear--oharris69.aem.page/images/";
  var OVERSIZED_SVGS = {
    "fast_operate_dp.svg": "fast-operate-dp.png",
    "fast_operate_mb.svg": "fast-operate-mb.png",
    "linkIQ_logo.svg": "linkiq-logo.png",
    "4-marks-printing-logo.svg": "4-marks-printing-logo.png"
  };
  function getPageUrl(element, payload) {
    const p = payload || {};
    const candidates = [
      p.url,
      p.originalURL,
      p.params && p.params.originalURL,
      p.document && p.document.location && p.document.location.href
    ];
    const doc = element.ownerDocument || element;
    if (doc) {
      const canonical = doc.querySelector && doc.querySelector('link[rel="canonical"]');
      if (canonical) candidates.push(canonical.getAttribute("href"));
      const xdefault = doc.querySelector && doc.querySelector('link[rel="alternate"][hreflang="x-default"]');
      if (xdefault) candidates.push(xdefault.getAttribute("href"));
    }
    return candidates.find((c) => c && /^https?:\/\//.test(c) && !/localhost/.test(c)) || "";
  }
  function findPageSelectors(template, pageUrl) {
    if (!template) return null;
    const target = normalizeUrl(pageUrl);
    if (!target) return null;
    const instances = template.pageInstances;
    if (instances) {
      const list = Array.isArray(instances) ? instances : Object.keys(instances).map((url) => ({ url, cleanup: instances[url] }));
      const hit = list.find((i) => i && normalizeUrl(i.url) === target);
      if (hit) {
        const sels = hit.pageCleanup || hit.cleanup || hit.selectors;
        if (Array.isArray(sels)) return sels;
      }
    }
    const pageCleanup = template.pageCleanup;
    if (pageCleanup && typeof pageCleanup === "object") {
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
    return el === contentRoot || el.contains(contentRoot);
  }
  function replayPageCleanup(element, selectors, contentRoot) {
    selectors.forEach((entry) => {
      const selector = typeof entry === "string" ? entry : entry && entry.selector;
      if (!selector) return;
      const matches = safeQueryAll(element, selector);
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
  function transform(hookName, element, payload) {
    if (hookName === "beforeTransform") {
      const template = payload && payload.template;
      const contentRoot = getContentRoot(element);
      const pageSelectors = findPageSelectors(template, getPageUrl(element, payload));
      if (pageSelectors) {
        replayPageCleanup(element, pageSelectors, contentRoot);
      }
      applyCatalogRules(element, contentRoot);
      safeQueryAll(element, 'a[href^="javascript"]').forEach((a) => {
        const m = /(?:openWindow|downloadFile)\(\s*['"]([^'"]+)['"]/.exec(decodeURIComponent(a.getAttribute("href") || ""));
        if (m) a.setAttribute("href", new URL(m[1], "https://www.ssactivewear.com/").href);
        else if (/openDesignsDN/.test(a.getAttribute("href") || "")) a.setAttribute("href", "https://www.ssactivewear.com/Home/DesignDN.aspx?ID=Designs");
        else if (/showAlert\(.*login/i.test(decodeURIComponent(a.getAttribute("href") || ""))) a.setAttribute("href", "https://www.ssactivewear.com/myaccount/login");
      });
      safeQueryAll(element, 'div[class*="rm_h"], span[class*="rm_h"]').forEach((el) => {
        const cls = [...el.classList].find((c) => /^rm_h[1-6]$/.test(c));
        if (cls && !el.children.length && /^[$]?[\d.,]+\s*[A-Za-z+%*]{0,3}$/.test(el.textContent.trim())) {
          el.classList.remove(cls);
        }
      });
      (template && template.removeSelectors || []).forEach((selector) => {
        safeQueryAll(element, selector).forEach((el) => {
          if (el.isConnected && !isProtected(el, contentRoot)) el.remove();
        });
      });
      safeQueryAll(element, "#__responsibleproducts > div").forEach((box) => {
        if (!box.textContent.trim()) return;
        box.querySelectorAll("u").forEach((u) => u.replaceWith(...u.childNodes));
        const p = box.ownerDocument.createElement("p");
        p.append(...box.childNodes);
        box.replaceWith(p);
      });
      safeQueryAll(element, "#M_M_zBread ul.breadcrumbs > ul").forEach((inner) => {
        const outer = inner.parentElement;
        if (!outer) return;
        outer.append(...inner.children);
        inner.remove();
      });
      safeQueryAll(element, ".sitemap .group > b").forEach((b) => {
        const label = (b.textContent || "").replace(/\s+/g, " ").trim();
        if (!label) return;
        const h3 = b.ownerDocument.createElement("h3");
        h3.textContent = label;
        b.replaceWith(h3);
      });
      safeQueryAll(element, ".sitemap .group > a.accent").forEach((a) => {
        const label = (a.textContent || "").replace(/\s+/g, " ").trim();
        if (!label) return;
        const h3 = a.ownerDocument.createElement("h3");
        const link2 = a.ownerDocument.createElement("a");
        link2.href = a.getAttribute("href") || "";
        link2.textContent = label;
        h3.append(link2);
        a.replaceWith(h3);
      });
      const slug = (t) => t.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s/g, "-");
      const brandIds = {};
      safeQueryAll(element, ".brand-group").forEach((group) => {
        const doc = group.ownerDocument;
        const heading = group.querySelector(":scope > .brand-group-heading");
        if (heading) {
          const label = (heading.textContent || "").replace(/\s+/g, " ").replace(/\s*\(/, " (").trim();
          const h3 = doc.createElement("h3");
          h3.textContent = label;
          heading.replaceWith(h3);
          if (group.id) brandIds[group.id] = slug(label);
        }
        const brands = group.querySelector(":scope > .brands");
        if (brands) {
          const ul = doc.createElement("ul");
          [...brands.querySelectorAll("a[href]")].forEach((a) => {
            const li = doc.createElement("li");
            const link2 = doc.createElement("a");
            link2.href = a.getAttribute("href");
            link2.textContent = (a.textContent || "").trim();
            li.append(link2);
            ul.append(li);
          });
          brands.replaceWith(ul);
        }
      });
      safeQueryAll(element, '.brand-navigation a[href^="#"]').forEach((a) => {
        const id = decodeURIComponent((a.getAttribute("href") || "").slice(1));
        if (brandIds[id] !== void 0) a.setAttribute("href", `#${brandIds[id]}`);
      });
      if (element.querySelector("#productMainContainer.itemPage")) {
        const doc = element.ownerDocument;
        const retag = (el, tag) => {
          const h = doc.createElement(tag);
          h.append(...el.childNodes);
          el.replaceWith(h);
          return h;
        };
        safeQueryAll(element, "#M_M_zTitle h3.style-title").forEach((h) => retag(h, "h1"));
        safeQueryAll(element, "#M_M_zInfo > label").forEach((l) => {
          const label = (l.textContent || "").replace(/\s+/g, " ").trim();
          if (!label) {
            l.remove();
            return;
          }
          const h2 = doc.createElement("h2");
          h2.textContent = label;
          l.replaceWith(h2);
        });
        safeQueryAll(element, "#M_M_zComparable h4").forEach((h) => retag(h, "h2"));
        safeQueryAll(element, '#M_M_zRegisterPL a[href*="/myaccount/login"]').forEach((a) => {
          if (a.closest("strong, em, b")) return;
          const strong = doc.createElement("strong");
          a.replaceWith(strong);
          strong.append(a);
        });
      }
      safeQueryAll(element, "a.rm_btn").forEach((a) => {
        if (a.closest("strong, em, b")) return;
        const strong = a.ownerDocument.createElement("strong");
        a.replaceWith(strong);
        strong.append(a);
      });
    }
    if (hookName === "afterTransform") {
      const contentRoot = getContentRoot(element);
      safeQueryAll(element, "img[src]").forEach((img) => {
        const src2 = img.getAttribute("src").split("?")[0];
        const name = Object.keys(OVERSIZED_SVGS).find((svg) => src2.endsWith(`/${svg}`));
        if (name) img.setAttribute("src", `${SITE_IMAGES}${OVERSIZED_SVGS[name]}`);
      });
      CHROME_SELECTORS.forEach((selector) => {
        safeQueryAll(element, selector).forEach((el) => {
          if (!el.isConnected || isProtected(el, contentRoot)) return;
          el.remove();
        });
      });
      safeQueryAll(element, 'div[class*="rm_h"], span[class*="rm_h"]').forEach((el) => {
        if (el.closest("table")) return;
        const cls = [...el.classList].find((c) => /^rm_h[1-6]$/.test(c));
        if (!cls || el.querySelector("div, p, ul, ol, table, img") || !el.textContent.trim()) return;
        const h = el.ownerDocument.createElement(`h${cls.slice(-1)}`);
        h.append(...el.childNodes);
        el.replaceWith(h);
      });
      safeQueryAll(element, "div, span, p").forEach((el) => {
        if (!el.isConnected || el.closest("table")) return;
        const t = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (/^(word ){20,}word$/.test(t) || /^(mmMwWLliI0fiflO&1\s*)+$/.test(t) || /^(mgctlbx\S*\s*)+$/.test(t)) el.remove();
      });
      safeQueryAll(element, "br").forEach((br) => {
        var _a;
        if (br.parentElement === element && !((_a = br.previousElementSibling) == null ? void 0 : _a.matches("p, ul, ol, table, h1, h2, h3, h4, h5, h6"))) br.remove();
      });
      NON_CONTENT_SELECTORS.forEach((selector) => {
        safeQueryAll(element, selector).forEach((el) => el.remove());
      });
      safeQueryAll(element, 'hr[class*="rm_"]').forEach((hr) => hr.remove());
      safeQueryAll(element, "iframe").forEach((iframe) => {
        if (iframe.closest(".rm_map-wrap") || iframe.closest("table")) return;
        if (contentRoot && contentRoot.contains(iframe)) return;
        iframe.remove();
      });
      const spanishPage = (() => {
        try {
          return /^es-us\./i.test(new URL(getPageUrl(element, payload)).hostname);
        } catch (e) {
          return false;
        }
      })();
      safeQueryAll(element, "a[href]").forEach((a) => {
        const href = a.getAttribute("href");
        if (spanishPage && (/^\/es-us(\/|$)/.test(href) || /^\/fragments\//.test(href))) return;
        let url;
        try {
          url = new URL(href, spanishPage ? "https://es-us.ssactivewear.com/" : void 0);
        } catch (e) {
          return;
        }
        const spanishLink = /^es-us\.ssactivewear\.com$/i.test(url.hostname);
        if (!spanishLink && !/^(www\.)?ssactivewear\.com$/i.test(url.hostname) || url.search) return;
        const key = url.pathname.toLowerCase().replace(/[^a-z0-9/]+/g, "-").replace(/-+(\/|$)/g, "$1").replace(/^\/+|\/+$/g, "") || "index";
        if (spanishPage || spanishLink) {
          if (MIGRATED_PATHS_ES.has(key)) a.setAttribute("href", `/es-us${key === "index" ? "/" : `/${key}`}${url.hash}`);
          else if (spanishPage) a.setAttribute("href", `https://es-us.ssactivewear.com${url.pathname}${url.hash}`);
        } else if (MIGRATED_PATHS.has(key)) {
          a.setAttribute("href", `${key === "index" ? "/" : `/${key}`}${url.hash}`);
        }
      });
      const GENERIC_LINK = /^(learn more|here|click here|más información|aquí)$/i;
      const LINK_TEXT_FIXES = [
        ["/about/sustainability/responsible-products", "Learn More About Responsible Products", "M\xE1s informaci\xF3n sobre productos responsables"],
        ["/about/sustainability/corporate-responsibility", "Learn More About Corporate Responsibility", "M\xE1s informaci\xF3n sobre responsabilidad corporativa"],
        ["/about/sustainability/compliance", "Learn More About Compliance", "M\xE1s informaci\xF3n sobre cumplimiento"],
        ["/marketing/edi", "Learn More About Customer Integrations", "M\xE1s informaci\xF3n sobre integraciones de clientes"],
        ["/about/business-solutions/fast", "Learn More About FAST", "M\xE1s informaci\xF3n sobre FAST"],
        ["/about/business-solutions/zero-touch", "Learn More About ZeroTouch", "M\xE1s informaci\xF3n sobre ZeroTouch"],
        ["/marketing", "Learn More About Marketing Tools", "M\xE1s informaci\xF3n sobre herramientas de marketing"],
        ["/ps/ninja-transfers", "visit Ninja Transfers", "visite Ninja Transfers"],
        ["/download/printingtips", "Learn More About Printing Tips", "M\xE1s informaci\xF3n sobre consejos de impresi\xF3n"],
        ["/helpcenter/dropshipfreight", "Learn more about drop-ship freight", "M\xE1s informaci\xF3n sobre el flete de env\xEDo directo"],
        ["/collections/24-hour-rush", "in the 24-Hour Rush collection", "en la colecci\xF3n 24-Hour Rush"],
        ["/ordering-information/rush-ordering", "Learn more about rush ordering", "M\xE1s informaci\xF3n sobre pedidos expr\xE9s"],
        ["/catalogs/printedcatalogs", "Printed Catalogs", "Cat\xE1logos impresos"],
        ["/catalogs", "on our Catalogs page", "En nuestra p\xE1gina de cat\xE1logos"],
        ["/inforequest", "on the information request page", "en la p\xE1gina de solicitud de informaci\xF3n"],
        ["/DC_Closures_Announcement_7_31_26.pdf", "in the transition announcement (PDF)", "en el anuncio de la transici\xF3n (PDF)"]
      ];
      safeQueryAll(element, "a[href]").forEach((a) => {
        const text3 = a.textContent.trim();
        if (!GENERIC_LINK.test(text3)) return;
        const path = a.getAttribute("href").split(/[?#]/)[0].replace(/\/$/, "");
        const fix = LINK_TEXT_FIXES.find(([end]) => path.toLowerCase().endsWith(end.toLowerCase()));
        if (!fix) return;
        const spanish = /^(más información|aquí)$/i.test(text3);
        a.textContent = spanish ? fix[2] : fix[1];
        const before = a.previousSibling;
        if (spanish && before && before.nodeType === 3 && /clic\s*$/.test(before.textContent)) {
          before.textContent = before.textContent.replace(/clic\s*$/, "clic en ");
        }
      });
      const docForTables = payload && payload.document;
      if (docForTables) {
        safeQueryAll(element, "table").forEach((table) => {
          if (table.parentElement && table.parentElement.closest("table")) return;
          const first = table.querySelector("tr");
          const cells = first ? [...first.children].filter((c) => /^(TD|TH)$/.test(c.tagName)) : [];
          if (cells.length < 2) return;
          const nameRow = docForTables.createElement("tr");
          const nameCell = docForTables.createElement("th");
          nameCell.setAttribute("colspan", String(cells.length));
          nameCell.textContent = "Table Comparison";
          nameRow.append(nameCell);
          first.parentElement.insertBefore(nameRow, first);
        });
      }
      const doc = payload && payload.document;
      if (doc && element === doc.body) {
        const KEEP_LEVEL_BLOCKS = /^(cards[- ]feature|table[- ]product[- ]specs)\b/i;
        const blockNameOf = (h) => {
          const table = h.closest("table");
          const cell = table && table.querySelector("tr > th, tr > td");
          return cell ? cell.textContent.trim() : "";
        };
        const stack = [];
        safeQueryAll(element, "h1, h2, h3, h4, h5, h6").forEach((h) => {
          const orig = Number(h.tagName[1]);
          while (stack.length && stack[stack.length - 1].orig >= orig) stack.pop();
          const target = stack.length ? Math.min(orig, stack[stack.length - 1].level + 1) : orig;
          if (target !== orig && orig >= 5 && !KEEP_LEVEL_BLOCKS.test(blockNameOf(h))) {
            const p = doc.createElement("p");
            const strong = doc.createElement("strong");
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
      safeQueryAll(element, "*").forEach((el) => {
        TRACKING_ATTRS.forEach((attr) => {
          if (el.hasAttribute(attr)) el.removeAttribute(attr);
        });
        [...el.attributes].forEach((attr) => {
          if (/^data-(gtm|ga|track|analytics|optanon)/i.test(attr.name)) el.removeAttribute(attr.name);
        });
      });
    }
  }

  // tools/importer/transformers/ssactivewear-sections.js
  var MARKER_ATTR = "data-excat-section-id";
  var FIRST_ATTR = "data-excat-section-first";
  function safeQueryAll2(root, selector) {
    try {
      return [...root.querySelectorAll(selector)];
    } catch (e) {
      return [];
    }
  }
  function isMeaningful(el) {
    if ((el.textContent || "").trim()) return true;
    return !!el.querySelector("img, picture, video, iframe, svg, table, form, input");
  }
  function collectSectionElements(element, sections) {
    const claimed = /* @__PURE__ */ new Set();
    const entries = [];
    sections.forEach((section) => {
      const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
      selectors.filter(Boolean).forEach((selector) => {
        safeQueryAll2(element, selector).forEach((el) => {
          if (claimed.has(el) || !isMeaningful(el)) return;
          claimed.add(el);
          entries.push({ el, section });
        });
      });
    });
    const outer = entries.filter(({ el }) => !entries.some((o) => o.el !== el && o.el.contains(el)));
    outer.sort((a, b) => {
      if (a.el === b.el) return 0;
      return a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1;
    });
    return outer;
  }
  function findSection(sections, id) {
    return sections.find((s) => s.id === id);
  }
  function transform2(hookName, element, payload) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;
    const document = element.ownerDocument || payload.document;
    if (hookName === "beforeTransform") {
      const entries = collectSectionElements(element, sections);
      if (!entries.length) return;
      for (let i = entries.length - 1; i >= 0; i -= 1) {
        const { el, section } = entries[i];
        if (!el.parentNode) continue;
        const isFirst = i === 0;
        if (isFirst && !section.style) continue;
        const hr = document.createElement("hr");
        if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
        if (isFirst) hr.setAttribute(FIRST_ATTR, "true");
        el.parentNode.insertBefore(hr, el);
      }
    }
    if (hookName === "afterTransform") {
      const markers = safeQueryAll2(element, `hr[${MARKER_ATTR}]`);
      for (let i = markers.length - 1; i >= 0; i -= 1) {
        const hr = markers[i];
        const section = findSection(sections, hr.getAttribute(MARKER_ATTR));
        if (section && section.style && hr.parentNode) {
          const metadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          hr.parentNode.insertBefore(metadata, hr.nextSibling);
        }
        hr.removeAttribute(MARKER_ATTR);
        if (hr.hasAttribute(FIRST_ATTR)) {
          hr.remove();
        }
      }
      safeQueryAll2(element, `hr[${FIRST_ATTR}]`).forEach((hr) => hr.remove());
    }
  }

  // tools/importer/parsers/dropdown-nav.js
  function parse8(element, { document }) {
    const labelEl = element.querySelector(":scope > label, label.label_plus, label") || element.querySelector("h1, h2, h3, h4, h5, h6, strong");
    const labelText = labelEl ? labelEl.textContent.replace(/\s+/g, " ").trim() : "";
    const labelCell = document.createElement("p");
    labelCell.textContent = labelText || "Menu";
    let list = element.querySelector("article ul, article ol, ul, ol");
    if (list) {
      list = list.cloneNode(true);
    } else {
      list = document.createElement("ul");
      element.querySelectorAll("a[href]").forEach((a) => {
        const li = document.createElement("li");
        li.append(a.cloneNode(true));
        list.append(li);
      });
    }
    const listed = new Set([...list.querySelectorAll("a[href]")].map((a) => a.getAttribute("href") + a.textContent.trim()));
    element.querySelectorAll("a[href]").forEach((a) => {
      const key = a.getAttribute("href") + a.textContent.trim();
      if (!listed.has(key) && !a.closest("ul, ol")) {
        const li = document.createElement("li");
        li.append(a.cloneNode(true));
        list.append(li);
        listed.add(key);
      }
    });
    const cells = [];
    if (list.querySelector("a[href]") || list.textContent.trim()) {
      cells.push([labelCell, list]);
    } else {
      cells.push([labelCell, ""]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "dropdown-nav", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/ssactivewear-sidebar-fragment.js
  var FRAGMENT_PATH = "/fragments/sidebar-nav";
  var BLOCK_NAME = "dropdown-nav";
  function transform3(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const { document, params } = payload;
    const blocks = (payload.pageBlocks || []).filter((b) => b.name === BLOCK_NAME && b.element && element.contains(b.element));
    if (!blocks.length) return;
    const holder = document.createElement("div");
    const first = blocks[0].element;
    const anchor = document.createElement("div");
    first.before(anchor);
    blocks.forEach(({ element: el }) => {
      holder.append(el);
      try {
        parse8(el, { document, url: payload.url, params });
      } catch (e) {
        console.error("sidebar-nav fragment: dropdown-nav parse failed", e);
      }
    });
    let fragmentPath = FRAGMENT_PATH;
    try {
      if (/^es-us\./i.test(new URL(params && params.originalURL).hostname)) fragmentPath = `/es-us${FRAGMENT_PATH}`;
    } catch (e) {
    }
    const link2 = document.createElement("a");
    link2.href = fragmentPath;
    link2.textContent = fragmentPath;
    const fragmentBlock = WebImporter.Blocks.createBlock(document, { name: "Fragment", cells: [[link2]] });
    anchor.replaceWith(fragmentBlock);
    if (params) {
      params.fragments = params.fragments || [];
      if (!params.fragments.some((f) => f.path === fragmentPath)) {
        params.fragments.push({ element: holder, path: fragmentPath });
      }
    }
  }

  // tools/importer/import-product-listing.js
  var PAGE_TEMPLATE = {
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
      'a[href*="ps_LoadMore"]',
      'a[href*="scrollToTop"]',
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
  var parsers = {
    "product-listing": parse,
    "category-banner": parse2,
    "accordion-faq": parse3,
    "columns-media": parse4,
    "cards-feature": parse5,
    "steps": parse6,
    "embed-iframe": parse7
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [transform3];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin.replace("//es-us.", "//www.")}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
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
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const targets = [];
      (section.selector || []).forEach((s) => {
        try {
          document.querySelectorAll(s).forEach((el) => {
            if (!el.hasAttribute("data-excat-section")) targets.push(el);
          });
        } catch (e) {
        }
      });
      if (!targets.length) return section;
      targets.forEach((el) => el.setAttribute("data-excat-section", String(i)));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_product_listing_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const localePrefix = /^es-us\./i.test(new URL(params.originalURL).hostname) ? "/es-us" : "";
      const path = WebImporter.FileUtils.sanitizePath(`${localePrefix}${rawPath === "" ? "/index" : rawPath}`);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_product_listing_exports);
})();
