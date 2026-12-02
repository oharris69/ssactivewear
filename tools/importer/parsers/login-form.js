/* eslint-disable */
/* global WebImporter */
/**
 * Parser: login-form
 * Source: the "Login to Continue" wall (div.formCenter.loginpanel) shown to anonymous visitors on
 * account-only pages (marketing tools, some product pages):
 *   .login-card-left img.login-logo     -> image row
 *   #M_M_Panel1 h1                      -> heading row (kept as h1: it is the page's only heading)
 *   p labels "Email Address"/"Password" -> one field row each [label | type]
 *   a.accent "First Time User or Forgot Password?" -> help link row
 *   input.button "Login"                -> submit row
 *   p#already "Don't have an Account? Register here." -> text row below the card
 * Validation messages ("Please enter your email address.") are dropped.
 */
function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function linkOf(document, a) {
  const out = document.createElement('a');
  let href = a.getAttribute('href') || '';
  // ASP.NET postback links carry no URL: point them at the live account pages
  if (!href || /^javascript:/i.test(href)) {
    href = /register/i.test(text(a))
      ? 'https://www.ssactivewear.com/myaccount/register'
      : 'https://www.ssactivewear.com/helpcenter/forgotpassword';
  }
  out.href = href;
  out.textContent = text(a);
  return out;
}

export default function parse(element, { document }) {
  const root = element.querySelector('.loginpanel') || element;
  const cells = [];

  const logo = root.querySelector('.login-card-left img, img.login-logo');
  const src = logo && (logo.getAttribute('data-src') || logo.getAttribute('src'));
  if (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = logo.getAttribute('alt') || '';
    cells.push([img]);
  }

  const panel = root.querySelector('#M_M_Panel1, .login-card-right') || root;
  const heading = panel.querySelector('h1, h2, h3');
  if (heading && text(heading)) {
    const h1 = document.createElement('h1');
    h1.textContent = text(heading);
    cells.push([h1]);
  }

  [...panel.querySelectorAll('p, label')].forEach((p) => {
    if (p.closest('#already')) return;
    const l = text(p);
    if (!l || l.length > 40) return;
    if (/e-?mail/i.test(l)) cells.push([l, 'email']);
    else if (/password/i.test(l) && !/forgot/i.test(l)) cells.push([l, 'password']);
  });

  const help = panel.querySelector('a.accent, a[href*="forgot" i]');
  if (help && text(help)) {
    const p = document.createElement('p');
    p.append(linkOf(document, help));
    cells.push([p]);
  }

  const submit = panel.querySelector('input[type="submit"], input.button, button');
  cells.push([(submit && (submit.getAttribute('value') || text(submit))) || 'Login']);

  const after = root.querySelector('#already') || element.querySelector('#already');
  if (after && text(after)) {
    const p = document.createElement('p');
    after.childNodes.forEach((n) => {
      if (n.nodeType === 1 && n.tagName === 'A') p.append(linkOf(document, n));
      else if (text(n)) p.append(`${text(n)} `);
    });
    cells.push([p]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'login-form', cells });
  element.replaceWith(block);
}
