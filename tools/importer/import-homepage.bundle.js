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

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-banner.js
  var VARIANTS = [
    ["/helpcenter/contact-us", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-help-img.rm_border-top.rm_border-12.rm_border-sky-blue.rm_d-flex-column.rm_align-items-center.rm_justify-content-center", "centered"]
  ];
  var SKIP_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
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
      const src = imgSrc(img);
      if (src) img.setAttribute("src", src);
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
        const src = imgSrc(node);
        if (src) out.push(makeImg(document, src, node.getAttribute("alt")));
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
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
  function parse(element, { document, params }) {
    const content = toContent(element, document, []);
    let img = content.find((n) => n.tagName === "IMG");
    if (!img) img = bgImage(element, document) || [...element.querySelectorAll('[style*="background"]')].map((n) => bgImage(n, document)).find(Boolean) || null;
    const body = content.filter((n) => n !== img);
    const cells = img ? [[img], [body.length ? body : ""]] : [[body.length ? body : ""]];
    const helpLook = element.matches(".rm_bg-help-img") || !!element.querySelector(".rm_bg-help-img");
    const variant = resolveVariant(element, document, params, VARIANTS, helpLook ? "centered" : null);
    const block = WebImporter.Blocks.createBlock(document, { name: blockName("hero-banner", variant), cells });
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
  function makeImg2(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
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
      const src = imgSrc2(img);
      if (src) img.setAttribute("src", src);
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
        const src = imgSrc2(node);
        if (src) out.push(makeImg2(document, src, node.getAttribute("alt")));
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
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
  function parse2(element, { document, params }) {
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

  // tools/importer/parsers/product-color-swatches.js
  var VARIANTS3 = [
    ["/brands", "main.content > div.brand-navigation", "alt"],
    ["/about/business-solutions/fast", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(2)", null],
    ["/about/business-solutions/fast", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(3)", null],
    ["/about/business-solutions/zero-touch", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(2)", null],
    ["/about/business-solutions/zero-touch", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_bg-quaternary.rm_border-top.rm_border-12.rm_border-matcha-green > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(3)", null],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(2)", null],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(3)", null],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(4)", null],
    ["/embellishmentsolutions", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(2) > div.rm_mw-lg-75.rm_mx-auto > div > div > div:nth-child(5)", null],
    ["/marketing/edi", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div.rm_d-flex.rm_flex-column.rm_flex-lg-row.rm_gap-11", null],
    ["/download/printingtips", "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_row.rm_row-cols-1.rm_row-cols-md-2.rm_row-cols-lg-3.rm_gy-6.rm_undefined", "alt"],
    ["/helpcenter", "#res_mod > div > div.rm_d-flex-column.rm_gap-9.rm_gap-lg-12.rm_text-primary > div:nth-child(1) > div > div", "alt"],
    ["/helpcenter/shipping", "#ship_cov > div:nth-child(2) > div > div.rm_d-flex-column.rm_gap-8.rm_align-items-center > div.rm_row.rm_justify-content-center.rm_w-100.rm_mw-lg-75.rm_mw-xl-50.rm_bullets", "alt"],
    ["/marketing/eswatches", "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_row.rm_row-cols-1.rm_row-cols-md-2.rm_row-cols-lg-3.rm_gy-6.rm_undefined", "alt"]
  ];
  var SKIP_TAGS3 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS3 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS3 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc3(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg3(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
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
      const src = imgSrc3(img);
      if (src) img.setAttribute("src", src);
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
        const src = imgSrc3(node);
        if (src) out.push(makeImg3(document, src, node.getAttribute("alt")));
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
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
  var STEP_NUM_RE = /^\s*\d{1,3}\s*[.)]?\s*$/;
  function readStep(element, document) {
    const root = unwrap2(element);
    const kids = [...root.children].filter((c) => c.textContent.trim() || c.querySelector("img"));
    if (kids.length < 2) return null;
    const first = kids[0];
    if (!STEP_NUM_RE.test(first.textContent) || first.querySelector("img")) return null;
    const body = [];
    kids.slice(1).forEach((k) => toContent3(wrapOne(k, document), document, body));
    return { number: first.textContent.trim(), body };
  }
  function wrapOne(node, document) {
    const w = document.createElement("div");
    w.append(node.cloneNode(true));
    return w;
  }
  function colorOf(el) {
    const nodes = [el, ...el.querySelectorAll("[style]")];
    for (const n of nodes) {
      const st = n.getAttribute("style") || "";
      const m = /background(?:-color)?\s*:\s*(#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\))/i.exec(st);
      if (m) return m[1];
    }
    return "";
  }
  function itemRow(item, document) {
    const content = toContent3(wrapOne(item, document), document, []);
    const img = content.find((n) => n.tagName === "IMG");
    const rest = content.filter((n) => n !== img);
    const color = !img && colorOf(item);
    let chip = "";
    if (img) chip = img;
    else if (color) {
      chip = document.createElement("p");
      chip.textContent = color;
    }
    return [chip, rest.length ? rest : ""];
  }
  function bgUrl(el) {
    const st = el.getAttribute("style") || "";
    const m = /background(?:-image)?\s*:[^;]*url\(\s*(?:&quot;|['"])?([^'")&]+)(?:&quot;|['"])?\s*\)/i.exec(st);
    return m ? m[1] : "";
  }
  function parseProductSwatches(element, document) {
    const holder = element.id === "colorSwatch" ? element : element.querySelector("#colorSwatch, .itemColors");
    if (!holder) return false;
    const cells = [];
    const intro = element.querySelector(".colorname");
    if (intro && intro.textContent.trim()) {
      const p = document.createElement("p");
      p.textContent = intro.textContent.replace(/\s+/g, " ").trim();
      cells.push(["", p]);
    }
    let items = [...holder.querySelectorAll(":scope > a, a")];
    if (!items.length) items = [...holder.querySelectorAll(":scope > span, :scope > strong")];
    if (!items.length) items = [...holder.children];
    items.forEach((a) => {
      const name = (a.textContent || "").replace(/\s+/g, " ").trim();
      const img = a.querySelector && a.querySelector("img");
      const url = bgUrl(a) || img && (img.getAttribute("data-src") || img.getAttribute("src")) || "";
      if (!name && !url) return;
      const chip = url ? makeImg3(document, url, name) : "";
      const label = document.createElement("p");
      label.textContent = name;
      const pms = (a.getAttribute("title") || "").trim();
      if (chip && pms) chip.alt = `${name} (${pms})`;
      cells.push([chip, label]);
    });
    [...element.querySelectorAll("p")].filter((p) => !holder.contains(p) && p.textContent.trim()).forEach((p) => {
      const note = document.createElement("p");
      note.textContent = p.textContent.replace(/\s+/g, " ").trim();
      cells.push(["", note]);
    });
    if (!cells.length) cells.push(["", ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "product-color-swatches", cells });
    element.replaceWith(block);
    return true;
  }
  function parse3(element, { document, params }) {
    if (parseProductSwatches(element, document)) return;
    const cells = [];
    const step = readStep(element, document);
    if (step) {
      const label = document.createElement("p");
      label.textContent = step.number;
      cells.push([label, step.body.length ? step.body : ""]);
    } else {
      const root = unwrap2(element);
      let items = [...root.querySelectorAll("li")].filter((li) => !li.querySelector("li"));
      if (!items.length) {
        const links = [...root.querySelectorAll("a[href]")];
        items = links.map((a) => {
          let cur = a;
          while (cur.parentElement && cur.parentElement !== root && cur.parentElement.querySelectorAll("a[href]").length === 1) cur = cur.parentElement;
          return cur;
        });
      }
      if (!items.length) {
        items = [...root.children].filter((c) => c.textContent.trim() || c.querySelector("img") || colorOf(c));
      }
      items.forEach((item) => cells.push(itemRow(item, document)));
      const used = new Set(items);
      const extra = [];
      [...root.childNodes].forEach((n) => {
        if (n.nodeType === 1 && [...used].some((u) => n === u || n.contains(u) || u.contains(n))) return;
        if (n.textContent.trim()) toContent3(wrapOne(n, document), document, extra);
      });
      if (extra.length) cells.unshift(["", extra]);
    }
    if (!cells.length) cells.push(["", ""]);
    if (!step && cells.every((r) => r[0] === "")) cells.forEach((r) => r.splice(0, 1));
    const variant = resolveVariant3(element, document, params, VARIANTS3);
    const block = WebImporter.Blocks.createBlock(document, { name: blockName3("product-color-swatches", variant), cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cta-banner.js
  var SKIP_TAGS4 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS4 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS4 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc4(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg4(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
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
      const src = imgSrc4(img);
      if (src) img.setAttribute("src", src);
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
        const src = imgSrc4(node);
        if (src) out.push(makeImg4(document, src, node.getAttribute("alt")));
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
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
  function parse4(element, { document }) {
    const links = [...element.querySelectorAll("a[href]")].filter((a) => a.textContent.trim());
    const actionsBox = links.length ? links[0].closest("div") : null;
    const textRoot = element.cloneNode(true);
    if (links.length) {
      const marks = new Set(links.map((a) => a.getAttribute("href") + a.textContent.trim()));
      textRoot.querySelectorAll("a[href]").forEach((a) => {
        if (marks.has(a.getAttribute("href") + a.textContent.trim())) a.remove();
      });
    }
    const text = toContent4(textRoot, document, []).filter((n) => n.textContent.trim());
    if (text[0] && text[0].tagName === "P" && !text.some((n) => /^H\d$/.test(n.tagName))) {
      const h = document.createElement("h3");
      [...text[0].childNodes].forEach((c) => h.append(c));
      text[0] = h;
    }
    const actions = links.map((a, i) => {
      const p = document.createElement("p");
      const link = document.createElement("a");
      link.href = a.getAttribute("href");
      link.textContent = a.textContent.replace(/\s+/g, " ").trim();
      const wrap = document.createElement(i === 0 ? "strong" : "em");
      wrap.append(link);
      p.append(wrap);
      return p;
    });
    const cells = [[text.length ? text : "", actions.length ? actions : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "cta-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-testimonials.js
  var SKIP_TAGS5 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS5 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS5 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc5(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg5(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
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
      const src = imgSrc5(img);
      if (src) img.setAttribute("src", src);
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
        const src = imgSrc5(node);
        if (src) out.push(makeImg5(document, src, node.getAttribute("alt")));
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
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
  function parse5(element, { document }) {
    const cells = [];
    const heading = [...element.querySelectorAll("h1, h2, h3, h4, .rm_h2, .rm_h3")].find((h) => h.textContent.trim());
    if (heading) {
      const h = document.createElement("h2");
      h.textContent = heading.textContent.replace(/\s+/g, " ").trim();
      cells.push([h]);
    }
    let slides = [...element.querySelectorAll(".slick-slide:not(.slick-cloned)")];
    if (!slides.length) slides = [...element.querySelectorAll('.slick-slide, [class*="slide"]')];
    const seen = /* @__PURE__ */ new Set();
    slides.forEach((slide) => {
      const quoteEl = slide.querySelector('[class*="rm_fs-6"], blockquote, q') || slide.querySelector("div");
      const quote = quoteEl ? quoteEl.textContent.replace(/\s+/g, " ").trim() : "";
      if (!quote || seen.has(quote)) return;
      seen.add(quote);
      const qp = document.createElement("p");
      qp.textContent = quote;
      const img = slide.querySelector("img");
      const logo = img && imgSrc5(img) ? makeImg5(document, imgSrc5(img), img.getAttribute("alt")) : "";
      const who = [];
      const nameEl = slide.querySelector(".rm_fw-semibold");
      if (nameEl) {
        const p = document.createElement("p");
        const s = document.createElement("strong");
        s.textContent = nameEl.textContent.trim();
        p.append(s);
        who.push(p);
      }
      const since = slide.querySelector(".rm_fs-sm");
      if (since) {
        const p = document.createElement("p");
        p.textContent = since.textContent.trim();
        who.push(p);
      }
      cells.push([qp, logo, who.length ? who : ""]);
    });
    if (!cells.length) cells.push([toContent5(element, document, [])]);
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-testimonials", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-logos.js
  var SKIP_TAGS6 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS6 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS6 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc6(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg6(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    return img;
  }
  function trimEdges6(el) {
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
  function cleanClone6(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src = imgSrc6(img);
      if (src) img.setAttribute("src", src);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges6);
    return clone;
  }
  function headingLevel6(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage6(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg6(document, m[1], "") : null;
  }
  function isInlineOnly6(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS6.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS6.has(c.tagName)) return false;
      if (headingLevel6(c)) return false;
      return isInlineOnly6(c);
    });
  }
  function toContent6(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone6(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges6(p);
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
      if (SKIP_TAGS6.has(tag)) return;
      const level = headingLevel6(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly6(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone6(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent6(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src = imgSrc6(node);
        if (src) out.push(makeImg6(document, src, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc6(img)) out.push(makeImg6(document, imgSrc6(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
      if (KEEP_BLOCK_TAGS6.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly6(node)) {
          toContent6(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone6(node));
        return;
      }
      if (INLINE_TAGS6.has(tag) && isInlineOnly6(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent6(node, document, []);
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
      const bg = bgImage6(node, document);
      if (isInlineOnly6(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent6(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent6(node, document, out);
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
  var SPRITE_LINKS = {
    "adidas-2": "/ps/adidas",
    "american_apparel-2": "/ps/american_apparel",
    tultex: "/ps/tultex",
    gildan: "/ps/gildan",
    yp_classics: "/ps/yp_classics",
    core365: "/ps/core365",
    columbia: "/ps/columbia",
    "next_level-2": "/ps/next_level",
    "comfort_colors-1": "/ps/comfort_colors",
    "independent_trading_company-1": "/ps/independent_trading_co",
    richardson: "/ps/richardson",
    "team_365-2": "/ps/team_365"
  };
  function brandName(key) {
    const k = (key || "").replace(/__\w+$/, "").replace(/-\d+$/, "");
    return k.split(/[_-]+/).filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }
  function abs(href) {
    return /^https?:/.test(href) ? href : `https://www.ssactivewear.com${href}`;
  }
  function parse6(element, { document }) {
    let root = unwrap3(element);
    let tiles = [...root.children];
    if (tiles.length === 1) tiles = [...tiles[0].children];
    const cells = [];
    tiles.forEach((tile) => {
      const a = tile.querySelector("a[href]");
      const use = tile.querySelector("svg use");
      const spriteId = use ? (use.getAttribute("href") || use.getAttribute("xlink:href") || "").replace(/^#/, "") : "";
      const spriteKey = spriteId.replace(/__\w+$/, "");
      const img = tile.querySelector("img");
      let href = a ? a.getAttribute("href") : "";
      if (!href && SPRITE_LINKS[spriteKey]) href = abs(SPRITE_LINKS[spriteKey]);
      if (!href && spriteKey) href = abs(`/ps/${spriteKey.replace(/-\d+$/, "")}`);
      let label = a ? a.textContent.trim() : "";
      if (!label && a) {
        const al = a.getAttribute("aria-label") || a.getAttribute("aria-labelledby") || a.getAttribute("title") || "";
        const m = /view\s+(.+?)\s+products/i.exec(al);
        if (m) label = brandName(m[1]);
      }
      if (!label && img) label = img.getAttribute("alt") || "";
      if (!label && spriteKey) label = brandName(spriteKey);
      if (!label && href) label = brandName(href.split("/").filter(Boolean).pop());
      if (!label) label = tile.textContent.replace(/\s+/g, " ").trim();
      if (!label && !img) return;
      const cell = [];
      if (img && (img.getAttribute("data-src") || img.getAttribute("src"))) {
        cell.push(makeImg6(document, img.getAttribute("data-src") || img.getAttribute("src"), img.getAttribute("alt") || label));
      }
      const p = document.createElement("p");
      if (href) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label || href;
        p.append(link);
      } else {
        p.textContent = label;
      }
      cell.push(p);
      cells.push([cell]);
    });
    if (!cells.length) cells.push([toContent6(element, document, [])]);
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-logos", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-comparison.js
  var SKIP_TAGS7 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS7 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS7 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc7(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg7(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    return img;
  }
  function trimEdges7(el) {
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
  function cleanClone7(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src = imgSrc7(img);
      if (src) img.setAttribute("src", src);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges7);
    return clone;
  }
  function headingLevel7(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage7(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg7(document, m[1], "") : null;
  }
  function isInlineOnly7(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS7.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS7.has(c.tagName)) return false;
      if (headingLevel7(c)) return false;
      return isInlineOnly7(c);
    });
  }
  function toContent7(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone7(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges7(p);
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
      if (SKIP_TAGS7.has(tag)) return;
      const level = headingLevel7(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly7(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone7(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent7(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src = imgSrc7(node);
        if (src) out.push(makeImg7(document, src, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc7(img)) out.push(makeImg7(document, imgSrc7(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
      if (KEEP_BLOCK_TAGS7.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly7(node)) {
          toContent7(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone7(node));
        return;
      }
      if (INLINE_TAGS7.has(tag) && isInlineOnly7(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent7(node, document, []);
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
      const bg = bgImage7(node, document);
      if (isInlineOnly7(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent7(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent7(node, document, out);
    });
    flush();
    return out;
  }
  function sideContent(cell, document) {
    const out = [];
    const icon = cell.querySelector("img");
    if (icon && imgSrc7(icon)) out.push(makeImg7(document, imgSrc7(icon), icon.getAttribute("alt")));
    const title = cell.querySelector(".rm_fw-semibold, h3, h4, strong");
    const texts = [...cell.querySelectorAll("div")].filter((d) => !d.children.length && d.textContent.trim());
    if (title && title.textContent.trim()) {
      const p = document.createElement("p");
      const s = document.createElement("strong");
      s.textContent = title.textContent.replace(/\s+/g, " ").trim();
      p.append(s);
      out.push(p);
    }
    texts.filter((t) => t !== title && !t.classList.contains("rm_fw-semibold")).forEach((t) => {
      const p = document.createElement("p");
      p.textContent = t.textContent.replace(/\s+/g, " ").trim();
      out.push(p);
    });
    return out.length ? out : "";
  }
  function parse7(element, { document }) {
    let grid = element;
    const grids = [...element.querySelectorAll(".rm_grid")].filter((g) => g.children.length > 2);
    if (grids.length) grid = grids.sort((a, b) => b.children.length - a.children.length)[0];
    const items = [...grid.children].filter((c) => c.textContent.trim() || c.querySelector("svg, img"));
    const cells = [];
    for (let i = 0; i + 1 < items.length; i += 2) {
      const left = items[i];
      const right = items[i + 1];
      const lh = left.querySelector("h1, h2, h3, h4");
      const rhText = right.textContent.trim();
      if (lh && i === 0) {
        const h = document.createElement("h3");
        h.textContent = lh.textContent.trim();
        const r = document.createElement("h3");
        r.textContent = rhText || "S&S";
        cells.push([h, r]);
      } else {
        cells.push([sideContent(left, document), sideContent(right, document)]);
      }
    }
    if (!cells.length) cells.push([toContent7(element, document, [])]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-comparison", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/notice.js
  var VARIANTS4 = [
    ["", "div.rm_s6.rm_section", "blue"],
    ["/catalogs", "#res_mod > div > div.rm_d-flex-column.rm_gap-10.rm_px-7.rm_pe-md-0.rm_ps-md-6.rm_ps-lg-9.rm_text-primary > div.rm_bg-secondary.rm_px-10.rm_px-md-8.rm_px-lg-10.rm_px-xl-11.rm_px-xxl-12.rm_py-6.rm_py-md-9.rm_rounded-8.rm_text-center.rm_mt-n7", "dark"]
  ];
  var SKIP_TAGS8 = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "INPUT", "TEMPLATE", "LINK", "META"]);
  var INLINE_TAGS8 = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "B", "EM", "I", "U", "BR", "SUP", "SUB", "SMALL", "CODE", "MARK", "ABBR", "LABEL", "S", "DEL", "INS", "TIME", "FONT"]);
  var KEEP_BLOCK_TAGS8 = /* @__PURE__ */ new Set(["P", "UL", "OL", "TABLE", "BLOCKQUOTE", "PRE", "HR"]);
  function imgSrc8(img) {
    return img.getAttribute("data-src") || img.getAttribute("src") || "";
  }
  function makeImg8(document, src, alt) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    return img;
  }
  function trimEdges8(el) {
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
  function cleanClone8(node) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll && clone.querySelectorAll("svg, script, style, noscript, input, template").forEach((n) => n.remove());
    const imgs = clone.tagName === "IMG" ? [clone] : [...clone.querySelectorAll ? clone.querySelectorAll("img") : []];
    imgs.forEach((img) => {
      const src = imgSrc8(img);
      if (src) img.setAttribute("src", src);
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
    const all = clone.querySelectorAll ? [clone, ...clone.querySelectorAll("*")] : [];
    all.forEach((n) => {
      ["class", "style", "id", "tabindex", "aria-labelledby", "data-option-value"].forEach((a) => n.removeAttribute && n.removeAttribute(a));
    });
    all.filter((n) => n.tagName === "A").forEach(trimEdges8);
    return clone;
  }
  function headingLevel8(el) {
    const m = /^H([1-6])$/.exec(el.tagName);
    if (m) return +m[1];
    const c = [...el.classList || []].find((k) => /^rm_h[1-6]$/.test(k));
    return c ? +c.slice(-1) : 0;
  }
  function bgImage8(el, document) {
    const style = el.getAttribute && el.getAttribute("style");
    const m = style && /background(?:-image)?\s*:[^;]*url\(\s*['"]?([^'")]+)['"]?\s*\)/i.exec(style);
    return m ? makeImg8(document, m[1], "") : null;
  }
  function isInlineOnly8(node) {
    return [...node.childNodes].every((c) => {
      if (c.nodeType === 3 || c.nodeType === 8) return true;
      if (c.nodeType !== 1) return true;
      if (SKIP_TAGS8.has(c.tagName.toUpperCase())) return true;
      if (c.tagName === "IMG" || c.tagName === "PICTURE") return false;
      if (!INLINE_TAGS8.has(c.tagName)) return false;
      if (headingLevel8(c)) return false;
      return isInlineOnly8(c);
    });
  }
  function toContent8(root, document, out = []) {
    let inline = [];
    const flush = () => {
      if (!inline.length) return;
      const p = document.createElement("p");
      inline.forEach((n) => p.append(n.nodeType === 1 ? cleanClone8(n) : n.cloneNode(true)));
      if (p.textContent.trim() || p.querySelector("img")) {
        trimEdges8(p);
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
      if (SKIP_TAGS8.has(tag)) return;
      const level = headingLevel8(node);
      if (level) {
        flush();
        if (!node.textContent.trim()) return;
        if (/^H[1-6]$/.test(tag) || isInlineOnly8(node)) {
          const h = document.createElement(`h${level}`);
          [...cleanClone8(node).childNodes].forEach((c) => h.append(c));
          out.push(h);
        } else {
          toContent8(node, document, out);
        }
        return;
      }
      if (tag === "IMG") {
        flush();
        const src = imgSrc8(node);
        if (src) out.push(makeImg8(document, src, node.getAttribute("alt")));
        return;
      }
      if (tag === "PICTURE") {
        flush();
        const img = node.querySelector("img");
        if (img && imgSrc8(img)) out.push(makeImg8(document, imgSrc8(img), img.getAttribute("alt")));
        return;
      }
      if (tag === "IFRAME") {
        flush();
        const src = node.getAttribute("src") || node.getAttribute("data-src");
        if (src) {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.href = src;
          a.textContent = src;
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
      if (KEEP_BLOCK_TAGS8.has(tag)) {
        flush();
        if (tag === "HR") return;
        if (tag === "P" && !isInlineOnly8(node)) {
          toContent8(node, document, out);
          return;
        }
        if (node.textContent.trim() || node.querySelector("img")) out.push(cleanClone8(node));
        return;
      }
      if (INLINE_TAGS8.has(tag) && isInlineOnly8(node)) {
        if (tag === "A" && inline.some((n) => n.nodeType === 1 && n.tagName === "A") && !inline.some((n) => n.nodeType === 3 && n.textContent.trim())) {
          flush();
        }
        if (node.textContent.trim() || tag === "BR" && inline.length) inline.push(node);
        return;
      }
      if (tag === "A") {
        flush();
        const href = node.getAttribute("href");
        const inner = toContent8(node, document, []);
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
      const bg = bgImage8(node, document);
      if (isInlineOnly8(node)) {
        flush();
        if (bg) out.push(bg);
        if (node.textContent.trim()) toContent8(node, document, out);
        return;
      }
      flush();
      if (bg) out.push(bg);
      toContent8(node, document, out);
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
  function wrapOne2(node, document) {
    const w = document.createElement("div");
    w.append(node.cloneNode(true));
    return w;
  }
  function itemContainers(element) {
    const imgs = [...element.querySelectorAll("img")];
    const items = imgs.map((img) => {
      let cur = img;
      while (cur.parentElement && cur.parentElement !== element && cur.parentElement.querySelectorAll("img").length === 1) cur = cur.parentElement;
      return cur;
    });
    return items.filter((it, i) => items.indexOf(it) === i);
  }
  function cleanJsLinks(nodes, document) {
    nodes.forEach((n) => {
      const links = n.tagName === "A" ? [n] : [...n.querySelectorAll("a[href]")];
      links.forEach((a) => {
        if (/^javascript:/i.test(a.getAttribute("href") || "")) {
          const span = document.createElement("span");
          span.textContent = a.textContent.trim();
          a.replaceWith(span);
        }
      });
    });
    return nodes;
  }
  function parse8(element, { document, params }) {
    if (element.matches(".message-warning") || element.closest(".message-warning")) {
      const root = element.closest(".message-warning") || element;
      let content = cleanJsLinks(toContent8(root, document, []), document).filter((n) => n.tagName !== "IMG");
      if (!content.length && root.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = root.textContent.replace(/\s+/g, " ").trim();
        content = [p];
      }
      const block2 = WebImporter.Blocks.createBlock(document, { name: "notice", cells: [[content.length ? content : ""]] });
      root.replaceWith(block2);
      return;
    }
    const cells = [];
    const items = itemContainers(element);
    if (items.length) {
      items.forEach((item) => {
        const content = cleanJsLinks(toContent8(wrapOne2(item, document), document, []), document);
        const img = content.find((n) => n.tagName === "IMG");
        const body = content.filter((n) => n !== img);
        const first = body[0];
        if (first && first.tagName === "P" && !first.querySelector("a")) {
          const strong = document.createElement("strong");
          [...first.childNodes].forEach((c) => strong.append(c));
          first.append(strong);
        }
        cells.push([img || "", body.length ? body : ""]);
      });
      const mark = "data-notice-item";
      items.forEach((it) => it.setAttribute(mark, ""));
      const clone = element.cloneNode(true);
      items.forEach((it) => it.removeAttribute(mark));
      clone.querySelectorAll(`[${mark}]`).forEach((n) => n.remove());
      if (clone.textContent.trim()) {
        const intro = cleanJsLinks(toContent8(clone, document, []), document);
        if (intro.length) cells.unshift(["", intro]);
      }
    } else {
      const content = cleanJsLinks(toContent8(element, document, []), document);
      cells.push([content.length ? content : ""]);
    }
    const variant = resolveVariant4(element, document, params, VARIANTS4, "dark");
    const block = WebImporter.Blocks.createBlock(document, { name: blockName4("notice", variant), cells });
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
        const link = a.ownerDocument.createElement("a");
        link.href = a.getAttribute("href") || "";
        link.textContent = label;
        h3.append(link);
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
            const link = doc.createElement("a");
            link.href = a.getAttribute("href");
            link.textContent = (a.textContent || "").trim();
            li.append(link);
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
        const src = img.getAttribute("src").split("?")[0];
        const name = Object.keys(OVERSIZED_SVGS).find((svg) => src.endsWith(`/${svg}`));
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
        const text = a.textContent.trim();
        if (!GENERIC_LINK.test(text)) return;
        const path = a.getAttribute("href").split(/[?#]/)[0].replace(/\/$/, "");
        const fix = LINK_TEXT_FIXES.find(([end]) => path.toLowerCase().endsWith(end.toLowerCase()));
        if (!fix) return;
        const spanish = /^(más información|aquí)$/i.test(text);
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
  function parse9(element, { document }) {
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
        parse9(el, { document, url: payload.url, params });
      } catch (e) {
        console.error("sidebar-nav fragment: dropdown-nav parse failed", e);
      }
    });
    let fragmentPath = FRAGMENT_PATH;
    try {
      if (/^es-us\./i.test(new URL(params && params.originalURL).hostname)) fragmentPath = `/es-us${FRAGMENT_PATH}`;
    } catch (e) {
    }
    const link = document.createElement("a");
    link.href = fragmentPath;
    link.textContent = fragmentPath;
    const fragmentBlock = WebImporter.Blocks.createBlock(document, { name: "Fragment", cells: [[link]] });
    anchor.replaceWith(fragmentBlock);
    if (params) {
      params.fragments = params.fragments || [];
      if (!params.fragments.some((f) => f.path === fragmentPath)) {
        params.fragments.push({ element: holder, path: fragmentPath });
      }
    }
  }

  // tools/importer/transformers/ssactivewear-page-corrections.js
  var CORRECTIONS = {
    // '<page URL: origin and path, no trailing slash, query or hash>': [(main, document) => { ... }],
    "https://www.ssactivewear.com": [
      // "GET STARTED" (cta banner) is an h3 under the section's h2, not an h4 (heading order).
      (main, document) => main.querySelectorAll("h4").forEach((h) => {
        if (h.textContent.trim().toUpperCase() !== "GET STARTED") return;
        const h3 = document.createElement("h3");
        h3.append(...h.childNodes);
        h.replaceWith(h3);
      })
    ],
    "https://www.ssactivewear.com/helpcenter": [
      // Shipping map legend labels are bold paragraphs, not h5 headings (heading order).
      (main, document) => main.querySelectorAll("h5").forEach((h) => {
        if (!/^\d-Day Shipping Eligible$/.test(h.textContent.trim())) return;
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = h.textContent.trim();
        p.append(strong);
        h.replaceWith(p);
      }),
      // Descriptive text for the three "Learn More" card links (link text).
      (main) => [
        ["/helpcenter/returns", "Learn More About Returns"],
        ["/helpcenter/inventoryreservations", "Learn More About Inventory Reservations"],
        ["/helpcenter/faq", "Browse All FAQs"]
      ].forEach(([path, label]) => main.querySelectorAll(`a[href$="${path}"]`).forEach((a) => {
        if (a.textContent.trim() === "Learn More") a.textContent = label;
      })),
      // Links to pages that were migrated point at the site's own pages, not www.ssactivewear.com
      // (account pages stay on the live S&S site). The source's broken
      // /helpcenter/helpcenter/inventoryreservations link goes to the inventory reservations page.
      (main) => {
        const MIGRATED = {
          "": "/",
          "/helpcenter/contact-us": "/helpcenter/contact-us",
          "/helpcenter/returns": "/helpcenter/returns",
          "/helpcenter/inventoryreservations": "/helpcenter/inventoryreservations",
          "/helpcenter/helpcenter/inventoryreservations": "/helpcenter/inventoryreservations",
          "/helpcenter/shipping": "/helpcenter/shipping",
          "/helpcenter/faq": "/helpcenter/faq",
          "/samples": "/samples"
        };
        main.querySelectorAll("a[href]").forEach((a) => {
          let url;
          try {
            url = new URL(a.getAttribute("href"));
          } catch (e) {
            return;
          }
          if (!/^(www\.)?ssactivewear\.com$/.test(url.hostname)) return;
          const target = MIGRATED[url.pathname.replace(/\/$/, "")];
          if (target) a.setAttribute("href", `${target}${url.hash}`);
        });
      }
    ]
  };
  CORRECTIONS["https://www.ssactivewear.com/marketing/flyerbuilder"] = [
    (main, document) => main.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((h) => {
      if (h.tagName === "H1" || h.textContent.trim() !== "Log In") return;
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.append(...h.childNodes);
      p.append(strong);
      h.replaceWith(p);
    })
  ];
  CORRECTIONS["https://es-us.ssactivewear.com/helpcenter/contact-us"] = [
    (main, document) => main.querySelectorAll("table").forEach((table) => {
      const rows = [...table.querySelectorAll(":scope > tbody > tr, :scope > tr")];
      if (!rows.length || !/^hero[- ]banner/i.test(rows[0].textContent.trim()) || table.querySelector("img")) return;
      const img = document.createElement("img");
      img.src = "https://cdn.ssactivewear.com/images/sns/2026/contact-us/img/contact-us-help.jpg";
      img.alt = "";
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.append(img);
      row.append(cell);
      rows[0].after(row);
    })
  ];
  CORRECTIONS["https://es-us.ssactivewear.com"] = [
    // "COMIENCE" (cta banner) is an h3 under the section's h2, not an h4 (heading order).
    (main, document) => main.querySelectorAll("h4").forEach((h) => {
      if (h.textContent.trim().toUpperCase() !== "COMIENCE") return;
      const h3 = document.createElement("h3");
      h3.append(...h.childNodes);
      h.replaceWith(h3);
    })
  ];
  CORRECTIONS["https://es-us.ssactivewear.com/helpcenter"] = [
    // Shipping map legend labels are bold paragraphs, not h5 headings (heading order).
    (main, document) => main.querySelectorAll("h5").forEach((h) => {
      if (!/^Envío en \d días? disponible$/.test(h.textContent.trim())) return;
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = h.textContent.trim();
      p.append(strong);
      h.replaceWith(p);
    }),
    // Descriptive text for the three "Más información" card links (link text).
    (main) => [
      ["/helpcenter/returns", "M\xE1s informaci\xF3n sobre devoluciones"],
      ["/helpcenter/inventoryreservations", "M\xE1s informaci\xF3n sobre reservas de inventario"],
      ["/helpcenter/faq", "Ver todas las preguntas frecuentes"]
    ].forEach(([path, label]) => main.querySelectorAll(`a[href$="${path}"]`).forEach((a) => {
      if (a.textContent.trim() === "M\xE1s informaci\xF3n") a.textContent = label;
    }))
  ];
  var FRAGMENT_CORRECTIONS = {
    // '<fragment document path, e.g. fragments/authors/jane-doe>': [(fragment, document) => { ... }],
  };
  var pageKey = (u) => {
    try {
      const { origin, pathname } = new URL(u);
      return `${origin}${pathname.replace(/\/$/, "")}`;
    } catch (e) {
      return u;
    }
  };
  var fragmentKey = (p) => String(p).replace(/\\/g, "/").replace(/\.plain\.html$/, "").split("/").reduce((parts, part) => {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
    return parts;
  }, []).join("/");
  function applyCorrections(element, payload, pageCorrections, fragmentCorrections) {
    const { document, params } = payload || {};
    if (!document || !params) return;
    if (element === document.body) {
      if (!params.originalURL) return;
      (pageCorrections[pageKey(params.originalURL)] || []).forEach((fix) => fix(element, document));
      return;
    }
    const fragment = (params.fragments || []).find((f) => f.element === element);
    if (!fragment || typeof fragment.path !== "string") return;
    (fragmentCorrections[fragmentKey(fragment.path)] || []).forEach((fix) => fix(element, document));
  }
  function transform4(hookName, element, payload) {
    if (hookName !== "afterTransform") return;
    applyCorrections(element, payload, CORRECTIONS, FRAGMENT_CORRECTIONS);
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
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
  var parsers = {
    "hero-banner": parse,
    "columns-media": parse2,
    "product-color-swatches": parse3,
    "cta-banner": parse4,
    "carousel-testimonials": parse5,
    "cards-logos": parse6,
    "columns-comparison": parse7,
    "notice": parse8
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [transform3];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [transform4];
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
    const pageKey2 = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin.replace("//es-us.", "//www.")}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey2(url);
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
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey2(u) === key);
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
  var import_homepage_default = {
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
      const homePath = localePrefix ? "/index" : "/original-index";
      const path = WebImporter.FileUtils.sanitizePath(`${localePrefix}${rawPath === "" ? homePath : rawPath}`);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
