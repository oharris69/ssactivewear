/*
 * Shared helper for the static form blocks (login-form, password-reset-form, zip-lookup).
 * The site has no form backend: an authored link on the submit row becomes the form action;
 * without one, submission is prevented silently.
 */

const FIELD_TYPES = ['email', 'password', 'text', 'tel', 'number', 'search'];
const SUBMIT_WORDS = /^(log ?in|sign ?in|submit|send|go|search|find|look ?up|reset( password)?|continue)$/i;
const FIELD_WORDS = /(e-?mail|password|user ?name|zip|postal|phone|account)/i;
const SKIP_WORDS = /captcha|verify you are human/i;

const clean = (text) => (text || '').replace(/\s+/g, ' ').trim();
const isPlainText = (el) => !!el && !el.querySelector('a, picture, img, h1, h2, h3, h4, h5, h6, input, button');
const slug = (text) => clean(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'field';

function inferField(label, explicitType) {
  const l = label.toLowerCase();
  const field = { label, type: 'text', name: slug(label.replace(/:$/, '')) };
  if (FIELD_TYPES.includes(explicitType)) field.type = explicitType;
  else if (/e-?mail/.test(l)) field.type = 'email';
  else if (/password/.test(l)) field.type = 'password';
  else if (/phone/.test(l)) field.type = 'tel';
  if (/e-?mail/.test(l)) { field.name = 'email'; field.autocomplete = 'email'; }
  if (/password/.test(l)) { field.name = 'password'; field.autocomplete = 'current-password'; }
  if (/zip|postal/.test(l)) {
    field.name = 'zip';
    field.autocomplete = 'postal-code';
    field.inputmode = 'numeric';
  }
  return field;
}

function onlyLink(cell) {
  const links = cell.querySelectorAll('a[href]');
  if (links.length !== 1) return null;
  return clean(links[0].textContent) === clean(cell.textContent) ? links[0] : null;
}

/**
 * Classify one authored row.
 * @returns {{kind: string, [key: string]: any}}
 */
function classifyRow(row) {
  const cells = [...row.children].filter((c) => clean(c.textContent) || c.querySelector('picture, img'));
  if (!cells.length) return { kind: 'empty' };
  const [first, second] = cells;
  const firstText = clean(first.textContent);

  if (cells.length === 1 && first.querySelector('picture, img') && !firstText) {
    return { kind: 'media', el: first };
  }
  if (SKIP_WORDS.test(firstText) && firstText.length < 40) return { kind: 'empty' };

  if (cells.length >= 2 && isPlainText(first) && firstText) {
    const secondText = clean(second.textContent);
    const link = second.querySelector('a[href]');
    if (secondText.toLowerCase() === 'submit' || secondText.toLowerCase() === 'button') {
      return { kind: 'submit', label: firstText, href: link?.href };
    }
    if (link || SUBMIT_WORDS.test(secondText)) {
      return {
        kind: 'field+submit',
        field: inferField(firstText),
        label: secondText,
        href: link?.href,
      };
    }
    const field = inferField(firstText, secondText.toLowerCase());
    if (cells[2]) field.placeholder = clean(cells[2].textContent);
    return { kind: 'field', field };
  }

  if (cells.length === 1) {
    if (first.querySelector('h1, h2, h3, h4, h5, h6') && clean(first.textContent) === clean(first.querySelector('h1, h2, h3, h4, h5, h6').textContent)) {
      return { kind: 'heading', el: first };
    }
    const link = onlyLink(first);
    if (link && SUBMIT_WORDS.test(clean(link.textContent))) {
      return { kind: 'submit', label: clean(link.textContent), href: link.href };
    }
    if (isPlainText(first) && SUBMIT_WORDS.test(firstText)) return { kind: 'submit', label: firstText };
    if (isPlainText(first) && firstText.length <= 40 && FIELD_WORDS.test(firstText)) {
      return { kind: 'field', field: inferField(firstText) };
    }
  }
  return { kind: 'text', cells };
}

function buildField(field, blockName, index) {
  const wrap = document.createElement('div');
  wrap.className = `${blockName}-field`;
  const id = `${blockName}-${field.name}-${index}`;
  const label = document.createElement('label');
  label.htmlFor = id;
  label.textContent = field.label;
  const input = document.createElement('input');
  input.id = id;
  input.name = field.name;
  input.type = field.type;
  input.required = true;
  if (field.autocomplete) input.autocomplete = field.autocomplete;
  if (field.inputmode) input.inputMode = field.inputmode;
  if (field.placeholder) input.placeholder = field.placeholder;
  wrap.append(label, input);
  return wrap;
}

function moveCells(cells, target) {
  cells.forEach((cell) => {
    if (cell.children.length) [...cell.childNodes].forEach((n) => target.append(n));
    else if (clean(cell.textContent)) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      target.append(p);
    }
  });
}

