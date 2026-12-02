/*
 * Accordion FAQ
 * Optional intro row (one cell: heading + text) followed by question/answer rows.
 * Each Q/A row: cell 1 = question label, cell 2 = answer body.
 */

function hasContent(el) {
  return !!el && (el.textContent.trim() !== '' || !!el.querySelector('picture, img, a'));
}

function isIntroRow(row, index) {
  if (index !== 0) return false;
  const cells = [...row.children].filter(hasContent);
  return cells.length === 1 && !!cells[0].querySelector('h1, h2, h3, h4, h5, h6');
}

let accordionId = 0;

export default function decorate(block) {
  accordionId += 1;
  const rows = [...block.children];
  const list = document.createElement('div');
  list.className = 'accordion-faq-items';
  let intro;

  rows.forEach((row, index) => {
    if (isIntroRow(row, index)) {
      intro = document.createElement('div');
      intro.className = 'accordion-faq-intro';
      [...row.children].forEach((cell) => intro.append(...cell.childNodes));
      row.remove();
      return;
    }

    const cells = [...row.children];
    const label = cells[0];
    if (!hasContent(label)) {
      row.remove();
      return;
    }

    const summary = document.createElement('summary');
    summary.className = 'accordion-faq-item-label';
    // unwrap a single paragraph/heading so the label stays inline
    const only = label.children.length === 1 && label.firstElementChild.matches('p, h1, h2, h3, h4, h5, h6')
      ? label.firstElementChild : null;
    summary.append(...(only ? only.childNodes : label.childNodes));
    // inline badges authored as code: all-caps text (e.g. "RECOMMENDED") is the accent badge,
    // anything else (e.g. "Legacy") the neutral one, as on the source
    summary.querySelectorAll('code').forEach((code) => {
      const text = code.textContent.trim();
      code.classList.add('accordion-faq-badge');
      if (text && text === text.toUpperCase() && text !== text.toLowerCase()) {
        code.classList.add('accordion-faq-badge-accent');
      }
    });

    const body = document.createElement('div');
    body.className = 'accordion-faq-item-body';
    // any additional cells authors add are appended to the answer body
    cells.slice(1).forEach((cell) => body.append(...cell.childNodes));

    const details = document.createElement('details');
    details.className = 'accordion-faq-item';
    details.id = `accordion-faq-${accordionId}-item-${index}`;
    details.append(summary);
    if (hasContent(body)) details.append(body);
    else details.classList.add('accordion-faq-item-empty');
    list.append(details);
    row.remove();
  });

  block.replaceChildren();
  if (intro) {
    block.classList.add('accordion-faq-has-intro');
    block.append(intro);
  }
  block.append(list);
}
