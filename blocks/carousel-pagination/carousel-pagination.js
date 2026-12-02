import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Carousel Pagination
 * Horizontally scrolling track of items (one row = one item; a row's cells
 * are stacked inside the item) with prev/next buttons and one pagination dot
 * per "page" of visible items.
 */

function isEmpty(cell) {
  return cell.textContent.trim() === '' && !cell.querySelector('picture, img');
}

let carouselId = 0;

function pageCount(track) {
  if (!track.clientWidth) return 1;
  return Math.max(1, Math.ceil((track.scrollWidth - 1) / track.clientWidth));
}

function currentPage(track) {
  const max = track.scrollWidth - track.clientWidth;
  if (max <= 0) return 0;
  const pages = pageCount(track);
  return Math.min(pages - 1, Math.round((track.scrollLeft / max) * (pages - 1)));
}

function goToPage(track, page) {
  const pages = pageCount(track);
  const target = ((page % pages) + pages) % pages;
  const max = track.scrollWidth - track.clientWidth;
  const left = pages > 1 ? (max * target) / (pages - 1) : 0;
  track.scrollTo({ left, behavior: 'smooth' });
}

export default function decorate(block) {
  carouselId += 1;
  const id = `carousel-pagination-${carouselId}`;
  block.id = id;
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'Carousel');

  const track = document.createElement('ul');
  track.className = 'carousel-pagination-slides';
  track.id = `${id}-slides`;
  track.tabIndex = 0;

  [...block.children].forEach((row, idx) => {
    const cells = [...row.children].filter((cell) => !isEmpty(cell));
    if (!cells.length) return;
    const slide = document.createElement('li');
    slide.className = 'carousel-pagination-slide';
    slide.dataset.slideIndex = idx;
    cells.forEach((cell) => {
      cell.className = cell.querySelector('picture') && cell.textContent.trim() === ''
        ? 'carousel-pagination-slide-image' : 'carousel-pagination-slide-content';
      slide.append(cell);
    });
    track.append(slide);
  });

  track.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  const container = document.createElement('div');
  container.className = 'carousel-pagination-slides-container';
  container.append(track);

  const nav = document.createElement('div');
  nav.className = 'carousel-pagination-navigation-buttons';
  nav.innerHTML = `
    <button type="button" class="slide-prev" aria-controls="${track.id}" aria-label="Previous"></button>
    <button type="button" class="slide-next" aria-controls="${track.id}" aria-label="Next"></button>
  `;
  container.append(nav);

  const dotsNav = document.createElement('nav');
  dotsNav.setAttribute('aria-label', 'Carousel pagination');
  const dots = document.createElement('ol');
  dots.className = 'carousel-pagination-indicators';
  dotsNav.append(dots);

  block.replaceChildren(container, dotsNav);

  const update = () => {
    const pages = pageCount(track);
    const active = currentPage(track);
    block.classList.toggle('carousel-pagination-single', pages < 2);
    if (dots.children.length !== pages) {
      dots.replaceChildren();
      for (let i = 0; i < pages; i += 1) {
        const li = document.createElement('li');
        li.className = 'carousel-pagination-indicator';
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', `Show page ${i + 1} of ${pages}`);
        button.addEventListener('click', () => goToPage(track, i));
        li.append(button);
        dots.append(li);
      }
    }
    [...dots.children].forEach((li, i) => {
      const button = li.querySelector('button');
      if (i === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  };

  nav.querySelector('.slide-prev').addEventListener('click', () => goToPage(track, currentPage(track) - 1));
  nav.querySelector('.slide-next').addEventListener('click', () => goToPage(track, currentPage(track) + 1));

  let ticking = false;
  track.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  }, { passive: true });

  if (window.ResizeObserver) new ResizeObserver(update).observe(track);
  update();
}
