import { createOptimizedPicture } from '../../scripts/aem.js';
import { createVideoPlayer, getVideoSource } from '../../scripts/scripts.js';

function optimize(picture, width) {
  const img = picture.querySelector('img');
  if (!img) return picture;
  const url = new URL(img.src, window.location.href);
  if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return picture;
  return createOptimizedPicture(img.src, img.alt, false, [{ width: String(width) }]);
}

/**
 * Normalises authored rows into slides. A row is a slide when it holds a picture
 * or a link (e.g. a product video). Remaining text becomes the caption.
 * A video from AEM Assets or a video file (.mp4) plays in the gallery; a picture in the same
 * row is its poster.
 * Rows with neither are kept as extra content (e.g. a heading) above the gallery.
 */
function readSlides(block) {
  const slides = [];
  const extras = [];
  [...block.children].forEach((row) => {
    const picture = row.querySelector('picture');
    const link = row.querySelector('a[href]');
    if (!picture && !link) {
      if (row.textContent.trim()) {
        extras.push(...[...row.children].flatMap((c) => [...c.childNodes]));
      }
      return;
    }
    if (picture) picture.remove();
    let href = null;
    let linkLabel = '';
    if (link) {
      href = link.href;
      linkLabel = link.textContent.trim();
      // a link that only wraps the picture or repeats the URL is not a caption
      link.remove();
    }
    const caption = row.textContent.trim();
    let captionEl = null;
    if (caption) {
      captionEl = document.createElement('div');
      captionEl.className = 'product-gallery-caption';
      [...row.children].forEach((cell) => {
        if (cell.textContent.trim()) captionEl.append(...cell.childNodes);
      });
    }
    const video = href ? getVideoSource(href) : null;
    slides.push({
      picture,
      captionEl,
      href,
      video,
      label: caption || linkLabel || picture?.querySelector('img')?.alt || '',
      isVideo: !!video || (!!href && (/video|youtube|vimeo|\.mp4/i.test(href) || /video/i.test(linkLabel))),
    });
  });
  return { slides, extras };
}

/** A slide that plays its video in place: the player, or a poster that loads it on click. */
function buildPlayer(slide, width) {
  const media = document.createElement('div');
  media.className = 'product-gallery-media product-gallery-media-video product-gallery-media-player';
  const title = slide.label || 'Product video';
  if (!slide.picture) {
    media.append(createVideoPlayer(slide.video, { title }));
    return media;
  }
  const poster = document.createElement('button');
  poster.type = 'button';
  poster.className = 'product-gallery-poster';
  poster.setAttribute('aria-label', `Play ${title}`);
  poster.append(optimize(slide.picture.cloneNode(true), width));
  poster.addEventListener('click', () => {
    const player = createVideoPlayer(slide.video, { title });
    if (player.tagName === 'IFRAME') player.loading = 'eager';
    media.replaceChildren(player);
    if (player.tagName === 'VIDEO') player.play().catch(() => {});
    else player.focus();
  });
  media.append(poster);
  return media;
}

function buildMedia(slide, width) {
  const media = document.createElement(slide.href ? 'a' : 'div');
  media.className = 'product-gallery-media';
  if (slide.href) media.href = slide.href;
  if (slide.picture) {
    media.append(optimize(slide.picture.cloneNode(true), width));
  } else {
    media.classList.add('product-gallery-media-text');
    media.textContent = slide.label || slide.href || '';
  }
  if (slide.isVideo) media.classList.add('product-gallery-media-video');
  return media;
}

function navButton(dir, label) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `product-gallery-nav product-gallery-${dir}`;
  btn.setAttribute('aria-label', label);
  return btn;
}

export default function decorate(block) {
  const { slides, extras } = readSlides(block);
  const stripOnly = block.classList.contains('thumbnail-strip');
  block.textContent = '';

  if (extras.length) {
    const intro = document.createElement('div');
    intro.className = 'product-gallery-intro';
    intro.append(...extras);
    block.append(intro);
  }
  if (!slides.length) return;

  const thumbs = document.createElement('ul');
  thumbs.className = 'product-gallery-thumbs';
  thumbs.setAttribute('role', 'list');

  let stage;
  let current = 0;

  const select = (index) => {
    current = (index + slides.length) % slides.length;
    thumbs.querySelectorAll('.product-gallery-thumb').forEach((btn, i) => {
      btn.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
    if (stage) {
      stage.querySelectorAll('.product-gallery-slide').forEach((slide, i) => {
        slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
        // a video keeps playing out of sight otherwise
        if (i !== current) slide.querySelectorAll('video').forEach((v) => v.pause());
      });
    } else {
      thumbs.children[current]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
  };

  if (!stripOnly) {
    stage = document.createElement('div');
    stage.className = 'product-gallery-stage';
    const track = document.createElement('ul');
    track.className = 'product-gallery-slides';
    slides.forEach((slide, i) => {
      const li = document.createElement('li');
      li.className = 'product-gallery-slide';
      li.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
      li.append(slide.video ? buildPlayer(slide, 1200) : buildMedia(slide, 1200));
      if (slide.captionEl) li.append(slide.captionEl);
      track.append(li);
    });
    stage.append(track);
    block.append(stage);
    // the first gallery photo is the Largest Contentful Paint on a product page, and on pages where
    // the gallery holds the first image of the content (inventory reservations banner): load it now
    const firstImg = track.querySelector('img');
    // below 992px a banner followed by its authored mobile copy is hidden (see the CSS): skip it
    const next = block.parentElement?.nextElementSibling;
    const hiddenHere = !window.matchMedia('(width >= 992px)').matches
      && !!next?.matches('.default-content-wrapper') && !!next.querySelector('h2');
    const isLcp = firstImg && !hiddenHere && (block.closest('.section.product-main')
      || (document.querySelector('main img') === firstImg
        && block.getBoundingClientRect().top < window.innerHeight));
    if (isLcp) {
      firstImg.loading = 'eager';
      firstImg.fetchPriority = 'high';
    }
  }

  slides.forEach((slide, i) => {
    const li = document.createElement('li');
    if (stripOnly) {
      // thumbnails link straight to their target (e.g. video) when one is authored
      const media = buildMedia(slide, 300);
      media.classList.add('product-gallery-thumb');
      li.append(media);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'product-gallery-thumb';
      btn.setAttribute('aria-label', slide.label || `Image ${i + 1}`);
      if (slide.isVideo) btn.classList.add('product-gallery-media-video');
      if (slide.picture) btn.append(optimize(slide.picture.cloneNode(true), 200));
      else btn.textContent = slide.label || `${i + 1}`;
      btn.addEventListener('click', () => select(i));
      li.append(btn);
    }
    thumbs.append(li);
  });

  const strip = document.createElement('div');
  strip.className = 'product-gallery-strip';
  strip.append(thumbs);
  block.append(strip);

  if (slides.length > 1) {
    const prev = navButton('prev', 'Previous image');
    const next = navButton('next', 'Next image');
    if (stripOnly) {
      prev.addEventListener('click', () => thumbs.scrollBy({ left: -thumbs.clientWidth, behavior: 'smooth' }));
      next.addEventListener('click', () => thumbs.scrollBy({ left: thumbs.clientWidth, behavior: 'smooth' }));
      strip.prepend(prev);
      strip.append(next);
    } else {
      prev.addEventListener('click', () => select(current - 1));
      next.addEventListener('click', () => select(current + 1));
      stage.append(prev, next);
    }
  } else {
    block.classList.add('product-gallery-single');
  }

  if (!stripOnly) select(0);
}
