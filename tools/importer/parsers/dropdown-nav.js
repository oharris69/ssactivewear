/* eslint-disable */
/* global WebImporter */
/**
 * Parser: dropdown-nav
 * Source: one collapsible sidebar group
 *   div.resource-nav-v2__section > input.filterCollapse + label.label_plus + article > ul > li > a
 * Output: one row, two cells: [label] [list of links]
 */
export default function parse(element, { document }) {
  const labelEl = element.querySelector(':scope > label, label.label_plus, label')
    || element.querySelector('h1, h2, h3, h4, h5, h6, strong');
  const labelText = labelEl ? labelEl.textContent.replace(/\s+/g, ' ').trim() : '';

  const labelCell = document.createElement('p');
  labelCell.textContent = labelText || 'Menu';

  // collect links in document order; prefer the existing list
  let list = element.querySelector('article ul, article ol, ul, ol');
  if (list) {
    list = list.cloneNode(true);
  } else {
    list = document.createElement('ul');
    element.querySelectorAll('a[href]').forEach((a) => {
      const li = document.createElement('li');
      li.append(a.cloneNode(true));
      list.append(li);
    });
  }
  // include links that live outside the main list (if any)
  const listed = new Set([...list.querySelectorAll('a[href]')].map((a) => a.getAttribute('href') + a.textContent.trim()));
  element.querySelectorAll('a[href]').forEach((a) => {
    const key = a.getAttribute('href') + a.textContent.trim();
    if (!listed.has(key) && !a.closest('ul, ol')) {
      const li = document.createElement('li');
      li.append(a.cloneNode(true));
      list.append(li);
      listed.add(key);
    }
  });

  const cells = [];
  // always two cells: label | links
  if (list.querySelector('a[href]') || list.textContent.trim()) {
    cells.push([labelCell, list]);
  } else {
    cells.push([labelCell, '']);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'dropdown-nav', cells });
  element.replaceWith(block);
}
