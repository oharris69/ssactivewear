import { createOptimizedPicture } from '../../scripts/aem.js';

/*
 * Carousel Testimonials
 * Optional first row with a single cell holding a heading (section title shown
 * beside the quotes, with the prev/next buttons under it). Every other row is
 * one testimonial. Testimonial cells (any order, any may be omitted):
 * - quote text (first text cell)
 * - logo/photo (picture-only cell)
 * - attribution: name, company, "customer since" (remaining text cells)
 */

function isEmpty(cell) {
  return cell.textContent.trim() === '' && !cell.querySelector('picture, img');
}

function isPictureOnly(cell) {
  return !!cell.querySelector('picture, img') && cell.textContent.trim() === '';
}

function isIntroRow(row, index) {
  if (index !== 0) return false;
  const cells = [...row.children].filter((c) => !isEmpty(c));
  return cells.length === 1 && !!cells[0].querySelector('h1, h2, h3, h4, h5, h6')
    && !cells[0].querySelector('blockquote');
}

function createSlide(row, idx, id) {
  const slide = document.createElement('li');
  slide.className = 'carousel-testimonials-slide';
  slide.id = `${id}-slide-${idx}`;
  slide.dataset.slideIndex = idx;

  const cells = [...row.children].filter((c) => !isEmpty(c));
  let quote;
  const author = document.createElement('div');
  author.className = 'carousel-testimonials-author';
  const authorText = document.createElement('div');
  authorText.className = 'carousel-testimonials-author-text';

  cells.forEach((cell) => {
    if (isPictureOnly(cell)) {
      cell.className = 'carousel-testimonials-author-image';
      author.prepend(cell);
    } else if (!quote) {
      quote = document.createElement('blockquote');
      quote.className = 'carousel-testimonials-quote';
      const inner = cell.querySelector(':scope > blockquote');
      quote.append(...(inner ? inner.childNodes : cell.childNodes));
    } else {
      authorText.append(...cell.childNodes);
    }
  });

  if (authorText.childNodes.length) author.append(authorText);
  if (quote) slide.append(quote);
  if (author.children.length) slide.append(author);
  return slide;
}

let carouselId = 0;

export default function decorate(block) {
  carouselId += 1;
  const id = `carousel-testimonials-${carouselId}`;
  block.id = id;
  block.setAttribute('role', 'region');
  block.setAttribute('aria-roledescription', 'Carousel');

  const intro = document.createElement('div');
  intro.className = 'carousel-testimonials-intro';
  const track = document.createElement('ul');
  track.className = 'carousel-testimonials-slides';
  track.id = `${id}-slides`;

  [...block.children].forEach((row, idx) => {
    if (isIntroRow(row, idx)) {
      [...row.children].forEach((cell) => intro.append(...cell.childNodes));
      return;
    }
    if ([...row.children].every(isEmpty)) return;
    track.append(createSlide(row, track.children.length, id));
  });

  track.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '300' }]));
  });

  const slides = [...track.children];
  const content = document.createElement('div');
  content.className = 'carousel-testimonials-slides-container';
  content.append(track);

  block.replaceChildren();
  if (intro.childNodes.length) {
    block.classList.add('carousel-testimonials-has-intro');
    block.append(intro);
  }
  block.append(content);

  if (slides.length < 2) {
    block.classList.add('carousel-testimonials-single');
    return;
  }

  const nav = document.createElement('div');
  nav.className = 'carousel-testimonials-navigation-buttons';
  nav.innerHTML = `
    <button type="button" class="slide-prev" aria-controls="${track.id}" aria-label="Previous testimonial"></button>
    <button type="button" class="slide-next" aria-controls="${track.id}" aria-label="Next testimonial"></button>
  `;
  // buttons sit under the intro heading when there is one, otherwise under the quotes
  (intro.childNodes.length ? intro : content).append(nav);

  let active = 0;
  const show = (index) => {
    active = ((index % slides.length) + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const hidden = i !== active;
      slide.setAttribute('aria-hidden', hidden);
      slide.querySelectorAll('a, button').forEach((el) => {
        if (hidden) el.setAttribute('tabindex', '-1');
        else el.removeAttribute('tabindex');
      });
    });
    track.scrollTo({ left: slides[active].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    block.dataset.activeSlide = active;
  };

  nav.querySelector('.slide-prev').addEventListener('click', () => show(active - 1));
  nav.querySelector('.slide-next').addEventListener('click', () => show(active + 1));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        active = Number(entry.target.dataset.slideIndex);
        block.dataset.activeSlide = active;
        slides.forEach((slide, i) => slide.setAttribute('aria-hidden', i !== active));
      }
    });
  }, { root: track, threshold: 0.6 });
  slides.forEach((slide) => observer.observe(slide));

  slides.forEach((slide, i) => slide.setAttribute('aria-hidden', i !== 0));
}
