/* The documentation page works without this file; it adds tabs, colours, copy buttons and the
   mark on the section being read. */

import { $, $$, codeTabs, copy, el, highlight, icon, setupPage } from './common.js';

setupPage();

for (const sample of $$('.sample')) {
  const blocks = $$('[data-lang]', sample).map((block) => [block.dataset.lang, $('code', block).textContent]);
  sample.replaceWith(codeTabs(Object.fromEntries(blocks)));
}

for (const block of $$('.code[data-lang]')) {
  const code = $('code', block);
  const text = code.textContent;
  $('.code-head', block).append(
    el('button', { type: 'button', class: 'code-copy', onclick: () => copy(text) }, icon('copy'), 'کپی'),
  );
  if (block.dataset.lang !== 'text') highlight(code, block.dataset.lang);
}

const links = new Map($$('.toc a').map((link) => [link.hash.slice(1), link]));
const sections = $$('.docs-body section');

function markSection() {
  // The last section whose heading has passed the upper part of the window.
  const passed = sections.filter((section) => section.getBoundingClientRect().top < 160);
  const current = passed.at(-1) ?? sections[0];
  for (const [id, link] of links) {
    if (id === current.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

let waiting = false;
addEventListener('scroll', () => {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => {
    waiting = false;
    markSection();
  });
}, { passive: true });
markSection();
