import { createOptimizedPicture } from '../../scripts/aem.js';
import { createVideoPlayer, getVideoSource, privacyEmbedSrc } from '../../scripts/scripts.js';

/**
 * Hero banner: full-width background photo with heading, text and CTA overlaid.
 * The first picture anywhere in the block becomes the background; every other
 * authored node becomes overlay content. Works with one row (picture + text in
 * one or two cells) or two rows (picture row, then content row). No picture is fine.
 * Option: `centered` centres the overlay content.
 * @param {Element} block
 */
export default function decorate(block) {
  const picture = block.querySelector('picture');

  const media = document.createElement('div');
  media.className = 'hero-banner-media';
  if (picture) {
    const img = picture.querySelector('img');
    if (img) {
      img.loading = 'eager';
      img.fetchPriority = 'high';
    }
    const wrapper = picture.closest('p');
    media.append(picture);
    if (wrapper && !wrapper.textContent.trim() && !wrapper.querySelector('img, picture')) wrapper.remove();
  }

  const content = document.createElement('div');
  content.className = 'hero-banner-content';
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    content.append(...cell.childNodes);
  });
  // strip whitespace-only text nodes and empty paragraphs
  [...content.childNodes].forEach((node) => {
    if (node.nodeType === 3 && !node.textContent.trim()) node.remove();
    else if (node.nodeType === 1 && node.tagName === 'P' && !node.textContent.trim() && !node.querySelector('img, picture')) node.remove();
  });

  // no picture but a video link (Vimeo, YouTube, AEM Assets or a video file): the video is the
  // banner's background media
  let video = null;
  if (!picture) {
    const link = [...content.querySelectorAll('a[href]')]
      .find((a) => /player\.vimeo\.com|vimeo\.com\/\d|youtube\.com|youtu\.be/.test(a.href)
        || getVideoSource(a.href));
    if (link) {
      const title = block.querySelector('h1, h2')?.textContent.trim() || 'Video';
      const source = getVideoSource(link.href);
      if (source) {
        video = createVideoPlayer(source, { title, ambient: true });
      } else {
        video = document.createElement('iframe');
        video.src = privacyEmbedSrc(link.href);
        video.title = title;
        video.loading = 'lazy';
        video.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      }
      media.append(video);
      const wrapper = link.closest('p');
      if (wrapper && wrapper.textContent.trim() === link.textContent.trim()) wrapper.remove();
      else link.remove();
    }
  }

  const items = [];
  if (picture || video) items.push(media);
  if (content.childNodes.length) items.push(content);
  block.replaceChildren(...items);
  if (video) block.classList.add('has-video');
  else if (!picture) block.classList.add('no-image');

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, true, [
      { media: '(min-width: 900px)', width: '2000' },
      { width: '900' },
    ]));
  });
}
