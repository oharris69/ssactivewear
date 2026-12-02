/**
 * Steps: a numbered how-to sequence. Each row is one step.
 * Two cells: title | body. One cell: the first heading (or first paragraph) is the title,
 * the rest is the body. A leading "1." / "2)" in the title is used as the step number;
 * otherwise steps are numbered by position.
 */
const NUMBER_RE = /^\s*(\d+)\s*[.)]\s*/;

function extractTitle(cells) {
  if (cells.length >= 2) {
    const [titleCell, ...rest] = cells;
    return {
      titleNodes: [...titleCell.childNodes],
      bodyNodes: rest.flatMap((c) => [...c.childNodes]),
    };
  }
  const cell = cells[0];
  const children = [...cell.children];
  const heading = children.find((el) => /^H[1-6]$/.test(el.tagName));
  const titleEl = heading || (children.length > 1 ? children[0] : null);
  if (!titleEl) return { titleNodes: [], bodyNodes: [...cell.childNodes] };
  return {
    titleNodes: [titleEl],
    bodyNodes: [...cell.childNodes].filter((n) => n !== titleEl),
  };
}

function stripNumber(titleNodes) {
  const textNodes = titleNodes.flatMap((node) => {
    if (node.nodeType === Node.TEXT_NODE) return [node];
    if (node.nodeType !== Node.ELEMENT_NODE) return [];
    const found = [];
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) found.push(walker.currentNode);
    return found;
  });
  const first = textNodes.find((n) => n.textContent.trim());
  if (!first) return null;
  const match = first.textContent.match(NUMBER_RE);
  if (!match) return null;
  first.textContent = first.textContent.slice(match[0].length);
  return parseInt(match[1], 10);
}

function wrap(className, nodes) {
  const div = document.createElement('div');
  div.className = className;
  div.append(...nodes);
  return div;
}

/**
 * A single step whose body holds a logo paragraph is a testimonial:
 * quote text, then logo, then the attribution name and detail lines.
 */
function decorateTestimonial(block, list) {
  const items = list.querySelectorAll('.steps-item');
  if (items.length !== 1) return;
  const body = items[0].querySelector('.steps-body');
  const logo = body && [...body.children].find((el) => el.matches('p') && el.querySelector('picture, img'));
  if (!logo) return;

  const nodes = [...body.childNodes];
  const index = nodes.indexOf(logo);
  const quote = nodes.slice(0, index);
  const cite = nodes.slice(index + 1).filter((n) => n.nodeType === Node.ELEMENT_NODE);
  const [name, ...meta] = cite;

  const attribution = wrap('steps-attribution', [wrap('steps-logo', [logo])]);
  if (cite.length) {
    const citeEl = wrap('steps-cite', name ? [wrap('steps-cite-name', [name])] : []);
    if (meta.length) citeEl.append(wrap('steps-cite-meta', meta));
    attribution.append(citeEl);
  }
  body.replaceChildren(wrap('steps-quote', quote), attribution);
  block.classList.add('steps-testimonial');
}

export default function decorate(block) {
  const list = document.createElement('ol');
  list.className = 'steps-list';

  let position = 0;
  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((c) => c.textContent.trim() || c.querySelector('picture, img'));
    if (!cells.length) return;
    position += 1;

    const { titleNodes, bodyNodes } = extractTitle(cells);
    const authoredNumber = stripNumber(titleNodes);
    const number = authoredNumber || position;
    position = number;

    const item = document.createElement('li');
    item.className = 'steps-item';
    item.value = number;

    const marker = document.createElement('span');
    marker.className = 'steps-number';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = `${number}.`;

    const content = document.createElement('div');
    content.className = 'steps-content';

    if (titleNodes.length) {
      const title = document.createElement('div');
      title.className = 'steps-title';
      title.append(...titleNodes);
      content.append(title);
    }
    if (bodyNodes.length) {
      const body = document.createElement('div');
      body.className = 'steps-body';
      body.append(...bodyNodes);
      content.append(body);
    }

    item.append(marker, content);
    list.append(item);
  });

  block.replaceChildren(list);
  decorateTestimonial(block, list);
}
