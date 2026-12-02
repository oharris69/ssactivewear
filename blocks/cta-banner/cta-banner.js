/**
 * CTA banner: heading + tagline on one side, action links on the other.
 * Two+ cells: the last cell holding links becomes the actions; the rest is text.
 * Single cell: link-only paragraphs become the actions.
 * @param {Element} block
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')]
    .filter((cell) => cell.textContent.trim() || cell.querySelector('picture, img'));

  const text = document.createElement('div');
  text.className = 'cta-banner-text';
  const actions = document.createElement('div');
  actions.className = 'cta-banner-actions';

  const isLinkOnly = (el) => {
    const links = el.querySelectorAll('a[href]');
    if (!links.length) return false;
    const linkText = [...links].map((a) => a.textContent).join('').replace(/\s/g, '');
    return el.textContent.replace(/\s/g, '') === linkText;
  };

  let actionsCell;
  if (cells.length > 1) {
    actionsCell = [...cells].reverse().find((cell) => cell.querySelector('a[href]'));
  }

  cells.forEach((cell) => {
    if (cell === actionsCell) {
      actions.append(...cell.childNodes);
      return;
    }
    [...cell.childNodes].forEach((node) => {
      if (!actionsCell && node.nodeType === 1 && isLinkOnly(node) && !/^H[1-6]$/.test(node.tagName)) {
        actions.append(node);
      } else {
        text.append(node);
      }
    });
  });

  const items = [];
  if (text.textContent.trim() || text.querySelector('picture, img')) items.push(text);
  if (actions.querySelector('a[href]') || actions.textContent.trim()) items.push(actions);
  block.replaceChildren(...items);
}
