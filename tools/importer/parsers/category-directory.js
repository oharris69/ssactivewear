/* eslint-disable */
/* global WebImporter */
/**
 * Parser: category-directory
 * Source: /categories panel container (div.rm_int-container holding div#tops, div#bottoms, ...).
 * Each panel: header (icon img + h2 title) and a row of link columns. In a column:
 *   a.rm_fw-medium  -> group heading link ("Shop All Tops", "T-Shirts")
 *   a.rm_fw-normal  -> list item link
 *   div             -> group heading + description text (Responsible Products)
 * Output rows (one per panel): [icon + h2 title] [column 1] [column 2] ...
 * The block builds the jump strip and "Back to top" links itself, so the source
 * tab strip and back links are not carried over.
 */
function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function link(document, a) {
  const out = document.createElement('a');
  out.href = a.getAttribute('href') || '';
  out.textContent = text(a);
  return out;
}

function column(document, col) {
  const cell = document.createElement('div');
  let list = null;
  const flush = () => { if (list && list.children.length) cell.append(list); list = null; };
  [...col.children].forEach((child) => {
    if (child.tagName === 'A') {
      if (!text(child)) return;
      if (child.classList.contains('rm_fw-medium')) {
        flush();
        // group heading link (an h3, so it is not turned into a button)
        const h3 = document.createElement('h3');
        h3.append(link(document, child));
        cell.append(h3);
      } else {
        if (!list) list = document.createElement('ul');
        const li = document.createElement('li');
        li.append(link(document, child));
        list.append(li);
      }
      return;
    }
    // heading + description block
    flush();
    const parts = [...child.children].length ? [...child.children] : [child];
    parts.forEach((part, i) => {
      const t = text(part);
      if (!t) return;
      // first line is the group heading (plain text, e.g. "Trending"), the rest description
      const el = document.createElement(i === 0 ? 'h3' : 'p');
      el.textContent = t;
      cell.append(el);
    });
  });
  flush();
  return cell;
}

export default function parse(element, { document }) {
  const cells = [];
  const panels = [...element.children].filter((c) => c.id && !c.id.startsWith('_'));
  panels.forEach((panel) => {
    const heading = panel.querySelector('h2, h3');
    if (!heading || !text(heading)) return;
    const title = document.createElement('div');
    const img = heading.parentElement && heading.parentElement.querySelector('img');
    const src = img && (img.getAttribute('data-src') || img.getAttribute('src'));
    if (src) {
      const i = document.createElement('img');
      i.src = src;
      i.alt = img.getAttribute('alt') || '';
      title.append(i);
    }
    const h2 = document.createElement('h2');
    h2.textContent = text(heading);
    title.append(h2);

    const cols = [...panel.querySelectorAll('.rm_wrap-fluid > .rm_row > div')]
      .map((c) => c.querySelector(':scope > div') || c)
      .map((c) => column(document, c))
      .filter((c) => text(c));
    cells.push([title, ...cols]);
  });
  if (!cells.length) cells.push(['']);
  const block = WebImporter.Blocks.createBlock(document, { name: 'category-directory', cells });
  element.replaceWith(block);
}
