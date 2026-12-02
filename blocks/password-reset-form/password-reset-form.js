import buildFormBlock from '../../scripts/form-block.js';

/**
 * Password reset form: intro text (rows before the first field) followed by a
 * centered email form. A captcha row is dropped (no backend to verify it).
 * @param {Element} block
 */
export default function decorate(block) {
  const { intro, form, after } = buildFormBlock(block, {
    name: 'password-reset-form',
    submitLabel: 'Reset Password',
  });
  block.replaceChildren(...[intro, form, after].filter(Boolean));
}
