import buildFormBlock from '../../scripts/form-block.js';

/**
 * Zip lookup: a single zip-code field with an inline submit button. An authored
 * link on the button cell becomes the GET action (the zip is sent as `zip`).
 * @param {Element} block
 */
export default function decorate(block) {
  const { intro, form, after } = buildFormBlock(block, {
    name: 'zip-lookup',
    submitLabel: 'Go',
    method: 'get',
  });
  block.replaceChildren(...[intro, form, after].filter(Boolean));
}
