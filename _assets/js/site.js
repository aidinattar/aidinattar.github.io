(() => {
  'use strict';

  // Mark the current section in the navigation.
  const nav = document.querySelector('.site-nav');
  if (nav) {
    const current = window.location.pathname.replace(/\/?$/, '/');
    nav.querySelectorAll('a').forEach(link => {
      const path = new URL(link.href, window.location.origin).pathname.replace(/\/?$/, '/');
      if (current === path || current.startsWith(path)) link.setAttribute('aria-current', 'page');
    });
  }

  // End of a note: dates and, for research notes, a BibTeX entry.
  const noteEnd = document.querySelector('.note-end');
  if (noteEnd) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const longMonths = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const parse = value => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((value || '').trim());
      return m && +m[2] >= 1 && +m[2] <= 12 ? { y: +m[1], m: +m[2], d: +m[3] } : null;
    };
    const show = d => `${d.d} ${months[d.m - 1]} ${d.y}`;
    const published = parse(noteEnd.dataset.date);
    const updated = parse(noteEnd.dataset.updated);
    const dates = noteEnd.querySelector('.note-end__dates');
    if (published && dates) {
      dates.textContent = `Published ${show(published)}.` +
        (updated && noteEnd.dataset.updated !== noteEnd.dataset.date ? ` Last revised ${show(updated)}.` : '');
      dates.hidden = false;
    }
    const cite = noteEnd.querySelector('.publication-citation');
    const title = (noteEnd.querySelector('.note-end__title')?.textContent || '').trim();
    if (cite && published && title && /^research/i.test(noteEnd.dataset.category || '')) {
      const word = (title.toLowerCase().match(/[a-z]{4,}/) || ['note'])[0];
      const url = 'https://aidinattar.github.io' + window.location.pathname.replace(/index\.html$/, '');
      cite.querySelector('code').textContent =
        `@misc{attar${published.y}${word},\n` +
        `  author = {Attar, Aidin},\n` +
        `  title = {${title}},\n` +
        `  year = {${published.y}},\n` +
        `  month = ${longMonths[published.m - 1]},\n` +
        `  howpublished = {\\url{${url}}},\n` +
        `  note = {Research note}\n}`;
      cite.hidden = false;
    }
  }

  document.querySelectorAll('[data-copy-bibtex]').forEach(button => {
    button.addEventListener('click', async () => {
      const code = button.closest('.publication-citation')?.querySelector('pre code');
      if (!code) return;
      const label = button.textContent;
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = label; }, 1800);
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Select & copy';
        setTimeout(() => { button.textContent = label; }, 1800);
      }
    });
  });
})();
