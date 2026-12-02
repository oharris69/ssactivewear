import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Cards Feature
 * One row per card. Cells (any order, any may be omitted):
 * - an image/icon cell (only a picture)
 * - a body cell (heading, text, one or more links/buttons)
 */

function isImageCell(cell) {
  return !!cell.querySelector('picture, img')
    && cell.textContent.trim() === ''
    && !cell.querySelector('h1, h2, h3, h4, h5, h6, ul, ol');
}

function isEmpty(cell) {
  return cell.textContent.trim() === '' && !cell.querySelector('picture, img');
}

// a paragraph holding nothing but one or more links (e.g. "<strong><a/> <a/></strong>")
function isLinkParagraph(el) {
  if (!el.matches('p') || el.querySelector('picture, img')) return false;
  const links = [...el.querySelectorAll('a[href]')];
  if (!links.length) return false;
  const strip = (s) => s.replace(/\s+/g, '');
  return strip(el.textContent) === strip(links.map((a) => a.textContent).join(''));
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-feature-list';

  [...block.children].forEach((row) => {
    const cells = [...row.children].filter((cell) => !isEmpty(cell));
    if (!cells.length) return;

    const li = document.createElement('li');
    li.className = 'cards-feature-card';
    let image;
    const body = document.createElement('div');
    body.className = 'cards-feature-card-body';

    cells.forEach((cell) => {
      if (!image && isImageCell(cell)) {
        image = cell;
        image.className = 'cards-feature-card-image';
      } else {
        body.append(...cell.childNodes);
      }
    });

    // group trailing links (buttons) so they can sit at the card bottom
    const actions = [...body.children].filter((el) => el.matches('p.button-container, p.button-wrapper') || isLinkParagraph(el));
    if (actions.length) {
      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'cards-feature-card-actions';
      actions.forEach((el) => {
        el.querySelectorAll('a[href]').forEach((a) => a.classList.add('button'));
        actionsWrap.append(el);
      });
      body.append(actionsWrap);
    }

    if (image) li.append(image);
    if (body.childNodes.length) li.append(body);
    else if (image) li.classList.add('cards-feature-card-logo');
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  block.replaceChildren(ul);
}
