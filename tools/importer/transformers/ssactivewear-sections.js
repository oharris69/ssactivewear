/* eslint-disable */
/* global WebImporter */

/**
 * S&S Activewear sections transformer.
 *
 * Uses payload.template.sections (breadcrumb, sidebar-nav, page-title,
 * dark-band, slate-band, cobalt-band, light-band, image-band, plain-band).
 * A section selector can match several bands on a page; every matched band
 * becomes its own section.
 *
 * beforeTransform: insert <hr> before every non-first section element (in
 *   document order) while the parser targets still exist. Styled sections get
 *   a temporary data-excat-section-id marker on their <hr>. A styled first
 *   section gets a temporary marked <hr> too.
 * afterTransform: add a Section Metadata block after each marker, remove the
 *   marker attribute and drop the first section's temporary <hr>.
 */

const MARKER_ATTR = 'data-excat-section-id';
const FIRST_ATTR = 'data-excat-section-first';

function safeQueryAll(root, selector) {
  try {
    return [...root.querySelectorAll(selector)];
  } catch (e) {
    return [];
  }
}

function isMeaningful(el) {
  if ((el.textContent || '').trim()) return true;
  return !!el.querySelector('img, picture, video, iframe, svg, table, form, input');
}

function collectSectionElements(element, sections) {
  const claimed = new Set();
  const entries = [];
  sections.forEach((section) => {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    selectors.filter(Boolean).forEach((selector) => {
      safeQueryAll(element, selector).forEach((el) => {
        if (claimed.has(el) || !isMeaningful(el)) return;
        claimed.add(el);
        entries.push({ el, section });
      });
    });
  });

  // keep only outermost section elements
  const outer = entries.filter(({ el }) => !entries.some((o) => o.el !== el && o.el.contains(el)));

  // document order
  outer.sort((a, b) => {
    if (a.el === b.el) return 0;
    // 4 = DOCUMENT_POSITION_FOLLOWING
    return a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1;
  });
  return outer;
}

function findSection(sections, id) {
  return sections.find((s) => s.id === id);
}

export default function transform(hookName, element, payload) {
  const template = payload && payload.template;
  const sections = template && Array.isArray(template.sections) ? template.sections : [];
  if (sections.length < 2) return;
  const document = element.ownerDocument || payload.document;

  if (hookName === 'beforeTransform') {
    const entries = collectSectionElements(element, sections);
    if (!entries.length) return;

    // walk in reverse so insertions don't shift later targets
    for (let i = entries.length - 1; i >= 0; i -= 1) {
      const { el, section } = entries[i];
      if (!el.parentNode) continue;
      const isFirst = i === 0;
      if (isFirst && !section.style) continue;
      const hr = document.createElement('hr');
      if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
      if (isFirst) hr.setAttribute(FIRST_ATTR, 'true');
      el.parentNode.insertBefore(hr, el);
    }
  }

  if (hookName === 'afterTransform') {
    const markers = safeQueryAll(element, `hr[${MARKER_ATTR}]`);
    for (let i = markers.length - 1; i >= 0; i -= 1) {
      const hr = markers[i];
      const section = findSection(sections, hr.getAttribute(MARKER_ATTR));
      if (section && section.style && hr.parentNode) {
        const metadata = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        hr.parentNode.insertBefore(metadata, hr.nextSibling);
      }
      hr.removeAttribute(MARKER_ATTR);
      if (hr.hasAttribute(FIRST_ATTR)) {
        // first section must not open with an empty section; keep metadata, drop the break
        hr.remove();
      }
    }
    safeQueryAll(element, `hr[${FIRST_ATTR}]`).forEach((hr) => hr.remove());
  }
}
