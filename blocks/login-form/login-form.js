import { createOptimizedPicture } from '../../scripts/aem.js';
import buildFormBlock from '../../scripts/form-block.js';

/**
 * Login form: optional media panel (logo/image) beside a sign-in form, with any
 * text authored after the submit row (e.g. "Register here") rendered below the card.
 * @param {Element} block
 */
export default function decorate(block) {
  const {
    media, intro, form, after,
  } = buildFormBlock(block, { name: 'login-form', submitLabel: 'Login' });

  const card = document.createElement('div');
  card.className = 'login-form-card';
  const panel = document.createElement('div');
  panel.className = 'login-form-panel';
  if (intro) panel.append(intro);
  panel.append(form);
  if (media) {
    card.append(media);
    card.classList.add('login-form-has-media');
  }
  card.append(panel);

  block.replaceChildren(card);
  if (after) block.append(after);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
