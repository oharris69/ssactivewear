/* eslint-disable */
/* global WebImporter */
/**
 * Parser: password-reset-form
 * Source: div.right.forgotpassword on /helpcenter/forgotpassword:
 *   #res_mod  -> page title (h1.rm_h1 with a red rule) + intro paragraphs
 *   #M_M_Panel1 .form -> h1 "Reset Password", "Email Address:" label + input,
 *                         reCAPTCHA (dropped: no backend), submit input "Reset Password".
 * Output:
 *   - the page title h1 is moved before the block with a section break, so it renders
 *     as the site's page-title box (section holding only the h1);
 *   - block rows: [intro paragraphs] [h2 form heading] [label | email] [submit label].
 * Defensive: any part missing is skipped.
 */
function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function cleanParagraph(document, p) {
  const out = document.createElement('p');
  p.childNodes.forEach((n) => {
    if (n.nodeType === 3) out.append(n.textContent.replace(/\s+/g, ' '));
    else if (n.nodeType === 1 && n.tagName === 'A') {
      const a = document.createElement('a');
      a.href = n.getAttribute('href') || '';
      a.textContent = text(n);
      out.append(a);
    } else if (n.nodeType === 1 && !['SCRIPT', 'STYLE', 'INPUT', 'SVG'].includes(n.tagName)) {
      out.append(text(n));
    }
  });
  out.normalize();
  if (out.firstChild && out.firstChild.nodeType === 3) out.firstChild.textContent = out.firstChild.textContent.replace(/^\s+/, '');
  if (out.lastChild && out.lastChild.nodeType === 3) out.lastChild.textContent = out.lastChild.textContent.replace(/\s+$/, '');
  return text(out) ? out : null;
}

export default function parse(element, { document }) {
  const cells = [];

  // page title (h1 with the red rule) -> own section before the block
  const title = element.querySelector('#res_mod h1, #M_M_zContent h1');
  if (title && text(title)) {
    const h1 = document.createElement('h1');
    h1.textContent = text(title);
    element.before(h1, document.createElement('hr'));
  }

  // intro copy
  const intro = document.createElement('div');
  [...element.querySelectorAll('#res_mod p, #M_M_zContent p')].forEach((p) => {
    const cp = cleanParagraph(document, p);
    if (cp) intro.append(cp);
  });
  if (intro.children.length) cells.push([intro]);

  const form = element.querySelector('#M_M_Panel1 .form, .formCenter .form, #M_M_Panel1') || element;

  // form heading
  const formHeading = form.querySelector('h1, h2, h3');
  if (formHeading && text(formHeading) && formHeading !== title) {
    const h2 = document.createElement('h2');
    h2.textContent = text(formHeading);
    cells.push([h2]);
  }

  // fields: label text + input type (captcha dropped)
  [...form.querySelectorAll('label')].forEach((label) => {
    const l = text(label);
    if (!l || /captcha/i.test(l)) return;
    const type = /e-?mail/i.test(l) ? 'email' : (/password/i.test(l) ? 'password' : 'text');
    cells.push([l, type]);
  });

  // submit
  const submit = form.querySelector('input[type="submit"], input.button, button');
  const submitLabel = (submit && (submit.getAttribute('value') || text(submit))) || 'Reset Password';
  cells.push([submitLabel]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'password-reset-form', cells });
  element.replaceWith(block);
}