/**
 * Turn authored rows into an accessible form.
 * @param {Element} block
 * @param {{ name: string, submitLabel: string, method?: string }} config
 * @returns {{ media: Element|null, intro: Element, form: HTMLFormElement, after: Element }}
 */
export default function buildFormBlock(block, { name, submitLabel, method = 'post' }) {
  const rows = [...block.children].map(classifyRow);
  const media = document.createElement('div');
  media.className = `${name}-media`;
  const intro = document.createElement('div');
  intro.className = `${name}-intro`;
  const after = document.createElement('div');
  after.className = `${name}-after`;
  const form = document.createElement('form');
  form.className = `${name}-form`;
  const fields = document.createElement('div');
  fields.className = `${name}-fields`;
  form.append(fields);

  let submit = null;
  let action = null;
  let fieldCount = 0;
  const firstFormRow = rows.findIndex((r) => ['field', 'field+submit', 'submit'].includes(r.kind));

  rows.forEach((row, i) => {
    let target;
    if (submit) target = after;
    else if (firstFormRow === -1 || i < firstFormRow) target = intro;
    else target = fields;

    switch (row.kind) {
      case 'media':
        moveCells([row.el], media);
        break;
      case 'heading':
        // A heading directly before the first field titles the form.
        if (i === firstFormRow - 1) form.insertBefore(row.el.firstElementChild, fields);
        else moveCells([row.el], target);
        break;
      case 'field':
        fieldCount += 1;
        fields.append(buildField(row.field, name, fieldCount));
        break;
      case 'field+submit':
        fieldCount += 1;
        fields.append(buildField(row.field, name, fieldCount));
        submit = { label: row.label || submitLabel };
        action = action || row.href;
        break;
      case 'submit':
        submit = { label: row.label || submitLabel };
        action = action || row.href;
        break;
      case 'text': {
        const div = document.createElement('div');
        div.className = `${name}-text`;
        moveCells(row.cells, div);
        target.append(div);
        break;
      }
      default:
        break;
    }
  });

  if (!fieldCount) fields.append(buildField(inferField(name.includes('zip') ? 'Zip Code' : 'Email Address'), name, 1));

  const button = document.createElement('button');
  button.type = 'submit';
  button.className = `${name}-submit button`;
  button.textContent = submit?.label || submitLabel;
  form.append(button);

  if (action) {
    form.action = action;
    form.method = method;
  } else {
    form.addEventListener('submit', (e) => e.preventDefault());
  }

  const heading = form.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading) {
    if (!heading.id) heading.id = `${name}-title-${Math.random().toString(36).slice(2, 8)}`;
    form.setAttribute('aria-labelledby', heading.id);
  } else {
    const firstLabel = clean(form.querySelector('label')?.textContent).replace(/:$/, '');
    form.setAttribute('aria-label', firstLabel || submit?.label || submitLabel);
  }

  return {
    media: media.childNodes.length ? media : null,
    intro: intro.childNodes.length ? intro : null,
    form,
    after: after.childNodes.length ? after : null,
  };
}
