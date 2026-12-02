import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Stats: a grid of headline figures with captions, optionally over a background image.
 * Each cell is one stat (figure, then caption). A cell that holds only an image
 * becomes the block background. A cell that holds several figure/caption pairs
 * is split into one stat per figure.
 */
const FIGURE_RE = /^[^\w\s]{0,2}\s?\d[\d.,]*\s?[%+]?\s?[A-Za-z]{0,4}\+?$/;

function isFigure(el) {
  const text = el.textContent.trim();
  return text.length > 0 && text.length <= 16 && FIGURE_RE.test(text);
}

function isImageOnly(cell) {
  return cell.querySelector('picture, img') && !cell.textContent.trim();
}

function makeItem(elements) {
  const item = document.createElement('li');
  item.className = 'stats-item';
  elements.forEach((el, i) => {
    el.classList.add(i === 0 ? 'stats-value' : 'stats-label');
    item.append(el);
  });
  return item;
}

function itemsFromCell(cell) {
  let children = [...cell.children];
  if (!children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    children = [p];
  }
  if (!children.length) return [];
  const figures = children.filter(isFigure);
  if (figures.length <= 1) return [makeItem(children)];
  const groups = [];
  children.forEach((el) => {
    if (isFigure(el) || !groups.length) groups.push([el]);
    else groups[groups.length - 1].push(el);
  });
  return groups.map(makeItem);
}

export default function decorate(block) {
  const list = document.createElement('ul');
  list.className = 'stats-list';
  let background = null;

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      if (!background && isImageOnly(cell)) {
        background = cell.querySelector('picture') || cell.querySelector('img');
        return;
      }
      list.append(...itemsFromCell(cell));
    });
  });

  const children = [];
  if (background) {
    const bg = document.createElement('div');
    bg.className = 'stats-background';
    bg.append(background);
    children.push(bg);
    block.classList.add('stats-has-background');
  }
  children.push(list);
  block.replaceChildren(...children);
  block.style.setProperty('--stats-count', list.children.length);
  block.classList.add(`stats-${Math.min(list.children.length, 6)}-items`);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '2000' }]));
  });
}
