import { createOptimizedPicture } from '../../scripts/aem.js';
import {
  createPlayerFrame, createPosterImage, createVideoPlayer, getLocalePrefix, getPlayerEmbed,
  getPlayerPoster, getVideoSource,
} from '../../scripts/scripts.js';

/**
 * Click-to-play: the player (Vimeo, YouTube, AEM Assets) loads only when the visitor presses the
 * Play video button (or the poster). The authored picture is the poster, otherwise the provider's
 * thumbnail. Playing hides the overlay text so the player's own controls are usable.
 */
function addClickToPlay(block, media, content, embed, title) {
  const label = getLocalePrefix() === '/es-us' ? 'Reproducir video' : 'Play video';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'hero-banner-play';
  button.innerHTML = '<span class="hero-banner-play-icon" aria-hidden="true"></span>';
  button.append(label);
  content.append(button);
  if (!media.querySelector('picture, img')) {
    getPlayerPoster(embed).then((poster) => {
      if (!poster || block.classList.contains('is-playing')) return;
      const { element, img } = createPosterImage(poster, [[599, 640], [1023, 960]], 1280);
      img.fetchPriority = 'high';
      media.prepend(element);
    });
  }
  const play = () => {
    if (block.classList.contains('is-playing')) return;
    const iframe = createPlayerFrame(embed, title);
    media.replaceChildren(iframe);
    block.classList.add('is-playing');
    iframe.focus();
  };
  button.addEventListener('click', play);
  // the poster is clickable too (mouse and touch); the button is the keyboard control
  media.addEventListener('click', play);
}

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

  // a video link: a player (Vimeo, YouTube, AEM Assets) is click-to-play over the picture or the
  // provider's thumbnail; a video file, when there is no picture, plays muted in the background
  let video = null;
  const link = [...content.querySelectorAll('a[href]')]
    .find((a) => getPlayerEmbed(a.href) || (!picture && getVideoSource(a.href)));
  if (link) {
    const title = content.querySelector('h1, h2')?.textContent.trim() || 'Video';
    const embed = getPlayerEmbed(link.href);
    const wrapper = link.closest('p');
    if (wrapper && wrapper.textContent.trim() === link.textContent.trim()) wrapper.remove();
    else link.remove();
    if (embed) {
      video = media;
      addClickToPlay(block, media, content, embed, title);
    } else {
      video = createVideoPlayer(getVideoSource(link.href), { title, ambient: true });
      media.append(video);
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
